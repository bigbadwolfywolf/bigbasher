-- Public casual matchmaking; private rooms remain isolated and invite-only.
alter table arena_casual.rooms add column if not exists matchmaking boolean not null default false;
create index if not exists casual_public_waiting on arena_casual.rooms(mode,created) where matchmaking and not closed and guest_key is null;
create or replace function arena_casual.room(p_action text,p_code text,p_state jsonb,p_key text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
 r arena_casual.rooms%rowtype; t timestamptz:=clock_timestamp(); k text; nm text; uid uuid:=auth.uid();
 c text:=upper(trim(coalesce(p_code,''))); action text:=replace(p_action,'coop_',''); requested text:=case when left(p_action,5)='coop_' then 'coop' else 'duel' end;
 a text; mine boolean; me jsonb; peer jsonb; lasttick timestamptz; lastshot timestamptz; peerlast timestamptz;
 hpos jsonb; gpos jsonb; state jsonb:=coalesce(p_state,'{}'); px numeric; py numeric; pz numeric; yaw numeric; pitch numeric; shot int;
 fired boolean:=false; ended boolean; result text; secs int; countdown int; duration int; bound int; startz int;
 w jsonb; v jsonb; seq bigint; ms bigint:=floor(extract(epoch from t)*1000);
 sc int; hp int;
begin
 if p_key is null or p_key !~ '^[a-f0-9]{64}$' then raise exception 'Secure room session required'; end if;
 if p_action not in ('create','join','tick','leave','quick','coop_create','coop_join','coop_tick','coop_leave','coop_quick') then raise exception 'Invalid room action'; end if;
 if jsonb_typeof(state)<>'object' or octet_length(state::text)>16000 then raise exception 'Invalid room state'; end if;
 k:=encode(sha256(convert_to(p_key,'UTF8')),'hex');
 if uid is not null then select username into nm from public.arena_players where user_id=uid; end if;
 nm:=coalesce(nm,'Guest-'||upper(substr(k,1,5)));
 if action in ('create','quick') then
  -- Serialise matchmaking and creation. No public room list or session key is exposed.
  perform pg_advisory_xact_lock(184149);
  delete from arena_casual.rooms where created<t-interval '20 minutes';
  -- Remove abandoned waiting entries from the queue, not ongoing games.
  if action='quick' then
   update arena_casual.rooms set closed=true where matchmaking and not closed and guest_key is null and h_tick<t-interval '15 seconds';
   -- Retry safely if the first response was interrupted; never match a session with itself.
   select * into r from arena_casual.rooms where matchmaking and mode=requested and not closed
     and (host_key=k or guest_key=k) and rooms.result=''
     and (guest_key is null or starts>t-interval '8 seconds')
     and h_tick>t-interval '15 seconds' and (guest_key is null or g_tick>t-interval '15 seconds')
     order by created desc limit 1 for update;
   if found then
    c:=r.code;
    if r.host_key=k then update arena_casual.rooms set h_tick=t where code=c returning * into r;
    else update arena_casual.rooms set g_tick=t where code=c returning * into r;end if;
   else
    update arena_casual.rooms set closed=true where (host_key=k or guest_key=k) and not closed;
    -- The oldest active waiting player is paired atomically with the next player.
    select * into r from arena_casual.rooms where matchmaking and mode=requested and not closed
     and guest_key is null and host_key<>k and rooms.result='' and h_tick>t-interval '12 seconds'
     order by created,code limit 1 for update;
    if found then
     c:=r.code;
     update arena_casual.rooms set guest_key=k,guest_name='Player-'||upper(substr(k,1,5)),g_tick=t,starts=t+interval '3 seconds' where code=c returning * into r;
    end if;
   end if;
  end if;
  if r.code is null then
  if exists(select 1 from arena_casual.rooms where host_key=k and created>t-interval '3 seconds') then raise exception 'Please wait a few seconds before creating another room'; end if;
  if (select count(*) from arena_casual.rooms)>=600 then raise exception 'Online rooms are busy. Please try again later'; end if;
  update arena_casual.rooms set closed=true where (host_key=k or guest_key=k) and not closed;
  a:=case when requested='coop' then 'campaign' when action='quick' then (array['foundry','night','lunar','jungle','ice'])[1+floor(random()*5)::int] when state->>'arena' in ('foundry','night','lunar','jungle','ice') then state->>'arena' else 'foundry' end;
  startz:=case when a='jungle' or a='ice' then 23 else 16 end;
  hpos:=jsonb_build_object('x',case when requested='coop' then 47 else 0 end,'y',0,'z',case when requested='coop' then 93 else startz end,'yaw',3.14159,'pitch',0,'hp',100,'score',0,'shot',0);
  gpos:=jsonb_build_object('x',case when requested='coop' then 49 else 0 end,'y',0,'z',case when requested='coop' then 93 else -startz end,'yaw',case when requested='coop' then 3.14159 else 0 end,'pitch',0,'hp',100,'score',0,'shot',0);
  loop c:=upper(substr(replace(gen_random_uuid()::text,'-',''),1,10)); exit when not exists(select 1 from arena_casual.rooms where code=c); end loop;
  insert into arena_casual.rooms(code,mode,arena,host_key,host_name,h,g,h_tick,matchmaking) values(c,requested,a,k,case when action='quick' then 'Player-'||upper(substr(k,1,5)) else nm end,hpos,gpos,t,action='quick') returning * into r;
  end if;
 else
  if c !~ '^[A-F0-9]{10}$' then raise exception 'Enter a valid 10-character room code'; end if;
  select * into r from arena_casual.rooms where code=c and created>t-interval '20 minutes' for update;
  if not found then raise exception 'Room expired or unavailable'; end if;
  if action='join' then
   if r.matchmaking then raise exception 'Use online matchmaking to join a public game'; end if;
   if r.closed or r.result<>'' or r.host_key=k or (r.guest_key is not null and r.guest_key<>k) then raise exception 'Room full or unavailable'; end if;
   if r.guest_key is null then update arena_casual.rooms set guest_key=k,guest_name=nm,g_tick=t,starts=t+interval '3 seconds' where code=c returning * into r; end if;
  elsif r.host_key<>k and r.guest_key is distinct from k then raise exception 'Room unavailable'; end if;
 end if;
 mine:=r.host_key=k;
 if not mine and r.guest_key is distinct from k then raise exception 'Room unavailable'; end if;
 if action='leave' then update arena_casual.rooms set closed=true where code=c returning * into r; end if;
 duration:=case when r.mode='coop' then 720 else 120 end;
 startz:=case when r.arena in ('jungle','ice') then 23 else 16 end;
 bound:=case when r.arena in ('jungle','ice') then 30 when r.mode='coop' then case when r.round_no%2=0 then 151 else 123 end else 23 end;
 secs:=case when r.starts is null then duration else greatest(0,least(duration,ceil(extract(epoch from(r.starts+make_interval(secs=>duration)-t))))) end;
 countdown:=case when r.starts is null then 0 else greatest(0,ceil(extract(epoch from r.starts-t))) end;
 me:=case when mine then r.h else r.g end; peer:=case when mine then r.g else r.h end;
 lasttick:=case when mine then r.h_tick else r.g_tick end; lastshot:=case when mine then r.h_shot else r.g_shot end; peerlast:=case when mine then r.g_tick else r.h_tick end;
 ended:=r.closed or r.result<>'' or secs=0 or (r.mode='duel' and ((me->>'score')::int>=5 or (peer->>'score')::int>=5));
 if action='tick' and not ended and (lasttick is null or t-lasttick>=interval '180 milliseconds') then
  if r.starts is not null and t>=r.starts and ((r.round_no=1 and not (state?'campaignRound')) or state->>'campaignRound'=r.round_no::text) and jsonb_typeof(state->'x')='number' and jsonb_typeof(state->'y')='number' and jsonb_typeof(state->'z')='number' and jsonb_typeof(state->'yaw')='number' and jsonb_typeof(state->'pitch')='number' and jsonb_typeof(state->'shot')='number' then
   px:=greatest(-bound,least(bound,(state->>'x')::numeric)); py:=greatest(0,least(case when r.mode='coop' then 30 else 10 end,(state->>'y')::numeric));
   pz:=greatest(case when r.mode='coop' then -480 else -bound end,least(bound,(state->>'z')::numeric)); yaw:=greatest(-7,least(7,(state->>'yaw')::numeric)); pitch:=greatest(-1.25,least(1.25,(state->>'pitch')::numeric));
   shot:=greatest(0,least(100000,floor((state->>'shot')::numeric)))::int;
   fired:=shot>(me->>'shot')::int and (lastshot is null or t-lastshot>=interval '200 milliseconds');
   if fired then
    me:=me||jsonb_build_object('shot',shot);
    if r.mode='duel' and state->>'hit'='true' and peerlast is not null and t-peerlast<interval '4 seconds' and (px-(peer->>'x')::numeric)^2+(py-(peer->>'y')::numeric)^2+(pz-(peer->>'z')::numeric)^2<=65^2 then
     hp:=(peer->>'hp')::int-25;sc:=(me->>'score')::int;
     if hp<=0 then sc:=sc+1;hp:=100;peer:=peer||jsonb_build_object('x',0,'y',0,'z',case when mine then -startz else startz end,'yaw',case when mine then 0 else 3.14159 end); end if;
     peer:=peer||jsonb_build_object('hp',hp);me:=me||jsonb_build_object('score',sc);
    end if;
   end if;
   me:=me||jsonb_build_object('x',px,'y',py,'z',pz,'yaw',yaw,'pitch',pitch);
   me:=me||jsonb_build_object('chain',state->>'chain'='true' and state->>'campaignRound'=r.round_no::text);
   v:=state->'voice';
   if jsonb_typeof(v)='object' and jsonb_typeof(v->'seq')='number' and v->>'phrase' in ('hello','how','fun','goat') and v->>'accent' in ('chinese','japanese','scottish','welsh','canadian','newyork','texas','scouse','geordie','cockney','london') then
    seq:=least(2147483647,greatest(0,floor((v->>'seq')::numeric)))::bigint;
    if seq>coalesce((me->'voice'->>'seq')::bigint,0) and ms-coalesce((me->'voice'->>'at')::bigint,0)>=4000 then me:=me||jsonb_build_object('voice',jsonb_build_object('seq',seq,'at',ms,'phrase',v->>'phrase','accent',v->>'accent')); end if;
   end if;
   w:=state->'world';
   if r.mode='coop' and mine and jsonb_typeof(w)='object' and octet_length(w::text)<=11000 and w->>'phase' in ('assets','rescue','escort','boss') and (w->>'phase'<>'boss' or r.round_no%2=0) and jsonb_typeof(w->'bots')='array' and jsonb_typeof(w->'done')='array' and jsonb_typeof(w->'tech')='array' and jsonb_typeof(w->'pad')='array' and jsonb_typeof(w->'hp')='array' then
    if jsonb_array_length(w->'bots')<=20 and jsonb_array_length(w->'done')=2 and jsonb_array_length(w->'tech')=3 and jsonb_array_length(w->'pad')=3 and jsonb_array_length(w->'hp')=2 then r.world:=w;if w->>'result' in ('win','loss') then r.result:=w->>'result';end if;end if;
   end if;
  end if;
  if mine then update arena_casual.rooms set h=me,g=peer,h_tick=t,h_shot=case when fired then t else h_shot end,world=r.world,result=r.result where code=c returning * into r;
  else update arena_casual.rooms set g=me,h=peer,g_tick=t,g_shot=case when fired then t else g_shot end where code=c returning * into r; end if;
 end if;
 if r.mode='coop' and not r.closed and r.result='win' and r.guest_key is not null and r.h->>'chain'='true' and r.g->>'chain'='true' and r.round_no<10000 then
  hpos:=jsonb_build_object('x',47,'y',0,'z',93,'yaw',3.14159,'pitch',0,'hp',100,'score',0,'shot',0,'chain',true);
  gpos:=jsonb_build_object('x',49,'y',0,'z',93,'yaw',3.14159,'pitch',0,'hp',100,'score',0,'shot',0,'chain',true);
  update arena_casual.rooms set round_no=round_no+1,starts=t+interval '8 seconds',created=t,h=hpos,g=gpos,world='{}',result='',h_shot=null,g_shot=null where code=c returning * into r;
  me:=case when mine then r.h else r.g end;peer:=case when mine then r.g else r.h end;secs:=duration;countdown:=8;
 end if;
 -- Server records the last result and starts a new round in the same room.
 if r.mode='duel' and not r.closed and r.guest_key is not null and r.h->>'chain'='true' and r.g->>'chain'='true' and r.round_no<10000 and r.h_tick>t-interval '12 seconds' and r.g_tick>t-interval '12 seconds' and (secs=0 or (r.h->>'score')::int>=5 or (r.g->>'score')::int>=5) then
  w:=jsonb_build_object('lastDuel',jsonb_build_object('hostScore',(r.h->>'score')::int,'guestScore',(r.g->>'score')::int,'winner',case when (r.h->>'score')::int>(r.g->>'score')::int then 'host' when (r.h->>'score')::int<(r.g->>'score')::int then 'guest' else 'draw' end,'winnerName',case when (r.h->>'score')::int>(r.g->>'score')::int then r.host_name when (r.h->>'score')::int<(r.g->>'score')::int then r.guest_name else '' end));
  hpos:=jsonb_build_object('x',0,'y',0,'z',startz,'yaw',3.14159,'pitch',0,'hp',100,'score',0,'shot',0,'chain',true);
  gpos:=jsonb_build_object('x',0,'y',0,'z',-startz,'yaw',0,'pitch',0,'hp',100,'score',0,'shot',0,'chain',true);
  update arena_casual.rooms set round_no=round_no+1,starts=t+interval '5 seconds',created=t,h=hpos,g=gpos,world=w,result='',h_shot=null,g_shot=null where code=c returning * into r;
  me:=case when mine then r.h else r.g end;peer:=case when mine then r.g else r.h end;secs:=duration;countdown:=5;
 end if;
 ended:=r.closed or r.result<>'' or secs=0 or (r.mode='duel' and ((me->>'score')::int>=5 or (peer->>'score')::int>=5));
 result:=case when r.closed then 'closed' when not ended then '' when r.mode='coop' then coalesce(nullif(r.result,''),'loss') when (me->>'score')::int>(peer->>'score')::int then 'win' when (me->>'score')::int<(peer->>'score')::int then 'loss' else 'draw' end;
 return jsonb_build_object('code',r.code,'mode',r.mode,'matchmaking',r.matchmaking,'round',r.round_no,'arena',r.arena,'host',mine,'peerName',case when mine then r.guest_name else r.host_name end,'me',me,'peer',peer,'countdown',countdown,'seconds',secs,'ended',ended,'outcome',result,'serverNow',ms,'peerOnline',coalesce(t-peerlast<interval '12 seconds',false),'world',r.world);
end $$;
revoke all on function arena_casual.room(text,text,jsonb,text) from public,anon,authenticated;
grant execute on function arena_casual.room(text,text,jsonb,text) to anon,authenticated;
