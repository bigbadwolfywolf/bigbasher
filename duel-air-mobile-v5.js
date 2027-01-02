/* Big Basher: mobile controls, duel aircraft, survivors, rocket jumps and destructible moon. */
(function(){
'use strict';
if(window.BigBasherDuelAirV2)return;window.BigBasherDuelAirV2=true;
const AIR_HITS=5,types=['UFO','HELICOPTER','AEROPLANE'];
let craft=null,duelJeepRole=null,npcs=[],rockets=[],moonHits=0,moonBreak=-1,moonDirection=null,events=[],eventSeq=0,peerSeq=0,hazard=0,lastHazard=-99,respawnSeq=0,originalBlocks=new Map();
const activeDuel=()=>mode==='play'&&(match==='duel'||(match==='friend'&&!coopRun&&friendState?.mode==='duel'));
const online=()=>match==='friend';
const showAircraft=()=>activeDuel()||(mode==='play'&&match==='friend'&&!!window.BBTeamActive?.());
function restoreTerrain(){let rebuild=originalBlocks.has(map);for(const [m,b] of originalBlocks)arenas[m].blocks=b;originalBlocks.clear();return rebuild}
function resetAir(){craft=null;npcs=[];rockets=[];moonHits=0;moonBreak=-1;moonDirection=null;events=[];eventSeq=peerSeq=hazard=respawnSeq=0;lastHazard=-99;duelJeepRole=null}
const originalReset=resetWorld;
resetWorld=function(...args){const rebuild=restoreTerrain(),result=originalReset.apply(this,args);resetAir();if(rebuild&&mode==='play')buildMap(true);return result};
const priorLobby=lobby;lobby=function(...args){restoreTerrain();return priorLobby.apply(this,args)};
const priorEnd=friendEnd;friendEnd=function(...args){restoreTerrain();return priorEnd.apply(this,args)};
function timeNow(){return matchElapsed}
function updateCraft(t){const slot=Math.floor(t/24);if(!craft||craft.slot!==slot){const i=slot%3;craft={slot,i,type:types[i],hits:0,crashAt:null,flashUntil:0,crashPos:null};}return craft}
function pose(a,t){const time=a.crashAt===null?t:a.crashAt,angle=time*(a.i===1?.18:.12)+a.slot*2.094,rr=17+a.i*2.2;const p=a.crashPos?{...a.crashPos}:V(Math.sin(angle)*rr,10.5+a.i*1.6+Math.sin(time*.7+a.i)*.8,Math.cos(angle)*rr);if(a.crashAt!==null){const age=t-a.crashAt;p.y-=age*age*2.25;p.x+=Math.cos(angle)*age*2;p.z-=Math.sin(angle)*age*2}return p}
function ellipseHit(o,d,p,rx,ry,rz){const x=(o.x-p.x)/rx,y=(o.y-p.y)/ry,z=(o.z-p.z)/rz,dx=d.x/rx,dy=d.y/ry,dz=d.z/rz;const aa=dx*dx+dy*dy+dz*dz,bb=x*dx+y*dy+z*dz,cc=x*x+y*y+z*z-1,disc=bb*bb-aa*cc;if(disc<0||aa<=0)return Infinity;const t=(-bb-Math.sqrt(disc))/aa;return t>=0?t:Infinity}
function clearSky(o,d,t){for(const b of cityPhysicsRay(o,d,t)){if(wallIsBroken(b))continue;const [x,z,w,h,depth,y=0]=b;if(rayBox(o,d,V(x-w/2,y,z-depth/2),V(x+w/2,y+h,z+depth/2),t)<t-.05)return false}return !bots.some(b=>b.hp>0&&bodyRay(o,d,b,t)<t-.05)}
function moonDir(){const s=skyState(),az=Math.PI*(1+.68*s.phase),el=.22+.44*Math.sin(Math.PI*clamp(s.phase/.72,0,1));return V(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el))}
function skyAim(o,d){if(d.y<.06)return null;const t=timeNow(),a=updateCraft(t),p=pose(a,t);let best=null;if(a.crashAt===null&&t%24<18){const distance=ellipseHit(o,d,p,4.6,1.8,4.6);if(distance<65&&clearSky(o,d,distance))best={kind:'air',id:a.slot,t:distance,point:add(o,mul(d,distance))}}if(moonBreak<0){const dir=moonDir(),mp=add(o,mul(dir,65)),distance=ellipseHit(o,d,mp,3.8,3.8,3.8);if(distance<70&&(!best||distance<best.t)&&clearSky(o,d,distance))best={kind:'moon',id:0,t:distance,point:add(o,mul(d,distance))}}return best}
function sendEvent(kind,id,p){if(!online())return;events.push([++eventSeq,kind,id,...[p.x,p.y,p.z].map(n=>Math.round(n*100)/100)]);if(events.length>32)events.shift()}
function spawnSurvivors(a,p){const count=a.i===0?1:2;for(let j=0;j<count;j++){let x=clamp(p.x+(j?2:-2),-LIMIT+2,LIMIT-2),z=clamp(p.z+(j?1.5:-1.5),-LIMIT+2,LIMIT-2);for(let n=0;n<12&&blocked(x,z,0,.4,2);n++){x*=.87;z*=.87}npcs.push({id:a.slot*3+j,x,z,y:Math.max(7,p.y),yaw:0,hp:3,alien:a.i===0,landed:false,walk:0,fireAt:timeNow()+4+j*.4,flash:0})}npcs=npcs.filter(n=>n.hp>0).slice(-8)}
function airHit(id,p){const a=updateCraft(timeNow());if(a.slot!==id||a.crashAt!==null)return;a.hits++;a.flashUntil=timeNow()+.16;if(a.hits>=AIR_HITS){a.crashPos=pose(a,timeNow());a.crashAt=timeNow();visualBlast(a.crashPos,3.8,true,'bazooka',false);spawnSurvivors(a,a.crashPos);announce(a.type+' DOWN · '+(a.i===0?'ALIEN BEAMING IN':'TWO SOLDIERS PARACHUTING IN'))}else{announce(a.type+' · '+a.hits+'/'+AIR_HITS+' HITS');sparkAt(p,'#ffe38b',3)}}
function moonHit(p){if(moonBreak>=0)return;moonHits++;if(moonHits>=5){moonBreak=timeNow();moonDirection=moonDir();announce('MOON SHATTERED!')}else announce('MOON · '+moonHits+'/5 HITS')}
function npcHit(id,p){const n=npcs.find(n=>n.id===id&&n.hp>0);if(!n)return;n.hp--;n.flash=.23;sparkAt(p,n.alien?'#b4ff72':'#ffe6b4',4);if(!n.hp){visualBlast(V(n.x,n.y+1,n.z),.9,false,'arena-core',true);announce(n.alien?'ALIEN DEFEATED':'SOLDIER DEFEATED')}}
function hitSpecial(h,share=true){if(h.kind==='air')airHit(h.id,h.point);else if(h.kind==='moon')moonHit(h.point);else if(h.kind==='npc')npcHit(h.id,h.point);if(share){sendEvent(h.kind,h.id,h.point);hitMark=.18}}
function target(o,d){let h=skyAim(o,d),max=h?h.t:worldRay(o,d,65);for(const n of npcs){if(n.hp<=0)continue;const t=bodyRay(o,d,n,max);if(t<max-.01&&t>(.01)){if(!bots.some(b=>b.hp>0&&bodyRay(o,d,b,t)<t-.01)){max=t;h={kind:'npc',id:n.id,t,point:add(o,mul(d,t))}}}}return h}
function splitTerrain(p){if(!activeDuel()||map===CITY_MAP||map===JUNGLE_MAP)return;const blocks=arenas[map].blocks,next=[];let changed=false;for(const b of blocks){const [x,z,w,h,d,y=0,kind]=b;const l=x-w/2,r=x+w/2,f=z-d/2,k=z+d/2,il=Math.max(l,p.x-1),ir=Math.min(r,p.x+1),iff=Math.max(f,p.z-1),ik=Math.min(k,p.z+1);if(kind||y!==0||h>2.65||p.y>h+1||p.y<-.1||ir-il<.10||ik-iff<.10){next.push(b);continue}changed=true;const part=(a,c,e,g)=>{if(c-a>.08&&g-e>.08)next.push([(a+c)/2,(e+g)/2,c-a,h,g-e,0])};part(l,il,f,k);part(ir,r,f,k);part(il,ir,f,iff);part(il,ir,ik,k)}if(changed){if(!originalBlocks.has(map))originalBlocks.set(map,blocks);arenas[map].blocks=next;buildMap(true);wallFragments(p,9)}}
function detonate(p,local=true,h=null){visualBlast(p,1.42,false,'bazooka',false);splitTerrain(p);if(!local)return;if(h)hitSpecial(h);for(const n of npcs){if(n.hp>0&&(!h||h.kind!=='npc'||h.id!==n.id)&&Math.abs(n.x-p.x)<=1&&Math.abs(n.z-p.z)<=1&&Math.abs(n.y+1-p.y)<=2){const z={kind:'npc',id:n.id,point:p};hitSpecial(z)}}const rival=bots[0],near=rival&&rival.hp>0&&Math.abs(rival.x-p.x)<=1.05&&Math.abs(rival.z-p.z)<=1.05&&Math.abs(rival.y+1-p.y)<=2;if(online()){friendShot++;friendHit=!!near;sendEvent('blast',0,p)}else if(near)hitBot(rival,72,false,false,'bazooka');const ground=floorAt(player.x,player.z,player.y+.1);if(p.y<=ground+.45&&Math.hypot(p.x-player.x,p.z-player.z)<=2.1&&player.y<=ground+.2){player.vy=Math.sqrt(2*17.8*(online()?1:(arenas[map].gravity||1))*3)+.12;announce('ROCKET JUMP · 3m')}}
function fireRocket(o,d,h,g){const r=h?{distance:h.t,point:h.point}:raycast(o,d,55);rockets.push({p:{...o},d,remaining:Math.max(.15,r.distance??len(sub(r.point,o))),end:r.point,h,local:true});if(rockets.length>8)rockets.shift()}
function consume(g){if(!(ownerEnabled&&powers.ammo)||online())player.ammo--;player.cooldown=online()?Math.max(.25,g.id==='bazooka'?.7:0):g.rate;kick=g.id==='bazooka'?.24:.10;gunSound(g);if(!player.ammo)reloadWeapon()}
function fireDuel(g,o,d){const h=target(o,d);if(g.id==='bazooka'){consume(g);fireRocket(o,d,h,g);return true}if(!h)return false;consume(g);if(online()){friendShot++;friendHit=false}addTrace(o,h.point,g.color,.16,1.6);hitSpecial(h);return true}
function updateHazards(dt){const t=timeNow();updateCraft(t);for(let j=rockets.length-1;j>=0;j--){const r=rockets[j],step=Math.min(r.remaining,dt*38),next=add(r.p,mul(r.d,step));if(step>0)addTrace(r.p,next,'#ffb96e',.12,2);r.p=next;r.remaining-=step;if(r.remaining<=.001){rockets.splice(j,1);detonate(r.end,r.local,r.h)}}for(const n of npcs){if(n.hp<=0)continue;n.flash=Math.max(0,n.flash-dt);if(!n.landed){const f=floorAt(n.x,n.z,n.y);n.y=Math.max(f,n.y-dt*(n.alien?6:3));if(n.y<=f+.02){n.landed=true;n.fireAt=t+.8}continue}const rival=bots[0],targets=[player,...(rival?.hp>0?[rival]:[])].filter(q=>q.hp>0),p=targets.sort((a,b)=>Math.hypot(a.x-n.x,a.z-n.z)-Math.hypot(b.x-n.x,b.z-n.z))[0];if(!p)continue;const dx=p.x-n.x,dz=p.z-n.z,dist=Math.hypot(dx,dz);n.yaw=Math.atan2(dx,dz);if(dist>5){translate(n,dx/Math.max(1,dist)*dt*2.1,dz/Math.max(1,dist)*dt*2.1,.38);n.walk+=dt*8;n.y=floorAt(n.x,n.z,n.y+.3)}if(t>=n.fireAt&&dist<24){const o=V(n.x,n.y+1.35,n.z),dest=V(p.x,p.y+1,p.z);if(lineClear(o,dest)){n.fireAt=t+1.25+(n.id%2)*.25;addTrace(o,dest,n.alien?'#a7ff72':'#ffb66d',.18,1.8);if(p===player){if(online()){if(t-lastHazard>=.85){hazard++;lastHazard=t;damageFlash=.2;shake=.07}}else{const oldScore=rivalScore;hurt(40,{...n,name:n.alien?'ALIEN':'SOLDIER'},true);rivalScore=oldScore}}else if(!online()){p.hp=Math.max(0,p.hp-8);p.flash=.16;if(!p.hp){p.respawn=2.3;visualBlast(V(p.x,p.y+1,p.z),1,false,'arena-core',true)}}}else n.fireAt=t+.35}}}
window.BBQuickChatSend=function(id){if(coopRun)return bb73SendChat(id);if(!activeDuel()||!online()||!Number.isInteger(id)||id<0||id>=18)return false;sendEvent('chat',id,V(0,0,0));return true};
function validEvent(e){return Array.isArray(e)&&e.length===6&&Number.isInteger(e[0])&&e[0]>0&&e[0]<=100000&&['air','moon','npc','blast','chat'].includes(e[1])&&Number.isInteger(e[2])&&e[2]>=0&&e[2]<=100&&e.slice(3).every(n=>typeof n==='number'&&Number.isFinite(n)&&Math.abs(n)<=100)}
const oldNetwork=coopNetworkState;coopNetworkState=function(){return activeDuel()&&online()?{airEvents:events,hazard}:oldNetwork()};
const oldReceive=friendReceive;friendReceive=function(s){const prev=duelRound,wasDead=!!friendState?.me?.respawnUntil;const out=oldReceive(s);if(activeDuel()&&s.mode==='duel'&&!s.ended&&!s.countdown){if(s.me?.respawnUntil){if(!wasDead||prev!==duelRound){stopInput();rockets=[];friendHit=false;}Object.assign(player,{x:s.me.x,y:s.me.y,z:s.me.z,yaw:s.me.yaw,pitch:0,vy:0,hp:0});}else if(wasDead&&prev===duelRound){Object.assign(player,{x:s.me.x,y:s.me.y,z:s.me.z,yaw:s.me.yaw,pitch:0,vy:0,ammo:currentGun().mag,reload:0,cooldown:0});stopInput();}}if(!activeDuel()||s.mode!=='duel'||s.countdown||s.ended)return out;if(prev!==duelRound)peerSeq=0;for(const e of (Array.isArray(s.peer?.airEvents)?s.peer.airEvents:[]).filter(validEvent).sort((a,b)=>a[0]-b[0])){if(e[0]<=peerSeq)continue;peerSeq=e[0];const [seq,kind,id,x,y,z]=e,p=V(x,y,z);if(kind==='chat'){window.BBQuickChatReceive?.(s.peerName,id);continue}if(kind==='blast')detonate(p,false);else hitSpecial({kind,id,point:p},false)}const next=s.me?.hazardRespawn||0;if(next>respawnSeq){respawnSeq=next;Object.assign(player,{x:s.me.x,y:s.me.y,z:s.me.z,vy:0,yaw:s.me.yaw,pitch:0});player.ammo=currentGun().mag;announce(s.me?.respawnUntil?'RE-SPAWNING':'RESPAWN · ARENA HAZARD')}return out};
const oldUpdate=update;update=function(dt){const before=matchElapsed,out=oldUpdate(dt);if(activeDuel()&&!paused&&!finishResult&&matchElapsed>before)updateHazards(Math.min(dt,.1));return out};
function oval(ctx,x,y,rx,ry,color){ctx.fillStyle=color;ctx.beginPath();ellipseSafe(ctx,x,y,rx,ry);ctx.fill()}
function polygon(ctx,pts,color){ctx.fillStyle=color;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()}
function grad(ctx,r,stops){const g=ctx.createLinearGradient(0,-r*.45,0,r*.45);stops.forEach(([p,c])=>g.addColorStop(p,c));return g}
// Scaled vector silhouettes: layered metal, glazing, seams and animated navigation lights.
function craftArt(ctx,a,r,t,flash){
 ctx.save();ctx.scale(r,r);
 const cubes=[],faces=[],yaw=.55+Math.sin(t*.38)*.65,tilt=.24,cy=Math.cos(yaw),sy=Math.sin(yaw),ct=Math.cos(tilt),st=Math.sin(tilt);
 const C=(x,y,z,w,h,d,c)=>cubes.push({x,y,z,w,h,d,c});
 const metal='#9fadba',dark='#415262',glass='#67cce5',edge='#dbe8ec',red='#f86f66',green='#98f4a5';
 if(a.i===0){
  C(0,0,0,1.82,.18,.84,metal);C(0,0,0,.84,.18,1.82,metal);C(0,.09,0,1.36,.15,1.36,edge);C(0,-.12,0,1.15,.13,1.15,dark);C(0,.29,0,.72,.28,.70,glass);C(0,.46,0,.46,.07,.46,edge);
  for(const side of [-1,1]){C(side*.78,.03,0,.14,.1,.34,green);C(0,.03,side*.78,.34,.1,.14,green);C(side*.56,-.1,.56,.18,.14,.18,'#f6c76f');C(side*.56,-.1,-.56,.18,.14,.18,'#f6c76f')}
 }else if(a.i===1){
  C(0,0,0,.57,.47,1.25,'#697e6d');C(0,.04,.40,.51,.30,.30,glass);C(0,.04,-.79,.15,.16,.65,'#677b6c');C(0,.24,-1.03,.13,.44,.15,dark);C(0,.34,-1.03,.49,.06,.12,metal);C(0,.32,-.07,.24,.29,.24,dark);
  for(const side of [-1,1]){C(side*.34,-.30,0,.08,.08,1.15,dark);C(side*.27,-.21,.19,.09,.26,.10,metal);C(side*.27,-.21,-.34,.09,.26,.1,metal);C(side*.294,0,-.2,.025,.20,.34,glass)}
  const rotor=.08*Math.sin(t*22);C(0,.49,.03,1.98,.055,.12+rotor,dark);C(0,.49,.03,.10,.055,1.85,dark);
 }else{
  C(0,0,0,.35,.30,1.78,edge);C(0,.03,.88,.22,.20,.31,metal);C(0,.19,.42,.29,.18,.45,glass);
  C(0,-.035,-.05,1.90,.105,.54,metal);C(0,-.02,-.73,.90,.10,.28,edge);C(0,.26,-.73,.12,.44,.22,dark);
  for(const side of [-1,1]){C(side*.42,-.12,.02,.22,.23,.58,dark);C(side*.93,.02,-.04,.09,.10,.12,side<0?red:green);C(side*.42,-.11,-.30,.16,.16,.10,'#f6a45a')}
 }
 const project3=(x,y,z)=>{let xx=x*cy+z*sy,zz=-x*sy+z*cy;return [xx,-y*ct+zz*st,zz*ct+y*st]};
 const sides=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]],shade=[.72,.82,.91,1.08,.80,1];
 for(const b of cubes){const p=[];for(const y of [-1,1])for(const z of [-1,1])for(const x of [-1,1])p.push(project3(b.x+x*b.w/2,b.y+y*b.h/2,b.z+z*b.d/2));for(let k=0;k<6;k++){const pts=sides[k].map(n=>p[n]);const n=(pts[1][0]-pts[0][0])*(pts[2][1]-pts[0][1])-(pts[1][1]-pts[0][1])*(pts[2][0]-pts[0][0]);if(n>=0)continue;const col=b.c.match(/\w\w/g).map(x=>Math.min(255,Math.round(parseInt(x,16)*shade[k])));faces.push({pts,depth:pts.reduce((s,p)=>s+p[2],0)/4,col:flash?'#ffe3a2':'rgb('+col.join(',')+')'})}}
 faces.sort((a,b)=>a.depth-b.depth);for(const f of faces)polygon(ctx,f.pts.map(p=>p.slice(0,2)),f.col);
 ctx.restore();
}
window.BB134CraftArt=craftArt;
const oldSky=drawSkyVisitors;drawSkyVisitors=function(c,state){if(!showAircraft()||replayDraw)return oldSky(c,state);const t=timeNow(),a=updateCraft(t),age=a.crashAt===null?0:t-a.crashAt;if((a.crashAt===null&&t%24>=18)||age>3.1)return;const p=pose(a,t),q=project(p,c);if(!q||q.y<-120||q.y>H+120||q.x<-150||q.x>W+150)return;const r=clamp(q.scale*4.6,15,Math.min(140,W*.27)),ctx=skyCtx;ctx.save();ctx.translate(q.x,q.y);if(a.crashAt!==null){ctx.rotate(Math.sin(age*3)*.65+age*.3);for(let i=0;i<5;i++)oval(ctx,-r*.4-i*r*.4,-r*.1-i*r*.15,r*.15+i*2,r*.18+i*2,'#303a466e')}craftArt(ctx,a,r,t,t<a.flashUntil);ctx.restore();if(a.crashAt===null){ctx.fillStyle='#10212ddd';ctx.fillRect(q.x-r*.52,q.y+r*.52,r*1.04,7);for(let j=0;j<5;j++){ctx.fillStyle=j<5-a.hits?'#78ecad':'#48545c';ctx.fillRect(q.x-r*.5+j*r*.20,q.y+r*.52+1,r*.18,5)}}};
const priorSkyBody=skyBody;skyBody=function(c,dir,size,col,halo,alpha,moon=false){if(!activeDuel()||!moon)return priorSkyBody(c,dir,size,col,halo,alpha,moon);if(moonBreak<0){priorSkyBody(c,dir,size,col,halo,Math.max(.40,alpha),true);if(moonHits){const q=project(add(c.o,mul(dir,65)),c);if(q){const r=clamp(size*q.scale,7,H*.18);skyCtx.strokeStyle='#4a5b70';skyCtx.lineWidth=1.3;for(let i=0;i<moonHits;i++){const a=i*2.1;skyCtx.beginPath();skyCtx.moveTo(q.x,q.y);skyCtx.lineTo(q.x+Math.cos(a+.25)*r*.48,q.y+Math.sin(a+.25)*r*.48);skyCtx.lineTo(q.x+Math.cos(a)*r,q.y+Math.sin(a)*r);skyCtx.stroke()}}}return}const age=timeNow()-moonBreak;if(age>4)return;const q=project(add(c.o,mul(moonDirection||dir,65)),c);if(!q)return;const r=clamp(size*q.scale,7,H*.18);skyCtx.save();skyCtx.globalAlpha=clamp(1-age/4,0,1);for(let i=0;i<18;i++){const a=i*2.39996,rr=r*(.25+age*(1.1+(i%4)*.18)),x=q.x+Math.cos(a)*rr,y=q.y+Math.sin(a)*rr+age*age*r*.15,s=r*(.12+(i%3)*.045);polygon(skyCtx,[[x-s,y-s*.5],[x+s*.6,y-s],[x+s,y+s*.5],[x-s*.5,y+s]],i%2?'#c3d2e3':'#8c9fb8')}skyCtx.restore()};
const oldDynamic=dynamicGeometry;dynamicGeometry=function(){const data=oldDynamic();if(!activeDuel()||replayDraw||!npcs.length&&!rockets.length)return data;if(vertices.length!==data.length)vertices=Array.from(data);for(const n of npcs){if(n.hp<=0)continue;const green=n.flash?'#e7ffad':'#90c96c',suit=n.alien?'#415950':'#61704b';if(n.alien){local(n,0,.80,0,.44,.60,.29,suit);local(n,0,1.43,0,.58,.48,.43,green);for(const s of [-1,1]){local(n,s*.15,1.66,.22,.13,.12,.04,'#111f23');local(n,s*.14,.12,0,.18,.70,.18,'#304039');local(n,s*.34,.92,.16,.13,.40,.16,green)}local(n,.30,1.01,.36,.15,.13,.43,'#77f8ad');if(!n.landed){for(let j=0;j<3;j++)box(n.x,n.y+j*.6,n.z,1.1,.04,1.1,'#7cdccc')}}else{for(const s of [-1,1]){local(n,s*.16,.07,0,.19,.77,.24,'#344133');local(n,s*.34,.91,.05,.16,.40,.24,suit)}local(n,0,.84,0,.52,.62,.33,suit);local(n,0,1.46,0,.30,.31,.29,'#c99875');local(n,0,1.70,0,.39,.16,.38,'#394733');local(n,.20,1.13,.37,.15,.14,.67,'#27343b');if(!n.landed){for(let i=0;i<10;i++){const a=i*Math.PI/5,b=(i+1)*Math.PI/5;roundSegment(V(n.x+Math.cos(a)*1.24,n.y+3.1,n.z+Math.sin(a)*1.24),V(n.x+Math.cos(b)*1.24,n.y+3.1,n.z+Math.sin(b)*1.24),.15,.15,'#d7e5df',5);raceQuad(V(n.x+Math.cos(a)*.12,n.y+3.6,n.z+Math.sin(a)*.12),V(n.x+Math.cos(b)*.12,n.y+3.6,n.z+Math.sin(b)*.12),V(n.x+Math.cos(b)*1.24,n.y+3.1,n.z+Math.sin(b)*1.24),V(n.x+Math.cos(a)*1.24,n.y+3.1,n.z+Math.sin(a)*1.24),i%2?'#aebfba':'#e5e9d8');if(i%2===0)roundSegment(V(n.x,n.y+1.4,n.z),V(n.x+Math.cos(a)*1.24,n.y+3.1,n.z+Math.sin(a)*1.24),.016,.016,'#d9e7db',4)}}}}for(const r of rockets){box(r.p.x,r.p.y-.07,r.p.z,.20,.20,.65,'#efc47b',Math.atan2(r.d.x,r.d.z));box(r.p.x,r.p.y-.10,r.p.z,.11,.11,.25,'#ff823a')}return new Float32Array(vertices)};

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

const oldShoot=shoot;shoot=function(...args){if(match==='duel'&&activeDuel()&&!paused&&!finishResult&&!player.rollT&&player.cooldown<=0&&player.reload<=0&&weaponSlot==='gun'&&!currentGun().melee&&player.ammo>0){if(fireDuel(currentGun(),eye(),look(player.yaw,player.pitch)))return}return oldShoot.apply(this,args)};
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

const oldFriendShoot=friendShoot;friendShoot=function(...args){if(activeDuel()&&online()&&friendState?.me?.respawnUntil)return;if(!activeDuel()||!friendState?.peerOnline||paused||!player||player.cooldown>0||player.reload>0||duelCountdown()||!player.ammo)return oldFriendShoot.apply(this,args);if(fireDuel(currentGun(),eye(),look(player.yaw,player.pitch)))return;return oldFriendShoot.apply(this,args)};
const oldFriendUpdate=friendUpdate;
friendUpdate=function(dt){
 if(activeDuel()&&online()&&!duelCountdown()&&friendState?.me?.respawnUntil){walkSpeed=0;jumpRequest=false;friendHUD();return}
 const drive=activeDuel()&&player?.duelJeep&&!paused&&!duelCountdown(),x=player?.x,z=player?.z;
 const result=oldFriendUpdate(dt);if(drive&&player?.duelJeep&&Number.isFinite(x)&&Math.hypot(player.x-x,player.z-z)<1.5)translate(player,player.x-x,player.z-z,.34);return result};
// Keep the notice visible throughout the respawn, including between network updates.
const respawnNotice=document.createElement('div');respawnNotice.id='bb131Respawn';respawnNotice.hidden=true;respawnNotice.setAttribute('role','status');respawnNotice.textContent='RE-SPAWNING…';respawnNotice.style.cssText='position:absolute;top:40%;left:50%;transform:translate(-50%,-50%);z-index:120;pointer-events:none;color:#fff;background:#12202eed;border:2px solid #ffe1a1;border-radius:12px;padding:16px 24px;font:900 clamp(18px,4vw,34px) system-ui;text-align:center;text-shadow:0 2px 3px #000;white-space:nowrap';$('hud').append(respawnNotice);
window.BB131RespawnNotice=function(show){respawnNotice.hidden=!show};
const respawnHUD=friendHUD;
friendHUD=function(...a){const out=respawnHUD(...a);const waiting=activeDuel()&&online()&&!duelCountdown()&&!friendState?.ended&&!!friendState?.me?.respawnUntil;window.BB131RespawnNotice(waiting);if(activeDuel()&&online()&&player?.duelJeep)$('gearStatus').textContent='JEEP · 2× SPEED · 2× DAMAGE';return out};
const respawnLobby=lobby;lobby=function(...a){window.BB131RespawnNotice(false);return respawnLobby(...a)};
const oldRobot=robotModel;
robotModel=function(b){if(activeDuel()&&b?.duelJeep&&b.hp>0){hqParkedVehicle({...b,type:'jeep',w:2.1,d:3.9,h:2.1,color:'#77845d'});return}return oldRobot(b)}

})();
