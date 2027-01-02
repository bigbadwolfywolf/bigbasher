/* V148 — original Hope Virtual Rescue Academy. No real-world facility layout. */
(()=>{
'use strict';
const blocks=[],arenaId=arenas.length;
arenas.push({name:'Hope · Virtual Rescue Academy',sky:'#9ac5dc',fog:'#c0d5d6',floor:'#678d73',wall:'#495c64',panel:'#a9b8bf',accent:'#58c6ca',dark:'#435861',blocks});
missionData[arenaId]={tx:0,tz:0,along:true,x:0,z:0,side:1};
const a=(x,z,w,h,d,y=0,k='vrWall')=>{const b=[x,z,w,h,d,y,k];blocks.push(b);return b};
const pad=window.BB143HopeSkate.pad,hopeMap=window.BB143HopeSkate.map,landing={x:14,z:20,y:0},front={x:8,z:4,y:0},lobbyPoint={x:8,z:-2,y:0},hall={x:8,z:-11,y:0},cellApproach={x:19,z:-11,y:0},cellInside={x:19,z:-17,y:0};
// Stylised village roadside, near the church end of Hawarden Road. Check the
// existing terrain/obstacles rather than landing inside a building or traffic.
function insertionPoint(){
 for(const [x,z] of [[-5.2,86],[-5.2,82],[-5.2,90],[-4.8,86],[-4.8,82],[4.8,86],[4.8,90]]){
  const y=typeof floorAt==='function'?floorAt(x,z,.4,.34):0;
  if(Number.isFinite(y)&&!blocked(x,z,y,.5,1.9))return {x,z,y};
 }
 return {x:pad.x,z:pad.z+6,y:pad.y};
}
const p=(x,z,y=0)=>({x,z,y}),distN=(x,y)=>Math.hypot(x.x-y.x,x.z-y.z),inMap=()=>map===arenaId,hopeActive=()=>map===hopeMap&&!!q,playing=()=>mode==='play'&&(inMap()||hopeActive());
const doorA=[8,2,5.2,3.3,.24,0,'vrDoor'],doorB=[19,-14,2.8,2.75,.24,0,'vrCellDoor'];
// Broad fictional modular academy: reception, labs, infirmary, central hall and side study cell.
// Glass is rendered over simple collision sections; the sliding entrance is a dynamic object.
a(-4.8,2,20.4,5,.42);a(17.8,2,14.4,5,.42);a(8,2,5.2,1.7,.42,3.3);
a(-15,-10,.42,5,24);a(25,-10,.42,5,24);a(5,-22,40,5,.42);a(5,-10,40.5,.35,24.5,5);
for(const x of [-6,14]){a(x,-17,.24,3.5,10);a(x,-3,.24,3.5,9)}
a(-10.5,-7,9,.26,.26,3.25);a(-10.5,-7,9,3.25,.26);a(19.5,-7,11,3.5,.26);
a(15.8,-14,3.6,2.75,.26);a(22.7,-14,4.6,2.75,.26);a(19,-14,2.8,.75,.26,2.75);a(14,-18,.26,3.5,8);
a(-11.5,-2,3.2,.9,1.3,0,'vrDesk');a(20,-2,4.4,1.05,1.3,0,'vrDesk');
a(-11,-16,3.5,.8,1.5,0,'vrBench');a(-9,-19,2.8,1.3,.7,0,'vrBench');a(22,-19,2.8,.7,1.3,0,'vrBench');
for(const [x,z] of [[-23,-5],[-24,-15],[27,13],[-23,5]])a(x,z,1.0,3.2,1.0,0,'vrColumn');
let q=null,serial=0,quiz=null,quizFrame=0,requested=false;
const removeDoor=b=>{const i=blocks.indexOf(b);if(i>=0){blocks.splice(i,1);navCache.clear()}};
const closeDoor=b=>{if(!blocks.includes(b)){blocks.push(b);navCache.clear()}};
function resetDoors(){removeDoor(doorA);removeDoor(doorB)}
function spawnRobot(x,z,i,big=false){const hp=big?320:105,b=makeBot(14200+i);Object.assign(b,{x,z,y:0,home:p(x,z),safePose:p(x,z),id:14200+i,name:big?'TITAN TRAINING ROBOT '+(i-3):'ROBOT SENTRY '+(i+1),hp,maxHp:hp,boss:big,objectiveBoss:big,scale:big?1.62:1.03,humanEnemy:false,hunter:false,camouflage:false,armor:big?'#e6ab56':'#607e92',cooldown:1.5+i*.2,vrRobot:true,walk:0});return b}
const supportsPrior=operatorSupports;operatorSupports=function(){return inMap()||supportsPrior()};
const dogCombatPrior=bb111Combat;bb111Combat=function(){return playing()&&q?!paused&&!finishResult&&!['insertion','board','flight-out','flight-back','done'].includes(q.phase):dogCombatPrior()};
const oldCompact=compactDuelMap;compactDuelMap=function(){return inMap()||oldCompact()};
const oldInit=initMission;
initMission=function(...args){if(!inMap()&&!(requested&&map===hopeMap))return oldInit(...args);if(map===hopeMap)oldInit(...args);resetDoors();closeDoor(doorA);closeDoor(doorB);serial++;q={id:serial,phase:'board',door:0,cell:0,flight:0,mara:{x:20.8,z:-19,y:0,yaw:0,walk:0,scale:1},trail:[],npcCD:.1,spawned:false,earned:false};Object.assign(player,{...pad,z:pad.z+6,yaw:Math.PI,vy:0});
 if(map===hopeMap){
  const goal=insertionPoint(),origin={...goal,y:goal.y+27};q.phase='insertion';q.drop=goal;
  playerChute={origin,goal,t:0,duration:7};
  Object.assign(player,origin,{yaw:Math.atan2(pad.x-goal.x,pad.z-goal.z),pitch:-.45,vy:0,inv:9});
 }
 bots=[];missionPoints=[];arenaGadgets=[];captureAssets=[];pickups=[];normalRemaining=0;normalSerial=0;bossPhase=bossCleared=false;checkpoint=0;clock=600;announce(q.phase==='insertion'?'PARACHUTE INSERTION · HOPE VILLAGE':'HOPE SKATEPARK · BOARD THE HELICOPTER')};
function guardSetup(){if(q.spawned)return;q.spawned=true;bots=[spawnRobot(2,8,0),spawnRobot(15,8,1),spawnRobot(-1,-4,2),spawnRobot(12,-9,3)];pickups=[{...p(8,8),kind:'ammo',color:'#ffd786',cd:0},{...p(8,-5),kind:'health',color:'#74ffc0',cd:0},{...p(9,-12),kind:'ammo',color:'#ffd786',cd:0}]}
function bosses(){if(q.bosses)return;q.bosses=true;bots.push(...[[-3,12],[6,15],[20,13],[24,7]].map(([x,z],i)=>spawnRobot(x,z,4+i,true)));announce('FOUR TITANS ACTIVATED · CLEAR THE SIMULATION FIELD')}
function transition(phase,label){q.phase=phase;if(label)announce(label);refreshMissionGuide();objectiveNavHUD()}
function fly(from,to,dt,next){
 const out=next==='outside',dest=out?arenaId:hopeMap;q.flight=Math.min(1,q.flight+dt/8);const t=q.flight;
 if(t>=.5&&map!==dest){map=dest;buildMap(true);if(out){document.documentElement.classList.remove('bbhope-play','bbhope-combat');dogStart()}else document.documentElement.classList.add('bbhope-play');shots=[];tracers=[];clearInput();navCache.clear()}
 const pos=t<.5?from:to,alt=Math.sin(Math.PI*t)*13;Object.assign(player,{x:pos.x,z:pos.z,y:pos.y+alt,yaw:out?Math.PI:0,pitch:-.26,vy:0,inv:2});stopInput();
 if(t>=1){player.y=to.y;player.pitch=0;for(const [i,d] of dogActors.entries())if(d&&d.state!=='lost'){Object.assign(d,{x:to.x+(i%2?1.6:-1.6),z:to.z+3,y:to.y,leap:0});d.path=[];d.nav=0}player.yaw=out?Math.PI:0;q.flight=0;
  if(out){guardSetup();Object.assign(player,{x:landing.x,z:landing.z-3});transition('outside','VIRTUAL ACADEMY · FOLLOW THE ENTRANCE')}
  else{Object.assign(player,{x:pad.x,z:pad.z+4,y:pad.y});if(!q.earned){q.earned=true;creditCoins(1500,'mission');save()}transition('done','RESCUE COMPLETE · BACK AT HOPE SKATEPARK');finishMission(true,'VIRTUAL RESCUE COMPLETE · MARA SAFE')}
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
 const m=q.mara,newPoint=q.trail.at(-1);if(!newPoint||distN(newPoint,player)>1){q.trail.push(p(player.x,player.z,player.y));if(q.trail.length>150)q.trail.shift()}
 while(q.trail.length>1&&distN(m,q.trail[0])<.8)q.trail.shift();
 if(distN(m,player)>2.2){if(lineClear(V(m.x,1.1,m.z),V(player.x,1.1,player.z))&&distN(m,player)<9)q.trail=[p(player.x,player.z)];const g=q.trail[0]||player,n=distN(m,g);if(n>.1){const yaw=Math.atan2(g.x-m.x,g.z-m.z),step=Math.min(n,dt*5.2),x=m.x+Math.sin(yaw)*step,z=m.z+Math.cos(yaw)*step;if(!blocked(x,z,0,.30,1.7)){Object.assign(m,{x,z,yaw});m.walk+=step*8}else if(n<1.4)q.trail.shift()}}
 q.npcCD-=dt;if(q.npcCD<=0){const b=bots.filter(b=>b.vrRobot&&b.hp>0&&distN(b,m)<20&&lineClear(V(m.x,m.y+1.28,m.z),V(b.x,b.y+1.1,b.z))).sort((x,y)=>distN(x,m)-distN(y,m))[0];if(b){q.npcCD=1.15;m.yaw=Math.atan2(b.x-m.x,b.z-m.z);const o=V(m.x,m.y+1.25,m.z),t=V(b.x,b.y+1.2,b.z);addTrace(o,t,'#76e6eb',.16,1.15);hitBot(b,22,false,false,'technician',false,{point:t,zone:'body'})}}
}
const oldTick=updateMission;
updateMission=function(dt){if(!playing()||!q)return oldTick(dt);matchElapsed+=dt;clock=600;
 if(q.phase==='insertion'){
  if(!playerChute){player.pitch=0;transition('board','LANDED · HEAD TO THE SKATEPARK HELICOPTER')}
  return true;
 }
 if(q.phase==='board'&&distN(player,pad)<3){transition('flight-out','AUTO FLIGHT · VIRTUAL ACADEMY');return true}
 if(q.phase==='flight-out')return fly(pad,landing,dt,'outside');
 if(q.phase==='flight-back')return fly(landing,pad,dt,'done');
 if(q.phase==='outside'&&distN(player,front)<4){q.door=Math.min(1,q.door+dt*1.8);if(q.door>=.9){removeDoor(doorA);transition('inside','ENTER THE RECEPTION AND FIND THE SIDE ROOM')}}
 if(q.phase==='inside'&&distN(player,lobbyPoint)<3)transition('hall','FOLLOW THE CENTRAL HALL');
 if(q.phase==='hall'&&distN(player,hall)<3)transition('cell','LOCATE THE VIRTUAL CELL');
 if(q.phase==='cell'&&distN(player,cellApproach)<3){if(bots.some(b=>b.vrRobot&&b.hp>0)){if(!q.told){q.told=true;announce('DISABLE THE REMAINING TRAINING ROBOTS FIRST')}}else showQuiz('math',()=>{removeDoor(doorB);q.cell=1;transition('restraint','CELL OPEN · RELEASE THE SIMULATION RESTRAINT')})}
 if(q.phase==='restraint'&&distN(player,cellInside)<3)showQuiz('science',()=>{q.mara.x=20.4;q.mara.z=-17;q.trail=[p(player.x,player.z)];transition('escort-cell','MARA HAS A STUN BLASTER · ESCORT HER OUT')});
 if(q.phase.startsWith('escort')||q.phase==='titans'||q.phase==='return'){escort(dt);if(q.phase==='escort-cell'&&distN(player,cellApproach)<3)transition('escort-hall','RETURN ALONG THE HALL');else if(q.phase==='escort-hall'&&distN(player,hall)<3)transition('escort-door','RETURN TO RECEPTION');else if(q.phase==='escort-door'&&distN(player,front)<4){bosses();transition('titans','DISABLE ALL FOUR TITANS')}else if(q.phase==='titans'&&bots.every(b=>b.hp<=0))transition('return','RETURN TO THE HELICOPTER');else if(q.phase==='return'&&distN(player,landing)<3&&distN(q.mara,landing)<5){transition('flight-back','AUTO FLIGHT · RETURN TO THE HELIPAD');return true}}
 return false
};
function skip(fn){return function(...args){if(!inMap())return fn(...args)}}
eduInit=skip(eduInit);academyStartSquad=skip(academyStartSquad);operatorStart=skip(operatorStart);roamingSnipers=skip(roamingSnipers);
const assetPrior=initAssets;initAssets=function(...args){if(inMap()){captureAssets=[];return}return assetPrior(...args)};
const placePrior=placeRivals;placeRivals=function(...args){if(inMap())return [];return placePrior(...args)};
const bossPrior=finalBossUpdate;finalBossUpdate=function(...args){return inMap()?false:bossPrior(...args)};
const botPrior=updateBot;updateBot=function(b,dt){if(!playing()||!b.vrRobot)return botPrior(b,dt);if(b.hp<=0)return;return botPrior(b,dt)};
const objectivePrior=objectiveTarget;
objectiveTarget=function(...args){if(!playing()||!q||finishResult)return objectivePrior(...args);const goals={insertion:[q.drop,'PARACHUTE LANDING'],board:[pad,'BOARD HELICOPTER'],outside:[front,'SLIDING ENTRANCE'],inside:[lobbyPoint,'RECEPTION'],hall:[hall,'CENTRAL HALL'],cell:[cellApproach,'MATHS ACCESS QUIZ'],restraint:[cellInside,'SCIENCE QUIZ'], 'escort-cell':[cellApproach,'ESCORT MARA · CELL EXIT'],'escort-hall':[hall,'CENTRAL HALL'],'escort-door':[front,'EXIT TO SIMULATION FIELD'],return:[landing,'BOARD HELICOPTER']};if(q.phase==='titans'){const b=bots.filter(b=>b.hp>0).sort((a,b)=>distN(a,player)-distN(b,player))[0];return b?{p:b,name:'TITAN · '+bots.filter(b=>b.hp>0).length+' REMAINING'}:null}const goal=goals[q.phase];return goal?{p:goal[0],name:goal[1]}:null};
const hudPrior=updateHUD;updateHUD=function(...args){const out=hudPrior(...args);if(playing()&&q){$('roundLabel').textContent='HOPE · VIRTUAL RESCUE ACADEMY';$('objective').textContent=q.phase==='flight-out'||q.phase==='flight-back'?'AUTOMATIC FLIGHT':q.phase==='titans'?'TITANS REMAINING · '+bots.filter(b=>b.hp>0).length:objectiveTarget()?.name||'RESCUE COMPLETE'}return out};
const style={color:'#ede6cd',secondary:'#315c5a',body:{fashion:3,build:0,height:2,gender:1,hairChoice:4,footwear:2},appearance:{skinColor:'#c38f72',hair:'#65402e',hairStyle:3,eyeStyle:0}};
function glass(x,z,w,y,h,facing=0){box(x,y,z,w,h,.07,'#527a89',facing);box(x,y+h*.77,z+.045,w*.97,.025,.025,'#adcfdd',facing);for(let i=0;i<3;i++)box(x-w/2+i*w/2,y,z+.065,.065,h,.065,'#c4d1d3',facing);for(const yy of [y,y+h-.055])box(x,yy,z+.075,w,.055,.08,'#d3e2e2',facing)}
function mesh(){
 // Graphic original facade, not based on a real police building.
 box(5,.012,11,39,.022,17,'#646f71');box(5,.027,3,39,.02,2,'#c6d1cb');
 for(const x of [-11,-6,-1,15,20])glass(x,2.245,3.5,1.2,2.5);
 for(const [x,z] of [[-11,-2],[20,-2],[-11,-17],[21,-19]]){box(x,.02,z,4,.04,2,'#adc3b8')}
 box(8,3.5,2.28,5.9,.45,.14,'#234552');for(let i=0;i<8;i++)box(5.7+i*.65,3.61,2.37,.35,.18,.04,'#a2e1d9');
 for(const side of [-1,1]){const dx=side*(1.3+2.6*(q?.door||0));glass(8+dx,2.25,2.55,0,3.25);box(8+dx+side*.75,1.25,2.34,.09,.55,.1,'#e0f0f1')}
 if(!(q?.cell)){for(let x=17.7;x<=20.4;x+=.32)box(x,0,-14,.065,2.75,.13,'#656d77');for(const y of [.2,2.4])box(19,y,-14,2.8,.09,.13,'#9ba6ae')}
 for(const z of [-2,-11,-19]){box(7,4.6,z,1.2,.12,2.7,'#edeee2');box(7,4.58,z,.95,.02,2.4,'#e5f9ec')}
 for(const h of [landing]){box(h.x,.025,h.z,8,.03,8,'#293b42');for(const k of [-1,1])box(h.x+k*1.3,.06,h.z,.35,.025,4,'#f5d676');box(h.x,.06,h.z,2.9,.025,.35,'#f5d676');for(let i=0;i<4;i++)box(h.x+Math.sin(i*Math.PI/2)*3.8,.07,h.z+Math.cos(i*Math.PI/2)*3.8,.28,.14,.28,'#8ce8e2')}
 if(q){const flight=q.phase==='flight-out'||q.phase==='flight-back';if(!flight){heliModel({...landing,yaw:0,cityAir:false,hits:0},matchElapsed)}if(!['board','flight-out','done','flight-back'].includes(q.phase)){humanModel(q.mara,style,q.mara.walk||0,q.phase.startsWith('escort')||['titans','return'].includes(q.phase));if(!q.phase.startsWith('escort')&&!['titans','return'].includes(q.phase)){box(q.mara.x,1.02,q.mara.z+.2,.35,.07,.13,'#81d4d0')}}}
}
const meshPrior=dynamicGeometry;dynamicGeometry=function(...args){const base=meshPrior(...args);if(!inMap())return base;const old=vertices;vertices=[];try{mesh();const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out}finally{vertices=old}};
const flightGun=firstPersonStrikeGeometry;firstPersonStrikeGeometry=function(...args){if(playing()&&q?.phase.startsWith('flight'))return null;return flightGun(...args)};
const shootPrior=shoot;shoot=function(...args){if(playing()&&q&&['insertion','board','flight-out','flight-back','done'].includes(q.phase))return;return shootPrior(...args)};
const priorLobby=lobby;lobby=function(...args){const was=!!q&&(inMap()||hopeActive());if(was){if(q.phase==='insertion')playerChute=null;closeQuiz();resetDoors()}const result=priorLobby(...args);if(was&&mode!=='play'){q=null;requested=false;resetDoors();if(map!==hopeMap){map=hopeMap;menuMeshPending=true;syncMapChoices()}}return result};
const receiptPrior=settleVictory;settleVictory=function(...args){const r=receiptPrior(...args);if(q&&(inMap()||hopeActive()))r.match='Hope · Helicopter Rescue';return r};
const panelPrior=padCurrentPanel;padCurrentPanel=function(){if(quiz)return 'vrQuiz';if(document.getElementById('bb141Walk'))return 'bb141Walk';return panelPrior()};
const menuButton=document.createElement('button');menuButton.type='button';menuButton.className='choice';menuButton.dataset.map=String(arenaId);menuButton.innerHTML='CAMPAIGN · Hope Helicopter Rescue<small>Parachute arrival · Skatepark departure</small>';
const container=document.querySelector('.game-contracts');const hope=[...(container?.querySelectorAll('.choice')||[])].find(e=>e.textContent.trim().startsWith('CAMPAIGN · Hope'));if(hope)hope.after(menuButton);else container?.append(menuButton);
menuButton.onclick=()=>{if(mode!=='menu'||accountLayer?.isOpen()||briefingState)return;requested=true;selectMatch('parkour');map=hopeMap;lastBattleMap=map;resetDoors();buildMap();demo();syncMapChoices();lobbyFoldLabels();if(!launchChosenGame())requested=false};
const guidePrior=missionGuide;missionGuide=function(...args){if(!playing()||!q||finishResult)return guidePrior(...args);const t=objectiveTarget();return t?['vr143-'+q.phase,t.name,q.phase==='insertion'?'Parachute down to the village, then follow the marker to the skatepark.':q.phase==='board'?'Walk to the helicopter at Hope Skatepark.':'Follow the rescue checkpoint.']:null};
const navPrior=objectiveNavHUD;objectiveNavHUD=function(...args){const r=navPrior(...args);if(playing()&&q){const t=objectiveTarget();if(t&&$('objectiveNavName'))$('objectiveNavName').textContent=t.name}return r};
window.BB143Rescue={hopeActive,hopeMarker:()=>hopeActive()&&q.phase==='board'?{...pad,label:'BOARD HELICOPTER'}:null,drawHope:()=>{if(!hopeActive()||!['insertion','board','done'].includes(q.phase))return;heliModel({...pad,yaw:Math.PI,cityAir:false,hits:0},matchElapsed)}};
window.BB142RescueAcademy={arena:arenaId,phase:()=>q?.phase,points:{pad,landing,front,lobbyPoint,hall,cellApproach,cellInside},questions};
})();
