/* Big Basher: mobile jump and 1v1 sky targets, rotating loadouts and jeep rounds. */
(function(){
'use strict';
if(window.BigBasherDuelAirV1)return;
window.BigBasherDuelAirV1=true;
const AIR_HITS=5,types=['UFO','HELICOPTER','AEROPLANE'];
let craft=[],duelJeepRole=null;
const activeDuel=()=>mode==='play'&&(match==='duel'||(match==='friend'&&!coopRun&&friendState?.mode==='duel'));
const originalReset=resetWorld;
function resetAir(){craft=types.map((type,i)=>({type,i,hits:0,crashAt:null,flashUntil:0,lap:0}));}
resetWorld=function(...args){const result=originalReset.apply(this,args);resetAir();duelJeepRole=null;return result};
resetAir();
const oldMoveControl=mobileMoveControl;
mobileMoveControl=function(el,host){if(el?.id==='jump')return;return oldMoveControl(el,host)};
const css=document.createElement('style');css.textContent=`
html.mobile-fps-layout #touch:not([hidden]) #jump:not([hidden]){
 display:block!important;position:absolute!important;z-index:5!important;
 right:calc(max(16px,env(safe-area-inset-right,0px)) + clamp(84px,24vw,115px) + 10px)!important;
 left:auto!important;top:auto!important;bottom:max(28px,env(safe-area-inset-bottom,0px))!important;
 width:clamp(54px,15vw,70px)!important;height:clamp(54px,15vw,70px)!important;
 font-size:12px!important;font-weight:950!important;color:#fff4d2!important;
 background:#315e83f5!important;border:2px solid #f4d57c!important;border-radius:50%!important;
 box-shadow:0 3px 8px #0009!important;pointer-events:auto!important;touch-action:none!important;
}
@media(max-height:440px){html.mobile-fps-layout #touch:not([hidden]) #jump:not([hidden]){
 right:calc(max(16px,env(safe-area-inset-right,0px)) + 93px)!important;
 bottom:12px!important;width:54px!important;height:54px!important
}}
`;document.head.appendChild(css);
// Preserve existing touch listeners: the real jump button stays in its original container.
if($('jump')?.parentNode!==$('touch')){$('touch').appendChild($('jump'));mobileHudHomes=mobileHudHomes.filter(x=>x.el!==$('jump'))}
function pose(a,t){
 const time=a.crashAt===null?t:a.crashAt, angle=time*(a.i===1?.20:.13)+a.i*2.094+a.lap*.74;
 const rr=19+a.i*2.8, p=V(Math.sin(angle)*rr,10.4+a.i*1.9+Math.sin(time*.7+a.i)*1.1,Math.cos(angle)*rr);
 if(a.crashAt!==null){const age=t-a.crashAt;p.y-=age*age*2.25;p.x+=Math.cos(angle)*age*2;p.z-=Math.sin(angle)*age*2}
 return p;
}
function updateCraft(t){for(const a of craft)if(a.crashAt!==null&&t-a.crashAt>=10){a.crashAt=null;a.hits=0;a.lap++;}}
function ellipseHit(o,d,p,rx,ry,rz){
 const x=(o.x-p.x)/rx,y=(o.y-p.y)/ry,z=(o.z-p.z)/rz,dx=d.x/rx,dy=d.y/ry,dz=d.z/rz;
 const aa=dx*dx+dy*dy+dz*dz,bb=x*dx+y*dy+z*dz,cc=x*x+y*y+z*z-1,disc=bb*bb-aa*cc;
 if(disc<0||aa<=0)return Infinity;const t=(-bb-Math.sqrt(disc))/aa;return t>=0?t:Infinity;
}
function airAim(o,d){
 if(!activeDuel()||d.y<.06)return null;
 updateCraft(matchElapsed);let best=null;
 for(const a of craft){if(a.crashAt!==null)continue;const p=pose(a,matchElapsed),r=a.i===0?4.6:a.i===1?4.2:4.7;
  const t=ellipseHit(o,d,p,r,1.8,r);if(t>65||!Number.isFinite(t)||best&&best.t<=t)continue;
  // Do not register through a solid wall or another player.
  let blocked=false;
  for(const b of cityPhysicsRay(o,d,t)){if(wallIsBroken(b))continue;const [x,z,w,h,depth,y=0]=b;
   if(rayBox(o,d,V(x-w/2,y,z-depth/2),V(x+w/2,y+h,z+depth/2),t)<t-.05){blocked=true;break}}
  if(blocked)continue;
  if(bots.some(b=>b.hp>0&&bodyRay(o,d,b,t)<t-.05))continue;
  best={a,p,t,point:add(o,mul(d,t))};
 }return best;
}
function hitAir(hit){
 const a=hit.a;if(a.crashAt!==null)return;
 a.hits++;a.flashUntil=matchElapsed+.14;
 if(a.hits===AIR_HITS){a.crashAt=matchElapsed;announce(a.type+' DOWN · 5/5 HITS');visualBlast(hit.p,3.8,true,'bazooka',false)}
 else {announce(a.type+' · '+a.hits+'/'+AIR_HITS+' HITS');sparkAt(hit.point,'#ffe38b',3)}
 hitMark=.18;
}
function oval(ctx,x,y,rx,ry,color){ctx.fillStyle=color;ctx.beginPath();ellipseSafe(ctx,x,y,rx,ry);ctx.fill()}
function polygon(ctx,pts,color){ctx.fillStyle=color;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()}
const oldSky=drawSkyVisitors;
drawSkyVisitors=function(c,state){
 if(!activeDuel()||replayDraw)return oldSky(c,state);
 const t=matchElapsed;updateCraft(t);
 for(const a of craft){
  const age=a.crashAt===null?0:t-a.crashAt,p=pose(a,t);
  if(a.crashAt!==null&&age>3.1)continue;
  const q=project(p,c);if(!q||q.y<-120||q.y>H+120||q.x<-150||q.x>W+150)continue;
  const r=clamp(q.scale*(a.i===0?4.6:a.i===1?4.2:4.7),15,Math.min(140,W*.27)),ctx=skyCtx,flash=t<a.flashUntil;
  ctx.save();ctx.translate(q.x,q.y);
  if(a.crashAt!==null){ctx.rotate(Math.sin(age*3)*.65+age*.3);for(let i=0;i<4;i++)oval(ctx,-r*.5-i*r*.47,-r*.1-i*r*.17,r*.19+i*2,r*.18+i*2,'rgba(48,52,55,.65)')}
  if(a.type==='UFO'){
   oval(ctx,0,0,r,r*.34,flash?'#fff5b4':'#768caa');oval(ctx,0,-r*.20,r*.48,r*.30,'#9bfbff');oval(ctx,0,r*.09,r*.85,r*.12,'#bed6ec');
   for(let j=-2;j<=2;j++)oval(ctx,j*r*.33,r*.12,r*.07,r*.055,'#ffe66e');
  }else if(a.type==='HELICOPTER'){
   polygon(ctx,[[-r*.9,.02*r],[-r*.95,-r*.12],[r*.24,-r*.11],[r*.24,r*.11]],'#64785f');oval(ctx,r*.27,0,r*.54,r*.28,flash?'#fff5b4':'#70886a');oval(ctx,r*.45,-r*.07,r*.28,r*.17,'#8bd3e6');
   ctx.fillStyle='#28343c';ctx.fillRect(-r*.76,-r*.4,r*1.52,Math.max(2,r*.055));ctx.fillRect(-r*.08,-r*.4,r*.10,r*.20);ctx.fillRect(-r*.42,r*.30,r*.95,r*.065);
  }else{
   polygon(ctx,[[-r,0],[-r*.45,-r*.13],[-r*.16,-r*.32],[r*.02,-r*.32],[r*.24,-r*.12],[r,0],[r*.54,r*.13],[-r*.56,r*.13]],flash?'#fff5b4':'#b0c1d3');
   polygon(ctx,[[-r*.18,0],[r*.26,-r*.62],[r*.44,-r*.62],[r*.20,0],[r*.44,r*.45],[r*.16,r*.45]],'#7c93ad');oval(ctx,r*.63,-r*.052,r*.23,r*.08,'#406682');
  }
  ctx.restore();
  if(a.crashAt===null){ctx.save();ctx.fillStyle='#112633dd';ctx.fillRect(q.x-r*.52,q.y+r*.47,r*1.04,7);for(let j=0;j<AIR_HITS;j++){ctx.fillStyle=j<AIR_HITS-a.hits?'#78ecad':'#48545c';ctx.fillRect(q.x-r*.5+j*r*.20,q.y+r*.47+1,r*.18,5)}ctx.restore()}
 }
};
const oldShoot=shoot;
shoot=function(...args){
 if(match==='duel'&&activeDuel()&&!paused&&!finishResult&&!player.rollT&&player.cooldown<=0&&player.reload<=0&&weaponSlot==='gun'&&!currentGun().melee&&player.ammo>0){
  const g=currentGun(),o=eye(),d=look(player.yaw,player.pitch),hit=airAim(o,d);
  if(hit){if(!(ownerEnabled&&powers.ammo))player.ammo--;player.cooldown=g.rate;kick=.10;addTrace(o,hit.point,g.color,.16,1.6);gunSound(g);hitAir(hit);if(!player.ammo)reloadWeapon();return}
 }return oldShoot.apply(this,args)
};
function roomHash(s){let h=0;for(const c of String(s||''))h=(Math.imul(h,31)+c.charCodeAt(0))>>>0;return h}
const rotatingGuns=['mini','bazooka','focus_rail','rapid9'];
const oldFriendStart=friendStart;
friendStart=function(s){
 const out=oldFriendStart(s);
 if(s.mode!=='duel')return out;
 const round=coopRoundNumber(s),hash=roomHash(s.code||friendRoomCode);
 const ids=rotatingGuns.filter(id=>item(guns,id));onlineGunId=ids[(hash+round-1)%ids.length]||'rifle';
 player.ammo=currentGun().mag;player.reload=0;
 duelJeepRole=round%5===0?((Math.floor(round/5)+hash)%2===0?'host':'guest'):null;
 if(duelJeepRole){const mine=(duelJeepRole==='host')===!!s.host;if(mine){vehicleOn='car';player.duelJeep=true}else if(bots[0])bots[0].duelJeep=true}
 $('swap').hidden=true;
 announce(currentGun().name.toUpperCase()+(duelJeepRole?(player.duelJeep?' · YOU HAVE THE JEEP':' · RIVAL HAS THE JEEP'):'')+' · ROUND '+round);
 friendHUD();return out;
};
const oldCycle=cycleWeapon;
cycleWeapon=function(...args){if(activeDuel()&&match==='friend'){announce('NEW WEAPON EACH ROUND');return}return oldCycle.apply(this,args)};
const oldFriendShoot=friendShoot;
friendShoot=function(...args){
 if(!activeDuel()||!friendState?.peerOnline||paused||!player||player.cooldown>0||player.reload>0||duelCountdown()||!player.ammo)return oldFriendShoot.apply(this,args);
 const g=currentGun(),o=eye(),d=look(player.yaw,player.pitch),hit=airAim(o,d);
 if(hit){player.ammo--;player.cooldown=.25;friendShot++;friendHit=false;addTrace(o,hit.point,g.color,.16,1.6);gunSound(g);kick=.10;hitAir(hit);if(!player.ammo)reloadWeapon();return}
 const prior=friendShot,result=oldFriendShoot.apply(this,args);
 if(friendShot!==prior&&g.id==='bazooka'){const r=raycast(o,d,42);visualBlast(r.point,2.1,false,'bazooka',false)}
 return result;
};
const oldFriendUpdate=friendUpdate;
friendUpdate=function(dt){const drive=activeDuel()&&player?.duelJeep&&!paused&&!duelCountdown(),x=player?.x,z=player?.z;
 const result=oldFriendUpdate(dt);if(drive&&player?.duelJeep&&Number.isFinite(x)&&Math.hypot(player.x-x,player.z-z)<1.5)translate(player,(player.x-x)*.24,(player.z-z)*.24,.34);return result};
const oldRobot=robotModel;
robotModel=function(b){if(activeDuel()&&b?.duelJeep&&b.hp>0){hqParkedVehicle({...b,type:'jeep',w:2.1,d:3.9,h:2.1,color:'#77845d'});return}return oldRobot(b)}
})();
