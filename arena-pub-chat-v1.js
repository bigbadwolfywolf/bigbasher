/* Big Basher: quick battle chat and arena pubs. */
(function(){
'use strict';
if(window.BBArenaPub)return;window.BBArenaPub=true;
const phrases=['Hello, I like your gun','Let’s dance','Let’s shoot sky stuff'];
const root=document.createElement('div');root.id='bbBattleExtras';root.hidden=true;
root.innerHTML='<button id="bbTalk" type="button" class="btn">💬 TALK</button><div id="bbTalkChoices" hidden></div><div id="bbTalkNotice" role="status" hidden></div><div id="bbPubMarker" hidden></div><div id="bbPubMenu" hidden><b id="bbPubTitle">THE ARENA PUB</b><div id="bbPubStatus"></div><button id="bbPint" class="btn" type="button">BUY A PINT · £5</button><button id="bbInsult" class="btn" type="button" hidden>INSULT THE LOCALS</button><button id="bbPubPunch" class="btn" type="button" hidden>PUNCH</button></div>';
(document.getElementById('stage')||document.querySelector('main')||document.body).appendChild(root);
const style=document.createElement('style');style.textContent='#bbBattleExtras{position:absolute;top:max(136px,env(safe-area-inset-top));right:12px;z-index:90;width:min(230px,48vw);display:flex;flex-direction:column;align-items:flex-end;gap:6px;pointer-events:none;color:#f5f3e7;font-size:12px}#bbBattleExtras[hidden],#bbBattleExtras [hidden]{display:none!important}#bbBattleExtras button{pointer-events:auto;font-weight:850;font-size:12px;min-height:34px;padding:5px 9px;white-space:normal}#bbTalkChoices,#bbPubMenu,#bbTalkNotice{pointer-events:auto;background:#182a36ed;border:1px solid #d5b66d;border-radius:9px;padding:8px;display:grid;gap:6px;max-width:100%;box-shadow:0 4px 12px #0008}#bbPubMarker{background:#332b20ed;color:#ffe19a;border:1px solid #f5cc71;padding:7px 10px;border-radius:7px;letter-spacing:.04em;font-weight:900;box-shadow:0 3px 8px #0008;white-space:nowrap}#bbPubStatus{font-size:11px;line-height:1.35}@media(max-height:440px){#bbBattleExtras{top:48px;right:6px;width:175px}#bbBattleExtras button{min-height:28px;font-size:11px;padding:4px 6px}}';document.head.appendChild(style);
const el=id=>document.getElementById(id);
for(let i=0;i<phrases.length;i++){const b=document.createElement('button');b.type='button';b.className='btn';b.textContent=phrases[i];b.onclick=()=>{if(performance.now()-lastTalk<1500)return;const ok=window.BBTeamChatSend?.(i)||window.BBQuickChatSend?.(i);if(ok){lastTalk=performance.now();window.BBQuickChatReceive('You',i);el('bbTalkChoices').hidden=true}};el('bbTalkChoices').appendChild(b)}
let lastTalk=-Infinity,noticeUntil=0,pub=null,drink=null,pints=0,enteredAt=-1,inside=false,fight=false,fightDone=false,patrons=[],barman=null,punchUntil=0,vomitAt=-1,siteAttempted=false;
window.BBQuickChatReceive=function(who,id){if(!Number.isInteger(id)||!phrases[id])return;el('bbTalkNotice').textContent=String(who||'Player').slice(0,40)+': '+phrases[id];el('bbTalkNotice').hidden=false;noticeUntil=performance.now()+5000};
el('bbTalk').onclick=()=>{el('bbTalkChoices').hidden=!el('bbTalkChoices').hidden};
function allowed(){return mode==='play'&&!replayDraw&&map!==CITY_MAP&&![RING_MAP,RACE_MAP,CLAY_MAP].includes(map)&&(map===JUNGLE_MAP||['duel','friend','gauntlet','invasion','practice','raid'].includes(match))}
function isJungle(){return map===JUNGLE_MAP||map===DUEL_JUNGLE_MAP}
function clearPub(){pub=null;siteAttempted=false;drink=null;pints=0;enteredAt=-1;inside=fight=fightDone=false;patrons=[];barman=null;punchUntil=0;vomitAt=-1;root.hidden=true;el('bbTalkChoices').hidden=true;el('bbTalkNotice').hidden=true;el('bbPubMarker').hidden=true;el('bbPubMenu').hidden=true}
const reset=resetWorld;resetWorld=function(...a){clearPub();return reset.apply(this,a)};
const oldLobby=lobby;lobby=function(...a){clearPub();return oldLobby.apply(this,a)};
const oldEnd=friendEnd;friendEnd=function(...a){clearPub();return oldEnd.apply(this,a)};

const PUB_SCALE=Math.SQRT2,PUB_RADIUS=6.8;
const TAVERN_SITE={x:INSERT_BASE.right+10,z:INSERT_BASE.front+5.5};
// Exit from the helipad faces toward decreasing z; this side is the player's left.
// Reserve only the building and fenced courtyard, retaining the surrounding forest.
function inTavernPlot(x,z,pad=0){return Math.abs(x-TAVERN_SITE.x)<PUB_RADIUS+pad&&Math.abs(z-TAVERN_SITE.z)<PUB_RADIUS+pad}
function reserveTavernPlot(){
 if(map!==JUNGLE_MAP)return false;
 let changed=false;
 // Move obstructing trunks a few metres out of the courtyard, retaining each original tree index and perch.
 for(const t of jungleTrees){
  if(!inTavernPlot(t.x,t.z,t.w*.5+.65))continue;
  const candidates=[];
  for(const r of [9.5,12,15,18,22,28])for(const a of [0,.52,-.52,1.05,-1.05,1.57,-1.57,2.1,-2.1,Math.PI]){
   const x=TAVERN_SITE.x+Math.cos(a)*r,z=TAVERN_SITE.z+Math.sin(a)*r;
   if(x<INSERT_BASE.right+2||inTavernPlot(x,z,t.w*.5+1)||x>JUNGLE_LIMIT-4||z>JUNGLE_LIMIT-4||z<CANYON.south+5||inRiver(x,z)||nearInsertionBase(x,z,1.5)||jungleTrees.some(other=>other!==t&&Math.hypot(other.x-x,other.z-z)<3.4))continue;
   candidates.push({x,z,d:Math.hypot(x-t.x,z-t.z)});
  }
  candidates.sort((a,b)=>a.d-b.d);
  const q=candidates[0];if(!q)continue;
  const dx=q.x-t.x;
  for(let i=jungleBlocks.length-1;i>=0;i--){const b=jungleBlocks[i];if((b[6]==='tree'||b[6]==='branch')&&b[7]===t.index)jungleBlocks.splice(i,1)}
  t.x=q.x;t.z=q.z;t.px+=dx;
  if(junglePerches[t.index])Object.assign(junglePerches[t.index],{x:t.px,z:t.z,y:t.py});
  jungleBlocks.push(...treeColliders(t));changed=true;
 }
 // Shift only the shrubs that would cross the measured enclosure.
 for(const q of jungleShrubs)if(inTavernPlot(q[0],q[1],Math.max(q[2],q[4])*.5+.2)){
  const sign=q[1]<TAVERN_SITE.z?-1:1;q[1]=TAVERN_SITE.z+sign*(PUB_RADIUS+Math.max(q[2],q[4])*.5+.65);changed=true;
 }
 if(changed)navCache.clear();return changed;
}
const previousTavernLandscape=jungleLandscape;
jungleLandscape=function(){reserveTavernPlot();return previousTavernLandscape()};

const metalKinds=new Set(['hqFence','ibFence','city:stadiumFence']);
const cachedMetal=new Map();
function metalPanels(b){
 if(b.bbMetal)return [b];
 const [x,z,w,h,d,y=0,kind]=b,cross=w>d,L=Math.max(w,d),n=Math.max(1,Math.round(L/1.55)),span=L/n;
 const key=[map,x,z,w,h,d,y,kind].join('|');if(cachedMetal.has(key))return cachedMetal.get(key);
 const list=[];
 for(let i=0;i<n;i++){const off=(i+.5)*span-L/2,p=[x+(cross?off:0),z+(cross?0:off),cross?span:.14,h,cross?.14:span,y,kind];p.bbMetal=true;p.bbSpan=span;p.bbCross=cross;list.push(p)}
 cachedMetal.set(key,list);return list
}
function panelParts(p){
 const [x,z,,h,,y]=p,L=p.bbSpan,cross=p.bbCross,parts=[],add=(X,Y,Z,w,H,d)=>parts.push([V(X-w/2,Y,Z-d/2),V(X+w/2,Y+H,Z+d/2)]);
 for(let i=0;i<3;i++){const off=(i-1)*L/3;add(x+(cross?off:0),y,z+(cross?0:off),.085,h,.085)}
 for(const f of [.13,.50,.91])add(x,y+h*f,z,cross?L:.10,.085,cross?.10:L);
 return parts
}
function drawMetal(p,staticPart=false){
 if(!staticPart&&wallIsBroken(p))return;
 const start=vertices.length;
 for(const [lo,hi] of panelParts(p))box((lo.x+hi.x)/2,lo.y,(lo.z+hi.z)/2,hi.x-lo.x,hi.y-lo.y,hi.z-lo.z,'#8b9b98');
 if(staticPart)wallCaptureKey(p,start)
}
const priorFenceParts=fenceRayParts;fenceRayParts=function(b){return b.bbMetal?panelParts(b):priorFenceParts(b)};
const priorWallKey=wallKey;wallKey=function(b){return b?.bbMetal?b:priorWallKey(b)};
const priorFenceShot=wallShotCommit;
wallShotCommit=function(key,serial,p){
 if(!key?.bbMetal||match==='friend')return priorFenceShot(key,serial,p);
 let q=wallDamage.get(key);if(q?.breached||q?.lastSerial===serial)return;
 if(!q){q={hits:0,visualHits:0,breached:false,arena:map};wallDamage.set(key,q)}
 q.hits++;q.lastSerial=serial;wallStreak=null;
 if(q.hits===20){q.breached=true;wallMaskGroup(key,true);navCache.clear();wallFragments(p,8);announce('METAL FENCE BREACHED · 20 / 20')}
 else if(q.hits===5||q.hits===10||q.hits===15){announce('METAL FENCE · '+q.hits+' / 20');wallFragments(p,2)}
};
const priorBaseFence=baseFence;
baseFence=function(x,z,w,d,h=2.8,y=0){for(const p of metalPanels([x,z,w,h,d,y,'ibFence']))drawMetal(p,true)};
const priorHQGeometry=jungleHQGeometry;
jungleHQGeometry=function(){
 const original=hqBlocks.slice(),fences=original.filter(b=>b[6]==='hqFence'&&!(b===hqBreachFence&&hqTruckRun.phase==='breached'));
 try{hqBlocks.splice(0,hqBlocks.length,...original.filter(b=>b[6]!=='hqFence'));priorHQGeometry()}finally{hqBlocks.splice(0,hqBlocks.length,...original)}
 for(const b of fences)for(const p of metalPanels(b))drawMetal(p,true)
};
const priorCityBlockMesh=cityBlockMesh;
cityBlockMesh=function(x,z,w,h,d,y,kind){if(kind==='city:stadiumFence'){for(const p of metalPanels([x,z,w,h,d,y,kind]))drawMetal(p,true);return}return priorCityBlockMesh(x,z,w,h,d,y,kind)};
const previousShortcutShoot=cityShortcutShoot;cityShortcutShoot=function(o,d,r){if(r.wallBlock?.bbMetal)return false;return previousShortcutShoot(o,d,r)};
menuMeshPending=true;
const priorFenceSurface=surfaceAt;
surfaceAt=function(point,direction=null){
 for(const p of cityPhysicsNear(point.x,point.z,.22)){if(!p.bbMetal||wallIsBroken(p))continue;
  for(const [lo,hi] of panelParts(p))if(point.x>=lo.x-.035&&point.x<=hi.x+.035&&point.y>=lo.y-.035&&point.y<=hi.y+.035&&point.z>=lo.z-.035&&point.z<=hi.z+.035)return {zone:'wall',normal:direction?mul(direction,-1):V(0,0,1),surfaceKind:p[6],wallBlock:p};
 }
 return priorFenceSurface(point,direction);
};
function findSite(){
 if(!allowed()||pub||(siteAttempted&&matchElapsed<siteAttempted))return;
 if(map===JUNGLE_MAP&&(insertionActive()||playerChute||player.y>5))return;
 siteAttempted=matchElapsed+3;
 const L=LIMIT,gr=(x,z)=>map===JUNGLE_MAP?jungleGrade(x,z):0,jungle=map===JUNGLE_MAP,options=[];
 if(jungle){
  options.push([TAVERN_SITE.x,TAVERN_SITE.z]);
 }else options.push([L-6,L-7],[-L+6,L-7],[L-6,-L+7],[-L+6,-L+7],[0,L-5],[L-5,0]);
 const radius=jungle?PUB_RADIUS:4.1;
 for(const [x,z] of options){
  if(x<-L+radius+1||x>L-radius-1||z<worldMinZ()+radius+1||z>L-radius-2)continue;
  if(jungle&&reserveTavernPlot())buildMap(true);
  const y=gr(x,z);if(!jungle){let good=true;
  const footprint=cityPhysicsBounds(x-radius-.2,z-radius-.2,x+radius+.2,z+radius+1);
  for(const q of footprint){
   if(wallIsBroken(q))continue;
   if(Math.abs(x-q[0])<radius+.2+q[2]/2&&q[1]+q[4]/2>z-radius-.2&&q[1]-q[4]/2<z+radius+1&&(q[5]||0)<y+3.3&&(q[5]||0)+q[3]>y+.05){good=false;break}
  }
  if(!good&&!jungle)continue;
  for(const dx of [-radius,-radius/2,0,radius/2,radius])for(const dz of [-radius,-radius/2,0,radius/2,radius]){const xx=x+dx,zz=z+dz;
   if(Math.abs(gr(xx,zz)-y)>.5||blocked(xx,zz,y,.40,3.2)||jungle&&(inRiver(xx,zz)||realCanyon()&&canyonInsideXZ({x:xx,z:zz})||bridgeFootprint(xx,zz)))good=false
  }
  if(!good)continue;}
  const S=jungle?PUB_SCALE:1,block=(dx,dz,w,h,d,dy=0)=>[x+dx*S,z+dz*S,w*S,h,d*S,y+dy,'bbPub'];
  pub={x,z,y,radius,scale:S,blocks:[block(-3.5,0,.24,2.7,7),block(3.5,0,.24,2.7,7),block(0,-3.5,7,2.7,.24),block(-2.2,3.5,2.6,2.7,.24),block(2.2,3.5,2.6,2.7,.24),block(0,3.5,1.8,.55,.24,2.15),block(0,0,7.3,.22,7.3,2.7),block(0,-2.1,4.4,1.02,.58)],fences:[]};
  if(jungle){
   const R=PUB_RADIUS,gate=1.35,segment=(xx,zz,w,d)=>metalPanels([x+xx,z+zz,w,2.1,d,y,'ibFence']);
   pub.fences=[...segment(-R,-(R+gate)/2,.14,R-gate),...segment(-R,(R+gate)/2,.14,R-gate),...segment(R,0,.14,R*2),...segment(0,-R,R*2,.14),...segment(-(R+gate)/2,R,R-gate,.14),...segment((R+gate)/2,R,R-gate,.14),
    ...segment(-gate,R-0.64,.14,1.28),...segment(gate,R-0.64,.14,1.28),...segment(-R+.64,-gate,1.28,.14),...segment(-R+.64,gate,1.28,.14)];
  }
  barman={x,y,z:z-2.85*S,yaw:0,walk:0,hp:99};patrons=[{x:x-2.2*S,y,z:z+.25*S,yaw:1,hp:3,walk:0},{x:x+2.2*S,y,z:z+.25*S,yaw:-1,hp:3,walk:0},{x:x+1.6*S,y,z:z+1.9*S,yaw:3,hp:3,walk:0}];break;
 }
}
const oldPhysics=cityPhysicsBounds;
cityPhysicsBounds=function(x0,z0,x1,z1){
 const source=oldPhysics(x0,z0,x1,z1),out=[];
 for(const b of source){if(metalKinds.has(b[6])&&!b.bbMetal&&!wallIsBroken(b)){for(const p of metalPanels(b))if(p[0]+p[2]/2>=x0-.15&&p[0]-p[2]/2<=x1+.15&&p[1]+p[4]/2>=z0-.15&&p[1]-p[4]/2<=z1+.15)out.push(p)}else out.push(b)}
 if(pub&&allowed()&&!(x1<pub.x-pub.radius-1||x0>pub.x+pub.radius+1||z1<pub.z-pub.radius-1||z0>pub.z+pub.radius+1))out.push(...pub.blocks,...pub.fences);
 return out;
};
function atPub(){return pub&&Math.abs(player.x-pub.x)<3.35*pub.scale&&Math.abs(player.z-pub.z)<3.35*pub.scale&&Math.abs(player.y-pub.y)<2}
function nearBar(){return atPub()&&player.z-pub.z<-.4}
function buy(){if(!nearBar()||pints>=6)return;if(coins<5){el('bbPubStatus').textContent='Not enough game cash.';return}coins-=5;save();pints++;if(pints>=2)drink={pints,start:matchElapsed,until:matchElapsed+60,sickUntil:0};if(pints===6){vomitAt=matchElapsed+2.2;announce('TOO MUCH · FEELING SICK')}else if(pints>=2)announce('MOVEMENT IMPAIRED · '+pints+' PINTS')}
el('bbPint').onclick=buy;
el('bbInsult').onclick=()=>{if(!atPub()||!isJungle()||fight||fightDone||matchElapsed-enteredAt<5)return;fight=true;for(const p of patrons)p.next=matchElapsed+1;announce('PUB BRAWL · BARMAN IS HELPING');};
function punch(){if(!fight||!atPub()||matchElapsed<punchUntil)return false;punchUntil=matchElapsed+.48;player.pubPunchT=.32;player.pubPunchSide=!player.pubPunchSide;const target=patrons.find(p=>p.hp>0&&Math.hypot(p.x-player.x,p.z-player.z)<2.1&&dot(unit(V(p.x-player.x,0,p.z-player.z)),look(player.yaw,0))>.35);if(target){target.hp--;target.flash=matchElapsed+.18;sound(155,'triangle',.075,.03)}return true}
el('bbPubPunch').onclick=punch;
const oldShoot=shoot;shoot=function(...a){if(fight&&atPub()){punch();return}return oldShoot.apply(this,a)};
const oldFriendShoot=friendShoot;friendShoot=function(...a){if(fight&&atPub()){punch();return}return oldFriendShoot.apply(this,a)};
const oldDrink=cityDrinkEffect;cityDrinkEffect=function(){return oldDrink()||(drink&&matchElapsed<drink.until?drink:null)};
function pubTick(dt){if(!allowed())return;findSite();if(!pub)return;const here=atPub();if(here&&!inside){enteredAt=matchElapsed;announce(isJungle()?'THE JUNGLE TAVERN':'THE ARENA PUB')}if(!here&&inside){enteredAt=-1;if(fight){fight=false;fightDone=true}}inside=here;
 if(vomitAt>=0&&matchElapsed>=vomitAt&&drink){vomitAt=-1;drink.sickUntil=matchElapsed+1.3;drink.sickPoint={x:player.x,y:player.y,z:player.z,yaw:player.yaw};announce('FEELING SICK');sound(105,'triangle',.2,.04)}
 if(drink&&matchElapsed>=drink.until){drink=null;pints=0}if(fight&&here){for(const p of patrons){if(p.hp<=0)continue;const dx=player.x-p.x,dz=player.z-p.z,d=Math.hypot(dx,dz);p.yaw=Math.atan2(dx,dz);if(d>1.3){p.x+=dx/d*dt*.8;p.z+=dz/d*dt*.8;p.walk+=dt*6}if(d<1.6&&matchElapsed>=p.next){p.next=matchElapsed+1.4;p.swing=matchElapsed+.32;if(match!=='friend')hurt(16,p,false)}}const target=patrons.find(p=>p.hp>0);if(target){const dx=target.x-barman.x,dz=target.z-barman.z,d=Math.hypot(dx,dz);barman.yaw=Math.atan2(dx,dz);if(d>1.15){barman.x+=dx/d*dt*1.1;barman.z+=dz/d*dt*1.1;barman.walk+=dt*8}else if(matchElapsed>=(barman.next||0)){barman.next=matchElapsed+1;target.hp--;barman.swing=matchElapsed+.32}}else{fight=false;fightDone=true;announce('PUB BRAWL OVER · BARMAN WINS WITH YOU')}}
 const dist=Math.hypot(player.x-pub.x,player.z-pub.z);el('bbPubMarker').hidden=here;const angle=Math.atan2(pub.x-player.x,pub.z-player.z)-(player.yaw||0),arrows=['↑','↗','→','↘','↓','↙','←','↖'],direction=arrows[((Math.round(angle/(Math.PI/4))%8)+8)%8];el('bbPubMarker').textContent=direction+' '+(isJungle()?'JUNGLE TAVERN':'ARENA PUB')+' · '+Math.round(dist)+'m';el('bbPubMenu').hidden=!here;el('bbPubTitle').textContent=isJungle()?'THE JUNGLE TAVERN':'THE ARENA PUB';el('bbPubStatus').textContent=fight?'Brawl in progress · punch or fire button':'Barman · '+pints+' / 6 pints'+(drink?' · movement impaired':'')+(nearBar()?' · Joey Jones portrait':' · approach the bar');el('bbPint').disabled=!nearBar()||pints>=6||fight;el('bbInsult').hidden=!isJungle()||fight||fightDone||enteredAt<0||matchElapsed-enteredAt<5;el('bbPubPunch').hidden=!fight;
}
const oldUpdate=update;update=function(dt){const before=matchElapsed,wasX=player?.x,wasZ=player?.z;const out=oldUpdate(dt);const active=mode==='play'&&!paused&&!replayDraw;root.hidden=!active;el('bbTalk').hidden=match!=='friend'||(!window.BBTeamActive?.()&&friendState?.mode!=='duel');if(!active||el('bbTalk').hidden)el('bbTalkChoices').hidden=true;if(performance.now()>noticeUntil)el('bbTalkNotice').hidden=true;if(active&&(!pub||matchElapsed>before)){pubTick(matchElapsed>before?Math.min(.1,dt):0);if(drink&&match==='friend'&&Math.hypot(player.x-wasX,player.z-wasZ)>.01)translate(player,Math.sin(matchElapsed*2.7)*drink.pints*.06*dt,Math.cos(matchElapsed*2.1)*drink.pints*.06*dt,.34)}if(!allowed()){el('bbPubMarker').hidden=true;el('bbPubMenu').hidden=true}return out};

// Small framed, original low-poly wall art; the central portrait is A3 in world metres.
function pubPictures(x,y,z){
 const wall=z-3.5*pub.scale+.18;
 const picture=(cx,cy,w,h,rows,palette,gold=false)=>{
  const fx=x+cx,fz=wall,frame=gold?'#d7ac45':'#533d28';
  box(fx,y+cy-.025,fz,w+.055,h+.05,.035,frame);box(fx,y+cy,fz+.023,w,h,.018,'#b6c2b6');
  const rh=h/rows.length,cw=w/rows[0].length;
  for(let r=0;r<rows.length;r++)for(let c=0;c<rows[r].length;c++){const col=palette[rows[r][c]];if(col)box(fx-w/2+cw*(c+.5),y+cy+h-rh*(r+1),fz+.038,cw+.001,rh+.001,.009,col)}
 };
 picture(0,1.91,.297,.42,[
 'bbbbbbbbbb','bbddddddbb','bddddddddb','bddssssdDb','bdssssssdb','bdsesessdb','bdssssssdb','bdsmmssdbb','bbssssssbb','bbbssssbbb','brrrwwrrrb','rrrrwwrrrr','rrrrrrrrrr','rrrrrrrrrr'
 ],{b:'#a9bcb0',d:'#3c302a',D:'#594337',s:'#c79173',e:'#372d28',m:'#704a35',r:'#b72428',w:'#eee7d7'},true);
 picture(-2.25,1.89,.48,.34,['bbbbbbbb','bggggggb','bgwwwwgb','bgwrrwgb','bgwrrwgb','bgwwwwgb','bggggggb','bbbbbbbb'],{b:'#42505a',g:'#497b4c',w:'#ece9de',r:'#c82832'});
 picture(2.25,1.89,.48,.34,['bbbbbbbb','bbbbbbbb','bgbybbgb','gggygggg','gggggggg','ggwwgggg','gwwwwggg','gggggggg'],{b:'#7aa6b1',g:'#3e754b',y:'#e9c66d',w:'#d8d8bc'});
}
const priorPubMarkers=tacticalMarkers;
tacticalMarkers=function(c){
 const out=priorPubMarkers(c);
 if(pub&&allowed()&&map===JUNGLE_MAP&&Math.hypot(player.x-pub.x,player.z-pub.z)<90){
  const p=project(V(pub.x,pub.y+3.65,pub.z),c);
  if(p&&p.x>40&&p.x<W-40&&p.y>25&&p.y<H-25)labelTactic(p.x,p.y,'#ffd66a','JUNGLE TAVERN · '+Math.round(Math.hypot(player.x-pub.x,player.z-pub.z))+' m');
 }
 return out;
};
const oldDynamic=dynamicGeometry;dynamicGeometry=function(){const data=oldDynamic();if(!pub||!allowed())return data;if(vertices.length!==data.length)vertices=Array.from(data);const {x,y,z}=pub;const b=(dx,dy,dz,w,h,d,c)=>box(x+dx*pub.scale,y+dy,z+dz*pub.scale,w*pub.scale,h,d*pub.scale,c);const timber=isJungle()?'#88623b':'#e2d3b1';b(0,.01,0,7,.065,7,'#70513a');for(const q of pub.blocks){box(q[0],q[5],q[1],q[2],q[3],q[4],q[3]<.3?'#3f4339':timber)}for(const p of pub.fences)drawMetal(p);for(let i=-3;i<=3;i++){b(i,.08,-3.36,.1,2.55,.09,'#5c402c');b(-3.36,.08,i,.09,2.55,.1,'#5c402c');b(3.36,.08,i,.09,2.55,.1,'#5c402c')}b(0,2.93,0,7.6,.18,7.6,'#743d31');b(0,3.11,0,6.6,.25,6.6,'#65372d');b(0,2.3,3.64,2.2,.43,.09,'#443424');b(-2.15,1.25,3.64,1.55,.75,.05,'#b3d4ca');b(2.15,1.25,3.64,1.55,.75,.05,'#b3d4ca');for(const k of [-1,1]){b(k*2.15,1.25,3.67,.07,.75,.05,'#623d2b');b(k*2.15,1.60,3.67,1.55,.07,.05,'#623d2b')}b(0,1.03,-2.1,4.8,.12,.8,'#3b2b21');for(let i=-2;i<=2;i++){b(i*.65,1.15,-2.1,.12,.24,.14,'#dcac4f');b(i*.65,1.38,-2.1,.13,.035,.15,'#f5e1b4')}b(0,1.4,-3.31,5,.06,.36,'#65432d');for(let i=-3;i<=3;i++)b(i*.6,1.47,-3.22,.16,.44,.17,i%2?'#688358':'#b4843e');for(const dx of [-2.4,2.4]){b(dx,.0,1.9,.13,.75,.13,'#433225');b(dx,.75,1.9,.9,.13,.9,'#744a31')}
 pubPictures(x,y,z);for(const p of [barman,...patrons]){if(!p)continue;if(p.hp<=0){local(p,0,.03,0,.6,.22,1.5,'#4c4a49');continue}humanModel(p,{color:p===barman?'#f4f1df':'#79413d',secondary:'#344039',body:{fashion:1,build:0},appearance:{skinColor:'#c79b75',hair:'#48392f'}},p.walk||0,false);if(p.swing>matchElapsed)local(p,.23,1.15,.38,.16,.18,.50,'#c79b75')}
 if(drink?.sickUntil>matchElapsed&&drink.sickPoint){const t=1-clamp((drink.sickUntil-matchElapsed)/1.3,0,1);for(let i=0;i<7;i++){const u=clamp(t*1.7-i*.06,0,1);if(u>0&&u<1)local(drink.sickPoint,Math.sin(i*2.4)*u*.2,1.15*(1-u*u),.48+u*1.1,.05,.06,.07,'#b4ab64')}}
 return new Float32Array(vertices)};
})();
