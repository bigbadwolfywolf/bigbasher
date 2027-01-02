/* Big Basher V134: one alternating premium drop per battle; shared RPC awards online matches. */
(function(){
'use strict';
if(window.BB134PowerDrop)return;window.BB134PowerDrop=true;
const ids=['hunterrotary','arcrailxl'],localModes=new Set(['duel','gauntlet','raid','invasion']);
let localDrop=null,localCount=0,lastNotice='',remoteDrop=null,remoteTick=0,previousActive=null,vehiclePatch=null;
try{localCount=Number(localStorage.getItem('bb134.local-battle-count'))||0}catch{}
const valid=d=>d&&d.enabled&&!d.claimed&&Number.isFinite(Number(d.x))&&Number.isFinite(Number(d.z));
const eligible=()=>mode==='play'&&localModes.has(match)&&map!==CITY_MAP&&map!==JUNGLE_MAP&&!/hope|gresford|wrexham|caergwrle/i.test(arenas[map]?.name||'');
function restoreVehicle(){if(vehiclePatch){if(vehiclePatch.obj.gun===vehiclePatch.loan)vehiclePatch.obj.gun=vehiclePatch.old;vehiclePatch=null}}
function restore(){restoreVehicle();if(previousActive!==null){if(active===localDrop?.weapon)active=previousActive;previousActive=null}localDrop=null;lastNotice=''}
function setWeapon(id){if(!ids.includes(id)||!item(guns,id))return false;previousActive=active;active=id;weaponSlot='gun';const v=item(vehicles,vehicleOn);if(v?.gun){vehiclePatch={obj:v,old:v.gun,loan:item(guns,id)};v.gun=vehiclePatch.loan}player.ammo=currentGun().mag;player.reload=0;player.cooldown=0;return true}
function place(){const spots=[[3,3],[0,4],[0,-4],[-3,-3],[3,-3],[-4,0],[4,0],[0,0],[-5,5],[5,-5],[-6,0],[6,0]];for(const [x,z] of spots){const y=floorAt(x,z,.5);if(y<=.5&&!blocked(x,z,y,.65,2.2))return {x,z,y}}return null}
const priorStart=start;start=function(...a){const before=mode,out=priorStart.apply(this,a);if(before!=='play'&&eligible()){restore();localCount++;try{localStorage.setItem('bb134.local-battle-count',String(localCount))}catch{}if(localCount%2===0){const p=place();if(p)localDrop={...p,enabled:true,claimed:false,weapon:ids[Math.floor(localCount/2-1)%2],age:0,owner:null}}}return out};
const priorLobby=lobby;lobby=function(...a){restore();remoteDrop=null;return priorLobby.apply(this,a)};
const priorSave=save;save=function(...a){if(previousActive===null||active!==localDrop?.weapon)return priorSave.apply(this,a);const temp=active;active=previousActive;try{return priorSave.apply(this,a)}finally{active=temp}};
const priorHurt=hurt;hurt=function(amount,source,...a){if(eligible()&&localDrop?.claimed&&localDrop.owner&&localDrop.owner!==player&&source===localDrop.owner)amount*=2.2;return priorHurt.call(this,amount,source,...a)};
const priorReceive=friendReceive;friendReceive=function(s){const out=priorReceive(s);if(mode==='play'&&match==='friend'&&s.mode==='duel'&&!s.countdown&&!s.ended){remoteDrop=s.powerDrop||null;remoteTick=performance.now();const id=s.me?.powerCrate;if(ids.includes(id)&&onlineGunId!==id&&item(guns,id)){onlineGunId=id;player.ammo=currentGun().mag;player.reload=0;announce(currentGun().name.toUpperCase()+' · POWER DROP CLAIMED');sound(780,'sine',.19)}}else remoteDrop=null;return out};
function notice(d,key){if(!valid(d)||d.age<0||lastNotice===key)return;lastNotice=key;announce('POWER DROP INCOMING · FIRST TO THE GOLD CRATE WINS')}
function updateLocal(dt){if(!localDrop||localDrop.claimed||!eligible()||paused||finishResult)return;const d=localDrop;d.age+=Math.min(.15,dt);notice(d,'local'+localCount);if(d.age<4)return;const candidates=[player,...bots.filter(b=>!b.escort&&!b.ally)].filter(a=>a&&a.hp>0&&Math.abs((a.y||0)-d.y)<=1.4&&Math.hypot(a.x-d.x,a.z-d.z)<=2).sort((a,b)=>Math.hypot(a.x-d.x,a.z-d.z)-Math.hypot(b.x-d.x,b.z-d.z));const p=candidates[0];if(!p)return;d.owner=p;d.claimed=true;if(p===player&&setWeapon(d.weapon)){announce(currentGun().name.toUpperCase()+' · POWER DROP CLAIMED');sound(810,'sine',.2)}else if(p!==player)announce('RIVAL CLAIMED THE POWER DROP · DOUBLE DAMAGE')}
const priorUpdate=update;update=function(dt){const out=priorUpdate(dt);updateLocal(dt);if(mode==='play'&&match==='friend'&&!paused&&!finishResult){const team=window.BB134TeamDrop?.();if(team)notice(team,'team'+(friendState?.code||'')+'-'+(team.weapon||'')+'-'+(team.age<0?'wait':'live'));else if(remoteDrop)notice(remoteDrop,'duel'+(friendState?.code||'')+'-'+duelRound)}return out};
function dropVisible(){if(mode!=='play'||replayDraw||finishResult)return null;if(match==='friend'){const q=window.BB134TeamDrop?.();if(q)return q;return remoteDrop?{...remoteDrop,age:Number(remoteDrop.age)+Math.min(.4,(performance.now()-remoteTick)/1000)}:null}return eligible()?localDrop:null}
const priorGeo=dynamicGeometry;dynamicGeometry=function(...a){const base=priorGeo.apply(this,a),q=dropVisible();if(!valid(q)||q.age<0)return base;const old=vertices;vertices=[];try{
 const x=Number(q.x),z=Number(q.z),ground=q.y||0,y=ground+Math.max(0,10*(1-q.age/4)),c=q.weapon==='hunterrotary'?'#ffd263':'#76dfff';
 // Thick block-built supply crate with steel reinforcement and a visible landing zone.
 for(const side of [-1,1]){box(x+side*1.9,ground+.02,z,.11,.06,3.8,c);box(x,ground+.02,z+side*1.9,3.8,.06,.11,c)}
 box(x,y,z,1.0,.65,.84,'#4b5b50');box(x,y+.65,z,1.08,.12,.92,c);for(const side of [-1,1]){box(x+side*.36,y+.02,z,.10,.72,.88,'#293840');box(x+side*.36,y+.05,z+.46,.18,.15,.08,'#aab6bd')}
 box(x,y+.22,z+.45,.38,.15,.06,c);
 if(y>ground+.05){const top=V(x,y+2.7,z);for(let j=0;j<8;j++){const A=V(x+Math.cos(j*Math.PI/4)*1.35,y+1.9,z+Math.sin(j*Math.PI/4)*1.35),B=V(x+Math.cos((j+1)*Math.PI/4)*1.35,y+1.9,z+Math.sin((j+1)*Math.PI/4)*1.35);triangle(top,A,B,j%2?c:'#e8e3ca');triangle(top,B,A,j%2?c:'#e8e3ca');if(j%2===0)roundSegment(A,V(x,y+.55,z),.017,.017,'#d8decf',4)}}
 else {box(x,ground+.78,z,.32,.24,.65,'#29343c');if(q.weapon==='hunterrotary'){for(let j=0;j<6;j++){const v=j*Math.PI/3;roundSegment(V(x+Math.sin(v)*.12,ground+.94+Math.cos(v)*.12,z),V(x+Math.sin(v)*.12,ground+.94+Math.cos(v)*.12,z+.86),.04,.04,'#7d8d93',5)}}else{box(x,ground+.91,z+.26,.16,.11,.65,c);box(x,ground+.86,z+.55,.24,.22,.22,'#50646d')}}
 const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out;
 }finally{vertices=old}};
})();
