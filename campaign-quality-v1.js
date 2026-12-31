/* Big Basher campaign quality update. Independent of online matchmaking. */
(() => {
'use strict';
const pick=a=>a[Math.floor(Math.random()*a.length)];
const two=(options,answer)=>{const wrong=options.filter(v=>v!==answer);return wrong.length?shuffle([answer,pick(wrong)]):options};
const campaign=()=>match==='contract'||match==='extraction';
let routeClean=true,readiness=1,preferred=null,bookReward=null;
const style=document.createElement('style');
style.textContent='html #hud #missionPrompt:not([hidden]),html #hud.single-wayfinder #missionPrompt:not([hidden]),html.mobile-fps-layout #hud #missionPrompt:not([hidden]),html.mobile-fps-layout #hud.single-wayfinder #missionPrompt:not([hidden]){position:fixed!important;top:clamp(48px,10vh,95px)!important;left:50%!important;transform:translateX(-50%)!important;width:min(576px,94vw)!important;max-width:94vw!important;box-sizing:border-box!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:10px!important;padding:13px 17px!important;max-height:54vh!important;overflow:auto!important}#missionPrompt .mission-prompt-copy{position:static!important;width:auto!important;padding:5px!important;flex:0 0 auto!important;overflow-wrap:anywhere}#missionPrompt .bb-art{display:flex;flex:0 0 auto;justify-content:center;background:#102338;border:1px solid #446c89;border-radius:9px;overflow:hidden;min-height:0}#missionPrompt #missionPromptArt{position:static!important;display:block!important;width:100%!important;height:auto!important;max-height:min(144px,23vh);object-fit:contain;border:0}html #hud #missionPromptTitle{font-size:clamp(16.8px,2.88vw,26.4px)!important}html #hud #missionPromptDetail,html #hud #missionPromptBalance{font-size:clamp(13.2px,1.8vw,16.8px)!important}html #hud .mission-prompt-kicker{font-size:12px}@media(max-width:760px){html.mobile-fps-layout #hud #missionPrompt:not([hidden]),html.mobile-fps-layout #hud.single-wayfinder #missionPrompt:not([hidden]){width:min(420px,94vw)!important;max-width:94vw!important;padding:10px!important}}@media(max-height:490px){html #hud.single-wayfinder #missionPrompt:not([hidden]),html.mobile-fps-layout #hud.single-wayfinder #missionPrompt:not([hidden]){width:min(480px,94vw)!important;max-width:94vw!important;top:clamp(35px,10vh,48px)!important;max-height:64vh!important;padding:9px 12px!important;gap:6px!important}#missionPrompt #missionPromptArt{max-height:18vh}}#bb-case{position:fixed;inset:0;z-index:10000;background:#091525ed;display:grid;place-items:center;padding:12px;color:white;font-family:system-ui}#bb-case[hidden],#bb-sniper[hidden]{display:none!important}#bb-case article{width:min(94vw,560px);max-height:94dvh;overflow:auto;padding:20px;background:#172c41;border:2px solid #69bddb;border-radius:14px;box-sizing:border-box}#bb-case h2{margin:0 0 10px;font-size:1.4rem;color:#ffe69f}#bb-case p{line-height:1.4}#bb-case button{display:block;width:100%;margin:10px 0;padding:13px;background:#226486;color:white;border:1px solid #78c8e8;border-radius:8px;font-weight:700;font-size:16px;text-align:left}#bb-case button:disabled{opacity:.65}#bb-sniper{position:fixed;right:18px;top:42%;z-index:90;background:#d5a226;color:#101622;border:2px solid white;border-radius:12px;padding:12px;font-weight:bold;touch-action:none}';
document.head.append(style);
const prompt=$('missionPrompt'),art=$('missionPromptArt');if(prompt&&art){const frame=document.createElement('div');frame.className='bb-art';frame.append(art);prompt.append(frame);}
// Show each new objective for ten seconds instead of eight.
const originalMissionPromptRefresh=refreshMissionGuide;
refreshMissionGuide=function(dt=0){const previous=missionGuideKey;const result=originalMissionPromptRefresh(dt);if(missionGuideKey!==previous&&missionGuideT>0)missionGuideT+=2;return result};
const modal=document.createElement('section');modal.id='bb-case';modal.hidden=true;modal.innerHTML='<article role="dialog" aria-modal="true"><h2></h2><p class="bb-status"></p><p class="bb-question"></p><div class="bb-options"></div><p class="bb-feedback" aria-live="polite"></p></article>';document.body.append(modal);
const heading=modal.querySelector('h2'),status=modal.querySelector('.bb-status'),questionEl=modal.querySelector('.bb-question'),options=modal.querySelector('.bb-options'),feedback=modal.querySelector('.bb-feedback');
function button(label,action){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=action;options.append(b);return b}
function screen(title,sub,copy){paused=true;clearInput();stopInput();try{document.exitPointerLock?.()}catch{}modal.hidden=false;heading.textContent=title;status.textContent=sub;questionEl.textContent=copy;options.replaceChildren();feedback.textContent=''}
function dismiss(){modal.hidden=true;clearInput();paused=false}
function quizCase(title,rows,done,recap=''){let i=0;function render(){const q=rows[i];screen(title,'STEP '+(i+1)+' OF '+rows.length,q[0]);for(const a of shuffle([q[1],q[2]]))button(a,()=>{if(a!==q[1]){feedback.textContent='Not quite. Try again.';return}options.replaceChildren();feedback.textContent='Correct! '+q[3];setTimeout(()=>{if(modal.hidden||heading.textContent!==title)return;if(++i<rows.length){render();return}if(recap){screen(title,'PROJECT COMPLETE',recap);button('CONTINUE ▶',()=>{dismiss();done()})}else{dismiss();done()}},950)})}render()}
const electric=[
['What should you do if an electrical cable is damaged?','Keep clear and tell a qualified person.','Touch the exposed wire to check it.','A damaged cable may be live.'],
['Which unit measures electrical current?','Amperes','Volts','Current is measured in amperes.'],
['Which material is usually an electrical insulator?','Rubber','Copper','Rubber is generally insulating; never rely on ordinary rubber for electrical protection.'],
['What protects a circuit from excessive current?','A suitable fuse or circuit breaker','A painted switch','Protective devices disconnect faulty circuits.'],
['Who should repair unsafe mains wiring?','A qualified electrician','Anyone with a screwdriver','Mains electricity can be lethal.'],
["Which unit measures electrical resistance?","Ohms","Watts","Resistance is measured in ohms."],
["Which unit measures electrical power?","Watts","Amperes","Electrical power is measured in watts."],
["Which unit measures potential difference?","Volts","Metres","Potential difference is measured in volts."],
["Which material normally conducts electricity?","Copper","Dry plastic","Copper is a conductor."],
["What does an open switch do in a simple circuit?","Breaks the circuit","Completes the circuit","An open switch interrupts the path for current."],
["What happens to a simple battery circuit when its path is broken?","Current stops flowing","Current doubles","Current needs a complete path."],
["What is the purpose of insulation on a cable?","Separates conductors from people and other conductors","Changes its colour only","Insulation helps prevent unwanted electrical contact."],
["Which is safer near electrical equipment?","Keep water away","Pour water over it","Water can increase electrical hazards."],
["Which symbol is used for amperes?","A","V","A stands for amperes."],
["In a simple parallel circuit, are there multiple paths for current?","Yes","No","Parallel branches provide multiple paths."],
["Maths: 3 objects each display 4 watts. What is their total displayed power?","12 W","7 W","3 × 4 = 12."],
["Which instrument measures temperature?","Thermometer","Voltmeter","A thermometer measures temperature."]];
const chemistry=[
['What does pH describe?','Acidity or alkalinity','Electrical power','pH is a measure of acidity or alkalinity.'],
['Which is naturally acidic?','Lemon juice','Plain water','Lemon juice contains naturally occurring acids.'],
['Which is a safety rule for unknown chemicals?','Keep them separate and read the safety labels.','Mix them to see what happens.','Never mix unknown chemicals.'],
['Which change is a physical change?','Ice melting','Iron rusting','Melting changes state, not chemical identity.'],
['What should you do if a chemical container is unlabelled?','Tell a responsible adult or safety officer.','Smell it closely to identify it.','Unknown substances should be handled by trained people.'],
["Which is an example of a solid?","Ice","Steam","Ice is solid water."],
["Which process turns liquid water into water vapour?","Evaporation","Freezing","Evaporation changes liquid into gas."],
["What happens to water vapour when it condenses?","It becomes liquid","It becomes a metal","Condensation changes gas into liquid."],
["Which substance is an element?","Oxygen","Water","Oxygen is an element; water is a compound."],
["Which substance is a compound?","Water","Helium","Water contains hydrogen and oxygen chemically combined."],
["Which is a chemical change?","Iron rusting","Paper being folded","Rusting creates new substances."],
["What does a hazard label tell you?","Potential hazards and precautions","The price of a substance","Hazard labels communicate safety information."],
["What is a neutral pH on the usual school scale?","7","14","Neutral water at ordinary classroom temperature is approximately pH 7."],
["What does an indicator help us identify?","Whether a solution is acidic or alkaline","Its weight in kilograms","Some indicators change colour with pH."],
["Which mixture is a solution?","Salt dissolved in water","Gravel mixed with sand","In a solution, the dissolved substance is distributed throughout."],
["What is the smallest unit of an element retaining its chemical identity?","An atom","A litre","Elements are made of atoms."],
["Which changes shape but not chemical identity?","Cutting paper","Burning paper","Cutting is a physical change."]];
const arithmetic=()=>{const a=2+Math.floor(Math.random()*10),b=2+Math.floor(Math.random()*9);return ['Maths: '+a+' × '+b+' = ?',String(a*b),String(a*b+b),a+' multiplied by '+b+' equals '+a*b+'.']};
const scienceBanks={electric,chemistry},scienceDeckKey='bbScienceDeck:v2';
let scienceDeck={};try{scienceDeck=JSON.parse(localStorage.getItem(scienceDeckKey)||'{}')||{}}catch{}
function nextScience(kind){
 const bank=scienceBanks[kind];let d=scienceDeck[kind];
 if(!d||!Array.isArray(d.remaining)||d.remaining.some(i=>!Number.isInteger(i)||i<0||i>=bank.length))d={remaining:[],last:-1};
 if(!d.remaining.length){d.remaining=shuffle(bank.map((_,i)=>i));if(d.remaining.length>1&&d.remaining[0]===d.last){[d.remaining[0],d.remaining[1]]=[d.remaining[1],d.remaining[0]]}}
 const i=d.remaining.shift();d.last=i;scienceDeck[kind]=d;try{localStorage.setItem(scienceDeckKey,JSON.stringify(scienceDeck))}catch{}return bank[i];
}
function safetyRows(){return shuffle([nextScience('electric'),nextScience('chemistry')])}
function safeQuestion(row){return {t:row[0],answer:row[1],options:shuffle([row[1],row[2]]),explanation:row[3],topic:'Safety & science'}}
const oldHQ=hqSafeQuestions;hqSafeQuestions=function(...a){return oldHQ(...a).map(q=>({...q,options:two(q.options,q.answer)}))};
const oldQ=question;question=function(...a){const q=oldQ(...a);q.choices=two(q.choices,q.v);return q};
const oldMath=mathChoices;mathChoices=q=>two(oldMath(q),q.v);
const oldEdu=eduQuestion;eduQuestion=function(...a){const q=oldEdu(...a);q.options=two(q.options,q.answer);return q};
const oldRescue=renderRescueDialogue;renderRescueDialogue=function(a){const q=a.questions[a.index];q.choices=two(q.choices,q.answer);return oldRescue(a)};
const oldFirst=firstAidRender;firstAidRender=function(){const q=firstAidStep();if(q?.options?.length>2){const answer=q.options[q.answer];q.options=two(q.options,answer);q.answer=q.options.indexOf(answer)}return oldFirst()};
const oldAcademyQ=academyNewQuestion;academyNewQuestion=function(){const t=academyTest,q=t.qs[t.index];if(q.length>3)t.qs[t.index]=[q[0],q[1],pick(q.slice(2))];return oldAcademyQ()};
for(const q of tribeQuestions.slice(0,2)){if(q.a.length>2){const ans=q.a[q.correct];q.a=two(q.a,ans);q.correct=q.a.indexOf(ans)}}
paceGate=()=>true;paceTick=()=>{};paceRefresh=()=>{const b=$('paceStatus');if(b){b.hidden=true;b.classList.remove('pace-due')}};
missionStudyGate=()=>{wellbeing.studyRequired=false;return true};
recoveryCanDeploy=()=>true;
function healDogs(h){for(const d of dogPack){if(!d.adopted||d.lost)continue;d.health=Math.max(h,d.health||0);d.recovering=false;if(!d.deployOptOut)d.enabled=true}dogSave()}
beginRecovery=()=>{readiness=.9;wellbeing.studyRequired=false;wellbeing.recoveryUntil=0;wellbeing.recoveryRequired=false;wellbeing.recoveryUsed=[];healDogs(90);save();recoveryTick()};
recoveryMessage=()=>readiness===1?'READY TO DEPLOY · 100% HEALTH':'READY TO DEPLOY · 90% HEALTH · OPTIONAL RECOVERY';
const oldRecoveryTick=recoveryTick;recoveryTick=function(){oldRecoveryTick();const b=$('recoveryRefresh');if(b)b.disabled=readiness===1;const v=$('victoryRecovery');if(v){v.hidden=false;v.textContent='OPTIONAL RECOVERY · 100%'}}; 
recoveryPrompt=()=>false;
const oldQuick=quickRecovery;quickRecovery=function(){if(mode!=='menu')return false;wellbeing.recoveryRequired=true;readiness=1;return oldQuick()};
const oldBuy=buyRecovery;buyRecovery=function(id){const before=(wellbeing.recoveryUsed||[]).length;oldBuy(id);if((wellbeing.recoveryUsed||[]).length>before){readiness=1;healDogs(100);save();recoveryTick()}};
const oldStart=start;start=function(){const was=mode;wellbeing.studyRequired=false;oldStart();if(was!=='play'&&mode==='play'){routeClean=true;bookReward=null;if(match!=='friend'&&player){player.hp=Math.ceil(player.maxHp*readiness);for(const o of academySquad||[])if(o.maxHp)o.hp=Math.ceil(o.maxHp*readiness);updateHUD()}}};
const oldSettle=settleVictory;settleVictory=function(ranked){const penalty=match==='extraction'&&!!extractionRun?.bbTribePenalty;const r=oldSettle(ranked);if(ranked&&campaign()){if(routeClean){const cash=Math.round(r.total*.2),xp=Math.round(r.xp*.2);coins+=cash;gainXP(xp);r.total+=cash;r.xp+=xp;r.orderBonus=cash;r.orderXP=xp}if(penalty){const cut=Math.round(r.total*.5);coins=Math.max(0,coins-cut);r.total-=cut;r.tribeCut=cut}r.balance=coins;save()}return r};
const oldShow=showVictory;showVictory=function(r){wellbeing.studyRequired=false;oldShow(r);const eligible=r.ranked&&r.ledger?.campaignAccount&&!r.failure;const b=eligible&&academyBooks.find(b=>!learned(b.id));const study=$('victoryStudy');study.hidden=!b;if(b){bookReward={id:b.id,cash:r.total,xp:r.xp};study.textContent='OPTIONAL BOOK · DOUBLE CASH / TRIPLE XP';study.onclick=()=>{closeVictory();academyOpen();academyRead(b.id)}}const breakdown=$('victoryBreakdown');if(breakdown&&(r.orderBonus||r.tribeCut)){const line=document.createElement('p');line.textContent=(r.orderBonus?'Recommended route +20%: £'+formatCoins(r.orderBonus)+' and '+r.orderXP+' XP. ':'')+(r.tribeCut?'Arena agreement: −£'+formatCoins(r.tribeCut)+'.':'');breakdown.append(line)}};
const oldFinalize=academyFinalize;academyFinalize=function(t){const before=t?.finalized;const full=academyBook&&academySeen.size===academyBook.lessons.length;oldFinalize(t);if(!before&&t?.finalized&&t.fresh&&full&&bookReward?.id===t.bookId){const r=bookReward;bookReward=null;coins+=r.cash;gainXP(r.xp*2);save();careerToast('CAMPAIGN STUDY BONUS · +£'+formatCoins(r.cash)+' · +'+(r.xp*2)+' XP')}};
const oldNext=nextOrderedAsset;nextOrderedAsset=()=>preferred&&!preferred.done?preferred:oldNext();
function allowed(p){if(!p||p.done)return false;const key=captureAssets.find(a=>a.id==='A'&&assetKind(a)==='key'&&!a.done);return !key||p===key||(!p.insideHQ&&p.id!=='B')}
assetOrderReminder=()=>{};missionOrderReminder=()=>{};
const oldOpenSafe=openHQSafe;openHQSafe=function(p){if(!allowed(p))return;preferred=p;try{return oldOpenSafe(p)}finally{preferred=null}};
const oldAward=awardAsset;awardAsset=function(p){if(!allowed(p))return false;if(p!==oldNext())routeClean=false;preferred=p;try{return oldAward(p)}finally{preferred=null}};
const oldZone=collectionZone;collectionZone=function(p,done=p.done,locked=false){return oldZone(p,done,captureAssets.includes(p)&&!done?!allowed(p):locked)};
updateAssets=function(dt){if(cityContract()&&!jobRun?.bonusPending)return;for(const p of captureAssets){if(p.done)continue;if(!collectionZoneContains(p)){p.safeWait=false;continue}if(!allowed(p)||!bossGuardAllows(p.id))continue;if(extracting()&&!['asset','entry','canyon'].includes(extractionRun?.step))continue;if((p.insideHQ||p.advancedMath||p.mathSafe)&&!p.safeUnlocked){openHQSafe(p);if(paused)return;continue}awardAsset(p);if(paused)return}};
const oldCollect=jobCollect;jobCollect=function(p){if(jobRun?.kind==='salvage'||jobRun?.kind==='bridgebuild'){const next=missionPoints.find(q=>!q.done);if(next&&p!==next)routeClean=false}return oldCollect(p)};
const oldMathOpen=missionMathOpen;missionMathOpen=function(owner,key,onDone){if(key==='goldCharge'&&owner){const conf=MISSION_MATH[key];conf.title='GOLD SITE · SCIENCE & SAFETY';conf.instruction='Answer two educational questions for the fictional game action.';owner.missionMath=owner.missionMath||{};if(!owner.missionMath[key])owner.missionMath[key]={questions:safetyRows().map(safeQuestion),index:0,done:false,retryAt:0}}return oldMathOpen(owner,key,onDone)};
const oldTruckChoose=hqTruckChoose;hqTruckChoose=function(yes){if(!yes)return oldTruckChoose(false);if(hqTruckRun.phase!=='offered'||!modal.hidden)return;$('hqTruckPrompt').hidden=true;quizCase('TRUCK · SAFETY CHECK',safetyRows(),()=>oldTruckChoose(true))};
const builders=[
['Materials: which set could be used for a school and shelter?','Concrete, bricks, structural steel, timber and roof tiles','Cardboard, loose paper and thin plastic sheets','Concrete foundations, masonry, engineered steel and timber each have a different structural role.'],
['Plans and groundworks: what comes first?','Survey the site and follow approved architect and engineering plans.','Start laying bricks before checking the ground.','Groundworks include drainage, preparing the site and installing designed foundations.'],
['Structure: what is the correct approach?','Build the brick walls, designed steelwork, timber joinery and weatherproof roof.','Fit the furniture before the supporting structure.','Bricklaying, steelwork, joinery and roofing follow the design and inspections.'],
['Services and finishing: how should water and electricity be installed?','Use competent plumbers and electricians, test services and finish safely.','Connect wiring and pipes without checking the design.','Qualified trades install and test services; finish the interiors and check fire safety.']];
beginHavenBuild=function(){if(havenBuild||!modal.hidden)return;extractionRun.step='build';vehicleOn='';quizCase('OPERATION SAFE HAVEN · BUILD TWO BUILDINGS',builders,()=>{const houses=['Shelter','School'].map(name=>{const h=havenHouse(name);h.floor.fill('stone');for(let i=0;i<h.room.length;i++)if(havenEdge(i))h.room[i]='stonewall';h.room[22]='door';h.room[10]=h.room[14]='window';for(const i of [6,8,16])h.room[i]='furniture';h.roofTiles.fill('rooftile');h.roof=true;return h});havenBuild={houses,active:0};finishHavenBuild()},'UK construction overview: secure land and finance; survey the site; have an architect and engineer prepare plans; check planning permission and building regulations with the relevant authority; appoint competent trades; inspect foundations, structure, roof and services; complete safety checks and obtain completion approval. Requirements vary across the UK.')};
const oldHavenScene=hqMakeScene;hqMakeScene=function(region,plans,...args){const s=oldHavenScene(region,plans,...args);if(region!=='haven'||plans.length!==2||args[1])return s;const u=HQ_TILE;for(const i of [6,8,16]){const x=6+(i%5-2)*u,z=(Math.floor(i/5)-2)*u;hqBox(s,x-.23,.77,z-.2,.38,.05,.29,'#2b81ae',false,'item','Exercise book');hqBox(s,x+.18,.77,z-.16,.05,.025,.25,'#d4bd47',false,'item','Pen');}
const x=-6+u,z=u;hqBox(s,x,.12,z,1.3,.76,.8,'#9b765c',true,'item','Kitchen counter');hqBox(s,x,.88,z,1.35,.09,.85,'#d7dee2');hqBox(s,x-.3,.98,z,.38,.04,.37,'#7f9eae',false,'item','Kitchen sink');for(const dx of [.17,.43])hqBox(s,x+dx,.98,z,.19,.025,.19,'#27313d');hqBox(s,x-.25,.98,z+.2,.05,.25,.05,'#aabac4');
function poster(key,title,paint,px){const c=document.createElement('canvas');c.width=320;c.height=200;const cx=c.getContext('2d');paint(cx);hqArtCache.set(key,c);const p=hqBox(s,px,1.12,-2*u+.25,1.35,.84,.045,'#f0e4c4',false,'art',title);p.art=key;p.artSide='zMax'}
poster('bb-alphabet','Alphabet',(c)=>{c.fillStyle='#fff4d1';c.fillRect(0,0,320,200);c.font='bold 24px sans-serif';for(let i=0;i<26;i++){c.fillStyle=['#b23d48','#195c92','#327853'][i%3];c.fillText(String.fromCharCode(65+i),14+(i%7)*43,36+Math.floor(i/7)*43)}},6+u);
poster('bb-arnie','Arnold · strength and kindness',(c)=>{c.fillStyle='#263d58';c.fillRect(0,0,320,200);c.fillStyle='#d6aa82';c.beginPath();c.arc(160,60,25,0,Math.PI*2);c.fill();c.fillStyle='#75513b';c.fillRect(137,38,46,14);c.fillStyle='#d6aa82';c.fillRect(92,77,33,50);c.fillRect(195,77,33,50);c.fillRect(80,54,25,50);c.fillRect(215,54,25,50);c.fillStyle='#111d2f';c.fillRect(127,87,66,55);c.fillStyle='#fff0ae';c.font='bold 21px sans-serif';c.fillText('ARNOLD',110,166);c.font='14px sans-serif';c.fillText('Strength & kindness',93,187)},-6);
return s};
const oldTribe=tribeChoice;tribeChoice=function(i){const m=tribeModal;if(!m||m.kind!=='talk'||m.q!==2||i!==1)return oldTribe(i);const r=extractionRun;tribeModalReset();squadBriefingReset();let hp=100,foe=100,round=0;function finish(won){r.bbTribePenalty=!won;r.ceremonyRefused=false;r.step='escort';r.rested=false;r.rescueZone.done=true;player.inv=Math.max(player.inv,6);screen(won?'BOUT WON':'BOUT LOST','FOREST GUARDIANS',won?'The champion respects your choice. Continue the evacuation.':'Because you lost - you are forced to give 50% of your campaign profits to the tribe.');button('CONTINUE CAMPAIGN ▶',()=>{dismiss();refreshMissionGuide();objectiveNavHUD();updateHUD()})}function turn(){const attack=Math.random()<.58;screen('FOREST GUARDIANS · BOXING','YOU '+hp+'%  ·  CHAMPION '+foe+'%  ·  ROUND '+(++round),attack?'The champion is preparing a punch.':'The champion has left an opening.');function move(guard){if(guard){hp=Math.max(0,hp-(attack?3:0));foe=Math.max(0,foe-(attack?13:0))}else{foe=Math.max(0,foe-(attack?8:22));hp=Math.max(0,hp-(attack?27:4))}if(hp===0||foe===0||round>=12)return finish(foe===0&&hp>0||round>=12&&hp>foe);turn()}button('PUNCH',()=>move(false));button('GUARD & COUNTER',()=>move(true))}turn()};
const sniper=()=>mode==='play'&&campaign()&&weaponSlot==='gun'&&currentGun()&&weaponVisual(currentGun())==='sniper'&&aiming();
let manual=false;
const oldShoot=shoot;shoot=function(held=false){if(sniper()&&!manual)return;const scoped=mode==='play'&&campaign()&&aiming()&&weaponSlot==='gun'&&!sniper();const ammo=player?.ammo;const result=oldShoot(held);if(scoped&&player?.ammo<ammo&&player.cooldown>0)player.cooldown=Math.max(.075,player.cooldown*.5);return result};
const oldHit=hitBot;hitBot=function(b,dmg,freeze,head,source,...rest){if(manual&&sniper()&&!b.boss&&!b.tribeBoss&&!b.finaleReserved&&!b.objectiveBoss)dmg=Math.max(dmg,b.hp+1);const out=oldHit(b,dmg,freeze,head,source,...rest);if(bridgeRun()&&jobRun.guards.includes(b)&&b.hp<=0&&jobRun.materials.some(p=>!p.done))routeClean=false;return out};
function sniperFire(){if(!sniper()||paused)return;manual=true;try{shoot(false)}finally{manual=false}}
document.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='s'&&sniper()&&!e.repeat){e.preventDefault();e.stopImmediatePropagation();sniperFire()}},true);
const sn=document.createElement('button');sn.id='bb-sniper';sn.textContent='S · SNIPER SHOT';sn.hidden=true;sn.onclick=sniperFire;document.body.append(sn);setInterval(()=>{sn.hidden=!sniper()||paused},150);

/* Jungle bridge construction contract. */
JOBS.bridgebuild={name:'Operation Bridge Builder',desc:'Recover stolen building materials, clear the canyon, construct a crossing and return to the helipad.',map:JUNGLE_MAP,pay:3600,stat:'salvages',time:720,kind:'bridgebuild'};
const bridgeButton=document.createElement('button');bridgeButton.className='choice';bridgeButton.type='button';bridgeButton.innerHTML='EARN CASH · Operation Bridge Builder<small>Recover materials · construct a bridge · return to helipad</small>';
const bridgeChoice=document.querySelector('[data-match="bridge"]');if(bridgeChoice)bridgeChoice.after(bridgeButton);
bridgeButton.onclick=()=>{selectMatch('contract');jobSelected=JOBS.bridgebuild;map=JUNGLE_MAP;lastBattleMap=map;buildMap();demo();syncMapChoices();document.querySelectorAll('[data-match]').forEach(b=>b.classList.remove('active'));bridgeButton.classList.add('active');$('menuEyebrow').textContent='JUNGLE CONSTRUCTION CAMPAIGN';$('menuSub').textContent=jobSelected.desc;$('play').innerHTML='£ · START BRIDGE BUILDER ▶'};
const bridgeRun=()=>match==='contract'&&jobRun?.kind==='bridgebuild';
const oldInitJob=initJob;initJob=function(){if(jobSelected!==JOBS.bridgebuild)return oldInitJob();clock=jobSelected.time;Object.assign(player,safeGround(48,93),{yaw:Math.PI});const materials=[jobPoint(38,78,'TIMBER BEAMS'),jobPoint(71,78,'STEEL SUPPORTS'),jobPoint(57,91,'CONCRETE SUPPLIES')];const build=jobPoint(80,68,'CANYON BUILD SITE'),exit=jobPoint(48,98,'HELIPAD');jobRun={kind:'bridgebuild',step:0,collectedZones:[],materials,build,exit,guards:[],built:false};missionPoints=materials;bots=[];for(let i=0;i<3;i++){const b=makeBot(1500+i);Object.assign(b,safeGround(73+i*6,70),{name:'MATERIAL THIEF '+(i+1),canyonEdgeGuard:true});jobRun.guards.push(b);bots.push(b)}announce('RECOVER THREE STOLEN MATERIAL CACHES')};
const oldAssets=initAssets;initAssets=function(){if(bridgeRun()){captureAssets=[];return}return oldAssets()};
const bridgeQuestions=[
['What does a bridge foundation do?','Transfers loads into suitable ground','Makes the road paint brighter','Foundations support and distribute the bridge loads.'],
['What do engineers check before selecting a bridge type?','Span, ground conditions and expected loads','Only the colour of the bridge','A site investigation and load assessment guide the design.'],
['Why are guardrails used?','To reduce the risk of falling','To make the bridge carry twice the load','Guardrails protect users.'],
['What is tension?','A pulling force','A squeezing force','Cables commonly carry tension.'],
['What is compression?','A squeezing force','A pulling force','Columns and many arches carry compression.'],
['Why check river flow and flood risk?','To prevent damage to supports and approaches','Only to decide the paint colour','Flooding and erosion can threaten foundations.'],
['When should a new bridge open?','After required inspections and approval','As soon as the first plank is fitted','Competent engineers check the completed structure.']];
const oldUpdateJob=updateJob;updateJob=function(dt){const j=jobRun;if(bridgeRun()){contractClockTick(dt);if(j.built){if(jobReach(j.exit)){finishMission(true,'BRIDGE CONSTRUCTED · SAFE RETURN TO HELIPAD');return true}return false}if(j.step===0){for(const p of j.materials)if(!p.done&&jobReach(p)){jobCollect(p);announce(p.label+' RECOVERED')}if(j.materials.every(p=>p.done)){j.step=1;missionPoints=[j.build];refreshMissionGuide()}}if(j.step===1&&j.guards.every(b=>b.hp<=0)&&jobReach(j.build)&&modal.hidden){j.step=2;quizCase('BRIDGE ENGINEERING',shuffle([...bridgeQuestions]).slice(0,3),()=>{j.built=true;j.step=3;missionPoints=[j.exit];creditCoins(1500,'mission');announce('BRIDGE COMPLETE · RETURN TO HELIPAD');refreshMissionGuide()},'The new crossing is ready. Its supports, deck and safety rails have been inspected. Return to the helipad.');return true}return false}
if(j?.kind==='delivery'&&!j.bonusPending){contractClockTick(dt);j.delivered=j.delivered||0;for(const p of j.cargo){if(!p.done&&jobReach(p)){if(p!==j.cargo[j.delivered]||j.cargo.filter(q=>q.done).length>j.delivered)routeClean=false;jobCollect(p);announce('CARGO SECURED · RETURN TO DEPOT')}}const carrying=j.cargo.filter(p=>p.done).length-j.delivered;if(carrying&&jobReach(j.exit)){for(let i=0;i<carrying;i++)jobCollect({...j.exit,done:false});j.delivered+=carrying;announce(j.delivered+'/2 CARGO DELIVERED')}j.step=j.delivered*2+(j.cargo.some(p=>p.done)&&j.cargo.filter(p=>p.done).length>j.delivered?1:0);missionPoints=[...j.cargo.filter(p=>!p.done),...(j.cargo.filter(p=>p.done).length>j.delivered?[j.exit]:[])];if(j.delivered===2){finishMission(true,'BOTH CARGO CRATES DELIVERED');return true}return false}return oldUpdateJob(dt)};
const oldTarget=objectiveTarget;objectiveTarget=function(){if(mode==='play'&&!finishResult&&bridgeRun()&&player?.y>=-.1){const j=jobRun;const p=j.built?j.exit:j.materials.find(p=>!p.done)||j.guards.find(b=>b.hp>0)||j.build;return {p,name:p.label||'CLEAR CANYON GUARD'}}if(mode==='play'&&!finishResult&&jobRun?.kind==='delivery'&&!jobRun.bonusPending){const j=jobRun,p=j.cargo.filter(p=>p.done).length>(j.delivered||0)?j.exit:j.cargo.find(p=>!p.done);if(p)return {p,name:p.label}}return oldTarget()};
const oldGuide=missionGuide;missionGuide=function(){if(mode==='play'&&!finishResult&&bridgeRun()){const j=jobRun;if(j.built)return ['bridgebuild-return','RETURN TO HELIPAD','The new bridge is complete. Follow This Way to the helipad.'];const p=j.materials.find(p=>!p.done);if(p)return ['bridgebuild-'+p.label,'RECOVER '+p.label,'Collect materials in any order. Follow the recommended route for +20% cash and XP.'];return ['bridgebuild-site','CLEAR CANYON AND BUILD','Defeat the three material thieves, then reach the build site for bridge engineering questions.']}return oldGuide()};
const oldJobHUD=jobHUD;jobHUD=function(){if(!bridgeRun())return oldJobHUD();const j=jobRun;$('roundLabel').textContent='OPERATION BRIDGE BUILDER';$('rivalLabel').textContent='GUARDS';$('rivalScore').textContent=j.guards.filter(b=>b.hp>0).length;$('objective').textContent=j.built?'RETURN TO HELIPAD':'MATERIALS '+j.materials.filter(p=>p.done).length+'/3 · GUARDS '+j.guards.filter(b=>b.hp<=0).length+'/3'};
const oldJobGeo=jobGeometry;jobGeometry=function(){oldJobGeo();if(bridgeRun()&&jobRun.built){const x=80;for(let z=CANYON.north;z<=CANYON.south;z+=1){const y=bridgeSupport(x,z);box(x,y-.1,z,5.1,.16,.98,'#a2a9b0');for(const d of [-1,1]){box(x+d*2.5,y+.65,z,.13,.13,1.02,'#5f7180');if(Math.round(z)%3===0)box(x+d*2.5,y,z,.15,.7,.15,'#637784')}}}};
/* Expand the standard jungle HQ compound and preserve its gate layout. */
for(const b of hqBlocks){const dx=b[0]-JUNGLE_HQ.x,dz=b[1]-JUNGLE_HQ.z;if(b[6]==='hqFence'){if(Math.abs(dx)===25&&dz===0){b[0]=JUNGLE_HQ.x+Math.sign(dx)*50;b[4]=100}else if(Math.abs(dz)===25){b[1]=JUNGLE_HQ.z+Math.sign(dz)*50;if(Math.abs(dx)===14){b[0]=JUNGLE_HQ.x+Math.sign(dx)*26.5;b[2]=47}else if(dx===-20){b[0]=JUNGLE_HQ.x-32.5;b[2]=35}}}else if(b[6]==='hqGatepost'&&Math.abs(dz)===25)b[1]=JUNGLE_HQ.z+Math.sign(dz)*50}
const oldFort=fortSync;fortSync=function(...a){const r=oldFort(...a);for(const g of fortGates){if(g.id==='hq-north')g.z=JUNGLE_HQ.z-50;if(g.id==='hq-south')g.z=JUNGLE_HQ.z+50}return r};
HQ_TRUCK.z=JUNGLE_HQ.z+67;if(hqTruckBlock){hqTruckBlock[1]=HQ_TRUCK.z;hqTruckBlock[5]=0}hqTruckRun.z=HQ_TRUCK.z;
const oldTruckTick=hqTruckTick;hqTruckTick=function(dt){if(hqTruckRun.phase!=='armed')return oldTruckTick(dt);const r=hqTruckRun;r.elapsed+=dt;r.pushT=Math.max(0,r.pushT-dt);r.z=HQ_TRUCK.z-(HQ_TRUCK.z-(JUNGLE_HQ.z+52.4))*Math.min(1,r.elapsed/3);hqTruckBlock[1]=r.z;hqTruckBlock[5]=0;$('hqTruckTimer').textContent='TRUCK BREACH · '+Math.max(0,Math.ceil(10-r.elapsed))+'s';if(r.elapsed>=10){hqTruckBlast();visualBlast(V(HQ_TRUCK.x,1,JUNGLE_HQ.z+50),4.5,true,'arena-core')}};
const oldTruckGeo=hqTruckGeometry;hqTruckGeometry=function(){oldTruckGeo();if(hqTruckRun.phase==='armed'){const v={...HQ_TRUCK,z:hqTruckRun.z,y:0};local(v,0,.98,-1.3,.72,.59,.72,'#557d46')}};
const oldVHUD=hqVehicleHUD;hqVehicleHUD=function(){oldVHUD();if(!campaign()||paused||hqRide||vehicleOn||!player||mode!=='play'||insertionActive()||extractionMovie())return;const v=nearHQVehicle();if(v?.type==='truck'){const dx=player.x-v.x,dz=player.z-v.z,side=dx*Math.cos(v.yaw)-dz*Math.sin(v.yaw),front=dx*Math.sin(v.yaw)+dz*Math.cos(v.yaw);if(Math.abs(side)>v.w*.46&&Math.abs(side)<v.w*.5+.5&&front>.1&&front<1.4)hqMountVehicle(v)}};

// Extraction trap and bridge interactions resume without a science quiz.
const oldLobby=lobby;lobby=function(...a){const was=mode==='play';if(!modal.hidden)modal.hidden=true;const out=oldLobby(...a);if(was&&mode==='menu'&&!a[0])beginRecovery();return out};
// The optional opening trap is a yes/no gameplay choice, not a quiz.
// Preserve the engine's immediate trap choice and its normal gameplay resume.
const oldSquadPrompt=squadOpenBriefing;
squadOpenBriefing=function(...args){
 const result=oldSquadPrompt(...args);
 if(result&&squadBriefing&&!squadBriefing.cityFollow&&!$('squadBriefingPanel').hidden){
  $('squadRemember').checked=true;
  $('squadRememberFive').checked=false;
  $('squadBriefingControls').textContent='1 = Yes · 2 = No · Controller A/B chooses · Preference remembered for this contract';
 }
 return result;
};
const oldPush=hqPushParkedVehicle;const openedFences=[];
hqPushParkedVehicle=function(dx,dz){if(map===JUNGLE_MAP&&campaign()&&mode==='play'&&!paused&&!hqRide&&!vehicleOn&&player&&Math.hypot(dx,dz)>.005){const v=hqVehicles.find(v=>v.type==='truck'&&!v.destroyed&&!v.mounted&&!v.bbArmed&&Math.hypot(player.x-v.x,player.z-v.z)<v.d*.5+1.15);if(v){const rear=(player.x-v.x)*Math.sin(v.yaw)+(player.z-v.z)*Math.cos(v.yaw);const side=(player.x-v.x)*Math.cos(v.yaw)-(player.z-v.z)*Math.sin(v.yaw);if(rear<-v.d*.35&&Math.abs(side)<v.w*.65&&(dx*Math.sin(v.yaw)+dz*Math.cos(v.yaw))>0){quizCase('UTILITY TRUCK · SCIENCE & SAFETY',safetyRows(),()=>{v.bbArmed=true;announce('GAME CHARGE ATTACHED · PUSH TRUCK TO THE FENCE')});return true}}}const result=oldPush(dx,dz);if(!result&&campaign()&&map===JUNGLE_MAP&&!paused&&player){const v=hqVehicles.find(v=>v.bbArmed&&!v.destroyed&&!v.mounted&&dist(player,v)<5);if(v){const f=hqBlocks.find(b=>b[6]==='hqFence'&&jungleBlocks.includes(b)&&Math.abs(v.x-b[0])<(b[2]+v.block[2])/2+.5&&Math.abs(v.z-b[1])<(b[4]+v.block[4])/2+.5);if(f){v.bbArmed=false;v.destroyed=true;hqVehicleRemove(v);const i=jungleBlocks.indexOf(f),k=hqBlocks.indexOf(f);if(i>=0)jungleBlocks.splice(i,1);if(k>=0)hqBlocks.splice(k,1);openedFences.push(f);buildMap();visualBlast(V(v.x,1,v.z),3,true,'arena-core');announce('FENCE BREACHED');return true}}}return result};
const oldVGeo=hqVehiclesGeometry;hqVehiclesGeometry=function(){oldVGeo();if(map===JUNGLE_MAP)for(const v of hqVehicles)if(v.bbArmed&&!v.destroyed&&!v.mounted)local(v,0,.98,-1.3,.64,.54,.64,'#557d46')};
const oldVReset=hqVehiclesReset;hqVehiclesReset=function(){for(const v of hqVehicles)delete v.bbArmed;for(const f of openedFences.splice(0)){if(!hqBlocks.includes(f))hqBlocks.push(f);if(!jungleBlocks.includes(f))jungleBlocks.push(f)}return oldVReset()};


// One local guard knockout is enough for each collection/rescue objective.
// Keep the other guards active and leave actual keys, safes and final bosses intact.
const defeatedObjectives=new Set();
const guardGroups=new Map();
const previousGuardSpawn=addExtractionGuards;
addExtractionGuards=function(...args){
 defeatedObjectives.clear();guardGroups.clear();
 const result=previousGuardSpawn(...args);
 for(const b of bots){if(b.objectiveGuard==null)continue;const g=guardGroups.get(b.objectiveGuard)||[];g.push(b);guardGroups.set(b.objectiveGuard,g)}
 return result;
};
const previousKO=recordKO;
recordKO=function(b,...args){if(b?.objectiveGuard!=null)defeatedObjectives.add(b.objectiveGuard);return previousKO(b,...args)};
function guardUnlocked(key){
 if(defeatedObjectives.has(key))return true;
 const active=bots.filter(b=>b.objectiveGuard===key);
 const original=guardGroups.get(key)||[];
 if([...active,...original].some(b=>b.hp<=0)){defeatedObjectives.add(key);return true}
 // No guards spawned (or no longer exist): don't create an impossible objective.
 return !active.some(b=>b.hp>0);
}
const previousGuardRule=bossGuardAllows;
bossGuardAllows=function(key){
 if(!campaign())return previousGuardRule(key);
 if(guardUnlocked(key))return true;
 if(matchElapsed>=(bossGateNotice[key]||-1)){bossGateNotice[key]=matchElapsed+2;announce('DEFEAT 1 GUARD · THEN ENTER THE GOLD SQUARE')}
 return false;
};
const previousMayor=cityStartMayorConversation;
cityStartMayorConversation=function(j){
 if(!j||j.mayorSpoken||eduChallenge||paused)return false;
 const guards=j.hostageGuards||[];
 if(guards.length&&!guards.some(b=>b.hp<=0)){
  if(!j.guardHintAt||matchElapsed>=j.guardHintAt){j.guardHintAt=matchElapsed+4;announce('DEFEAT 1 HOSTAGE GUARD · THEN SPEAK TO THE MAYOR')}
  return false;
 }
 // Pass only unresolved blocking guards to the original conversation check,
 // without removing or changing any live enemies.
 j.hostageGuards=[];
 try{return previousMayor(j)}finally{j.hostageGuards=guards}
};
const previousMissionGuide=missionGuide;
missionGuide=function(){
 const g=previousMissionGuide();if(!g||mode!=='play'||!campaign())return g;
 const r=extractionRun;
 const guardedAsset=extracting()&&r?.step==='asset'&&nextExtractionAsset();
 const guardedRescue=(extracting()&&r?.step==='find')||(match==='contract'&&jobRun?.kind==='rescue'&&jobRun.step===0);
 const mayor=cityContract()&&jobRun?.step===0&&!jobRun.intro;
 if(guardedAsset||guardedRescue||mayor){
  const msg=g[2].replace(/Two robots guard it\./g,'').replace(/Two robots guard the technician\./g,'').replace(/Clear the guards and unlock/gi,'Unlock').replace(/clear the guards and seize/gi,'seize').replace(/Enemy guards protect the gold square; enter it to secure the asset\./g,'Enter the gold square to secure the asset.').trim();
  return [g[0],g[1],msg+' Defeat just one guard, then enter the marked area; the others can be left alive.',...g.slice(3)];
 }
 return g;
};
const previousExtractHUD=extractionHUD;
extractionHUD=function(...args){
 const out=previousExtractHUD(...args);if(extracting()&&!storyContract()&&['asset','find'].includes(extractionRun?.step)){
  const key=extractionRun.step==='find'?'T':nextExtractionAsset()?.id;
  if(key){const label=$('objective');if(label)label.textContent=label.textContent.replace(/ · \d+ GUARDS?$/,'')+' · '+(guardUnlocked(key)?'ENTER GOLD SQUARE':'DEFEAT 1 GUARD')}
 }
 return out;
};
// Auto-advance correctly answered campaign quizzes, without extra confirmation.
// Existing completion callbacks still award the asset/release the person.
function resumeEduSoon(a,ready,delay=950){setTimeout(()=>{if(eduChallenge===a&&ready())eduClose()},delay)}
const previousSafeAnswer=answerHQSafe;
answerHQSafe=function(a,v){const result=previousSafeAnswer(a,v);if(a?.answered&&a.asset?.done)resumeEduSoon(a,()=>a.asset.done);return result};
const previousRescueAnswer=answerRescueDialogue;
answerRescueDialogue=function(a,v){const result=previousRescueAnswer(a,v);if(a?.completed)resumeEduSoon(a,()=>a.completed);return result};
const previousMissionAnswer=answerMissionMath;
answerMissionMath=function(a,v){const result=previousMissionAnswer(a,v);if(a?.completed)resumeEduSoon(a,()=>a.completed);return result};
const previousEduAnswer=eduAnswer;
eduAnswer=function(v){const a=eduChallenge,good=a&&v===a.q?.answer;const result=previousEduAnswer(v);if(good&&a.answered&&['vault','hack'].includes(a.kind))resumeEduSoon(a,()=>a.answered);return result};


// Campaign vehicles use the normal on-foot cruise speed near objectives.
function nearCampaignObjective(){
 if(!player)return false;
 const pts=[...(captureAssets||[]),...(missionPoints||[])];
 if(map===JUNGLE_MAP){pts.push(JUNGLE_HQ,JUNGLE_SUPPLY,BANK_FACTORY);if(morfiaMode())pts.push(MORFIA_TREE);if(tribeMode())pts.push(TRIBE_GOLD);}
 if(extracting()&&extractionRun){pts.push(extractionRun.person,extractionRun.rescueZone,extractionRun.pad,extractionRun.childSite)}
 if(match==='contract'&&jobRun){pts.push(jobRun.person,jobRun.exit,jobRun.stadium,jobRun.hall,jobRun.safe,jobRun.base,jobRun.build,...(jobRun.cargo||[]),...(jobRun.materials||[]));}
 return pts.some(p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&Math.hypot(player.x-p.x,player.z-p.z)<=40);
}
// Wrexham campaign: boost player movement on foot by 50%, preserving distance and other modifiers.
const baseCityJourneySpeed=cityJourneySpeed;
cityJourneySpeed=function(){
 const original=baseCityJourneySpeed();
 return map===CITY_MAP&&cityRunActive()&&!vehicleOn&&!cityRide?original*1.5:original;
};
const baseMovementMultiplier=movementSpeedMultiplier;
function campaignTravelSpeed(){
 const suit=item(suits,suitOn)?.speed||1;
 return 5.5*suit*baseMovementMultiplier()*(boostActive('dashboost')?1.7:1)*(studySkill('epictetus')?1.10:1)*(studySkill('warrior')||studySkill('bushcraft')?1.08:1)*(studySkill('bodymoves')?1.06:1)*(player?.fieldBoost>0?1.28:1)*(nearCampaignObjective()?1:3);
}
movementSpeedMultiplier=function(){
 const original=baseMovementMultiplier();
 if(mode!=='play'||!campaign()||!vehicleOn||capturedHeli())return original;
 const vehicleSpeed=item(vehicles,vehicleOn)?.speed||1;
 const sprint=keys.shift||padInput.sprint||joy.sprint;
 return original*(nearCampaignObjective()?1:3)/vehicleSpeed*(studySkill('bodymoves')?1.06:1)*(sprint&&activeTraining()?1.05:1);
};
// Remove river speedboats completely from the jungle route fleet.
boatFleet=()=>[];
boatOffer=()=>null;
boatBoard=()=>false;
boatHUD=function(){const board=$('routeBoatBoard'),readout=$('routeBoatSpeed');if(board)board.hidden=true;if(readout)readout.hidden=true;};
// Add a capturable gunship on clear ground near the second asset.
function clearAssetAircraft(){
 for(let n=hqVehicles.length-1;n>=0;n--){const v=hqVehicles[n];if(!v.bbAssetAircraft)continue;hqVehicleRemove(v);const idx=hqBlocks.indexOf(v.block);if(idx>=0)hqBlocks.splice(idx,1);hqVehicles.splice(n,1)}
}
const previousAircraftReset=hqVehiclesReset;
hqVehiclesReset=function(...args){clearAssetAircraft();return previousAircraftReset(...args)};
function placeAssetAircraft(p){
 if(!p)return false;
 // Reuse the actual game site, not a hardcoded unrelated location.
 const center=p.insideHQ?JUNGLE_HQ:p;
 const sizes=[12,17,22,28,34,42,50,60];
 let q=null;
 outer:for(const radius of sizes)for(let k=0;k<24;k++){
  const angle=k*Math.PI/12,x=center.x+Math.sin(angle)*radius,z=center.z+Math.cos(angle)*radius;
  if(!flightGroundClear(x,z,4.6)||playerTreeOverlap(x,z,0,3.1,3.5)||hqVehicles.some(v=>Math.hypot(v.x-x,v.z-z)<9))continue;
  q={x,z,y:0,yaw:Math.atan2(center.x-x,center.z-z)};break outer;
 }
 if(!q)return false;
 const v={...q,name:'Asset extraction gunship',type:'helicopter',loadout:'jet',hp:125,maxHp:125,w:3.2,h:2.45,d:6.7,color:'#546e63',home:{...q},destroyed:false,mounted:false,bbAssetAircraft:true};
 v.block=[q.x,q.z,v.w,v.h,v.d,0,'hqVehicle'];hqBlocks.push(v.block);hqVehicles.push(v);hqVehiclePlace(v);return true;
}

// Capturable river gunship: dry bank, near the midpoint along the river.
function riverGunshipSite(){
 const mid=(worldMinZ()+LIMIT)/2;
 for(const off of [0,5,-5,10,-10,15,-15,20,-20,25,-25,30,-30,40,-40,50,-50]){
  const z=mid+off;
  for(const side of [1,-1]){
   const x=riverX(z)+side*(3.6+5);
   // Face along the river; both skids and the tail remain on dry ground.
   const yaw=Math.atan2(riverX(z+3)-riverX(z-3),6);
   if(!flightGroundClear(x,z,4.2)||playerTreeOverlap(x,z,0,3.1,3.5)||hqVehicles.some(v=>Math.hypot(v.x-x,v.z-z)<10))continue;
   const clear=[-3.35,0,3.35].every(along=>[-1.6,0,1.6].every(across=>{
    const px=x+Math.sin(yaw)*along+Math.cos(yaw)*across,pz=z+Math.cos(yaw)*along-Math.sin(yaw)*across;
    return !inRiver(px,pz)&&!blocked(px,pz,0,.38,2.45);
   }));
   if(clear)return {x,z,y:0,yaw};
  }
 }
 return null;
}
function placeRiverGunship(){
 const q=riverGunshipSite();if(!q)return false;
 const v={...q,name:'Riverside gunship',type:'helicopter',loadout:'jet',hp:145,maxHp:145,w:3.2,h:2.45,d:6.7,color:'#52635a',home:{...q},destroyed:false,mounted:false,bbAssetAircraft:true};
 v.block=[q.x,q.z,v.w,v.h,v.d,0,'hqVehicle'];hqBlocks.push(v.block);hqVehicles.push(v);hqVehiclePlace(v);
 return true;
}
const previousAircraftAssets=initAssets;
initAssets=function(...args){
 const out=previousAircraftAssets(...args);
 if(mode==='play'&&map===JUNGLE_MAP&&campaign()){
  const second=captureAssets[1];
  if(second)placeAssetAircraft(second);
  placeRiverGunship();
  const main=captureAssets.find(p=>p.id==='B');
  if(main&&main!==second&&!hqVehicles.some(v=>v.type==='helicopter'&&Math.hypot(v.x-main.x,v.z-main.z)<40))placeAssetAircraft(main);
 }
 return out;
};
const previousTravelHUD=hqVehicleHUD;
hqVehicleHUD=function(...args){
 const out=previousTravelHUD(...args);
 if(mode==='play'&&campaign()&&hqRide&&!paused){const b=$('hqVehicleAction');if(b&&!b.hidden&&!capturedHeli())b.textContent+=' · '+(nearCampaignObjective()?'SLOW ZONE · 1×':'CRUISE · 3×')}
 return out;
};
tickCapturedFlight=function(dt,mx,mz){const f=capturedHeli();if(!f)return false;player.vy=0;if(f.phase==='takeoff'){player.y=Math.min(f.height,player.y+dt*6);if(player.y>=f.height){f.phase='airborne';announce('AIRBORNE · LEFT STICK / WASD · LAND WITH Q / LB')}}else if(f.phase==='airborne'){player.y=f.height;player.yaw+=clamp(mx,-1,1)*dt*1.65;const speed=campaign()?campaignTravelSpeed():f.hits>=20?6:f.hits>=10?9:15,step=clamp(mz,-1,1)*speed*dt;player.x=clamp(player.x+Math.sin(player.yaw)*step,-LIMIT+3,LIMIT-3);player.z=clamp(player.z+Math.cos(player.yaw)*step,worldMinZ()+3,LIMIT-3);if(flightGroundClear(player.x,player.z,.48))f.safe={x:player.x,z:player.z,y:0}}else if(f.phase==='landing'){player.y=Math.max(0,player.y-dt*5);if(player.y<=0){f.phase='landed';announce('LANDED · EXIT AIRCRAFT OR TAKE OFF AGAIN')}}Object.assign(hqRide.vehicle,{x:player.x,z:player.z,y:player.y,yaw:player.yaw});if(f.hits>=5){f.smoke=(f.smoke||0)-dt;if(f.smoke<=0){emitHeliSmoke(hqRide.vehicle,1,false);f.smoke=.32}}return true};
jungleRouteDrive=function(dt,mx,mz){
 const v=jungleRoute?.ride;if(!v)return false;
 if(v.type==='boat'){
  const r=jungleRoute;v.speed=Math.min(27,(v.speed||14)+12*dt);
  const remaining=Math.max(0,v.direction*(v.stopZ-player.z)),distance=Math.min(remaining,v.speed*dt);
  const prevX=player.x,prevZ=player.z,z=prevZ+v.direction*distance,w=boatWaterAt(z,(v.offset||0)*Math.max(0,1-dt*2));
  if(w&&distance>.0001){Object.assign(player,{x:w.x,z:w.z,y:.08,vy:0});v.offset=w.offset;v.yaw=Math.atan2(w.x-prevX,w.z-prevZ);Object.assign(v,{x:w.x,z:w.z,y:.08})}
  const arrived=dist(player,r.goal)<=100,atEnd=remaining<=v.speed*dt+.03||!w;
  if(arrived||atEnd){
   if(!jungleRouteExit(true)&&atEnd){
    // In the unlikely event the immediate shoreline is obstructed, nudge toward a nearby clear bank.
    const next=boatWaterAt(player.z+v.direction*2);if(next){v.stopZ=next.z;v.speed=8}else v.speed=0
   }
  }
  if(jungleRoute?.ride===v)boatHUD();
 }else{
  const cruise=campaign()?campaignTravelSpeed():15,dx=(Math.cos(player.yaw)*mx+Math.sin(player.yaw)*mz)*cruise*dt,dz=(Math.cos(player.yaw)*mz-Math.sin(player.yaw)*mx)*cruise*dt;
  const x=player.x+dx,z=player.z+dz;
  if(!realCanyon()||!canyonInsideXZ({x,z})){const ford=inRiver(x,z)?.48:1;translate(player,dx*ford,dz*ford,.72)}else if(Math.hypot(mx,mz)>.1)jungleRouteExit(false);
  player.y=floorAt(player.x,player.z,Math.max(player.y+.2,jungleGrade(player.x,player.z)+.12));player.vy=0
 }
 if(jungleRoute?.ride)Object.assign(v,{x:player.x,z:player.z,y:player.y,yaw:v.type==='boat'?v.yaw:player.yaw});return true
};
cityCarMove=function(dt,mx,mz){
 cityRideLock=Math.max(0,cityRideLock-dt);
 if(map!==CITY_MAP||!cityRunActive()||finishResult)return false;
 if(!cityRide){if(!cityCarEnter(cityCarCandidate(.85,true,mx,mz)))return false}
 const r=cityRide,a=r.car;
 if(r.stage==='drive'&&dist(player,a)>5){cityRide=null;cityCarPark(a);cityRideLock=1;return false}
 if(a.destroyed){if(cityCarExit(true))return true;r.speed=0;return true}
 if(r.stage==='enter'){r.age+=dt;const t=Math.min(1,r.age/.48);Object.assign(player,{x:r.from.x+(a.x-r.from.x)*t,z:r.from.z+(a.z-r.from.z)*t,y:cityPavementHeight(a.x,a.z),vy:0});if(t>=1){r.stage='drive';player.yaw=a.yaw;player.pitch=0}jumpRequest=false;return true}
 const cruise=campaign()?campaignTravelSpeed():20,target=mz>=0?mz*cruise:mz*cruise*.35,rate=Math.abs(mz)<.05?20:12; if(campaign()&&nearCampaignObjective())r.speed=clamp(r.speed,-cruise*.35,cruise);
 r.speed+=clamp(target-r.speed,-rate*dt,rate*dt);
 const turn=mx*dt*1.65*clamp(Math.abs(r.speed)/3,.0,1)*(r.speed<0?-1:1),yaw=a.yaw+turn;
 if(Math.abs(turn)>.0001&&cityCarClear(a,a.x,a.z,yaw)){a.yaw=yaw;player.yaw+=turn}
 const distance=r.speed*dt,steps=Math.max(1,Math.ceil(Math.abs(distance)/.32));
 for(let i=0;i<steps;i++){const x=a.x+Math.sin(a.yaw)*distance/steps,z=a.z+Math.cos(a.yaw)*distance/steps;if(!cityCarClear(a,x,z,a.yaw)){r.speed=0;break}a.x=x;a.z=z}
 a.y=cityPavementHeight(a.x,a.z)+.025;Object.assign(player,{x:a.x,z:a.z,y:cityPavementHeight(a.x,a.z),vy:0});jumpRequest=false;return true
};

paceDue=()=>false;
$('recoveryRefresh').onclick=()=>quickRecovery();
$('victoryRecovery').onclick=()=>{closeVictory();$('recoveryOpen').click()};
const oldAcademyStatus=academyStatus;academyStatus=function(){wellbeing.studyRequired=false;return oldAcademyStatus()};

wellbeing.studyRequired=false;wellbeing.recoveryRequired=false;wellbeing.recoveryUntil=0;paceRefresh();recoveryTick();

/* Extraction cinematics and landing physics. */
evacFullFinale=function(r){return !!(finaleFor(r)&&(!r.evacReport||r.evacReport.grade!=='loss'))};
const originalBeginExtractionMovie=beginExtractionMovie;
beginExtractionMovie=function(...args){
 const was=extractionMovie();const result=originalBeginExtractionMovie(...args);
 if(!was&&extractionMovie()){
  if(extractionRun.evacReport)extractionRun.evacReport.fullFinale=evacFullFinale(extractionRun);
  squadBriefing=null;squadBriefingPending=null;$('squadBriefingPanel').hidden=true;$('finaleTrapOffer').hidden=true;
  $('hudSettingsPanel').hidden=true;modal.hidden=true;paused=false;
 }
 return result;
};
const originalCampaignUpdate=update;
update=function(dt){if(mode==='play'&&extractionMovie()){tickExtractionMovie(dt);return}return originalCampaignUpdate(dt)};

function landSquat(a){if(!a||a.hp<=0)return;a.bbLandingT=.72;a.cityRecoverT=0;a.prone=false;a.crouched=true;a.posture='squat';a.poseHeight=1;a.sideMotion=null;a.flipAngle=0;a.walk=0;a.moving=false;a.cooldown=Math.max(.8,a.cooldown||0)}
function landingTick(a,dt){
 if(!(a.bbLandingT>0)||a.hp<=0)return false;
 a.bbLandingT=Math.max(0,a.bbLandingT-dt);
 a.walk=0;a.moving=false;a.flash=Math.max(0,(a.flash||0)-dt);
 a.cooldown=Math.max(.15,(a.cooldown||0)-dt);a.crouched=a.bbLandingT>.12;a.posture=a.crouched?'squat':null;
 if(!a.bbLandingT){a.crouched=false;a.posture=null}return true
}
const originalTreeFall=treePlatformFallTick;
treePlatformFallTick=function(a,dt){
 if(landingTick(a,dt))return true;
 const had=!!a.treePlatformFall,ret=originalTreeFall(a,dt);
 if(had&&!a.treePlatformFall&&a.hp>0)landSquat(a);return ret
};
const originalHunterFall=hunterFallTick;
hunterFallTick=function(b,dt){const had=b.hunterFalling,ret=originalHunterFall(b,dt);if(had&&!b.hunterFalling&&b.hp>0)landSquat(b);return ret};
const originalHeliEffects=updateHeliEffects;
updateHeliEffects=function(dt){const before=bots.length;originalHeliEffects(dt);for(const b of bots.slice(before))if(b.humanEnemy)landSquat(b)};

function airborneActor(b){
 if(!b)return false;
 if(heliPilots.includes(b)&&!b.landed||b.treePlatformFall||b.hunterFalling||b.hunterHop||b.canyonFall?.stage==='fall')return true;
 return !!(b.ath&&!b.ath.grounded&&b.y>floorAt(b.x,b.z,b.y+.05,.3)+.18);
}
function queueAirCollapse(b,source,location,outfit){
 if(b.bbAirDeath)return;b.bbAirDeath=true;b.deathQueued=true;b.withdrawn=true;
 const fromTree=b.treePlatformFall,fromAir=heliPilots.includes(b),fromCanyon=b.canyonFall?.stage==='fall';
 const pose={...b,hp:1,walk:0,moving:false,freeze:0,flash:0,taserT:0,captureT:0,spawnGlow:0,camouflage:false,sideMotion:null,treePlatformFall:null,hunterHop:null,hunterFalling:false,finaleHunter:false,finaleStage:'',dogHolding:false,prone:false,crouched:false,posture:null,poseHeight:1,flipAngle:0,scale:b.scale||1};
 const dest=fromTree?.end||(fromAir?b.goal:null),seconds=fromTree?Math.max(.16,fromTree.life-fromTree.t):fromAir?Math.max(.35,Math.sqrt(Math.max(0,b.y-(dest?.y||0))/5)):1;
 const vx=dest?clamp((dest.x-b.x)/seconds,-4,4):0,vz=dest?clamp((dest.z-b.z)/seconds,-4,4):0;
 const dropFall={landed:false};let v=0;if(fromTree)v=-2*(fromTree.y-fromTree.end.y)*fromTree.t/(fromTree.life*fromTree.life);else if(fromCanyon)v=Math.min(0,b.canyonFall.vy||0);else if(b.hunterFalling)v=-(b.hunterFallV||0);else if(b.ath&&!fromAir)v=Math.min(0,b.ath.vy||0);else if(fromAir&&b.chuteCut)v=-2*(b.cutStart.y-b.goal.y)*b.cutT/(b.cutLife*b.cutLife);
 deathScenes.push({kind:'bbAirCollapse',pose,outfit:outfit||(b.humanEnemy?enemySoldierOutfit(b):null),source,location,t:0,life:30,dropFall,vy:v,vx,vz,dest:fromTree?.end||null,canyon:fromCanyon,landT:0,side:Math.random()<.5?-1:1});
 if(deathScenes.length>32)deathScenes.shift();
}
const originalQueueDefeat=queueDefeatScene;
queueDefeatScene=function(b,source,location=null,outfit=null,force=null){if(airborneActor(b))return queueAirCollapse(b,source,location,outfit);return originalQueueDefeat(b,source,location,outfit,force)};
const originalEliteDeath=eliteGuardDeath;
eliteGuardDeath=function(b,source,location){if(airborneActor(b))return queueAirCollapse(b,source,location,null);return originalEliteDeath(b,source,location)};
function airCollapseTick(d,dt){
 d.t+=dt;if(d.dropFall.landed){d.landT+=dt;return}
 const b=d.pose;
 if(d.dest){const gap=Math.hypot(d.dest.x-b.x,d.dest.z-b.z),step=Math.hypot(d.vx,d.vz)*dt;if(gap<=step){b.x=d.dest.x;b.z=d.dest.z;d.vx=d.vz=0}else{b.x+=d.vx*dt;b.z+=d.vz*dt}}
 else {b.x+=d.vx*dt;b.z+=d.vz*dt}
 d.vy-=9.8*dt;const floor=d.canyon?-CANYON.depth:floorAt(b.x,b.z,b.y+.05,.3);
 b.y=Math.max(floor,b.y+d.vy*dt);
 if(b.y<=floor+.015){d.dropFall.landed=true;d.landT=0;d.life=d.t+8;b.y=floor}
}
const originalDefeatTick=updateDefeatScenes;
updateDefeatScenes=function(dt){
 if(mode!=='play')return originalDefeatTick(dt);
 const air=deathScenes.filter(d=>d.kind==='bbAirCollapse');deathScenes=deathScenes.filter(d=>d.kind!=='bbAirCollapse');
 originalDefeatTick(dt);for(const d of air){airCollapseTick(d,dt);if(d.t<d.life)deathScenes.push(d)}
};
const originalDefeatGeometry=defeatGeometry;
defeatGeometry=function(){
 const all=deathScenes,air=all.filter(d=>d.kind==='bbAirCollapse');if(!air.length)return originalDefeatGeometry();
 deathScenes=all.filter(d=>d.kind!=='bbAirCollapse');try{originalDefeatGeometry()}finally{deathScenes=all}
 for(const d of air){const b=d.pose;if(player&&dist(b,player)>55)continue;const f=d.dropFall.landed?clamp(d.landT/.32,0,1):0,ease=f*f*(3-2*f),pose={...b,y:b.y-.76*(b.scale||1)*ease,flipAngle:d.side*Math.PI*.5*ease,sideFlip:true,walk:0};
 if(d.outfit)humanModel(pose,d.outfit,0,false);else robotModel(pose)}
};

/* Quiet knockouts, small impact stains, and clickable lobby scrolling. */
let quietPair=[],hunterSpoken=false;
const priorInitMission=initMission;
initMission=function(...a){quietPair=[];hunterSpoken=false;return priorInitMission(...a)};
function quietChoice(){if(!quietPair.length)quietPair=Math.random()<.5?[true,false]:[false,true];return quietPair.shift()}
const priorGroundDefeat=queueDefeatScene;
queueDefeatScene=function(b,source,location=null,outfit=null,force=null){
 if(airborneActor(b)||force||b.ally||b.operator||b.escort||b.boss||b.objectiveBoss)return priorGroundDefeat(b,source,location,outfit,force);
 if(!quietChoice()){const dramatic=outfit?['stumble','facefall','comedy','twirl','gearPop']:['overload','spinout','shutdown','gearPop'];return priorGroundDefeat(b,source,location,outfit,pick(dramatic))}
 const pose={...b,hp:1,walk:0,moving:false,freeze:0,flash:0,taserT:0,captureT:0,spawnGlow:0,camouflage:false,cloakRevealUntil:Infinity,sideMotion:null,hunterHop:null,hunterFalling:false,finaleHunter:false,finaleStage:'',dogHolding:false,prone:false,crouched:false,posture:null,poseHeight:1,flipAngle:0,scale:b.scale||1};
 const fall=pick(['left','right','forward','backward']);
 deathScenes.push({kind:'bbQuiet',pose,outfit,source,location,t:0,life:6.5,fall});
 if(deathScenes.length>32)deathScenes.shift();
};
const priorQuietGeometry=defeatGeometry;
defeatGeometry=function(){
 const all=deathScenes,quiet=all.filter(d=>d.kind==='bbQuiet');if(!quiet.length)return priorQuietGeometry();
 deathScenes=all.filter(d=>d.kind!=='bbQuiet');try{priorQuietGeometry()}finally{deathScenes=all}
 for(const d of quiet){const b=d.pose;if(player&&dist(b,player)>55)continue;
 const u=clamp(d.t/.48,0,1),ease=u*u*(3-2*u),side=d.fall==='left'||d.fall==='right',sign=d.fall==='left'||d.fall==='forward'?-1:1;
 const pose={...b,y:b.y-.76*(b.scale||1)*ease,flipAngle:sign*Math.PI*.5*ease,sideFlip:side,walk:0};
 if(d.outfit)humanModel(pose,d.outfit,0,false);else robotModel(pose)}
};
function organicEnemy(b){return !!(b&&(b.humanEnemy||b.hunter||b.giantHunter||b.cityStealthBoss)&&!b.ally&&!b.escort&&!b.raceCar&&!b.cityCombatVehicle)}
function hunterBlood(b){return !!(b.hunter||b.giantHunter||b.cityStealthBoss)}
function impactMark(b,location,at){
 const q=location.point,sc=at.scale||1,sy=Math.sin(at.yaw||0),cy=Math.cos(at.yaw||0),dx=(q.x-at.x)/sc,dz=(q.z-at.z)/sc;
 let x=dx*cy-dz*sy,z=dx*sy+dz*cy,y=(q.y-at.y)/sc;
 if(y<-.1||y>2.55)return null;
 const zone=location.zone,n=location.normal,nx=n?n.x*cy-n.z*sy:x,nz=n?n.x*sy+n.z*cy:z;
 const side=Math.abs(nx)>Math.abs(nz),sign=Math.sign(side?nx:nz)||1;
 const human=!hunterBlood(b),arm=zone==='arm',leg=zone==='leg',head=zone==='head';
 let halfX=human?.30:.43,halfZ=human?.20:.30;
 if(head){halfX=human?.21:.34;halfZ=human?.20:.32;y=clamp(y,human?1.50:1.38,human?1.87:1.94)}
 else if(leg){halfX=human?.25:.33;halfZ=human?.15:.21;y=clamp(y,.16,human?.74:.57)}
 else if(arm){halfX=human?.52:.74;halfZ=human?.18:.23;y=clamp(y,.83,1.30)}
 else{y=clamp(y,human?.84:.61,1.33);}
 if(side){x=sign*halfX;z=clamp(z,-halfZ+.04,halfZ-.04)}else{z=sign*halfZ;x=clamp(x,-halfX+.035,halfX-.035)}
 return {x,y,z,side,size:.055+Math.random()*.035,t:matchElapsed,zone,green:hunterBlood(b)};
}
const priorHitForMarks=hitBot;
hitBot=function(b,dmg,freeze=false,head=false,source=currentGun().id,bounced=false,location=null){
 const before=b?.hp||0,eligible=before>0&&dmg>0&&organicEnemy(b)&&location?.point&&['body','head','leg','arm'].includes(location.zone)&&source!=='close-strike'&&source!=='football-kick'&&source!=='dogTeeth'&&source!=='dogBounce'&&!item(guns,source)?.melee;
 const at=eligible?{x:b.x,y:b.y,z:b.z,yaw:b.yaw,scale:b.scale}:null,mark=eligible?impactMark(b,location,at):null;
 const result=priorHitForMarks(b,dmg,freeze,head,source,bounced,location);
 if(mark&&b.hp<before){
  b.bbHitCount=(b.bbHitCount||0)+1;b.bbMarks=[...(b.bbMarks||[]),mark].slice(-10);
  if(b.hp<=0){for(let i=deathScenes.length-1;i>=0;i--){const d=deathScenes[i];if(d.pose?.id===b.id&&d.t===0){d.pose.bbMarks=b.bbMarks;d.pose.bbHitCount=b.bbHitCount;break}}}
  if(mark.green&&!hunterSpoken){hunterSpoken=true;avatarCancelSpeech(false);avatarSpeak('If it bleeds, we can kill it.','YOU',avatarBody.accent,false,true)}
 }
 return result;
};
function markGeometry(b,human){
 if(!b.bbMarks?.length||b.hp<=0||player&&dist(b,player)>42)return;
 const model=canyonDepthModel(b),drop=human&&!model.flipAngle&&model.posture?stanceDrop(model.posture):0,body={...model,poseHeight:1,gaitPose:null};
 const marks=b.bbMarks.slice(lite()?-5:-10),flow=b.bbHitCount>=5;
 for(let i=0;i<marks.length;i++){
  const m=marks[i],c=m.green?'#53bb39':'#8d242a',s=m.size,y=m.y-drop;
  const w=m.side?.017:s,d=m.side?s:.017;local(body,m.x,y-s*.42,m.z,w,s,d,c);
  if(flow&&i>=marks.length-3){const length=Math.min(.15,.035+Math.max(0,matchElapsed-m.t)*.035),th=.025;local(body,m.x,Math.max(.05,y-length),m.z,m.side?.020:th,length,m.side?th:.020,c)}
 }
}
const priorHumanMarks=humanModel;
humanModel=function(p,outfit,walk=0,armed=true){
 if(p.bbLandingT>0&&!p.flipAngle)p={...p,crouched:true,posture:'squat',moving:false};
 const out=priorHumanMarks(p,outfit,walk,armed);if(p.bbMarks?.length)markGeometry(p,true);return out
};
const priorRobotMarks=robotModel;
robotModel=function(b){
 if(b.bbLandingT>0&&b.hp>0){if(b.humanEnemy&&!b.hunter&&!b.boss)return humanModel({...b,posture:'squat',crouched:true},enemySoldierOutfit(b),0,true);b={...b,poseHeight:.72}}
 const out=priorRobotMarks(b);
 if(b.bbMarks?.length&&(!(b.humanEnemy&&!b.hunter&&!b.boss)||hunterBlood(b))&&(!hunterBlood(b)||!['hidden','eyes','outline'].includes(hunterCloakMode(b))))markGeometry(b,false);
 return out;
};
const priorMarkBotUpdate=updateBot;
updateBot=function(b,dt){const was=b.hp;const out=priorMarkBotUpdate(b,dt);if(was<=0&&b.hp>0){delete b.bbMarks;delete b.bbHitCount;delete b.bbAirDeath;delete b.bbLandingT;delete b.deathQueued}return out};
const priorMarkHeli=updateHeliEffects;
updateHeliEffects=function(dt){const stains=new Map(heliPilots.filter(p=>p.bbMarks?.length).map(p=>[p.id,p]));const before=bots.length;const result=priorMarkHeli(dt);for(const b of bots.slice(before)){const p=stains.get(b.id);if(p){b.bbMarks=p.bbMarks;b.bbHitCount=p.bbHitCount}}return result};

const priorScrollTarget=scrollTargetFor;
function moreScroll(el){return !!el&&el.clientHeight>0&&el.scrollHeight-el.clientHeight-el.scrollTop>8}
scrollTargetFor=function(panel){
 const original=priorScrollTarget(panel);if(moreScroll(original))return original;
 const root=panel&&$(panel);if(root&&!root.hidden){
  for(const el of [...root.querySelectorAll('.card,.bb-card,.haven-panel'),root])if(hasScrollRoom(el)&&moreScroll(el)&&el.getClientRects().length)return el;
 }
 if(panel==='menu'&&moreScroll(document.scrollingElement))return document.scrollingElement;
 return original;
};
scrollCueClick=function(){
 const target=scrollTargetFor(padCurrentPanel());if(!target)return;
 const next=Math.min(target.scrollHeight-target.clientHeight,target.scrollTop+Math.max(90,target.clientHeight*.73));
 target.scrollTop=next;updateScrollCue(performance.now(),true);
};
$('scrollCue').style.pointerEvents='auto';$('scrollCue').style.cursor='pointer';$('scrollCue').onclick=scrollCueClick;


// Use the existing supplied jungle main-theme cue in the lobby in 80s Action Movie Mode.
// Keep music-off preferences, rest/meditation, and mission memorials intact.
const priorActionLobbyMusicChoice=musicChoice;
musicChoice=function(){
 if(mode==='menu'&&actionFilmMode&&!paceMeditating&&!(paceContext&&!paceInAcademy)&&!memorialActive&&!failureReportActive&&musicChoices.battle!=='off'&&musicIds.includes('jungle-theme')){
  musicRadioSelected=false;return 'jungle-theme';
 }
 return priorActionLobbyMusicChoice();
};


/* Campaign objective cards, Morfia destructible scenery and capture encounter. */
const shownCards=new Set(),initCards=initMission;
initMission=function(...args){shownCards.clear();return initCards(...args)};
const guideBeforeReduction=missionGuide;
missionGuide=function(){
 const g=guideBeforeReduction();if(mode!=='play'||!campaign()||finishResult)return g;
 const r=extractionRun;
 if(extracting()&&r&&!evacRoute()&&!finaleTrapEscapeActive()){
  if(tribeMode()){
   if(['entry','canyon','bosses'].includes(r.step)){const b=tribeCurrentBoss(r);return ['forest-boss-card:'+(b?.tribeCamp??0),'CAPTURE THE FOREST BOSS','Follow This Way to the marked objective.','commander']}
   return g;
  }
  if(morfiaMode()&&r.step==='morfiaBoss')return ['morfia-capture','Capture Morfia Boss From His HQ','Follow This Way. Land 10 hits, then one more to fire the capture net.','morfia-boss'];
  if(['entry','canyon','asset'].includes(r.step)){
   const a=nextExtractionAsset();if(!a)return null;
   const title=morfiaMode()&&a.id==='A'?'RECOVER THE ACCESS KEY':morfiaMode()&&a.id==='B'?'SEIZE THE SHERBET STASH':'RECOVER '+extractionAssetName(a);
   return ['asset-card:'+a.id,title,'Follow This Way to the marked asset.','safe'];
  }
  if(r.step==='bridge')return ['bridge-objective','COMPLETE THE BRIDGE OBJECTIVE','Follow This Way.','bridge'];
  if(r.step==='escort'&&!havenMode())return ['campaign-return','RETURN TO THE HELIPAD','Follow This Way to extraction.','helicopter'];
 }
 if(cityContract()&&jobRun?.intro)return ['city-step-0','RESCUE THE MAYOR','Follow This Way to the stadium.','mayor'];
 return g;
};
const refreshBeforeReduction=refreshMissionGuide;
refreshMissionGuide=function(dt=0){
 if(!campaign()||mode!=='play')return refreshBeforeReduction(dt);
 const key=missionGuide()?.[0];
 if(key&&shownCards.has(key)&&missionGuideKey!==key){missionGuideKey=key;missionGuideT=0}
 const result=refreshBeforeReduction(dt);
 if(key&&missionGuideKey===key&&missionGuideT>0&&!$('missionPrompt').hidden)shownCards.add(key);
 return result;
};
const squadBeforeReduction=squadAskNext;
squadAskNext=function(reason,start=false){if(campaign()&&!start)return false;return squadBeforeReduction(reason,start)};

// Stable, independently destructible wall tiles and storage drums.
const rearTiles=new Map();let drums=null;
const overlapsBounds=(b,x0,z0,x1,z1)=>b[0]+b[2]/2>=x0-.1&&b[0]-b[2]/2<=x1+.1&&b[1]+b[4]/2>=z0-.1&&b[1]-b[4]/2<=z1+.1;
function rearWall(b){return morfiaMode()&&b[6]==='hqWall'&&Math.abs(b[1]-(JUNGLE_HQ.z-8.15))<.05&&b[2]>20&&b[3]>9}
function wallTiles(b){
 const key=b.slice(0,7).join(',');if(rearTiles.has(key))return rearTiles.get(key);
 const out=[],n=Math.ceil(b[2]/3),w=b[2]/n;
 for(let k=0;k<n;k++)for(const [y,h] of [[0,3],[3,3],[6,2.8],[8.8,b[3]-8.8]]){if(h<=0)continue;const t=[b[0]-b[2]/2+(k+.5)*w,b[1],w,h,b[4],(b[5]||0)+y,b[6]];t.bbMorfiaWall=true;out.push(t)}
 rearTiles.set(key,out);return out;
}
function morfiaDrums(){
 if(drums)return drums;drums=[];const cols=['#427d91','#60857c','#4c8a9c','#77887a'];
 function addDrum(x,z,y,i,factory){const b=[x,z,.88,1.16,.88,y,'hqMorfiaDrum'];b.bbDrum=true;b.color=cols[i%cols.length];b.factory=factory;drums.push(b)}
 for(let i=0;i<10;i++)addDrum(JUNGLE_SUPPLY.x+(i%2?1:-1)*(5.8+(i%3)*.83),JUNGLE_SUPPLY.z-4+Math.floor(i/2)*1.8,.18,i,true);
 for(const y of [0,6])for(const [i,x] of [-4.4,-3.3,3.3,4.4].entries())addDrum(JUNGLE_HQ.x+x,JUNGLE_HQ.z-7.25,y+.025,i,false);
 return drums;
}
const hallGeometryBefore=morfiaHallBlockGeometry;
morfiaHallBlockGeometry=function(b){if(!rearWall(b))return hallGeometryBefore(b);for(const tile of wallTiles(b)){const start=vertices.length;hallGeometryBefore(tile);wallCaptureKey(tile,start)}};
const factoryBefore=morfiaFactorySet;
morfiaFactorySet=function(){
 const all=morfiaDrums(),oldBox=box;
 box=function(x,y,z,...args){if([.18,1.25,.48].some(v=>Math.abs(y-v)<.001)&&all.some(b=>b.factory&&Math.abs(b[0]-x)<.01&&Math.abs(b[1]-z)<.01))return;return oldBox(x,y,z,...args)};
 try{factoryBefore()}finally{box=oldBox}
 for(const b of all){const [x,z,w,h,d,y]=b,start=vertices.length;roundSegment(V(x,y,z),V(x,y+h,z),.41,.41,b.color,12);for(const v of [.04,.35,1.08])roundSegment(V(x,y+v,z),V(x,y+v+.065,z),.445,.445,'#587179',12);wallCaptureKey(b,start)}
};
const physicsBeforeDrums=cityPhysicsBounds;
cityPhysicsBounds=function(x0,z0,x1,z1){
 const source=physicsBeforeDrums(x0,z0,x1,z1);if(map!==JUNGLE_MAP||!morfiaMode())return source;
 const out=[];for(const b of source){if(rearWall(b)){if(!wallIsBroken(b))for(const t of wallTiles(b))if(!wallIsBroken(t)&&overlapsBounds(t,x0,z0,x1,z1))out.push(t)}else out.push(b)}
 for(const b of morfiaDrums())if(!wallIsBroken(b)&&overlapsBounds(b,x0,z0,x1,z1))out.push(b);return out;
};
function nearBlock(p,b,r=.05){const y=b[5]||0;return Math.abs(p.x-b[0])<=b[2]/2+r&&Math.abs(p.z-b[1])<=b[4]/2+r&&p.y>=y-r&&p.y<=y+b[3]+r}
const surfaceBeforeDrums=surfaceAt;
surfaceAt=function(p,d=null){
 if(map===JUNGLE_MAP&&morfiaMode())for(const b of cityPhysicsNear(p.x,p.z,.14)){if((b.bbDrum||b.bbMorfiaWall)&&!wallIsBroken(b)&&nearBlock(p,b,.075))return {zone:'wall',normal:d?mul(d,-1):V(0,0,1),surfaceKind:b[6],wallBlock:b}}
 return surfaceBeforeDrums(p,d);
};
function breachPiece(b,p){
 const key=b.bbDrum?b:wallKey(b);if(!key||wallIsBroken(b))return false;
 wallDamage.set(key,{hits:20,visualHits:20,breached:true,arena:map});wallMaskGroup(key,true);navCache.clear();wallFragments(p,lite()?6:12);return true;
}
function explodeDrum(b){
 const p=V(b[0],b[5]+.65,b[1]);if(!breachPiece(b,p))return;
 visualBlast(p,2.6,true,{id:'morfia-drum',blast:1,color:'#ff9d50'},false);
 for(const wall of cityPhysicsNear(p.x,p.z,2.3)){
  if(wall.bbMorfiaWall&&nearBlock(p,wall,1.6))breachPiece(wall,V(wall[0],p.y,wall[1]));
  else if(b.factory&&wallKey(wall)&&!wall.bbDrum&&Math.max(wall[2],wall[4])<8&&nearBlock(p,wall,1.3))breachPiece(wall,p);
 }
}
const impactBeforeDrums=weaponImpact;
weaponImpact=function(p,source,hit=false,location=null){
 const b=location?.wallBlock;if(!hit&&b?.bbDrum&&!wallIsBroken(b)){
 const count=(wallDamage.get(b)?.hits||0)+1;if(count>=1)explodeDrum(b);else wallDamage.set(b,{hits:count,visualHits:0,breached:false,arena:map});
 }
 return impactBeforeDrums(p,source,hit,location);
};
// Heavy weapon blast zone is a 2 x 2 game-metre square. Preserve other existing splash damage.
function blastTerrain(p){
 if(map!==CITY_MAP&&map!==JUNGLE_MAP||match==='friend')return;
 for(const b of cityPhysicsNear(p.x,p.z,1.1)){
  if(wallIsBroken(b)||!nearBlock(p,b,1))continue;
  if(b.bbDrum)explodeDrum(b);else if(wallKey(b))breachPiece(b,p);
 }
}
function blastSoldiers(p,source){
 for(const b of [...bots,...heliPilots.filter(v=>!v.landed)]){
  if(b.hp<=0||!b.humanEnemy||b.ally||b.escort||b.objectiveBoss||b.bbGoldBoss||b.tribeBoss||b.morfiaBoss||b.finaleReserved||Math.abs(b.x-p.x)>1||Math.abs(b.z-p.z)>1||Math.abs(b.y+.85-p.y)>1.3)continue;
  hitBot(b,Math.max(10000,b.hp*10),false,false,source,false,{zone:'area',point:V(b.x,b.y+.85,b.z),normal:null});
 }
}
const boomBeforeHeavy=boom;
boom=function(s,p,impact=null){if(s.blast&&!s.freeze){blastTerrain(p);blastSoldiers(p,s.weapon)}return boomBeforeHeavy(s,p,impact)};
const grenadeBeforeHeavy=explodeGrenade;
explodeGrenade=function(q){if(!q.g.smoke&&!q.g.blackout&&!q.g.freeze&&q.g.damage>0){blastTerrain(q.p);blastSoldiers(q.p,q.g.id)}return grenadeBeforeHeavy(q)};
grenadeSolid=function(p,r=.13){
 if(Math.abs(p.x)>LIMIT-r||p.z<worldMinZ()+r||p.z>LIMIT-r||p.y<r||p.y>ceiling-r||fortGateCollision(p.x,p.z,p.y-r,r,r*2))return true;
 return cityPhysicsNear(p.x,p.z,r).some(b=>!wallIsBroken(b)&&nearBlock(p,b,r));
};

// Don Blanco portrait and live capture: ten distinct player shots, then the next shot nets him.
const outfitBeforeDealer=enemySoldierOutfit;
enemySoldierOutfit=function(b){const o=outfitBeforeDealer(b);if(b.morfiaBoss==='dealer'){o.body={...o.body,beard:0,mask:0};o.appearance={...o.appearance,skinColor:'#edc3a7',hair:'#171717',hairStyle:2};o.weaponKind='minigun'}return o};
const artBeforeDealer=missionArt;
missionArt=function(kind){
 if(kind!=='morfia-boss')return artBeforeDealer(kind);
 const prior=cityBossModel;cityBossModel=function(b){const a={...b,morfiaBoss:'dealer',humanEnemy:true,enemyWeapon:'minigun',hunter:false,cityStealthBoss:false};humanModel(a,enemySoldierOutfit(a),0,true)};
 try{return artBeforeDealer('commander')}finally{cityBossModel=prior}
};
const hitBeforeDealer=hitBot;
hitBot=function(b,dmg,freeze=false,head=false,source=currentGun().id,bounced=false,location=null){
 if(campaign()&&morfiaMode()&&b?.morfiaBoss==='dealer'&&extractionRun?.variant==='morfia'){
  if(b.hp<=0||dmg<=0||morfiaBossLocked(b)||b.bbDealerNet)return;
  if(!item(guns,source)||location?.shotSerial==null||b.bbDealerSerial===location.shotSerial)return;
  b.bbDealerSerial=location.shotSerial;if(extractionRun.step!=='morfiaBoss')routeClean=false;
  b.bbDealerHits=(b.bbDealerHits||0)+1;
  if(b.bbDealerHits<=10){b.hp=Math.max(1,b.maxHp*(1-b.bbDealerHits*.09));b.flash=.15;hitMark=.17;weaponImpact(location.point||V(b.x,b.y+1,b.z),source,true,location);if(b.bbDealerHits===10){b.captureT=999;announce('DON BLANCO INJURED · NEXT SHOT FIRES CAPTURE NET')}return}
  b.bbDealerNet={from:eye(),to:V(b.x,b.y+1.15,b.z),t:0,duration:.4};b.captureT=999;announce('CAPTURE NET FIRED');return;
 }
 return hitBeforeDealer(b,dmg,freeze,head,source,bounced,location);
};
const dealerTickBefore=morfiaFinalBossTick;
morfiaFinalBossTick=function(b,dt){
 if(b.bbDealerNet){const n=b.bbDealerNet;n.t+=dt;if(n.t>=n.duration){extractionRun.bbDealerCaptured={...b,hp:1,bbDealerNet:null,captureT:0,walk:0};b.hp=0;b.bbDealerNet=null;creditCoins(500,'mission');announce('DON BLANCO CAPTURED ALIVE')}return}
 if(b.bbDealerHits>=10)return;return dealerTickBefore(b,dt);
};
// Run the capture timer even while the normal AI is frozen by captureT.
const botBeforeDealerCapture=updateBot;
updateBot=function(b,dt){if(morfiaMode()&&b.morfiaBoss==='dealer'&&b.bbDealerNet)return morfiaFinalBossTick(b,dt);return botBeforeDealerCapture(b,dt)};
const extractionMeshBefore=extractionGeometry;
extractionGeometry=function(){
 extractionMeshBefore();
 if(!morfiaMode()||!extractionRun||extractionMovie())return;
 const b=bots.find(v=>v.bbDealerNet);if(b){const n=b.bbDealerNet,u=clamp(n.t/n.duration,0,1),p=add(n.from,mul(sub(n.to,n.from),u));tribeNetMesh(p.x,p.y-.65*u,p.z,.12+.55*u,.15+1.7*u)}
 const a=extractionRun.bbDealerCaptured;if(a&&dist(a,player)<48){humanModel({...a,posture:'squat',crouched:true},enemySoldierOutfit(a),0,false);tribeNetMesh(a.x,a.y,a.z,.82,1.65)}
};
const announceBeforeCapture=announce;
announce=function(s,...args){if(typeof s==='string'&&s.includes('DON BLANCO DEFEATED')&&extractionRun?.bbDealerCaptured)s=s.replace('DEFEATED','CAPTURED ALIVE');return announceBeforeCapture(s,...args)};

// Jaw control points use the same pose transform as the head boxes.
const faceBeforePose=hunterFaceArt;
hunterFaceArt=function(b,camo=null){
 const prior=bossLocalPoint;
 bossLocalPoint=function(a,x,y,z){
  if(a.gaitPose)return walkBodyPoint(a,x,y,z,'head');
  const ph=a.poseHeight||1,f=a.flipAngle||0;if(!f&&ph===1)return prior(a,x,y,z);
  const yy=y*ph-1,c=Math.cos(f),s=Math.sin(f),xr=a.sideFlip?x*c-yy*s:x,yr=a.sideFlip?x*s+yy*c+1:yy*c-z*s+1,zr=a.sideFlip?z:yy*s+z*c;
  const sc=a.scale||1,sy=Math.sin(a.yaw),cy=Math.cos(a.yaw);return V(a.x+sc*(xr*cy+zr*sy),a.y+sc*yr,a.z+sc*(-xr*sy+zr*cy));
 };
 try{return faceBeforePose(b,camo)}finally{bossLocalPoint=prior}
};


/* Open-order gold-site gameplay, boss hats, gold stockpile and configurable combat loadout. */
const goldStartBefore=tribeStart;
tribeStart=function(){
 goldStartBefore();
 const r=extractionRun;if(!r?.goldGuards)return;
 for(const b of r.goldGuards){b.tribeAwait=false;if(b.name==='GOLD SITE BOSS'){b.enemyWeapon='minigun';b.objectiveBoss=false;b.bbGoldBoss=true;b.hp=b.maxHp=Math.max(180,b.maxHp||180)}}
 const b=makeBot(1477),p=safeGround(TRIBE_GOLD.x+4.3,TRIBE_GOLD.z+3.8);
 Object.assign(b,p,{guardHome:{...p},safePose:{...p},humanEnemy:true,tribeGoldGuard:true,tribeAwait:false,bbGoldBoss:true,bbSombrero:true,bbDualMini:true,enemyWeapon:'minigun',name:'GOLD MINE BOSS · EL CAPITAN',hp:290,maxHp:290,scale:1.14,cooldown:2.2,armor:'#7d6750'});
 bots.push(b);r.goldGuards.push(b);
};
const hitBeforeEarlyGold=hitBot;
hitBot=function(b,...args){
 const pre=b?.hp||0,r=extractionRun;
 // Old saves or re-entry never leave world guards untouchable.
 if(tribeMode()&&b?.tribeGoldGuard)b.tribeAwait=false;
 const result=hitBeforeEarlyGold(b,...args);
 if(tribeMode()&&r&&b?.tribeGoldGuard&&pre>0&&b.hp<=0&&!r.goldTalked&&!r.bbGoldTalkSkipped){
  r.bbGoldTalkSkipped=true;routeClean=false;
  announce('GOLD SITE ENGAGED EARLY · CONVERSATION SKIPPED · ORDER BONUS LOST');
 }
 return result;
};
const tribeUpdateBeforeOpen=tribeUpdate;
tribeUpdate=function(r,dt){
 if(r?.goldGuards)for(const b of r.goldGuards)b.tribeAwait=false;
 if(r?.step==='goldTalk'&&(r.bbGoldTalkSkipped||r.goldGuards?.some(b=>b.hp<=0))){
  r.bbGoldTalkSkipped=true;r.goldTalked=true;routeClean=false;r.step='goldClear';squadLeadCache=null;refreshMissionGuide();objectiveNavHUD();
 }
 // The optional dialogue is resolved, but the required site-control objective still happens in person.
 if(r?.step==='goldClear'&&r.goldGuards.every(b=>b.hp<=0)){
  r.step='goldMath';squadLeadCache=null;refreshMissionGuide();objectiveNavHUD();
 }
 return tribeUpdateBeforeOpen(r,dt);
};
const tribeCombatBefore=updateBot;
updateBot=function(b,dt){
 if(tribeMode()&&b.tribeGoldGuard)b.tribeAwait=false;
 if(tribeMode()&&b.tribeBoss&&b.hp>0&&!b.tribeCaptured){
  const result=tribeCombatBefore(b,dt);
  b.bbBossFireCD=Math.max(0,(b.bbBossFireCD??1.7)-dt);
  if(!blackoutT&&!b.freeze&&!b.captureT&&!b.dogStun&&!b.taserT&&!extractionRun?.netShot&&b.bbBossFireCD<=0&&dist(b,player)<18&&lineClear(V(b.x,b.y+1.25,b.z),eye())){
   b.bbBossFireCD=1.1*diffSpec().rate;const old=b.cooldown;soldierFire(b);b.cooldown=old;
  }
  return result;
 }
 return tribeCombatBefore(b,dt);
};
const fireBeforeDualMini=soldierFire;
soldierFire=function(b){
 if(!b.bbDualMini)return fireBeforeDualMini(b);
 const x=b.x,z=b.z,dx=Math.cos(b.yaw||0)*.36,dz=-Math.sin(b.yaw||0)*.36;
 try{b.x=x+dx;b.z=z+dz;fireBeforeDualMini(b);b.x=x-dx;b.z=z-dz;fireBeforeDualMini(b)}finally{b.x=x;b.z=z}
};
const rewardBeforeOrder=settleVictory;
settleVictory=function(ranked){
 const r=rewardBeforeOrder(ranked);
 if(ranked&&campaign()&&!routeClean&&!r.failure){
  const cash=Math.max(0,Math.round(r.total*.10)),xp=Math.min(career.xp,Math.max(0,Math.round(r.xp*.10)));
  coins-=cash;r.total-=cash;career.xp-=xp;matchXP=Math.max(0,matchXP-xp);r.xp=Math.max(0,r.xp-xp);r.orderDeduction=cash;r.orderDeductionXP=xp;r.balance=coins;saveCareer();save();
 }
 return r;
};
const victoryBeforeOrder=showVictory;
showVictory=function(r){victoryBeforeOrder(r);if(r.orderDeduction||r.orderDeductionXP){const el=$('victoryBreakdown'),p=document.createElement('p');p.textContent='Out of order: −£'+formatCoins(r.orderDeduction||0)+' · −'+(r.orderDeductionXP||0)+' XP (10%; no 20% route bonus).';el?.append(p)}};

// Gold is static scenery under the rear half of the open-front shelter.
const goldWorldBefore=tribeWorldDetails;
tribeWorldDetails=function(){
 goldWorldBefore();if(extractionRun?.goldDestroyed)return;
 const x=TRIBE_GOLD.x,z=TRIBE_GOLD.z;
 function bar(X,Y,Z,a=0){box(X,Y,Z,.75,.045,.39,'#a86a13',a);box(X,Y+.045,Z,.70,.12,.34,'#dda524',a);box(X,Y+.165,Z,.61,.035,.28,'#ffe599',a);box(X,Y+.201,Z,.34,.008,.10,'#f4cb50',a)}
 for(let stack=0;stack<6;stack++){
  const X=x-1.6+stack*.88,Z=z-5.05+(stack%2)*.47;
  box(X,.015,Z,.82,.15,.70,'#77533a');
  for(let row=0;row<4+(stack%3);row++)for(let q=0;q<(row<3?2:1);q++)bar(X,.165+row*.208,Z+(q-.5)*.40,row%2?.20:-.04);
 }
 for(const [dx,dz] of [[-3.8,-1.4],[2.2,-3.1],[4.2,2.8],[-2.8,4.2]]){
  const X=x+dx,Z=z+dz;
  roundSegment(V(X,.04,Z),V(X,.20,Z),.29,.54,'#6b7575',14);
  roundSegment(V(X,.201,Z),V(X,.235,Z),.51,.51,'#465552',14);
  roundSegment(V(X,.236,Z),V(X,.245,Z),.26,.26,'#8c7752',12);
  for(let i=0;i<5;i++)box(X+(i%3-1)*.085,.247,Z+Math.floor(i/3)*.06,.065,.025,.05,'#f5c64e');
 }
 for(const [dx,dz] of [[-4.3,1.5],[3.7,-4.3],[4.5,.5]]){
  const X=x+dx,Z=z+dz;roundSegment(V(X,.12,Z),V(X+.22,.12,Z+1.3),.045,.045,'#a5804c',7);box(X+.25,.055,Z+1.45,.38,.075,.48,'#6e7c7c',.15);
 }
 box(x+3.25,.04,z-4.5,.95,.54,.74,'#5b655d');box(x+3.25,.58,z-4.5,.99,.06,.78,'#8a9b8d');
};
function hatEligible(b){return !!(b.humanEnemy&&(b.objectiveBoss||b.assetBoss||b.bbGoldBoss||b.boss)&&!b.morfiaBoss&&!b.tribeBoss&&!b.hunter&&!b.giantHunter&&!b.cityStealthBoss&&(b.bbGoldBoss||Math.abs(b.id||0)%3!==1))}
const humanBeforeHats=humanModel;
humanModel=function(p,outfit,walk=0,armed=true){
 const result=humanBeforeHats(p,outfit,walk,armed);
 if(!hatEligible(p)||p.flipAngle||p.prone||p.hp<=0)return result;
 const cfg=cleanBody(outfit.body),ht=HEIGHTS[cfg.height]/180,scale=p.scale||1,stance=p.posture||(p.crouched?'kneel':null),drop=stance?stanceDrop(stance)*ht*scale:0;
 const a={...p,y:p.y-drop,scale,poseHeight:1,gaitPose:null},color=p.bbSombrero?'#d7b46b':['#6b432c','#c4a66c','#344349','#79564c','#ac843f'][Math.abs(p.id||0)%5],band=p.bbSombrero?'#4f8e83':'#3a2a20';
 const h=1.88*ht;
 function ring(y1,y2,r1,r2,c){roundSegment(bossLocalPoint(a,0,y1,0),bossLocalPoint(a,0,y2,0),r1*scale,r2*scale,c,12)}
 if(p.bbSombrero){ring(h-.015,h+.055,.63,.66,color);ring(h+.055,h+.115,.64,.59,'#dcbf83');ring(h+.08,h+.36,.29,.18,color);ring(h+.10,h+.15,.30,.28,band);ring(h+.055,h+.08,.655,.655,'#9b6d3c')}
 else{ring(h-.01,h+.045,.43,.46,color);ring(h+.045,h+.25,.25,.22,color);ring(h+.05,h+.105,.26,.25,band);local(a,0,h+.23,0,.105,.02,.25,'#59402b')}
 if(p.bbDualMini&&armed){
  local(a,-.40,.87*ht,.47,.30,.25,.53,'#39484e');local(a,-.40,.70*ht,.37,.26,.24,.28,'#5d5546');
  for(let k=0;k<6;k++){const t=k*Math.PI/3+matchElapsed*14,xx=-.40+Math.cos(t)*.10,yy=1.01*ht+Math.sin(t)*.09;local(a,xx,yy,.86,.055,.055,.75,'#9caeb5')}
  local(a,-.40,.94*ht,1.15,.31,.21,.10,'#46555a');
 }
 return result;
};

// Five configurable solo combat slots. These defaults are game-loan gear, with no real-money charge.
const newCombatGuns=[
 {id:'bb_grenade_launcher',name:'Grenade Launcher',visual:'launcher',cost:0,dmg:150,rate:.72,mag:6,speed:20,blast:2.8,color:'#9eae71',desc:'Arcade launcher with arcing grenade projectiles.'},
 {id:'bb_rocket_launcher',name:'Rocket Launcher',visual:'launcher',cost:0,dmg:175,rate:.8,mag:5,speed:31,blast:3.0,color:'#f6a45c',desc:'Rapid fictional rocket launcher for combat missions.'},
 {id:'bb_uzimax',name:'Elite Uzi',visual:'smg',cost:0,dmg:61,rate:.075,mag:55,spread:.038,range:38,color:'#8eaab4',desc:'High-end compact automatic weapon.'}
];
for(const g of newCombatGuns)if(!item(guns,g.id))guns.push(g);
fxType.bb_grenade_launcher='rocket';fxType.bb_rocket_launcher='rocket';fxType.bb_uzimax='metal';
const loadoutKey='bb-combat-loadout-v2';
function defaultCombatLoadout(){
 const rot=guns.filter(g=>weaponVisual(g)==='rotary'&&owned.has(g.id)).sort((a,b)=>b.dmg/b.rate-a.dmg/a.rate)[0];
 return [rot?.id||'mini','bb_grenade_launcher','bb_rocket_launcher',owned.has('academy_bazooka')?'academy_bazooka':'bazooka','bb_uzimax'];
}
function readCombatLoadout(){
 const defaults=defaultCombatLoadout();try{const a=JSON.parse(localStorage.getItem(loadoutKey)||'null');if(Array.isArray(a)&&a.length===5)return a.map((id,i)=>item(guns,id)&&(owned.has(id)||defaults.includes(id)||newCombatGuns.some(g=>g.id===id))?id:defaults[i])}catch(e){}
 return defaults;
}
let combatSlot=0,runCombatLoadout=null,combatMag=new Map();
function useCombatLoadout(){return !guestStarter&&!['friend','clay','race'].includes(match)&&!ringMode()}
function applyCombatSlot(n,initial=false){
 if(!runCombatLoadout||!player)return;
 if(!initial&&weaponSlot==='gun'&&active===runCombatLoadout[combatSlot])combatMag.set(active,player.ammo);
 combatSlot=(n+runCombatLoadout.length)%runCombatLoadout.length;active=runCombatLoadout[combatSlot];weaponSlot='gun';grenadeOverride='';grenadeLatch=false;scopeStartedAt=null;holdScoped=false;
 const g=currentGun();player.ammo=combatMag.has(active)?clamp(combatMag.get(active),0,g.mag):g.mag;player.reload=0;player.cooldown=Math.max(player.cooldown,.13);
 if(!initial)announce(g.name.toUpperCase());updateHUD();
}
const startBeforeCombatLoadout=start;
start=function(){
 const was=mode;const result=startBeforeCombatLoadout();
 if(was!=='play'&&mode==='play'&&player){runCombatLoadout=useCombatLoadout()?readCombatLoadout():null;combatMag=new Map();combatSlot=0;if(runCombatLoadout&&!vehicleOn)applyCombatSlot(0,true)}
 return result;
};
const cycleBeforeCombatLoadout=cycleWeapon;
cycleWeapon=function(){
 if(mode!=='play'||paused||!player||finishResult||!runCombatLoadout||!useCombatLoadout()||vehicleOn||capturedHeli()||hqRide)return cycleBeforeCombatLoadout();
 applyCombatSlot(weaponSlot==='gun'?combatSlot+1:combatSlot);
};
$('swap').onclick=()=>cycleWeapon();
const renderBeforeCombatLoadout=renderShop;
renderShop=function(){
 renderBeforeCombatLoadout();if(shopTab!=='weapons'||!$('shopGrid'))return;
 const defaults=defaultCombatLoadout(),selected=readCombatLoadout(),available=guns.filter(g=>owned.has(g.id)||defaults.includes(g.id)||selected.includes(g.id)||newCombatGuns.some(v=>v.id===g.id));
 const panel=document.createElement('section');panel.style.cssText='grid-column:1/-1;display:grid;gap:8px;padding:14px;background:#142a38;border:1px solid #456b78;border-radius:10px';
 const title=document.createElement('strong');title.textContent='COMBAT WEAPON ORDER · SOLO / CAMPAIGN';panel.append(title);
 const fields=document.createElement('div');fields.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:8px';
 selected.forEach((id,i)=>{const label=document.createElement('label');label.textContent=(i+1)+(i===0?' · START WEAPON':' · SWAP');label.style.cssText='display:grid;gap:5px;font-size:12px';const select=document.createElement('select');select.style.cssText='width:100%;background:#0e1c25;color:white;padding:7px;border:1px solid #64818b;border-radius:5px';const seen=new Set();for(const g of available){if(seen.has(g.id))continue;seen.add(g.id);const option=document.createElement('option');option.value=g.id;option.textContent=g.name;option.selected=g.id===id;select.append(option)}select.onchange=()=>{const next=readCombatLoadout();next[i]=select.value;try{localStorage.setItem(loadoutKey,JSON.stringify(next))}catch(e){} };label.append(select);fields.append(label)});panel.append(fields);
 const reset=document.createElement('button');reset.className='cta';reset.textContent='RESET DEFAULT ORDER';reset.onclick=()=>{try{localStorage.removeItem(loadoutKey)}catch(e){}renderShop()};panel.append(reset);$('shopGrid').prepend(panel);
};

// Keep all existing fire gating, ammo, reloading, aiming and controls. Only convert the new launcher's projectiles.
$('shopSearch').oninput=()=>renderShop();
const shootBeforeGrenadeArc=shoot;
shoot=function(...args){
 const wanted=mode==='play'&&weaponSlot==='gun'&&currentGun()?.id==='bb_grenade_launcher',before=shots.length;
 const result=shootBeforeGrenadeArc(...args);
 if(wanted&&shots.length>before){const launched=shots.splice(before),fired=launched.filter(s=>s.weapon==='bb_grenade_launcher');shots.push(...launched.filter(s=>s.weapon!=='bb_grenade_launcher'));for(const s of fired)grenadeShots.push({p:{...s.p},v:add(mul(s.d,17),V(0,3.2,0)),fuse:1.0,g:{id:'bb_grenade_launcher',damage:s.damage,radius:s.blast,color:'#83945c'},bounces:0,bbLaunched:true})}
 return result;
};
const conventionalBeforeGrenade=conventionalGeometry;
conventionalGeometry=function(g,x,y,z,col,sleeve,pointing){
 if(g.id!=='bb_grenade_launcher')return conventionalBeforeGrenade(g,x,y,z,col,sleeve,pointing);
 const B=(dx,dy,dz,w,h,d,c)=>box(x+dx,y+dy,z+dz,w,h,d,c);
 B(0,-.035,.06,.34,.24,.56,'#34444b');roundSegment(V(x,y+.105,z+.15),V(x,y+.105,z+.98),.126,.126,'#7b8f92',12);
 roundSegment(V(x,y+.105,z+.86),V(x,y+.105,z+1.03),.17,.17,'#26353b',12);
 roundSegment(V(x,y+.105,z+1.032),V(x,y+.105,z+1.038),.105,.105,'#121b20',12);
 roundSegment(V(x,y-.045,z-.22),V(x,y-.045,z+.25),.24,.24,'#48564e',12);
 for(let i=0;i<6;i++){const a=i*Math.PI/3;B(Math.cos(a)*.19,-.04+Math.sin(a)*.19,.25,.085,.085,.06,'#b9a16c')}
 B(0,.19,-.01,.10,.065,.18,'#223039');B(0,-.24,-.08,.13,.26,.18,'#23343d');B(.19,-.30,-.39,.23,.22,.64,sleeve);B(.09,-.16,-.06,.18,.15,.25,'#c39c7f');if(!pointing){B(-.25,-.27,.20,.23,.22,.61,sleeve);B(-.10,-.10,.39,.19,.14,.23,'#c39c7f')}
 return true;
};
function grenadeMesh(q){
 const p=q.p,c=q.g.color||'#697b60';roundSegment(V(p.x,p.y-.18,p.z),V(p.x,p.y-.10,p.z),.10,.15,c,10);roundSegment(V(p.x,p.y-.10,p.z),V(p.x,p.y+.10,p.z),.15,.15,c,10);roundSegment(V(p.x,p.y+.10,p.z),V(p.x,p.y+.17,p.z),.15,.095,c,10);roundSegment(V(p.x,p.y+.17,p.z),V(p.x,p.y+.21,p.z),.085,.085,'#a6ac9f',10);
 for(let i=0;i<6;i++){const a=i*Math.PI/3;box(p.x+Math.cos(a)*.135,p.y-.09,p.z+Math.sin(a)*.135,.035,.18,.035,'#43544b')}
}
const dynamicBeforeGrenade=dynamicGeometry;
dynamicGeometry=function(){
 if(mode!=='play'||!grenadeShots.length||insertionActive()||extractionMovie()||bridgeStandActive())return dynamicBeforeGrenade();
 const oldBox=box;
 box=function(x,y,z,w,h,d,...rest){if((w===.26&&h===.26&&d===.26||w===.14&&h===.055&&d===.14)&&grenadeShots.some(q=>Math.abs(x-q.p.x)<.001&&Math.abs(z-q.p.z)<.001&&Math.abs(Math.abs(y-q.p.y)-.13)<.001))return;return oldBox(x,y,z,w,h,d,...rest)};
 let original;try{original=dynamicBeforeGrenade()}finally{box=oldBox}
 const last=vertices;vertices=[];try{for(const q of grenadeShots)grenadeMesh(q);const result=new Float32Array(original.length+vertices.length);result.set(original);result.set(vertices,original.length);return result}finally{vertices=last}
};
const evacHUDbeforeHide=evacHUD;
evacHUD=function(){evacHUDbeforeHide();if(map===JUNGLE_MAP)$('evacCall').hidden=true};


/* Explosive office drums: forest camp barrels and persistent decorative fires. */
const officeDrums=[],oldOfficeDrumSpots=[];
for(const camp of TRIBE_CAMPS.slice(0,2)){
 for(let i=0;i<8;i++){
  oldOfficeDrumSpots.push({x:camp.x-camp.w*.40+(i%4)*1.25,z:camp.z-camp.d*.31+Math.floor(i/4)*1.5});
  // Rear storage stays against the back wall; office cover is spaced in front of the boss, not inside his collision radius.
  const x=camp.x+(i<4?-camp.w*.40+i*1.18:i<6?3.60:camp.w/2-.85),z=camp.z-camp.d/2+(i<4?.88:2.70+((i-4)%2)*1.10);
  const b=[x,z,.88,1.16,.88,.12,'hqMorfiaDrum'];b.bbDrum=true;b.color=i%2?'#476f7a':'#5a6559';if(i>=4)b.bbOfficeRear=camp.z-camp.d/2;officeDrums.push(b);
 }
}
function ensureOfficeTiles(){
 if(!tribeMode())return;
 for(const camp of TRIBE_CAMPS.slice(0,2)){
  const b=storyBlocks.find(o=>o[6]==='hqWall'&&Math.abs(o[0]-camp.x)<.04&&Math.abs(o[1]-(camp.z-camp.d/2))<.04&&Math.abs(o[2]-camp.w)<.04);
  if(!b)continue;
  const n=Math.ceil(b[2]/2.8),w=b[2]/n,tiles=[];
  for(let k=0;k<n;k++)for(const [y,h] of [[0,2.5],[2.5,b[3]-2.5]]){const t=[b[0]-b[2]/2+(k+.5)*w,b[1],w,h,b[4],y,b[6]];t.bbMorfiaWall=true;tiles.push(t)}
  for(const list of [storyBlocks,hqBlocks,jungleBlocks]){const i=list.indexOf(b);if(i>=0)list.splice(i,1,...tiles)}
 }
}
const officeGeometryBefore=jungleHQGeometry;
jungleHQGeometry=function(){ensureOfficeTiles();return officeGeometryBefore()};
const officeDrawBefore=tribeWorldDetails;
tribeWorldDetails=function(){
 const oldTube=roundSegment,oldBox=box;
 const matches=(x,z)=>oldOfficeDrumSpots.some(p=>Math.abs(x-p.x)<.01&&Math.abs(z-p.z)<.01);
 roundSegment=function(a,b,ra,rb,...args){if(Math.abs(a.y-.12)<.01&&Math.abs(b.y-1.25)<.01&&Math.abs(ra-.47)<.01&&matches(a.x,a.z))return;return oldTube(a,b,ra,rb,...args)};
 box=function(x,y,z,w,h,d,...args){if(Math.abs(y-1.2)<.01&&Math.abs(w-.86)<.01&&matches(x,z))return;return oldBox(x,y,z,w,h,d,...args)};
 try{officeDrawBefore()}finally{roundSegment=oldTube;box=oldBox}
 for(const b of officeDrums){const [x,z,w,h,d,y]=b,start=vertices.length;roundSegment(V(x,y,z),V(x,y+h,z),.41,.41,b.color,12);for(const v of [.04,.40,1.08])roundSegment(V(x,y+v,z),V(x,y+v+.065,z),.445,.445,'#849391',12);wallCaptureKey(b,start)}
};
const officePhysicsBefore=cityPhysicsBounds;
cityPhysicsBounds=function(x0,z0,x1,z1){
 const base=officePhysicsBefore(x0,z0,x1,z1);if(map!==JUNGLE_MAP||!tribeMode())return base;
 return [...base,...officeDrums.filter(b=>!wallIsBroken(b)&&overlapsBounds(b,x0,z0,x1,z1))].filter(b=>!b.bbMorfiaWall||!wallIsBroken(b));
};
const officeSurfaceBefore=surfaceAt;
surfaceAt=function(p,d=null){
 if(map===JUNGLE_MAP&&tribeMode())for(const b of cityPhysicsNear(p.x,p.z,.15)){if((b.bbDrum||b.bbMorfiaWall)&&!wallIsBroken(b)&&nearBlock(p,b,.075))return {zone:'wall',normal:d?mul(d,-1):V(0,0,1),surfaceKind:b[6],wallBlock:b}}
 return officeSurfaceBefore(p,d);
};
const barrelFires=[];
const initBeforeBarrelFire=initMission;
initMission=function(...args){barrelFires.length=0;return initBeforeBarrelFire(...args)};
const explodeBeforeBarrelFire=explodeDrum;
explodeDrum=function(b){const was=wallIsBroken(b);const out=explodeBeforeBarrelFire(b);if(!was&&wallIsBroken(b))barrelFires.push({x:b[0],y:b[5]||0,z:b[1],seed:Math.random()*6.28});return out};
// The relocated cover drums retain their game effect on the rear wall behind them.
const rearOfficeBlastBefore=explodeDrum;
explodeDrum=function(b){
 const old=wallIsBroken(b),out=rearOfficeBlastBefore(b);
 if(!old&&wallIsBroken(b)&&Number.isFinite(b.bbOfficeRear)){
  const tile=storyBlocks.find(t=>t.bbMorfiaWall&&!wallIsBroken(t)&&Math.abs(t[1]-b.bbOfficeRear)<.05&&(t[5]||0)<.1&&Math.abs(t[0]-b[0])<=t[2]/2);
  if(tile)breachPiece(tile,V(tile[0],.8,tile[1]));
 }
 return out;
};
const fireMeshBeforeBarrels=dynamicGeometry;
dynamicGeometry=function(){
 const original=fireMeshBeforeBarrels();
 if(mode!=='play'||map!==JUNGLE_MAP||!barrelFires.length||insertionActive()||extractionMovie())return original;
 const prior=vertices;vertices=[];
 try{
  for(const a of barrelFires){if(dist(a,player)>70)continue;
   // Arcade flames, darkened base, and rising smoke persist until mission restart.
   box(a.x,a.y+.015,a.z,1.12,.04,1.12,'#4b3b31');
   for(let i=0;i<5;i++){const phase=matchElapsed*5+a.seed+i*1.34,x=a.x+Math.sin(i*2.4)*.30,z=a.z+Math.cos(i*2.4)*.30,h=.55+.45*(.5+.5*Math.sin(phase)),col=i%2?'#ff972f':'#e95c25';roundSegment(V(x,a.y+.06,z),V(x+Math.sin(phase)*.12,a.y+h,z+Math.cos(phase)*.10),.18,.012,col,5);roundSegment(V(x,a.y+.06,z),V(x,a.y+h*.58,z),.105,.01,'#ffe18b',5)}
   for(let i=0;i<5;i++){const u=(matchElapsed*.28+i*.20+a.seed*.05)%1,r=.16+u*.28,x=a.x+Math.sin(a.seed+i)*u*.35,z=a.z+Math.cos(a.seed+i)*u*.30;box(x,a.y+.7+u*2.2,z,r,.18+r*.45,r,['#524c45','#65605a','#78716b'][i%3],u*.8)}
  }
  const merged=new Float32Array(original.length+vertices.length);merged.set(original);merged.set(vertices,original.length);return merged;
 }finally{vertices=prior}
};

/* Keep scripted HQ characters at their own site, never at the player spawn.
   Use the actual actor footprint and floor level, not safeGround's generic fallback. */
function bbLocalBossSite(b){
 if(map!==JUNGLE_MAP||!campaign()||!b||b.hp<=0)return null;
 if(tribeMode()){
  if(b.tribeBoss){const q=TRIBE_CAMPS[b.tribeCamp];if(!q)return null;const o=tribeOffice(q);return {kind:'office',center:o,y:0,inside:(x,z)=>x>o.divider+.95&&x<q.x+q.w/2-.95&&z>q.z-q.d/2+.95&&z<o.front-.95,seeds:[o,{x:o.x,z:o.z-.35},{x:o.x+.5,z:o.z},{x:o.x-.5,z:o.z}]}}
  if(b.tribeCampGuard!==undefined){const q=TRIBE_CAMPS[b.tribeCampGuard];if(!q)return null;const j=Math.max(0,b.id-(1300+b.tribeCampGuard*10)),offsets=[[-5,1.6],[5,1.6],[-2,3.8],[2,3.8],[-7,4.8],[7,4.8],[-3.7,6],[3.7,6]],o=offsets[j%offsets.length];const p={x:q.x+o[0],z:q.z+q.d/2+o[1]};return {kind:'campGuard',center:p,y:0,inside:(x,z)=>Math.abs(x-q.x)<q.w/2+5&&z>q.z+q.d/2+.7&&z<q.z+q.d/2+9,seeds:[p]}}
  if(b.tribeGoldGuard){const j=Math.max(0,b.id-1460),p=b.bbSombrero?{x:TRIBE_GOLD.x+4.3,z:TRIBE_GOLD.z+3.8}:{x:TRIBE_GOLD.x+(j-2)*2.4,z:TRIBE_GOLD.z+5+(j%2)*1.3};return {kind:'gold',center:p,y:0,inside:(x,z)=>Math.abs(x-TRIBE_GOLD.x)<7.1&&Math.abs(z-TRIBE_GOLD.z)<8.1,seeds:[p]}}
 }
 if(morfiaMode()&&b.morfiaBoss==='dealer'){
  const q=MORFIA_HALL;return {kind:'dealer',center:q,y:q.y,inside:(x,z)=>Math.abs(x-JUNGLE_HQ.x)<8&&z>JUNGLE_HQ.z-6.4&&z<JUNGLE_HQ.z-.65,seeds:[q,{x:q.x,z:q.z-1},{x:q.x+1.7,z:q.z},{x:q.x-1.7,z:q.z}]};
 }
 if(b.objectiveGuard!=null&&b.guardPoint){const q=b.guardPoint,p=b.guardHome||q;return {kind:'objectiveGuard',center:q,y:p.y||0,inside:(x,z)=>Math.hypot(x-q.x,z-q.z)<19,seeds:[p,q]}}
 return null;
}
function bbBossLocalPose(b,site,avoid=true){
 const radius=robotRadius(b)+.035,height=robotHeight(b),y0=site.y||0;
 const check=(x,z)=>{
  if(!site.inside(x,z))return null;
  const y=floorAt(x,z,y0+.18,radius);
  if(Math.abs(y-y0)>.35||blocked(x,z,y,radius,height)||y<.5&&inRiver(x,z))return null;
  if(avoid&&bots.some(o=>o!==b&&o.hp>0&&Math.abs(o.y-y)<1.8&&Math.hypot(o.x-x,o.z-z)<robotRadius(o)+radius+.2))return null;
  return {x,z,y};
 };
 for(const p of site.seeds){const at=check(p.x,p.z);if(at)return at}
 for(let r=.35;r<10;r+=.35)for(let k=0;k<24;k++){const a=k*Math.PI/12,at=check(site.center.x+Math.cos(a)*r,site.center.z+Math.sin(a)*r);if(at)return at}
 return null;
}
function bbSetBossHome(b,p){
 Object.assign(b,p,{guardHome:{...p},safePose:{...p},path:[],navT:0,stuckT:0,lostT:0,flipAngle:0});
 if(b.ath){b.ath.vx=b.ath.vy=b.ath.vz=0;b.ath.route=[];b.ath.nav=0;b.ath.grounded=true}
}
function bbFixBossHome(b,site){
 const p=bbBossLocalPose(b,site)||bbBossLocalPose(b,site,false);
 if(p){bbSetBossHome(b,p);return true}
 return false;
}
const tribeStartBeforeHQFix=tribeStart;
tribeStart=function(...args){
 const result=tribeStartBeforeHQFix(...args);
 for(const b of bots){const site=bbLocalBossSite(b);if(site)bbFixBossHome(b,site)}
 return result;
};
const morfiaSpawnBeforeHQFix=morfiaSpawnDealer;
morfiaSpawnDealer=function(...args){
 const result=morfiaSpawnBeforeHQFix(...args);
 if(result){const b=morfiaDealer(),site=bbLocalBossSite(b);if(site)bbFixBossHome(b,site)}
 return result;
};
const guardSpawnBeforeHQFix=addExtractionGuards;
addExtractionGuards=function(...args){
 const result=guardSpawnBeforeHQFix(...args);
 if(map===JUNGLE_MAP&&campaign()&&!tribeMode())for(const b of bots){const site=bbLocalBossSite(b);if(site&&(!site.inside(b.x,b.z)||!robotIsClear(b)))bbFixBossHome(b,site)}
 return result;
};
const ensureRobotBeforeHQFix=ensureRobotClear;
ensureRobotClear=function(b){
 const site=bbLocalBossSite(b);
 if(!site||b.treePlatformFall||b.routeAmbush||b.fortGunner||b.canyonFall)return ensureRobotBeforeHQFix(b);
 // Scripted bosses are anchored in offices. The guards can still move and fight at their posts.
 if((site.kind==='office'||site.kind==='dealer'||site.kind==='campGuard')&&!site.inside(b.x,b.z)){
  bbFixBossHome(b,site);return;
 }
 if(robotIsClear(b)){b.safePose={x:b.x,y:b.y,z:b.z};return}
 const home=b.guardHome,safe=b.safePose;
 for(const p of [safe,home])if(p&&site.inside(p.x,p.z)&&!blocked(p.x,p.z,p.y,robotRadius(b),robotHeight(b))){Object.assign(b,p);b.flipAngle=0;return}
 // A damaged wall, barrel or other obstacle may invalidate the old post. Search locally only.
 bbFixBossHome(b,site);
};

/* V15: persistent office bosses and a free, survivable lead operative. */
const bbMorfiaSpawnPrior=morfiaSpawnDealer;
morfiaSpawnDealer=function(r){
 if(map!==JUNGLE_MAP||r?.variant!=='morfia')return bbMorfiaSpawnPrior(r);
 if(r.dealerSpawned)return false;
 const b=makeBot(1799),hp=Math.round(440*diffSpec().hp),pt={...MORFIA_HALL};
 Object.assign(b,pt,{morfiaBoss:'dealer',name:'DON BLANCO · MORFIA BOSS',humanEnemy:true,scale:1.17,enemyWeapon:'minigun',hp,maxHp:hp,guardHome:{...pt},safePose:{...pt},guardPoint:{...pt},cooldown:3,objectiveBoss:true,morfiaFinalActive:true,poseHeight:1});
 bots.push(b);r.dealerSpawned=true;const site=bbLocalBossSite(b);if(site)bbFixBossHome(b,site);return true;
};
const bbGuardsSpawnPrior=addExtractionGuards;
addExtractionGuards=function(...args){
 const result=bbGuardsSpawnPrior(...args);
 if(map===JUNGLE_MAP&&match==='extraction'&&extractionRun?.variant==='morfia')morfiaSpawnDealer(extractionRun);
 return result;
};
// Keep the boss in view in the negotiation variant as well, without skipping its dialogue objective.
const bbFinalGuidePrior=missionGuide;
missionGuide=function(){if(mode==='play'&&morfiaMode()&&extractionRun?.step==='morfiaBoss')return ['morfia-capture-office','CAPTURE MORFIA BOSS FROM HIS HQ','Don Blanco is in his main HQ office. You do not need to defeat every guard or destroy the barrels.'];return bbFinalGuidePrior()};
morfiaFinalObjective=function(r){
 if(r?.step!=='morfiaBoss')return null;
 const q=morfiaDealer()||MORFIA_HALL;return hqAssetTarget({...q,insideHQ:true})||{p:q,name:'CAPTURE DON BLANCO · MAIN HQ'};
};
const bbFinalHUDPrior=extractionHUD;
extractionHUD=function(...args){const result=bbFinalHUDPrior(...args);if(morfiaMode()&&extractionRun?.step==='morfiaBoss'){$('extractBonus').textContent='CAPTURE DON BLANCO';$('extractStatus').textContent='Follow GPS to his HQ office';}return result};
const bbNegotiateDrawPrior=negotiationGeometry;
negotiationGeometry=function(r){
 bbNegotiateDrawPrior(r);
 if(r?.step==='asset'||r?.step==='entry'||r?.step==='canyon'){
  const p={...MORFIA_HALL,yaw:Math.atan2(player.x-MORFIA_HALL.x,player.z-MORFIA_HALL.z),poseHeight:1};
  humanModel(p,enemySoldierOutfit({morfiaBoss:'dealer',id:1799,enemyWeapon:'minigun'}),0,false);
 }
};
const bbStarter=operatorSpec('stone');
bbStarter.fee=0;bbStarter.wage=0;bbStarter.skill='Free starter operative · steady support fire and reliable mission guidance.';
function bbEnsureStarter(){
 if(!operatorRoster.stone)operatorRoster.stone={xp:0,missions:0,wins:0,kit:cleanOperatorKit(null)};
 if(!operatorActive.some(id=>operatorAllowed(operatorSpec(id))&&operatorRoster[id]))operatorActive=['stone'];
}
operatorPicks=function(){
 if(guestStarter)return [operatorSpec(cityContract()?'muller':'stone')];
 bbEnsureStarter();
 const picks=operatorActive.map(operatorSpec).filter(p=>operatorAllowed(p)&&operatorRoster[p.id]).slice(0,3);
 if(cityContract()&&mode==='play')return [operatorSpec('muller'),...picks.filter(p=>p.id!=='muller'&&p.id!=='stone')].slice(0,3);
 return picks;
};
function bbIsLead(a){return !!a?.operator&&medicalContract()&&(a.bbLeadProtected||a.id===squadNamedLead||a===squadLeadOfficer())}
const bbProtectedPrior=operatorProtected;
operatorProtected=function(a){return bbIsLead(a)||bbProtectedPrior(a)};
operatorStart=function(){squadFormation='normal';squadLeadCache=null;if(!operatorSupports())return;const picks=operatorPicks();if(!picks.length)return;academySquad=[];squadOrder='follow';squadAnchor=null;operatorSelected=0;squadPace=0;squadLastPlayer={x:player.x,z:player.z};
 for(let i=0;i<picks.length;i++){const a=operatorSpawn(picks[i],i,picks.length);if(a){a.storyLoan=false;academySquad.push(a)}}
 if(cityContract()){const a=academySquad.find(a=>a.operator==='muller');if(a){squadNamedLead=a.id;squadFormation='ahead';
 if(jobRun?.intro){Object.assign(a,CITY_ENTRY,{yaw:0,path:[],goal:null,navT:0,safePose:{...CITY_ENTRY}});let i=0;for(const other of academySquad)if(other!==a){const q={x:-34+CITY_CAMPUS_DX-i%2*1.4,z:54+CITY_CAMPUS_DZ+Math.floor(i/2)*1.25,y:0};i++;Object.assign(other,q,{path:[],goal:null,safePose:{...q}})}for(const q of liveDogs()){const d=q.actor;if(d&&dist(d,player)<5){d.x=player.x+2.3;d.z=player.z+2.7;d.y=0}}}
 }}const lead=squadLeadOfficer()||academySquad[0];if(lead){lead.bbLeadProtected=true;lead.bridgeSurvivor=true;squadNamedLead=lead.id}operatorSelected=lead?.id||0;const paid=guestStarter?0:academySquad.reduce((n,a)=>n+(a.storyLoan||cityContract()&&['muller','wayne'].includes(a.operator)?0:operatorSpec(a.operator).wage),0);coins-=paid;if(battleLedger)battleLedger.wages=paid;save();if(academySquad.length)announce('SQUAD DEPLOYED · '+academySquad.length+'/'+picks.length+' · '+academySquad.map(a=>a.name.split(' ')[0]).join(', '));else announce('NO CLEAR SQUAD SPAWN · NO WAGES CHARGED');
};
squadAskNext=function(reason,start=false){if(mode!=='play'||finishResult||!activeOperators().length)return false;const destination=squadNextDestination();if(!destination)return false;
 if(start&&guestStarter&&!cityContract()&&squadRunGuideChoice==='ask'&&squadGuidePreference==='ask'){const lead=squadLeadOfficer();if(!lead)return false;squadNamedLead=lead.id;operatorSelected=lead.id;squadFormation='ahead';squadLeadCache=null;squadBriefingPending=null;squadBriefing=null;$('squadBriefingPanel').hidden=true;operatorClearOrder(lead);lead.path=[];lead.goal=null;lead.navT=0;lead.directCD=0;lead.coverCD=0;lead.lastAnchor=null;if(start&&!lead.guideGreeted){lead.guideGreeted=true;avatarCancelSpeech(false);avatarSpeak('Follow me, boss!',lead.name,0,false,true);announce(lead.name.toUpperCase()+' · FOLLOW ME, BOSS!')}academySquadHUD();return true}
 squadBriefingPending={reason,destination,start};return squadOpenBriefing()};
medicalBill=function(hits){return Math.min(5000,Math.max(0,hits||0)*10)};
medicalHit=function(source,who='player',gunfire=true){
 if(!medicalContract()||!battleLedger||!source||source.name==='BRIDGE BLAST')return;
 const a=campaignAccount(),before=contractMedicalBill(),hits=battleLedger.medicalHits=(battleLedger.medicalHits||0)+1;
 if(who==='player'&&gunfire){a.playerHits++;a.points=Math.max(0,a.points-1);campaignCharge('hitCosts',4)}
 else if(who!=='player')a.teamHits++;
 campaignCharge('medicalCosts',contractMedicalBill()-before);
 if(hits%10===0&&hits<=500)announce('MEDICAL BILL · '+medicalMoney(contractMedicalBill())+(contractMedicalBill()>=5000?' · CAP REACHED':''));
};
operatorEnemyShot=function(b,preferred=null){
 const o=V(b.x,botMuzzleY(b),b.z);
 if(!preferred&&Math.random()>.26)return false;
 const candidates=preferred?[preferred]:activeOperators();
 const a=candidates.filter(a=>a.operator&&!a.withdrawn&&a.hp>0&&dist(a,b)<21&&lineClear(o,V(a.x,a.y+(a.crouched?.66:1.05),a.z))).sort((x,y)=>dist(x,b)-dist(y,b))[0];
 if(!a)return false;
 const q=V(a.x,a.y+(a.crouched?.66:1.05),a.z);addTrace(o,q,'#ff8e77',.13,1.5);b.flash=.10;enemyGunfire(b);
 const profile=operatorSpec(a.operator),hitChance=Math.max(.12,.78-(a.level-1)*.027-(a.rollT>0?.52:0)-(a.crouched?.22:0)-(a.moving?.14:0)-(profile?.hero==='badger'&&(a.crouched||a.covering)?.15:0));if(Math.random()>hitChance)return true;if(profile?.hero==='captain'&&matchElapsed>=(a.guardReady||0)){a.guardReady=matchElapsed+6;a.shieldFlash=.44;sparkAt(q,'#9de7e1',6);sound(190,'triangle',.16,.025);return true;}
 if(a.specialShield>0){a.specialShield--;a.shieldFlash=.44;sparkAt(q,'#9de7e1',6);return true}if(bbIsLead(a)){medicalHit(b,'team');a.hp=Math.max(1,a.hp-1);a.flash=.26;a.coverCD=0;a.expression='hurt';if(a.hp===1)a.healCD=Math.min(a.healCD||8,4);sparkAt(q,'#8efbd4',4);return true}if(operatorProtected(a)){a.shieldFlash=.35;a.flash=.15;sparkAt(q,'#8efbd4',5);return true}medicalHit(b,'team');a.hp=Math.max(0,a.hp-1);a.flash=.26;a.coverCD=0;a.expression='hurt';
 if(a.hp<=0){a.withdrawn=true;a.walk=0;a.dispatch=null;if(actionFilmMode&&map===JUNGLE_MAP&&a.operator==='vale'&&b.hunter){a.dead=true;a.lastStand={t:0,target:b.id,fired:false,fallen:false};announce(a.name.toUpperCase()+' · LAST STAND')}else{queueDefeatScene(a,'operator',null,operatorOutfit(a));announce(a.name.toUpperCase()+' · WOUNDED · WITHDRAWN')}if(operatorSelected===a.id)operatorSelected=0}
 return true
};
const bbStandStartPrior=startBridgeStand;
startBridgeStand=function(f){
 const lead=squadLeadOfficer();
 if(lead)for(const a of activeOperators())a.bridgeSurvivor=a===lead;
 return bbStandStartPrior(f);
};
const bbStandPosePrior=bridgeStandPose;
bridgeStandPose=function(s){
 const k=bbStandPosePrior(s);
 if(s.t>=5.35){
  const u=clamp((s.t-5.35)/1.4,0,1),z=s.z+.9*u;
  k.operative={...k.operative,x:s.x+.48*(1-u),z,y:bridgeSupport(s.x+.48*(1-u),z)+1.18*(1-u)*(1-u),flipAngle:0,crouched:true,posture:'squat'};
  k.fall=0;
 }
 return k;
};
const bbStandTickPrior=tickBridgeStand;
tickBridgeStand=function(dt){
 const result=bbStandTickPrior(dt),s=finaleFor()?.stand;
 if(s&&!s.done&&s.t>=5.35)$('bridgeStandDetail').textContent='The operative survives · field medic ready';
 return result;
};
finishBridgeStand=function(){const f=finaleFor(),s=f?.stand;if(!s||s.done)return;s.done=true;const a=s.actor;const rally=operatorSpawn(operatorSpec(a.operator),0,1);const p=rally?{x:rally.x,y:rally.y,z:rally.z}:{x:s.x,y:s.y,z:s.z};Object.assign(a,p,{hp:Math.max(1,Math.ceil(a.maxHp*.65)),dead:false,withdrawn:false,bridgeLost:false,bbLeadProtected:true,bridgeSurvivor:true,path:[],navT:0,goal:null,dispatch:null,rollT:0,flipAngle:0,crouched:false,posture:null,walk:0,safePose:{...p},expression:'hurt',lastStand:null});operatorSelected=a.id;squadNamedLead=a.id;if(battleLedger){const before=contractMedicalBill();battleLedger.medicalHits=(battleLedger.medicalHits||0)+50;campaignCharge('medicalCosts',contractMedicalBill()-before);battleLedger.medicalRecoveries=(battleLedger.medicalRecoveries||0)+1;}ensureFinaleTrap(f);finaleGrantEscape(f,18);const b=s.hunter,q=finalePursuitStart(b);if(q){Object.assign(b,q,{finaleStage:'pursue',camouflage:true,finaleReserved:!f.baitDeclined,cloakRevealUntil:matchElapsed+6,safePose:{...q},hunterHop:null,hunterPendingHop:null,hunterHideUntil:0,cooldown:8})}else{b.finaleStage='perch';b.hunterHop=null;b.cooldown=8;b.finaleReveal=matchElapsed+8}if(!vehicleOn){player.yaw=0;player.pitch=0;player.rollT=0;standPlayer()}$('bridgeStandCinema').hidden=true;clearInput();if(localGame)localRejoin(false,true);announce('RUN TO THE GOLD TRAP MARKER · '+s.actor.name.toUpperCase()+' HELD THE BRIDGE AND SURVIVED');refreshMissionGuide();objectiveNavHUD();updateHUD()};
const bbOperatorShopPrior=renderOperators;
renderOperators=function(){
 bbEnsureStarter();bbOperatorShopPrior();
 const p=document.querySelector('.operator-intro p');
 if(p)p.textContent='Callum Stone is your free starter operative. Recruit additional operators in the armoury. Your lead guide survives campaign combat; medical treatment is charged to campaign funds, capped at £5,000 in total. Elite contracts may require extra operators. Your dogs still join you.';
};
bbEnsureStarter();operatorLobbyStatus();


/* V16: permanent one-square-metre explosive impact scorch decals. */
const bbScorchMarks=[];
const bbScorchResetPrior=resetWorld;
resetWorld=function(...args){bbScorchMarks.length=0;return bbScorchResetPrior(...args)};
function bbScorchFace(p,loc){
 const b=loc?.wallBlock;
 if(b){
  const min={x:b[0]-b[2]/2,y:b[5]||0,z:b[1]-b[4]/2},max={x:b[0]+b[2]/2,y:(b[5]||0)+b[3],z:b[1]+b[4]/2};
  let axis='x',side=1,best=Infinity;
  for(const k of ['x','y','z'])for(const sign of [-1,1]){
   const gap=Math.abs(p[k]-(sign>0?max[k]:min[k]));if(gap<best||(gap===best&&loc.zone==='platform'&&k==='y'&&sign===1)){best=gap;axis=k;side=sign}
  }
  const axes=['x','y','z'].filter(k=>k!==axis),u=axes[0],v=axes[1],c={...p};
  c[axis]=(side>0?max[axis]:min[axis])+side*.025;
  return {p:c,axis,side,u,v,b,tree:loc.tree,u0:Math.max(min[u],p[u]-.5),u1:Math.min(max[u],p[u]+.5),v0:Math.max(min[v],p[v]-.5),v1:Math.min(max[v],p[v]+.5)};
 }
 const n=loc?.normal;
 if(!n||!['wall','ceiling'].includes(loc.zone))return null;
 const axis=loc.zone==='ceiling'?'y':Math.abs(n.x)>=Math.abs(n.z)?'x':'z',side=Math.sign(n[axis])||-1,axes=['x','y','z'].filter(k=>k!==axis),u=axes[0],v=axes[1],c={...p};c[axis]+=side*.025;
 return {p:c,axis,side,u,v,u0:p[u]-.5,u1:p[u]+.5,v0:p[v]-.5,v1:p[v]+.5};
}
function bbScorchGround(p,feet=false){
 const above=p.y+(feet?.13:.28),y=floorAt(p.x,p.z,above,.025);
 if(!Number.isFinite(y)||y>above+.08)return null;
 // Prefer the actual platform or roof supporting the actor/impact, rather than a floating mark.
 const b=cityPhysicsNear(p.x,p.z,.12).find(b=>!wallIsBroken(b)&&Math.abs((b[5]||0)+b[3]-y)<.06&&overlapXZ(p.x,p.z,b,0));
 if(b)return bbScorchFace(V(p.x,(b[5]||0)+b[3],p.z),{wallBlock:b,zone:'platform'});
 const offset=map===JUNGLE_MAP&&tribeMode()&&TRIBE_CAMPS.some(q=>Math.abs(p.x-q.x)<q.w/2&&Math.abs(p.z-q.z)<q.d/2)?.105:.035;
 return {p:V(p.x,y+offset,p.z),axis:'y',side:1,u:'x',v:'z',u0:p.x-.5,u1:p.x+.5,v0:p.z-.5,v1:p.z+.5,ground:true,baseY:y,offset,bridge:map===JUNGLE_MAP&&bridgeFootprint(p.x,p.z)};
}
function bbScorchAdd(m){
 if(!m||m.u1-m.u0<.015||m.v1-m.v0<.015)return;
 if(bbScorchMarks.some(a=>a.axis===m.axis&&a.side===m.side&&a.b===m.b&&Math.hypot(a.p.x-m.p.x,a.p.y-m.p.y,a.p.z-m.p.z)<.14))return;
 bbScorchMarks.push(m);
}
function bbBlastSnapshot(p,impact,r){
 const loc=impact||surfaceAt(p);
 const nearby=cityPhysicsNear(p.x,p.z,1.25).filter(b=>!wallIsBroken(b)&&wallKey(b)&&nearBlock(p,b,1.1));
 const soldiers=[...new Set([...bots,...heliPilots])].filter(b=>b.hp>0&&b.humanEnemy&&Math.abs(b.y-p.y)<r+2&&Math.hypot(b.x-p.x,b.z-p.z)<r+1).map(b=>({b,hp:b.hp,p:V(b.x,b.y,b.z)}));
 return {loc,nearby,soldiers};
}
function bbBlastScorch(p,r,snap){
 const {loc,nearby,soldiers}=snap;
 const wallGone=loc.wallBlock&&wallIsBroken(loc.wallBlock)||nearby.some(b=>wallIsBroken(b))||loc.fortGate?.leaf?.broken;
 if(loc.bot){
  const s=soldiers.find(s=>s.b===loc.bot);if(s)bbScorchAdd(bbScorchGround(s.p,true));else if(!wallGone)bbScorchAdd(bbScorchGround(p));
 }else if(!wallGone&&!loc.fortGate){
  if(loc.wallBlock||loc.zone==='wall'||loc.zone==='ceiling')bbScorchAdd(bbScorchFace(p,loc));
  else {const m=bbScorchGround(p);if(m&&Math.abs(p.y-m.p.y)<=r+.25)bbScorchAdd(m)}
 }
 // Splash-hit soldiers get their own ground mark at the pre-blast standing position.
 for(const s of soldiers)if(s.b.hp<s.hp||s.b===loc.bot)bbScorchAdd(bbScorchGround(s.p,true));
}
const bbScorchBoomPrior=boom;
boom=function(s,p,impact=null){
 if(mode!=='play'||!s.blast||s.freeze||!(fxProfile(s.weapon).kind==='rocket'||/rocket|bazooka|grenade/i.test(String(s.weapon))))return bbScorchBoomPrior(s,p,impact);
 const r=s.blast||2.8,snap=bbBlastSnapshot(p,impact,r),result=bbScorchBoomPrior(s,p,impact);
 bbBlastScorch(p,r,snap);return result;
};
const bbScorchGrenadePrior=explodeGrenade;
explodeGrenade=function(q){
 if(mode!=='play'||q.g.smoke||q.g.blackout||q.g.freeze||!(q.g.damage>0))return bbScorchGrenadePrior(q);
 const p={...q.p},r=q.g.radius||2.8,snap=bbBlastSnapshot(p,null,r),result=bbScorchGrenadePrior(q);
 bbBlastScorch(p,r,snap);return result;
};
function bbScorchQuad(a,b,c,d,col){
 triangle(a,b,c,col);triangle(a,c,d,col);triangle(c,b,a,col);triangle(d,c,a,col);
}
const bbScorchDrawPrior=bulletMarkGeometry;
bulletMarkGeometry=function(){
 bbScorchDrawPrior();if(mode!=='play'||!player)return;
 for(const m of bbScorchMarks){
  if(m.b&&wallIsBroken(m.b)||Number.isInteger(m.tree)&&jungleTrees[m.tree]?.bent||m.bridge&&!bridgeFootprint(m.p.x,m.p.z)||dist(m.p,player)>85)continue;
  const at=(u,v)=>{const p={...m.p};p[m.u]=u;p[m.v]=v;
   if(m.ground&&map===JUNGLE_MAP){const h=Math.max(bridgeSupport(p.x,p.z),jungleGrade(p.x,p.z));if(Math.abs(h-m.baseY)<.45)p.y=h+m.offset}
   if(m.ground&&map===CITY_MAP){const h=cityPavementHeight(p.x,p.z);if(Math.abs(h-m.baseY)<.25)p.y=h+m.offset}
   return p};
  const n=4,du=(m.u1-m.u0)/n,dv=(m.v1-m.v0)/n;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const u=m.u0+i*du,v=m.v0+j*dv,col=rgb(['#10100f','#171715','#1d1b18','#0c0c0b'][(i*7+j*3)%4]);
   bbScorchQuad(at(u,v),at(u+du,v),at(u+du,v+dv),at(u,v+dv),col);
  }
 }
};


/* V17: objective-spaced airborne reinforcement teams. */
let bbJungleDropProgress=0,bbCityDropProgress=0,bbAirSerial=0,bbAirFinishing=false;
const bbAirResetPrior=resetWorld;
resetWorld=function(...args){bbJungleDropProgress=0;bbCityDropProgress=0;bbAirSerial=0;bbAirFinishing=false;return bbAirResetPrior(...args)};
function bbAirProgress(){
 const r=extractionRun,j=jobRun,assets=(captureAssets||[]).filter(a=>a.done).length;
 if(match==='extraction'){
  if(!r)return 0;
  if(r.variant==='forest')return (r.bosses||[]).filter(b=>b.tribeCaptured).length+Number(!!r.goldDestroyed);
  return assets+Number(!!r.bridgeDestroyed)+Number(r.variant==='morfia'?!!r.bbDealerCaptured:!!r.rescueZone?.done);
 }
 if(match==='contract'&&j){
  if(j.kind==='city')return Number(!!j.mayorSpoken)+Number(!!j.hall?.done)+Number(!!j.uniMathDone)+(j.tools||[]).filter(p=>p.done).length+Number(!!j.cityBossDefeated);
  return assets+(j.collectedZones||[]).length+Number(!!j.built);
 }
 return 0;
}
function bbAirborneTeam(){return heliPilots.some(p=>p.dropWave&&p.hp>0&&!p.landed)}
function bbAirTerminal(){
 const r=extractionRun,j=jobRun;
 return bbAirFinishing||finishResult||extractionMovie()||match==='extraction'&&!!r&&(r.extractionAuthorised||r.evacWaiting||['flight','cockpit','cockpitMath','planeDoor','evacuated'].includes(r.step))||match==='contract'&&!!j&&(j.kind==='city'&&[3,5].includes(j.step)||j.kind==='bridgebuild'&&j.built);
}
jungleAirArm=function(){
 if(!jungleAirEligible()||bbAirTerminal()||jungleAirWave&&!jungleAirWave.cleared||bbAirborneTeam()||bbAirProgress()<=bbJungleDropProgress)return false;
 bbJungleDropProgress=bbAirProgress();
 jungleAirWave={at:matchElapsed,started:false,cleared:false,aircraft:[],released:0,count:1,expected:3,serial:bbAirSerial++,pendingWin:null,noticeAt:-Infinity};
 announce('OBJECTIVE SECURED · ENEMY AIR SUPPORT IN 10 SECONDS');return true;
};
jungleAirObserve=function(){return jungleAirArm()};
jungleAirStart=function(){
 const w=jungleAirWave;if(!w||w.started)return;w.started=true;
 const yaw=player.yaw||0,used=[],sy=Math.sin(yaw),cy=Math.cos(yaw);
 for(let k=0;k<w.count;k++){const i=w.serial;
  const [side,front]=[[-13,20],[0,26],[13,20],[17,5],[-18,5]][i%5],rawX=player.x+cy*side+sy*front,rawZ=player.z-sy*side+cy*front;
  const center=jungleAirGround(rawX,rawZ,used);used.push(center);
  const rope=i%2===1,y=rope?12.5:19.5,goals=[];
  for(let j=0;j<3;j++){const a=j*Math.PI*2/3+i*.63,spread=rope?3.4:5.1,goal=jungleAirGround(center.x+Math.cos(a)*spread,center.z+Math.sin(a)*spread,used);used.push(goal);goals.push(goal)}
  const v={id:4800+i,x:center.x,z:center.z,y,yaw:Math.atan2(player.x-center.x,player.z-center.z),type:'helicopter',tandem:rope,name:rope?'GUNSHIP · ROPE INSERTION':'PARATROOPER TRANSPORT '+(i+1),patrol:true,airdropTransport:true,dropWave:true,dropMode:rope?'zipline':'parachute',dropAge:0,dropSent:0,dropGoals:goals,dropCenter:center,dropStartY:y,dropExitYaw:Math.atan2(center.x-player.x,center.z-player.z),w:3.2,d:6.4,h:2.75,color:'#556a59',cooldown:999,flash:0,phase:i,hits:0,hp:30,maxHp:30,damageFlash:0,smokeClock:0,failT:0,pilotEjected:true,crash:null};
  junglePatrols.push(v);w.aircraft.push(v);
  // The first soldier exits immediately on arrival; remaining soldiers follow in sequence.
  jungleAirRelease(v);
 }
 announce('ENEMY AIRLIFT · '+w.count+' HELICOPTER'+(w.count===1?'':'S')+' · '+w.expected+' REINFORCEMENTS');
 sound(180,'sawtooth',.35,.02);
};
jungleAirRelease=function(v){
 if(!v?.airdropTransport||v.dropSent>=3)return false;
 const j=v.dropSent++,w=jungleAirWave,goal=v.dropGoals[j],rope=v.dropMode==='zipline',id=v.cityAir?5850+(v.id-5800)*4+j:4840+(v.id-4800)*4+j,hp=Math.round(100*diffSpec().hp),a=j*Math.PI*2/3;
 const startX=v.x+Math.cos(a)*.95,startZ=v.z+Math.sin(a)*.95,startY=Math.max(goal.y+2,v.y-1.05);
 const p={...makeBot(id),id,humanEnemy:true,scale:infantryScale(id),name:v.cityAir?'CHESTER-THEMED '+(rope?'ROPE RIVAL':'PARACHUTE RIVAL'):rope?'ROPE ASSAULT SOLDIER':'PARATROOPER',enemyWeapon:rope?'uzi':'rifle',cityRival:!!v.cityAir,cityAirRival:!!v.cityAir,armor:v.cityAir?'#3466a3':rope?'#666d5d':'#78806a',hp,maxHp:hp,x:startX,z:startZ,y:startY,yaw:v.yaw,startX,startZ,startY,goal:{...goal},t:0,life:Math.max(1.1,(startY-goal.y)/(rope?5.2:3.3)),landed:false,dropWave:true,dropMode:v.dropMode,dropTransport:v.id,cooldown:1.5+j*.22};
 heliPilots.push(p);if(v.cityAir){bbCityDropProgress=bbAirProgress()}else if(w){w.released++;bbJungleDropProgress=bbAirProgress()}return true;
};
jungleAirTransportTick=function(v,dt){if(v.cityGunship){cityAirGunshipTick(v,dt);return}if(v.cityAir){if(v.hits>=29){v.failT-=dt;if(v.failT<=0)startHeliCrash(v);return}v.damageFlash=Math.max(0,(v.damageFlash||0)-dt);cityAirDropTick(v,dt);if(v.dropSent===3&&v.dropAge>(v.lastDropAge||0)+3){v.y+=dt*1.55;v.x+=Math.sin(v.dropExitYaw)*dt*9;v.z+=Math.cos(v.dropExitYaw)*dt*9;v.yaw=v.dropExitYaw;if(v.dropAge>(v.lastDropAge||0)+9.5){v.destroyed=true;v.crash=null}}return}
 v.dropAge+=dt;v.damageFlash=Math.max(0,(v.damageFlash||0)-dt);
 while(v.dropSent<3&&v.dropAge>=v.dropSent*1.35)jungleAirRelease(v);
 // The rope aircraft remains over its lines until its soldiers reach the ground.
 const hold=v.dropMode==='zipline'?5.5:4.3;
 if(v.dropAge>hold){
  v.y+=dt*1.55;v.x+=Math.sin(v.dropExitYaw)*dt*9;v.z+=Math.cos(v.dropExitYaw)*dt*9;
  v.yaw=v.dropExitYaw;if(v.dropAge>hold+6.5){v.destroyed=true;v.crash=null;}
 }
};
cityAirStart=function(j){
 const i=j.cityAirCount||0;if(i>=4||bbAirTerminal()||!cityPlayerStreet()||bbAirProgress()<=bbCityDropProgress||bbAirborneTeam())return false;
 const side=i%2?1:-1,yaw=player.yaw||0,sy=Math.sin(yaw),cy=Math.cos(yaw),used=[];
 const center=cityDropGround(player.x+cy*side*12+sy*21,player.z-sy*side*12+cy*21,used,1,true,48,10);
 if(!center)return false;
 const rope=i%2===1,y=rope?12.8:18.5+i*1.2,goals=[];
 for(let k=0;k<3;k++){const a=k*Math.PI*2/3+i*.61,goal=cityDropGround(center.x+Math.cos(a)*(rope?3.5:5.4),center.z+Math.sin(a)*(rope?3.5:5.4),used,.85,true,19,5);if(!goal)return false;used.push(goal);goals.push(goal)}
 const v={id:5800+i,x:center.x,z:center.z,y,yaw:Math.atan2(player.x-center.x,player.z-center.z),type:'helicopter',name:rope?'CHESTER GUNSHIP':'CHESTER TRANSPORT '+(i+1),cityAir:true,cityGunship:rope,patrol:true,airdropTransport:true,dropWave:true,dropMode:rope?'zipline':'parachute',dropAge:0,dropSent:0,dropGoals:goals,dropCenter:center,dropStartY:y,dropExitYaw:Math.atan2(center.x-player.x,center.z-player.z),w:3.2,d:6.4,h:2.75,color:'#315eaa',cooldown:2.8,flash:0,phase:i,hits:0,hp:30,maxHp:30,damageFlash:0,smokeClock:0,failT:0,pilotEjected:true,crash:null};
 bbCityDropProgress=bbAirProgress();j.cityAirCount=i+1;j.cityAirStarted=true;j.cityAirNext=matchElapsed+CITY_REINFORCEMENTS.airGap;junglePatrols.push(v);announce(rope?'CHESTER GUNSHIP · ROPE TEAM INBOUND':'CHESTER TRANSPORT '+(i+1)+' · PARACHUTE TEAM INBOUND');return true;
};
cityAirDropTick=function(v,dt){
 if(v.destroyed)return;
 if(v.dropSent<3){if(!cityPlayerStreet())return;v.dropAge+=dt;if(citySpawnReady()&&(v.dropSent===0||v.dropAge>=(v.lastDropAge||0)+CITY_REINFORCEMENTS.airDropGap)){cityMarkSpawn();jungleAirRelease(v);v.lastDropAge=v.dropAge}}
 else v.dropAge+=dt;
};
cityAirGunshipTick=function(v,dt){
 if(v.destroyed)return;v.damageFlash=Math.max(0,(v.damageFlash||0)-dt);if(v.hits>=29){v.failT-=dt;if(v.failT<=0)startHeliCrash(v);return}
 cityAirDropTick(v,dt);
 if(v.dropSent===3&&v.dropAge>(v.lastDropAge||0)+4.6){
  const a=v.dropAge*.27,goal={x:v.dropCenter.x+Math.cos(a)*10,z:v.dropCenter.z+Math.sin(a)*10},dx=goal.x-v.x,dz=goal.z-v.z,l=Math.hypot(dx,dz)||1,m=Math.min(l,dt*4.8);
  v.x+=dx/l*m;v.z+=dz/l*m;v.y=12.8+Math.sin(a*1.5)*.7;v.yaw=Math.atan2(player.x-v.x,player.z-v.z);
  v.cooldown-=dt;if(cityPlayerStreet()&&v.cooldown<=0&&dist(v,player)<32){const o=V(v.x,v.y+1.1,v.z),target=V(player.x,player.y+playerAimHeight(),player.z),d=unit(sub(target,o)),l=len(sub(target,o));v.cooldown=2.1;if(lineClear(o,target)){const limit=worldRay(o,d,l+.15);addTrace(o,add(o,mul(d,limit)),'#b5d9ff',.14,1.6);if(bodyRay(o,d,player,limit,true)<limit)hurt(18*diffSpec().damage,v,true);enemyGunfire(v,'heavy')}}
 }
};
cityReinforcementTick=function(j,dt){
 if(!j||j.intro)return;cityGroundWave(j,dt);if(!j.mayorSpoken||j.step<1)return;
 if(cityPlayerStreet()){
  if((j.cityAirCount||0)<4&&matchElapsed>=(j.cityAirNext||0)&&!junglePatrols.some(v=>v.cityAir&&!v.destroyed&&v.dropSent<3))cityAirStart(j);
  if(!j.cityBus&&j.cityAirCount>=1&&matchElapsed>=(j.cityAirNext||0)-4)cityBusStart(j);
 }
 cityBusTick(j,dt);
};
cityAirTransportLost=function(v){if(!v.cityAir||v.cityLossHandled)return;v.cityLossHandled=true;const aboard=3-v.dropSent,lost=Math.min(2,aboard);v.dropSent=3;v.passengerLosses=lost;if(aboard>0)bbCityDropProgress=bbAirProgress();if(!jobRun||aboard<=lost)return;
 jobRun.groundQueue=jobRun.groundQueue||[];for(let i=0;i<aboard-lost;i++)jobRun.groundQueue.unshift({id:5850+(v.id-5800)*4+(3-aboard)+lost+i});};
startHeliCrash=function(v,force){if(v.destroyed)return;if(v.cityAir)cityAirTransportLost(v);if(v.airdropTransport&&!v.cityAir)while(v.dropSent<3)jungleAirRelease(v);ejectHeliPilot(v);v.hits=30;v.hp=0;v.destroyed=true;v.failT=0;v.cooldown=999;creditCoins(550,'fight');save();const kind=force||(Math.random()<.5?'explode':'spin');if(kind==='explode'){v.crash={stage:'gone',t:0};heliExplosion(v,true);announce(v.name+' DESTROYED · +£550')}else{v.crash={stage:'falling',t:0,fallTime:clamp(v.y/4.0,1.5,3.5),startY:v.y,startX:v.x,startZ:v.z,ground:null};const q=heliLanding(v);v.crash.ground=q;announce('HELICOPTER GOING DOWN · +£550')}};
const bbAirBlockedPrior=jungleAirBlocked;
jungleAirBlocked=function(){
 if(match==='extraction'&&extractionRun&&(extractionRun.extractionAuthorised||['flight','cockpit','evacuated'].includes(extractionRun.step)))return false;
 return bbAirBlockedPrior();
};
const bbAirFinishPrior=finishMission;
finishMission=function(win,message){bbAirFinishing=true;try{return bbAirFinishPrior(win,message)}finally{bbAirFinishing=false}};


/* Real-time bare-knuckle champion bout, isolated from campaign simulation. */
let bbBout=null;
const bbBoutCss=document.createElement('style');
bbBoutCss.textContent='#bb-case.bb-bout-active article{width:min(94vw,780px);padding:12px;max-height:96dvh}#bb-case.bb-bout-active h2{font-size:clamp(17px,3vw,24px);margin:0 0 4px}#bb-case.bb-bout-active .bb-status,#bb-case.bb-bout-active .bb-question{margin:3px 0;font-size:13px}#bb-case .bb-bout-canvas{display:block;width:100%;height:auto;max-height:43dvh;object-fit:contain;background:#253c2a;border:1px solid #7c9b84;border-radius:9px;touch-action:none;cursor:crosshair}#bb-case .bb-bout-bars{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:7px 0;font-size:12px;font-weight:800}#bb-case .bb-bout-bar{height:9px;background:#101a22;border-radius:4px;overflow:hidden;border:1px solid #5b7975}#bb-case .bb-bout-bar i{display:block;height:100%;width:100%;background:#63dac1;transition:width .09s linear}#bb-case .bb-bout-controls{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin-top:7px}#bb-case .bb-bout-controls button{width:100%;min-width:0;margin:0;padding:9px 4px;text-align:center;font-size:clamp(10px,2.4vw,15px);touch-action:none;user-select:none}#bb-case .bb-bout-controls button[data-action=punch]{background:#bd702d;color:#fff}#bb-case .bb-bout-controls button[data-action=guard]{background:#375669}#bb-case .bb-bout-controls button.active{background:#4a998c}#bb-case .bb-bout-controls button[data-action=back],#bb-case .bb-bout-controls button[data-action=left],#bb-case .bb-bout-controls button[data-action=right],#bb-case .bb-bout-controls button[data-action=forward]{background:#344b59}#bb-case .bb-bout-note{margin:3px 0;color:#ffe4a7;font-weight:800;text-align:center;font-size:13px}#bb-case.bb-bout-active .bb-feedback{margin:2px 0}@media(max-height:440px){#bb-case.bb-bout-active article{padding:7px}#bb-case .bb-bout-canvas{max-height:36dvh}#bb-case .bb-bout-controls button{padding:5px 2px}}';
document.head.append(bbBoutCss);
const bbPunches={jab:{damage:12,cost:9,cd:.38,range:1.98,side:-1},cross:{damage:21,cost:17,cd:.68,range:1.88,side:1},leftHook:{damage:18,cost:14,cd:.56,range:1.72,side:-1},rightHook:{damage:18,cost:14,cd:.56,range:1.72,side:1}};
function bbBoutGuard(b){return b.guardHeld||b.keys.has('shift')||b.keys.has('r')||b.padGuard}
function bbBoutPunch(b,kind='jab'){
 if(!b||b!==bbBout||b.done||b.cd>0||bbBoutGuard(b))return false;
 const m=bbPunches[kind];if(!m||b.stamina<m.cost){b.note='Recover your stamina';return false}
 b.stamina-=m.cost;b.cd=m.cd;b.punchT=.46;b.strikeSide=kind==='jab'?(b.strikeSide===-1?1:-1):m.side;b.kind=kind;
 const distance=Math.hypot(b.gap,b.offset);
 if(distance>m.range||Math.abs(b.offset)>.9){b.note='Move closer · punch missed';sound(140,'triangle',.075,.02);return false}
 const counter=b.counter>0||b.wind>0,guarding=b.foeGuard&&!counter,damage=m.damage*(guarding?.27:counter?1.34:1);
 b.foe=Math.max(0,b.foe-damage);b.foeHit=.23;b.counter=0;b.note=guarding?'Champion blocked':counter?'COUNTER HIT!':'Clean punch!';
 sound(guarding?135:95,'triangle',.09,.04);
 if(b.foe<=0)bbBoutFinish(b,true);
 return true;
}
function bbBoutFinish(b,won){
 if(b!==bbBout||b.done)return;b.done=true;bbBout=null;modal.classList.remove('bb-bout-active');
 const r=b.run;if(extractionRun!==r||mode!=='play'){dismiss();return}
 r.bbTribePenalty=!won;r.ceremonyRefused=false;r.step='escort';r.rested=false;r.rescueZone.done=true;player.inv=Math.max(player.inv,6);
 screen(won?'BOUT WON':'BOUT LOST','FOREST GUARDIANS',won?'The champion respects your choice. Continue the evacuation.':'Because you lost - you are forced to give 50% of your campaign profits to the tribe.');
 button('CONTINUE CAMPAIGN ▶',()=>{dismiss();refreshMissionGuide();objectiveNavHUD();updateHUD()});
}
function bbBoutStep(b,dt){
 if(b.done||b!==bbBout)return;
 b.elapsed+=dt;b.cd=Math.max(0,b.cd-dt);b.punchT=Math.max(0,b.punchT-dt);b.foePunch=Math.max(0,b.foePunch-dt);b.foeHit=Math.max(0,b.foeHit-dt);b.playerHit=Math.max(0,b.playerHit-dt);b.counter=Math.max(0,b.counter-dt);
 const k=b.keys,guard=bbBoutGuard(b),speed=guard?1.13:2.15,forward=Number(k.has('w')||k.has('arrowup')||b.held.has('forward'))-Number(k.has('s')||k.has('arrowdown')||b.held.has('back')),side=Number(k.has('d')||k.has('arrowright')||b.held.has('right'))-Number(k.has('a')||k.has('arrowleft')||b.held.has('left'));
 b.gap=clamp(b.gap-(forward+(b.padY||0))*speed*dt,1.18,3.65);b.offset=clamp(b.offset-(side+(b.padX||0))*speed*dt,-1.65,1.65);
 b.stamina=clamp(b.stamina+dt*(b.cd>0?5:guard?10:20),0,100);
 b.foeCD=Math.max(0,b.foeCD-dt);
 if(b.wind>0){
  b.wind=Math.max(0,b.wind-dt);
  if(!b.wind){b.foePunch=.46;b.foeCD=b.heavy?1.1:.8;const near=Math.hypot(b.gap,b.offset)<1.84&&Math.abs(b.offset)<.85;
   if(near){const blocked=guard&&b.stamina>3,dmg=(b.heavy?18:11)*(blocked?.22:1);b.hp=Math.max(0,b.hp-dmg);b.playerHit=.22;b.note=blocked?'GOOD BLOCK · COUNTER!':'Champion landed a punch';if(blocked){b.stamina=Math.max(0,b.stamina-7);b.counter=1.3}sound(blocked?150:83,'triangle',.09,.04)}
   else{b.counter=1.3;b.note='NICE DODGE · COUNTER NOW!'}
  }
 }else{
  b.foeGuard=b.foeCD>.21&&Math.sin(b.elapsed*3.9)>.44;
  if(b.foeHit<=0){b.gap=Math.max(1.36,b.gap-dt*(b.foeGuard?.85:1.35));b.offset+=(0-b.offset)*Math.min(1,dt*.95)}
  if(b.foeCD<=0&&Math.hypot(b.gap,b.offset)<2.02){b.heavy=Math.random()<.32;b.wind=b.heavy?.72:.48;b.foeGuard=false;b.foeSide=-b.foeSide;b.note='CHAMPION WIND-UP · GUARD OR MOVE!';sound(220,'sine',.055,.02)}
 }
 if(b.hp<=0||b.elapsed>=60)bbBoutFinish(b,b.hp>0&&b.hp>b.foe);
}
function bbBoutDraw(b){
 const cv=b.canvas,ctx=cv.getContext('2d');if(!ctx)return;
 const old={W,H,soft,vertices};
 try{
  W=cv.width;H=cv.height;soft=ctx;vertices=[];
  if(b.backdrop)ctx.drawImage(b.backdrop,0,0,W,H);
  else {const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#9ac4ca');g.addColorStop(.50,'#739c64');g.addColorStop(.51,'#8a794e');g.addColorStop(1,'#c2a473');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);for(let i=0;i<13;i++){const x=i*66-20,y=65+Math.sin(i*2.2)*30;ctx.fillStyle='#574733';ctx.fillRect(x,y,16,150);ctx.fillStyle=i%2?'#416b3f':'#517e43';ctx.fillRect(x-30,y-25,80,55)}}
  const c=makeCamera(V(0,1.47,0),0,-.06),actor={x:b.offset,y:0,z:b.gap,yaw:Math.PI+Math.atan2(b.offset,b.gap),scale:1.10,brawlPose:true,strikeKind:b.heavy?'upper':'punch',strikeSide:b.foeSide,strikeT:b.foePunch,lobbyPortrait:true,moving:false,poseHeight:b.foeHit>0?.97:1};
  const foot=project(V(actor.x,.03,actor.z),c);if(foot){ctx.fillStyle='#24201965';ctx.beginPath();ctx.ellipse(foot.x,foot.y,55*foot.scale/145,13*foot.scale/145,0,0,Math.PI*2);ctx.fill()}
  const skin=b.foeHit>0?'#bf8069':'#a87a55';
  humanModel(actor,{color:'#846c4c',secondary:'#5c4936',body:{fashion:11,build:1,legwear:1,footwear:4},appearance:{skinColor:skin,hair:'#332c25',hairStyle:4,eyeStyle:2,mouthStyle:b.wind>0?4:1},barefoot:true,shirtless:true,stripes:0},0,false);
  softDraw([new Float32Array(vertices)],c,'#69866b',false);
  // Original bare-fist first-person geometry, using the same renderer as boxing.
  vertices=[];const guard=bbBoutGuard(b);
  for(const k of [-1,1]){
   const strike=k===b.strikeSide&&b.punchT>0?Math.sin(Math.PI*(1-b.punchT/.46)):0,hook=b.kind?.endsWith('Hook'),x=k*(guard?.25:.40)-(hook?k*.15*strike:0),y=-.42+(guard?.23:0)+.08*strike,z=.91+.64*strike;
   roundSegment(V(k*.47,-.76,.28),V(x,y-.07,z-.13),.11,.10,b.skin,6);
   box(x,y-.10,z,.23,.24,.29,b.skin,hook?-k*.42:0);
   box(x-k*.09,y-.065,z+.08,.075,.16,.16,b.skin);
  }
  softDraw([new Float32Array(vertices)],makeCamera(V(0,0,0),0,0),'#69866b',false);
  if(b.playerHit>0){ctx.fillStyle='rgba(168,46,33,'+(b.playerHit*.45)+')';ctx.fillRect(0,0,W,H)}
  if(b.wind>0){ctx.strokeStyle='#ffc16a';ctx.lineWidth=4;ctx.strokeRect(3,3,W-6,H-6)}
 }finally{({W,H,soft,vertices}=old)}
}
function bbBoutUI(b){
 const pct=v=>Math.round(v)+'%';b.heroBar.style.width=pct(b.hp);b.foeBar.style.width=pct(b.foe);b.staminaBar.style.width=pct(b.stamina);
 b.heroText.textContent='YOU · '+Math.ceil(b.hp)+' HP';b.foeText.textContent='CHAMPION · '+Math.ceil(b.foe)+' HP';
 b.noteEl.textContent=b.note||'Click / tap to punch';status.textContent='BARE KNUCKLE · '+Math.max(0,Math.ceil(60-b.elapsed))+'s · STAMINA '+Math.round(b.stamina)+'%';
}
function bbBoutFrame(t){
 const b=bbBout;if(!b)return;
 if(mode!=='play'||extractionRun!==b.run||modal.hidden){bbBout=null;modal.classList.remove('bb-bout-active');return}
 const dt=b.last?Math.min(.06,(t-b.last)/1000):0;b.last=t;
 const pad=typeof navigator.getGamepads==='function'?Array.from(navigator.getGamepads()).find(Boolean):null;
 b.padX=pad&&Math.abs(pad.axes[0])>.18?pad.axes[0]:0;b.padY=pad&&Math.abs(pad.axes[1])>.18?-pad.axes[1]:0;b.padGuard=!!pad&&(pad.buttons[4]?.pressed||pad.buttons[5]?.pressed||pad.buttons[6]?.pressed);
 if(pad?.buttons[0]?.pressed)bbBoutPunch(b,'jab');else if(pad?.buttons[1]?.pressed)bbBoutPunch(b,'cross');
 bbBoutStep(b,dt);if(bbBout!==b)return;
 if(!b.lastDraw||t-b.lastDraw>=40){b.lastDraw=t;bbBoutDraw(b);bbBoutUI(b)}
 requestAnimationFrame(bbBoutFrame);
}
function bbBoutOpen(r,backdrop){
 tribeModalReset();squadBriefingReset();
 screen('FOREST GUARDIANS · CHAMPION BOUT','BARE KNUCKLE · 60s','Click or tap to punch. W/S move, A/D dodge, hold R or Shift to guard. Space is a power punch.');
 modal.classList.add('bb-bout-active');
 options.innerHTML='<div class="bb-bout-bars"><div><span data-b="hero">YOU</span><div class="bb-bout-bar"><i data-b="heroBar"></i></div></div><div><span data-b="foe">CHAMPION</span><div class="bb-bout-bar"><i data-b="foeBar" style="background:#e58a65"></i></div></div><div style="grid-column:1/-1"><div class="bb-bout-bar"><i data-b="stamina" style="background:#edc66a"></i></div></div></div><canvas class="bb-bout-canvas" width="720" height="360" aria-label="Real-time bare-knuckle boxing against the tribal champion"></canvas><div class="bb-bout-note" aria-live="polite"></div><div class="bb-bout-controls"><button type="button" data-action="back">↙ BACK</button><button type="button" data-action="forward">↑ FORWARD</button><button type="button" data-action="left">← DODGE</button><button type="button" data-action="right">DODGE →</button><button type="button" data-action="guard">HOLD GUARD</button><button type="button" data-action="punch">PUNCH</button><button type="button" data-action="cross">POWER PUNCH</button><button type="button" data-action="hook">HOOK</button></div>';
 const b=bbBout={run:r,backdrop,canvas:options.querySelector('canvas'),heroBar:options.querySelector('[data-b=heroBar]'),foeBar:options.querySelector('[data-b=foeBar]'),staminaBar:options.querySelector('[data-b=stamina]'),heroText:options.querySelector('[data-b=hero]'),foeText:options.querySelector('[data-b=foe]'),noteEl:options.querySelector('.bb-bout-note'),hp:100,foe:100,stamina:100,elapsed:0,cd:0,punchT:0,foePunch:0,foeHit:0,playerHit:0,counter:0,wind:0,foeCD:.9,foeGuard:false,foeSide:1,strikeSide:1,gap:1.75,offset:0,keys:new Set(),held:new Set(),guardHeld:false,skin:lobbyAppearance().skinColor||'#c99a78',note:'FIGHT!'};
 b.canvas.addEventListener('pointerdown',ev=>{ev.preventDefault();bbBoutPunch(b,'jab')});
 b.canvas.addEventListener('contextmenu',ev=>ev.preventDefault());
 for(const btn of options.querySelectorAll('[data-action]')){
  const action=btn.dataset.action;
  if(['punch','cross','hook'].includes(action)){btn.addEventListener('click',()=>bbBoutPunch(b,action==='punch'?'jab':action==='cross'?'cross':'leftHook'));continue}
  const up=()=>{if(action==='guard')b.guardHeld=false;else b.held.delete(action);btn.classList.remove('active')};
  btn.addEventListener('pointerdown',ev=>{ev.preventDefault();btn.setPointerCapture?.(ev.pointerId);if(action==='guard')b.guardHeld=true;else b.held.add(action);btn.classList.add('active')});
  btn.addEventListener('pointerup',up);btn.addEventListener('pointercancel',up);btn.addEventListener('lostpointercapture',up);
 }
 bbBoutUI(b);requestAnimationFrame(bbBoutFrame);
}
const bbBoutChoicePrior=tribeChoice;
tribeChoice=function(i){const m=tribeModal;if(m?.kind==='talk'&&m.q===2&&i===1)return bbBoutOpen(extractionRun,m.backdrop);return bbBoutChoicePrior(i)};
window.addEventListener('keydown',ev=>{
 const b=bbBout;if(!b)return;const key=ev.key.toLowerCase();if(!['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift','r','f',' ','q','e','enter'].includes(key))return;
 ev.preventDefault();ev.stopImmediatePropagation();b.keys.add(key);
 if(key==='f'||key==='enter')bbBoutPunch(b,'jab');else if(key===' ')bbBoutPunch(b,'cross');else if(key==='q')bbBoutPunch(b,'leftHook');else if(key==='e')bbBoutPunch(b,'rightHook');
},true);
window.addEventListener('keyup',ev=>{if(bbBout){bbBout.keys.delete(ev.key.toLowerCase());ev.preventDefault();ev.stopImmediatePropagation()}},true);
window.addEventListener('blur',()=>{if(bbBout){bbBout.keys.clear();bbBout.held.clear();bbBout.guardHeld=false}});


/* v18: Forest Guardians Chinook evacuation and short first-aid practices. */
const bbTribeStart18=tribeStart;
tribeStart=function(...args){
 const result=bbTribeStart18(...args),r=extractionRun;
 if(r?.variant==='forest'&&r.tribe.length>6){
  r.tribe=r.tribe.slice(0,6);
  r.tribe.forEach((p,i)=>{const a=i*Math.PI/3;p.x=TRIBE_VILLAGE.x+Math.sin(a)*4.1;p.z=TRIBE_VILLAGE.z+Math.cos(a)*4.1;p.yaw=a+Math.PI;p.teamIndex=i});
  r.person=r.tribe[0];extractionHUD();
 }
 return result;
};
const bbTribeLayout18=tribeBuildLayout;
tribeBuildLayout=function(...args){
 const result=bbTribeLayout18(...args);
 // Keep the new craft boardable from the canyon-facing side, without invisible plane walls.
 for(const arr of [storyBlocks,jungleBlocks,hqBlocks])for(let i=arr.length-1;i>=0;i--)if(arr[i][6]==='hqPlaneCollider')arr.splice(i,1);
 return result;
};
const bbDrawTribe18=tribeWorldDetails;
tribeWorldDetails=function(...args){
 const origLocal=local,origBox=box,origin=TRIBE_PLANE_ORIGIN;
 local=function(a,...rest){if(a&&a.x===origin.x&&a.z===origin.z)return;return origLocal(a,...rest)};
 box=function(x,y,z,...rest){if(Math.abs(x-origin.x+1.58)<.001&&Math.abs(z-origin.z+3)<.001&&Math.abs(y-2.69)<.001)return;return origBox(x,y,z,...rest)};
 try{bbDrawTribe18(...args)}finally{local=origLocal;box=origBox}
 const sc=1.8;
 // Same tandem-rotor mesh as the stealable Chinook, scaled as one complete aircraft.
 local=function(a,...rest){return origLocal({...a,x:origin.x+(a.x-origin.x)*sc,z:origin.z+(a.z-origin.z)*sc,scale:sc},...rest)};
 try{heliModel({...origin,yaw:0,tandem:true},matchElapsed*.18)}finally{local=origLocal}
 origBox(origin.x-3.5,.02,origin.z-3,2.6,.12,2.8,'#919e8c');
 origBox(origin.x-2.7,.08,origin.z-3,.16,.12,2.8,'#f2d687');
};
tribePlaneEntry=function(p=player){
 if(!p||capturedHeli()||playerChute||p.y>1.9)return false;
 const dx=p.x-TRIBE_PLANE_ORIGIN.x,dz=p.z-TRIBE_PLANE_ORIGIN.z;
 return (Math.abs(dx)<2.65&&Math.abs(dz)<6.6)||(dx>=-4.5&&dx< -2.65&&Math.abs(dz+3)<1.5);
};
const bbTribeTarget18=tribeTarget;
tribeTarget=function(r){const t=bbTribeTarget18(r);if(t&&['escort','planeDoor'].includes(r.step))return {...t,p:r.step==='planeDoor'?{x:TRIBE_PLANE_ORIGIN.x-3.5,z:TRIBE_PLANE_ORIGIN.z-3,y:0}:t.p,name:r.step==='planeDoor'?'CHINOOK · BOARD HERE':'CHINOOK GUNSHIP · BOARD COMMUNITY'};return t};
const bbTribeGuide18=tribeGuide;
tribeGuide=function(r){const v=bbTribeGuide18(r);if(!v)return v;return v.map(s=>typeof s==='string'?s.replace(/aircraft/gi,'Chinook').replace(/open side door/gi,'side boarding marker'):s)};
const bbFlightOpen18=tribeFlightOpen;
tribeFlightOpen=function(r){
 if(tribeModal)return;
 bbFlightOpen18(r);
 const m=tribeModal;if(m?.kind!=='flight')return;
 m.bbChinook=true;m.missiles=2;m.throttle=.65;m.bbLandingFees=0;
 tribeRender();
};
const bbTribeRender18=tribeRender;
tribeRender=function(...args){
 bbTribeRender18(...args);const m=tribeModal;
 if(m?.kind!=='flight'||!m.bbChinook)return;
 $('tribeHeading').textContent='PILOT THE CHINOOK GUNSHIP';
 $('tribeCopy').textContent='W/S or left stick: speed · A/D: steer · Q / Circle: descend · E: climb · Triangle: slow down · Space / Cross: fire. Two heat-seekers, then minigun. Land on the strip at speed 35 or less.';
 $('tribeFlight-descend').textContent='▼ DESCEND';
 $('tribeFlight-slower').textContent='− SLOW DOWN';
 $('tribeFlight-faster').textContent='+ SPEED UP';
};
const bbFlightKey18=tribeFlightControl;
tribeFlightControl=function(key){
 const m=tribeModal;if(m?.kind!=='flight'||!m.bbChinook)return bbFlightKey18(key);
 if(['boarding','takeoff'].includes(m.stage))return;
 if(key==='fire'){pilotFire(m);return}
 if(key==='autoland'){if(m.stage==='approach'&&m.combatCleared)m.autoLand=!m.autoLand;return}
 m.autoLand=false;
 switch(key){
  case 'climb':m.altTarget=Math.min(180,m.altTarget+30);break;
  case 'descend':m.altTarget=Math.max(m.stage==='combat'?45:0,m.altTarget-30);break;
  case 'left':m.heading=Math.max(-48,m.heading-9);break;
  case 'right':m.heading=Math.min(48,m.heading+9);break;
  case 'faster':m.throttle=Math.min(1,m.throttle+.14);break;
  case 'slower':m.throttle=Math.max(.12,m.throttle-.14);break;
 }
};
window.addEventListener('keydown',ev=>{
 if(!tribeModal?.bbChinook||tribeModal.bbFps)return;
 const key={w:'faster',s:'slower',q:'descend',e:'climb'}[ev.key.toLowerCase()];
 if(!key)return;ev.preventDefault();ev.stopImmediatePropagation();if(!ev.repeat)tribeFlightControl(key);
},true);
const bbReadPad18=readPad;
readPad=function(g){
 const s=bbReadPad18(g),m=tribeModal;if(!s||!m?.bbChinook)return s;
 const b=s.buttons;
 // Normalised PS4 Circle -> descend, Triangle -> slow down.
 b[13]=b[13]||b[1];b[4]=b[4]||b[3];b[1]=false;b[3]=false;
 if(Math.abs(s.y)>.35&&performance.now()>(m.bbNextSpeedStick||0)){
  tribeFlightControl(s.y<0?'faster':'slower');m.bbNextSpeedStick=performance.now()+300;
 }
 s.y=0;return s;
};
const bbPilotFire18=pilotFire;
pilotFire=function(m){
 if(!m?.bbChinook)return bbPilotFire18(m);
 if(m.stage!=='combat'||(m.shotCooldown||0)>0)return;
 if(m.missiles<=0){bbPilotFire18(m);m.shotCooldown=.13;gunSound(item(guns,'academy_rotary'));return}
 const target=m.enemies.filter(e=>e.hp>0&&e!==m.bbMissile?.target).map(e=>({e,p:pilotEnemyPose(m,e)})).sort((a,b)=>Math.hypot(a.p.x-480,a.p.y-177)-Math.hypot(b.p.x-480,b.p.y-177))[0];
 if(!target)return;
 m.missiles--;m.shotCooldown=.85;m.bbMissile={target:target.e,t:0};m.targetNotice=m.missiles?'HEAT-SEEKER LAUNCHED':'LAST HEAT-SEEKER · MINIGUN READY';
 gunSound(item(guns,'academy_bazooka'));
};
const bbPilotCombat18=pilotCombatTick;
pilotCombatTick=function(m,dt){
 if(m.bbMissile){const a=m.bbMissile;a.t+=dt;if(a.t>=.60){if(a.target.hp>0){a.target.hp=0;a.target.hitT=.24;a.target.downT=1.8;creditCoins(250,'mission');if(!sampleSound('explosion',.30,1.02))sound(63,'triangle',.35,.04)}m.bbMissile=null;m.targetNotice=m.missiles?'INTERCEPTOR DOWN · HEAT-SEEKER READY':'INTERCEPTOR DOWN · MINIGUN ACTIVE'}}
 return bbPilotCombat18(m,dt);
};
const bbAirframe18=pilotAirframe;
let bbChinookSprite=null,bbChinookFrame=-1;
pilotAirframe=function(g,cx,cy,s,bank=0,color,enemy=false,gear=false,t=0){
 if(enemy||!tribeModal?.bbChinook)return bbAirframe18(g,cx,cy,s,bank,color,enemy,gear,t);
 const frame=Math.floor(t*15);
 if(!bbChinookSprite||frame!==bbChinookFrame){
  const cv=bbChinookSprite||document.createElement('canvas');cv.width=460;cv.height=270;const ctx=cv.getContext('2d');
  if(!ctx)return bbAirframe18(g,cx,cy,s,bank,color,enemy,gear,t);
  const old={W,H,soft,vertices};try{
   W=cv.width;H=cv.height;soft=ctx;vertices=[];
   const cam=makeCamera(V(9,6,-13),Math.atan2(-9,13),-.29);cam.sx*=1.75;cam.sy*=1.75;
   heliModel({x:0,y:0,z:0,yaw:0,tandem:true},t);
   softDraw([new Float32Array(vertices)],cam,'#172d32',false);
   bbChinookSprite=cv;bbChinookFrame=frame;
  }finally{({W,H,soft,vertices}=old)}
 }
 g.save();g.translate(cx,cy);g.rotate(bank);g.drawImage(bbChinookSprite,-205*s,-155*s,410*s,240*s);g.restore();
};
const bbPilotScene18=pilotScene;
pilotScene=function(g,m,w,h){
 bbPilotScene18(g,m,w,h);if(!m.bbChinook)return;
 if(m.bbMissile){
  const a=m.bbMissile,p=pilotEnemyPose(m,a.target),u=Math.min(1,a.t/.60),x=w*.5+(p.x-w*.5)*u,y=h*.53+(p.y-h*.53)*u;
  g.strokeStyle='#fff3b4';g.lineWidth=5;g.beginPath();g.moveTo(x-(p.x-w*.5)*.12,y-(p.y-h*.53)*.12);g.lineTo(x,y);g.stroke();
  g.fillStyle='#ffca4f';g.beginPath();g.arc(x,y,5,0,Math.PI*2);g.fill();
 }
 g.save();g.fillStyle='#11232ce8';g.fillRect(0,h-21,w,21);g.fillStyle='#ffe2a0';g.textAlign='center';g.font='bold 15px system-ui';
 g.fillText(m.stage==='takeoff'?'VERTICAL TAKE-OFF · CHINOOK':m.stage==='combat'?(m.missiles?'HEAT-SEEKERS '+m.missiles+'/2':'MINIGUN ACTIVE')+' · HULL '+m.hull+'%':m.stage==='approach'?'LAND ON STRIP · SPEED 35 OR LESS':m.stage==='boarding'?'ALL ABOARD · CHINOOK GUNSHIP':'FLY THROUGH THE GREEN VALLEY',w/2,h-6);g.restore();
};
function bbChinookFee(m,amount){
 m.bbLandingFees+=amount;coins-=amount;save();
 m.bbFeeT=5;m.bbFeeNotice=(amount===5000?'MISSED LANDING STRIP':'LANDED TOO FAST')+' · −£'+amount.toLocaleString('en-GB');
}
const bbFlightDraw18=tribeFlightDraw;
tribeFlightDraw=function(dt){
 const m=tribeModal,r=extractionRun;
 if(!m?.bbChinook||!r)return bbFlightDraw18(dt);
 dt=Math.min(.2,Math.max(0,dt));m.t+=dt;m.bbFeeT=Math.max(0,(m.bbFeeT||0)-dt);
 if(m.stage==='boarding'){
  m.boardingWait=Math.max(0,m.boardingWait-dt);r.boardingWait=m.boardingWait;
  if(m.boardingWait<=.00001){m.stage='takeoff';r.step='flight';m.altTarget=90;m.speed=0;dt=0}
 }
 if(m.stage==='takeoff'){
  m.alt=Math.min(45,m.alt+24*dt);
  if(m.alt>=45)m.stage='cruise';
 }else if(m.stage!=='boarding'){
  m.speed+=(m.throttle*100-m.speed)*Math.min(1,dt*2.1);
  if(m.autoLand){const desired=clamp(-m.x*.55,-28,28);m.heading+=clamp(desired-m.heading,-32*dt,32*dt);if(m.stage==='approach'){m.altTarget=m.remaining>76?20:0;m.throttle=.28}}
  const goal=m.stage==='approach'?m.altTarget:Math.max(45,m.altTarget);
  m.alt+=clamp(goal-m.alt,-30*dt,32*dt);
  const ang=m.heading*Math.PI/180;
  if(m.stage==='combat'){m.x=clamp(m.x+Math.sin(ang)*m.speed*dt*.13,-65,65);pilotCombatTick(m,dt)}
  else{
   m.x+=Math.sin(ang)*m.speed*dt*.44;m.remaining-=Math.cos(ang)*m.speed*dt;
   if(!m.combatCleared&&m.remaining<940)pilotEnemies(m);
   if(m.combatCleared&&m.remaining<350)m.stage='approach';
   if(m.stage==='approach'&&m.remaining>=0&&m.remaining<=80&&m.alt<=6&&Math.abs(m.x)<45&&Math.abs(m.heading)<20){
    if(m.speed>35)bbChinookFee(m,2000);
    r.flightLanded=true;r.step='evacuated';r.bbLandingFees=m.bbLandingFees;
    const fees=m.bbLandingFees;tribeModalReset();paused=false;clearInput();
    if(fees)announce('LANDING FEES · −£'+fees.toLocaleString('en-GB'));
    const done=completed=>{if(completed&&!r.bleedingReward){r.bleedingReward=true;creditCoins(10000,'mission');save()}finishMission(true,'FOREST COMMUNITY EVACUATED · CHINOOK LANDED'+(fees?' · LANDING FEES −£'+fees.toLocaleString('en-GB'):' SAFELY')+(r.bleedingReward?' · FIRST AID +£10,000':''))};
    if(!firstAidOpen('bleeding',r,done))done(false);return;
   }
   if(m.remaining<0){
    bbChinookFee(m,5000);m.remaining=350;m.stage='approach';m.altTarget=45;m.alt=Math.max(38,m.alt);m.x=clamp(m.x,-90,90);m.autoLand=false;m.targetNotice='GO AROUND · ALIGN, DESCEND AND SLOW DOWN';
   }
  }
 }
 m.bank=(m.bank||0)+(clamp(m.heading*.006,-.29,.29)-(m.bank||0))*Math.min(1,dt*5);
 const cv=$('tribeScene'),g=cv.getContext('2d');if(g)pilotScene(g,m,cv.width||960,cv.height||480);
 $('tribeTime').textContent=m.stage==='boarding'?'TAKE-OFF IN '+Math.ceil(m.boardingWait)+'s':m.stage==='takeoff'?'VERTICAL TAKE-OFF · '+Math.round(m.alt)+' m':m.stage==='combat'?'AIR COMBAT · '+m.enemies.filter(e=>e.hp>0).length+' REMAIN':m.stage.toUpperCase()+' · '+Math.max(0,Math.round(m.remaining))+' m';
 const auto=$('tribeFlight-autoland');auto.hidden=m.stage!=='approach'||!m.combatCleared;auto.textContent=m.autoLand?'AUTO LAND ACTIVE · TAP TO CANCEL':'AUTO LAND · OPTIONAL ASSIST';
 const fireButton=$('tribeFlight-fire');fireButton.disabled=m.stage!=='combat';fireButton.textContent=m.stage==='combat'?(m.missiles?'FIRE HEAT-SEEKER · '+m.missiles+' LEFT':'FIRE MINIGUN · SPACE / CROSS'):'WEAPONS · STANDBY';
 $('tribeFeedback').textContent=m.bbFeeT>0?m.bbFeeNotice+' · Go around and try again.':m.stage==='boarding'?'Community safely aboard. Lift-off in two seconds.':m.stage==='takeoff'?'Climbing vertically above the trees.':m.stage==='combat'?(m.attack?'INCOMING FIRE! Steer or change altitude.':m.targetNotice||(m.missiles?'Heat-seekers lock on automatically.':'Aim the reticle and hold FIRE.')):m.stage==='cruise'?(m.combatCleared?'Airspace clear. Prepare to land.':'Fly towards the landing strip.'):(m.autoLand?'Landing assist: align, descend and slow.':'Touch down within the strip at speed 35 or less. Overshoot −£5,000; fast landing −£2,000.');
};
for(const kind of ['cpr','bleeding'])if(FIRST_AID_STEPS[kind]?.length>2)FIRST_AID_STEPS[kind].splice(2);
const bbFirstNext18=firstAidNext;
firstAidNext=function(){
 const m=firstAidModal;
 if(m&&['cpr','bleeding'].includes(m.kind)&&m.index+1>=FIRST_AID_STEPS[m.kind].length){firstAidFinish(true);return}
 return bbFirstNext18();
};
const bbFirstRender18=firstAidRender;
firstAidRender=function(...args){bbFirstRender18(...args);if(firstAidModal?.kind==='cpr')$('firstAidTag').textContent='FIRST AID · CPR · '+(firstAidModal.index+1)+' / 2'};
const bbChinookCSS=document.createElement('style');
bbChinookCSS.textContent='#tribeFlightControls #tribeFlight-descend,#tribeFlightControls #tribeFlight-slower{background:#164b60;color:#f1ffff;border-color:#7bd4e4;min-height:44px;font-weight:900;touch-action:manipulation} @media(max-width:850px){#tribeFlightControls #tribeFlight-descend,#tribeFlightControls #tribeFlight-slower{min-height:48px;font-size:clamp(11px,2.5vw,15px)}}';
document.head.appendChild(bbChinookCSS);


/* Preserve the original maximum survivor reward with the smaller group. */
const bbExtractionBonus18=extractionBonus;
extractionBonus=function(r=extractionRun){
 if(r?.variant==='forest'&&!r.evacReport&&r.tribe?.length===6)return (r.boarded||0)*900;
 return bbExtractionBonus18(r);
};
const bbTribeHUD18=tribeHUD;
tribeHUD=function(r){bbTribeHUD18(r);if(r.tribe?.length===6&&['escort','planeDoor'].includes(r.step))$('extractBonus').textContent='£'+(r.boarded||0)*900};
const bbSettle18=settleVictory;
settleVictory=function(...args){
 const result=bbSettle18(...args),fees=extractionRun?.variant==='forest'?extractionRun.bbLandingFees||0:0;
 if(fees){result.landingFees=fees;result.total-=fees;result.balance=coins}
 return result;
};
const bbVictory18=showVictory;
showVictory=function(r){bbVictory18(r);if(r.landingFees){const row=document.createElement('div'),amount=document.createElement('b'),label=document.createElement('span');amount.textContent='−£'+formatCoins(r.landingFees);label.textContent='Chinook landing penalties (already deducted)';row.append(amount,label);$('victoryBreakdown')?.append(row)}};


/* v19 — Gresford heritage defence: fictionalised village, original church & robot waves. */
const bbGresMap=arenas.length,bbGresLimit=106;
const bbGresTree={x:-36,z:-20,y:0},bbGresBells={x:-25.7,z:-40,y:0},bbGresStart={x:37,z:40,y:0};
const bbGresBlocks=[],bbGresHouses=[],bbGresRoads=[],bbGresPlants=[];
arenas.push({name:'Gresford · Heritage Defence',sky:'#83bce1',fog:'#b5cfca',floor:'#78a94f',wall:'#78946a',panel:'#b9a58c',accent:'#e9c76e',dark:'#53664e',blocks:bbGresBlocks});
function bbGresCollider(x,z,w,h,d,y=0,k='gresSolid'){const a=[x,z,w,h,d,y,k];bbGresBlocks.push(a);return a}
function bbGresRoad(x,z,X,Z,w){bbGresRoads.push({x,z,X,Z,w})}
bbGresRoad(-17,-65,48,64,6.4); // High Street, by the lake
bbGresRoad(-65,11,-2,-35,5.8); // School Hill
bbGresRoad(-59,-65,-65,11,5.4); // western village road
bbGresRoad(-2,-35,65,-54,5.0); // northern lane
bbGresRoad(12,-10,65,34,5.6); // eastern residential lane
bbGresRoad(26,14,61,-24,4.4);
function bbGresHouse(x,z,w,d,h,face,seed){
 bbGresHouses.push({x,z,w,d,h,face,seed});
 bbGresCollider(x,z,w,h,d);
 // Low detached garden wall with a clear pedestrian path.
 const r=face===0?1:-1,zz=z+r*(d/2+3);
 bbGresCollider(x-w/2+.75,zz,1.45,.68,.28);
 bbGresCollider(x+w/2-.75,zz,1.45,.68,.28);
}
[[ -16,13,5.2,7,4.5,0],[-10,23,5.7,7,4.7,0],[-4,33,5.5,7.5,4.3,0],[1,43,5.2,6,4.2,0],
 [5,-44,6,7,4.2,0],[14,-39,6,7,4.8,0],[23,-34,5.8,7,4.7,0],[31,-30,6.5,7,4.4,0],
 [17,-60,6,7,4.3,0],[28,-60,6.3,6,4.6,0],[41,-61,7,7,4.1,0],[53,-61,7,7,4.5,0],
 [45,-41,7,6.5,4.4,1],[56,-35,6,7,4.5,1],[58,-15,6,7,4.5,0],[48,-9,6,6,4.4,1],
 [57,10,6.4,7,4.5,0],[48,21,6,6,4.6,0],[59,45,7,7,4.2,1],[54,57,6,6,4.6,1],
 [-34,24,6,7,4,0],[-45,24,7,7,4,0],[-55,29,6,7,4.3,0],[-44,52,7,6,4.3,1],[-55,53,6,7,4.3,1]].forEach((a,i)=>bbGresHouse(...a,i));
// A stylised school footprint, not a reproduction of any real building plan.
bbGresCollider(-49,4,16,4,12);
// Church shell: original walk-in nave, side porch, altar and symbolic tower.
const bbGresChurch={x:-37,z:-40,w:27,d:13,h:7};
const bbGresStone='#b69b78',bbGresTrim='#dbc7a6';
function bbGresWall(x,z,w,h,d,y=0){return bbGresCollider(x,z,w,h,d,y,'gresChurch')}
// Original second arch entrance on the far side of the stylised church.
bbGresWall(-49.825,-46.5,1.35,7,.45);
bbGresWall(-35.475,-46.5,23.95,7,.45);
bbGresWall(-48.3,-46.5,1.7,4.25,.45,2.75);
bbGresWall(-49,-33.5,3,7,.45);
bbGresWall(-33.5,-33.5,21,7,.45);
bbGresWall(-50.5,-40,.45,7,13);
bbGresWall(-23.5,-40,.45,7,13);
bbGresWall(-45.5,-33.5,4,3.8,.45,3.2);
bbGresWall(-37,-40,27,.35,13,7);
bbGresWall(-54,-40,6.5,15,7);
bbGresWall(-48.4,-30.9,.45,3.6,5);
bbGresWall(-43.1,-30.9,.45,3.6,5);
bbGresWall(-45.8,-30.9,5.5,.3,5,3.6);
bbGresCollider(-36,-20,2.7,4,2.7);
bbGresCollider(-24.5,-40,1.35,1.18,6.45); // altar
for(let i=0;i<5;i++)for(const side of [-1,1])bbGresCollider(-43+i*3,-40+side*3.65,.75,.8,2.6);
for(const X of [-46,-39.5,-33,-27.5])for(const s of [-1,1])bbGresCollider(X,-40+s*2.2,.48,5.4,.48);
// Symbolic lake with an irregular shoreline. Low invisible water collision keeps players on land.
for(let i=0;i<11;i++){const z=35+i*2.6,x=17+(i-5)*.38,w=24*Math.sqrt(Math.max(.08,1-((i-5)/5.6)**2));bbGresCollider(x,z,w,.8,2.65,0,'gresLake')}
for(const [x,z] of [[-61,-10],[-63,-22],[-61,-47],[-24,-59],[-17,-56],[0,50],[-7,57],[5,30],[32,60],[41,51],[44,36],[-37,16],[-26,39],[-55,44],[61,-4],[61,24],[40,-17],[3,-24],[27,-55],[-16,-12],[-11,-4],[-18,2],[-58,-28],[-32,-55],[-24,-21],[-52,-18]]){
 bbGresPlants.push({x,z});bbGresCollider(x,z,.62,2.4,.65);
}
// A fictional churchyard perimeter, inspired by the sandstone and ironwork reference.
const bbGresYard={L:-60.5,R:-20.5,F:-12.5,B:-54.5,front:-45.8,side:-50.0};
const bbGresYardEdges=[];
function bbGresYardEdge(x,z,X,Z){
 const dx=X-x,dz=Z-z,len=Math.hypot(dx,dz);if(len<.02)return;
 bbGresYardEdges.push({x,z,X,Z,len});
 bbGresCollider((x+X)/2,(z+Z)/2,Math.abs(dx)||.44,2.08,Math.abs(dz)||.44,0,'gresBoundary');
}
const bbGY=bbGresYard,bbGateHalf=1.65;
bbGresYardEdge(bbGY.L,bbGY.F,bbGY.front-bbGateHalf,bbGY.F);
bbGresYardEdge(bbGY.front+bbGateHalf,bbGY.F,bbGY.R,bbGY.F);
bbGresYardEdge(bbGY.L,bbGY.B,bbGY.R,bbGY.B);
bbGresYardEdge(bbGY.L,bbGY.B,bbGY.L,bbGY.F);
bbGresYardEdge(bbGY.R,bbGY.B,bbGY.R,bbGY.side-bbGateHalf);
bbGresYardEdge(bbGY.R,bbGY.side+bbGateHalf,bbGY.R,bbGY.F);
const bbGresYardTrees=[[-58.1,-50.6],[-54.8,-52.2],[-42.0,-52.2],[-31.4,-52.3],[-21.8,-43.3],[-22.7,-33],[-22.9,-15.2],[-55,-16.9],[-58.1,-23.5],[-26.8,-29.3],[-51.8,-34.6],[-43.5,-15.5]];
for(const [x,z] of bbGresYardTrees)bbGresCollider(x,z,.76,3,.76,0,'gresYardTree');
// Decorative grave markers in the fictional churchyard, kept away from paths and objectives.
const bbGresGraves=[];
for(let i=0;i<4;i++)for(let j=0;j<3;j++)bbGresGraves.push({x:-57.5+i*2.65,z:-31.3+j*2.55,kind:(i+j)%4});
for(let i=0;i<5;i++)for(let j=0;j<2;j++)bbGresGraves.push({x:-41.5+i*2.75,z:-29.5+j*2.55,kind:(i+2*j)%4});
for(let i=0;i<4;i++)bbGresGraves.push({x:-41.2+i*3.6,z:-47.95,kind:i%4});
for(let i=0;i<3;i++)bbGresGraves.push({x:-29.5+i*2.7,z:-16.8,kind:i%4});
for(const g of bbGresGraves)bbGresCollider(g.x,g.z,.66,.85,.23,0,'gresGrave');
function bbGresYardPath(x,z,X,Z,w=2.2){
 const len=Math.hypot(X-x,Z-z),a=Math.atan2(X-x,Z-z);
 box((x+X)/2,.09,(z+Z)/2,w+.12,.028,len+.18,'#b2aa95',a);
 box((x+X)/2,.12,(z+Z)/2,w,.023,len+.15,'#cfc4ad',a);
}
function bbGresRailLine(x,z,X,Z,base=true){
 const len=Math.hypot(X-x,Z-z),a=Math.atan2(X-x,Z-z),px=t=>x+(X-x)*t,pz=t=>z+(Z-z)*t;
 if(base){box(px(.5),0,pz(.5),.46,.63,len,'#77776c',a);box(px(.5),.61,pz(.5),.57,.13,len,'#a19b8d',a);
  const n=Math.ceil(len/.72);for(let i=0;i<n;i++){const t=(i+.5)/n;box(px(t),.08+(i%2)*.19,pz(t),.48,.19,len/n-.025,['#8f8a7d','#6f7067','#a39c8c','#807d70'][i%4],a)}
 }
 const y=base?.72:0, n=Math.ceil(len/.29);
 for(let i=0;i<=n;i++){const t=i/n,u=px(t),v=pz(t),post=i===0||i===n||i%12===0;
  box(u,y,v,post?.12:.050,post?1.42:1.27,post?.12:.05,'#22282a',a);
  box(u,y+(post?1.40:1.25),v,post?.15:.095,.10,post?.15:.095,'#31383a',a);
  box(u,y+(post?1.50:1.35),v,post?.085:.046,.10,post?.085:.046,'#1c2124',a);
 }
 for(const h of [.20,1.06])box(px(.5),y+h,pz(.5),.08,.07,len,'#303639',a);
}
function bbGresYardMesh(){
 for(const e of bbGresYardEdges)bbGresRailLine(e.x,e.z,e.X,e.Z);
 // Fixed-open double-leaf gates: ornamental iron leaves do not obstruct the player.
 const g=bbGresYard;
 for(const s of [-1,1]){
  const x=g.front+s*bbGateHalf,z=g.side+s*bbGateHalf;
  box(x,0,g.F,.40,2.24,.48,'#8f8776');box(x,2.24,g.F,.54,.13,.58,'#b5a78f');
  box(g.R,0,z,.48,2.24,.40,'#8f8776');box(g.R,2.24,z,.58,.13,.54,'#b5a78f');
  bbGresRailLine(x,g.F+.02,x,g.F-1.37,false);
  bbGresRailLine(g.R-.02,z,g.R-1.37,z,false);
 }
 bbGresYardPath(g.front,g.F+2,g.front,-28.25,2.7);
 bbGresYardPath(g.R+2,g.side,-48.3,g.side,2.25);
 bbGresYardPath(-48.3,g.side,-48.3,-46.5,2.25);
 for(let i=0;i<bbGresYardTrees.length;i++){
  const [x,z]=bbGresYardTrees[i];if(i%3===0){
   box(x,0,z,.74,4.3,.74,'#68553d');
   for(let k=0;k<4;k++){let w=4.8-k*.89;box(x,1.65+k*1.17,z,w,1.5,w*.83,['#294b34','#345d3b','#436944','#567b4c'][k])}
  }else bbGresTreeMesh(x,z)
 }
 for(const {x,z,kind} of bbGresGraves){
  const c=['#a4a499','#81877f','#b6b0a1','#9e988a'][kind];box(x,.02,z,.83,.09,1.35,'#898b80');
  if(kind===1){box(x,.1,z,.19,1.15,.23,c);box(x,.8,z,.63,.18,.23,c)}
  else{box(x,.08,z,.66,.84,.23,c);box(x,.91,z,.49,.14,.24,c);box(x,1.05,z,.28,.10,.23,c);for(let i=0;i<3;i++)box(x,.40+i*.12,z+.125,.31,.026,.02,'#797b72')}
 }
}
function bbGresBox(x,y,z,w,h,d,c,a=0){box(x,y,z,w,h,d,c,a)}
function bbGresRoadMesh(r){
 const dx=r.X-r.x,dz=r.Z-r.z,len=Math.hypot(dx,dz),a=Math.atan2(dx,dz),x=(r.x+r.X)/2,z=(r.z+r.Z)/2;
 box(x,.012,z,r.w+1.4,.032,len,'#c9c2ad',a);box(x,.054,z,r.w,.025,len,'#71777a',a);
 if(r.w>5.7)for(let i=-len/2+2;i<len/2-1;i+=6)box(x+Math.sin(a)*i,.084,z+Math.cos(a)*i,.095,.018,2.6,'#ddd9bc',a);
}
function bbGresHouseMesh(a){
 const {x,z,w,d,h,face,seed}=a,body=['#b16c53','#b08b70','#d9d3c2','#a16d57','#d5c4ad','#b26151','#a99b86'][seed%7],roof=['#424850','#66534a','#5b5e60','#39444b','#786151'][seed%5],sg=face===0?1:-1,front=z+sg*(d/2+.035);
 box(x,0,z,w,h,d,body);cityGabledRoof(x,h,z,w,d,roof);
 box(x,.01,z+sg*(d/2+1.7),w+1,.065,3.4,'#79a353');
 box(x,.08,z+sg*(d/2+1.7),1.15,.06,3.4,'#d0c5aa');
 box(x,.02,front,1.1,2.1,.13,'#4c4039');
 box(x+.36,1.04,front+sg*.09,.09,.09,.06,'#c7b17a');
 for(const yy of [1.12,2.85])for(const k of [-1,1]){
  const X=x+k*w*.29;box(X,yy,front,1.25,1.02,.17,'#dedbd0');box(X,yy+.09,front+sg*.11,1.03,.82,.08,'#668f9b');
  box(X,yy+.08,front+sg*.17,.055,.85,.035,'#f4f0dd');box(X,yy+.47,front+sg*.17,1.05,.055,.035,'#f4f0dd');
  if(yy<2)box(X,yy-.11,front+sg*.12,1.36,.11,.32,'#bdb7a6');
 }
 for(const xx of [-1,1]){box(x+xx*(w/2-.75),0,z+sg*(d/2+3),1.45,.68,.28,'#9a9180');box(x+xx*(w/2-.75),.68,z+sg*(d/2+3),1.52,.09,.35,'#bdb49c');box(x+xx*(w/2-.5),.05,z+sg*(d/2+1),.75,.8,.75,'#567f40')}
}
function bbGresTreeMesh(x,z,ancient=false){
 if(ancient){
  const r=bbGresRun,damage=r&&!r.restored?r.damage:0,lost=Math.min(7,Math.floor(damage/10));
  box(x,0,z,2.6,4.3,2.5,'#5d4637');box(x-.68,.01,z+.4,1.45,2.65,1.3,'#75553d');box(x+.9,0,z-.4,1.4,2.9,1.4,'#4c392d');
  for(let i=0;i<7;i++){const a=i*2.39996,XX=x+Math.sin(a)*2.05,ZZ=z+Math.cos(a)*2.05,y=3.2+i%2*.7;
   box(XX,.02,ZZ,2,.52,.75,'#6b4d35',a);
   if(i<lost){const X=x+Math.sin(a)*1.12,Z=z+Math.cos(a)*1.12;box(X,y,Z,.85,.68,1.05,'#6a4b32',a);box(X+Math.sin(a)*.52,y+.10,Z+Math.cos(a)*.52,.63,.48,.10,'#d2ad72',a);continue}
   box(XX,y,ZZ,1.2,.95,3.8,'#65503b',a);box(XX,4.1+i%3*.63,ZZ,4.5,2.5,4,'#244d33');box(XX+.3,5.8+i%2*.55,ZZ-.2,3.3,1.8,3.2,'#39613c')
  }
  if(lost<5){box(x,6.1,z,4.7,2.5,4.6,'#31583a');box(x-.6,8.1,z-.2,3,1.2,3,'#4b7343')}
  if(damage>=70){const n=Math.min(6,1+Math.floor((damage-70)/5));for(let i=0;i<n;i++){const a=i*Math.PI/3;box(x+Math.sin(a)*1.47,.88+i%2*.32,z+Math.cos(a)*1.43,.71,.24+(damage-70)*.013,.12,'#b98e5a',a);box(x+Math.sin(a)*1.53,1.02+i%2*.32,z+Math.cos(a)*1.48,.52,.055,.06,'#413023',a)}}
  return;
 }
 box(x,0,z,.62,3.5,.65,'#72543a');box(x,2.4,z,3.2,2.6,3.4,'#417b3d');box(x+.35,4.3,z-.25,2.2,1.6,2.3,'#679a4b');
}
function bbGresStainedWindow(x,z,y,w,h,side=1){
 box(x,y,z,w+.20,h+.15,.18,'#d5d0be');box(x,y+.12,z+side*.12,w,h-.12,.12,'#263c48');
 for(let row=0;row<3;row++)for(let col=0;col<3;col++)box(x+(col-1)*w*.29,y+.23+row*(h-.45)/3,z+side*.20,w*.24,(h-.45)/3-.04,.07,['#7babcc','#e6bb5c','#8b5269','#6d9b75'][(row+col*2)%4]);
 box(x,y+h,z,w*.72,.35,.22,'#b3b3a5');box(x,y+h+.35,z,w*.38,.25,.24,'#cbc7b5');
}
// v26 — a hollow, flared metal church bell with a real clapper and timber mounting frame.
function bbGresBell(x,y,z,scale=1){
 const N=20,outer=[[0,.52],[.065,.53],[.13,.48],[.21,.40],[.37,.325],[.60,.286],[.79,.28],[.91,.23],[.99,.155],[1.035,.12]],
 inner=[[0,.465],[.075,.455],[.15,.405],[.24,.344],[.39,.27],[.60,.23],[.78,.222],[.89,.18],[.93,.10]];
 const at=(r,t,h)=>V(x+Math.sin(t)*r*scale,y+h*scale,z+Math.cos(t)*r*scale);
 function surface(profile,inside=false){
  for(let i=0;i<N;i++){
   const a=i*Math.PI*2/N,b=(i+1)*Math.PI*2/N;
   const base=inside?'#363d3e':'#87908f',col=shade(rgb(base),(inside?.72:.88)+Math.cos(a+.7)*.11+Math.sin(i*2.8)*.035);
   for(let j=0;j<profile.length-1;j++){const [h,r]=profile[j],[H,R]=profile[j+1],p=at(r,a,h),q=at(r,b,h),s=at(R,b,H),t=at(R,a,H);
    if(inside){triangle(p,s,q,col);triangle(p,t,s,col)}else{triangle(p,q,s,col);triangle(p,s,t,col)}
   }
  }
 }
 surface(outer);surface(inner,true);
 // Join the lip to the inner surface, leaving the mouth itself open.
 for(let i=0;i<N;i++){const a=i*2*Math.PI/N,b=(i+1)*2*Math.PI/N,p=at(.52,a,0),q=at(.52,b,0),r=at(.465,b,0),t=at(.465,a,0);triangle(p,r,q,rgb('#525b5c'));triangle(p,t,r,rgb('#525b5c'))}
 // Raised moulding bands, forged crown, hanging ironwork and free-hanging clapper.
 for(const [h,R] of [[.084,.525],[.45,.316],[.76,.291]])for(let i=0;i<N;i++){const a=i*2*Math.PI/N,b=(i+1)*2*Math.PI/N,p=at(R,a,h),q=at(R,b,h),r=at(R,b,h+.026),t=at(R,a,h+.026);triangle(p,q,r,rgb('#a2abaa'));triangle(p,r,t,rgb('#a2abaa'))}
 roundSegment(V(x,y+1.02*scale,z),V(x,y+1.14*scale,z),.12*scale,.10*scale,'#4a5354',10);
 box(x,y+1.13*scale,z,.12*scale,.13*scale,.13*scale,'#444c4e');
 roundSegment(V(x,y+.82*scale,z),V(x,y-.08*scale,z),.031*scale,.048*scale,'#687274',9);
 roundSegment(V(x,y-.08*scale,z),V(x,y-.16*scale,z),.047*scale,.092*scale,'#5c6667',10);
 roundSegment(V(x,y-.16*scale,z),V(x,y-.24*scale,z),.092*scale,.038*scale,'#697475',10);
}
function bbGresBellRack(){
 // Open oak frame on the altar: no shelf below the hanging mouths.
 for(const s of [-1,1]){
  const z=-40+s*1.96;box(-24.55,1.18,z,.18,1.98,.18,'#665043');
  box(-24.55,1.18,z,.39,.10,.36,'#826448');
  box(-24.55,2.97,z,.23,.16,.27,'#514137');
  for(const y of [1.25,2.87])box(-24.66,y,z,.045,.11,.25,'#4b5251');
 }
 box(-24.55,3.03,-40,.25,.22,4.16,'#6d523b');box(-24.55,3.25,-40,.31,.075,4.23,'#8a6b4e');
}
let bbGresBellMeshCache=null;
function bbGresHangingBells(){
 if(!bbGresBellMeshCache){const prev=vertices;vertices=[];try{for(const [z,s] of [[-41.24,.94],[-40,1.12],[-38.79,.90]]){
  const y=3.03-1.26*s;bbGresBell(-24.55,y,z,s);box(-24.55,3.00,z,.21,.055,.24,'#50595a');
 }bbGresBellMeshCache=new Float32Array(vertices)}finally{vertices=prev}}
 for(const v of bbGresBellMeshCache)vertices.push(v);
}
function bbGresGothic(x,z,y,w,h,fill,side=1){
 const rim='#d8c3a1',d=.14,top=y+h,w2=w/2;
 if(fill){box(x,y,z,w*.84,h*.68,d,fill);for(let i=0;i<5;i++)box(x,y+h*.68+i*h*.064,z,w*(.84-i*.15),h*.068,d,fill)}
 for(const k of [-1,1]){box(x+k*w2,y,z,w*.10,h*.68,d,rim);for(let j=0;j<7;j++){const t=j/7;box(x+k*w2*(1-t*.91),y+h*.68+t*h*.32,z,w*.15,h*.064,d,rim)}}
 box(x,top,z,w*.16,.12,d,rim);
}
function bbGresChurchDetail(){
 // Original stylised Gothic exterior: crenellated parapets, pinnacles and sandstone.
 for(const s of [-1,1]){
  box(-37,7.05,-40+s*6.64,27.3,.28,.52,'#c1aa84');
  for(let i=0;i<14;i++)box(-50+i*2,7.33,-40+s*6.64,.95,.58,.53,bbGresTrim);
  for(let i=0;i<11;i++)for(let j=0;j<6;j++){const X=-49+i*2.36+(j%2)*.18;if(s===-1&&Math.abs(X+48.3)<1.4&&j<3)continue;box(X,.37+j*1.12,-40+s*6.76,.85,.32,.055,['#b4a088','#c0a581','#aa9474'][(i+j)%3])}
  // Blue clock face and raised, tiled tower trim.
  const Z=-40+s*3.69;
  roundSegment(V(-54,7.8,Z),V(-54,7.8,Z+s*.18),.83,.83,'#e6d8bd',20);
  roundSegment(V(-54,7.8,Z+s*.19),V(-54,7.8,Z+s*.24),.71,.71,'#567f9a',20);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;box(-54+Math.sin(a)*.59,7.8+Math.cos(a)*.59-.035,Z+s*.27,.065,.07,.035,'#fff1d1')}
  roundSegment(V(-54,7.8,Z+s*.29),V(-54+.25,8.02,Z+s*.29),.035,.025,'#f5e7cd',5);
  roundSegment(V(-54,7.8,Z+s*.29),V(-54,8.25,Z+s*.29),.027,.018,'#f5e7cd',5);
 }
 for(const dx of [-3.4,0,3.4])for(const dz of [-3.6,3.6]){box(-54+dx,15.7,-40+dz,.62,.95,.62,bbGresTrim);for(let i=0;i<5;i++)box(-54+dx,16.65+i*.32,-40+dz,.62-i*.105,.33,.62-i*.105,'#bda580')}
 // Stone arcades, timber ribs and brass chandeliers in the nave.
 for(const X of [-46,-39.5,-33,-27.5])for(const s of [-1,1]){
  const Z=-40+s*2.2;box(X,.10,Z,.68,.28,.68,'#c0ac91');box(X,.38,Z,.48,4.25,.48,'#ccb99a');box(X,4.53,Z,.70,.24,.70,'#d9c5a5');
  if(X<-28){for(let k=0;k<13;k++){const t=k/12,XX=X+6.5*t,y=4.78+1.26*(1-Math.abs(2*t-1));box(XX,y,Z,.56,.32,.45,'#dbc7a7')}}
 }
 for(let i=0;i<12;i++){const X=-49+i*2.25;box(X,6.57,-40,.15,.36,12.55,'#624b33');for(const Z of [-44,-42,-40,-38,-36])box(X,6.49,Z,.23,.26,.16,'#93704b')}
 for(const Z of [-45.5,-43,-40,-37,-34.5])box(-37,6.76,Z,26.1,.19,.14,'#735438');
 for(const X of [-40,-32]){
  roundSegment(V(X,6.62,-40),V(X,4.92,-40),.032,.032,'#ac8c49',6);
  for(let j=0;j<8;j++){const a=j*Math.PI/4,b=(j+1)*Math.PI/4,x=X+Math.cos(a)*.85,z=-40+Math.sin(a)*.85;roundSegment(V(x,4.67,z),V(X+Math.cos(b)*.85,4.67,-40+Math.sin(b)*.85),.055,.055,'#b79a56',6);roundSegment(V(X,4.92,-40),V(x,4.67,z),.028,.028,'#b79a56',5);box(x,4.67,z,.095,.25,.095,'#eee1bc');box(x,4.92,z,.07,.10,.07,'#ffcf75')}
 }
 // Tall coloured east window and lectern, rendered on the interior-facing surface.
 for(let i=0;i<3;i++)for(let j=0;j<6;j++)box(-23.77,3.9+j*.39,-40+(i-1)*.53,.08,.34,.47,['#859db1','#a784ad','#d9b45e','#576f9c','#9eb3a2'][(i*2+j)%5]);
 for(let i=0;i<4;i++)box(-23.84,3.85,-40+(i-1.5)*.53,.10,2.49,.065,'#d6c2a2');
 box(-24.98,1.08,-40,.07,.66,2.3,'#9c2738');box(-25.02,1.08,-40,.08,.06,2.31,'#d8b45d');
}
function bbGresChurchMesh(){
 box(-37,.02,-40,27,.11,13,'#c0b7a2');
 for(const b of bbGresBlocks.filter(b=>b[6]==='gresChurch')){const [x,z,w,h,d,y]=b;box(x,y,z,w,h,d,bbGresStone);if(h>1)for(let k=y+.72;k<y+h-.1;k+=.76)box(x,k,z,w+.025,.032,d+.025,'#8f9187')}
 // Stepped slate roof, stone buttresses, crenellated tower and arched window motifs.
 for(let i=0;i<8;i++)box(-37,7+i*.27,-40,27.6,.29,13.6-i*1.55,i%2?'#555b5b':'#404a4f');
 for(const s of [-1,1]){
  for(const X of [-48,-40,-32,-25]){if(s===-1&&X===-48)continue;box(X,0,-40+s*6.6,.65,4.4,.92,bbGresTrim);box(X,4.1,-40+s*6.6,.92,.27,1.05,'#c3beae')}
  for(const X of [-40,-33,-26]){bbGresStainedWindow(X,-40+s*6.82,2.25,1.6,3.0,s);bbGresGothic(X,-40+s*6.99,2.1,1.85,3.45,null,s);bbGresStainedWindow(X,-40+s*6.20,2.25,1.5,3.0,-s);bbGresGothic(X,-40+s*6.01,2.1,1.85,3.45,null,-s)}
 }
 for(let i=0;i<4;i++){box(-54+(i%2?3.5:-3.5),0,-40+(i>1?3.7:-3.7),.7,15.9,.75,bbGresTrim)}
 for(let i=-3;i<=3;i+=2){box(-54+i,15,-43.6,.85,1.0,.65,bbGresTrim);box(-54+i,15,-36.4,.85,1.0,.65,bbGresTrim);box(-57.5,15,-40+i,.6,1,.8,bbGresTrim);box(-50.5,15,-40+i,.6,1,.8,bbGresTrim)}
 for(const s of [-1,1]){for(const dx of [-.86,.86]){bbGresGothic(-54+dx,-40+s*3.57,9.9,1.42,3.55,'#393735',s);for(let y=10.15;y<13;y+=.28)box(-54+dx,y,-40+s*3.72,1.08,.095,.12,'#87775f')}}
 // The walk-in entrance is a stylised porch, not a real church floor plan.
 for(let i=0;i<5;i++)box(-45.8,3.6+i*.22,-30.9,5.8-i*1.0,.24,5.3,'#576062');
 box(-45.8,.015,-30.8,4.9,.08,5.2,'#c4bdaa');box(-45.8,3.0,-28.35,4.7,.60,.30,'#b2b09f');
 // Recessed pointed doorway surrounds and open wooden door leaves.
 bbGresGothic(-45.8,-28.22,0,2.70,3.05,null,1);
 bbGresGothic(-45.8,-33.19,0,2.70,3.06,null,1);
 bbGresGothic(-48.3,-46.80,0,1.84,2.9,null,-1);
 for(const s of [-1,1]){
  box(-45.8+s*1.44,0,-28.78,.14,2.48,.91,'#654a35');
  box(-48.3+s*.89,0,-46.10,.12,2.22,.60,'#654a35');
  box(-45.8+s*1.36,0,-28.8,.08,2.42,.10,'#a18455');
 }
 // Nave: timber pews, centre aisle runner, original altar with candle stands, plants and cross.
 box(-36,.13,-40,22,.025,2.15,'#7f3537');
 for(let i=0;i<5;i++)for(const s of [-1,1]){const X=-43+i*3,Z=-40+s*3.65;box(X,.35,Z,.86,.45,2.6,'#795137');box(X-.38,.74,Z,.19,.66,2.6,'#986944');for(const o of [-1,1])box(X,.07,Z+o*1.16,.75,.72,.19,'#6d4935');box(X-.43,.85,Z,.12,.12,2.6,'#bd8b50')}
 box(-24.45,.12,-40,1.5,.22,7.9,'#bcb7a9');box(-24.1,.34,-40,1.0,.19,7.4,'#d3cbb7');
 box(-24.5,.4,-40,1.1,.65,6.0,'#a28c75');box(-24.5,1.05,-40,1.35,.13,6.45,'#e9e1ce');
 box(-24.78,.78,-40,.11,.76,2.8,'#a06d3f');
 box(-23.76,1.52,-40,.18,2.55,.20,'#d8ad58');box(-23.78,3.03,-40,.19,.19,1.65,'#d8ad58');
 bbGresBellRack();
 for(const s of [-1,1]){box(-24.5,1.18,-40+s*2.48,.15,.42,.15,'#f1e8cc');box(-24.5,1.60,-40+s*2.48,.085,.14,.085,'#ffce68');box(-24.9,.15,-40+s*4.7,.7,.68,.7,'#a56e4c');box(-24.9,.82,-40+s*4.7,.9,1.1,.9,'#497d42')}
 box(-24.45,1.22,-40,.52,.08,.72,'#563e2e');box(-24.45,1.30,-40,.48,.045,.67,'#e9dfc8');
 bbGresChurchDetail();
 bbJoshExhibits();
 // Coloured original devotional panel behind the altar.
 box(-23.76,2.05,-40,.13,2.4,2.8,'#9b8056');box(-23.86,2.2,-40,.12,2.1,2.48,'#7197a6');box(-23.94,2.35,-40,.08,.7,2.35,'#8aa66c');box(-24.00,2.85,-40,.07,1.2,.10,'#ead8b4');box(-24.00,3.52,-40,.07,.11,.75,'#ead8b4');
}
/* v24 — an original village extension, inspired by the marked map.
   The school frontage and pub are background scenery, not combat objectives. */
const bbGriffin={z:-59.5,entry:-63,crest:-81,lip:-83.5,end:-93.153,turn:-96,h:8.1,tunnelZ:-40,roadHalf:3.35};
function bbGriffinProfile(x){
 const g=bbGriffin;
 if(x>=g.entry||x<=g.end)return 0;
 if(x>=g.crest)return g.h*(g.entry-x)/(g.entry-g.crest);
 if(x>=g.lip)return g.h;
 return g.h*(x-g.end)/(g.lip-g.end);
}
function bbGriffinGrade(x,z){
 const d=Math.abs(z-bbGriffin.z);return bbGriffinProfile(x)*Math.max(0,Math.min(1,(10-d)/5.65));
}
function bbGriffinTerrainNear(x,z){return x>-95&&x<-61&&Math.abs(z-bbGriffin.z)<10.5}
const bbGresFloor24=floorAt;
floorAt=function(x,z,above,r=.26){const base=bbGresFloor24(x,z,above,r);return map===bbGresMap?Math.max(base,bbGriffinGrade(x,z)):base};
const bbGresRay24=worldRay;
worldRay=function(o,d,limit=60){
 let end=bbGresRay24(o,d,limit);
 if(map!==bbGresMap)return end;
 const X=o.x+d.x*end,Z=o.z+d.z*end,g=bbGriffin;
 if(Math.max(o.x,X)<g.end||Math.min(o.x,X)>g.entry||Math.max(o.z,Z)<g.z-10||Math.min(o.z,Z)>g.z+10)return end;
 const delta=t=>o.y+d.y*t-bbGriffinGrade(o.x+d.x*t,o.z+d.z*t);
 let last=0;
 for(let t=.4;t<=end+.4;t+=.4){const u=Math.min(t,end);if(delta(u)<0&&bbGriffinGrade(o.x+d.x*u,o.z+d.z*u)>.01){let lo=last,hi=u;for(let i=0;i<8;i++){const m=(lo+hi)/2;if(delta(m)>0)lo=m;else hi=m}return Math.min(end,hi)}if(u>=end)break;last=u}
 return end;
};
const bbGresTranslate24=translate;
translate=function(a,dx,dz,r=.34){
 if(map!==bbGresMap||a!==player||(!bbGriffinTerrainNear(a.x,a.z)&&!bbGriffinTerrainNear(a.x+dx,a.z+dz)))return bbGresTranslate24(a,dx,dz,r);
 const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.18)),h=playerHeight();r=Math.max(r,playerCollisionRadius());
 function step(x,z){
  const was=bbGriffinGrade(a.x,a.z),next=bbGriffinGrade(x,z),grounded=Math.abs(a.y-was)<.24&&(a.vy||0)<=.2;
  if(!grounded){if(a.y<next&&(!blocked(x,z,next,r,h))&&(a.vy||0)<=.2){Object.assign(a,{x,z,y:next,vy:0});return}if(a.y>=next-.035&&!blocked(x,z,a.y,r,h)){a.x=x;a.z=z}return}
  if(!blocked(x,z,next,r,h)){a.x=x;a.z=z;a.y=next;a.vy=0}
 }
 for(let i=0;i<steps;i++){step(a.x+dx/steps,a.z);step(a.x,a.z+dz/steps)}
};
// Stay within the normal flat-map physics outside the hill. Rail bridge collision is standard solid geometry.
const bbGresExtensionWalls=[];
for(const s of [-1,1])for(let i=0;i<32;i++){
 const x=-63.5-i*.94,z=bbGriffin.z+s*3.9,y=bbGriffinGrade(x,z),low=Math.min(bbGriffinGrade(x-.47,z),bbGriffinGrade(x+.47,z));
 bbGresExtensionWalls.push({x,z,y,low,w:.96});
 bbGresCollider(x,z,.96,1.15+y-low,.47,low,'gresHillWall');
}
for(const s of [-1,1]){
 // Far wall follows the bend; the right-hand side opens at the turn.
 const x=-96+s*3.95;
 bbGresCollider(x,-49,.48,1.18,17,0,'gresHillWall');
}
// Stylised stone railway viaduct with a walk-through arch opening.
const bbGresTunnelBlocks=[];
function bbGresTunnelBlock(x,z,w,h,d,y=0){const b=bbGresCollider(x,z,w,h,d,y,'gresRailBridge');bbGresTunnelBlocks.push(b)}
bbGresTunnelBlock(-102.0,-40,5.4,5.5,7.2);
bbGresTunnelBlock(-90.0,-40,5.4,5.5,7.2);
bbGresTunnelBlock(-96,-40,6.7,1.35,7.2,4.15);
for(const s of [-1,1]){
 bbGresTunnelBlock(-96+s*2.95,-40,.80,1.22,7.2,2.95);
 bbGresTunnelBlock(-96+s*2.32,-40,.57,.67,7.2,3.48);
}
bbGresTunnelBlock(-96,-40,19.8,.44,7.6,5.5);
// Pub and school scenery, using generic building shapes.
bbGresCollider(-75,-46,11,4.5,8.5,0,'gresVillageProp');
bbGresCollider(-80.8,-41.2,4.3,3.5,4.7,0,'gresVillageProp');
bbGresCollider(-55.7,10.5,4.7,3,5.5,0,'gresVillageProp');
const bbGriffinOaks=[];
for(let i=0;i<9;i++)bbGriffinOaks.push({x:-65.5-i*3.5,z:-66.7-(i%3)*.7,oak:true});
for(const [x,z] of [[-72,-53.7],[-83,-53.7],[-92.5,-53.7],[-101,-50],[-102,-28],[-85,-29],[-76,-35]])bbGriffinOaks.push({x,z,oak:false});
for(const t of bbGriffinOaks){const y=bbGriffinGrade(t.x,t.z);bbGresCollider(t.x,t.z,t.oak?1.1:.7,t.oak?4.8:3.5,t.oak?1.1:.7,y,'gresVillageTree')}
const bbGriffinCars=[{x:-36.4,z:4.0,c:'#5d7387'},{x:-36.4,z:8.3,c:'#c4c5c4'},{x:-78.5,z:-36.8,c:'#77483d'},{x:-73.5,z:-36.8,c:'#607b6e'}];
for(const t of bbGriffinCars)bbGresCollider(t.x,t.z,3.8,1.36,1.8,0,'gresParkedCar');
function bbGriffinTerrainMesh(){
 const g=bbGriffin,xs=[g.end,g.lip,g.crest,g.entry],zs=[g.z-10,g.z-4.35,g.z-3.35,g.z-.045,g.z+.045,g.z+3.35,g.z+4.35,g.z+10];
 for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++){
  const x=xs[i],X=xs[i+1],z=zs[j],Z=zs[j+1],y=(a,b)=>bbGriffinGrade(a,b)+.085;
  const col=j===3?'#ded3aa':j>=2&&j<=4?'#73777a':j===1||j===5?'#aca89a':'#69874f';
  // Tessellate shoulder as the product of the longitudinal grade and crossfall.
  const n=Math.ceil((X-x)/.8);
  for(let k=0;k<n;k++){const A=x+(X-x)*k/n,B=x+(X-x)*(k+1)/n;raceQuad(V(A,y(A,z),z),V(B,y(B,z),z),V(B,y(B,Z),Z),V(A,y(A,Z),Z),col)}
 }
 // Stone retaining walls running down both sides.
 for(const w of bbGresExtensionWalls){box(w.x,w.low,w.z,w.w,1.12+w.y-w.low,.44,'#777b75');box(w.x,w.y+1.10,w.z,w.w,.12,.52,'#a4a59b');for(let j=0;j<2;j++)box(w.x+(j-.5)*.46,w.y+.17+(j%2)*.29,w.z,.43,.25,.46,['#8a8b84','#696c67'][j])}
 for(const s of [-1,1]){box(-96+s*3.95,0,-49,.48,1.12,17,'#777b75');box(-96+s*3.95,1.12,-49,.59,.12,17,'#a3a499')}
 // Road flattens, turns right, passes under the railway and loops back to the village.
 for(const r of [{x:-61,z:g.z,X:-63,Z:g.z,w:6.7},{x:g.end,z:g.z,X:-96,Z:g.z,w:6.7},{x:-96,z:g.z,X:-96,Z:-28,w:6.7},{x:-96,z:-28,X:-65,Z:-28,w:6.5},{x:-65,z:-28,X:-65,Z:-38,w:5.4},{x:-65,z:-38,X:-64,Z:-52,w:5.4}])bbGresRoadMesh(r);
 box(-96,.046,g.z,6.7,.035,6.7,'#73777a');
}
function bbGriffinRailway(){
 for(const [x,z,w,h,d,y] of bbGresTunnelBlocks){
  box(x,y,z,w,h,d,'#747974');
  for(const s of [-1,1])for(let row=0;row<Math.ceil(h/.52);row++)for(let i=0;i<Math.ceil(w/.85);i++){
   const n=Math.ceil(w/.85),ww=w/n,hh=Math.min(.44,h-row*.52);if(hh<=.02)continue;
   box(x-w/2+(i+.5)*ww,y+row*.52,z+s*(d/2+.014),ww-.045,hh,.045,['#848881','#636962','#92958d','#767b74'][(row+i)%4])
  }
 }
 for(const s of [-1,1]){
  const z=-40+s*3.65;
  // Voussoirs define a broad rounded stone arch without closing its opening.
  for(let i=0;i<=14;i++){const a=Math.PI*i/14,x=-96+Math.cos(a)*3.18,y=2.55+Math.sin(a)*1.72;box(x,y,z,.43,.43,.27,['#a4a69b','#93978f'][i%2])}
  box(-96,5.94,z,19.8,.70,.38,'#757b75');box(-96,6.59,z,19.8,.14,.44,'#a2a69c');
 }
 // Rail bed, wooden sleepers, two polished steel rails over the road.
 box(-96,5.94,-40,19.8,.13,3.2,'#555954');
 for(let i=0;i<33;i++)box(-105.55+i*.59,6.07,-40,.20,.13,2.15,'#6e5742');
 for(const s of [-1,1]){box(-96,6.20,-40+s*.78,19.75,.13,.09,'#343a3c');box(-96,6.32,-40+s*.78,19.75,.045,.12,'#b7bcb9')}
}
const bbGresGlyphs={G:[7,4,5,5,7],R:[6,5,6,5,5],I:[7,2,2,2,7],F:[7,4,6,4,4],N:[5,7,7,7,5]};
function bbGriffinSign(x,y,z,label){
 const step=.075,width=label.length*4*step;box(x,y-.10,z,width+.34,.66,.10,'#433d2e');box(x,y-.07,z-.058,width+.25,.59,.036,'#273c35');
 for(let i=0;i<label.length;i++){const g=bbGresGlyphs[label[i]];if(!g)continue;for(let row=0;row<5;row++)for(let col=0;col<3;col++)if(g[row]&(1<<(2-col)))box(x-width/2+i*4*step+col*step+.06,y+.38-row*step,z-.085,step*.88,step*.88,.025,'#e8d6a1')}
}
function bbGresVillageExtension(){
 bbGriffinTerrainMesh();bbGriffinRailway();
 // The Griffin Inn: an original stone-fronted village inn with slate roof and sign.
 box(-75,0,-46,11,4.5,8.5,'#d6c9af');cityGabledRoof(-75,4.5,-46,11,8.5,'#454c4c');
 box(-80.8,0,-41.2,4.3,3.5,4.7,'#b9aa91');cityGabledRoof(-80.8,3.5,-41.2,4.3,4.7,'#454c4c');
 box(-78.5,4.0,-45.2,.9,2.2,.85,'#8c8171');box(-78.5,6.12,-45.2,1.02,.12,.95,'#77766c');
 for(const s of [-1,1])for(const d of [-3.5,3.5]){box(-75+d,1.0,-46+s*4.29,1.8,1.37,.12,'#4c4234');box(-75+d,1.13,-46+s*4.37,1.56,1.1,.10,'#91a6a8');box(-75+d,1.65,-46+s*4.43,1.55,.08,.04,'#e4d7bf');box(-75+d,1.13,-46+s*4.43,.08,1.1,.04,'#e4d7bf')}
 box(-75,0,-50.35,1.45,2.30,.17,'#394a3a');box(-75,2.30,-50.42,1.65,.20,.23,'#ad9671');
 bbGriffinSign(-75,3.02,-50.49,'GRIFFIN INN');
 box(-76,.02,-36.8,11.2,.075,6.2,'#8c8e88');
 // Small school frontage and car park, no interior, characters or objectives.
 box(-55.7,0,10.5,4.7,3,5.5,'#bda98e');cityGabledRoof(-55.7,3,10.5,4.7,5.5,'#52595a');
 box(-36.5,.021,4.7,9.0,.07,13.3,'#747b7d');
 for(let i=0;i<5;i++)box(-36.3,.098,-.9+i*2.5,4.5,.018,.075,'#e4e3d0');
 box(-39.8,.10,4.8,.095,.018,12.5,'#e4e3d0');
 for(const car of bbGriffinCars){const{x,z,c}=car;box(x,.32,z,3.8,.60,1.70,c);box(x-.15,.92,z,1.95,.44,1.5,'#566c76');box(x-.15,1.35,z,2.05,.08,1.53,c);for(const s of [-1,1])for(const t of [-1,1])box(x+s*1.13,.05,z+t*.83,.64,.61,.27,'#272e31')}
 for(const t of bbGriffinOaks){
  const {x,z,oak}=t,y=bbGriffinGrade(x,z),h=oak?5.6:3.5;
  box(x,y,z,oak?1.1:.7,h,oak?1.1:.7,'#6d503a');
  if(oak){for(let i=0;i<5;i++){const a=i*2.39996,xx=x+Math.sin(a)*2.4,zz=z+Math.cos(a)*2.4;roundSegment(V(x,y+3.4,z),V(xx,y+5.2,zz),.29,.15,'#6b4d36',6);box(xx,y+4.8+i%2*.7,zz,4.1,2.2,4.0,['#345c35','#496c3b','#53783f'][i%3])}box(x,y+6.7,z,4.6,2.2,4.6,'#49723c')}
  else{box(x,y+2.5,z,3.5,2.4,3.5,'#477344');box(x,y+4.55,z,2.8,1.5,2.8,'#61934b')}
 }
 // Low-detail woodland and fields around the enlarged arena.
 for(const [x,z] of [[-98,-77],[-86,-78],[-74,-80],[-64,-86],[-94,-12],[-83,-10],[-87,16],[-76,32],[-78,56],[-8,-85],[15,-85],[44,-85],[78,-45],[80,15],[73,55],[40,79],[-24,79],[-61,76]])bbGresTreeMesh(x,z);
}
function bbGresLandscape(){
 for(const r of bbGresRoads)bbGresRoadMesh(r);
 box(-39,.015,-33,41,.025,37,'#8cab67');box(-45.8,.06,-25.5,3.1,.035,7.3,'#c9c1ac');
 box(-30,.062,-24,24,.035,1.9,'#c9c1ac');
 for(const b of bbGresBlocks.filter(b=>b[6]==='gresLake')){const[x,z,w,h,d]=b;box(x,.02,z,w+.45,.025,d+.10,'#889884');box(x,.056,z,w,.025,d+.09,'#4f828e');for(let k=-1;k<=1;k++)box(x+k*w*.29,.087,z+.4,Math.min(2,w*.18),.009,.07,'#76a8b1')}
 for(const a of bbGresHouses)bbGresHouseMesh(a);
 // School-like community building and playing field, using generic architecture.
 box(-49,0,4,16,4,12,'#b6a28a');cityGabledRoof(-49,4,4,16,12,'#4a5259');
 for(let i=-3;i<=3;i++)box(-49+i*2,1.3,10.06,1.2,1.45,.12,'#7797a0');
 box(-45,.035,15,22,.04,7,'#699957');
 for(const p of bbGresPlants)bbGresTreeMesh(p.x,p.z);
 bbGresChurchMesh();
 bbGresYardMesh();
 bbGresVillageExtension();
 for(let i=0;i<16;i++){const x=-48+i*.75,z=-17+(i%2)*.32;box(x,.02,z,.21,.27,.21,'#437c3a');box(x,.28,z,.20,.14,.20,['#e7ba62','#e6d8d3','#b85b66'][i%3])}
 // Benches and wooden rail by the water.
 for(const [x,z] of [[32,41],[29,55],[5,39]]){box(x,.47,z,1.9,.14,.61,'#8b6d48');box(x,.63,z-.31,1.9,.46,.12,'#906c49');for(const s of [-1,1])box(x+s*.7,0,z,.16,.47,.54,'#424e46')}
 // Abstract protection beacons — separate from original heritage structures.
 for(const [p,c] of [[bbGresTree,'#d3e4a0']]){box(p.x,.09,p.z+3,2,.08,2,c);for(const s of [-1,1])box(p.x+s*.9,.17,p.z+3,.08,.6,.08,c)}
}
const bbGresBuildBase=buildMap;
buildMap=function(force=false){
 if(map!==bbGresMap)return bbGresBuildBase(force);
 navCache.clear();LIMIT=bbGresLimit;GRID=2*LIMIT-1;GRIDZ=GRID;loGrid=1-LIMIT;loGridZ=1-LIMIT;
 if(!force&&mode!=='play'){menuMeshPending=true;return}
 menuMeshPending=false;vertices=[];wallCaptureRanges=[];wallMeshSpans=new Map();const m=arenas[map],span=LIMIT*2+.3;
 box(0,-.2,0,span,.2,span,m.floor);
 const groundEnd=vertices.length;
 bbGresLandscape();
 for(const s of [-1,1]){box(s*LIMIT,0,0,.35,1.0,span,'#74865b');box(0,0,s*LIMIT,span,1.0,.35,'#74865b')}
 staticMesh=cityChunkMesh(new Float32Array(vertices));vertices=[];battleMeshMap=map;groundMesh=null;worldMesh=null;staticBSP=null;
 if(gl&&!contextLost(gl)){gl.bindBuffer(gl.ARRAY_BUFFER,bufStatic);gl.bufferData(gl.ARRAY_BUFFER,staticMesh,gl.STATIC_DRAW)}
};
let bbGresRun=null;
const bbGresActive=()=>map===bbGresMap&&match==='gauntlet'&&mode==='play';
const bbGresPlayerBase=spawnPlayer;
spawnPlayer=function(...args){const p=bbGresPlayerBase(...args);if(map===bbGresMap)Object.assign(p,bbGresStart,{yaw:Math.atan2(bbGresTree.x-bbGresStart.x,bbGresTree.z-bbGresStart.z),pitch:0});return p};
const bbGresDemoBase=demo;
demo=function(...args){bbGresDemoBase(...args);if(map===bbGresMap){Object.assign(player,bbGresStart,{y:.7,yaw:Math.atan2(bbGresTree.x-bbGresStart.x,bbGresTree.z-bbGresStart.z)});bots=[]}};
/* Heritage rescue: objectives are independent and there is no defeat timer. */
const bbGresMissionBase=initMission;
function bbGresPoints(){return Math.max(0,1500-Math.floor(matchElapsed*4))}
function bbGresUnfence(){for(let i=bbGresBlocks.length-1;i>=0;i--)if(bbGresBlocks[i][6]==='gresFence')bbGresBlocks.splice(i,1);navCache.clear()}
function bbGresFence(){
 bbGresUnfence();const x=bbGresTree.x,z=bbGresTree.z,R=5.1;
 for(const s of [-1,1]){bbGresCollider(x+s*R,z,.13,1.8,2*R,0,'gresFence')}
 bbGresCollider(x,z-R,2*R,1.8,.13,0,'gresFence');
 for(const s of [-1,1])bbGresCollider(x+s*3.25,z+R,3.7,1.8,.13,0,'gresFence');
 navCache.clear();
}
function bbGresEnemy(id,p,opts){
 const b=opts.hunter?makeBoss(id):makeBot(id),hp=Math.round(opts.hp*diffSpec().hp);
 Object.assign(b,p,opts,{hp,maxHp:hp,home:{...p},safePose:{...p},cooldown:1.5+id%3*.3,navT:0,path:[],hitCD:.6+id%4*.26,scale:opts.scale||1,camouflage:false});
 return b;
}
initMission=function(...args){
 if(!bbGresActive())return bbGresMissionBase(...args);
 bbGresUnfence();checkpoint=0;missionPoints=[];wave=1;waveDelay=0;cacheFound=false;bossPhase=bossCleared=false;normalRemaining=0;normalSerial=0;
 bbGresRun={damage:0,tree:100,bells:0,collected:false,restored:false,praying:false,prayerT:0,dust:[],rewarded:false,points:1500};
 arenaGadgets=[];captureAssets=[];clock=600;
 bots=[];
 for(let i=0;i<6;i++){const a=i*Math.PI/3+.18,p=safeGround(bbGresTree.x+Math.sin(a)*3.35,bbGresTree.z+Math.cos(a)*3.35),tool=i<4?(i%2?'axe':'chainsaw'):null;
  const b=bbGresEnemy(2200+i,p,{gresKind:'tree',gresTool:tool,name:tool?(tool==='axe'?'AXE LOGGER BOT':'CHAINSAW LOGGER BOT'):'LOGGER GUARD',humanEnemy:!tool,hunter:false,boss:false,scale:tool?.94:1,hp:tool?100:125,enemyWeapon:tool?null:'rifle',armor:tool?'#ba7644':'#626c52'});bots.push(b)
 }
 bots.push(bbGresEnemy(2210,safeGround(-30,-40),{gresKind:'church',name:'CHURCH HUNTER · BOSS',hunter:true,boss:true,humanEnemy:false,scale:1.55,hp:600,armor:'#8b9673'}));
 bots.push(bbGresEnemy(2211,safeGround(-43,-40),{gresKind:'church',name:'MINIGUN MINI-BOSS',hunter:false,boss:false,objectiveBoss:true,humanEnemy:true,scale:1.12,hp:320,enemyWeapon:'minigun',armor:'#675773'}));
 pickups=[[-26,-15],[-18,-27],[-48,-24],[34,39],[-47,-30],[-26,-38]].map(([x,z],i)=>({...safeGround(x,z),kind:i%2?'ammo':'health',color:i%2?'#ffd786':'#74ffc0',cd:0}));
 announce('GRESFORD · RESTORE THE YEW & RECOVER THE BELLS · NO TIME LIMIT');
};
const bbGresAssetsBase=initAssets;initAssets=function(...args){if(bbGresActive()){captureAssets=[];return}return bbGresAssetsBase(...args)};
const bbGresEduBase=eduInit;eduInit=function(...args){if(bbGresActive())return;return bbGresEduBase(...args)};
const bbGresFinalBoss=finalBossUpdate;finalBossUpdate=function(dt){return bbGresActive()?false:bbGresFinalBoss(dt)};
const bbGresFinishBase=finishMission;
finishMission=function(win,...args){if(bbGresActive()&&bbGresRun){if(!win)return;if(!bbGresRun.restored||!bbGresRun.collected||bots.some(b=>b.gresKind==='church'&&b.hp>0))return}return bbGresFinishBase(win,...args)};
const bbGresBotBase=updateBot;
updateBot=function(b,dt){
 if(!bbGresActive()||!b.gresKind)return bbGresBotBase(b,dt);
 if(b.hp<=0)return;
 for(const k of ['flash','freeze','dogStun','taserT','captureT','cooldown','dogGrabCD','dogImmune'])b[k]=Math.max(0,(b[k]||0)-dt);
 b.moving=false;b.walk=0;
 if(b.freeze||b.dogStun||b.taserT||b.captureT||b.dogHolding)return;
 if(b.gresTool){b.yaw=Math.atan2(bbGresTree.x-b.x,bbGresTree.z-b.z);return}
 const d=dist(b,player);
 b.yaw=Math.atan2(player.x-b.x,player.z-b.z);
 const inside=player.x>-50&&player.x<-24&&player.z>-46.2&&player.z<-33.8;
 const allowed=b.gresKind==='church'?inside:d<22;
 if(!allowed)return;
 if(b.cooldown<=0&&lineClear(V(b.x,b.y+1.35*(b.scale||1),b.z),eye())){botFire(b);b.cooldown=Math.max(.25,b.cooldown||1.5)}
 // Keep the church and tree guards with their objective, with short lateral motion.
 if(b.gresKind==='church'&&d>3&&d<15){const direction=Math.sin(matchElapsed*.76+b.id)*dt*1.35,oldX=b.x,oldZ=b.z;translate(b,direction,0,.8*(b.scale||1));if(Math.abs(b.x-b.home.x)>2.0||Math.abs(b.z+40)>1.1){b.x=oldX;b.z=oldZ}else{b.moving=Math.abs(b.x-oldX)>.002;b.walk=matchElapsed*6}}
};
function bbGresImpact(r,b){
 const a=Math.atan2(b.x-bbGresTree.x,b.z-bbGresTree.z),y=r.damage<70?1.93+(b.id%2)*.20:1.06;
 for(let i=0;i<3;i++){const spread=(i-1)*.14;r.dust.push({x:bbGresTree.x+Math.sin(a+spread)*1.52,z:bbGresTree.z+Math.cos(a+spread)*1.5,y:y+i*.072,age:0,vx:Math.sin(a+spread)*.36,vz:Math.cos(a+spread)*.36,size:.07+i*.025})}
 if(r.dust.length>30)r.dust.splice(0,r.dust.length-30);
}
function bbGresPrayer(r){
 r.praying=true;r.prayerT=0;r.beforeCrouch=!!player.crouched;
 const p=safeGround(bbGresTree.x,bbGresTree.z+6.5);Object.assign(player,p,{vy:0,crouched:true,pitch:-.10,yaw:Math.atan2(p.x-bbGresTree.x,p.z-bbGresTree.z)});
 stopInput();announce('THE YEW IS SAFE · A PRAYER FOR RESTORATION');
}
const bbGresUpdateBase=updateMission;
updateMission=function(dt){
 if(!bbGresActive()||!bbGresRun)return bbGresUpdateBase(dt);
 const r=bbGresRun;matchElapsed+=dt;clock=600;rivalScore=0;r.points=bbGresPoints();
 for(const p of r.dust)p.age+=dt;r.dust=r.dust.filter(p=>p.age<.48);
 const treeGuards=bots.filter(b=>b.gresKind==='tree'&&b.hp>0),churchGuards=bots.filter(b=>b.gresKind==='church'&&b.hp>0);
 if(!r.restored&&!r.praying){
  for(const b of treeGuards){if(!b.gresTool||b.freeze||b.captureT||b.dogStun||b.taserT||b.dogHolding)continue;b.hitCD-=dt;
   if(b.hitCD<=0){b.hitCD=b.gresTool==='chainsaw'?.8:1.35;r.damage=Math.min(100,r.damage+(b.gresTool==='chainsaw'?.85:1.15));bbGresImpact(r,b)}
  }
  r.tree=100-r.damage;
  if(!treeGuards.length)bbGresPrayer(r);
 }
 if(r.praying){
  r.prayerT+=dt;stopInput();player.crouched=true;player.pitch=-.10;
  if(r.prayerT<2)return true;
  r.praying=false;r.restored=true;r.damageBefore=r.damage;r.damage=0;r.tree=100;r.dust=[];player.crouched=r.beforeCrouch;player.pitch=0;player.yaw=Math.atan2(bbGresTree.x-player.x,bbGresTree.z-player.z);bbGresFence();announce('YEW RESTORED · PROTECTIVE FENCE ERECTED');return true;
 }
 if(!r.collected&&dist(player,bbGresBells)<1.7&&player.x>-28&&player.x<-24&&player.z>-42&&player.z<-38){r.collected=true;r.bells=100;announce('CHURCH BELLS RECOVERED')}
 if(r.restored&&r.collected&&!churchGuards.length){
  if(!r.rewarded){r.rewarded=true;r.points=bbGresPoints();creditCoins(5000,'mission');if(eligibleCareer())gainXP(r.points);save()}
  if(!r.tourDone){bbJoshBegin(r);return true}
  finishMission(true,'GRESFORD PROTECTED · YEW RESTORED & BELLS RECOVERED');return !!finishResult;
 }
 return false;
};
const bbGresObjectiveBase=objectiveTarget;
objectiveTarget=function(...args){
 if(!bbGresActive()||!bbGresRun)return bbGresObjectiveBase(...args);
 if(finishResult)return null;const r=bbGresRun,targets=[];
 const g=bbGresYard;if(player.x<g.L||player.x>g.R||player.z<g.B||player.z>g.F){const gates=[{p:{x:g.front,z:g.F-.7,y:0},name:'CHURCHYARD FRONT GATE'},{p:{x:g.R-.7,z:g.side,y:0},name:'CHURCHYARD SIDE GATE'}];return gates.sort((a,b)=>dist(player,a.p)-dist(player,b.p))[0]}
 if(!r.restored)targets.push({p:bbGresTree,name:r.praying?'PRAYER':'PROTECT THE ANCIENT YEW'});
 if(!r.collected||bots.some(b=>b.gresKind==='church'&&b.hp>0)){
  const inside=player.x>-50.3&&player.x<-23.8&&player.z>-46.3&&player.z<-33.5;
  if(!inside){const door=player.z<-46.3?{x:-48.3,z:-46.3,y:0}:{x:-45.8,z:-33.6,y:0};targets.push({p:door,name:'CHURCH · RECOVER THE BELLS'})}
  else{if(!r.collected)targets.push({p:bbGresBells,name:'COLLECT BELLS FROM ALTAR'});for(const b of bots)if(b.gresKind==='church'&&b.hp>0)targets.push({p:b,name:b.name})}
 }
 return targets.sort((a,b)=>dist(player,a.p)-dist(player,b.p))[0]||null;
};
function bbGresFenceMesh(){
 const x=bbGresTree.x,z=bbGresTree.z,R=5.1;
 for(const s of [-1,1]){for(let v=-R;v<=R+.01;v+=.34){box(x+s*R,0,z+v,.075,1.75,.075,'#3b4545');if(Math.abs(v)<.18||Math.abs(Math.abs(v)-R)<.2)box(x+s*R,0,z+v,.15,1.93,.15,'#4c5a59')}
 for(const y of [.40,1.48])box(x+s*R,y,z,.105,.095,2*R,'#576362')}
 for(let v=-R;v<=R+.01;v+=.34){box(x+v,0,z-R,.075,1.75,.075,'#3b4545');if(Math.abs(v)>1.4)box(x+v,0,z+R,.075,1.75,.075,'#3b4545')}
 for(const y of [.40,1.48]){box(x,y,z-R,2*R,.095,.105,'#576362');for(const s of [-1,1])box(x+s*3.25,y,z+R,3.7,.095,.105,'#576362')}
}
function bbGresLoggerTool(b){
 const t=Math.sin(matchElapsed*(b.gresTool==='axe'?5:12)+b.id),r=bbGresRun,y=r?.damage>=70?.78:1.65;
 if(b.gresTool==='chainsaw'){local(b,.22,y,.61+t*.025,.38,.28,.38,'#ce752d');local(b,.22,y+.09,1.20+t*.04,.13,.13,.92,'#b9bdb7');for(let i=0;i<6;i++)local(b,.22,y+.045,  .91+i*.125+t*.04,.16,.055,.042,'#505652');local(b,.22,y+.28,.55,.27,.075,.09,'#263433')}
 else{local(b,.26,y-.26+t*.12,.86,.10,.83,.10,'#ac8150');local(b,.26,y+.46+t*.12,1.0,.36,.22,.29,'#b0b9b7');local(b,.26,y+.45+t*.12,1.18,.37,.19,.10,'#d9dfd8')}
}
const bbGresRobotBase=robotModel;
robotModel=function(b,...args){
 if(map!==bbGresMap||!b.gresTool)return bbGresRobotBase(b,...args);
 if(b.hp<=0)return;
 const metal=b.flash>0?'#fff0ac':b.freeze>0?'#99d7ee':'#87989a',body='#b87844',dark='#384646',t=Math.sin(matchElapsed*(b.gresTool==='axe'?5:12)+b.id),arm=bbGresRun?.damage>=70?.85:1.53;
 for(const s of [-1,1]){local(b,s*.25,.08,0,.30,.53,.33,metal);local(b,s*.25,0,.10,.38,.17,.48,dark);local(b,s*.50,.85,.12,.27,.45,.34,body);local(b,s*.28,arm-.13+(b.gresTool==='axe'?t*.12:t*.02),.52,.24,.24,.65,metal)}
 local(b,0,.62,0,.83,.74,.56,body);local(b,0,.84,.31,.53,.12,.09,dark);local(b,0,1.37,0,.63,.53,.58,metal);local(b,0,1.62,.30,.54,.12,.08,dark);local(b,0,1.65,.35,.38,.04,.04,'#e5b76d');local(b,0,1.90,0,.44,.13,.44,body);
};
const bbGresDynamicBase=dynamicGeometry;
dynamicGeometry=function(...args){
 const base=bbGresDynamicBase(...args);if(map!==bbGresMap)return base;
 const previous=vertices;vertices=[];
 try{const r=bbGresRun;bbGresTreeMesh(bbGresTree.x,bbGresTree.z,true);
  if(r?.restored)bbGresFenceMesh();
  if(!r?.collected||r?.tour)bbGresHangingBells();
  for(const b of bots)if(b.hp>0&&b.gresTool)bbGresLoggerTool(b);
  for(const p of r?.dust||[]){const s=p.size*(1+p.age*1.1);box(p.x+p.vx*p.age,p.y+p.age*.4,p.z+p.vz*p.age,s,s,s,'#c6a677')}
  const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out;
 }finally{vertices=previous}
};
const bbGresHandsBase=firstPersonStrikeGeometry;
firstPersonStrikeGeometry=function(...args){
 if(!bbGresActive()||!bbGresRun?.praying)return bbGresHandsBase(...args);
 const prev=vertices;vertices=[];try{
  for(const s of [-1,1]){roundSegment(V(s*.37,-.69,.34),V(s*.09,-.27,.88),.105,.086,'#394b45',8);roundSegment(V(s*.068,-.29,.86),V(s*.037,.09,.97),.074,.052,'#c39472',8);for(let i=0;i<3;i++)box(s*.036,-.01+i*.07,.98,.067,.10,.10,'#d4a481')}
  return new Float32Array(vertices)
 }finally{vertices=prev}
};
const bbGresMapBase=tacticalMap;
tacticalMap=function(px,pz){bbGresMapBase(px,pz);if(map===bbGresMap){mapPin(px,pz,bbGresTree,'#9ee68c','YEW',true);mapPin(px,pz,bbGresBells,'#f5ca64','BELLS',true);mapPin(px,pz,bbGresStart,'#72c8eb','LAKE',false);mapPin(px,pz,{x:-75,z:-46},'#e3b27c','INN',false);mapPin(px,pz,{x:-88,z:-59.5},'#b8d8a6','HILL',false)}};
const bbGresHUD=document.createElement('div');bbGresHUD.id='bbGresDefence';bbGresHUD.hidden=true;bbGresHUD.innerHTML='<div id="bbGresPhase"></div><div class="bbGresMeter"><span>ANCIENT YEW</span><b id="bbGresTreeHP"></b><i><em id="bbGresTreeBar"></em></i></div><div class="bbGresMeter"><span>CHURCH BELLS</span><b id="bbGresBellHP"></b><i><em id="bbGresBellBar"></em></i></div>';
$('hud').appendChild(bbGresHUD);
const bbGresCSS=document.createElement('style');bbGresCSS.textContent='#bbGresDefence[hidden]{display:none!important}#bbGresDefence{position:absolute;z-index:8;top:100px;right:12px;width:190px;max-width:37%;background:#102630e8;color:#f7f5e8;border:1px solid #9eb88d;border-radius:9px;padding:8px;pointer-events:none;font:800 11px system-ui;box-shadow:0 4px 14px #0004}#bbGresPhase{color:#f2cf76;margin-bottom:6px;font-size:11px}.bbGresMeter{display:grid;grid-template-columns:1fr auto;gap:3px;margin-top:5px}.bbGresMeter i{display:block;grid-column:1/-1;height:6px;border-radius:5px;background:#293d40;overflow:hidden}.bbGresMeter em{display:block;height:100%;background:#8bda8a;transition:width .2s}.bbGresMeter:last-child em{background:#e2b957}@media(max-width:650px){#bbGresDefence{top:100px;right:6px;padding:5px;font-size:9px;width:130px}#bbGresPhase{font-size:9px}}';document.head.appendChild(bbGresCSS);
const bbGresHUDBase=updateHUD;
updateHUD=function(...args){
 bbGresHUDBase(...args);const r=bbGresRun,active=bbGresActive()&&r&&!finishResult;bbGresHUD.hidden=!active;if(!active)return;
 $('bbGresPhase').textContent=r.praying?'PRAYING · RESTORING THE YEW':r.points+' BONUS PTS · NO TIME LIMIT';$('bbGresTreeHP').textContent=r.restored?'RESTORED':Math.ceil(r.tree)+'% · '+bots.filter(b=>b.gresKind==='tree'&&b.hp>0).length+' LEFT';$('bbGresBellHP').textContent=(r.collected?'COLLECTED':'ON ALTAR')+' · '+bots.filter(b=>b.gresKind==='church'&&b.hp>0).length+' BOSSES';
 $('bbGresTreeBar').style.width=r.tree+'%';$('bbGresBellBar').style.width=r.bells+'%';$('roundLabel').textContent='GRESFORD · HERITAGE DEFENCE';$('clock').textContent=Math.floor(matchElapsed/60)+':'+String(Math.floor(matchElapsed)%60).padStart(2,'0');
};
const bbGresLobbyBase=lobby;
lobby=function(...args){const out=bbGresLobbyBase(...args);if(mode!=='play'){bbGresHUD.hidden=true;bbGresUnfence();bbGresRun=null}return out};
const bbGresSettleBase=settleVictory;
settleVictory=function(...args){const result=bbGresSettleBase(...args);if(map===bbGresMap&&bbGresRun){result.match='Gresford · Heritage Defence';result.gresHeritage={tree:Math.ceil(bbGresRun.tree),bells:Math.ceil(bbGresRun.bells),points:bbGresRun.points,seconds:Math.floor(matchElapsed)}}return result};
const bbGresVictoryBase=showVictory;
showVictory=function(r){bbGresVictoryBase(r);if(r.gresHeritage){$('victoryNote').textContent='Ancient yew restored · Bells recovered · '+r.gresHeritage.points+' bonus points earned in '+r.gresHeritage.seconds+' seconds.'}};
const bbGresBtn=document.createElement('button');bbGresBtn.type='button';bbGresBtn.className='choice';bbGresBtn.dataset.map=String(bbGresMap);bbGresBtn.innerHTML='EARN CASH · Gresford<small>Lake to churchyard · protect the ancient yew and bells</small>';bbGresBtn.onclick=()=>launchLocationGame(bbGresMap);
const bbGresCityButton=document.querySelector('.game-contracts [data-map="15"]');if(bbGresCityButton)bbGresCityButton.after(bbGresBtn);else document.querySelector('.game-contracts')?.appendChild(bbGresBtn);


const bbGresSkyBase=skyState;
skyState=function(...args){return map===bbGresMap?{phase:.83,top:'#79b6de',horizon:'#e0e7d6',fog:'#a6c3ac',night:0,day:1,name:'GRESFORD DAYLIGHT'}:bbGresSkyBase(...args)};


const bbGresRenderWorldBase=renderWorld;
renderWorld=function(c){
 if(map!==bbGresMap)return bbGresRenderWorldBase(c);
 ensureBattleMesh();if(contextLost(gl||soft)){requestRendererRepair('Graphics context lost');return}
 c.farClip=gl?(lite()?68:85):48;c.fogNear=gl?22:12;c.fogFar=gl?76:44;
 const state=skyState(),skyOK=drawSky(c,state),fog=blendColor(arenas[map].fog,state.fog,.60);
 worldDaylight=1;worldLightDirection=unit(V(-.46,.84,.28));
 const dy=dynamicGeometry(),gun=mode==='play'&&!localPlaying()&&!replayDraw&&!playerPitRescue?firstPersonStrikeGeometry():null,tiles=cityVisibleTiles(c);
 if(lastSkyLabel!==state.name){const label=$('skyLabel');if(label)label.textContent=state.name;lastSkyLabel=state.name}
 if(gl){
  if(skyOK)gl.clearColor(0,0,0,0);else gl.clearColor(...rgb(state.top),1);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  glDraw(staticMesh,bufStatic,c,fog,true,true,tiles);glDraw(dy,bufDynamic,c,fog,true);
  if(gun){gl.clear(gl.DEPTH_BUFFER_BIT);glDraw(gun,bufDynamic,gameCameraScale(makeCamera(V(0,0,0),0,0,false)),fog,false)}
 }else if(soft){
  if(skyOK)soft.clearRect(0,0,W,H);else{soft.fillStyle=state.top;soft.fillRect(0,0,W,H)}
  softDraw([...tiles.map(t=>staticMesh.subarray(t.start,t.start+t.count)),dy],c,fog,true);
  if(gun)softDraw([gun],gameCameraScale(makeCamera(V(0,0,0),0,0,false)),fog,false);
 }
};


/* v20 — community allies actively defend the Forest Guardians escort. */
function bbForestWeapon(p){return p.teamIndex%2===0?'spear':'bow'}
tribeDefense=function(p,dt){
 const r=extractionRun;if(!r||r.step!=='escort'||p.boarded||p.hp<=0)return;
 const kind=bbForestWeapon(p),range=kind==='bow'?22:15;
 p.gunCD=Math.max(0,(p.gunCD||0)-dt);p.bbFireT=Math.max(0,(p.bbFireT||0)-dt);
 if(p.gunCD>0)return;
 const from=V(p.x,p.y+1.32,p.z);
 const target=bots.filter(b=>b.hp>0&&!b.tribeCaptured&&dist(p,b)<range&&lineClear(from,V(b.x,b.y+1.16,b.z)))
  .sort((a,b)=>dist(p,a)-dist(p,b))[0];
 if(!target)return;
 const to=V(target.x,target.y+1.16,target.z),d=dist(p,target);
 p.gunCD=kind==='bow'?1.35+Math.random()*.5:2.1+Math.random()*.65;
 p.bbFireT=.42;p.bbFireYaw=Math.atan2(to.x-from.x,to.z-from.z);p.yaw=p.bbFireYaw;
 r.bbForestProjectiles??=[];
 r.bbForestProjectiles.push({from,to,point:{...from},prev:{...from},kind,target,t:0,duration:Math.max(.21,d/(kind==='bow'?34:25)),damage:kind==='bow'?26:38});
 sound(kind==='bow'?315:220,'triangle',.065,.018);
};
const bbEscortUpdate20=tribeUpdate;
tribeUpdate=function(r,dt){
 const out=bbEscortUpdate20(r,dt);
 if(!r||r.step!=='escort'){if(r)r.bbForestProjectiles=[];return out}
 for(const p of r.tribe)if(p.bbFireT>0&&!p.boarded&&p.hp>0)p.yaw=p.bbFireYaw;
 const list=r.bbForestProjectiles||[];
 for(let i=list.length-1;i>=0;i--){
  const a=list[i],b=a.target;
  if(!b||b.hp<=0){list.splice(i,1);continue}
  a.t+=dt;const u=Math.min(1,a.t/a.duration),end=V(b.x,b.y+1.16,b.z);
  const next=V(a.from.x+(end.x-a.from.x)*u,a.from.y+(end.y-a.from.y)*u+Math.sin(u*Math.PI)*(a.kind==='spear'?1.0:.42),a.from.z+(end.z-a.from.z)*u);
  if(!lineClear(a.point,next)){list.splice(i,1);continue}
  a.prev=a.point;a.point=next;
  if(u>=1){hitBot(b,a.damage,false,false,'forest-guardian');list.splice(i,1)}
 }
 return out;
};
function bbForestWorldPoint(a,x,y,z){
 const sy=Math.sin(a.yaw),cy=Math.cos(a.yaw);
 return V(a.x+x*cy+z*sy,a.y+y,a.z-x*sy+z*cy);
}
function bbForestSpear(a,held=true){
 const thrust=a.bbFireT>0,tail=thrust?bbForestWorldPoint(a,.36,1.24,-.70):bbForestWorldPoint(a,.38,.14,.18),
 tip=thrust?bbForestWorldPoint(a,.36,1.37,1.05):bbForestWorldPoint(a,.38,2.16,.18);
 const d=unit(sub(tip,tail)),point=add(tip,mul(d,.29));
 roundSegment(tail,tip,.038,.03,'#89613a',6);roundSegment(tip,point,.10,.008,'#c4c8bb',5);
}
function bbForestBow(a){
 const pts=[[-.12,1.88,.25],[.22,1.68,.45],[.35,1.35,.52],[.23,1.02,.43],[-.12,.81,.25]].map(([x,y,z])=>bbForestWorldPoint(a,x+.32,y,z));
 for(let i=0;i<pts.length-1;i++)roundSegment(pts[i],pts[i+1],.043,.038,'#9f7848',5);
 const mid=bbForestWorldPoint(a,.10,1.35,a.bbFireT>0?-.12:.25);
 roundSegment(pts[0],mid,.009,.009,'#ded0ae',4);roundSegment(mid,pts[4],.009,.009,'#ded0ae',4);
 if(a.bbFireT>0){const tip=bbForestWorldPoint(a,.49,1.35,.92);roundSegment(mid,tip,.018,.014,'#bca16b',5)}
 // Quiver and feather tips.
 local(a,-.22,.77,-.23,.22,.57,.24,'#72533b');for(let i=0;i<3;i++)local(a,-.28+i*.09,1.30,-.24,.025,.36,.025,'#d1b58a');
}
const bbEscortGeometry20=tribeGeometry;
tribeGeometry=function(r){
 if(r?.step!=='escort')return bbEscortGeometry20(r);
 const orig=local,crew=new Set(r.tribe);
 local=function(a,x,y,z,w,h,d,c,...rest){
  if(crew.has(a)&&((Math.abs(x-.34)<.001&&w===.075&&h===2.1)||(Math.abs(x-.35)<.001&&(w===.055||w===.035)&&Math.abs(y-.72)<.001)))return;
  return orig(a,x,y,z,w,h,d,c,...rest);
 };
 try{bbEscortGeometry20(r)}finally{local=orig}
 for(const a of r.tribe){if(a.boarded||a.hp<=0)continue;if(bbForestWeapon(a)==='spear')bbForestSpear(a);else bbForestBow(a)}
 for(const a of r.bbForestProjectiles||[]){
  const d=unit(sub(a.point,a.prev)),L=a.kind==='spear'?1.45:.75,tail=add(a.point,mul(d,-L)),tip=a.point,base=add(tip,mul(d,-.21));
  roundSegment(tail,base,a.kind==='spear'?.035:.018,a.kind==='spear'?.025:.014,'#a47843',5);
  roundSegment(base,tip,a.kind==='spear'?.085:.047,.005,'#d6d5c6',5);
  if(a.kind==='bow'){const f=add(tail,mul(d,.14));roundSegment(tail,f,.047,.018,'#d5c6a3',4)}
 }
};


/* v21: use the native first-person renderer for Forest Guardians' Chinook finale. */
const bbFpsStage=$('stage'),bbFpsUI=document.createElement('div');
bbFpsUI.id='bbChinookFPS';bbFpsUI.hidden=true;
bbFpsUI.innerHTML='<div class="bb-flight-top"><div class="bb-flight-instruments"><strong>CHINOOK GUNSHIP</strong><div id="bbFlightPhase"></div><div class="bb-flight-values"><span>ALT <b id="bbAlt"></b></span><span>SPEED <b id="bbSpeed"></b></span><span>DIST <b id="bbDist"></b></span></div><div id="bbFlightWeapon"></div></div><div class="bb-flight-options"><button type="button" id="bbFlightFull" aria-label="Full screen">⛶ FULL SCREEN</button><button type="button" id="bbFlightAuto" hidden>AUTO LAND</button></div></div><div id="bbFlightNotice" role="status"></div><div class="bb-flight-bottom"><div class="bb-flight-direction"><button type="button" data-fly="left" aria-label="Steer left">◀</button><button type="button" data-fly="climb">▲ CLIMB</button><button type="button" data-fly="right" aria-label="Steer right">▶</button><button type="button" data-fly="faster">+ SPEED</button></div><div class="bb-flight-action"><div class="bb-flight-land"><button type="button" data-fly="descend">▼ DESCEND</button><button type="button" data-fly="slower">− SLOW DOWN</button></div><button type="button" id="bbFlightFire" aria-label="Fire helicopter weapon">FIRE</button></div></div><div class="bb-flight-hint">W/S speed · A/D steer · Q descend · E climb · mouse / X fire</div>';
bbFpsStage.appendChild(bbFpsUI);
const bbFpsCSS=document.createElement('style');
bbFpsCSS.textContent='#stage.bb-chinook-view #tribePanel,#stage.bb-chinook-view #hud,#stage.bb-chinook-view #touch,#stage.bb-chinook-view #fullHint,#stage.bb-chinook-view #mobileControlsToggle,#stage.bb-chinook-view #pauseOpen{display:none!important}#bbChinookFPS[hidden],#bbChinookFPS [hidden]{display:none!important}#bbChinookFPS{position:absolute;inset:0;z-index:70;pointer-events:none;color:#eafff9;font:800 14px system-ui;touch-action:none}.bb-flight-top{position:absolute;top:12px;left:12px;right:12px;display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.bb-flight-instruments{background:#0c2632dc;border:1px solid #9fd3c6;border-radius:9px;box-shadow:0 4px 12px #0004;padding:10px 12px;min-width:200px;max-width:72%}.bb-flight-instruments strong{font-size:16px;letter-spacing:.04em;color:#9ff4d1}.bb-flight-values{display:flex;gap:13px;margin:4px 0;white-space:nowrap;font-size:12px}.bb-flight-values b{color:#fff4b4}.bb-flight-options{display:grid;gap:7px;justify-items:end}.bb-flight-options button,.bb-flight-bottom button{pointer-events:auto;touch-action:none;border:1px solid #8abac3;background:#173c4cdd;color:#effff8;font:900 13px system-ui;border-radius:11px;min-height:44px;padding:7px 12px;box-shadow:0 3px 10px #0005}.bb-flight-bottom button:active,.bb-flight-bottom button.bb-held{background:#9ee9d8;color:#15353b}.bb-flight-bottom{position:absolute;bottom:28px;left:14px;right:14px;display:flex;justify-content:space-between;align-items:flex-end;gap:10px}.bb-flight-direction{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.bb-flight-direction button:last-child{grid-column:1/-1}.bb-flight-action{display:flex;align-items:flex-end;gap:8px}.bb-flight-land{display:grid;gap:6px}.bb-flight-bottom #bbFlightFire{width:90px;height:90px;border-radius:50%;background:#bd6235ed;border:2px solid #ffe2a1;font-size:20px;color:#fff8e6}.bb-flight-bottom #bbFlightFire:active,.bb-flight-bottom #bbFlightFire.bb-held{background:#ffbd66;color:#482712}.bb-flight-bottom #bbFlightFire:disabled{opacity:.42}.bb-flight-hint{position:absolute;bottom:5px;left:0;right:0;text-align:center;color:#e1f3ed;text-shadow:0 1px 5px #000;font-size:11px}#bbFlightNotice{position:absolute;left:50%;top:18%;transform:translateX(-50%);max-width:72%;text-align:center;white-space:normal;background:#102b39cf;padding:6px 10px;border-radius:6px;color:#fff0bc;font-size:13px}#bbFlightNotice:empty{display:none}@media(max-width:750px),(max-height:520px){.bb-flight-top{top:6px;left:6px;right:6px}.bb-flight-instruments{padding:6px 7px;min-width:150px;font-size:10px}.bb-flight-instruments strong{font-size:12px}.bb-flight-values{gap:7px;font-size:10px}.bb-flight-options button,.bb-flight-bottom button{min-height:40px;padding:5px 6px;font-size:10px}.bb-flight-bottom{bottom:10px;left:7px;right:7px;gap:4px}.bb-flight-bottom #bbFlightFire{width:71px;height:71px;font-size:16px}.bb-flight-direction,.bb-flight-land{gap:4px}.bb-flight-action{gap:4px}.bb-flight-hint{display:none}#bbFlightNotice{top:22%;font-size:10px;max-width:66%}}';
document.head.appendChild(bbFpsCSS);
const bbFpsActive=()=>tribeModal?.kind==='flight'&&tribeModal.bbFps;
let bbFpsTerrain=null,bbFpsTerrainGL=null,bbFpsKeys=new Set(),bbFpsPointer=null,bbFpsHeld=new Set();
function bbFpsClearInput(){bbFpsKeys.clear();bbFpsHeld.clear();bbFpsPointer=null;const m=tribeModal;if(m?.bbFps){m.fireHeld=m.fireKey=m.firePad=false;m.bbPadX=m.bbPadY=m.bbPadRX=m.bbPadRY=0}bbFpsUI.querySelectorAll('.bb-held').forEach(b=>b.classList.remove('bb-held'))}
function bbFpsClose(){
 bbFpsClearInput();bbFpsUI.hidden=true;bbFpsStage.classList.remove('bb-chinook-view');
 if(document.pointerLockElement===canvas)try{document.exitPointerLock()}catch{}
 if(bbFpsTerrain)for(const tile of bbFpsTerrain)if(tile.buffer&&tile.ctx===gl)try{gl.deleteBuffer(tile.buffer)}catch{}
 bbFpsTerrain=null;bbFpsTerrainGL=null;
 layoutDirty=true;skyPaintAt=-Infinity;
}
const bbFpsResetBase=tribeModalReset;
tribeModalReset=function(...args){if(bbFpsActive()||!bbFpsUI.hidden)bbFpsClose();return bbFpsResetBase(...args)};
const bbFpsOpenBase=tribeFlightOpen;
tribeFlightOpen=function(r){
 if(tribeModal)return;
 bbFpsOpenBase(r);const m=tribeModal;if(!m?.bbChinook)return;
 m.bbFps=true;m.bbPitch=0;m.bbNextInput=0;
 bbFpsStage.classList.add('bb-chinook-view');bbFpsUI.hidden=false;bbFpsClearInput();layoutDirty=true;skyPaintAt=-Infinity;
 $('bbFlightFire').disabled=true;
};
$('bbFlightFull').onclick=()=>tribeCinemaToggle();
$('bbFlightAuto').onclick=()=>{if(bbFpsActive())tribeFlightControl('autoland')};
function bbFpsButton(btn,action){
 btn.addEventListener('pointerdown',ev=>{
  if(!bbFpsActive()||btn.disabled)return;ev.preventDefault();ev.stopPropagation();try{btn.setPointerCapture(ev.pointerId)}catch{}
  btn.classList.add('bb-held');bbFpsHeld.add(action);
  if(action==='fire'){tribeModal.fireHeld=true;pilotFire(tribeModal)}else{tribeFlightControl(action);tribeModal.bbNextInput=tribeModal.t+.24}
 });
 const release=ev=>{if(ev)ev.stopPropagation();btn.classList.remove('bb-held');bbFpsHeld.delete(action);if(action==='fire'&&bbFpsActive())tribeModal.fireHeld=false};
 for(const name of ['pointerup','pointercancel','lostpointercapture'])btn.addEventListener(name,release);
 btn.addEventListener('click',ev=>{ev.preventDefault();if(ev.detail===0&&bbFpsActive()&&!btn.disabled){if(action==='fire')pilotFire(tribeModal);else tribeFlightControl(action)}});
}
bbFpsUI.querySelectorAll('[data-fly]').forEach(b=>bbFpsButton(b,b.dataset.fly));bbFpsButton($('bbFlightFire'),'fire');
const bbKeyActions={w:'faster',s:'slower',a:'left',d:'right',q:'descend',e:'climb',arrowup:'climb',arrowdown:'descend',arrowleft:'left',arrowright:'right'};
window.addEventListener('keydown',ev=>{
 if(!bbFpsActive())return;const k=ev.key.toLowerCase(),action=bbKeyActions[k];
 if(!action&&k!==' '&&k!=='f')return;ev.preventDefault();ev.stopImmediatePropagation();
 if(k===' '||k==='f'){tribeModal.fireKey=true;if(!ev.repeat)pilotFire(tribeModal);return}
 if(!bbFpsKeys.has(k)){bbFpsKeys.add(k);tribeFlightControl(action);tribeModal.bbNextInput=tribeModal.t+.23}
},true);
window.addEventListener('keyup',ev=>{if(!bbFpsActive())return;const k=ev.key.toLowerCase();if(!bbKeyActions[k]&&k!==' '&&k!=='f')return;ev.preventDefault();ev.stopImmediatePropagation();bbFpsKeys.delete(k);if(k===' '||k==='f')tribeModal.fireKey=false},true);
function bbFpsAim(dx,dy){const m=tribeModal;if(!m?.bbFps||['boarding','takeoff'].includes(m.stage))return;m.autoLand=false;m.heading=clamp(m.heading+dx*.145,-48,48);m.bbPitch=clamp(m.bbPitch-dy*.0026,-.64,.55)}
bbFpsStage.addEventListener('pointerdown',ev=>{
 if(!bbFpsActive()||!['world','effects','skyCanvas'].includes(ev.target.id))return;
 if(ev.pointerType==='mouse'&&ev.button!==0)return;
 ev.preventDefault();ev.stopImmediatePropagation();bbFpsPointer={id:ev.pointerId,x:ev.clientX,y:ev.clientY,type:ev.pointerType};
 if(ev.pointerType==='mouse'){tribeModal.fireHeld=true;pilotFire(tribeModal);if(document.pointerLockElement!==canvas)try{canvas.requestPointerLock?.()?.catch?.(()=>{})}catch{}}
 try{ev.target.setPointerCapture(ev.pointerId)}catch{}
},true);
window.addEventListener('pointermove',ev=>{
 if(!bbFpsActive())return;
 if(document.pointerLockElement===canvas&&ev.pointerType==='mouse'){bbFpsAim(ev.movementX||0,ev.movementY||0);return}
 if(bbFpsPointer?.id===ev.pointerId){bbFpsAim(ev.clientX-bbFpsPointer.x,ev.clientY-bbFpsPointer.y);bbFpsPointer.x=ev.clientX;bbFpsPointer.y=ev.clientY}
},true);
function bbFpsReleasePointer(ev){if(!bbFpsActive()||bbFpsPointer?.id!==ev.pointerId)return;if(bbFpsPointer.type==='mouse')tribeModal.fireHeld=false;bbFpsPointer=null}
window.addEventListener('pointerup',bbFpsReleasePointer,true);window.addEventListener('pointercancel',bbFpsReleasePointer,true);window.addEventListener('mouseup',ev=>{if(bbFpsActive()&&ev.button===0&&bbFpsPointer?.type==='mouse'){tribeModal.fireHeld=false;bbFpsPointer=null}},true);
window.addEventListener('blur',()=>{if(bbFpsActive())bbFpsClearInput()});
document.addEventListener('pointerlockchange',()=>{if(bbFpsActive()&&document.pointerLockElement!==canvas&&bbFpsPointer?.type==='mouse'){tribeModal.fireHeld=false;bbFpsPointer=null}});
const bbFpsPadBase=readPad;
readPad=function(g){
 if(!bbFpsActive())return bbFpsPadBase(g);
 const s=bbReadPad18(g);if(!s)return s;
 const b=s.buttons,m=tribeModal;
 b[13]=b[13]||b[1];b[4]=b[4]||b[3];b[1]=b[3]=false;
 m.bbPadX=padArmed?s.x:0;m.bbPadY=padArmed?s.y:0;m.bbPadRX=padArmed?s.rx:0;m.bbPadRY=padArmed?s.ry:0;m.bbPadAt=performance.now();
 s.x=s.y=s.rx=s.ry=0;return s;
};
function bbFpsControls(m,dt){
 const actions=new Set([...bbFpsHeld,...Array.from(bbFpsKeys,k=>bbKeyActions[k])]);
 const padFresh=performance.now()-(m.bbPadAt||0)<250,px=padFresh?m.bbPadX||0:0,py=padFresh?m.bbPadY||0:0,rx=padFresh?m.bbPadRX||0:0,ry=padFresh?m.bbPadRY||0:0;
 let steer=(actions.has('right')?1:0)-(actions.has('left')?1:0)+px+rx;
 if(!['boarding','takeoff'].includes(m.stage)){
  if(Math.abs(steer)>.1){m.autoLand=false;m.heading=clamp(m.heading+clamp(steer,-1,1)*54*dt,-48,48)}
  if(Math.abs(ry)>.1)m.bbPitch=clamp(m.bbPitch-ry*dt*.85,-.64,.55);
  if(m.t>=(m.bbNextInput||0)){
   if(py<-.35)actions.add('faster');if(py>.35)actions.add('slower');
   for(const a of ['faster','slower','climb','descend'])if(actions.has(a))tribeFlightControl(a);
   m.bbNextInput=m.t+.23;
  }
 }
}
const bbFpsDrawBase=tribeFlightDraw;
tribeFlightDraw=function(dt){
 const m=tribeModal;if(!m?.bbFps)return bbFpsDrawBase(dt);
 bbFpsControls(m,dt);bbFpsDrawBase(dt);
 if(!bbFpsActive())return;
 $('bbFlightPhase').textContent=$('tribeTime').textContent;
 $('bbAlt').textContent=Math.round(m.alt);$('bbSpeed').textContent=Math.round(m.speed);$('bbDist').textContent=Math.max(0,Math.round(m.remaining))+'m';
 $('bbFlightWeapon').textContent=(m.missiles?'HEAT-SEEKERS '+m.missiles+'/2':'MINIGUN READY')+' · HULL '+Math.round(m.hull)+'%';
 $('bbFlightNotice').textContent=$('tribeFeedback').textContent;
 const a=$('bbFlightAuto');a.hidden=m.stage!=='approach'||!m.combatCleared;a.textContent=m.autoLand?'CANCEL AUTO LAND':'AUTO LAND';
 $('bbFlightFire').disabled=m.stage!=='combat';
};
function bbFpsCamera(m){
 const c=makeCamera(V(m.x*.35,m.alt*.26+1.65,-m.remaining*.35),m.heading*Math.PI/180,m.bbPitch||0);
 c.farClip=gl?(lite()?125:170):85;c.fogNear=16;c.fogFar=gl?115:72;c.jungleFlight=true;
 return gameCameraScale(c);
}
function bbFpsEnemyWorld(m,e){
 const a=(e.bearing+Math.sin(m.combatT*.72+e.phase)*8)*Math.PI/180,d=37+5*Math.sin(m.combatT*.5+e.phase),alt=e.alt+Math.sin(m.combatT*.9+e.phase)*10;
 return {x:m.x*.35+Math.sin(a)*d,y:alt*.26+1.65,z:-m.remaining*.35+Math.cos(a)*d,yaw:Math.PI+a*.25,tandem:false,hits:Math.max(0,3-e.hp)*7,damageFlash:e.hitT||0};
}
const bbFpsEnemyPoseBase=pilotEnemyPose;
pilotEnemyPose=function(m,e){
 if(!m?.bbFps)return bbFpsEnemyPoseBase(m,e);
 const a=bbFpsEnemyWorld(m,e),c=bbFpsCamera(m),p=project(V(a.x,a.y+1.2,a.z),c);
 return {az:e.bearing,alt:e.alt,x:p?p.x/W*960:-4000,y:p?(p.y/H-.5)*480+177:-4000};
};
function bbFpsTerrainBuild(){
 if(bbFpsTerrain)return bbFpsTerrain;
 const saveVertices=vertices;bbFpsTerrain=[];
 try{
  for(let z=-500;z<100;z+=50){
   vertices=[];box(0,-.18,z+25,260,.18,50.1,'#73a354');
   const streamZ=z+25,riverX=57+Math.sin(z*.033)*13;
   box(riverX,.015,streamZ,7,.04,50.2,'#238caa');box(riverX-4,.01,streamZ,1,.04,50.2,'#91ad69');box(riverX+4,.01,streamZ,1,.04,50.2,'#91ad69');
   for(let xx=-105;xx<=105;xx+=13)for(let zz=z+6;zz<z+50;zz+=11){
    const x=xx+(pilotRand(xx*11+zz)-.5)*7,Z=zz+(pilotRand(zz*13+xx)-.5)*5,seed=Math.abs(Math.floor(xx*9+zz*3));
    if(Math.abs(x-riverX)<7||Z>-54&&Z<22&&Math.abs(x)<22||Z< -415&&Math.abs(x)<12)continue;
    const h=6+pilotRand(seed+7)*7,w=4.4+pilotRand(seed+29)*2.0;
    box(x,0,Z,.8,h,.8,seed%3?'#805334':'#94653e');
    if(seed%5===0)richTreeCrown(x,Z,h,1,seed);
    else{box(x,h-2.5,Z,w,2.3,w*.94,'#368537',seed*.13);box(x,h-.55,Z,w*.74,1.5,w*.78,'#65ac4b',seed*.17);for(let j=0;j<3;j++){const a=j*2.094+seed;box(x+Math.cos(a)*w*.3,h-2.2, Z+Math.sin(a)*w*.28,w*.44,1.25,w*.44,['#2d7938','#4d9c3d','#68b548'][j],a*.18)}}
   }
   // Landing strip in the actual 3D terrain; size matches the scoring area.
   if(z===-50){
    box(0,.04,-14,32,.09,28,'#515b5a');box(0,.14,-14,.27,.035,28,'#e8e6ce');
    for(const k of [-1,1]){box(k*15.5,.14,-14,.18,.04,28,'#e6e7d6');for(let n=0;n<7;n++)box(k*16.1,.05,-27+n*4.3,.22,.22,.22,'#f5d77f')}
    for(let i=-5;i<=5;i++)box(i*2.3,.14,-26.7,1.08,.04,1.8,'#f0eedb');
    box(-21,0,-10,6,3.0,8,'#858e79');box(-21,3,-10,6.4,.17,8.3,'#3e5153');
   }
   if(z===-450){box(0,.03,-437,15,.07,18,'#485855');box(0,.11,-437,9,.03,.27,'#f1e4be');for(const k of [-1,1])box(k*4.35,.11,-437,.26,.03,8,'#f1e4be')}
   bbFpsTerrain.push({z:z+25,data:new Float32Array(vertices),ctx:null,buffer:null});
  }
 }finally{vertices=saveVertices}
 return bbFpsTerrain;
}
function bbFpsCockpit(){
 // Call the normal stealable helicopter cockpit model; do not mount a second vehicle.
 const oldFn=capturedHeli,oldWeapon=weaponSlot,oldVerts=vertices;
 try{capturedHeli=()=>({phase:'airborne'});weaponSlot='gun';return firstPersonGeometry()}
 finally{capturedHeli=oldFn;weaponSlot=oldWeapon;vertices=oldVerts}
}
function bbFpsAirMesh(m){
 const old=vertices;vertices=[];
 try{
  if(m.stage==='combat')for(const e of m.enemies||[]){
   if(e.hp<=0&&!e.downT)continue;
   const a=bbFpsEnemyWorld(m,e);
   if(e.hp<=0){a.y-=(1.8-e.downT)*14;a.x+=(1.8-e.downT)*4}
   heliModel(a,m.t);
   if(e.hp<=0){box(a.x,a.y+1.1,a.z,.65,.65,.65,'#e8a24a');box(a.x-.4,a.y+1.8,a.z-.3,.65,.65,.65,'#514d42')}
  }
  if(m.bbMissile){const a=m.bbMissile,b=bbFpsEnemyWorld(m,a.target),u=clamp(a.t/.60,0,1),start=V(m.x*.35,m.alt*.26+1.4,-m.remaining*.35+1.4),to=V(b.x,b.y+1.1,b.z);const q=add(start,mul(sub(to,start),u));const d=unit(sub(to,start)),tail=add(q,mul(d,-1.6));roundSegment(tail,q,.12,.065,'#e7e4ce',7);roundSegment(add(tail,mul(d,-.9)),tail,.17,.07,'#ffbc64',6)}
  return new Float32Array(vertices);
 }finally{vertices=old}
}
function bbFpsCrosshair(c,m){
 const ww=effects.width||W,hh=effects.height||H;
 fx.setTransform?.(ww/W,0,0,hh/H,0,0);fx.clearRect(0,0,W,H);
 const x=W*.5,y=H*.5,r=Math.max(9,Math.min(W,H)*.022);fx.save();
 fx.strokeStyle='#ffeeb4';fx.lineWidth=2;fx.beginPath();fx.arc(x,y,r,0,Math.PI*2);fx.moveTo(x-r-9,y);fx.lineTo(x-r+2,y);fx.moveTo(x+r-2,y);fx.lineTo(x+r+9,y);fx.moveTo(x,y-r-9);fx.lineTo(x,y-r+2);fx.moveTo(x,y+r-2);fx.lineTo(x,y+r+9);fx.stroke();
 if(m.stage==='combat')for(const e of m.enemies||[]){if(e.hp<=0)continue;const a=bbFpsEnemyWorld(m,e),p=project(V(a.x,a.y+3.0,a.z),c);if(!p||p.x<12||p.x>W-12||p.y<12||p.y>H-12)continue;
  const w=Math.max(21,Math.min(54,p.scale*2));fx.fillStyle='#183239';fx.fillRect(p.x-w/2,p.y-7,w,5);fx.fillStyle='#ef876c';fx.fillRect(p.x-w/2,p.y-7,w*e.hp/3,5);
  fx.fillStyle='#eafff4';fx.font='bold 11px system-ui';fx.textAlign='center';fx.fillText(m.missiles?'LOCK':'INTERCEPTOR',p.x,p.y-11)}
 if(m.shotFlash>0){const p=m.shotEnd||{x:480,y:177},px=p.x/960*W,py=(p.y-177)/480*H+H/2;fx.strokeStyle='#fff3a9';fx.lineWidth=2;for(const k of [-1,1]){fx.beginPath();fx.moveTo(x+k*W*.14,H*.86);fx.lineTo(px,py);fx.stroke()}}
 if(m.stage==='approach'){const p=project(V(0,.3,-14),c);if(p&&p.x>10&&p.x<W-10&&p.y>10&&p.y<H-10){fx.fillStyle='#eff4bf';fx.font='bold 13px system-ui';fx.textAlign='center';fx.fillText('LANDING STRIP',p.x,p.y-12)}}
 if(m.hitFlash>0){fx.lineWidth=6;fx.strokeStyle='#ff6b5180';fx.strokeRect(3,3,W-6,H-6)}
 fx.restore();
}
const bbFpsPilotSceneBase=pilotScene;
pilotScene=function(g,m,w,h){
 if(!m.bbFps)return bbFpsPilotSceneBase(g,m,w,h);
 if((rendererBlocked&&!rendererWaitingFrame)||contextLost(gl||soft))return;
 setSize();const c=bbFpsCamera(m),fog='#9bbcb1',state={phase:.88,top:'#527fa3',horizon:'#b7d6d1',fog,night:0,day:.90,name:'JUNGLE DAYLIGHT'};
 const skyOK=drawSky(c,state),terrain=bbFpsTerrainBuild().filter(t=>Math.abs(t.z-c.o.z)<c.farClip+35),dy=bbFpsAirMesh(m),cockpit=bbFpsCockpit(),view=gameCameraScale(makeCamera(V(0,0,0),0,0,false));
 worldDaylight=1;worldLightDirection=unit(V(-.46,.84,.28));
 if(gl){
  if(skyOK)gl.clearColor(0,0,0,0);else gl.clearColor(...rgb(state.top),1);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  for(const t of terrain){if(t.ctx!==gl||!t.buffer){t.ctx=gl;t.buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,t.buffer);gl.bufferData(gl.ARRAY_BUFFER,t.data,gl.STATIC_DRAW)}glDraw(t.data,t.buffer,c,fog,true,true)}
  glDraw(dy,bufDynamic,c,fog,true);gl.clear(gl.DEPTH_BUFFER_BIT);glDraw(cockpit,bufDynamic,view,fog,false);
 }else if(soft){
  if(skyOK)soft.clearRect(0,0,W,H);else{soft.fillStyle=state.top;soft.fillRect(0,0,W,H)}
  softDraw([...terrain.map(t=>t.data),dy],c,fog,true);softDraw([cockpit],view,fog,false);
 }
 bbFpsCrosshair(c,m);
 if(rendererWaitingFrame&&!rendererNeedsRepair&&!contextLost(gl||soft)){rendererWaitingFrame=false;rendererBlocked=false;rendererAttempts=0;rendererMessage('Graphics restored · performance mode',false,performance.now()+6500)}
};
/* The riverside gunship is transport, not the campaign extraction vehicle. */
riverGunshipSite=function(){
 const mid=(worldMinZ()+LIMIT)/2,r=match==='extraction'?extractionRun:null;
 const first=captureAssets[0]||missionPoints[0]||r?.bosses?.[0]||JUNGLE_SUPPLY;
 const desired=clamp(mid+((first?.z??mid)-mid)*.20,worldMinZ()+12,LIMIT-12);
 const pad=r?evacPad(r):null;
 for(const off of [0,4,-4,8,-8,12,-12,18,-18,25,-25,35,-35,45,-45,55,-55]){
  const z=desired+off;if(z<worldMinZ()+9||z>LIMIT-9)continue;
  for(const side of [1,-1]){
   const x=riverX(z)+side*(3.6+5),yaw=Math.atan2(riverX(z+3)-riverX(z-3),6);
   if(pad&&Math.hypot(x-pad.x,z-pad.z)<24||r?.pad&&Math.hypot(x-r.pad.x,z-r.pad.z)<20||Math.hypot(x-TRIBE_PLANE_ORIGIN.x,z-TRIBE_PLANE_ORIGIN.z)<18)continue;
   if(!flightGroundClear(x,z,4.2)||playerTreeOverlap(x,z,0,3.1,3.5)||hqVehicles.some(v=>Math.hypot(v.x-x,v.z-z)<10))continue;
   if([-3.35,0,3.35].every(along=>[-1.6,0,1.6].every(across=>{const px=x+Math.sin(yaw)*along+Math.cos(yaw)*across,pz=z+Math.cos(yaw)*along-Math.sin(yaw)*across;return !inRiver(px,pz)&&!blocked(px,pz,0,.38,2.45)})))return{x,z,y:0,yaw};
  }
 }
 return null;
};
function bbCancelTransportEvac(r){if(!r)return;r.evacRequested=false;r.evacWaiting=false;r.evacT=0;r.evacWaitLeft=0}
const bbRiverMountBase=hqMountVehicle;
hqMountVehicle=function(v){
 const result=bbRiverMountBase(v);
 if(result&&v?.bbAssetAircraft&&campaign()&&map===JUNGLE_MAP){if(match==='extraction')bbCancelTransportEvac(extractionRun);refreshMissionGuide();objectiveNavHUD();announce(v.name.toUpperCase()+' CAPTURED · CAMPAIGN CONTINUES')}
 return result;
};
const bbRiverEvacBase=evacArrivalTick;
evacArrivalTick=function(dt){
 const r=extractionRun,v=nearHQVehicle();
 if(match==='extraction'&&r&&map===JUNGLE_MAP&&(hqRide?.vehicle?.bbAssetAircraft||v?.bbAssetAircraft)){
  bbCancelTransportEvac(r);return false;
 }
 return bbRiverEvacBase(dt);
};
const bbRiverMovieBase=beginExtractionMovie;
beginExtractionMovie=function(...args){
 if(match==='extraction'&&map===JUNGLE_MAP&&(hqRide?.vehicle?.bbAssetAircraft||nearHQVehicle()?.bbAssetAircraft)){
  if(extractionRun){bbCancelTransportEvac(extractionRun);extractionRun.extractionAuthorised=false;extractionRun.evacReport=null}
  return;
 }
 return bbRiverMovieBase(...args);
};

/* v23 — retain an armoured enemy's actual living model when defeated. */
const bbLivingDefeatPrior=queueDefeatScene;
queueDefeatScene=function(b,source,location=null,outfit=null,force=null){
 const armouredHuman=b?.humanEnemy&&b.objectiveBoss&&!b.morfiaBoss&&!b.tribeBoss&&!b.tribeGoldGuard&&!b.cityCombatVehicle;
 const alien=b?.hunter||b?.giantHunter||b?.cityStealthBoss;
 // With no human outfit, all defeat renderers call robotModel, which draws the same
 // helmet/armour and (for armoured humans) the original soldier body and minigun.
 if(armouredHuman||alien){return bbLivingDefeatPrior(b,source,location,null,force||(armouredHuman?'collapse':null))}
 return bbLivingDefeatPrior(b,source,location,outfit,force);
};
/* v25 — Josh Page, friendly heritage guide and optional history tour.
   Historical descriptions paraphrase the article supplied by the player.
   Exhibits are original stylised interpretive models rather than exact replicas. */
const bbJoshOutfit={color:'#283442',secondary:'#722f43',body:{fashion:3,build:5,height:2,gender:0,footwear:1,beard:1,beardColor:2},appearance:{skinColor:'#d1a38e',hair:'#5c4a39',hairStyle:6,eye:'#65847b',eyeStyle:0,mouthStyle:1}};
const bbJoshStops=[
 {title:'The ancient yews',p:{x:-36,z:-13.5},look:{x:-36,z:-20,y:4},copy:'The churchyard is famous for its yews. Twenty-five were planted in 1726, but the tree near the south gate was already ancient in Richard II’s reign, when yews were planted to supply wood for longbows.'},
 {title:'All Saints’ Church',p:{x:-46,z:-25},look:{x:-49,z:-37,y:5},copy:'Eglwys yr Holl Saint is mainly a late 15th-century sandstone church. There was a church here in the late 1200s; the Domesday Book of 1086 may also refer to an earlier local church. Its unusual size suggests a medieval pilgrimage site, although the object of pilgrimage is uncertain. It became Grade I listed in 1963.'},
 {title:'The famous Gresford bells',p:{x:-45.8,z:-27},look:{x:-54,z:-40,y:12},copy:'Gresford’s bells are among the traditional Seven Wonders of Wales. The first surviving record of the peal dates to 1714. In 1877 a mechanism allowed one person to chime all eight bells. The bells are still associated with services and the traditional 5 November ringing. During the Second World War they were reserved as an invasion warning.'},
 {title:'The medieval nave and misericords',p:{x:-44.4,z:-40},look:{x:-39,z:-40,y:2},copy:'The nave contains timber seating, carved furnishings and twelve medieval misericords, small ledges below folding choir seats. Their imaginative carvings include animals and moral scenes. The large medieval parish once covered more than 30 square miles.'},
 {title:'Remembering the Gresford disaster',p:{x:-35,z:-40},look:{x:-35,z:-33.80,y:2.2},copy:'The church contains a painting remembering the 1934 Gresford colliery disaster. A memorial book records the 266 people who lost their lives. This is a place for reflection and remembrance, not a combat objective.'},
 {title:'The Trevor family memorials',p:{x:-36.5,z:-40},look:{x:-36.5,z:-46.03,y:1.85},copy:'The church holds impressive memorials of the Trefor family of Trevalyn Hall. Sion Trefor died in 1589 and is depicted reclining in alabaster. Dame Katherine Trevor and Sir Richard Trefor are also remembered in carved memorials.'},
 {title:'Medieval stained glass',p:{x:-28.7,z:-40},look:{x:-23.78,z:-40,y:4.8},copy:'All Saints has an exceptional collection of surviving medieval stained glass from around 1500. Thomas Stanley, Earl of Derby, financed the large east window, filled with saints. He helped Henry Tudor at Bosworth. The Lady Chapel’s scenes of the Life of the Virgin are also largely preserved.'},
 {title:'The Romano-British altar stone',p:{x:-28,z:-40},look:{x:-26.7,z:-45.25,y:1.1},copy:'Workmen discovered the Gresford Stone in 1907. The Roman-period altar had been reused in the medieval building. Its carved sides include a dedication connected with Nemesis, and a depression at its top held offerings. It probably belonged to a shrine dating roughly AD 100–350. The churchyard also contains six Commonwealth First World War graves.'}
];
function bbJoshExhibits(){
 // Original block-art memorial painting with a pithead silhouette and open remembrance book.
 const x=-35,z=-33.79;
 box(x,.77,z,.12,1.12,.08,'#6b5239');box(x,1.46,z,3.15,1.83,.15,'#6c5039');
 box(x,1.56,z-.10,2.93,1.60,.07,'#909b9d');
 for(let i=0;i<6;i++){const X=x-1.2+i*.45;box(X,1.58,z-.15,.43,.46+.11*(i%3),.046,['#5c5d52','#886a58','#626f70'][i%3]);box(X,2.37+i%2*.05,z-.15,.37,.25,.05,'#b8aa8f')}
 for(const s of [-1,1]){box(x+s*.28,1.80,z-.18,.065,1.18,.045,'#53483e');box(x+s*.15,2.47,z-.20,.08,.40,.045,'#53483e',s*.2)}
 box(x,2.84,z-.18,.78,.075,.05,'#53483e');box(x,1.15,z-.30,1.0,.07,.60,'#604735');
 for(const s of [-1,1]){box(x+s*.22,1.23,z-.37,.41,.055,.43,'#e4d8b9');for(let j=0;j<5;j++)box(x+s*.22,1.285,z-.52+j*.065,.30,.012,.012,'#6e6254')}
 // Recessed stone memorial with a reclining effigy.
 const m=-36.5,Z=-45.92;
 box(m,.70,Z,2.95,2.3,.24,'#b4ab97');box(m,.77,Z+.14,2.65,1.75,.12,'#5b5f61');
 for(const k of [-1,0,1]){box(m+k*.86,.93,Z+.23,.16,1.52,.23,'#ded1b5');box(m+k*.86,2.47,Z+.23,.24,.13,.25,'#c8b99e')}
 box(m,.81,Z+.24,2.78,.28,.58,'#c5b69e');box(m+.45,1.12,Z+.36,1.24,.30,.42,'#ddd2bc');box(m-.36,1.28,Z+.36,.41,.38,.39,'#ddd2bc');box(m+.85,1.42,Z+.35,.46,.09,.45,'#b9ab94');
 for(const s of [-1,1])box(m+.40,1.43,Z+.35+s*.12,.65,.055,.12,'#b9ab94');
 box(m,2.63,Z+.18,2.86,.21,.32,'#d2c4a8');
 // Small Romano-British altar stone interpretive replica, carved on its faces.
 const a=-26.7,b=-45.10;
 box(a,.10,b,.77,.19,.68,'#777b72');box(a,.29,b,.55,.83,.52,'#91958b');box(a,1.12,b,.68,.17,.65,'#a1a499');box(a,1.29,b,.27,.026,.28,'#62675f');
 for(let j=0;j<3;j++)box(a,.44+j*.15,b+.267,.30,.035,.026,'#777d73');
 box(a-.28,.51,b,.027,.39,.11,'#777d73');box(a+.28,.51,b,.027,.39,.11,'#777d73');
 // Carved choir-seat motifs and a colourful interpretive Lady Chapel window.
 for(let i=0;i<6;i++)for(const s of [-1,1]){const X=-43+i*2.4,Z=-40+s*3.65;box(X,.64,Z,.095,.16,.65,'#b38758');for(let j=0;j<3;j++)box(X+.058,.66,Z-.22+j*.22,.03,.10,.10,['#735437','#d2a56d'][j%2])}
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const X=-26+(i-1)*.41,Y=2.60+j*.74,Z=-46.00;
  box(X,Y,Z,.10,.40,.035,['#d5bc78','#9ab3c2','#a58eae'][(i+j)%3]);box(X,Y+.42,Z,.15,.15,.044,'#d5b58c');box(X,Y+.58,Z,.22,.06,.042,'#c9ad6a');
 }
}
const bbJoshPanel=document.createElement('div');bbJoshPanel.id='bbJoshTour';bbJoshPanel.hidden=true;
bbJoshPanel.innerHTML='<div class="bbJoshCard"><div class="bbJoshName">JOSH PAGE · HISTORY BUFF</div><div id="bbJoshProgress"></div><h3 id="bbJoshTitle"></h3><p id="bbJoshCopy"></p><div id="bbJoshButtons"></div><a id="bbJoshSource" href="https://en.wikipedia.org/wiki/All_Saints%27_Church,_Gresford" target="_blank" rel="noopener noreferrer">History: All Saints’ Church, Gresford (Wikipedia)</a></div>';
$('stage').appendChild(bbJoshPanel);
const bbJoshBadge=document.createElement('div');bbJoshBadge.id='bbJoshBadge';bbJoshBadge.hidden=true;bbJoshBadge.textContent='JOSH PAGE · HISTORY BUFF';$('hud').appendChild(bbJoshBadge);
const bbJoshCss=document.createElement('style');bbJoshCss.textContent='#bbJoshTour[hidden],#bbJoshBadge[hidden],#bbJoshSource[hidden]{display:none!important}#bbJoshTour{position:absolute;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;padding:8px 12px 22px;pointer-events:none}#bbJoshTour.bbJoshOffer{align-items:center;background:#08131c66}.bbJoshCard{pointer-events:auto;max-width:570px;width:min(100%,570px);background:#142731f4;border:1px solid #c4ac72;border-radius:13px;padding:13px 16px;color:#fbf6e8;box-shadow:0 8px 35px #0008;font:600 14px/1.35 system-ui}.bbJoshName{font-size:12px;font-weight:900;color:#f4ce82}#bbJoshProgress{font-size:11px;color:#a9c6c4;margin-top:4px}#bbJoshTitle{margin:5px 0;font-size:19px}#bbJoshCopy{margin:5px 0 10px}#bbJoshButtons{display:flex;flex-wrap:wrap;gap:7px}#bbJoshButtons button{background:#28505a;color:#fff;border:1px solid #7fa5a7;border-radius:7px;padding:10px 12px;font-weight:800;cursor:pointer}#bbJoshButtons button:first-child{background:#e7c376;color:#172631}#bbJoshSource{display:block;color:#c6d5d6;font-size:10px;margin-top:9px}#bbJoshBadge{position:absolute;top:190px;right:10px;background:#10252ded;border:1px solid #b8aa70;border-radius:7px;padding:6px 9px;color:#f7de9c;font:800 11px system-ui;pointer-events:none}@media(max-width:650px){#bbJoshTour{padding:6px 6px 9px}.bbJoshCard{padding:9px;font-size:12px;max-height:60%;overflow:auto}#bbJoshTitle{font-size:16px}#bbJoshButtons button{padding:8px}#bbJoshBadge{top:200px;font-size:9px}}';
document.head.appendChild(bbJoshCss);
function bbJoshClearPanel(){bbJoshPanel.hidden=true;bbJoshPanel.classList.remove('bbJoshOffer')}
function bbJoshButton(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;$('bbJoshButtons').appendChild(b);return b}
function bbJoshRead(text){try{if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=.96;window.speechSynthesis.speak(u)}catch{}}
function bbJoshSpeechStop(){try{window.speechSynthesis?.cancel()}catch{}}
function bbJoshModal(title,copy,progress,offer=false){
 paused=true;clearInput();stopInput();bbJoshPanel.hidden=false;bbJoshPanel.classList.toggle('bbJoshOffer',offer);
 $('bbJoshTitle').textContent=title;$('bbJoshCopy').textContent=copy;$('bbJoshProgress').textContent=progress;$('bbJoshButtons').replaceChildren();$('bbJoshSource').hidden=offer;
}
function bbJoshClearPath(a,p,r=.34){
 const l=dist(a,p),n=Math.max(1,Math.ceil(l/.27));
 for(let i=1;i<=n;i++){const x=a.x+(p.x-a.x)*i/n,z=a.z+(p.z-a.z)*i/n;if(blocked(x,z,0,r,1.82))return false}return true;
}
function bbJoshPath(a,p,r=.34){
 const goal={x:p.x,z:p.z,y:0};if(bbJoshClearPath(a,goal,r))return [goal];
 try{const path=[...(cachedPathfind(a,goal,{r,h:1.82})||[]),goal],out=[];let from=a;for(let i=0;i<path.length;){let k=i;for(let j=i+1;j<path.length&&dist(from,path[j])<=10;j++){if(!bbJoshClearPath(from,path[j],r))break;k=j}out.push(path[k]);from=path[k];i=k+1}return out}catch{return [goal]}
}
function bbJoshStep(a,path,dt,speed=3.3,r=.34){
 while(path?.length&&dist(a,path[0])<.15)path.shift();
 if(!path?.length){a.moving=false;return true}const q=path[0],dx=q.x-a.x,dz=q.z-a.z,l=Math.hypot(dx,dz);const d=Math.min(l,speed*dt),nx=a.x+dx/l*d,nz=a.z+dz/l*d,old={x:a.x,z:a.z};
 a.yaw=Math.atan2(dx,dz);if(!blocked(nx,nz,0,r,1.82)){a.x=nx;a.z=nz}else{if(!blocked(nx,a.z,0,r,1.82))a.x=nx;if(!blocked(a.x,nz,0,r,1.82))a.z=nz}
 a.moving=dist(a,old)>.001;if(a.moving)a.walk=(a.walk||0)+dt*7;a.y=0;return false;
}
function bbJoshNearby(p,preferYaw=0){
 for(const d of [2.2,1.65,2.8,3.5])for(const a of [0,.85,-.85,1.6,-1.6,Math.PI]){const yaw=preferYaw+a,x=p.x+Math.sin(yaw)*d,z=p.z+Math.cos(yaw)*d;if(!blocked(x,z,0,.36,1.82)&&bbJoshClearPath(p,{x,z},.24))return{x,z,y:0}}
 return safeGround(p.x+1,p.z+1);
}
function bbJoshFace(a,p){a.yaw=Math.atan2(p.x-a.x,p.z-a.z);a.moving=false}
function bbJoshAim(p){player.yaw=Math.atan2(p.x-player.x,p.z-player.z);player.pitch=Math.atan2((p.y||0)-(player.y+1.6),Math.max(.1,dist(p,player)))}
function bbJoshSpawn(r){const p=safeGround(-39.8,-22.3);r.josh={...p,name:'Josh Page - History Buff',scale:1,hp:100,yaw:0,walk:0,punchCD:0,strikeT:0,strikeSide:1,path:[],pathCD:0,moving:false}}
function bbJoshDefend(r,dt){
 const a=r.josh;if(!a||r.restored||r.praying){if(a){a.moving=false;a.brawlPose=false}return}
 const b=bots.filter(x=>x.gresKind==='tree'&&x.hp>0).sort((x,y)=>dist(a,x)-dist(a,y))[0];if(!b){a.brawlPose=false;a.moving=false;return}
 a.punchCD=Math.max(0,a.punchCD-dt);a.strikeT=Math.max(0,a.strikeT-dt);
 const gap=dist(a,b);
 if(gap<1.4){bbJoshFace(a,b);a.brawlPose=true;if(a.punchCD<=0){a.punchCD=1.12;a.strikeT=.46;a.strikeKind='punch';a.strikeSide*=-1;if((b.bbJoshDamage||0)<4&&b.hp>1){b.hp=Math.max(1,b.hp-1);b.bbJoshDamage=(b.bbJoshDamage||0)+1}b.flash=.06}return}
 a.brawlPose=false;a.pathCD-=dt;if(a.pathCD<=0||!a.path.length){const t=bbJoshNearby(b,Math.atan2(a.x-b.x,a.z-b.z));const dx=a.x-b.x,dz=a.z-b.z,l=Math.hypot(dx,dz)||1,point={x:b.x+dx/l*1.08,z:b.z+dz/l*1.08};a.path=bbJoshPath(a,blocked(point.x,point.z,0,.34,1.82)?t:point);a.pathCD=1.5}
 bbJoshStep(a,a.path,dt,2.65);
}
function bbJoshBegin(r){
 if(r.tour)return;const a=r.josh||(bbJoshSpawn(r),r.josh);
 // Immediate post-rescue establishing shot: Josh is visible inside the open porch.
 Object.assign(player,{x:-45.8,z:-24.95,y:0,vy:0,crouched:false,pitch:0,yaw:Math.PI});
 Object.assign(a,{x:-45.8,z:-31.8,y:0,yaw:0,walk:0,moving:false,brawlPose:false,strikeT:0});
 r.tour={phase:'offer',index:-1,elapsed:0,epoch:matchElapsed};stopInput();bbJoshOffer(r);
}
function bbJoshOffer(r){
 const a=r.josh;bbJoshFace(a,player);bbJoshAim(a);player.pitch=0;r.tour.phase='offer';
 bbJoshModal('Would you like a tour?','You’ve saved the yew and bells! I can show you round All Saints’ Church and tell you a little about its history.','MISSION COMPLETE · OPTIONAL TOUR',true);
 bbJoshButton('Yes, show me around',()=>bbJoshWelcome(r));bbJoshButton('No, finish mission',()=>bbJoshFinish(r));
}
function bbJoshWelcome(r){
 const t=r.tour;if(!t||t.phase!=='offer')return;
 bbJoshClearPanel();bbJoshSpeechStop();paused=false;stopInput();
 t.phase='welcome';t.elapsed=0;t.goal={x:-45.8,z:-27.0,y:0};t.path=[t.goal];
 r.josh.moving=true;r.josh.yaw=0;player.yaw=Math.PI;player.pitch=0;
 announce('JOSH PAGE · FOLLOW ME!');
}
function bbJoshTravel(r,index){
 if(index>=bbJoshStops.length){bbJoshFinish(r);return}
 bbJoshClearPanel();bbJoshSpeechStop();paused=false;stopInput();const t=r.tour,s=bbJoshStops[index];
 t.phase='travel';t.index=index;t.elapsed=0;t.path=bbJoshPath(player,s.p);t.guideGoal=bbJoshNearby(s.p,Math.atan2(s.look.x-s.p.x,s.look.z-s.p.z)+1.5);t.guidePath=bbJoshPath(r.josh,t.guideGoal);player.pitch=0;player.crouched=false;announce('FOLLOW JOSH · '+s.title.toUpperCase());
}
function bbJoshStop(r){
 const t=r.tour,s=bbJoshStops[t.index];t.phase='stop';r.josh.moving=false;bbJoshFace(r.josh,s.look);bbJoshAim(s.look);
 bbJoshModal(s.title,s.copy,'STOP '+(t.index+1)+' OF '+bbJoshStops.length+' · ALL SAINTS’ CHURCH');
 bbJoshButton(t.index===bbJoshStops.length-1?'Finish tour':'Next stop',()=>bbJoshTravel(r,t.index+1));
 bbJoshButton('Read aloud',()=>bbJoshRead(s.copy));bbJoshButton('End tour',()=>bbJoshFinish(r));
}
function bbJoshFinish(r){
 bbJoshClearPanel();bbJoshSpeechStop();paused=false;stopInput();r.tourDone=true;r.tour=null;finishMission(true,'GRESFORD PROTECTED · YEW RESTORED & BELLS RECOVERED');
}
function bbJoshTick(r,dt){
 const t=r.tour,a=r.josh;if(!t)return false;stopInput();t.elapsed+=dt;
 if(t.phase==='welcome'){
  const done=bbJoshStep(a,t.path,dt,4.8);bbJoshAim({...a,y:1.6});
  if(done||t.elapsed>1.65){if(!done)Object.assign(a,t.goal);bbJoshFace(a,player);bbJoshTravel(r,0)}return true
 }
 if(t.phase==='travel'){
  const s=bbJoshStops[t.index],gd=bbJoshStep(a,t.guidePath,dt,5.8),pd=bbJoshStep(player,t.path,dt,5.0);
  if((pd&&gd)||t.elapsed>14){if(!pd)Object.assign(player,s.p,{y:0});if(!gd)Object.assign(a,t.guideGoal);bbJoshStop(r)}
 }
 return true;
}
const bbJoshInitPrior=initMission;
initMission=function(...args){bbJoshClearPanel();const result=bbJoshInitPrior(...args);if(bbGresActive()&&bbGresRun)bbJoshSpawn(bbGresRun);return result};
const bbJoshUpdatePrior=updateMission;
updateMission=function(dt){
 if(bbGresActive()&&bbGresRun){const r=bbGresRun;if(r.tour)return bbJoshTick(r,dt);if(r.tourDone){finishMission(true,'GRESFORD PROTECTED · YEW RESTORED & BELLS RECOVERED');return !!finishResult}bbJoshDefend(r,dt)}
 return bbJoshUpdatePrior(dt);
};
const bbJoshDynPrior=dynamicGeometry;
dynamicGeometry=function(...args){
 const base=bbJoshDynPrior(...args);if(map!==bbGresMap||!bbGresRun?.josh)return base;const prev=vertices;vertices=[];
 try{const a=bbGresRun.josh;humanModel(a,bbJoshOutfit,a.walk||0,false);
  const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out
 }finally{vertices=prev}
};
const bbJoshGunPrior=firstPersonStrikeGeometry;
firstPersonStrikeGeometry=function(...args){if(bbGresActive()&&bbGresRun?.tour)return null;return bbJoshGunPrior(...args)};
const bbJoshHudPrior=updateHUD;
updateHUD=function(...args){bbJoshHudPrior(...args);const r=bbGresRun,a=r?.josh;bbJoshBadge.hidden=!(bbGresActive()&&a&&!r.tour&&dist(a,player)<14&&!finishResult);if(bbGresActive()&&r?.tour){$('bbGresPhase').textContent='MISSION COMPLETE · HISTORY TOUR'}};
const bbJoshObjPrior=objectiveTarget;
objectiveTarget=function(...args){const t=bbGresActive()&&bbGresRun?.tour;if(t)return t.phase==='travel'?{p:bbJoshStops[t.index].p,name:bbJoshStops[t.index].title}:null;return bbJoshObjPrior(...args)};
const bbJoshLobbyPrior=lobby;
lobby=function(...args){bbJoshClearPanel();bbJoshSpeechStop();bbJoshBadge.hidden=true;return bbJoshLobbyPrior(...args)};
window.addEventListener('keydown',e=>{const r=bbGresRun,t=bbGresActive()&&r?.tour;if(!t)return;const k=e.key.toLowerCase();if(!['escape','enter','y','n'].includes(k))return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(k==='escape'||k==='n'){bbJoshFinish(r);return}if(t.phase==='offer')bbJoshWelcome(r);else if(t.phase==='stop')bbJoshTravel(r,t.index+1)},true);
})();