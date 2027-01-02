/* V149 — fictional NWA Robot Police HQ, continuous Hope map rescue. Original building and invented site. */
(()=>{
'use strict';
const pad=window.BB143HopeSkate.pad,hopeMap=window.BB143HopeSkate.map,arenaId=hopeMap;
// Invented site, well away from the mapped village/industrial landmarks.
const site={x:-270,z:-170},localBlocks=[],blocks=arenas[hopeMap].blocks;
const p=(x,z,y=0)=>({x:site.x+x,z:site.z+z,y});
const a=(x,z,w,h,d,y=0,k='vrWall')=>{const b=[site.x+x,site.z+z,w,h,d,y,k];localBlocks.push(b);return b};
const landing=p(14,-38,.09),rearExit=p(14,-33),sideRear=p(31,-31),sideFront=p(31,7),front=p(8,4),lobbyPoint=p(8,-2),hall=p(8,-11),cellApproach=p(19,-11),cellInside=p(19,-17);
const zone=a=>!!a&&Math.abs(a.x-site.x)<48&&Math.abs(a.z-site.z+12)<47;
let installed=false;
function install(){if(installed)return;installed=true;for(const b of localBlocks)blocks.push(b);navCache.clear()}
function uninstall(){if(!installed)return;installed=false;for(const b of [...localBlocks,doorA,doorB]){const i=blocks.indexOf(b);if(i>=0)blocks.splice(i,1)}navCache.clear()}
// Stylised village roadside, near the church end of Hawarden Road. Check the
// existing terrain/obstacles rather than landing inside a building or traffic.
function insertionPoint(){
 for(const [x,z] of [[-5.2,86],[-5.2,82],[-5.2,90],[-4.8,86],[-4.8,82],[4.8,86],[4.8,90]]){
  const y=typeof floorAt==='function'?floorAt(x,z,.4,.34):0;
  if(Number.isFinite(y)&&!blocked(x,z,y,.5,1.9))return {x,z,y};
 }
 return {x:pad.x,z:pad.z+6,y:pad.y};
}
const distN=(x,y)=>Math.hypot(x.x-y.x,x.z-y.z),hopeActive=()=>map===hopeMap&&!!q,inMap=hopeActive,playing=()=>mode==='play'&&hopeActive();
const combat=()=>playing()&&zone(player)&&!paused&&!finishResult&&['outside','inside','hall','cell','restraint','escort-cell','escort-hall','escort-door','titans','return-corner','return-side','return'].includes(q.phase);
const doorA=[site.x+8,site.z+2,5.2,3.3,.24,0,'vrDoor'],doorB=[site.x+19,site.z-14,2.8,2.75,.24,0,'vrCellDoor'];
// Broad fictional modular academy: reception, labs, infirmary, central hall and side study cell.
// Glass is rendered over simple collision sections; the sliding entrance is a dynamic object.
a(-4.8,2,20.4,5,.42);a(17.8,2,14.4,5,.42);a(8,2,5.2,1.7,.42,3.3);
a(-15,-10,.42,5,24);a(25,-10,.42,5,24);a(5,-22,40,5,.42);a(5,-10,40.5,.35,24.5,5);
for(const x of [-6,14]){a(x,-17,.24,3.5,10);a(x,-3,.24,3.5,9)}
a(-10.5,-7,9,.26,.26,3.25);a(-10.5,-7,9,3.25,.26);a(19.5,-7,11,3.5,.26);
a(15.8,-14,3.6,2.75,.26);a(22.7,-14,4.6,2.75,.26);a(19,-14,2.8,.75,.26,2.75);a(14,-18,.26,3.5,8);
a(-11.5,-2,3.2,.9,1.3,0,'vrDesk');a(20,-2,4.4,1.05,1.3,0,'vrDesk');
// Reception: long counter and three perpendicular dividers, with the hall clear.
a(-.5,-4.65,9,1.05,1.1,0,'vrDesk');for(const x of [-2,1,4])a(x,-4.55,.13,1.2,2.2,1.05,'vrPartition');
// Decorative upper storey, exterior only; the ground floor is fully walkable.
a(5,2,40,2.8,.42,5.35);a(5,-22,40,2.8,.42,5.35);a(-15,-10,.42,2.8,24,5.35);a(25,-10,.42,2.8,24,5.35);a(5,-10,40.7,.28,24.7,8.15,'vrRoof');
a(-11,-16,3.5,.8,1.5,0,'vrBench');a(-9,-19,2.8,1.3,.7,0,'vrBench');a(22,-19,2.8,.7,1.3,0,'vrBench');
for(const [x,z] of [[-23,-5],[-24,-15],[27,13],[-23,5]])a(x,z,1.0,3.2,1.0,0,'vrColumn');
let q=null,serial=0,quiz=null,quizFrame=0,requested=false;
const removeDoor=b=>{const i=blocks.indexOf(b);if(i>=0){blocks.splice(i,1);navCache.clear()}};
const closeDoor=b=>{if(!blocks.includes(b)){blocks.push(b);navCache.clear()}};
function resetDoors(){removeDoor(doorA);removeDoor(doorB)}
function spawnRobot(x,z,i,big=false){const hp=big?320:105,b=makeBot(14200+i);Object.assign(b,{...p(x,z),home:p(x,z),safePose:p(x,z),id:14200+i,name:big?'TITAN ROBOT '+(i-3):'ROBOT OFFICER '+(i+1),hp,maxHp:hp,boss:big,objectiveBoss:big,scale:big?1.62:1.03,humanEnemy:false,hunter:false,camouflage:false,armor:big?'#e6ab56':'#607e92',cooldown:1.5+i*.2,vrRobot:true,hopeRobot:true,walk:0});return b}
const supportsPrior=operatorSupports;operatorSupports=function(){return inMap()||supportsPrior()};
const dogCombatPrior=bb111Combat;bb111Combat=function(){return playing()&&q?combat():dogCombatPrior()};
// Preserve Hope's normal world limits during the rescue.
const oldInit=initMission;
initMission=function(...args){if(!(requested&&map===hopeMap))return oldInit(...args);oldInit(...args);install();resetDoors();closeDoor(doorA);closeDoor(doorB);serial++;q={id:serial,phase:'board',door:0,cell:0,flight:0,mara:{...p(20.8,-19),yaw:0,walk:0,scale:1},trail:[],npcCD:.1,spawned:false,earned:false};Object.assign(player,{...pad,z:pad.z+6,yaw:Math.PI,vy:0});
 if(map===hopeMap){
  const goal=insertionPoint(),origin={...goal,y:goal.y+27};q.phase='insertion';q.drop=goal;
  playerChute={origin,goal,t:0,duration:7};
  Object.assign(player,origin,{yaw:Math.atan2(pad.x-goal.x,pad.z-goal.z),pitch:-.45,vy:0,inv:9});
 }
 bots=[];missionPoints=[];arenaGadgets=[];captureAssets=[];pickups=[];normalRemaining=0;normalSerial=0;bossPhase=bossCleared=false;checkpoint=0;clock=600;announce(q.phase==='insertion'?'PARACHUTE INSERTION · HOPE VILLAGE':'HOPE SKATEPARK · BOARD THE HELICOPTER')};
function guardSetup(){if(q.spawned)return;q.spawned=true;bots=[spawnRobot(2,8,0),spawnRobot(15,8,1),spawnRobot(8,-7,2),spawnRobot(19,-9,3)];pickups=[{...p(8,8),kind:'ammo',color:'#ffd786',cd:0},{...p(8,-5),kind:'health',color:'#74ffc0',cd:0},{...p(9,-12),kind:'ammo',color:'#ffd786',cd:0}]}
function bosses(){if(q.bosses)return;q.bosses=true;bots.push(...[[-3,12],[6,15],[20,13],[24,7]].map(([x,z],i)=>spawnRobot(x,z,4+i,true)));announce('FOUR TITANS ACTIVATED · CLEAR THE SIMULATION FIELD')}
function transition(phase,label){q.phase=phase;if(label)announce(label);refreshMissionGuide();objectiveNavHUD()}
function fly(from,to,dt,next){
 const out=next==='arrival-rear',duration=18,t=q.flight=Math.min(1,q.flight+dt/duration);
 const ease=v=>v*v*(3-2*v),cruise=ease(Math.max(0,Math.min(1,(t-.18)/.64)));
 const lift=t<.18?ease(t/.18):t>.82?ease((1-t)/.18):1;
 const heading=Math.atan2(to.x-from.x,to.z-from.z);
 Object.assign(player,{x:from.x+(to.x-from.x)*cruise,z:from.z+(to.z-from.z)*cruise,y:from.y+(to.y-from.y)*cruise+37*lift,yaw:heading,pitch:-.42,vy:0,inv:2});
 stopInput();
 if(t>=1){Object.assign(player,{...to,pitch:0,vy:0});for(const [i,d] of dogActors.entries())if(d&&d.state!=='lost'){Object.assign(d,{x:to.x+(i%2?1.6:-1.6),z:to.z+3,y:to.y,leap:0});d.path=[];d.nav=0}q.flight=0;
  if(out){guardSetup();Object.assign(player,rearExit);transition('arrival-rear','LANDED · FOLLOW THE FOOTPATH TO RECEPTION')}
  else{Object.assign(player,{x:pad.x,z:pad.z+4,y:pad.y});if(!q.earned){q.earned=true;creditCoins(1500,'mission');save()}transition('done','RESCUE COMPLETE · BACK AT HOPE SKATEPARK');window.BB143HopeSkate.combatTick?.();finishMission(true,'RESCUE COMPLETE · MARA SAFE')}
 }return true
}
const questions={
 math:[['What is 7 × 8?',['56','48','63'],0,'Seven groups of eight equal 56.'],['A code has 4 equal groups of 9. How many symbols?',['27','36','45'],1,'4 × 9 = 36.']],
 science:[['Which unit measures force?',['Joule','Newton','Metre'],1,'Force is measured in newtons.'],['A longer lever arm changes what for the same applied force?',['Turning effect increases','Mass disappears','Gravity stops'],0,'A longer perpendicular lever arm creates a larger turning effect.'],['Which property describes a material resisting being pulled apart?',['Electrical colour','Transparency','Tensile strength'],2,'Tensile strength describes resistance to being pulled apart.'],['Which of these is a metal?',['Copper','Rubber','Glass'],0,'Copper is a metal and conducts electricity well.']]
};
function showQuiz(kind,done){if(quiz||(q.nextQuizAt||0)>matchElapsed)return;const root=document.createElement('section');root.id='vrQuiz';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.style.cssText='position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:#091e2de8;color:#fff;padding:12px;font:16px system-ui';(document.fullscreenElement||document.body).append(root);
 const card=document.createElement('div');card.style.cssText='width:min(500px,100%);max-height:90vh;overflow:auto;padding:20px;border:2px solid #8ddde6;border-radius:14px;background:#19364a;box-sizing:border-box';root.append(card);paused=true;clearInput();
 quiz={root,card,kind,done,i:0,sel:0,last:[],token:q.id,buttons:[],busy:false};
 function render(){const item=questions[kind][quiz.i];card.replaceChildren();const title=document.createElement('h2');title.textContent=kind==='math'?'Virtual access code':'Virtual restraint release';const label=document.createElement('p');label.textContent='Question '+(quiz.i+1)+' of '+questions[kind].length;const prompt=document.createElement('h3');prompt.textContent=item[0];const comment=document.createElement('p');comment.setAttribute('aria-live','polite');card.append(title,label,prompt);
  const order=item[1].map((v,i)=>({v,i}));for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  quiz.buttons=order.map(({v,i})=>{const b=document.createElement('button');b.type='button';b.className='btn';b.style.cssText='display:block;width:100%;min-height:48px;margin:7px 0;background:#31607b;color:#fff;border:1px solid #95c4d5;border-radius:8px;font-weight:700;text-align:left;padding:10px';b.textContent=v;b.onfocus=()=>{if(quiz){const idx=quiz.buttons.indexOf(b);if(idx>=0)quiz.sel=idx}};b.onclick=()=>{if(!quiz||quiz.busy)return;if(i!==item[2]){comment.textContent='Try again. '+item[3];return}quiz.busy=true;comment.textContent='Correct! '+item[3];const token=quiz.token;setTimeout(()=>{if(!quiz||quiz.token!==token)return;if(++quiz.i===questions[kind].length){const cb=quiz.done;closeQuiz();cb()}else{quiz.busy=false;render()}},850)};card.append(b);return b});card.append(comment);quiz.sel=0;quiz.buttons[0]?.focus();clearPadFocus()
 }
 function key(e){if(!quiz)return;const k=e.key;if(!['Escape','Enter',' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k))return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(k==='Escape'){closeQuiz();return}if(k==='Enter'||k===' '){quiz.buttons[quiz.sel]?.click();return}const step=k==='ArrowUp'||k==='ArrowLeft'?-1:1;quiz.sel=(quiz.sel+step+quiz.buttons.length)%quiz.buttons.length;quiz.buttons[quiz.sel]?.focus()}
 quiz.key=key;window.addEventListener('keydown',key,true);
 render();

}
function closeQuiz(){if(!quiz)return;const k=quiz;quiz=null;if(q)q.nextQuizAt=matchElapsed+2;cancelAnimationFrame(quizFrame);window.removeEventListener('keydown',k.key,true);k.root.remove();clearInput();paused=false}
function escort(dt){
 const m=q.mara,newPoint=q.trail.at(-1);if(!newPoint||distN(newPoint,player)>1){q.trail.push({x:player.x,z:player.z,y:player.y});if(q.trail.length>150)q.trail.shift()}
 while(q.trail.length>1&&distN(m,q.trail[0])<.8)q.trail.shift();
 if(distN(m,player)>2.2){if(lineClear(V(m.x,1.1,m.z),V(player.x,1.1,player.z))&&distN(m,player)<9)q.trail=[{x:player.x,z:player.z,y:player.y}];const g=q.trail[0]||player,n=distN(m,g);if(n>.1){const yaw=Math.atan2(g.x-m.x,g.z-m.z),step=Math.min(n,dt*5.2),x=m.x+Math.sin(yaw)*step,z=m.z+Math.cos(yaw)*step;if(!blocked(x,z,0,.30,1.7)){Object.assign(m,{x,z,yaw});m.walk+=step*8}else if(n<1.4)q.trail.shift()}}
 q.npcCD-=dt;if(q.npcCD<=0&&combat()){const b=bots.filter(b=>b.vrRobot&&b.hp>0&&distN(b,m)<20&&lineClear(V(m.x,m.y+1.28,m.z),V(b.x,b.y+1.1,b.z))).sort((x,y)=>distN(x,m)-distN(y,m))[0];if(b){q.npcCD=1.15;m.yaw=Math.atan2(b.x-m.x,b.z-m.z);const o=V(m.x,m.y+1.25,m.z),t=V(b.x,b.y+1.2,b.z);addTrace(o,t,'#76e6eb',.16,1.15);hitBot(b,22,false,false,'technician',false,{point:t,zone:'body'})}}
}
const oldTick=updateMission;
updateMission=function(dt){if(!playing()||!q)return oldTick(dt);matchElapsed+=dt;clock=600;window.BB143HopeSkate.combatTick?.();
 if(q.phase==='insertion'){
  if(!playerChute){player.pitch=0;transition('board','LANDED · HEAD TO THE SKATEPARK HELICOPTER')}
  return true;
 }
 if(q.phase==='board'&&distN(player,pad)<3){transition('flight-out','AUTO FLIGHT · NWA ROBOT POLICE HQ');return true}
 if(q.phase==='flight-out')return fly(pad,landing,dt,'arrival-rear');
 if(q.phase==='flight-back')return fly(landing,pad,dt,'done');
 if(q.phase==='arrival-rear'&&distN(player,sideRear)<4)transition('arrival-side','FOLLOW THE EXTERIOR WALKWAY');
 if(q.phase==='arrival-side'&&distN(player,sideFront)<4)transition('outside','FRONT SLIDING ENTRANCE');
 if(q.phase==='outside'&&distN(player,front)<4){q.door=Math.min(1,q.door+dt*1.8);if(q.door>=.9){removeDoor(doorA);transition('inside','ENTER THE RECEPTION AND FIND THE SIDE ROOM')}}
 if(q.phase==='inside'&&distN(player,p(-.55,-3))<5&&!q.deskSeen){q.deskSeen=true;announce('RECEPTION · SERGEANT GEAR · ROBOT DESK OFFICER')}
 if(q.phase==='inside'&&distN(player,lobbyPoint)<3)transition('hall','FOLLOW THE CENTRAL HALL');
 if(q.phase==='hall'&&distN(player,hall)<3)transition('cell','LOCATE THE VIRTUAL CELL');
 if(q.phase==='cell'&&distN(player,cellApproach)<3){if(bots.some(b=>b.vrRobot&&b.hp>0)){if(!q.told){q.told=true;announce('DISABLE THE REMAINING TRAINING ROBOTS FIRST')}}else showQuiz('math',()=>{removeDoor(doorB);q.cell=1;transition('restraint','CELL OPEN · RELEASE THE SIMULATION RESTRAINT')})}
 if(q.phase==='restraint'&&distN(player,cellInside)<3)showQuiz('science',()=>{Object.assign(q.mara,p(20.4,-17));q.trail=[{x:player.x,z:player.z,y:player.y}];transition('escort-cell','MARA HAS A STUN BLASTER · ESCORT HER OUT')});
 if(q.phase.startsWith('escort')||q.phase==='titans'||q.phase.startsWith('return')){escort(dt);if(q.phase==='escort-cell'&&distN(player,cellApproach)<3)transition('escort-hall','RETURN ALONG THE HALL');else if(q.phase==='escort-hall'&&distN(player,hall)<3)transition('escort-door','RETURN TO RECEPTION');else if(q.phase==='escort-door'&&distN(player,front)<4){bosses();transition('titans','DISABLE ALL FOUR TITANS')}else if(q.phase==='titans'&&bots.every(b=>b.hp<=0))transition('return-corner','RETURN VIA THE WALKWAY');else if(q.phase==='return-corner'&&distN(player,sideFront)<4)transition('return-side','FOLLOW THE SIDE WALKWAY');else if(q.phase==='return-side'&&distN(player,sideRear)<4)transition('return','BOARD THE HELICOPTER');else if(q.phase==='return'&&distN(player,landing)<3&&distN(q.mara,landing)<5){transition('flight-back','AUTO FLIGHT · RETURN TO THE HELIPAD');return true}}
 return false
};
function skip(fn){return function(...args){if(!inMap())return fn(...args)}}
eduInit=skip(eduInit);academyStartSquad=skip(academyStartSquad);operatorStart=skip(operatorStart);roamingSnipers=skip(roamingSnipers);
const assetPrior=initAssets;initAssets=function(...args){if(inMap()){captureAssets=[];return}return assetPrior(...args)};
const placePrior=placeRivals;placeRivals=function(...args){if(inMap())return [];return placePrior(...args)};
const bossPrior=finalBossUpdate;finalBossUpdate=function(...args){return inMap()?false:bossPrior(...args)};
const botPrior=updateBot;updateBot=function(b,dt){if(!playing()||!b.vrRobot)return botPrior(b,dt);if(b.hp<=0)return;return botPrior(b,dt)};
const objectivePrior=objectiveTarget;
objectiveTarget=function(...args){if(!playing()||!q||finishResult)return objectivePrior(...args);const goals={insertion:[q.drop,'PARACHUTE LANDING'],board:[pad,'BOARD HELICOPTER'],'arrival-rear':[sideRear,'FOLLOW WALKWAY'],'arrival-side':[sideFront,'FRONT ENTRANCE'],outside:[front,'SLIDING ENTRANCE'],inside:[lobbyPoint,'RECEPTION'],hall:[hall,'CENTRAL HALL'],cell:[cellApproach,'MATHS ACCESS QUIZ'],restraint:[cellInside,'SCIENCE QUIZ'], 'escort-cell':[cellApproach,'ESCORT MARA · CELL EXIT'],'escort-hall':[hall,'CENTRAL HALL'],'escort-door':[front,'EXIT TO SIMULATION FIELD'],'return-corner':[sideFront,'WALKWAY'],'return-side':[sideRear,'REAR COURTYARD'],return:[landing,'BOARD HELICOPTER']};if(q.phase==='titans'){const b=bots.filter(b=>b.hp>0).sort((a,b)=>distN(a,player)-distN(b,player))[0];return b?{p:b,name:'TITAN · '+bots.filter(b=>b.hp>0).length+' REMAINING'}:null}const goal=goals[q.phase];return goal?{p:goal[0],name:goal[1]}:null};
const hudPrior=updateHUD;updateHUD=function(...args){const out=hudPrior(...args);if(playing()&&q){$('roundLabel').textContent='HOPE · NWA ROBOT POLICE HQ';$('objective').textContent=q.phase==='flight-out'||q.phase==='flight-back'?'AUTOMATIC FLIGHT':q.phase==='titans'?'TITANS REMAINING · '+bots.filter(b=>b.hp>0).length:objectiveTarget()?.name||'RESCUE COMPLETE'}return out};
const style={color:'#ede6cd',secondary:'#315c5a',body:{fashion:3,build:0,height:2,gender:1,hairChoice:4,footwear:2},appearance:{skinColor:'#c38f72',hair:'#65402e',hairStyle:3,eyeStyle:0}};
function B(x,y,z,w,h,d,c,angle=0){box(site.x+x,y,site.z+z,w,h,d,c,angle)}
function glass(x,z,w,y,h){B(x,y,z,w,h,.08,'#537a9f');B(x,y+h*.76,z+.052,w*.94,.075,.022,'#a9d9e7');for(const xx of [x-w/2,x,x+w/2])B(xx,y,z+.07,.085,h,.075,'#dae5ef');for(const yy of [y,y+h-.07])B(x,yy,z+.07,w,.075,.08,'#dae5ef')}
function policeModel(b,desk=false){
 if(!b||b.hp<=0)return;
 const scale=b.scale||1,p={x:b.x,y:b.y||0,z:b.z,yaw:b.yaw||0,scale};
 const uniform='#244474',vest='#202f43',metal='#b6c6d0',trim='#779ccd',step=desk?0:Math.sin(b.walk||0)*.16;
 if(desk&&typeof roundSegment==='function'){
  roundSegment(V(p.x,.85,p.z),V(p.x,1.44,p.z),.49,.57,uniform,10);
  roundSegment(V(p.x,1.44,p.z),V(p.x,1.71,p.z),.57,.33,uniform,10);
 }else{local(p,0,.7,0,.63,.67,.39,uniform);local(p,0,.88,.225,.54,.45,.09,vest)}
 for(const k of [-1,1]){local(p,k*.215,0,k*step,.23,.71,.27,uniform);local(p,k*.215,0,.10+k*step,.27,.17,.39,'#1e2833');local(p,k*(desk?.47:.40),.78,0,.22,.59,.23,uniform);local(p,k*(desk?.47:.40),.67,.02,.2,.18,.24,metal)}
 local(p,0,desk?1.72:1.37,0,.47,.39,.43,metal);local(p,0,desk?1.78:1.43,.23,.40,.15,.06,'#27394a');
 for(const k of [-1,1])local(p,k*.11,desk?1.82:1.47,.268,.11,.075,.025,'#78eafa');
 local(p,0,desk?2.09:1.74,0,.58,.17,.49,uniform);local(p,0,desk?2.06:1.71,.145,.60,.065,.46,'#182b4e');local(p,0,desk?2.115:1.765,.26,.12,.095,.025,'#f2d889');
 local(p,-.15,1.17,.273,.10,.08,.025,'#f6d687');local(p,.15,1.16,.273,.15,.055,.025,trim);
 if(desk){for(const k of [-1,1])for(let i=0;i<3;i++)local(p,k*.47,1.20+i*.057,.13,.14,.025,.035,'#f5d789')}
 else{local(p,.38,.92,.35,.16,.18,.46,'#394657');local(p,.38,.99,.61,.085,.085,.19,'#6c8799')}
}
const priorRobot=robotModel;robotModel=function(b,...args){if(b?.vrRobot&&hopeActive())return policeModel(b);return priorRobot(b,...args)};
let scenery=null;
function staticMesh(){
 // Blue and white original geometry, no real facility reference or layout.
 B(5,.015,-10,39.8,.025,23.7,'#b0b8be');B(5,.016,8,45,.025,13,'#626f79');B(31,.017,-12,6,.03,44,'#89939d');B(22,.017,-38,25,.03,12,'#879197');
 for(const b of localBlocks){const [x,z,w,h,d,y,k]=b;box(x,y,z,w,h,d,k==='vrDesk'?'#526985':k==='vrPartition'?'#d7e1ea':k==='vrBench'?'#73818f':k==='vrRoof'?'#324e71':y>=5?'#e3e9ee':'#d4dae2')}
 for(let x=-13;x<24;x+=4.8){if(Math.abs(x-8)>3.6)glass(x,2.245,3.25,1.35,1.65);glass(x,2.245,3.25,6,1.35)}
 B(5,3.2,2.27,40,.85,.10,'#245391');B(5,5.02,2.26,40,.31,.12,'#3469a2');B(5,7.8,2.26,40,.31,.12,'#245391');
 for(let x=-13;x<25;x+=4.7){B(x,3.39,2.34,.15,.52,.12,'#e3e9ed');B(x,5.9,-22.26,3.0,1.45,.08,'#6186a4')}
 B(8,3.52,2.36,5.8,.74,.12,'#153d74');
 // Original generic POLICE sign, drawn with a tiny block-font texture-free mesh.
 const letters=['111101111100100','111101101101111','100100100100111','111010010010111','111100100100111','111100110100111'];
 for(let i=0;i<letters.length;i++){const bits=letters[i];for(let n=0;n<Math.min(15,bits.length);n++)if(bits[n]==='1')B(6.15+i*.64+(n%3)*.13,3.64+(4-Math.floor(n/3))*.10,2.45,.11,.085,.04,'#f5f9ff')}
 for(let z=-20;z<2;z+=2.5){B(5,.044,z,3.5,.015,.06,'#8c939b');B(8.35,.047,z,.06,.015,2.5,'#a83b47');B(-1,.047,z,.06,.015,2.5,'#a83b47')}
 for(let x=-13;x<=24;x+=2.5)B(x,.044,-12,.05,.015,20,'#8c939b');
 for(const x of [-3.55,-.55,2.45]){B(x,1.05,-4.65,2.7,.12,1.35,'#344960');B(x,1.22,-4.95,.65,.42,.10,'#1a2836');B(x,1.26,-4.876,.54,.28,.023,'#a0dbe2');B(x,1.16,-4.45,.58,.045,.26,'#414f60');B(x,.03,-6.03,.55,.50,.55,'#344554');B(x,.56,-6.27,.62,.55,.12,'#344554')}
 for(const z of [-2,-11,-19]){B(7,4.6,z,1.2,.12,2.7,'#e9edf1');B(7,4.58,z,.95,.02,2.4,'#f3fffd')}
 for(let z=-20;z<=-15;z+=2.5){B(23,.1,z,.8,.65,1.3,'#6b757e');B(23,.76,z,.78,.1,1.27,'#8a9ea7')}
 B(14,.025,-38,8,.035,8,'#293b42');for(const k of [-1,1])B(14+k*1.3,.062,-38,.35,.025,4,'#f5d676');B(14,.062,-38,2.9,.025,.35,'#f5d676');
 for(let i=0;i<4;i++)B(14+Math.sin(i*Math.PI/2)*3.8,.07,-38+Math.cos(i*Math.PI/2)*3.8,.28,.14,.28,'#8ce8e2')
}
function mesh(){
 if(!scenery){const first=vertices.length;staticMesh();scenery=vertices.slice(first);vertices.length=first}
 for(const n of scenery)vertices.push(n);
 for(const k of [-1,1]){const dx=k*(1.3+2.6*(q?.door||0));glass(8+dx,2.25,2.55,0,3.25);B(8+dx+k*.75,1.25,2.34,.09,.55,.1,'#e0f0f1')}
 if(!q?.cell){for(let x=17.7;x<=20.4;x+=.32)B(x,0,-14,.065,2.75,.13,'#656d77');for(const y of [.2,2.4])B(19,y,-14,2.8,.09,.13,'#9ba6ae')}
 policeModel({...p(-.55,-6.8),yaw:0,hp:1,scale:1},true);
 if(q&&!['insertion','board','flight-out','done','flight-back'].includes(q.phase)){
  heliModel({...landing,yaw:0,cityAir:false,hits:0},matchElapsed);
  const escorting=q.phase.startsWith('escort')||q.phase==='titans'||q.phase.startsWith('return');
  humanModel(q.mara,style,q.mara.walk||0,escorting);if(!escorting)box(q.mara.x,1.02,q.mara.z+.2,.35,.07,.13,'#81d4d0')
 }
}
const flightGun=firstPersonStrikeGeometry;firstPersonStrikeGeometry=function(...args){if(playing()&&q?.phase.startsWith('flight')){const old=vertices;vertices=[];try{box(0,-.85,1.2,1.85,.26,.55,'#354a58');for(const k of [-1,1]){box(k*.96,-.30,1.3,.10,1.14,.12,'#263947');box(k*.49,-.61,1.35,.34,.16,.08,'#71838d')}box(0,.83,1.3,1.95,.08,.15,'#263947');return new Float32Array(vertices)}finally{vertices=old}}return flightGun(...args)};
const shootPrior=shoot;shoot=function(...args){if(playing()&&!combat())return;return shootPrior(...args)};
const priorLobby=lobby;lobby=function(...args){const was=!!q&&(inMap()||hopeActive());if(was){if(q.phase==='insertion')playerChute=null;closeQuiz();resetDoors()}const result=priorLobby(...args);if(was&&mode!=='play'){q=null;requested=false;resetDoors();uninstall()}return result};
const receiptPrior=settleVictory;settleVictory=function(...args){const r=receiptPrior(...args);if(q&&(inMap()||hopeActive()))r.match='Hope · Helicopter Rescue';return r};
const panelPrior=padCurrentPanel;padCurrentPanel=function(){if(quiz)return 'vrQuiz';if(document.getElementById('bb141Walk'))return 'bb141Walk';return panelPrior()};
const menuButton=document.createElement('button');menuButton.type='button';menuButton.className='choice';menuButton.dataset.rescue='hope';menuButton.innerHTML='CAMPAIGN · Hope Helicopter Rescue<small>NWA Robot Police HQ · One continuous Hope map</small>';
const container=document.querySelector('.game-contracts');const hope=[...(container?.querySelectorAll('.choice')||[])].find(e=>e.textContent.trim().startsWith('CAMPAIGN · Hope'));if(hope)hope.after(menuButton);else container?.append(menuButton);
menuButton.onclick=()=>{if(mode!=='menu'||accountLayer?.isOpen()||briefingState)return;requested=true;selectMatch('parkour');map=hopeMap;lastBattleMap=map;resetDoors();buildMap();demo();syncMapChoices();lobbyFoldLabels();if(!launchChosenGame())requested=false};
const guidePrior=missionGuide;missionGuide=function(...args){if(!playing()||!q||finishResult)return guidePrior(...args);const t=objectiveTarget();return t?['vr143-'+q.phase,t.name,q.phase==='insertion'?'Parachute down to the village, then follow the marker to the skatepark.':q.phase==='board'?'Walk to the helicopter at Hope Skatepark.':'Follow the rescue checkpoint.']:null};
const navPrior=objectiveNavHUD;objectiveNavHUD=function(...args){const r=navPrior(...args);if(playing()&&q){const t=objectiveTarget();if(t&&$('objectiveNavName'))$('objectiveNavName').textContent=t.name}return r};
window.BB143Rescue={hopeActive,combat,zone:a=>hopeActive()&&zone(a),hopeMarker:()=>{if(!hopeActive())return null;const t=objectiveTarget();return t?{...t.p,label:t.name}:null},drawHope:()=>{if(!hopeActive())return;if(distN(player,site)<100)mesh();if(['insertion','board','done'].includes(q.phase)&&distN(player,pad)<100)heliModel({...pad,yaw:Math.PI,cityAir:false,hits:0},matchElapsed)}};
window.BB142RescueAcademy={arena:arenaId,phase:()=>q?.phase,points:{pad,landing,rearExit,sideRear,sideFront,front,lobbyPoint,hall,cellApproach,cellInside},questions};
})();
