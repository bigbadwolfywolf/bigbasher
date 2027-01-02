/* V147 — campaign companion life, care and walks. Uses existing save keys and dog AI. */
(()=>{
'use strict';
const CFG=Object.freeze({speed:.5,idle:5,sleepIdle:20,waterSeconds:75,swimSeconds:5,walkSeconds:75,waterRange:23,zoomMin:24,zoomMax:55,digMin:38,digMax:75,trainingCost:200,trainingMax:5});
const stages=[{name:'Puppy',size:.64,damage:.65,health:.65},{name:'Young dog',size:.82,damage:.85,health:.85},{name:'Adult',size:1,damage:1,health:1},{name:'Veteran',size:1.02,damage:1.3,health:1.25}];
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v)),random=(a,b)=>a+Math.random()*(b-a),distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
function lifeStage(n){return stages[n>=6?3:n>=3?2:n>=1?1:0]}
function normalize(d,old=0){if(!Number.isFinite(d.bb141Missions))d.bb141Missions=Math.max(0,Math.floor(old||0));if(!Number.isFinite(d.bb141Bond))d.bb141Bond=clampN(d.bb141Missions*5,0,100);d.bb146Training=clampN(Math.floor(Number(d.bb146Training)||0),0,CFG.trainingMax);return d}
function loan(key){if(!career.bb141Dogs||typeof career.bb141Dogs!=='object')career.bb141Dogs={};return normalize(career.bb141Dogs[key]||(career.bb141Dogs[key]={}),0)}
function profile(a,d){if(a?.hopeDog!=null)return loan('hope-'+a.hopeDog);if(a?.fieldIndex!=null)return loan('field-'+a.fieldIndex);if(guestStarter&&d&&dogPack.includes(d)){const original=guestStarter.dogPack?.[guestStarter.dogSelected];return original?.adopted&&!original.lost?normalize(original,original.games):loan('starter')}return d?.adopted&&dogPack.includes(d)?normalize(d,d.games):loan('starter')}
const stage=(a,d)=>lifeStage(profile(a,d).bb141Missions);
const living=d=>!!d?.adopted&&!d.lost;
let pendingPetSave=false;
// Keep the existing account-scoped save. Do not dirty a cloud save while it is being reconciled.
function petSaveReady(){return typeof accountLayer?.saveReady==='function'?accountLayer.saveReady():!accountLayer?.signedIn?.()||/^Cloud save up to date/.test($('bb-account-state')?.textContent||'')}
function ensurePet(persist=false){
 if(mode!=='menu'||guestStarter)return dogPack[dogSelected]||null;
 let selected=living(dogPack[dogSelected])?dogSelected:dogPack.findIndex(living);
 if(selected<0){
  dogPack=[{...makeDog('Monty'),adopted:true,enabled:true,deployOptOut:false,bb141Missions:0,bb141Bond:0,bb146Training:0}];selected=0;pendingPetSave=true;
  dogSelected=selected;dogResetActors();avatarStamp='';lobbyAnim.next=0;lobbyAnim.end=0;lobbyAnim.bag=[];lobbyAnim.lastMobile=0;
 }else if(selected!==dogSelected){dogSelected=selected;dogSyncContext();avatarStamp='';pendingPetSave=true}
 const d=normalize(dogPack[selected],dogPack[selected].games);
 if(persist&&pendingPetSave&&petSaveReady()){pendingPetSave=false;dogSave()}
 return d
}
const trainingLevel=(a,d)=>{const p=fieldDog(a)?(guestStarter?.dogPack?.[guestStarter.dogSelected]||dogPack[dogSelected]):profile(a,d);return clampN(Math.floor(Number(p?.bb146Training)||0),0,CFG.trainingMax)};
function distractionInterval(level){return level>=CFG.trainingMax?Infinity:random(12+level*10,21+level*17)}

function campaignOn(){return mode==='play'&&!!player&&!coopRun&&(['contract','extraction'].includes(match)||window.BB142RescueAcademy?.arena===map||window.bbFieldContext?.hopeOn()||window.bbFieldContext?.isGresford())&&!hqRoam}
const fieldActors=()=>[...new Set([...(bb83Run?.fieldDogs||[]),...(window.bb112HopeDogs?.()||[])])];
const fieldDog=a=>a&&(a.hopeDog!=null||a.fieldIndex!=null);
function nameFor(a,d){return d?.name||(a.hopeDog!=null?(a.hopeDog?'Echo':'Scout'):(a.fieldIndex?'Echo':'Scout'))}
let run=null,damageLife=null,frame=0,walk=null,lastReport=null;
const states=new WeakMap();
function state(a){let s=states.get(a);if(!s){s={pose:'',left:0,zoom:random(CFG.zoomMin,CFG.zoomMax),dig:random(CFG.digMin,CFG.digMax),digs:0,markSeen:0,waterCooldown:0,thirst:null,lastFrame:-1,distract:null,chase:null,hop:0};states.set(a,s)}return s}
function activeDog(a){return a&&!a.bb141Lost&&(!fieldDog(a)||a.hp>0)&&(!a.state||['active','called'].includes(a.state))&&!(a.downT>0)&&!a.bb111Leap}
function ready(){return campaignOn()&&!window.BB142RescueAcademy?.phase()?.startsWith('flight')&&!paused&&!finishResult&&!insertionActive()&&!extractionMovie()&&!window.bbFieldContext?.modalOpen()&&document.getElementById('bb-case')?.hidden!==false&&!window.BB141GresRoute?.run()?.tour&&!window.BB141GresRoute?.run()?.roamPrompt&&!playerChute&&!lagoonRun&&!cityRide&&!hqRide&&!vehicleOn}
function getRun(){if(!run||run.player!==player)run={player,participants:new Map(),lastX:player.x,lastZ:player.z,lastY:player.y,idle:0,clock:0,safe:false,nearEnemies:false,hadEnemies:false,cleared:0,scan:0,water:null,waterScan:0,ui:0,digs:0,awarded:false};return run}
function capture(a,d){const p=profile(a,d),k=fieldDog(a)?(a.hopeDog!=null?'hope-'+a.hopeDog:'field-'+a.fieldIndex):guestStarter?'starter':'pet-'+dogPack.indexOf(d);if(!run.participants.has(k))run.participants.set(k,{key:k,name:nameFor(a,d),p,index:fieldDog(a)?-1:guestStarter?(guestStarter.dogPack?.includes(p)?guestStarter.dogSelected:-1):dogPack.indexOf(d),actor:a});return p}
function ground(x,z){try{return bb120GroundPoint(x,z,.28,.82)}catch{return null}}
function safeStep(a,target,dt,speed=3){const n=distance(a,target);if(n<.24){a.walk=0;return true}const yaw=Math.atan2(target.x-a.x,target.z-a.z),step=Math.min(n,speed*dt,.55);
 for(const off of [0,.45,-.45,.9,-.9]){const angle=yaw+off,p=ground(a.x+Math.sin(angle)*step,a.z+Math.cos(angle)*step);if(p&&Math.abs(p.y-a.y)<.9&&distance(p,player)>1.6){Object.assign(a,p,{yaw:angle});a.walk=(a.walk||0)+step*11;return distance(a,target)<.3}}
 a.walk=0;return false
}
function nearGround(a,r=3){for(let j=0;j<12;j++){const q=random(0,Math.PI*2),p=ground(a.x+Math.sin(q)*r,a.z+Math.cos(q)*r);if(p&&Math.abs(p.y-a.y)<.8&&distance(p,player)>2&&distance(p,player)<15)return p}return null}
function nearestMark(a){
 let bounds;try{bounds=cityPhysicsNear(a.x,a.z,7)}catch{return null}
 let best=null,dd=8;
 for(const b of bounds){if(!Array.isArray(b)||!Number.isFinite(b[0])||b[3]<.8)continue;const type=String(b[6]||'');if(/road|floor|roof|river|barrier|invisible|trigger/i.test(type))continue;
  const x=b[0],z=b[1],w=b[2],depth=b[4];if(!Number.isFinite(w)||!Number.isFinite(depth)||w>25||depth>25)continue;
  // Physics bounds carry centre x,z, full dimensions. Stand outside the nearest edge.
  const dx=a.x-x,dz=a.z-z,side=Math.abs(dx)/(w||1)>Math.abs(dz)/(depth||1),p=ground(side?x+Math.sign(dx||1)*(w/2+.8):clampN(a.x,x-w/2,x+w/2),side?clampN(a.z,z-depth/2,z+depth/2):z+Math.sign(dz||1)*(depth/2+.8));
  if(p&&distance(a,p)<dd&&distance(p,player)>2){best={...p,face:Math.atan2(x-p.x,z-p.z)};dd=distance(a,p)}
 }
 return best
}
function nearbyTree(a){
 let bounds;try{bounds=cityPhysicsNear(a.x,a.z,9)}catch{return null}
 let best=null,dd=9;
 for(const b of bounds){if(!Array.isArray(b)||!/^(tree|hqTrunk|hopeTree|gresTree|gresYardTree|gresVillageTree|bb140:tree|trunk)$/i.test(String(b[6]||''))||b[3]<1.2)continue;
  const x=b[0],z=b[1],n=Math.hypot(a.x-x,a.z-z);if(n>9||n<.5||distance({x,z},player)>11)continue;
  const p=ground(x+(a.x-x)/n*(Math.max(b[2],b[4])/2+.65),z+(a.z-z)/n*(Math.max(b[2],b[4])/2+.65));
  if(p&&distance(a,p)<dd&&distance(p,player)>2){best={...p,face:Math.atan2(x-p.x,z-p.z)};dd=distance(a,p)}
 }
 return best
}
function wildlifeChoices(a){
 const list=map===JUNGLE_MAP?jungleWildlife:[...(jobRun?.wildlife||[]),...(run?.wildlife||[])];
 return list.filter(q=>!q.gone&&q.downAt==null&&/^(macaw|toucan|pigeon|blackbird|cat|capybara|tapir|monkey)$/.test(q.kind)&&distance(q,a)<11&&distance(q,player)<12&&Math.abs(q.y-a.y)<2.8)
}
function startDistraction(a,d,s){
 const wildlife=wildlifeChoices(a),tree=nearbyTree(a),choices=[];
 if(tree)choices.push({pose:'treeExplore',goal:tree});
 for(const q of wildlife)choices.push({pose:/macaw|toucan|pigeon|blackbird/.test(q.kind)?'chaseBird':'chaseWild',chase:q});
 if(!choices.length)return false;
 const q=choices[Math.floor(Math.random()*choices.length)];s.goal=q.goal;s.chase=q.chase;s.hop=0;startPose(s,q.pose,random(3.3,5.8));if(!fieldDog(a))dogVoice('happy',a);return true
}
function distractionTick(a,s,dt){
 s.left-=dt;
 if(a.called||a.state==='called'||distance(a,player)>13||s.left<=0){endPose(a,s);s.chase=null;return false}
 const q=s.chase;
 if(q&&(q.gone||q.downAt!=null||distance(q,player)>14)){endPose(a,s);s.chase=null;return false}
 if(s.pose==='treeExplore'){
  if(distance(a,s.goal)>.45)safeStep(a,s.goal,dt,3.5);else{a.yaw=s.goal.face;a.walk=0}
 }else if(q){
  const n=distance(a,q);if(n>1.05)safeStep(a,q,dt,4.1);else{a.yaw=Math.atan2(q.x-a.x,q.z-a.z);a.walk=0}
  if(s.pose==='chaseBird'&&n<3.5){s.hop+=dt;a.leap=Math.max(0,Math.sin(s.hop*8))*.48}else a.leap=0
 }
 return true
}
// Low-flying birds in jungle and Wrexham; small roaming wildlife in village campaigns.
const jungleWildPrior=initJungleWildlife;
initJungleWildlife=function(...args){const r=jungleWildPrior(...args);let i=0;for(const a of jungleWildlife){const spec=WILDLIFE[a.kind];if(!spec?.fly||i++%2)continue;const g=ground(a.x,a.z);if(g&&!blocked(a.x,a.z,g.y+1.6,spec.w*.5,spec.h)){a.homeY=g.y+1.6;a.y=a.homeY}}return r};
const cityWildPrior=cityWildlifeTick;
cityWildlifeTick=function(j,dt){const r=cityWildPrior(j,dt);if(j.intro)return r;let i=0;for(const a of j.wildlife||[]){if(!/pigeon|blackbird/.test(a.kind)||a.gone||a.downAt!=null||i++%2||a.y<.35||distance(a,player)>30)continue;const y=cityPavementHeight(a.x,a.z)+1.65+Math.sin(a.phase*1.4)*.26;if(a.y>y&&!blocked(a.x,a.z,y,.18,.4))a.y=y}return r};
function villageWildlife(r,dt){
 if(!(window.bbFieldContext?.hopeOn()||window.bbFieldContext?.isGresford()))return;
 r.wildlife??=[];r.wildScan=(r.wildScan||0)-dt;if(r.wildScan<=0){r.wildScan=1.4;
  r.wildlife=r.wildlife.filter(a=>distance(a,player)<27);
  for(let i=r.wildlife.length;i<3;i++){const p=nearGround(player,random(5,11));if(!p||r.wildlife.some(a=>distance(a,p)<2))continue;const kind=i===2?'cat':i===0?'pigeon':'blackbird';r.wildlife.push({...p,kind,baseY:p.y,y:p.y+(kind==='cat'?0:1.5),yaw:random(-Math.PI,Math.PI),phase:random(0,6.28),coat:'#825e43'})}
 }
 for(const a of r.wildlife){a.phase+=dt;a.moveT=(a.moveT||0)-dt;if(a.moveT>0)continue;a.moveT=.20;const x=a.x+Math.sin(a.yaw)*.26,z=a.z+Math.cos(a.yaw)*.26,p=ground(x,z);if(p&&distance(p,player)<22&&distance(p,player)>2){a.x=x;a.z=z;a.baseY=p.y;a.y=p.y+(a.kind==='cat'?0:1.5+.23*Math.sin(a.phase*1.4))}else a.yaw+=random(1.7,3.5)}
}
const wildlifeGeoPrior=dynamicGeometry;
dynamicGeometry=function(...args){const base=wildlifeGeoPrior(...args);if(!campaignOn()||!run?.wildlife?.length||replayDraw||insertionActive()||extractionMovie())return base;const old=vertices;vertices=[];try{cityWildlifeGeometry({wildlife:run.wildlife});const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out}finally{vertices=old}};
// Use only mapped shallow water with a walkable shore; avoid canyon, bridges and traffic.
function waterAt(x,z){
 if(window.bbFieldContext?.isGresford()){for(const b of window.BB141GresRoute?.lakeBlocks()||[])if(b[6]==='gresLake'&&Math.abs(x-b[0])<b[2]/2-.15&&Math.abs(z-b[1])<b[4]/2+.08)return {y:.09,width:3};return null}
 if(map===JUNGLE_MAP){if(!inRiver(x,z)||bridgeFootprint(x,z,1)||realCanyon()&&canyonInsideXZ({x,z}))return null;return {y:Math.max(.02,jungleGrade(x,z)+.02),width:3.6}}
 if(window.bbFieldContext?.hopeOn()){
  const r=Math.hypot((x+217)/23,(z+205)/15);if(r<.91)return {y:0,width:6};
  const lines=[[[-215,-190],[-210,-172],[-215,-151],[-222,-134],[-218,-116],[-212,-97],[-208,-75],[-195,-56],[-189,-35]],[[-172,122],[-164,144],[-166,175.8],[-160,196],[-143,215],[-119,228],[-89,230],[-58,242],[-34,254]]];
  for(let k=0;k<lines.length;k++)for(let i=1;i<lines[k].length;i++){const [ax,az]=lines[k][i-1],[bx,bz]=lines[k][i],dx=bx-ax,dz=bz-az,t=clampN(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1);if(Math.hypot(x-ax-dx*t,z-az-dz*t)<(k?2.4:1.1)&&floorAt(x,z,5,.25)<.12)return {y:.02,width:k?2.4:1.1}}
 }
 return null
}
function waterTarget(){
 let best=null,dd=CFG.waterRange+1;
 // Search only once per second, nearby samples. Choose a shore on the player's side.
 const candidates=[];if(map===JUNGLE_MAP){for(let dz=-20;dz<=20;dz+=3)candidates.push({x:riverX(player.z+dz),z:player.z+dz})}
 else if(window.bbFieldContext?.isGresford()){if(distance(player,{x:17,z:48})>40)return null;for(let dx=-10;dx<=10;dx+=3)for(let dz=-10;dz<=10;dz+=3)candidates.push({x:17+dx,z:48+dz})}
 else if(window.bbFieldContext?.hopeOn()){if(Math.min(distance(player,{x:-217,z:-205}),Math.abs(player.x+213),Math.abs(player.z-230))>40)return null;for(let dx=-24;dx<=24;dx+=3)for(let dz=-24;dz<=24;dz+=3)candidates.push({x:player.x+dx,z:player.z+dz})}else return null;
 candidates.sort((a,b)=>distance(a,player)-distance(b,player));let checked=0;
 for(const q of candidates){if(distance(q,player)>CFG.waterRange)break;const w=waterAt(q.x,q.z);if(!w||(!window.bbFieldContext?.isGresford()&&blocked(q.x,q.z,w.y,.28,.75)))continue;if(++checked>8)break;
  const ang=Math.atan2(player.x-q.x,player.z-q.z);
  for(const off of [0,.7,-.7,1.5,-1.5])for(let r=2;r<=9;r+=1.5){const x=q.x+Math.sin(ang+off)*r,z=q.z+Math.cos(ang+off)*r;if(waterAt(x,z))continue;const p=ground(x,z);if(!p||Math.abs(p.y-player.y)>1.4||(!window.bbFieldContext?.isGresford()&&!lineClear(V(p.x,p.y+.6,p.z),V(q.x,w.y+.6,q.z))))continue;const d=distance(p,player);if(d<dd){best={shore:p,wet:{...q,y:w.y},width:w.width};dd=d}break}
 }
 return best
}
function startPose(s,pose,t){s.pose=pose;s.left=t;s.total=t}
function endPose(a,s){s.pose='';s.left=0;a.leap=0;a.walk=0}
function lose(a,d,s){a.bb141Lost=true;s.thirst=null;endPose(a,s);if(fieldDog(a)){a.hp=0;a.state='lost';announce(nameFor(a,d).toUpperCase()+' · LOST TO DEHYDRATION')}else dogLost(a)}
function digReward(a,d,s){
 if(!run||run.digs>=2)return;run.digs++;s.digs++;const roll=Math.random(),n=nameFor(a,d);
 if(roll<.40){const value=[50,75,100,150][Math.floor(Math.random()*4)];creditCoins(value,'mission');save();announce(n.toUpperCase()+' DUG UP £'+value+'!')}
 else if(roll<.72&&bb111Combat()&&!(window.bbFieldContext?.hopeOn()&&!window.bbFieldContext?.hopeFight())){
  const g=guns.filter(g=>!g.academy&&g.cost>0&&g.mag>0&&!g.rocket&&g.id!==active&&g.cost<=3000);const chosen=g[Math.floor(Math.random()*g.length)];if(chosen&&window.bbMissionCombatSlots?.add(chosen.id,false))announce(n.toUpperCase()+' FOUND '+chosen.name.toUpperCase()+' · TEMPORARY WEAPON');else announce(n.toUpperCase()+' FOUND AN OLD BOOT!')
 }else announce(n.toUpperCase()+' FOUND AN OLD BOOT!');
}
function behavior(a,d,dt){
 if(!run||!ready()||!a)return false;const s=state(a);s.lastFrame=frame;capture(a,d);
 // Player coordinates are updated inside the engine before its dog tick.
 if(playerMoved(run)){run.idle=0;if(s.pose==='sleep')endPose(a,s)}
 if(a.bb141Lost)return true;
 if(!activeDog(a)||!run.safe||distance(a,player)>19){if(s.pose==='swim'){Object.assign(a,s.thirst?.target.shore||{y:0});s.thirst=null;s.waterCooldown=95}if(s.pose)endPose(a,s);return false}
 s.waterCooldown=Math.max(0,s.waterCooldown-dt);s.zoom-=dt;s.dig-=dt;const training=trainingLevel(a,d);if(s.training!==training){s.training=training;s.distract=distractionInterval(training)}s.distract-=dt;
 if(!s.thirst&&s.waterCooldown<=0&&run.water&&distance(a,run.water.shore)<28){if(s.pose)endPose(a,s);s.thirst={left:CFG.waterSeconds,target:run.water,requested:false};announce(nameFor(a,d).toUpperCase()+' IS THIRSTY · TAKE TO WATER')}
 if(s.thirst){
  const t=s.thirst;if(!fieldDog(a)){a.voiceCD=Math.max(0,(a.voiceCD||0)-dt);if(a.voiceCD<=0)dogPant(a)}
  if(s.pose!=='swim'){
   t.left-=dt;
   if(t.left<=0){lose(a,d,s);return true}
   if(distance(player,t.target.shore)<5||t.requested&&distance(player,t.target.shore)<9){
    if(distance(a,t.target.shore)>.8){startPose(s,'waterWalk',1);safeStep(a,t.target.shore,dt,4);return true}
    startPose(s,'swim',CFG.swimSeconds);s.swimStart={...t.target.wet};a.bb120LastGround=t.target.shore;
   }else if(s.pose==='waterWalk')endPose(a,s)
  }
  if(s.pose==='swim'){
   s.left-=dt;const p=(CFG.swimSeconds-s.left)/CFG.swimSeconds,angle=p*Math.PI*2,r=Math.min(.75,t.target.width*.35);
   const x=s.swimStart.x+Math.sin(angle)*r,z=s.swimStart.z+Math.cos(angle)*r;
   if(waterAt(x,z))Object.assign(a,{x,z,y:s.swimStart.y,yaw:angle+Math.PI/2});else Object.assign(a,s.swimStart);
   a.walk=p*48;a.leap=.04+Math.sin(p*40)*.035;
   if(s.left<=0){Object.assign(a,t.target.shore);s.thirst=null;s.waterCooldown=120;endPose(a,s);profile(a,d).bb141Bond=clampN(profile(a,d).bb141Bond+2,0,100);announce(nameFor(a,d).toUpperCase()+' · REFRESHED!')}
   return true
  }
  // Keep following normally while asking for water; pant visibly.
  return false
 }
 // Sleep only in a safe, dry area and within normal following distance.
 if(run.idle>=CFG.sleepIdle-1e-6&&distance(a,player)<8&&!waterAt(a.x,a.z)){
  if(s.pose!=='sleep'){endPose(a,s);startPose(s,'sleep',0);s.sleepAge=0}
  s.sleepAge+=dt;a.walk=0;a.leap=0;a.wag=0;return true
 }
 if(s.pose==='sleep')endPose(a,s);
 if(['chaseBird','chaseWild','treeExplore'].includes(s.pose)){if(distractionTick(a,s,dt))return true}
 if(s.pose==='markWalk'){s.left-=dt;if(distance(a,s.goal)<.4){a.yaw=s.goal.face+Math.PI/2;startPose(s,'mark',2.3);a.walk=0}else if(s.left<=0)endPose(a,s);else safeStep(a,s.goal,dt,3);return true}
 if(s.pose==='mark'||s.pose==='dig'||s.pose==='tilt'||s.pose==='zoom'){
  s.left-=dt;
  if(s.pose==='tilt'){a.yaw=Math.atan2(player.x-a.x,player.z-a.z);a.walk=0;if(run.idle<.2)s.left=0}
  if(s.pose==='zoom'){if(!s.goal||distance(a,s.goal)<.7)s.goal=nearGround(a,2.6);if(s.goal)safeStep(a,s.goal,dt,5.5);a.leap=Math.abs(Math.sin(s.left*10))*.13}
  if(s.pose==='dig'){a.walk+=dt*24;if(s.left<=0)digReward(a,d,s)}
  if(s.left<=0)endPose(a,s);return true
 }
 if(run.cleared>s.markSeen){s.markSeen=run.cleared;const p=nearestMark(a);if(p){s.goal=p;startPose(s,'markWalk',5);return true}}
 if(run.idle>=CFG.idle&&run.idle<CFG.idle+2.5&&!s.tilted){s.tilted=true;startPose(s,'tilt',2.5);return true}if(run.idle<1)s.tilted=false;
 if(s.distract<=0&&training<CFG.trainingMax&&!a.called&&a.state!=='called'){s.distract=distractionInterval(training);if(startDistraction(a,d,s))return true}
 if(s.zoom<=0){s.zoom=random(CFG.zoomMin,CFG.zoomMax);s.goal=nearGround(a,3);if(s.goal){startPose(s,'zoom',3.6);return true}}
 if(s.dig<=0&&s.digs<1&&run.digs<2&&!waterAt(a.x,a.z)){s.dig=random(CFG.digMin,CFG.digMax);startPose(s,'dig',3.2);announce(nameFor(a,d).toUpperCase()+' IS DIGGING…');return true}
 return false
}
window.BB141DogLife={speed:CFG.speed,config:CFG,lifeStage,isSleeping:a=>states.get(a)?.pose==='sleep',fieldBehavior:(a,dt)=>behavior(a,null,dt),trainingLevel,distractionInterval};
const oldTranslate=translate;
translate=function(a,x,z,...args){if(campaignOn()&&a&&(a===dogActor||dogActors.includes(a)||fieldDog(a))){x*=CFG.speed;z*=CFG.speed}return oldTranslate(a,x,z,...args)};
const movePrior=bb112DogMove;
bb112DogMove=function(a,g,dt,speed){return movePrior(a,g,dt,campaignOn()?speed*CFG.speed:speed)};
const leapPrior=bb111LeapTick;
bb111LeapTick=function(a,dt){return leapPrior(a,campaignOn()?dt*CFG.speed:dt)};
const hitPrior=hitBot;
hitBot=function(b,damage,...args){return hitPrior(b,damageLife?damage*damageLife.damage:damage,...args)};
const hurtPrior=dogHurt;
dogHurt=function(amount,...args){return hurtPrior(campaignOn()?amount/stage(dogActor,dog).health:amount,...args)};
const dogPrior=updateDogOne;
updateDogOne=function(dt){if(!campaignOn()||!dogActor)return dogPrior(dt);const a=dogActor;if(behavior(a,dog,dt))return;const prev=damageLife;damageLife=stage(a,dog);try{return dogPrior(dt)}finally{damageLife=prev}};
const scoutPrior=bb112ScoutTick;
bb112ScoutTick=function(a,dt,filter){if(!campaignOn())return scoutPrior(a,dt,filter);if(behavior(a,null,dt))return;const prev=damageLife;damageLife=stage(a,null);try{return scoutPrior(a,dt,filter)}finally{damageLife=prev}};
const firePrior=botFire;
botFire=function(...args){if(!campaignOn())return firePrior(...args);const prev=fieldActors().filter(a=>a.hp>0).map(a=>[a,a.hp]);const ret=firePrior(...args);for(const [a,h] of prev)if(a.hp<h)a.hp=clampN(h-(h-a.hp)/stage(a,null).health,0,100);return ret};
function playerMoved(r){return Math.hypot(player.x-r.lastX,player.z-r.lastZ,player.y-r.lastY)>.018||Math.abs(player.vy||0)>.2||player.rollT>0}
function sleepingCampaignDog(){
 if(!run||!ready()||run.idle<CFG.sleepIdle-1e-6||!run.safe||playerMoved(run))return null;
 let dd=8,found=null;for(const a of [...dogActors,...fieldActors()])if(activeDog(a)&&states.get(a)?.pose==='sleep'){const d=distance(a,player);if(d<dd){dd=d;found=a}}
 return found?{actor:found,dist:dd}:null
}
const updatePrior=update;
update=function(dt){
 if(!campaignOn()){run=null;hideWater();snoreSync();return updatePrior(dt)}
 const r=getRun();frame++;const allowed=ready();let before=[];
 if(allowed){r.clock+=dt;r.idle=playerMoved(r)?0:Math.min(30,r.idle+dt);r.lastX=player.x;r.lastZ=player.z;r.lastY=player.y;r.scan-=dt;r.waterScan-=dt;
  if(r.scan<=0){r.scan=.35;r.nearEnemies=bots.some(b=>bb111Hostile(b)&&distance(b,player)<24&&(!window.bbFieldContext?.hopeOn()||window.bbFieldContext.hopeFight()));if(r.nearEnemies)r.hadEnemies=true;else if(r.hadEnemies){r.hadEnemies=false;r.cleared++}r.safe=!r.nearEnemies}
  if(r.waterScan<=0){r.waterScan=1.3;r.water=r.safe?waterTarget():null}
  if(r.safe)villageWildlife(r,dt);
  // Hope's non-combat escort is private to its map. Adjust only its normal movement,
  // preserving collision recovery and combat movement handled by the public scout wrapper.
  before=(window.bb112HopeDogs?.()||[]).map(a=>[a,{x:a.x,y:a.y,z:a.z,walk:a.walk,leap:a.leap,yaw:a.yaw}])
 }
 const ret=updatePrior(dt);
 if(allowed&&campaignOn()&&run===r){
  for(const [a,p] of before){const s=state(a);if(s.lastFrame===frame)continue;const d=distance(a,p);
   if(d<Math.max(1.1,dt*25)){const x=p.x+(a.x-p.x)*CFG.speed,z=p.z+(a.z-p.z)*CFG.speed,q=ground(x,z);if(q)Object.assign(a,q)}
   const adjusted={x:a.x,y:a.y,z:a.z,walk:a.walk,yaw:a.yaw};if(s.pose||s.thirst||r.safe){Object.assign(a,p);if(!behavior(a,null,dt))Object.assign(a,adjusted)}
  }
  if((r.ui-=dt)<=0){r.ui=.2;refreshWater()}
 }else {hideWater();r.idle=0;for(const a of [...dogActors,...fieldActors()])if(a&&states.get(a)?.pose==='sleep')endPose(a,states.get(a))}
 if(campaignOn()&&run===r&&playerMoved(r)){r.idle=0;for(const a of [...dogActors,...fieldActors()])if(a&&states.get(a)?.pose==='sleep')endPose(a,states.get(a))}
 snoreSync();
 return ret
};
// Model-space animation keeps coat, breed and equipment from the original renderer.
let lobbyAnim={kind:'',start:0,end:0,next:0,lastMobile:0,bag:[],soundAt:0},portrait=null,careAt=-Infinity,careDialog=null,careButton=null,careShortcut=null,careMessage='',careMessageUntil=0;
const oldPreview=lobbyPreviewBuddy;
lobbyPreviewBuddy=function(){return mode==='menu'?ensurePet(false):oldPreview()};
// Never interrupt sign-in with the learning graph. It remains available from the existing button.
if(typeof learningAuto==='function')learningAuto=function(){};
// Account status updates can arrive several times during sign-in. Skip identical editor rebuilds.
if(typeof renderLobbyStyle==='function'){
 const stylePrior=renderLobbyStyle;let signature='';
 renderLobbyStyle=function(...args){
  const buddy=lobbyPreviewBuddy(),key=JSON.stringify([lobbyStyleTab,avatarBody,lobbyAppearance(),buddy&&[buddy.name,buddy.breed,buddy.coat,buddy.eyes,buddy.ears,buddy.markings],!!lobbyStyleUndo]);
  if(signature===key&&$('lobbyStyleContent')?.children.length)return;
  const r=stylePrior(...args);signature=key;return r
 };
}
function homePose(t){
 if(t>=lobbyAnim.next){
  if(!lobbyAnim.bag.length){lobbyAnim.bag=['tilt','bark','pant','jump','zoom','sit','sleep'];for(let i=lobbyAnim.bag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[lobbyAnim.bag[i],lobbyAnim.bag[j]]=[lobbyAnim.bag[j],lobbyAnim.bag[i]]}}
  const kind=lobbyAnim.bag.pop(),duration=kind==='sleep'?12300:kind==='jump'||kind==='zoom'?3200:4800;
  Object.assign(lobbyAnim,{kind,start:t,end:t+duration,next:t+duration+random(2200,4900),soundAt:t});
 }
 return t<lobbyAnim.end?{pose:lobbyAnim.kind,phase:(t-lobbyAnim.start)/1000}:null
}
function homeSound(t){if(careDialog||document.hidden||!portrait||t<lobbyAnim.soundAt||typeof mute==='undefined'||mute||ac?.state!=='running')return;
 if(portrait.pose==='bark'){dogVoice('happy');lobbyAnim.soundAt=t+1900}
 if(portrait.pose==='pant'){sampleSound('dogPant',.14,1);lobbyAnim.soundAt=t+1500}
}
const voicePrior=dogVoice;
dogVoice=function(event,a=null){if(!a&&event==='idle'&&mode==='menu'&&lobbyAnim.kind==='sleep'&&performance.now()<lobbyAnim.end)return false;return voicePrior(event,a)};

let lastHomePose='';
function forceHomePose(kind,duration){const t=performance.now();Object.assign(lobbyAnim,{kind,start:t,end:t+duration,next:t+duration+random(2400,5000),soundAt:t});avatarStamp='';lobbyAnim.lastMobile=0}
// User-supplied recording. Decode only when first needed; reuse one looping voice.
let snoreBuffer=null,snorePending=false,snoreRetryAt=0,snoreVoice=null;
function snoreStop(){
 if(!snoreVoice)return;const v=snoreVoice;snoreVoice=null;try{v.source.stop();v.source.disconnect();v.gain.disconnect()}catch{}
}
function snoreVolume(){
 if(typeof mute==='undefined'||mute||typeof ac==='undefined'||!ac||ac.state!=='running'||document.hidden)return 0;
 if(mode==='menu'){
  const buddy=lobbyPreviewBuddy();return lobbyAnim.kind==='sleep'&&performance.now()<lobbyAnim.end&&!$('menu').hidden&&!careDialog&&buddy&&!buddy.lost? .82:0
 }
 const sleeping=sleepingCampaignDog();return sleeping?.actor? .75*(1-sleeping.dist/9):0
}
function snoreSync(){
 const volume=snoreVolume();if(!volume){snoreStop();return}
 if(snoreVoice){snoreVoice.gain.gain.value=volume;return}
 if(!snoreBuffer){
  if(snorePending||performance.now()<snoreRetryAt)return;snorePending=true;
  fetch('dog-snoring-v145.mp3').then(r=>{if(!r.ok)throw Error('snore unavailable');return r.arrayBuffer()}).then(bytes=>new Promise((resolve,reject)=>{try{const p=ac.decodeAudioData(bytes,resolve,reject);p?.then?.(resolve,reject)}catch(e){reject(e)}})).then(b=>{snoreBuffer=b;snorePending=false;snoreSync()},()=>{snorePending=false;snoreRetryAt=performance.now()+30000});return
 }
 try{const source=ac.createBufferSource(),gain=ac.createGain();source.buffer=snoreBuffer;source.loop=true;gain.gain.value=volume;source.connect(gain);gain.connect(master||ac.destination);source.start();snoreVoice={source,gain}}catch{snoreStop()}
}
if(typeof setInterval==='function')setInterval(()=>{if(snoreVoice||snorePending)snoreSync()},180);
if(typeof document.addEventListener==='function')document.addEventListener('visibilitychange',()=>{if(document.hidden)snoreStop()});
function currentHomeProfile(d){return profile(null,d)}
function setupCare(d){
 const stack=$('lobbyAvatarStack');if(!stack)return;
 if(!careButton){careButton=document.createElement('button');careButton.type='button';careButton.id='bb143DogCare';careButton.style.cssText='position:absolute;z-index:5;left:62%;top:48%;width:34%;height:45%;background:transparent;border:0;border-radius:14px;cursor:pointer;touch-action:manipulation;padding:0;overflow:visible;pointer-events:auto';careButton.setAttribute('aria-haspopup','dialog');
 const label=document.createElement('span');label.style.cssText='position:absolute;bottom:100%;left:50%;transform:translateX(-50%);white-space:nowrap;max-width:210px;color:#fff8d9;background:#142f38ed;border:1px solid #70cfc0;border-radius:12px;padding:5px 9px;font:800 clamp(11px,1.35vw,14px) system-ui;box-shadow:0 2px 8px #0006;pointer-events:none';careButton.append(label);careButton.addEventListener('pointerdown',e=>e.stopPropagation());careButton.onclick=e=>{e.stopPropagation();openCare()};stack.append(careButton)}
 if(!careShortcut){careShortcut=make('button','','width:100%;max-width:360px;margin:0 auto 8px;min-height:44px;padding:8px 10px;border:1px solid #65d1b6;background:#152f3af2;color:#eaffef;border-radius:10px;font:800 13px system-ui;cursor:pointer;touch-action:manipulation;white-space:normal;line-height:1.35;');careShortcut.type='button';careShortcut.id='bb146DogCareShortcut';careShortcut.setAttribute('aria-haspopup','dialog');careShortcut.onclick=e=>{e.stopPropagation();openCare()};stack.after(careShortcut)}
 careButton.hidden=careShortcut.hidden=!d||!!d.lost;careButton.style.display=careButton.hidden?'none':'block';careShortcut.style.display=careShortcut.hidden?'none':'block';if(careButton.hidden){closeCare();return}
 const p=currentHomeProfile(d),label=careButton.firstChild,now=performance.now(),level=trainingLevel(null,d);const message=now<careMessageUntil?careMessage:'♥ Bond '+p.bb141Bond+'/100';if(label.textContent!==message)label.textContent=message;
 const shortcut='🐾 '+d.name+' · '+lifeStage(p.bb141Missions).name+' · Bond '+p.bb141Bond+'/100 · Training '+level+'/5 · CARE';if(careShortcut.textContent!==shortcut)careShortcut.textContent=shortcut;
 careButton.setAttribute('aria-label','Care for '+d.name+', bond '+p.bb141Bond+' out of 100');careButton.title='Feed, stroke or train '+d.name;
}
function positionCareButton(q,first){
 if(!careButton||careButton.hidden||!W||!H)return;
 const cam=makeCamera(V(.25,1.10,3.0),Math.atan2(-.25,-3.0),Math.atan2(-.16,3.03));cam.sx*=1.48;cam.sy*=1.48;
 let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;for(let i=first;i<vertices.length;i+=6){const p=project(V(vertices[i],vertices[i+1],vertices[i+2]),cam);if(p){l=Math.min(l,p.x);r=Math.max(r,p.x);t=Math.min(t,p.y);b=Math.max(b,p.y)}}
 if(!Number.isFinite(l))return;const left=clampN(l/W*100-2,0,93),right=clampN(r/W*100+2,left+7,100),top=clampN(t/H*100-2,9,90),bottom=clampN(b/H*100+2,top+10,100);Object.assign(careButton.style,{left:left+'%',top:top+'%',width:right-left+'%',height:bottom-top+'%'})
}
function closeCare(){if(!careDialog)return;const q=careDialog;careDialog=null;window.removeEventListener('keydown',q.key,true);q.root.remove();clearPadFocus()}
function openCare(){
 if(careDialog||mode!=='menu'||accountLayer?.isOpen()||$('menu').hidden)return;const d=lobbyPreviewBuddy();if(!d||d.lost)return;initAudio();dogVoice('happy');lobbyBarkEnd=performance.now()+550;forceHomePose('tilt',4000);
 const root=document.createElement('section');root.id='bb143DogCarePopup';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.style.cssText='position:fixed;inset:0;display:grid;place-items:center;z-index:2147483000;background:#081b2bbe;padding:14px';const card=make('div','','width:min(390px,100%);background:#173442;color:#eaffff;border:2px solid #83cfc6;border-radius:16px;padding:18px;display:grid;gap:10px;box-sizing:border-box;box-shadow:0 8px 30px #0009');root.append(card);
 const title=make('h2','Care for '+d.name,'font-size:22px;margin:0');const p=currentHomeProfile(d),level=trainingLevel(null,d);const stat=make('p','Bond '+p.bb141Bond+'/100 · '+lifeStage(p.bb141Missions).name,'margin:0 0 4px');const trainingStat=make('p','Basic training '+level+'/5 · £'+(level*CFG.trainingCost)+'/£1,000 · '+(level===5?'Fully trained':level===0?'Easily distracted':'Improving recall'),'color:#a6e4cf;margin:0 0 4px;font-size:14px');card.append(title,stat,trainingStat);
 const feed=walkButton('Feed · £10 · +5 bond',()=>performCare('feed',d)),stroke=walkButton('Stroke · free · +3 bond',()=>performCare('stroke',d)),train=walkButton(level>=CFG.trainingMax?'Basic training complete ✓':'Train · £200 · '+(level+1)+'/5',()=>performCare('train',d)),cancel=walkButton('Close',closeCare);feed.disabled=coins<10;train.disabled=level>=CFG.trainingMax||coins<CFG.trainingCost;cancel.style.background='#6c8995';card.append(feed,stroke,train,make('small','Training helps your dog stay close instead of chasing birds and wildlife. Five sessions complete basic training.','line-height:1.4;color:#c1dbe0'),cancel);(document.fullscreenElement||document.body).append(root);
 const key=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeCare()}};careDialog={root,key};window.addEventListener('keydown',key,true);clearPadFocus();(feed.disabled?stroke:feed).focus()
}
function performCare(kind,d){
 if(!careDialog||mode!=='menu'||lobbyPreviewBuddy()!==d)return;const t=performance.now();if(t-careAt<650)return;if(kind==='feed'&&coins<10)return;const p=currentHomeProfile(d),level=trainingLevel(null,d);if(kind==='train'&&(coins<CFG.trainingCost||level>=CFG.trainingMax))return;careAt=t;let gain=kind==='feed'?5:kind==='train'?4:3;
 if(kind==='feed'){coins-=10;d.food=clampN((d.food||0)+25,0,100);d.happy=clampN((d.happy||0)+8,0,100)}else if(kind==='train'){coins-=CFG.trainingCost;p.bb146Training=level+1;d.happy=clampN((d.happy||0)+8,0,100)}else d.happy=clampN((d.happy||0)+12,0,100);const old=p.bb141Bond;p.bb141Bond=clampN(old+gain,0,100);gain=p.bb141Bond-old;save();pendingPetSave=false;dogSave();saveCareer();closeCare();forceHomePose(kind==='train'?'sit':kind,kind==='stroke'?4400:3500);careMessage=kind==='train'?'Training '+p.bb146Training+'/5 · ♥ '+p.bb141Bond+'/100':gain?'♥ +'+gain+' bond · '+p.bb141Bond+'/100':'♥ Bond 100/100';careMessageUntil=t+4500;dogVoice(kind==='feed'?'feed':kind==='train'?'trained':'happy');lobbyBarkEnd=t+530;setupCare(d);drawLobbyAvatar(t)
}
const careHumanPrior=humanModel;
humanModel=function(p,outfit,walk=0,armed=true){
 if(!(mode==='menu'&&p.lobbyPortrait&&portrait?.pose==='stroke'))return careHumanPrior(p,outfit,walk,armed);
 const t=portrait.phase,blend=Math.min(1,t*3,Math.max(0,(lobbyAnim.end-performance.now())/350)),d=lobbyPreviewBuddy();if(!d)return careHumanPrior(p,outfit,walk,armed);const b=cleanBody(outfit.body),ht=HEIGHTS[b.height]/180,skin=outfit.appearance?.skinColor||'#c89a76',sc=lifeStage(currentHomeProfile(d).bb141Missions).size*(breedSpec(d).size||1);
 const q={...p,x:p.x-.10*blend,z:p.z+.03,yaw:-.20*blend,posture:'kneel',moving:false};
 const saved=local;local=function(a,x,y,z,w,h,dep,c,angle=0){if(x<-.27&&y>.63*ht&&y<1.41*ht&&w<.37&&dep>.07)return;return saved(a,x,y,z,w,h,dep,c,angle)};
 try{careHumanPrior(q,outfit,0,false)}finally{local=saved}
 const drop=stanceDrop('kneel')*ht,shoulder=V(q.x-.30,q.y+1.25*ht-drop,q.z+.01),target=V(-.71+Math.sin(.68)*.47*sc,.80*sc+.045*Math.sin(t*8),.12+Math.cos(.68)*.47*sc+.055*Math.cos(t*8)),elbow=V((shoulder.x+target.x)/2-.06,(shoulder.y+target.y)/2+.10,(shoulder.z+target.z)/2-.045);
 roundSegment(shoulder,elbow,.104,.086,outfit.color||skin,6);roundSegment(elbow,target,.080,.062,skin,6);box(target.x,target.y-.035,target.z,.14,.085,.16,skin,-.25)
};
const carePadPrior=padCurrentPanel;padCurrentPanel=function(){return careDialog?'bb143DogCarePopup':carePadPrior()};
const prevLobbyPose=lobbyDogPose;
lobbyDogPose=function(t){const p=prevLobbyPose(t),s=homePose(t);return s?{...p,happy:true,walk:s.pose==='zoom'?s.phase*15:p.walk,leap:s.pose==='zoom'||s.pose==='jump'?Math.abs(Math.sin(s.phase*7))*.28:0,wag:s.pose==='sleep'?0:Math.sin(s.phase*10)*.65}:p};
const drawPrior=drawLobbyAvatar;
drawLobbyAvatar=function(t){const visible=mode==='menu'&&!$('menu').hidden,buddy=visible?ensurePet(true):null;portrait=visible&&buddy?homePose(t):null;homeSound(t);
 if(portrait&&t-lobbyAnim.lastMobile>(mobileLobbyLite()?220:85)){avatarStamp='';lobbyAnim.lastMobile=t}
 if(!portrait&&lastHomePose){avatarStamp=''}lastHomePose=portrait?.pose||'';
 snoreSync();
 try{setupCare(buddy);return drawPrior(t)}finally{portrait=null}};
const healthModelPrior=bb112DogHealthModel;bb112DogHealthModel=function(a,...args){if(!a?.bb141Lost)return healthModelPrior(a,...args)};
const renderPrior=dogModel;
dogModel=function(a,d=dog){
 if(!a||a.bb141Lost)return;
 const home=mode==='menu'&&Math.abs(a.x+.71)<.01&&Math.abs(a.z-.12)<.01,p=stage(a,d),s=home?portrait:states.get(a),kind=s?.pose||'',phase=home?s?.phase||0:kind==='sleep'?(s.sleepAge||0):(s?.total||0)-(s?.left||0),pant=kind==='pant'||s?.thirst&&kind!=='swim',reduce=home&&window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
 const q={...a,modelScale:(a.modelScale||1)*p.size};
 // Face the portrait camera, so both eyes are visible on small puppy models.
 if(home&&kind!=='stroke')q.yaw=.32;
 if(pant)q.barkT=.20+.15*Math.sin((home?phase:run?.clock||0)*15);
 if(home&&kind==='bark')q.barkT=.25+.23*Math.sin(phase*6);
 if(home&&kind==='jump'&&!reduce){q.leap=Math.max(0,Math.sin(phase*7))*.32;q.wag=Math.sin(phase*15)*.8}
 if(home&&kind==='sit'){q.walk=0;q.leap=0;q.wag=Math.sin(phase*7)*.25}
 if(kind==='sleep'){q.state='active';q.restReady=false;q.leap=0;q.walk=0;q.wag=0;q.barkT=0}
 if(home&&kind==='stroke'){q.walk=0;q.leap=0;q.wag=Math.sin(phase*13)*.8}
 if(home&&kind==='feed'){q.walk=0;q.leap=0;q.barkT=.25+.17*Math.sin(phase*7);q.wag=Math.sin(phase*12)*.9}
 if(kind==='zoom'&&home&&!reduce){q.x+=Math.sin(phase*5)*.36;q.z+=Math.cos(phase*5)*.23;q.yaw+=phase*4;q.walk=phase*15;q.leap=Math.abs(Math.sin(phase*10))*.20}
 if(kind==='swim'){q.modelScale*=.94;q.y-=.20*p.size}
 const priorLocal=local;
 // Keep eyes in front of the head and roll the complete head geometry about its neck.
 const tiltRemaining=home?Math.max(0,(lobbyAnim.end-performance.now())/1000):Math.max(0,s?.left||0);
 const tilt=kind==='tilt'&&!reduce?.50*Math.sin(Math.min(1,phase*2.8,tiltRemaining*2.5)*Math.PI/2):0;
 local=function(pose,x,y,z,w,h,dep,c,angle=0){
  const eyeBase=y===.67&&z===.63&&w===.064&&h===.06&&dep===.045;
  const eyeIris=y===.682&&z===.659&&w===.037&&h===.035&&dep===.017;
  if(eyeBase||eyeIris){
   x=Math.sign(x)*(d.breed==='boxer'?.138:.118);
   if(kind==='sleep'){
    if(eyeIris)return;
    y=.725;z=.657;w=.084;h=.016;dep=.050;
   }else if(eyeBase){y=.683;z=.657;w=.092;h=.086;dep=.052}
   else{y=.697;z=.687;w=.060;h=.058;dep=.019}
  }
  const head=tilt!==0&&z>=.39&&y>=.40;
  const firstPart=vertices.length;
  if(kind==='mark'&&x>0&&z<-.10&&y<.30){x+=.20;y+=.21;w*=1.8;h*=.55}
  if(kind==='dig'&&z>0&&y<.36){y+=Math.abs(Math.sin(phase*16+x*10))*.1;z+=.12*Math.sin(phase*16+x*10)}
  if(kind==='sleep'&&z>.60&&y>.63&&!eyeBase){h*=.25}
  if(kind==='sit'){const blend=Math.min(1,phase*2,Math.max(0,(lobbyAnim.end-performance.now())/500));if(z<.30&&y>.18)y-=.20*blend*clampN((.30-z)/.52,0,1);if(z<-.09&&y<.18&&Math.abs(x)>.07){h*=1-.58*blend;dep*=1+.5*blend;y+=.015*blend}}
  const result=priorLocal(pose,x,y,z,w,h,dep,c,angle);
  if(eyeIris&&kind!=='sleep')priorLocal(pose,x+.012,y+.031,z+.013,.022,.022,.012,'#f3eae0',angle);
  if(head){
   const cy=Math.cos(pose.yaw||0),sy=Math.sin(pose.yaw||0),pivotY=pose.y+.59*(pose.scale||1),co=Math.cos(tilt),si=Math.sin(tilt);
   for(let i=firstPart;i<vertices.length;i+=6){
    const dx=vertices[i]-pose.x,dz=vertices[i+2]-pose.z,xx=dx*cy-dz*sy,zz=dx*sy+dz*cy,yy=vertices[i+1]-pivotY,rx=xx*co-yy*si;
    vertices[i]=pose.x+rx*cy+zz*sy;vertices[i+1]=pivotY+xx*si+yy*co;vertices[i+2]=pose.z-rx*sy+zz*cy;
   }
  }
  return result
 };
 const first=vertices.length;
 try{renderPrior(q,d)}finally{local=priorLocal}
 if(kind==='sleep'){
  // Rotate every triangle of the complete dog (including equipment) onto its side.
  const edge=Math.min(1,phase*2,home?Math.max(0,(lobbyAnim.end-performance.now())/500):1),theta=-Math.PI/2*edge,cy=Math.cos(q.yaw),sy=Math.sin(q.yaw),c=Math.cos(theta),n=Math.sin(theta);let bottom=Infinity;
  for(let i=first;i<vertices.length;i+=6){const dx=vertices[i]-q.x,dz=vertices[i+2]-q.z,x=dx*cy-dz*sy,z=dx*sy+dz*cy,y=vertices[i+1]-q.y,xx=x*c-y*n,yy=x*n+y*c;vertices[i]=q.x+xx*cy+z*sy;vertices[i+1]=q.y+yy;vertices[i+2]=q.z-xx*sy+z*cy;bottom=Math.min(bottom,vertices[i+1])}
  const breath=.009*Math.sin(phase*3.8);if(Number.isFinite(bottom))for(let i=first+1;i<vertices.length;i+=6)vertices[i]+=q.y-bottom+breath;
 }
 if(home&&kind==='feed'){const x=q.x+Math.sin(q.yaw)*.82*p.size,z=q.z+Math.cos(q.yaw)*.82*p.size;box(x,.015,z,.27,.075,.27,'#528b93');box(x,.09,z,.21,.025,.21,'#a17e55')}
 if(home)positionCareButton(q,first);

 if(kind==='mark'){const sc=p.size,ca=Math.cos(q.yaw),sa=Math.sin(q.yaw),o=V(q.x+ca*.22*sc,q.y+.27*sc,q.z-sa*.22*sc),e=V(q.x+ca*.88*sc,q.y+.015,q.z-sa*.88*sc),m=V((o.x+e.x)/2,o.y+.06,(o.z+e.z)/2);roundSegment(o,m,.016,.014,'#eac54c',4);roundSegment(m,e,.014,.009,'#dbb742',4)}
 if(kind==='dig'){for(let i=0;i<4;i++){const x=Math.sin(phase*17+i*2)*.3,z=.45+Math.cos(phase*13+i)*.3;box(q.x+x,q.y+.08+Math.abs(Math.sin(phase*10+i))*.25,q.z+z,.05,.05,.05,'#99754e')}}
 if(kind==='swim'){for(let i=0;i<5;i++){const t=i*Math.PI*2/5+phase;box(q.x+Math.sin(t)*.48,q.y+.22,q.z+Math.cos(t)*.48,.11,.009,.07,'#b1e6ec')}}
};
// Care prompt uses a small non-modal HUD strip. It never blocks firing or movement.
let waterHUD=null,waterText=null,waterButton=null,waterSelected=null;
function ensureWater(){if(waterHUD)return;waterHUD=document.createElement('div');waterHUD.id='bb141Water';waterHUD.hidden=true;waterHUD.style.cssText='position:fixed;z-index:35;left:50%;top:27%;transform:translateX(-50%);max-width:90vw;width:350px;padding:10px 12px;background:#102c3bef;color:#fff;border:1px solid #70dce5;border-radius:12px;box-shadow:0 3px 16px #0006;font:700 13px system-ui;text-align:center;';waterText=document.createElement('div');waterButton=document.createElement('button');waterButton.type='button';waterButton.textContent='Take to water';waterButton.style.cssText='padding:7px 15px;margin-top:6px;border:0;border-radius:8px;background:#81e3e0;color:#132f36;font-weight:800;cursor:pointer;';waterButton.onclick=()=>{if(!waterSelected)return;waterSelected.requested=true;announce('FOLLOW THE WATER DISTANCE · '+Math.ceil(distance(player,waterSelected.target.shore))+' M')};waterHUD.append(waterText,waterButton);(document.fullscreenElement||document.body).append(waterHUD)}
function hideWater(){if(waterHUD)waterHUD.hidden=true;waterSelected=null}
function directionText(p){const diff=Math.atan2(Math.sin(Math.atan2(p.x-player.x,p.z-player.z)-player.yaw),Math.cos(Math.atan2(p.x-player.x,p.z-player.z)-player.yaw));return Math.abs(diff)<.45?'ahead':Math.abs(diff)>2.5?'behind':diff>0?'right':'left'}
function refreshWater(){if(!run?.safe||!ready()){hideWater();return}const all=[...dogActors.filter(Boolean).map((a,i)=>[a,dogPack[dogActors.indexOf(a)]]),...fieldActors().map(a=>[a,null])];const found=all.map(([a,d])=>({a,d,s:states.get(a)})).filter(q=>q.s?.thirst&&!q.a.bb141Lost).sort((a,b)=>a.s.thirst.left-b.s.thirst.left)[0];if(!found){hideWater();return}ensureWater();const t=found.s.thirst;waterSelected=t;if(waterHUD.parentElement!==(document.fullscreenElement||document.body))(document.fullscreenElement||document.body).append(waterHUD);waterHUD.hidden=false;waterText.textContent=found.s.pose==='swim'?nameFor(found.a,found.d)+' · swimming '+Math.max(1,Math.ceil(found.s.left))+' s':nameFor(found.a,found.d)+' is thirsty · '+Math.ceil(t.left)+' s · water '+Math.ceil(distance(player,t.target.shore))+' m · '+directionText(t.target.shore);waterButton.hidden=found.s.pose==='swim';waterButton.textContent=t.requested?'Walk to the shore':'Take to water'}
function saveProgress(){dogSave();saveCareer()}
function award(r){
 if(!r||r.awarded)return null;r.awarded=true;
 const list=[...r.participants.values()].filter(x=>!x.actor.bb141Lost&&x.actor.state!=='lost'&&(!fieldDog(x.actor)||x.actor.hp>0));if(!list.length)return null;
 for(const x of list){const p=x.p;const old=lifeStage(p.bb141Missions).name;p.bb141Missions++;p.bb141Bond=clampN(p.bb141Bond+8,0,100);x.grew=old!==lifeStage(p.bb141Missions).name}
 saveProgress();return {list,walked:false}
}
function make(tag,txt,css){const e=document.createElement(tag);if(txt)e.textContent=txt;if(css)e.style.cssText=css;return e}
const buttonCSS='border:0;border-radius:9px;padding:11px 14px;background:#f5d36f;color:#132c34;font:800 14px system-ui;cursor:pointer;min-height:44px;';
function walkButton(label,handler){const b=make('button',label,buttonCSS);b.type='button';b.addEventListener('click',handler);return b}
function renderReport(container,report,id){
 const existing=document.getElementById(id);if(existing)existing.remove();if(!report||!container)return;
 const box=make('section','', 'display:grid;gap:7px;padding:12px;margin:10px 0;border:1px solid #5b9f91;border-radius:12px;background:#102d34;color:#e8ffff;text-align:left;');box.id=id;
 box.append(make('strong','🐾 Companion bond · Mission complete'));
 for(const x of report.list)box.append(make('div',x.name+' · '+lifeStage(x.p.bb141Missions).name+' · Bond '+x.p.bb141Bond+'/100'+(x.grew?' · Grown up!':'')+' · +8 bond','font-size:13px;'));
 const b=walkButton(report.walked?'Walk complete · food & water served':'Take dog for a walk · 75 sec',()=>openWalk(report));b.disabled=report.walked;box.append(b);container.append(box)
}
const victoryPrior=showVictory;
showVictory=function(receipt){const result=victoryPrior(receipt);if(!receipt?.failure&&!receipt?.partial&&run&&run.participants.size){lastReport=award(run);renderReport(document.querySelector('#victoryPanel .victory-summary')||document.querySelector('#victoryPanel .victory-card'),lastReport,'bb141VictoryDog')}else document.getElementById('bb141VictoryDog')?.remove();return result};
const guestEndPrior=guestStarterEnd;
guestStarterEnd=function(...args){
 const old=guestStarter;if(old&&dogPack.length&&dogPack.every(p=>p.lost)){const p=old.dogPack?.find(d=>living(d)&&d.name===dogPack[0]?.name)||old.dogPack?.[old.dogSelected];if(living(p)){Object.assign(p,{lost:true,enabled:false,health:0,happy:0,recovering:false});pendingPetSave=true}}
 return guestEndPrior(...args)
};
const lobbyPrior=lobby;
lobby=function(...args){const r=run;if(campaignOn()&&r){for(let i=0;i<dogActors.length;i++)if(dogActors[i])capture(dogActors[i],dogPack[i]);for(const a of fieldActors())capture(a,null)}
 const out=lobbyPrior(...args);if(mode==='menu'){hideWater();run=null;ensurePet(true);if(lastReport)renderReport(document.getElementById('lobbyAvatarStack')?.parentElement,lastReport,'bb141LobbyDog')}return out};
const startPrior=start;
start=function(...args){if(walk||careDialog)return;if(mode==='menu')ensurePet(true);const was=mode;const r=startPrior(...args);if(was!=='play'&&mode==='play'){lastReport=null;document.getElementById('bb141LobbyDog')?.remove();run=campaignOn()?getRun():null}return r};
const dogHomePrior=dogHome;
dogHome=function(...args){if(mode==='menu')ensurePet(true);const s=profile(null,dog),p=lifeStage(s.bb141Missions);return '<div class="dog-stats"><h3>Companion life · '+p.name+'</h3><p>Bond '+s.bb141Bond+'/100 · '+s.bb141Missions+' successful campaigns · Basic training '+trainingLevel(null,dog)+'/5 · Damage '+Math.round(p.damage*100)+'% · Effective health '+Math.round(p.health*100)+'%</p><div class="dog-meter joy-meter"><i style="width:'+s.bb141Bond+'%"></i></div></div>'+dogHomePrior(...args)};
// Optional walk: gentle automatic stroll, keyboard/touch steering, litter collection and treats.
// Runs on its own canvas and does not touch campaign input/physics or start another battle.
function openWalk(report){
 if(walk||report.walked||mode!=='menu')return;
 const panel=make('div','', 'position:fixed;inset:0;z-index:2147483000;background:#071b22dd;display:grid;place-items:center;padding:12px;box-sizing:border-box;');panel.id='bb141Walk';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');
 const card=make('section','', 'width:min(720px,100%);max-height:94vh;overflow:auto;background:#15363d;color:#f5fff9;border:1px solid #85d5b6;border-radius:16px;padding:14px;box-sizing:border-box;font:14px system-ui;');
 const title=make('h2','A walk with '+report.list[0].name,'margin:0 0 8px;color:#e5ffbd;');const status=make('div','75 seconds · Walk along the path','font-weight:800;margin-bottom:8px;');const cv=make('canvas');cv.width=680;cv.height=300;cv.style.cssText='width:100%;display:block;border-radius:10px;touch-action:none;background:#8fb477;';cv.setAttribute('aria-label','Park path, dog and walker');
 const controls=make('div','','display:flex;gap:7px;flex-wrap:wrap;margin-top:10px;justify-content:center;');const msg=make('div','Walking is automatic. Steer with the arrows, A/D or by tapping the path. Pick up after your dog.','margin-top:10px;min-height:40px;');
 const q=walk={panel,report,cv,status,msg,time:0,prev:performance.now(),pos:0,target:0,progress:0,treats:0,treatAt:-8,poo:false,picked:false,keys:new Set(),done:false,raf:0};
 const left=walkButton('◀ Left',()=>q.target=clampN(q.target-.32,-.85,.85)),right=walkButton('Right ▶',()=>q.target=clampN(q.target+.32,-.85,.85));
 const treat=walkButton('Give treat',()=>{if(q.done||q.time-q.treatAt<7||q.treats>=3)return;q.treatAt=q.time;q.treats++;msg.textContent='Happy tail wags! Treat '+q.treats+'/3.'});
 const bag=walkButton('Pick up poo',()=>{if(q.poo&&!q.picked&&!q.done){q.picked=true;msg.textContent='All clean! Good job looking after the park.'}});bag.disabled=true;
 const close=walkButton('End walk',()=>{if(!q.done){disposeWalk();return}disposeWalk()});close.style.background='#91aaa4';
 controls.append(left,right,treat,bag,close);card.append(title,status,cv,controls,msg);panel.append(card);(document.fullscreenElement||document.body).append(panel);q.buttons={left,right,treat,bag,close};
 cv.addEventListener('pointerdown',e=>{const rect=cv.getBoundingClientRect();q.target=clampN((e.clientX-rect.left)/rect.width*2-1,-.85,.85)});
 q.keydown=e=>{if(!walk)return;const k=e.key.toLowerCase();if(['arrowleft','arrowright','a','d','w','s','arrowup','arrowdown','escape',' '].includes(k)){if(k===' '&&e.target?.tagName==='BUTTON')return;e.preventDefault();e.stopImmediatePropagation();if(k==='escape'){disposeWalk();return}q.keys.add(k)}};q.keyup=e=>{q.keys.delete(e.key.toLowerCase())};
 window.addEventListener('keydown',q.keydown,true);window.addEventListener('keyup',q.keyup,true);
 function tick(t){if(walk!==q)return;const dt=Math.min(.075,Math.max(0,(t-q.prev)/1000));q.prev=t;if(!q.done&&!document.hidden){q.time=Math.min(CFG.walkSeconds,q.time+dt);if(q.keys.has('a')||q.keys.has('arrowleft'))q.target=clampN(q.target-dt,-.85,.85);if(q.keys.has('d')||q.keys.has('arrowright'))q.target=clampN(q.target+dt,-.85,.85);q.pos+=(q.target-q.pos)*Math.min(1,dt*3.5);if(q.time>=25&&!q.poo){q.poo=true;msg.textContent='Time to pick up the poo! Press the yellow button.'}if(!q.poo||q.picked)q.progress+=dt*12;if(q.time>=CFG.walkSeconds){if(!q.picked){msg.textContent='Pick up the poo before returning home.'}else completeWalk(q)}}
  if(!q.done){status.textContent=Math.max(0,Math.ceil(CFG.walkSeconds-q.time))+' sec · '+(q.poo&&!q.picked?'Pick up after your dog':'Bond '+report.list[0].p.bb141Bond+'/100');bag.disabled=!q.poo||q.picked;treat.disabled=q.treats>=3||q.time-q.treatAt<7}
  drawWalk(q);q.raf=requestAnimationFrame(tick)
 }
 q.raf=requestAnimationFrame(tick);treat.focus()
}
function drawWalk(q){const ctx=q.cv.getContext('2d'),w=q.cv.width,h=q.cv.height,t=q.progress;ctx.clearRect(0,0,w,h);
 ctx.fillStyle='#a8c985';ctx.fillRect(0,0,w,h);ctx.fillStyle='#88b66b';for(let i=0;i<13;i++){const y=(i*49+t*2)%h;ctx.fillRect(0,y,w,19)}
 ctx.fillStyle='#dec6a1';ctx.beginPath();ctx.moveTo(w*.42,0);ctx.lineTo(w*.58,0);ctx.lineTo(w*.86,h);ctx.lineTo(w*.14,h);ctx.closePath();ctx.fill();
 for(let i=0;i<15;i++){const y=(i*57+t*1.7)%h,side=i%2?1:-1,x=w/2+side*(w*.27+Math.sin(i*4)*40),r=12+y*.09;ctx.fillStyle='#715b44';ctx.fillRect(x-3,y,r*.25,r*1.2);ctx.fillStyle=['#366c4b','#497e4e','#5e9256'][i%3];ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
 const x=w/2+q.pos*128,y=222,bob=q.done?0:Math.sin(q.time*11)*2;
 // The avatar's own original block-style animal model, top-down walk view.
 ctx.fillStyle='#0003';ctx.beginPath();ctx.ellipse(x-36,y+8,19,8,0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#214d77';ctx.fillRect(x-9,y-19,18,22);ctx.fillStyle='#cb9e76';ctx.fillRect(x-7,y-30,14,13);ctx.fillStyle='#31434e';ctx.fillRect(x-8,y+3,6,15+bob);ctx.fillRect(x+2,y+3,6,15-bob);
 const dx=x-39,dy=y-38+bob;ctx.strokeStyle='#564b34';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-7,y-9);ctx.lineTo(dx,dy+5);ctx.stroke();
 const pet=q.report.list[0],d=pet.index>=0?dogPack[pet.index]:null,scale=lifeStage(pet.p.bb141Missions).size;
 ctx.save();ctx.translate(dx,dy);ctx.scale(scale,scale);ctx.fillStyle='#583d2b';for(let k=0;k<4;k++)ctx.fillRect((k%2?8:-12),(k<2?-7:10)+Math.sin(q.time*13+k)*3,5,12);ctx.fillStyle=d?.coat===2?'#824e31':'#bc8f52';ctx.fillRect(-11,-12,22,30);ctx.fillStyle='#dcb687';ctx.fillRect(-10,-25,20,16);ctx.fillStyle='#5f4633';ctx.fillRect(-13,-27,5,12);ctx.fillRect(8,-27,5,12);ctx.fillStyle='#2e2821';ctx.fillRect(-4,-29,8,5);ctx.strokeStyle='#a77d4f';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,18);ctx.lineTo(Math.sin(q.time*13)*11,31);ctx.stroke();ctx.restore();
 if(q.poo&&!q.picked){ctx.fillStyle='#6b4936';ctx.beginPath();ctx.ellipse(dx+11,dy+38,9,5,0,0,Math.PI*2);ctx.fill();ctx.fillRect(dx+7,dy+29,9,9)}
 if(q.time-q.treatAt<1.8){ctx.fillStyle='#f9d469';ctx.font='bold 20px system-ui';ctx.fillText('♥',dx-5,dy-36-(q.time-q.treatAt)*10)}
 if(q.done){ctx.fillStyle='#142c36e8';ctx.fillRect(0,0,w,h);ctx.textAlign='center';ctx.fillStyle='#d7f9bd';ctx.font='bold 27px system-ui';ctx.fillText('Back home!',w/2,58);for(const [i,c] of ['#b78d56','#77d5eb'].entries()){const bx=w/2+(i?85:-85);ctx.fillStyle='#6b8890';ctx.beginPath();ctx.ellipse(bx,145,54,22,0,0,Math.PI*2);ctx.fill();ctx.fillRect(bx-54,144,108,23);ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(bx,144,48,15,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#e7fff1';ctx.font='bold 14px system-ui';ctx.fillText(i?'WATER':'FOOD',bx,195)}ctx.font='bold 20px system-ui';ctx.fillText('Bond +'+(5+q.treats)+' · Food & water served',w/2,252);ctx.textAlign='start'}
}
function completeWalk(q){if(q.done)return;q.done=true;q.report.walked=true;for(const x of q.report.list){x.p.bb141Bond=clampN(x.p.bb141Bond+5+q.treats,0,100);if(x.index>=0&&dogPack[x.index]===x.p&&!x.p.lost){x.p.food=100;x.p.happy=clampN(x.p.happy+15,0,100)}}saveProgress();q.status.textContent='Walk complete · +'+(5+q.treats)+' bond';q.msg.textContent='Your dog has eaten and had fresh water.';for(const k of ['left','right','bag','treat'])q.buttons[k].disabled=true;q.buttons.close.textContent='Back to lobby';renderReport(document.querySelector('#victoryPanel .victory-summary'),q.report,'bb141VictoryDog');renderReport(document.getElementById('lobbyAvatarStack')?.parentElement,q.report,'bb141LobbyDog')}
function disposeWalk(){const q=walk;if(!q)return;walk=null;cancelAnimationFrame(q.raf);window.removeEventListener('keydown',q.keydown,true);window.removeEventListener('keyup',q.keyup,true);q.panel.remove();clearInput()}
})();
