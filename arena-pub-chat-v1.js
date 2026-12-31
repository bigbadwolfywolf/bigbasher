/* Big Basher: quick battle chat and arena pubs. */
(function(){
'use strict';
if(window.BBArenaPub)return;window.BBArenaPub=true;
const phrases=['Hello, I like your gun','Let’s dance','Let’s shoot sky stuff'];
const root=document.createElement('div');root.id='bbBattleExtras';root.hidden=true;
root.innerHTML='<button id="bbTalk" type="button" class="btn">💬 TALK</button><div id="bbTalkChoices" hidden></div><div id="bbTalkNotice" role="status" hidden></div><div id="bbPubMarker" hidden></div><div id="bbPubMenu" hidden><b id="bbPubTitle">THE ARENA PUB</b><div id="bbPubStatus"></div><button id="bbPint" class="btn" type="button">BUY A PINT · £5</button><button id="bbInsult" class="btn" type="button" hidden>INSULT THE LOCALS</button><button id="bbPubPunch" class="btn" type="button" hidden>PUNCH</button></div>';
(document.querySelector('main')||document.body).appendChild(root);
const style=document.createElement('style');style.textContent='#bbBattleExtras{position:fixed;top:max(75px,env(safe-area-inset-top));right:12px;z-index:90;width:min(230px,48vw);display:flex;flex-direction:column;align-items:flex-end;gap:6px;pointer-events:none;color:#f5f3e7;font-size:12px}#bbBattleExtras[hidden],#bbBattleExtras [hidden]{display:none!important}#bbBattleExtras button{pointer-events:auto;font-weight:850;font-size:12px;min-height:34px;padding:5px 9px;white-space:normal}#bbTalkChoices,#bbPubMenu,#bbTalkNotice{pointer-events:auto;background:#182a36ed;border:1px solid #d5b66d;border-radius:9px;padding:8px;display:grid;gap:6px;max-width:100%;box-shadow:0 4px 12px #0008}#bbPubMarker{background:#332b20dc;padding:5px 8px;border-radius:7px;letter-spacing:.04em}#bbPubStatus{font-size:11px;line-height:1.35}@media(max-height:440px){#bbBattleExtras{top:48px;right:6px;width:175px}#bbBattleExtras button{min-height:28px;font-size:11px;padding:4px 6px}}';document.head.appendChild(style);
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
function findSite(){
 if(!allowed()||pub||(siteAttempted&&matchElapsed<siteAttempted))return;
 // Wait until the insertion has actually ended, so the pub is placed near the playable start.
 if(map===JUNGLE_MAP&&(insertionActive()||playerChute||player.y>5))return;
 siteAttempted=matchElapsed+3;
 const L=LIMIT,gr=(x,z)=>map===JUNGLE_MAP?jungleGrade(x,z):0,jungle=map===JUNGLE_MAP;
 const options=[];
 if(jungle){
  // Prefer dry, level ground near the player rather than one distant fixed location.
  const p={x:player.x,z:player.z},heading=player.yaw||0;
  for(const r of [16,22,30,40,52,66])for(const off of [Math.PI/2,-Math.PI/2,.90,-.90,2.15,-2.15,0,Math.PI]){
   const a=heading+off;options.push([p.x+Math.sin(a)*r,p.z+Math.cos(a)*r])
  }
  options.push([40,81],[55,80],[36,102],[65,100],[24,95],[20,70],[0,30],[-12,35]);
 }else options.push([L-6,L-7],[-L+6,L-7],[L-6,-L+7],[-L+6,-L+7],[0,L-5],[L-5,0]);
 const missionSites=jungle?[...(captureAssets||[]),...(missionPoints||[]),extractionRun?.pad,extractionRun?.rescueZone,jobRun?.exit,jobRun?.build].filter(a=>a&&Number.isFinite(a.x)&&Number.isFinite(a.z)):[];
 for(const [x,z] of options){
  if(x<-L+5||x>L-5||z<worldMinZ()+5||z>L-6)continue;
  if(jungle&&(Math.hypot(player.x-x,player.z-z)<11||missionSites.some(a=>Math.hypot(a.x-x,a.z-z)<10)))continue;
  const y=gr(x,z);let good=true;
  const footprint=cityPhysicsBounds(x-4.1,z-4.1,x+4.1,z+5.4);
  for(const q of footprint){
   if(wallIsBroken(q))continue;
   if(Math.abs(x-q[0])<4.1+q[2]/2&&q[1]+q[4]/2>z-4.1&&q[1]-q[4]/2<z+5.4&&(q[5]||0)<y+3.3&&(q[5]||0)+q[3]>y+.05){good=false;break}
  }
  if(!good)continue;
  for(const dx of [-3.7,0,3.7])for(const dz of [-3.7,0,3.7,5]){const xx=x+dx,zz=z+dz;
   if(Math.abs(gr(xx,zz)-y)>.5||blocked(xx,zz,y,.55,3.2)||jungle&&(inRiver(xx,zz)||realCanyon()&&canyonInsideXZ({x:xx,z:zz})||bridgeFootprint(xx,zz)))good=false
  }
  if(!good)continue;
 const block=(dx,dz,w,h,d,dy=0)=>[x+dx,z+dz,w,h,d,y+dy,'bbPub'];
 pub={x,z,y,blocks:[block(-3.5,0,.24,2.7,7),block(3.5,0,.24,2.7,7),block(0,-3.5,7,2.7,.24),block(-2.2,3.5,2.6,2.7,.24),block(2.2,3.5,2.6,2.7,.24),block(0,3.5,1.8,.55,.24,2.15),block(0,0,7.3,.22,7.3,2.7),block(0,-2.1,4.4,1.02,.58)]};
 barman={x,y,z:z-2.85,yaw:0,walk:0,hp:99};patrons=[{x:x-2.2,y,z:z+.25,yaw:1,hp:3,walk:0},{x:x+2.2,y,z:z+.25,yaw:-1,hp:3,walk:0},{x:x+1.6,y,z:z+1.9,yaw:3,hp:3,walk:0}];break;
 }}
const oldPhysics=cityPhysicsBounds;cityPhysicsBounds=function(x0,z0,x1,z1){const a=oldPhysics(x0,z0,x1,z1);if(!pub||!allowed()||x1<pub.x-4||x0>pub.x+4||z1<pub.z-4||z0>pub.z+4)return a;return [...a,...pub.blocks]};
function atPub(){return pub&&Math.abs(player.x-pub.x)<3.35&&Math.abs(player.z-pub.z)<3.35&&Math.abs(player.y-pub.y)<2}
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
 const dist=Math.hypot(player.x-pub.x,player.z-pub.z);el('bbPubMarker').hidden=here;const angle=Math.atan2(pub.x-player.x,pub.z-player.z)-(player.yaw||0),arrows=['↑','↗','→','↘','↓','↙','←','↖'],direction=arrows[((Math.round(angle/(Math.PI/4))%8)+8)%8];el('bbPubMarker').textContent=direction+' '+(isJungle()?'JUNGLE TAVERN':'ARENA PUB')+' · '+Math.round(dist)+'m';el('bbPubMenu').hidden=!here;el('bbPubTitle').textContent=isJungle()?'THE JUNGLE TAVERN':'THE ARENA PUB';el('bbPubStatus').textContent=fight?'Brawl in progress · punch or fire button':pints+' / 6 pints'+(drink?' · movement impaired':'')+(nearBar()?'':' · approach the bar');el('bbPint').disabled=!nearBar()||pints>=6||fight;el('bbInsult').hidden=!isJungle()||fight||fightDone||enteredAt<0||matchElapsed-enteredAt<5;el('bbPubPunch').hidden=!fight;
}
const oldUpdate=update;update=function(dt){const before=matchElapsed,wasX=player?.x,wasZ=player?.z;const out=oldUpdate(dt);const active=mode==='play'&&!paused&&!replayDraw;root.hidden=!active;el('bbTalk').hidden=match!=='friend'||(!window.BBTeamActive?.()&&friendState?.mode!=='duel');if(!active||el('bbTalk').hidden)el('bbTalkChoices').hidden=true;if(performance.now()>noticeUntil)el('bbTalkNotice').hidden=true;if(active&&matchElapsed>before){pubTick(Math.min(.1,dt));if(drink&&match==='friend'&&Math.hypot(player.x-wasX,player.z-wasZ)>.01)translate(player,Math.sin(matchElapsed*2.7)*drink.pints*.06*dt,Math.cos(matchElapsed*2.1)*drink.pints*.06*dt,.34)}if(!allowed()){el('bbPubMarker').hidden=true;el('bbPubMenu').hidden=true}return out};
const oldDynamic=dynamicGeometry;dynamicGeometry=function(){const data=oldDynamic();if(!pub||!allowed())return data;if(vertices.length!==data.length)vertices=Array.from(data);const {x,y,z}=pub;const b=(dx,dy,dz,w,h,d,c)=>box(x+dx,y+dy,z+dz,w,h,d,c);const timber=isJungle()?'#88623b':'#e2d3b1';b(0,.01,0,7,.065,7,'#70513a');for(const q of pub.blocks){box(q[0],q[5],q[1],q[2],q[3],q[4],q[3]<.3?'#3f4339':timber)}for(let i=-3;i<=3;i++){b(i,.08,-3.36,.1,2.55,.09,'#5c402c');b(-3.36,.08,i,.09,2.55,.1,'#5c402c');b(3.36,.08,i,.09,2.55,.1,'#5c402c')}b(0,2.93,0,7.6,.18,7.6,'#743d31');b(0,3.11,0,6.6,.25,6.6,'#65372d');b(0,2.3,3.64,2.2,.43,.09,'#443424');b(-2.15,1.25,3.64,1.55,.75,.05,'#b3d4ca');b(2.15,1.25,3.64,1.55,.75,.05,'#b3d4ca');for(const k of [-1,1]){b(k*2.15,1.25,3.67,.07,.75,.05,'#623d2b');b(k*2.15,1.60,3.67,1.55,.07,.05,'#623d2b')}b(0,1.03,-2.1,4.8,.12,.8,'#3b2b21');for(let i=-2;i<=2;i++){b(i*.65,1.15,-2.1,.12,.24,.14,'#dcac4f');b(i*.65,1.38,-2.1,.13,.035,.15,'#f5e1b4')}b(0,1.4,-3.31,5,.06,.36,'#65432d');for(let i=-3;i<=3;i++)b(i*.6,1.47,-3.22,.16,.44,.17,i%2?'#688358':'#b4843e');for(const dx of [-2.4,2.4]){b(dx,.0,1.9,.13,.75,.13,'#433225');b(dx,.75,1.9,.9,.13,.9,'#744a31')}
 for(const p of [barman,...patrons]){if(!p)continue;if(p.hp<=0){local(p,0,.03,0,.6,.22,1.5,'#4c4a49');continue}humanModel(p,{color:p===barman?'#ede7d8':'#79413d',secondary:'#344039',body:{fashion:1,build:0},appearance:{skinColor:'#c79b75',hair:'#48392f'}},p.walk||0,false);if(p.swing>matchElapsed)local(p,.23,1.15,.38,.16,.18,.50,'#c79b75')}
 if(drink?.sickUntil>matchElapsed&&drink.sickPoint){const t=1-clamp((drink.sickUntil-matchElapsed)/1.3,0,1);for(let i=0;i<7;i++){const u=clamp(t*1.7-i*.06,0,1);if(u>0&&u<1)local(drink.sickPoint,Math.sin(i*2.4)*u*.2,1.15*(1-u*u),.48+u*1.1,.05,.06,.07,'#b4ab64')}}
 return new Float32Array(vertices)};
})();
