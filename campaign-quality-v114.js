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
const builders=[[["A classroom floor measures 8 m by 5 m. Allow 10% extra flooring for waste. How much is needed?","44 m²","45 m²","8 × 5 = 40 m². An extra 10% is 4 m²."],["A shelter floor is 6 m by 4 m. Add 10% for cuts and waste. How much flooring is needed?","26.4 m²","24.6 m²","6 × 4 = 24 m², plus 2.4 m² for waste."]],[["A rectangular slab in a design is 5 m by 4 m and 0.15 m thick. What is its volume?","3 m³","30 m³","Volume = length × width × thickness: 5 × 4 × 0.15 = 3."],["A design shows a 6 m by 5 m slab, 0.10 m thick. What volume is shown?","3 m³","0.3 m³","6 × 5 × 0.10 = 3 cubic metres. The engineer specifies the actual slab."]],[["What is the main job of a lintel above a doorway?","Transfer the weight above the opening to the walls at either side.","Transfer the weight to the door frame itself.","A structural lintel bridges the gap and transfers loads to its supports."],["Why must the strength of the ground be checked before foundations are designed?","To assess how the ground will bear the building's weight.","To determine the thermal insulation thickness.","Ground conditions affect bearing capacity and movement; engineers design accordingly."]],[["Why are vertical joints in a typical brick wall staggered rather than lined up in every course?","To interlock the courses and distribute forces.","To make cutting every brick to the same length easier.","A brick bond helps distribute forces and avoid continuous vertical joints."],["Why is suitable mortar used between bricks?","To bond the units and distribute loads across their contact surfaces.","To serve as the main insulation layer inside the wall.","Mortar helps bond masonry and accommodates irregular contact surfaces."]],[["What does flashing do where a roof meets an upright wall?","Helps direct rainwater away from the vulnerable junction.","Supports the weight of the roof rafters.","Flashing protects junctions from water ingress."],["Why should roofing have a suitable slope and a planned drainage route?","To shed rainwater rather than let it accumulate.","To allow rain to soak through the roofing into the insulation.","The roof and drainage work together to keep water away from the structure."]],[["Why test concealed plumbing and electrical services before finishes cover them?","Faults can be found before the services become inaccessible.","Testing only matters once paint and furniture are installed.","Competent trades inspect and test services at the appropriate stages."],["Insulation reduces heat loss. Why is suitable ventilation still needed?","To help remove moisture and maintain indoor air quality.","To replace the insulation whenever the weather gets cold.","Insulation and ventilation perform different but complementary functions."]],[["Flooring costs £14 per pack. Twelve packs and £36 delivery are needed. What is the total?","£204","£188","12 × £14 = £168; plus £36 = £204."],["The project budget is £2,400. Materials cost £1,650 and labour costs £350. What remains?","£400","£750","£2,400 − (£1,650 + £350) = £400."]]];
beginHavenBuild=function(){if(havenBuild||!modal.hidden)return;extractionRun.step='build';vehicleOn='';quizCase('OPERATION SAFE HAVEN · BUILD TWO BUILDINGS',builders.map(pick),()=>{const houses=['Shelter','School'].map(name=>{const h=havenHouse(name);h.floor.fill('stone');for(let i=0;i<h.room.length;i++)if(havenEdge(i))h.room[i]='stonewall';h.room[22]='door';h.room[10]=h.room[14]=h.room[21]=h.room[23]='window';for(const i of [6,8,16])h.room[i]='furniture';h.roofTiles.fill('rooftile');h.roof=true;return h});havenBuild={houses,active:0};finishHavenBuild()},'UK construction overview: secure land and finance; survey the site; have an architect and engineer prepare plans; check planning permission and building regulations with the relevant authority; appoint competent trades; inspect foundations, structure, roof and services; complete safety checks and obtain completion approval. Requirements vary across the UK.')};
const oldHavenScene=hqMakeScene;hqMakeScene=function(region,plans,...args){const s=oldHavenScene(region,plans,...args);if(region!=='haven'||plans.length!==2||args[1])return s;const u=HQ_TILE;for(const i of [6,8,16]){const x=6+(i%5-2)*u,z=(Math.floor(i/5)-2)*u;hqBox(s,x-.23,.77,z-.2,.38,.05,.29,'#2b81ae',false,'item','Exercise book');hqBox(s,x+.18,.77,z-.16,.05,.025,.25,'#d4bd47',false,'item','Pen');}
const x=-6+u,z=u;hqBox(s,x,.12,z,1.3,.76,.8,'#9b765c',true,'item','Kitchen counter');hqBox(s,x,.88,z,1.35,.09,.85,'#d7dee2');hqBox(s,x-.3,.98,z,.38,.04,.37,'#7f9eae',false,'item','Kitchen sink');for(const dx of [.17,.43])hqBox(s,x+dx,.98,z,.19,.025,.19,'#27313d');hqBox(s,x-.25,.98,z+.2,.05,.25,.05,'#aabac4');
function poster(key,title,paint,px){const c=document.createElement('canvas');c.width=320;c.height=200;const cx=c.getContext('2d');paint(cx);hqArtCache.set(key,c);const p=hqBox(s,px,1.12,-2*u+.25,1.35,.84,.045,'#f0e4c4',false,'art',title);p.art=key;p.artSide='zMax'}
poster('bb-alphabet','Alphabet',(c)=>{c.fillStyle='#fff4d1';c.fillRect(0,0,320,200);c.font='bold 24px sans-serif';for(let i=0;i<26;i++){c.fillStyle=['#b23d48','#195c92','#327853'][i%3];c.fillText(String.fromCharCode(65+i),14+(i%7)*43,36+Math.floor(i/7)*43)}},6+u);
poster('bb-arnie','Arnold · strength and kindness',(c)=>{c.fillStyle='#263d58';c.fillRect(0,0,320,200);c.fillStyle='#d6aa82';c.beginPath();c.arc(160,60,25,0,Math.PI*2);c.fill();c.fillStyle='#75513b';c.fillRect(137,38,46,14);c.fillStyle='#d6aa82';c.fillRect(92,77,33,50);c.fillRect(195,77,33,50);c.fillRect(80,54,25,50);c.fillRect(215,54,25,50);c.fillStyle='#111d2f';c.fillRect(127,87,66,55);c.fillStyle='#fff0ae';c.font='bold 21px sans-serif';c.fillText('ARNOLD',110,166);c.font='14px sans-serif';c.fillText('Strength & kindness',93,187)},-6);

bb51HavenDetail(s,!!args[0]);return s};
function bb51HavenTexture(key,w,h,paint){
 const id='bb51-haven-'+key;if(hqArtCache.has(id))return id;const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(!g)return '';paint(g,w,h);hqArtCache.set(id,c);return id
}
function bb51HavenDetail(s,cutaway){
 const u=HQ_TILE,box=(...a)=>hqBox(s,...a),clampColor=(a,i)=>a[((i%a.length)+a.length)%a.length];
 const masonry=(key,colors,mortar,rows,cols)=>bb51HavenTexture(key,144,192,(g,w,h)=>{
  g.fillStyle=mortar;g.fillRect(0,0,w,h);let bh=h/rows,bw=w/cols;
  for(let r=0;r<rows;r++)for(let k=-1;k<=cols;k++){
   let x=k*bw+(r%2?bw/2:0),y=r*bh;g.fillStyle=clampColor(colors,r*7+k*5);g.fillRect(x+1.2,y+1.3,bw-2.4,bh-2.6);
   g.fillStyle='rgba(255,255,255,.10)';g.fillRect(x+2,y+2,bw-4,2);g.fillStyle='rgba(20,25,30,.12)';g.fillRect(x+2,y+bh-4,bw-4,2);
  }
 });
 const stone=masonry('stone',['#a69b82','#918c7e','#b7ab91','#a49e8c','#9e9989'],'#776f62',10,3);
 const brick=masonry('brick',['#a96548','#b77150','#a35b45','#c08059','#975e4e'],'#d2bca1',15,4);
 const glass=bb51HavenTexture('glass',144,110,(g,w,h)=>{
  g.fillStyle='#e7e1d1';g.fillRect(0,0,w,h);const grad=g.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#83a8b8');grad.addColorStop(.55,'#52768c');grad.addColorStop(1,'#36566a');
  for(let j=0;j<2;j++)for(let i=0;i<3;i++){const x=6+i*45,y=6+j*51;g.fillStyle=grad;g.fillRect(x,y,42,47);g.fillStyle='rgba(235,251,255,.27)';g.beginPath();g.moveTo(x+4,y+4);g.lineTo(x+25,y+4);g.lineTo(x+4,y+26);g.fill()}
  g.fillStyle='#b8aa96';g.fillRect(0,h-4,w,4)
 });
 const doorArt=(key,base,edge)=>bb51HavenTexture(key,96,168,(g,w,h)=>{
  g.fillStyle=edge;g.fillRect(0,0,w,h);g.fillStyle=base;g.fillRect(5,5,w-10,h-10);
  for(let j=0;j<3;j++)for(let i=0;i<2;i++){let x=10+i*39,y=12+j*47;g.fillStyle=edge;g.fillRect(x,y,36,39);g.fillStyle=j===0?'#6e9aab':base;g.fillRect(x+3,y+3,30,33)}
  g.fillStyle='#dcc181';g.fillRect(79,84,11,5);g.fillStyle='#4b4534';g.fillRect(83,91,3,5)
 });
 const shelterDoor=doorArt('shelter-door','#587765','#3d574a'),schoolDoor=doorArt('school-door','#346777','#254c5c');
 const original=s.boxes.slice();
 for(const b of original){
  if(Math.abs(b.z)>2*u+.2||Math.abs(b.x)>6+2*u+.2||Math.abs(b.x)<6-2*u-.2)continue;
  const school=b.x>0,ox=school?6:-6,outer=b.w>b.d?(b.z>0?'zMax':'zMin'):(b.x>ox?'xMax':'xMin');
  if(b.kind==='wall'&&(Math.abs(b.z)>=2*u-.2||Math.abs(b.x-ox)>=2*u-.2)){
   b.color=school?'#b4775b':'#aaa28f';b.art=school?brick:stone;b.artSide=outer;
  }
  if(b.kind==='window'){
   b.color='#6993a4';b.art=glass;b.artSide=outer;
   const across=b.w>b.d,trim='#d9cdb6';
   box(b.x,.99,b.z,across?b.w+.10:.42,.09,across?.42:b.d+.10,trim);
   box(b.x,2.1,b.z,across?b.w+.09:.35,.09,across?.35:b.d+.09,trim);
   for(const t of [-1,1])box(b.x+(across?t*.77:0),1.05,b.z+(across?0:t*.77),across?.09:.31,1.05,across?.31:.09,trim);
   for(const t of [-.26,.26])box(b.x+(across?t:0),1.05,b.z+(across?0:t),across?.047:.31,1.05,across?.31:.047,trim)
  }
  if(b.kind==='door'){
   b.color=b.closedColor=school?'#346777':'#587765';b.art=school?schoolDoor:shelterDoor;b.bb51Door=true;b.artSide=b.open?'xMin':'zMax';
   const z=b.anchorZ,x=b.anchorX;for(const t of [-1,1])box(x+t*.605,.12,z,.095,2.13,.37,'#d7c6a9');box(x,2.23,z,1.33,.115,.38,'#d7c6a9')
  }
 }
 if(!cutaway)s.boxes=s.boxes.filter(b=>b.kind!=='roof');
 for(const school of [false,true]){
  const ox=school?6:-6,edge=school?'#4a626c':'#586861',roof=school?'#3d5567':'#4c575c';
  const face=school?'#ae7155':'#aaa28e',name=school?'SAFE HAVEN SCHOOL':'SAFE HAVEN SHELTER',accent=school?'#234d62':'#385b4c';
  if(!cutaway){
   const count=9,width=8.4/count,depth=7.6;
   for(let i=0;i<count;i++){
    const dx=(i-4)*width,rise=(4-Math.abs(i-4))*.31;
    const r=box(ox+dx,2.76+rise,0,width+.025,.34,depth,i%2?edge:roof,false,'roof');
    // End gables prevent an open gap beneath the stepped, pitched roof.
    for(const z of [-3.3,3.3])if(rise>.02)box(ox+dx,2.7,z,width+.03,rise+.07,.27,face,false,'wall');
    // Raised slate seams and a contrasting ridge cap are geometry, not separate tile meshes.
    for(const z of [-3.76,3.76])box(ox+dx,2.75+rise,z,width+.04,.25,.10,edge);
   }
   box(ox,4.34,0,.24,.14,7.77,school?'#586b76':'#6e7677');
   for(const t of [-1,1])box(ox+t*4.18,2.70,0,.13,.14,7.7,'#46545a');
  }
  const sign=bb51HavenTexture(school?'school-sign':'shelter-sign',320,64,(g,w,h)=>{g.fillStyle=accent;g.fillRect(0,0,w,h);g.strokeStyle='#e1d3af';g.lineWidth=4;g.strokeRect(4,4,w-8,h-8);g.fillStyle='#fff5d8';g.font='bold 23px sans-serif';g.textAlign='center';g.fillText(name,w/2,40)});
  const plaque=box(ox,2.39,3.51,2.56,.35,.095,accent,false,'art',name);plaque.art=sign;plaque.artSide='zMax';
  // Entrance canopy, level threshold, and rainwater pipes.
  box(ox,2.30,3.91,1.78,.14,.95,edge);
  box(ox,.075,4.08,1.62,.08,.82,'#a9a89a');box(ox,.065,4.87,1.62,.075,.74,'#b7b2a1');
  for(const t of [-1,1]){
   box(ox+t*3.23,.14,3.54,.10,2.58,.11,'#67736e');
   box(ox+t*2.35,.10,3.94,.76,.32,.5,'#795d49');box(ox+t*2.35,.42,3.94,.61,.32,.40,'#57834f');box(ox+t*2.35,.67,3.94,.35,.12,.33,school?'#e6bb58':'#c89668')
  }
  // Internal floor finish and ceiling lights.
  for(const b of original)if(Math.abs(b.x-ox)<=2*u+.001&&Math.abs(b.z)<=2*u+.001&&b.y===.015&&b.h===.11)b.color=school?(Math.round((b.x-ox)/u+(b.z/u))%2?'#b0a58e':'#c9bda5'):'#b4b1a1';
  if(!cutaway)for(const z of [-1.25,1.25]){box(ox,2.58,z,1.35,.09,.16,'#dce4db');box(ox,2.54,z,1.22,.045,.12,'#fff2cd')}
 }
 // Beds, desks, chairs and shelving. Additional trim is non-solid; existing colliders are retained.
 for(const i of [6,8,16]){
  const x=-6+(i%5-2)*u,z=(Math.floor(i/5)-2)*u,linen=['#658d89','#607eaa','#a58665'][[6,8,16].indexOf(i)];
  box(x,.66,z+.16,.99,.10,1.02,linen);
  for(const dx of [-.48,.48])for(const dz of [-.72,.72])box(x+dx,.14,z+dz,.10,1.52,.10,'#685e4d');
  box(x,1.48,z,1.10,.09,1.55,'#8a806c');box(x,1.57,z,1.02,.10,1.48,'#d7d4be');box(x,1.67,z+.15,.98,.07,1.06,linen);box(x,1.67,z-.48,.84,.105,.36,'#eee8d8');
  box(x-.49,1.75,z+.12,.075,.12,1.15,'#796c55');
  // Ladder rungs are flush with the bed so the walking lane remains clear.
  for(const j of [0,1,2,3])box(x-.49,.35+j*.30,z+.55,.09,.065,.30,'#d0b38b');
  const sx=x+12,sz=z;
  const desks=original.filter(b=>b.kind==='item'&&b.label==='Desk · double student desk'&&Math.abs(b.x-sx)<.02&&Math.abs(b.z-(sz-.18))<.02);
  for(const b of desks)b.color='#59676a';
  box(sx,.67,sz-.18,1.26,.095,.66,'#c29b70');
  box(sx,.17,sz-.45,1.10,.42,.045,'#9b7955');
  for(const t of [-1,1]){
   box(sx+t*.54,.13,sz-.18,.065,.54,.48,'#515b60');
   box(sx+t*.32,.37,sz+.48,.40,.085,.38,'#4e8391');box(sx+t*.32,.45,sz+.67,.40,.43,.075,'#538a96');
   for(const dx of [-.15,.15])box(sx+t*.32+dx,.12,sz+.50,.04,.26,.30,'#5e6868')
  }
 }
 // Shelter kitchen doors and cupboard handles; school bookshelf mounted clear of the aisle.
 const kx=-6+u,kz=u;for(const dx of [-.33,.33]){
  box(kx+dx,.19,kz+.414,.58,.61,.035,'#b28e6f');box(kx+dx+.17,.61,kz+.445,.13,.035,.025,'#d7c5a5')
 }
 const bx=6+2*u-.40,bz=-u;
 box(bx,.85,bz,.35,1.42,1.12,'#9b7955');for(let j=0;j<3;j++){box(bx-.19,.9+j*.42,bz,.40,.055,1.14,'#c69c6b');for(let k=0;k<4;k++)box(bx-.24,1.0+j*.42,bz-.39+k*.26,.16,.28,.18,['#4f8495','#b86a55','#879c68','#d9af66'][(k+j)%4])}
}
const bb51OldDoorPose=hqDoorPose;hqDoorPose=function(d){bb51OldDoorPose(d);if(d.bb51Door)d.artSide=d.open?'xMin':'zMax'};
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
 return [rot?.id||'hunterrotary','bb_grenade_launcher','bb_rocket_launcher','academy_bazooka','bb_uzimax'];
}
function readCombatLoadout(){
 const defaults=defaultCombatLoadout();try{const a=JSON.parse(localStorage.getItem(loadoutKey)||'null');if(Array.isArray(a)&&a.length===5){const used=new Set();return a.map((id,i)=>{const valid=item(guns,id)&&(owned.has(id)||defaults.includes(id)||newCombatGuns.some(g=>g.id===id));const next=valid&&!used.has(id)?id:!used.has(defaults[i])?defaults[i]:defaults.find(v=>!used.has(v));used.add(next);return next})}}catch(e){}
 return defaults;
}
let combatSlot=0,runCombatLoadout=null,combatMag=new Map(),combatLoadoutPlayer=null;
function useCombatLoadout(){return (!guestStarter||campaign()||map===JUNGLE_MAP||map===CITY_MAP||arenas[map]?.name==='Gresford · Heritage Defence')&&!['friend','clay','race'].includes(match)&&!ringMode()}
function applyCombatSlot(n,initial=false){
 if(!runCombatLoadout||!player)return;
 if(!initial&&weaponSlot==='gun'&&active===runCombatLoadout[combatSlot])combatMag.set(active,player.ammo);
 combatSlot=(n+runCombatLoadout.length)%runCombatLoadout.length;active=runCombatLoadout[combatSlot];weaponSlot='gun';grenadeOverride='';grenadeLatch=false;scopeStartedAt=null;holdScoped=false;
 const g=currentGun();player.ammo=combatMag.has(active)?clamp(combatMag.get(active),0,g.mag):g.mag;player.reload=0;player.cooldown=Math.max(player.cooldown,.13);
 if(!initial)announce(g.name.toUpperCase());updateHUD();
}
// V87: expose only the temporary mission-slot operations across script scopes.
window.bbMissionCombatSlots={
 add(id,equip=true){
  if(!player||!item(guns,id))return false;
  if(!runCombatLoadout||combatLoadoutPlayer!==player){runCombatLoadout=readCombatLoadout();combatLoadoutPlayer=player;combatMag=new Map();combatSlot=Math.max(0,runCombatLoadout.indexOf(active))}
  if(!runCombatLoadout.includes(id))runCombatLoadout=[...runCombatLoadout,id];
  if(equip)applyCombatSlot(runCombatLoadout.indexOf(id));else combatMag.set(id,item(guns,id).mag);
  return true;
 },
 remove(id){
  if(!runCombatLoadout?.includes(id))return;
  runCombatLoadout=runCombatLoadout.filter(v=>v!==id);combatMag.delete(id);
  combatSlot=Math.max(0,runCombatLoadout.indexOf(active));
 }
};
const startBeforeCombatLoadout=start;
start=function(){
 const was=mode;const result=startBeforeCombatLoadout();
 if(was!=='play'&&mode==='play'&&player){runCombatLoadout=useCombatLoadout()?readCombatLoadout():null;combatLoadoutPlayer=player;combatMag=new Map();combatSlot=0;if(runCombatLoadout&&!vehicleOn)applyCombatSlot(0,true)}
 return result;
};
const cycleBeforeCombatLoadout=cycleWeapon;
cycleWeapon=function(){
 if(mode!=='play'||paused||!player||finishResult||!useCombatLoadout()||vehicleOn||capturedHeli()||hqRide)return cycleBeforeCombatLoadout();
 if(!runCombatLoadout||combatLoadoutPlayer!==player){runCombatLoadout=readCombatLoadout();combatLoadoutPlayer=player;combatMag=new Map();combatSlot=Math.max(0,runCombatLoadout.indexOf(active))}
 else if(weaponSlot==='gun'&&runCombatLoadout.includes(active))combatSlot=runCombatLoadout.indexOf(active);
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
const bbGresMap=arenas.length,bbGresLimit=198;
const bbGresTree={x:-36,z:-20,y:0},bbGresBells={x:-25.7,z:-40,y:0},bbGresStart={x:0,z:79,y:0};
const bbGresBlocks=[],bbGresHouses=[],bbGresRoads=[],bbGresPlants=[];
arenas.push({name:'Gresford · Heritage Defence',sky:'#83bce1',fog:'#b5cfca',floor:'#78a94f',wall:'#78946a',panel:'#b9a58c',accent:'#e9c76e',dark:'#53664e',blocks:bbGresBlocks});
function bbGresCollider(x,z,w,h,d,y=0,k='gresSolid'){const a=[x,z,w,h,d,y,k];bbGresBlocks.push(a);return a}
function bbGresRoad(x,z,X,Z,w){bbGresRoads.push({x,z,X,Z,w})}
// Original village-road layout: the carriageway and its verges stay entirely outside the churchyard.
bbGresRoad(-66,-61,-15,-61,5.8);
bbGresRoad(-15,-65,-15,-7.3,6.0);
bbGresRoad(-15,-7.3,12,-10,6.4);
bbGresRoad(12,-10,48,64,6.4);
bbGresRoad(-66,11,-66,-61,5.4);
bbGresRoad(-66,-7.3,-15,-7.3,5.8);
bbGresRoad(-15,-35,75,-49,5.4); // Pant Lane: a gentle rise away from The Green
const bb71PantRoad=bbGresRoads[bbGresRoads.length-1];
function bb71PantLocal(x,z){const r=bb71PantRoad,l=Math.hypot(r.X-r.x,r.Z-r.z),ux=(r.X-r.x)/l,uz=(r.Z-r.z)/l;return {u:(x-r.x)*ux+(z-r.z)*uz,v:(x-r.x)*-uz+(z-r.z)*ux,l}}
function bb71PantGrade(x,z){const {u,v,l}=bb71PantLocal(x,z);return 2.25*clamp((u-24)/58,0,1)*clamp((l+13-u)/13,0,1)*clamp((7.1-Math.abs(v))/3.0,0,1)}
bbGresRoad(12,-10,65,34,5.6);
bbGresRoad(26,14,61,-24,4.4);
const bbGresResidentialRoadStart=bbGresRoads.length;
// Southern and eastern streets, following the relative layout of the supplied village map.
for(const a of [
 [48,64,84,99,6.4],[84,99,167,42,7.1],[84,99,35,141,7.1],[35,141,1,192,7.1],
 [-65,11,-67,63,5.4],[-67,63,-74,115,5.3],[-74,115,-74,192,5.3],
 [-74,84,-20,64,5.1],[-20,64,1,66,4.1],[1,66,31,72,4.1],[31,72,48,64,4.1],
 [26,72,19,90,4.5],[19,90,-35,101,4.5],[-35,101,-74,115,4.5],
 [65,34,94,55,4.7],[94,55,121,35,4.7],[121,35,158,49,4.7],
 [75,68,111,47,4.5],[111,47,141,62,4.5],[141,62,154,79,4.5],
 [84,99,90,140,5.2],[90,140,124,171,4.9],
 [111,80,133,112,4.7],[133,112,170,134,4.7],
 [90,140,69,170,4.7],[69,170,60,192,4.7],
 [35,141,38,160,4.5],[38,160,53,168,4.5],[53,168,70,154,4.5],[19,90,24,114,3.8],[24,114,11,114,3.8],[90,140,104,119,3.8]
])bbGresRoad(...a);
function bbGresHouse(x,z,w,d,h,face,seed){
 const sides=[bbGresCollider(x,z-d/2,w,h,.32,0,'gresHouseWall'),bbGresCollider(x,z+d/2,w,h,.32,0,'gresHouseWall'),bbGresCollider(x-w/2,z,.32,h,d,0,'gresHouseWall'),bbGresCollider(x+w/2,z,.32,h,d,0,'gresHouseWall')];
 bbGresCollider(x,z,w,.32,d,h-.04,'gresRoof');
 const gardens=[];bbGresHouses.push({x,z,w,d,h,face,seed,sides,gardens});
 // Low detached garden wall with a clear pedestrian path.
 const r=face===0?1:-1,zz=z+r*(d/2+3);
 gardens.push(bbGresCollider(x-w/2+.75,zz,1.45,.68,.28,0,'gresGardenWall'));
 gardens.push(bbGresCollider(x+w/2-.75,zz,1.45,.68,.28,0,'gresGardenWall'));
}
[[ -16,13,5.2,7,4.5,0],[-10,23,5.7,7,4.7,0],[-4,33,5.5,7.5,4.3,0],[1,43,5.2,6,4.2,0],
 [5,-56,6,7,4.2,0],[14,-51,6,7,4.8,0],[23,-34,5.8,7,4.7,0],[31,-30,6.5,7,4.4,0],
 [17,-60,6,7,4.3,0],[28,-60,6.3,6,4.6,0],[41,-61,7,7,4.1,0],[53,-61,7,7,4.5,0],
 [45,-32,7,6.5,4.4,1],[56,-35,6,7,4.5,1],[58,-15,6,7,4.5,0],[48,-9,6,6,4.4,1],
 [57,10,6.4,7,4.5,0],[48,21,6,6,4.6,0],[59,45,7,7,4.2,1],[54,57,6,6,4.6,1],
 [-34,24,6,7,4,0],[-45,24,7,7,4,0],[-55,29,6,7,4.3,0],[-44,52,7,6,4.3,1],[-55,53,6,7,4.3,1]].forEach((a,i)=>bbGresHouse(...a,i));
// Additional detached and terraced homes, with original façades and gardens.
function bbGresSegGap(x,z,r){const dx=r.X-r.x,dz=r.Z-r.z,t=Math.max(0,Math.min(1,((x-r.x)*dx+(z-r.z)*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-r.x-t*dx,z-r.z-t*dz)}
const bbGresCricket={x:-3,z:151,rx:26.16,rz:27.06},bbGresFootball={x:-52,z:165,w:32,d:47},bbGresFuel={x:52,z:146};
const bbGresSouthHomes=[];
for(const r of bbGresRoads.slice(bbGresResidentialRoadStart)){
 const dx=r.X-r.x,dz=r.Z-r.z,len=Math.hypot(dx,dz);
 for(let t=10;t<len-5;t+=10.7)for(const s of [-1,1]){
  const x=r.x+dx*t/len+s*dz/len*9.3,z=r.z+dz*t/len-s*dx/len*9.3;
  if(z<64||x<-86||x>178||z>188||((x+3)/38)**2+((z-151)/39)**2<1||Math.abs(x+52)<19&&Math.abs(z-165)<29||Math.abs(x-11)<17&&Math.abs(z-102)<20||Math.abs(x-104)<17&&Math.abs(z-108)<18||Math.abs(x-52)<19&&Math.abs(z-146)<19)continue;
  if(bbGresRoads.some(v=>bbGresSegGap(x,z,v)<v.w/2+4.3)||bbGresHouses.some(h=>Math.abs(h.x-x)<8.1&&Math.abs(h.z-z)<9.1))continue;
  const seed=bbGresHouses.length,w=5.2+(seed%3)*.4,d=6.1+(seed%2)*.8,h=3.9+(seed%4)*.22;
  bbGresHouse(x,z,w,d,h,s>0?0:1,seed);bbGresSouthHomes.push({x,z});
 }
}
// A stylised school footprint, not a reproduction of any real building plan.
bbGresCollider(-49,4,16,4,12);
// Original, closed scenic buildings at the Pant Lane junction; no interior interactions.
const bb71FormerPub={x:-4,z:-45.2,w:11.5,d:8.6,h:4.7},bb71Takeaway={x:-4,z:-27.1,w:10.8,d:6.4,h:2.9};
for(const q of [bb71FormerPub,bb71Takeaway])bbGresCollider(q.x,q.z,q.w,q.h,q.d,0,'gresSolid');
const bb71Terrace={x:-4.2,z:-18.3,w:9.5,d:7.7,h:4.7};bbGresCollider(bb71Terrace.x,bb71Terrace.z,bb71Terrace.w,bb71Terrace.h,bb71Terrace.d,0,'gresSolid');
// Church shell: original walk-in nave, side porch, altar and symbolic tower.
const bbGresChurch={x:-37,z:-40,w:27,d:13,h:7};
const bbGresStone='#b69b78',bbGresTrim='#dbc7a6';
function bbGresWall(x,z,w,h,d,y=0){return bbGresCollider(x,z,w,h,d,y,'gresChurch')}
// Original second arch entrance on the far side of the stylised church.
bbGresWall(-49.825,-46.5,1.35,7,.45);
bbGresWall(-35.475,-46.5,23.95,7,.45);
bbGresWall(-48.3,-46.5,1.7,4.25,.45,2.75);
bbGresWall(-49,-33.5,3,7,.45);
// Fictional breakaway stained-glass panel: only the scripted boss escape can remove it.
const bbGresBreakWindow={x:-33,z:-33.5,w:3.0,sill:.62,top:4.45};
bbGresWall(-39.25,-33.5,9.5,7,.45);bbGresWall(-27.25,-33.5,8.5,7,.45);
bbGresWall(-33,-33.5,3,.62,.45);bbGresWall(-33,-33.5,3,2.55,.45,4.45);
const bbGresWindowPanel=bbGresCollider(-33,-33.5,3,3.83,.45,.62,'gresScriptWindow');
bbGresWall(-50.5,-40,.45,7,13);
bbGresWall(-23.5,-40,.45,7,13);
bbGresWall(-45.5,-33.5,4,3.8,.45,3.2);
bbGresWall(-37,-40,27,.35,13,7);
bbGresWall(-54,-40,6.5,15,7);
bbGresWall(-48.4,-30.9,.45,3.6,5);
bbGresWall(-43.1,-30.9,.45,3.6,5);
bbGresWall(-45.8,-30.9,5.5,.3,5,3.6);
// Solid sandstone around each arched opening, leaving the actual passage open.
function bb43ArchJamb(x,z,left,right,half,spring,top,wallTop,depth){
 const add=(l,r,y,h)=>{if(r-l>.01&&h>.01)bbGresWall((l+r)/2,z,r-l,h,depth,y)};
 add(left,x-half,0,spring);add(x+half,right,0,spring);
 const rows=8,step=(top-spring)/rows;
 for(let i=0;i<rows;i++){const y=spring+i*step,w=half*(1-i/rows);add(left,x-w,y,step+.012);add(x+w,right,y,step+.012)}
 add(left,right,top,wallTop-top)
}
bb43ArchJamb(-45.8,-28.4,-48.4,-43.1,1.35,2.12,3.00,3.60,.45);
bb43ArchJamb(-45.8,-33.5,-47.5,-44.0,1.35,2.12,3.05,3.21,.45);
bb43ArchJamb(-48.3,-46.5,-49.15,-47.45,.85,2.16,2.75,2.76,.45);
bbGresCollider(-36,-20,2.7,4,2.7);
bbGresCollider(-24.5,-40,1.35,1.18,6.45); // altar
bbGresCollider(-29.5,-44.82,.98,1.17,.87,.13,'gresSolid'); // protected freestanding Roman altar replica
for(let i=0;i<5;i++)for(const side of [-1,1])bbGresCollider(-43+i*3.25,-40+side*3.65,.79,1.30,2.35,0,'gresPew');
for(const X of [-46,-39.5,-33,-27.5])for(const s of [-1,1])bbGresCollider(X,-40+s*2.2,.48,5.4,.48);
// Symbolic lake with an irregular shoreline. Low invisible water collision keeps players on land.
for(let i=0;i<11;i++){const z=35+i*2.6,x=17+(i-5)*.38,w=24*Math.sqrt(Math.max(.08,1-((i-5)/5.6)**2));bbGresCollider(x,z,w,.8,2.65,0,'gresLake')}
for(const [x,z] of [[-57,-2],[-72,-22],[-71,-49],[-24,-67],[-9,-56],[0,50],[-7,57],[5,30],[32,60],[41,51],[44,36],[-37,16],[-26,39],[-55,44],[61,-4],[61,24],[40,-17],[3,-24],[27,-55],[-16,-12],[-11,-4],[-18,2],[-58,-28],[-32,-55],[-24,-21],[-52,-18]]){
 const block=bbGresCollider(x,z,.62,3.5,.65,0,'gresTree');bbGresPlants.push({x,z,block});
}
// A fictional churchyard perimeter, inspired by the sandstone and ironwork reference.
const bbGresYard={L:-60.5,R:-20.5,F:-12.5,B:-54.5,front:-45.8,side:-35.0,north:-48.3};
const bbGresYardEdges=[];
function bbGresYardEdge(x,z,X,Z){
 const dx=X-x,dz=Z-z,len=Math.hypot(dx,dz);if(len<.02)return;
 bbGresYardEdges.push({x,z,X,Z,len});
 bbGresCollider((x+X)/2,(z+Z)/2,Math.abs(dx)||.44,2.08,Math.abs(dz)||.44,0,'gresBoundary');
}
const bbGY=bbGresYard,bbGateHalf=1.65;
bbGresYardEdge(bbGY.L,bbGY.F,bbGY.front-bbGateHalf,bbGY.F);
bbGresYardEdge(bbGY.front+bbGateHalf,bbGY.F,bbGY.R,bbGY.F);
bbGresYardEdge(bbGY.L,bbGY.B,bbGY.north-2.15,bbGY.B);
bbGresYardEdge(bbGY.north+2.15,bbGY.B,bbGY.R,bbGY.B);
bbGresYardEdge(bbGY.L,bbGY.B,bbGY.L,bbGY.F);
bbGresYardEdge(bbGY.R,bbGY.B,bbGY.R,bbGY.side-bbGateHalf);
bbGresYardEdge(bbGY.R,bbGY.side+bbGateHalf,bbGY.R,bbGY.F);
const bbGresYardTrees=[[-58.1,-50.6],[-54.8,-52.2],[-42.0,-52.2],[-31.4,-52.3],[-21.8,-43.3],[-25.5,-52.4],[-22.9,-15.2],[-55,-16.9],[-58.1,-23.5],[-26.8,-29.3],[-51.8,-34.6],[-43.5,-15.5]];
for(const [x,z] of bbGresYardTrees)bbGresCollider(x,z,.76,3,.76,0,'gresYardTree');
// Decorative grave markers in the fictional churchyard, kept away from paths and objectives.
const bbGresGraves=[];
for(let i=0;i<4;i++)for(let j=0;j<3;j++)bbGresGraves.push({x:-57.5+i*2.65,z:-31.3+j*2.55,kind:(i+j)%4});
for(let i=0;i<5;i++)for(let j=0;j<2;j++)bbGresGraves.push({x:-41.5+i*2.75,z:-29.5+j*2.55,kind:(i+2*j)%4});
for(let i=0;i<4;i++)bbGresGraves.push({x:-41.2+i*3.6,z:-47.95,kind:i%4});
for(let i=0;i<3;i++)bbGresGraves.push({x:-29.5+i*2.7,z:-16.8,kind:i%4});
for(const [i,g] of bbGresGraves.entries()){
 g.tomb=[0,2,4,7,9,12,15,20,22].includes(i);
 if(g.tomb){g.w=i%3===0?1.43:1.20;g.d=i%3===0?2.02:1.73;g.h=i%3===0?.78:.62;bbGresCollider(g.x,g.z,g.w,g.h,g.d,0,'gresGrave')}
 else bbGresCollider(g.x,g.z,.66,.85,.23,0,'gresGrave');
}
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
 bbGresYardPath(g.front,g.F+1.45,g.front,-28.25,2.7);
 bbGresYardPath(g.R+1.50,g.side,-22.1,g.side,1.65);
 bbGresYardPath(-22.1,g.side,-22.1,-49.7,1.65);
 bbGresYardPath(-22.1,-49.7,-48.3,-49.7,1.75);
 bbGresYardPath(-48.3,-49.7,-48.3,-46.5,1.75);
 bbGresYardPath(g.north,g.B-2.8,g.north,-46.5,2.8);
 for(const s of [-1,1]){const x=g.north+s*2.15;box(x,0,g.B,.58,2.65,.62,'#a18e73');box(x,2.65,g.B,.76,.16,.78,'#c4b493');box(x,2.81,g.B,.38,.23,.42,'#a99b80');bbGresRailLine(x,g.B+.05,x,g.B+1.65,false)}
 for(let i=0;i<bbGresYardTrees.length;i++){
  const [x,z]=bbGresYardTrees[i],start=vertices.length;if(i%3===0){
   box(x,0,z,.74,4.3,.74,'#68553d');
   for(let k=0;k<4;k++){let w=4.8-k*.89;box(x,1.65+k*1.17,z,w,1.5,w*.83,['#294b34','#345d3b','#436944','#567b4c'][k])}
  }else bbGresTreeMesh(x,z);wallCaptureKey(bbGresBlocks.find(b=>b[6]==='gresYardTree'&&b[0]===x&&b[1]===z),start)
 }
 for(const {x,z,kind} of bbGresGraves){
  const g=bbGresGraves.find(v=>v.x===x&&v.z===z),c=['#a4a499','#81877f','#b6b0a1','#9e988a'][kind];
  if(g.tomb){const {w,d,h}=g;box(x,.015,z,w,.11,d,'#777a6b');box(x,.12,z,w-.14,h-.25,d-.18,'#777466');box(x,h-.15,z,w+.06,.09,d+.06,'#a5a491');box(x,h-.06,z,w-.04,.06,d-.04,'#8c8e80');
   for(const s of [-1,1]){box(x+s*(w/2-.11),.19,z,.055,h-.40,d-.34,'#8c8977');box(x,.19,z+s*(d/2-.16),w-.33,h-.40,.055,'#898573')}
   for(let n=0;n<4;n++)box(x,h+.004,z-.28+n*.13,w*.55,.013,.026,'#77796d');
   if(kind===0){box(x,h+.013,z+.42,.11,.02,.38,'#6f7168');box(x,h+.013,z+.42,.29,.02,.09,'#6f7168')}
   continue
  }
  box(x,.02,z,.83,.09,1.35,'#898b80');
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
 for(const b of a.sides){const start=vertices.length;box(b[0],0,b[1],b[2],b[3],b[4],body);wallCaptureKey(b,start)}cityGabledRoof(x,h,z,w,d,roof);const facadeStart=vertices.length;
 box(x,.01,z+sg*(d/2+1.7),w+1,.065,3.4,'#79a353');
 box(x,.08,z+sg*(d/2+1.7),1.15,.06,3.4,'#d0c5aa');
 box(x,.02,front,1.1,2.1,.13,'#4c4039');
 box(x+.36,1.04,front+sg*.09,.09,.09,.06,'#c7b17a');
 for(const yy of [1.12,2.85])for(const k of [-1,1]){
  const X=x+k*w*.29;box(X,yy,front,1.25,1.02,.17,'#dedbd0');box(X,yy+.09,front+sg*.11,1.03,.82,.08,'#668f9b');
  box(X,yy+.08,front+sg*.17,.055,.85,.035,'#f4f0dd');box(X,yy+.47,front+sg*.17,1.05,.055,.035,'#f4f0dd');
  if(yy<2)box(X,yy-.11,front+sg*.12,1.36,.11,.32,'#bdb7a6');
 }
 wallCaptureKey(a.sides[sg===1?1:0],facadeStart);
 for(const xx of [-1,1]){const start=vertices.length;box(x+xx*(w/2-.75),0,z+sg*(d/2+3),1.45,.68,.28,'#9a9180');box(x+xx*(w/2-.75),.68,z+sg*(d/2+3),1.52,.09,.35,'#bdb49c');wallCaptureKey(a.gardens[xx===-1?0:1],start);box(x+xx*(w/2-.5),.05,z+sg*(d/2+1),.75,.8,.75,'#567f40')}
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
  for(let i=0;i<11;i++)for(let j=0;j<6;j++){const X=-49+i*2.36+(j%2)*.18;if(s===-1&&Math.abs(X+48.3)<1.4&&j<3||s===1&&Math.abs(X+33)<1.72&&j<4)continue;box(X,.37+j*1.12,-40+s*6.76,.85,.32,.055,['#b4a088','#c0a581','#aa9474'][(i+j)%3])}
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
function bbGresScriptWindowMesh(){
 const p=bbGresBreakWindow,start=vertices.length;
 // Tall coloured glass mosaic, decorative mullions, all masked together in the scripted event.
 box(p.x,p.sill,p.z,p.w,3.83,.24,'#384c56');
 for(const s of [-1,1]){const z=p.z+s*.14;
  for(let i=0;i<4;i++)for(let j=0;j<7;j++)box(p.x+(i-1.5)*.68,p.sill+.12+j*.50,z,.62,.44,.045,['#7879a1','#e5bc68','#719aac','#8b576d','#92ac7c'][(i+j*2)%5]);
  for(let i=-1;i<=1;i++)box(p.x+i*.68,p.sill+.06,z+s*.035,.075,3.70,.065,'#b9aa86');
 }
 wallCaptureKey(bbGresWindowPanel,start);
 for(const s of [-1,1])box(p.x+s*1.54,p.sill,p.z,.15,3.85,.60,'#bba784');
 box(p.x,p.sill-.035,p.z,3.18,.10,.65,'#cdbb9b');box(p.x,p.top,p.z,3.2,.17,.58,'#cdbb9b')
}
function bbGresChurchMesh(){
 box(-37,.02,-40,27,.11,13,'#c0b7a2');
 for(const b of bbGresBlocks.filter(b=>b[6]==='gresChurch')){const [x,z,w,h,d,y]=b;box(x,y,z,w,h,d,bbGresStone);if(h>1)for(let k=y+.72;k<y+h-.1;k+=.76)box(x,k,z,w+.025,.032,d+.025,'#8f9187')}
 // Stepped slate roof, stone buttresses, crenellated tower and arched window motifs.
 for(let i=0;i<8;i++)box(-37,7+i*.27,-40,27.6,.29,13.6-i*1.55,i%2?'#555b5b':'#404a4f');
 for(const s of [-1,1]){
  for(const X of [-48,-40,-32,-25]){if(s===-1&&X===-48||s===1&&X===-32)continue;box(X,0,-40+s*6.6,.65,4.4,.92,bbGresTrim);box(X,4.1,-40+s*6.6,.92,.27,1.05,'#c3beae')}
  for(const X of [-40,-33,-26]){if(s===1&&X===-33)continue;bbGresStainedWindow(X,-40+s*6.82,2.25,1.6,3.0,s);bbGresGothic(X,-40+s*6.99,2.1,1.85,3.45,null,s);bbGresStainedWindow(X,-40+s*6.20,2.25,1.5,3.0,-s);bbGresGothic(X,-40+s*6.01,2.1,1.85,3.45,null,-s)}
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
 bbGresScriptWindowMesh();
 // Nave: timber pews, centre aisle runner, original altar with candle stands, plants and cross.
 box(-36,.13,-40,22,.025,2.15,'#7f3537');
 for(let i=0;i<5;i++)for(const s of [-1,1]){const X=-43+i*3.25,Z=-40+s*3.65;box(X,.35,Z,.79,.45,2.35,'#795137');box(X-.31,.74,Z,.16,.56,2.35,'#986944');for(const o of [-1,1])box(X,.07,Z+o*1.04,.69,.72,.19,'#6d4935');box(X-.35,.85,Z,.12,.12,2.35,'#bd8b50')}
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
const bbGriffin={z:-59.5,entry:-69,crest:-87.5,lip:-99.5,end:-111,turn:-96,h:15.3,tunnelZ:-40,roadHalf:3.35};
const bbGriffinCut={L:-112,R:-69,B:-71,F:-12};
function bbGriffinProfile(x){
 const g=bbGriffin;
 if(x>=g.entry||x<=g.end)return 0;
 if(x>=g.crest)return -g.h*(g.entry-x)/(g.entry-g.crest);
 if(x>=g.lip)return -g.h;
 return -g.h*(x-g.end)/(g.lip-g.end);
}
function bbGriffinGrade(x,z){
 const g=bbGriffin,side=d=>clamp((10-d)/6.25,0,1);
 const horizontal=bbGriffinProfile(x)*side(Math.abs(z-g.z));
 const along=z<g.z?clamp((z-(g.z-10))/10,0,1):z<=-36?1:clamp((-12-z)/24,0,1);
 const vertical=-g.h*along*side(Math.abs(x-g.turn));
 return Math.min(horizontal,vertical)+bb71PantGrade(x,z)
}
function bbGriffinTerrainNear(x,z){const c=bbGriffinCut;return (x>c.L-.1&&x<c.R+.1&&z>c.B-.1&&z<c.F+.1)||(x>7&&x<90&&z>-62&&z<-30)}
const bbGresFloor24=floorAt;
floorAt=function(x,z,above,r=.26){
 if(map!==bbGresMap||!bbGriffinTerrainNear(x,z))return bbGresFloor24(x,z,above,r);
 let h=bbGriffinGrade(x,z);for(const b of cityPhysicsNear(x,z,r+.08)){const top=(b[5]||0)+b[3];if(above>=top-.045&&overlapXZ(x,z,b,r))h=Math.max(h,top)}return h
};
const bbGresCeil32=headCeiling;
headCeiling=function(x,z,feet,r=.31,height=BODY_H){
 if(map!==bbGresMap||!bbGriffinTerrainNear(x,z))return bbGresCeil32(x,z,feet,r,height);
 let h=ceiling;for(const b of cityPhysicsNear(x,z,r+.08)){const y=b[5]||0;if(y>=feet+height-.075&&overlapXZ(x,z,b,r))h=Math.min(h,y)}return h
};
const bbGresRay24=worldRay;
worldRay=function(o,d,limit=60){
 let end=bbGresRay24(o,d,limit);
 if(map!==bbGresMap)return end;
 const X=o.x+d.x*limit,Z=o.z+d.z*limit,c=bbGriffinCut;
 const griffin=!(Math.max(o.x,X)<c.L||Math.min(o.x,X)>c.R||Math.max(o.z,Z)<c.B||Math.min(o.z,Z)>c.F),pant=!(Math.max(o.x,X)<7||Math.min(o.x,X)>90||Math.max(o.z,Z)<-62||Math.min(o.z,Z)>-30);if(!griffin&&!pant)return end;
 const plane=d.y<-.000001?-o.y/d.y:-1;
 // The usual flat-ground intersection must not stop rays over the excavated terrain.
 if(plane>=0&&Math.abs(end-plane)<.001&&bbGriffinGrade(o.x+d.x*plane,o.z+d.z*plane)<-.02){
  end=limit;for(const b of cityPhysicsRay(o,d,limit)){if(wallIsBroken(b))continue;const [x,z,w,h,l,y=0]=b;const t=rayBox(o,d,V(x-w/2,y,z-l/2),V(x+w/2,y+h,z+l/2),end);if(t<end)end=t}
 }
 const delta=t=>o.y+d.y*t-bbGriffinGrade(o.x+d.x*t,o.z+d.z*t);
 let last=0;
 for(let t=.25;t<=end+.25;t+=.25){const u=Math.min(t,end);if(delta(u)<-.015){let lo=last,hi=u;for(let i=0;i<8;i++){let m=(lo+hi)/2;if(delta(m)>0)lo=m;else hi=m}return Math.min(end,hi)}if(u>=end)break;last=u}
 return end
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
function bbGriffinWall(x,z,w,d){
 const y=bbGriffinGrade(x,z),low=Math.min(y,bbGriffinGrade(x-w/2,z-d/2),bbGriffinGrade(x+w/2,z+d/2));
 const block=bbGresCollider(x,z,w,1.18+y-low,d,low,'gresHillWall');bbGresExtensionWalls.push({x,z,w,d,y,low,block})
}
for(const s of [-1,1])for(let i=0;i<28;i++){const x=-69.5-i*.95;if(s===1&&x<-91.5)continue;bbGriffinWall(x,bbGriffin.z+s*3.9,.97,.46)}
for(const s of [-1,1])for(let i=0;i<48;i++){const z=-57.7+i*.95;if(s===1&&z<-55.7)continue;bbGriffinWall(-96+s*3.9,z,.46,.97)}
// Broad rounded arch with a real clear opening on the lower roadway.
const bbGresTunnelBlocks=[],bbGriffinBridgeY=-bbGriffin.h;
function bbGresTunnelBlock(x,z,w,h,d,y=0){const b=bbGresCollider(x,z,w,h,d,y+bbGriffinBridgeY,'gresRailBridge');bbGresTunnelBlocks.push(b)}
bbGresTunnelBlock(-102.0,-40,5.4,5.5,7.2);
bbGresTunnelBlock(-90.0,-40,5.4,5.5,7.2);
bbGresTunnelBlock(-96,-40,6.7,1.35,7.2,4.15);
for(const s of [-1,1]){
 bbGresTunnelBlock(-96+s*2.95,-40,.80,1.22,7.2,2.95);
 bbGresTunnelBlock(-96+s*2.32,-40,.57,.67,7.2,3.48);
}
bbGresTunnelBlock(-96,-40,19.8,.44,7.6,5.5);
// Pub and school scenery, using generic building shapes.
// Griffin Inn uses the existing Turf interior at a village-sized footprint.
// All three venue interiors reuse the existing Turf layout at individual scales.
const bbGresPubs=[
 {id:'griffin',name:'Griffin Inn',sign:'GRIFFIN INN',x:-75,z:-41.6,w:13,d:15.5,color:'#d6c9af',roof:'#454c4c'},
 {id:'legion',name:'Gresford Legion',sign:'GRESFORD LEGION',x:11,z:102,w:15,d:17,color:'#c4b7a0',roof:'#3f4e52'},
 {id:'plough',name:'The Plough',sign:'THE PLOUGH',x:104,z:108,w:13.5,d:16,color:'#e2d7bf',roof:'#65554b'}
];
const bbGriffinPub=bbGresPubs[0],bbGP=bbGriffinPub;
function bbGriffinFromCity(p,v=bbGP){return {...p,x:v.x+(p.x-CITY_PUB_X)*v.sx,z:v.z+(p.z-CITY_PUB_Z)*v.sz}}
function bbGriffinToCity(p,v=bbGP){return {...p,x:CITY_PUB_X+(p.x-v.x)/v.sx,z:CITY_PUB_Z+(p.z-v.z)/v.sz}}
for(const v of bbGresPubs){
 v.h=3.8;v.sx=v.w/CITY_PUB_W;v.sz=v.d/CITY_PUB_D;v.shell=[];
 v.door=bbGriffinFromCity({x:CITY_PUB_DOOR_X,z:CITY_PUB_FRONT,y:0},v);v.bar=bbGriffinFromCity(CITY_BAR_SERVICE,v);
 for(const b of cityBlocks.filter(b=>b[6]?.startsWith('city:pub')&&b[6]!=='city:pubUpper')){
  const p=bbGriffinFromCity({x:b[0],z:b[1]},v),kind=b[6],c=bbGresCollider(p.x,p.z,b[2]*v.sx,b[3],b[4]*v.sz,b[5]||0,'gresPub');
  if(kind==='city:pubWall'||kind==='city:pubRoof')v.shell.push(c)
 }
}
const bbGriffinDoor=bbGP.door,bbGriffinBar=bbGP.bar,bbGriffinShell=bbGP.shell;
bbGresCollider(-55.7,10.5,4.7,3,5.5,0,'gresVillageProp');
const bbGriffinOaks=[];
for(let i=0;i<9;i++)bbGriffinOaks.push({x:-65.5-i*3.5,z:-66.7-(i%3)*.7,oak:true});
for(const [x,z] of [[-72,-53.7],[-83,-53.7],[-92.5,-53.7],[-101,-50],[-102,-28],[-85,-29],[-84,-35]])bbGriffinOaks.push({x,z,oak:false});
for(const t of bbGriffinOaks){const y=bbGriffinGrade(t.x,t.z);bbGresCollider(t.x,t.z,t.oak?1.1:.7,t.oak?4.8:3.5,t.oak?1.1:.7,y,'gresVillageTree')}
const bbGriffinCars=[{x:-36.4,z:4.0,c:'#5d7387'},{x:-36.4,z:8.3,c:'#c4c5c4'},{x:-78.5,z:-29.1,c:'#77483d'},{x:-73.5,z:-29.1,c:'#607b6e'}];

function bbGriffinTerrainMesh(){
 const g=bbGriffin,c=bbGriffinCut,axis=(lo,hi,marks)=>[...new Set([lo,hi,...marks,...Array.from({length:Math.ceil(hi-lo)},(_,i)=>lo+i)].filter(v=>v>=lo&&v<=hi))].sort((a,b)=>a-b);
 const xs=axis(c.L,c.R,[g.entry,g.crest,g.lip,g.end,g.turn-4.35,g.turn-3.35,g.turn+3.35,g.turn+4.35]),zs=axis(c.B,c.F,[g.z-4.35,g.z-3.35,g.z+3.35,g.z+4.35,-36]);
 for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++){
  const x=xs[i],X=xs[i+1],z=zs[j],Z=zs[j+1],xx=(x+X)/2,zz=(z+Z)/2;
  const hdist=xx>=g.turn-3.35?Math.abs(zz-g.z):99,vdist=zz>=g.z-3.35?Math.abs(xx-g.turn):99,d=Math.min(hdist,vdist);
  const road=d<3.351,verge=d<4.351,shade=(i+j)%5,col=road?'#73777a':verge?'#a9aaa0':['#678d48','#6f9450','#72964e','#648849','#769a53'][shade];
  const y=(a,b)=>bbGriffinGrade(a,b)+(road?.075:verge?.055:0);
  raceQuad(V(x,y(x,z),z),V(X,y(X,z),z),V(X,y(X,Z),Z),V(x,y(x,Z),Z),col)
 }
 // Grey stone retaining walls and caps, following the road gradient.
 for(const w of bbGresExtensionWalls){const start=vertices.length;box(w.x,w.low,w.z,w.w,1.12+w.y-w.low,w.d,'#777b75');box(w.x,w.y+1.10,w.z,w.w+.06,.12,w.d+.06,'#a4a59b');
  for(let j=0;j<3;j++)box(w.x,w.y+.12+j*.30,w.z,w.w+.013,.024,w.d+.015,'#555c54');wallCaptureKey(w.block,start)}
 // Level roads link the top and exit of the cutting to the abstract village.
 bbGresRoadMesh({x:-66,z:g.z,X:g.entry,Z:g.z,w:6.0});
 bbGresRoadMesh({x:-96,z:-12,X:-96,Z:-7.3,w:6.3});
 bbGresRoadMesh({x:-96,z:-7.3,X:-66,Z:-7.3,w:6.3});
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
  const z=-40+s*3.65,Y=bbGriffinBridgeY;
  // Voussoirs define a broad rounded stone arch without closing its opening.
  for(let i=0;i<=14;i++){const a=Math.PI*i/14,x=-96+Math.cos(a)*3.18,y=Y+2.55+Math.sin(a)*1.72;box(x,y,z,.43,.43,.27,['#a4a69b','#93978f'][i%2])}
  box(-96,Y+5.94,z,19.8,.70,.38,'#757b75');box(-96,Y+6.59,z,19.8,.14,.44,'#a2a69c');
  for(let i=0;i<25;i++)box(-105.6+i*.8,Y+6.73,z,.065,.86,.065,'#464d48');
  for(const h of [.23,.79])box(-96,Y+6.73+h,z,19.8,.055,.055,'#424a44');
 }
 // Rail bed, wooden sleepers, two polished steel rails over the road.
 box(-96,bbGriffinBridgeY+5.94,-40,19.8,.13,3.2,'#555954');
 for(let i=0;i<33;i++)box(-105.55+i*.59,bbGriffinBridgeY+6.07,-40,.20,.13,2.15,'#6e5742');
 for(const s of [-1,1]){box(-96,bbGriffinBridgeY+6.20,-40+s*.78,19.75,.13,.09,'#343a3c');box(-96,bbGriffinBridgeY+6.32,-40+s*.78,19.75,.045,.12,'#b7bcb9')}
}
const bbGresGlyphs={A:[2,5,7,5,5],B:[6,5,6,5,6],C:[7,4,4,4,7],D:[6,5,5,5,6],E:[7,4,6,4,7],F:[7,4,6,4,4],G:[7,4,5,5,7],H:[5,5,7,5,5],I:[7,2,2,2,7],J:[1,1,1,5,7],K:[5,5,6,5,5],L:[4,4,4,4,7],M:[5,7,7,5,5],N:[5,7,7,7,5],O:[7,5,5,5,7],P:[7,5,7,4,4],Q:[7,5,5,7,1],R:[6,5,6,5,5],S:[7,4,7,1,7],T:[7,2,2,2,2],U:[5,5,5,5,7],V:[5,5,5,5,2],W:[5,5,7,7,5],X:[5,5,2,5,5],Y:[5,5,2,2,2],Z:[7,1,2,4,7]};
function bbGriffinSign(x,y,z,label,side=-1){
 const step=.075,width=label.length*4*step;box(x,y-.10,z,width+.34,.66,.10,'#433d2e');box(x,y-.07,z+side*.058,width+.25,.59,.036,'#273c35');
 for(let i=0;i<label.length;i++){const g=bbGresGlyphs[label[i]];if(!g)continue;for(let row=0;row<5;row++)for(let col=0;col<3;col++)if(g[row]&(1<<(2-col)))box(x-side*(-width/2+i*4*step+col*step+.06),y+.38-row*step,z+side*.085,step*.88,step*.88,.025,'#e8d6a1')}
}
const bbGresOuterTrees=[[-98,-77],[-86,-78],[-74,-80],[-64,-86],[-94,-11],[-83,-10],[-87,16],[-76,32],[-78,56],[-8,-85],[15,-85],[44,-85],[78,-45],[80,15],[73,55],[40,79],[-24,79],[-61,76]].map(([x,z])=>[x,z,bbGresCollider(x,z,.70,3.5,.70,0,'gresVillageTree')]);
function bbGriffinInterior(v=bbGP){
 const saved=vertices,facade=cityTurfFacade;vertices=[];cityTurfFacade=()=>{};
 try{cityPubDetails();const mesh=vertices;vertices=saved;
  for(let i=0;i<mesh.length;i+=18){if([0,6,12].some(k=>Math.abs(mesh[i+k]-CITY_PUB_X)>CITY_PUB_W/2+.35||Math.abs(mesh[i+k+2]-CITY_PUB_Z)>CITY_PUB_D/2+.35))continue;
   for(let k=0;k<18;k+=6){const p=bbGriffinFromCity({x:mesh[i+k],z:mesh[i+k+2]},v);vertices.push(p.x,mesh[i+k+1],p.z,mesh[i+k+3],mesh[i+k+4],mesh[i+k+5])}}
 }finally{vertices=saved;cityTurfFacade=facade}
}
function bbGresNewPubMesh(v){
 for(const b of v.shell)box(b[0],b[5],b[1],b[2],b[3],b[4],v.color);
 cityGabledRoof(v.x,v.h+.22,v.z,v.w,v.d,v.roof);
 const f=v.door.z;box(v.x-v.w*.28,v.h,v.z-2,.8,2,.82,'#9b8170');
 for(const X of [v.x-v.w*.36,v.x+v.w*.12,v.x+v.w*.36]){
  box(X,1.05,f+.045,1.28,1.52,.13,'#4a4036');box(X,1.16,f+.115,1.09,1.31,.045,'#8ca6aa');box(X,1.81,f+.16,1.12,.075,.04,'#e7dfcb');box(X,1.16,f+.16,.07,1.31,.04,'#e7dfcb');
 }
 for(const s of [-1,1])box(v.door.x+s*1.7*v.sx,0,f+.09,.14,2.45,.19,'#50453d');
 box(v.door.x,2.48,f+.09,3.4*v.sx,.20,.20,'#ad9671');
 bbGriffinSign(v.x,3.06,f+.24,v.sign,1);
 box(v.x,.02,f+2.15,v.w+2,.065,4.3,'#a4a49a');
 bbGriffinInterior(v);
}
// Original cricket and football recreation grounds.
const bbGresSportsProps=[];
function bbGresSportsBlock(x,z,w,h,d,y=0){const b=bbGresCollider(x,z,w,h,d,y,'gresSportsProp');bbGresSportsProps.push(b);return b}

/* Refined B5445 petrol station, aligned with the diagonal main road. */
const bb53FuelYaw=Math.atan2(42,49),bb53FuelC=Math.cos(bb53FuelYaw),bb53FuelS=Math.sin(bb53FuelYaw);
function bb53FuelPoint(u,v){return{x:bbGresFuel.x+u*bb53FuelC+v*bb53FuelS,z:bbGresFuel.z-u*bb53FuelS+v*bb53FuelC}}
function bb53FuelCollider(u,v,w,h,d,y=0){const p=bb53FuelPoint(u,v);return bbGresSportsBlock(p.x,p.z,w*bb53FuelC+d*bb53FuelS,h,w*bb53FuelS+d*bb53FuelC,y)}
// Approximate angled walls with short overlapping collision segments. The entrance stays open.
function bb53FuelWall(u,v,U,V,h,y=0){const len=Math.hypot(U-u,V-v),n=Math.max(1,Math.ceil(len/.65));for(let i=0;i<n;i++){const t=(i+.5)/n,p=bb53FuelPoint(u+(U-u)*t,v+(V-v)*t);bbGresSportsBlock(p.x,p.z,Math.abs((U-u)*bb53FuelC+(V-v)*bb53FuelS)/n+.18,h,Math.abs(-(U-u)*bb53FuelS+(V-v)*bb53FuelC)/n+.18,y)}}
for(const [u,v,U,V] of [[-1.6,4.6,2.4,4.6],[4.0,4.6,10.6,4.6],[-1.6,4.6,-1.6,10.3],[10.6,4.6,10.6,10.3],[-1.6,10.3,10.6,10.3],[-10.6,4.8,-10.6,10.3],[-3.4,4.8,-3.4,10.3],[-10.6,10.3,-3.4,10.3]])bb53FuelWall(u,v,U,V,3.3);
bb53FuelCollider(3.2,4.6,1.7,.88,.25,2.42);
bb53FuelCollider(4.5,7.45,12.5,.25,6.1,3.30);bb53FuelCollider(-7,7.55,7.5,.28,5.9,3.30);
bb53FuelCollider(0,-2.8,19.5,.32,7.5,3.73);
for(const u of [-6.6,0,6.6]){bb53FuelCollider(u,-2.8,.40,3.75,.43);bb53FuelCollider(u+1.05,-2.8,.70,1.52,.62)}
bb53FuelCollider(9.8,-8.4,.74,4.9,.45);
for(const z of [bbGresFootball.z-20.9,bbGresFootball.z+20.9])for(const s of [-1,1])bbGresSportsBlock(bbGresFootball.x+s*2.75,z,.13,1.95,.13);
const bbGresSouthTrees=[];
for(const [x,z] of [[-88,86],[-91,114],[-89,140],[-91,163],[-84,186],[-29,186],[-17,185],[10,184],[26,179],[48,185],[86,186],[110,190],[136,184],[164,172],[183,144],[174,96],[182,61],[150,18],[121,12],[100,15],[-14,85],[-21,112],[30,114],[27,119],[-33,128],[-71,151]]){
 if(bbGresRoads.some(r=>bbGresSegGap(x,z,r)<r.w/2+1.8)||bbGresHouses.some(h=>Math.abs(x-h.x)<h.w/2+1.2&&Math.abs(z-h.z)<h.d/2+1.2))continue;
 const block=bbGresCollider(x,z,.7,3.5,.7,0,'gresTree');bbGresSouthTrees.push({x,z,block})
}
function bbGresPitchLine(x,z,X,Z,w=.095){const dx=X-x,dz=Z-z,l=Math.hypot(dx,dz);box((x+X)/2,.094,(z+Z)/2,w,.016,l,'#f7f1da',Math.atan2(dx,dz))}
function bbGresSportsMesh(){
 const c=bbGresCricket,f=bbGresFootball;
 for(let i=-14;i<=14;i++){const z=c.z+i*c.rz/15,w=2*c.rx*Math.sqrt(Math.max(0,1-(i/15)**2));box(c.x,.035,z,w,.024,c.rz/15+.04,i%2?'#6b9d49':'#78a95a')}
 for(let i=0;i<64;i++){const a=i*Math.PI/32,b=(i+1)*Math.PI/32;bbGresPitchLine(c.x+Math.cos(a)*(c.rx-.6),c.z+Math.sin(a)*(c.rz-.6),c.x+Math.cos(b)*(c.rx-.6),c.z+Math.sin(b)*(c.rz-.6),.07)}
 box(c.x,.069,c.z,7.5,.03,18.5,'#a8a079');box(c.x,.103,c.z,3.1,.018,16,'#c5b68c');
 for(const k of [-1,1]){const z=c.z+k*6.75;bbGresPitchLine(c.x-1.45,z,c.x+1.45,z,.06);bbGresPitchLine(c.x-1.65,z-k*1.0,c.x+1.65,z-k*1.0,.06);for(const a of [-1,0,1])box(c.x+a*.115,.12,z,.06,.61,.06,'#eae4c8');box(c.x,.73,z,.28,.045,.065,'#a88b51')}
 bbGresClubMesh(bbGresClubs[0]);
 for(const X of [12,22]){box(X,.39,125.5,2.4,.13,.65,'#997446');box(X,.52,125.22,2.4,.45,.12,'#997446')}
 box(f.x,.035,f.z,f.w+3,.025,f.d+3,'#609348');for(let i=0;i<10;i++)box(f.x,.066,f.z-f.d/2+(i+.5)*f.d/10,f.w,.019,f.d/10,i%2?'#6aa54f':'#78b05b');
 const L=f.x-f.w/2+.7,R=f.x+f.w/2-.7,F=f.z-f.d/2+1.4,B=f.z+f.d/2-1.4;
 for(const [x,z,X,Z] of [[L,F,R,F],[R,F,R,B],[R,B,L,B],[L,B,L,F],[L,f.z,R,f.z]])bbGresPitchLine(x,z,X,Z);
 for(let i=0;i<36;i++){const a=i*Math.PI/18,b=(i+1)*Math.PI/18;bbGresPitchLine(f.x+Math.cos(a)*4.1,f.z+Math.sin(a)*4.1,f.x+Math.cos(b)*4.1,f.z+Math.sin(b)*4.1)}
 box(f.x,.095,f.z,.145,.018,.145,'#f7f1da');
 for(const s of [-1,1]){const z=s<0?F:B,u=z-s*6.9;for(const k of [-1,1])bbGresPitchLine(f.x+k*8.2,z,f.x+k*8.2,u);bbGresPitchLine(f.x-8.2,u,f.x+8.2,u);box(f.x,.095,z-s*5,.13,.023,.13,'#fff5d9');
  const gz=f.z+s*20.9;for(const k of [-1,1]){box(f.x+k*2.75,0,gz,.13,1.95,.13,'#f3f1db');box(f.x+k*2.75,0,gz+s*1.45,.08,1.45,.08,'#c1c8bb')}
  box(f.x,1.88,gz,5.6,.12,.12,'#f3f1db');box(f.x,1.41,gz+s*1.45,5.6,.07,.07,'#c1c8bb');
  for(let i=0;i<=20;i++)box(f.x-2.75+i*.275,0,gz+s*1.45,.021,1.44,.021,'#b6c5b3');
  for(let i=1;i<7;i++)box(f.x,i*.22,gz+s*1.45,5.5,.021,.021,'#b6c5b3')
 }
 bbGresClubMesh(bbGresClubs[1]);
 bb53FuelMesh();
 for(const p of bbGresSouthTrees){const start=vertices.length;bbGresTreeMesh(p.x,p.z);wallCaptureKey(p.block,start)}
}
function bbGresVillageExtension(){
 bbGriffinTerrainMesh();bbGriffinRailway();
 // Walk-in Griffin Inn: original stone exterior, Turf furniture and decorations inside.
 for(const b of bbGriffinShell)box(b[0],b[5],b[1],b[2],b[3],b[4],'#d6c9af');
 cityGabledRoof(bbGP.x,bbGP.h+.22,bbGP.z,bbGP.w,bbGP.d,'#454c4c');
 box(-78.5,3.85,-46.0,.9,2.35,.85,'#8c8171');box(-78.5,6.15,-46.0,1.02,.12,.95,'#77766c');
 const f=bbGriffinDoor.z;
 for(const X of [bbGP.x-4.5,bbGP.x+1.45,bbGP.x+4.65]){box(X,1.12,f+.035,1.12,1.40,.13,'#4c4234');box(X,1.23,f+.11,.95,1.15,.045,'#91a6a8');box(X,1.80,f+.145,.95,.075,.04,'#e4d7bf');box(X,1.22,f+.145,.08,1.16,.04,'#e4d7bf')}
 for(const s of [-1,1])box(bbGriffinDoor.x+s*1.49,0,f+.09,.15,2.45,.20,'#394a3a');
 box(bbGriffinDoor.x,2.48,f+.09,3.05,.20,.20,'#ad9671');
 bbGriffinSign(bbGP.x,3.06,f+.24,'GRIFFIN INN',1);
 box(-76,.02,-29.1,11.2,.075,5.1,'#8c8e88');
 bbGriffinInterior();
 for(const v of bbGresPubs.slice(1))bbGresNewPubMesh(v);
 bbGresSportsMesh();
 // Small school frontage and car park, no interior, characters or objectives.
 box(-55.7,0,10.5,4.7,3,5.5,'#bda98e');cityGabledRoof(-55.7,3,10.5,4.7,5.5,'#52595a');
 box(-36.5,.021,4.7,9.0,.07,13.3,'#747b7d');
 for(let i=0;i<5;i++)box(-36.3,.098,-.9+i*2.5,4.5,.018,.075,'#e4e3d0');
 box(-39.8,.10,4.8,.095,.018,12.5,'#e4e3d0');

 for(const t of bbGriffinOaks){
  const {x,z,oak}=t,y=bbGriffinGrade(x,z),h=oak?5.6:3.5,start=vertices.length;
  box(x,y,z,oak?1.1:.7,h,oak?1.1:.7,'#6d503a');
  if(oak){for(let i=0;i<5;i++){const a=i*2.39996,xx=x+Math.sin(a)*2.4,zz=z+Math.cos(a)*2.4;roundSegment(V(x,y+3.4,z),V(xx,y+5.2,zz),.29,.15,'#6b4d36',6);box(xx,y+4.8+i%2*.7,zz,4.1,2.2,4.0,['#345c35','#496c3b','#53783f'][i%3])}box(x,y+6.7,z,4.6,2.2,4.6,'#49723c')}
  else{box(x,y+2.5,z,3.5,2.4,3.5,'#477344');box(x,y+4.55,z,2.8,1.5,2.8,'#61934b')}wallCaptureKey(bbGresBlocks.find(b=>b[6]==='gresVillageTree'&&b[0]===x&&b[1]===z),start);
 }
 // Low-detail woodland and fields around the enlarged arena.
 for(const [x,z,b] of bbGresOuterTrees){const start=vertices.length;bbGresTreeMesh(x,z);wallCaptureKey(b,start)}
}
function bbGresLandscape(){
 for(const r of bbGresRoads)if(r===bb71PantRoad)bb71PantMesh(r);else bbGresRoadMesh(r);
 bb71StreetMesh();
 box(-40.5,.015,-33.5,39.5,.025,41.5,'#8cab67');box(-45.8,.06,-25.5,3.1,.035,7.3,'#c9c1ac');
 box(-31.5,.062,-24,21,.035,1.9,'#c9c1ac');
 for(const b of bbGresBlocks.filter(b=>b[6]==='gresLake')){const[x,z,w,h,d]=b;box(x,.02,z,w+.45,.025,d+.10,'#889884');box(x,.056,z,w,.025,d+.09,'#4f828e');for(let k=-1;k<=1;k++)box(x+k*w*.29,.087,z+.4,Math.min(2,w*.18),.009,.07,'#76a8b1')}
 for(const a of bbGresHouses)bbGresHouseMesh(a);
 // School-like community building and playing field, using generic architecture.
 bb71SchoolMesh();
 box(-45,.035,15,22,.04,7,'#699957');
 for(const p of bbGresPlants){const start=vertices.length;bbGresTreeMesh(p.x,p.z);wallCaptureKey(p.block,start)}
 bbGresChurchMesh();
 bbGresYardMesh();
 bbGresVillageExtension();
 for(let i=0;i<16;i++){const x=-48+i*.75,z=-17+(i%2)*.32;box(x,.02,z,.21,.27,.21,'#437c3a');box(x,.28,z,.20,.14,.20,['#e7ba62','#e6d8d3','#b85b66'][i%3])}
 // Benches and wooden rail by the water.
 for(const [x,z] of [[32,41],[29,55],[5,39]]){box(x,.47,z,1.9,.14,.61,'#8b6d48');box(x,.63,z-.31,1.9,.46,.12,'#906c49');for(const s of [-1,1])box(x+s*.7,0,z,.16,.47,.54,'#424e46')}
 // Abstract protection beacons — separate from original heritage structures.
 for(const [p,c] of [[bbGresTree,'#d3e4a0']]){box(p.x,.09,p.z+3,2,.08,2,c);for(const s of [-1,1])box(p.x+s*.9,.17,p.z+3,.08,.6,.08,c)}
}
let bbGresPhysIndex=null,bbGresPhysCount=-1;
const bbGresPhysPrior=cityPhysicsBounds;
cityPhysicsBounds=function(x0,z0,x1,z1){
 if(map!==bbGresMap)return bbGresPhysPrior(x0,z0,x1,z1);
 if(![x0,z0,x1,z1].every(Number.isFinite))return bbGresBlocks;
 const size=12;if(!bbGresPhysIndex||bbGresPhysCount!==bbGresBlocks.length){bbGresPhysIndex=new Map();bbGresPhysCount=bbGresBlocks.length;
  for(const b of bbGresBlocks)for(let i=Math.floor((b[0]-b[2]/2)/size);i<=Math.floor((b[0]+b[2]/2)/size);i++)for(let j=Math.floor((b[1]-b[4]/2)/size);j<=Math.floor((b[1]+b[4]/2)/size);j++){const k=i+','+j;if(!bbGresPhysIndex.has(k))bbGresPhysIndex.set(k,[]);bbGresPhysIndex.get(k).push(b)}}
 const cells=new Set();for(let i=Math.floor(Math.max(-bbGresLimit-4,x0)/size);i<=Math.floor(Math.min(bbGresLimit+4,x1)/size);i++)for(let j=Math.floor(Math.max(-bbGresLimit-4,z0)/size);j<=Math.floor(Math.min(bbGresLimit+4,z1)/size);j++)for(const b of bbGresPhysIndex.get(i+','+j)||[])cells.add(b);return [...cells]
};
const bbGresBuildBase=buildMap;
buildMap=function(force=false){
 if(map!==bbGresMap)return bbGresBuildBase(force);
 navCache.clear();LIMIT=bbGresLimit;GRID=2*LIMIT-1;GRIDZ=GRID;loGrid=1-LIMIT;loGridZ=1-LIMIT;
 if(!force&&mode!=='play'){menuMeshPending=true;return}
 menuMeshPending=false;vertices=[];wallCaptureRanges=[];wallMeshSpans=new Map();const m=arenas[map],span=LIMIT*2+.3;
 const c=bbGriffinCut,H=span/2;
 for(const [L,R,B,F] of [[-H,c.L,-H,H],[c.R,H,-H,H],[c.L,c.R,-H,c.B],[c.L,c.R,c.F,H]])box((L+R)/2,-.2,(B+F)/2,R-L,.2,F-B,m.floor);
 const groundEnd=vertices.length;
 bbGresLandscape();
 for(const s of [-1,1]){box(s*LIMIT,0,0,.35,1.0,span,'#74865b');box(0,0,s*LIMIT,span,1.0,.35,'#74865b')}
 staticMesh=cityChunkMesh(new Float32Array(vertices));vertices=[];battleMeshMap=map;groundMesh=null;worldMesh=null;staticBSP=null;
 for(const [key,q] of wallDamage)if(q.breached&&q.arena===map)wallMaskGroup(key,false);
 if(gl&&!contextLost(gl)){gl.bindBuffer(gl.ARRAY_BUFFER,bufStatic);gl.bufferData(gl.ARRAY_BUFFER,staticMesh,gl.STATIC_DRAW)}
};
let bbGresRun=null;
const bbGresActive=()=>map===bbGresMap&&match==='gauntlet'&&mode==='play';
const bbGresPlayerBase=spawnPlayer;
spawnPlayer=function(...args){const p=bbGresPlayerBase(...args);if(map===bbGresMap){const spot=safeGround(bbGresStart.x,bbGresStart.z);Object.assign(p,spot,{yaw:Math.atan2(bbGresTree.x-spot.x,bbGresTree.z-spot.z),pitch:0})};return p};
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
 Object.assign(b,p,opts,{hp,maxHp:hp,home:{...p},safePose:{...p},cooldown:1.5+id%3*.3,navT:0,path:[],hitCD:.6+id%4*.26,scale:opts.scale||1,camouflage:false});Object.assign(b,{humanEnemy:false,hunter:false,camouflage:false,bb108Robot:id%4,armor:['#759cab','#c29a53','#87918b','#a86853'][id%4],scale:(opts.scale||1)*(opts.boss?1:[.87,1.0,1.12,1.2][id%4]),name:opts.gresTool?opts.name:opts.boss?'TITAN HUNTER ROBOT':(opts.name||'ROBOT').replace(/SOLDIER|GOON|GUARD|SNIPER|HUNTER/g,m=>m==='HUNTER'?'HUNTER ROBOT':m+' BOT')});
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
 bots.push(bbGresEnemy(2210,safeGround(-30,-40),{gresKind:'church',name:'CHURCH HUNTER · BOSS',hunter:true,boss:true,humanEnemy:false,scale:1.55,hp:1200,armor:'#8b9673'}));
 bots.push(bbGresEnemy(2211,safeGround(-43,-40),{gresKind:'church',name:'MINIGUN MINI-BOSS',hunter:false,boss:false,objectiveBoss:true,humanEnemy:true,scale:1.12,hp:640,enemyWeapon:'minigun',armor:'#675773'}));
 pickups=[[-26,-15],[-18,-27],[-48,-24],[34,39],[-47,-30],[-26,-38]].map(([x,z],i)=>({...safeGround(x,z),kind:i%2?'ammo':'health',color:i%2?'#ffd786':'#74ffc0',cd:0}));
 announce('GRESFORD · RESTORE THE YEW & RECOVER THE BELLS · NO TIME LIMIT');
};
const bbGresAssetsBase=initAssets;initAssets=function(...args){if(bbGresActive()){captureAssets=[];return}return bbGresAssetsBase(...args)};
const bbGresEduBase=eduInit;eduInit=function(...args){if(bbGresActive())return;return bbGresEduBase(...args)};
const bbGresFinalBoss=finalBossUpdate;finalBossUpdate=function(dt){return bbGresActive()?false:bbGresFinalBoss(dt)};
const bbGresFinishBase=finishMission;
finishMission=function(win,...args){if(bbGresActive()&&bbGresRun){if(!win)return;if(!bbGresRun.restored||!bbGresRun.collected||!bbGresRun.mayor?.delivered||bots.some(b=>b.gresKind==='church'&&b.hp>0))return}return bbGresFinishBase(win,...args)};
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
  for(const b of treeGuards){if(!bb61Allowed(b)||!b.gresTool||b.freeze||b.captureT||b.dogStun||b.taserT||b.dogHolding)continue;b.hitCD-=dt;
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
 if(r.restored&&r.collected&&!churchGuards.length&&r.mayor?.delivered){
  if(!r.rewarded){r.rewarded=true;r.completedElapsed=matchElapsed;r.points=bbGresPoints();creditCoins(5000,'mission');if(eligibleCareer())gainXP(r.points);save()}
  if(!r.tourDone){bbJoshBegin(r);return true}
  finishMission(true,'GRESFORD PROTECTED · MAYOR SAFELY AT THE ALTAR');return !!finishResult;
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
 try{const r=bbGresRun;if(!bb46MobileAuto()||dist(player,bbGresTree)<58){bbGresTreeMesh(bbGresTree.x,bbGresTree.z,true);if(r?.restored)bbGresFenceMesh()}
  if((!bb46MobileAuto()||dist(player,bbGresBells)<30)&&(!r?.collected||r?.tour||r?.mayor))bbGresHangingBells();
  for(const b of bots)if(b.hp>0&&b.gresTool&&bb61Allowed(b))bbGresLoggerTool(b);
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
const bbGresBtn=document.createElement('button');bbGresBtn.type='button';bbGresBtn.className='choice';bbGresBtn.dataset.map=String(bbGresMap);bbGresBtn.innerHTML='EARN CASH · Gresford<small>Protect the yew and bells · rescue the mayor</small>';bbGresBtn.onclick=()=>launchLocationGame(bbGresMap);
const bbGresCityButton=document.querySelector('.game-contracts [data-map="15"]');if(bbGresCityButton)bbGresCityButton.after(bbGresBtn);else document.querySelector('.game-contracts')?.appendChild(bbGresBtn);


const bbGresSkyBase=skyState;
skyState=function(...args){return map===bbGresMap?{phase:.83,top:'#79b6de',horizon:'#e0e7d6',fog:'#a6c3ac',night:0,day:1,name:'GRESFORD DAYLIGHT'}:bbGresSkyBase(...args)};


const bbGresRenderWorldBase=renderWorld;
renderWorld=function(c){
 if(map!==bbGresMap)return bbGresRenderWorldBase(c);
 ensureBattleMesh();if(contextLost(gl||soft)){requestRendererRepair('Graphics context lost');return}
 c.farClip=gl?(bb46MobileAuto()?47:lite()?68:85):48;c.fogNear=gl?22:12;c.fogFar=gl?(bb46MobileAuto()?48:76):44;
 const state=skyState(),skyOK=drawSky(c,state),fog=blendColor(arenas[map].fog,state.fog,.60);
 worldDaylight=1-state.night;worldLightDirection=unit(V(-.46,.33+.51*state.day,.28));
 const dy=dynamicGeometry(),gun=mode==='play'&&!localPlaying()&&!replayDraw&&!playerPitRescue?firstPersonStrikeGeometry():null,tiles=cityVisibleTiles(c);
 if(lastSkyLabel!==state.name){const label=$('skyLabel');if(label)label.textContent=state.name;lastSkyLabel=state.name}
 if(gl){
  if(skyOK)gl.clearColor(0,0,0,0);else gl.clearColor(...rgb(state.top),1);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  glDraw(staticMesh,bufStatic,c,fog,true,true,tiles);glDraw(dy,bufDynamic,c,fog,true);bbHistoryPhotoGL(c,fog);
  if(gun){gl.clear(gl.DEPTH_BUFFER_BIT);glDraw(gun,bufDynamic,gameCameraScale(makeCamera(V(0,0,0),0,0,false)),fog,false)}
 }else if(soft){
  if(skyOK)soft.clearRect(0,0,W,H);else{soft.fillStyle=state.top;soft.fillRect(0,0,W,H)}
  softDraw([...tiles.map(t=>staticMesh.subarray(t.start,t.start+t.count)),dy,bbHistorySoftwareMesh()],c,fog,true);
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
 {title:'Medieval stained glass',p:{x:-28.7,z:-40},look:{x:-26,z:-45.82,y:3.4},copy:'All Saints has an exceptional collection of surviving medieval stained glass from around 1500. Thomas Stanley, Earl of Derby, financed the large east window, filled with saints. He helped Henry Tudor at Bosworth. The Lady Chapel’s scenes of the Life of the Virgin are also largely preserved.'},
 {title:'The Romano-British altar stone',p:{x:-28,z:-40},look:{x:-29.5,z:-44.82,y:.80},copy:'Workmen discovered the Gresford Stone in 1907. The Roman-period altar had been reused in the medieval building. Its carved sides include a dedication connected with Nemesis, and a depression at its top held offerings. It probably belonged to a shrine dating roughly AD 100–350. The churchyard also contains six Commonwealth First World War graves.'}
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
 // Freestanding, weathered Romano-British altar stone beside the last wooden pew.
 // Original low-poly interpretation: stone only, using the existing church floor and seating.
 const a=-29.5,b=-44.82;
 box(a,.13,b,.98,.11,.87,'#85877c');
 box(a,.24,b,.88,.12,.78,'#777a71');
 box(a,.36,b,.62,.11,.57,'#9c9e94');
 box(a-.015,.47,b,.56,.53,.53,'#90948b');
 box(a-.035,1.0,b,.58,.065,.55,'#858a80');
 box(a,1.065,b,.65,.06,.61,'#a6aa9f');
 // Shallow dark offering recess, with a stone rim rather than a flat photograph.
 box(a,1.125,b,.49,.018,.44,'#646c65');
 for(const s of [-1,1]){
  box(a+s*.225,1.125,b,.13,.045,.60,'#a3a69c');
  box(a,1.125,b+s*.225,.35,.036,.14,'#9a9e93');
 }
 // Worn relief: incised panel borders and a simple standing figure on the aisle-facing face.
 const F=b+.272;
 for(const s of [-1,1]){box(a+s*.183,.51,F,.025,.43,.018,'#767e76');box(a+s*.13,.87,F,.041,.045,.022,'#a2a69a')}
 box(a,.51,F,.38,.028,.021,'#777f76');box(a,.92,F,.25,.035,.021,'#797f76');
 box(a,.76,F+.012,.105,.115,.027,'#a3a79c');box(a,.64,F+.012,.13,.13,.027,'#a0a499');
 for(const s of [-1,1]){box(a+s*.043,.54,F+.014,.035,.12,.028,'#9fa398');box(a+s*.092,.65,F+.015,.033,.10,.023,'#989e94')}
 // Side faces have weathered carving lines, not modern lettering.
 for(const s of [-1,1])for(let j=0;j<3;j++)box(a+s*.294,.53+j*.12,b-.04,.021,.027,.31,'#777d75');
 // Carved choir-seat motifs and a colourful interpretive Lady Chapel window.
 for(let i=0;i<5;i++)for(const s of [-1,1]){const X=-43+i*3.25,Z=-40+s*3.65;box(X,.64,Z,.095,.16,.65,'#b38758');for(let j=0;j<3;j++)box(X+.058,.66,Z-.22+j*.22,.03,.10,.10,['#735437','#d2a56d'][j%2])}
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
 const b=bots.filter(x=>x.gresKind==='tree'&&x.hp>0&&bb61Allowed(x)).sort((x,y)=>dist(a,x)-dist(a,y))[0];if(!b){a.brawlPose=false;a.moving=false;return}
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
 bbJoshModal('Would you like a tour?','You’ve saved the yew, bells and mayor! I can show you round All Saints’ Church and tell you a little about its history.','MISSION COMPLETE · OPTIONAL TOUR',true);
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
/* v27 — supplied historical photographs, post-mission village stroll and original hunter guards. */
const bbHistoryPics={"painting":"data:image/webp;base64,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","glass":"data:image/webp;base64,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","effigy":"data:image/webp;base64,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","altar":"data:image/webp;base64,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"};
const bbHistorySurfaces=[
 {key:'painting',x:-35,z:-34.08,y:1.47,w:2.37,h:1.80,dir:1},
 {key:'effigy',x:-36.5,z:-45.19,y:.87,w:2.39,h:2.09,dir:-1},
 {key:'glass',x:-26,z:-45.82,y:2.30,w:1.49,h:2.03,dir:-1}
];
function bbHistoryPoint(s,u,v){return V(s.x+(u-.5)*s.w*s.dir,s.y+(1-v)*s.h,s.z)}
let bbHistoryGL=null,bbHistorySoft=new Map();
function bbHistoryPhotoGL(c,fog){
 if(!gl||typeof Image==='undefined'||Math.abs(c.o.x+37)>25||Math.abs(c.o.z+40)>22)return;
 const g=gl;
 if(!bbHistoryGL||bbHistoryGL.world!==program||bbHistoryGL.g!==g){
  const t=bbHistoryGL={world:program,g,entries:[],ready:false};
  try{
   const vs=shader(g.VERTEX_SHADER,`attribute vec3 aPos;attribute vec2 aUV;uniform vec3 uEye,uRight,uUp,uForward;uniform vec2 uScale,uDepth;varying mediump vec2 vUV;varying mediump float vDepth;void main(){vec3 d=aPos-uEye;float z=dot(d,uForward);gl_Position=vec4(dot(d,uRight)*uScale.x,dot(d,uUp)*uScale.y,z*uDepth.x-uDepth.y,z);vDepth=z;vUV=aUV;}`);
   const fs=shader(g.FRAGMENT_SHADER,`precision mediump float;uniform sampler2D uPhoto;uniform vec3 uFog;uniform vec2 uFogRange;varying mediump vec2 vUV;varying mediump float vDepth;void main(){vec3 col=texture2D(uPhoto,vUV).rgb;gl_FragColor=vec4(mix(col,uFog,smoothstep(uFogRange.x,uFogRange.y,vDepth)*.30),1.);}`);
   const p=t.p=g.createProgram();g.attachShader(p,vs);g.attachShader(p,fs);g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));
   t.pos=g.getAttribLocation(p,'aPos');t.uv=g.getAttribLocation(p,'aUV');t.u={};for(const k of ['Eye','Right','Up','Forward','Scale','Depth','Fog','FogRange','Photo'])t.u[k]=g.getUniformLocation(p,'u'+k);
   for(const s of bbHistorySurfaces){
    const entry={s,buffer:g.createBuffer(),texture:g.createTexture(),ready:false};t.entries.push(entry);
    const a=[];for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const p=bbHistoryPoint(s,u,v);a.push(p.x,p.y,p.z,u,v)}
    g.bindBuffer(g.ARRAY_BUFFER,entry.buffer);g.bufferData(g.ARRAY_BUFFER,new Float32Array(a),g.STATIC_DRAW);
    const img=new Image();img.onload=()=>{if(gl!==g||bbHistoryGL!==t||g.isContextLost?.())return;try{g.bindTexture(g.TEXTURE_2D,entry.texture);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,img);for(const k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);for(const k of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.LINEAR);entry.ready=true}catch(e){console.warn('History photo unavailable',e)}};img.src=bbHistoryPics[s.key];
   }t.ready=true;
  }catch(e){console.warn('History photo renderer unavailable',e)}
 }
 const t=bbHistoryGL;if(!t?.ready)return;
 try{g.useProgram(t.p);for(const [k,v] of [['Eye',c.o],['Right',c.r],['Up',c.u],['Forward',c.f]])g.uniform3f(t.u[k],v.x,v.y,v.z);
 const far=c.farClip||50,near=.05;g.uniform2f(t.u.Scale,c.sx,c.sy);g.uniform2f(t.u.Depth,(far+near)/(far-near),2*far*near/(far-near));g.uniform2f(t.u.FogRange,c.fogNear??6,c.fogFar??35);g.uniform3fv(t.u.Fog,rgb(fog));g.activeTexture(g.TEXTURE0);g.uniform1i(t.u.Photo,0);
 for(const entry of t.entries){if(!entry.ready)continue;const s=entry.s;if((c.o.z-s.z)*s.dir>0)continue;g.bindBuffer(g.ARRAY_BUFFER,entry.buffer);g.enableVertexAttribArray(t.pos);g.vertexAttribPointer(t.pos,3,g.FLOAT,false,20,0);g.enableVertexAttribArray(t.uv);g.vertexAttribPointer(t.uv,2,g.FLOAT,false,20,12);g.bindTexture(g.TEXTURE_2D,entry.texture);g.drawArrays(g.TRIANGLES,0,6)}
 }finally{g.disableVertexAttribArray(t.pos);g.disableVertexAttribArray(t.uv);g.useProgram(program)}
}
function bbHistorySoftwareMesh(){
 const prev=vertices;vertices=[];try{
  for(const s of bbHistorySurfaces){const cached=bbHistorySoft.get(s.key);if(cached instanceof Float32Array){for(const v of cached)vertices.push(v);continue}if(cached||typeof Image==='undefined')continue;
   bbHistorySoft.set(s.key,true);const img=new Image();img.onload=()=>{const last=vertices;vertices=[];try{const c=document.createElement('canvas');c.width=44;c.height=44;const ctx=c.getContext('2d');if(!ctx)return;ctx.drawImage(img,0,0,44,44);const a=ctx.getImageData(0,0,44,44).data;for(let j=0;j<44;j++)for(let i=0;i<44;i++){const k=(j*44+i)*4,col=[a[k]/255,a[k+1]/255,a[k+2]/255],p=bbHistoryPoint(s,i/44,j/44),q=bbHistoryPoint(s,i/44,(j+1)/44),r=bbHistoryPoint(s,(i+1)/44,(j+1)/44),t=bbHistoryPoint(s,(i+1)/44,j/44);triangle(p,r,q,col);triangle(p,t,r,col)}bbHistorySoft.set(s.key,new Float32Array(vertices))}catch(e){console.warn('History software image unavailable',e)}finally{vertices=last}};img.src=bbHistoryPics[s.key];
  }return new Float32Array(vertices)
 }finally{vertices=prev}
}
const bbHistoryPhoto=document.createElement('img');bbHistoryPhoto.id='bbHistoryPhoto';bbHistoryPhoto.alt='Historical exhibit photograph';bbHistoryPhoto.hidden=true;$('bbJoshCopy').after(bbHistoryPhoto);
const bbHistoryStyle=document.createElement('style');bbHistoryStyle.textContent='#bbHistoryPhoto[hidden]{display:none!important}#bbHistoryPhoto{display:block;max-width:100%;height:118px;object-fit:contain;margin:4px auto 8px;border:1px solid #b5a480;border-radius:4px}@media(max-width:650px){#bbHistoryPhoto{height:84px}}';document.head.appendChild(bbHistoryStyle);
const bbHistoryModalPrior=bbJoshModal;
bbJoshModal=function(...args){bbHistoryPhoto.hidden=true;return bbHistoryModalPrior(...args)};
const bbHistoryStopPrior=bbJoshStop;
bbJoshStop=function(r){bbHistoryStopPrior(r);const s=bbJoshStops[r.tour.index],key={'Remembering the Gresford disaster':'painting','The Trevor family memorials':'effigy','Medieval stained glass':'glass','The Romano-British altar stone':'altar'}[s.title];if(key){bbHistoryPhoto.src=bbHistoryPics[key];bbHistoryPhoto.alt=s.title;bbHistoryPhoto.hidden=false}};
function bbGresRoamOffer(r,again=false){
 r.roamPrompt=true;bbJoshModal(again?'Continue exploring?':'Mission complete · explore Gresford?','Return to the lobby, or take a stroll around the village with your weapons, optional patrols and visits to the Griffin Inn, Legion and Plough. Your completed mission reward is already secured.','GRESFORD · FREE ROAM',true);
 bbJoshButton('Go for a stroll',()=>bbGresRoamStart(r));bbJoshButton('Return to lobby',()=>bbGresRoamExit(r));
}
function bbGresRoamStart(r){
 r.roamPrompt=false;r.roaming=true;r.roamTime=0;bbGriffinStart(r);bbJoshClearPanel();bbJoshSpeechStop();paused=false;stopInput();announce('FREE ROAM · EXPLORE THE VILLAGE · EXIT WHEN READY');
}
function bbGresRoamExit(r){r.roamPrompt=false;r.roaming=false;bbJoshClearPanel();paused=false;stopInput();lobby('win')}
const bbGresRoamFinishPrior=bbJoshFinish;
bbJoshFinish=function(r){
 bbJoshClearPanel();bbJoshSpeechStop();r.tourDone=true;r.tour=null;r.completedElapsed??=matchElapsed;
 // Surviving optional enemies stay in the village for the stroll.
 shots=[];tracers=[];bbGresRoamOffer(r);
};
const bbGresRoamUpdatePrior=updateMission;
updateMission=function(dt){
 if(bbGresActive()&&bbGresRun){const r=bbGresRun;if(r.roamPrompt)return true;
  if(r.roaming){matchElapsed+=dt;clock=600;rivalScore=0;r.roamTime+=dt;if(bbGriffinTick(r,dt))return true;if(r.roamTime>=90&&!r.griffin?.pub?.fight){bbGresRoamOffer(r,true);return true}return false}
 }
 return bbGresRoamUpdatePrior(dt)
};
const bbGresRoamLobbyPrior=lobby;
lobby=function(result,...args){if(map===bbGresMap&&mode==='play'&&bbGresRun?.rewarded&&!result)result='win';return bbGresRoamLobbyPrior(result,...args)};
const bbGresRoamReceiptPrior=settleVictory;
settleVictory=function(...args){const out=bbGresRoamReceiptPrior(...args);if(map===bbGresMap&&bbGresRun&&out?.gresHeritage)out.gresHeritage.seconds=Math.floor(bbGresRun.completedElapsed??matchElapsed);return out};
const bbGresRoamGunPrior=firstPersonStrikeGeometry;
firstPersonStrikeGeometry=function(...args){if(bbGresActive()&&bbGresRun?.roamPrompt)return null;if(bbGriffinStroll()&&bbGriffinInside())return bbGriffinHands();return bbGresRoamGunPrior(...args)};
const bbGresRoamShootPrior=shoot;
shoot=function(...args){if(bbGresActive()&&bbGresRun?.roamPrompt)return;if(bbGriffinStroll()&&bbGriffinInside()){bbGriffinPunch(bbGresRun.griffin);return}return bbGresRoamShootPrior(...args)};
const bbGresRoamGrenadePrior=throwGrenade;
throwGrenade=function(...args){if(bbGresActive()&&(bbGresRun?.roamPrompt||bbGriffinStroll()&&bbGriffinInside()))return;return bbGresRoamGrenadePrior(...args)};
const bbGresRoamRocketPrior=fireAttachedRocket;
fireAttachedRocket=function(...args){if(bbGresActive()&&(bbGresRun?.roamPrompt||bbGriffinStroll()&&bbGriffinInside()))return false;return bbGresRoamRocketPrior(...args)};
const bbGresRoamHudPrior=updateHUD;
updateHUD=function(...args){bbGresRoamHudPrior(...args);const r=bbGresRun;if(bbGresActive()&&(r?.roaming||r?.roamPrompt)){$('bbGresPhase').textContent='FREE ROAM · MISSION COMPLETE';$('roundLabel').textContent='GRESFORD · '+bbGresPubDestination().name.toUpperCase()}};
const bbGresRoamTargetPrior=objectiveTarget;
objectiveTarget=function(...args){if(bbGresActive()&&(bbGresRun?.roaming||bbGresRun?.roamPrompt))return {p:bbGriffinTarget(),name:bbGresPubDestination().name};return bbGresRoamTargetPrior(...args)};
window.addEventListener('keydown',e=>{const r=bbGresRun;if(!bbGresActive()||!r?.roamPrompt)return;const k=e.key.toLowerCase();if(!['enter','y','n','escape'].includes(k))return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat){if(k==='enter'||k==='y')bbGresRoamStart(r);else bbGresRoamExit(r)}},true);
// Destructible ordinary scenery; heritage buildings, graves and the ancient yew are never wall keys.
const bbGresDamageKinds=new Set(['gresHouseWall','gresGardenWall','gresHillWall','gresTree','gresYardTree','gresVillageTree']);
const bbGresTreeKinds=new Set(['gresTree','gresYardTree','gresVillageTree']);
const bbGresWallKeyPrior=wallKey;
wallKey=function(b){if(map!==bbGresMap)return bbGresWallKeyPrior(b);return b&&bbGresDamageKinds.has(b[6])?b:null};
const bbGresWallAimPrior=wallAimOnRay;
wallAimOnRay=function(o,d,limit){if(map!==bbGresMap)return bbGresWallAimPrior(o,d,limit);const t=worldRay(o,d,limit);return t<limit&&!!wallKey(surfaceAt(add(o,mul(d,t)),d).wallBlock)};
const bbGresFelled=new Map();
const bbGresWallShotPrior=wallShotCommit;
wallShotCommit=function(key,serial,p){
 if(map!==bbGresMap)return bbGresWallShotPrior(key,serial,p);if(!key||!bbGresDamageKinds.has(key[6]))return;
 const tree=bbGresTreeKinds.has(key[6]),limit=tree?20:10;let r=wallDamage.get(key);if(r?.breached)return;
 if(!r){r={hits:0,visualHits:0,breached:false,arena:map};wallDamage.set(key,r)}
 if(r.lastSerial===serial)return;r.lastSerial=serial;r.hits++;r.visualHits=r.hits;
 if(r.hits>=limit){r.breached=true;wallMaskGroup(key,true);navCache.clear();wallFragments(p,tree?12:18);
  if(tree){const spans=wallMeshSpans.get(key)||[],mesh=spans.flatMap(v=>v.backup?[v.backup]:[]);bbGresFelled.set(key,{mesh,t:matchElapsed,angle:Math.atan2(key[0]-player.x,key[1]-player.z)});announce('TREE FELLED')}else announce('WALL BREACHED · CLEAR TO PASS');
 }else if(r.hits%5===0){wallFragments(p,tree?3:5);announce(tree?'TREE DAMAGED · '+r.hits+' / 20':'WALL CRACKING · '+r.hits+' / 10')}
};
const bbGresWallResetPrior=wallReset;
wallReset=function(...args){bbGresFelled.clear();return bbGresWallResetPrior(...args)};
const bbGresMarkPrior=addBulletMark;
addBulletMark=function(p,loc){if(map===bbGresMap&&loc?.wallBlock&&!bbGresDamageKinds.has(loc.wallBlock[6]))return;return bbGresMarkPrior(p,loc)};
const bbGresBoomPrior=boom;
boom=function(s,p,impact=null){
 const out=bbGresBoomPrior(s,p,impact);
 if(map===bbGresMap){const range=Math.min(3,s.blast||2.8);for(const b of bbGresBlocks){if(!bbGresDamageKinds.has(b[6])||wallIsBroken(b))continue;const gap=Math.hypot(Math.max(0,Math.abs(p.x-b[0])-b[2]/2),Math.max(0,Math.abs(p.z-b[1])-b[4]/2));if(gap>range||p.y>(b[5]||0)+b[3]+range||p.y<(b[5]||0)-range)continue;for(let j=0;j<10;j++)wallShotCommit(b,'blast-'+(++friendlyShotSerial),p)}}
 return out
};
const bbGresFellDynPrior=dynamicGeometry;
dynamicGeometry=function(...args){
 const base=bbGresFellDynPrior(...args);if(map!==bbGresMap||!bbGresFelled.size)return base;const previous=vertices;vertices=[];
 try{for(const [b,r] of bbGresFelled){const [x,z,,, ,y=0]=b,t=Math.min(1,Math.max(0,(matchElapsed-r.t)/.9)),a=t*t*(3-2*t)*Math.PI*.49,sy=Math.sin(r.angle),cy=Math.cos(r.angle),c=Math.cos(a),s=Math.sin(a);
   for(const arr of r.mesh){for(let i=0;i<arr.length;i+=6){const dx=arr[i]-x,dz=arr[i+2]-z,dy=arr[i+1]-y,along=dx*sy+dz*cy,side=dx*cy-dz*sy,F=along*c+dy*s,H=dy*c-along*s;vertices.push(x+F*sy+side*cy,y+Math.max(.04,H),z+F*cy-side*sy,arr[i+3],arr[i+4],arr[i+5])}}
   box(x,y,z,b[2],.32,b[4],'#765538');box(x,y+.31,z,b[2]*.87,.045,b[4]*.87,'#c5a578');
  }const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out
 }finally{vertices=previous}
};
// Four optional original armoured hunters on fictional scenery; no school or heritage target.
const bbGresPerchPrior=initMission;
initMission=function(...args){
 const result=bbGresPerchPrior(...args);if(!bbGresActive()||!bbGresRun)return result;
 const roofs=[bbGresHouses[1],bbGresHouses[7]],trees=bbGresPlants.filter(p=>p.x>-20&&p.z>-15).slice(0,2);
 for(let i=0;i<roofs.length;i++){const h=roofs[i];bots.push(bbGresEnemy(2300+i,{x:h.x,z:h.z,y:h.h+Math.min(1.55,h.w*.26)},{gresKind:'perch',name:'ROOFTOP HUNTER',hunter:true,boss:false,humanEnemy:false,scale:1.0,hp:155,armor:'#83927c'}))}
 for(let i=0;i<trees.length;i++){const p=trees[i];bots.push(bbGresEnemy(2310+i,{x:p.x+.28,z:p.z,y:4.0},{gresKind:'perch',gresPerchTree:p.block,name:'TREE HUNTER',hunter:true,boss:false,humanEnemy:false,scale:1.0,hp:155,armor:'#83927c'}))}
 return result
};
const bbGresPerchBotPrior=updateBot;
updateBot=function(b,dt){
 if(!bbGresActive()||b.gresKind!=='perch')return bbGresPerchBotPrior(b,dt);if(b.hp<=0)return;
 if(b.gresPerchTree&&wallIsBroken(b.gresPerchTree)){b.y=Math.max(0,b.y-dt*6);if(b.y<=0)b.gresPerchTree=null}
 for(const k of ['flash','freeze','dogStun','taserT','captureT','cooldown'])b[k]=Math.max(0,(b[k]||0)-dt);
 b.yaw=Math.atan2(player.x-b.x,player.z-b.z);if(b.freeze||b.dogStun||b.taserT||b.captureT)return;
 if(dist(b,player)<30&&b.cooldown<=0&&lineClear(V(b.x,b.y+1.3,b.z),eye())){botFire(b);b.cooldown=1.65}
};
const bbGresDogPrior=dogStart;
dogStart=function(...args){
 if(!bbGresActive()&&!['contract','extraction'].includes(match))return bbGresDogPrior(...args);
 // Prefer an owned, living dog and keep its purchased equipment. A loan dog is basic.
 let owned=dogPack.findIndex(d=>d?.adopted&&!d.lost);if(guestStarter){const old=guestStarter.dogPack?.find(d=>d?.adopted&&!d.lost);const loan=old?{...old,owned:[...(old.owned||[])],skills:{...old.skills}}:{...makeDog('Monty'),adopted:true,breed:'shepherd'};dogPack=[loan];dogSelected=0;owned=0}
 if(owned<0){guestStarter={dogPack,dogSelected};dogPack=[{...makeDog('Monty'),adopted:true,breed:'shepherd'}];dogSelected=0;owned=0}
 const chosen=dogPack[dogSelected]?.adopted&&!dogPack[dogSelected].lost?dogSelected:owned;dogSelected=chosen;
 Object.assign(dogPack[chosen],{aggression:10,aggressionCustom:true,enabled:true,deployOptOut:false,health:Math.max(90,dogPack[chosen].health||0),recovering:false});
 dogSyncContext();const priorSupports=operatorSupports;operatorSupports=()=>true;try{return bbGresDogPrior(...args)}finally{operatorSupports=priorSupports}
};

// V29 — active post-mission exploration, with the original Turf-style pub activity.
function bbGriffinStroll(){return bbGresActive()&&!!bbGresRun?.roaming}
function bbGresPubAt(p=player){return p&&bbGresPubs.find(v=>Math.abs(p.x-v.x)<v.w/2-.15&&Math.abs(p.z-v.z)<v.d/2-.15&&p.y<2.7)||null}
function bbGriffinInside(p=player){return !!bbGresPubAt(p)}
function bbGresPubDestination(){const r=bbGresRun?.griffin;return bbGresPubAt()||bbGresPubs.find(v=>!r?.pubs?.[v.id]?.pub?.prompted)||bbGresPubs.reduce((a,b)=>dist(player,a)<dist(player,b)?a:b)}
function bbGriffinTarget(){
 const venue=bbGresPubDestination();if(bbGriffinInside())return venue.bar;
 const p=player,g=bbGresYard;
 if(p.x>-50.3&&p.x<-23.8&&p.z>-46.3&&p.z<-33.5){
  if(p.x>-44.9)return {x:-45.8,z:-40,y:0};
  return {x:-45.8,z:-30.0,y:0}
 }
 if(p.z>=-33.5&&p.z<-28.15&&Math.abs(p.x+45.8)<2.65)return {x:-45.8,z:-27.4,y:0};
 if(p.x>g.L&&p.x<g.R&&p.z>g.B&&p.z<g.F)return {x:g.front,z:g.F+1.2,y:0};
 return {x:venue.door.x,z:venue.door.z-.7,y:0}
}
function bbGriffinStart(r){
 if(r.griffin)return;
 const root=r.griffin={pubs:{},pub:null,drunk:null};
 for(const venue of bbGresPubs){
  const j=root.pubs[venue.id]={venue,pub:null,entryTime:0,inside:false,drinkOffered:false};
  cityPubInit(j);const p=j.pub;
  p.fans=p.fans.filter(a=>[0,2,4,5,7,9].includes(a.index)).map(a=>bbGriffinFromCity(a,venue));
  p.wayne=bbGriffinFromCity(p.wayne,venue);p.wayne.name='BARMAN';p.wayne.scale=1;
 }
 // Fresh robot patrols in open fictional scenery; never in the church or pub.
 for(const [i,[x,z]] of [[-7,10],[17,24],[-6,57],[51,7]].entries()){
  const spot=safeGround(x,z);if(!spot||bbGriffinInside(spot))continue;
  const b=bbGresEnemy(2490+i,spot,{gresKind:'roam',name:'ROBOT PATROL',hunter:false,boss:false,humanEnemy:false,scale:1,hp:100,armor:'#657d78'});
  b.patrolPhase=i*1.6;bots.push(b);
 }
}
function bbGriffinMove(a,target,dt,speed,stop=.9,v=bbGP){
 const aa=bbGriffinToCity(a,v),tt=bbGriffinToCity(target,v),scale=Math.min(v.sx,v.sz);
 // The Turf's navigation grid is still in its original coordinate system.
 const reached=cityPubMove(aa,tt,dt,speed/scale,stop/scale);
 const loc=bbGriffinFromCity(aa,v);
 a.x=loc.x;a.z=loc.z;a.yaw=Math.atan2(Math.sin(aa.yaw||0)*v.sx,Math.cos(aa.yaw||0)*v.sz);
 for(const k of ['walk','moving','path','routeGoal','nav'])a[k]=aa[k];
 return reached||dist(a,target)<=stop+.08;
}
function bbGriffinDrink(j){
 j.drinkOffered=true;
 return cityExtraModal('griffinBar','Order a drink?','Order at '+j.venue.name+'. The game simulates temporary movement sway; no drink is required.',[...[1,2,3,6].map(n=>[n+' pint'+(n===1?'':'s')+' · £'+n*5,()=>{if(!cityBuyPints(bbGresRun.griffin,n))announce('NOT ENOUGH GAME CASH')}]),['No drink',()=>{}]],()=>{});
}
function bbGriffinPrompt(j){
 const p=j.pub;p.prompted=true;
 const no=()=>bbGriffinDrink(j),yes=()=>{p.fight=true;p.finished=false;p.bossAt=null;p.fans.forEach(a=>{a.seated=false;a.moving=false;a.cooldown=0});$('fire').textContent='PUNCH';announce('PUB BOUT · BARMAN HELPS · FISTS ONLY')};
 return cityExtraModal('griffinFight','Insult the locals?','Optional non-lethal pub bout. Use the same punch controls as the Turf.',[['Yes',yes],['No',no]],no)
}
function bbGriffinResolve(j){
 const p=j.pub;p.fight=false;p.finished=true;p.drinkAt=matchElapsed+.8;announce('PUB BOUT COMPLETE');$('fire').textContent='PUNCH'
}
function bbGriffinTick(r,dt){
 const root=r.griffin;if(!root)return false;
 cityDrinkTick(root,dt);player.pubPunchT=Math.max(0,(player.pubPunchT||0)-dt);
 const v=bbGresPubAt(),j=v&&root.pubs[v.id],p=j?.pub;root.pub=p||null;$('fire').textContent=p?'PUNCH':'FIRE';
 for(const other of Object.values(root.pubs)){if(other===j)continue;other.entryTime=0;other.inside=false;const z=other.pub;if(z.fight){z.outsideSince??=matchElapsed;if(matchElapsed-z.outsideSince>3){z.fight=false;z.finished=true;z.drinkAt=0}}}
 if(!p)return false;
 p.outsideSince=null;j.inside=true;j.entryTime+=dt;
 if(!p.prompted&&j.entryTime>=5&&!paused)return bbGriffinPrompt(j);
 if(p.drinkAt&&matchElapsed>=p.drinkAt){p.drinkAt=0;return bbGriffinDrink(j)}
 if(!p.fight)return false;
 const w=p.wayne,boss=p.fans.find(a=>a.boss),alive=p.fans.filter(a=>a.hp>0&&!a.boss);
 w.punchT=Math.max(0,(w.punchT||0)-dt);for(const a of p.fans){a.flash=Math.max(0,(a.flash||0)-dt);a.punchT=Math.max(0,(a.punchT||0)-dt);a.cooldown=Math.max(0,(a.cooldown||0)-dt)}
 if(alive.length){const a=alive.sort((a,b)=>dist(w,a)-dist(w,b))[0];if(bbGriffinMove(w,a,dt,5.4,1.12,v)&&w.punchT<=0){w.yaw=Math.atan2(a.x-w.x,a.z-w.z);w.punchT=.32;a.hp=0;a.down=true;a.moving=false;sound(120,'triangle',.11,.03)}return false}
 if(!boss||boss.hp<=0){bbGriffinResolve(j);return false}
 p.bossAt??=matchElapsed;
 bbGriffinMove(boss,player,dt,3,1.17,v);boss.yaw=Math.atan2(player.x-boss.x,player.z-boss.z);
 if(dist(boss,player)<1.65&&boss.cooldown<=0){boss.punchT=.38;boss.cooldown=1.2;player.hp=Math.max(1,player.hp-4);shake=Math.max(shake,.07);sound(130,'triangle',.08,.03)}
 if(matchElapsed-p.bossAt>=10&&bbGriffinMove(w,boss,dt,5.4,1.18,v)){w.punchT=.32;boss.hp=0;boss.down=true;bbGriffinResolve(j)}
 return false
}
function bbGriffinPunch(root){
 const v=bbGresPubAt(),j=v&&root?.pubs?.[v.id],p=j?.pub;if(!p?.fight||player.cooldown>0||paused)return;
 player.cooldown=.48;player.pubPunchT=.32;player.pubPunchSide=!player.pubPunchSide;sound(155,'triangle',.075,.03);
 const b=p.fans.find(a=>a.boss&&a.hp>0);
 if(b&&p.fans.every(a=>a.boss||a.hp<=0)&&dist(b,player)<1.75&&dot(unit(V(b.x-player.x,0,b.z-player.z)),look(player.yaw,0))>.40&&lineClear(eye(),V(b.x,b.y+1.4,b.z))){
  b.hp--;b.flash=.18;if(b.hp<=0){b.down=true;bbGriffinResolve(j)}else b.cooldown=.5
 }
}
function bbGriffinHands(){
 const prev=vertices;vertices=[];try{for(const k of [-1,1]){const u=player.pubPunchT>0&&((player.pubPunchSide?1:-1)===k)?Math.sin(Math.PI*clamp(player.pubPunchT/.32,0,1)):0,z=.43+u*.72;roundSegment(V(k*.36,-.67,.20),V(k*.24,-.32,z),.10,.12,uniformColor());box(k*.23,-.36,z,.22,.23,.28,'#c49776')}return new Float32Array(vertices)}finally{vertices=prev}
}
const bbGriffinDrinkPrior=cityDrinkEffect;
cityDrinkEffect=function(...args){if(bbGriffinStroll()){const d=bbGresRun.griffin?.drunk;return d&&matchElapsed<d.until?d:null}return bbGriffinDrinkPrior(...args)};
const bbGriffinBotsPrior=updateBot;
updateBot=function(b,dt){
 if(bbGriffinStroll()&&bbGriffinInside()&&b.gresKind){b.moving=false;return}
 if(!bbGriffinStroll()||b.gresKind!=='roam')return bbGriffinBotsPrior(b,dt);
 if(b.hp<=0)return;
 for(const k of ['cooldown','flash','freeze','dogStun','taserT','captureT','dogGrabCD','dogImmune'])b[k]=Math.max(0,(b[k]||0)-dt);
 if(b.freeze||b.dogStun||b.taserT||b.captureT||b.dogHolding)return;
 const d=dist(b,player);let goal=d<20?player:{x:b.home.x+Math.sin(matchElapsed*.15+b.patrolPhase)*3,z:b.home.z+Math.cos(matchElapsed*.15+b.patrolPhase)*3};b.yaw=Math.atan2(goal.x-b.x,goal.z-b.z);
 if(dist(b,goal)>2.8){translate(b,Math.sin(b.yaw)*dt*1.8,Math.cos(b.yaw)*dt*1.8,.46);b.walk=(b.walk||0)+dt*8;b.moving=true}else b.moving=false;
 if(d<23&&b.cooldown<=0&&lineClear(V(b.x,b.y+1.3,b.z),eye())){botFire(b);b.cooldown=1.75}
};
function bbGriffinActorMesh(j){
 const p=j?.pub;if(!p||dist(player,j.venue)>40)return;
 for(const a of [p.wayne,...p.fans]){
  const staff=a===p.wayne,col={color:staff?'#202b36':['#58644b','#6b4650','#6a7381'][a.index%3],secondary:staff?'#14191e':'#343f47',body:{fashion:2,build:a.boss?2:0},appearance:{skinColor:staff?'#d6ab90':'#c89b7d',hair:staff?'#504139':a.index%2?'#6a4c3c':'#302b28',hairStyle:1},stripes:0};
  if(a.down){local(a,0,.05,0,.57,.25,1.0,col.color);local(a,0,.07,.65,.33,.30,.35,col.appearance.skinColor);local(a,0,.04,-.72,.44,.20,.65,'#303a41');continue}
  humanModel(a.seated?{...a,posture:'seated',crouched:false,moving:false}:a,col,a.walk||0,false);
  if(a.punchT>0){const k=Math.sin(Math.PI*clamp(a.punchT/.38,0,1));local(a,.23,1.16,.24+k*.50,.16,.17,.40,col.appearance.skinColor)}
  else if(!p.fight&&!p.finished&&!staff){const t=(matchElapsed+(a.index||0)*2.17)%8,k=t<1.1?Math.sin(t/1.1*Math.PI):0;const base=a.seated?.76/(a.scale||1):1.02;local(a,.24,base+k*.40,.24+k*.09,.105,.16,.105,'#bc9750');local(a,.24,base+.16+k*.40,.24+k*.09,.105,.035,.105,'#eee1bd')}
 }
 const d=bbGresPubAt()===j.venue?cityDrinkEffect():null;if(d?.sickPoint&&d.sickUntil>matchElapsed){const t=1-clamp((d.sickUntil-matchElapsed)/1.3,0,1);for(let i=0;i<8;i++){const u=clamp(t*1.7-i*.045,0,1);if(u>0&&u<1)local(d.sickPoint,Math.sin(i*2.4)*u*.24,1.16*(1-u*u),.48+u*1.15,.045,.055,.065,'#b4ab64')}}
}
const bbGriffinDynPrior=dynamicGeometry;
dynamicGeometry=function(...args){const base=bbGriffinDynPrior(...args);if(!bbGriffinStroll())return base;const previous=vertices;vertices=[];try{for(const j of Object.values(bbGresRun.griffin?.pubs||{}))bbGriffinActorMesh(j);const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out}finally{vertices=previous}};


// V31 — functional village vehicles, random garden dogs and phased church bosses.
const bbGresCarList=[],bbGresGardenDogs=[];
function bbGresCarInvalidate(){bbGresPhysIndex=null;bbGresPhysCount=-1;navCache.clear()}
const bbGresCarParkPrior=cityCarPark;
cityCarPark=function(a){
 if(!a?.gresCar)return bbGresCarParkPrior(a);
 if(a.block)return;const q=CITY_CAR_TYPES[a.type],c=Math.abs(Math.cos(a.yaw)),s=Math.abs(Math.sin(a.yaw));a.block=bbGresCollider(a.x,a.z,q.w*c+q.d*s,q.h,q.w*s+q.d*c,a.y||0,'gresParkedCar');bbGresCarInvalidate()
};
const bbGresCarUnblockPrior=cityCarUnblock;
cityCarUnblock=function(a){if(!a?.gresCar)return bbGresCarUnblockPrior(a);if(a.block){const i=bbGresBlocks.indexOf(a.block);if(i>=0)bbGresBlocks.splice(i,1);a.block=null;bbGresCarInvalidate()}};
function bbGresCarAdd(x,z,yaw,type,color){
 const a={x,z,y:bbGriffinGrade(x,z)+.025,yaw,type,color,gresCar:true,cityProp:'parked',hp:180,maxHp:180,claimed:false,destroyed:false};
 if(!cityCarClear(a,x,z,yaw))return null;bbGresCarList.push(a);cityCarPark(a);return a
}
function bbGresVehicleReset(){
 for(let i=bbGresBlocks.length-1;i>=0;i--)if(bbGresBlocks[i][6]==='gresParkedCar')bbGresBlocks.splice(i,1);
 bbGresCarList.length=0;bbGresGardenDogs.length=0;bbGresCarInvalidate();
 for(const [i,t] of bbGriffinCars.entries())bbGresCarAdd(t.x,t.z,Math.PI/2,i%CITY_CAR_TYPES.length,t.c);
 for(const [i,z] of [-23,-16].entries())bbGresCarAdd(-13.2,z,0,i%CITY_CAR_TYPES.length,['#e5e6e2','#a3b2b5'][i]);
 const colors=['#748fa2','#bd6d44','#d0d3cd','#5b7661','#6a5e83','#96774d','#313e4b'];
 for(const [i,h] of bbGresHouses.entries()){
  const side=h.face===0?1:-1;
  if(i%5===0){const x=h.x+(i%2?1:-1)*(h.w/2+1.5),z=h.z+side*(h.d/2+2.4);if(!bbGresRoads.some(r=>bbGresSegGap(x,z,r)<r.w/2+1.1))bbGresCarAdd(x,z,0,i%CITY_CAR_TYPES.length,colors[i%colors.length])}
  if(Math.random()<.24){const x=h.x+(Math.random()<.5?-1:1)*h.w*.26,z=h.z+side*(h.d/2+1.15);if(!blocked(x,z,0,.20,.5))bbGresGardenDogs.push({x,z,y:.07,yaw:i*1.7,coat:i%3,home:{x,z},phase:Math.random()*6.28})}
 }
 for(const [i,[x,z,yaw]] of [[-55,-9.1,Math.PI/2],[-28,-9.1,Math.PI/2],[8,117,Math.PI/2],[14,117,Math.PI/2],[100,120,Math.PI/2],[108,120,Math.PI/2],[45,154,0],[-60,134,Math.PI/2],[24,124,0],[30,73,0]].entries())bbGresCarAdd(x,z,yaw,(i+2)%CITY_CAR_TYPES.length,colors[(i+2)%colors.length])
}
const bbGresCarClearPrior=cityCarClear;
cityCarClear=function(a,x,z,yaw){
 if(!a?.gresCar)return bbGresCarClearPrior(a,x,z,yaw);
 const q=CITY_CAR_TYPES[a.type],c=Math.cos(yaw),s=Math.sin(yaw),ac=Math.abs(c),as=Math.abs(s),hw=q.w/2+.025,hl=q.d/2+.035,wx=ac*hw+as*hl,wz=as*hw+ac*hl;
 if(Math.abs(x)+wx>LIMIT-1||Math.abs(z)+wz>LIMIT-1)return false;
 for(const b of cityPhysicsNear(x,z,Math.max(wx,wz)+.12)){if(b===a.block||wallIsBroken(b)||(b[5]||0)>=bbGriffinGrade(x,z)+q.h+.09||(b[5]||0)+b[3]<bbGriffinGrade(x,z)+.21)continue;const dx=b[0]-x,dz=b[1]-z,bw=b[2]/2,bd=b[4]/2;if(Math.abs(dx)<wx+bw&&Math.abs(dz)<wz+bd&&Math.abs(dx*c-dz*s)<hw+bw*ac+bd*as&&Math.abs(dx*s+dz*c)<hl+bw*as+bd*ac)return false}
 return true
};
const bbGresCarCandidatePrior=cityCarCandidate;
cityCarCandidate=function(range=1.1,auto=false,mx=0,mz=0){
 if(!bbGresActive())return bbGresCarCandidatePrior(range,auto,mx,mz);
 if(paused||finishResult||!player||cityRide||vehicleOn||cityRideLock>0||player.crouched||player.rollT>0||player.y>bbGriffinGrade(player.x,player.z)+.55||bbGriffinInside())return null;
 if(auto&&Math.hypot(mx,mz)<.15)return null;
 let best=null,nearest=Infinity;const dx=Math.cos(player.yaw)*mx+Math.sin(player.yaw)*mz,dz=Math.cos(player.yaw)*mz-Math.sin(player.yaw)*mx;
 for(const a of bbGresCarList){if(a.destroyed||Math.abs(a.x-player.x)>5||Math.abs(a.z-player.z)>5)continue;
  const q=CITY_CAR_TYPES[a.type],c=Math.cos(a.yaw),s=Math.sin(a.yaw),x=player.x-a.x,z=player.z-a.z,lx=x*c-z*s,lz=x*s+z*c,side=lx>=0?1:-1,edge=Math.abs(lx)-q.w/2;
  if(edge<-.26||edge>range||Math.abs(lz)>q.d*.40||auto&&side*(dx*c-dz*s)>-.28||!cityCarClear(a,a.x,a.z,a.yaw))continue;
  const score=Math.abs(edge)+Math.abs(lz)*.24;if(score<nearest){nearest=score;best={a,side}}
 }return best
};
const bbGresCarLandingPrior=cityCarLanding;
cityCarLanding=function(a,side=1){
 if(!a?.gresCar)return bbGresCarLandingPrior(a,side);
 const q=CITY_CAR_TYPES[a.type];for(const k of [side,-side])for(const d of [.65,1.15,1.7,2.5])for(const z of [0,-q.d*.42,q.d*.42]){const p=cityVehiclePoint(a,k*(q.w/2+d),0,z);p.y=bbGriffinGrade(p.x,p.z);if(!blocked(p.x,p.z,p.y,.36,1.82))return p}return null
};
const bbGresCarActionPrior=cityCarAction;
cityCarAction=function(){if(!bbGresActive())return bbGresCarActionPrior();if(paused||finishResult)return false;if(cityRide?.car.gresCar){if(cityRide.stage!=='enter')cityCarExit();return true}return cityCarEnter(cityCarCandidate(1.7))};
const bbGresCarHUDPrior=cityCarHUD;
cityCarHUD=function(){if(!bbGresActive())return bbGresCarHUDPrior();const btn=$('cityCarAction'),speed=$('cityCarSpeed');if(!btn||!speed)return;const ride=!paused&&!finishResult?cityRide:null,offer=ride?null:cityCarCandidate(1.7);btn.hidden=!(ride||offer);speed.hidden=!ride;if(offer)btn.textContent='GET IN · Q / L1';if(ride){btn.textContent='EXIT CAR · Q / L1';speed.textContent=Math.round(Math.abs(ride.speed)*3.6)+' km/h · W/S OR LEFT STICK · STEER A/D'}};
const bbGresCarMovePrior=cityCarMove;
cityCarMove=function(dt,mx,mz){
 if(!bbGresActive())return bbGresCarMovePrior(dt,mx,mz);
 cityRideLock=Math.max(0,cityRideLock-dt);if(finishResult)return false;
 if(!cityRide&&!cityCarEnter(cityCarCandidate(.68,true,mx,mz)))return false;
 const r=cityRide,a=r.car;if(!a.gresCar)return false;
 if(r.stage==='drive'&&dist(player,a)>5){cityRide=null;cityCarPark(a);cityRideLock=1;return false}
 if(a.destroyed){if(cityCarExit(true))return true;r.speed=0;return true}
 if(r.stage==='enter'){r.age+=dt;const t=Math.min(1,r.age/.48);Object.assign(player,{x:r.from.x+(a.x-r.from.x)*t,z:r.from.z+(a.z-r.from.z)*t,y:bbGriffinGrade(a.x,a.z),vy:0});if(t>=1){r.stage='drive';player.yaw=a.yaw;player.pitch=0}jumpRequest=false;return true}
 const target=mz>=0?mz*20:mz*7,rate=Math.abs(mz)<.05?20:12;r.speed+=clamp(target-r.speed,-rate*dt,rate*dt);
 const turn=mx*dt*1.65*clamp(Math.abs(r.speed)/3,0,1)*(r.speed<0?-1:1),yaw=a.yaw+turn;
 if(Math.abs(turn)>.0001&&cityCarClear(a,a.x,a.z,yaw)){a.yaw=yaw;player.yaw+=turn}
 const distance=r.speed*dt,steps=Math.max(1,Math.ceil(Math.abs(distance)/.32));
 for(let i=0;i<steps;i++){const x=a.x+Math.sin(a.yaw)*distance/steps,z=a.z+Math.cos(a.yaw)*distance/steps;if(!cityCarClear(a,x,z,a.yaw)){r.speed=0;break}a.x=x;a.z=z}
 a.y=bbGriffinGrade(a.x,a.z)+.025;Object.assign(player,{x:a.x,z:a.z,y:a.y-.025,vy:0});jumpRequest=false;return true
};
const bbGresPadPrior=pollGamepad;
pollGamepad=function(...args){const prior=!!padPrevious?.[4];const result=bbGresPadPrior(...args);if(bbGresActive()&&!prior&&padPrevious?.[4]&&padArmed&&!paused)cityCarAction();return result};
const bbGresCarRayPrior=hqVehicleRay;
hqVehicleRay=function(o,d,limit){
 if(!bbGresActive())return bbGresCarRayPrior(o,d,limit);let best=null,t=limit+.0001;
 for(const a of bbGresCarList){if(a.destroyed||a===cityRide?.car||!a.block)continue;const [x,z,w,h,l,y=0]=a.block,q=rayBox(o,d,V(x-w/2,y,z-l/2),V(x+w/2,y+h,z+l/2),t);if(q<=limit+.0001&&q<t){best={vehicle:a,distance:q};t=q}}
 return best
};
const bbGresCarDamagePrior=hqVehicleDamage;
hqVehicleDamage=function(a,damage,source,impact){
 if(!bbGresActive()||!a?.gresCar)return bbGresCarDamagePrior(a,damage,source,impact);
 if(a.destroyed)return false;cityPropDamage(a,damage,source,impact);if(a.destroyed){a.blastDone=true;visualBlast(V(a.x,a.y+.75,a.z),3.7,true,'city-car-fireball');announce('CAR DESTROYED')}return true
};
const bbGresCarBlastPrior=hqVehiclesBlast;
hqVehiclesBlast=function(p,r,damage,direct,weapon){if(!bbGresActive())return bbGresCarBlastPrior(p,r,damage,direct,weapon);for(const a of bbGresCarList)if(!a.destroyed&&(a===direct||dist(a,p)<r+1&&Math.abs(p.y-a.y)<r+2))hqVehicleDamage(a,damage*(a===direct?1:.7),weapon,p)};
const bbGresSpeedPrior=cityJourneySpeed;
cityJourneySpeed=function(){return bbGresActive()&&!cityRide&&!vehicleOn?1.6:bbGresSpeedPrior()};
const bbGresVehicleInitPrior=initMission;
initMission=function(...args){const r=bbGresVehicleInitPrior(...args);if(bbGresActive())bbGresVehicleReset();return r};
const bbGresVehicleDynPrior=dynamicGeometry;
dynamicGeometry=function(...args){
 const base=bbGresVehicleDynPrior(...args);if(map!==bbGresMap)return base;const prev=vertices;vertices=[];try{
 for(const a of bbGresCarList){const d=dist(a,player);if(d>(bb46MobileAuto()?55:65)||a===cityRide?.car&&cityRide.stage==='drive')continue;cityCarVariant(a,a.destroyed?'#3e4143':a.color,!lite()&&d<35);if(a.destroyed){const q=CITY_CAR_TYPES[a.type];local(a,0,q.h*.58,q.d*.31,q.w*.76,.04,q.d*.27,'#202326')}}
 for(const a of bbGresGardenDogs){if(dist(a,player)>42)continue;const t=matchElapsed*.52+a.phase,down=a.bbDownUntil>matchElapsed,p=down?{...a,...a.bbDownPoint}:{...a,x:a.home.x+Math.cos(t)*.42,z:a.home.z+Math.sin(t)*.34,yaw:t+Math.PI*.5},start=vertices.length;cityLittleDog(p,down?0:matchElapsed*3);if(down)cityFlattenActor(start,p,.4)}
 const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out
 }finally{vertices=prev}
};

const bbGresSnipersPrior=roamingSnipers;
roamingSnipers=function(count=4){
 if(!bbGresActive())return bbGresSnipersPrior(count);
 const wanted=Math.max(1,Math.floor(count/2));
 const sorted=bbGresPlants.filter(t=>dist(t,player)>13).sort((a,b)=>dist(a,player)-dist(b,player));
 let n=0;
 for(const t of sorted){if(n>=wanted)break;
  for(let i=0;i<8;i++){const a=i*Math.PI/4,x=t.x+Math.cos(a)*1.65,z=t.z+Math.sin(a)*1.65;
   if(blocked(x,z,0,.65,1.95)||bots.some(b=>b.hp>0&&dist(b,{x,z})<7))continue;
   bots.push(bbGresEnemy(1950+n,{x,z,y:0},{gresKind:'treeSniper',humanEnemy:true,enemyWeapon:'sniper',name:'TREE-SIDE SNIPER',sniper:true,routeSniper:true,prone:false,sniperAlert:true,hp:105,armor:'#596c58'}));n++;break
  }
 }
};
function bbGresStartBossEscape(b){
 if(b.gresEscaped||b.gresEscape)return;
 b.gresEscape={t:0,stage:0,from:{x:b.x,z:b.z,y:b.y}};b.gresJump=null;b.gresHide=0;b.poseHeight=1;b.crouched=false;
 b.freeze=b.dogStun=b.taserT=b.captureT=0;announce('THE CHURCH HUNTER IS ESCAPING!');
}
const bbGresHitBossPrior=hitBot;
hitBot=function(b,dmg,freeze=false,head=false,source=currentGun().id,...rest){
 if(bbGresActive()&&b?.gresKind==='church'&&b.boss&&!b.gresEscaped&&b.hp>0){
  if(b.gresEscape)return;
  const threshold=b.maxHp*.2,m=(ownerEnabled&&powers.mega?5:1)*(boostActive('ampboost')?2:1)*(head?1.35:1)*(studySkill('musashi')&&item(guns,source)?.melee?1.25:1);
  if(dmg>0)dmg=Math.min(dmg,Math.max(0,(b.hp-threshold)/m));
  const r=bbGresHitBossPrior(b,dmg,freeze,head,source,...rest);
  if(b.hp<=threshold+.001){b.hp=threshold;bbGresStartBossEscape(b)}return r
 }
 return bbGresHitBossPrior(b,dmg,freeze,head,source,...rest)
};
function bbGresShatterWindow(){
 if(!bbGresRun||bbGresRun.windowBroken)return;
 bbGresRun.windowBroken=true;wallDamage.set(bbGresWindowPanel,{hits:1,visualHits:1,breached:true,arena:map});wallMaskGroup(bbGresWindowPanel,true);navCache.clear();
 const w=bbGresBreakWindow,colors=['#9fc8d4','#c2ad68','#797fa3','#a86e76','#8ca77e'];
 for(let i=0;i<24;i++){let p=V(w.x+rand(-1.24,1.24),rand(1.1,4.2),w.z);debris.push({p,v:V(rand(-3,3),rand(.5,4),rand(1,5)),w:rand(.08,.20),h:rand(.10,.26),d:.035,rot:rand(0,6),spin:rand(-8,8),color:colors[i%5],age:0,life:rand(.7,1.55)})}
 sparkAt(V(w.x,2.3,w.z),'#cce5ec',16);sound(1050,'sawtooth',.20,.035);sound(530,'triangle',.28,.045);announce('STAINED GLASS SHATTERED · FOLLOW THE HUNTER');
}
function bbGresEscapeTick(b,dt){
 const s=b.gresEscape;s.t+=dt;const goals=[{x:-33,z:-40,d:.85,h:1.2,y:0},{x:-33,z:-35.2,d:.67,h:1.55,y:.8},{x:-33,z:-30.5,d:.75,h:.76,y:0}];
 const g=goals[s.stage],u=clamp(s.t/g.d,0,1),ease=u*u*(3-2*u);b.x=s.from.x+(g.x-s.from.x)*ease;b.z=s.from.z+(g.z-s.from.z)*ease;b.y=s.from.y+(g.y-s.from.y)*ease+Math.sin(u*Math.PI)*g.h;
 b.yaw=Math.atan2(g.x-s.from.x,g.z-s.from.z);b.moving=true;b.walk=matchElapsed*9;b.poseHeight=1;
 if(s.stage===2&&u>.3)bbGresShatterWindow();
 if(u>=1){if(s.stage===2){bbGresShatterWindow();b.gresEscape=null;b.gresEscaped=true;b.safePose={x:b.x,z:b.z,y:0};b.cooldown=.35;b.gresHopCD=1;b.y=0;announce('CHURCH HUNTER · FINISH THE BATTLE OUTSIDE')}else{s.stage++;s.t=0;s.from={x:b.x,z:b.z,y:b.y}}}
}
const bbGresEnsurePrior=ensureRobotClear;
ensureRobotClear=function(b){if(bbGresActive()&&b?.gresKind==='church'&&(b.gresEscape||b.gresJump))return;return bbGresEnsurePrior(b)};
const bbGresRadiusPrior=robotRadius;
robotRadius=function(b){return bbGresActive()&&b?.gresKind==='church' ? .59 :bbGresRadiusPrior(b)};
function bbGresChurchInside(p){return p.x>-50.2&&p.x<-23.8&&p.z>-46.2&&p.z<-33.8}
function bbGresBossCombat(b,dt){
 if(b.hp<=0)return;
 for(const k of ['flash','freeze','dogStun','taserT','captureT','cooldown','dogGrabCD','dogImmune','gresHopCD','gresHide'])b[k]=Math.max(0,(b[k]||0)-dt);
 b.moving=false;b.yaw=Math.atan2(player.x-b.x,player.z-b.z);
 if(b.boss&&!b.gresEscaped&&!b.gresEscape&&b.hp<=b.maxHp*.2){b.hp=b.maxHp*.2;bbGresStartBossEscape(b)}
 if(b.gresEscape){bbGresEscapeTick(b,dt);return}
 if(b.gresJump){const j=b.gresJump;j.t+=dt;const u=clamp(j.t/.76,0,1);b.x=j.x+(j.X-j.x)*u;b.z=j.z+(j.Z-j.z)*u;b.y=Math.sin(u*Math.PI)*1.55;b.moving=true;b.walk=matchElapsed*9;b.poseHeight=1;b.crouched=false;if(u>=1){b.gresJump=null;b.y=0;b.gresHide=.95;b.safePose={x:b.x,z:b.z,y:0}}return}
 if(b.freeze||b.dogStun||b.taserT||b.captureT||b.dogHolding)return;
 b.poseHeight=b.gresHide>0?.6:1;b.crouched=b.gresHide>0;
 const d=dist(b,player),active=b.gresEscaped?d<37:bbGresChurchInside(player);
 if(!active)return;
 if(!b.gresHide&&b.cooldown<=0&&lineClear(V(b.x,b.y+1.35*(b.scale||1),b.z),eye())){botFire(b);b.cooldown=Math.max(.25,b.cooldown||1.1)}
 if(b.gresHopCD<=0&&d<20){
  const candidates=[];
  if(b.gresEscaped){for(let i=0;i<8;i++){const a=i*Math.PI/4;candidates.push({x:b.x+Math.cos(a)*3.7,z:b.z+Math.sin(a)*3.7})}}
  else for(const x of [-44.5,-41.4,-38.1,-34.9,-31.6,-28.6])for(const z of [-43,-40,-37])candidates.push({x,z});
  const viable=candidates.filter(p=>dist(p,b)>1.7&&dist(p,b)<6.5&&dist(p,player)>2&&(!b.gresEscaped||p.z>-32&&p.z<-14&&p.x>-57&&p.x<-22)&&!blocked(p.x,p.z,0,.6,2.9)&&!bots.some(a=>a!==b&&a.hp>0&&dist(a,p)<1.7));
  viable.sort((a,c)=>Number(lineClear(eye(),V(a.x,.65,a.z)))-Number(lineClear(eye(),V(c.x,.65,c.z)))||dist(a,b)-dist(c,b));
  if(viable.length){const p=viable[0];b.gresJump={x:b.x,z:b.z,X:p.x,Z:p.z,t:0};b.gresHide=0}b.gresHopCD=2.6+Math.random()*1.7
 }
}
const bbGresBossAIPrior=updateBot;
updateBot=function(b,dt){
 if(!bbGresActive())return bbGresBossAIPrior(b,dt);
 if(b.gresKind==='church')return bbGresBossCombat(b,dt);
 if(b.gresKind==='treeSniper'){
  if(b.hp<=0)return;for(const k of ['flash','freeze','dogStun','taserT','captureT','cooldown','dogGrabCD','dogImmune'])b[k]=Math.max(0,(b[k]||0)-dt);
  b.prone=false;b.poseHeight=1;b.crouched=false;b.moving=false;b.yaw=Math.atan2(player.x-b.x,player.z-b.z);
  if(!b.freeze&&!b.dogStun&&!b.taserT&&!b.captureT&&!b.dogHolding&&b.cooldown<=0&&dist(b,player)<38&&lineClear(V(b.x,1.5,b.z),eye())){botFire(b);b.cooldown=Math.max(1,b.cooldown||2)}return
 }
 return bbGresBossAIPrior(b,dt)
};
const bbGresEscapeObjectivePrior=objectiveTarget;
objectiveTarget=function(...args){
 if(bbGresActive()&&bbGresRun&&!bbGresRun.roaming&&!bbGresRun.roamPrompt&&!finishResult&&bbGresRun.restored&&bbGresRun.collected){
  const b=bots.find(b=>b.gresEscaped&&b.hp>0);
  if(b&&!bots.some(a=>a!==b&&a.gresKind==='church'&&a.hp>0))return {p:bbGresChurchInside(player)?{x:bbGresBreakWindow.x,z:bbGresBreakWindow.z,y:.62}:b,name:'CHURCH HUNTER · OUTSIDE'}
 }
 return bbGresEscapeObjectivePrior(...args)
};


// V33 — flexible vehicle handling and walk-in community facilities.
function bbCarDriveWorld(){return map===CITY_MAP&&cityRunActive()||bbGresActive()}
function bbCarGround(x,z){return map===bbGresMap?bbGriffinGrade(x,z):cityPavementHeight(x,z)}
function bbCarOverlap(a,x,z,yaw,b){
 const q=CITY_CAR_TYPES[a.type],c=Math.cos(yaw),s=Math.sin(yaw),ac=Math.abs(c),as=Math.abs(s),hw=q.w/2+.025,hl=q.d/2+.035,dx=b[0]-x,dz=b[1]-z,bw=b[2]/2,bd=b[4]/2;
 return Math.abs(dx)<ac*hw+as*hl+bw&&Math.abs(dz)<as*hw+ac*hl+bd&&Math.abs(dx*c-dz*s)<hw+bw*ac+bd*as&&Math.abs(dx*s+dz*c)<hl+bw*as+bd*ac
}
function bbCarActors(){
 if(map===bbGresMap)return bbGresCarList;
 return [...cityParkedCars,...cityPropTraffic.map(a=>cityTrafficPose(a,matchElapsed)).filter(a=>a.id!==0)]
}
function bbCarBounds(a){const q=CITY_CAR_TYPES[a.type],c=Math.abs(Math.cos(a.yaw)),s=Math.abs(Math.sin(a.yaw));return a.block||[a.x,a.z,q.w*c+q.d*s,q.h,q.w*s+q.d*c,a.y||0]}
const bbCarSolidPrior=cityCarClear;
function bbCarPush(a,b,x,z,yaw){
 const dx=x-a.x,dz=z-a.z,l=Math.hypot(dx,dz),ux=l>.015?dx/l:Math.sin(yaw),uz=l>.015?dz/l:Math.cos(yaw),old=bbCarBounds(b);
 const angles=[0,.65,-.65,1.25,-1.25,1.57,-1.57];
 for(const step of [Math.max(.65,l+.45),1.0,1.55,2.1,2.8])for(const t of angles){
  const xx=b.x+(ux*Math.cos(t)+uz*Math.sin(t))*step,zz=b.z+(uz*Math.cos(t)-ux*Math.sin(t))*step;
  const shape=[xx,zz,old[2],old[3],old[4],bbCarGround(xx,zz)];
  if(bbCarOverlap(a,x,z,yaw,shape)||!bbCarSolidPrior(b,xx,zz,b.yaw))continue;
  if(b.cityProp==='parked'&&!b.gresCar&&!b.originalCar)b.originalCar={x:b.x,y:b.y,z:b.z,yaw:b.yaw,block:b.block};
  cityCarUnblock(b);Object.assign(b,{x:xx,z:zz,y:bbCarGround(xx,zz)+.025,claimed:true});cityCarPark(b);sound(96,'triangle',.10,.025);shake=Math.max(shake,.055);return true
 }
 return false
}
function bbCarObstacleHeight(a,x,z,yaw,allowPush=false){
 const q=CITY_CAR_TYPES[a.type],ground=bbCarGround(x,z),c=Math.abs(Math.cos(yaw)),s=Math.abs(Math.sin(yaw)),r=Math.max(q.w/2*c+q.d/2*s,q.w/2*s+q.d/2*c)+.15;
 if(Math.abs(x)+r>LIMIT-1||Math.abs(z)+r>LIMIT-1)return null;
 const cars=bbCarActors(),near=cars.filter(b=>b!==a&&Math.abs(b.x-x)<7&&Math.abs(b.z-z)<7);
 for(const b of near)if(bbCarOverlap(a,x,z,yaw,bbCarBounds(b))&&(!allowPush||!bbCarPush(a,b,x,z,yaw)))return null;
 let lift=ground;
 for(const b of cityPhysicsNear(x,z,r)){if(b===a.block||near.some(v=>v.block===b)||wallIsBroken(b)||!bbCarOverlap(a,x,z,yaw,b))continue;const base=b[5]||0,top=base+b[3];
  if(base>=ground+q.h+.12||top<=ground+.08)continue;
  // Drive up kerbs, garden walls, benches and low scenery; keep roofs, tall buildings and heritage structures solid.
  const protectedProp=/gresChurch|gresScriptWindow|gresBoundary|gresFence|gresRailBridge|gresGrave/i.test(b[6]||'');
  if(!protectedProp&&top-ground<=1.38){lift=Math.max(lift,top);continue}
  if(base>=lift+q.h+.12)continue;
  return null
 }
 return lift
}
let bbDriveCollision=null;
cityCarClear=function(a,x,z,yaw){
 if(!bbCarDriveWorld()||!cityRide||cityRide.car!==a||cityRide.stage!=='drive')return bbCarSolidPrior(a,x,z,yaw);
 const ok=bbCarObstacleHeight(a,x,z,yaw,true)!==null;
 if(!ok){const dx=x-a.x,dz=z-a.z,len=Math.hypot(dx,dz);if(len>.006)bbDriveCollision={dx:dx/len,dz:dz/len}}
 return ok
};
function bbCarRebound(a,r,hit){
 const dx=hit?.dx??Math.sin(a.yaw),dz=hit?.dz??Math.cos(a.yaw),x0=a.x,z0=a.z;
 // Bounce back from contact first; if wedged, try progressively wider angled escapes.
 let found=null;
 for(const n of [2,2.35,3,4,5,6,8,10,13]){for(const t of [0,.4,-.4,.8,-.8,1.2,-1.2,1.57,-1.57,2.35,-2.35,Math.PI]){
  const x=x0+(-dx*Math.cos(t)-dz*Math.sin(t))*n,z=z0+(-dz*Math.cos(t)+dx*Math.sin(t))*n,h=bbCarObstacleHeight(a,x,z,a.yaw,false);
  if(h!==null){found={x,z,y:h};break}
 }if(found)break}
 if(!found&&a.bbDriveSafe){const p=a.bbDriveSafe,h=bbCarObstacleHeight(a,p.x,p.z,a.yaw,false);if(h!==null)found={x:p.x,z:p.z,y:h}}
 if(!found){const p=map===bbGresMap?bbGresStart:CITY_START;for(let radius=0;radius<=18&&!found;radius+=2)for(let i=0;i<16;i++){const x=p.x+Math.cos(i*Math.PI/8)*radius,z=p.z+Math.sin(i*Math.PI/8)*radius,h=bbCarObstacleHeight(a,x,z,a.yaw,false);if(h!==null){found={x,z,y:h};break}}}
 if(!found)return false;
 Object.assign(a,{x:found.x,z:found.z,y:found.y+.025});Object.assign(player,{x:found.x,z:found.z,y:found.y,vy:0});a.bbDriveSafe={x:a.x,z:a.z};r.speed=0;r.bbBounce=.33;shake=Math.max(shake,.15);sound(82,'triangle',.17,.05);return true
}
function bbCarImpactActors(a,start,speed){
 if(!start||Math.abs(speed)<2.5||dist(a,start)<.025)return;
 const q=CITY_CAR_TYPES[a.type],dx=a.x-start.x,dz=a.z-start.z,len=Math.hypot(dx,dz),ux=dx/len,uz=dz/len;
 const intersects=p=>{
  if(Math.abs((p.y||0)-a.y)>1.6)return false;
  const px=p.x-start.x,pz=p.z-start.z,t=px*ux+pz*uz,side=Math.abs(px*uz-pz*ux);
  return t>=-q.d*.32&&t<=len+q.d*.49&&side<=q.w/2+.42
 };
 for(const b of bots){if(b.hp<=0||b.operator||b.ally||!intersects(b)||matchElapsed-(b.bbCarHitAt??-99)<.8)continue;b.bbCarHitAt=matchElapsed;hitBot(b,Math.min(180,48+Math.abs(speed)*8),false,false,'car-impact');if(b.hp>0){b.freeze=Math.max(b.freeze||0,.5);b.flash=.12}}
 if(map===CITY_MAP){for(const b of [...(jobRun?.wildlife||[]),...(jobRun?.cityDogs||[])]){if(b.gone||b.downAt!=null)continue;const p=cityActorPose(b);if(intersects(p))hitWildlife(b)}}
 else for(const b of bbGresGardenDogs){if(b.bbDownUntil>matchElapsed)continue;const t=matchElapsed*.52+b.phase,p={x:b.home.x+Math.cos(t)*.42,z:b.home.z+Math.sin(t)*.34,y:b.y};if(intersects(p)){b.bbDownUntil=matchElapsed+4;b.bbDownPoint={...p,yaw:t+Math.PI*.5}}}
}
const bbCarRidePrior=cityCarMove;
cityCarMove=function(dt,mx,mz){
 if(!bbCarDriveWorld())return bbCarRidePrior(dt,mx,mz);
 const before=cityRide?.stage==='drive'?{x:cityRide.car.x,z:cityRide.car.z,y:cityRide.car.y}:null,oldSpeed=cityRide?.speed||0;
 bbDriveCollision=null;
 if(cityRide?.stage==='drive'){
  const r=cityRide,a=r.car;r.bbBounce=Math.max(0,(r.bbBounce||0)-dt);
  // Recover immediately if a car was parked or turned into a collision volume.
  if(bbCarObstacleHeight(a,a.x,a.z,a.yaw,true)===null){bbCarRebound(a,r,bbDriveCollision);return true}
 }
 const ret=bbCarRidePrior(dt,mx,mz);
 if(ret&&cityRide?.stage==='drive'){
  const r=cityRide,a=r.car,base=bbCarGround(a.x,a.z),surface=bbCarObstacleHeight(a,a.x,a.z,a.yaw,false),height=surface===null?base:surface;
  a.y=height+.025;player.y=height;bbCarImpactActors(a,before,Math.max(Math.abs(oldSpeed),Math.abs(r.speed)));
  if(surface!==null)a.bbDriveSafe={x:a.x,z:a.z};
  if((bbDriveCollision||surface===null)&&(!r.bbBounce||surface===null))bbCarRebound(a,r,bbDriveCollision);
 }
 return ret
};
// Shared toilet and sports-room geometry. These are fictional club interiors, not real venue floor plans.
const bbVillageWCs=[];
function bbFacilityPart(v,x,z,w,h,d,y=0,col='#d5d1c5',kind='wall'){
 if(w<=0||h<=0||d<=0)return;
 const b=v.city?(cityBlock(x,z,w,h,d,'pubWC',y),cityBlocks.at(-1)):bbGresCollider(x,z,w,h,d,y,'gresFacility');
 v.parts.push({b,col,kind});return b
}
function bbWCBuild(v,L,R,B,F,sideDoor=true){
 const h=2.45,mid=(B+F)/2,xc=(L+R)/2,front=(x,z,w,hh,d,y,col,kind)=>bbFacilityPart(v,x,z,w,hh,d,y,col,kind);
 // Shared public-room entrance; open doorway with an overhead lintel.
 front(xc,B,R-L,h,.13,0,'#d7d3c9');front(L,mid,.13,h,F-B,0,'#d7d3c9');
 if(sideDoor){
  for(const [a,b] of [[B,mid-.67],[mid+.67,F]])front(R,(a+b)/2,.13,h,b-a,0,'#d7d3c9');
  front(R,mid,.13,.40,1.34,2.05,'#d7d3c9');
 }else{
  front(R,mid,.13,h,F-B,0,'#d7d3c9');
  for(const [a,b] of [[L,xc-.67],[xc+.67,R]])front((a+b)/2,F,b-a,h,.13,0,'#d7d3c9');
  front(xc,F,1.34,.4,.13,2.05,'#d7d3c9')
 }
 if(sideDoor)front(xc,F,R-L,h,.13,0,'#d7d3c9');
 // Toilet and basin: no separate collision for seat, allowing the scripted seated viewpoint.
 const wc={venue:v,city:v.city,L,R,B,F,seat:{x:L+.65,z:B+.70,y:0},standing:{x:L+1.0,z:B+1.05,y:0},leave:{x:sideDoor?R-.47:xc,z:sideDoor?mid:F-.48,y:0},sideDoor};
 bbVillageWCs.push(wc);return wc
}
function bbWCMesh(w){
 const {L,R,B,F,seat:s,sideDoor}=w,x=(L+R)/2,z=(B+F)/2;
 box(x,.045,z,R-L-.15,.026,F-B-.15,'#899f9d');
 for(let n=1;n<(F-B)/.35;n++)box(x,.075,B+n*.35,R-L-.15,.012,.012,'#687f7d');
 box(s.x,.02,s.z,.47,.38,.65,'#e7e8e2');box(s.x,.37,s.z,.57,.12,.68,'#f4f5ef');box(s.x,.49,s.z,.43,.035,.49,'#c3cbca');box(s.x-.04,.36,s.z-.37,.50,.44,.22,'#e0e3df');box(s.x,.80,s.z-.37,.20,.025,.12,'#b0b7b5');
 box(L+.42,.68,F-.48,.61,.16,.50,'#ededdf');box(L+.42,.13,F-.48,.18,.56,.18,'#d8dad5');box(L+.42,.85,F-.70,.10,.16,.10,'#a8b8b9');
 box(L+.095,1.03,F-.50,.055,.64,.56,'#63848d');box(R-.22,1.03,B+.7,.12,.15,.20,'#faf9eb');
 if(sideDoor){box(R-.06,2.12,z, .08,.26,1.26,'#4d6e6a');for(let i=0;i<4;i++)box(R-.11,2.20,z-.4+i*.25,.026,.09,.12,'#e7e2d2')}
 else bbGriffinSign(x,2.15,F+.09,'WC',1);
}
function bbVenueWC(v){
 v.parts=[];const L=v.x-v.w/2+.29,R=v.door.x-1.7*(v.sx||1)-.22,F=v.door.z-.34,B=F-2.85;
 return bbWCBuild(v,L,R,B,F,true)
}
const bbTurfWC=bbVenueWC({city:true,x:CITY_PUB_X,z:CITY_PUB_Z,w:CITY_PUB_W,d:CITY_PUB_D,door:{x:CITY_PUB_DOOR_X,z:CITY_PUB_FRONT},sx:1});
const bbGresPubWCs=bbGresPubs.filter(v=>v.id==='griffin'||v.id==='legion').map(v=>bbVenueWC(v));
cityPhysCount=-1;cityPubObstacles=null;cityPubGrid=null;
const bbGresClubs=[
 {name:'CRICKET CLUB',x:17,z:120,w:13.2,d:8,h:3.15,color:'#b5a488',roof:'#43564a',football:false,parts:[]},
 {name:'FOOTBALL CLUB',x:-52,z:135,w:13.2,d:8,h:3.15,color:'#b7a78b',roof:'#44584b',football:true,parts:[]}
];
function bbClubInit(v){
 const {x,z,w,d,h}=v,L=x-w/2,R=x+w/2,B=z-d/2,F=z+d/2,c=1.45;
 const part=(X,Z,W,H,D,Y=0,col=v.color,kind='wall')=>bbFacilityPart(v,X,Z,W,H,D,Y,col,kind);
 part(L,z,.24,h,d);part(R,z,.24,h,d);
 if(v.football){
  const doors=[x-3.85,x+3.85],half=.92;let from=L;
  for(const X of doors){part((from+X-half)/2,B,X-half-from,h,.24);part(X,B,2*half,h-2.28,.24,2.28);from=X+half}
  part((from+R)/2,B,R-from,h,.24)
 }else part(x,B,w,h,.24);
 for(const [a,b] of [[L,x-.95],[x+.95,R]])part((a+b)/2,F,b-a,h,.24);
 part(x,F,1.9,h-2.28,.24,2.28);part(x,z,w,.20,d,h,'#e4decb');
 for(const s of [-1,1]){
  const X=x+s*c,room=(X+(s<0?L:R))/2,doorZ=z+1.8;
  for(const [a,b] of [[B,doorZ-.70],[doorZ+.70,F]])part(X,(a+b)/2,.16,h,b-a,0,'#d9d4c5');
  part(X,doorZ,.16,h-2.1,1.4,2.1,'#d9d4c5');
  // Benches around the room and a central island bench, in the existing football-club style.
  const edge=s<0?L:R;
  part(edge-s*.46,z,.57,.48,d-1.0,0,'#93704b','bench');if(!v.football)part(room,B+.45,Math.abs(edge-X)-1.05,.48,.55,0,'#93704b','bench');
  part(room,F-.45,Math.abs(edge-X)-1.05,.48,.55,0,'#93704b','bench');
  if(v.football)part(room,z+.35,.62,.48,2.20,0,'#99754d','bench');
 }
 bbWCBuild(v,x-c+.17,x+c-.17,B+.20,B+2.65,false)
}
for(const v of bbGresClubs)bbClubInit(v);
function bbFacilityParts(v){for(const {b,col,kind} of v.parts){const [x,z,w,h,d,y]=b;if(kind==='bench'){box(x,.42,z,w,.10,d,col);for(const s of [-1,1])box(x+s*(w>d?w*.35:0),.02,z+s*(d>=w?d*.35:0),.12,.40,.13,'#5f493a')}else box(x,y,z,w,h,d,col)}}
function bbGresClubMesh(v){
 const {x,z,w,d,h}=v,F=z+d/2,B=z-d/2;bbFacilityParts(v);cityGabledRoof(x,h+.20,z,w,d,v.roof);
 box(x,.025,z,w-.3,.035,d-.3,'#a5aaa2');box(x,.055,F+1.0,2.05,.035,2.0,'#bfc1b3');
 for(const s of [-1,1]){
  for(const X of [x+s*2.65,x+s*5.0]){box(X,.95,F+.135,1.50,1.18,.11,'#e7e4d9');box(X,1.05,F+.20,1.29,.98,.055,'#6c919e');box(X,1.48,F+.24,1.28,.065,.025,'#e6e4d8');box(X,1.05,F+.24,.06,.98,.025,'#e6e4d8');box(X,.86,F+.21,1.53,.10,.25,'#b7b9ac')}
  const X=x+s*1.45;box(X,2.11,z+1.8,.21,.18,1.5,'#596e68');box(X+s*.09,2.19,z+1.8,.03,.10,.9,s<0?'#c0a77b':'#b6c6c1');
  for(let i=0;i<7;i++){const Z=B+.65+i*.98;box(x+s*(w/2-.25),1.65,Z,.17,.16,.07,'#8a745b');box(x+s*(w/2-.36),1.59,Z,.08,.24,.07,'#5d615a')}
  bbGriffinSign(x+s*3.75,2.56,F+.18,v.football?(s<0?'HOME':'AWAY'):(s<0?'CHANGING A':'CHANGING B'),1)
 }
 for(const s of [-1,1])box(x+s*.99,0,F+.16,.14,2.29,.23,'#465f55');box(x,2.28,F+.15,2.12,.17,.25,'#465f55');box(x-.99,0,F-.55,.10,2.12,1.15,'#6c846b');box(x-.91,.98,F-.95,.15,.09,.09,'#c4bfad');
 bbGriffinSign(x,2.78,F+.23,v.name,1);
 if(v.football){
  for(const k of [-1,1]){
   const X=x+k*3.85;
   for(const side of [-1,1])box(X+side*.92,0,B-.16,.14,2.28,.25,'#405c55');
   box(X,2.28,B-.16,2.06,.18,.25,'#405c55');
   box(X-k*.86,0,B+.61,.10,2.12,1.16,'#536d65');
   box(X-k*.80,1.01,B+1.06,.12,.09,.10,'#d1be85');
   bbGriffinSign(X,2.62,B-.19,k<0?'HOME CHANGING':'AWAY CHANGING',-1);
   box(X,.06,B-1.38,2.1,.045,2.75,'#c1bdb0');
   const pathX=x+k*(w/2+1.05);box(pathX,.06,z+4.4,1.6,.045,16.5,'#c1bdb0');
   box((pathX+X)/2,.06,B-2.5,Math.abs(pathX-X)+1.6,.045,1.6,'#c1bdb0')
  }
  bbGriffinSign(x,3.02,B-.23,'GRESFORD FC',-1);
 }
 for(const wc of bbVillageWCs.filter(w=>w.venue===v))bbWCMesh(wc)
}
const bbTurfBlockMesh33=cityBlockMesh;
cityBlockMesh=function(x,z,w,h,d,y,kind){if(kind==='city:pubWC')return;return bbTurfBlockMesh33(x,z,w,h,d,y,kind)};
const bbTurfDetails33=cityPubDetails;
cityPubDetails=function(...args){const res=bbTurfDetails33(...args);if(map===CITY_MAP){bbFacilityParts(bbTurfWC.venue);bbWCMesh(bbTurfWC)}return res};
const bbGresWCLandscapePrior=bbGresLandscape;
bbGresLandscape=function(...args){const result=bbGresWCLandscapePrior(...args);for(const w of bbGresPubWCs){bbFacilityParts(w.venue);bbWCMesh(w)}return result};
let bbWCUse=null,bbWCLast=null;
function bbWCActive(){return mode==='play'&&(map===CITY_MAP&&cityRunActive()||bbGresActive())}
function bbWCAt(){return bbWCActive()&&player&&bbVillageWCs.find(w=>!!w.city===(map===CITY_MAP)&&player.x>w.L+.09&&player.x<w.R-.09&&player.z>w.B+.09&&player.z<w.F-.09&&Math.abs(player.y)<.8)||null}
function bbWCStart(w,kind){
 if(!bbWCActive())return;
 bbWCUse={w,kind,t:kind==='poo'?5:3};clearInput();Object.assign(player,kind==='poo'?w.seat:w.standing,{yaw:w.sideDoor?Math.PI/2:0,pitch:0,crouched:kind==='poo',vy:0,rollT:0});
 announce(kind==='poo'?'USING TOILET · 5 SECONDS':'USING TOILET')
}
function bbWCModal(w){
 bbWCLast=w;
 return cityExtraModal('villageWC','Do you want: Poo / Wee?','Unisex toilet',[['POO',()=>bbWCStart(w,'poo')],['WEE',()=>bbWCStart(w,'wee')],['LEAVE',()=>{}]],()=>{})
}
const bbWCUpdatePrior=update;
update=function(dt){
 if(!bbWCActive()){bbWCUse=null;bbWCLast=null;return bbWCUpdatePrior(dt)}
 if(bbWCUse){
  if(paused)return;const u=bbWCUse;u.t-=dt;clearInput();Object.assign(player,u.kind==='poo'?u.w.seat:u.w.standing,{yaw:u.w.sideDoor?Math.PI/2:0,pitch:0,crouched:u.kind==='poo',vy:0,rollT:0});
  if(u.t<=0){bbWCUse=null;Object.assign(player,u.w.leave,{yaw:u.w.sideDoor?Math.PI/2:0,crouched:false,vy:0});if(u.kind==='poo'){avatarSpeak('Ooooo, needed that!','YOU',avatarBody.accent,false,true);announce('OOOOO, NEEDED THAT!')}else announce('ALL DONE')}
  return
 }
 const w=bbWCAt();if(!w)bbWCLast=null;
 if(w&&w!==bbWCLast&&!paused&&!finishResult&&!cityRide&&!vehicleOn&&!cityVisit){bbWCModal(w);return}
 return bbWCUpdatePrior(dt)
};
const bbWCEyePrior=eye;eye=function(){return bbWCUse?.kind==='poo'?V(player.x,player.y+1.05,player.z):bbWCEyePrior()};
const bbWCViewPrior=firstPersonStrikeGeometry;
firstPersonStrikeGeometry=function(...args){if(!bbWCUse)return bbWCViewPrior(...args);vertices=[];if(bbWCUse.kind==='poo')for(const k of [-1,1]){box(k*.20,-.72,.50,.25,.24,.49,'#33424b');box(k*.20,-.80,.78,.21,.15,.27,'#242d34')}return new Float32Array(vertices)};

// V34 — post-mission, non-combat Racecourse heritage tour.
const bbRaceTourStops=[
 {title:'The Racecourse and the birth of Wrexham AFC',club:true,offset:[0,0],look:[0,-25,3],copy:'Y Cae Ras was used for cricket and horse racing before Wrexham Football Club was founded at the Turf Tavern on 4 October 1864. Its first football match, against the Prince of Wales Fire Brigade on 22 October, ended in a 2–1 defeat. Wales played its first home international here in 1877, making the ground a remarkable part of international football history.'},
 {title:'The first Welsh Cup · 1878',club:true,photo:'cup1878',alt:'Wrexham’s 1878 Welsh Cup winning team',offset:[-8,-7],look:[-25,0,3],copy:'In the first Welsh Cup final, Wrexham defeated Druids 1–0, with James Davies scoring the winner. The team in this photograph won the inaugural competition in 1878. Wrexham later won the Welsh Cup a record 23 times.'},
 {title:'The Kop · 2007',photo:'kop2007',alt:'The old Kop as seen from the Macron Stand in 2007',offset:[-12,-16],look:[0,-30,5],copy:'The old Kop was a large standing terrace, also called the Town End or Crispin Lane End. Its 1952 concrete terracing eventually held about 5,000. The Racecourse’s record crowd of 34,445 watched Wrexham play Manchester United in the FA Cup in 1957. The old terrace closed in 2008 and was demolished in 2023.'},
 {title:'The new Kop · construction in 2026',photo:'kop2026',alt:'New Kop under construction in 2026',offset:[2,-17],look:[0,-30,5],copy:'The replacement Kop is a major redevelopment of the home end. Construction began in December 2025; the 2026 photograph shows the structure taking shape. Revised proposals submitted in July 2025 aimed to increase the new stand’s capacity to 7,750, providing more seating and facilities. The picture records construction, not the finished stand.'},
 {title:'Wrexham Lager Stand',photo:'lager',alt:'Wrexham Lager Stand overlooking the pitch',offset:[16,-10],look:[30,0,5],copy:'This stand opened in 1972 as Wrexham prepared for European football. It provided dressing rooms, offices and entertainment facilities, and is associated with the Centenary Club. The supplied history lists its capacity as 4,200. It is named after the local Wrexham Lager brewery.'},
 {title:'Alan Hill and Wrexham in Europe',club:true,photo:'alanHill',alt:'Wrexham defender Alan Hill in his red shirt',offset:[16,2],look:[30,0,4],copy:'Defender Alan Hill made more than 250 appearances for Wrexham between 1973 and 1983. It was a memorable era: under John Neal, the club reached the European Cup Winners’ Cup quarter-finals in 1976, and won promotion to the old Second Division in 1978.'},
 {title:'STōK Cold Brew Coffee Stand · Tech End',photo:'tech',alt:'View of the Tech End and adjoining stand',offset:[12,16],look:[0,30,5],copy:'The stand behind the other goal has been known by several names, including the Tech End and Marston’s Stand. The supplied account lists 2,800 seats. Its STōK Cold Brew Coffee name dates to the 2023–24 season. The whole ground adopted the STōK Racecourse sponsorship name in July 2023.'},
 {title:'The Macron Stand · Mold Road',photo:'macron',alt:'Red seating and roof of the Macron Stand',offset:[-12,16],look:[-30,0,5],copy:'The Mold Road stand opened in 1999, originally as the Pryce Griffiths Stand. Its 3,500-seat design included hospitality and conferencing facilities. Also known as the Macron Stand, it has a television studio, private boxes, and restaurant facilities. Wrexham General railway station is beside the ground.'},
 {title:'The Racecourse beyond football',offset:[-16,2],look:[0,30,4],copy:'The Racecourse’s first concert was the Festival of Entertainment in 1976, featuring soul and disco acts. In 1982 Motörhead headlined, with Twisted Sister making their UK debut. Stereophonics, UB40 and Olly Murs have also appeared; Kings of Leon played twice in May 2023. The stadium featured in the 2014 television film Marvellous.'},
 {title:'Giant-killers and a new chapter',club:true,offset:[-4,3],look:[0,-25,4],copy:'Wrexham famously defeated reigning league champions Arsenal in the 1992 FA Cup. The club won the Football League Trophy in 2005 and FA Trophy in 2013. After the 2020 takeover and the Welcome to Wrexham documentary, three successive promotions from 2022 to 2025 took the club from the National League to the Championship. That marked a new chapter in the club’s long history.'}
];
let bbRaceTour=null;
const bbRaceGroundLink='https://en.wikipedia.org/wiki/Racecourse_Ground',bbRaceClubLink='https://en.wikipedia.org/wiki/Wrexham_A.F.C.';
const bbRaceCss=document.createElement('style');bbRaceCss.textContent='#bbJoshTour.bbRaceCourse .bbJoshCard{max-height:88%;overflow:auto;width:min(100%,620px);max-width:620px}#bbJoshTour.bbRaceCourse #bbHistoryPhoto{height:auto;max-height:min(30vh,220px);width:auto;max-width:100%;object-fit:contain;display:block;margin:7px auto 10px;padding:3px;background:#0f1b22}#bbJoshTour.bbRaceCourse #bbHistoryPhoto[hidden]{display:none!important}#bbRacePhotoCredit{font-size:10px;text-align:center;color:#c6d5d6;margin:-4px 0 9px}#bbRacePhotoCredit[hidden]{display:none!important}@media(max-width:650px){#bbJoshTour.bbRaceCourse .bbJoshCard{max-height:88%;padding:10px}#bbJoshTour.bbRaceCourse #bbHistoryPhoto{max-height:24vh}}';document.head.appendChild(bbRaceCss);
const bbRaceCredit=document.createElement('div');bbRaceCredit.id='bbRacePhotoCredit';bbRaceCredit.hidden=true;bbHistoryPhoto.after(bbRaceCredit);
function bbRaceTourActive(){return !!bbRaceTour&&mode==='play'&&map===CITY_MAP&&jobRun===bbRaceTour.run}
function bbRaceTourPanel(title,copy,index,offer=false,stop=null){
 bbJoshModal(title,copy,offer?'MISSION COMPLETE · OPTIONAL STADIUM TOUR':'STOP '+(index+1)+' OF '+bbRaceTourStops.length+' · Y CAE RAS',offer);
 bbJoshPanel.classList.add('bbRaceCourse');
 const link=$('bbJoshSource');link.href=stop?.club?bbRaceClubLink:bbRaceGroundLink;link.textContent=stop?.club?'History: Wrexham A.F.C. (Wikipedia)':'History: Racecourse Ground (Wikipedia)';
 const photo=stop?.photo&&window.bbRacecourseHistoryPhotos?.[stop.photo];bbHistoryPhoto.hidden=!photo;bbRaceCredit.hidden=!photo;
 if(photo){bbHistoryPhoto.src=photo;bbHistoryPhoto.alt=stop.alt;bbRaceCredit.textContent=stop.alt+' · supplied reference photograph'}
}
function bbRaceClearPanel(){
 bbJoshClearPanel();bbJoshSpeechStop();bbJoshPanel.classList.remove('bbRaceCourse');bbHistoryPhoto.hidden=true;bbRaceCredit.hidden=true;
 const link=$('bbJoshSource');link.href='https://en.wikipedia.org/wiki/All_Saints%27_Church,_Gresford';link.textContent='History: All Saints’ Church, Gresford (Wikipedia)';
}
function bbRaceActor(p){return {...p,name:'Josh Page - History Buff',scale:1,hp:100,yaw:0,walk:0,moving:false}}
function bbRacePitchPoint(dx,dz){return safeGround(CITY_PITCH.x+dx,CITY_PITCH.z+dz)}
function bbRaceGuideNear(p){let g=bbJoshNearby(p,player.yaw+Math.PI/2);return {...g,y:0}}
function bbRaceTourOffer(message){
 const g=bbRaceGuideNear(player);bbRaceTour={run:jobRun,message,phase:'offer',index:0,josh:bbRaceActor(g),elapsed:0};
 bbJoshFace(bbRaceTour.josh,player);bbJoshAim({...g,y:g.y+1.55});stopInput();shots=[];tracers=[];
 bbRaceTourPanel('Would you like a tour of the Racecourse?','You’ve completed the Wrexham mission! Take an optional tour of Y Cae Ras with Josh, or skip straight to the mission results.',0,true);
 bbJoshButton('Yes, take the tour',bbRaceTourStart);bbJoshButton('No thanks – finish mission',bbRaceTourFinish)
}
function bbRaceTourStart(){
 if(!bbRaceTourActive()||bbRaceTour.phase!=='offer')return;bbRaceClearPanel();paused=false;stopInput();
 if(cityRide){const a=cityRide.car;if(!cityCarExit()){cityRide=null;cityCarPark(a);cityRideLock=1.2}}
 // The campaign can end elsewhere in the arena, so move to the pitch for the optional educational walk.
 const p=bbRacePitchPoint(-4,5);Object.assign(player,p,{crouched:false,vy:0,pitch:0,rollT:0});
 bbRaceTour.josh=bbRaceActor(bbRaceGuideNear(p));announce('JOSH PAGE · WELCOME TO THE RACECOURSE');bbRaceTourTravel(0)
}
function bbRaceTourTravel(index){
 if(!bbRaceTourActive())return;if(index>=bbRaceTourStops.length)return bbRaceTourFinish();
 bbRaceClearPanel();paused=false;stopInput();const t=bbRaceTour,s=bbRaceTourStops[index],p=bbRacePitchPoint(...s.offset);
 t.phase='travel';t.index=index;t.elapsed=0;t.goal=p;t.guideGoal=bbRaceGuideNear(p);t.path=bbJoshPath(player,p);t.guidePath=bbJoshPath(t.josh,t.guideGoal);
 t.look={x:CITY_PITCH.x+s.look[0],z:CITY_PITCH.z+s.look[1],y:s.look[2]};player.crouched=false;player.pitch=0;
 announce('FOLLOW JOSH · '+s.title.toUpperCase())
}
function bbRaceTourStop(){
 if(!bbRaceTourActive())return;const t=bbRaceTour,s=bbRaceTourStops[t.index];t.phase='stop';t.josh.moving=false;bbJoshFace(t.josh,t.look);bbJoshAim(t.look);
 bbRaceTourPanel(s.title,s.copy,t.index,false,s);
 bbJoshButton(t.index===bbRaceTourStops.length-1?'Finish tour':'Next stop',()=>bbRaceTourTravel(t.index+1));
 bbJoshButton('Read aloud',()=>bbJoshRead(s.copy));bbJoshButton('End tour',bbRaceTourFinish)
}
function bbRaceTourTick(dt){
 const t=bbRaceTour;stopInput();if(t.phase!=='travel'||paused)return;
 t.elapsed+=dt;const gd=bbJoshStep(t.josh,t.guidePath,dt,6.0),pd=bbJoshStep(player,t.path,dt,5.8);
 if(!pd)bbJoshAim({...t.josh,y:1.55});if(pd&&gd||t.elapsed>11){if(!pd)Object.assign(player,t.goal,{y:0});if(!gd)Object.assign(t.josh,t.guideGoal);bbRaceTourStop()}
}
const bbRaceFinishPrior=finishMission;
function bbRaceTourFinish(){
 if(!bbRaceTourActive())return;const t=bbRaceTour;bbRaceTour=null;t.run.bbRaceTourSeen=true;bbRaceClearPanel();paused=false;stopInput();bbRaceFinishPrior(true,t.message)
}
finishMission=function(win,message){
 if(win&&cityRunActive()&&cityObjectivesComplete()&&!finishResult&&!jobRun.bbRaceTourSeen&&!liveDogs().some(q=>q.actor.state==='rescue')){
  if(!bbRaceTourActive())bbRaceTourOffer(message);return
 }
 return bbRaceFinishPrior(win,message)
};
const bbRaceUpdatePrior=update;
update=function(dt){if(bbRaceTourActive()){bbRaceTourTick(dt);return}return bbRaceUpdatePrior(dt)};
const bbRaceDynPrior=dynamicGeometry;
dynamicGeometry=function(...args){
 const base=bbRaceDynPrior(...args);if(!bbRaceTourActive())return base;const prev=vertices;vertices=[];
 try{const a=bbRaceTour.josh;humanModel(a,bbJoshOutfit,a.walk||0,false);const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out}finally{vertices=prev}
};
const bbRaceViewPrior=firstPersonStrikeGeometry;
firstPersonStrikeGeometry=function(...args){return bbRaceTourActive()?null:bbRaceViewPrior(...args)};
const bbRaceEyePrior=eye;eye=function(){return bbRaceTourActive()?V(player.x,player.y+1.6,player.z):bbRaceEyePrior()};
const bbRaceShootPrior=shoot;shoot=function(...args){if(!bbRaceTourActive())return bbRaceShootPrior(...args)};
const bbRaceGrenadePrior=throwGrenade;throwGrenade=function(...args){if(!bbRaceTourActive())return bbRaceGrenadePrior(...args)};
const bbRaceRocketPrior=fireAttachedRocket;fireAttachedRocket=function(...args){if(bbRaceTourActive())return false;return bbRaceRocketPrior(...args)};
const bbRaceHudPrior=updateHUD;
updateHUD=function(...args){const out=bbRaceHudPrior(...args);if(bbRaceTourActive())bbJoshBadge.hidden=false;return out};
const bbRaceInitPrior=initMission;initMission=function(...args){if(bbRaceTour){bbRaceTour=null;bbRaceClearPanel()}return bbRaceInitPrior(...args)};
const bbRaceLobbyPrior=lobby;lobby=function(result,...args){if(bbRaceTourActive()){bbRaceTour.run.bbRaceTourSeen=true;bbRaceTour=null;bbRaceClearPanel();paused=false;result='win'}return bbRaceLobbyPrior(result,...args)};
window.addEventListener('keydown',e=>{if(!bbRaceTourActive())return;if(e.code==='Escape'||e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();bbRaceTourFinish()}else if((e.code==='Enter'||e.key==='Enter')&&!bbJoshPanel.hidden&&!e.repeat){if(e.target?.tagName==='BUTTON'&&$('bbJoshButtons').contains(e.target))return;e.preventDefault();e.stopImmediatePropagation();if(bbRaceTour.phase==='offer')bbRaceTourFinish();else $('bbJoshButtons').querySelector('button')?.click()}},true);

// V35 — jungle robot-control objective, field learning and focus recovery.
let bbRC=null,bbRCNextTry=0,bbRCModal=false,bbRCReceipt=null,bbRCFirstCollected=false,bbRCStartAfter=0;
const bbRCCodeBank=[
 ['What is an algorithm?','A list of steps to solve a problem','A type of battery','An algorithm is a sequence of instructions.'],
 ['A loop repeats a command 4 times. How many times does the command run?','4','1','A loop repeats the instructions.'],
 ['If score = 8 and score = score + 2, what is score now?','10','6','The variable stores its new value.'],
 ['What is a variable?','A named place to store a value','A computer screen','Variables can store numbers, words and other values.'],
 ['IF light is red, STOP. The light is green. Does the STOP instruction run?','No','Yes','An IF instruction runs only when its condition is true.'],
 ['What does debugging mean?','Finding and fixing mistakes in code','Making a computer heavier','Testing and correcting mistakes is called debugging.'],
 ['A robot runs MOVE, TURN, MOVE in that order. Which command runs second?','TURN','MOVE','A sequence follows the specified order.'],
 ['Which instruction repeats an action until a condition is met?','A loop','A comment','Loops can repeat code until a condition is met.'],
 ['Which value is usually a Boolean?','True or false','A list of colours','Booleans represent two states: true and false.'],
 ['What does INPUT mean in a program?','Information given to the program','Information displayed by the program','Input is data entering the program.'],
 ['What is OUTPUT from a program?','Information the program produces','The keyboard you type on','Output is the result produced by a program.'],
 ['A program says repeat 3 times: add 2 to score. Score starts at 0. What is the result?','6','5','Adding 2 three times gives 6.'],
 ['What is a bug in a program?','A mistake that causes unexpected behaviour','A required instruction','A bug is an error in a program.'],
 ['A character is supposed to move up, but moves down. What should you check first?','The movement instructions','The computer colour','Check the instructions that control movement.'],
 ['Which example is an IF condition?','If health is low, show a warning','Always show a warning','A condition checks whether something is true.'],
 ['Why test a program with different inputs?','To check it works in different situations','To make the keyboard faster','Different tests help find errors.'],
 ['What does a counter variable usually store?','How many times something has happened','The name of the monitor','A counter keeps track of a number.'],
 ['A program has instructions A, B, C. Which runs first in a normal sequence?','A','C','Instructions usually run from top to bottom.'],
 ['Which is an example of a useful code comment?','A note explaining what a step does','A new battery','Comments help people understand code.'],
 ['A loop runs twice, and each time plays two notes. How many notes play?','4','2','Two groups of two make four.']
];
function bbRCMath(kind){
 const a=2+Math.floor(Math.random()*10),b=2+Math.floor(Math.random()*9);
 let t,v,n;
 if(kind===0){t=a+' + '+b;v=a+b;n=v+2}
 else if(kind===1){t=(a+b)+' − '+b;v=a;n=v+1}
 else if(kind===2){t=a+' × '+b;v=a*b;n=v+b}
 else if(kind===3){t=(a*b)+' ÷ '+b;v=a;n=v+1}
 else if(kind===4){t='Half of '+(a*2);v=a;n=a+2}
 else{t='Complete the pattern: '+a+', '+(a+b)+', '+(a+2*b)+', …';v=a+3*b;n=v+1}
 return ['Maths: '+t+' = ?',String(v),String(n),'The correct result is '+v+'.'];
}
let bbRCDeck=[];try{bbRCDeck=JSON.parse(localStorage.getItem('bbRobotCodeDeck')||'[]')}catch{}
function bbRCQuestions(){
 if(!Array.isArray(bbRCDeck)||bbRCDeck.some(i=>!Number.isInteger(i)||i<0||i>=bbRCCodeBank.length))bbRCDeck=[];
 const qs=[];while(qs.length<2){if(!bbRCDeck.length)bbRCDeck=shuffle(bbRCCodeBank.map((_,i)=>i));const q=bbRCCodeBank[bbRCDeck.shift()];if(!qs.includes(q))qs.push(q)}
 try{localStorage.setItem('bbRobotCodeDeck',JSON.stringify(bbRCDeck))}catch{}
 return shuffle([...shuffle([0,1,2,3,4,5]).slice(0,2).map(bbRCMath),...qs]);
}
const bbRCLessons=[
 ['Programming basics','An algorithm is a set of instructions in order. A loop repeats instructions, and a variable remembers a value. Test one step at a time when fixing a mistake.','Which tool instantly repeats a set of instructions?','A loop','A variable','A loop repeats the instructions.'],
 ['Critical thinking','Pause before making a decision. Check the evidence and consider more than one explanation. If something is uncertain, look for better information.','What should you do before accepting a surprising claim?','Check the evidence','Believe it immediately','Good decisions start with evidence.'],
 ['Bushcraft basics','Keep track of the route and use landmarks. Stay with the group. If lost, stop in a safe place and seek help rather than wandering further.','If you lose the group, what is a safer first step?','Stop somewhere safe and seek help','Run further into unknown terrain','Stopping helps prevent getting more lost.'],
 ['Teamwork','Share information clearly, listen to teammates, and agree who is doing each task. Ask for help when unsure.','Which supports a team?','Share information clearly','Keep essential information secret','Clear communication helps a team work together.']
];
function bbRCEligible(){return mode==='play'&&map===JUNGLE_MAP&&campaign()&&!finishResult}
function bbRCRobot(b){return b&&!b.humanEnemy&&!b.hunter&&!b.boss&&!b.objectiveBoss&&!b.tribeBoss&&!b.tribeGoldGuard&&!b.fortGunner&&!b.finaleStage&&!b.morfiaBoss&&!b.operator&&!b.cityCombatVehicle&&!b.bbRCScientist&&!b.bbRCGuard&&!b.friendly&&!b.ally}
function bbRCPowerOff(b){if(!bbRCRobot(b)||b.hp<=0)return false;b.hp=0;b.bbRCOffline=true;b.respawn=0;b.walk=0;b.moving=false;b.dogHolding=false;if(dist(player,b)<24)sparkAt(V(b.x,b.y+1,b.z),'#83dbe9',7);return true}
function bbRCDisable(){if(!bbRC?.off||!bbRCEligible())return 0;let n=0;for(const b of bots)if(bbRCPowerOff(b))n++;return n}
function bbRCRemove(){if(bbRC?.gates)fortGates=fortGates.filter(g=>!bbRC.gates.includes(g));if(bbRC?.blocks){const list=arenas[JUNGLE_MAP].blocks;for(const o of bbRC.blocks){const i=list.indexOf(o);if(i>=0)list.splice(i,1)}navCache.clear()}if(bbRCModal){modal.hidden=true;bbRCModal=false}bbRC=null;bbRCNextTry=0;bbRCReceipt=null;bbRCFirstCollected=false;bbRCStartAfter=0}
const bbRCResetPrior=resetWorld;resetWorld=function(...args){bbRCRemove();return bbRCResetPrior(...args)};
const bbRCLobbyPrior=lobby;lobby=function(...args){const result=bbRCLobbyPrior(...args);if(mode!=='play')bbRCRemove();return result};
// Fortified woodland research lodge: one distinct campaign objective.
const bbRCY=1.26,bbRCWidth=12,bbRCDepth=12,bbRCTowerY=2.88;
function bbRCLayout(){
 const p=[],add=(x,z,w,h,d,y=0,c='#866640',kind='hqBBRC')=>p.push({x,z,w,h,d,y,c,kind});
 // Raised timber lodge: large unobstructed laboratory, front porch and broad stairs.
 add(0,-1,10.4,bbRCY,9.6,0,'#77756a','hqDeck');
 add(0,4.6,10.4,bbRCY,2.5,0,'#98683f','hqDeck');
 for(let i=0;i<7;i++)add(0,8.25-i*.49,2.8,(i+1)*.18,.49,0,'#ad7b47','hqStair');
 add(-5.05,-1,.30,3.55,9.5,bbRCY,'#8f633d');
 add(5.05,-1,.30,3.55,9.5,bbRCY,'#8f633d');
 add(0,-5.70,10.4,3.55,.30,bbRCY,'#906440');
 add(-3.25,3.70,3.90,3.55,.30,bbRCY,'#a17446');
 add(3.25,3.70,3.90,3.55,.30,bbRCY,'#a17446');
 add(0,3.70,2.4,.85,.30,bbRCY+2.70,'#795438');
 add(0,-1,10.8,.24,9.8,bbRCY+3.55,'#76716a','hqDeck');
 // Laboratory equipment: side racks leave a broad central aisle; console at the far end.
 for(const side of [-1,1])for(let i=0;i<4;i++)add(side*4.36,1.8-i*1.8,.72,2.85,1.48,bbRCY,'#39454c');
 add(0,-4.38,3.7,1.12,.83,bbRCY,'#445158');
 add(-3.5,-4.35,1.4,1.05,.90,bbRCY,'#536068');
 add(3.5,-4.35,1.4,1.05,.90,bbRCY,'#536068');
 // Guard railings and perimeter walls, with two functioning gate openings.
 for(const side of [-1,1]){
  add(side*3.34,5.80,3.45,.90,.12,bbRCY,'#725031');
  add(side*5.12,4.70,.12,.90,2.5,bbRCY,'#725031');
  add(side*12,0,.16,2.25,24,0,'#39464b','hqBBRCFence');
  for(const end of [-1,1])add(side*7.25,end*12,9.5,2.25,.16,0,'#39464b','hqBBRCFence');
 }
 // Two lookout towers. 16 shallow treads are tagged for the engine's automatic step-up.
 for(const side of [-1,1]){
  const tx=side*8.7,tz=-3.4;
  for(const dx of [-1.48,1.48])for(const dz of [-1.48,1.48])add(tx+dx,tz+dz,.22,2.65,.22,0,'#685137');
  add(tx,tz,3.15,.23,3.15,bbRCTowerY-.23,'#b08251','hqDeck');
  for(const k of [-1,1]){
   add(tx+k*1.51,tz,.13,1.0,3.14,bbRCTowerY,'#4b5556');
   add(tx+k*1.48,tz-1.48,.14,2.24,.14,bbRCTowerY,'#806344');
   add(tx+k*1.48,tz+1.48,.14,2.24,.14,bbRCTowerY,'#806344');
   add(tx+k*1.18,tz+1.52,.67,.90,.12,bbRCTowerY,'#4b5556');
  }
  add(tx,tz-1.5,3.16,1,.13,bbRCTowerY,'#4b5556');
  add(tx,tz,3.55,.30,3.55,bbRCTowerY+2.24,'#584a3b');
  for(let i=0;i<16;i++)add(tx,4.17-i*.393,1.58,(i+1)*.18,.393,0,'#aa794b','hqStair');
 }
 return p
}
function bbRCFind(){
 if(player.y>.65||player.y<-.25)return null;
 const min=worldMinZ(),side=player.z<CANYON.north?1:player.z>CANYON.south?2:0;if(!side)return null;
 const others=[...captureAssets,...missionPoints],parts=bbRCLayout(),blocks=arenas[JUNGLE_MAP].blocks;
 const candidates=[];for(const radius of [22,30,38,46,56,68,82,100,120])for(let i=0;i<32;i++){
  const a=player.yaw+i*Math.PI/16,x=Math.round(player.x+Math.sin(a)*radius),z=Math.round(player.z+Math.cos(a)*radius);
  if(Math.abs(x)>LIMIT-15||z<min+15||z>LIMIT-15||side===1&&z>CANYON.north-15||side===2&&z<CANYON.south+15)continue;
  if(others.some(p=>p&&Math.abs(p.x-x)<17&&Math.abs(p.z-z)<17))continue;
  if([-12,-6,0,6,12].some(dx=>[-12,-6,0,6,12].some(dz=>inRiver(x+dx,z+dz)||Math.abs(x+dx-riverX(z+dz))<5||jungleGrade(x+dx,z+dz)>.12)))continue;
  const near=blocks.filter(b=>Math.abs(x-b[0])<b[2]/2+14&&Math.abs(z-b[1])<b[4]/2+14);
  // Permit existing vegetation only in unused strips of the yard, never in stairs, gates or lab.
  if(near.some(b=>{const bx=b[0]-x,bz=b[1]-z,k=b[6]||'',isNature=['tree','branch','shrub','rock'].includes(k);
   if(!isNature)return true;
   if(Math.abs(bx)<5.9+b[2]/2&&bz>-6.3-b[4]/2&&bz<6.3+b[4]/2)return true;
   if(Math.abs(bx)<2.1+b[2]/2&&(bz>4||bz<-9))return true;
   return parts.some(p=>Math.abs(bx-p.x)<b[2]/2+p.w/2+.24&&Math.abs(bz-p.z)<b[4]/2+p.d/2+.24&&(b[5]||0)<p.y+p.h+.2&&(b[5]||0)+b[3]>p.y-.2);
  }))continue;
  const score=radius+near.length*2.5;candidates.push({x,z,y:0,score});if(near.length===0)return{x,z,y:0};
 }candidates.sort((a,b)=>a.score-b.score);return candidates[0]||null
}
function bbRCReady(){
 if(!bbRCEligible()||insertionActive()||extractionMovie()||bridgeStandActive()||vehicleOn||capturedAirborne()||playerChute||paused||!modal.hidden||bbRCReceipt||matchElapsed<bbRCStartAfter)return false;
 // Never divert away from an uncollected first asset. Give its regular success banner time to finish.
 if(captureAssets.length&&!bbRCFirstCollected&&!captureAssets.some(p=>p.done))return false;
 if(tribeMode())return extractionRun?.step==='bosses'&&extractionRun.bosses?.some(b=>b.tribeCaptured)||extractionRun?.step==='goldTalk';
 if(extracting()){const r=extractionRun;if(!r||r.evacRequested||r.evacWaiting||!['asset','find','morfiaBoss','netBoss'].includes(r.step))return false;return bbRCFirstCollected||captureAssets.some(p=>p.done)||(!captureAssets.length&&matchElapsed>=55)}
 if(jobRun?.kind==='bridgebuild')return jobRun.step>=1;
 return bbRCFirstCollected||captureAssets.some(p=>p.done)||jobRun?.step>=1||jobRun?.wave>=2||(!captureAssets.length&&matchElapsed>=55);
}
function bbRCInsideLab(p,r){return Math.abs(p.x-r.site.x)<4.72&&p.z>r.site.z-5.40&&p.z<r.site.z+3.55&&Math.abs((p.y||0)-r.floorY)<.95}
function bbRCGuardSpot(r,b,p){
 const radius=robotRadius(b)+.025,h=robotHeight(b),tryAt=(x,z,y)=>{
  if(Math.abs(x-r.site.x)>10.8||Math.abs(z-r.site.z)>10.8||blocked(x,z,y,radius,h)||Math.abs(floorAt(x,z,y+.065,radius)-y)>.07)return null;
  return{x,z,y}
 };
 for(const d of [0,.22,.45,.75,1.0,1.4,2])for(let n=0;n<12;n++){
  const a=n*Math.PI/6,q=tryAt(p.x+Math.sin(a)*d,p.z+Math.cos(a)*d,p.y);if(q&&(!b.bbRCScientist||bbRCInsideLab(q,r)))return q
 }
 const options=b.bbRCScientist?[[0,-1,r.floorY],[0,0,r.floorY],[1.5,-1,r.floorY]]:[[0,.75,r.floorY],[2.1,-.5,r.floorY],[-3.8,8.8,0],[3.8,8.8,0],[7.0,7.8,0],[-7.0,7.8,0]];
 for(const [x,z,y] of options){const q=tryAt(r.site.x+x,r.site.z+z,y);if(q)return q}
 return null
}
function bbRCAnchor(r,b){
 const p=b.bbRCHome||{x:b.x,z:b.z,y:b.y};const q=bbRCGuardSpot(r,b,p);if(q){Object.assign(b,q,{bbRCHome:{...q},safePose:{...q}});return true}return false
}
const bbRCEnsurePrior=ensureRobotClear;ensureRobotClear=function(b){
 const r=bbRC;if(!bbRCEligible()||!r||(!b.bbRCGuard&&!b.bbRCScientist))return bbRCEnsurePrior(b);
 if(b.hp<=0||b.bbRCCaptured)return;
 if(robotIsClear(b)&&Math.abs(b.x-r.site.x)<11&&Math.abs(b.z-r.site.z)<11&&(!b.bbRCScientist||bbRCInsideLab(b,r))){b.safePose={x:b.x,z:b.z,y:b.y};return}
 bbRCAnchor(r,b);b.flipAngle=0
};

function bbRCSpawn(r){
 const {x,z}=r.site;r.blocks=[];r.parts=bbRCLayout();r.floorY=bbRCY;
 for(const p of r.parts){const o=[x+p.x,z+p.z,p.w,p.h,p.d,p.y,p.kind];r.blocks.push(o);arenas[JUNGLE_MAP].blocks.push(o)}
 r.gates=[-1,1].map(side=>({id:'bb-robot-'+side,x,z:z+side*12,y:0,half:2.5,leaves:[-1,1].map(side=>({side,hits:0,angle:0,target:0,broken:false,lastSerial:null}))}));fortGates.push(...r.gates);
 r.asset={id:'RC',x,z:z+10,y:0,done:false};r.console={x,z:z-3.25,y:bbRCY};navCache.clear();
 const sci=makeBot(21000);Object.assign(sci,{id:21000,x,z:z-2.0,y:bbRCY,yaw:0,hp:165,maxHp:165,humanEnemy:true,hunter:false,boss:false,objectiveBoss:false,bbRCScientist:true,name:'DR CIRCUIT · CONTROL CENTRE SCIENTIST',scale:1,armor:'#e9e9e1',enemyWeapon:'sidearm',cooldown:1.4,respawn:0});
 r.scientist=sci;r.guards=[];bbRCAnchor(r,sci);bots.push(sci);
 const spots=[[-8.7,-3.4,bbRCTowerY],[8.7,-3.4,bbRCTowerY],[-3.8,8.8,0],[3.8,8.8,0],[2.4,-.4,bbRCY]];
 for(let i=0;i<spots.length;i++){const b=makeBot(21001+i),g=spots[i];Object.assign(b,{x:x+g[0],z:z+g[1],y:g[2],yaw:0,hp:Math.round(105*diffSpec().hp),maxHp:Math.round(105*diffSpec().hp),humanEnemy:true,hunter:false,boss:false,objectiveBoss:false,bbRCGuard:true,name:'CONTROL CENTRE · HUMAN GUARD',enemyWeapon:['rifle','rifle','uzi','rifle','sidearm'][i],cooldown:1.5+i*.25,respawn:0});bbRCAnchor(r,b);r.guards.push(b);bots.push(b)}
 r.phase='raid';announce('NEW ASSET · ROBOT CONTROL CENTRE · CAPTURE THE SCIENTIST');refreshMissionGuide();objectiveNavHUD();
}
const bbRCFortSyncPrior=fortSync;fortSync=function(...args){bbRCFortSyncPrior(...args);if(bbRC?.gates)for(const g of bbRC.gates)if(!fortGates.includes(g))fortGates.push(g)};
const bbRCFortActivePrior=fortActive;fortActive=function(g){return g.id.startsWith('bb-robot-')?map===JUNGLE_MAP&&!!bbRC?.gates?.includes(g):bbRCFortActivePrior(g)};

let bbRCPadFrame=0,bbRCPadIndex=0,bbRCPadPrev=[];
function bbRCPadTick(){
 if(!bbRCModal||modal.hidden){bbRCPadFrame=0;bbRCPadPrev=[];return}
 const pad=navigator.getGamepads?.()&&Array.from(navigator.getGamepads()).find(Boolean);
 if(pad){const now=[!!pad.buttons[0]?.pressed,!!(pad.buttons[12]?.pressed||pad.axes[1]<-.55),!!(pad.buttons[13]?.pressed||pad.axes[1]>.55)],bs=[...options.querySelectorAll('button:not(:disabled)')];if(bbRCPadPrev.length&&bs.length){if(now[1]&&!bbRCPadPrev[1])bbRCPadIndex=(bbRCPadIndex+bs.length-1)%bs.length;if(now[2]&&!bbRCPadPrev[2])bbRCPadIndex=(bbRCPadIndex+1)%bs.length;bbRCPadIndex=Math.min(bbRCPadIndex,bs.length-1);if((now[1]&&!bbRCPadPrev[1])||(now[2]&&!bbRCPadPrev[2]))bs[bbRCPadIndex].focus();if(now[0]&&!bbRCPadPrev[0])bs[bbRCPadIndex].click()}bbRCPadPrev=now}
 bbRCPadFrame=requestAnimationFrame(bbRCPadTick)
}
function bbRCScreen(title,sub,copy){bbRCModal=true;bbRCPadIndex=0;screen(title,sub,copy);if(!bbRCPadFrame)bbRCPadFrame=requestAnimationFrame(bbRCPadTick)}
function bbRCDismiss(){bbRCModal=false;dismiss()}
function bbRCOffer(site){
 const r=bbRC={site,phase:'raid',off:false,learned:false,focused:false};bbRCSpawn(r)
}
function bbRCBonus(r){
 if(bbRC!==r)return;
 bbRCScreen('CONTROL CENTRE SECURED','ROBOT NETWORK OFFLINE','Robot reinforcements are disabled. Continue the jungle mission or use the safe room for optional field learning and a focus break.'+(r.heavyReward?' '+r.heavyReward:''));
 if(!r.learned)button('FIELD GUIDE COURSE · +£500',()=>bbRCStudy(r));
 if(!r.focused)button('30-SECOND MEDITATION · UNLOCK HEAVY OPERATOR',()=>bbRCFocus(r));
 button('RETURN TO THE MISSION',()=>{r.phase='done';bbRCDismiss();announce('CONTROL CENTRE COMPLETE · CONTINUE MISSION');refreshMissionGuide();objectiveNavHUD();if(r.pendingWin){const a=r.pendingWin;r.pendingWin=null;finishMission(...a)}});
}
function bbRCStudy(r){
 const l=pick(bbRCLessons);
 bbRCScreen('ACADEMY FIELD GUIDE · '+l[0],'READ THE SHORT LESSON',l[1]);
 button('QUICK KNOWLEDGE CHECK',()=>{bbRCScreen('ACADEMY FIELD GUIDE · '+l[0],'ONE QUESTION',l[2]);for(const a of shuffle([l[3],l[4]]))button(a,()=>{if(a!==l[3]){feedback.textContent='Try again. '+l[5];return}if(r.learned)return;r.learned=true;creditCoins(500,'mission');save();bbRCBonus(r)})});
 button('SKIP LESSON',()=>bbRCBonus(r));
}
function bbRCFocus(r){
 bbRCScreen('MEDITATION · RESET YOUR FOCUS','30 SECONDS · OPTIONAL','Relax your shoulders. Breathe at a comfortable, natural pace. Bring your attention back to the circle.');
 const orb=document.createElement('div');orb.style.cssText='margin:18px auto;width:86px;height:86px;border-radius:50%;background:#69d5c0;box-shadow:0 0 26px #69d5c080;animation:bbRCBreathe 5s ease-in-out infinite';options.append(orb);
 button('SKIP FOCUS BREAK',()=>bbRCBonus(r));const start=performance.now(),tick=()=>{if(bbRC!==r||modal.hidden||heading.textContent!=='MEDITATION · RESET YOUR FOCUS'||!orb.isConnected)return;const left=Math.max(0,30-(performance.now()-start)/1000);status.textContent='FOCUS · '+Math.ceil(left)+' SECONDS';if(left>0){requestAnimationFrame(tick);return}r.focused=true;bbHeavyEarn(r);bbRCBonus(r)};requestAnimationFrame(tick)
}
const bbRCStyle=document.createElement('style');bbRCStyle.textContent='@keyframes bbRCBreathe{0%,100%{transform:scale(.85);opacity:.65}50%{transform:scale(1.15);opacity:1}}#bb-case button:focus-visible{outline:3px solid #ffe69f;outline-offset:2px}';document.head.append(bbRCStyle);
function bbRCQuiz(r){
 r.phase='quiz';r.questions=r.questions||bbRCQuestions();r.index=r.index||0;
 const render=()=>{
  if(bbRC!==r)return;const q=r.questions[r.index];
  bbRCScreen('ROBOT CONTROL CENTRE','CRACK THE CODE · '+(r.index+1)+' / '+r.questions.length,q[0]);
  for(const a of shuffle([q[1],q[2]]))button(a,()=>{
   if(a!==q[1]){feedback.textContent='Not quite. Try again. '+q[3];return}
   options.replaceChildren();feedback.textContent='Correct! '+q[3];
   setTimeout(()=>{if(bbRC!==r||modal.hidden||r.phase!=='quiz')return;r.index++;if(r.index<r.questions.length){render();return}r.off=true;r.asset.done=true;r.phase='bonus';const n=bbRCDisable();creditCoins(1500,'mission');save();announce('ROBOT NETWORK OFFLINE · '+n+' ROBOTS DISABLED · +£1,500');bbRCBonus(r)},700)
  })
 };render()
}
const bbRCHitPrior=hitBot;hitBot=function(b,dmg,...args){
 if(bbRCEligible()&&b?.bbRCScientist&&bbRC?.scientist===b){if(b.bbRCSurrender||b.hp<=0)return;b.hp=Math.max(1,b.hp-Math.max(0,dmg));b.flash=.2;if(b.hp<=b.maxHp*.2){b.hp=1;b.bbRCSurrender=true;b.cooldown=999;announce('SCIENTIST SURRENDERED · CLEAR GUARDS AND APPROACH')}return}
 return bbRCHitPrior(b,dmg,...args)
};
const bbRCBotPrior=updateBot;updateBot=function(b,dt){
 if(bbRCEligible()){
  if(bbRC?.off&&(b.bbRCOffline||bbRCPowerOff(b)))return;
  if(b.bbRCScientist||b.bbRCGuard){
   if(b.hp<=0||b.bbRCSurrender||b.bbRCCaptured)return;
   for(const k of ['flash','cooldown','freeze','dogStun','taserT','dogGrabCD','captureT'])b[k]=Math.max(0,(b[k]||0)-dt);
   b.walk=0;b.moving=false;b.yaw=Math.atan2(player.x-b.x,player.z-b.z);
   if(!b.freeze&&!b.dogStun&&!b.taserT&&!b.captureT&&!b.dogHolding&&!b.cooldown&&dist(b,player)<24&&lineClear(V(b.x,b.y+1.4,b.z),eye()))botFire(b);
   return;
  }
 }return bbRCBotPrior(b,dt)
};
function bbRCLiving(r){return r.guards.filter(b=>b.hp>0)}
function bbRCTarget(r){
 const s=r.scientist,inside=bbRCInsideLab(player,r),dx=player.x-r.site.x,dz=player.z-r.site.z;
 let goal=r.console,p=goal;
 const name='ACCESS MAIN COMPUTER';
 if(Math.abs(dx)>11.65||Math.abs(dz)>11.65)p={x:r.site.x,z:r.site.z+(dz<0?-12:12),y:0};
 else if(inside&&!bbRCInsideLab(goal,r))p={x:r.site.x,z:r.site.z+4.65,y:r.floorY};
 else if(!inside&&bbRCInsideLab(goal,r)){
  if(dz<-5.9&&Math.abs(dx)<5.85)p={x:r.site.x+(dx<0?-6.1:6.1),z:r.site.z-7.0,y:0};
  else if(dz<3.9&&Math.abs(dx)>5.0)p={x:r.site.x+Math.sign(dx)*6.1,z:r.site.z+7.5,y:0};
  else if(dz>3.9&&player.y<r.floorY-.12)p={x:r.site.x,z:r.site.z+5.65,y:r.floorY};
  else if(dz>3.55)p={x:r.site.x,z:r.site.z+2.8,y:r.floorY}
 }
 return{p,name}
}
const bbRCObjectivePrior=objectiveTarget;objectiveTarget=function(...args){const r=bbRC;return bbRCEligible()&&r?.phase==='raid'?bbRCTarget(r):bbRCObjectivePrior(...args)};
const bbRCNavPrior=objectiveNavHUD;objectiveNavHUD=function(...args){
 const v=bbRCNavPrior(...args),r=bbRC;if(bbRCEligible()&&r?.phase==='raid'){$('objectiveNavName').textContent='Computer lab'}return v
};
const bbRCGuidePrior=missionGuide;missionGuide=function(...args){const r=bbRC;if(bbRCEligible()&&r?.phase==='raid'){return ['bb-robot:console','ROBOT CONTROL CENTRE','Reach the main computer inside the lab. Guards are optional; the questions start automatically.']}return bbRCGuidePrior(...args)};
 // Normal assets stay collectible and their usual receipt is preserved even while the lab is active.
const bbRCAssetAwardPrior=awardAsset;awardAsset=function(p){
 const before=!!p.done,n=assetNumber(p),v=bbRCAssetAwardPrior(p);
 if(!before&&p.done&&bbRCEligible()){bbRCFirstCollected=true;bbRCReceipt={number:n};bbRCStartAfter=Math.max(bbRCStartAfter,matchElapsed+5.0)}
 return v
};
const bbRCAdvancePrior=captureAdvanceTick;captureAdvanceTick=function(dt){
 if(!bbRCReceipt||!bbRCEligible()||paused)return bbRCAdvancePrior(dt);
 const n=bbRCReceipt.number;bbRCReceipt=null;capturedAdvance=null;const next=nextOrderedAsset(),target=objectiveTarget();
 const detail=bbRC?.phase==='raid'?'Continue with the Robot Control Centre objective.':next?'Now go to Asset '+assetNumber(next)+' ('+assetContents(next).toLowerCase()+').':target?'Now go to '+target.name+'.':'All assets secured. Continue your mission.';
 showOrderNotice('WELL DONE · ASSET '+n+' SECURED',detail);bbRCStartAfter=Math.max(bbRCStartAfter,matchElapsed+4.9)
};

const bbRCFinishPrior=finishMission;finishMission=function(win,...args){if(win&&bbRCEligible()&&bbRC?.phase==='raid'&&!bbRC.off){bbRC.pendingWin=[win,...args];announce('SECURE THE ROBOT CONTROL CENTRE FIRST');return}return bbRCFinishPrior(win,...args)};
function bbRCCapturePrompt(r){
 if(r.capturePrompt||r.off||!modal.hidden)return false;
 const s=r.scientist;r.capturePrompt=true;s.bbRCSurrender=true;s.bbRCCaptured=true;s.hp=0;s.cooldown=999;
 announce('SCIENTIST CAPTURED · COMPUTER ACCESS GRANTED');refreshMissionGuide();objectiveNavHUD();
 bbRCScreen('SCIENTIST CAPTURED','ROBOT CONTROL CENTRE','All guards are defeated. Dr Circuit has surrendered and unlocked the main computer. Answer the maths and coding questions to shut down the robot network.');
 button('ACCESS COMPUTER · CRACK THE CODE',()=>{if(bbRC!==r||r.off)return;r.capturePrompt=false;bbRCQuiz(r)});
 return true
}
function bbRCRaidTick(r){
 const s=r.scientist;
 if(!bots.includes(s)&&!s.bbRCCaptured)bots.push(s);
 if(s.hp<=0&&!s.bbRCCaptured){s.hp=1;s.bbRCSurrender=true}
 if(bbRCInsideLab(player,r)&&dist(player,r.console)<2.7&&modal.hidden&&!r.off){
  s.bbRCSurrender=true;s.bbRCCaptured=true;s.hp=0;s.cooldown=999;r.capturePrompt=false;
  announce('COMPUTER ACCESS GRANTED · CRACK THE CODE');bbRCQuiz(r);return true
 }return false
}
const bbRCUpdatePrior=updateMission;updateMission=function(dt){
 if(bbRCEligible())bbRCDisable();
 const result=bbRC?.pendingWin&&!bbRC.off?(matchElapsed+=dt,false):bbRCUpdatePrior(dt);
 if(!bbRCEligible()||paused)return result;
 if(bbRC?.blocks){for(const o of bbRC.blocks)if(!arenas[JUNGLE_MAP].blocks.includes(o))arenas[JUNGLE_MAP].blocks.push(o);for(const g of bbRC.gates)if(!fortGates.includes(g))fortGates.push(g)}
 if(!result&&!bbRC&&matchElapsed>=bbRCNextTry&&bbRCReady()){bbRCNextTry=matchElapsed+8;const site=bbRCFind();if(site){bbRCOffer(site);showOrderNotice('NEW ASSET · ROBOT CONTROL CENTRE','Follow the waypoint into the lab. Reach the computer to start the questions. Guards are optional.');return false}}
 const r=bbRC;if(r?.phase==='raid'&&bbRCRaidTick(r))return true;
 bbRCDisable();return r?.pendingWin&&!r.off?false:result
};

const bbRCModelPrior=robotModel;robotModel=function(b,...args){
 if(b.bbRCScientist&&bbRCEligible()){
  if(b.hp<=0)return;
  const a={...b,scale:1,poseHeight:1,posture:null,prone:false,crouched:false,flipAngle:0};
  humanModel(a,{color:'#e9ece5',secondary:'#343d45',body:{fashion:3,build:0},appearance:{skinColor:'#c39979',hair:'#5c5851',hairStyle:2},weapon:'#525b62',weaponKind:'sidearm'},0,!b.bbRCSurrender);
  local(a,0,.52,0,.56,.36,.36,'#e1e7e4');local(a,0,.83,.19,.035,.47,.027,'#b8c3c1');local(a,-.16,1.04,.185,.10,.11,.035,'#aebdc5');
  for(const k of [-1,1]){local(a,k*.092,1.675,.17,.14,.085,.035,'#26313a');local(a,k*.092,1.686,.192,.105,.059,.012,'#91b6ba')}
  local(a,0,1.71,.19,.06,.025,.025,'#26313a');return
 }return bbRCModelPrior(b,...args)
};
function bbRCBuildMesh(r){
 const old=vertices;vertices=[];try{
 const {x,z}=r.site,Y=r.floorY,wood='#986a3d',trim='#62452e',stone='#77776e',metal='#4a555b',lamp=r.off?'#7ae7b1':'#63d8f4';
 const B=(dx,y,dz,w,h,d,c)=>box(x+dx,y,z+dz,w,h,d,c);
 // Collision geometry is also drawn here, except open railings which get individual bars.
 for(const [i,p] of r.parts.entries()){if(wallIsBroken(r.blocks[i])||p.kind==='hqBBRCFence'||p.h===.90&&p.d===.12||p.h===.90&&p.w===.12||p.y===bbRCTowerY&&p.h>=.9&&p.h<=1)continue;B(p.x,p.y,p.z,p.w,p.h,p.d,p.c)}
 // Rough-cut stone foundation and timber planking.
 const stones=['#96938a','#72756e','#85857a','#666961','#a39a86'];
 for(let row=0;row<4;row++)for(let k=0;k<12;k++){
  const dx=-4.76+k*.86+(row%2?.14:0),c=stones[(k+row*3)%stones.length];
  B(dx,.06+row*.28,3.82,.80,.25,.13,c);B(dx,.06+row*.28,-5.83,.80,.25,.13,c);
 }
 for(const side of [-1,1]){
  for(let row=0;row<4;row++)for(let k=0;k<10;k++)B(side*5.24,.06+row*.28,-5.1+k*.91,.13,.25,.86,stones[(k+row*2)%5]);
  for(let j=0;j<10;j++){const yy=Y+.15+j*.33;B(side*5.23,yy,-1,.11,.065,9.64,trim);B(0,yy,-5.88,10.55,.065,.10,trim);B(side*3.28,yy,3.88,3.75,.065,.10,trim)}
  for(const dz of [-5.55,-1.0,3.50])B(side*5.18,Y,dz,.36,3.6,.36,'#60432b');
  B(side*1.35,Y,3.89,.22,2.78,.22,trim);B(side*5.12,Y,3.9,.32,3.6,.34,trim);
  // Golden lodge windows recessed into timber frames.
  for(const dz of [-3.7,.35]){B(side*5.30,Y+1.0,dz,.12,1.45,1.65,trim);B(side*5.37,Y+1.15,dz,.08,1.15,1.35,'#cdb579');B(side*5.44,Y+1.14,dz,.08,1.18,.08,trim);B(side*5.44,Y+1.70,dz,.08,.085,1.37,trim)}
  B(side*3.30,Y+1.02,3.96,1.70,1.55,.12,trim);B(side*3.30,Y+1.17,4.035,1.38,1.22,.07,'#d5b477');B(side*3.30,Y+1.12,4.11,.08,1.31,.06,trim);B(side*3.30,Y+1.73,4.11,1.4,.08,.06,trim);
  // Porch railing, planters and amber lanterns.
  for(let j=0;j<7;j++)B(side*(1.65+j*.55),Y,5.82,.12,.92,.12,trim);
  B(side*3.34,Y+.78,5.82,3.45,.13,.16,wood);B(side*3.34,Y+.25,5.82,3.45,.09,.13,wood);
  for(let j=0;j<5;j++)B(side*5.12,Y,3.7+j*.52,.12,.91,.12,trim);
  B(side*5.12,Y+.78,4.70,.17,.14,2.5,wood);
  B(side*4.3,Y+.03,5.0,1.1,.42,.65,'#765134');B(side*4.3,Y+.41,5.0,.94,.24,.54,'#4b7840');
  B(side*1.48,Y+2.12,4.02,.26,.45,.26,'#4a3b2b');B(side*1.48,Y+2.21,4.16,.18,.25,.12,'#ffcf78');
 }
 B(0,Y+2.73,3.98,2.78,.22,.25,trim);
 // Broad shallow timber roof: progressively stepped dark shingles with an offset stone chimney.
 for(let i=0;i<10;i++){const d=10.8-i*.98,yy=Y+3.78+i*.222;B(0,yy,-1,11.1,.24,d,i%2?'#735337':'#856143');for(const edge of [-1,1]){B(0,yy+.225,-1+edge*(d/2-.12),11.32,.075,.24,'#ae8456');for(let k=0;k<15;k++)B(-5.05+k*.72,yy+.23,-1+edge*(d/2-.25),.045,.025,.34,'#533e2f')}}
 B(0,Y+5.99,-1,11.5,.19,1.1,'#76533a');B(2.8,Y+4.0,-2.3,.82,2.75,.82,stone);for(let n=0;n<8;n++)B(2.8,Y+4.18+n*.30,-2.3,.87,.045,.87,stones[n%5]);B(2.8,Y+6.75,-2.3,1.03,.18,1.03,'#ac957b');
 // Metallic inner shell, raised access floor, ceiling conduits and white lighting panels.
 B(0,Y+.006,-1,9.76,.04,9.05,'#62696d');
 for(let j=0;j<17;j++){const zz=-5.24+j*.52;B(0,Y+.055,zz,5.4,.025,.44,j%2?'#69777b':'#4b5459');for(const side of [-1,1])B(side*2.55,Y+.084,zz,.18,.018,.43,'#d1dcdf')}
 for(const side of [-1,1]){
  B(side*4.885,Y+.05,-1,.08,3.45,9.15,'#b0b6b4');
  B(side*4.80,Y+2.93,-1,.15,.26,9.15,'#e0e4dd');
  for(let i=0;i<4;i++){const zz=1.8-i*1.8,face=side*3.973;
   B(face,Y+.13,zz,.105,2.61,1.31,'#212c34');
   for(let k=0;k<8;k++){const yy=Y+.30+k*.29;B(face-side*.065,yy,zz,.08,.15,1.08,'#46565e');
    for(let h=0;h<3;h++)B(face-side*.12,yy+.04,zz-.38+h*.27,.035,.065,.18,r.off?'#497465':['#56c6ec','#73d47e','#e1ac56','#d67468'][(i+k+h)%4]);}
   B(face-side*.04,Y+2.55,zz,.10,.14,1.13,'#7f939b');
  }
  // Upper wall screens with original data-display patterns.
  for(let i=0;i<4;i++){const zz=2.58-i*2.12;B(side*4.62,Y+2.95,zz,.23,.45,1.58,'#25333d');B(side*4.49,Y+3.01,zz,.04,.32,1.34,'#152d39');for(let k=0;k<5;k++)B(side*4.45,Y+3.04,zz-.51+k*.23,.025,.08+((k+i)%3)*.055,.12,lamp)}
 }
 B(0,Y+.09,-5.52,9.54,3.35,.08,'#c1c8c7');
 // Main computer terminal and big status screens; no obstruction to the interaction point.
 for(let i=0;i<3;i++){const dx=-1.26+i*1.26;B(dx,Y+1.12,-4.43,1.13,.80,.20,'#232e38');B(dx,Y+1.22,-4.31,.95,.58,.05,'#173340');for(let k=0;k<5;k++)B(dx-.35+k*.17,Y+1.29,-4.275,.10,.06+(k%3)*.085,.026,lamp);B(dx,Y+1.75,-4.19,.88,.11,.06,'#d3e0dc');}
 B(0,Y+2.05,-5.43,4.65,1.12,.14,'#25343e');B(0,Y+2.20,-5.33,4.32,.82,.05,'#153c49');
 for(let i=0;i<12;i++){B(-1.96+i*.35,Y+2.28,-5.29,.24,.14+(i*7%5)*.105,.025,lamp);B(-1.96+i*.35,Y+2.86,-5.29,.21,.045,.025,'#d7e4dc')}
 for(const side of [-1,1])for(let j=0;j<4;j++)B(side*(.84+j*.24),Y+1.13,-4.09,.12,.025,.22,'#96a5ac');
 for(let i=0;i<5;i++){const zz=2.65-i*1.76;B(0,Y+3.40,zz,2.25,.13,.73,'#54646c');B(0,Y+3.385,zz,1.78,.065,.51,'#f0f5ed');for(const side of [-1,1]){B(side*2.78,Y+3.41,zz,2.05,.10,1.28,'#8a9599');for(let k=0;k<5;k++)B(side*2.78,Y+3.39,zz-.48+k*.24,1.88,.04,.10,'#49575e')}}
 for(const side of [-1,1])B(side*1.48,Y+3.32,-1,.18,.22,9.20,'#404b53');
 // Gate path marker, metal perimeter railings on stone/wood posts.
 for(let i=0;i<9;i++)B(0,.025,11-i*.40,2.90,.035,.32,'#a29a81');
 for(const side of [-1,1]){
  for(let j=0;j<=48;j++)B(side*12,0,-12+j*.50,.09,2.25,.09,metal);
  for(const y of [.24,1.16,2.16])B(side*12,y,0,.12,.095,24,metal);
  for(const end of [-1,1]){
   for(let j=0;j<=19;j++)B(side*(2.65+j*.49),0,end*12,.09,2.25,.09,metal);
   for(const y of [.24,1.16,2.16])B(side*7.25,y,end*12,9.5,.095,.12,metal);
   B(side*2.5,0,end*12,.31,2.50,.31,'#777f7b');B(side*2.5,2.50,end*12,.43,.15,.43,'#a5a99d');
  }
  for(let j=0;j<7;j++)B(side*12,0,-12+j*4,.24,2.43,.24,'#59615f');
  const tx=side*8.7,tz=-3.4;
  // Lookout tower balustrades and step-side handrails, with a clear stair entrance.
  if(!r.bb70BrokenTowers?.has(side))for(let j=0;j<7;j++){B(tx-1.51,bbRCTowerY,tz-1.5+j*.50,.10,1,.10,metal);B(tx+1.51,bbRCTowerY,tz-1.5+j*.50,.10,1,.10,metal);B(tx-1.5+j*.50,bbRCTowerY,tz-1.5,.10,1,.10,metal)}
  for(const l of [-1,1]){if(!r.bb70BrokenTowers?.has(side)){B(tx+l*1.51,bbRCTowerY+.91,tz,.15,.12,3.14,metal);B(tx+l*1.18,bbRCTowerY+.91,tz+1.52,.67,.12,.15,metal)}for(let k=0;k<16;k+=2)B(tx+l*.86,(k+1)*.18,4.17-k*.393,.11,.84,.11,'#725a3e')}
  if(!r.bb70BrokenTowers?.has(side))B(tx,bbRCTowerY+.91,tz-1.5,3.14,.12,.15,metal);
  for(let i=0;i<4;i++)B(tx,bbRCTowerY+2.54+i*.09,tz,3.65-i*.42,.12,3.65-i*.42,'#6e583f')
 }
 const mark=r.off?'#6ae4a1':'#f5ce58';B(0,.071,10,2.6,.045,2,mark);B(0,.12,10,2.26,.025,1.62,'#686447');
 // Small exterior identification panel and status light.
 B(0,Y+2.8,4.02,2.25,.35,.12,'#293d38');for(let i=0;i<7;i++)B(-.79+i*.26,Y+2.89,4.11,.16,.11,.04,mark);
 return new Float32Array(vertices)
 }finally{vertices=old}
}
const bbRCDynamicPrior=dynamicGeometry;dynamicGeometry=function(...args){
 const base=bbRCDynamicPrior(...args),r=bbRC;if(!bbRCEligible()||!r?.parts||dist(player,r.site)>100||insertionActive()||extractionMovie())return base;
 const damageCount=r.blocks.reduce((n,b)=>n+Number(wallIsBroken(b)),0);if(!r.mesh||r.meshOff!==r.off||r.bb74DamageCount!==damageCount){r.mesh=bbRCBuildMesh(r);r.meshOff=r.off;r.bb74DamageCount=damageCount}
 const old=vertices;vertices=[];try{
  if(r.scientist?.bbRCCaptured){const s=r.scientist;humanModel({...s,hp:1,bbRCSurrender:true,scale:1,poseHeight:1,posture:'kneel',crouched:true}, {color:'#e9ece5',secondary:'#343d45',body:{fashion:3,build:0},appearance:{skinColor:'#c39979',hair:'#5c5851',hairStyle:2}},0,false)}
  const out=new Float32Array(base.length+r.mesh.length+vertices.length);out.set(base);out.set(r.mesh,base.length);out.set(vertices,base.length+r.mesh.length);return out
 }finally{vertices=old}
};
window.addEventListener('keydown',e=>{if(!bbRCModal||modal.hidden)return;if(e.code==='Digit1'||e.code==='Digit2'||e.code==='Digit3'||e.code==='Enter'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)options.querySelectorAll('button')[e.code==='Digit3'?2:e.code==='Digit2'?1:0]?.click()}},true);


// V36 — 30-second focus reward: deploy a permanent heavy support operative.
const bbHeavyId='atlas_heavy',bbHeavyKey='bbAtlasHeavyReward:v1';
const bbHeavyProfile={id:bbHeavyId,name:'Atlas',role:'Heavy support operator',background:'Fictional jungle support operative',skill:'Unlocked by the 30-second meditation in the Robot Control Centre. Two shoulder rockets per mission and rapid minigun support.',fee:0,wage:0,hp:240,damage:96,rate:.34,speed:5.3,range:29,color:'#263b42',skin:'#a88365',hair:'#2c2824',hairStyle:3,build:1,height:4};
OPERATOR_PROFILES.push(bbHeavyProfile);
let bbHeavyPending=false,bbHeavySite=null;
const bbHeavyAllowedPrior=operatorAllowed;
operatorAllowed=function(p){return p?.id===bbHeavyId?!!operatorRoster[bbHeavyId]:bbHeavyAllowedPrior(p)};
function bbHeavyKit(){return cleanOperatorKit({armour:'heavy',weapon:'rotary',ownedArmour:['heavy'],ownedWeapons:['rotary']})}
function bbHeavyRestore(){
 if(operatorRoster[bbHeavyId])return;
 try{
  const earned=JSON.parse(gameStorage.getItem(bbHeavyKey)||'null');
  const saved=JSON.parse(gameStorage.getItem(storeKey)||'null'),original=saved?.operatorRoster?.[bbHeavyId];
  if(!original&&earned?.unlocked!==true)return;
  const row=original||earned;
  operatorRoster[bbHeavyId]={xp:clamp(Number(row.xp)||0,0,900),missions:Math.max(0,Number(row.missions)||0),wins:Math.max(0,Number(row.wins)||0),kit:bbHeavyKit()};
  if((saved?.operatorActive?.includes(bbHeavyId)||earned?.selected)&&!operatorActive.includes(bbHeavyId)&&operatorActive.length<3)operatorActive.push(bbHeavyId);
 }catch{}
}
bbHeavyRestore();
const bbHeavyPickPrior=operatorPicks;
operatorPicks=function(...args){bbHeavyRestore();return bbHeavyPickPrior(...args)};
const bbHeavySavePrior=save;
save=function(...args){
 const r=operatorRoster[bbHeavyId];
 if(r)try{gameStorage.setItem(bbHeavyKey,JSON.stringify({unlocked:true,xp:r.xp||0,missions:r.missions||0,wins:r.wins||0,selected:operatorActive.includes(bbHeavyId)}))}catch{}
 return bbHeavySavePrior(...args)
};
function bbHeavyConfigure(a){if(!a)return null;Object.assign(a,{scale:1.3,kit:bbHeavyKit(),specialUses:{},labRockets:2,labRocketPose:0,hp:7,maxHp:7,vehicleMounted:false,bbHeavy:true});return a}
const bbHeavySpawnPrior=operatorSpawn;
operatorSpawn=function(p,i,n){const a=bbHeavySpawnPrior(p,i,n);return p?.id===bbHeavyId?bbHeavyConfigure(a):a};
const bbHeavyRatePrior=operatorRate;
operatorRate=function(p,lvl){return p?.id===bbHeavyId?.32:bbHeavyRatePrior(p,lvl)};
function bbHeavyDeploy(){
 if(!bbHeavyPending||mode!=='play'||map!==JUNGLE_MAP||finishResult)return false;
 // Only one reward operative at a time. A repeat meditation rearms the existing Atlas.
 const existing=academySquad.find(a=>a.operator===bbHeavyId);
 if(existing){
  if(existing.withdrawn){existing.withdrawn=false;existing.lastStand=null;existing.dead=false;existing.goal=null;existing.path=[]}
  existing.hp=existing.maxHp;existing.labRockets=2;existing.cooldown=.2;bbHeavyPending=false;return true
 }
 const a=operatorSpawn(bbHeavyProfile,academySquad.length,academySquad.length+1);if(!a)return false;
 const site=bbHeavySite||player,spots=[];
 for(const r of [5,7,9,11])for(let i=0;i<12;i++){const angle=i*Math.PI/6;spots.push({x:site.x+Math.sin(angle)*r,z:site.z+Math.cos(angle)*r})}
 const safe=spots.map(p=>({...p,y:Math.max(bridgeSupport(p.x,p.z),floorAt(p.x,p.z,player.y+.2,.35))})).find(p=>Math.abs(p.y-player.y)<1.1&&!inRiver(p.x,p.z)&&!blocked(p.x,p.z,p.y,.67,3.5)&&academySquad.every(o=>dist(o,p)>1.5)&&bots.every(b=>b.hp<=0||dist(b,p)>2));
 if(safe)Object.assign(a,safe,{safePose:{...safe}});
 else if(blocked(a.x,a.z,a.y,.67,3.5))return false;
 a.id=Math.max(799,...academySquad.map(o=>Number(o.id)||799))+1;
 a.bbLeadProtected=false;a.bridgeSurvivor=false;a.storyLoan=false;
 academySquad.push(a);bbHeavyPending=false;bbHeavySite=null;squadLeadCache=null;
 announce('ATLAS JOINED YOUR SQUAD · MINIGUN + 2 SHOULDER ROCKETS');
 return true
}
function bbHeavyEarn(r){
 bbHeavyRestore();
 if(!operatorRoster[bbHeavyId])operatorRoster[bbHeavyId]={xp:0,missions:0,wins:0,kit:bbHeavyKit()};
 if(!operatorActive.includes(bbHeavyId)&&operatorActive.length<3)operatorActive.push(bbHeavyId);
 bbHeavyPending=true;bbHeavySite=r.site;const deployed=bbHeavyDeploy();
 save();
 r.heavyReward=deployed?'ATLAS HAS JOINED YOUR SQUAD · MINIGUN + 2 SHOULDER ROCKETS':'ATLAS UNLOCKED · WILL JOIN WHEN THERE IS ROOM';
}
const bbHeavyMissionPrior=updateMission;
updateMission=function(dt){const result=bbHeavyMissionPrior(dt);if(!paused&&bbHeavyPending)bbHeavyDeploy();return result};
const bbHeavyResetPrior=resetWorld;
resetWorld=function(...args){bbHeavyPending=false;bbHeavySite=null;return bbHeavyResetPrior(...args)};
const bbHeavyModelPrior=operatorHeroModel;
operatorHeroModel=function(a,...args){
 if(a.operator!==bbHeavyId)return bbHeavyModelPrior(a,...args);
 // Physically 30% larger than a regular actor; tall 210 cm base and enlarged visual rig make him slightly taller than the largest hunter.
 const pose={...a,scale:1.53,poseHeight:1},outfit=operatorOutfit(pose);outfit.body={...outfit.body,build:1,height:4,fashion:1};outfit.weaponKind='minigun';outfit.color='#252e33';outfit.secondary='#515f62';
 humanModel(pose,outfit,a.walk||0,true);
 const ht=210/180,drop=a.crouched?stanceDrop(a.posture||'kneel')*ht*pose.scale:0;
 const gear={...pose,y:pose.y-drop,gaitPose:null,flipAngle:0,rollT:0,poseHeight:1};
 // Armoured mount, permanent launcher tube, forward aperture, rear end cap and shoulder straps.
 local(gear,-.34,1.17*ht,-.04,.36,.24*ht,.45,'#343f45');
 local(gear,-.44,1.36*ht,-.02,.27,.24,.80,'#35474a');
 local(gear,-.44,1.38*ht,.38,.30,.28,.15,'#6b7976');
 local(gear,-.44,1.425*ht,.47,.17,.16,.025,'#161e21');
 local(gear,-.44,1.38*ht,-.42,.30,.28,.10,'#495a5d');
 local(gear,-.44,1.43*ht,.05,.30,.08,.14,'#9aa99f');
 local(gear,-.25,1.05*ht,.15,.10,.32,.10,'#8b9a91');
 if(a.labRocketPose>matchElapsed)local(gear,-.44,1.41*ht,.61,.19,.20,.22,'#ffc270')
};
const bbHeavyRocketPrior=fireLabRocket;
fireLabRocket=function(a,from,q){
 if(a.operator!==bbHeavyId)return bbHeavyRocketPrior(a,from,q);
 if(!(a.labRockets>0))return false;
 const sy=Math.sin(a.yaw),cy=Math.cos(a.yaw),origin=V(a.x-.44*1.53*cy+.58*1.53*sy,a.y+1.48*(210/180)*1.53-(a.crouched?stanceDrop(a.posture||'kneel')*(210/180)*1.53:0),a.z+.44*1.53*sy+.58*1.53*cy);
 const delta=sub(q,origin),l=len(delta);if(l<=5||l>=45||!lineClear(origin,q)||dist(q,player)<4)return false;
 const v=unit(delta);if(bodyRay(origin,v,player,l,true)<l-.04)return false;
 a.labRockets--;a.labRocketPose=matchElapsed+.7;a.cooldown=1.1;a.gunFlash=.22;
 shots.push({p:add(origin,mul(v,.12)),d:v,v:29,life:Math.min(1.7,l/29+.12),damage:130,color:'#ffb16d',source:'lab-rocket',labRocket:true});
 sound(125,'sawtooth',.16,.045);return true
};


// V37 — one rebound per sustained vehicle collision, with stationary steering and escape.
const bbCarActors37=bbCarActors;
bbCarActors=function(){return bbCarActors37().filter(a=>a&&!a.destroyed)};
function bbCarSyncPose(a,h){a.y=h+.025;Object.assign(player,{x:a.x,z:a.z,y:h,yaw:a.yaw,vy:0});jumpRequest=false}
function bbCarContactDirection(a,r,mz){
 const sign=Math.sign(r.speed)||Math.sign(mz)||1;
 return{dx:Math.sin(a.yaw)*sign,dz:Math.cos(a.yaw)*sign}
}
function bbCarImpact37(a,r,hit,sign){
 // Contact remains latched through a held accelerator; a new deliberate input or clear escape rearms it.
 const old=r.bbContact;
 const bounced=bbCarRebound(a,r,hit);
 if(!bounced){r.speed=0;return false}
 r.bbContact={dx:hit.dx,dz:hit.dz,sign:sign||1,x:a.x,z:a.z,neutral:0,travel:0};
 if(old){r.bbContact.neutral=old.neutral||0}
 return true
}
function bbCarResolveOverlap37(a,r,mz){
 const current=bbCarObstacleHeight(a,a.x,a.z,a.yaw,true);
 if(current!==null)return current;
 if(!r.bbContact){
  const hit=bbCarContactDirection(a,r,mz);bbCarImpact37(a,r,hit,Math.sign(r.speed)||Math.sign(mz)||1);
  return bbCarObstacleHeight(a,a.x,a.z,a.yaw,false);
 }
 // A target may move into the vehicle after the initial impact (traffic, another pushed car).
 // Recover silently, preserving controls and the same contact latch rather than replaying the bounce.
 const old=r.bbContact;
 let spot=null;
 if(a.bbDriveSafe){const p=a.bbDriveSafe,h=bbCarObstacleHeight(a,p.x,p.z,a.yaw,false);if(h!==null)spot={x:p.x,z:p.z,y:h}}
 for(const n of [1,1.5,2,2.5,3,4,6,8,10]){if(spot)break;for(let i=0;i<16;i++){
  const t=Math.atan2(-old.dx,-old.dz)+i*Math.PI/8,x=a.x+Math.sin(t)*n,z=a.z+Math.cos(t)*n,h=bbCarObstacleHeight(a,x,z,a.yaw,false);
  if(h!==null){spot={x,z,y:h};break}
 }}
 if(spot){a.x=spot.x;a.z=spot.z;bbCarSyncPose(a,spot.y);a.bbDriveSafe={x:a.x,z:a.z};old.x=a.x;old.z=a.z;old.travel=0;r.speed=0;return spot.y}
 r.speed=0;return null
}
// V40: a collision ends at a clear position and a clear departure heading, not pointing back into the obstacle.
function bbCarEscape40(a,r,hit,sign,quiet=false){
 const ox=a.x,oz=a.z,oldYaw=a.yaw,back=Math.atan2(-hit.dx,-hit.dz),dir=sign||1;
 const angles=[0,.38,-.38,.78,-.78,1.18,-1.18,Math.PI/2,-Math.PI/2,2.35,-2.35,Math.PI];
 let best=null,fallback=null;
 const test=(x,z,away,distBack)=>{
  for(const off of angles){
   const heading=away+off,yaw=heading+(dir<0?Math.PI:0);
   const h=bbCarObstacleHeight(a,x,z,yaw,false);if(h===null)continue;
   const dx=Math.sin(heading),dz=Math.cos(heading);
   if(!fallback)fallback={x,z,y:h,yaw,heading};
   if(![.55,1.1,1.8,2.6].every(n=>bbCarObstacleHeight(a,x+dx*n,z+dz*n,yaw,false)!==null))continue;
   best={x,z,y:h,yaw,heading};return true
  }return false
 };
 // Always prefer the requested two metre rebound, straight back first.
 outer:for(const n of [2,2.4,3,4,5,6,8,10,13])for(const t of angles){const away=back+t;if(test(ox+Math.sin(away)*n,oz+Math.cos(away)*n,away,n))break outer}
 if(!best&&a.bbDriveSafe){const p=a.bbDriveSafe;test(p.x,p.z,back,0)}
 if(!best&&!fallback){const p=map===bbGresMap?bbGresStart:CITY_START;outer:for(let n=0;n<=24;n+=2)for(let k=0;k<16;k++){const t=k*Math.PI/8;if(test(p.x+Math.sin(t)*n,p.z+Math.cos(t)*n,back,n))break outer}}
 const spot=best||fallback;if(!spot){r.speed=0;return false}
 a.x=spot.x;a.z=spot.z;a.yaw=spot.yaw;bbCarSyncPose(a,spot.y);
 a.bbDriveSafe={x:a.x,z:a.z,yaw:a.yaw};r.speed=0;r.bbContact={cooldown:.32,travel:0,sign:dir};
 if(!quiet){shake=Math.max(shake,.15);sound(82,'triangle',.17,.05)}
 return true
}
function bbCarDrive37(dt,mx,mz){
 if(!bbCarDriveWorld()||!cityRide||cityRide.stage!=='drive'||cityRide.car.destroyed||finishResult)return bbCarRidePrior(dt,mx,mz);
 cityRideLock=Math.max(0,cityRideLock-dt);
 const r=cityRide,a=r.car,sign=Math.abs(mz)>.07?Math.sign(mz):0,oldSpeed=r.speed||0;
 // The vehicle owns its pose. A stale on-foot position cannot throw the driver out or restart entry.
 if(dist(player,a)>5)bbCarSyncPose(a,bbCarGround(a.x,a.z));
 if(r.bbContact)r.bbContact.cooldown=Math.max(0,(r.bbContact.cooldown||0)-dt);
 let height=bbCarObstacleHeight(a,a.x,a.z,a.yaw,false);
 if(height===null){
  const q=bbCarContactDirection(a,r,mz);if(!bbCarEscape40(a,r,q,sign||Math.sign(oldSpeed)||1,!!r.bbContact)){jumpRequest=false;return true}
  height=bbCarObstacleHeight(a,a.x,a.z,a.yaw,false);if(height===null)return true
 }
 const start={x:a.x,z:a.z,y:a.y};
 if(r.bbContact&&sign&&sign!==r.bbContact.sign)r.bbContact=null;
 const steering=sign||Math.sign(r.speed)||1,turn=mx*dt*2.30*(steering<0?-1:1);
 // Allow rotation at rest and through a safe partial turn rather than freezing the steering.
 if(Math.abs(turn)>.0001){
  let rotated=false;
  for(const fraction of [1,.5,.25,.10]){const yaw=a.yaw+turn*fraction,h=bbCarObstacleHeight(a,a.x,a.z,yaw,false);if(h!==null){a.yaw=yaw;player.yaw=a.yaw;height=h;rotated=true;break}}
  // In tight parking spaces permit a short, collision-checked reposition to make room to turn.
  if(!rotated){const yaw=a.yaw+turn;outer:for(const n of [.12,.25,.45,.65])for(const off of [Math.PI,-Math.PI/2,Math.PI/2,0]){const t=a.yaw+off,x=a.x+Math.sin(t)*n,z=a.z+Math.cos(t)*n,h=bbCarObstacleHeight(a,x,z,yaw,false);if(h!==null&&bbCarObstacleHeight(a,x,z,a.yaw,false)!==null){a.x=x;a.z=z;a.yaw=yaw;height=h;break outer}}}
 }
 const throttle=r.bbContact?.cooldown>0?0:mz,target=throttle>=0?throttle*20:throttle*7,rate=Math.abs(throttle)<.05?20:12;
 r.speed+=clamp(target-r.speed,-rate*dt,rate*dt);
 const distance=r.speed*dt,steps=Math.max(1,Math.ceil(Math.abs(distance)/.22));let impact=null;
 for(let n=0;n<steps;n++){
  if(Math.abs(distance)<.00001)break;
  const dx=Math.sin(a.yaw)*distance/steps,dz=Math.cos(a.yaw)*distance/steps,x=a.x+dx,z=a.z+dz;
  const h=bbCarObstacleHeight(a,x,z,a.yaw,true);
  if(h===null){const l=Math.hypot(dx,dz);impact={dx:dx/l,dz:dz/l};break}
  a.x=x;a.z=z;height=h;
  if(r.bbContact)r.bbContact.travel+=Math.hypot(dx,dz)
 }
 bbCarSyncPose(a,height);bbCarImpactActors(a,start,Math.max(Math.abs(oldSpeed),Math.abs(r.speed)));a.bbDriveSafe={x:a.x,z:a.z,yaw:a.yaw};
 if(r.bbContact&&r.bbContact.travel>=3.5)r.bbContact=null;
 if(impact){
  const moveSign=Math.sign(r.speed)||sign||1;
  // A follow-up contact during the same escape is resolved silently, never a bounce loop.
  bbCarEscape40(a,r,impact,moveSign,!!r.bbContact);
 }
 if(!impact&&Math.abs(r.speed)<.02)r.speed=0;
 return true
}
cityCarMove=bbCarDrive37;


// V38 — walk-in fictional village homes and final cricket-club mayor rescue.
const bbHomeResidents=[];
// V40 village façades: original door and window variants, tiled roofs, and dormer bungalows.
const bbHouseDoorStyles=[
 {c:'#986a43',trim:'#62472f',accent:'#cba16a',mode:0},
 {c:'#49392f',trim:'#302b28',accent:'#806855',mode:1},
 {c:'#e3dbca',trim:'#c5baa5',accent:'#f2eadc',mode:2},
 {c:'#536b5f',trim:'#344c43',accent:'#91a49a',mode:3},
 {c:'#813f38',trim:'#5c302c',accent:'#af6659',mode:4},
 {c:'#354553',trim:'#243640',accent:'#85939a',mode:5},
 {c:'#b18b56',trim:'#846039',accent:'#d1b181',mode:6},
 {c:'#5e483a',trim:'#403129',accent:'#aa9173',mode:7}
];
function bbHomeDoorSetup(h){
 const d=h.bbDoor;d.angle=0;d.open=false;d.style=bbHouseDoorStyles[h.seed%bbHouseDoorStyles.length];
 d.block=bbGresCollider(d.x,d.z,1.51,2.24,.14,0,'gresHomeDoor')
}
bbGresDamageKinds.add('gresHomeDoor');
function bbHomeDoorBlock(d,wantClosed){
 const ix=bbGresBlocks.indexOf(d.block);
 if(wantClosed&&ix<0){bbGresBlocks.push(d.block);return true}
 if(!wantClosed&&ix>=0){bbGresBlocks.splice(ix,1);return true}return false
}
function bbHomeDoorTick(dt){
 if(!bbGresActive())return;let changed=false;const operators=activeOperators();
 for(const h of bbGresHouses){const d=h.bbDoor,broken=wallIsBroken(d.block),near=Math.abs(player.x-d.x)<1.9&&Math.abs(player.z-d.z)<2.7&&Math.abs(player.y)<2.25&&!cityRide&&!vehicleOn;
  const hold=d.open&&Math.abs(player.x-d.x)<2.35&&Math.abs(player.z-d.z)<3.4&&!cityRide&&!vehicleOn;
  const npcNear=bots.some(b=>b.hp>0&&Math.abs(b.x-d.x)<.9&&Math.abs(b.z-d.z)<1.65);
  const companionNear=operators.some(b=>b.hp>0&&Math.abs(b.x-d.x)<1.0&&Math.abs(b.z-d.z)<1.8);
  const want=near||hold||npcNear||companionNear;
  if(want&&!d.open){d.open=true;if(!broken)changed=bbHomeDoorBlock(d,false)||changed;if(near&&dist(player,d)<2.2)sound(190,'triangle',.11,.023)}
  if(!want)d.open=false;
  const target=d.open?Math.PI*.5:0;d.angle+=Math.sign(target-d.angle)*Math.min(Math.abs(target-d.angle),dt*6.5);
  if(!broken&&!d.open&&d.angle<.04)changed=bbHomeDoorBlock(d,true)||changed;
  if(broken)changed=bbHomeDoorBlock(d,false)||changed
 }
 if(changed)bbGresCarInvalidate()
}
function bbHomeDoorReset(){
 let changed=false;for(const h of bbGresHouses){const d=h.bbDoor;d.angle=0;d.open=false;changed=bbHomeDoorBlock(d,true)||changed}if(changed)bbGresCarInvalidate()
}
function bbHomeDoorMesh(h){
 const d=h.bbDoor;if(wallIsBroken(d.block))return;
 const angle=d.sg*d.angle,ca=Math.cos(angle),sa=Math.sin(angle),hx=d.x-.755,hz=d.z,style=d.style;
 const B=(u,y,n,w,hh,dep,c)=>box(hx+u*ca+n*sa,y,hz-u*sa+n*ca,w,hh,dep,c,angle);
 B(.755,.015,0,1.51,2.22,.125,style.c);
 // Distinct wooden / painted / ironwork styles; modelled stiles, panels and glazing on both faces.
 for(const face of [-1,1]){
  const n=face*.075,F=(u,y,w,hh,c,dep=.035)=>B(u,y,n,w,hh,dep,c);
  for(const u of [.105,1.405])F(u,.045,.13,2.14,style.trim);
  F(.755,.045,1.3,.12,style.trim);F(.755,2.08,1.30,.12,style.trim);
  const m=style.mode;
  if(m===0||m===4||m===7){
   for(const y of [.19,1.10])for(const u of [.44,1.07]){
    F(u,y,.48,.80,style.trim);F(u,y+.073,.35,.66,style.accent);F(u,y+.12,.28,.56,style.c)
   }
   if(m===7)for(const y of [.35,.68,1.32,1.65])F(.755,y,1.15,.045,style.accent);
  }else if(m===1||m===2||m===5){
   const glass=m===2?'#b5cfcb':m===5?'#355363':'#45636b';
   F(.755,1.13,1.07,.83,style.trim);F(.755,1.20,.91,.67,glass);
   for(const u of [.46,.755,1.05])F(u,1.19,.045,.68,style.accent);
   F(.755,1.52,.94,.045,style.accent);
   for(const u of [.47,.86]){F(u+.09,1.61,.09,.08,'#c5dddb',.041);F(u+.18,1.53,.07,.07,'#86a6a7',.041)}
   for(const u of [.46,1.04]){F(u,.22,.47,.77,style.trim);F(u,.29,.35,.63,style.c)}
  }else if(m===3||m===6){
   F(.755,1.13,.98,.79,style.trim);F(.755,1.21,.82,.63,'#73949e');
   for(const u of [.52,.75,.98])F(u,1.20,.05,.66,style.accent);
   F(.755,1.52,.85,.055,style.accent);
   for(let k=0;k<5;k++)F(.27+k*.24,.18,.028,.88,style.trim);
   F(.755,.97,1.20,.09,style.accent)
  }
  F(1.30,.99,.11,.21,'#3e413d',.047);B(1.26,1.065,face*.13,.17,.055,.10,m===5?'#bec7c5':'#d1ac59');
  F(.755,.77,.27,.065,m%2?'#b8b9aa':'#a48957',.045)
 }
 for(const y of [.22,1.84])B(.045,y,0,.095,.16,.19,'#41494b');
}
function bbHomeWindow(h,X,yy,front,style,ww=1.26,hh=1.0){
 const sg=h.face===0?1:-1,frame=['#e1ded3','#654936','#d9c2a1','#43584f','#c5b2a0','#66747c'][style%6],pane=['#698d9a','#52747c','#8a9ca0','#627f86','#73949d','#607987'][style%6],trim=['#b9b6a7','#8d6543','#b38d57','#758c6d','#8d4e39','#d4d4c7'][style%6];
 const B=(x,y,w,he,depth,c,n=.10)=>box(x,y,front+sg*n,w,he,depth,c);
 const wide=style===5?ww*1.18:ww;
 B(X,yy,wide+.17,hh+.14,.16,trim,.025);B(X,yy+.07,wide,hh,.14,frame,.09);B(X,yy+.14,wide-.15,hh-.15,.07,pane,.18);
 for(const x of [X-wide*.45,X+wide*.45])B(x,yy+.12,.07,hh-.11,.055,frame,.235);
 B(X,yy+.12,wide-.10,.07,.055,frame,.235);B(X,yy+hh-.02,wide-.10,.07,.055,frame,.235);
 if(style!==2)B(X,yy+.13,.06,hh-.14,.055,frame,.24);
 B(X,yy+(style===1?.67:.49)*hh,wide-.13,.055,.055,frame,.24);
 if(style===5){for(const side of [-1,1])B(X+side*wide*.28,yy+.14,.045,hh-.16,.06,frame,.24)}
 for(const side of [-1,1]){B(X+side*wide*.27,yy+hh*.70,.10,.10,.022,'#c3dadd',.238);B(X+side*wide*.27+.085,yy+hh*.62,.07,.07,.021,'#94b2b9',.238)}
 B(X,yy-.09,wide+.26,.11,.34,trim,.12);
 if(style===1||style===3){for(const side of [-1,1]){B(X+side*(wide*.5+.18),yy+.07,.32,hh,.10,style===1?'#745339':'#4a7461',.15);for(let k=0;k<6;k++)B(X+side*(wide*.5+.18),yy+.13+k*hh*.14,.29,.025,.045,frame,.22)}}
 if(style===2||style===4){B(X,yy+hh+.10,wide+.38,.17,.30,trim,.11);for(const side of [-1,1])B(X+side*(wide/2+.05),yy+hh-.13,.10,.25,.25,trim,.105)}
 if(yy<2&&(style===1||style===3||style===4)){B(X,yy-.31,wide+.10,.22,.37,'#806143',.19);for(let k=0;k<5;k++){const u=X-wide*.43+k*wide*.215;B(u,yy-.08,.25,.20+(k%3)*.09,.25,['#537842','#779957','#8d494a'][k%3],.23)}}
}
function bbHomeRoof(h,col,body){
 const {x,z,w,d}=h,y=h.h,sg=h.face===0?1:-1,rh=Math.min(1.65,d*.25),half=d/2+.24,wide=w+.42;
 // Ridge runs along the street-facing side, with shingle rows descending towards front/back.
 const palette=['#414c53','#62544b','#575d5e','#414951','#78594e'],base=palette[h.seed%palette.length],dark=['#344047','#4e403a','#454b4c','#343d42','#63493f'][h.seed%5],light=['#59656a','#77675a','#707575','#596269','#946c5c'][h.seed%5];
 for(const side of [-1,1]){
  const pt=(xx,u,offset=0)=>V(x+xx,y+rh*(1-u)+offset,z+side*half*u);
  cityFaceQuad(pt(-wide/2,0),pt(wide/2,0),pt(wide/2,1),pt(-wide/2,1),base);
  const rows=8,cols=Math.ceil(wide/.59);
  for(let row=0;row<rows;row++){
   const a=row/rows,b=(row+1)/rows;
   for(let k=0;k<cols+(row%2);k++){
    const l=Math.max(-wide/2,-wide/2+(k-(row%2)*.5)*wide/cols+.018),r=Math.min(wide/2,-wide/2+(k+1-(row%2)*.5)*wide/cols-.018);if(r<=l)continue;
    const tint=(k+row*3+h.seed)%7===0?light:(k*3+row+h.seed)%5===0?dark:base;
    cityFaceQuad(pt(l,a+.012,.036),pt(r,a+.012,.036),pt(r,b-.012,.042),pt(l,b-.012,.042),tint);
    cityFaceQuad(pt(l,b-.028,.052),pt(r,b-.028,.052),pt(r,b-.010,.053),pt(l,b-.010,.053),dark);
   }
  }
  box(x,y-.025,z+side*half,wide+.10,.14,.15,'#4b514e');
 }
 for(const side of [-1,1]){const X=x+side*w/2;triangle(V(X,y,z-half),V(X,y+rh,z),V(X,y,z+half),rgb(body))}
 for(let i=0;i<Math.ceil(wide/.52);i++)box(x-wide/2+.25+i*.52,y+rh-.025,z,.50,.13,.33,dark);
 box(x+w*.32,y+rh*.45,z-.53,.47,1.05,.52,'#946f54');box(x+w*.32,y+rh*.45+1.02,z-.53,.62,.10,.63,'#4a4640');
 if(h.bbDormer){
  const dw=w*.59,dp=d*.30,dz=z+sg*(half*.48),bottom=y+rh*.42,top=y+rh+1.03,front=dz+sg*dp/2;
  box(x,bottom,dz,dw,top-bottom,dp,'#cfcec3');
  for(let i=0;i<7;i++)box(x,bottom+.11+i*(top-bottom-.20)/7,front+sg*.035,dw,.036,.075,'#9da6a3');
  box(x,top,dz,dw+.34,.19,dp+.38,dark);
  box(x,top-.04,front+sg*.12,dw+.42,.11,.15,'#7d8580');
  for(const k of [-1,1]){
   const X=x+k*dw*.24,ww=dw*.40,yy=bottom+.28,hh=top-bottom-.51;
   bbHomeWindow(h,X,yy,front,5,ww,hh)
  }
 }
}
function bbHomeExpand42(h){
 const oldW=h.w,oldD=h.d,oldH=h.h,roof=bbGresBlocks.find(b=>b[6]==='gresRoof'&&b[0]===h.x&&b[1]===h.z),own=new Set([...h.sides,...h.gardens,roof]);
 const overlap=(b,w,d)=>Math.abs(b[0]-h.x)<(b[2]+w)/2+.20&&Math.abs(b[1]-h.z)<(b[4]+d)/2+.20;
 for(const scale of [1.13,1.08,1.04,1]){
  const w=oldW*scale,d=oldD*scale;
  if(bbGresBlocks.some(b=>!own.has(b)&&!overlap(b,oldW,oldD)&&overlap(b,w,d)))continue;
  h.w=w;h.d=d;break
 }
 h.h=Math.max(oldH,4.95);
 const [a,b,c,d]=h.sides;a[1]=h.z-h.d/2;b[1]=h.z+h.d/2;a[2]=b[2]=h.w;c[0]=h.x-h.w/2;d[0]=h.x+h.w/2;c[4]=d[4]=h.d;for(const wall of h.sides)wall[3]=h.h;
 if(roof){roof[2]=h.w;roof[4]=h.d;roof[5]=h.h-.04}
 const sg=h.face===0?1:-1;for(let i=0;i<h.gardens.length;i++){h.gardens[i][0]=h.x+(i?1:-1)*(h.w/2-.75);h.gardens[i][1]=h.z+sg*(h.d/2+3)}
}
function bbHomeRooms42(h){
 const {x,z,w,d}=h,sg=h.face===0?1:-1,L=x-w/2+.18,R=x+w/2-.18,F=z+sg*(d/2-.18),B=z-sg*(d/2-.18);
 h.bbRoomParts=[];const add=(X,Z,W,H,D,Y,col,k='gresHomePartition')=>{if(W<=.03||D<=.03||H<=.03)return;const b=bbGresCollider(X,Z,W,H,D,Y,k);h.bbRoomParts.push({b,col});return b};
 const stairs=!h.bbDormer&&d>=5.9&&w>=5.1,tx=R-.69,edge=tx-.69,divider=z-sg*.65;
 const couch=h.bbFurniture[0].b,table=h.bbFurniture[1].b;couch[0]=L+.51;couch[1]=z+sg*1.15;table[0]=L+.59;table[1]=B+sg*.90;
 const right=stairs?edge-.08:R;
 if(x-.76>L)add((L+x-.76)/2,divider,x-.76-L,2.12,.13,0,'#c9bca9');
 if(right>x+.76)add((right+x+.76)/2,divider,right-x-.76,2.12,.13,0,'#c9bca9');
 h.bbTV={x:L+.66,z:divider+sg*.12,sg};
 if(stairs){
  const first=F-sg*.80,run=.30,steps=13,top=2.34,last=first-sg*(steps-1)*run,end=last-sg*run/2;
  for(let i=0;i<steps;i++)add(tx,first-sg*i*run,1.37,(i+1)*.18,run+.015,0,'#967653','gresHomeStep');
  add((L+edge)/2,z,edge-L,.14,Math.abs(F-B),top-.14,'#b69c77','gresHomeDeck');
  if(Math.abs(B-end)>.38)add((edge+R)/2,(B+end)/2,R-edge,.14,Math.abs(B-end),top-.14,'#b69c77','gresHomeDeck');
  add(L+.55,B+sg*1.13,.95,.43,1.72,top,'#84725f','gresHomeFurniture');
  h.bbBed={x:L+.55,z:B+sg*1.13,y:top,sg};
  if(edge-L>2.4){const u=z+sg*.70;add(L+.60,u,1.20,2.0,.13,top,'#d7c7b3')}
 }
}
function bbHomeOpen(h,i){
 bbHomeExpand42(h);
 if(h.seed%6===2||h.seed%9===4){h.bbDormer=true;const old=h.h;h.h=2.85;for(const b of h.sides)b[3]=h.h;const roof=bbGresBlocks.find(b=>b[6]==='gresRoof'&&b[0]===h.x&&b[1]===h.z&&Math.abs(b[5]-(old-.04))<.01);if(roof)roof[5]=h.h-.04}
 const sg=h.face===0?1:-1,f=h.z+sg*h.d/2,front=h.sides[sg===1?1:0],ix=bbGresBlocks.indexOf(front);
 if(ix>=0)bbGresBlocks.splice(ix,1);
 const half=0.82,sideW=h.w/2-half,mid=(h.w/2+half)/2;
 const walls=[bbGresCollider(h.x-mid,f,sideW,h.h,.32,0,'gresHouseWall'),bbGresCollider(h.x+mid,f,sideW,h.h,.32,0,'gresHouseWall'),bbGresCollider(h.x,f,half*2,h.h-2.30,.32,2.30,'gresHouseWall')];
 h.sides.splice(h.sides.indexOf(front),1,...walls);h.bbFront=walls;h.bbDoor={x:h.x,z:f,sg,half};bbHomeDoorSetup(h);
 h.bbFurniture=[];
 // Keep a clear route through the open 1.64 m doorway and central room.
 const couchX=h.x-h.w/2+.70,tableX=h.x+h.w/2-.85,back=h.z-sg*(h.d/2-1.45);
 const b1=bbGresCollider(couchX,h.z,.76,.78,1.85,0,'gresHomeFurniture');
 const b2=bbGresCollider(tableX,back,.88,.83,1.15,0,'gresHomeFurniture');
 h.bbFurniture.push({b:b1,type:'sofa'},{b:b2,type:'table'});
 const p={x:h.x+.67,z:h.z-sg*.85,y:0,yaw:sg===1?0:Math.PI,id:28000+i*2,scale:1,hp:100,walk:0,moving:false,phase:i*1.73};
 bbHomeResidents.push({h,p,style:i%6});
 if(i%3===0)bbHomeResidents.push({h,p:{...p,x:h.x-.55,z:h.z-sg*1.8,yaw:p.yaw+.9,id:p.id+1,phase:p.phase+1.3},style:(i+3)%6});
}
for(const [i,h] of bbGresHouses.entries()){bbHomeOpen(h,i);bbHomeRooms42(h)}
bbGresCarInvalidate();
bbGresHouseMesh=function(h){
 const {x,z,w,d,face,seed}=h,sg=face===0?1:-1,front=z+sg*(d/2+.035);
 const body=['#b16c53','#b08b70','#d9d3c2','#a16d57','#d5c4ad','#b26151','#a99b86'][seed%7],roof=['#424850','#66534a','#5b5e60','#39444b','#786151'][seed%5];
 for(const b of h.sides){const start=vertices.length;box(b[0],b[5]||0,b[1],b[2],b[3],b[4],body);wallCaptureKey(b,start)}
 {const roofStart=vertices.length;bbHomeRoof(h,roof,body);wallCaptureKey(h.bb74Roof,roofStart);}
 box(x,.012,z+sg*(d/2+1.7),w+1,.045,3.4,'#79a353');
 box(x,.060,z+sg*(d/2+1.7),1.40,.045,3.4,'#d0c5aa');
 // Doorframe; animated solid door is rendered separately.
 for(const s of [-1,1])box(x+s*.80,.02,front,.13,2.30,.23,'#dfd4bc');
 box(x,2.27,front,1.77,.15,.23,'#dfd4bc');
 for(const k of [-1,1]){
  const start=vertices.length,X=x+k*w*.29;
  for(const yy of (h.bbDormer?[.98]:[1.12,2.85]))bbHomeWindow(h,X,yy,front,(seed+(k>0?2:0)+(yy>2?1:0))%6,Math.min(1.40,w*.235),h.bbDormer?1.20:1.02);
  wallCaptureKey(h.bbFront[k<0?0:1],start);
 }
 box(x,.012,z,w-.34,.045,d-.34,seed%2?'#a98b67':'#9d8770');
 box(x,.064,z-sg*.48,1.65,.022,2.1,['#7c6354','#49666a','#927a4c'][seed%3]);
 for(const {b,type} of h.bbFurniture){const [X,Z,W,H,D]=b;if(type==='sofa'){box(X,.02,Z,W,.36,D,'#665749');box(X,.38,Z,W,.18,D,'#8b806b');box(X-W*.36,.53,Z,.17,.48,D,'#78695b');for(const s of [-1,1])box(X,.39,Z+s*(D/2-.13),W,.28,.26,'#776b5e')}else{box(X,.74,Z,W,.09,D,'#88694a');for(const sx of [-1,1])for(const sz of [-1,1])box(X+sx*(W/2-.10),.03,Z+sz*(D/2-.10),.09,.72,.09,'#775b42');box(X,.84,Z,.28,.045,.25,'#ded7c4')}}
 for(const xx of [-1,1]){const start=vertices.length;box(x+xx*(w/2-.75),0,z+sg*(d/2+3),1.45,.68,.28,'#9a9180');box(x+xx*(w/2-.75),.68,z+sg*(d/2+3),1.52,.09,.35,'#bdb49c');wallCaptureKey(h.gardens[xx===-1?0:1],start);box(x+xx*(w/2-.5),.05,z+sg*(d/2+1),.75,.8,.75,'#567f40')}
};
const bbMayorClub={x:17,z:120},bbMayorCorner={x:21.6,z:117.65,y:0},bbMayorDoor={x:17,z:124.25,y:0},bbMayorRoomDoor={x:18.45,z:121.8,y:0},bbMayorAltar={x:-26.15,z:-40,y:0};
function bbMayorInside(p){return p.x>10.45&&p.x<23.55&&p.z>116.1&&p.z<123.98}
function bbMayorInRoom(p){return bbMayorInside(p)&&p.x>18.56}
function bbMayorValid(p,r=.32){return !blocked(p.x,p.z,p.y||0,r,1.82)}
function bbMayorRoomSpot(x,z,r=.34,h=1.82,exclude=[]){
 for(const gap of [0,.25,.50,.85,1.2,1.65,2.0,2.6])for(let i=0;i<20;i++){
  const t=i*Math.PI/10,p={x:x+Math.cos(t)*gap,z:z+Math.sin(t)*gap,y:0};
  if(bbMayorInRoom(p)&&!blocked(p.x,p.z,0,r,h)&&exclude.every(a=>dist(a,p)>1.35))return p
 }
 return null
}
function bbMayorGuardSpot(b,m,x,z){
 const used=[m.actor,...m.guards.filter(q=>q!==b&&q.hp>0)];
 return bbMayorRoomSpot(x,z,robotRadius(b)+.04,robotHeight(b),used)||bbMayorRoomSpot(20.9,119.8,robotRadius(b)+.04,robotHeight(b),used)||bbMayorRoomSpot(x,z,robotRadius(b)+.04,robotHeight(b))
}
function bbMayorStart(r){
 const p=bbMayorRoomSpot(bbMayorCorner.x,bbMayorCorner.z)||{x:21.6,z:118.2,y:0};
 const a={...p,id:29100,hp:100,scale:1,yaw:Math.PI*.75,walk:0,moving:false,name:'MAYOR',bound:true,trail:[],navT:0,path:[],stuck:0};
 const m=r.mayor={actor:a,guards:[],released:false,delivered:false,boarded:false,phase:'rescue',navStage:0,escortStage:0};
 for(const [i,[x,z]] of [[19.8,121.4],[21.8,120.0],[19.9,118.3]].entries()){
  const b=bbGresEnemy(29101+i,{x,z,y:0},{gresKind:'mayor',name:'HOSTAGE GUARD '+(i+1),humanEnemy:true,hunter:false,boss:false,objectiveBoss:false,scale:1,hp:125+15*i,enemyWeapon:['rifle','uzi','shotgun'][i],armor:'#4c5353'});
  const pos=bbMayorGuardSpot(b,m,x,z);if(pos)Object.assign(b,pos,{home:{...pos},safePose:{...pos}});else Object.assign(b,{x:20.8,z:119.7,y:0,home:{x:20.8,z:119.7,y:0},safePose:{x:20.8,z:119.7,y:0}});
  m.guards.push(b);bots.push(b)
 }
 announce('NEW OBJECTIVE · RESCUE THE MAYOR AT THE CRICKET CLUB');refreshMissionGuide();objectiveNavHUD()
}
// Never let the generic stuck-bot recovery send a hostage guard to a distant spawn pad.
const bbMayorEnsurePrior=ensureRobotClear;
ensureRobotClear=function(b){
 const m=bbGresRun?.mayor;
 if(!bbGresActive()||b.gresKind!=='mayor'||!m||!m.guards.includes(b))return bbMayorEnsurePrior(b);
 if(b.hp<=0)return;
 if(bbMayorInRoom(b)&&robotIsClear(b)){b.safePose={x:b.x,z:b.z,y:b.y};return}
 const p=bbMayorGuardSpot(b,m,b.home.x,b.home.z);if(p){Object.assign(b,p,{safePose:{...p}});b.flipAngle=0}
};

function bbMayorRally(p){
 for(const d of [1.65,2.2,3,4])for(let i=0;i<16;i++){
  const t=player.yaw+Math.PI+i*Math.PI/8,x=p.x+Math.sin(t)*d,z=p.z+Math.cos(t)*d,spot={x,z,y:Math.max(0,bbGriffinGrade(x,z))};
  if(bbMayorValid(spot)&&Math.abs(spot.y-player.y)<1.4&&bbJoshClearPath(p,spot,.28))return spot
 }
 return null
}
function bbMayorFollow(m,dt){
 const a=m.actor;
 if(cityRide?.stage==='drive'||cityRide?.stage==='enter'){
  if(m.boarded||dist(a,player)<10){if(!m.boarded){m.boarded=true;announce('MAYOR ON BOARD · DRIVE TO CHURCH')}Object.assign(a,{x:player.x,z:player.z,y:player.y,moving:false});a.trail=[];a.path=[];return}
 }
 if(m.boarded){const p=bbMayorRally(player);if(!p)return;Object.assign(a,p,{yaw:player.yaw});m.boarded=false;a.trail=[];a.path=[];a.stuck=0;announce('MAYOR · FOLLOWING ON FOOT')}
 const gap=dist(a,player);
 const p={x:player.x,z:player.z,y:0};
 if(bbMayorValid(p)&&Math.abs(player.y)<.60&&(!a.trail.length||dist(a.trail.at(-1),p)>.65)){a.trail.push(p);if(a.trail.length>180)a.trail.shift()}
 const atAltar=bbGresChurchInside(player)&&dist(player,bbMayorAltar)<2.4;
 if(!atAltar&&gap<2.15&&bbJoshClearPath(a,p,.30)){a.path=[];a.trail=[];a.stuck=0;a.moving=false;a.yaw=Math.atan2(p.x-a.x,p.z-a.z);return}
 // Prefer the actual route the player walked, preserving changing-room doors and the church aisle.
 while(a.trail.length&&dist(a,a.trail[0])<.65)a.trail.shift();
 let goal=null;
 if(atAltar&&bbMayorValid(bbMayorAltar)&&bbJoshClearPath(a,bbMayorAltar,.30)){goal=bbMayorAltar;a.trail=[]}
 else if(gap<20&&bbMayorValid(p)&&bbJoshClearPath(a,p,.30)){goal=p;a.trail=[]}
 else for(let i=Math.min(a.trail.length-1,24);i>=0;i--){if(dist(a,a.trail[i])<12&&bbJoshClearPath(a,a.trail[i],.30)){goal=a.trail[i];a.trail.splice(0,i);break}}
 const old={...a};
 if(goal){a.path=[goal];a.navT=0}
 else{a.navT-=dt;if(a.navT<=0||!a.path.length){const next=a.trail[0]||p;a.path=bbJoshPath(a,next,.32);a.navT=1.25}}
 bbJoshStep(a,a.path,dt,gap>10?10.5:gap>4?8.0:5.8,.32);
 if(dist(a,old)<.005)a.stuck+=dt;else a.stuck=Math.max(0,a.stuck-dt*.7);
 if(a.stuck>3.5&&gap>5&&!cityRide){const spot=bbMayorRally(player);if(spot){Object.assign(a,spot,{moving:false});a.trail=[];a.path=[];a.stuck=0}}
}
function bbMayorRelease(m){
 if(m.released||m.guards.some(b=>b.hp>0))return;
 m.released=true;m.phase='escort';m.escortStage=0;m.actor.bound=false;m.actor.moving=false;m.actor.trail=[];m.actor.path=[];
 announce('MAYOR RESCUED · ESCORT HIM TO THE BELLS AT THE ALTAR');refreshMissionGuide();objectiveNavHUD()
}
function bbMayorTick(r,dt){
 const m=r.mayor,a=m.actor;if(m.delivered)return;
 if(!m.released){
  // A live guard always remains in the room until defeated, even if a generic bot refresh removed it.
  for(const b of m.guards)if(b.hp>0&&!bots.includes(b))bots.push(b);
  if(m.guards.some(b=>b.hp>0))return;
  if(bbMayorInRoom(player)&&dist(a,player)<2.85&&Math.abs(player.y)<1.25&&!cityRide&&modal.hidden&&!m.releasePrompt){
   m.releasePrompt=true;bbRCScreen('RESCUE THE MAYOR','HOSTAGE GUARDS DEFEATED','The mayor is tied up. Free him, then escort him to the church bells by the altar.');
   button('UNTIE THE MAYOR',()=>{if(bbGresRun?.mayor!==m)return;m.releasePrompt=false;bbRCDismiss();bbMayorRelease(m)})
  }return
 }
 bbMayorFollow(m,dt);
 if(!m.boarded&&bbGresChurchInside(player)&&bbGresChurchInside(a)&&dist(player,bbMayorAltar)<2.5&&dist(a,bbMayorAltar)<2.5&&Math.abs(player.y)<1.35){
  m.delivered=true;m.phase='safe';a.moving=false;a.yaw=Math.PI*.5;announce('MAYOR SAFE AT THE ALTAR');refreshMissionGuide();objectiveNavHUD()
 }
}

function bbMayorYard(p){const g=bbGresYard;return p.x>g.L&&p.x<g.R&&p.z>g.B&&p.z<g.F}
function bbMayorPorch(p){return Math.abs(p.x+45.8)<2.65&&p.z>=-33.8&&p.z<-27.9}
function bbMayorCricketNav(m){
 const p=player,g=bbGresYard;
 // Advance through fixed intermediate waypoints; don't switch back when crossing a distance threshold.
 if(bbMayorInRoom(p))m.navStage=6;
 else if(bbMayorInside(p))m.navStage=Math.max(m.navStage,5);
 else if(!bbMayorYard(p)&&!bbGresChurchInside(p)&&!bbMayorPorch(p))m.navStage=Math.max(m.navStage,4);
 if(m.navStage===0){
  if(!bbGresChurchInside(p))m.navStage=1;
  else if(Math.abs(p.x+45.8)<1.6)m.navStage=1;
  else return{p:{x:-45.8,z:-40,y:0},name:'CRICKET CLUB · LEAVE CHURCH'}
 }
 if(m.navStage===1){if(p.z>-28||!bbMayorYard(p))m.navStage=2;else return{p:{x:-45.8,z:-27.0,y:0},name:'CRICKET CLUB · CHURCH EXIT'}}
 if(m.navStage===2){if(!bbMayorYard(p))m.navStage=4;else return{p:{x:g.front,z:g.F+1.5,y:0},name:'CRICKET CLUB · LEAVE CHURCHYARD'}}
 if(m.navStage===4){if(bbMayorInside(p))m.navStage=5;else return{p:{x:17,z:122.9,y:0},name:'RESCUE MAYOR · CRICKET CLUB'}}
 if(m.navStage===5){if(bbMayorInRoom(p))m.navStage=6;else if(Math.abs(p.z-121.8)>.65)return{p:{x:17,z:121.8,y:0},name:'CHANGING ROOM ENTRANCE'};else return{p:{x:20.0,z:121.8,y:0},name:'ENTER CHANGING ROOM'}}
 if(!bbMayorInRoom(p))return{p:{x:19.9,z:121.8,y:0},name:'RETURN TO THE CHANGING ROOM'};
 const guard=m.guards.filter(b=>b.hp>0).sort((a,b)=>dist(a,p)-dist(b,p))[0];return{p:guard||m.actor,name:guard?'DEFEAT HOSTAGE GUARDS':'UNTIE THE MAYOR'}
}
function bbMayorEscortNav(m){
 const p=player,g=bbGresYard;
 if(bbGresChurchInside(p))m.escortStage=Math.max(m.escortStage,4);
 else if(bbMayorPorch(p))m.escortStage=Math.max(m.escortStage,3);
 else if(bbMayorYard(p))m.escortStage=Math.max(m.escortStage,2);
 else if(!bbMayorInside(p)&&p.z>124.05)m.escortStage=Math.max(m.escortStage,1);
 if(m.escortStage===0){
  if(bbMayorInRoom(p)){if(Math.abs(p.z-121.8)>.65)return{p:{x:19.85,z:121.8,y:0},name:'ESCORT MAYOR · CHANGING ROOM EXIT'};return{p:{x:17,z:121.8,y:0},name:'ESCORT MAYOR · LEAVE CHANGING ROOM'}}
  if(bbMayorInside(p))return{p:{x:17,z:125.5,y:0},name:'ESCORT MAYOR · CLUB EXIT'};
  m.escortStage=1
 }
 if(m.escortStage===1){if(bbMayorYard(p))m.escortStage=2;else return{p:{x:g.front,z:g.F-.8,y:0},name:'ESCORT MAYOR · CHURCH GATE'}}
 if(m.escortStage===2){if(bbMayorPorch(p))m.escortStage=3;else return{p:{x:-45.8,z:-30.2,y:0},name:'ESCORT MAYOR · CHURCH DOOR'}}
 if(m.escortStage===3){if(bbGresChurchInside(p))m.escortStage=4;else return{p:{x:-45.8,z:-35.5,y:0},name:'ESCORT MAYOR · ENTER CHURCH'}}
 if(m.escortStage===4&&p.x<-44.4&&Math.abs(p.z+40)>1.0)return{p:{x:-45.8,z:-40,y:0},name:'ESCORT MAYOR · CENTRAL AISLE'};
 m.escortStage=5;
 return{p:bbMayorAltar,name:dist(p,bbMayorAltar)<2.5&&dist(m.actor,bbMayorAltar)>=2.5?'WAIT FOR MAYOR · ALTAR':'ESCORT MAYOR · BELLS AT ALTAR'}
}

const bbMayorUpdatePrior=updateMission;
updateMission=function(dt){
 const ret=bbMayorUpdatePrior(dt),r=bbGresRun;if(!bbGresActive()||!r||finishResult||r.tour||r.tourDone||paused||r.praying||r.roaming||r.roamPrompt)return ret;
 if(!r.mayor&&r.restored&&r.collected&&!bots.some(b=>b.gresKind==='church'&&b.hp>0))bbMayorStart(r);
 if(r.mayor&&!r.mayor.delivered)bbMayorTick(r,dt);
 return ret
};
const bbMayorObjectivePrior=objectiveTarget;
objectiveTarget=function(...args){const m=bbGresActive()&&bbGresRun?.mayor;if(m&&!m.delivered&&!finishResult)return m.released?bbMayorEscortNav(m):bbMayorCricketNav(m);return bbMayorObjectivePrior(...args)};
const bbMayorHUDPrior=updateHUD;
updateHUD=function(...args){
 const v=bbMayorHUDPrior(...args),m=bbGresActive()&&bbGresRun?.mayor;
 if(m&&!m.delivered&&!finishResult)$('bbGresPhase').textContent=m.released?'ESCORT MAYOR · '+(m.boarded?'IN CAR':Math.round(dist(m.actor,player))+'m BEHIND'):m.guards.some(b=>b.hp>0)?'RESCUE MAYOR · '+m.guards.filter(b=>b.hp>0).length+' GUARDS LEFT':'APPROACH MAYOR · UNTIE HIM';
 return v
};
const bbMayorMapPrior=tacticalMap;
tacticalMap=function(px,pz){bbMayorMapPrior(px,pz);const m=bbGresActive()&&bbGresRun?.mayor;if(m&&!m.delivered)mapPin(px,pz,m.released?bbMayorAltar:m.actor,'#64e5dc',m.released?'ALTAR':'MAYOR',true)};
const bbMayorVictoryPrior=showVictory;
showVictory=function(r){bbMayorVictoryPrior(r);if(r.gresHeritage)$('victoryNote').textContent='Ancient yew restored · Bells recovered · Mayor escorted to the altar · '+r.gresHeritage.points+' bonus points in '+r.gresHeritage.seconds+' seconds.'};
const bbMayorDynPrior=dynamicGeometry;
dynamicGeometry=function(...args){
 const base=bbMayorDynPrior(...args);if(map!==bbGresMap||!player)return base;const old=vertices;vertices=[];
 try{
  window.bbDrawVillageResidents?.(bbGresMap);
  const m=bbGresRun?.mayor,a=m?.actor;
  if(a&&!m.boarded&&dist(player,a)<90){
   const pose={...a,posture:a.bound?'kneel':null,crouched:a.bound};
   humanModel({...pose,boundMayor:a.bound},cityMayorOutfit(),a.walk||0,false);
  }
  const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out
 }finally{vertices=old}
};
const bbMayorJoshBeginPrior=bbJoshBegin;
bbJoshBegin=function(r){
 if(!r.mayor?.delivered)return bbMayorJoshBeginPrior(r);if(r.tour)return;
 const a=r.josh||(bbJoshSpawn(r),r.josh);const p=safeGround(-45.8,-35.0),goal=bbJoshNearby(player,Math.PI*.5);
 Object.assign(a,p,{yaw:0,walk:0,moving:true,brawlPose:false,strikeT:0});r.tour={phase:'mayorApproach',index:-1,elapsed:0,epoch:matchElapsed,goal,path:bbJoshPath(a,goal)};stopInput();announce('JOSH PAGE · COMING TO OFFER A CHURCH TOUR')
};
const bbMayorJoshTickPrior=bbJoshTick;
bbJoshTick=function(r,dt){
 const t=r.tour;if(t?.phase!=='mayorApproach')return bbMayorJoshTickPrior(r,dt);
 stopInput();t.elapsed+=dt;
 if(bbJoshStep(r.josh,t.path,dt,6.8)||t.elapsed>5.5||dist(r.josh,player)<2.8){if(dist(r.josh,player)>4&&bbMayorValid(t.goal))Object.assign(r.josh,t.goal);bbJoshOffer(r)}
 return true
};
const bbMayorJoshWelcomePrior=bbJoshWelcome;
bbJoshWelcome=function(r){if(!r.mayor?.delivered)return bbMayorJoshWelcomePrior(r);if(r.tour?.phase==='offer'){bbJoshTravel(r,0)}};


// Automatic door operation runs only in Gresford; closed doors participate in normal collisions.
const bbHomeDoorsInitPrior=initMission;initMission=function(...args){if(map===bbGresMap)bbHomeDoorReset();return bbHomeDoorsInitPrior(...args)};
const bbHomeDoorsTickPrior=updateMission;updateMission=function(dt){if(bbGresActive())bbHomeDoorTick(dt);return bbHomeDoorsTickPrior(dt)};
const bbHomeDoorsDynPrior=dynamicGeometry;dynamicGeometry=function(...args){
 const base=bbHomeDoorsDynPrior(...args);if(map!==bbGresMap||!player)return base;
 const old=vertices;vertices=[];try{
  const meshes=[];let length=base.length;
  for(const h of bbGresHouses){const d=h.bbDoor;if(dist(player,d)>(bb46MobileAuto()?70:112)||wallIsBroken(d.block))continue;
   if(d.angle<.001){if(!d.closedMesh){vertices=[];bbHomeDoorMesh(h);d.closedMesh=new Float32Array(vertices)}meshes.push(d.closedMesh);length+=d.closedMesh.length}
   else{vertices=[];bbHomeDoorMesh(h);const v=new Float32Array(vertices);meshes.push(v);length+=v.length}
  }
  if(!meshes.length)return base;const out=new Float32Array(length);out.set(base);let pos=base.length;for(const m of meshes){out.set(m,pos);pos+=m.length}return out
 }finally{vertices=old}
};

// The control centre replaces the old nearby-robot hack prompt. Keep bonus treasure quizzes.
const bbNoHackOpportunityPrior=eduOpportunity;eduOpportunity=function(...args){const a=bbNoHackOpportunityPrior(...args);return a?.kind==='hack'?null:a};
const bbNoHackHUDPrior=eduHUD;eduHUD=function(...args){const v=bbNoHackHUDPrior(...args),el=$('eduStatus');if(el&&el.textContent.includes('Hack a nearby rival'))el.textContent=el.textContent.split(' · ').filter(t=>t!=='Hack a nearby rival').join(' · ');return v};

/* v42: car underbody, safe dismount, furnished houses and village football. */
const bb42CarMesh=cityCarVariant;
cityCarVariant=function(a,...args){
 bb42CarMesh(a,...args);
 const q=CITY_CAR_TYPES[a.type??0]||CITY_CAR_TYPES[0];if(!q)return;
 local(a,0,.075,0,q.w*.76,.23,q.d*.89,'#30383b');
 for(const k of [-1,1])local(a,k*q.w*.41,.18,0,.13,.18,q.d*.57,'#343b3d');
};
const bb42FP=firstPersonGeometry;
firstPersonGeometry=function(...args){
 const base=bb42FP(...args);if(cityRide?.stage!=='drive')return base;
 const old=vertices;vertices=[];try{
  box(0,-1.52,1.18,2.65,.71,.72,'#292f33');box(0,-1.31,.54,2.45,.13,1.28,'#333b40');
  for(const k of [-1,1])box(k*1.08,-1.45,.70,.20,1.12,1.3,'#30383d');
  const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out
 }finally{vertices=old}
};
const bb42CarExit=cityCarExit;
function bb42ExitFree(x,z){
 const r=.43,ground=bbCarGround(x,z),y=Math.max(ground,floorAt(x,z,ground+.32,r));
 if(blocked(x,z,y,r,1.88))return null;
 let free=0;for(const [dx,dz] of [[.76,0],[-.76,0],[0,.76],[0,-.76]]){const X=x+dx,Z=z+dz,Y=bbCarGround(X,Z);if(Math.abs(Y-y)<.4&&!blocked(X,Z,Math.max(Y,y),r,1.88))free++}
 return free>=1?{x,z,y}:null
}
cityCarExit=function(destroyed=false){
 if(map!==bbGresMap)return bb42CarExit(destroyed);const r=cityRide;if(!r)return false;const a=r.car,q=CITY_CAR_TYPES[a.type];cityCarPark(a);
 let p=null;
 for(const side of [r.side||1,-(r.side||1)])for(const extra of [.65,1.15,1.85,2.8])for(const z of [0,-q.d*.45,q.d*.45]){if(p)continue;const t=cityVehiclePoint(a,side*(q.w/2+extra),0,z);p=bb42ExitFree(t.x,t.z)}
 for(let n=2.5;n<=14&&!p;n+=.75)for(let i=0;i<16&&!p;i++){const ang=i*Math.PI/8;p=bb42ExitFree(a.x+Math.sin(ang)*n,a.z+Math.cos(ang)*n)}
 if(!p&&r.from)p=bb42ExitFree(r.from.x,r.from.z);
 if(!p){cityCarUnblock(a);r.speed=0;announce('NO CLEAR EXIT · MOVE THE CAR FIRST');return false}
 cityRide=null;cityRideLock=1.4;Object.assign(player,p,{vy:0,rollT:0,crouched:false});jumpRequest=false;
 announce(destroyed?'CAR DESTROYED · CONTINUE ON FOOT':'CAR PARKED · CONTINUE ON FOOT');cityCarHUD();return true
};
const bb42HouseMesh=bbGresHouseMesh;
bbGresHouseMesh=function(h){
 bb42HouseMesh(h);
 for(const {b,col} of h.bbRoomParts||[]){const start=vertices.length;box(b[0],b[5],b[1],b[2],b[3],b[4],col);wallCaptureKey(b,start)}
 const t=h.bbTV;if(t){box(t.x,.78,t.z,.99,.64,.12,'#292e32');box(t.x,.84,t.z+t.sg*.067,.87,.50,.026,'#426476');box(t.x-.20,.89,t.z+t.sg*.084,.32,.12,.01,'#78a4a3');box(t.x+.21,1.12,t.z+t.sg*.084,.25,.12,.01,'#a8c2b7');box(t.x,.59,t.z,.18,.19,.13,'#343b3d')}
 const b=h.bbBed;if(b){box(b.x,b.y+.43,b.z,.92,.15,1.70,'#bec3ba');box(b.x,b.y+.58,b.z-b.sg*.54,.80,.12,.43,'#f3eadd');box(b.x,b.y+.58,b.z+b.sg*.27,.92,.09,.96,'#577b88')}
};
const bb42Translate=translate,bb42Steps=new Set(['gresHomeStep','gresHomeDeck','gresStandStep']);
translate=function(a,dx,dz,r=.34){
 if(map!==bbGresMap||a!==player||cityRide||vehicleOn||a.rollT||!cityPhysicsNear(a.x,a.z,1.1+Math.hypot(dx,dz)).some(b=>bb42Steps.has(b[6])))return bb42Translate(a,dx,dz,r);
 r=Math.max(r,playerCollisionRadius());const height=playerHeight(),n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.16));
 const move=(x,z)=>{const y=a.y||0;if(!blocked(x,z,y,r,height)){a.x=x;a.z=z;return}const up=floorAt(x,z,y+.32,r);if(up>y+.04&&up<=y+.345&&cityPhysicsNear(x,z,r+.08).some(b=>bb42Steps.has(b[6])&&Math.abs((b[5]||0)+b[3]-up)<.05&&overlapXZ(x,z,b,r))&&!blocked(x,z,up,r,height)){a.x=x;a.z=z;a.y=up;a.vy=0}};
 for(let i=0;i<n;i++){move(a.x+dx/n,a.z);move(a.x,a.z+dz/n)}
};
const bb42F=bbGresFootball,bb42Stand=[],bb42StandX=bb42F.x,bb42StandZ=140.4;
for(let i=0;i<4;i++)bb42Stand.push(bbGresCollider(bb42StandX,142.0-i*.69,10.8,(i+1)*.18,.73,0,'gresStandStep'));
bb42Stand.push(bbGresCollider(bb42StandX,139.49,10.8,3.0,.12,0,'gresStandBack'));
bb42Stand.push(bbGresCollider(bb42StandX,140.6,11.25,.16,3.65,3.36,'gresStandRoof'));
const bb42Sports=bbGresSportsMesh;
bbGresSportsMesh=function(){
 bb42Sports();
 const X=bb42StandX;for(const b of bb42Stand){const start=vertices.length;box(b[0],b[5],b[1],b[2],b[3],b[4],b[6]==='gresStandStep'?'#a2a9aa':'#596667');wallCapture(b,start)}
 for(let i=0;i<4;i++){const Z=142-i*.69,Y=(i+1)*.18;
  for(let j=0;j<13;j++){const x=X-3.65+j*.68,col=(i+j)%4===0||(i+j)%4===1?'#c0373e':'#242a30';box(x,Y+.06,Z,.53,.15,.48,col);box(x,Y+.20,Z-.22,.53,.40,.13,col);box(x,Y,Z,.08,.08,.38,'#b1b9b8')}
 }
 for(const k of [-1,1]){const x=X+k*5.25;box(x,0,139.55,.17,3.36,.18,'#637277');box(x,0,142.55,.16,3.36,.16,'#637277')}
 for(let i=0;i<18;i++)box(X-5.4+i*.62,1.0,139.40,.08,2.32,.10,'#718080');
 box(X,3.32,142.63,11.25,.48,.18,'#384648');bbGriffinSign(X,3.27,142.79,'JOHNNY STAND',1);
 for(const k of [-1,1]){const sx=X+k*8.3;box(sx,0,143.8,.13,1.95,.13,'#4b5c55');bbGriffinSign(sx,1.72,143.85,k<0?'HOME CHANGING':'AWAY CHANGING',1)}
 for(const k of [-1,1])box(bb42F.x,.11,bb42F.z+k*15,.18,.025,.18,'#fff8df');
};
for(const k of ['gresHomePartition','gresHomeFurniture'])bbGresDamageKinds.add(k);
bbGresCarInvalidate();
function bb42Ball(r,dt){
 if(!r.ball42)r.ball42={x:bb42F.x,z:bb42F.z,y:.28,vx:0,vz:0,kickCD:0};
 const b=r.ball42;b.kickCD=Math.max(0,b.kickCD-dt);
 if(!cityRide&&Math.abs(player.y)<1.25&&dist(player,b)<1.1&&b.kickCD<=0){const dx=b.x-player.x,dz=b.z-player.z,l=Math.hypot(dx,dz);b.vx=(l>.15?dx/l:Math.sin(player.yaw))*8.5;b.vz=(l>.15?dz/l:Math.cos(player.yaw))*8.5;b.kickCD=.40;sound(190,'triangle',.08,.04)}
 b.x+=b.vx*dt;b.z+=b.vz*dt;b.vx*=Math.exp(-.6*dt);b.vz*=Math.exp(-.6*dt);
 if(Math.abs(b.z-bb42F.z)>20.9&&Math.abs(b.x-bb42F.x)<2.6){announce(r.ballScored42?'GRESFORD · GOAL!':'GRESFORD · GOAL! · £500 BONUS');if(!r.ballScored42){r.ballScored42=true;creditCoins(500,'mission');save()}Object.assign(b,{x:bb42F.x,z:bb42F.z,vx:0,vz:0,kickCD:.7})}
 for(const [k,v,lim] of [['x','vx',bb42F.w/2-.3],['z','vz',bb42F.d/2-.3]]){const center=bb42F[k];if(Math.abs(b[k]-center)>lim){b[k]=center+Math.sign(b[k]-center)*lim;b[v]*=-.7}}
}
const bb42PenaltySpot=cityPenaltySpot;
cityPenaltySpot=function(){if(map!==bbGresMap)return bb42PenaltySpot();if(!bbGresActive()||!bbGresRun||cityRide||Math.abs(player.y)>.9)return null;return [-1,1].map(dir=>({x:bb42F.x,z:bb42F.z+dir*15,goal:bb42F.z+dir*20.9,dir})).find(p=>Math.abs(player.x-p.x)<5.8&&Math.abs(player.z-p.z)<2.2)||null};
const bb42PenaltyDraw=cityPenaltyDraw;
cityPenaltyDraw=function(...args){if(map!==bbGresMap||!bbGresRun)return bb42PenaltyDraw(...args);const old=jobRun;jobRun=bbGresRun;try{return bb42PenaltyDraw(...args)}finally{jobRun=old}};
const bb42Tick=updateMission;
updateMission=function(dt){const v=bb42Tick(dt);if(bbGresActive()&&bbGresRun){bb42Ball(bbGresRun,dt);const el=$('cityPenaltyOpen');if(el)el.hidden=!cityPenaltySpot()||paused||!!cityPenalty}return v};
const bb42Dyn=dynamicGeometry;
dynamicGeometry=function(...args){const base=bb42Dyn(...args),b=bbGresRun?.ball42;if(map!==bbGresMap||!b||!player||dist(player,b)>100)return base;const old=vertices;vertices=[];try{cityFootball(b);const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out}finally{vertices=old}};
const bb42Notice=document.createElement('style');bb42Notice.textContent=`
#assetOrderNotice:not([hidden]){position:absolute!important;top:50%!important;bottom:auto!important;left:50%!important;right:auto!important;transform:translate(-50%,-50%)!important;display:block!important;width:min(610px,86%)!important;max-width:none!important;box-sizing:border-box!important;padding:22px 26px!important;background:rgba(13,28,39,.96)!important;border:2px solid #f2ce72!important;border-radius:16px!important;box-shadow:0 12px 42px #0009!important;text-align:center!important;z-index:95!important;color:#fff!important;pointer-events:none}
#assetOrderTitle{display:block!important;font-size:clamp(20px,3.1vw,32px)!important;font-weight:900!important;color:#ffe29a!important;line-height:1.2!important}
#assetOrderDetail{display:block!important;font-size:clamp(15px,2.2vw,20px)!important;line-height:1.4!important;color:#fff!important;margin-top:9px!important}
`;document.head.append(bb42Notice);


const bb42HeliHit=capturedHeliHit;
capturedHeliHit=function(){
 const f=capturedHeli();if(!f||map!==JUNGLE_MAP)return bb42HeliHit();
 const v=hqRide.vehicle;v.bbArmorRemainder=(v.bbArmorRemainder||0)+1;
 if(v.bbArmorRemainder<2){damageFlash=.17;v.damageFlash=.25;return true}
 v.bbArmorRemainder=0;const hit=bb42HeliHit();
 if(!capturedHeli())announce('60 HITS · EJECTING · PARACHUTE DEPLOYED');
 else if([5,10,20,29].includes(f.hits))announce('AIRCRAFT · '+(f.hits*2)+'/60 HITS · '+heliDamageStage(f.hits));
 return hit
};
const bb42HeliHUD=hqVehicleHUD;
hqVehicleHUD=function(...args){const out=bb42HeliHUD(...args),f=capturedHeli(),el=$('hqFlightStatus');if(map===JUNGLE_MAP&&f&&el&&!el.hidden)el.textContent=el.textContent.replace(/\d+\/30 HITS/,(f.hits*2+(hqRide.vehicle.bbArmorRemainder||0))+'/60 HITS');return out};


/* v43: accept all normal steering controls without the camera resetting the car heading. */
const bb43Keyboard=keyboardMovement;
keyboardMovement=function(dt){if(cityRide?.stage==='drive'&&bbCarDriveWorld())return{x:(keys.arrowright?1:0)-(keys.arrowleft?1:0),z:(keys.arrowup?1:0)-(keys.arrowdown?1:0)};return bb43Keyboard(dt)};
const bb43Aim=aim;
aim=function(dx,dy,scale=.00255){
 if(cityRide?.stage==='drive'&&bbCarDriveWorld()&&mode==='play'&&!paused){
  cityRide.bbAimTurn=clamp((cityRide.bbAimTurn||0)+dx*scale,-.8,.8);player.pitch=clamp(player.pitch-dy*scale,-.65,.65);return
 }return bb43Aim(dx,dy,scale)
};
const bb43Drive=cityCarMove;
cityCarMove=function(dt,mx,mz){
 if(cityRide?.stage==='drive'&&bbCarDriveWorld()){
  const r=cityRide,k=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0);
  const analog=Math.abs(padInput.x||0)>.15?padInput.x:Math.abs(joy.x||0)>.15?joy.x:0;
  const manual=k||analog;
  if(manual){mx=manual;r.bbAimTurn=0}
  else if(Math.abs(r.bbAimTurn||0)>.002){const step=clamp(r.bbAimTurn,-2.3*dt,2.3*dt);mx=step/Math.max(.0001,2.3*dt);r.bbAimTurn-=step}
 }
 return bb43Drive(dt,clamp(mx,-1,1),clamp(mz,-1,1))
};


/* v44 — reliable captured helicopter landing, dismount and emergency recovery. */
function bb44FootPoint(x,z,base=0){
 if(!Number.isFinite(x)||!Number.isFinite(z)||Math.abs(x)>LIMIT-2||z<worldMinZ()+2||z>LIMIT-2||inRiver(x,z)||bridgeFootprint(x,z)||realCanyon()&&canyonInsideXZ({x,z}))return null;
 const r=.43,y=floorAt(x,z,Math.max(.65,base+.35),r);
 if(Math.abs(y-base)>1.0||blocked(x,z,y,r,1.88)||playerTreeOverlap(x,z,y,r,1.88))return null;
 const canStep=[[.65,0],[-.65,0],[0,.65],[0,-.65]].some(([dx,dz])=>!blocked(x+dx,z+dz,y,r,1.88)&&!playerTreeOverlap(x+dx,z+dz,y,r,1.88));
 return canStep?{x,z,y}:null
}
function bb44FindFoot(x,z,base=0,min=0,max=60,yaw=0){
 for(const r of [0,1,2,3,4,5,6,7,8,10,12,15,20,28,40,60,85,110].filter(r=>r>=min&&r<=max)){
  for(let i=0;i<(r?24:1);i++){const a=yaw+Math.PI/2+i*Math.PI/12,p=bb44FootPoint(x+Math.sin(a)*r,z+Math.cos(a)*r,base);if(p)return p}
 }
 return null
}
function bb44EmergencyGround(origin,safe){
 return bb44FindFoot(origin.x,origin.z,0,0,110)||safe&&bb44FindFoot(safe.x,safe.z,0,0,110)||bb44FindFoot(0,16,0,0,110)||safeGround(0,16)
}
function bb44RestoreFoot(p,prior='',inv=1.5){
 hqRide=null;playerChute=null;vehicleOn=prior||'';weaponSlot='gun';grenadeOverride='';grenadeLatch=false;holdScoped=false;scopeStartedAt=null;
 Object.assign(player,p,{vy:0,crouched:false,rollT:0,pitch:0,inv:Math.max(player.inv||0,inv)});
 applyLoadout(false);
 Object.assign(player,p,{vy:0,crouched:false,rollT:0,inv:Math.max(player.inv||0,inv)});
 ensurePlayerTreeClear();jumpRequest=false;fire=zoom=touchFire=false;
 updateHUD()
}
let bb44LastHeli=null,bb44LastHeliUntil=0;
const bb44NearHQ=nearHQVehicle;
nearHQVehicle=function(){const v=bb44NearHQ();return v===bb44LastHeli&&matchElapsed<bb44LastHeliUntil?null:v};
const bb44Dismount=hqDismountVehicle;
hqDismountVehicle=function(){
 const f=capturedHeli();if(!f)return bb44Dismount();
 if(capturedAirborne()){announce('LAND BEFORE EXITING THE AIRCRAFT');return false}
 const r=hqRide,v=r.vehicle,yaw=player.yaw,base=player.y||0;
 // Restore its parked collision box first, then choose a free standing position outside it.
 Object.assign(v,{x:player.x,z:player.z,y:base,yaw,mounted:false});hqVehiclePlace(v);
 const p=bb44FindFoot(v.x,v.z,base,2,20,yaw)||bb44EmergencyGround(v,f.safe);
 bb44LastHeli=v;bb44LastHeliUntil=matchElapsed+2.0;
 bb44RestoreFoot(p,r.prior,2.0);announce('HELICOPTER PARKED · ON FOOT');return true
};
const bb44FlightAction=capturedFlightAction;
capturedFlightAction=function(){
 const f=capturedHeli();if(!f||paused)return false;
 if(f.phase==='landed')return hqDismountVehicle();
 if(f.phase==='parked'){f.height=flightCruiseHeight();f.phase='takeoff';player.pitch=0;stopInput();announce('TAKE-OFF · CLIMBING ABOVE TREE CANOPY');return true}
 if(f.phase==='airborne'){
  if(!flightLandingClear()){announce('MOVE ABOVE A CLEAR SPACE TO LAND');return false}
  f.phase='landing';stopInput();announce('LANDING · VERTICAL DESCENT');return true
 }
 return false
};
$('hqVehicleAction').onclick=()=>hqVehicleAction();
$('hqHeliExit').onclick=()=>hqDismountVehicle();
const bb44FlightTick=tickCapturedFlight;
tickCapturedFlight=function(...args){
 const f=capturedHeli(),old=f?.phase,out=bb44FlightTick(...args);
 if(old==='landing'&&f?.phase==='landed'){player.inv=Math.max(player.inv||0,2);announce('LANDED · Q / L1 / J / TRIANGLE TO EXIT');hqVehicleHUD()}
 return out
};
const bb44HeliHUD=hqVehicleHUD;
hqVehicleHUD=function(...args){
 const out=bb44HeliHUD(...args),f=capturedHeli(),action=$('hqVehicleAction'),exit=$('hqHeliExit');
 if(f?.phase==='landed'){if(action&&!action.hidden){action.disabled=false;action.textContent='EXIT HELICOPTER · Q / L1'}if(exit&&!exit.hidden){exit.disabled=false;exit.textContent='EXIT TO FOOT · J / △'}}
 if(playerChute){if(action)action.hidden=true;if(exit)exit.hidden=true}
 return out
};
const bb44HeliReset=hqVehiclesReset;
hqVehiclesReset=function(...args){bb44LastHeli=null;bb44LastHeliUntil=0;const out=bb44HeliReset(...args);for(const v of hqVehicles)delete v.bbArmorRemainder;return out};
capturedHeliHit=function(){
 const f=capturedHeli();if(!f)return false;const r=hqRide,v=r.vehicle;
 const actual=Math.min(60,f.hits*2+(v.bbArmorRemainder||0)+1);
 f.hits=Math.floor(actual/2);v.hits=f.hits;v.bbArmorRemainder=actual%2;v.damageFlash=.25;damageFlash=.17;
 if(actual>=10&&actual%2===0)emitHeliSmoke(v,1,false);
 if(actual<60){if([10,20,40,58].includes(actual))announce('AIRCRAFT · '+actual+'/60 HITS · '+heliDamageStage(f.hits));return true}
 const origin={x:player.x,z:player.z,y:player.y},goal=bb44EmergencyGround(origin,f.safe);
 v.destroyed=true;v.mounted=false;v.hp=0;hqVehicleRemove(v);
 hqRide=null;vehicleOn='';weaponSlot='gun';grenadeOverride='';scopeStartedAt=null;holdScoped=false;grenadeLatch=false;
 const airborne=origin.y-goal.y>1.1;
 if(airborne){
  const duration=clamp((origin.y-goal.y)/4,2.0,5.0);playerChute={origin,goal,t:0,duration};
  applyLoadout(false);Object.assign(player,origin,{vy:0,rollT:0,crouched:false,inv:Math.max(player.inv||0,duration+3)});
  stopInput();announce('60 HITS · EJECTING · PARACHUTE DEPLOYED')
 }else{bb44RestoreFoot(goal,'',3);announce('HELICOPTER DESTROYED · SAFE ON FOOT')}
 heliExplosion({...v,...origin},airborne);return true
};
const bb44Chute=tickPlayerChute;
tickPlayerChute=function(dt){
 const c=playerChute;if(!c)return false;
 if(!c.goal||!Number.isFinite(c.duration)||c.duration<=0){bb44RestoreFoot(bb44EmergencyGround(player,null),'',3);announce('EMERGENCY LANDING · ON FOOT');return true}
 c.t+=Math.max(0,dt);const u=clamp(c.t/c.duration,0,1),drift=Math.min(1,u*2.8);
 Object.assign(player,{x:c.origin.x+(c.goal.x-c.origin.x)*drift,z:c.origin.z+(c.goal.z-c.origin.z)*drift,y:Math.max(c.goal.y,c.origin.y+(c.goal.y-c.origin.y)*u+Math.sin(Math.PI*u)*.6),vy:0});
 if(u>=1){const p=bb44FootPoint(c.goal.x,c.goal.z,c.goal.y)||bb44EmergencyGround(c.goal,null);bb44RestoreFoot(p,'',3);announce('PARACHUTE LANDING COMPLETE · ON FOOT')}
 return true
};
const bb44Update=update;
update=function(dt){
 // Recovery must not be blocked by a mission-specific movement gate or a stale vehicle flag.
 if(mode==='play'&&!paused&&playerChute&&player&&!(match==='friend'&&coopRun)){tickPlayerChute(dt);return}
 return bb44Update(dt)
};


/* V46 — peaceful, separately loaded first-person Secret Academy. Existing progress and rewards remain authoritative. */
let bb46AcademyReturn=null;
const bb46Rooms=[
 {name:'LIBRARY',id:'library',x:-7,z:6.5,color:'#af8155'},
 {name:'COMPUTER LAB',id:'lab',x:7,z:6.5,color:'#436e80'},
 {name:'SCIENCE WORKSHOP',id:'workshop',x:-7,z:-.5,color:'#92734b'},
 {name:'OPERATOR BARRACKS',id:'operators',x:7,z:-.5,color:'#668069'},
 {name:'TROPHY ROOM',id:'trophy',x:-7,z:-8,color:'#9b7840'},
 {name:'DOG TRAINING',id:'dogs',x:7,z:-8,color:'#648852'}
];
const bb46ArtBase=hqArtCanvas,bb46Art=new Map();
hqArtCanvas=function(key){
 if(typeof key!=='string'||!key.startsWith('secret:'))return bb46ArtBase(key);
 if(bb46Art.has(key))return bb46Art.get(key);
 const cv=document.createElement('canvas');cv.width=620;cv.height=148;const g=cv.getContext('2d');if(!g)return null;
 g.fillStyle='#182c30';g.fillRect(0,0,620,148);g.strokeStyle='#e3bf71';g.lineWidth=7;g.strokeRect(5,5,610,138);g.fillStyle='#f9e3aa';g.textAlign='center';g.textBaseline='middle';g.font='bold 43px system-ui';g.fillText(key.slice(7),310,75,580);bb46Art.set(key,cv);return cv
};

/* V57: cached, original pixel-style instrument and furniture textures for the Academy. */
const bb57ArtPrior=hqArtCanvas,bb57ArtCache=new Map();
hqArtCanvas=function(key){
 if(typeof key!=='string'||!key.startsWith('secret57:'))return bb57ArtPrior(key);
 if(bb57ArtCache.has(key))return bb57ArtCache.get(key);
 const type=key.slice(9),cv=document.createElement('canvas'),g=cv.getContext('2d');if(!g)return null;
 const tower=type==='tower',server=type==='server',locker=type==='locker',tall=tower||server||locker||type==='certificate';
 cv.width=tall?240:440;cv.height=tall?440:240;
 const W=cv.width,H=cv.height;
 const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 const label=(s,x,y,sz=18,col='#e9e9d8',align='left')=>{g.fillStyle=col;g.font='bold '+sz+'px system-ui';g.textAlign=align;g.fillText(s,x,y,W-22)};
 rect(0,0,W,H,'#16242b');
 if(type==='wallpanel'){
  rect(0,0,W,H,'#665848');for(let i=0;i<5;i++){const x=i*88;rect(x+3,4,82,H-8,'#9b7955');rect(x+10,13,68,H-26,'#73573e');rect(x+15,19,58,H-38,'#a5845f');for(let n=0;n<6;n++)rect(x+20+n*8,24,1,H-48,'#8e6e4f')}
  rect(0,0,W,7,'#c0a27a');rect(0,H-8,W,8,'#493c32')
 }else if(type==='windowview'){
  const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#86bbd6');sky.addColorStop(1,'#e1e9d8');g.fillStyle=sky;g.fillRect(0,0,W,H);
  g.fillStyle='#849f91';g.beginPath();g.moveTo(0,H*.70);for(let x=0;x<=W;x+=40)g.lineTo(x,H*.58-Math.sin(x*.021)*23-Math.sin(x*.047)*9);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  g.fillStyle='#65895c';g.beginPath();g.moveTo(0,H*.79);for(let x=0;x<=W;x+=35)g.lineTo(x,H*.74-Math.sin(x*.03)*12);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  for(let n=0;n<9;n++){const x=20+n*50,y=H*.65+Math.sin(n)*13;rect(x,y,5,50,'#596d48');g.fillStyle=n%2?'#477657':'#587f55';g.beginPath();g.arc(x+2,y,16,0,Math.PI*2);g.fill()}
  rect(0,0,W,H*.012,'#b9d1da')
 }else if(type==='noticeboard'){
  rect(0,0,W,H,'#765c41');rect(7,7,W-14,H-14,'#ad936f');
  for(let n=0;n<4;n++){const x=20+n%2*207,y=18+Math.floor(n/2)*110;rect(x,y,184,96,n%2?'#dce4d8':'#f1e6c6');rect(x+8,y+7,168,12,'#567678');for(let j=0;j<4;j++)rect(x+10,y+29+j*12,140-(j%2)*30,3,'#9c9b8e');rect(x+84,y+2,10,7,'#ad4946')}
 }else if(type.startsWith('monitor')){
  const n=Number(type.slice(7))||0;rect(0,0,W,H,'#0c2434');rect(0,0,W,30,'#263f52');label(['ACADEMY / CODE','SCIENCE / LAB','MATHS / GRAPH'][n],13,22,17,'#a6e2eb');
  for(let i=0;i<3;i++)rect(W-14-i*13,10,7,7,['#e7bd72','#6bc6a8','#d47270'][i]);
  rect(0,30,87,H-30,'#162d3e');for(let r=0;r<6;r++){rect(9,43+r*23,8,8,'#e0ad65');rect(24,44+r*23,52-r%3*9,6,'#617d8a')}
  if(n===0){const lines=['let score = 0;','for (let i = 0; i < 5; i++)','  score = score + 1;','}','','print(score);'];for(let i=0;i<lines.length;i++){label(String(i+1),100,55+i*23,12,'#71919a');label(lines[i],125,55+i*23,16,['#82d6df','#e7c888','#a9da8f'][i%3])}}
  else{rect(108,43,314,158,'#11212c');for(let i=0;i<6;i++)rect(111+i*50,49,1,145,'#324d59');for(let i=0;i<5;i++)rect(112,50+i*34,300,1,'#324d59');g.beginPath();g.strokeStyle=n===2?'#e7c76d':'#62cfb9';g.lineWidth=4;for(let i=0;i<8;i++){const X=117+i*41,Y=186-(n===2?i*i*2.35:20+Math.sin(i*.66)*31+i*10);i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke();label(n===2?'y = x²':'TRIAL DATA',117,222,16,'#bde9e2')}
  rect(0,H-8,W,8,'#22576a');
 }else if(server||tower){
  rect(7,7,W-14,H-14,'#2c3b42');
  const count=server?8:4,slot=server?48:71;
  for(let i=0;i<count;i++){const y=21+i*slot;rect(20,y,W-40,slot-8,'#15232b');for(let k=0;k<8;k++)rect(31+k*16,y+11,8,4,'#586b71');rect(W-55,y+9,12,8,i%3===0?'#dca55b':'#60c4a4');rect(W-38,y+9,6,6,'#8bd6ef')}
  if(tower){rect(22,H-94,W-44,70,'#13232a');for(let i=0;i<7;i++)rect(34,H-82+i*8,W-68,3,'#485b63');rect(25,H-24,18,4,'#88bdca')}
 }else if(locker){rect(7,7,W-14,H-14,'#6b8580');rect(15,15,W-30,H-30,'#536e69');for(let i=0;i<7;i++)rect(46,45+i*12,W-92,5,'#2b4240');rect(170,205,16,46,'#a7b3a5');rect(26,H-45,38,12,'#bac5ad')}
 else if(type==='certificate'){rect(5,5,W-10,H-10,'#b78d49');rect(15,15,W-30,H-30,'#f1e4c4');label('ACADEMY',W/2,80,22,'#674c35','center');for(let i=0;i<6;i++)rect(38,120+i*27,W-76-i%2*20,3,'#a19478');rect(90,335,60,55,'#ac793d');label('★',W/2,375,42,'#e9ca76','center')}
 else{const name=type.split(':').slice(1).join(':');rect(6,6,W-12,H-12,'#d1b888');rect(11,11,W-22,H-22,'#24434a');label(type.startsWith('station')?'ACADEMY STATION':'SECRET ACADEMY',W/2,36,16,'#adcece','center');label(name,W/2,94,25,'#f5e1aa','center');
  if(type.startsWith('station')){rect(116,122,208,65,'#417c82');label('INTERACT  ▶',W/2,162,28,'#fff2ce','center')}
  else{const colors=['#68b9ad','#e3b66b','#76a5cb'];for(let i=0;i<3;i++){rect(30+i*132,122,116,75,'#1a3036');rect(46+i*132,166-i*9,83,16+i*9,colors[i]);rect(46+i*132,134,64,5,'#a7c7c4')}label('LEARN  ·  PRACTISE  ·  GROW',W/2,219,16,'#d7e4dc','center')}
 }
 bb57ArtCache.set(key,cv);return cv
};

function bb46AcademyScene(){
 const scene={region:'haven',reg:{...HQ_REGIONS.haven,ground:'#5e854d',sky:'#a7cddf',hills:'#547a64'},limit:25,spawn:{x:0,z:13},boxes:[],bb60Targets:[]};
 const B=(x,y,z,w,h,d,col,solid=false,kind='',label='')=>hqBox(scene,x,y,z,w,h,d,col,solid,kind,label);
 const bind=(boxes,id,label,subject='')=>{if(!boxes.length)return;const first=boxes[0],target={kind:'item',secretActivity:id,label,subject,boxes,x:first.x,z:first.z,y:first.y};for(const b of boxes)b.bb60Target=target;scene.bb60Targets.push(target);return target};
 const group=(start,id,label,subject='')=>bind(scene.boxes.slice(start),id,label,subject);
 const wall='#817e6e',trim='#364c4b',wood='#946841',metal='#324952',cream='#e6d6ad';
 const sign=(x,y,z,w,h,d,face,label)=>{const a=B(x,y,z,w,h,d,'#24373b');a.artSide=face;a.art='secret:'+label;return a};
 const art=(x,y,z,w,h,d,face,key)=>{const a=B(x,y,z,w,h,d,'#24353c');a.artSide=face;a.art='secret57:'+key;return a};
 const chair=(x,z,dir,col='#38576a')=>{B(x,.50,z,.62,.12,.61,col,true);B(x,.62,z-dir*.27,.62,.58,.12,col);B(x,.18,z,.12,.32,.12,'#586b71');B(x,.13,z,.68,.07,.10,'#36454b');B(x,.13,z,.10,.07,.68,'#36454b');};
 const pc=(x,z,dir,active=false,n=0)=>{const start=scene.boxes.length;
  const top=B(x,.84,z,1.83,.105,.87,'#a9b0ab',true,active?'item':'',active?'COMPUTER LAB':'');if(active)top.secretActivity='lab';
  for(const dx of [-.78,.78])for(const dz of [-.32,.32])B(x+dx,.16,z+dz,.10,.68,.10,'#53636a',true);
  B(x,.74,z-dir*.34,1.60,.10,.10,'#35454d'); // cable tray
  B(x+.60,.15,z-dir*.12,.34,.61,.58,'#26343e',true);
  art(x+.60,.19,z+dir*.18,.28,.52,.025,dir>0?'zMax':'zMin','tower');
  B(x-.10,.95,z-dir*.15,.48,.045,.30,'#35444c');B(x-.10,.99,z-dir*.20,.10,.27,.11,'#627178');
  B(x-.10,1.15,z-dir*.20,1.12,.70,.105,'#111a21');
  art(x-.10,1.205,z-dir*.20+dir*.061,1.02,.57,.018,dir>0?'zMax':'zMin','monitor'+(n%3));
  B(x-.10,1.163,z-dir*.20+dir*.067,.07,.018,.02,'#9cc7c0');
  B(x-.16,.95,z+dir*.24,.73,.041,.27,'#273842');for(let row=0;row<3;row++)B(x-.16,.994,z+dir*(.15+row*.063),.63,.012,.043,'#687980');
  B(x+.44,.949,z+dir*.25,.23,.012,.28,'#344e5b');B(x+.44,.962,z+dir*.25,.125,.055,.18,'#181f28');
  if(!active)chair(x,z+dir*1.04,-dir);group(start,'lab',active?'COMPUTER LAB':['PHYSICS COMPUTER','PROGRAMMING COMPUTER','ROBOTICS COMPUTER'][n%3],active?'':['Physics','Programming','Robotics'][n%3]);return top
 };
 const station=(x,z,label,id,col)=>{
  if(id==='lab')return pc(x,z,1,true,1);
  const start=scene.boxes.length,a=B(x,.14,z,1.45,.64,.62,col,true,'item',label);a.secretActivity=id;
  B(x,.12,z,1.51,.10,.68,'#343c39');B(x,.78,z,1.54,.09,.71,'#b7a182');
  B(x,.88,z-.12,1.20,.49,.12,'#24343d');art(x,.92,z-.035,1.08,.40,.025,'zMax','station:'+label);group(start,id,label);return a
 };
 // Central gallery, six distinct rooms with open gateways, roof, masonry, windows and an outdoor garden.
 B(0,.01,-1,24,.10,22,'#b8b2a1');B(0,.12,-1,3.8,.025,22,'#385257');
 for(const k of [-1,1])B(k*1.78,.151,-1,.09,.014,21.8,'#c4b58a');
 for(let z=-10;z<=9;z+=2)B(0,.151,z,3.55,.012,.025,'#4d676a');
 for(const z of [-8,-4,0,4,8]){B(0,3.25,z,1.65,.13,.43,'#3b4e54');B(0,3.21,z,1.48,.055,.34,'#f8f2d4');}
 for(const z of [-12,10]){for(const k of [-1,1])B(k*7.0,.12,z,10,3.35,.25,wall,true);B(0,2.7,z,4,0.77,.25,wall,true)}
 for(const k of [-1,1]){
  B(k*12,.12,-1,.27,3.35,22,wall,true);
  for(const z of [3,-4])B(k*7,.12,z,10,3.35,.25,wall,true);
  for(const r of bb46Rooms.filter(q=>Math.sign(q.x)===k)){
   const z=r.z,range=r.z===6.5?[3,10]:r.z===-.5?[-4,3]:[-12,-4],lo=range[0],hi=range[1];
   for(const [a,b] of [[lo,z-1.10],[z+1.10,hi]])B(k*2,.12,(a+b)/2,.23,3.35,b-a,wall,true);
   B(k*2,2.55,z,.28,.92,2.20,trim,true);
   B(r.x,.12,z,9.7,.045,hi-lo-.3,r.color);
   // Skirting, open doorway casing, ceiling luminaire and wall learning sign.
   B(k*11.79,.16,(lo+hi)/2,.08,.17,hi-lo-.24,'#514f45');
   art(k*11.77,.34,(lo+hi)/2,.035,.67,hi-lo-.34,k<0?'xMax':'xMin','wallpanel');
   B(k*11.74,1.02,(lo+hi)/2,.075,.08,hi-lo-.32,'#bca07c');
   // Gallery-facing wall strips and inset noticeboards; the doorway stays open.
   for(const a of [-1,1]){const edge=a<0?lo:hi,door=z+a*1.12,span=Math.abs(edge-door);if(span>.35){const mid=(edge+door)/2;art(k*1.855,.29,mid,.025,.66,span-.1,k<0?'xMax':'xMin','wallpanel')}}
   bind([art(k*1.84,1.25,z+2.0,.035,.67,1.02,k<0?'xMax':'xMin','noticeboard')],r.id,r.name);
   for(const a of [-1,1])B(k*1.85,.13,z+a*1.12,.15,2.50,.11,'#c1ae83');
   B(k*1.85,2.56,z,.14,.12,2.28,'#c1ae83');
   B(r.x,3.12,z,2.30,.10,.52,'#43595c');B(r.x,3.07,z,2.13,.052,.42,'#fff2d6');
   bind([art(k*11.76,1.10,z+1.83,.035,.92,1.28,k<0?'xMax':'xMin','poster:'+r.name)],r.id,r.name);
   bind([sign(k*1.83,2.60,z,.08,.63,2.18,k<0?'xMax':'xMin',r.name)],r.id,r.name);
   B(r.x,3.2,z,7.6,.12,.17,'#e7dcb6');
  }
  for(const z of [-8,-1,6.5]){B(k*11.83,1.26,z,.085,1.06,2.7,'#8dc0c8');art(k*11.765,1.29,z,.025,.98,2.57,k<0?'xMax':'xMin','windowview');B(k*11.72,1.20,z,.24,.08,2.83,'#d7c8aa');for(const off of [-1.25,0,1.25])B(k*11.73,1.22,z+off,.10,1.14,.085,trim);B(k*11.74,1.75,z,.10,.08,2.7,trim)}
  for(const x of [3.0,11.3])B(k*x,.12,10.32,.37,3.6,.42,trim,true)
 }
 B(0,3.45,-1,24.6,.34,22.7,'#45555b');B(0,3.79,-1,24.9,.15,23,'#2e3e44');
 sign(0,2.77,10.18,3.8,.56,.10,'zMax','SECRET ACADEMY');
 B(0,.03,14,3.5,.07,8,'#b7b18b');
 for(const r of bb46Rooms)station(r.x,r.z-1.5,r.name,r.id,r.color);
 // Library: bookcases, coloured book spines and reading benches.
 for(const x of [-10.7,-9.0,-5.7]){const start=scene.boxes.length;B(x,.12,9.05,1.45,2.2,.52,wood,true);for(let n=0;n<3;n++){B(x,.24+n*.66,8.75,1.43,.07,.07,'#d0a669');for(let j=0;j<7;j++)B(x-.59+j*.18,.32+n*.66,8.75,.13,.43,.075,['#3d6878','#9e4642','#b89143','#4f794e'][j%4])}group(start,'library','BROWSE BOOKSHELF')}
 const readingStart=scene.boxes.length;B(-7,.13,7.7,2.4,.51,.55,'#664d36',true);B(-7,.64,7.7,2.42,.09,.56,'#b38b5e');
 B(-4.1,.81,8.0,1.45,.10,.78,'#b78d5a',true);for(const dx of [-.58,.58])for(const dz of [-.28,.28])B(-4.1+dx,.15,8.0+dz,.09,.66,.09,'#644b3b');
 B(-4.33,.92,8.0,.38,.07,.29,'#536f80');B(-4.33,.995,8.0,.35,.025,.27,'#f4e3ba');B(-3.85,.92,8.0,.28,.05,.38,'#943f3f');
 chair(-4.1,7.07,1,'#805e47');art(-7,1.80,9.79,1.80,.84,.03,'zMin','poster:READ · THINK · LEARN');group(readingStart,'library','READ A BOOK');
 // Lab: workstations, laptops, server cabinets.
 for(const [i,x] of [4,7,10].entries())pc(x,9.0,-1,false,i);
 for(const z of [4.1,5.4]){const start=scene.boxes.length;B(10.9,.12,z,.78,2.37,1.05,'#263944',true);art(10.49,.20,z,.025,2.19,.95,'xMin','server');B(10.47,.30,z+.42,.045,1.9,.055,'#71818a');group(start,'lab','SERVER · PROGRAMMING','Programming')}
 bind([art(7,1.86,9.81,2.6,.69,.035,'zMin','poster:COMPUTER SCIENCE')],'lab','COMPUTER SCIENCE','Programming');
 // Workshop: tool bench, material samples and science apparatus.
 const workshopStart=scene.boxes.length;B(-10,.12,1.9,2.4,.85,.82,wood,true);B(-10,.98,2.1,2.5,1.05,.08,'#45595c');for(let j=0;j<7;j++)B(-11+j*.32,1.18,2.03,.12,.54,.05,j%2?'#b8c2c0':'#b28b4d');
 for(let i=0;i<4;i++){B(-10.6+i*.4,.98,1.65,.29,.26,.29,['#b66846','#8e9697','#b8a47a','#638b8d'][i])}
 art(-10,1.24,2.045,2.18,.66,.02,'zMin','poster:TOOLS & MATERIALS');
 group(workshopStart,'workshop','TOOLS & MATERIALS');const scienceStart=scene.boxes.length;B(-5.0,.84,1.85,1.40,.12,.72,'#a7a995',true);for(const dx of [-.59,.59])B(-5+dx,.15,1.85,.13,.68,.55,'#46585d');
 B(-5.2,.96,1.91,.28,.07,.28,'#40535b');B(-5.2,1.03,1.91,.07,.46,.08,'#75868b');B(-5.2,1.40,1.80,.12,.10,.26,'#364850');B(-4.76,.96,1.88,.18,.26,.18,'#6abaaf');group(scienceStart,'lab','SCIENCE APPARATUS','Chemistry');
 // Barracks: bunk beds and lockers.
 const barracksStart=scene.boxes.length;for(const x of [4.2,9.8]){for(const y of [.35,1.37]){B(x,y,1.75,1.15,.22,2.1,'#57716c',true);B(x,y+.22,2.37,1.04,.12,.49,cream)}for(const dx of [-.50,.50])for(const dz of [-.91,.91])B(x+dx,.12,1.75+dz,.09,1.76,.09,metal,true)}
 for(let i=0;i<3;i++){const z=-3.3+i*.93;B(10.8,.12,z,.65,2.1,.81,'#52706c',true);art(10.46,.23,z,.025,1.82,.72,'xMin','locker');B(10.43,1.03,z+.22,.05,.13,.07,'#b4b9ac')}
 for(const x of [4.2,9.8])for(const y of [.57,1.59]){B(x,y,1.47,1.03,.095,1.38,'#6e897e');B(x,y+.10,2.35,.86,.10,.34,'#e4d7b6')}
 B(7,.13,1.9,1.62,.38,.54,'#81634d',true);B(7,.52,1.9,1.67,.08,.56,'#9a805e');art(7,1.6,2.84,1.95,.75,.03,'zMin','poster:TEAMWORK & RESPECT');group(barracksStart,'operators','MANAGE OPERATORS');
 // Trophy room: plinths, cups, certificates and rank board.
 const mastered=academyBooks.filter(b=>learned(b.id)).length,rank=mastered>=30?'LEGENDARY SCHOLAR':mastered>=20?'MASTER SCHOLAR':mastered>=10?'SCHOLAR':mastered>=5?'SPECIALIST':mastered>=2?'APPRENTICE':'RECRUIT';
 const trophyStart=scene.boxes.length;sign(-7,1.55,-11.80,4,.79,.09,'zMax',rank);
 art(-10.9,1.25,-8.25,.04,1.08,1.53,'xMax','certificate');art(-10.9,1.25,-6.47,.04,1.08,1.53,'xMax','certificate');
 B(-5.0,.13,-6.34,1.70,.43,.48,'#674b3c',true);B(-5.0,.57,-6.34,1.75,.09,.52,'#ba9b69');
 for(let i=0;i<5;i++){const x=-10+i*1.5;B(x,.12,-10.65,1.05,.74,.8,'#66533d',true);B(x,.86,-10.65,.48,.12,.43,'#c7a250');if(mastered>i){B(x,1.0,-10.65,.14,.40,.14,'#debd67');B(x,1.37,-10.65,.47,.25,.43,'#edc85f')}}
 group(trophyStart,'trophy','CERTIFICATES & ACHIEVEMENTS');
 // Dog training: low agility bars, obstacle markers and a mat.
 const dogStart=scene.boxes.length;
 B(8.9,.15,-9.5,2.6,.10,2.0,'#426a60');for(const x of [8.0,9.0,10.0])B(x,.255,-9.5,.035,.012,1.92,'#96b3a0');
 B(10.9,.12,-10.7,.63,.40,1.32,'#94754d',true);B(10.9,.54,-10.7,.70,.08,1.38,'#b7a278');art(10.56,.60,-10.7,.03,.35,1.17,'xMin','poster:DOG CARE');
 for(const x of [8.5,9.2]){B(x,.15,-10.8,.42,.13,.42,'#6b8586');B(x,.28,-10.8,.32,.035,.32,x<9?'#9a7c49':'#7bbbd0');}
for(const z of [-6.4,-9.5]){for(const x of [4.2,5.5])B(x,.12,z,.10,.77,.10,'#d6a467',true);B(4.85,.70,z,1.40,.10,.12,'#e3ce8f')}
 group(dogStart,'dogs','DOG TRAINING');
 // Garden: meditation deck, shallow ornamental pond, benches and trees.
 B(0,.025,-16.3,6.0,.10,6.1,'#b8b79c');bind([B(0,.14,-17.4,2.25,.12,1.65,'#527d69')],'zen','MEDITATION MAT');station(0,-18.7,'MEDITATION GARDEN','zen','#476960');
 bind([sign(0,1.74,-19.09,2.5,.52,.10,'zMax','MEDITATION GARDEN')],'zen','MEDITATION GARDEN');
 for(const k of [-1,1]){B(k*4.6,.02,-17,2.8,.09,3.1,'#719b9b');B(k*3.1,.13,-17,.16,.17,3.1,'#9b9d8b');B(k*6.1,.13,-17,.16,.17,3.1,'#9b9d8b');B(k*4.6,.13,-18.55,3,.17,.16,'#9b9d8b');B(k*4.6,.13,-15.45,3,.17,.16,'#9b9d8b');bind([B(k*4.6,.15,-13.5,2.1,.44,.55,wood,true)],'zen','MEDITATION BENCH')}
 // More detailed meditation decking and planters, kept outside travel lanes.
 for(let z=-19.2;z<=-13.6;z+=.52)B(0,.135,z,5.8,.014,.025,'#92977d');
 for(const k of [-1,1]){bind([B(k*4.6,.59,-13.75,2.02,.53,.10,'#916842')],'zen','MEDITATION BENCH');for(const x of [k*2.7,k*6.6]){B(x,.12,-19.2,.63,.44,.63,'#926d51',true);B(x,.56,-19.2,.72,.52,.72,'#668b57')}}
 for(const k of [-1,1]){
  for(const z of [-14.45,-18.95]){B(k*2.9,.13,z,.16,1.35,.16,'#3f504a',true);B(k*2.9,1.48,z,.34,.36,.34,'#d9c58b');B(k*2.9,1.84,z,.47,.12,.47,'#3a4b46')}
  B(k*5.7,.12,-12.95,1.9,.28,.62,'#a19a82',true);B(k*5.7,.40,-12.95,1.94,.18,.66,'#75664c');for(const dx of [-.62,0,.62])B(k*5.7+dx,.57,-12.95,.49,.43,.48,'#61834f')
 }
 for(let i=0;i<14;i++){const k=i%2?1:-1,x=k*(14+(i%3)*2.1),z=-19+Math.floor(i/2)*5;B(x,0,z,.42,2.7,.42,'#745d42',true);B(x,2.25,z,2.35,2.15,2.35,'#47784e')}
 return scene
}
function bb46ReturnAcademy(){
 const r=bb46AcademyReturn;if(!r)return;bb46AcademyReturn=null;
 $('academyClose').textContent='×  CLOSE';$('menu').hidden=true;$('hqWalkPanel').hidden=false;paused=true;hqRoam=r;
 r.keys.clear();r.touch={x:0,y:0};r.previous=[];r.armed=false;r.last=0;r.lastDraw=0;stopInput();clearPadFocus();padScope='';
 $('hqWalkTime').textContent=academyBooks.filter(b=>learned(b.id)).length+' courses mastered · explore freely';
 $('hqWalkAction').focus?.({preventScroll:true})
}
function bb46AcademyOpen(){
 if(mode!=='menu'||$('menu').hidden||hqRoam||accountLayer?.isOpen())return;
 $('menu').hidden=true;hqWalkStart(bb46AcademyScene(),'academy',()=>{$('menu').hidden=false;paused=false;academyStatus()});
 $('hqWalkTime').textContent=academyBooks.filter(b=>learned(b.id)).length+' courses mastered · explore freely';
}
const bb46BaseInteract=hqInteract;
hqInteract=function(target=null){
 const r=hqRoam,b=r?.kind==='academy'&&r.scene.bb60Targets?.includes(target)?target:hqNearby();if(r?.kind!=='academy'||!b?.secretActivity)return bb46BaseInteract();
 const id=b.secretActivity;r.bb60Activity=id;bb46AcademyReturn=r;hqRoam=null;r.keys.clear();stopInput();$('hqWalkPanel').hidden=true;$('menu').hidden=false;
 if(id==='dogs'){dogOpen();if($('dogPanel').hidden){bb46ReturnAcademy();return}if(dog.adopted&&!dog.lost)dogAction('train');return}
 if(id==='operators'){openOperators();if($('shop').hidden){bb46ReturnAcademy();return}$('menu').hidden=true;$('shopDeploy').hidden=true;return}
 academyOpen();if($('academy').hidden){bb46ReturnAcademy();return}
 $('academyClose').textContent='× BACK TO SECRET ACADEMY';
 if(id==='zen'){academyView='zen';renderAcademy()}
 else if(id==='trophy')academyAction('certificates');
 else if(id==='lab'){if(b.subject&&academyBooks.some(q=>q.category===b.subject))academyCollectionList(b.subject);else bb60LabHub()}
 else if(id==='workshop')academyCollectionList('Construction & Trades');
};
$('hqWalkAction').onclick=()=>hqInteract();
const bb46AcademyClose=academyClose;
academyClose=function(...args){const out=bb46AcademyClose(...args);if(bb46AcademyReturn&&$('academy').hidden)bb46ReturnAcademy();return out};
$('academyClose').onclick=()=>academyClose();
const bb46DogClose=dogClose;dogClose=function(...args){const out=bb46DogClose(...args);if(bb46AcademyReturn&&$('dogPanel').hidden)bb46ReturnAcademy();return out};$('dogClose').onclick=()=>dogClose();
const bb46ShopClose=closeShop;closeShop=function(...args){const out=bb46ShopClose(...args);if(bb46AcademyReturn&&$('shop').hidden)bb46ReturnAcademy();return out};$('shopClose').onclick=()=>closeShop();
const bb46AcademyActionBase=academyAction;
academyAction=function(action){if(bb46AcademyReturn&&action==='practice'){bb46AcademyReturn=null;$('academyClose').textContent='×  CLOSE'}if(bb46AcademyReturn&&action==='progress'){bb46AcademyClose();if(!learningOpenPanel())bb46ReturnAcademy();return}return bb46AcademyActionBase(action)};
const bb46LearningClose=learningClosePanel;learningClosePanel=function(goLibrary=false){const out=bb46LearningClose(goLibrary);if(bb46AcademyReturn){if(goLibrary&&!$('academy').hidden)$('academyClose').textContent='× BACK TO SECRET ACADEMY';else if(!goLibrary)bb46ReturnAcademy()}return out};
$('secretAcademyOpen').onclick=bb46AcademyOpen;


/* V47: four additional replayable Jungle contracts, using existing arena buildings and crossings. */
const bb47Jobs={
 bbultimate:{name:'Operation Iron Horizon',desc:'Recover an access key, secure a new weapons factory, pass a rotating Academy science course, unlock the fictional ultimate launcher and disable the giant Morfia command fortress.',pay:6400,time:1200,stat:'salvages'},
 bbsurvival:{name:'Operation Jungle Survival',desc:'Find shelter, locate safe drinking water and collect three food supplies. Return to the shelter.',pay:2200,time:600,stat:'salvages'},
 bbpuppies:{name:'Operation Puppy Rescue',desc:'Rescue four dogs from a fictional illegal puppy farm. Both crossings collapse behind you. Study the ten-page bridge guide, pass five questions, repair the rope bridge and escort the dogs home.',pay:4200,time:850,stat:'rescues'},
 bbrocket:{name:'Operation Rocket Factory',desc:'Recover an access key, take over the existing factory and finish the fictional defence-system simulation with safety and programming questions.',pay:3800,time:800,stat:'salvages'},
 bbvalues:{name:'Operation Respect · Andrew Late',desc:'A wholly fictional influencer character voluntarily surrenders in the mansion. Complete the respectful relationships course. If the fictional character refuses to cooperate, escort him to a secure fictional prison.',pay:3500,time:800,stat:'rescues'}
};
for(const [id,j] of Object.entries(bb47Jobs))JOBS[id]={...j,kind:id,map:JUNGLE_MAP};
const bb47Selected=()=>match==='contract'&&!!bb47Jobs[jobSelected?.kind];
const bb47Active=()=>mode==='play'&&map===JUNGLE_MAP&&match==='contract'&&!!bb47Jobs[jobRun?.kind];
let bb47Blocks=[];
function bb47Cleanup(){bb52RestorePlots();if(!bb47Blocks.length)return;for(const b of bb47Blocks){const a=arenas[JUNGLE_MAP].blocks,i=a.indexOf(b);if(i>=0)a.splice(i,1)}bb47Blocks=[];navCache.clear();menuMeshPending=true}
// Launch these contracts immediately, just like the original lobby campaign buttons.
const bb49CampaignButtons=new Map();
function bb49LaunchCampaign(id){
 const j=JOBS[id],b=bb49CampaignButtons.get(id);
 if(!j||mode!=='menu'||accountLayer?.isOpen()||briefingState)return false;
 jobSelected=null;selectMatch('contract');jobSelected=j;map=JUNGLE_MAP;lastBattleMap=map;
 buildMap();syncMapChoices();
 document.querySelectorAll('[data-match],[data-bb47job]').forEach(x=>{x.classList.toggle('active',x===b);if(x.hasAttribute('data-bb47job'))x.setAttribute('aria-pressed',String(x===b))});
 $('menuEyebrow').textContent='JUNGLE CAMPAIGN';$('title').textContent=j.name.toUpperCase();$('menuSub').textContent=j.desc;$('play').innerHTML='START CAMPAIGN · EARN CASH ▶';
 lobbyFoldLabels();
 // Standard launch path preserves recovery prompts, operator checks and the selected job.
 startFromUI(true);return mode==='play';
}
const bb49FoldLabels=lobbyFoldLabels;
lobbyFoldLabels=function(...args){const result=bb49FoldLabels(...args);if(match==='contract'&&bb49CampaignButtons.has(jobSelected?.kind))$('foldModeValue').textContent=jobSelected.name;return result};
const bb49SelectMatch=selectMatch;
selectMatch=function(...args){const result=bb49SelectMatch(...args);for(const b of bb49CampaignButtons.values()){b.classList.remove('active');b.setAttribute('aria-pressed','false')}return result};
bridgeButton.dataset.bb47job='bridgebuild';bridgeButton.setAttribute('aria-pressed','false');bb49CampaignButtons.set('bridgebuild',bridgeButton);bridgeButton.onclick=()=>bb49LaunchCampaign('bridgebuild');
for(const [id,j] of Object.entries(bb47Jobs)){
 const b=document.createElement('button');b.type='button';b.className='choice';b.dataset.bb47job=id;b.textContent='EARN CASH · '+j.name;b.setAttribute('aria-pressed','false');
 const small=document.createElement('small');small.textContent=j.desc;b.append(small);
 (bridgeButton.parentNode||document.querySelector('.game-campaigns')||document.getElementById('foldModeBody')).append(b);
 bb49CampaignButtons.set(id,b);b.onclick=()=>bb49LaunchCampaign(id);
}
const bb47Brief=briefingGoals;briefingGoals=function(){return bb47Selected()?{title:jobSelected.name,gps:true,steps:[jobSelected.desc,'Follow This Way to each marked objective. The new courses pause the action while you learn.']}:bb47Brief()};
const bb47Point=(x,z,label,extra={})=>({...safeGround(x,z),label,done:false,...extra});
const bb47Exact=(p,label,extra={})=>({x:p.x,z:p.z,y:p.y||0,label,done:false,...extra});
function bb47Set(j,p,notice){j.target=p;missionPoints=p?[p]:[];if(notice){announce(notice);showOrderNotice('OBJECTIVE UPDATED',notice)}refreshMissionGuide();objectiveNavHUD()}
function bb47Collect(j,p){if(!p.done)jobCollect(p)}
function bb47DogState(i){return {...makeDog('Rescue '+(i+1)),breed:['labrador','boxer','shepherd','collie'][i],coat:i%4,armor:'',clothes:'',weapon:'',gun:''}}
function bb47Animals(j){j.dogs=Array.from({length:4},(_,i)=>({x:j.farm.x+(i%2?1:-1)*1.25,z:j.farm.z+(i<2?-1:1)*1.10,y:j.farm.y,yaw:0,walk:0,modelScale:.70,stateData:bb47DogState(i)}));}
function bb47Guard(j,x,z,id){const b=makeBot(id);for(const r of [0,1.4,2.8,4.2,6]){let found=false;for(let i=0;i<12;i++){const a=i*Math.PI/6,xx=x+Math.sin(a)*r,zz=z+Math.cos(a)*r,y=floorAt(xx,zz,8,.35);if(inRiver(xx,zz)||blocked(xx,zz,y,.42,1.8))continue;Object.assign(b,{x:xx,z:zz,y,humanEnemy:true,hunter:false,boss:false,objectiveBoss:false,name:'FACTORY GUARD',hp:110,maxHp:110,cooldown:2,enemyWeapon:'rifle',safePose:{x:xx,z:zz,y}});found=true;break}if(found){bots.push(b);j.guards.push(b);return}}}
const bb47Init=initJob;initJob=function(){
 if(!bb47Selected())return bb47Init();bb47Cleanup();const kind=jobSelected.kind;clock=jobSelected.time;
 const j=jobRun={kind,step:0,collectedZones:[],guards:[],target:null,dogs:[],trail:[],course:false};bots=[];
 const spawn=kind==='bbsurvival'?safeGround(48,31):kind==='bbvalues'?safeGround(INSERT_DROP.x,INSERT_DROP.z):safeGround(48,93);
 Object.assign(player,spawn,{yaw:Math.PI,vy:0,inv:Math.max(player.inv||0,5)});
 if(kind==='bbsurvival'){j.shelter=bb47Exact(JUNGLE_SUPPLY,'FIND SHELTER');j.water=bb47Point(75,21,'SEALED DRINKING WATER');j.food=[bb47Point(53,15,'FOOD CRATE 1'),bb47Point(67,19,'FOOD CRATE 2'),bb47Point(76,6,'FOOD CRATE 3')];j.exit=bb47Exact(JUNGLE_SUPPLY,'RETURN TO SHELTER');bb47Set(j,j.shelter,'FIND A SAFE SHELTER')}
 if(kind==='bbpuppies'){j.farm=bb47Exact(JUNGLE_SUPPLY,'RESCUE FOUR DOGS');j.repair=bb47Point(ROPE_X,CANYON.north-CANYON.ramp-2,'REPAIR ROPE BRIDGE');j.exit=bb47Point(48,91,'FRIENDLY BASE · DOG RESCUE');bb47Animals(j);bb47Set(j,j.farm,'FIND THE PUPPY FARM')}
 if(kind==='bbultimate'){bb52Init(j);return}
 if(kind==='bbrocket'){j.key=bb47Exact(JUNGLE_SUPPLY,'RECOVER ACCESS KEY');j.factory=bb47Exact(BANK_FACTORY,'ROCKET FACTORY · CONTROL ROOM',{bankFactory:true});j.exit=bb47Point(48,91,'FRIENDLY BASE');for(let i=0;i<3;i++)bb47Guard(j,BANK_FACTORY.x+(i-1)*3,BANK_FACTORY.z+5,4700+i);bb47Set(j,j.key,'RECOVER FACTORY ACCESS KEY')}
 if(kind==='bbvalues'){j.key=bb68RoutePoint(48,79,'COLLECT REHABILITATION FILE');j.mansion=bb47Exact(MORFIA_HALL,'ANDREW LATE · MANSION',{insideHQ:true});j.exit=bb47Point(JUNGLE_HQ.x,JUNGLE_HQ.z+67,'RETURN TO BASE');j.person={...j.mansion,yaw:0,walk:0,hp:100};bb64PrisonInit(j);bb68RespectRoute(j);bb47Set(j,j.key,'RECOVER THE CASE FILE')}
};
const bb47Assets=initAssets;initAssets=function(){if(bb47Active()){captureAssets=[];return}return bb47Assets()};
const bb47Air=jungleAirEligible;jungleAirEligible=function(){return !bb47Active()&&bb47Air()};
const bb47Rc=bbRCEligible;bbRCEligible=function(){return !bb47Active()&&bb47Rc()};
const bb47Giant=giantHunterSpawn;giantHunterSpawn=function(...a){if(jobRun?.kind!=='bbsurvival')return bb47Giant(...a)};const bb47Canopy=addJungleCanopyHunters;addJungleCanopyHunters=function(...a){if(jobRun?.kind!=='bbsurvival')return bb47Canopy(...a)};const bb47Patrol=initJunglePatrols;initJunglePatrols=function(...a){if(jobRun?.kind!=='bbsurvival')return bb47Patrol(...a)};
const bb47Infantry=initJungleInfantry;initJungleInfantry=function(...a){if(jobRun?.kind!=='bbsurvival')return bb47Infantry(...a)};
const bb47Snipers=roamingSnipers;roamingSnipers=function(...a){if(jobRun?.kind!=='bbsurvival')return bb47Snipers(...a)};
const bb47Fort=fortSpawnGunners;fortSpawnGunners=function(...a){if(jobRun?.kind!=='bbsurvival')return bb47Fort(...a)};
const bb47Reset=resetWorld;resetWorld=function(...a){bb47Cleanup();return bb47Reset(...a)};
const bb47Lobby=lobby;lobby=function(...a){const ret=bb47Lobby(...a);if(mode!=='play')bb47Cleanup();return ret};
function bb47Break(j){j.logBroken=true;j.ropeBroken=true;const blocks=arenas[JUNGLE_MAP].blocks;
 for(const x of [CANYON.x,ROPE_X])for(const z of [CANYON.north-1,CANYON.south+1]){const b=[x,z,8.0,3.8,.65,0,'bb47BridgeBarrier'];bb47Blocks.push(b);blocks.push(b)}
 navCache.clear();buildMap(true);
}
function bb47Repair(j){j.ropeBroken=false;for(const b of [...bb47Blocks])if(Math.abs(b[0]-ROPE_X)<1){const a=arenas[JUNGLE_MAP].blocks,i=a.indexOf(b);if(i>=0)a.splice(i,1);bb47Blocks.splice(bb47Blocks.indexOf(b),1)}navCache.clear();buildMap(true)}
const bb47Log=fallenLogCrossingGeometry;fallenLogCrossingGeometry=function(...a){if(bb47Active()&&jobRun.logBroken){for(const z of [CANYON.north-2,CANYON.south+2])box(CANYON.x,.05,z,6,1.3,4,'#78553a');return}return bb47Log(...a)};
const bb47Rope=canyonBridgeGeometry;canyonBridgeGeometry=function(...a){if(bb47Active()&&jobRun.ropeBroken)return finaleRopeRuins();return bb47Rope(...a)};
const bb47RouteBlock=canyonBlocked;canyonBlocked=function(x,z,r=0){if(bb47Active()&&z>CANYON.north-r&&z<CANYON.south+r&&(jobRun.logBroken&&Math.abs(x-CANYON.x)<CANYON.half+r||jobRun.ropeBroken&&Math.abs(x-ROPE_X)<CANYON.half+r))return true;return bb47RouteBlock(x,z,r)};
function bb47Follow(j,dt,actors){
 if(!actors.length||capturedAirborne()||playerChute)return;
 const q={x:player.x,z:player.z,y:player.y||0,yaw:player.yaw},last=j.trail.at(-1);
 if(!last||dist(last,q)>.55||Math.abs(last.y-q.y)>.35){j.trail.push(q);if(j.trail.length>90)j.trail.shift()}
 for(let i=0;i<actors.length;i++){const a=actors[i],t=j.trail[Math.max(0,j.trail.length-3-i*2)]||q,d=dist(a,t),k=Math.min(1,dt*6.2/Math.max(.01,d));
 if(d>.14){a.yaw=Math.atan2(t.x-a.x,t.z-a.z);a.x+=(t.x-a.x)*k;a.z+=(t.z-a.z)*k;a.y+=(t.y-a.y)*Math.min(1,dt*8);a.walk=(a.walk||0)+dt*7}else a.walk=0;
 }
}
const bb47BridgePages=[
 ['1 · Survey the crossing','Stay away from the broken span. Inspect the scene from a safe bank. A real bridge repair requires a qualified engineer.'],
 ['2 · Understand the span','The span is the distance between its supports. A longer span needs a different engineered design.'],
 ['3 · Foundations and anchors','These support the structure and transfer loads into suitable ground. Conditions must be assessed by specialists.'],
 ['4 · Tension','Tension is a pulling force. Suspension bridge cables work in tension.'],
 ['5 · Compression','Compression is a squeezing force. Supports can transfer compression to the ground.'],
 ['6 · Deck and load','The deck carries people and equipment. Engineers specify its safe load rating.'],
 ['7 · Water and weather','Flooding, erosion, wind and damaged materials can make a crossing unsafe.'],
 ['8 · Safety barriers','Guardrails help protect crossing users. Never rely on damaged ropes or improvised repairs in real life.'],
 ['9 · Inspection','Competent inspectors check the complete bridge before it is opened.'],
 ['10 · Safe crossing','The game repair is simulated. Once the virtual engineer approves the crossing, escort the dogs across the repaired rope bridge.']
];
const bb47BridgeQuiz=[
 ['What is the span?','Distance between supports','Colour of the deck','Span measures distance.'],
 ['What force pulls on a cable?','Tension','Compression','Tension is pulling.'],
 ['What is compression?','A squeezing force','A pulling force','Compression squeezes.'],
 ['Why use guardrails?','Reduce the risk of falling','Make the bridge longer','Guardrails protect users.'],
 ['Who approves a real repair?','Qualified engineers and inspectors','Anyone who finds a rope','Real bridges require professional assessment.'],
 ['What can flooding cause?','Erosion and damage','Automatic strengthening','Floodwater may undermine supports.'],
 ['What carries the users?','The deck','The paint','The deck is the crossing surface.']
];
const bb47RocketPages=[
 ['Design brief','This is a fictional simulation: restore a protective early-warning network, not a real weapon.'],
 ['Sensors','Inputs report the conditions around the simulated base. Test the sensor data before trusting it.'],
 ['Safety logic','Use a safe default: when the system has incomplete information, stop and request human review.'],
 ['Testing','Run a virtual test with no real-world equipment. Confirm safe states and an emergency stop.'],
 ['Defence mode','Complete the simulator checks to restore the fictional base shield and alert network.']
];
const bb47RocketQuiz=[
 ['What should a system do if data is missing?','Stop and ask for review','Act without checking','A safe default prevents mistakes.'],
 ['Which is an input?','A sensor reading','A screen display','Inputs provide information.'],
 ['What does testing help find?','Mistakes in logic','Secret fuel recipes','Tests identify bugs.'],
 ['Who should approve a risky action?','A responsible human','Nobody','Human oversight is essential.'],
 ['What is an emergency stop?','A way to safely halt a system','A way to remove safeguards','Safety controls protect people.']
];
const bb47ValuesPages=[
 ['Respect','Partners are equals. Neither person owns or controls the other.'],
 ['Consent','Consent must be freely given, clear and reversible. A person can say no at any time.'],
 ['Boundaries','Respect privacy, personal space, friendships and choices.'],
 ['Emotional strength','Being able to talk about feelings and ask for help is a strength.'],
 ['Accountability','A sincere apology acknowledges harm and includes changed behaviour.'],
 ['Conflict','Disagree without insults, threats or intimidation. Take a calm break if needed.'],
 ['Independence','Each person has a right to their own interests, choices and goals.'],
 ['Online influence','Question any influencer who promotes contempt, dominance or stereotypes.'],
 ['Healthy masculinity','Courage, kindness, fairness, self-control and responsibility matter more than status.'],
 ['Rehabilitation','People can learn and change. Respectful action over time matters more than promises.']
];
const bb47ValuesQuiz=[
 ['A partner says no. What should happen?','Respect their decision','Keep pressuring them','No must be respected.'],
 ['What shows healthy strength?','Asking for help when needed','Hiding all feelings','Emotional honesty can be courageous.'],
 ['What is accountability?','Accepting responsibility and changing behaviour','Blaming someone else','Accountability involves action.'],
 ['How should partners make decisions?','With mutual respect','One person controls everything','Partners are equal.'],
 ['An influencer mocks women. What is a good response?','Question the message and reject contempt','Copy the behaviour','Think critically and respect people.'],
 ['What should happen during a heated disagreement?','Pause and speak calmly','Use threats','Safety and respect come first.']
];
function bb47Course(j,title,pages,bank,done){
 let page=0,questions=shuffle([...bank]).slice(0,5),index=0,locked=false;j.course=true;
 function read(){if(jobRun!==j)return;const p=pages[page];bbRCScreen(title,'READING · '+(page+1)+' / '+pages.length,p[0]+' — '+p[1]);if(j.kind==='bbvalues'){const art=bb64ValuesArt(page,p);if(art)options.append(art)}if(page>0)button('PREVIOUS',()=>{page--;read()});button(page===pages.length-1?'START FIVE-QUESTION QUIZ':'NEXT PAGE ▶',()=>{if(++page<pages.length)read();else quiz()})}
 function quiz(){if(jobRun!==j||!j.course||modal.hidden)return;locked=false;const q=questions[index];bbRCScreen(title,'QUESTION '+(index+1)+' / 5',q[0]);for(const a of shuffle([q[1],q[2]]))button(a,()=>{if(locked||jobRun!==j||!j.course||modal.hidden)return;if(a!==q[1]){feedback.textContent='Try again. '+q[3];return}locked=true;options.replaceChildren();feedback.textContent='Correct! '+q[3];const expected=index;setTimeout(()=>{if(jobRun!==j||!j.course||modal.hidden||index!==expected)return;if(++index<questions.length){quiz();return}bbRCDismiss();j.course=false;try{const key='bb47-course-'+j.kind;gameStorage.setItem(key,'1');learningRecord(key,5);academyStatus()}catch{}done()},850)})}
 read()
}
function bb47Reach(p){return p&&collectionZoneContains(p)&&Math.abs(player.y-p.y)<1.4}
const bb47Tick=updateJob;updateJob=function(dt){
 if(!bb47Active())return bb47Tick(dt);const j=jobRun;contractClockTick(dt);if(j.course)return true;
 const t=j.target;
 if(j.kind==='bbsurvival'&&bb47Reach(t)){
  bb47Collect(j,t);if(j.step===0){j.step=1;bb47Set(j,j.water,'SHELTER FOUND · FIND SEALED DRINKING WATER')}
  else if(j.step===1){j.step=2;bb47Set(j,j.food[0],'SAFE WATER FOUND · COLLECT THREE FOOD CRATES')}
  else if(j.step>=2&&j.step<5){j.step++;bb47Set(j,j.step===5?j.exit:j.food[j.step-2],j.step===5?'FOOD SECURED · RETURN TO SHELTER':'FOOD CRATE COLLECTED')}
  else{finishMission(true,'JUNGLE SURVIVAL · SHELTER, WATER AND FOOD SECURED');return true}
 }
 if(j.kind==='bbpuppies'){
  if(j.step>=1)bb47Follow(j,dt,j.dogs);
  if(j.step===0&&bb47Reach(t)){bb47Collect(j,t);j.step=1;j.trail=[{x:player.x,z:player.z,y:player.y}];bb47Break(j);bb47Set(j,j.repair,'FOUR DOGS RESCUED · BOTH BRIDGES COLLAPSED · REPAIR THE ROPE BRIDGE');return false}
  if(j.step===1&&bb47Reach(t)&&modal.hidden){bb47Course(j,'ROPE BRIDGE ENGINEERING',bb47BridgePages,bb47BridgeQuiz,()=>{bb47Collect(j,j.repair);bb47Repair(j);j.step=2;bb47Set(j,j.exit,'ROPE BRIDGE REPAIRED · ESCORT DOGS TO BASE')});return true}
  if(j.step===2&&bb47Reach(j.exit)&&j.dogs.every(a=>dist(a,j.exit)<9)){bb47Collect(j,j.exit);finishMission(true,'ALL FOUR PUPPIES SAFELY RESCUED');return true}
 }
 if(j.kind==='bbultimate')return bb52Tick(j,dt);
 if(j.kind==='bbrocket'){
  if(j.step===0&&bb47Reach(t)){bb47Collect(j,t);j.step=1;bb47Set(j,j.factory,'ACCESS KEY COLLECTED · TAKE OVER THE FACTORY')}
  else if(j.step===1&&bb47Reach(t)&&j.guards.every(a=>a.hp<=0)&&modal.hidden){bb58StartCourse(j,j.courseBook||(j.courseBook=bb52ChooseCourse()),()=>{bb47Collect(j,j.factory);j.step=2;bb47Set(j,j.exit,'FACTORY SECURED · ACADEMY COURSE COMPLETE · RETURN TO BASE')});return true}
  else if(j.step===2&&bb47Reach(t)){bb47Collect(j,t);finishMission(true,'ROCKET FACTORY SECURED · DEFENCE SIMULATION COMPLETE');return true}
 }
 if(j.kind==='bbvalues'){
  if(j.step>=2)bb67CartFollow(j,dt);
  if(j.step===0&&bb47Reach(t)){bb47Collect(j,t);if(j.bb68RouteIndex+1<j.bb68Route.length){j.bb68RouteIndex++;bb47Set(j,j.bb68Route[j.bb68RouteIndex],'CHECKPOINT COMPLETE · '+j.bb68Route[j.bb68RouteIndex].label)}else{j.step=1;bb47Set(j,j.mansion,'ROUTE SECURED · MEET ANDREW LATE AT THE MANSION')}}
  else if(j.step===1&&bb47Reach(t)&&modal.hidden){bb47Course(j,'RESPECTFUL RELATIONSHIPS · REHABILITATION',bb47ValuesPages,bb47ValuesQuiz,()=>{bb47Collect(j,j.mansion);j.step=2;j.trail=[{x:player.x,z:player.z,y:player.y}];bb64RespectStage(j,2);bb67SupportOffer(j)});return true}
  else if(j.step>=2){if(bb64RespectTick(j))return true}
 }
 return false
};
const bb47Objective=objectiveTarget;objectiveTarget=function(...args){
 if(!bb47Active()||finishResult||!player||player.y<-.1)return bb47Objective(...args);const j=jobRun;let p=j.target;if(!p)return null;
 if(j.kind==='bbultimate'){const q=bb52Target(j);if(q)return q}
 if(j.kind==='bbrocket'&&j.step===1){const living=j.guards.find(a=>a.hp>0);if(living&&dist(player,j.factory)<20)return {p:living,name:'CLEAR FACTORY GUARDS'};const a=hqAssetTarget(j.factory);if(a&&dist(player,j.factory)>3)return a}
 if(j.kind==='bbvalues'&&j.step===1&&player.y<5.7){const h=JUNGLE_HQ,x=h.x,z=h.z,k=player.x<x?-1:1,stairs=x+k*7.5;if(player.z>z+16.25||Math.abs(player.x-x)>11.7)return{p:{x,z:z+15.72,y:0},name:'ENTER MANSION'};const aligned=Math.abs(player.x-stairs)<3.1&&player.z>=z+.25&&player.z<=z+14.9;return{p:{x:stairs,z:z+(aligned?.35:14.75),y:aligned?6:0},name:'STAIRS'}}
 if(j.kind==='bbpuppies'){if(j.step===0&&player.z>CANYON.north+1)return {p:{x:CANYON.x,z:player.z>CANYON.south+4?CANYON.south+CANYON.ramp:CANYON.north-CANYON.ramp,y:player.z>CANYON.south+4?0:1.6},name:'CROSS LOG BRIDGE'};if(j.step===2&&player.z<CANYON.south-1)return{p:{x:ROPE_X,z:player.z<CANYON.north-4?CANYON.north-CANYON.ramp:CANYON.south+CANYON.ramp,y:0},name:'CROSS REPAIRED ROPE BRIDGE'}}
 if((j.kind==='bbrocket'||j.kind==='bbultimate')&&(player.z>CANYON.north+1&&p.z<CANYON.north||player.z<CANYON.south-1&&p.z>CANYON.south)){const northbound=p.z<CANYON.north,near=northbound?CANYON.south+CANYON.ramp:CANYON.north-CANYON.ramp,far=northbound?CANYON.north-CANYON.ramp:CANYON.south+CANYON.ramp,align=Math.abs(player.x-CANYON.x)>2.1&&(northbound?player.z>CANYON.south:player.z<CANYON.north);return{p:{x:CANYON.x,z:align?near:far,y:0},name:'CROSS LOG BRIDGE'}}
 return{p,name:p.label}
};
const bb47Guide=missionGuide;missionGuide=function(...a){if(bb47Active()&&!finishResult&&jobRun.target){const j=jobRun;return ['bb47:'+j.kind+':'+j.step+':'+(j.bb68RouteIndex??0),j.target.label,bb47Jobs[j.kind].desc]}return bb47Guide(...a)};
const bb47HUD=jobHUD;jobHUD=function(){if(!bb47Active())return bb47HUD();const j=jobRun;$('roundLabel').textContent=jobSelected.name.toUpperCase();$('objective').textContent=j.target?.label||'MISSION COMPLETE';$('rivalLabel').textContent=j.kind==='bbpuppies'?'DOGS RESCUED':'OBJECTIVES';$('rivalScore').textContent=j.kind==='bbpuppies'?(j.step?4:0):j.collectedZones.length};
const bb47Nav=objectiveNavHUD;objectiveNavHUD=function(...a){const out=bb47Nav(...a);if(bb47Active()&&!finishResult){const t=objectiveTarget();if(t)$('objectiveNavName').textContent=t.name}return out};
const bb47Geo=jobGeometry;jobGeometry=function(){if(!bb47Active())return bb47Geo();const j=jobRun;if(j.target)collectionZone(j.target,false);if(j.kind==='bbvalues'&&j.step===0&&j.target&&dist(player,j.target)<45)bb68CacheMesh(j.target);if(j.kind==='bbsurvival'){for(const p of [j.water,...j.food])if(!p.done&&dist(player,p)<52){box(p.x,p.y+.02,p.z,.7,.55,.65,p===j.water?'#4c97b6':'#b08a55');box(p.x,p.y+.57,p.z,.7,.05,.65,'#d7cfa7')}}if(j.kind==='bbpuppies'){for(const a of j.dogs)if(dist(player,a)<70)dogModel(a,a.stateData);if(j.step===0&&dist(player,j.farm)<50){for(const z of [-2,2])for(let x=-2;x<=2;x+=.32)box(j.farm.x+x,j.farm.y,j.farm.z+z,.055,.9,.055,'#555c5d');for(const z of [-2,2])box(j.farm.x,j.farm.y+.8,j.farm.z+z,4,.07,.07,'#555c5d')}}
 if(j.kind==='bbvalues'&&dist(player,j.person)<70){if(j.step>=2)bb67CartModel(j);else bb64LateModel(j.person)}
 if(j.kind==='bbultimate')bb52Geometry(j);
 if(j.kind==='bbrocket'&&dist(player,j.factory)<55){const p=j.factory;box(p.x+1.6,p.y,p.z,.75,1.0,.62,'#43565e');box(p.x+1.6,p.y+1.0,p.z,.7,.45,.12,j.step>=2?'#71d89e':'#d99a57')}
 if(j.kind==='bbpuppies'&&j.logBroken)for(const b of bb47Blocks){if(dist(player,{x:b[0],z:b[1]})<80){box(b[0],.1,b[1],b[2],.18,.40,'#8e653e');box(b[0],.9,b[1],b[2],.13,.40,'#997552');for(const x of [-3,3])box(b[0]+x,0,b[1],.3,1.35,.3,'#765237')}}
};


/* V50 — always-visible touch controls for actual vehicles, without opening Controls. */
function bb50VehicleState(){
 if(!mobileFpsLayout||mobileModalPresent()||!player||playerChute||match==='race'||(match==='friend'&&!coopRun))return null;
 if(cityRide)return{kind:'city',exit:'EXIT CAR',exitReady:cityRide.stage==='drive'};
 const f=capturedHeli();if(f){const parked=['parked','landed'].includes(f.phase);return{kind:'heli',exit:parked?'EXIT AIRCRAFT':coopRun?f.phase==='takeoff'?'ABORT / EXIT':'LAND & EXIT':'EXIT AFTER LANDING',exitReady:parked||!!coopRun,flight:parked?'↑ TAKE OFF':f.phase==='airborne'?'↓ LAND':f.phase==='takeoff'?'TAKING OFF…':'LANDING…',flightReady:parked||f.phase==='airborne'}}
 if(hqRide)return{kind:'hq',exit:'EXIT VEHICLE',exitReady:true};
 if(jungleRoute?.ride)return{kind:'route',exit:jungleRoute.ride.type==='boat'?'EXIT BOAT':'EXIT VEHICLE',exitReady:true};
 if(vehicleOn==='jet'){const p=player.bb50JetPhase||'airborne',ground=p==='landed';return{kind:'jet',exit:ground?'EXIT JET':'EXIT AFTER LANDING',exitReady:ground,flight:ground?'↑ TAKE OFF':p==='airborne'?'↓ LAND':p==='landing'?'LANDING…':'TAKING OFF…',flightReady:ground||p==='airborne'}}
 if(vehicleOn)return{kind:'gear',exit:'EXIT VEHICLE',exitReady:true};
 const hq=$('hqVehicleAction'),car=$('cityCarAction'),boat=$('routeBoatBoard');
 if(hq&&!hq.hidden&&!hq.disabled)return{kind:'hq-enter',enter:'ENTER VEHICLE'};
 if(car&&!car.hidden&&!car.disabled)return{kind:'city-enter',enter:'GET IN CAR'};
 if(boat&&!boat.hidden&&!boat.disabled)return{kind:'boat-enter',enter:'BOARD SPEEDBOAT'};
 return null;
}
function bb50Button(el,label,ready=true){const show=!!label;if(el.hidden===show)el.hidden=!show;if(show&&el.textContent!==label)el.textContent=label;if(el.disabled===ready)el.disabled=!ready}
function bb50VehicleHUD(){
 const dock=$('mobileVehicleDock');if(!dock)return;
 const s=bb50VehicleState();dock.hidden=!s;document.documentElement.classList.toggle('bb50-vehicle-dock',!!s);
 if(!s)return;
 bb50Button($('mobileVehicleEnter'),s.enter);bb50Button($('mobileVehicleExit'),s.exit,!!s.exitReady);bb50Button($('mobileVehicleFlight'),s.flight,!!s.flightReady);
}
function bb50JetFlight(){
 const p=player.bb50JetPhase||'airborne';
 if(p==='landed'){player.bb50JetPhase='takeoff';stopInput();return true}
 if(p!=='airborne')return false;
 const y=floorAt(player.x,player.z,player.y+.10,.45);
 if(y<-.1||y>player.y+.05||inRiver(player.x,player.z)||realCanyon()&&canyonInsideXZ(player)||blocked(player.x,player.z,y,.55,1.9)){announce('MOVE ABOVE A CLEAR SPACE TO LAND');return false}
 player.bb50JetGround=y;player.bb50JetPhase='landing';stopInput();return true
}
function bb50ExitGear(){
 let p=null;for(const r of [0,1.5,2.5,4,6]){for(let i=0;i<(r?12:1);i++){const a=i*Math.PI/6,x=player.x+Math.sin(a)*r,z=player.z+Math.cos(a)*r,y=floorAt(x,z,player.y+.2,.35);if(inRiver(x,z)||blocked(x,z,y,.38,1.82))continue;p={x,z,y};break}if(p)break}
 if(!p){announce('FIND A CLEAR SPACE TO EXIT');return false}
 if(loanVehicle===null)loanVehicle=vehicleOn;vehicleOn='';delete player.bb50JetPhase;delete player.bb50JetGround;resetWeaponSelection();Object.assign(player,p,{vy:0,crouched:false,rollT:0});applyLoadout(false);Object.assign(player,p,{vy:0});stopInput();announce('VEHICLE PARKED · ON FOOT');updateHUD();return true
}
function bb50VehicleAction(action){
 const s=bb50VehicleState();if(!s)return false;let ok=false;
 if(action==='enter'&&s.enter){if(s.kind==='hq-enter')ok=hqVehicleAction();else if(s.kind==='city-enter')ok=cityCarAction();else if(s.kind==='boat-enter')ok=boatBoard()}
 if(action==='exit'&&s.exitReady){if(s.kind==='city')ok=cityCarAction();else if(s.kind==='hq'||s.kind==='heli')ok=hqDismountVehicle();else if(s.kind==='route')ok=jungleRouteExit(false);else if(s.kind==='gear'||s.kind==='jet')ok=bb50ExitGear()}
 if(action==='flight'&&s.flightReady){if(s.kind==='heli'){const f=capturedHeli(),landed=f?.phase==='landed';if(landed)f.phase='parked';ok=capturedFlightAction();if(!ok&&landed&&f.phase==='parked')f.phase='landed'}else if(s.kind==='jet')ok=bb50JetFlight()}
 bb50VehicleHUD();return ok
}
for(const [id,action] of [['mobileVehicleEnter','enter'],['mobileVehicleExit','exit'],['mobileVehicleFlight','flight']]){
 const b=$(id);if(!b)continue;b.onclick=e=>{e.preventDefault();e.stopPropagation();bb50VehicleAction(action)};b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('pointerup',e=>e.stopPropagation())
}
const bb50MobileSync=mobileSyncDisplay;mobileSyncDisplay=function(...args){const result=bb50MobileSync(...args);bb50VehicleHUD();return result};


/* V52 — Iron Horizon: a fictional arcade launcher and independent STEM academy courses. */
const bb52Subjects=[["Newton's Laws & Sports Projectile Motion","⚽","Physics",[["A football at rest stays still until a force acts. Which law?","First law","Third law","Inertia is Newton's first law. Objects resist changes to their motion."],["Two identical toy carts receive different pushes. Which accelerates more?","The cart with greater net force","The cart with smaller net force","Newton's second law relates net force, mass and acceleration."],["A swimmer pushes water backwards. Why does the swimmer move forwards?","Water pushes the swimmer forwards","Gravity stops acting","Newton's third law describes equal and opposite force pairs on different objects."],["At the top of a basketball's arc, what is true of its vertical velocity?","Momentarily zero","At its greatest downward value","The vertical component is momentarily zero while gravity still acts."],["A ball rolling across the floor gradually stops. Why?","Friction and drag oppose motion","It uses up its mass","Friction and air resistance transfer energy and change motion."],["Ignoring air resistance, two balls dropped together have different masses. Which lands first?","They land together","The heavier always lands first","Near Earth, gravitational acceleration is the same in this idealised example."]]],["Forces, Motion & Graphs","🧲","Physics",[["A trolley has a constant speed in a straight line. The net force is…","Zero","Increasing","Constant velocity means zero acceleration and zero net force."],["A distance–time graph is horizontal. What is happening?","The object is stationary","The object is speeding up","A horizontal distance–time graph shows an unchanged distance."],["Which is a vector?","Velocity","Temperature","Velocity includes both magnitude and direction."],["A cyclist travels 120 m in 20 s. Average speed?","6 m/s","12 m/s","Average speed is total distance divided by time."],["What is the SI unit of force?","Newton","Joule","Force is measured in newtons; energy in joules."],["A steeper straight distance–time line represents…","Higher speed","Lower mass","The gradient represents speed."]]],["Ratios, Percentages & Geometry","📐","Mathematics",[["A £60 school kit is reduced by 15%. New price?","£51","£45","15% of £60 is £9, so the price is £51."],["A map scale is 1 cm to 5 m. What does 7 cm represent?","35 m","12 m","Multiply the scaled distance by five."],["A garden is 9 m by 6 m. Area?","54 m²","30 m²","Area = length × width."],["A recipe uses flour and water in a 3:2 ratio. For 300 g flour, how much water?","200 g","450 g","Each ratio part is 100 g."],["What is 3/8 as a percentage?","37.5%","38%","3 divided by 8 is .375."],["A class of 24 has 18 present. What fraction is present?","3/4","2/3","18/24 simplifies to 3/4."]]],["Atoms, Elements & Compounds","🧪","Chemistry",[["What is an element?","A substance made of one type of atom","Any mixture of two materials","Elements contain one type of atom."],["Water is H₂O. How many hydrogen atoms per molecule?","Two","One","The subscript 2 counts hydrogen atoms."],["Which is a mixture?","Air","Pure gold","Air contains several gases."],["What is the charge of a proton?","Positive","Negative","Protons carry positive charge."],["Does dissolving ordinary sugar in water create a new substance?","No","Yes, always","Dissolving sugar is a physical change."],["What does conservation of mass mean in a closed system?","Total mass stays the same","Mass always doubles","Atoms are rearranged, not created or destroyed, in ordinary chemical reactions."]]],["Materials & Their Properties","🧱","Materials Science",[["Which property helps a window let daylight in?","Transparency","Magnetism","Transparent materials transmit visible light."],["What does elasticity describe?","Returning towards the original shape after a force is removed","Always breaking under a force","Elastic deformation can reverse."],["Why is a saucepan handle often made from an insulating material?","To reduce heat transfer to the hand","To increase its electrical charge","Thermal insulators slow heat transfer."],["What is corrosion?","A material deteriorating through reactions with its environment","A material expanding only because of cutting","Corrosion is chemical deterioration."],["Why are different materials compared before selecting one?","Each has different properties and trade-offs","All materials behave identically","Material selection balances relevant properties."],["What is density?","Mass per unit volume","Volume per unit time","Density compares mass with occupied volume."]]],["Engineering Design & Testing","⚙️","Engineering",[["Which comes first in a design process?","Understand the user's needs","Paint the final product","Identify the problem before choosing a solution."],["What is a prototype?","An early model used to test ideas","A guarantee that a design is perfect","Prototypes let engineers learn and improve."],["What makes a fair comparison of two pencil cases?","Change one relevant variable at a time","Change every variable at once","Controlled comparisons help isolate effects."],["Why record results, including unsuccessful tests?","They provide evidence for improvement","Only successful tests are useful","Failures help reveal design limitations."],["What is a design constraint?","A limit such as budget or available space","A decorative colour always","Constraints restrict feasible solutions."],["Why consider how a product will be repaired?","To improve lifespan and reduce waste","To ensure it cannot be reused","Repairability can improve sustainability."]]],["Energy & Simple Machines","🔋","Physics",[["A raised book stores what sort of energy?","Gravitational potential energy","Sound energy only","Raised objects have gravitational potential energy."],["A moving bicycle has…","Kinetic energy","Only chemical energy","Moving objects have kinetic energy."],["A lever can help move an object by…","Changing the balance of force and distance","Creating energy from nothing","Machines trade force against distance; they do not create energy."],["Which is a renewable energy source?","Sunlight","Coal","Solar energy is renewable on human timescales."],["What is power?","Rate of energy transfer","Total distance alone","Power measures energy transferred per unit time."],["What happens to energy in a braking bicycle?","Some becomes heat","It disappears","Energy is transferred, often to thermal energy."]]],["Statistics, Probability & Measurement","📊","Mathematics",[["Mean of 4, 6, 8 and 10?","7","8","Sum 28 divided by 4 equals 7."],["Median of 3, 5, 9, 12, 21?","9","10","The median is the middle ordered value."],["A bag holds 3 blue and 2 red counters. Chance of blue?","3/5","2/5","Three of five counters are blue."],["Convert 1.75 m to centimetres.","175 cm","17.5 cm","Multiply metres by 100."],["Range of 5, 8, 12, 18?","13","18","Range equals highest minus lowest."],["Why repeat a measurement?","To reduce the effect of random variation","To guarantee every result matches","Repeats help assess consistency."]]],["States of Matter & Changes","🔬","Chemistry",[["What occurs when ice melts?","Solid becomes liquid","Liquid becomes gas","Melting is the solid-to-liquid transition."],["Which state fills its available container?","Gas","Solid","Gas particles spread through available space."],["What is condensation?","Gas becoming liquid","Solid becoming gas","Condensation occurs as vapour becomes liquid."],["When a liquid evaporates, what happens to some particles?","They escape from its surface","They turn into different elements","Evaporation is a physical state change."],["Which is a reversible change?","Freezing water","Cooking an egg","Freezing and melting are reversible physical changes."],["What is diffusion?","Particles spreading from higher to lower concentration","Particles only moving when stirred","Random motion produces net spreading."]]],["Structures & Sustainable Buildings","🏗️","Engineering",[["Why do triangles often appear in bridge models?","They resist shape changes","They always weigh less than every other shape","A triangle is geometrically stable."],["What is compression?","A squeezing force","A twisting direction only","Compression presses material together."],["What is tension?","A pulling force","A squeezing force","Tension pulls material apart."],["Why include insulation in a school design?","To reduce heat transfer","To increase heat loss","Insulation reduces heat transfer."],["Why plan access for wheelchair users early?","To make spaces usable and inclusive","To avoid measuring doors","Inclusive design considers different users from the beginning."],["Why reuse sound building materials where appropriate?","To conserve resources and reduce waste","To make inspections unnecessary","Reuse may reduce waste, with suitable checks."]]],["Electricity & Everyday Circuits","💡","Physics",[["Which quantity is measured in volts?","Potential difference","Current","Potential difference is measured in volts."],["Which material is a good electrical conductor?","Copper","Dry wood","Metals such as copper conduct electricity well."],["What does an open switch do in a simple circuit?","Interrupts the circuit","Creates extra current","An open switch breaks a conducting path."],["Which device converts electrical energy into light?","A lamp","A passive wooden handle","A lamp transfers electrical energy into light and heat."],["What is electrical resistance?","Opposition to current","The speed of light","Resistance describes opposition to current."],["What should you do if mains wiring is damaged?","Keep away and ask a qualified adult for help","Touch it to test it","Never handle damaged mains wiring."]]],["Composites, Recycling & Life Cycles","♻️","Materials Science",[["What is a composite material?","A combination of materials with complementary properties","A material always made of one element","Composites combine materials to achieve useful properties."],["Why separate recycling by material type?","Different materials need different processing","All materials melt at the same temperature","Sorting helps compatible materials be processed."],["What does a product life cycle consider?","From raw materials to use and end-of-life","Only packaging colour","Life cycles include production, use and disposal or reuse."],["What is thermal expansion?","Many materials change size when heated","Materials always become lighter","Heating often increases dimensions."],["Why compare material durability?","To estimate how well each withstands use over time","To measure colour only","Durability affects service life."],["Which choice usually reduces material waste?","Repairing a usable item when safe","Replacing everything immediately","Repair and reuse can reduce waste."]]]];
const bb52Books=bb52Subjects.map(([title,icon,subject,bank],i)=>({id:'iron_stem_'+i,title:'Field Academy · '+title,author:'Clash Academy original learning course',category:subject,tier:i<6?'intro':'intermediate',studyIcon:icon,art:11,color:'#57c9ca',style:title,skill:title,weapon:'Academy field badge',desc:'General STEM learning, using ordinary classroom and everyday examples.',lessons:bank.map((q,k)=>['Lesson '+(k+1),q[3]]),questions:bank.map(q=>q.slice(0,3)),bb52Bank:bank}));
for(const b of bb52Books)if(!academyBooks.some(q=>q.id===b.id))academyBooks.push(b);
academyMergeStoredProgress();academyStatus();
function bb52ChooseCourse(){return bb58ChooseCourse()}
function bb52CourseAward(b){const fresh=!learned(b.id);mastery[b.id]=Math.max(5,mastery[b.id]||0);reviewed[b.id]=Date.now();const rec=academyHistoryRow(b.id);rec.passed=true;rec.at=rec.updated=Date.now();rec.pages=b.lessons.map((_,i)=>i);rec.pendingStudy=false;rec.pendingPace=false;owned.add('book_'+b.id);academySyncGear();learningRecord('book:'+b.id,fresh?20:5);if(fresh){creditCoins(750,'mission');if(eligibleCareer())gainXP(40)}academySave();save();academyStatus();return fresh}
function bb52Part(j,group,x,y,z,w,h,d,col,solid=false){let p={group,x,y,z,w,h,d,col};j.parts.push(p);if(solid){const b=[x,z,w,h,d,y,'hq52Compound'];arenas[JUNGLE_MAP].blocks.push(b);bb47Blocks.push(b);p.collider=b}return p}

let bb52Moved=[];
function bb52RestorePlots(){if(!bb52Moved.length)return;for(const [o,key,v] of bb52Moved)o[key]=v;bb52Moved=[];navCache.clear();menuMeshPending=true}
function bb52ClearPlots(){
 const inside=(x,z)=>Math.abs(x-86)<15&&Math.abs(z+155)<15||Math.abs(x-86)<25&&Math.abs(z+248)<18||Math.abs(x-86)<5&&Math.abs(z+216)<6;
 const moved=(o,k,n)=>{bb52Moved.push([o,k,o[k]]);o[k]=n};
 for(const t of jungleTrees)if(inside(t.x,t.z)){const shift=-700-t.z-t.index*.025;const i=t.index;moved(t,'z',t.z+shift);const perch=junglePerches[i];if(perch)moved(perch,'z',perch.z+shift);for(const b of arenas[JUNGLE_MAP].blocks)if(b[7]===i&&['tree','branch'].includes(b[6]))moved(b,1,b[1]+shift)}
 for(const b of jungleShrubs)if(inside(b[0],b[1]))moved(b,1,-720-b[1]*.015);
 navCache.clear();menuMeshPending=true
}
function bb52Init(j){
 bb52ClearPlots();j.parts=[];j.courseBook=bb52ChooseCourse();j.key=bb47Exact(JUNGLE_SUPPLY,'RECOVER FACTORY ACCESS KEY');
 const f=j.factory={x:86,z:-155,y:0,label:'WEAPONS FACTORY · ACADEMY TERMINAL'},h=j.fortress={x:86,z:-248,y:0};
 j.pad=bb47Point(h.x,h.z+32,'MORFIA MEGA HQ · ONE HIT');j.core={x:h.x,y:5.2,z:h.z+13.2};j.integrity=1;j.pulse=null;j.delay=0;j.bb54Crater=[];j.bb54Bursts=[];j.bb54Final=null; 
 const P=(g,x,y,z,w,hh,d,col,solid=false)=>bb52Part(j,g,x,y,z,w,hh,d,col,solid),F=(x,y,z,w,hh,d,col,solid=false)=>P('factory',f.x+x,y,f.z+z,w,hh,d,col,solid),H=(x,y,z,w,hh,d,col,solid=false)=>P('hq',h.x+x,y,h.z+z,w,hh,d,col,solid);
 // Factory: corrugated industrial hall, open doorway, control screens, perimeter rails and roof vents.
 F(0,.01,0,18,.12,15,'#94958a');F(0,0,-6.8,16,5.1,.42,'#626e70',true);
 for(const side of [-1,1]){F(side*7.9,0,0,.42,5.1,13.8,'#718186',true);F(side*5.2,0,6.8,5.25,5.1,.42,'#74868c',true);F(side*2.35,0,6.76,.42,3.8,.55,'#304b51');F(side*7.8,5.1,0,.65,.27,14.4,'#a4a99f');}
 F(0,3.7,6.8,5.1,1.4,.42,'#61747c',true);F(0,5.1,0,17,.32,14.8,'#374f57',true);
 for(let i=-6;i<=6;i+=2){F(i,5.44,0,.12,.14,14.6,'#72878a');F(i,.9,7.045,.95,1.2,.045,'#9bbfc1');F(i,.9,7.09,.075,1.2,.04,'#394d51')}
 for(const dx of [-5,5]){F(dx,5.42,-2,1.9,.65,2.1,'#789296');F(dx,6.06,-2,2.1,.10,2.3,'#b3c2bc');for(let i=-3;i<=3;i++)F(dx+i*.22,5.63,-.92,.055,.34,.055,'#3c5056')}
 F(0,0,-2.5,2.8,.85,1.25,'#415b64',true);F(0,.86,-2.5,2.95,.09,1.4,'#99aeb0');
 for(let k=-1;k<=1;k++){F(k*.88,.99,-2.9,.76,.53,.14,'#182c36');F(k*.88,1.05,-2.81,.65,.4,.035,'#61c5c6');for(let n=0;n<3;n++)F(k*.88-.19+n*.17,1.12,-2.78,.11,.08,.025,'#e1de9b')}
 F(0,3.05,7.07,4.9,.54,.11,'#172d37');for(let k=-4;k<=4;k++)F(k*.48,3.19,7.14,.33,.23,.04,'#e0c47c');
 for(const k of [-1,1]){F(k*12.3,0,0,.18,2.2,24,'#54686a',true).hidden=true;F(k*7.5,0,11.9,9.5,2.2,.18,'#54686a',true).hidden=true;F(k*12.2,0,-11.9,.35,2.7,.35,'#374e54');
 for(const y of [.35,1.15,2.1]){F(k*12.3,y,0,.10,.10,24.4,'#748d8e');F(k*7.5,y,11.9,9.5,.10,.10,'#748d8e')}
 for(let n=-11;n<=11;n+=1.35)F(k*12.3,0,n,.085,2.18,.085,'#576d6e');
 for(let n=3;n<12;n+=1.15)F(k*n,0,11.9,.085,2.18,.085,'#576d6e')
 }F(0,0,-12,24.6,2.2,.18,'#54686a',true).hidden=true;
 for(const y of [.35,1.15,2.1])F(0,y,-12,24.6,.10,.10,'#748d8e');for(let n=-12;n<=12;n+=1.35)F(n,0,-12,.085,2.18,.085,'#576d6e');
 // Render readable barred fence faces instead of drawing each tiny link.
 for(const x of [-12.3,12.3])for(let z=-11;z<=11;z+=2)F(x,2.2,z,.24,.18,.24,'#91a7a5');
 for(const x of [-11, -9,-7,-5,5,7,9,11])F(x,2.2,11.9,.24,.18,.24,'#91a7a5');
 // Three large fortress wings with masonry courses, crenellated parapets and luminous fictional core.
 H(0,0,0,42,1.05,26,'#67716c',true);H(0,1.05,0,28,12,25,'#495961',true);
 for(const d of [-1,1]){H(d*18,1.05,-1,8.5,18,24,'#43545d',true);H(d*18,19.05,-1,9.3,.65,24.8,'#829093');H(d*18,19.7,-1,1.1,1.4,1.1,'#8e9d9a');H(d*18,21.1,-1,.18,2,.18,'#a1aaa7');
  for(let n=0;n<6;n++){const y=2+n*2.6;H(d*18,y,11.08,8.45,.16,.12,'#8d9690');H(d*18,y+.45,11.15,3.8,1.1,.055,'#1c303c');H(d*18,y+.62,11.19,2.8,.72,.035,'#5b929f')}
  for(let n=-3;n<=3;n++)H(d*18+n*1.25,19.68,11.2,.72,.72,.57,'#78898b')
 }
 H(0,13.05,0,29,.55,25.8,'#78888a');
 for(let n=-6;n<=6;n++)H(n*2.15,13.60,12.5,1.14,.85,.65,'#819392');
 for(let row=0;row<5;row++){H(0,1.45+row*2.30,12.57,27.8,.13,.11,'#899891');for(let k of [-10.5,-6.5,6.5,10.5]){H(k,2+row*2.25,12.63,2.1,1.15,.09,'#263f4c');H(k,2.15+row*2.25,12.69,1.8,.74,.03,'#7096a2')}}
 H(0,2.8,12.7,8,.35,.55,'#949d98');H(0,3.15,12.72,7.7,5.0,.38,'#283e48');H(0,3.6,12.95,6.5,3.9,.32,'#63757c');
 for(const k of [-1,1])H(k*4.75,1.05,12.92,1.1,10.5,.75,'#88928d');
 H(0,8.2,12.92,7.8,.45,.75,'#87958f');H(0,13.6,-1,6.5,3.4,6.5,'#465961');H(0,17.0,-1,7,.35,7,'#829297');
 for(let n=-3;n<=3;n++)P('pad',j.pad.x+n*.8,.02,j.pad.z, .75,.06,3.4,n%2?'#9d9e78':'#626e66');
 navCache.clear();
 for(let i=0;i<5;i++)bb47Guard(j,f.x+(i%3-1)*4.5,f.z+8+(i>2?2:0),5200+i);
 bb47Set(j,j.key,'RECOVER FACTORY ACCESS KEY · COURSE: '+j.courseBook.title.replace('Field Academy · ','').toUpperCase())
}
function bb52Target(j){
 if(j.step===1){const a=j.guards.find(q=>q.hp>0);if(a&&dist(player,j.factory)<30)return{p:a,name:'CLEAR FACTORY GUARDS'};if(dist(player,j.factory)<22&&player.z>j.factory.z+6.6)return{p:{x:j.factory.x,z:j.factory.z+7.5,y:0},name:'ENTER WEAPONS FACTORY'}}
 if(j.step===2)return{p:j.core,name:'MEGA HQ · HIT ANY PART'};if(j.step===3)return{p:j.core,name:'MEGA HQ DESTROYED'};
 return null
}
function bb52Tick(j,dt){
 if(j.step===0&&bb47Reach(j.key)){bb47Collect(j,j.key);j.step=1;bb47Set(j,j.factory,'ACCESS KEY COLLECTED · SECURE WEAPONS FACTORY')}
 if(j.step===1&&bb47Reach(j.factory)&&j.guards.every(a=>a.hp<=0)&&modal.hidden){
  const b=j.courseBook;bb58StartCourse(j,b,(fresh)=>{bb47Collect(j,j.factory);j.step=2;bb58HQGuards(j);bb47Set(j,j.pad,(fresh?'NEW ACADEMY BADGE · ':'COURSE REVIEW COMPLETE · ')+'ULTIMATE MEGA LAUNCHER UNLOCKED · MEGA HQ GUARDED BY PREDATORS & SOLDIERS')});return true
 }
 if(j.step===2&&j.pulse){const q=j.pulse;q.t+=dt;if(q.t>=q.flight){j.pulse=null;if(q.hq)bb54StartFinale(j,q.point);else bb54Impact(j,q.point,q.hit)}}
 if(j.step===3&&j.bb54Final){const f=j.bb54Final;f.t+=dt;while(f.next<f.events.length&&f.t>=f.events[f.next].at){const e=f.events[f.next++];bb54FinalEvent(j,e)}
  if(f.t>=7.0){bb47Collect(j,j.pad);finishMission(true,'IRON HORIZON COMPLETE · MORFIA MEGA HQ DESTROYED');return true}}
 if(j.bb54Bursts)j.bb54Bursts=j.bb54Bursts.filter(b=>matchElapsed-b.born<3.6);
 return false
}
function bb52FireReady(){return bb47Active()&&jobRun.kind==='bbultimate'&&jobRun.step===2&&!vehicleOn&&!hqRide&&!capturedAirborne()}
const bb52Shoot=shoot;shoot=function(...a){
 if(!bb52FireReady())return bb52Shoot(...a);const j=jobRun;if(paused||finishResult||insertionActive()||rendererBlocked||playerPitRescue||playerChute||player.rollT>0||j.pulse||(j.fireAt||0)>matchElapsed)return false;
 const o=eye(),d=look(player.yaw,player.pitch),aim=bb54Aim(j,o,d);
 j.fireAt=matchElapsed+.95;j.pulse={from:{...o},point:aim.point,hit:aim.hit,hq:aim.hq,t:0,flight:clamp(aim.distance/155,.14,1.8)};gunSound(item(guns,'academy_bazooka'));kick=Math.max(kick,.25);shake=Math.max(shake,.12);return true
};
const bb52RocketFire=fireAttachedRocket;fireAttachedRocket=function(...a){return bb52FireReady()?shoot(false):bb52RocketFire(...a)};
const bb52First=firstPersonGeometry;firstPersonGeometry=function(...a){if(!bb52FireReady())return bb52First(...a);vertices=[];box(.32,-.53,.81,.38,.35,.90,'#3a545d');box(.32,-.43,1.19,.43,.43,.58,'#283e48');box(.32,-.43,1.49,.46,.39,.13,'#6d8d91');box(.32,-.33,1.36,.27,.15,.25,'#69dfd5');box(.32,-.22,.91,.24,.12,.26,'#a6b9b3');box(.52,-.65,.72,.20,.25,.35,'#b98e71');return new Float32Array(vertices)};
function bb52Geometry(j){
 for(const p of j.parts){if(p.hidden||p.bb54Ruined||p.group==='hq'&&j.integrity===0)continue;const center=p.group==='factory'?j.factory:p.group==='hq'?j.fortress:j.pad;const distance=dist(player,center);if(distance>(p.group==='hq'?300:115)||p.group==='hq'&&distance>115&&!p.collider)continue;box(p.x,p.y,p.z,p.w,p.h,p.d,p.col)}
 if(dist(player,j.factory)<45)bbGriffinSign(j.factory.x,3.10,j.factory.z+7.20,'WEAPONS FACTORY',1);
 if(dist(player,j.fortress)<85&&j.integrity>0&&!j.bb54Final)bbGriffinSign(j.fortress.x,9.0,j.fortress.z+13.04,'MORFIA MEGA HQ',1);
 if(dist(player,j.fortress)<115){const p=j.core;if(j.integrity>0&&!j.bb54Final){box(p.x,p.y-1.6,p.z,5.7,3.2,.27,j.step<2?'#667d82':'#43d8cc');for(let n=-1;n<=1;n++)box(p.x+n*1.63,p.y+.10,p.z+.17,1.3,1.3,.12,n+2<=j.integrity?'#ffcf68':'#36535c');}else if(j.integrity===0)for(let i=0;i<15;i++){const dx=(i%5-2)*7,dz=(Math.floor(i/5)-1)*6;box(j.fortress.x+dx,0,j.fortress.z+dz,5.5,.4+(i%3)*.65,4.6,['#404e53','#5d6764','#777c74'][i%3])}}
 if(j.pulse){const q=j.pulse,f=q.from,t=Math.min(1,q.t/q.flight),p=q.point,delta=sub(p,f),d=unit(delta),tip=add(f,mul(delta,t));roundSegment(sub(tip,mul(d,.70)),tip,.20,.25,'#e8fff3',6);roundSegment(sub(tip,mul(d,2.1)),sub(tip,mul(d,.65)),.05,.17,'#5bdfd5',5);box(tip.x,tip.y-.15,tip.z,.31,.31,.31,'#fff6b8')} bb54CraterGeometry(j);
}


/* V52 — Safe Haven: double usable floor area, full doors, secure garden, private WC. */
const bb52Scale=Math.SQRT2,bb52Center=10;
const bb52Plot=(v,sign)=>sign*bb52Center+(v-sign*6)*bb52Scale;
function bb52Rescale(b,sign){b.x=bb52Plot(b.x,sign);b.z*=bb52Scale;b.w*=bb52Scale;b.d*=bb52Scale;b.y*=1.10;b.h*=1.10;
 if(b.kind==='door'&&b.closed){const q=b.closed;q.x=bb52Plot(q.x,sign);q.z*=bb52Scale;q.w*=bb52Scale;q.d*=bb52Scale;b.anchorX=q.x;b.anchorZ=q.z;b.bb52Wide=true;b.open=false;hqDoorPose(b)}
}
const bb52DoorPrior=hqDoorPose;hqDoorPose=function(d){
 bb52DoorPrior(d);if(d.bb52Wide&&d.open){const c=d.closed,sw=d.side==='z'?c.w:c.d;d.x=c.x+(d.side==='z'?sw/2-.035:0);d.z=c.z+(d.side==='x'?sw/2-.035:0)}
};
const bb52HavenScene=hqMakeScene;hqMakeScene=function(region,plans,...args){
 const s=bb52HavenScene(region,plans,...args);if(region!=='haven'||plans.length!==2||args[0]||args[1])return s;
 const B=(...a)=>hqBox(s,...a),picked=new Set();
 for(const b of s.boxes){const sign=b.x>0?1:-1;if(Math.abs(b.x-sign*6)<=4.65&&Math.abs(b.z)<=5.45){picked.add(b);bb52Rescale(b,sign)}}
 // Remove trees that would otherwise intersect the expanded campus.
 s.boxes=s.boxes.filter(b=>picked.has(b)||!(Math.abs(b.x)<21&&Math.abs(b.z)<12&&b.y>=0&&b.h>1.3&&['#756248',s.reg.tree].includes(b.color)));
 s.limit=30;s.spawn={x:0,z:10};s.bb52Haven=true;
 for(const sign of [-1,1]){
  const x=sign*bb52Center;B(x,.065,7.3,1.9,.075,4.7,'#b3a995');B(x*.5,.065,9.3,10,.072,1.9,'#b6ad98');
  B(x-sign*3.8,.12,7.75,1.7,.50,.48,'#806d55',true,'item','Outdoor bench');B(x-sign*3.8,.62,7.55,1.8,.43,.12,'#8e775a');
  // Full-height entrance doors remain interactable from both sides.
  for(const d of s.boxes.filter(b=>picked.has(b)&&b.kind==='door'&&Math.sign(b.x)===sign)){d.open=false;hqDoorPose(d)}
 }
 // Solid low rails preserve collision, with real gaps at the main gate.
 function fence(x,z,w,d){B(x,.14,z,w,.16,d,'#617378',true);B(x,1.42,z,w,.15,d,'#75888a',false);const along=w>d,len=Math.max(w,d),n=Math.ceil(len/.78);for(let i=0;i<=n;i++){const t=-len/2+i*len/n;B(x+(along?t:0),.15,z+(along?0:t),.075,1.48,.075,'#55686a')} }
 for(const x of [-19.5,19.5])fence(x,0,.12,24.5);fence(0,-12.25,39,.12);fence(-10.8,12.25,17.4,.12);fence(10.8,12.25,17.4,.12);
 for(const x of [-2.1,2.1]){B(x,.02,12.25,.42,2.2,.42,'#748b8b',true);B(x,2.22,12.25,.53,.14,.53,'#bcc7b8')}
 const gateSign=bb51HavenTexture('campus-sign',320,70,(g,w,h)=>{g.fillStyle='#3b5558';g.fillRect(0,0,w,h);g.fillStyle='#f0e2b9';g.font='bold 20px sans-serif';g.textAlign='center';g.fillText('SAFE HAVEN · GUARDED CAMPUS',w/2,43)});
 const sg=B(0,2.2,12.25,4.6,.46,.15,'#354f55',false,'art','Safe Haven campus');sg.art=gateSign;sg.artSide='zMax';
 // Friendly guards, not enemies: detailed original block-style uniforms, caps and equipment.
 for(const x of [-3.1,3.1,-17.4,17.4]){const z=Math.abs(x)<4?11.2:-10.8;
  for(const dx of [-.14,.14]){B(x+dx,.12,z,.23,.69,.25,'#384a49');B(x+dx,.10,z+.08,.25,.13,.39,'#2c3638')}
  B(x,.81,z,.58,.58,.34,'#5d7358',false,'item','Friendly guard · Safe Haven protected');B(x,.88,z+.18,.48,.42,.09,'#40564d');B(x,1.39,z,.36,.19,.32,'#c39776');B(x,1.58,z,.39,.11,.39,'#405648');B(x,1.60,z+.20,.42,.055,.17,'#405648');
  for(const dx of [-.34,.34]){B(x+dx,.84,z,.15,.48,.19,'#62765a');B(x+dx,.80,z,.15,.14,.18,'#c39776')}
  B(x+.22,.86,z+.22,.15,.26,.12,'#293b40');B(x+.22,1.10,z+.22,.025,.17,.025,'#293b40');
 }
 // A separate accessible unisex WC on the shelter's east side, between the beds and kitchen.
 const L=-7.65,R=-5.32,A=-1.24,Z=1.24,mid=0,H=2.65,col='#e1ddc8';
 B((L+R)/2,.12,A,R-L,H,.13,col,true,'wall');B((L+R)/2,.12,Z,R-L,H,.13,col,true,'wall');B(R,.12,0,.12,H,Z-A,col,true,'wall');
 for(const [a,b] of [[A,-.58],[.58,Z]])B(L,.12,(a+b)/2,.13,H,b-a,col,true,'wall');
 B(L,2.32,0,.13,.46,1.16,col,true,'wall');
 const door=B(L,.12,0,.12,2.20,1.12,'#426b66',true,'door','Unisex toilet door');door.closed={x:L,z:0,w:.12,d:1.12};door.anchorX=L;door.anchorZ=0;door.side='x';door.open=false;door.bb52Wide=true;door.closedColor=door.color;hqDoorPose(door);
 // Opaque partition prevents the outer shelter window giving a view into the room.
 B(R-.12,.13,0,.10,2.55,2.45,'#ccd5cf',false);
 B((L+R)/2,.14,0,R-L-.14,.065,Z-A-.14,'#9eada9');for(let z=-.9;z<1;z+=.38)B((L+R)/2,.209,z,R-L-.16,.015,.022,'#718580');
 const tx=R-.64,tz=.50;
 B(tx,.20,tz,.49,.35,.60,'#eeefea');B(tx,.55,tz,.62,.12,.70,'#f8f6ec',false,'item','Unisex toilet · Poo / Wee');B(tx,.67,tz,.43,.045,.48,'#bbc7c5');B(tx+.22,.45,tz,.27,.54,.56,'#e7e9e2');B(tx+.23,.99,tz,.23,.04,.32,'#cfdbd6');
 B(tx,.20,-.75,.28,.59,.27,'#c4c6bc');B(tx,.79,-.75,.62,.14,.49,'#eeeede');B(tx+.17,.93,-.75,.055,.18,.054,'#8b9b9d');B(R-.15,1.25,-.75,.05,.52,.52,'#7699a6');B(R-.15,1.02,.08,.08,.14,.18,'#faf5dc');
 const sign=bb51HavenTexture('wc-sign',192,60,(g,w,h)=>{g.fillStyle='#3b6365';g.fillRect(0,0,w,h);g.fillStyle='#fff4dd';g.font='bold 17px sans-serif';g.textAlign='center';g.fillText('UNISEX WC',w/2,37)});
 const plaque=B(L-.1,2.16,0,.045,.20,1.1,'#426b66',false,'art','Unisex toilet');plaque.art=sign;plaque.artSide='xMin';
 s.bb52WC={L,R,A,Z,door,seat:{x:tx-.24,z:tz,y:1.05,yaw:-Math.PI/2,pitch:0},standing:{x:tx-.55,z:tz,y:1.72,yaw:Math.PI/2,pitch:0},exit:{x:L-.58,z:0,y:1.72,yaw:-Math.PI/2,pitch:0}};
 return s
};
const bb52Pupils=havenSchoolPeople;havenSchoolPeople=function(s,p){const start=s.boxes.length;bb52Pupils(s,p);if(!s.bb52Haven)return;const added=s.boxes.slice(start),people=added.filter(b=>b.kind==='item'&&/Pupil|Teacher/.test(b.label));
 for(const b of added){if(b.kind==='art'){bb52Rescale(b,1);continue}const ax=people.reduce((a,t)=>!a||Math.hypot(b.x-t.x,b.z-t.z)<Math.hypot(b.x-a.x,b.z-a.z)?t:a,null);if(ax){const x=ax.x,z=ax.z;b.bb52Move={x:bb52Plot(x,1)+(b.x-x),z:z*bb52Scale+(b.z-z)}}}
 for(const b of added)if(b.bb52Move){Object.assign(b,b.bb52Move);delete b.bb52Move}
};
let bb52WCPanel=null;
function bb52ClearWC(){bb52WCPanel?.remove();bb52WCPanel=null}
function bb52HavenWC(r,w){
 if(bb52WCPanel||r.bb52Using)return;r.bb52WCKeys=null;const panel=bb52WCPanel=document.createElement('div');panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Unisex toilet');Object.assign(panel.style,{position:'absolute',inset:'0',display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(8,19,23,.68)',zIndex:'50'});
 const card=document.createElement('div');Object.assign(card.style,{background:'#19323c',color:'#fff4d8',border:'2px solid #d5b86b',borderRadius:'14px',padding:'18px',width:'min(300px,85vw)',textAlign:'center',display:'grid',gap:'10px'});
 const title=document.createElement('strong');title.textContent='UNISEX TOILET · POO OR WEE?';card.append(title);panel.append(card);$('hqWalkPanel').append(panel);r.keys.clear();r.touch={x:0,y:0};
 for(const [label,kind] of [['POO','poo'],['WEE','wee'],['LEAVE','leave']]){const b=document.createElement('button');b.type='button';b.className='hq-cta';b.textContent=label;b.onclick=()=>{bb52ClearWC();if(hqRoam!==r||kind==='leave')return;w.door.open=false;hqDoorPose(w.door);w.door.bb52Occupied=true;Object.assign(r.cam,kind==='poo'?w.seat:w.standing);r.bb52Using={kind,end:Date.now()+(kind==='poo'?5000:3000),w};r.notice='DOOR CLOSED · PRIVACY';r.noticeUntil=r.bb52Using.end};card.append(b)}
 card.querySelector('button')?.focus()
}
const bb52Interact=hqInteract;hqInteract=function(...a){
 const r=hqRoam,w=r?.scene.bb52WC;if(w){if(r.bb52Using||bb52WCPanel)return;const b=hqNearby();if(r.cam.x>w.L+.12&&r.cam.x<w.R-.1&&r.cam.z>w.A+.08&&r.cam.z<w.Z-.08&&b?.kind!=='door'){bb52HavenWC(r,w);return}}
 return bb52Interact(...a)
};
const bb52Walk=hqWalkFrame;hqWalkFrame=function(t){
 const r=hqRoam;if(!r)return bb52Walk(t);if(bb52WCPanel){r.last=t;r.keys.clear();r.touch={x:0,y:0};let p=null;try{p=controllerDevices().map(readPad).find(Boolean)}catch{}if(p){const keys=p.buttons,old=r.bb52WCKeys||keys,buttons=[...bb52WCPanel.querySelectorAll('button')];let i=Math.max(0,buttons.indexOf(document.activeElement));if((keys[12]&&!old[12])||(keys[14]&&!old[14]))i=(i+buttons.length-1)%buttons.length;if((keys[13]&&!old[13])||(keys[15]&&!old[15]))i=(i+1)%buttons.length;buttons[i]?.focus();if(keys[0]&&!old[0])buttons[i]?.click();else if(keys[1]&&!old[1])buttons.at(-1)?.click();r.bb52WCKeys=[...keys]}return}
 if(r.bb52Using){const u=r.bb52Using;r.last=t;r.keys.clear();r.touch={x:0,y:0};Object.assign(r.cam,u.kind==='poo'?u.w.seat:u.w.standing);if(Date.now()>=u.end){u.w.door.bb52Occupied=false;u.w.door.open=true;hqDoorPose(u.w.door);Object.assign(r.cam,u.w.exit);r.bb52Using=null;r.notice='ALL DONE · DOOR OPEN';r.noticeUntil=Date.now()+2500;return}if(!r.lastDraw||t-r.lastDraw>=50){r.lastDraw=t;hqDraw($('hqWalkCanvas'),r.scene,r.cam)}$('hqWalkHint').textContent='DOOR CLOSED · '+Math.ceil((u.end-Date.now())/1000)+' SECONDS';return}
 return bb52Walk(t)
};
const bb52End=hqWalkEnd;hqWalkEnd=function(...a){bb52ClearWC();return bb52End(...a)};
 // Existing city and village toilets: close an opaque wooden door for the entire occupied animation.
const bb52JobDoor=jobGeometry;jobGeometry=function(...a){const ret=bb52JobDoor(...a);if(bbWCUse&&bbWCActive()){const w=bbWCUse.w,x=(w.L+w.R)/2,z=(w.B+w.F)/2;
 if(w.sideDoor){box(w.R,.05,z,.12,2.03,1.34,'#795b43');box(w.R-.09,1.04,z+.45,.075,.075,.15,'#ddc398');for(const t of [-.40,.40])box(w.R-.065,.19,z+t,.025,1.66,.08,'#a37e58')}
 else{box(x,.05,w.F,1.34,2.03,.12,'#795b43');box(x+.45,1.04,w.F-.09,.15,.075,.075,'#ddc398');for(const t of [-.40,.40])box(x+t,.19,w.F-.065,.08,1.66,.025,'#a37e58')}
 }return ret};


/* V53 — reference-inspired Gresford forecourt and B5445 streetscape. */
const bb53Digits={'0':[7,5,5,5,7],'1':[2,6,2,2,7],'2':[7,1,7,4,7],'3':[7,1,7,1,7],'4':[5,5,7,1,1],'5':[7,4,7,1,7],'6':[7,4,7,5,7],'7':[7,1,2,2,2],'8':[7,5,7,5,7],'9':[7,5,7,1,7],'.':[0,0,0,0,2]};
function bb53FuelBox(u,y,v,w,h,d,col){const p=bb53FuelPoint(u,v);box(p.x,y,p.z,w,h,d,col,bb53FuelYaw)}
function bb53FuelFace(u,y,v){const p=bb53FuelPoint(u,v);return V(p.x,y,p.z)}
function bb53FuelText(u,y,v,text,size,col){
 const base=u-text.length*size*2;for(let i=0;i<text.length;i++){const rows=bbGresGlyphs[text[i]]||bb53Digits[text[i]];if(!rows)continue;
  for(let r=0;r<5;r++)for(let k=0;k<3;k++)if(rows[r]&(1<<(2-k))){const x=base+(i*4+k)*size,Y=y+(2-r)*size,w=size*.89;cityFaceQuad(bb53FuelFace(x,Y-w/2,v),bb53FuelFace(x+w,Y-w/2,v),bb53FuelFace(x+w,Y+w/2,v),bb53FuelFace(x,Y+w/2,v),col)}
 }
}
function bb53FuelStar(u,y,v,r){
 const center=bb53FuelFace(u,y,v);for(let i=0;i<20;i++){const a=i*Math.PI/10,b=(i+1)*Math.PI/10;triangle(center,bb53FuelFace(u+Math.cos(a)*r,y+Math.sin(a)*r,v),bb53FuelFace(u+Math.cos(b)*r,y+Math.sin(b)*r,v),rgb('#b93133'))}
 for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,b=Math.PI/2+(i+1)*Math.PI/5,R=i%2?r*.32:r*.83,S=(i+1)%2?r*.32:r*.83;triangle(bb53FuelFace(u,y,v-.012),bb53FuelFace(u+Math.cos(a)*R,y+Math.sin(a)*R,v-.012),bb53FuelFace(u+Math.cos(b)*S,y+Math.sin(b)*S,v-.012),rgb('#f6f1db'))}
}
function bb53FuelMesh(){
 const B=bb53FuelBox,sides=['#aca79a','#bcb7a9','#a8a598','#b5b1a3'];
 // Large, jointed concrete forecourt. Two unobstructed driveway openings.
 B(0,.026,0,23.5,.055,21.0,'#a9aaa0');
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)B(i*4.55,.082,j*4.08,4.49,.016,4.02,sides[((i+j)%4+4)%4]);
 for(const x of [-8.4,8.4])B(x,.072,-10.0,5.1,.035,1.1,'#bbbdb3');
 // Low brick-edged central island, gravel strip and flower pots.
 B(0,.08,-9.6,9.3,.22,1.30,'#826854');B(0,.30,-9.6,9.5,.08,1.34,'#c4b8a1');B(0,.385,-9.6,9.15,.032,1.10,'#b7bda8');
 for(let i=-4;i<=4;i++){const u=i*1.03;B(u,.41,-9.6,.37,.22,.38,i%2?'#a87851':'#749894');B(u,.61,-9.6,.31,.16,.32,'#4e773b');for(const off of [-.09,.09])B(u+off,.76,-9.6,.11,.08,.11,i%2?'#eec266':'#f0d7ad')}
 // Broad charcoal canopy, red lettering, slatted underside and white support pillars.
 B(0,3.72,-2.8,19.5,.32,7.5,'#c4c0af');B(0,4.04,-6.57,19.6,.66,.17,'#293a3e');B(0,4.04,.97,19.6,.66,.17,'#293a3e');
 for(const u of [-9.74,9.74])B(u,4.04,-2.8,.17,.66,7.55,'#293a3e');
 B(0,4.70,-2.8,19.6,.10,7.65,'#536065');B(0,4.01,-6.66,19.5,.06,.12,'#b7b19e');
 bb53FuelText(1.0,4.35,-6.671,'TEXACO',.10,'#ef5d49');bb53FuelStar(-7.65,4.37,-6.681,.27);
 for(let u=-9.2;u<=9.2;u+=.46)B(u,3.695,-2.8,.07,.027,7.23,'#9b9686');
 for(const u of [-6.6,0,6.6]){
  B(u,.04,-2.8,2.50,.17,1.18,'#8f9289');B(u,.21,-2.8,.45,3.53,.47,'#e1ded1');B(u,2.61,-2.8,.58,.76,.58,'#b92e31');
  B(u,3.08,-2.8,2.12,.54,.75,'#bd3335');bb53FuelStar(u-.63,3.35,-3.19,.15);
  // Pump body, display, grade buttons, rubber hoses and nozzle holders.
  const x=u+1.05;B(x,.22,-2.8,.72,1.46,.65,'#b62d32');B(x,1.63,-2.8,.74,.12,.67,'#dcd5c7');
  for(const s of [-1,1]){B(x,.95,-2.8+s*.339,.60,.56,.05,'#293b3e');B(x,1.07,-2.8+s*.374,.36,.25,.024,'#b8c5bb');for(const k of [-1,0,1])B(x+k*.155,.80,-2.8+s*.38,.10,.10,.04,k===-1?'#e3bc45':k===0?'#84a177':'#a32f33')}
  for(const t of [-1,1]){const u0=x+t*.30,v=-3.16;const p=bb53FuelFace(u0,1.05,v),q=bb53FuelFace(u0+t*.15,.35,v-.15),r=bb53FuelFace(u0+t*.20,.79,v-.23);roundSegment(p,q,.033,.031,'#242b2c',5);roundSegment(q,r,.031,.035,'#242b2c',5);B(u0+t*.20,.77,v-.23,.095,.18,.09,'#423f37')}
  for(const k of [-1,1])B(u+k*.95,.20,-2.22,.11,.68,.11,'#e2bb57');
  B(u,3.675,-.8,1.20,.04,.32,'#f3edc8');B(u,3.675,-4.8,1.20,.04,.32,'#f3edc8');
 }
 // Shop with large period-style glass frontage, red fascia, door and interior shelves.
 B(4.5,.02,7.45,12.25,.075,5.7,'#b7b4a4');
 for(const u of [-1.6,10.6])B(u,.09,7.45,.21,3.22,5.7,'#a76d52');
 B(4.5,.09,10.3,12.4,3.22,.22,'#ac765c');B(4.5,3.30,7.45,12.65,.25,6.10,'#687779');
 B(4.5,2.65,4.43,12.55,.65,.25,'#b83232');bb53FuelText(4.5,2.96,4.29,'SHOP',.077,'#f4e3d3');
 for(const [u,w] of [[.35,3.9],[7.3,6.6]]){B(u,.10,4.6,w,.60,.19,'#ded9cd');B(u,.70,4.60,w,1.90,.095,'#638a8d');for(let x=u-w/2+.06;x<u+w/2;x+=.95)B(x,.61,4.53,.068,2.05,.10,'#e6dfce');B(u,1.57,4.53,w,.065,.09,'#e6dfce');B(u,2.55,4.53,w,.065,.09,'#e6dfce')}
 for(const u of [2.4,4.0])B(u,.09,4.55,.09,2.36,.18,'#e4e0d4');B(3.2,2.37,4.55,1.69,.13,.18,'#e4e0d4');
 for(const u of [.25,6.0,8.8]){B(u,.12,8.95,1.9,1.72,.60,'#4d6260');for(let j=0;j<3;j++){B(u,.18+j*.49,8.57,1.91,.07,.55,'#c4b899');for(let i=-3;i<=3;i++)B(u+i*.24,.27+j*.49,8.47,.15,.28,.19,['#ad4e44','#bda85c','#668b72','#426d8b'][((i+j)%4+4)%4])}}
 B(8.8,.12,6.2,2.35,.90,.70,'#8b6a51');B(8.8,1.02,6.2,2.48,.10,.80,'#c3b39c');B(8.5,1.12,6.2,.35,.30,.28,'#304046');
 // Open car-wash bay, separate service wall and rotating brush-like detailing.
 B(-7,.06,7.55,7.25,.08,5.55,'#949e99');B(-7,3.3,7.55,7.5,.28,5.9,'#667575');B(-7,2.66,4.75,7.45,.64,.24,'#b83232');bb53FuelText(-7,2.98,4.61,'CAR WASH',.073,'#f4e4cb');
 for(const u of [-10.6,-3.4]){B(u,.10,7.55,.23,3.2,5.55,'#8e9287');B(u,.10,4.70,.30,2.55,.27,'#747f7c')}
 B(-7,.09,10.25,7.15,3.2,.26,'#7c847d');for(const u of [-9.5,-4.6]){B(u,.12,8.15,.23,2.65,.26,'#344e57');B(u,.35,8.17,.77,2.11,.77,'#3f7790');for(let j=0;j<6;j++)B(u,.4+j*.34,8.17,.93,.055,.93,'#5b9296')}
 B(-7,2.68,8.15,5.3,.18,.40,'#536971');
 // Tall roadside sign with a stylised star and service panels, no invented live fuel prices.
 B(9.8,.08,-8.4,.74,4.82,.45,'#858d90');B(9.8,2.05,-8.65,1.02,2.92,.17,'#26383e');B(9.8,4.23,-8.76,.94,.70,.07,'#b73537');bb53FuelStar(9.8,4.60,-8.805,.29);
 bb53FuelText(9.8,4.03,-8.755,'TEXACO',.034,'#e6584e');bb53FuelText(9.8,3.45,-8.755,'SHOP',.042,'#f3e5cb');bb53FuelText(9.8,2.91,-8.755,'WASH',.042,'#f3e5cb');B(9.8,2.47,-8.77,.72,.10,.05,'#96bdb3');
}
const bb53MainRoad=r=>(r.x===35&&r.z===141&&r.X===1)||(r.x===84&&r.z===99&&(r.X===35||r.X===167));
const bb53RoadPrior=bbGresRoadMesh;
bbGresRoadMesh=function(r){
 if(!bb53MainRoad(r))return bb53RoadPrior(r);
 const dx=r.X-r.x,dz=r.Z-r.z,len=Math.hypot(dx,dz),a=Math.atan2(dx,dz),ux=Math.sin(a),uz=Math.cos(a),nx=uz,nz=-ux,x=(r.x+r.X)/2,z=(r.z+r.Z)/2;
 const B=(u,v,y,w,h,d,col)=>box(x+ux*u+nx*v,y,z+uz*u+nz*v,w,h,d,col,a);
 B(0,0,.013,r.w+2.7,.038,len,'#a5a49a');B(0,0,.052,r.w,.035,len+.10,'#424b4c');
 for(let u=-len/2+2.8;u<len/2-1.6;u+=5.8)B(u,0,.091,.115,.014,2.65,'#e5e2ce');
 for(const s of [-1,1]){
  B(0,s*(r.w/2+.80),.056,1.38,.034,len,'#a8a59a');
  for(let u=-len/2+.75;u<len/2;u+=1.5){const X=x+ux*u+nx*s*(r.w/2+.1),Z=z+uz*u+nz*s*(r.w/2+.1);
   const p={x:X-bbGresFuel.x,z:Z-bbGresFuel.z},fu=p.x*bb53FuelC-p.z*bb53FuelS,fv=p.x*bb53FuelS+p.z*bb53FuelC;
   // At the two forecourt access points keep a dropped kerb.
   const dropped=Math.abs(fu)>5.2&&Math.abs(fu)<13.4&&fv< -8.7&&fv>-17.5;
   B(u,s*(r.w/2+.065),.075,.15,dropped?.025:.095,1.46,dropped?'#b9b6aa':'#c6c1b4')
  }
 }
 for(let u=-len/2+9;u<len/2-6;u+=19){const v=(Math.floor((u+len/2)/19)%2?1:-1)*(r.w/2+1.35),p={x:x+ux*u+nx*v,z:z+uz*u+nz*v};
  if(Math.hypot(p.x-bbGresFuel.x,p.z-bbGresFuel.z)<17||bbGresRoads.some(q=>q!==r&&bbGresSegGap(p.x,p.z,q)<q.w/2+1.0))continue;
  B(u,v,.09,.16,5.65,.16,'#7c8583');B(u,v,5.56,.20,.16,.19,'#708080');B(u,v*.80,5.67,Math.abs(v*.4),.15,.16,'#7c8583');B(u,v*.61,5.57,.48,.12,.29,'#536361');B(u,v*.61,5.54,.37,.033,.21,'#eee4c6')
 }
};
const bb53HomePrior=bbGresHouseMesh;bbGresHouseMesh=function(h){bb53HomePrior(h);if(h.z<70||!bbGresRoads.some(r=>bb53MainRoad(r)&&bbGresSegGap(h.x,h.z,r)<14))return;
 const s=h.face===0?1:-1,z=h.z+s*(h.d/2+3.03);for(const d of [-1,1]){const x=h.x+d*(h.w/2-.75);
  for(let row=0;row<4;row++)for(let i=0;i<5;i++){const X=x-.58+i*.29+(row%2?.055:0);box(X,.055+row*.153,z+s*.151,.265,.123,.032,['#a05e48','#b27355','#925840'][(row+i)%3])}
  box(x,.73,z,1.49,.071,.38,'#a27462');box(x+d*.08,.14,z-s*.43,1.25,.90,.62,'#3f6639');box(x+d*.08,.98,z-s*.43,1.32,.11,.68,'#517841')
 }
};
const bb53CarsPrior=bbGresVehicleReset;bbGresVehicleReset=function(...a){const ret=bb53CarsPrior(...a);for(const [u,v,type,color] of [[-9.0,-.8,1,'#e4e1d6'],[8.9,3.1,2,'#b8c3c4']]){const p=bb53FuelPoint(u,v);bbGresCarAdd(p.x,p.z,bb53FuelYaw,type%CITY_CAR_TYPES.length,color)}return ret};


/* V53 — stationary, non-combat Josh heritage guides, with in-world placards. */
const bb53History=[
 {sign:'WREXHAM UNITED FC GROUND',title:'Racecourse Ground',dx:9,dz:4.2,lines:['WALES FIRST HOME','INTERNATIONAL MATCH','WAS HERE IN 1877'],fact:'Wales played its first home international match here on 5 March 1877.',source:'https://faw.cymru/news/celebrating-150-years-of-the-football-association-of-wales/'},
 {sign:'WREXHAM UNI',title:'Wrexham University',dx:5.0,dz:-4.2,lines:['ROOTS DATE TO 1887','SCHOOL OF SCIENCE','AND ART'],fact:'The university traces its origins to the Wrexham School of Science and Art, founded in 1887.',source:'https://wrexham.ac.uk/about/about-the-university/'},
 {sign:'WREXHAM TOWN HALL',title:'Guildhall · Town Hall',dx:-5.5,dz:4.0,lines:['NEW GUILDHALL','OPENED BY PRINCESS','ALEXANDRA IN 1961'],fact:'Princess Alexandra opened the new Guildhall at Llwyn Isaf in 1961.',source:'https://www.casgliadywerin.cymru/sites/default/files/charter_booklet.pdf#page=13'},
 {sign:'WREXHAM LIBRARY',title:'Wrexham Library',dx:-2.3,dz:3.3,lines:['THIS PUBLIC LIBRARY','OPENED ITS DOORS','IN DECEMBER 1972'],fact:'The purpose-built Wrexham Library opened in December 1972.',source:'https://news.wrexham.gov.uk/wrexham-library-is-50-years-old-what-are-your-memories/'},
 {sign:'THE TURF',title:'The Turf Hotel',dx:5.1,dz:3.6,lines:['WREXHAM FOOTBALL','CLUB WAS FOUNDED','AT THE TURF IN 1864'],fact:'Wrexham Football Club was formed at the Turf Hotel in 1864.',source:'https://www.wrexhamafc.co.uk/'}
];
function bb53OutdoorSpot(x,z,gres=false,origin=null){
 for(const rad of [0,.5,1,1.6,2.4,3.3,4.7,6,8,11])for(let i=0;i<(rad?16:1);i++){
  const a=i*Math.PI/8,X=x+Math.sin(a)*rad,Z=z+Math.cos(a)*rad,y=floorAt(X,Z,2,.22);
  if(y>.38||y<-.5||blocked(X,Z,y,.49,1.85))continue;
  if(origin&&(Z-origin.z)*origin.side<.8)continue;
  if(gres&&(bbGresRoads.some(r=>bbGresSegGap(X,Z,r)<r.w/2+.24)||bbGresHouses.some(h=>Math.abs(X-h.x)<h.w/2+.3&&Math.abs(Z-h.z)<h.d/2+.3)||bbGresPubs.some(p=>Math.abs(X-p.x)<p.w/2+.3&&Math.abs(Z-p.z)<p.d/2+.3)))continue;
  return{x:X,z:Z,y};
 }
 return null
}
function bb53Guides(){
 if(!cityRunActive()||!jobRun)return [];
 if(!jobRun.bb53Guides)jobRun.bb53Guides=bb53History.map(h=>{
  const q=CITY_SIGNS.find(s=>s.text===h.sign);if(!q)return null;
  const p=bb53OutdoorSpot(q.x+h.dx,q.z+h.dz,false,{z:q.z,side:h.dz<0?-1:1});if(!p)return null;
  return{...h,...p,yaw:h.dz<0?Math.PI:0,walk:0,scale:1,moving:false,name:'Josh Page · History Buff'}
 }).filter(Boolean);
 return jobRun.bb53Guides
}
function bb53GuidePoint(a,x,y,z){const s=Math.sin(a.yaw),c=Math.cos(a.yaw);return V(a.x+x*c+z*s,a.y+y,a.z-x*s+z*c)}
function bb53DrawGuide(g){
  g.yaw=Math.atan2(player.x-g.x,player.z-g.z);
  humanModel(g,bbJoshOutfit,0,false);
  // A real held placard with dark timber edge, cream front and finger grips.
  poseBox(g,0,.70,.37,1.60,.91,.095,'#5c4a31');poseBox(g,0,.746,.427,1.53,.81,.025,'#f1e4be');
  poseBox(g,0,.745,-.36,.015,.015,.02,'#5c4a31');
  for(const s of [-1,1]){poseBox(g,s*.30,.52,.34,.075,.29,.075,'#806d4d');poseBox(g,s*.32,.75,.32,.13,.14,.12,'#d1a38e')}
}
const bb53CityGeo=cityGeometry;cityGeometry=function(...a){
 const result=bb53CityGeo(...a);if(!cityRunActive()||!player)return result;
 for(const g of bb53Guides())if(dist(player,g)<=46)bb53DrawGuide(g);
 return result
};
const bb53FactReadout=document.createElement('div');bb53FactReadout.hidden=true;bb53FactReadout.setAttribute('role','status');
Object.assign(bb53FactReadout.style,{position:'absolute',left:'50%',bottom:'23%',transform:'translateX(-50%)',width:'max-content',maxWidth:'min(350px,76vw)',padding:'9px 13px',border:'1px solid #d6bd80',borderRadius:'9px',background:'rgba(19,35,39,.94)',color:'#ffefd0',font:'600 13px system-ui',textAlign:'center',pointerEvents:'none',zIndex:'6'});$('hud').appendChild(bb53FactReadout);
function bb53GuideLabels(c,guideOverride=null){
 let near=null,nearD=6;bb53FactReadout.hidden=true;if(!player||(guideOverride===null&&!cityRunActive()&&!bbGresActive()))return;
 for(const g of (guideOverride===null?bb53Guides():guideOverride)){const distance=dist(player,g);if(distance>32)continue;
  const center=bb53GuidePoint(g,0,1.15,.455),p=project(center,c),L=project(bb53GuidePoint(g,-.73,1.15,.455),c),R=project(bb53GuidePoint(g,.73,1.15,.455),c);
  if(!p||!L||!R||p.x<0||p.x>W||p.y<0||p.y>H||!lineClear(eye(),center))continue;
  const width=Math.abs(R.x-L.x);if(width<13)continue;
  fx.save();fx.textAlign='center';fx.textBaseline='middle';fx.fillStyle='#283638';
  const lines=g.lines,size=Math.min(p.scale*.178,width/(Math.max(...lines.map(s=>s.length))*.61));
  if(size>=3.5){fx.font='900 '+size+'px system-ui';for(let i=0;i<lines.length;i++){const q=project(bb53GuidePoint(g,0,1.40-i*.245,.455),c);if(q)fx.fillText(lines[i],q.x,q.y)}}
  const head=project(bb53GuidePoint(g,0,2.06,0),c);if(head&&distance<14){fx.font='700 '+clamp(head.scale*.105,9,16)+'px system-ui';fx.strokeStyle='#17282e';fx.lineWidth=3;fx.strokeText('JOSH PAGE · HISTORY BUFF',head.x,head.y);fx.fillStyle='#ffe3a3';fx.fillText('JOSH PAGE · HISTORY BUFF',head.x,head.y)}
  fx.restore();if(!paused&&distance<nearD&&Math.abs(p.x-W/2)<W*.37&&Math.abs(p.y-H/2)<H*.40){near=g;nearD=distance}
 }
 if(near){const msg=near.title+' — '+near.fact;if(bb53FactReadout.textContent!==msg)bb53FactReadout.textContent=msg;bb53FactReadout.hidden=false}
}
const bb53CitySigns=cityLandmarkLabels;cityLandmarkLabels=function(c){const out=bb53CitySigns(c);bb53GuideLabels(c);return out};
const bb53VenueSigns=cityVenueSigns;cityVenueSigns=function(c){const out=bb53VenueSigns(c);bb53GuideLabels(c);return out};

/* Exactly five elderly, peaceful Gresford pedestrians. Non-graphic persistent falls. */
const bb53ElderSeeds=[[-47,-12.1],[-74,-27],[31,54],[30,122],[100,119]];
const bb53ElderOutfits=[
 {color:'#9b836b',secondary:'#575956',body:{fashion:0,build:5,height:1,gender:0,footwear:0},appearance:{skinColor:'#d6af99',hair:'#babbb5',hairStyle:3,eye:'#6c8186'}},
 {color:'#7a4e63',secondary:'#464b59',body:{fashion:3,build:2,height:1,gender:1,footwear:1},appearance:{skinColor:'#d8ba9e',hair:'#dad9cf',hairStyle:5,eye:'#6c7d72'}},
 {color:'#657b58',secondary:'#4e5656',body:{fashion:3,build:0,height:1,gender:0,footwear:1,beard:1,beardColor:3},appearance:{skinColor:'#aa795d',hair:'#dad8d2',hairStyle:2,eye:'#7a675e'}},
 {color:'#6d7f9d',secondary:'#64636c',body:{fashion:4,build:5,height:1,gender:1,footwear:0},appearance:{skinColor:'#e0bdab',hair:'#c9c7bf',hairStyle:6,eye:'#7e838b'}},
 {color:'#8c7757',secondary:'#4c5049',body:{fashion:0,build:2,height:1,gender:0,footwear:1,beard:1,beardColor:3},appearance:{skinColor:'#c79d85',hair:'#cacac4',hairStyle:1,eye:'#656861'}}
];
function bb53MakeElders(r){
 if(r.bb53Elders)return r.bb53Elders;
 r.bb53Elders=bb53ElderSeeds.map(([x,z],i)=>{
  let p=bb53OutdoorSpot(x,z,true);if(!p){for(const [X,Z] of [[-45,17],[16,68],[32,50],[30,131],[105,128]]){p=bb53OutdoorSpot(X+i*.6,Z,true);if(p)break}}
  if(!p)p={x,z,y:0};
  return{...p,kind:'elderly-civilian',bb53Elder:true,index:i,home:{...p},yaw:i*1.25,walk:0,moving:false,pace:.23+i*.026,walker:i%2===0,goal:null,wait:i*.7,down:null,gone:false}
 });return r.bb53Elders
}
function bb53ElderWalk(a,dt){
 if(a.down){const d=a.down;d.t+=dt;if(d.t>.85){const t=d.t-.85,r=.21*(1-Math.exp(-t*.11)),x=d.x+Math.sin(d.dir)*r+.035*Math.sin(t*.6),z=d.z+Math.cos(d.dir)*r+.035*Math.cos(t*.55);if(!blocked(x,z,a.y,.37,.45)){a.x=x;a.z=z}}return}
 if(a.wait>0){a.wait-=dt;a.moving=false;return}
 if(!a.goal||dist(a,a.goal)<.16){const q=a.home,ang=Math.random()*Math.PI*2,r=1.3+Math.random()*2.9;
  a.goal=bb53OutdoorSpot(q.x+Math.sin(ang)*r,q.z+Math.cos(ang)*r,true);if(!a.goal){a.wait=2;return}
 }
 const q=a.goal,d=dist(a,q),k=Math.min(1,a.pace*dt/Math.max(.001,d)),x=a.x+(q.x-a.x)*k,z=a.z+(q.z-a.z)*k,y=floorAt(x,z,a.y+.36,.22);
 if(y<-.35||Math.abs(y-a.y)>.25||blocked(x,z,y,.45,1.74)||bbGresRoads.some(r=>bbGresSegGap(x,z,r)<r.w/2+.12)){a.goal=null;a.wait=1.5;return}
 const dir=Math.atan2(q.x-a.x,q.z-a.z),turn=Math.atan2(Math.sin(dir-a.yaw),Math.cos(dir-a.yaw));a.yaw+=clamp(turn,-dt*1.15,dt*1.15);a.x=x;a.z=z;a.y=y;a.walk+=dt*1.75;a.moving=true
}
const bb53ElderTickPrior=updateMission;updateMission=function(dt){const result=bb53ElderTickPrior(dt);if(bbGresActive()&&bbGresRun&&!paused&&!finishResult)for(const a of bb53MakeElders(bbGresRun))bb53ElderWalk(a,Math.min(.10,dt));return result};
function bb53WalkingAid(a,pose){
 const B=(x,y,z,w,h,d,col)=>poseBox(pose,x,y,z,w,h,d,col),metal='#a4b0b0',rubber='#343c3e';
 if(a.walker){for(const s of [-1,1]){for(const z of [.32,.73]){B(s*.29,.025,z,.054,.78,.054,metal);B(s*.29,0,z,.075,.08,.075,rubber)}B(s*.29,.78,.52,.065,.06,.47,metal);B(s*.29,.80,.36,.078,.055,.23,rubber);B(s*.29,.40,.52,.052,.045,.45,metal)}B(0,.78,.73,.60,.052,.065,metal);B(0,.40,.73,.60,.052,.065,metal)}
 else{B(.34,.035,.28,.045,.86,.045,a.index===1?'#79664f':metal);B(.34,.875,.19,.075,.055,.24,'#514638');B(.34,0,.28,.073,.080,.073,rubber)}
}
const bb53ElderMeshPrior=dynamicGeometry;dynamicGeometry=function(...args){
 const base=bb53ElderMeshPrior(...args);if(!bbGresActive()||!bbGresRun||!player)return base;
 const saved=vertices;vertices=[];try{
  for(const a of bb53MakeElders(bbGresRun)){if(dist(player,a)> (bb46MobileAuto()?40:62))continue;let p={...a,scale:.94};
   if(a.down){const d=a.down,t=clamp(d.t/.80,0,1),ease=t*t*(3-2*t),angle=d.angle*ease;p={...p,y:a.y-.78*ease+.018*Math.sin(d.t*1.5)*ease,flipAngle:angle+.018*Math.sin(d.t*.95)*ease,sideFlip:d.side,moving:false,walk:0};}
   humanModel(p,bb53ElderOutfits[a.index],a.down?0:a.walk,false);
   bb53WalkingAid(a,a.down?{...p,x:a.down.x,z:a.down.z,scale:.94}:p)
  }
  if(!vertices.length)return base;const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out
 }finally{vertices=saved}
};
const bb53WildRay=wildlifeRay;wildlifeRay=function(o,d,limit){
 const res=bb53WildRay(o,d,limit);if(!bbGresActive()||!bbGresRun)return res;let best=res.distance,animal=res.animal;
 for(const a of bb53MakeElders(bbGresRun)){if(a.down)continue;const h=rayBox(o,d,V(a.x-.32,a.y,a.z-.32),V(a.x+.32,a.y+1.68,a.z+.32),best);if(h<best){best=h;animal=a}}
 return{animal,distance:best}
};
const bb53WildHit=hitWildlife;hitWildlife=function(a,...rest){
 if(!a?.bb53Elder)return bb53WildHit(a,...rest);if(a.down)return;
 const i=Math.floor(Math.random()*4),side=i<2,angle=(i%2?-1:1)*Math.PI/2,dir=a.yaw+(side?(i%2?-Math.PI/2:Math.PI/2):(i%2?Math.PI:0));
 a.down={x:a.x,z:a.z,t:0,side,angle,dir};a.moving=false;a.goal=null;a.walk=0;announce('CIVILIAN DOWN · NO SCORE AWARDED')
};


/* V54 — fictional mega launcher: free aim, instant structure destruction, cinematic impacts. */
function bb54Aim(j,o,d){
 const max=Math.hypot(LIMIT*2,LIMIT-worldMinZ())+30;
 const hit=raycast(o,d,max,bots,true),h=j.fortress;
 // Include every visible roof, wall, tower, and decorative block, even if not a collider.
 let nearest=Infinity;
 for(const p of j.parts){if(p.group!=='hq'||p.hidden||p.bb54Ruined)continue;
  const q=rayBox(o,d,V(p.x-p.w/2-.16,p.y-.16,p.z-p.d/2-.16),V(p.x+p.w/2+.16,p.y+p.h+.16,p.z+p.d/2+.16),max);
  if(q<nearest)nearest=q
 }
 if(Number.isFinite(nearest)&&nearest<=hit.distance+.8){
  return{point:add(o,mul(d,nearest)),distance:nearest,hq:true,hit:null}
 }
 // No aim rejection: open terrain, objects and the arena boundary all accept a shot.
 const point={...hit.point};point.x=clamp(point.x,-LIMIT+.10,LIMIT-.10);point.z=clamp(point.z,worldMinZ()+.10,LIMIT-.10);
 if(hit.zone==='air'||point.y>40){const ground=bb54Ground(point.x,point.z);point.y=ground+.22}
 return{point,distance:Math.max(.5,len(sub(point,o))),hq:false,hit}
}
function bb54Ground(x,z){return realCanyon()&&canyonInsideXZ({x,z})?-CANYON.depth:jungleGrade(x,z)}
function bb54RemoveHq(j,section){
 const all=arenas[JUNGLE_MAP].blocks;
 for(const p of j.parts){if(p.group!=='hq'||p.bb54Ruined||!section(p))continue;p.bb54Ruined=true;
  if(p.collider){const i=all.indexOf(p.collider);if(i>=0)all.splice(i,1);const k=bb47Blocks.indexOf(p.collider);if(k>=0)bb47Blocks.splice(k,1)}
 }
 navCache.clear();
}
function bb54FellTrees(p,r){
 let count=0;for(const t of jungleTrees){
  if(t.felled||Math.hypot(t.x-p.x,t.z-p.z)>r+(t.w||0)*.5)continue;
  const riders=treePlatformActors(t),dx=t.x-p.x,dz=t.z-p.z;
  t.fallPivot=.62;t.fallYaw=Math.abs(dx)+Math.abs(dz)>.1?Math.atan2(dx,dz):t.side*Math.PI/2;
  t.hits=Math.max(21,t.hits||0);t.felled=true;t.fallT=0;t.bent=true;t.branchGone=true;
  if(junglePerches[t.index])junglePerches[t.index].broken=true;treesDestroyed++;count++;treeReplaceColliders(t);
  bulletMarks=bulletMarks.filter(m=>m.tree!==t.index);for(const a of riders)treePlatformFallStart(a,t);
 }
 if(count){navCache.clear();buildMap();ensurePlayerTreeClear()}return count
}
function bb54Burst(j,p,r){
 const loc={zone:'area',point:{...p},normal:null};
 visualBlast(p,r,true,'academy_bazooka',false,loc);
 j.bb54Bursts.push({p:{...p},r,born:matchElapsed,seed:Math.random()*800});
 if(dist(player,p)<95)shake=Math.max(shake,.65*(1-dist(player,p)/110));
}
function bb54Crater(j,p,r=10){
 const q={x:p.x,z:p.z,r,born:matchElapsed,seed:Math.random()*6.28};
 j.bb54Crater.push(q);if(j.bb54Crater.length>100)j.bb54Crater.shift();return q
}
function bb54Impact(j,p,hit){
 bb54Crater(j,p,10);bb54Burst(j,p,10);const count=bb54FellTrees(p,10);
 // A direct hit on ordinary destructible terrain still uses the normal game interaction.
 if(hit?.wallBlock&&wallKey(hit.wallBlock)&&hit.wallBlock[6]!=='tree'&&hit.wallBlock[6]!=='branch')breachPiece(hit.wallBlock,p);
 for(const a of [...bots,...heliPilots.filter(a=>!a.landed)]){if(a.hp<=0||a.ally||a.escort||dist(a,p)>10||Math.abs(a.y+1-p.y)>11)continue;hitBot(a,Math.max(150,a.hp*1.3),false,false,'academy_bazooka',false,{zone:'area',point:V(a.x,a.y+1,a.z),normal:null})}
 hqVehiclesBlast(p,10,250,hit?.vehicle,'academy_bazooka');
 announce('MEGA IMPACT · 20 m CRATER'+(count?' · '+count+' TREES DOWN':''));
}
function bb54StartFinale(j,p){
 const h=j.fortress;j.step=3;j.bb54Final={t:0,next:0,events:[
  {at:.18,x:-12,y:6,z:8,r:6.4,section:'left'},
  {at:.78,x:13,y:7,z:6,r:6.4,section:'right'},
  {at:1.55,x:-18,y:15,z:-2,r:7.3,section:'left'},
  {at:2.26,x:18,y:16,z:-3,r:7.3,section:'right'},
  {at:3.05,x:0,y:8,z:0,r:9.6,section:'center'},
  {at:4.08,x:0,y:3,z:0,r:14.5,section:'all'}
 ]};
 bb54Burst(j,p,8.0);bb54Crater(j,p,10);announce('DIRECT HIT · MORFIA HQ COLLAPSING');
}
function bb54FinalEvent(j,e){
 const h=j.fortress,p=V(h.x+e.x,e.y,h.z+e.z);bb54Burst(j,p,e.r);
 if(e.at===1.55)bb54RemoveHq(j,q=>q.x<h.x-14&&q.y>1.0);
 if(e.at===2.26)bb54RemoveHq(j,q=>q.x>h.x+14&&q.y>1.0);
 if(e.section==='center')bb54RemoveHq(j,q=>q.y>1.05);
 if(e.section==='all'){bb54RemoveHq(j,()=>true);j.integrity=0;bb54Crater(j,{x:h.x,z:h.z},10);bb54FellTrees(h,12);announce('MORFIA MEGA HQ DESTROYED')}
}
function bb54CraterGeometry(j){
 if(!j.bb54Crater?.length)return;
 const n=lite()?20:32;
 for(const c of j.bb54Crater){if(dist(player,c)>150)continue;
  const point=(i,r,lift)=>{const a=i*Math.PI*2/n,rough=1+.025*Math.sin(i*2.15+c.seed)+.025*Math.cos(i*3.1-c.seed),x=clamp(c.x+Math.cos(a)*r*rough,-LIMIT+.02,LIMIT-.02),z=clamp(c.z+Math.sin(a)*r*rough,worldMinZ()+.02,LIMIT-.02);return V(x,bb54Ground(x,z)+lift,z)};
  const mid=V(c.x,bb54Ground(c.x,c.z)+.09,c.z);
  for(let i=0;i<n;i++){
   const a=point(i,c.r*.48,.092),b=point(i+1,c.r*.48,.092),d=point(i,c.r*.83,.095),e=point(i+1,c.r*.83,.095),f=point(i,c.r,.105),g=point(i+1,c.r,.105);
   triangle(mid,b,a,rgb(['#171719','#1c1c1c','#20201d'][i%3]));
   raceQuad(a,b,e,d,['#232322','#292722','#242320'][i%3]);raceQuad(d,e,g,f,['#433629','#372e27','#302c27'][i%3]);
  }
  for(let k=0;k<(lite()?7:15);k++){const a=k*2.399+c.seed,r=c.r*(.14+.66*((k*17%19)/19)),x=c.x+Math.cos(a)*r,z=c.z+Math.sin(a)*r;if(Math.abs(x)>LIMIT-.2||z<worldMinZ()+.2||z>LIMIT-.2)continue;
   box(x,bb54Ground(x,z)+.12,z,.15+(k%3)*.10,.06,.22+(k%4)*.07,k%4===0?'#a14624':'#131516',a)
  }
 }
}
function bb54Glow(x,y,r,stops){
 if(r<1||x<-r||y<-r||x>W+r||y>H+r)return;
 const g=fx.createRadialGradient(x,y,0,x,y,r);for(const [at,col] of stops)g.addColorStop(at,col);fx.fillStyle=g;fx.fillRect(x-r,y-r,r*2,r*2)
}
const bb54DrawExplosions=drawExplosions;drawExplosions=function(c){
 const result=bb54DrawExplosions(c);if(!bb47Active()||jobRun.kind!=='bbultimate'||!player)return result;const j=jobRun;
 fx.save();
 // Rising rolling, soft-edged black smoke, capped by view distance and quality.
 const marks=(j.bb54Crater||[]).filter(q=>dist(player,q)<160).sort((a,b)=>dist(player,a)-dist(player,b)).slice(0,lite()?4:9);
 for(const q of marks){const age=Math.max(0,matchElapsed-q.born),base=bb54Ground(q.x,q.z),n=lite()?5:10;if(age<.45||!lineClear(eye(),V(q.x,base+7,q.z)))continue;
  for(let i=n-1;i>=0;i--){const t=(age+i*1.22)%12,phase=q.seed+i*2.31,x=q.x+Math.sin(phase+t*.43)*(1.3+t*.19)+t*.16,z=q.z+Math.cos(phase+t*.39)*(1.2+t*.14),p=project(V(x,base+.5+t*.94,z),c);
   if(!p)continue;const r=Math.min(Math.max(W,H)*.34,p.scale*(.52+t*.29)),alpha=Math.min(.67,(1-t/12)*.88)*Math.min(1,age/.9);
   bb54Glow(p.x,p.y,r,[[0,'rgba(13,15,16,'+alpha+')'],[.46,'rgba(23,24,24,'+(alpha*.78)+')'],[1,'rgba(40,40,39,0)']])
  }
 }
 // One expanding fireball and pressure ring per impact, layered over the voxel blast.
 for(const b of j.bb54Bursts||[]){const t=matchElapsed-b.born;if(t<0||t>1.35)continue;const p=project(b.p,c);if(!p)continue;
  const grow=1-Math.exp(-t*7),r=Math.min(Math.max(W,H)*.95,p.scale*b.r*(.15+.93*grow)),alpha=Math.max(0,1-t/1.35);
  bb54Glow(p.x,p.y,r*1.15,[[0,'rgba(255,255,212,'+alpha*.9+')'],[.27,'rgba(255,225,129,'+alpha*.66+')'],[.56,'rgba(255,114,25,'+alpha*.45+')'],[.81,'rgba(151,47,18,'+alpha*.18+')'],[1,'rgba(70,23,14,0)']]);
  fx.strokeStyle='rgba(255,201,125,'+(alpha*.42)+')';fx.lineWidth=Math.max(1,r*.032);fx.beginPath();fx.ellipse(p.x,p.y,r*(.65+t*.62),r*(.43+t*.37),0,0,Math.PI*2);fx.stroke()
 }
 fx.restore();return result
};


/* V55 — a continuous morning to starry-night cycle for the two Welsh campaigns.
   A separate, lazy WebGL lighting program keeps the base renderer and jungle unchanged. */
const bb55IsVillage=()=>mode==='play'&&(map===bbGresMap||map===CITY_MAP&&match==='contract'&&jobRun?.kind==='city');
const bb55Frames=[
 {t:0,top:'#58a8e7',horizon:'#d9edf5',fog:'#b6d2d7',night:0,day:1,name:'SUNNY MORNING'},
 {t:65,top:'#3489d1',horizon:'#dbedf4',fog:'#bacfd3',night:0,day:1,name:'SUNNY AFTERNOON'},
 {t:120,top:'#648cbd',horizon:'#f8c58a',fog:'#c5aaa0',night:.16,day:.76,name:'GOLDEN HOUR'},
 {t:173,top:'#434263',horizon:'#dc795a',fog:'#806c80',night:.51,day:.37,name:'SUNSET'},
 {t:207,top:'#17223e',horizon:'#59607b',fog:'#41495f',night:.82,day:.10,name:'TWILIGHT'},
 {t:240,top:'#060d21',horizon:'#24344f',fog:'#202e43',night:1,day:0,name:'STARRY NIGHT'}
];
function bb55Time(seconds){
 const t=clamp(Number(seconds)||0,0,240);let n=1;while(n<bb55Frames.length-1&&t>bb55Frames[n].t)n++;
 const a=bb55Frames[n-1],b=bb55Frames[n],u=clamp((t-a.t)/(b.t-a.t),0,1),v=u*u*(3-2*u);
 return {phase:t/240,top:blendColor(a.top,b.top,v),horizon:blendColor(a.horizon,b.horizon,v),fog:blendColor(a.fog,b.fog,v),day:a.day+(b.day-a.day)*v,night:a.night+(b.night-a.night)*v,name:u<.5?a.name:b.name,bb55:true,time:t}
}
const bb55SkyPrior=skyState;skyState=function(seconds=mode==='play'?matchElapsed:0){return bb55IsVillage()?bb55Time(seconds):bb55SkyPrior(seconds)};
let bb55DrawingSky=null;
const bb55SkyDrawPrior=drawSky;drawSky=function(c,s){bb55DrawingSky=s.bb55?s:null;try{return bb55SkyDrawPrior(c,s)}finally{bb55DrawingSky=null}};
const bb55SkyBodyPrior=skyBody;skyBody=function(c,d,size,col,halo,alpha,moon=false){
 const s=bb55DrawingSky;if(!s)return bb55SkyBodyPrior(c,d,size,col,halo,alpha,moon);
 const u=clamp(s.time/180,0,1);
 if(moon){const az=Math.PI-.20+(s.phase-.83)*.7,el=.23+.37*clamp((s.time-140)/100,0,1);d=V(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));return bb55SkyBodyPrior(c,d,2.1,'#e5e9f4','#c7b9ef',s.night*.99,true)}
 const az=.84+u*Math.PI,el=.13+.87*Math.sin(Math.PI*(.18+u*.82));
 d=V(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));
 return bb55SkyBodyPrior(c,d,2.7,col,halo,1-clamp((s.time-145)/49,0,1),false)
};
const bb55VisitorsPrior=drawSkyVisitors;drawSkyVisitors=function(c,s){if(s.bb55&&map===bbGresMap)citySkyClouds(c,s);return bb55VisitorsPrior(c,s)};

// Reuse the game's original vertex/fragment programs, with a small local-light shader
// addition. The standard renderer retains all buffers, fog, quality and recovery paths.
let bb55Program=null,bb55ProgramFailed=null;
const bb55Fragment=String.raw`
  if(uUseFog>0.5){
   float night=1.0-uDaylight;
   vec3 base=col;
   col*=mix(vec3(1.0),vec3(.31,.36,.48),night);
   if(uWelshVillage>.5){
    float px=vWorld.x,py=vWorld.y,pz=vWorld.z;
    // Wide soft uplighting on the existing stone nave and tower, not a flat overlay.
    float side=1.0-smoothstep(.14,1.14,abs(abs(pz+40.0)-6.74));
    float nave=smoothstep(-51.5,-49.0,px)*(1.0-smoothstep(-24.6,-22.5,px))*side*(1.0-smoothstep(5.5,8.2,py))*smoothstep(-.1,.60,py);
    float tower=(1.0-smoothstep(3.7,5.0,abs(px+54.0)))*(1.0-smoothstep(.2,1.2,abs(abs(pz+40.0)-3.72)))*(1.0-smoothstep(11.0,16.3,py))*smoothstep(-.1,1.0,py);
    float flood=max(nave*(.66+.22*cos((px+40.0)*.81)),tower*.71);
    float sat=max(vColor.r,max(vColor.g,vColor.b))-min(vColor.r,min(vColor.g,vColor.b));
    float window=nave*smoothstep(2.35,2.60,py)*(1.0-smoothstep(4.95,5.4,py))*smoothstep(.15,.34,sat);
    col=mix(col,base*vec3(.96,.99,1.04),clamp(night*flood,0.0,1.0));
    col=mix(col,mix(base,vec3(1.,.90,.75),.36),clamp(night*window*1.55,0.0,.90));
   }
  }
`;
function bb55LightingProgram(){
 if(!gl||!program)return null;
 if(bb55Program?.gl===gl&&bb55Program.base===program)return bb55Program;
 if(bb55ProgramFailed===program)return null;
 try{
  const attached=gl.getAttachedShaders(program)||[],vs0=attached.find(s=>gl.getShaderParameter(s,gl.SHADER_TYPE)===gl.VERTEX_SHADER),fs0=attached.find(s=>gl.getShaderParameter(s,gl.SHADER_TYPE)===gl.FRAGMENT_SHADER);
  if(!vs0||!fs0)throw Error('Missing standard lighting shaders');
  let fragment=gl.getShaderSource(fs0);
  if(!fragment.includes('float strength=(uQuality'))throw Error('Unsupported lighting shader');
  fragment=fragment.replace('uniform vec3 uFog,uLightDir;','uniform vec3 uFog,uLightDir;uniform float uWelshVillage;').replace('float strength=(uQuality',bb55Fragment+'\n  float strength=(uQuality');
  const vs=shader(gl.VERTEX_SHADER,gl.getShaderSource(vs0)),fs=shader(gl.FRAGMENT_SHADER,fragment),p=gl.createProgram();gl.attachShader(p,vs);gl.attachShader(p,fs);gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS)){const error=gl.getProgramInfoLog(p);gl.deleteProgram(p);throw Error(error)}
  gl.deleteShader(vs);gl.deleteShader(fs);
  const loc={pos:gl.getAttribLocation(p,'aPos'),color:gl.getAttribLocation(p,'aColor')};
  for(const name of ['Eye','Right','Up','Forward','Scale','Depth','FogRange','Fog','UseFog','Quality','Daylight','LightDir','Vivid','WelshVillage'])loc[name]=gl.getUniformLocation(p,'u'+name);
  if(bb55Program?.gl===gl)gl.deleteProgram(bb55Program.p);
  bb55Program={p,gl,base:program,loc};return bb55Program
 }catch(e){bb55ProgramFailed=program;console.warn('Welsh night lighting fallback:',e);return null}
}
const bb55GLDrawPrior=glDraw;glDraw=function(data,buffer,c,fog,useFog,...rest){
 if(!bb55IsVillage()||!useFog||!data?.length||worldDaylight>=.995)return bb55GLDrawPrior(data,buffer,c,fog,useFog,...rest);
 const s=bb55LightingProgram();if(!s)return bb55GLDrawPrior(data,buffer,c,fog,useFog,...rest);
 const prev=locations;try{locations=s.loc;gl.useProgram(s.p);gl.uniform1f(s.loc.WelshVillage,map===bbGresMap?1:0);return bb55GLDrawPrior(data,buffer,c,fog,useFog,...rest)}
 finally{locations=prev;gl.useProgram(program)}
};
const bb55RenderPrior=renderWorld;let bb55FilteredCanvas=null;
renderWorld=function(c){
 if(!bb55IsVillage()){if(bb55FilteredCanvas){bb55FilteredCanvas.style.filter='none';bb55FilteredCanvas=null}return bb55RenderPrior(c)}
 const state=skyState(),m=arenas[map],old=m.fog;m.fog=state.fog;
 try{const result=bb55RenderPrior(c);
  if(!gl||bb55ProgramFailed===program){canvas.style.filter='brightness('+(1-.61*state.night).toFixed(3)+')';bb55FilteredCanvas=canvas}
  else if(bb55FilteredCanvas){bb55FilteredCanvas.style.filter='none';bb55FilteredCanvas=null}
  return result
 }finally{m.fog=old}
};

// Village road lamps, including the previous petrol station approach lights.
let bb55LampCache=null;
function bb55Lamps(){
 if(bb55LampCache)return bb55LampCache;
 const list=[];
 for(const r of bbGresRoads){const dx=r.X-r.x,dz=r.Z-r.z,len=Math.hypot(dx,dz),ux=dx/len,uz=dz/len,nx=uz,nz=-ux;
  if(bb53MainRoad(r)){for(let u=-len/2+9;u<len/2-6;u+=19){const v=(Math.floor((u+len/2)/19)%2?1:-1)*(r.w/2+1.35),mx=(r.x+r.X)/2+ux*u,mz=(r.z+r.Z)/2+uz*u,p={x:mx+nx*v,z:mz+nz*v};
    if(Math.hypot(p.x-bbGresFuel.x,p.z-bbGresFuel.z)<17||bbGresRoads.some(q=>q!==r&&bbGresSegGap(p.x,p.z,q)<q.w/2+1))continue;
    list.push({x:p.x,z:p.z,lx:mx+nx*v*.61,lz:mz+nz*v*.61,y:0,h:5.56,existing:true});
   }continue}
  if(r.w<5.2)continue;
  for(let u=10;u<len-6;u+=26){const sign=Math.floor(u/26)%2?1:-1,v=sign*(r.w/2+.92),x=r.x+ux*u+nx*v,z=r.z+uz*u+nz*v;
   if(list.some(p=>Math.hypot(p.x-x,p.z-z)<12)||bbGresRoads.some(q=>q!==r&&bbGresSegGap(x,z,q)<q.w/2+.5)||bbGresHouses.some(h=>Math.abs(x-h.x)<h.w/2+.8&&Math.abs(z-h.z)<h.d/2+.8))continue;
   if(x>-62&&x<-19&&z>-56&&z<-10)continue; // never place road furniture in the church grounds
   const y=bbGriffinGrade(x,z);list.push({x,z,lx:x-nx*sign*.85,lz:z-nz*sign*.85,y,h:y+4.57,existing:false})
  }
 }
 return bb55LampCache=list
}
const bb55LandscapePrior=bbGresLandscape;bbGresLandscape=function(...a){
 const result=bb55LandscapePrior(...a);for(const q of bb55Lamps()){if(q.existing)continue;
  box(q.x,q.y,q.z,.14,4.52,.14,'#566267');roundSegment(V(q.x,q.y+4.45,q.z),V(q.lx,q.h,q.lz),.065,.047,'#69767a',5);box(q.lx,q.h-.045,q.lz,.38,.12,.30,'#687679');box(q.lx,q.h-.054,q.lz,.30,.029,.23,'#f2e7c7');
 }
 for(const s of [-1,1])for(const x of [-48,-40,-33,-26]){const z=-40+s*9.15;box(x,.07,z,.35,.28,.36,'#333c3d');box(x,.33,z,.28,.05,.22,'#d7e5df')}
 return result
};
function bb55Pool(c,p,r,alpha,white=false){
 const g=project(p,c);if(!g||g.x<-100||g.x>W+100||g.y<-100||g.y>H+100||!lineClear(eye(),p))return;
 const pts=[];for(let i=0;i<16;i++){const a=i*Math.PI/8,q=project(V(p.x+Math.cos(a)*r,p.y,p.z+Math.sin(a)*r),c);if(!q)return;pts.push(q)}
 fx.save();fx.beginPath();pts.forEach((v,i)=>i?fx.lineTo(v.x,v.y):fx.moveTo(v.x,v.y));fx.closePath();fx.clip();fx.globalAlpha=alpha;
 glowCircle(g,Math.max(4,g.scale*r*1.15),white?[[0,'rgba(221,242,212,.50)'],[.46,'rgba(174,209,176,.25)'],[1,'rgba(174,209,176,0)']]:[[0,'rgba(255,199,112,.48)'],[.5,'rgba(255,168,56,.20)'],[1,'rgba(255,168,56,0)']]);fx.restore()
}
const bb55StreetFXPrior=cityStreetLightFX;cityStreetLightFX=function(c){
 const result=bb55StreetFXPrior(c);if(map!==bbGresMap||!bb55IsVillage()||!player)return result;
 const s=skyState(),strength=clamp((s.night-.12)/.88,0,1);if(strength<.025)return result;
 fx.save();fx.globalCompositeOperation='screen';
 for(const q of bb55Lamps()){
  if(Math.hypot(player.x-q.x,player.z-q.z)>(lite()?30:52))continue;
  const w=V(q.lx,q.h,q.lz),p=project(w,c);if(!p||p.x<-40||p.x>W+40||p.y<-40||p.y>H+40||!lineClear(eye(),V(q.lx,q.h-.07,q.lz)))continue;
  fx.globalAlpha=strength;glowCircle(p,Math.max(5,Math.min(60,p.scale*1.6)),[[0,'#fff9e2'],[.12,'#ffe9b0'],[.36,'rgba(255,184,78,.31)'],[1,'rgba(255,166,45,0)']]);
  bb55Pool(c,V(q.lx,q.y+.12,q.lz),2.85,strength);
 }
 if(dist(player,{x:-38,z:-40})<55){for(const side of [-1,1])for(const x of [-48,-40,-33,-26]){
   const z=-40+side*9.15,p=project(V(x,.34,z),c);
   if(p&&lineClear(eye(),V(x,.41,z))){fx.globalAlpha=strength;glowCircle(p,Math.max(4,Math.min(32,p.scale*.88)),[[0,'#eaf6ff'],[.2,'rgba(230,246,255,.52)'],[1,'rgba(201,232,255,0)']])}
   bb55Pool(c,V(x,.13,z),2.75,strength*.94,true)
  }
  // Existing stained glass remains in place and is never recreated after the boss escape.
  for(const side of [-1,1])for(const x of [-40,-33,-26]){
   if(side===1&&x===-33&&bbGresRun?.windowBroken)continue;const z=-40+side*7.12,w=V(x,3.8,z),p=project(w,c);
   if(!p||!lineClear(eye(),w))continue;fx.globalAlpha=strength*.45;glowCircle(p,Math.min(45,Math.max(4,p.scale*1.25)),[[0,'rgba(255,227,175,.42)'],[.48,'rgba(245,213,179,.16)'],[1,'rgba(245,213,179,0)']])
  }
 }
 fx.restore();return result
};


/* V56 — compact mobile objective updates and reliable airborne collision. */
(()=>{
'use strict';
const bb56Style=document.createElement('style');
bb56Style.textContent=`
html.mobile-fps-layout #hud #missionPrompt:not([hidden]),html.mobile-fps-layout #hud.single-wayfinder #missionPrompt:not([hidden]){
 top:clamp(78px,15vh,112px)!important;left:50%!important;transform:translateX(-50%)!important;
 width:min(270px,76vw)!important;max-width:76vw!important;min-height:0!important;max-height:none!important;
 padding:7px 10px!important;gap:0!important;border-radius:10px!important;overflow:hidden!important;text-align:center!important;pointer-events:none!important
}
html.mobile-fps-layout #hud #missionPrompt .bb-art,html.mobile-fps-layout #hud #missionPrompt #missionPromptArt,html.mobile-fps-layout #hud #missionPromptDetail,html.mobile-fps-layout #hud #missionPromptBalance{display:none!important}
html.mobile-fps-layout #hud #missionPrompt .mission-prompt-copy{padding:0!important;margin:0!important}
html.mobile-fps-layout #hud #missionPrompt .mission-prompt-kicker{font-size:10px!important;line-height:1.15!important;margin:0 0 3px!important}
html.mobile-fps-layout #hud #missionPromptTitle{font-size:clamp(13px,3.8vw,16px)!important;line-height:1.2!important;margin:0!important}
html.mobile-fps-layout #assetOrderNotice:not([hidden]){top:26%!important;width:min(280px,80vw)!important;padding:7px 10px!important;border-radius:10px!important}
html.mobile-fps-layout #assetOrderTitle{font-size:14px!important;line-height:1.15!important}
html.mobile-fps-layout #assetOrderDetail{font-size:12px!important;line-height:1.25!important;margin-top:3px!important;display:-webkit-box!important;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
html.mobile-fps-layout #squadBriefingPanel .squad-brief-card{width:min(310px,88vw)!important;max-height:85dvh!important;overflow:auto!important;padding:10px!important;gap:7px!important}
html.mobile-fps-layout #squadBriefingPhoto,html.mobile-fps-layout #squadBriefingHint,html.mobile-fps-layout #squadBriefingPanel .squad-brief-controls{display:none!important}
html.mobile-fps-layout #squadBriefingPanel .squad-brief-head{gap:4px!important}
html.mobile-fps-layout #squadBriefingPanel .squad-brief-next{padding:7px!important}
html.mobile-fps-layout #squadBriefingPanel .squad-choices{gap:4px!important}
html.mobile-fps-layout #squadBriefingPanel button{min-height:40px!important;padding:6px 9px!important;font-size:12px!important}
@media(max-height:490px){html.mobile-fps-layout #hud #missionPrompt:not([hidden]),html.mobile-fps-layout #hud.single-wayfinder #missionPrompt:not([hidden]){top:clamp(45px,13vh,65px)!important;width:min(270px,76vw)!important;padding:6px 10px!important;gap:0!important;max-height:none!important}}
`;
document.head.append(bb56Style);
const mobile=()=>mobileFpsLayout||mobileFpsWanted();
const artPrior=missionArt;
missionArt=function(...a){if(!mobile())return artPrior(...a)};
const guidePrior=refreshMissionGuide;
refreshMissionGuide=function(dt=0){const prev=missionGuideKey;const result=guidePrior(dt);if(mobile()&&prev!==missionGuideKey&&missionGuideT>0)missionGuideT=Math.min(5,missionGuideT);return result};

// Outdoor sky is not a roof. Only bypass the old ceiling if it was the nearest collision.
const rayPrior=worldRay;
worldRay=function(o,d,limit=60){
 const base=rayPrior(o,d,limit);
 if((map!==CITY_MAP&&map!==bbGresMap)||d.y<=.000001)return base;
 const cap=(ceiling-o.y)/d.y;
 if(cap<0||cap>=limit||Math.abs(base-cap)>.00001)return base;
 let end=limit;
 for(const b of cityPhysicsRay(o,d,end)){
  if(wallIsBroken(b))continue;
  const [x,z,w,h,l,y=0,kind]=b;
  const t=kind==='hqFence'||kind==='ibFence'||kind==='city:stadiumFence'?fenceBarRay(b,o,d,end):rayBox(o,d,V(x-w/2,y,z-l/2),V(x+w/2,y+h,z+l/2),end);
  if(t<end)end=t;
 }
 for(const k of ['x','z']){const v=d[k];if(Math.abs(v)>.000001){const q=((v>0?LIMIT:k==='z'?worldMinZ():-LIMIT)-o[k])/v;if(q>=0&&q<end)end=q}}
 return end
};

// Hit the actual hanging human as well as the canopy. Keep all normal wall/roof limits.
const humanAirPrior=robotRayHit;
robotRayHit=function(o,d,b,max){
 const hit=humanAirPrior(o,d,b,max);
 if(!heliPilots.includes(b)||b.landed||b.hp<=0||b.dropMode==='zipline')return hit;
 const sc=b.scale||1,sy=Math.sin(b.yaw||0),cy=Math.cos(b.yaw||0),dx=o.x-b.x,dz=o.z-b.z;
 const O=V((dx*cy-dz*sy)/sc,(o.y-b.y)/sc,(dx*sy+dz*cy)/sc),D=V((d.x*cy-d.z*sy)/sc,d.y/sc,(d.x*sy+d.z*cy)/sc);
 let best=hit.distance,zone=hit.zone;
 const parts=[[-.28,1.43,-.32,.28,1.98,.32,'head'],[-.40,.68,-.34,.40,1.43,.34,'body'],[-.57,.71,-.34,-.31,1.40,.39,'body'],[.31,.71,-.34,.57,1.40,.39,'body'],[-.30,-.04,-.31,.30,.79,.34,'leg']];
 for(const [x,y,z,X,Y,Z,k] of parts){const t=rayBox(O,D,V(x,y,z),V(X,Y,Z),best);if(t<best){best=t;zone=k}}
 return {distance:best,zone}
};
const castPrior=raycast;
raycast=function(o,d,max=60,targets=bots,includeWildlife=false,includeAllies=false){
 // Original player shots already include jungle/city paratroopers. Cover the other
 // target-list paths too, without duplicating them or letting dead pilots shield targets.
 if((map===JUNGLE_MAP||map===CITY_MAP||map===bbGresMap)&&!(includeWildlife&&(map===JUNGLE_MAP||map===CITY_MAP))&&targets===bots&&heliPilots.length){
  const airborne=heliPilots.filter(p=>!p.landed&&p.hp>0&&!targets.includes(p));
  if(airborne.length)targets=[...targets,...airborne]
 }
 return castPrior(o,d,max,targets,includeWildlife,includeAllies)
};

/* V74 — structural breaches, animated roof halves and persistent household reactions.
   Static geometry and its collision share the same damage keys. */
const bb74Fallen=new Map(),bb74Residents=[],bb74WallSets=new Map();
const bb74Campaign=()=>mode==='play'&&(map===JUNGLE_MAP||map===CITY_MAP||map===bbGresMap)&&(match!=='friend'||!!coopRun);
const bb74Stair=b=>!!b&&['hqStair','city:cityStair','gresHomeStep','gresStandStep'].includes(b[6]);
const bb74Roof=b=>!!b&&(b.bb74Roof||['hqRoof','hqFactoryRoof','hqTowerRoof','city:civicRoof','city:pubRoof','city:gymRoof','gresRoof'].includes(b[6]));
const bb74Broken=k=>!!wallDamage.get(k)?.breached;
function bb74Breach(k,p){if(!k||bb74Broken(k))return false;wallDamage.set(k,{hits:20,visualHits:20,breached:true,arena:map});wallMaskGroup(k,true);navCache.clear();if(p)wallFragments(p,lite()?4:9);return true}
function bb74Side(b,c){return b[2]>=b[4]?(b[1]<c.z?'north':'south'):(b[0]<c.x?'west':'east')}
function bb74HouseSides(h,arena){
 if(arena===CITY_MAP){const f=wallHouseFaces.get(h);return f?Object.values(f).filter(k=>k.bounds).map(k=>[k]):[]}
 const f=new Map();for(const b of h.sides||[]){const side=bb74Side(b,h);if(!f.has(side))f.set(side,[]);f.get(side).push(b)}return [...f.values()]
}
function bb74GenericSides(roof,blocks){
 const [x,z,w,h,d,y=0]=roof,f=new Map();
 for(const b of blocks){if(b===roof||!wallKey(b)||bb74Stair(b)||bb74Roof(b)||Math.min(b[2],b[4])>1.25||b[3]<1.4)continue;
  const [X,Z,W,H,D,Y=0]=b;if(Math.abs(Y+H-y)>1.0||Y>=y-.7)continue;
  const a=W>=D,edge=a?Math.abs(Math.abs(Z-z)-d/2):Math.abs(Math.abs(X-x)-w/2);
  if(edge>1.0||Math.abs(X-x)>w/2+W/2||Math.abs(Z-z)>d/2+D/2)continue;
  const side=bb74Side(b,{x,z}),key=wallKey(b);if(!f.has(side))f.set(side,[]);if(!f.get(side).includes(key))f.get(side).push(key)
 }return [...f.values()]
}
// V82: roof removal invalidates NPC footing as well as the visual mesh.
function bb82RoofRiders(roof){
 if(map!==JUNGLE_MAP)return [];
 const [x,z,w,h,d,y=0]=roof,top=y+h;
 return [...new Set([...bots,...academySquad])].filter(a=>a&&a.hp>0&&!a.withdrawn&&!a.treePlatformFall&&!a.vehicleMounted&&!a.cityCombatVehicle&&!a.raceCar&&!a.canyonFall&&Number.isFinite(a.y)&&Math.abs(a.x-x)<=w/2+.24&&Math.abs(a.z-z)<=d/2+.24&&a.y>=top-.7&&a.y<=top+.95)
}
function bb82RoofDrop(a){
 // Do not drop a character who is still standing on intact overlapping geometry.
 const support=floorAt(a.x,a.z,a.y+.12,.08);if(support>=a.y-.23)return false;
 if(!treePlatformFallStart(a,null))return false;
 a.bb82RoofFall=true;a.roofAir=false;a.roofJump=null;a.roofGunner=false;a.airRoute=null;a.crouched=false;
 if(a.guardHome?.y>1)a.guardHome={...a.treePlatformFall.end};
 return true
}
function bb74Collapse(roof,sides,axis,base,fraction=false){
 if(!roof||bb74Fallen.has(roof)||bb74Broken(roof)||!sides.length||sides.filter(s=>s.some(bb74Broken)).length<(fraction?Math.ceil(sides.length*.75):3))return;
 const [x,z,w,h,d,y=0]=roof,riders=bb82RoofRiders(roof);
 // Capture the original roof geometry before hiding it; rubble is visual-only to avoid trapping occupants.
 bb74Breach(roof);const spans=(wallMeshSpans.get(roof)||[]).filter(s=>s.backup),parts=[[],[]];
 let low=Infinity;for(const span of spans){const a=span.backup;for(let i=0;i+17<a.length;i+=18){const k=axis==='x'?0:2,c=(a[i+k]+a[i+k+6]+a[i+k+12])/3,j=c<(axis==='x'?x:z)?0:1;for(let n=0;n<18;n++)parts[j].push(a[i+n]);for(let n=1;n<18;n+=6)low=Math.min(low,a[i+n])}}
 const landing=Math.max(0,base||0);bb74Fallen.set(roof,{arena:map,x,z,w,d,y,low:Number.isFinite(low)?low:y,base:landing,axis,t:matchElapsed,parts:parts.map(p=>new Float32Array(p))});
 if(!fraction)for(const keys of sides)for(const k of keys)bb74Breach(k);
 for(const a of riders)bb82RoofDrop(a);
 shake=Math.max(shake,.13);wallFragments(V(x,Math.max(landing+.4,y-.5),z),lite()?12:28);announce('BUILDING COLLAPSED · ROOF DOWN')
}
window.bb74SupportAPI={broken:bb74Broken,breach:bb74Breach,collapse:bb74Collapse,riders:bb82RoofRiders,drop:bb82RoofDrop};
let bb74LastCount=-1;
function bb74Check(){
 if(!bb74Campaign()||!wallDamage.size)return;let count=0;for(const q of wallDamage.values())if(q.breached)count++;if(count===bb74LastCount)return;bb74LastCount=count;
 if(map===CITY_MAP||map===bbGresMap){const houses=map===CITY_MAP?cityHouseLots:bbGresHouses;
  for(const h of houses){if(!h.bb74Roof||bb74Broken(h.bb74Roof))continue;const sides=bb74HouseSides(h,map);bb74Collapse(h.bb74Roof,sides,map===CITY_MAP?'x':'z',0)}
 }
 const blocks=obstacles();for(const b of blocks){if(!bb74Roof(b)||b.bb74House||bb74Broken(b)||!wallMeshSpans.has(b)||b[2]>45||b[4]>45)continue;
  if(map===JUNGLE_MAP&&bb95Supports(b,hqBlocks).length>=2)continue;
   const sides=bb74GenericSides(b,blocks);if(sides.length<3)continue;
  let base=Infinity;for(const side of sides)for(const k of side){const box=k.bounds||k;base=Math.min(base,box[5]||0)}
  bb74Collapse(b,sides,b[2]<b[4]?'x':'z',Number.isFinite(base)?base:0)
 }
}
function bb74DrawRoofs(){
 for(const f of bb74Fallen.values()){if(f.arena!==map||dist(f,player)>(lite()?44:80))continue;
  for(let n=0;n<2;n++){const sign=n?1:-1,u=clamp((matchElapsed-f.t-n*.13)/.85,0,1),drop=Math.max(0,f.low-f.base-.10)*u*u,shift=sign*.50*u;
   const a=f.parts[n];if(a.length){for(let i=0;i<a.length;i+=6)vertices.push(a[i]+(f.axis==='x'?shift:0),a[i+1]-drop,a[i+2]+(f.axis==='z'?shift:0),a[i+3],a[i+4],a[i+5])}
   else{const W=f.axis==='x'?f.w/2:f.w,D=f.axis==='z'?f.d/2:f.d;box(f.x+(f.axis==='x'?sign*W/2+shift:0),f.y-drop,f.z+(f.axis==='z'?sign*D/2+shift:0),W,.18,D,n?'#56585a':'#43494b')}
  }
 }
}
function bb74Resident(h,p,outfit,arena){const a={...p,id:undefined,scale:p.scale||.94,hp:100,bb74Resident:true};bb74Residents.push({h,a,home:{...a},outfit,arena,kind:null,at:null,goal:null})}
function bb74HouseDamaged(r){return bb74HouseSides(r.h,r.arena).some(s=>s.some(bb74Broken))}
function bb74Escape(r){const h=r.h,a=r.a,dx=a.x-h.x,dz=a.z-h.z,ang=Math.atan2(dx,dz);const options=[];
 for(let i=0;i<8;i++){const t=ang+i*Math.PI/4,x=h.x+Math.sin(t)*(Math.max(h.w,h.d)/2+4),z=h.z+Math.cos(t)*(Math.max(h.w,h.d)/2+4);
  if(!blocked(x,z,0,.32,1.8))options.push({x,z})}
 const origin=V(a.x,a.y+.9,a.z);return options.find(q=>lineClear(origin,V(q.x,.9,q.z)))||options[0]||null
}
function bb74TickResidents(dt){
 for(const r of bb74Residents){const a=r.a;if(r.arena!==map||a.hp<=0||dist(a,player)>48)continue;
  if(r.at===null&&bb74HouseDamaged(r)){r.at=matchElapsed;r.kind=['angry','flee','sad'][Math.floor(Math.random()*3)];if(r.kind==='flee')r.goal=bb74Escape(r)}
  if(r.kind==='flee'&&r.goal){const dx=r.goal.x-a.x,dz=r.goal.z-a.z,l=Math.hypot(dx,dz);if(l>.45){const x=a.x,z=a.z;a.yaw=Math.atan2(dx,dz);translate(a,dx/l*Math.min(l,dt*2.7),dz/l*Math.min(l,dt*2.7),.28);a.walk=(a.walk||0)+Math.hypot(a.x-x,a.z-z)*2.8;if(Math.hypot(a.x-x,a.z-z)<.003){r.goal=bb74Escape(r);if(!r.goal)r.kind='sad'}}else r.kind='safe'}
  if(a.y>0)a.y=Math.max(0,a.y-dt*7)
 }
}
function bb74Cry(a,o){const p={...a,yaw:Math.atan2(player.x-a.x,player.z-a.z)},skin=o.appearance?.skinColor||'#d2ae8e',hair=o.appearance?.hair||'#594538',c=o.color;
 for(const k of [-1,1]){local(p,k*.15,.12,0,.25,.66,.25,o.secondary||'#485058');local(p,k*.15,0,.06,.26,.14,.38,'#283138');
  bb67Limb(p,k*.30,1.34,0,k*.36,1.07,.20,.10,.10,c);bb67Limb(p,k*.36,1.07,.20,k*.10,1.53,.32,.085,.085,skin);local(p,k*.10,1.49,.22,.16,.17,.13,skin)}
 local(p,0,.75,0,.58,.65,.36,c);local(p,0,1.37,0,.40,.42,.38,skin);local(p,0,1.74,-.025,.42,.10,.4,hair)
}
function bb74DrawResidents(arena){
 if(mode!=='play'||arena!==map)return;
 for(const r of bb74Residents){const a=r.a,o=r.outfit;if(r.arena!==arena||dist(a,player)>(lite()?23:36))continue;
  if(a.hp<=0){const p={...a,yaw:a.yaw+(a.phase||0)*.25},skin=o.appearance?.skinColor||'#d2ae8e';local(p,0,.04,0,.55,.24,.63,o.color);local(p,0,.04,.48,.36,.25,.34,skin);for(const k of [-1,1]){local(p,k*.16,.04,-.55,.22,.22,.61,o.secondary||'#485058');local(p,k*.35,.04,.04,.19,.19,.45,o.color)}continue}
  if(r.kind==='angry')bb67Resident(a,o,true);
  else if(r.kind==='sad'&&matchElapsed-r.at>=5)bb74Cry(a,o);
  else bb67Human(a,o,a.walk||0,false)
 }
}
window.bbDrawVillageResidents=bb74DrawResidents;
queueMicrotask(()=>{
 for(const h of bbGresHouses){h.bb74Roof=bbGresBlocks.find(b=>b[6]==='gresRoof'&&b[0]===h.x&&b[1]===h.z);if(h.bb74Roof){h.bb74Roof.bb74House=true;h.bb74Roof.bb74Roof=true}}
 for(const h of cityHouseLots){
  const piece=h.shell?.find(p=>p[1]>=h.h-.21&&p[4]<=.21),b=piece&&wallShellBlocks.get(piece);if(b){h.bb74Roof=b;b.bb74House=true;b.bb74Roof=true}
  if(h.w>=5.1&&h.d>=5.5&&h.h>=4.3){const along=Math.abs(Math.sin(h.yaw))>.5;
   for(let i=0;i<12;i++){const q=cityLotPoint(h,h.w/2-.80,h.d/2-.85-i*.30);cityBlocks.push([q.x,q.z,along?.30:1.10,(i+1)*.18,along?1.10:.30,0,'city:cityStair'])}
   const w=h.w-1.65,d=h.d-.42,q=cityLotPoint(h,-.69,0);cityBlocks.push([q.x,q.z,along?d:w,.17,along?w:d,2.16,'city:gallery'])
  }
  for(let n=0;n<h.residentCount;n++){const p=cityLotPoint(h,(n-.5)*1.13,-h.d*.20);bb74Resident(h,{...p,y:0,yaw:h.yaw,phase:n+h.seed%19},{color:n?'#738a7e':'#7f688d',secondary:'#485058',body:{fashion:0,gender:(h.residentGender+n)%2,footwear:1},appearance:{skinColor:['#c58d68','#ac775c','#e3b99a'][h.seed%3],hair:'#594538',hairStyle:(h.seed+n)%4}},CITY_MAP)}
 }
 for(const {p,h,style} of bbHomeResidents)bb74Resident(h,p,{color:['#a56b56','#557c89','#a29670','#78845d','#715b80','#9b646b'][style],secondary:'#485058',body:{fashion:3,build:style%3,gender:style%2,height:2},appearance:{skinColor:['#d2ae8e','#9c7257','#be9272'][style%3],hair:['#6b4c38','#32342e','#8a8075'][style%3],hairStyle:style%6}},bbGresMap);
 bbGresDamageKinds.add('gresHomeStep');bbGresDamageKinds.add('gresStandStep');
 const key=wallKey;wallKey=function(b){return bb74Stair(b)||bb74Roof(b)?b:key(b)};
 const target=wallShotTarget;wallShotTarget=function(r){return bb74Stair(r?.wallBlock)&&!r.bot&&!r.vehicle&&!r.animal?r.wallBlock:target(r)};
 const house=cityHouseMesh;cityHouseMesh=function(x,z,...a){const h=cityHouseLots.find(q=>q.x===x&&q.z===z),g=cityGabledRoof;cityGabledRoof=function(...v){const start=vertices.length;g(...v);wallCaptureKey(h?.bb74Roof,start)};try{return house(x,z,...a)}finally{cityGabledRoof=g}};
 const shot=wallShotCommit;wallShotCommit=function(k,serial,p){
  if(bb74Campaign()&&k&&!bb74Roof(k)&&(bb74Stair(k)||match==='friend'&&coopRun?.host)){let q=wallDamage.get(k);if(q?.breached)return;if(!q){q={hits:0,visualHits:0,arena:map,breached:false};wallDamage.set(k,q)}if(q.lastSerial===serial)return;q.lastSerial=serial;q.hits++;q.visualHits=q.hits;if(q.hits>=(map===JUNGLE_MAP?20:10)){bb74Breach(k,p);announce(bb74Stair(k)?'STAIRS DESTROYED':'WALL BREACHED');bb74Check()}return}
  if(bb74Roof(k))return;const before=bb74Broken(k),out=shot(k,serial,p);if(!before&&bb74Broken(k))bb74Check();return out
 };
 const breach=breachPiece;breachPiece=function(b,p){if(bb74Roof(b))return false;const result=breach(b,p);if(result)bb74Check();return result};
 const blast=boom;boom=function(s,p,hit){const result=blast(s,p,hit);if(bb74Campaign()&&bb69TreeWeapon(s)){const radius=Math.min(3.2,s.blast||2.8);for(const b of obstacles())if(bb74Stair(b)&&!bb74Broken(b)&&Math.hypot(Math.max(0,Math.abs(p.x-b[0])-b[2]/2),Math.max(0,Math.abs(p.z-b[1])-b[4]/2))<=radius&&p.y>=(b[5]||0)-radius&&p.y<=(b[5]||0)+b[3]+radius)bb74Breach(b,p);bb74Check()}return result};
 const grenade=explodeGrenade;explodeGrenade=function(q){const r=grenade(q);if(bb74Campaign()&&q?.g?.damage>0&&!q.g.freeze&&!q.g.smoke&&!q.g.blackout){for(const b of obstacles())if(bb74Stair(b)&&!bb74Broken(b)&&Math.hypot(q.p.x-b[0],q.p.z-b[1])<Math.min(3,q.g.radius||2.8)&&Math.abs(q.p.y-(b[5]||0))<3)bb74Breach(b,q.p);bb74Check()}return r};
 const reset=wallReset;wallReset=function(...a){bb74Fallen.clear();bb74LastCount=-1;for(const r of bb74Residents){Object.assign(r.a,r.home);r.at=null;r.kind=null;r.goal=null}return reset(...a)};
 const tick=update;update=function(dt){const result=tick(dt);if(bb74Campaign()&&!paused&&(map===CITY_MAP||map===bbGresMap))bb74TickResidents(dt);return result};
 // Keep the existing detailed doors and windows but replace the old duplicate static residents.
 cityHomeGeometry=function(...a){const model=humanModel;humanModel=function(p,o,...v){if(p.id==null&&(o.color==='#738a7e'||o.color==='#7f688d'))return;return model(p,o,...v)};try{bb67CityHome(...a)}finally{humanModel=model}bb74DrawResidents(CITY_MAP)};
 const ray=raycast;raycast=function(o,d,max=60,targets=bots,includeWildlife=false,includeAllies=false){const result=ray(o,d,max,targets,includeWildlife,includeAllies);if(!bb74Campaign()||!includeWildlife||map===JUNGLE_MAP)return result;
  let distance=result.distance,who=null;for(const r of bb74Residents){const a=r.a;if(r.arena!==map||a.hp<=0||dist(a,o)>distance+2)continue;const t=rayBox(o,d,V(a.x-.30,a.y+.05,a.z-.30),V(a.x+.30,a.y+1.80,a.z+.30),distance);if(t<distance-.0001){distance=t;who=a}}
  return who?{distance,bot:who,point:add(o,mul(d,distance)),zone:'body',normal:mul(d,-1)}:result
 };
 const hit=hitBot;hitBot=function(b,dmg,...a){if(b?.bb74Resident){b.hp=Math.max(0,b.hp-Math.max(0,dmg));return}return hit(b,dmg,...a)};
 const dyn=dynamicGeometry;dynamicGeometry=function(...a){const base=dyn(...a);if(!bb74Campaign()||!bb74Fallen.size)return base;const old=vertices;vertices=[];try{bb74DrawRoofs();const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out}finally{vertices=old}};
 // Co-op: host owns structure damage, guests apply the same stable block coordinates.
 const id=b=>[b[6],...b.slice(0,6).map(x=>Math.round(x*100)/100)].join(':');
 const net=coopNetworkState;coopNetworkState=function(){const r=net();if(r.world){const broken=[];for(const b of obstacles())if((bb74Stair(b)||bb74Roof(b)||wallKey(b))&&wallIsBroken(b))broken.push(id(b));r.world.structures=broken.slice(0,90)}return r};
 const damage=coopDamage;coopDamage=function(o,d,local=false){const r=raycast(o,d,65);const k=wallShotTarget(r);if(coopRun?.host&&k)wallShotCommit(k,++friendlyShotSerial,r.point);return damage(o,d,local)};
 const receive=coopReceive;coopReceive=function(s){const out=receive(s);if(coopRun&&!coopRun.host&&Array.isArray(s.world?.structures)){const set=new Set(s.world.structures);let changed=false;for(const b of obstacles())if(set.has(id(b))&&!bb74Roof(b))changed=bb74Breach(wallKey(b))||changed;if(changed)bb74Check()}return out};
 bbGresCarInvalidate();navCache.clear();menuMeshPending=true;
});


/* V75 — Hope village: peaceful local exploration and road safety. */
const bbHopeMap=arenas.length,bbHopeLimit=520,bbHopeBlocks=[],bbHopeHomes=[];
arenas.push({name:'Hope · Village Trail',sky:'#85bde5',fog:'#b9d2ca',floor:'#80a75c',wall:'#a49a85',panel:'#d3ccbd',accent:'#ead291',dark:'#43564a',blocks:bbHopeBlocks});
const bbHopeSimMap=arenas.length,hopeSimBlocks=[];arenas.push({name:'Hope · Virtual Robot Academy',sky:'#26354a',fog:'#566b80',floor:'#65737d',wall:'#495362',panel:'#677785',accent:'#66ddd6',dark:'#303a46',blocks:hopeSimBlocks});
const hopeSim=()=>map===bbHopeSimMap;
const hopeHillY=3.18,hopeChurch={x:29,z:-65},hopeCrossZ=35;
const hopeOn=()=>map===bbHopeMap||hopeSim(),hopePlay=()=>hopeOn()&&mode==='play';
const hopeGrade=(x,z)=>hopeHillY*clamp((x-4.6)/11.87,0,1)*clamp((58-x)/9,0,1)*clamp((z+99)/12,0,1)*clamp((-31-z)/12,0,1)+hope85Hill(x,z);
const hopeRoadY=z=>z< -5||z>=35?0:z<22?(z+5)*Math.tan(Math.PI/18)*13/27:(35-z)*Math.tan(Math.PI/18);
const hopeRoadX=z=>z<19?0:z<35?(z-19)*.115:z<62?1.84:z<88?1.84*(88-z)/26:0;
function hopeWarpMesh(start=0){for(let i=start;i<vertices.length;i+=6){const z=vertices[i+2];vertices[i]+=hopeRoadX(z);vertices[i+1]+=hopeRoadY(z)}}
function hopeStrip(x,y,z,w,h,d,col){const n=Math.ceil(d/1.5);for(let i=0;i<n;i++)box(x,y,z-d/2+(i+.5)*d/n,w,h,d/n+.009,col)}
const hopeCollider=(x,z,w,h,d,y=0,kind='hopeScenery')=>{const b=[x,z,w,h,d,y,kind];bbHopeBlocks.push(b);return b};
const hopeChurchPoint=(x,z)=>({x:hopeChurch.x-(z+40),z:hopeChurch.z+(x+37)});
const hopeStops=[
 {x:27.0,z:-73.8,label:'VISIT THE CHURCH',detail:'Walk through the open church doors. Explore the interior and Josh’s history signs before continuing to the Co-op.'},
 {x:-9.1,z:-73.8,label:'CO-OP',detail:'Walk to the village shop. Look both ways before crossing.'},
 {x:-5.55,z:hopeCrossZ,label:'PELICAN CROSSING',detail:'Follow Hawarden Road to the crossing. Wait for the green pedestrian signal.'},
 {x:5.55,z:hopeCrossZ,label:'CROSS SAFELY',detail:'Cross the road while the pedestrian signal is green.'},
 {x:-5.55,z:hopeCrossZ,label:'RETURN ACROSS THE ROAD',detail:'Cross back towards the recreation field when the pedestrian signal is green.'},
 {x:-32,z:hopeCrossZ,label:'RECREATION FIELD',detail:'Follow the footpath to the playground.'},
 {x:-6.2,z:129,label:'SOUTHERN VILLAGE TRAIL',detail:'Continue along the pavement towards the village greenway.'},
 {x:-15,z:154,label:'THE WILLOW GREENWAY',detail:'Explore the recreation area before continuing towards the wooded village approach.'},
 {x:-5.25,z:235,label:'WOODLAND WALK',detail:'Follow the southern pavement towards the tree-lined lane.'},
 {x:-22,z:302,label:'CAERGWRLE HERITAGE WALK',detail:'Explore the bridge and the path towards the stylised castle ruins to finish the trail.'}
].map(p=>({...p,y:hopeGrade(p.x,p.z)}));
let hopeStep=0,hopeGreenUntil=0,hopeCrossWait=0;
const hopeGreen=()=>matchElapsed<hopeGreenUntil;
function hopeRequestCross(){hopeCrossWait=1.25}
const hopeRoads=[{x:0,z:-124,X:0,Z:124,w:7.1},{x:-104,z:-42,X:-6,Z:-46,w:5.6},{x:-102,z:-42,X:-96,Z:65,w:5.1},{x:6,z:-99,X:105,Z:-101,w:5.5},{x:9,z:64,X:102,Z:62,w:5.4}];
// Fagl Lane runs to the right of the supermarket when viewed from the church.
const hopeFaglZ=-109,hopeFaglPlanters=[-96,-88,-79,-68,-58,-50];
function hopeAddHome(x,z,n,rot){if(x< -11&&x> -103&&z> -106&&z< -45)return;const w=5.6+n%3*.38,d=6.7+n%2*.45,h=n%5===2?2.95:4.65,y=hopeGrade(x,z);bbHopeHomes.push({x,z,w,d,h,y,n,rot});hopeCollider(x,z,Math.abs(rot)>.1?d:w,h+1,Math.abs(rot)>.1?w:d,y)}
for(let i=0;i<7;i++)hopeAddHome(-15,-40+i*7.2,i,Math.PI/2);
for(let i=0;i<10;i++){hopeAddHome(14,-35+i*5.65,i+10,-Math.PI/2);bbHopeHomes[bbHopeHomes.length-1].terrace=true;bbHopeHomes[bbHopeHomes.length-1].h=4.65}
for(let i=0;i<7;i++){if(i>=2)hopeAddHome(-30,-119+i*9,i+20,Math.PI/2);hopeAddHome(66,-89+i*10,i+30,-Math.PI/2)}
for(let i=0;i<6;i++){hopeAddHome(-16,64+i*9,i+40,Math.PI/2);hopeAddHome(15,67+i*9,i+50,-Math.PI/2)}
for(let i=0;i<9;i++){const x=-18-i*11.1;hopeAddHome(x,-119,i+62,0)}
// Church model is the existing game's original stylised church, rotated toward the main road.
for(const b of bbGresBlocks){if(!['gresChurch','gresScriptWindow','gresPew'].includes(b[6]))continue;const q=hopeChurchPoint(b[0],b[1]);hopeCollider(q.x,q.z,b[4],b[3],b[2],(b[5]||0)+hopeHillY,'hopeChurch')}
// Large original walk-in supermarket, with the frontage retained near the road.
const hopeMart={x:-56,z:-74,w:88,d:56,h:6.5,front:-12,doorZ:-73.8,gap:4.6,fixtures:[]};
let hopeDoorProgress=0;
const hopeMartWalls=[],hopeMartDoorBlocks=[];
function hopeMartWall(x,z,w,h,d,y=0){const b=hopeCollider(x,z,w,h,d,y,'hopeMartWall');hopeMartWalls.push(b);return b}
for(const z of [-101.8,-46.2])hopeMartWall(-56,z,88,6.5,.4);
hopeMartWall(-99.8,-74,.4,6.5,56);for(const [a,b] of [[-102,-76.1],[-71.5,-46]])hopeMartWall(-12,(a+b)/2,.42,6.5,b-a);
hopeMartWall(-12,-73.8,.42,3.55,4.6,2.95);hopeMartWall(-56,-74,88.3,.25,56.3,6.5);
for(const k of [-1,1])hopeMartDoorBlocks.push(hopeCollider(-11.98,-73.8+k*1.15,.13,2.85,2.3,0,'hopeSlidingDoor'));
// Small, collidable street furniture, kept clear of the shop entrance and junction.
for(const z of hopeFaglPlanters)hopeCollider(-7.9,z,1.12,.75,1.8,0,'hopeFaglPlanter');
for(const x of [-21,-39,-60,-82,-104])hopeCollider(x,-114.3,.48,4.8,.48,0,'hopeFaglTree');
for(const x of [-29,-55,-79,-102])hopeCollider(x,-115.5,9,.85,.32,0,'hopeFaglWall');
for(const x of [-36,-67,-92])hopeCollider(x,-111.6,4.1,1.38,1.75,0,'hopeFaglCar');
for(const [x,z,w,d] of [[-6.7,-103.1,1.4,.45],[-8.3,-101.9,.43,.42],[-10.2,-98.3,.20,.20],[-18,-104.0,.20,.20],[-46,-104.0,.20,.20],[-74,-104.0,.20,.20],[-100,-104.0,.20,.20]])hopeCollider(x,z,w,1.15,d,0,'hopeFaglFurniture');
function hopeFixture(kind,x,z,w,d,h,label){const q={kind,x,z,w,d,h,label};hopeMart.fixtures.push(q);hopeCollider(x,z,w,h,d,0,'hopeStoreFixture');return q}
for(const k of [-1,1])hopeFixture('veg',-19,-62+k*4,3.8,5.2,1.05,'FRESH VEG');
for(const [z,items] of [[-61,['MEAT','MEAT']],[-73.5,['CHILLED','CEREALS','CHOCOLATE','CRISPS']],[-86,['MAGAZINES','PHARMACY']]]){for(let i=0;i<items.length;i++){let x=-32-i*13.2;hopeFixture(items[i]==='MEAT'||items[i]==='CHILLED'?'fridge':items[i]==='MAGAZINES'?'mag':'shelf',x,z,10.6,2.25,2.15,items[i])}}
for(const z of [-54,-60,-66,-82,-88,-94])hopeFixture('fridge',-94,z,4.2,4.1,2.35,z>=-66?'MILK':'BEER');
for(const z of [-92,-96])hopeFixture('wine',-80,z,8,2.4,1.85,'WINE');
for(const z of [-83,-88])hopeFixture('till',-18,z,3.2,1.5,1.08,'CHECKOUT');
hopeFixture('restricted',-16,-92,7.5,1.3,2.35,'AGE RESTRICTED');
for(const z of [-82,-85,-88,-91])hopeFixture('self',-25,z,1.45,1.2,1.65,'SELF CHECKOUT');
// Walk-in authored fantasy academy, independent of any real building's footprint.
function bb113EduCollider(u,v,w,d,h,y=0){return hopeCollider(20-v,36+u,d,h,w,y,'hopeEduOriginal')}
for(const k of [-1,1]){
 bb113EduCollider(k*8,8,8,.56,10.5);bb113EduCollider(k*11.7,-1,.6,18,10.5);
}
bb113EduCollider(0,-9.7,24,.60,10.5);bb113EduCollider(0,8,8,.58,5.6,4.9);
bb113EduCollider(0,-1,24,18,4.5,10.5);bb113EduCollider(0,-18,31,12,25);
for(const [u,v,w,h,spire] of [[-11,-5,6,23,10],[11,-5,6,21,9],[-10,-19,7,29,10],[10,-19,7,27,11],[0,-21,8,33,12],[-4,-9,4,19,7],[5,-11,4.5,22,7.5]])bb113EduCollider(u,v,w,w,h+spire);
for(const k of [-1,1]){
 for(const v of [3.7,-2.4])bb113EduCollider(k*8.4,v,2.2,1.25,.8);
 bb113EduCollider(k*10.1,-4.6,1.7,4.8,2.5);
 bb113EduCollider(k*3.1,8.45,.35,.64,5.55);
}
hopeCollider(-43,36,.3,1.1,27);hopeCollider(-31,22,24,1.1,.3);hopeCollider(-31,50,24,1.1,.3);
const hopeTrees=[];
// Low roadside sandstone retaining wall, with a generous gap for the main church path.
for(const [z,d] of [[-84,17.5],[-61.3,21.5]])hopeCollider(5.18,z,.57,1.0,d,0,'hopeRetainingWall');
for(const [x,z] of [[12,-96],[44,-86],[48,-57],[34,-40],[21,-43],[-32,-96],[-31,-63],[-40,-57],[19,-81],[20,-62],[27,-50],[-53,-48],[-53,12],[-55,23],[-46,54],[-55,63],[44,42],[38,60],[74,17],[80,-20],[83,46],[-72,-24],[-72,52]]){if(x< -11&&x> -104&&z> -105&&z< -45)continue;const y=hopeGrade(x,z);hopeTrees.push({x,z,y});hopeCollider(x,z,.68,3,.68,y)}
// A few thin collisions for play equipment, keeping the open field walkable.
for(const [x,z] of [[-31,34],[-35,34],[-31,38],[-35,38],[-25,33],[-25,39]])hopeCollider(x,z,.18,2.5,.18);
function hopeShift(start,fromX,fromZ,toX,toZ,y,rot=0){const c=Math.cos(rot),s=Math.sin(rot);for(let i=start;i<vertices.length;i+=6){const x=vertices[i]-fromX,z=vertices[i+2]-fromZ;vertices[i]=toX+x*c+z*s;vertices[i+1]+=y;vertices[i+2]=toZ-x*s+z*c}}
function hopeHouse(h){
 const start=vertices.length,{w,d,n}=h,body=h.terrace?'#a65a46':['#b16c53','#d9d3c2','#a16d57','#d5c4ad','#b26151','#a99b86'][n%6],mock={x:0,z:0,w,d,h:h.h,face:0,seed:n,bbDormer:n%5===2};
 box(0,0,0,w,h.h,d,body);bbHomeRoof(mock,'#495057',body);
 if(h.terrace){for(let row=0;row<22;row++)for(let k=0;k<Math.ceil(w/.47);k++){const X=-w/2+.23+k*.47+(row%2?.17:0);if(X>w/2-.08)continue;box(X,.13+row*.20,d/2+.025,.42,.17,.027, ['#9d5341','#ad624c','#b36b53'][(row+k+n)%3])}box(0,2.40,d/2+.16,w+.06,.15,.81,'#505a60');box(0,2.49,d/2+.15,w+.08,.10,.82,'#727a7a')}
 for(const k of [-1,1]){bbHomeWindow(mock,k*w*.29,1.02,d/2,n%6,1.33,1.14);if(h.h>3.3)bbHomeWindow(mock,k*w*.27,2.85,d/2,(n+3)%6,1.25,1.10)}
 const rear={...mock,face:1};for(const k of [-1,1])bbHomeWindow(rear,k*w*.28,1.1,-d/2,(n+1)%6,1.2,1.1);
 mock.bbDoor={x:0,z:d/2+.12,sg:1,angle:0,style:bbHouseDoorStyles[n%bbHouseDoorStyles.length],block:[]};bbHomeDoorMesh(mock);
 box(0,.015,d/2+1.05,1.45,.055,2.1,'#c6bba7');for(const k of [-1,1]){box(k*(w/2-.65),0,d/2+1.9,1.35,.50,.24,'#a19580');box(k*(w/2-.65),.49,d/2+1.9,1.4,.21,.29,'#527443')}
 hopeShift(start,0,0,h.x,h.z,h.y,h.rot)
}
function hopeSign(x,y,z,label,rot=0){const start=vertices.length;bbGriffinSign(0,y,0,label,1);for(let i=start;i<vertices.length;i+=6)vertices[i]=-vertices[i];hopeShift(start,0,0,x,z,0,rot)}
function hopeShopLegacy(){
 box(-19,0,-74,14,4.2,12,'#d8d9d0');box(-19,4.2,-74,14.5,.24,12.5,'#505c60');
 box(-11.93,2.85,-74,.20,.99,12.2,'#168ca3');hopeSign(-11.75,3.02,-74,'CO-OP',Math.PI/2);
 for(const z of [-78,-75.65,-71.4]){box(-11.88,.36,z,.15,2.15,2.12,'#a5b9ba');box(-11.78,.44,z,.06,1.98,1.94,'#4f747e');for(const k of [-1,1])box(-11.71,.43,z+k*.50,.05,2,.045,'#cbd5d0');box(-11.7,1.52,z,.04,.05,2,'#c9d5cf')}
 box(-11.82,.04,-73.4,.17,2.55,1.66,'#345d67');box(-11.70,.24,-73.4,.05,1.95,1.38,'#7599aa');box(-11.62,1.12,-73.4,.045,.06,.08,'#d9e0da');
 box(-9.35,.01,-74,5.05,.065,13,'#b8b8ad');for(let z=-79;z<=-69;z+=2.5){box(-9.1,.079,z,4.2,.02,.075,'#e8e6ce')}
 for(const z of [-79,-69]){box(-11.2,.08,z,.80,.42,.80,'#7c6650');box(-11.2,.48,z,.88,.51,.88,'#567942')}
}

function hopeCoopExterior(){
 // Grey rendered twin gables with brick plinths; the original walk-in shell remains intact.
 const front=-11.69, grey='#656d6e', slate='#454d54', trim='#dddcd1';
 for(const [a,b] of [[-101.9,-76.15],[-71.45,-46.1]]){const z=(a+b)/2,d=b-a;box(front,.04,z,.20,6.47,d,grey);box(front+.12,.045,z,.08,.68,d,'#925e4b');for(let row=0;row<4;row++){for(let k=a+.25+(row%2?.34:0);k<b-.12;k+=.68)box(front+.18,.10+row*.15,k,.025,.115,.60,['#8a5848','#a26b52','#9b6754'][(row+Math.round((k+105)*10))%3])}}
 // Each gable roof is modelled in slate courses, extending back over the flat ceiling.
 for(const z of [-85.4,-62.2]){
  const half=8.2,ridge=10.4,eave=6.52;
  triangle(V(front+.15,eave,z-half),V(front+.15,ridge,z),V(front+.15,eave,z+half),rgb(grey));
  for(const side of [-1,1]){
   const pt=(x,u,offset=0)=>V(x,eave+(ridge-eave)*(1-u)+offset,z+side*(half+.25)*u);
   cityFaceQuad(pt(-26,0),pt(-11.20,0),pt(-11.20,1),pt(-26,1),slate);
   for(let row=0;row<13;row++){const u=row/13,v=(row+1)/13;for(let k=0;k<20;k++){const x=-25.94+k*.73;cityFaceQuad(pt(x,u+.007,.025),pt(x+.69,u+.007,.025),pt(x+.69,v-.009,.025),pt(x,v-.009,.025),['#41494f','#4a5259','#596067'][(row*4+k*7)%3])}}
   box(-18.6,eave-.07,z+side*(half+.20),14.9,.15,.16,'#41494a');
   roundSegment(V(-11.15,ridge+.04,z),V(-11.15,eave-.05,z+side*(half+.25)),.105,.10,'#41494a',5)
  }
  box(-18.55,ridge-.04,z,15.05,.15,.27,'#3f484d');
  // White multi-pane windows and illustrated produce displays.
  for(const [y,w,h] of [[.92,5.1,2.17],[4.05,4.5,1.6]]){
   box(front+.20,y-.12,z,.18,h+.24,w+.25,trim);box(front+.32,y,z,.07,h,w,'#506a71');
   for(let k=0;k<4;k++)box(front+.39,y,z-w/2+(k+.5)*w/4,.035,h-.10,w/4-.08,k%2?'#6f8990':'#5a777e');
   if(y<2){for(let k=0;k<6;k++){const Z=z-w*.40+k*w*.16;roundSegment(V(front+.435,y+.24+(k%3)*.20,Z),V(front+.49,y+.24+(k%3)*.20,Z),.37,.37,k%2?'#96ab5f':'#d5a969',9);box(front+.49,y+.53+(k%3)*.20,Z,.025,.12,.18,'#4e763c')}}
   for(let k=0;k<=4;k++)box(front+.52,y-.03,z-w/2+k*w/4,.08,h+.06,.085,trim);box(front+.52,y+h*.72,z,.08,.065,w,trim);box(front+.55,y-.13,z,.30,.12,w+.35,trim)
  }
  // Four blue Co-op style letters in a compact two-by-two arrangement.
  const markX=front+.3;for(let row=0;row<2;row++)for(let col=0;col<2;col++){const glyph=(row===0?'CO':'OP')[col],g=bbGresGlyphs[glyph];if(!g)continue;for(let r=0;r<5;r++)for(let k=0;k<3;k++)if(g[r]&(1<<(2-k)))box(markX,3.80-row*.43-r*.068,z+.24-col*.32-k*.068,.075,.065,.065,'#75cbe5')}
  // Brick chimneys, projecting mortar bands, chimney pots.
  for(const [X,Z,H] of [[-21.5,z-4.9,2.8],[-25,z+5.1,2.0]]){box(X,7.6,Z,.73,H,.85,'#855747');for(let k=0;k<Math.floor(H/.23);k++)box(X,7.75+k*.23,Z,.76,.025,.88,'#ac8b72');box(X,7.6+H,Z,.90,.13,.99,'#61544a');for(const s of [-1,1])roundSegment(V(X,7.75+H,Z+s*.22),V(X,8.03+H,Z+s*.22),.12,.12,'#9a6b51',8)}
 }
 // Brick inset and small dark entrance canopy, rather than the former continuous teal stripe.
 box(-11.47,3.02,-73.8,.27,3.35,4.56,'#a96b50');for(let y=3.13;y<6.3;y+=.26)box(-11.31,y,-73.8,.035,.025,4.5,'#c18b70');
 box(-11.22,2.94,-73.8,1.35,.19,5.3,'#3d494d');for(const z of [-76.45,-71.15])box(-11.1,.10,z,.18,2.83,.18,'#41494a');hopeSign(-10.46,3.22,-73.8,'CO-OP',Math.PI/2);
 // Lower side wings with framed white windows and slate canopy.
 for(const z of [-99,-96,-51.5,-48.4]){box(-11.42,1.02,z,.16,1.65,2.6,trim);box(-11.31,1.12,z,.065,1.45,2.38,'#637c83');for(const o of [-.78,0,.78])box(-11.24,1.10,z+o,.04,1.50,.07,trim);box(-11.24,2.12,z,.04,.075,2.38,trim)}
 for(const z of [-97.5,-50]){box(-11.18,2.78,z,1.33,.19,8.1,'#485254');box(-11.12,2.68,z,.12,.14,8.1,'#394448')}
 box(-8.65,.032,-74,6.25,.06,55.5,'#b0afa4');for(const z of hopeFaglPlanters){box(-7.9,.10,z,1.12,.56,1.8,'#363e3b');box(-7.9,.65,z,1.19,.09,1.87,'#525851');box(-7.9,.738,z,1.02,.05,1.68,'#77705a');for(let k=0;k<5;k++){box(-7.9+(k%2-.5)*.34,.78,z-.64+k*.32,.45,.24,.37,['#67814b','#72894f','#81934f'][k%3]);if(k%2===0)box(-7.90,.99,z-.64+k*.32,.13,.09,.13,'#d5c294')}}
}
function hopeFaglSign(x,z,y,w,h,lines,bg='#e8e7df',ink='#30383a'){
 box(x,y,z,.17,h,w,'#565b58');box(x+.10,y+.045,z,.06,h-.09,w-.09,bg);
 const step=Math.min(.069,(h-.15)/(lines.length*6), (w-.65)/(Math.max(...lines.map(t=>t.length))*4));
 for(let j=0;j<lines.length;j++){const str=lines[j],wide=str.length*4*step;for(let i=0;i<str.length;i++){const g=bbGresGlyphs[str[i]];if(!g)continue;for(let r=0;r<5;r++)for(let k=0;k<3;k++)if(g[r]&(1<<(2-k)))box(x+.15,y+h-.13-j*step*6-r*step,z+w*.43-i*4*step-k*step,.025,step*.87,step*.87,ink)}}
 const A=V(x+.17,y+.15,z-w*.35),B=V(x+.17,y+h*.5,z-w*.47),C=V(x+.17,y+h-.15,z-w*.35);roundSegment(A,B,.047,.047,ink,4);roundSegment(B,C,.047,.047,ink,4)
}
function hopeFaglLane(){
 const z=hopeFaglZ;
 // Walkable tarmac road, kerbs, pavements and double yellow lines.
 for(const side of [-1,1]){box(-58,.092,z+side*4.42,115,.045,1.64,'#aaa9a0');box(-58,.105,z+side*3.57,115,.08,.12,'#c6bfae');for(const o of [0,.18])box(-58,.155,z+side*(3.31-o),115,.018,.072,'#d6a64b');for(let x=-113;x<-6;x+=3.2)box(x,.14,z+side*4.45,.022,.008,1.55,'#8e938e')}
 box(-59,.089,z,118,.049,7.05,'#777c7b');
 for(let x=-113;x<-8;x+=6.4)box(x,.147,z,2.85,.017,.105,'#e4e2d8');
 // Side road mouth with give-way dashes and a hollow triangle.
 for(let i=0;i<6;i++)box(-4.1,.15,z-3.02+i*1.02,.36,.018,.65,'#eeeae1');
 for(const [ax,az,bx,bz] of [[-8,z-1.42,-5.9,z],[-5.9,z,-8,z+1.42],[-8,z+1.42,-8,z-1.42]])roundSegment(V(ax,.17,az),V(bx,.17,bz),.07,.07,'#efeee2',4);
 for(const side of [-1,1]){box(-4.65,.13,z+side*4.25,1.8,.035,1.12,'#d6c29b');for(let i=0;i<4;i++)for(let j=0;j<6;j++)box(-5.32+i*.42,.169,z+side*4.25-.46+j*.18,.08,.018,.08,'#b8a984')}
 roundSegment(V(-2,.105,z+4.5),V(-2,.137,z+4.5),.45,.45,'#424949',16);
 // Bilingual direction signs and dark planters by the forecourt.
 for(const s of [-1,1])box(-6.7,.08,-103.1+s*.72,.095,3.55,.095,'#969c98');
 hopeFaglSign(-6.7,-103.1,2.73,2.6,1.04,['YR WYDDGRUG 6','MOLD A541','SPORTS CENTRE']);
 hopeFaglSign(-6.7,-103.1,1.92,2.6,.76,['OVERHEIGHT VEHICLES','TURN RIGHT']);
 hopeFaglSign(-6.7,-103.1,1.27,2.6,.60,['PARC Y GORFFENNOL','PARK IN THE PAST'],'#996740','#f7edda');
 hopeSign(-5.0,1.25,-114.8,'FAGL LANE',Math.PI/2);box(-5.0,.10,-114.8,.10,1.4,.10,'#767e77');
 // Pavement benches, public waste bin, stone walls, timber fencing and hedge.
 for(const [x,Z] of [[-5.9,-115.3],[-12,-115.3]]){box(x,.44,Z,1.85,.12,.55,'#9d7651');for(let k=0;k<3;k++)box(x,.67+k*.14,Z-.24,1.85,.09,.07,'#a67c55');for(const o of [-.65,.65]){box(x+o,.10,Z,.10,.42,.4,'#424947');box(x+o,.42,Z-.25,.075,.65,.075,'#424947')}}
 box(-8.3,.10,-101.9,.43,.77,.42,'#394440');box(-8.3,.87,-101.9,.48,.11,.47,'#535b56');box(-8.04,.66,-101.9,.03,.15,.23,'#222c2a');
 for(const x of [-29,-55,-79,-102]){box(x,.05,-115.5,9,.80,.32,'#929183');for(let j=0;j<3;j++)for(let k=0;k<16;k++)box(x-4.2+k*.55+(j%2)*.12,.13+j*.23,-115.30,.48,.16,.035,['#a09e8e','#827f71','#b4ad96'][(j+k)%3]);box(x,.84,-115.5,9.1,.12,.40,'#b2ae9b');for(let i=0;i<8;i++)box(x-3.9+i*1.10,.95,-115.6,1.2,.67+(i%3)*.13,.93,['#536f3e','#607e43','#466739'][i%3])}
 for(let x=-19;x>-96;x-=1.8){box(x,.08,-103.1,.105,1.45,.12,'#8b8171');box(x+.77,.30,-103.1,1.7,.13,.105,'#978b78');box(x+.77,1.14,-103.1,1.7,.13,.105,'#978b78')}
 // Mature trees and varied low-poly crowns.
 for(const [i,x] of [-21,-39,-60,-82,-104].entries()){const Z=-114.3,H=5.0+i%3*.8;roundSegment(V(x,.08,Z),V(x,H,Z),.27,.17,'#726050',8);for(let j=0;j<7;j++){const a=j*2.39996,X=x+Math.sin(a)*1.45,ZZ=Z+Math.cos(a)*1.16,Y=H-1.3+(j%3)*.65;roundSegment(V(x,H-2.4,Z),V(X,Y,ZZ),.10,.055,'#685443',5);box(X,Y,ZZ,2.1,1.65,2.1,['#5a7946','#6d884b','#486a3c'][j%3],a)}box(x,H+.3,Z,2.55,1.65,2.5,'#68844b')}
 for(const x of [-18,-46,-74,-100]){box(x,.12,-104,.14,4.8,.14,'#777e78');box(x,4.83,-105.03,.14,.12,2.12,'#757e79');box(x,4.74,-105.98,.38,.10,.55,'#aeb5a8')}
 for(const [i,x] of [-36,-67,-92].entries())hopeParkCar(x,-111.6,1,i+1);
 // Roadside warning sign, green utility cabinet and a second public bin.
 box(-15,.12,-104.65,.10,2.45,.10,'#7c8279');box(-14.94,1.75,-104.65,.12,.72,.58,'#dcb35a');
 triangle(V(-14.86,2.39,-104.65),V(-14.86,1.86,-104.91),V(-14.86,1.86,-104.39),rgb('#a94136'));
 triangle(V(-14.85,2.27,-104.65),V(-14.85,1.93,-104.84),V(-14.85,1.93,-104.46),rgb('#eee6d0'));
 box(-19.3,.12,-104.45,.56,.85,.66,'#56745a');box(-19.3,.99,-104.45,.64,.08,.76,'#687d65');
 box(-9.1,.13,-115.2,.46,.82,.44,'#3c4442');box(-9.1,.95,-115.2,.51,.09,.49,'#59625b');

 // Utility poles and overhead cables.
 for(let i=0;i<3;i++){const x=-20-i*37;box(x,.10,-115.0,.17,5.8,.17,'#756653');box(x,5.65,-115,.10,.10,1.0,'#65655c');if(i<2)for(const o of [-.34,.34])roundSegment(V(x,5.65,-115+o),V(x-37,5.65,-115+o),.016,.016,'#454b48',4)}
}
function hopeShop(){
 const q=hopeMart;
 // Physics blocks have already been mirrored into world space; convert back to
 // the local drawing space before hopeLandscape mirrors the finished mesh.
 for(const b of hopeMartWalls){const [worldX,worldZ,w,h,d,worldY]=b,z=-worldZ,x=worldX-hopeRoadX(z),y=worldY-hopeRoadY(z);box(x,y,z,w,h,d,y>6?'#555e61':'#d8d9d0')}
 // Interior ceiling panels, wall trim and protective skirting. These are all
 // drawn in shop-local coordinates, with no opening blocked by the decoration.
 for(let x=-99.3;x<-12.5;x+=6){const X=Math.min(x+6,-12.5);for(let z=-101.5;z<-46.5;z+=5){const Z=Math.min(z+5,-46.5);box((x+X)/2,6.47,(z+Z)/2,X-x-.035,.035,Z-z-.035,'#e3e7df')}}
 for(let x=-99;x<-12.5;x+=6)box(x,6.44,-74,.055,.035,55.0,'#a4b2af');
 for(let z=-101.5;z<-46.5;z+=5)box(-56,6.44,z,87,.035,.055,'#a4b2af');
 for(const z of [-101.55,-46.45]){box(-56,.03,z,87,.20,.095,'#8e9a95');box(-56,2.80,z,87,.21,.045,'#358a96');for(let x=-97;x<-14;x+=7.5)box(x,.23,z,.055,6.20,.055,'#b4bcb4')}
 box(-99.55,.03,-74,.095,.20,55,'#8e9a95');box(-99.55,2.80,-74,.045,.21,55,'#358a96');
 for(const [a,b] of [[-101.55,-76.15],[-71.45,-46.45]]){const z=(a+b)/2,d=b-a;box(-12.25,.03,z,.095,.20,d,'#8e9a95');box(-12.25,2.80,z,.045,.21,d,'#358a96')}

 box(q.x,.018,q.z,q.w-.5,.055,q.d-.54,'#dedbd0');
 for(let x=-98;x<-13;x+=3.1)box(x,.075,q.z,.023,.007,q.d-.8,'#b3b4a9');
 for(let z=-101;z<-46;z+=3.1)box(q.x,.075,z,q.w-.5,.007,.026,'#b3b4a9');
 hopeCoopExterior();
 box(-11.65,2.84,-73.8,.31,.14,5.0,'#a7bbb9');box(-11.70,.01,-73.8,.36,.08,4.7,'#9aa9a8');box(-11.55,2.97,-73.8,.18,.16,.45,'#344953');
 for(let x=-93;x<-15;x+=8)for(const z of [-96,-83,-69,-56]){box(x,6.25,z,4,.13,.46,'#f8f1d9');box(x,6.39,z,4.1,.09,.56,'#a3b1ae')}
 const goods=['#c94c46','#e9bd58','#5b9a7a','#7299b5','#be885a','#83985c','#e5e0cb','#854e68'];
 for(const a of q.fixtures){const {kind,x,z,w,d,h,label}=a,front=z+d/2;
  if(kind==='veg'){box(x,0,z,w,.56,d,'#826a4e');box(x,.56,z,w+.1,.16,d+.1,'#3c5144');for(let i=0;i<5;i++)for(let j=0;j<5;j++){const X=x-w*.39+i*w*.195,Z=z-d*.4+j*d*.2;box(X,.72,Z,w*.17,.16,d*.17,'#4a5940');for(let k=0;k<4;k++)box(X+(k%2-.5)*.24,.88,Z+(Math.floor(k/2)-.5)*.22,.22,.18,.22,['#c6583b','#89a641','#e1a343','#527a39'][(i+j)%4])}}
  else if(kind==='till'||kind==='self'){box(x,0,z,w,kind==='till'?1.0:1.2,d,'#647980');box(x,1.0,z,w+.05,.09,d+.05,'#b6c4bf');box(x,1.11,z,.48,.31,.13,'#35464e');box(x,1.17,z+.085,.38,.18,.03,'#86b8c6');box(x+.51,1.10,z,.26,.12,.24,'#333b40');if(kind==='till'){box(x-.75,1.10,z,.9,.03,.64,'#313b41');for(let i=0;i<5;i++){box(x-1.25+i*.48,.72,front+.01,.40,.20,.025,['#e3d6a8','#92b4ab','#927bad'][i%3]);box(x-1.25+i*.48,.80,front+.028,.28,.035,.018,'#ebe5ce')}hopeSign(x,.24,front+.08,'LOTTERY',0)}}
  else{box(x,0,z,w,.14,d,'#77817e');box(x,.13,z,w,h-.13,.12,kind==='fridge'?'#849da2':'#b7beb4');for(const k of [-1,1])box(x+k*w/2,.13,z,.12,h-.13,d,'#a4aaa4');let rows=kind==='wine'?3:4;
   for(let r=0;r<rows;r++){const y=.21+r*(h-.35)/rows;box(x,y,z,w,.085,d,'#c5c9b9');for(let i=0;i<Math.floor(w/.65);i++){const X=x-w/2+.40+i*.65,c=goods[(i+r*3+Math.round(-z))%goods.length];for(const k of [-1,1]){let ww=kind==='wine'?.18:kind==='mag'?.48:.48,hh=kind==='wine'?.31:kind==='mag'?.33:.25;box(X,y+.10,z+k*d*.26,ww,hh,.20,c);if(kind==='wine')box(X,y+.41,z+k*d*.26,.08,.13,.08,'#c3a778');else box(X,y+.17,z+k*d*.39,ww*.78,.08,.028,'#e0d9c5')}}}
   if(kind==='fridge'){for(let i=0;i<=Math.ceil(w/1.25);i++)box(x-w/2+i*w/Math.ceil(w/1.25),.16,front+.02,.055,h-.16,.05,'#c9d9dc');box(x,h-.04,front+.02,w,.09,.05,'#dbe5de')}
   if(kind==='restricted'){box(x,.12,front+.045,w,h-.12,.09,'#69767b');hopeSign(x-1.75,1.35,front+.14,'TOBACCO',0);hopeSign(x+1.60,1.35,front+.14,'NICOTINE',0)}
  }
  const sz=kind==='restricted'?2.38:Math.max(h,1.05)+.17;hopeSign(x,sz,front+.14,label,0);
 }
 // Shopping baskets and a few nested trolley silhouettes at the entrance.
 for(const z of [-69,-67]){box(-14.3,.10,z,.85,.12,.43,'#647f83');for(let i=0;i<5;i++)box(-14.3,.22+i*.09,z,.85,.045,.43,'#75a1a8')}
}
function hopeDoorTick(dt){const z=player.z-73.8,x=player.x+12,target=Math.abs(x)<4.5&&Math.abs(z)<5.2?1:0;hopeDoorProgress=clamp(hopeDoorProgress+(target?1:-1)*dt*2.3,0,1);for(const [i,b] of hopeMartDoorBlocks.entries()){const k=i?1:-1;b[1]=73.8-k*(1.15+2.36*hopeDoorProgress)}}
function hopeDoorMesh(){for(const k of [-1,1]){const z=-73.8+k*(1.15+2.36*hopeDoorProgress);for(const o of [-1,1])box(-11.91,.035,z+o*1.11,.075,2.75,.065,'#a6b7b9');for(const y of [.05,1.16,2.74])box(-11.91,y,z,.07,.07,2.24,'#b8c9c8');box(-11.86,1.25,z,.025,.10,1.98,'#88b8c2');for(let i=0;i<4;i++)box(-11.84,.90+i*.13,z-.40+i*.16,.027,.035,.20,'#d4e5e5')}}
function hopeSchool(){
 const start=vertices.length,stone='#827d73',trim='#b7a995',dark='#313d49',glass='#405a72';
 function cap(x,z,w,d,y,h){const p=[V(x-w/2,y,z-d/2),V(x+w/2,y,z-d/2),V(x+w/2,y,z+d/2),V(x-w/2,y,z+d/2)],top=V(x,y+h,z);for(let i=0;i<4;i++)cityFaceQuad(p[i],p[(i+1)%4],top,top,i%2?'#353b45':'#48515a');box(x,y+h,z,.17,1.25,.17,trim)}
 function window(x,z,y,w,h,side=1){box(x,y,z,w,h,.10,dark);box(x,y+.16,z+side*.065,w*.64,h*.80,.08,glass);box(x,y+h-.08,z+side*.11,w*.77,.13,.1,trim);box(x,y+.62*h,z+side*.12,.09,h*.60,.10,trim)}
 function hall(x,z,w,d,h){box(x,0,z,w,h,d,stone);for(let y=2;y<h-1;y+=3.6){box(x,y-.34,z,w+.18,.18,d+.18,trim);for(let u=-w/2+1.5;u<w/2-1;u+=2.5)for(const side of [-1,1])window(x+u,z+side*(d/2+.055),y,1.15,2.1,side)}box(x,h-.3,z,w+.5,.35,d+.5,trim);cap(x,z,w+.65,d+.65,h,4.7)}
 function tower(x,z,w,h,spire){box(x,0,z,w,h,w,stone);for(let y=2;y<h-2;y+=3.8){box(x,y-.25,z,w+.15,.16,w+.15,trim);for(const side of [-1,1])window(x,z+side*(w/2+.07),y,w*.28,2,side)}box(x,h-.42,z,w+.8,.42,w+.8,trim);for(const k of [-1,1])for(const j of [-1,1])box(x+k*w*.45,h,z+j*w*.45,.65,.65,.65,trim);cap(x,z,w+.5,w+.5,h+.65,spire)}
 // A hollow, tall reception hall with a genuine open doorway, roof and solid side walls.
 for(const k of [-1,1]){
  box(k*8,0,8,8,10.5,.56,stone);box(k*11.7,0,-1,.6,10.5,18,stone);
 }
 box(0,0,-9.7,24,10.5,.60,stone);box(0,4.9,8,8,5.6,.58,stone);
 box(0,10.5,-1,24,4.5,18,stone);box(0,14.7,-1,24.5,.35,18.5,trim);cap(0,-1,24.65,18.65,15,4.7);hall(0,-18,31,12,21);
 // Floor slabs, pale ribs, warm lamps, custom banners and reading alcoves.
 box(0,.012,-1,23.2,.055,17.6,'#b4aa93');
 for(let u=-10.8;u<11;u+=2.4)for(let v=-9.1;v<8;v+=2.4)box(u,.068,v,2.32,.018,2.32,((Math.round(u/2.4)+Math.round(v/2.4))%2===0)?'#c5ba9f':'#ada48e');
 box(0,.09,2.6,5.4,.027,10.1,'#384d68');for(const k of [-1,1])box(k*2.63,.117,2.6,.10,.02,10.1,'#d9bb79');
 for(const k of [-1,1]){
  for(const v of [5.7,0,-5.7]){
   box(k*10.95,.09,v,.76,8.8,.76,trim);box(k*10.95,8.78,v,1.24,.33,1.18,'#c9b79c');
   box(k*11.30,4.2,v,.14,3.7,2.0,'#263b4d');for(let i=0;i<3;i++)box(k*11.20,4.46+i*1.04,v,.09,.94,1.67,['#7199ad','#d1ae64','#6ea397'][i]);box(k*11.11,4.22,v,.07,3.55,.12,'#d1bf99');
  }
  for(const v of [3.7,-2.4]){box(k*8.4,.09,v,2.2,.70,1.25,'#70513e');box(k*8.4,.79,v,2.36,.11,1.40,'#ac8c64');for(let j=0;j<3;j++){box(k*8.4+(j-1)*.57,.92,v,.48,.08,.72,['#48677b','#a65c4e','#69775a'][j]);box(k*8.4+(j-1)*.57,.98,v,.41,.025,.62,'#e6d6ae')}}
  box(k*10.1,.08,-4.6,1.7,2.42,4.8,'#6c4d39');
  for(let row=0;row<4;row++){box(k*9.18,.45+row*.53,-4.6,.23,.10,4.65,'#bc986b');for(let j=0;j<13;j++)box(k*9.22,.58+row*.53,-6.65+j*.32,.23,.34+(j%3)*.03,.24,['#a65d4b','#526e7c','#d3a257','#6b785a'][j%4])}
  // Original stylised pennants, not real school logos.
  for(const v of [2.5,-2.0]){box(k*11.35,5.1,v,.07,2.4,1.35,'#355d70');box(k*11.30,7.42,v,.15,.10,1.48,'#ceb47e');box(k*11.29,5.68,v,.08,.25,.68,'#d8c38f')}
 }
 for(const v of [6,0,-6]){
  box(0,10.0,v,21.9,.30,.48,trim);box(0,8.3,v,.095,1.72,.095,'#a08b60');box(0,8.08,v,1.45,.21,1.45,'#8b7250');
  for(const k of [-1,1])for(const j of [-1,1]){box(k*.58,8.25,v+j*.58,.24,.35,.24,'#e9c889');box(k*.58,8.54,v+j*.58,.12,.17,.12,'#fff5ce')}
 }
 // Welcoming reception backdrop. The centre of this room remains open for the final checkpoint.
 for(const k of [-1,1]){box(k*5.3,.08,-8.5,5.0,1.02,1.15,'#6c5140');box(k*5.3,1.11,-8.5,5.15,.10,1.32,'#b29872')}
 box(0,3.85,-9.34,7.8,1.25,.14,'#1f394e');box(0,3.95,-9.23,7.5,.12,.13,'#ceb57a');
 bbGriffinSign(0,4.15,-9.12,'WELCOME',1);

 tower(-11,-5,6,23,10);tower(11,-5,6,21,9);tower(-10,-19,7,29,10);tower(10,-19,7,27,11);tower(0,-21,8,33,12);
 tower(-4,-9,4,19,7);tower(5,-11,4.5,22,7.5);
 // Original Gothic academy: arcaded stone frontage, lantern gallery and stepped battlements.
 for(const k of [-1,1]){
  for(let u=4;u<11;u+=2.4){const x=k*u;box(x,.10,8.45,.34,5.9,.50,trim);box(x,5.72,8.45,.67,.38,.70,trim);box(x,3.0,8.14,1.30,2.25,.10,dark);box(x,3.12,8.25,1.02,1.93,.08,'#e1b968')}
  for(let y=9;y<15;y+=2.3)for(let u=3.7;u<10;u+=2.2)window(k*u,8.14,y,.88,1.65);
  for(let u=4;u<12;u+=1.45)box(k*u,15.02,8.15,.85,.75,.62,trim);
  box(k*3.1,.10,8.45,.35,5.55,.64,trim);box(k*3.1,5.37,8.45,.69,.36,.77,trim);
 }
 box(0,5.78,8.44,19.8,.40,.85,trim);box(0,6.35,8.26,19.2,.12,.48,dark);
 for(let u=-9;u<=9;u+=1.6)box(u,6.43,8.31,.20,.64,.25,trim);
 for(const k of [-1,1]){box(k*3.8,.08,9.75,.65,.75,.65,'#5b5750');box(k*3.8,.82,9.75,.47,.38,.47,'#dfc77f')}
 
 // Open, traversable arch instead of the previous solid entrance.
 box(0,4.28,8.08,4.6,.55,.28,trim);for(const k of [-1,1]){box(k*2.3,.02,8.21,.40,4.67,.47,trim);box(k*2.3,4.35,8.21,.64,.32,.64,trim)}
 {const s=vertices.length;bbGriffinSign(0,5.08,8.24,'HOPE ACADEMY',1);for(let i=s;i<vertices.length;i+=6)vertices[i]=-vertices[i]}
 {const s=vertices.length;bbGriffinSign(0,4.42,8.26,'EDU CENTRE',1);for(let i=s;i<vertices.length;i+=6)vertices[i]=-vertices[i]}
 box(0,.015,9.75,5.8,.06,3.5,'#c1b9a9');for(let x=-2.7;x<=2.7;x+=.9)box(x,.08,9.9,.04,.018,3.1,'#8c877d');hopeShift(start,0,0,20,36,0,-Math.PI/2)
}









function hopePark(){
 hopeStrip(-29,.014,36,46,.045,42,'#83ad5e');box(-33,.065,36,13.3,.045,11.7,'#bbae90');
 box(-16,.06,36,18,.045,1.8,'#b8b9a5');box(-6.0,.05,36,2.0,.04,1.8,'#b8b9a5');
 // Original swing, climbing platform, colourful slide, roundabout, benches and low rail.
 for(const x of [-31,-35])for(const z of [34,38])box(x,.11,z,.16,2.55,.16,'#506a7b');
 box(-33,2.56,36,4.4,.18,.19,'#e5ae45');
 for(const x of [-34,-32]){for(const k of [-1,1])roundSegment(V(x+k*.23,2.55,36),V(x+k*.19,.76,36),.025,.025,'#5d6361',5);box(x,.70,36,.54,.11,.28,'#7f4635')}
 for(const x of [-25,-27])for(const z of [33,39])box(x,.10,z,.17,2.05,.17,'#ca8e3a');
 box(-26,1.75,36,2.45,.19,2.4,'#ba614f');box(-26,3.0,36,2.7,.20,2.6,'#567b91');
 for(const k of [-1,1])roundSegment(V(-26+k*.43,1.78,36.8),V(-26+k*.43,.16,40.8),.085,.085,'#e5ad43',6);
 cityFaceQuad(V(-26.34,1.78,36.8),V(-25.66,1.78,36.8),V(-25.66,.18,40.8),V(-26.34,.18,40.8),'#d4ae49');
 for(let i=0;i<7;i++)box(-26,.23+i*.23,33.4,.76,.10,.17,'#a99771');
 for(const z of [27,46]){box(-36,.46,z,2.2,.15,.56,'#96714c');box(-36,.70,z-.26,2.2,.31,.16,'#96714c');for(const k of [-1,1])box(-36+k*.8,.08,z,.13,.40,.45,'#4c5855')}
 for(const z of [22,50])for(let x=-44;x<=-19;x+=1){box(x,.06,z,.07,1,.07,'#586b5a');box(x,.65,z,1.04,.07,.07,'#687d65')}
}
function hopeCrossStatic(){
 for(const x of [-5.6,5.6])for(const z of [hopeCrossZ-2.0,hopeCrossZ+2.0]){
  box(x,.02,z,.14,3.1,.14,'#435358');box(x,2.01,z,.30,1.03,.34,'#26363e');
  box(x,1.18,z,.28,.32,.28,'#dcaa42');box(x,.025,z,.44,.11,.44,'#a49980')
 }
 for(const x of [-4.48,4.48])for(let i=0;i<6;i++)box(x,.094,hopeCrossZ-1.3+i*.49,.68,.023,.42,'#c4a071');
 for(let x=-3.12;x<=3.2;x+=.67)for(const z of [hopeCrossZ-1.15,hopeCrossZ+1.15])box(x,.085,z,.13,.018,.13,'#eee9da');
 for(const sign of [-1,1])for(const side of [-1,1]){const z=hopeCrossZ+side*9;box(sign*3.03,.078,z,.84,.011,12,'#af6c5c');for(let i=0;i<6;i++){const x=sign*(i%2?3.25:2.74),Z=z-5+i*2;box(x,.093,Z,.10,.018,2.10,'#efeee0',sign*(i%2?.29:-.29))}}
 for(const z of [hopeCrossZ-3.1,hopeCrossZ+3.1])box(0,.082,z,7.0,.018,.16,'#eee9da');
}
function hopeLights(){
 for(const x of [-5.6,5.6])for(const z of [hopeCrossZ-2,hopeCrossZ+2]){
  const facing=z<hopeCrossZ?1:-1;for(let i=0;i<3;i++)box(x,2.77-i*.28,z+facing*.18,.17,.15,.07,hopeGreen()?(i===0?'#ef6250':'#384246'):(i===2?'#69c47a':'#414445'));
  const p=x<0?1:-1;box(x+p*.18,1.25,z,.07,.13,.13,hopeGreen()?'#62df90':'#ed6257')
 }
}
function hopeChurchside(){
 // Side street rises alongside the churchyard, as in the supplied view.
 const z=-46.7;for(let x=3.5;x<77;x+=.75){const X=x+.75;for(const [half,color,offset] of [[3.30,'#c2b9a6',.025],[2.78,'#73787a',.045]]){const p=(a,b)=>V(a,hopeGrade(a,b)+offset,b);cityFaceQuad(p(x,z-half),p(X,z-half),p(X,z+half),p(x,z+half),color)}}
 for(const [z,d] of [[-84,17.5],[-61.3,21.5]]){box(5.18,0,z,.57,1.0,d,'#9f9988');for(let y=.16;y<.95;y+=.22)for(let p=z-d/2+.25;p<z+d/2-.1;p+=.46)box(4.88,y,p,.06,.16,.42,((Math.round(p*10)+Math.round(y*10))%3===0)?'#b1aa99':'#858579');box(5.18,.95,z,.68,.12,d+.10,'#bdb5a2')}
 for(const z of [-80,-59]){box(4.65,.05,z,.12,1.8,.12,'#52675a');box(4.65,.82,z,.16,.83,1.1,'#435c50');box(4.54,.91,z,.037,.61,.88,'#ddd7bd');for(let i=0;i<3;i++)box(4.51,1.04+i*.15,z,.03,.04,.65,'#88948a')}
 box(4.53,.43,-63.5,.48,.13,1.80,'#85694b');box(4.74,.69,-63.5,.12,.33,1.8,'#8b6d4c');for(const z of [-64.1,-62.9])box(4.55,.06,z,.27,.42,.12,'#515853');
 // Original simplified graveyard silhouettes and mature roadside foliage.
 for(let i=0;i<11;i++){const x=13+(i%3)*2.7,z=-82+Math.floor(i/3)*3.0;if(Math.abs(z+73.8)<1.8)continue;const y=hopeGrade(x,z);box(x,y,z,.16,.66,.50,i%3===0?'#969488':'#8b8b83');box(x,y-.01,z,.53,.12,.67,'#9a988a')}
 for(const [x,z] of [[12,-85],[18,-62]]){const y=hopeGrade(x,z);box(x,y,z,.85,4.2,.84,'#6b5540');for(let j=0;j<6;j++){const a=j*Math.PI/3;box(x+Math.sin(a)*1.55,y+3.2+(j%2)*.7,z+Math.cos(a)*1.55,3.25,2.4,3.25,j%2?'#486a3d':'#597748')}box(x,y+5.1,z,3.5,1.5,3.3,'#557644')}
 hopeSign(7,1.4,-44,'KILN LANE',-Math.PI/2)
}
function hopeStreetDetail(){
 // Reference-inspired driveways, terraced brickwork, pebbledash homes, kerbs and Welsh village verge planting.
 for(const side of [-1,1]){for(const [z,len] of [[-46,126],[85,41]]){hopeStrip(side*4.53,.012,z,1.90,.060,len,'#a7a7a0');hopeStrip(side*3.59,.046,z,.11,.09,len,'#c4bfb1');for(let i=-len/2+1;i<len/2;i+=2.1)box(side*4.53,.079,z+i,1.86,.009,.032,'#858b83')}
  for(const [z,len] of [[-23,99],[77,53]])for(const off of [0,.17])hopeStrip(side*(3.30-off),.087,z,.078,.012,len,'#dba94e');
  for(let z=-34;z<18;z+=7.1){const x=side*8.7;box(x,.015,z,5.2,.055,5.5,'#b8b0a3');for(let k=0;k<5;k++)box(x,.078,z-2.2+k*1.1,5.1,.009,.025,'#8d8f85');if((Math.round(z)%3)!==0)hopeParkCar(x,z,side,(Math.round(z+80))%5)}
 }
 // The roadside park entrance and school frontage reflect the supplied photographs, without creating a school interior.
 for(const [z,len] of [[25,12],[43,13]]){box(10,.035,z,.45,.43,len,'#8e5d49');for(let k=-len/2+.20;k<len/2;k+=.34)box(10,.46,z+k,.06,.77,.06,'#a84642');for(const y of [.57,1.13])box(10,y,z,.07,.07,len,'#a84642')}
 for(const [z,len] of [[21,20],[48,21]]){box(-7.2,.04,z,1.4,.9,len,'#45653a');for(let i=-len/2+.6;i<len/2;i+=1.05)box(-7.3,.72,z+i,1.55,.45,1.12,['#57713e','#4e6c38','#68824a'][Math.abs(Math.round(i))%3]);for(const y of [.35,.70])box(-6.5,y,z,.12,.10,len,'#a3a08b')}
 for(const z of [33.5,38.1])box(-7.2,.06,z,.18,1.22,.18,'#babbb0');for(let i=0;i<8;i++)box(-7.2,.11,38.0-i*.27,.09,.98,.07,'#b3b8b6');box(-7.2,1.05,37.02,.11,.09,2.12,'#b7bdb8');box(-7.2,.14,37.02,.10,.075,2.12,'#a0aaa6');box(-6.65,.04,38.6,.45,.74,.44,'#354139');
 for(let i=0;i<11;i++){const z=60+i*5.5;box(-7.5,.04,z,1.7,1.12,5.4,'#48683c');for(let k=0;k<3;k++)box(-7.6,.92,z-1.8+k*1.8,1.85,.46,1.9,'#5e7a47');box(-6.5,.55,z,.12,.12,5.5,'#a19c86')}
 for(let z=58;z<112;z+=.44)box(6.05,.065,z,.055,.74,.055,'#a3aaa8');box(6.05,.76,85,.075,.065,54,'#a6adab');
 for(const z of [-37,-5,27]){box(-5.0,.04,z,.15,5.9,.15,'#726558');box(-5,5.69,z,1,.13,.13,'#5e5d56');if(z<20)for(const k of [-1,1]){roundSegment(V(-5+k*.39,5.65,z),V(-5+k*.39,5.65,z+32),.015,.015,'#474b48',4);roundSegment(V(-5+k*.39,5.65,z),V(7,5.2,z+10),.017,.017,'#474b48',4)}}
}
function hopeParkCar(x,z,side,i){const c=['#e3e7de','#9f343a','#35424d','#b0b5b5','#c05a3d'][i%5],yaw=side*Math.PI/2,at=(u,v)=>({x:x+u*Math.cos(yaw)+v*Math.sin(yaw),z:z-u*Math.sin(yaw)+v*Math.cos(yaw)}),B=(u,y,v,w,h,d,col)=>{const q=at(u,v);box(q.x,y,q.z,w,h,d,col,yaw)};B(0,.25,0,1.75,.57,4.1,c);B(0,.82,-.32,1.52,.56,2.25,c);B(0,.90,.72,1.38,.40,.06,'#5a7481');B(0,.90,-1.40,1.38,.40,.06,'#5a7481');for(const k of [-1,1]){B(k*.78,.91,-.33,.055,.35,1.84,'#55707c');for(const v of [-1.25,1.25]){const q=at(k*.86,v);roundSegment(V(q.x-.12,.32,q.z),V(q.x+.12,.32,q.z),.31,.31,'#303536',10);roundSegment(V(q.x-.13,.32,q.z),V(q.x+.13,.32,q.z),.19,.19,'#929a9b',8)}B(k*.56,.56,2.05,.36,.15,.06,'#e8e3d6');B(k*.56,.59,-2.05,.36,.15,.06,'#ce3f36')}B(0,.35,-2.06,.44,.13,.05,'#e5c95d')}
function hopeChurchInteriorDetail(){
 // An original decorative church interior, with reference-inspired timber, stone, and stained glass.
 for(let i=0;i<13;i++){
  const X=-49+i*1.9;
  for(const k of [-1,1]){roundSegment(V(X,5.0,-40+k*5.9),V(X,6.84,-40),.11,.11,'#4c3930',4);box(X,5.01,-40+k*5.84,.20,.26,.47,'#725640')}
  if(i%3===0){box(X,5.0,-40,.21,.21,11.8,'#4b3830');box(X,5.0,-40,.14,1.7,.14,'#644837');for(const k of [-1,1])roundSegment(V(X,5.1,-40+k*3.4),V(X,6.76,-40),.09,.09,'#523e32',4)}
 }
 // Patterned terracotta and cream aisle floor, woven runner with repeating motif.
 for(let i=0;i<43;i++){const X=-48.9+i*.55;for(let k=-4;k<=4;k++){const Z=-40+k*.54;if(Math.abs(k)<2)continue;box(X,.145,Z,.49,.025,.49,(i+k)%2?'#a56c4e':'#c0a887',Math.PI/4)}
  box(X,.158,-40,.52,.025,2.0,i%2?'#754f40':'#805341');for(const k of [-1,1]){box(X,.187,-40+k*.86,.52,.018,.065,'#d6b989');box(X,.184,-40+k*.42,.18,.018,.18,'#ae8d68',Math.PI/4)}box(X,.187,-40,.18,.017,.18,'#d6b989',Math.PI/4)
 }
 for(let i=0;i<5;i++)for(const k of [-1,1]){const X=-43+i*3.25,Z=-40+k*3.65;for(let j=0;j<3;j++)box(X+.08,.82,Z-.75+j*.75,.44,.065,.61,['#a84749','#425c70','#69815a','#d2b37c'][(i+j+2)%4]);box(X+.38,.18,Z,.16,.16,2.12,'#8f6644')}
 // Carved timber chancel screen: central passage stays open.
 for(const k of [-1,1]){for(let j=0;j<7;j++){const Z=-40+k*(1.55+j*.64);box(-28.3,.15,Z,.16,3.8,.16,'#765233');if(j<6){box(-28.3,3.12,Z+k*.32,.13,.13,.64,'#987144');roundSegment(V(-28.3,3.07,Z),V(-28.3,3.65,Z+k*.32),.045,.045,'#8d6846',4);roundSegment(V(-28.3,3.65,Z+k*.32),V(-28.3,3.07,Z+k*.64),.045,.045,'#8d6846',4)}}box(-28.3,.12,-40+k*4,.28,.70,4.6,'#825b3b')}
 box(-28.3,3.84,-40,.26,.18,11.8,'#63462e');for(let i=0;i<24;i++)box(-28.3,4.00,-45.6+i*.48,.13,.18,.13,'#9c7950');
 for(const X of [-44,-36,-29])for(const k of [-1,1]){const Z=-40+k*3.7;roundSegment(V(X,5.1,Z),V(X,4.31,Z),.025,.025,'#534437',5);box(X,3.85,Z,.32,.45,.32,'#f4e2b0');for(const d of [-.18,.18]){box(X+d,3.82,Z,.045,.57,.4,'#8f7953');box(X,3.82,Z+d,.4,.57,.045,'#8f7953')}box(X,4.3,Z,.43,.08,.43,'#62503b')}
 box(-24.5,.48,-40,1.23,.60,5.85,'#567952');box(-24.0,.62,-40,.035,.38,.10,'#d4bb69');box(-24.0,.77,-40,.035,.10,.60,'#d4bb69');
 // Stone courses and black/gold clock on the tower's outward face.
 for(let j=0;j<26;j++)for(let k=0;k<8;k++){const X=-57+(k+.5)*.75+(j%2?.20:0);if(X>-50.75||j>17&&Math.abs(X+54)<1.6)continue;box(X,.19+j*.55,-36.46,.65,.47,.045,['#a49d89','#9a9586','#b4ad98','#8d8c80'][(j+k)%4])}
 roundSegment(V(-54,7.5,-36.46),V(-54,7.5,-36.34),1.10,1.10,'#b69952',36);roundSegment(V(-54,7.5,-36.33),V(-54,7.5,-36.24),1.00,1.00,'#243549',36);
 for(let i=0;i<12;i++){let a=i*Math.PI/6;roundSegment(V(-54+Math.sin(a)*.81,7.5+Math.cos(a)*.81,-36.19),V(-54+Math.sin(a)*.96,7.5+Math.cos(a)*.96,-36.19),.035,.035,'#dbc175',4)}
 for(const [a,len] of [[.85,.65],[2.7,.83]])roundSegment(V(-54,7.5,-36.14),V(-54+Math.sin(a)*len,7.5+Math.cos(a)*len,-36.14),.038,.026,'#e3ca82',5);
 // Larger original groups of varied old headstones around the exterior, away from the central walkway.
}

/* V84 — original scenic southern extension based on village-style reference imagery. */
const hope84SouthRoads=[{x:0,z:123,X:0,Z:222,w:7.1},{x:-116,z:184,X:-3,Z:184,w:5.8},{x:5,z:151,X:77,Z:151,w:5.4},{x:77,z:151,X:77,Z:206,w:5.2},{x:77,z:206,X:12,Z:206,w:5.2}];
function hope84Home(x,z,n,rot){hopeAddHome(x,z,n,rot)}
// Reuse existing architecture, with varied original house placements rather than tracing private properties.
for(let i=0;i<7;i++)if(i!==2&&i!==6)hope84Home(14,128+i*13,100+i,-Math.PI/2);
for(let i=0;i<5;i++)hope84Home(31+i*10,140,120+i,0);
for(let i=0;i<5;i++)hope84Home(29+i*10,164,130+i,Math.PI);
for(let i=0;i<5;i++)hope84Home(-20-i*14,197,150+i,Math.PI);
for(let i=0;i<4;i++)hope84Home(91,158+i*14,160+i,-Math.PI/2);
const hope84Trees=[];
for(const [x,z] of [[-11,128],[-14,140],[-45,128],[-46,153],[-48,171],[-72,126],[-76,151],[-82,170],[-101,137],[-114,161],[-123,192],[-96,214],[-50,214],[-13,215],[9,192],[48,185],[100,137],[107,180],[112,212],[136,152],[147,190],[168,211]]){hope84Trees.push({x,z});hopeCollider(x,z,.62,3,.62,0,'hope84Tree')}
for(const [x,z,w,d] of [[-9,138,.45,20],[-9,170,.45,18],[-40,144,.45,22],[-40,171,.45,20],[-63,155,.42,30]])hopeCollider(x,z,w,1.0,d,0,'hope84Fence');
hopeCollider(-54,204,13,3.1,7.5,0,'hope84Hall');
// Railings are spaced with an open pedestrian access into the recreation area.
function hope84Fence(x,z,len,axis='z',style='wood'){
 const wood=style==='wood',c=wood?'#a49a79':'#9aa6a6',post=wood?.12:.07;
 const at=(v)=>axis==='z'?[x,z+v]:[x+v,z],n=Math.ceil(len/(wood?2.1:.48));
 for(let j=0;j<=n;j++){const [X,Z]=at(-len/2+j*len/n);box(X,.035,Z,post,.97,post,c)}
 for(const y of wood?[.38,.72]:[.12,.91])box(x,y,z,axis==='z'?.085:len,.075,axis==='z'?len:.085,c);
}
function hope84Lamp(x,z,side){box(x,.04,z,.13,5.0,.13,'#717b7a');box(x-side*.58,4.91,z,1.28,.11,.15,'#737c79');box(x-side*1.08,4.86,z,.42,.13,.34,'#c1bda9')}
function hope84Roads(){
 for(const r of hope84SouthRoads){if(r.x===0&&r.X===0){box(0,.015,(r.z+r.Z)/2,8.5,.032,r.Z-r.z,'#c5bda9');box(0,.055,(r.z+r.Z)/2,7.1,.025,r.Z-r.z,'#777d7e');for(let z=126;z<222;z+=6)box(0,.085,z,.10,.019,2.7,'#deddd0')}else bbGresRoadMesh(r)}
 for(const side of [-1,1]){
  for(const [z,len] of side<0?[[153,56],[204,35]]:[[136,23],[177,42],[215,15]]){
   box(side*4.7,.035,z,1.95,.065,len,'#aaa9a0');box(side*3.58,.05,z,.11,.09,len,'#c4bfb2');
   for(const k of [0,.17])box(side*(3.26-k),.086,z,.078,.016,len,'#d9ad50');
   for(let p=z-len/2+2;p<z+len/2;p+=3.2)box(side*4.7,.102,p,1.95,.008,.032,'#92948e');
  }
  for(let z=130;z<219;z+=20)hope84Lamp(side*5.8,z,side)
 }
 // Side-road give-way markings and dropped kerbs.
 for(const [x,z,side] of [[-3.5,184,-1],[3.5,151,1],[3.5,206,1]]){for(let i=0;i<5;i++)box(x,.092,z-2.15+i*.98,.36,.018,.54,'#e7e5d8');for(const k of [-1,1])box(x+side*1.6,.108,z+k*3.25,1.8,.045,.83,'#cbbc99')}
 for(const z of [169,174]){box(0,.091,z,6.45,.028,1.6,'#86634b');for(const side of [-1,1])for(let i=0;i<3;i++)box(side*1.65,.126,z-.37+i*.36,1.1-i*.31,.012,.13,'#ebe8db')}
 // Original roadside housing, verges, driveways, low walls and garden hedges.
 for(let i=0;i<7;i++){if(i===2||i===6)continue;const z=128+i*13;box(9.1,.027,z,5.6,.05,6.4,'#b5b1a6');box(7.3,.028,z+5,2.0,.62,3.5,'#4b6c40');if(i%2===0)hopeParkCar(9.7,z,1,i%5)}
 for(const [x,z,len,style] of [[-9,138,20,'wood'],[-9,170,18,'wood'],[-40,144,22,'wood'],[-40,171,20,'wood'],[-63,155,30,'wood'],[9,133,8,'metal'],[9,164,8,'metal'],[9,187,8,'metal']])hope84Fence(x,z,len,'z',style);
 for(const a of hope84Trees){const st=vertices.length;bbGresTreeMesh(a.x,a.z);hopeShift(st,a.x,a.z,a.x,a.z,0)}
 // Broad open recreation area: a fictional local skate plaza and riverside-style greenway.
 box(-25,.012,156,27,.035,31,'#87a960');box(-26,.053,155,18,.06,13,'#b4b4aa');box(-16,.031,154,16,.047,1.7,'#c5bfae');box(-6.3,.033,154,4,.047,1.7,'#c5bfae');
 for(const side of [-1,1]){const x=-26+side*7.1;for(let i=0;i<6;i++){const y=.12+(i+1)*(i+1)*.024;box(x+side*i*.33,.11,155,.35,y,4.4,'#8c989b')}box(x+side*2.1,.11,155,.45,1.07,4.5,'#68777a')}
 for(const z of [151.6,159]){box(-26,.07,z,3.4,.16,.55,'#7b8888');for(const x of [-27.2,-24.8])box(x,.23,z,.085,.62,.085,'#53646a');box(-26,.86,z,3.2,.07,.075,'#697878')}
 for(const z of [145,165]){box(-35,.48,z,2.25,.13,.60,'#9c7a54');box(-35,.68,z-.25,2.25,.36,.13,'#8b6b49');for(const k of [-1,1])box(-35+k*.8,.08,z,.16,.40,.47,'#53615e')}
 hopeSign(-8,1.3,155,'THE WILLOW',Math.PI/2);box(-8,.04,155,.13,1.3,.13,'#52635b');
 hopeSign(-6.5,1.35,187,'FELLOWS LANE',Math.PI/2);box(-6.5,.05,187,.13,1.35,.13,'#59665b');
 // Small generic community hall; not an identifiable real commercial premises.
 box(-54,0,204,13,3.1,7.5,'#d3c6b1');cityGabledRoof(-54,3.1,204,13,7.5,'#5d5752');for(const x of [-58,-51]){box(x,.85,200.22,2.4,1.25,.1,'#e4e1d4');box(x,.96,200.14,2.15,1.03,.075,'#7798a3');for(let j=-1;j<=1;j++)box(x+j*.55,.96,200.08,.054,1.03,.045,'#e0e0d5')}box(-54,.05,200.18,1.42,2.30,.12,'#465f60');
 // Low-detail wooded hills evoke the valley without expensive extra geometry.
 // V92: split raised scenery at the Hawarden Road corridor, including the pavements.
 for(let i=0;i<9;i++){
  const x=-170+i*40,z=218-((i%3)*4),col=['#729252','#78985b','#68874a'][i%3],left=x-19,right=x+19,clear=6.05;
  for(const [a,b] of [[left,Math.min(right,-clear)],[Math.max(left,clear),right]])if(b>a)box((a+b)/2,-.05,z,b-a,.28,14,col);
 }
}


/* V85 — Caergwrle-inspired scenic extension; peaceful walking and heritage only. */
function hope85Hill(x,z){
 if(z<226)return 0;
 const mound=(cx,cz,rx,rz,h)=>h*Math.max(0,1-((x-cx)/rx)**2-((z-cz)/rz)**2)**2;
 const h=mound(-82,298,49,42,6.1)+mound(46,276,34,39,4.2)+mound(-145,271,38,42,4.2);if(h<.001)return 0;let near=Infinity;for(const path of [[[0,221],[0,238],[-2,255],[-7,269],[-12,283],[-17,298],[-19,320]],[[-2,255],[13,259],[31,270],[53,284],[78,290]],[[-16,297],[-41,297],[-63,287],[-91,286],[-118,295]]])for(let i=1;i<path.length;i++){const [a,b]=path[i-1],[u,v]=path[i],dx=u-a,dz=v-b,t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz),0,1);near=Math.min(near,Math.hypot(x-a-t*dx,z-b-t*dz))}return h*clamp((near-7)/7,0,1)
}
const hope85Main=[[0,221],[0,238],[-2,255],[-7,269],[-12,283],[-17,298],[-19,320]];
const hope85Branch=[[[-2,255],[13,259],[31,270],[53,284],[78,290]], [[-16,297],[-41,297],[-63,287],[-91,286],[-118,295]]];
const hope85Trees=[];
for(const [x,z] of [[-15,230],[11,232],[-19,247],[10,244],[-24,260],[-25,275],[4,279],[-28,290],[-35,309],[8,301],[16,313],[35,240],[39,256],[55,261],[63,271],[68,301],[89,303],[102,282],[-42,240],[-48,254],[-54,266],[-64,271],[-94,254],[-103,266],[-113,282],[-119,305],[-98,315],[-76,316],[-58,313],[-130,248],[-152,275],[-153,303],[-160,320],[116,314],[134,282],[142,313]]){
 const y=hope85Hill(x,z);hope85Trees.push({x,z,y});hopeCollider(x,z,.62,3,.62,y,'hope85Tree')
}
// Original cottages, without private-property layouts or address labels.
const hope85Cottages=[[-26,239,190,Math.PI/2],[14,224,191,-Math.PI/2],[-38,277,192,0],[-44,309,193,Math.PI],[8,304,194,-Math.PI/2],[-113,307,195,Math.PI]];
for(const a of hope85Cottages)hopeAddHome(...a);
// Decorative bridge with clear road opening; proportions are invented for the game.
const hope85Bridge={x:-10,z:278,span:38,d:7.2,y:4.7};
hopeCollider(-10,278,38,.68,7.2,4.7,'hope85BridgeDeck');
for(const x of [-18.4,-1.6])hopeCollider(x,278,3.6,4.7,7.5,0,'hope85BridgePier');
for(const [x,z,len] of [[-6.1,231,14],[6.1,235,12],[-8.1,249,8],[4.0,267,7],[-21.6,286,9],[0,298,12]])hopeCollider(x,z,.65,1.0,len,0,'hope85StoneWall');
function hope85Road(points,w,walk=true){
 for(let j=1;j<points.length;j++){
  const [x,z]=points[j-1],[X,Z]=points[j],dx=X-x,dz=Z-z,len=Math.hypot(dx,dz),a=Math.atan2(dx,dz),mx=(x+X)/2,mz=(z+Z)/2,ux=Math.cos(a),uz=-Math.sin(a);
  if(j>1){box(x,.026,z,w+1.1,.027,w+1.1,'#c3bba9');box(x,.055,z,w,.027,w,'#747b7c',a)}
  box(mx,.025,mz,w+1.2,.027,len+.3,'#c3bba9',a);box(mx,.056,mz,w,.026,len+.17,'#747b7c',a);
  if(w>6.5)for(let p=-len/2+2;p<len/2-1;p+=5.7)box(mx+Math.sin(a)*p,.089,mz+Math.cos(a)*p,.095,.014,2.3,'#e2dfca',a);
  if(walk)for(const s of [-1,1]){box(mx+s*ux*(w/2+.77),.028,mz+s*uz*(w/2+.77),1.38,.06,len+.3,'#aaa99e',a);box(mx+s*ux*(w/2+.06),.055,mz+s*uz*(w/2+.06),.12,.06,len+.25,'#c8c2b5',a)}
 }
}
function hope85StoneWall(x,z,len){
 box(x,.035,z,.59,.94,len,'#827b66');box(x,.97,z,.72,.12,len,'#a39a80');
 for(let row=0;row<4;row++)for(let i=0;i<Math.ceil(len/.77);i++){const q=z-len/2+.38+i*.77+(row%2?.20:0);if(q>z+len/2-.1)continue;for(const s of [-1,1])box(x+s*.31,.12+row*.21,q,.045,.18,.65,['#a19a85','#928a76','#b1a38c','#8a826f'][(i+row)%4])}
}
function hope85Scenery(){
 // Tiled low-poly heightfield, with the surface matching walking physics.
 for(let x=-185;x<105;x+=5)for(let z=226;z<326;z+=5){
  const a=hope85Hill(x,z),b=hope85Hill(x+5,z),d=hope85Hill(x,z+5),e=hope85Hill(x+5,z+5);if(Math.max(a,b,d,e)<.006)continue;
  const color=rgb(['#799b55','#80a35a','#759751'][Math.abs(Math.floor(x/5+z/5))%3]);
  triangle(V(x,a+.008,z),V(x+5,b+.008,z),V(x+5,e+.008,z+5),color);triangle(V(x,a+.008,z),V(x+5,e+.008,z+5),V(x,d+.008,z+5),color)
 }
 hope85Road(hope85Main,7.05);for(const r of hope85Branch)hope85Road(r,5.6,false);
 for(const [x,z,len] of [[-6.1,231,14],[6.1,235,12],[-8.1,249,8],[4.0,267,7],[-21.6,286,9],[0,298,12]]){hope85StoneWall(x,z,len);for(let i=0;i<Math.floor(len/2);i++)box(x,.99,z-len/2+1+i*2,.83,.92,1.8,['#4a693b','#577744','#5f7c43'][i%3])}
 for(const [x,z,side] of [[-5,227,-1],[5,242,1],[-9,261,-1],[1,268,1],[-23,309,-1]])hope84Lamp(x,z,side);
 // A stone-and-steel railway-style bridge: underside beams, parapet, masonry and tracks.
 const q=hope85Bridge;for(const x of [-18.4,-1.6]){box(x,0,q.z,3.6,4.7,7.5,'#8b8476');
  for(let row=0;row<10;row++)for(let k=0;k<9;k++){const z=q.z-3.4+k*.77+(row%2?.16:0);if(z>q.z+3.5)continue;for(const s of [-1,1])box(x+s*1.82,.10+row*.45,z,.055,.39,.65,['#a59a84','#918574','#b6a888'][Math.abs(row+k)%3])}
 }
 box(q.x,q.y,q.z,q.span,.68,q.d,'#647076');
 for(const s of [-1,1]){box(q.x,4.68,q.z+s*3.42,q.span,.88,.31,'#556467');box(q.x,5.56,q.z+s*3.42,q.span,.11,.45,'#a7aba0');for(let i=0;i<19;i++)box(q.x-18+i*2,5.66,q.z+s*3.42,.10,.73,.10,'#727f80');for(const y of [5.93,6.28])box(q.x,y,q.z+s*3.42,q.span,.08,.10,'#939b96')}
 for(let i=0;i<9;i++)box(q.x-18+i*4.5,4.58,q.z, .18,.10,6.9,'#35484b');
 for(const s of [-1,1]){for(let i=0;i<46;i++)box(q.x-18+i*.8,5.40,q.z+s*.96,.22,.12,2.5,'#6e6253');box(q.x,5.53,q.z+s*.87,q.span,.10,.07,'#8c9898')}
 // Stylised leafy lanes and a signed junction.
 for(const a of hope85Trees){const st=vertices.length;bbGresTreeMesh(a.x,a.z);hopeShift(st,a.x,a.z,a.x,a.z,a.y)}
 for(const [x,z,label] of [[4.9,252,'RHYDDYN HILL'],[-24,302,'CASTLE STREET'],[-23,314,'CAERGWRLE']]){box(x,.04,z,.12,1.45,.12,'#727d72');hopeSign(x,1.4,z,label,Math.PI/2)}
 // An original ruined-castle silhouette on a broad hill, a peaceful heritage landmark.
 const cx=-84,cz=298,cy=hope85Hill(cx,cz);for(const k of [-1,1]){
  box(cx+k*8,cy,cz,3.7,6.5,3.7,'#999183');for(let i=0;i<4;i++)box(cx+k*8-1.4+i*.93,cy+6.5,cz, .62,.66,3.7,'#a49a88');
  for(let row=0;row<12;row++)for(let i=0;i<4;i++)box(cx+k*8-1.36+i*.86,cy+.17+row*.51,cz+1.88,.73,.42,.04,['#b4a894','#8c8374','#9e9583'][(i+row)%3])
 }
 for(const k of [-1,1]){box(cx+k*4.2,cy,cz-.4,5.0,3.65,1,'#a09886');for(let i=0;i<5;i++)box(cx+k*4.2-2+i,cy+3.65,cz-.4,.64,.62,1,'#a09886')}
 const trail=[[-43,297],[-53,300],[-62,302],[-72,304],[-76,307]];for(let i=1;i<trail.length;i++){const [x,z]=trail[i-1],[X,Z]=trail[i],dx=X-x,dz=Z-z,n=Math.hypot(dx,dz),a=Math.atan2(dx,dz);for(let j=0;j<Math.ceil(n);j++){const t=(j+.5)/Math.ceil(n),u=x+dx*t,v=z+dz*t;box(u,hope85Hill(u,v)+.014,v,1.6,.025,n/Math.ceil(n)+.08,'#b4a894',a)}}
 hopeSign(-43,1.35,298,'CASTLE VIEW WALK',Math.PI/2)
}
for(const x of [-92,-76])hopeCollider(x,298,3.7,6.5,3.7,hope85Hill(-84,298),'hope85Ruin');
for(const x of [-88.2,-79.8])hopeCollider(x,297.6,5,3.65,1,hope85Hill(-84,298),'hope85Ruin');


/* V86 — Fagl Lane woodland and western village scenery. Original non-combat exploration. */
const hope86Lane=[[-117,-109],[-141,-109],[-163,-116],[-187,-128],[-211,-134],[-244,-131],[-270,-125],[-294,-122]];
const hope86Avenue=[[-139,-109],[-139,-86],[-129,-64],[-106,-44]];
const hope86Mold=[[-294,-195],[-294,-155],[-294,-122],[-289,-91],[-281,-57]];
const hope86Side=[[-253,-129],[-253,-158],[-235,-172]];
const hope86Homes=[[-135,-122,210,0],[-151,-124,211,0],[-150,-91,212,Math.PI/2],[-122,-76,213,-Math.PI/2],[-131,-54,214,0],[-212,-149,215,0],[-231,-146,216,0],[-249,-115,217,Math.PI],[-271,-110,218,Math.PI],[-309,-138,219,Math.PI/2],[-307,-103,220,Math.PI/2],[-270,-166,221,Math.PI/2]];
for(const a of hope86Homes)hopeAddHome(...a);
const hope86Trees=[];
for(const [x,z] of [[-125,-125],[-127,-97],[-158,-100],[-173,-135],[-177,-106],[-201,-108],[-207,-118],[-204,-151],[-220,-119],[-228,-116],[-239,-152],[-245,-104],[-260,-143],[-275,-140],[-281,-112],[-286,-163],[-315,-156],[-316,-118],[-303,-77],[-277,-76],[-226,-88],[-187,-84],[-159,-75],[-175,-153],[-197,-161],[-237,-186],[-265,-186],[-308,-204]]){hope86Trees.push({x,z});hopeCollider(x,z,.62,3,.62,0,'hope86Tree')}
// Compact decorative stone-and-brick boundary sections; an open walking entrance remains.
const hope86Walls=[[-187,-117,19,'x','stone'],[-164,-103,20,'z','stone'],[-195,-101,30,'z','stone'],[-179,-86,31,'x','stone'],[-171,-117,5,'x','stone'],[-208,-141,16,'x','brick'],[-222,-141,12,'x','brick'],[-252,-119,11,'x','stone'],[-276,-116,12,'x','stone'],[-150,-103,9,'x','brick'],[-135,-118,11,'x','stone']];
for(const [x,z,len,axis] of hope86Walls)hopeCollider(x,z,axis==='x'?len:.5,.99,axis==='x'?.5:len,0,'hope86Wall');
function hope86Wall(x,z,len,axis,style){
 const brick=style==='brick',w=axis==='x'?len:.52,d=axis==='x'?.52:len,col=brick?'#8f5d46':'#8f8975',unit=brick?.39:.72,rows=brick?7:4,step=brick?.12:.20;
 box(x,.035,z,w,.88,d,col);box(x,.90,z,w+.13,.12,d+.13,'#aaa18e');
 for(let row=0;row<rows;row++)for(let i=0;i<Math.ceil(len/unit);i++){const t=-len/2+unit*.5+i*unit+(row%2?unit*.22:0);if(t>len/2-.1)continue;const tones=brick?['#9f674f','#a66c52','#875a48']:['#aaa18c','#958c78','#b4aa91'];for(const side of [-1,1])if(axis==='x')box(x+t,.11+row*step,z+side*.27,unit*.86,step*.82,.035,tones[(i+row)%3]);else box(x+side*.27,.11+row*step,z+t,.035,step*.82,unit*.86,tones[(i+row)%3])}
}
function hope86LaneMark(points){
 for(let i=1;i<points.length;i++){const [x,z]=points[i-1],[X,Z]=points[i],dx=X-x,dz=Z-z,len=Math.hypot(dx,dz),a=Math.atan2(dx,dz),mx=(x+X)/2,mz=(z+Z)/2,ux=Math.cos(a),uz=-Math.sin(a);for(const side of [-1,1])for(const k of [0,.15])box(mx+side*ux*(3.24-k),.092,mz+side*uz*(3.24-k),.07,.014,len-.24,'#d3a84d',a)}
}
function hope86Scenery(){
 hope85Road(hope86Lane,7.05);hope86LaneMark(hope86Lane);hope85Road(hope86Avenue,5.6);hope85Road(hope86Mold,7.05);hope85Road(hope86Side,5.3);
 // Marked side-road entrances, parking bays, street furniture and directional signs.
 for(const [x,z] of [[-139,-104],[-253,-134]]){for(let i=0;i<5;i++)box(x-2+i*.95,.105,z,.48,.018,.24,'#e5e4d4')}
 for(let i=0;i<5;i++)box(-290.0,.103,-124.3+i*.93,.33,.017,.55,'#e4e2d3');
 hopeSign(-134,1.3,-102,'ST CYNFARCHS AVE',Math.PI/2);box(-134,.05,-102,.12,1.3,.12,'#67736b');
 hopeSign(-285,1.4,-118,'MOLD ROAD',Math.PI/2);box(-285,.04,-118,.12,1.4,.12,'#647068');
 hopeSign(-259,1.25,-136,'COUNTRY WALK',Math.PI/2);box(-259,.04,-136,.12,1.25,.12,'#647068');
 for(const [x,z,side] of [[-130,-115,1],[-155,-110,-1],[-177,-123,1],[-198,-129,-1],[-220,-139,1],[-247,-126,-1],[-272,-131,1],[-286,-150,1]])hope84Lamp(x,z,side);
 for(const [x,z,dir] of [[-145,-117,1],[-234,-140,1],[-270,-118,-1],[-305,-130,1]]){box(x,.03,z,4.9,.06,5.2,'#b8b0a1');hopeParkCar(x,z,dir,Math.abs(x)%5)}
 for(const [x,z,len,axis,style] of hope86Walls)hope86Wall(x,z,len,axis,style);
 // Fenced memorial garden: original uninscribed stones and crosses, not a replica burial layout.
 box(-180,.013,-101,29,.035,29,'#87a365');box(-180,.05,-101,1.6,.04,29,'#c9bfa7');box(-180,.052,-101,22,.041,1.6,'#c9bfa7');
 for(let row=0;row<4;row++)for(let i=0;i<6;i++){const x=-191+i*4.25,z=-111+row*5.9;if(Math.abs(x+180)<1.6||Math.abs(z+101)<1.55)continue;const h=.59+((i*7+row*3)%4)*.15,c=['#a8a498','#95978d','#b3ad96'][(i+row)%3];box(x,.04,z,.58,.13,.82,c);box(x,.17,z,.49,h,.19,c);if((i+row)%3===0){box(x,.34+h,z,.13,.38,.13,c);box(x,.49+h,z,.43,.11,.13,c)}}
 for(const x of [-187,-171]){const len=x===-187?19:5;for(let p=-len/2+.2;p<len/2;p+=.47)box(x+p,1.02,-117,.055,.72,.055,'#52605b');box(x,1.53,-117,len,.065,.065,'#52605b')}
 hopeSign(-176.5,1.25,-114,'MEMORIAL GARDEN',0);
 // Quiet countryside accents: hedges, telegraph poles, original trees and a small public trail.
 for(const [x,z,len] of [[-212,-127,11],[-231,-125,10],[-248,-141,11],[-270,-135,12],[-274,-115,6]])for(let i=0;i<Math.ceil(len/1.5);i++)box(x-len/2+i*1.5,.035,z,1.62,.85+(i%3)*.12,1.1,['#4c6b3c','#587747','#688449'][i%3]);
 for(const a of hope86Trees){const st=vertices.length;bbGresTreeMesh(a.x,a.z);hopeShift(st,a.x,a.z,a.x,a.z,0)}
 for(const [x,z] of [[-161,-125],[-199,-138],[-239,-139],[-279,-134]]){box(x,.02,z,.14,5.1,.14,'#8b795f');box(x,4.88,z,.75,.065,.095,'#5c5f53')}
 for(const [[x,z],[X,Z]] of [[[-161,-125],[-199,-138]],[[-199,-138],[-239,-139]],[[-239,-139],[-279,-134]]])for(const k of [-.23,.23])roundSegment(V(x+k,4.93,z),V(X+k,4.93,Z),.018,.018,'#62665e',4);
 // Walkable trail to a viewpoint, away from the road.
 box(-251,.035,-177,1.55,.045,29,'#b5ad91');box(-243,.035,-190,17,.045,1.55,'#b5ad91');box(-234,.04,-190,10,.045,8,'#c3b79d');
 for(const x of [-237,-231]){box(x,.48,-192,2.2,.13,.58,'#9c7651');box(x,.72,-192.24,2.2,.38,.12,'#8c6744');for(const k of [-1,1])box(x+k*.8,.08,-192,.14,.40,.45,'#535f58')}
 hopeSign(-251,1.25,-162,'WOODLAND VIEW',Math.PI/2);box(-251,.04,-162,.1,1.25,.1,'#647068')
}

// V98 — original fictional countryside district, independent of mapped village landmarks.
const hopeFortBlocks=[],hopeFortPoint=(x,z)=>({x,z,y:0});
const hopeFortStart=hopeFortPoint(265,22),hopeFortRally=hopeFortPoint(239,35),hopeFortGate=hopeFortPoint(272,0),hopeFortRoom=hopeFortPoint(318,21),hopeFortHub=hopeFortGate;
const bb113LateActor={x:318,z:25,y:0,yaw:Math.PI,walk:0,scale:1};
const bb114BeforeCourse=['respect-depart','respect-approach','respect-visit','respect-outpost','respect-patrol','respect-hq','respect-fight','respect-hall','respect-meet','respect-course'];
const bb113HallRoute=[[296,0],[306,4.5],[316,4.5],[316,14.8]].map(([x,z])=>hopeFortPoint(x,z));
let bb113HallIndex=0;
const hopeFortExit=[hopeFortGate,hopeFortRally]; // compact fictional mission route; no remote pavilion detour
let hopeFortWaves=new Set(),hopeFreePoints=new Set();let hopeFortLeg=0,hopeFortStage=0,hopeVillageVisit=null,hopeDepartureCollected=false,hopeApproachIndex=0;
function hopeFortBlock(x,z,w,h,d,y=0,kind='wall',color='#757e67'){const b=hopeCollider(x,z,w,h,d,y,'hopeFort:'+kind);hopeFortBlocks.push({b,color,kind});return b}
function hopeFortBuild(){
 const stone='#525b5b',steel='#364247',roof='#30383b';
 // Two original side wings double the footprint from 34 × 28 to 34 × 56 game metres.
 for(const k of [-1,1]){
  hopeFortBlock(310,k*28,34,7,.65,0,'wall',stone);
  hopeFortBlock(293,k*21,.65,7,14,0,'wall',stone);
  hopeFortBlock(327,k*21,.65,7,14,0,'wall',stone);
  hopeFortBlock(310,k*21,35,.45,14.4,7,'roof',roof);
  // Each wing is linked by an open doorway in the central hall's side wall.
  hopeFortBlock(303,k*14,20,7,.64,0,'wingWall','#712e39');
  hopeFortBlock(323.5,k*14,7,7,.64,0,'wingWall','#712e39');
  hopeFortBlock(316.5,k*14,7,.7,.64,2.6,'wingLintel','#c7ae85');
  hopeFortBlock(316.5,k*14,7,.85,.64,6.15,'wingLintel','#c7ae85');
  // Front and rear rooms, with a wide opening through the dividing wall.
  hopeFortBlock(307,k*16.25,.48,7,4.5,0,'wingWall','#76333e');
  hopeFortBlock(307,k*26,.48,7,4,0,'wingWall','#76333e');
  hopeFortBlock(307,k*21,.48,3,5,4,'wingLintel','#c7ae85');
 }
 hopeFortBlock(327,0,.65,7,28,0,'wall',stone);
 for(const k of [-1,1])hopeFortBlock(293,k*9,.7,7,10,0,'wall',stone);
 hopeFortBlock(293,0,.76,3.2,8,3.8,'lintel',steel);hopeFortBlock(310,0,35, .45,29,7,'roof',roof);
 // Extra original fortress façade, deep vertical fins and two raised parapet towers.
 for(const k of [-1,1]){
  for(const z of [k*4.55,k*13.55])hopeFortBlock(292,z,1.75,7.7,1.0,0,'facadePier',stone);
  hopeFortBlock(292,k*9,2.1,.6,9.85,7.25,'facadeCornice',roof);
  hopeFortBlock(292.1,k*9,1.8,.65,9.6,7.85,'facadeCornice',steel);
 }
 hopeFortBlock(292.1,0,1.7,.55,8.0,7.2,'facadeCornice',roof);

 for(const x of [300,318])for(const z of [-11.45,11.45])hopeFortBlock(x,z,.62,7,.62,0,'pillar',steel);
 // Mirrored, walkable stairs and a connecting upper gallery; retain an open ground-floor aisle.
 for(const k of [-1,1]){
  for(let i=0;i<19;i++)hopeFortBlock(299+i*.68,k*9,.69,(i+1)*.18,3.2,0,'stair','#d1bf9b');
  hopeFortBlock(319,k*9,14.4,.22,4.5,3.20,'deck','#b49e7c');
 }
 hopeFortBlock(324,0,5.5,.22,18,3.20,'deck','#b49e7c');
 // V114: two accessible upstairs rooms, reached from the existing staircases.
 for(const k of [-1,1]){
  hopeFortBlock(316.5,k*12.6,7,.22,5.3,3.20,'deck','#b49e7c');
  hopeFortBlock(318.5,k*21,17,.22,14,3.20,'deck','#b49e7c');
  hopeFortBlock(310,k*21,.45,3.58,14,3.42,'upperWall','#76333e');
  hopeFortBlock(322.5,k*25.2,5.2,.78,1.6,3.42,'upperDesk','#62483c');
  hopeFortBlock(325.5,k*20.8,1.2,1.72,4.8,3.42,'upperCabinet','#62483c');
  for(const x of [313.04,319.96])hopeFortBlock(x,k*12.55,.13,.86,2.5,3.42,'upperRail','#bea06d');
 }
 hopeFortBlock(310,0,3.8,.42,2.9,0,'fountain','#bfb19b');
 for(const x of [300,307,314,321])hopeFortBlock(x,-4.7,1.2,1.15,1.6,0,'crate','#816b49');
 // Old outdoor side fences removed; that space is now part of the wings.
 for(const p of [[261,13],[269,29],[277,-11],[282,9],[285,-8],[336,28],[342,44]])hopeFortBlock(p[0],p[1],3.1,1.13,2.05,0,'crate','#807052');
 for(const k of [-1,1]){hopeFortBlock(287,k*5,3.2,4,3.2,0,'tower',steel);hopeFortBlock(287,k*5,3.5,.24,3.5,4,'roof',roof)}
 // Fictional adult-learning hub, an open pavilion, not a real educational site.
 for(const z of [34,46])hopeFortBlock(356,z,13,3,.30,0,'wall','#9faaa1');
 // Furniture in the original fictional side rooms, away from the doorways.
 for(const k of [-1,1]){
  hopeFortBlock(299,k*24.8,5.6,.88,1.7,0,'officeDesk','#5e4038');
  hopeFortBlock(295,k*21.5,1.2,1.1,4.4,0,'storage','#6c5143');
  hopeFortBlock(324,k*23.1,1.45,.9,5,0,'officeSeat','#5b3139');
  hopeFortBlock(314,k*27.1,6,2.3,.8,0,'storage','#584539');
 }
 hopeFortBlock(362.5,40,.3,3,12,0,'wall','#9faaa1');hopeFortBlock(356,40,14,.30,13,3,'roof','#52756c');
}
function hopeFortLandscape(){
 for(const {b,color,kind} of hopeFortBlocks){const [x,z,w,h,d,y]=b;box(x,y,z,w,h,d,color);
  if(kind==='wall'&&h>3.5){for(let n=.6;n<h;n+=.8)box(x,y+n,z,w+.025,.035,d+.025,'#666e60');box(x,y+h-.35,z,w+.08,.17,d+.08,'#a3a690')}
  else if(kind==='crate'){box(x,y+h-.13,z,w+.04,.13,d+.04,'#a79269');for(const k of [-1,1])box(x+k*w*.32,y+.08,z,.10,h-.15,d+.04,'#63563f')}
  else if(kind==='tower')box(x,y+h-.35,z,w+.09,.17,d+.09,'#a3a690');
  else if(kind==='stair')box(x,y+h-.025,z,w+.02,.035,d+.02,'#e7d6b3')
 }
 // V114 upstairs rooms: parquet and patterned rugs, warm lamps, desks and books.
 for(const k of [-1,1]){
  for(let x=310.65;x<326.2;x+=1.5)for(let z=15;z<27.2;z+=1.5)box(x,3.425,k*z,1.43,.018,1.43,(Math.round(x+z)%2)?'#b29872':'#9d825f');
  box(318.3,3.455,k*21.2,6.1,.024,7.0,'#833745');
  for(const side of [-1,1]){box(318.3+side*2.95,3.482,k*21.2,.11,.02,6.95,'#d0aa72');box(318.3,3.482,k*21.2+side*3.4,6.02,.02,.11,'#d0aa72')}
  box(322.5,4.20,k*25.2,5.35,.12,1.72,'#b6976d');
  for(let j=0;j<4;j++){box(321+j*.7,4.32,k*25.2,.46,.11,.62,['#6f4850','#b08c53','#45616c','#637c61'][j]);box(321+j*.7,4.43,k*25.2,.39,.025,.56,'#e2d0aa')}
  for(let row=0;row<3;row++)for(let j=0;j<9;j++)box(324.83,3.67+row*.44,k*18.65+k*j*.47,.14,.30,.31,['#9b6150','#b3a372','#527078'][j%3]);
  for(const z of [17.8,23.5]){box(310.26,4.38,k*z,.06,1.75,2.6,'#c4a56e');box(310.32,4.49,k*z,.07,1.52,2.32,'#45606a');box(318,6.67,k*z,.48,.13,.48,'#dabf89');box(318,6.54,k*z,.32,.15,.32,'#fff2c4')}
  for(const side of [-1,1])box(316.5+side*3.42,4.18,k*12.55,.13,.11,2.5,'#806244');
  // Upstairs doorway identification, no overlap with the lower-level room.
  box(316.5,6.05,k*13.61,3.65,.09,.12,'#d1b382');
 }
 for(const x of [296,305,315,324]){box(x,6.65,-13.63,2.7,.15,.18,'#c5c7ae');box(x,6.65,13.63,2.7,.15,.18,'#c5c7ae')}
 // Stone blocks, windows, recessed entrance and security lighting; original industrial style.
 for(const k of [-1,1]){
  const mid=k*9;
  for(let row=0;row<13;row++)for(let j=0;j<13;j++){
   const z=mid-4.55+j*.72+(row%2?.34:0);if(z>mid+4.5)continue;
   if(row>=3&&row<=8&&Math.abs(z-mid)<2.7)continue;
   box(292.6,.16+row*.52,z,.075,.43,.65,['#4b5556','#596364','#657071','#424d50'][(row+j)%4])
  }
  // Large dark observation windows within the stone wall; no brand or replicated store contents.
  box(292.54,1.45,mid,.13,3.55,5.65,'#2b3338');
  box(292.44,1.65,mid,.06,3.13,5.28,'#77929a');
  for(let j=-2;j<=2;j++)box(292.38,1.63,mid+j*1.05,.075,3.17,.095,'#34444a');
  for(let j=0;j<3;j++)box(292.37,1.66+j*1.03,mid,.08,.12,5.25,'#34444a');
  box(292.2,1.34,mid,.65,.22,5.85,'#a0a7a1');box(292.22,5.00,mid,.65,.24,5.85,'#657174');
  for(const z of [k*4.55,k*13.55])for(let r=0;r<12;r++)box(291.1,.22+r*.62,z,.10,.08,1.13,'#758081');
  for(const x of [289.8,292]){box(x,.06,k*3.65,.7,.45,.7,'#525b57');box(x,.50,k*3.65,.56,1.65,.56,'#4e6d48');box(x,2.04,k*3.65,.80,.45,.80,'#5f8355')}
  box(291.85,3.0,k*4.0,.25,.42,.24,'#293840');box(291.7,3.05,k*4.0,.07,.32,.15,'#79ebef');
 }
 hopeRaisedPlaque(291.14,4.75,0,-Math.PI/2,'MORFIA HQ',.19,7.15);
 for(const k of [-1,1]){box(293.7,3.68,k*2.9,.30,.30,1.40,'#c2c2af');box(293.7,3.61,k*2.9,.40,.10,1.0,'#d9e7e4')}
 for(let x=296;x<325;x+=6){box(x,6.63,0,2.3,.09,.34,'#e0e4d7');box(x,6.56,0,2.10,.08,.22,'#9be5e5')}
 for(let x=294;x<326;x+=1.65){box(x,.015,0,1.60,.055,5.4,x%3<1.5?'#756250':'#665347');box(x,.075,-2.66,1.60,.025,.18,'#c5a86d');box(x,.075,2.66,1.60,.025,.18,'#c5a86d')}
 // The former central furniture is moved to the side wings.
 // Rich burgundy walls, cream stone, gold-toned railings and original decorative panels.
 for(const k of [-1,1]){
  for(let x=296;x<325;x+=5.3){
   if(x>313&&x<322)continue;
   box(x,.12,k*13.63,4.6,2.5,.10,'#4e252d');box(x,2.75,k*13.62,4.6,.12,.18,'#c8a46b');
   box(x,3.1,k*13.62,3.8,2.4,.10,'#bd9b68');box(x,3.26,k*13.55,3.45,2.06,.13,'#743540');box(x,3.57,k*13.47,2.6,1.35,.05,'#9c5e52');
  }
  for(let i=0;i<19;i++){const x=299+i*.68,y=(i+1)*.18;
   for(const side of [-1,1]){const z=k*9+side*1.62;box(x,y+.06,z,.10,.85,.10,'#b99a66');if(i<18)roundSegment(V(x,y+.91,z),V(x+.68,y+1.09,z),.055,.055,'#76563d',4)}
   box(x,y+.038,k*9,.65,.018,2.15,'#862f3d')
  }
  for(let x=313;x<325;x+=.85){box(x,3.42,k*6.74,.10,.83,.10,'#c5a46e');box(x,4.19,k*6.74,.86,.11,.12,'#806244')}
  for(let x=296;x<326;x+=3.4){
   box(x,.08,k*27.52,2.75,2.35,.09,'#5f3938');box(x,2.52,k*27.50,2.9,.12,.12,'#d4b889');
   box(x,3.52,k*27.49,2.36,2.40,.09,'#ccab72');box(x,3.67,k*27.43,2.05,2.08,.08,'#354e5b');
   box(x,3.67,k*27.36,.09,2.08,.08,'#bda578');box(x,4.65,k*27.35,2.05,.09,.08,'#bda578');
  }
  for(let x=295;x<327;x+=3.8){box(x,.035,k*20.6,3.65,.035,9.6,'#d0bc9b');box(x,.075,k*20.6,3.52,.025,3.8,'#9d4449')}
  for(const x of [300,315,324]){box(x,6.65,k*21,.55,.12,.55,'#baa57d');box(x,6.50,k*21,.36,.16,.36,'#f4dcac')}
  box(299,.89,k*24.8,5.8,.14,1.86,'#a78b64');for(let j=0;j<3;j++){box(297+j*1.7,1.05,k*24.8,.7,.11,.48,'#cbbfa7');box(297+j*1.7,1.16,k*24.8,.54,.055,.38,'#536475')}
 }
 // Small original decorative fountain, with blue water and a sculptural brass finial.
 box(310,.44,0,3.5,.08,2.6,'#479da9');for(const k of [-1,1]){box(310,.43,k*1.36,3.76,.16,.14,'#e5d6ba');box(310+k*1.82,.43,0,.16,.16,2.58,'#e5d6ba')}
 box(310,.52,0,.75,.55,.75,'#bca37a');box(310,1.08,0,.27,.65,.27,'#c9a562');box(310,1.73,0,.56,.17,.56,'#d6b77e');
 for(const z of [-3.4,3.4])box(310,.034,z,25,.025,1.6,'#c5b18d');
 for(const x of [298,308,318]){box(x,6.2,0,.10,.42,.10,'#a1885d');box(x,5.89,0,.95,.12,.95,'#cbb98c');for(const k of [-1,1])box(x+k*.39,5.78,0,.12,.18,.12,'#fff0c0')}
 hopeRaisedPlaque(316.5,3.35,13.56,Math.PI,'PRIVATE SUITE',.11,5.3);
 for(const x of [298,304,310,316,322]){box(x,5.93,13.59,3.5,.43,.09,'#a5a596');box(x,5.97,13.53,2.8,.28,.06,'#ffce65')}
 for(const z of [-12,12])for(let x=297;x<310;x+=4.5){box(x,.08,z,2.8,.72,.45,'#59323d');box(x,.81,z,2.8,.08,.55,'#c1a579')}
 for(let x=285;x<293;x+=2.5)for(const k of [-1,1]){box(x,.10,k*5.6,.52,.50,.52,'#334248');box(x,.26,k*5.6,.57,.27,.57,'#5ae4e5')}

 for(const x of [230,245,271,347,371])for(const z of [-64,64]){box(x,0,z,.7,5,.7,'#6b523b');box(x,3.7,z,5.5,3.1,5,'#476747');box(x+1,5.8,z,3,1.5,3,'#58794c')}
 for(let x=229;x<380;x+=8){box(x,.04,-82,.18,1.15,.18,'#8a7954');box(x+3.8,.85,-82,7.7,.10,.10,'#8a7954');box(x,.04,82,.18,1.15,.18,'#8a7954');box(x+3.8,.85,82,7.7,.10,.10,'#8a7954')}
 // The V101 approach road is built in hopeDistrictScenery.
}
function hopeLandscape(){
 for(const r of hopeRoads){if(!(r.x===0&&r.X===0))bbGresRoadMesh(r)}
 for(let x=4.6;x<17.0;x+=.6){const X=x+.6,z=-73.8,y1=hopeGrade(x,z)+.028,y2=hopeGrade(X,z)+.028;cityFaceQuad(V(x,y1,z-1.1),V(X,y2,z-1.1),V(X,y2,z+1.1),V(x,y1,z+1.1),'#c8bfa5')}
 for(const h of bbHopeHomes)hopeHouse(h);
 const start=vertices.length,cap=wallCaptureRanges.length;bbGresChurchMesh();hopeChurchInteriorDetail();wallCaptureRanges.length=cap;hopeShift(start,-37,-40,hopeChurch.x,hopeChurch.z,hopeHillY,-Math.PI/2);
 for(const z of [-87,-60]){box(18,hopeHillY,z,.47,1.3,.47,'#99978c');for(let x=19;x<=39;x+=1.1){box(x,hopeHillY,z,.07,1.1,.07,'#4a5650');box(x,hopeHillY+.68,z,1.15,.07,.07,'#4a5650')}}
 hopeSign(15.9,hopeHillY+.95,-76.4,'HOPE CHURCH',-Math.PI/2);box(16,hopeHillY,-76.4,.15,1.0,.17,'#696155');
 hopeShop();hopeSchool();hopePark();hopeCrossStatic();hopeChurchside();hopeStreetDetail();hopeFaglLane();hope84Roads();hope85Scenery();hope86Scenery();
 for(const a of hopeTrees){const start=vertices.length;bbGresTreeMesh(a.x,a.z);hopeShift(start,a.x,a.z,a.x,a.z,a.y)}
 for(const x of [-4.9,4.9])for(let z=-108;z<112;z+=17){box(x,.04,z,.12,3.8,.12,'#66716c');box(x*.82,3.74,z,1.0,.11,.13,'#666d66');box(x*.75,3.7,z,.37,.09,.30,'#b8b7a0')}
 for(const [z,label] of [[-96,'HAWARDEN ROAD'],[55,'HAWARDEN ROAD']]){box(5.9,.04,z,.11,1.35,.11,'#647267');hopeSign(5.9,1.28,z,label,-Math.PI/2)}
 // Engine camera faces +X with screen right toward -Z; mirror the layout so turning left out of the church leads to the school.
 hopeWarpMesh();for(let i=2;i<vertices.length;i+=6)vertices[i]=-vertices[i];hopeFortLandscape();hopeDistrictScenery();
}
for(const b of bbHopeBlocks){b[0]+=hopeRoadX(b[1]);b[5]=(b[5]||0)+hopeRoadY(b[1]);b[1]=-b[1]}for(const p of hopeStops){p.x+=hopeRoadX(p.z);p.y+=hopeRoadY(p.z);p.z=-p.z}
hopeFortBuild();
const hopeRoadWeight=x=>clamp((140-Math.abs(x))/16,0,1);
const hopeWorldGrade=(x,z)=>hopeGrade(x-hopeRoadX(-z)*hopeRoadWeight(x),-z)+hopeRoadY(-z)*hopeRoadWeight(x);
let hopeTerrainMesh=new Float32Array(0),hopeTerrainTiles=[],hopePavingMesh=new Float32Array(0),hopePavingTiles=[],hopeTerrainOffset=0,hopePavingOffset=0;
function hopePlane(x,z,X,Z,y,c){cityFaceQuad(V(x,y,z),V(X,y,z),V(X,y,Z),V(x,y,Z),c)}
function hopeTerrain(){
 for(let x=-bbHopeLimit;x<bbHopeLimit;x+=16)for(let z=-bbHopeLimit;z<bbHopeLimit;z+=16){const X=Math.min(x+16,bbHopeLimit),Z=Math.min(z+16,bbHopeLimit);hopePlane(x,z,X,Z,-.045,x>=216&&x<392&&Math.abs(z)<96?['#78955c','#7d9a61','#809c64'][(Math.floor((x+520)/16)+Math.floor((z+520)/16))%3]:'#80a75c')}
 for(let z=-35;z<5;z+=1)for(let x=-140;x<140;x+=2){
  const X=x+2,Z=z+1,mid=(x+X)/2,road=hopeRoadX(-z);if(Math.abs(mid-road)<5.9)continue;
  const p=(u,v)=>V(u,hopeWorldGrade(u,v)-.025,v);cityFaceQuad(p(x,z),p(X,z),p(X,Z),p(x,Z),'#84a95e')
 }
 for(let x=4.6;x<58;x+=1.8)for(let z=31;z<99;z+=1.8){
  const X=Math.min(x+1.8,58),Z=Math.min(z+1.8,99),p=(u,v)=>V(u,hopeWorldGrade(u,v)-.02,v);
  cityFaceQuad(p(x,z),p(X,z),p(X,Z),p(x,Z),'#84a95e')
 }
}
function hopeGroundTilesVisible(ts,c){const r=(c.farClip||50)+10;return ts.filter(t=>{const dx=Math.max(t.x0-c.o.x,0,c.o.x-t.x1),dz=Math.max(t.z0-c.o.z,0,c.o.z-t.z1);return dx*dx+dz*dz<r*r})}
function hopeGroundPaving(){
 const p=(u,v,h)=>V(u+hopeRoadX(v),hopeRoadY(v)+h,-v);
 for(let z=-124;z<124;z+=1){const Z=z+1;
  cityFaceQuad(p(-4.25,z,.028),p(-4.25,Z,.028),p(4.25,Z,.028),p(4.25,z,.028),'#c9c2ad');
  cityFaceQuad(p(-3.55,z,.079),p(-3.55,Z,.079),p(3.55,Z,.079),p(3.55,z,.079),'#71777a');
  if((z+126)%6<3)cityFaceQuad(p(-.047,z,.095),p(-.047,Z,.095),p(.047,Z,.095),p(.047,z,.095),'#ddd9bc');
 }
 const tile=(x,z,w,d,y,col)=>{for(let u=x-w/2;u<x+w/2;u+=2)for(let v=z-d/2;v<z+d/2;v+=2)hopePlane(u,v,Math.min(u+2,x+w/2),Math.min(v+2,z+d/2),y,col)};
 tile(430,0,45,39,.028,'#777d6c');tile(380,22,66,5.2,.045,'#ada58d');tile(406,20,5.2,44,.047,'#ada58d');tile(443,40,80,5.2,.047,'#ada58d');
 tile(410,0,10,11,.060,'#b3b3a5');
 for(let x=405;x<415;x+=1.5)for(let z=-5;z<5;z+=1.5)tile(x+.72,z+.72,1.39,1.39,.07,(Math.round(x+z)%2)?'#b9b9af':'#a8aaa2');
 hopeDistrictRoadMesh();
}


// V101 — a continuous fictional countryside extension. No checkpoint teleports.
// The original mapped village remains unchanged; the new architecture is invented.
const hopeDistrictRoute=[[102,-62],[117.7,-62],[139,-42],[159.7,-12],[181.5,22],[204.8,22],[227,22],[253,22]];
const hopeDistrictHomes=[];
const hopeDistrictTrees=[];
const hopeDistrictWalls=[];
function hopeDistrictHome(x,z,n,rot){
 const w=6.2+(n%3)*.5,d=7+(n%2)*.6,h=n%4===0?3.0:4.65,y=hopeWorldGrade(x,z);
 hopeDistrictHomes.push({x,z,w,d,h,y,n,rot});hopeCollider(x,z,Math.abs(Math.sin(rot))>.5?d:w,h+1.2,Math.abs(Math.sin(rot))>.5?w:d,y,'hopeDistrictCottage');
}
for(const [x,z,n,rot] of [[118.7,-74,300,0],[125.8,-72,301,0],[138.4,-59,302,0],[146.5,-50,303,0],[161.7,-30,304,0],[170.8,-15,305,0],[186,36,306,Math.PI],[193.6,36,307,Math.PI],[203.2,8,308,0],[211.3,8,309,0],[217.9,37,310,Math.PI],[222.5,8,311,0]])hopeDistrictHome(x,z,n,rot);
for(const [x,z] of [[111.6,-50],[126.3,-49],[131.9,-75],[145,-25],[156.7,-32],[169.3,6],[177.9,9],[185.5,50],[197.2,49],[203.2,-7],[214.9,-8],[222.5,52],[232,43],[245,-13],[248,48],[265,-29],[268,48],[281,-38],[294,49],[307,-40],[320,49],[332,-37],[347,-31],[363,16],[367,58],[377,-20]]){
 const y=hopeWorldGrade(x,z);hopeDistrictTrees.push({x,z,y});hopeCollider(x,z,.68,3,.68,y,'hopeDistrictTree')
}
for(const [x,z,len] of [[118.7,-68,14],[139,-53,12],[187,30,15],[197.7,30,11],[208.3,15,14],[219.4,30,12],[244,39,14],[269,40,14],[306,54,14],[338,-24,16],[364,20,12]]){
 const y=hopeWorldGrade(x,z);hopeDistrictWalls.push({x,z,len,y});hopeCollider(x,z,len,.9,.48,y,'hopeDistrictWall')
}
const hopeDistrictSheds=[[262,-44,10,7,4.1],[278,57,12,8,3.8],[334,58,12,9,3.6],[360,-44,13,8,4.2]];
for(const [x,z,w,d,h] of hopeDistrictSheds)hopeCollider(x,z,w,h+1.4,d,hopeWorldGrade(x,z),'hopeDistrictBarn');
function hopeDistrictRoadMesh(){
 // Roads are small graded strips, avoiding the large coplanar slabs that caused earlier graphics glitches.
 const road=hopeDistrictRoute;
 for(let i=1;i<road.length;i++){
  const [x,z]=road[i-1],[X,Z]=road[i],dx=X-x,dz=Z-z,L=Math.hypot(dx,dz),ux=-dz/L,uz=dx/L,n=Math.ceil(L/2);
  const angle=Math.atan2(dx,dz);
  for(let j=0;j<n;j++){const t=(j+.5)/n,mx=x+dx*t,mz=z+dz*t,y=hopeWorldGrade(mx,mz),len=L/n+.16;
   // Solid roadbed segments span chunk boundaries and keep the grass below the surface.
   box(mx,y+.03,mz,9.6,.12,len,'#b9b8a7',angle);
   box(mx,y+.145,mz,6.8,.055,len+.02,'#737b7a',angle);
   if(j%3===0)box(mx,y+.203,mz,.11,.013,L/n,'#e8e3ce',angle);
   for(const k of [-1,1])box(mx+ux*k*3.25,y+.203,mz+uz*k*3.25,.08,.013,len,'#e3bf57',angle);
  }
 }
}
function hopeDistrictScenery(){
 for(const h of hopeDistrictHomes)hopeHouse(h);
 for(const a of hopeDistrictTrees){const st=vertices.length;bbGresTreeMesh(a.x,a.z);hopeShift(st,a.x,a.z,a.x,a.z,a.y)}
 for(const {x,z,len,y} of hopeDistrictWalls){box(x,y,z,len,.74,.45,'#928c78');box(x,y+.73,z,len+.1,.14,.58,'#b2a68c');for(let j=0;j<Math.ceil(len/.8);j++){const a=x-len/2+.45+j*.8;if(a>x+len/2-.2)continue;for(let row=0;row<3;row++)box(a,y+.07+row*.22,z+.24,.68,.17,.035,['#a9a08b','#9e9581','#b5a994'][(j+row)%3])}box(x,y+.85,z,len,.68,.75,'#567842')}
 for(const [x,z,w,d,h] of hopeDistrictSheds){const y=hopeWorldGrade(x,z),st=vertices.length;box(x,0,z,w,h,d,'#9d927d');cityGabledRoof(x,h,z,w,d,'#525a60');for(const k of [-1,1]){box(x+k*w*.28,.8,z-d/2-.04,1.65,1.42,.12,'#6d9197');box(x+k*w*.28,2.23,z-d/2-.10,1.8,.10,.13,'#c3c4b8')}box(x,0,z-d/2-.08,2.2,2.55,.12,'#505e60');hopeShift(st,x,z,x,z,y)}
 for(const [x,z] of [[191.1,27],[203.2,17],[214.9,27],[230,17],[248,27],[272,17],[322,34],[354,29]]){const y=hopeWorldGrade(x,z);box(x,y,z,.13,4.5,.13,'#677478');box(x,y+4.38,z-.55,.16,.12,1.15,'#677478');box(x,y+4.30,z-1.1,.36,.11,.38,'#d7d1aa')}
 for(const [x,z,i] of [[205.3,13,0],[216.9,33,1],[236,31,2],[279,52,3],[349,54,4]]){const y=hopeWorldGrade(x,z),st=vertices.length;hopeParkCar(x,z,1,i);hopeShift(st,x,z,x,z,y);}
 for(const [x,z] of [[239,35],[274,31],[330,28]]){box(x,.05,z,2.7,.08,2.1,'#b7b3a3');box(x,.49,z,2.2,.15,.55,'#997550');box(x,.74,z+.24,2.2,.35,.12,'#8b694c');for(const k of [-1,1])box(x+k*.8,.08,z,.13,.41,.39,'#535f58')}
}
for(const [x,z] of [[205.3,13],[216.9,33],[236,31],[279,52],[349,54]])hopeCollider(x,z,4.1,1.4,1.75,hopeWorldGrade(x,z),'hopeDistrictCar');
function hopeApproachPoint(){const [x,z]=hopeDistrictRoute[hopeApproachIndex];return {x,z,y:hopeWorldGrade(x,z)}}


/* V78 — Josh Page heritage guides: optional facts, independent of mission progression. */
const hopeHistorySource='https://en.wikipedia.org/wiki/Hope,_Flintshire',hopeChurchSource='https://en.wikipedia.org/wiki/St_Cyngar%27s_Church,_Hope';
const hopeHeritageFacts=[
 {title:'Hope in the Domesday Book',at:[-8.0,-84],lines:['HOPE WAS RECORDED','IN THE DOMESDAY','BOOK IN 1086'],fact:'The Domesday survey recorded Hope as a small settlement in 1086, then listed within Cheshire.'},
 {title:'Yr Hôb · the village name',at:[6.1,-58],lines:['YR HOB MEANS','ENCLOSED LAND','IN A MARSH'],fact:'The names Hope and Yr Hôb come from the Old English word hop, meaning enclosed land in a marsh.'},
 {title:'Medieval Wales',at:[-6.4,-25],lines:['YR HOB WAS PART','OF THE MEDIEVAL','KINGDOM OF POWYS'],fact:'Yr Hôb was a medieval district within Maelor, in the historic kingdom of Powys.'},
 {title:'The River Alyn',at:[6.3,0],lines:['THE RIVER ALYN','ONCE DIVIDED','THE OLD PARISH'],fact:'The River Alyn formerly divided the parish into Hope Medachied and Hope Owen districts.'},
 {title:'Hope and Caergwrle',at:[-5.8,17],lines:['LIVE IN HOPE','DIE IN CAERGWRLE','A LOCAL SAYING'],fact:'The close links between the neighbouring villages inspired the traditional saying, “Live in Hope, die in Caergwrle.”'},
 {title:'Hope Mountain',at:[-19,35],lines:['MYNYDD YR HOB','HOPE MOUNTAIN','LIES TO THE WEST'],fact:'Hope Mountain is a conspicuous landmark west of the village, known in Welsh as Mynydd yr Hôb.'},
 {title:'Hope railway',at:[7.0,62],lines:['THE BORDERLANDS','RAILWAY LINKS HOPE','WITH WREXHAM'],fact:'Hope railway station is on the Borderlands Line between Wrexham and Bidston, with onward links towards Liverpool.'},
 {title:'Park in the Past',at:[-11,58],lines:['A ROMAN FORT','REPLICA PROJECT','BEGAN IN 2017'],fact:'In 2017 a community project began creating a reconstructed Roman fort in a former quarry near Hope.'},
 {title:'St Cynfarch and St Cyngar',at:[13.6,-78],lines:['DEDICATED TO TWO','CELTIC SAINTS','CYNFARCH & CYNGAR'],fact:'Hope parish church honours the Celtic saints Cynfarch and Cyngar and stands within a raised ancient church enclosure.',church:true},
 {title:'An ancient place of worship',at:[20,-76.5],lines:['CHURCH ORIGINS','GO BACK TO THE','TWELFTH CENTURY'],fact:'The church contains masonry dating to about 1180. Celtic cross fragments suggest worship at this site may go back to the ninth or tenth century.',church:true},
 {title:'The church tower',at:[35.8,-87.5],lines:['THE CHURCH TOWER','WAS COMPLETED','IN 1568'],fact:'The battlemented tower was built in stages from around 1500 and completed in 1568.',church:true},
 {title:'Grade I listed church',at:[36.8,-59.5],lines:['THIS CHURCH IS','GRADE I LISTED','HISTORIC HERITAGE'],fact:'Hope parish church has Grade I listed status, recognising its exceptional architectural and historic importance.',church:true},
 {title:'The six memorial bells',at:[29.0,-69.6],lines:['SIX BELLS HONOUR','THE FIRST WORLD','WAR · 1921'],fact:'A ring of six bells was installed in 1921 as a memorial to the First World War.',church:true,indoor:true},
 {title:'The east window',at:[29,-56],lines:['EAST WINDOW','GLASS REASSEMBLED','IN 1730'],fact:'The east window depicts the Te Deum and incorporates old stained-glass fragments reassembled in 1730.',church:true,indoor:true}
];
let hopeHeritageCache=null;
function hopeHeritageActive(){return map===bbHopeMap&&mode==='play'&&!finishResult}
function hopeHeritageGuides(){
 if(!hopeHeritageActive())return [];
 if(hopeHeritageCache)return hopeHeritageCache;
 const result=[];
 for(const h of hopeHeritageFacts){
  const [u,v]=h.at;
  let point=null;
  for(const [dx,dz] of [[0,0],[.6,0],[-.6,0],[0,1],[0,-1],[1.25,1],[-1.25,-1],[1.8,0],[-1.8,0],[0,2.1],[0,-2.1],[2.8,1],[-2.8,-1]]){
   const z=-(v+dz),x=u+dx+hopeRoadX(-z),ground=hopeWorldGrade(x,z),y=ground+(h.indoor?.16:0);
   if(Math.abs(x-hopeRoadX(-z))<5.3||blocked(x,z,y,.48,1.85)||result.some(p=>dist(p,{x,z})<3.1))continue;
   point={x,y,z};break
  }
  if(point)result.push({...h,...point,source:h.church?hopeChurchSource:hopeHistorySource,yaw:0,walk:0,scale:1,moving:false,name:'Josh Page · History Buff'});
 }
 hopeHeritageCache=result;return result
}
let hopeHeritageDrawWarned=false,hopeHeritageLabelWarned=false;
function hopeDrawHeritage(){if(!player||!hopeHeritageActive())return;for(const g of hopeHeritageGuides())if(dist(player,g)<=34){const n=vertices.length;try{bb53DrawGuide(g)}catch(e){vertices.length=n;if(!hopeHeritageDrawWarned){hopeHeritageDrawWarned=true;console.warn('Hope placard mesh:',e)}}}}
function hopeHeritageOverlay(c){if(!hopeHeritageActive())return;try{bb53GuideLabels(c,hopeHeritageGuides())}catch(e){bb53FactReadout.hidden=true;if(!hopeHeritageLabelWarned){hopeHeritageLabelWarned=true;console.warn('Hope placard label:',e)}}}


/* V76 — fictional simulation, friendly operators, dog, and replayable learning. */
let hopePhase='village',hopeWave=0,hopeQuizState=null,hopeQuizToken=0,hopeTeam=[],hopeCart=null,hopeReturn=null,hopeRoadQuizDone=false,hopeRewarded=false,hopeAssistT=0,hopeDogs=0,hopeSimDone=false,hopeSimOffered=false,hopeBoostTier=0,hopeRespectPoint=null,hopeOutpost=null,hopeTags=[],hopeTagWave=0,hopeTagCooldown=0,hopeTagHelp=false;
const hopeFictionalZone=a=>a&&a.x>=225&&a.x<=385&&Math.abs(a.z)<=85;
const hopeFight=()=>mode==='play'&&(hopeSim()&&hopePhase==='fight'||map===bbHopeMap&&hopeFictionalZone(player)&&['respect-outpost','respect-patrol','respect-hq','respect-fight','respect-hall','respect-meet','respect-escort-hall','respect-escort-fight','respect-escort'].includes(hopePhase));
// V90: scoped read-only campaign state for shared field rewards.
window.bbFieldContext={isGresford:()=>map===bbGresMap,hopeOn,hopeFight,hopeDogTarget:b=>!!b?.hopeRobot&&(hopeSim()||hopeFictionalZone(b)),modalOpen:()=>!modal.hidden};
const hopeSimCottage={walls:[],steps:[],roof:null};
function hopeSimBlock(x,z,w,h,d,y=0,kind='hopeSimCover'){const b=[x,z,w,h,d,y,kind];hopeSimBlocks.push(b);return b}
for(const k of [-1,1]){hopeSimBlock(k*25.0,0,.45,4.8,50);hopeSimBlock(0,k*25.0,50,4.8,.45)}
for(const [x,z,w,d] of [[-10,-1,4,3],[9,1,4,3],[-9,10,3,3],[10,-12,4,3],[0,-5,3,3]])hopeSimBlock(x,z,w,1.1,d);
for(const k of [-1,1]){let b=hopeSimBlock(-15+k*3,-15,.24,3.6,6,0,'hopeSimWall');hopeSimCottage.walls.push(b);b=hopeSimBlock(-15,-15+k*3,6,3.6,.24,0,'hopeSimWall');hopeSimCottage.walls.push(b)}
hopeSimCottage.roof=hopeSimBlock(-15,-15,6.5,.28,6.5,3.6,'hopeSimRoof');
for(let i=0;i<9;i++)hopeSimCottage.steps.push(hopeSimBlock(-11.3,-17+i*.31,1.1,(i+1)*.18,.31,0,'hopeSimStair'));
for(const b of [...hopeSimCottage.walls,...hopeSimCottage.steps,hopeSimCottage.roof])b.hopeDestructible=true;
hopeSimBlock(18,-16,6,3.0,4,0,'hopeSimCover');
function hopeSimLandscape(){
 box(0,-.18,0,52,.18,52,'#657680');
 for(let i=-24;i<=24;i+=3){box(i,.003,0,.035,.012,49,'#526470');box(0,.003,i,49,.012,.035,'#526470')}
 for(const b of hopeSimBlocks){const [x,z,w,h,d,y,k]=b,st=vertices.length;
  box(x,y,z,w,h,d,k==='hopeSimWall'?'#b16b55':k==='hopeSimRoof'?'#424d57':k==='hopeSimStair'?'#bc9d7b':'#44545f');
  if(k==='hopeSimWall'){for(let n=.26;n<h;n+=.35)box(x,y+n,z,w+.022,.025,d+.022,'#91614f')}
  else if(k==='hopeSimStair')box(x,y+h-.035,z,w+.03,.035,d+.02,'#dcc3a0');
  else if(k==='hopeSimRoof'){for(let k=-w/2+.2;k<w/2;k+=.35)box(x+k,y+h-.015,z,.045,.045,d,'#73808a')}
  else{box(x,y+h-.14,z,w+.05,.13,d+.05,'#768c94');if(h>2)box(x,y+.6,z,w+.04,.14,d+.04,'#d1ad5d')}
  if(b.hopeDestructible)wallCaptureKey(b,st)
 }
 for(const k of [-1,1])for(let i=-22;i<24;i+=5){box(k*24.68,2.05,i,.10,.09,2.6,'#54c8cf');box(i,2.05,k*24.68,2.6,.09,.10,'#54c8cf')}
 for(const [x,z] of [[17,-9],[-19,16],[13,18]]){box(x,.02,z,2.5,.12,2.5,'#293b44');for(const k of [-1,1])box(x+k*1.15,.13,z,.09,.05,2.35,'#65d5b5')}
 box(18,3.0,-16,6.2,.25,4.2,'#7f979a');bbGriffinSign(18,2.0,-13.86,'VIRTUAL ACADEMY',1);
 box(18,.03,-10.5,3,.08,3,'#577c70');for(const k of [-1,1])box(18+k*1.45,.10,-10.5,.11,.12,3,'#7adbb1')
}
const hopeMath=[['What is 8 × 7?','56','54','Multiplication is repeated addition: 8 groups of 7 equal 56.'],['A robot travels 12 m twice. How far?','24 m','14 m','12 + 12 = 24 metres.'],['Half of 90 is…','45','40','Divide 90 by 2.'],['What is 15% of 100?','15','50','Percent means out of 100.'],['Three batteries give 6 units each. Total?','18','12','3 × 6 = 18.']];
const hopeCode=[['Which instruction repeats an action?','A loop','A comment','A loop repeats instructions.'],['What does an IF instruction do?','Checks a condition','Deletes every file','IF chooses what to do when a condition is true.'],['What is a variable?','A named value','A broken computer','A variable holds information that code can use.'],['Which is a Boolean?','True or false','Any colour','Boolean values are true or false.']];
const hopeScience=[['What powers a battery-operated robot?','Electrical energy','Moonlight alone','Batteries store energy and supply electricity.'],['What helps a robot detect nearby objects?','A sensor','A paintbrush','Sensors measure the surroundings.'],['Which material conducts electricity well?','Copper','Dry wood','Copper allows electric current to flow.'],['Why do robots need joints?','To move parts','To change the weather','Joints allow connected parts to move.']];
const hopeRespect=[['Someone says no to a hug. What should you do?','Respect the answer','Keep asking until they agree','Everyone has the right to choose.'],['What shows strength in an argument?','Listening and staying calm','Making threats','Respectful listening helps resolve conflict.'],['A friend disagrees with you. What is fair?','Let them have their own opinion','Punish them','People have equal rights to their opinions.'],['What should you do after hurting someone’s feelings?','Apologise and make amends','Blame them','Taking responsibility builds trust.'],['What makes a healthy relationship?','Respect and trust','Control and fear','Healthy relationships are built on mutual respect.']];
const hopeRoadQ=[['When can you start crossing at a signal?','Green pedestrian signal and traffic stopped','When the road light is green for cars','Wait for the green pedestrian signal, then look and listen.'],['Before crossing, what should you do?','Stop, look and listen','Run without looking','Check both directions and stay alert.'],['The pedestrian signal changes before you step out. What now?','Wait for the next green','Run across quickly','Always wait for a safe signal.'],['What if a vehicle has not stopped?','Wait until it stops','Cross in front of it','A green signal does not guarantee vehicles have stopped.']];
function hopePick(a,n=1){const copy=a.slice();for(let i=copy.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy.slice(0,n)}
const hopeQuizEl=document.createElement('section');hopeQuizEl.hidden=true;hopeQuizEl.id='hopeLearningQuiz';hopeQuizEl.setAttribute('role','dialog');hopeQuizEl.setAttribute('aria-modal','true');hopeQuizEl.innerHTML='<div class="hope-quiz-card"><div class="hope-quiz-kicker"></div><h2></h2><p class="hope-quiz-question"></p><div class="hope-quiz-options"></div><div class="hope-quiz-feedback" aria-live="polite"></div></div>';($('stage')||document.body).append(hopeQuizEl);
const hopeQuizCSS=document.createElement('style');hopeQuizCSS.textContent='#hopeLearningQuiz{position:absolute;inset:0;z-index:150;background:#0b1725e8;display:grid;place-items:center;padding:12px;box-sizing:border-box}#hopeLearningQuiz[hidden]{display:none!important}.hope-quiz-card{width:min(100%,530px);max-height:90%;overflow:auto;box-sizing:border-box;background:#152b3e;border:2px solid #e4ca80;color:#f6f4ea;padding:clamp(15px,4vw,30px);border-radius:18px;box-shadow:0 14px 50px #0009}.hope-quiz-kicker{font-weight:800;color:#7ee5cf;font-size:.85em}.hope-quiz-card h2{font-size:clamp(17px,4vw,25px);margin:8px 0}.hope-quiz-question{font-size:clamp(16px,4vw,22px);font-weight:700}.hope-quiz-options{display:grid;gap:10px}.hope-quiz-options button{background:#24485c;color:#fff;border:2px solid #6ba3b3;border-radius:10px;padding:12px;font-size:clamp(15px,3.5vw,19px);font-weight:700;text-align:left;cursor:pointer}.hope-quiz-options button.correct{background:#245f4d;border-color:#8ae4b9}.hope-quiz-options button.wrong{background:#783d38;border-color:#efa49a}.hope-quiz-feedback{font-weight:700;font-size:15px;min-height:2em;margin-top:14px;color:#f2d794}';document.head.append(hopeQuizCSS);
function hopeQuizClear(){hopeCourseNoticeClear();hopeQuizToken++;hopeQuizState=null;hopeQuizEl.hidden=true}
function hopeAwardVillage(){if(!hopeRewarded){hopeRewarded=true;creditCoins(750,'mission');gainXP(75);save()}}
function hopeFinishVillage(){hopeQuizClear();paused=false;stopInput();hopeAwardVillage();finishMission(true,'HOPE · VILLAGE TRAIL COMPLETE')}
function hopeOfferSimulator(early=false){
 if(hopeSimDone){if(!early)hopeFinishVillage();return}
 hopeQuizClear();if(!early)hopeAwardVillage();else hopeSimOffered=true;paused=true;stopInput();document.exitPointerLock?.();hopeQuizEl.hidden=false;
 hopeQuizEl.querySelector('.hope-quiz-kicker').textContent=early?'CHECKPOINT BONUS · OPTIONAL TRAINING':'VILLAGE TRAIL COMPLETE';
 hopeQuizEl.querySelector('h2').textContent='Operation Andrew Late';
 hopeQuizEl.querySelector('.hope-quiz-question').textContent=early?'Visit the fictional training outposts, tag holographic robots, and complete the relationship course, or continue the village trail.':'Complete the fictional outpost challenge and course in Hope, or finish the mission.';
 hopeQuizEl.querySelector('.hope-quiz-feedback').textContent=early?'Your trail progress is saved for this mission.':'Your village reward has already been earned.';
 const wrap=hopeQuizEl.querySelector('.hope-quiz-options');wrap.replaceChildren();const token=hopeQuizToken;
 for(const [label,action] of [[early?'Continue village trail':'Finish Hope mission',early?()=>{hopeQuizClear();paused=false;stopInput();refreshMissionGuide()}:hopeFinishVillage],['Start Operation Andrew Late',()=>{hopeQuizClear();paused=false;stopInput();hopeStartRespect()}]]){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{if(token!==hopeQuizToken||!hopePlay())return;action()};wrap.append(b)}
}
function hopeOutpostPoint(x,z){
 const y=hopeWorldGrade(x,z);if(Math.abs(x-hopeRoadX(-z))<9||Math.abs(x)>bbHopeLimit-10||Math.abs(z)>bbHopeLimit-10)return null;
 for(const dx of [-9,-4,0,4,9])for(const dz of [-9,-4,0,4,9]){const X=x+dx,Z=z+dz,Y=hopeWorldGrade(X,Z);if(Math.abs(Y-y)>.45||blocked(X,Z,Y,.8,2))return null}
 return {x,z,y,yaw:0,walk:0,scale:1};
}
function hopeFortSpawn(n){
 if(hopeFortWaves.has(n))return;hopeFortWaves.add(n);
 const sets=[[[262,18],[265,26],[272,19],[255,12],[276,30],[249,35]],[[279,-14],[281,17],[290,-11],[278,4],[288,24],[283,-22]],[[303,-7],[317,7],[320,0],[319,-10],[297,4],[308,5],[323,-5]],[[300,20],[302,-21],[311,-4],[296,3],[287,0],[282,15],[280,-15],[335,5],[330,-10]],[[267,7],[260,-12],[250,19],[244,8],[247,48],[257,46],[265,39],[276,26]]],spots=sets[n]||[];
 const additions=[];for(const [i,[sx,sz]] of spots.entries()){let p=null;for(const [dx,dz] of [[0,0],[1.2,0],[-1.2,0],[0,1.2],[0,-1.2],[2,2]]){const x=sx+dx,z=sz+dz,y=hopeWorldGrade(x,z);if(!blocked(x,z,y,.52,2.1)&&!additions.some(b=>Math.hypot(b.x-x,b.z-z)<1.3)){p={x,z,y};break}}if(!p)continue;const boss=n===2&&i===2,predator=!boss&&(i===3||i===5),hp=boss?380:predator?175:108+i*7,q=makeBot(940+n*20+i);
 additions.push(Object.assign(q,p,{yaw:0,home:{...p},safePose:{...p},hp,maxHp:hp,name:boss?'FORTRESS COMMANDER BOT':predator?'PREDATOR-CLASS HUNTER BOT':['SCOUT ROBOT','HEAVY ROBOT','SENTRY ROBOT'][i%3],armor:boss?'#b48b55':predator?'#3e655a':['#6895a9','#b67e4f','#88939a'][i%3],scale:boss?1.45:predator?1.14:[.83,1.15,1][i%3],boss,humanEnemy:false,hunter:false,hopeRobot:true,hopePredator:predator,bb108Robot:predator?3:i%3,enemyWeapon:undefined,cooldown:1.5+i*.35}))}
 bots.push(...additions);
}




function hopeFortSet(phase,p,label){hopePhase=phase;hopeRespectPoint=p;if(label)announce(label);refreshMissionGuide();objectiveNavHUD()}
function hopeVillageSpawn(){return {x:12.3,z:73.8,y:hopeWorldGrade(12.3,73.8),yaw:Math.PI/2,pitch:0,vy:0,inv:2}}
function hopeVillageShuttle(){for(const [x,z] of [[8,85],[9,62],[7,91],[7,58],[8,90]]){const y=hopeWorldGrade(x,z);if(!blocked(x,z,y,.65,1.9))return {x,z,y}}return {x:7,z:85,y:hopeWorldGrade(7,85)}}
function hopeEduPoint(){const z=-36,x=20+hopeRoadX(-z);return {x,z,y:hopeWorldGrade(x,z)+.09}}
let bb113EduEntryIndex=0,bb113EduEntryRoute=[];
function bb113EduEntry(){
 bb113EduEntryIndex=0;
 const door={x:9.4+hopeRoadX(36),z:-36,y:hopeWorldGrade(9.4+hopeRoadX(36),-36)};
 // Pedestrian guide only: these are not collectible checkpoints.
 const frontage=bb111HopePoint(9,-11),near=bb111HopePoint(8,-23);
 bb113EduEntryRoute=[frontage,near,door].filter(Boolean);
 hopeFortSet('respect-edu-entry',bb113EduEntryRoute[0]||door,'');
}
let bb111HopeWalk=[],bb111HopeWalkIndex=0,bb112HopeOutbound=[];
function bb111HopePoint(x,z,avoid=[]){
 for(const [dx,dz] of [[0,0],[3,0],[-3,0],[0,3],[0,-3],[6,0],[-6,0],[0,6],[0,-6],[6,6],[-6,-6],[10,0],[-10,0],[0,10],[0,-10]]){
  const X=x+dx,Z=z+dz,y=hopeWorldGrade(X,Z);if(!blocked(X,Z,y,.65,1.9)&&avoid.every(p=>Math.hypot(X-p.x,Z-p.z)>=30))return {x:X,z:Z,y};
 }return null
}
function bb111HopeStartWalk(){
 const avoid=[hopeRespectPoint,hopeFortRally,hopeFortGate,hopeFortRoom,hopeEduPoint()];bb112HopeOutbound=[];for(const [x,z] of [[65,78],[102,22],[150,15],[199,17]]){const p=bb111HopePoint(x,z,avoid);if(p&&avoid.every(q=>Math.hypot(p.x-q.x,p.z-q.z)>=30)){bb112HopeOutbound.push(p);avoid.push(p)}}bb111HopeWalk=bb112HopeOutbound.slice();if(!bb111HopeWalk.length){hopeFortSet('respect-outpost',hopeFortRally,'');return}
 bb111HopeWalkIndex=0;hopeFortSet('respect-approach',bb111HopeWalk[0],''); 
}
function bb111HopeReturnWalk(){
 const route=bb112HopeOutbound.slice(1).reverse(),avoid=[...bb112HopeOutbound,hopeEduPoint(),hopeFortRally,hopeFortGate,hopeFortRoom];const q=bb111HopePoint(65,-25,avoid);bb111HopeWalk=[...route,...(q&&avoid.every(p=>Math.hypot(p.x-q.x,p.z-q.z)>=30)?[q]:[])];if(!bb111HopeWalk.length){bb113EduEntry();return}
 bb111HopeWalkIndex=0;hopeFortSet('respect-edu-walk',bb111HopeWalk[0],'ESCORT TO EDU-CENTRE');
}
function hopeEduArrival(p){for(const [dx,dz] of [[-5,0],[-4,0],[-4,2],[-4,-2],[0,5],[0,-5]]){const x=p.x+dx,z=p.z+dz,y=hopeWorldGrade(x,z);if(!blocked(x,z,y,.38,1.9))return {x,z,y,yaw:Math.atan2(p.x-x,p.z-z),pitch:0,vy:0,inv:2}}return {...p,yaw:Math.PI/2,pitch:0,vy:0,inv:2}}
// V110: a non-combat finale at the invented Edu-Centre. The handover is one-shot.
let hopeEduFinished=false;
function hopeEnterEdu(){
 if(hopeEduFinished||finishResult)return;
 bots=[];shots=[];grenadeShots=[];tracers=[];blasts=[];hopeVillageVisit=null;hopeOutpost=null;
 if(!hopeCart)hopeCart={x:player.x,z:player.z,y:player.y,yaw:player.yaw,walk:0};
 bb111HopeReturnWalk();document.documentElement.classList.remove('bbhope-combat');hopeTravelUI();
}
function hopeCompleteEdu(){
 if(hopeEduFinished||finishResult)return true;
 hopeEduFinished=true;hopeSimDone=true;hopePhase='respect-complete';hopeRespectPoint=null;
 hopeCart=null;bots=[];shots=[];grenadeShots=[];tracers=[];blasts=[];stopInput();hopeQuizClear();
 document.documentElement.classList.remove('bbhope-combat');hopeTravelUI();
 // Use the established victory/receipt flow; no return to the village trail or further checkpoint.
 const message='OPERATION ANDREW LATE · EDU-CENTRE REACHED · MISSION COMPLETE';
 try{hopeAwardVillage()}catch(e){console.warn('Hope finale reward save:',e)}
 try{finishMission(true,message)}catch(e){console.warn('Hope finale completion:',e)}
 if(!finishResult){finishResult='win';finishReason=message;finishDelay=1.25;stopInput();announce(message)}return true;
}
function hopeTravelUI(){const b=$('hopeTravelBtn');if(b)b.hidden=true}
function hopeVillageTravel(){hopeTravelUI()}
function hopeStartRespect(){
 if(!hopePlay()||hopeSim()||hopeSimDone)return;
 hopeOutpost=null;hopeTags=[];hopeFortWaves.clear();hopeFreePoints.clear();hopeEduFinished=false;hopeFortLeg=0;hopeFortStage=0;bb113HallIndex=0;hopeCart=null;hopeDogs=0;hopeDepartureCollected=false;hopeApproachIndex=0;
 hopeVillageVisit=null;Object.assign(player,hopeVillageSpawn());hopeTeamReset();
 active='bb_uzimax';weaponSlot='gun';window.bbMissionCombatSlots?.add('bb_uzimax',true);player.ammo=currentGun().mag;player.reload=0;
 document.documentElement.classList.remove('bbhope-combat');
 hopeFortSet('respect-depart',hopeVillageShuttle(),'HOPE · WALK TO FIRST CHECKPOINT');hopeTravelUI();
}
function hopeFortTick(){
 document.documentElement.classList.toggle('bbhope-combat',hopeFight());
 // The lower left room is discoverable even when the player skips a navigation marker.
 if(hopeDepartureCollected&&hopePhase!=='respect-meet'&&hopePhase!=='respect-course'&&bb114BeforeCourse.includes(hopePhase)&&player.y<1.6&&player.x>310&&player.x<326&&player.z>15&&player.z<27.5){hopeFortSet('respect-meet',hopeFortRoom,'');return false}
 if(hopePhase==='respect-depart'){if(hopeCheckpointContains(hopeRespectPoint)){hopeDepartureCollected=true;hopeCheckpointReward(hopeRespectPoint,0);hopeStep=1;hopeApproachIndex=0;bb111HopeStartWalk()}return false}
 if(hopePhase==='respect-approach'){if(hopeCheckpointContains(hopeRespectPoint)){bb111HopeWalkIndex++;if(bb111HopeWalkIndex<bb111HopeWalk.length)hopeFortSet('respect-approach',bb111HopeWalk[bb111HopeWalkIndex],'');else hopeFortSet('respect-outpost',hopeFortRally,'')}return false}
 if(hopePhase==='respect-visit')return false;
 if(['respect-outpost','respect-patrol','respect-hq','respect-fight','respect-meet','respect-escort','respect-escort-fight','respect-edu-transfer'].includes(hopePhase))for(const [key,p] of [['rally',hopeFortRally],['gate',hopeFortGate]])if(!hopeFreePoints.has(key)&&hopeCheckpointContains(p)){hopeFreePoints.add(key);hopeCheckpointReward(p,hopeDogs);hopeStep++}
 if(['respect-outpost','respect-patrol','respect-hq','respect-fight','respect-meet'].includes(hopePhase)){
  hopeFortSpawn(0);hopeFortSpawn(1);hopeFortSpawn(2);
  if(hopeCheckpointContains(hopeFortRoom)){hopeFortSet('respect-meet',hopeFortRoom,'');return false}
  const next=hopePhase==='respect-meet'?hopeFortRoom:!hopeFreePoints.has('rally')?hopeFortRally:!hopeFreePoints.has('gate')?hopeFortGate:bb113HallRoute[0],phase=next===hopeFortRally?'respect-outpost':next===hopeFortGate?'respect-hq':next===hopeFortRoom?'respect-meet':'respect-hall';
  if(hopePhase!==phase||hopeRespectPoint!==next)hopeFortSet(phase,next,'');
  return false
 }



 if(hopePhase==='respect-hall'){if(hopeCheckpointContains(hopeRespectPoint)){bb113HallIndex++;if(bb113HallIndex<bb113HallRoute.length)hopeFortSet('respect-hall',bb113HallRoute[bb113HallIndex],'');else hopeFortSet('respect-meet',hopeFortRoom,'')}return false}
 if(hopePhase==='respect-escort-hall'){if(hopeCheckpointContains(hopeRespectPoint)){bb113HallIndex--;if(bb113HallIndex>=0)hopeFortSet('respect-escort-hall',bb113HallRoute[bb113HallIndex],'');else hopeFortSet('respect-escort',hopeFortExit[0],'')}return false}
 if(hopePhase==='respect-escort'&&hopeCheckpointContains(hopeRespectPoint)){hopeFortLeg=1;hopeFortSpawn(4);hopeFortSet('respect-escort-fight',hopeFortExit[1],'');return false}
 if(hopePhase==='respect-edu-transfer')return false;
 if(hopePhase==='respect-edu-walk'){if(hopeCheckpointContains(hopeRespectPoint)){bb111HopeWalkIndex++;if(bb111HopeWalkIndex<bb111HopeWalk.length)hopeFortSet('respect-edu-walk',bb111HopeWalk[bb111HopeWalkIndex],'');else bb113EduEntry()}return false}
 if(hopePhase==='respect-edu-entry'){if(hopeCheckpointContains(hopeRespectPoint)){bb113EduEntryIndex++;if(bb113EduEntryIndex<bb113EduEntryRoute.length)hopeFortSet('respect-edu-entry',bb113EduEntryRoute[bb113EduEntryIndex],'');else hopeFortSet('respect-edu',hopeEduPoint(),'')}return false}
 if(hopePhase==='respect-edu'&&hopeCheckpointContains(hopeRespectPoint))return hopeCompleteEdu();
 if(hopePhase==='respect-escort-fight'&&hopeCheckpointContains(hopeRespectPoint)){hopeEnterEdu();return false}
 return false
}
function hopeTagStart(wave){
 hopeTagWave=wave;hopePhase='respect-tags';hopeTagCooldown=0;hopeTagHelp=false;
 hopeTags=(wave===1?[[-3,-2],[3,-2],[0,3]]:[[-3,2],[3,2],[0,-3]]).map(([dx,dz],i)=>{const x=hopeOutpost.x+dx,z=hopeOutpost.z+dz;return{x,z,y:hopeWorldGrade(x,z),done:false,i}});
 hopeRespectPoint=hopeTags[0];announce('HOLOGRAPHIC ROBOTS · WAVE '+wave+'/2');refreshMissionGuide();objectiveNavHUD();
}
function hopeTagOne(t,assist=false){
 if(!t||t.done||hopePhase!=='respect-tags')return false;t.done=true;hopeTagCooldown=matchElapsed+.22;sound(assist?560:780,'sine',.10);
 const next=hopeTags.filter(b=>!b.done).sort((a,b)=>dist(a,player)-dist(b,player))[0];
 if(next){hopeRespectPoint=next;announce(assist?'TEAM TAG · ROBOT DEACTIVATED':'ROBOT TAGGED · '+hopeTags.filter(b=>b.done).length+'/3')}
 else if(hopeTagWave===1){hopeCheckpointReward(hopeOutpost,1);hopeTagStart(2);return true}
 else{hopePhase='respect-meet';const x=hopeOutpost.x,z=hopeOutpost.z+4;hopeRespectPoint={x,z,y:hopeWorldGrade(x,z),yaw:Math.atan2(player.x-x,player.z-z),walk:0,scale:1};announce('TRAINING COMPLETE · MEET ANDREW LATE AT THE COURSE HUB')}
 refreshMissionGuide();objectiveNavHUD();return true;
}
function hopeTagInteract(){
 if(hopePhase!=='respect-tags'||paused||finishResult||!hopeOutpost||dist(player,hopeOutpost)>8||matchElapsed<hopeTagCooldown)return false;
 const d=look(player.yaw,player.pitch),o=eye();let best=null,range=8;
 for(const t of hopeTags){if(t.done)continue;const v=V(t.x-o.x,t.y+1-o.y,t.z-o.z),l=Math.hypot(v.x,v.y,v.z);if(l<range&&l>0&&(v.x*d.x+v.y*d.y+v.z*d.z)/l>.94&&lineClear(o,V(t.x,t.y+1,t.z))){range=l;best=t}}
 return best?hopeTagOne(best):false;
}
function hopeOutpostTick(){
 if(hopePhase==='respect-outpost'&&hopeCheckpointContains(hopeRespectPoint)){hopeCheckpointReward(hopeRespectPoint,0);hopeTagStart(1);return false}
 if(hopePhase!=='respect-tags'||dist(player,hopeOutpost)>8)return false;
 const t=hopeTags.find(t=>!t.done&&dist(player,t)<1.6&&Math.abs(player.y-t.y)<1.4);
 if(t&&matchElapsed>=hopeTagCooldown){hopeTagOne(t);return false}
 if(hopeTags.some(t=>t.done)&&hopeDogs&&!hopeTagHelp){const next=hopeTags.find(t=>!t.done&&hopeTeam.some(a=>a.hopeDog!=null&&dist(a,t)<2));if(next){hopeTagHelp=true;hopeTagOne(next,true)}}
 return false;
}
function hopeRespectLabel(){return ({'respect-depart':'CHECKPOINT','respect-approach':'THIS WAY','respect-visit':'RETURN TO HQ WHEN READY','respect-outpost':'CHECKPOINT','respect-patrol':'CHECKPOINT','respect-hq':'CHECKPOINT','respect-fight':'MEET ANDREW LATE','respect-meet':'MEET ANDREW LATE','respect-escort':'ESCORT TO EDU-CENTRE','respect-hall':'FIND THE SIDE ROOM','respect-escort-hall':'ESCORT THROUGH HQ','respect-escort-fight':'ESCORT TO EDU-CENTRE','respect-edu-transfer':'ESCORT TO EDU-CENTRE','respect-edu-walk':'ESCORT TO EDU-CENTRE','respect-edu-entry':'ENTER EDU-CENTRE','respect-edu':'FINAL CHECKPOINT','respect-complete':'MISSION COMPLETE'})[hopePhase]||'RELATIONSHIP COURSE'}
function hopeOutpostDraw(){
 const p=hopeOutpost;if(!p||!hopePlay()||dist(p,player)>45)return;
 const yellow='#ffda24',black='#25282b',grey='#45545b';
 // Large fictional training HQ facade, with open walkways for the hologram exercise.
 for(const k of [-1,1]){const x=p.x+k*7,z=p.z-3.5,y=hopeWorldGrade(x,z);box(x,y,z,2.4,5.2,3.6,grey);box(x,y+5.2,z,3.2,.25,4.1,black);for(const h of [1.1,3.3,4.5])box(x,y+h,z,2.45,.16,3.65,yellow)}
 const rear=hopeWorldGrade(p.x,p.z-7);box(p.x,rear,p.z-7,14,4.5,.25,grey);box(p.x,rear+4.5,p.z-7,14,.24,.45,black);for(let i=-6;i<=6;i+=2)box(p.x+i,rear+3.75,p.z-6.8,1.1,.38,.15,yellow);
 for(const k of [-1,1]){const x=p.x+k*7.8,y=hopeWorldGrade(x,p.z+1);box(x,y,p.z+1,.20,1.9,6,black);for(let i=-1;i<=3;i++)box(x,y+1.4,p.z+i*1.15,.24,.26,.25,yellow)}

 for(const [dx,dz] of [[0,-3.6],[0,4.3]]){
  const x=p.x+dx,z=p.z+dz,y=hopeWorldGrade(x,z);
  box(x,y+.02,z,6.2,.065,1.35,grey);for(const k of [-1,1]){box(x+k*3.0,y+.08,z,.17,2.45,.17,black);box(x+k*3.0,y+1.45,z,.19,.30,.19,yellow)}
  box(x,y+2.28,z,6.2,.20,.22,yellow);for(let i=0;i<11;i+=2)box(x-2.8+i*.55,y+2.29,z,.28,.20,.24,black);
  for(let i=0;i<12;i++)box(x-2.75+i*.50,y+.09,z+.70,.48,.035,.14,i%2?yellow:black);
 }
 for(const t of hopeTags){
  const y=t.y+.08,lit=t.done?'#597a69':'#80e6ff',body=t.done?'#54625e':'#305a77';
  box(t.x,y,t.z,1.34,.10,1.34,t.done?'#40554b':'#25323d');box(t.x,y+.11,t.z,1.12,.04,1.12,lit);
  if(t.done)continue;
  const h=.09*Math.sin(matchElapsed*2+t.i);for(const k of [-1,1]){box(t.x+k*.19,y+.20+h,t.z,.26,.5,.32,body);box(t.x+k*.50,y+.74+h,t.z,.22,.60,.26,body)}
  box(t.x,y+.65+h,t.z,.76,.60,.46,body);box(t.x,y+1.26+h,t.z,.54,.45,.48,lit);box(t.x,y+.85+h,t.z,.35,.18,.48,lit);
 }
}
let hopeCourseTimer=0;
function hopeCourseNoticeClear(){clearTimeout(hopeCourseTimer);const el=$('hopeCourseNotice');if(el)el.hidden=true}
function hopeCourseNotice(){hopeCourseNoticeClear();let el=$('hopeCourseNotice');if(!el){el=document.createElement('div');el.id='hopeCourseNotice';el.setAttribute('role','status');Object.assign(el.style,{position:'absolute',top:'32%',left:'50%',transform:'translateX(-50%)',zIndex:'200',padding:'20px 26px',border:'3px solid #ffdb33',borderRadius:'12px',background:'#101b23',color:'#ffdb33',font:'900 clamp(16px,3vw,27px) system-ui',textAlign:'center',boxShadow:'0 8px 26px #0009',pointerEvents:'none',maxWidth:'85%',whiteSpace:'normal'});el.innerHTML='<div>Andrew Late Refuses Course</div><div style="color:#fff;margin-top:9px;font-size:.8em">Escort to Edu-Centre</div>';($('stage')||document.body).append(el)}el.hidden=false;hopeCourseTimer=setTimeout(()=>{el.hidden=true},5000)}
function hopeRespectCourse(){
 hopePhase='respect-course';hopeQuizOpen('Operation Andrew Late · Relationship course',hopePick(hopeRespect,3),()=>{
   hopeFortLeg=0;hopeCart={x:player.x,z:player.z,y:player.y,yaw:player.yaw};hopeFortSpawn(3);bb113HallIndex=bb113HallRoute.length-1;hopeFortSet('respect-escort-hall',bb113HallRoute[bb113HallIndex],'');hopeCourseNoticeClear();


 });
}
function hopeQuizOpen(title,questions,done){hopeQuizClear();hopeQuizState={title,questions,done,index:0,locked:false};paused=true;stopInput();document.exitPointerLock?.();hopeQuizEl.hidden=false;hopeQuizDraw()}
function hopeQuizDraw(){const r=hopeQuizState,q=r?.questions[r.index];if(!q)return;const [question,right,wrong,explain]=q,choices=Math.random()<.5?[right,wrong]:[wrong,right];hopeQuizEl.querySelector('.hope-quiz-kicker').textContent='KNOWLEDGE CHALLENGE · '+(r.index+1)+' / '+r.questions.length;hopeQuizEl.querySelector('h2').textContent=r.title;hopeQuizEl.querySelector('.hope-quiz-question').textContent=question;hopeQuizEl.querySelector('.hope-quiz-feedback').textContent='';const wrap=hopeQuizEl.querySelector('.hope-quiz-options');wrap.replaceChildren();r.locked=false;for(const [i,v] of choices.entries()){const btn=document.createElement('button');btn.type='button';btn.textContent=(i+1)+'. '+v;btn.onclick=()=>{if(r.locked||hopeQuizState!==r)return;const feedback=hopeQuizEl.querySelector('.hope-quiz-feedback');if(v!==right){btn.classList.add('wrong');feedback.textContent='Try again. '+explain;return}r.locked=true;btn.classList.add('correct');feedback.textContent='Correct! '+explain;sound(680,'sine',.10);const token=hopeQuizToken;setTimeout(()=>{if(token!==hopeQuizToken||!hopeQuizState||!hopePlay())return;r.index++;if(r.index>=r.questions.length){const done=r.done;hopeQuizClear();paused=false;stopInput();done()}else hopeQuizDraw()},850)};wrap.append(btn)}}
hopeQuizEl.addEventListener('keydown',e=>{if(['1','2'].includes(e.key)){e.preventDefault();e.stopPropagation();hopeQuizEl.querySelectorAll('.hope-quiz-options button')[Number(e.key)-1]?.click()}});
function hopeDogActor(i,x=player.x-3,z=player.z+(i?1.0:-1.0),y=player.y){return {x,z,y,yaw:player.yaw,walk:0,modelScale:.86,hopeDog:i,gunFlash:0,gunCD:0,state:'active',hp:100,maxHp:100}}
function hopeDogKit(i){return {...makeDog(i?'Echo':'Scout'),adopted:true,owned:DOG_ITEMS.map(g=>g.id),breed:i?'shepherd':'boxer',coat:i?2:0,armor:'dogKnight',weapon:'ion',gun:'dogArc',teeth:'dogTeeth',horn:'dogHorn',boots:'dogBounce',training:10,aggression:10}}
function hopeTeamReset(){hopeTeam=[{x:player.x-2,z:player.z+1.2,y:player.y,yaw:player.yaw,walk:0},{x:player.x-2,z:player.z-1.6,y:player.y,yaw:player.yaw,walk:0}];for(let i=0;i<hopeDogs;i++)hopeTeam.push(hopeDogActor(i));hopeAssistT=0}
const hopeRewardGuns=[{id:'bb_hope_pulse',name:'Pulse Storm',visual:'smg',cost:0,dmg:82,rate:.045,mag:90,range:48,spread:.03,color:'#6bcde0',desc:'Fictional rapid-fire mission reward.'},{id:'bb_hope_rotary',name:'Ion Cyclone',visual:'rotary',cost:0,dmg:96,rate:.06,mag:160,range:55,spread:.038,color:'#d6c16b',desc:'Fictional heavy rotary mission reward.'}];
for(const g of hopeRewardGuns)if(!item(guns,g.id)){guns.push(g);fxType[g.id]='metal'}
function hopeCheckpointReward(p,index){hopeBoostTier++;player.maxShield=Math.min(240,Math.max(100,player.maxShield||0)+12);player.shield=player.maxShield;player.hp=player.maxHp;
 if(index<2&&hopeDogs<2){const n=hopeDogs,g=hopeRewardGuns[n];hopeTeam.push(hopeDogActor(n,p.x,p.z,hopeWorldGrade(p.x,p.z)));hopeDogs++;window.bbMissionCombatSlots?.add(g.id,hopeFight());if(index===0)window.bbHopeBonusToast?.((n===0?'SCOUT':'ECHO')+' · ARMOURED TECH DOG + '+g.name.toUpperCase())}
 else if(index===0)window.bbHopeBonusToast?.('POWER-UP · SHIELD CAPACITY +12 · FULL HEALTH')
}
function hopeCheckpointContains(p){return bb107CheckpointContains(p)}
function hopeRaisedPlaque(x,y,z,yaw,label,step=.12,w=0){
 const start=vertices.length,width=w||label.length*4*step+.35,h=step*5+.36;
 // Narrow backing strips avoid painter-order masking on angled signs.
 const count=Math.ceil(width/.16),sw=width/count;
 for(let j=0;j<count;j++)box(-width/2+(j+.5)*sw,0,0,sw+.006,h,.17,'#1e2428');
 box(0,0,.08,width+.12,.065,.16,'#d8b838');box(0,h-.06,.08,width+.12,.065,.16,'#d8b838');
 for(const k of [-1,1])box(k*(width/2+.02),0,.08,.06,h,.16,'#d8b838');
 for(let i=0;i<label.length;i++){const g=bbGresGlyphs[label[i]];if(!g)continue;for(let row=0;row<5;row++)for(let col=0;col<3;col++)if(g[row]&(1<<(2-col)))box(-(-label.length*2*step+i*4*step+col*step+step*.5),.18+(4-row)*step,.24,step*.88,step*.88,.075,'#ffdf29')}
 hopeShift(start,0,0,x,z,y,yaw);
}
function hopeCheckpointMesh(p,respect=false){
 const col='#ffdf22',black='#202326',h=.12;
 for(const k of [-1,1]){
  box(p.x+k*1.5,p.y+h+.01,p.z,.12,.05,3,col);box(p.x,p.y+h+.01,p.z+k*1.5,3,.05,.12,col);box(p.x+k*3,p.y+h,p.z,.30,.08,6,black);box(p.x,p.y+h,p.z+k*3,6,.08,.30,black);
  for(let i=0;i<12;i+=2){const u=-2.75+i*.5;box(p.x+k*3,p.y+h+.082,p.z+u,.31,.025,.49,col);box(p.x+u,p.y+h+.082,p.z+k*3,.49,.025,.31,col)}
  for(const j of [-1,1]){const x=p.x+k*3,z=p.z+j*3;box(x,p.y+h,z,.41,1.65,.41,black);for(const y of [.25,.85,1.42])box(x,p.y+h+y,z,.43,.22,.43,col)}
 }
 const y=p.y+3.65+Math.sin(matchElapsed*3)*.16;box(p.x,y,p.z,.58,.58,.58,col,Math.PI/4+matchElapsed*.45);
 const sx=p.x+2.45,sz=p.z+2.45,yaw=Math.atan2(player.x-sx,player.z-sz);
 box(sx,p.y+.04,sz,.28,3.26,.28,'#3e474a');box(sx,p.y+.08,sz,.46,.12,.46,black);
 hopeRaisedPlaque(sx,p.y+2.45,sz,yaw-.10,'CHECK',.12,2.8);
 hopeRaisedPlaque(sx,p.y+1.48,sz,yaw+.10,'POINT',.12,2.8);
 box(p.x,p.y+.18,p.z,.82,.42,.82,black);box(p.x,p.y+.60,p.z,.88,.15,.88,col);
 const reward=hopeDogs<2&&(!respect&&hopeStep<2||respect&&(hopePhase==='respect-depart'||p===hopeFortRally&&!hopeFreePoints.has('rally')||p===hopeFortGate&&!hopeFreePoints.has('gate')));
 if(reward){const x=p.x-1.25,z=p.z+1.35;dogModel(hopeDogActor(hopeDogs,x,z,hopeWorldGrade(x,z)),hopeDogKit(hopeDogs));box(p.x+1.15,p.y+.16,p.z+1.25,.76,.32,.54,'#25363e');box(p.x+1.15,p.y+.48,p.z+1.25,.65,.11,.38,'#ffdb33');box(p.x+1.15,p.y+.60,p.z+1.25,.23,.17,.82,'#7595a6')}

}
function bb110TeamPlacard(a){
 const q={...a,yaw:Math.atan2(player.x-a.x,player.z-a.z),scale:a.scale||1,poseHeight:1,flipAngle:0};
 local(q,0,.82,.48,1.68,.74,.095,'#554b35');local(q,0,.86,.541,1.60,.66,.034,'#f2dfaf');
 for(const k of [-1,1]){local(q,k*.73,1.06,.48,.15,.18,.15,'#c89e76');local(q,k*.44,.58,.40,.065,.34,.065,'#66563f')}
 const glyphs={...bbGresGlyphs,'!':[2,2,2,0,2]},step=.06;
 for(const [r,label] of ['WE ARE','UR TEAM!'].entries())for(let i=0;i<label.length;i++){
  const g=glyphs[label[i]];if(!g)continue;
  for(let y=0;y<5;y++)for(let x=0;x<3;x++)if(g[y]&(1<<(2-x)))local(q,-(-label.length*1.95*step+i*3.9*step+x*step+step*.5),1.43-r*.32-y*step,.568,step*.88,step*.88,.027,'#263237');
 }
}
window.bb110TeamPlacard=bb110TeamPlacard;
window.bb110HopeAllies=()=>hopeFight()?hopeTeam.filter(a=>a.hopeDog==null):[];
window.bb112HopeDogs=()=>hopePlay()?hopeTeam.filter(a=>a.hopeDog!=null):[];
function hopeTeamTick(dt){if(!hopeTeam.length)return;const sy=Math.sin(player.yaw),cy=Math.cos(player.yaw);
 for(const [i,a] of hopeTeam.entries()){if(i>=2){bb112ScoutTick(a,dt,b=>b.hopeRobot);continue}
 const side=i%2===0?-1.5:1.5,x=player.x-sy*2.3+cy*side,z=player.z-cy*2.3-sy*side,dx=x-a.x,dz=z-a.z,l=Math.hypot(dx,dz);if(l>11&&!blocked(x,z,hopeSim()?0:hopeWorldGrade(x,z),.25,1.2)){a.x=x;a.z=z;a.y=hopeSim()?0:hopeWorldGrade(x,z)}else if(l>.45){let step=Math.min(l,dt*9.4),X=a.x+dx/l*step,Z=a.z+dz/l*step,Y=hopeSim()?0:hopeWorldGrade(X,Z);if(!blocked(X,Z,Y,.28,1.75)){a.x=X;a.z=Z;a.y=Y;a.walk+=step*6;a.yaw=Math.atan2(dx,dz)}}}
 if(hopeFight()){hopeAssistT-=dt;if(hopeAssistT<=0){hopeAssistT=1.4;const a=hopeTeam[0],b=bots.find(q=>q.hp>0&&dist(q,a)<24&&lineClear(V(a.x,a.y+1.18,a.z),V(q.x,q.y+1,q.z)));if(b){addTrace(V(a.x,a.y+1.25,a.z),V(b.x,b.y+1,b.z),'#79dcdc',.12,1.0);hitBot(b,14,false,false,'operator',false,{point:V(b.x,b.y+1,b.z),zone:'body'})}}}
 if((hopePhase==='escort'||hopePhase==='respect-escort-hall'||hopePhase==='respect-escort'||hopePhase==='respect-escort-fight'||hopePhase==='respect-edu-walk'||hopePhase==='respect-edu-entry'||hopePhase==='respect-edu')&&hopeCart){const a=hopeTeam[1]||player,dx=a.x-hopeCart.x,dz=a.z-hopeCart.z,l=Math.hypot(dx,dz);if(l>1.6){const step=Math.min(l-1.6,dt*8.6),X=hopeCart.x+dx/l*step,Z=hopeCart.z+dz/l*step;const Y=hopeSim()?0:hopeWorldGrade(X,Z);if(!blocked(X,Z,Y,.60,1.3)){hopeCart.x=X;hopeCart.z=Z;hopeCart.y=Y;hopeCart.yaw=Math.atan2(dx,dz);hopeCart.walk=(hopeCart.walk||0)+step*6}else if(l>5){hopeCart.x=a.x;hopeCart.z=a.z;hopeCart.y=a.y}}}
}
function bb114LateModel(){const a=bb113LateActor; // lightweight, permanent fictional NPC (not a combat target)
 local(a,0,.78,0,.62,.65,.38,'#3d4b57');
 for(const k of [-1,1]){local(a,k*.15,.10,0,.25,.68,.31,'#444b51');local(a,k*.15,.02,.09,.27,.13,.44,'#27343b');local(a,k*.39,1.15,0,.20,.31,.30,'#3d4b57');local(a,k*.39,.78,.035,.17,.39,.21,'#bd9879');local(a,k*.39,.68,.065,.18,.15,.21,'#bd9879')}
 local(a,0,1.40,0,.40,.43,.37,'#bd9879');local(a,0,1.42,.185,.30,.13,.04,'#5d4a3d');for(const k of [-1,1]){local(a,k*.095,1.66,.19,.045,.038,.035,'#25343e');local(a,k*.12,1.60,.188,.13,.035,.03,'#655044')}
 local(a,0,1.54,.215,.09,.10,.07,'#bd9879');
}
function hopeDrawTeam(){for(const [i,a] of hopeTeam.entries()){if(dist(a,player)>(i>=2?53:25))continue;if(i>=2){dogModel(a,hopeDogKit(a.hopeDog));bb112DogHealthModel(a);continue}const warning=a.bb110WarnUntil>matchElapsed,pose=warning?{...a,yaw:Math.atan2(player.x-a.x,player.z-a.z),moving:false}:a;humanModel(pose,{color:i?'#607c79':'#507293',secondary:'#344951',body:{fashion:3,build:1,height:2},appearance:{skinColor:i?'#c79b76':'#b88d6d',hair:i?'#4c3930':'#353333'},weapon:'#3b4d53'},warning?0:a.walk||0,!warning&&hopeFight());if(warning)bb110TeamPlacard(a)}
 if(!hopeSim()){hopeOutpostDraw();if(bb114BeforeCourse.includes(hopePhase)&&!hopeCart&&dist(player,bb113LateActor)<64)bb114LateModel()}
 if(hopeCart&&['respect-edu','respect-edu-entry','respect-edu-walk'].includes(hopePhase)){
 const a=hopeCart; // stable, lightweight original escort model, not the combat actor rig.
 for(const k of [-1,1]){local(a,k*.14,.05,0,.23,.68,.28,'#454b50');local(a,k*.14,0,.08,.25,.13,.39,'#222b30');local(a,k*.36,.77,.03,.17,.51,.23,'#34383b');local(a,k*.36,.67,.03,.15,.18,.17,'#ba9775')}
 local(a,0,.72,0,.55,.64,.37,'#34383b');local(a,0,1.38,0,.38,.42,.36,'#ba9775');local(a,0,1.39,.17,.31,.16,.07,'#392a22');
 for(const k of [-1,1])local(a,k*.095,1.62,.18,.045,.035,.04,'#283036')
 }else if(hopeCart){const a=hopeCart,c='#70818a';local(a,0,.12,0,1.65,.16,1.85,c);for(const k of [-1,1])for(const v of [-1,1]){local(a,k*.73,.04,v*.68,.16,.32,.40,'#333b42');for(let i=0;i<5;i++){local(a,k*.80,.28,-.72+i*.36,.055,1.60,.055,c);local(a,-.70+i*.35,.28,v*.86,.055,1.60,.055,c)}}local(a,0,1.86,0,1.65,.08,1.85,c);humanModel({...a,y:(a.y||0)+.28,scale:.83},{color:'#333b43',secondary:'#82614f',body:{fashion:0,build:1},appearance:{skinColor:'#bb936f',hair:'#624b36'}},0,false)}
}
function hopeWaveStart(n){hopeWave=n;hopePhase='fight';hopeCart=null;active='bb_uzimax';weaponSlot='gun';window.bbMissionCombatSlots?.add('bb_uzimax',true);player.hp=player.maxHp;player.shield=player.maxShield=Math.max(player.maxShield||0,100+hopeBoostTier*12);player.ammo=currentGun().mag;player.reload=0;player.inv=1.2;shots=[];grenadeShots=[];tracers=[];blasts=[];bots=[];
 const slots=n===1?[[-6,-9],[7,-9],[0,-15]]:[[-9,-8],[8,-10],[0,-16]];for(const [i,[x,z]] of slots.entries()){const q=makeBot(710+i+n*5),big=n===2&&i===2,hp=big?260:90;Object.assign(q,{x,z,y:0,yaw:0,home:{x,z,y:0},safePose:{x,z,y:0},hp,maxHp:hp,name:big?'SIMULATOR OVERSEER':'TRAINING ROBOT '+(i+1),armor:big?'#9d83d5':'#b97258',scale:big?1.48:1,boss:big,hunter:false,humanEnemy:false,hopeRobot:true,cooldown:1.3+i*.4});bots.push(q)}
 document.documentElement.classList.add('bbhope-combat');announce(n===1?'WAVE 1 · DISABLE 3 TRAINING ROBOTS':'WAVE 2 · DEFEAT THE OVERSEER');refreshMissionGuide();objectiveNavHUD()
}
function hopeEnterSim(){hopeReturn={x:player.x,z:player.z,y:player.y,yaw:player.yaw,priorWeapon:active};map=bbHopeSimMap;wallReset();buildMap(true);Object.assign(player,{x:0,z:19,y:0,yaw:Math.PI,pitch:0,vy:0});hopeTeamReset();hopeWaveStart(1)}
function hopeFinishSim(){hopeSimDone=true;hopePhase='village';document.documentElement.classList.remove('bbhope-combat');hopeCart=null;bots=[];shots=[];grenadeShots=[];blasts=[];tracers=[];wallReset();map=bbHopeMap;buildMap(true);Object.assign(player,hopeReturn||{x:15,z:73.8,y:2.8,yaw:-Math.PI/2},{vy:0,pitch:0,inv:1});if(hopeReturn?.priorWeapon){active=hopeReturn.priorWeapon;player.ammo=currentGun().mag}hopeReturn=null;hopeTeamReset();announce('OPERATION RESPECT COMPLETE · RETURN TO VILLAGE TRAIL');refreshMissionGuide();objectiveNavHUD();if(hopeStep>=hopeStops.length)hopeFinishVillage()}
function hopeTrainingTick(dt){hopeTeamTick(dt);if(hopeFight()&&bots.length&&bots.every(b=>b.hp<=0)){hopePhase='quiz';document.documentElement.classList.remove('bbhope-combat');shots=[];grenadeShots=[];if(hopeWave===1)hopeQuizOpen('Robot Control Code',[...hopePick(hopeMath),...hopePick(hopeCode),...hopePick(hopeScience)],()=>hopeWaveStart(2));else hopeQuizOpen('Respect & healthy relationships',hopePick(hopeRespect,3),()=>{hopePhase='escort';hopeCart={x:player.x,z:player.z+2,y:0,yaw:0};bots=[];announce('ANDREW LATE REFUSES THE LESSON · ESCORT THE FICTIONAL CHARACTER TO THE VIRTUAL ACADEMY');refreshMissionGuide();objectiveNavHUD()});return true}
 if(hopePhase==='escort'&&dist(player,{x:18,z:-10.5})<2.2&&hopeCart&&dist(hopeCart,{x:18,z:-10.5})<6){hopeFinishSim();return true}return false}

queueMicrotask(()=>{
 const priorBuild=buildMap;buildMap=function(force=false){if(!hopeOn())return priorBuild(force);LIMIT=hopeSim()?25:bbHopeLimit;GRID=GRIDZ=2*LIMIT-1;loGrid=loGridZ=1-LIMIT;navCache.clear();
  if(!force&&mode!=='play'){menuMeshPending=true;return}menuMeshPending=false;vertices=[];wallCaptureRanges=[];wallMeshSpans=new Map();if(hopeSim()){hopeTerrainMesh=hopePavingMesh=new Float32Array(0);hopeTerrainTiles=hopePavingTiles=[];hopeSimLandscape()}else{
 hopeTerrain();hopeTerrainMesh=cityChunkMesh(new Float32Array(vertices));hopeTerrainTiles=cityMeshTiles;vertices=[];wallMeshSpans=new Map();
 hopeGroundPaving();hopePavingMesh=cityChunkMesh(new Float32Array(vertices));hopePavingTiles=cityMeshTiles;vertices=[];wallMeshSpans=new Map();
 hopeLandscape()
 }staticMesh=cityChunkMesh(new Float32Array(vertices));if(!hopeSim()){hopeTerrainOffset=staticMesh.length;hopePavingOffset=hopeTerrainOffset+hopeTerrainMesh.length;const all=new Float32Array(hopePavingOffset+hopePavingMesh.length);all.set(staticMesh);all.set(hopeTerrainMesh,hopeTerrainOffset);all.set(hopePavingMesh,hopePavingOffset);staticMesh=all}vertices=[];battleMeshMap=map;groundMesh=worldMesh=staticBSP=null;if(gl&&!contextLost(gl)){gl.bindBuffer(gl.ARRAY_BUFFER,bufStatic);gl.bufferData(gl.ARRAY_BUFFER,staticMesh,gl.STATIC_DRAW)}};
 const priorFloor=floorAt;floorAt=function(x,z,above,r=.26){if(!hopeOn()||hopeSim())return priorFloor(x,z,above,r);let h=hopeWorldGrade(x,z);for(const b of bbHopeBlocks){const top=(b[5]||0)+b[3];if(above>=top-.045&&overlapXZ(x,z,b,r))h=Math.max(h,top)}return h};
 const priorMove=translate;translate=function(a,dx,dz,r=.34){if(!hopeOn()||hopeSim()||a!==player)return priorMove(a,dx,dz,r);const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.15)),h=playerHeight();r=Math.max(r,playerCollisionRadius());
  const move=(x,z)=>{const from=hopeWorldGrade(a.x,a.z),to=hopeWorldGrade(x,z),y=Math.abs(a.y-from)<.24&&(a.vy||0)<=.2?to:a.y;if(hopeFictionalZone(a)&&hopeFictionalZone({x,z})&&Math.abs(a.vy||0)<.25){const step=floorAt(x,z,a.y+.36,r);if(step>=a.y-.07&&step<a.y+.36&&!blocked(x,z,step,r,h)){a.x=x;a.z=z;a.y=step;return true}}if(!blocked(x,z,y,r,h)){a.x=x;a.z=z;a.y=y;return true}return false};for(let i=0;i<n;i++){if(!move(a.x+dx/n,a.z+dz/n)){move(a.x+dx/n,a.z);move(a.x,a.z+dz/n)}}};
 const spawn=spawnPlayer;spawnPlayer=function(...a){const p=spawn(...a);if(hopeSim())Object.assign(p,{x:0,z:19,y:0,yaw:Math.PI,pitch:0});else if(hopeOn())Object.assign(p,{x:12.3,z:73.8,y:hopeWorldGrade(12.3,73.8),yaw:Math.PI/2,pitch:0});return p};
 const priorDemo=demo;demo=function(...a){const result=priorDemo(...a);if(hopeOn()){bots=[];Object.assign(player,{x:7,z:73.8,y:hopeWorldGrade(7,73.8),yaw:Math.PI/2,pitch:0})}return result};
 const mission=initMission;initMission=function(...a){if(!hopeOn())return mission(...a);hopeQuizClear();hopePhase='village';hopeWave=0;hopeCart=null;hopeRoadQuizDone=false;hopeRewarded=false;hopeDogs=0;hopeSimDone=false;hopeSimOffered=false;hopeBoostTier=0;hopeRespectPoint=null;hopeOutpost=null;hopeTags=[];hopeTagWave=0;hopeTagCooldown=0;hopeTagHelp=false;hopeDoorProgress=0;hopeHeritageCache=null;hopeStep=0;hopeGreenUntil=0;hopeCrossWait=0;hopeTeamReset();checkpoint=0;missionPoints=hopeStops.map(p=>({...p,done:false}));bots=[];pickups=[];arenaGadgets=[];captureAssets=[];clock=0;score=rivalScore=0;};
 const updateM=updateMission;updateMission=function(dt){if(!hopeOn())return updateM(dt);matchElapsed+=dt;if(hopeSim())return hopeTrainingTick(dt);hopeDoorTick(dt);if(!hopeVillageVisit)hopeTeamTick(dt);if(hopeEduFinished)return true;if(hopeRespectPoint){if(['respect-depart','respect-approach','respect-visit','respect-outpost','respect-patrol','respect-hq','respect-fight','respect-hall','respect-escort-hall','respect-escort','respect-escort-fight','respect-edu-transfer','respect-edu-walk','respect-edu-entry','respect-edu'].includes(hopePhase))return hopeFortTick();if(hopePhase==='respect-meet'){if(hopeCheckpointContains(hopeRespectPoint)){hopeRespectCourse();return true}return hopeFortTick()}return false}const p=missionPoints[hopeStep];if(!p)return false;
  if(hopeCrossWait>0){hopeCrossWait-=dt;if(hopeCrossWait<=0)hopeGreenUntil=matchElapsed+20}
  if([2,3,4].includes(hopeStep)&&Math.abs(player.z+hopeCrossZ)<3.0&&Math.abs(player.x)<8&&!hopeGreen()&&hopeCrossWait<=0)hopeRequestCross();
  if(hopeStep===2&&!hopeRoadQuizDone&&hopeCheckpointContains(p)){hopeQuizOpen('Road safety',hopePick(hopeRoadQ,2),()=>{hopeRoadQuizDone=true;hopeRequestCross()});return true}
  if(hopeCheckpointContains(p)&&(![2,3,4].includes(hopeStep)||hopeGreen())){hopeCheckpointReward(p,hopeStep);p.done=true;hopeStep++;checkpoint=hopeStep;score=hopeStep;sound(740,'sine',.12);announce(hopeStep===hopeStops.length?'HOPE VILLAGE TRAIL COMPLETE':hopeStep===1?'CHURCH VISITED · EXPLORE OR CONTINUE TO THE CO-OP':'CHECKPOINT COMPLETE · '+hopeStops[hopeStep].label);if(hopeStep===hopeStops.length){hopeOfferSimulator();return true}if(hopeStep===2&&!hopeSimOffered&&!hopeSimDone){hopeOfferSimulator(true);return true}refreshMissionGuide();objectiveNavHUD()}return false};
 const boss=finalBossUpdate;finalBossUpdate=function(...a){return hopeOn()?false:boss(...a)};
 const target=objectiveTarget;objectiveTarget=function(){if(!hopePlay())return target();if(hopeSim()){const q=hopePhase==='escort'?{x:18,z:-10.5,y:0}:bots.filter(b=>b.hp>0).sort((a,b)=>dist(a,player)-dist(b,player))[0];return q?{p:q,name:hopePhase==='escort'?'VIRTUAL ACADEMY':'TRAINING ROBOTS'}:null}if(hopeRespectPoint){return {p:hopeRespectPoint,name:hopeRespectLabel()}};const p=missionPoints[hopeStep];return p&&!finishResult?{p,name:p.label}:null};
 const guide=missionGuide;missionGuide=function(){if(!hopePlay())return guide();if(hopeSim())return ['hope-sim-'+hopePhase+hopeWave,hopePhase==='escort'?'ESCORT TO THE VIRTUAL ACADEMY':hopePhase==='quiz'?'KNOWLEDGE CHALLENGE':'SIMULATION WAVE '+hopeWave+'/2',hopePhase==='escort'?'The fictional antagonist refuses to learn. Take the training cart to the simulated academy.':'Disable the virtual robots. The two operators will assist you.'];if(hopeRespectPoint)return ['hope-respect-'+hopePhase+'-'+hopeTagWave,hopeRespectLabel(),(['respect-depart','respect-approach','respect-visit'].includes(hopePhase))?'Follow THIS WAY to the next checkpoint on foot.':hopePhase==='respect-escort'?'Follow the exit and walk to the Edu-Centre.':hopePhase==='respect-edu-walk'?'Follow the checkpoints on foot to the Edu-Centre.':hopePhase==='respect-edu'?'Walk into the marked square to complete the peaceful escort at the fictional Hope Edu-Centre.':hopePhase==='respect-meet'?'Complete the relationship course.':'Walk into the checkpoint to collect it. Combat is optional.'];const p=hopeStops[hopeStep];return p&&!finishResult?['hope-'+hopeStep,p.label,p.detail]:null};
 const hopeGuideRefresh111=refreshMissionGuide;refreshMissionGuide=function(dt=0){if(hopePlay()&&!hopeSim()&&hopeDepartureCollected){missionGuideT=0;$('missionPrompt').hidden=true;return}return hopeGuideRefresh111(dt)};
 const sky=skyState;skyState=function(...a){return hopeSim()?{phase:.4,top:'#263c59',horizon:'#9aaeb8',fog:'#8395a5',night:0,day:1,name:'VIRTUAL TRAINING'}:hopeOn()?{phase:.83,top:'#79b6de',horizon:'#e0e7d6',fog:'#a6c3ac',night:0,day:1,name:'HOPE DAYLIGHT'}:sky(...a)};
 const hopePriorOverlay=drawHUDOverlay;drawHUDOverlay=function(c){const out=hopePriorOverlay(c);hopeHeritageOverlay(c);return out};
 const render=renderWorld;renderWorld=function(c){if(!hopeOn())return render(c);ensureBattleMesh();if(contextLost(gl||soft)){requestRendererRepair('Graphics context lost');return}
  c.farClip=gl?(bb46MobileAuto()?52:80):47;c.fogNear=gl?22:12;c.fogFar=c.farClip-2;const state=skyState(),skyOK=drawSky(c,state),fog=state.fog,tiles=cityVisibleTiles(c);worldDaylight=1;worldLightDirection=unit(V(-.46,.84,.28));const base=hopeSim()||hopeFictionalZone(player)?dynamicGeometry():null,gun=hopeFight()?firstPersonStrikeGeometry():null,old=vertices;vertices=[];if(hopeSim()){bb74DrawRoofs()}else{hopeLights();if(player&&Math.abs(player.x+12)<40&&Math.abs(player.z-73.8)<36)hopeDoorMesh();hopeWarpMesh();for(let i=2;i<vertices.length;i+=6)vertices[i]=-vertices[i];hopeDrawHeritage()}hopeDrawTeam();const mark=hopePlay()&&!finishResult&&!hopeSim()?(hopeRespectPoint||missionPoints[hopeStep]):null;if(mark&&!['respect-edu-entry','respect-hall','respect-escort-hall'].includes(hopePhase))hopeCheckpointMesh(mark,!!hopeRespectPoint);if(mark&&hopeFictionalZone(player)&&['respect-outpost','respect-patrol','respect-hq','respect-fight','respect-meet','respect-escort','respect-escort-fight','respect-edu-transfer'].includes(hopePhase)){for(const [key,p] of [['rally',hopeFortRally],['gate',hopeFortGate]])if(p!==mark&&!hopeFreePoints.has(key)&&dist(player,p)<75)hopeCheckpointMesh(p,true)}const dy=new Float32Array((base?.length||0)+vertices.length);if(base)dy.set(base);dy.set(vertices,base?.length||0);vertices=old;
  if(gl){if(skyOK)gl.clearColor(0,0,0,0);else gl.clearColor(...rgb(state.top),1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);if(!hopeSim()){glDraw(staticMesh,bufStatic,c,fog,true,true,hopeGroundTilesVisible(hopeTerrainTiles,c).map(t=>({start:t.start+hopeTerrainOffset,count:t.count})));glDraw(staticMesh,bufStatic,c,fog,true,true,hopeGroundTilesVisible(hopePavingTiles,c).map(t=>({start:t.start+hopePavingOffset,count:t.count})))}glDraw(staticMesh,bufStatic,c,fog,true,true,tiles);glDraw(dy,bufDynamic,c,fog,true);if(gun){gl.clear(gl.DEPTH_BUFFER_BIT);glDraw(gun,bufDynamic,gameCameraScale(makeCamera(V(0,0,0),0,0,false)),fog,false)}}else if(soft){if(skyOK)soft.clearRect(0,0,W,H);else{soft.fillStyle=state.top;soft.fillRect(0,0,W,H)}if(!hopeSim()){softDraw(hopeGroundTilesVisible(hopeTerrainTiles,c).map(t=>hopeTerrainMesh.subarray(t.start,t.start+t.count)),c,fog,true);softDraw(hopeGroundTilesVisible(hopePavingTiles,c).map(t=>hopePavingMesh.subarray(t.start,t.start+t.count)),c,fog,true)}softDraw([...tiles.map(t=>staticMesh.subarray(t.start,t.start+t.count)),dy],c,fog,true);if(gun)softDraw([gun],gameCameraScale(makeCamera(V(0,0,0),0,0,false)),fog,false)}};
 const take=shoot;shoot=function(...a){if(hopePlay()&&!hopeSim()&&hopePhase==='respect-tags')return hopeTagInteract();if(!hopeOn()||hopeFight())return take(...a)};
 const grenade=throwGrenade;throwGrenade=function(...a){if(!hopeOn()||hopeFight())return grenade(...a)};
 const rocket=fireAttachedRocket;fireAttachedRocket=function(...a){if(!hopeOn()||hopeFight())return rocket(...a)};
 const simBotUpdate=updateBot;updateBot=function(b,dt){if(!hopeSim()&&!(map===bbHopeMap&&b.hopeRobot))return simBotUpdate(b,dt);if(!hopeFight()||!b.hopeRobot||b.hp<=0||!hopeSim()&&!hopeFictionalZone(b))return;b.flash=Math.max(0,(b.flash||0)-dt);b.freeze=Math.max(0,(b.freeze||0)-dt);b.cooldown-=dt;const dx=player.x-b.x,dz=player.z-b.z,d=Math.hypot(dx,dz)||1;b.yaw=Math.atan2(dx,dz);if(b.freeze>0||!hopeSim()&&d>38)return;let vx=dx/d,vz=dz/d;if(d<8){vx=dz/d*b.strafe*.70;vz=-dx/d*b.strafe*.70}const before={x:b.x,z:b.z};translate(b,vx*dt*(b.boss?1.45:b.hopePredator?3.1:2.0),vz*dt*(b.boss?1.45:b.hopePredator?3.1:2.0),.36);if(dist(b,before)<dt*.2)b.strafe*=-1;if(!hopeSim())b.y=hopeWorldGrade(b.x,b.z);b.walk+=dist(b,before)*6;if(b.cooldown<=0&&d<22&&lineClear(V(b.x,b.y+1.25,b.z),eye())){botFire(b);b.cooldown=b.boss?1.15:b.hopePredator?1.30:1.8}};
 const simHit=hitBot;hitBot=function(b,dmg,freeze=false,head=false,source,other,loc){if(!hopeOn()||!b?.hopeRobot)return simHit(b,dmg,freeze,head,source,other,loc);if(!hopeFight()||b.hp<=0)return;b.hp=Math.max(0,b.hp-Math.max(0,dmg)*(head?1.35:1));b.flash=.15;if(freeze)b.freeze=1.2;hitMark=.16;if(!b.hp){visualBlast(V(b.x,b.y+.9,b.z),b.boss?2.0:1.1,true,'arena-core');sound(680,'sine',.14);announce(b.boss?'FORTRESS COMMANDER DISABLED':hopeSim()?'TRAINING ROBOT DISABLED':'PATROL ROBOT DISABLED')}};
 const simHurt=hurt;hurt=function(amount,source,...a){if(!hopeOn())return simHurt(amount,source,...a);if(!hopeFight()||player.inv>0)return;player.hp=Math.max(1,player.hp-Math.min(8,Math.max(0,amount)*.16));damageFlash=.18;player.inv=.4;if(player.hp<=1){player.hp=player.maxHp;player.inv=3;announce('HEALTH RECOVERED · CONTINUE ON FOOT')}};
 const simKey=wallKey;wallKey=function(b){return hopeSim()&&b?.hopeDestructible?b:simKey(b)};const simTarget=wallShotTarget;wallShotTarget=function(r){return hopeFight()&&r?.wallBlock?.hopeDestructible?r.wallBlock:simTarget(r)};
 const simShot=wallShotCommit;wallShotCommit=function(k,serial,point){if(!hopeSim())return simShot(k,serial,point);if(!hopeFight()||!k?.hopeDestructible||k===hopeSimCottage.roof||bb74Broken(k))return;let q=wallDamage.get(k);if(!q){q={hits:0,visualHits:0,arena:map,breached:false};wallDamage.set(k,q)}if(q.lastSerial===serial)return;q.lastSerial=serial;q.hits++;q.visualHits=q.hits;if(q.hits>=8){bb74Breach(k,point);bb74Collapse(hopeSimCottage.roof,hopeSimCottage.walls.map(w=>[w]),'x',0);announce('TRAINING STRUCTURE BREACHED')}};
 const power=ownerPowerActive;ownerPowerActive=function(k){return hopeOn()?false:power(k)};
 const place=placeRivals;placeRivals=function(...a){return hopeOn()?[]:place(...a)};
 const op=operatorStart;operatorStart=function(...a){if(!hopeOn())return op(...a);academySquad=[]};
 const squad=academyStartSquad;academyStartSquad=function(...a){if(!hopeOn())return squad(...a);academySquad=[]};
 const edu=eduInit;eduInit=function(...a){if(!hopeOn())return edu(...a)};
 const snipers=roamingSnipers;roamingSnipers=function(...a){if(!hopeOn())return snipers(...a)};
 const dog=dogStart;dogStart=function(...a){if(!hopeOn())return dog(...a);dogResetActors()};
 const assets=initAssets;initAssets=function(...a){if(!hopeOn())return assets(...a);captureAssets=[]};
 const startPrior=start;start=function(...a){if(!hopeOn())return startPrior(...a);const previousVehicle=vehicleOn;vehicleOn='';const result=startPrior(...a);if(!hopePlay()){vehicleOn=previousVehicle;return result}loanVehicle=previousVehicle;if(hopePlay()){bots=[];academySquad=[];shots=[];arenaGadgets=[];pickups=[];captureAssets=[];document.documentElement.classList.add('bbhope-play');missionPoints=[];hopeStartRespect();refreshMissionGuide();updateHUD()}return result};
 const hud=updateHUD;updateHUD=function(...a){const result=hud(...a);hopeTravelUI();if(hopePlay()){$('roundLabel').textContent=hopeSim()?'VIRTUAL ROBOT ACADEMY':'HOPE · COMMUNITY RESCUE';$('objective').textContent=hopeSim()?(hopePhase==='escort'?'ESCORT TO VIRTUAL ACADEMY':hopePhase==='quiz'?'KNOWLEDGE CHALLENGE':'WAVE '+hopeWave+'/2 · '+bots.filter(b=>b.hp>0).length+' ROBOTS LEFT'):hopeRespectPoint?'OPERATION ANDREW LATE · '+hopeRespectLabel()+(hopeFight()?' · '+bots.filter(t=>t.hp>0).length+' ROBOTS LEFT':''):hopeStep+'/'+hopeStops.length+' · '+(hopeStops[hopeStep]?.label||'COMPLETE');$('clock').textContent=Math.floor(matchElapsed/60)+':'+String(Math.floor(matchElapsed)%60).padStart(2,'0');$('rivalLabel').textContent='CHECKPOINTS';$('rivalScore').textContent=hopeStep;$('shopOpen').disabled=true;$('pauseShop').disabled=true}return result};
 const nav=objectiveNavHUD;objectiveNavHUD=function(...a){const r=nav(...a);if(hopePlay()&&!finishResult&&hopeSim())$('objectiveNavName').textContent=hopePhase==='escort'?'VIRTUAL ACADEMY':'ROBOT SIMULATOR';else if(hopePlay()&&!finishResult&&hopeRespectPoint)$('objectiveNavName').textContent=hopeRespectLabel();else if(hopePlay()&&!finishResult&&hopeStops[hopeStep])$('objectiveNavName').textContent=[2,3,4].includes(hopeStep)&&!hopeGreen()?'WAIT FOR GREEN':hopeStops[hopeStep].label;return r};
 const lobbyPrior=lobby;lobby=function(...a){if(hopeOn())bb53FactReadout.hidden=true;if(hopeSim()){hopeQuizClear();paused=false;hopeCart=null;hopePhase='village';map=bbHopeMap;menuMeshPending=true;bots=[]}const r=lobbyPrior(...a);if(mode!=='play'){hopeQuizClear();hopeRespectPoint=null;hopeOutpost=null;hopeTags=[];hopeVillageVisit=null;hopeTravelUI();document.documentElement.classList.remove('bbhope-play','bbhope-combat')}return r};
 const victory=settleVictory;settleVictory=function(...a){const r=victory(...a);if(hopeOn())r.match='Hope · Operation Andrew Late';return r};
 const travelButton=document.createElement('button');travelButton.type='button';travelButton.id='hopeTravelBtn';travelButton.hidden=true;travelButton.title='J · Travel between Hope village and the fictional HQ';travelButton.addEventListener('pointerdown',e=>e.stopPropagation());document.addEventListener('keydown',e=>{if(e.code==='KeyJ'&&!e.repeat&&!travelButton.hidden){e.preventDefault();e.stopImmediatePropagation();hopeVillageTravel()}},true);travelButton.addEventListener('click',e=>{e.stopPropagation();hopeVillageTravel()});$('stage').append(travelButton);
 const travelCss=document.createElement('style');travelCss.textContent='#hopeTravelBtn{position:absolute;z-index:55;bottom:14px;left:50%;transform:translateX(-50%);background:#ffcb55;color:#10202b;border:2px solid #ffe89a;border-radius:10px;padding:11px 16px;font-weight:900;font-size:clamp(11px,1.5vw,15px);box-shadow:0 3px 10px #0008;cursor:pointer;white-space:nowrap;pointer-events:auto}#hopeTravelBtn[hidden]{display:none!important}@media (pointer:coarse){#hopeTravelBtn{bottom:22%;padding:8px 12px}}';document.head.append(travelCss);
 const css=document.createElement('style');css.textContent='.bbhope-play:not(.bbhope-combat) #fire,.bbhope-play:not(.bbhope-combat) #reloadBtn,.bbhope-play:not(.bbhope-combat) #swap,.bbhope-play:not(.bbhope-combat) #rocketQuick,.bbhope-play:not(.bbhope-combat) .hud-ammo,.bbhope-play #shopOpen,.bbhope-play #grenadeBtn,.bbhope-play #rocketBtn{display:none!important}';document.head.append(css);
 const choose=()=>{selectMatch('parkour');map=bbHopeMap;lastBattleMap=map;buildMap();demo();syncMapChoices();lobbyFoldLabels()};
 const b=document.createElement('button');b.type='button';b.className='choice';b.dataset.map=String(bbHopeMap);b.innerHTML='CAMPAIGN · Hope<small>Explore Hope village · Robot combat & fortified HQ</small>';b.onclick=()=>{if(mode!=='menu'||accountLayer?.isOpen()||briefingState)return;choose();launchChosenGame()};bbGresBtn.after(b);
 // Optional replayable guest deep link, consistent with the existing location campaigns.
 const direct=()=>{const q=new URLSearchParams(location.search);if(q.get('mission')==='hope'&&!q.has('room')&&mode==='menu'){if(briefingState)briefingClose(false);choose();launchChosenGame()}};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',direct,{once:true});else direct()
});

})();


/* V57: full-width mobile Academy copy; the header no longer competes with the long return button. */
const bb57AcademyCSS=document.createElement('style');bb57AcademyCSS.textContent=`
@media (max-width:760px),(pointer:coarse){
 #academy:not([hidden]){padding:10px 12px max(16px,env(safe-area-inset-bottom))!important;box-sizing:border-box!important;overflow-x:hidden!important}
 #academy .academy-head{display:grid!important;grid-template-columns:minmax(0,1fr)!important;align-items:start!important;gap:7px!important;margin-bottom:10px!important}
 #academy .academy-head>div:first-child{width:100%!important;min-width:0!important;max-width:none!important}
 #academy .academy-head-actions{order:-1;display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;gap:7px!important;width:100%!important;min-width:0!important;align-items:center!important;justify-content:flex-end!important}
 #academy #academyClose,#academy #academyShare{white-space:normal!important;min-height:36px!important;max-width:100%!important;overflow-wrap:normal!important;line-height:1.15!important;padding:7px 10px!important;font-size:12px!important}
 #academy #academyTitle{font-size:clamp(20px,5.5vw,29px)!important;margin:4px 0!important;line-height:1.12!important}
 #academy #academySub{display:block!important;box-sizing:border-box!important;width:100%!important;max-width:none!important;font-size:14px!important;line-height:1.4!important;margin:4px 0!important;text-align:left!important;overflow-wrap:break-word!important}
 #academyMain{width:100%!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important}
 #academy .academy-reader,#academy .academy-result{grid-template-columns:minmax(0,1fr)!important;gap:9px!important;padding:11px!important;max-width:100%!important;box-sizing:border-box!important}
 #academy .academy-reader>*,#academy .academy-result>*{min-width:0!important;max-width:100%!important}
 #academy .academy-reader>.academy-page,#academy .academy-result>div:last-child{width:100%!important;box-sizing:border-box!important}
 #academy .academy-reader>.academy-illustration,#academy .academy-result>.academy-illustration{width:min(185px,100%)!important;max-width:185px!important;max-height:112px!important;justify-self:center!important;overflow:hidden!important}
 #academy .academy-lesson,#academy .sc-lesson-copy,#academy .academy-page p,#academy .academy-test p{width:100%!important;max-width:none!important;min-width:0!important;box-sizing:border-box!important;text-align:left!important;overflow-wrap:break-word!important;line-height:1.48!important;font-size:16px!important;margin:6px 0 10px!important}
 #academy .academy-test{box-sizing:border-box!important;max-width:100%!important;min-width:0!important}
 #academy .academy-options{grid-template-columns:minmax(0,1fr)!important}
 #academy .academy-toolbar{min-width:0!important;max-width:100%!important;flex-wrap:wrap!important}
 #academy .academy-toolbar button{min-width:0!important;max-width:100%!important;white-space:normal!important}
}
@media (max-height:560px) and (pointer:coarse){
 #academy .academy-head{gap:4px!important;margin-bottom:6px!important}
 #academy .academy-reader>.academy-illustration,#academy .academy-result>.academy-illustration{max-height:86px!important;width:145px!important}
 #academy #academySub{font-size:13px!important}
}
`;document.head.append(bb57AcademyCSS);

/* V58 — original classroom STEM: separate from fictional combat mechanics. */
const bb58Extra=[
 ['Mechanics Maths · Speed & Units','📐','Maths Mechanics',[
 ['A walker covers 60 m in 20 s. Average speed?','3 m/s','12 m/s','Speed = distance ÷ time. 60 ÷ 20 = 3 m/s.','Average speed'],
 ['A bike travels 5 m each second for 4 s at steady speed. Distance?','20 m','9 m','At constant speed, distance = speed × time.','Distance'],
 ['Convert 2.5 metres to centimetres.','250 cm','25 cm','One metre equals 100 centimetres.','Units'],
 ['A toy cart travels 10 m in 5 s. Another travels 12 m in 6 s. Which is faster?','They have the same average speed','The second cart','Both average 2 m/s.','Compare rates'],
 ['A distance-time graph is flat. What does it show?','No change in distance','Increasing speed','A horizontal line means the measured distance stays the same.','Graphs'],
 ['A walker travels 30 m and then 20 m. What is the total distance?','50 m','10 m','Distance travelled adds the lengths of both parts of the journey.','Add distances'],
 ['Convert 90 seconds to minutes.','1.5 minutes','9 minutes','Divide seconds by 60.','Time conversion'],
 ['A runner averages 4 m/s for 10 s. Distance?','40 m','14 m','Multiply speed by elapsed time.','Rates in sport']
 ]],
 ['Mechanics Maths · Balance & Measurement','⚖️','Maths Mechanics',[
 ['A classroom balance has two 100 g weights on one side. Equal mass on the other?','200 g','100 g','Equal total masses balance on equal-length arms.','Balance'],
 ['A 4 kg object and a 2 kg object are both on a shelf. Total mass?','6 kg','2 kg','Add masses when finding the combined mass.','Mass'],
 ['A ruler has 10 mm in each centimetre. 80 mm equals?','8 cm','80 cm','Divide millimetres by ten.','Metric units'],
 ['Three readings are 12, 14 and 16 cm. Mean?','14 cm','16 cm','Add the readings and divide by three.','Mean'],
 ['Which way does a seesaw turn if equal masses sit at equal distances either side of the centre?','Neither way','Always clockwise','The turning effects are balanced.','Balanced turns'],
 ['A graph increases by 3 units each step. Next after 4, 7, 10?','13','12','A constant pattern increases by the same amount.','Patterns'],
 ['A 1 m ruler is cut into four equal lengths. Each length?','25 cm','40 cm','100 cm divided by four equals 25 cm.','Fractions'],
 ['Why repeat a measurement?','To check consistency','To make the ruler longer','Repeated observations help identify variation.','Measurement']
 ]],
 ['Programming · Sequences & Loops','💻','Programming',[
 ['What does an algorithm describe?','A sequence of steps','A physical computer cable','An algorithm is a set of instructions for solving a problem.','Algorithms'],
 ['A loop repeats a drawing step four times. How many times does it run?','Four','One','A counted loop repeats its body the chosen number of times.','Loops'],
 ['A variable called score starts at 2 and increases by 3. New value?','5','6','Variables hold values that can change.','Variables'],
 ['Which is a condition?','If the light is on','Draw a circle','A condition asks whether something is true or false.','Conditions'],
 ['What is debugging?','Finding and correcting errors','Deleting every program','Debugging helps identify and fix mistakes in code.','Debugging'],
 ['Which is an input to a spelling app?','A typed answer','The result displayed on screen','Inputs are information supplied to the program.','Inputs'],
 ['A program says repeat until done. When should the loop stop?','When done becomes true','Never','A condition can control when a loop ends.','Ending loops'],
 ['Why use a meaningful variable name?','It helps people understand the code','It doubles computer speed','Clear names make code easier to read.','Readable code']
 ]],
 ['Programming · Decisions & Testing','🧩','Programming',[
 ['A program displays a star if points are at least 10. Points are 12. What happens?','A star is displayed','Nothing is displayed','12 satisfies the condition points ≥ 10.','Decision logic'],
 ['What does a Boolean value represent?','True or false','Any colour','A Boolean has two possible logical values.','Booleans'],
 ['Which is a good test case for a calculator?','An ordinary calculation with a known answer','An unknown calculation with no expected answer','Compare the output with a known expected result.','Testing'],
 ['A simple list is [apple, pear, plum]. How many items?','Three','Two','A list holds an ordered collection of values.','Lists'],
 ['Why split a program into small functions?','To make it easier to understand and reuse','To make all code longer','Functions group related instructions.','Functions'],
 ['What happens if an input is missing in a classroom app?','Ask for a valid input','Invent a private answer','Validation checks that supplied data is usable.','Validation'],
 ['What does AND require of two conditions?','Both must be true','Either can be true','Logical AND is true only when both inputs are true.','AND'],
 ['What does OR require of two conditions?','At least one is true','Both must be false','Logical OR is true if either or both inputs are true.','OR']
 ]],
 ['Robotics · Sensors & Movement','🤖','Robotics',[
 ['Which part of a classroom robot detects light?','A light sensor','A wheel','Sensors measure the surroundings.','Sensors'],
 ['Which part turns a toy robot wheel?','A motor','A display','An electric motor converts electrical energy into motion.','Motors'],
 ['A line-following toy detects that it is off the line. What should the program do?','Compare the sensor reading with its rule','Ignore every reading','A controller uses sensor information to make decisions.','Feedback'],
 ['Which is an output from a classroom robot?','A flashing LED','A light reading','Outputs are actions or signals produced by the system.','Outputs'],
 ['What powers a small classroom toy robot?','An appropriate battery pack','A microphone','The battery supplies electrical energy.','Energy'],
 ['What is a useful first step when a toy robot does not move?','Check the instructions and power with an adult','Force the wheels to turn','Safe troubleshooting starts with simple checks.','Troubleshooting'],
 ['Why can a robot need more than one sensor?','Different sensors measure different things','All sensors measure only temperature','Multiple observations can provide different information.','Sensor types'],
 ['What should a classroom robot do if a stop button is pressed?','Stop safely','Move faster','A stop control lets a person pause movement.','Safe stop']
 ]],
 ['Robotics · Control & Design','🦾','Robotics',[
 ['What is a prototype?','An early model for testing','A guaranteed final product','Prototypes help designers test and improve ideas.','Prototypes'],
 ['A robot needs to sort coloured counters. Which sensor helps?','A colour sensor','A speaker','A colour sensor can distinguish colours.','Colour sensing'],
 ['What is a feedback loop?','Measure, compare, adjust and measure again','Move without checking','Feedback uses measurements to refine a response.','Feedback loop'],
 ['Why document how a classroom robot works?','So others can understand and improve it','So its purpose stays secret','Documentation explains how a system works.','Documentation'],
 ['A robot arm needs to hold a sponge. Which part holds it?','A gripper','A battery','A gripper holds an object.','Actuators'],
 ['Why test a robot in a clear supervised space?','To help keep people and objects safe','To make it impossible to stop','Clear test areas and supervision support safer experiments.','Testing safely'],
 ['What is a controller?','The part that processes instructions','A decorative sticker','A controller runs instructions and communicates with inputs and outputs.','Control'],
 ['When a design fails a test, what is a good response?','Record the result and revise the design','Hide the result','Evidence guides improvement.','Iterative design']
 ]]
];
const bb58NewBooks=bb58Extra.map(([title,icon,subject,bank],i)=>({id:'factory_stem58_'+i,title:'Field Academy · '+title,author:'Clash Academy original learning course',category:subject,tier:i%2?'intermediate':'intro',studyIcon:icon,art:11,color:'#57c9ca',style:title,skill:title,weapon:'Academy field badge',desc:'General classroom STEM with ordinary everyday examples.',lessons:bank.map(q=>[q[4],q[3]]),questions:bank.slice(0,6).map(q=>q.slice(0,3)),bb52Bank:bank}));
for(const b of bb58NewBooks)if(!academyBooks.some(q=>q.id===b.id))academyBooks.push(b);
const bb58Eligible=[...bb52Books.filter(b=>['Physics','Chemistry','Materials Science'].includes(b.category)),...bb58NewBooks];
const bb58TopicNames={
 'iron_stem_0':['First law · inertia','Second law · force and acceleration','Third law · force pairs','Motion at the highest point','Friction and drag','Free fall'],
 'iron_stem_1':['Balanced forces','Horizontal graphs','Vectors and scalars','Average speed','Units of force','Graph gradients'],
 'iron_stem_3':['Elements','Water molecules','Mixtures','Atomic charge','Physical changes','Conservation of mass'],
 'iron_stem_4':['Transparency','Elasticity','Thermal insulation','Corrosion','Material properties','Density'],
 'iron_stem_6':['Stored energy','Kinetic energy','Simple machines','Renewable energy','Power','Energy transfer'],
 'iron_stem_8':['Melting','Gases','Condensation','Evaporation','Reversible changes','Diffusion'],
 'iron_stem_10':['Voltage','Conductors','Open switches','Lamps','Resistance','Electrical safety'],
 'iron_stem_11':['Composites','Sorting materials','Life cycles','Expansion','Durability','Reuse']
};
for(const b of bb58Eligible)if(bb58TopicNames[b.id])b.lessons=b.bb52Bank.map((q,i)=>[bb58TopicNames[b.id][i],q[3]]);
academyMergeStoredProgress();academyStatus();
function bb58ChooseCourse(){
 academyMergeStoredProgress();
 const unlearned=bb58Eligible.filter(b=>!learned(b.id)),last=[...bb58Eligible].sort((a,b)=>(reviewed[b.id]||0)-(reviewed[a.id]||0))[0];
 let pool=unlearned.length?unlearned:bb58Eligible.filter(b=>b!==last);
 if(!pool.length)pool=bb58Eligible;
 if(last&&reviewed[last.id]&&pool.some(b=>b.category!==last.category))pool=pool.filter(b=>b.category!==last.category);
 // Equal chance per available subject, rather than favouring subjects with larger banks.
 const subjects=[...new Set(pool.map(b=>b.category))],subject=pick(subjects);
 return pick(pool.filter(b=>b.category===subject))
}
const bb58Mastered=()=>bb58Eligible.filter(b=>learned(b.id));
function bb58CertificateGroup(){
 const done=bb58Mastered(),books=done.slice(0,3).concat(bb58Eligible.filter(b=>!learned(b.id)).slice(0,Math.max(0,3-done.length)));
 return {key:'factory-stem',label:'Field Academy STEM · 3 courses',tier:'intro',books,done:Math.min(3,done.length)}
}
const bb58CertGroups=certGroups;certGroups=function(){return [...bb58CertGroups(),bb58CertificateGroup()]};
const bb58CertView=certView;certView=function(){const r=bb58CertView();$('academySub').textContent='Earn a Field Academy STEM certificate after three different STEM courses, or complete an entire difficulty tier for other certificates.';return r};

/* High-resolution, original science diagrams. The illustrated examples are sports & classroom objects. */
const bb58CourseCSS=document.createElement('style');bb58CourseCSS.textContent=`
#bb-case.bb58-course article{width:min(100%,720px);max-height:92dvh;padding:clamp(12px,2.4vw,24px)}
#bb-case.bb58-course .bb-status{margin:4px 0;color:#a6ddd8;font-weight:800;font-size:13px}
#bb-case.bb58-course .bb-question{font-size:clamp(15px,2.2vw,19px);line-height:1.40;margin:8px 0}
#bb-case.bb58-course .bb-options{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}
#bb-case.bb58-course button{margin:0;min-height:44px}
#bb-case .bb58-diagram{display:block;width:100%;height:auto;max-height:36dvh;object-fit:contain;box-sizing:border-box;border:1px solid #416878;border-radius:12px;background:#102533}
#bb-case .bb58-name{display:block;box-sizing:border-box;width:100%;padding:12px;border:1px solid #88b5bd;border-radius:8px;background:#102431;color:white;font:16px system-ui}
#bb-case .bb58-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
#bb-case .bb58-nav button:last-child{background:#e8bc5c;color:#15232b;border-color:#ffe6a1}
@media(max-width:600px){#bb-case.bb58-course article{padding:10px;width:min(100%,510px)}#bb-case.bb58-course h2{font-size:18px}#bb-case.bb58-course .bb-question{font-size:15px}#bb-case .bb58-diagram{max-height:34dvh}}
`;document.head.append(bb58CourseCSS);
function bb58Diagram(b,i){
 if(b.id!=='iron_stem_0')return null;
 const cv=document.createElement('canvas');cv.className='bb58-diagram';cv.width=1440;cv.height=600;cv.setAttribute('role','img');cv.setAttribute('aria-label',b.lessons[i][0]+'. '+b.lessons[i][1]);
 const g=cv.getContext('2d');if(!g)return null;g.scale(2,2);
 const W=720,H=300,ink='#ecf8fa',muted='#a3c4ce',gold='#ffd074',teal='#62e0ca',blue='#78b7ff',pink='#ff8d8c';
 const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#1c3446');bg.addColorStop(1,'#0e202e');g.fillStyle=bg;g.fillRect(0,0,W,H);
 const line=(x,y,X,Y,col='#7295a1',w=2,dash=[])=>{g.save();g.strokeStyle=col;g.lineWidth=w;g.setLineDash(dash);g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.restore()};
 const txt=(s,x,y,sz=23,col=ink,align='center',weight='600')=>{g.fillStyle=col;g.font=weight+' '+sz+'px system-ui';g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y)};
 const rr=(x,y,w,h,r,col,stroke=null)=>{g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fillStyle=col;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=1.5;g.stroke()}};
 const disk=(x,y,r,col,edge=null)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=col;g.fill();if(edge){g.strokeStyle=edge;g.lineWidth=2;g.stroke()}};
 const arrow=(x,y,X,Y,col=teal,w=5)=>{line(x,y,X,Y,col,w);const a=Math.atan2(Y-y,X-x);g.beginPath();g.moveTo(X,Y);g.lineTo(X-14*Math.cos(a-.53),Y-14*Math.sin(a-.53));g.lineTo(X-14*Math.cos(a+.53),Y-14*Math.sin(a+.53));g.closePath();g.fillStyle=col;g.fill()};
 const ground=(x,X,y)=>{line(x,y,X,y,'#7f9da8',2);for(let n=x;n<X;n+=16)line(n,y,n-7,y+6,'#426276',1)};
 const ball=(x,y,r=26)=>{const grad=g.createRadialGradient(x-r*.35,y-r*.4,2,x,y,r);grad.addColorStop(0,'#fffceb');grad.addColorStop(1,'#b1c9d0');disk(x,y,r,grad,'#f3f5e9');g.beginPath();for(let n=0;n<5;n++){const a=n*Math.PI*2/5-Math.PI/2,px=x+Math.cos(a)*r*.42,py=y+Math.sin(a)*r*.42;n?g.lineTo(px,py):g.moveTo(px,py)}g.closePath();g.fillStyle='#283948';g.fill();for(let n=0;n<5;n++){const a=n*Math.PI*2/5-Math.PI/2;line(x+Math.cos(a)*r*.42,y+Math.sin(a)*r*.42,x+Math.cos(a)*r*.91,y+Math.sin(a)*r*.91,'#334453',2)}};
 const cart=(x,y,colour)=>{rr(x-49,y-42,98,33,7,colour,'#bdd6d9');rr(x-29,y-61,58,18,4,'#87a9ac');disk(x-30,y-6,13,'#172431','#9ab6be');disk(x+30,y-6,13,'#172431','#9ab6be');disk(x-30,y-6,4,'#c1d5d9');disk(x+30,y-6,4,'#c1d5d9')};
 for(let x=0;x<=W;x+=36)line(x,0,x,H,'#456277',.35);for(let y=0;y<=H;y+=36)line(0,y,W,y,'#456277',.35);
 rr(14,12,692,42,10,'#0b202e');txt(['NEWTON’S FIRST LAW','NEWTON’S SECOND LAW','NEWTON’S THIRD LAW','VERTICAL MOTION','FRICTION & DRAG','GRAVITY & MASS'][i]||'PHYSICS',360,33,25,gold);
 if(i===0){
  rr(21,67,326,181,12,'#233d4d');rr(373,67,326,181,12,'#233d4d');txt('AT REST',184,89,22,ink);txt('STEADY MOTION',536,89,22,ink);
  ground(39,327,197);ground(391,681,197);ball(185,169);ball(500,169);arrow(532,151,648,151,teal);txt('velocity',590,130,19,teal);
  txt('No change in motion',184,226,19,muted);txt('No change in velocity',536,226,19,muted);txt('A net force is needed to change velocity.',360,274,24,gold)
 }else if(i===1){
  rr(21,69,678,85,11,'#233d4d');rr(21,162,678,85,11,'#233d4d');cart(272,141,'#4e8d9f');cart(272,234,'#4e8d9f');
  txt('Same mass',98,107,21,muted);txt('Same mass',98,200,21,muted);
  arrow(327,104,412,104,teal);arrow(327,197,522,197,teal);txt('Smaller push',560,107,22);txt('Larger push',604,199,22);txt('F = m × a   ·   Greater net force = greater acceleration',360,274,23,gold)
 }else if(i===2){
  rr(21,68,678,180,12,'#233d4d');for(let n=0;n<13;n++){const x=25+n*54;g.beginPath();g.moveTo(x,177);g.quadraticCurveTo(x+13,165,x+27,177);g.quadraticCurveTo(x+41,189,x+54,177);g.strokeStyle='#5eabcb';g.lineWidth=3;g.stroke()}
  disk(433,142,24,'#dabb91');line(408,157,327,168,'#e2ab62',21);line(346,167,278,149,'#e2ab62',12);line(350,164,309,190,'#e2ab62',12);line(412,158,466,177,'#e2ab62',12);
  arrow(330,112,150,112,pink);arrow(405,214,585,214,teal);txt('Push on water',240,91,21,pink);txt('Push on swimmer',495,239,21,teal);txt('Equal and opposite forces on different objects.',360,274,24,gold)
 }else if(i===3){
  rr(21,68,678,180,12,'#233d4d');ground(49,671,229);
  g.beginPath();g.moveTo(106,218);g.quadraticCurveTo(360,-9,614,218);g.strokeStyle=blue;g.setLineDash([6,7]);g.lineWidth=3;g.stroke();g.setLineDash([]);
  ball(106,218,14);ball(360,104,18);ball(614,218,14);arrow(360,130,360,195,pink);arrow(385,103,457,103,teal);txt('horizontal motion',516,82,19,teal);txt('gravity',412,183,19,pink);txt('At the top: vertical velocity is zero',360,274,24,gold)
 }else if(i===4){
  rr(21,68,678,180,12,'#233d4d');ground(60,660,208);ball(359,178,30);arrow(397,142,570,142,teal);arrow(321,142,151,142,pink);txt('Motion',484,116,22,teal);txt('Resistance',237,116,22,pink);txt('Friction at the surface',360,235,21,muted);txt('Resistance acts against motion.',360,274,24,gold)
 }else{
  rr(21,68,678,180,12,'#233d4d');ball(230,107,19);ball(490,107,31);
  arrow(230,146,230,207,pink);arrow(490,146,490,207,pink);ground(55,665,222);txt('Lighter ball',230,82,20);txt('Heavier ball',490,82,20);txt('Same gravitational acceleration*',360,274,23,gold);txt('*Ignoring air resistance',360,240,17,muted)
 }
 return cv
}
function bb58LoadCertificate(input,onSuccess){
 let name=input.value.trim().normalize('NFC').replace(/[\x00-\x1f\x7f]/g,'').trim();input.value='';
 const group=bb58CertificateGroup();if(!name){feedback.textContent='Enter the name to print on the certificate.';return false}if(!certReady(group))return false;
 try{
  const issued=new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'long',year:'numeric'});const url=URL.createObjectURL(new Blob([certPDF(group,name,issued,certNameImage(name))],{type:'application/pdf'}));
  name='';const link=document.createElement('a');link.href=url;link.download='Clash-Academy-STEM-Certificate.pdf';link.rel='noopener';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);onSuccess();return true
 }catch{name='';feedback.textContent='Could not download the PDF. You can try again from Academy Certificates.';return false}
}
window.addEventListener('pagehide',()=>{const el=modal.querySelector('.bb58-name');if(el)el.value=''});
const bb58DismissPrior=bbRCDismiss;bbRCDismiss=function(){const el=modal.querySelector('.bb58-name');if(el)el.value='';modal.classList.remove('bb58-course');return bb58DismissPrior()};
function bb58StartCourse(j,b,done){
 let pages=shuffle(b.lessons.map((_,i)=>i)),questions=shuffle([...b.bb52Bank]).slice(0,5),page=0,index=0,locked=false,completed=false,advanced=false;
 j.course=true;modal.classList.add('bb58-course');const title=b.title.toUpperCase();
 const screen58=(sub,copy)=>{bbRCScreen(title,sub,copy);modal.querySelector('article').scrollTop=0};
 const valid=()=>jobRun===j&&j.course&&!modal.hidden;
 function read(){
  if(jobRun!==j)return;const i=pages[page],p=b.lessons[i];screen58(b.category.toUpperCase()+' · SLIDE '+(page+1)+' / '+pages.length,p[0]+' — '+p[1]);
  const diagram=bb58Diagram(b,i);if(diagram)options.append(diagram);
  const nav=document.createElement('div');nav.className='bb58-nav';options.append(nav);
  const prev=button('◀ PREVIOUS',()=>{if(page>0){page--;read()}});prev.disabled=page===0;nav.append(prev);
  const next=button(page===pages.length-1?'START QUIZ ▶':'NEXT SLIDE ▶',()=>{if(!valid())return;if(++page<pages.length)read();else quiz()});nav.append(next)
 }
 function quiz(){
  if(!valid())return;locked=false;const q=questions[index];screen58(b.category.toUpperCase()+' · QUESTION '+(index+1)+' / '+questions.length,q[0]);
  for(const a of shuffle([q[1],q[2]]))button(a,()=>{
   if(!valid()||locked)return;
   if(a!==q[1]){feedback.textContent='Not quite. '+q[3]+' Try again.';return}
   locked=true;options.replaceChildren();feedback.textContent='✓ Correct! '+q[3];
   const expected=index;setTimeout(()=>{if(!valid()||!locked||index!==expected)return;if(++index<questions.length)quiz();else complete()},950)
  })
 }
 function complete(){
  if(!valid()||completed)return;completed=true;const before=learningTotal(),fresh=bb52CourseAward(b),points=Math.max(0,learningTotal()-before),count=bb58Mastered().length;
  function resume(){if(!valid()||advanced)return;advanced=true;bbRCDismiss();j.course=false;done(fresh)}
  function recap(message=''){
   if(!valid())return;screen58('COURSE COMPLETE · '+questions.length+' / '+questions.length+' CORRECT', (fresh?'New course credit and badge earned. ':'Course review completed. ')+'+'+points+' learning points. '+Math.min(3,count)+' / 3 distinct courses towards STEM certificate.'+(message?' '+message:''));
   if(count>=3)button('DOWNLOAD STEM CERTIFICATE (PDF)',nameScreen);button('CONTINUE MISSION ▶',resume)
  }
  function nameScreen(){
   if(!valid())return;screen58('STEM CERTIFICATE · PRIVATE NAME','Enter the name to print on your certificate. It is not saved to game storage or sent to the server. Only the downloaded PDF contains it.');
   const input=document.createElement('input');input.className='bb58-name';input.type='text';input.autocomplete='off';input.autocapitalize='words';input.spellcheck=false;input.maxLength=80;input.placeholder='Full name for certificate';input.setAttribute('aria-label','Full name for certificate');options.append(input);
   const download=()=>bb58LoadCertificate(input,()=>recap('PDF ready. Check your downloads.'));button('DOWNLOAD PDF ↓',download);button('CONTINUE WITHOUT DOWNLOAD',()=>{input.value='';resume()});input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();download()}};input.focus?.()
  }
  recap()
 }
 read()
}

/* Seven fictional Mega HQ defenders, independent of the factory guard requirement. */
function bb58HQGuards(j){
 if(j.bb58HQGuards)return;j.bb58HQGuards=[];const h=j.fortress;
 const offsets=[[0,21],[-15,20],[15,20],[0,29],[-23,20],[23,20],[12,31]];
 for(let i=0;i<offsets.length;i++){
  const hunter=i<4,big=i===0,sc=hunter?(big?1.59:1.06):infantryScale(5850+i),[dx,dz]=offsets[i];let p=null;
  outer:for(const r of [0,2,4,6,8,12,16])for(let n=0;n<12;n++){
   const a=n*Math.PI/6,x=h.x+dx+r*Math.cos(a),z=h.z+dz+r*Math.sin(a),y=floorAt(x,z,3,.4);
   if(x<-LIMIT+2||x>LIMIT-2||z<worldMinZ()+2||z>LIMIT-2||!Number.isFinite(y)||y>1.3||inRiver(x,z)||blocked(x,z,y,.44*sc,2.05*sc)||j.bb58HQGuards.some(q=>dist(q,{x,z})<3))continue;
   p={x,y,z};break outer
  }
  if(!p)continue;
  const b=makeBot(5850+i),hp=Math.round((big?360:hunter?178:115)*diffSpec().hp);
  Object.assign(b,p,{bb58HQGuard:true,hunter,humanEnemy:!hunter,boss:big,objectiveBoss:false,giantHunter:false,camouflage:false,scale:sc,hp,maxHp:hp,name:big?'MEGA PREDATOR BOSS':hunter?'PREDATOR HQ GUARD':'MEGA HQ SOLDIER',armor:hunter?'#879d79':'#75816c',enemyWeapon:hunter?'plasma':'rifle',personality:hunter?'skirmisher':'guardian',hunterCD:1.5,hunterVoiceCD:5+i,perchHistory:[],cooldown:2+i*.18,safePose:{...p},yaw:0});
  bots.push(b);j.bb58HQGuards.push(b)
 }
}
const bb58BotPrior=updateBot;updateBot=function(b,dt){
 if(b.bb58HQGuard&&b.hp>0&&bb47Active()&&jobRun.kind==='bbultimate'&&jobRun.step===2&&dist(player,jobRun.fortress)>65){b.moving=false;return}
 return bb58BotPrior(b,dt)
};


/* V59: prominent library entry and printable five-course Academy award. */
const bb59UI=document.createElement('style');bb59UI.textContent=`
#academy.bb59-library .academy-head{background:linear-gradient(115deg,#203f4b,#102631);border:1px solid #6b9b9e;border-bottom:3px solid #e8c67a;border-radius:12px;padding:12px 14px!important}
#academy.bb59-library #academyTitle{color:#fff3cb!important;font-weight:950!important;letter-spacing:-.025em!important;font-size:clamp(29px,4.2vw,48px)!important;line-height:1.04!important;margin:6px 0!important;text-shadow:0 2px 6px #0005}
#academy.bb59-library .library-feature .library-start{font-size:clamp(16px,2.2vw,22px)!important;font-weight:950!important;line-height:1.15!important;min-height:54px!important;white-space:normal!important;text-align:center!important;background:linear-gradient(#ffeb91,#ffbf46 65%,#f0a12b)!important;border:2px solid #fff0b5!important;border-bottom:4px solid #a56b20!important;color:#221b0b!important}
#academy.bb59-secret #academyClose{background:linear-gradient(155deg,#1d8e94,#17516b)!important;color:#fff4d1!important;border:2px solid #ebd194!important;border-bottom:4px solid #142b3a!important;box-shadow:0 3px 8px #0007!important;font-weight:950!important;font-size:clamp(14px,1.7vw,18px)!important;min-height:43px!important;padding:9px 13px!important;border-radius:9px!important}
@media(max-width:760px),(pointer:coarse){
 #academy.bb59-library #academyTitle{font-size:clamp(27px,7vw,37px)!important;line-height:1.10!important}
 #academy.bb59-library .academy-head{padding:10px!important}
 #academy.bb59-library .library-feature .library-start{width:100%!important;font-size:17px!important}
 #academy.bb59-secret #academyClose{font-size:13.2px!important;min-height:40px!important;padding:8px 11px!important}
}
`;document.head.append(bb59UI);
const bb59Feature=academyNextFeature;academyNextFeature=function(...a){return bb59Feature(...a).replace(/START &(?:amp;)? EARN £[\d,.]+(?: game cash)? ▶/g,'Read Now For Power Ups &amp; Points ▶')};
const bb59Render=renderAcademy;renderAcademy=function(...a){
 const result=bb59Render(...a),el=$('academy'),shelf=academyView==='shelf';
 el.classList.toggle('bb59-library',shelf);el.classList.toggle('bb59-secret',!!bb46AcademyReturn);
 if(shelf)$('academyTitle').textContent='📚 Training Academy Library';
 return result
};
function bb59FiveCourseGroup(){
 const done=academyBooks.filter(b=>learned(b.id)),books=done.slice(0,5).concat(academyBooks.filter(b=>!learned(b.id)).slice(0,Math.max(0,5-done.length)));
 return {key:'academy-five',label:'Clash Academy · Five Courses',tier:'intro',books,done:Math.min(5,done.length)}
}
const bb59CertGroups=certGroups;certGroups=function(){return [...bb59CertGroups(),bb59FiveCourseGroup()]};
const bb59CertView=certView;certView=function(){
 const out=bb59CertView();$('academySub').textContent='Complete any five different Academy courses to unlock a printable PDF. Three Field Academy STEM courses unlock a separate award. Full-stage certificates are still available.';
 const intro=$('academyMain').querySelector('.cert-intro p');if(intro)intro.textContent='Complete five different Academy courses, three Field Academy STEM courses, or a full difficulty tier. Enter your chosen real name privately each time you download. It is not saved or uploaded. Awards are in-game achievements, not accredited qualifications.';
 return out
};
// Mobile-friendly direct download; the form name is cleared synchronously and never persisted.
certSaveNamedPDF=function(){
 const group=certGroups().find(x=>x.key===certDraftKey),input=$('certRealName'),status=$('certNameStatus');if(!certReady(group)||!input)return false;
 let name=input.value.trim().normalize('NFC').replace(/[\x00-\x1f\x7f]/g,'').trim();input.value='';
 if(!name){status.textContent='Please enter your name.';return false}
 try{
  const issued=new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'long',year:'numeric'});const url=URL.createObjectURL(new Blob([certPDF(group,name,issued,certNameImage(name))],{type:'application/pdf'}));name='';
  const link=document.createElement('a');link.href=url;link.download='Clash-Academy-'+group.key+'-Certificate.pdf';link.rel='noopener';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  certNameClear();academyView='certificates';renderAcademy();$('certStatus').textContent='PDF prepared. Check your downloads.';return true
 }catch{name='';status.textContent='Download unavailable in this browser. Re-enter your name and try again in Chrome or Edge.';return false}
};


/* V60 — every Academy activity has a real, visible 3D interaction target. */
const bb60CSS=document.createElement('style');bb60CSS.textContent=`
#hqWalkPanel.bb60-academy #hqWalkAction{background:linear-gradient(145deg,#16888b,#195569)!important;border:2px solid #f9d67d!important;color:#fff4d8!important;max-width:min(54vw,360px);white-space:normal;line-height:1.15;font-size:clamp(12px,1.8vw,16px);min-height:44px!important;font-weight:900}
#hqWalkPanel.bb60-academy #hqWalkAction:disabled{opacity:.55;background:#263f49!important;border-color:#789096!important}
#hqWalkPanel.bb60-academy #hqWalkHint.bb60-interactive{pointer-events:auto!important;cursor:pointer;background:#0e343bed!important;border:1px solid #eed18a!important;color:#fff5cb!important}
#academy .bb60-lab-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
#academy .bb60-lab-grid button{min-height:54px;font-size:14px;white-space:normal;text-align:center;padding:9px}
`;document.head.append(bb60CSS);
function bb60Direction(cam,cv=null,clientX=null,clientY=null){
 const cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch);
 let vx=0,vy=0;if(cv&&clientX!=null&&clientY!=null){const r=cv.getBoundingClientRect();if(!r.width||!r.height)return null;const f=Math.min(cv.width,cv.height)*.90;vx=((clientX-r.left)*cv.width/r.width-cv.width/2)/f;vy=(cv.height/2-(clientY-r.top)*cv.height/r.height)/f}
 const by=cp-vy*sp,x=vx*cy+by*sy,y=vy*cp+sp,z=-vx*sy+by*cy,n=Math.hypot(x,y,z)||1;return {x:x/n,y:y/n,z:z/n}
}
function bb60BoxHit(o,d,b,limit){
 let lo=0,hi=limit;
 for(const [k,min,max] of [['x',b.x-b.w*.5,b.x+b.w*.5],['y',b.y,b.y+b.h],['z',b.z-b.d*.5,b.z+b.d*.5]]){
  const v=d[k];if(Math.abs(v)<1e-8){if(o[k]<min||o[k]>max)return Infinity;continue}
  let l=(min-o[k])/v,t=(max-o[k])/v;if(l>t)[l,t]=[t,l];lo=Math.max(lo,l);hi=Math.min(hi,t);if(hi<lo)return Infinity;
 }
 return lo
}
function bb60Pick(r,d,max=4.2){
 if(!r||!d||!r.scene.bb60Targets)return null;let best=max,target=null;
 for(const b of r.scene.boxes){
  if(!b.solid&&!b.bb60Target)continue;
  // Skip far-away geometry before doing the 3D slab test.
  if(Math.abs(b.x-r.cam.x)>max+b.w*.5||Math.abs(b.z-r.cam.z)>max+b.d*.5)continue;
  const t=bb60BoxHit(r.cam,d,b,best);
  if(t<best){best=t;target=b.bb60Target||null}
 }
 return target
}
function bb60Near(r){
 const cam=r.cam,key=[cam.x,cam.y,cam.z,cam.yaw,cam.pitch].join('|');
 if(r.bb60NearKey===key)return r.bb60NearTarget||null;
 r.bb60NearKey=key;const forward=bb60Direction(cam),exact=bb60Pick(r,forward,3.8);
 if(exact){r.bb60NearTarget=exact;return exact}
 const candidates=[];
 for(const target of r.scene.bb60Targets){
  let best=null,score=Infinity;
  for(const b of target.boxes){
   const dx=b.x-cam.x,dy=b.y+b.h/2-cam.y,dz=b.z-cam.z,dist=Math.hypot(dx,dy,dz);if(dist<.01||dist>4.0)continue;
   const d={x:dx/dist,y:dy/dist,z:dz/dist},dot=d.x*forward.x+d.y*forward.y+d.z*forward.z;
   if(dot<.58)continue;const s=dist+(1-dot)*2.1;if(s<score){score=s;best={d,score,target}}
  }
  if(best)candidates.push(best)
 }
 candidates.sort((a,b)=>a.score-b.score);
 for(const q of candidates.slice(0,8)){const found=bb60Pick(r,q.d,4.0);if(found===q.target){r.bb60NearTarget=found;return found}}
 r.bb60NearTarget=null;return null
}
const bb60NearbyPrior=hqNearby;hqNearby=function(){const r=hqRoam;return r?.kind==='academy'&&r.scene.bb60Targets?bb60Near(r):bb60NearbyPrior()};
const bb60CV=$('hqWalkCanvas');let bb60Tap=null;
bb60CV.addEventListener('pointerdown',e=>{if(hqRoam?.kind!=='academy'||e.button>0)return;bb60Tap={r:hqRoam,id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}});
bb60CV.addEventListener('pointermove',e=>{if(bb60Tap?.id===e.pointerId&&Math.hypot(e.clientX-bb60Tap.x,e.clientY-bb60Tap.y)>10)bb60Tap.moved=true});
bb60CV.addEventListener('pointerup',e=>{
 const tap=bb60Tap;if(!tap||tap.id!==e.pointerId)return;bb60Tap=null;
 if(tap.moved||hqRoam!==tap.r||Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>10)return;
 const target=bb60Pick(tap.r,bb60Direction(tap.r.cam,bb60CV,e.clientX,e.clientY),4.4);
 if(target){e.preventDefault();hqInteract(target)}
});
for(const event of ['pointercancel','lostpointercapture'])bb60CV.addEventListener(event,e=>{if(bb60Tap?.id===e.pointerId)bb60Tap=null});
const bb60Hint=$('hqWalkHint'),bb60Action=$('hqWalkAction'),bb60Panel=$('hqWalkPanel');
bb60Hint.addEventListener('click',()=>{if(hqRoam?.kind==='academy'){const b=hqNearby();if(b)hqInteract(b)}});
bb60Action.onclick=()=>hqInteract();
const bb60WalkStart=hqWalkStart;hqWalkStart=function(...a){bb60Action.disabled=false;bb60Hint.classList.remove('bb60-interactive');bb60Panel.classList.toggle('bb60-academy',a[1]==='academy');return bb60WalkStart(...a)};
const bb60WalkEnd=hqWalkEnd;hqWalkEnd=function(...a){bb60Action.disabled=false;bb60Hint.classList.remove('bb60-interactive');bb60Panel.classList.remove('bb60-academy');bb60Tap=null;return bb60WalkEnd(...a)};
const bb60WalkFrame=hqWalkFrame;hqWalkFrame=function(t){
 const result=bb60WalkFrame(t),r=hqRoam;if(r?.kind!=='academy')return result;
 const target=hqNearby(),active=!!target;bb60Action.disabled=!active;bb60Hint.classList.toggle('bb60-interactive',active);
 bb60Action.textContent=active?'OPEN '+target.label+' · E / A':'MOVE CLOSER';
 bb60Hint.textContent=active?target.label+' · TAP OBJECT OR PRESS E / A':'Explore the Academy · move closer to an activity';
 return result
};
function bb60LabHub(){academyView='bb60lab';academyBook=null;academyTest=null;renderAcademy()}
const bb60RenderPrior=renderAcademy;renderAcademy=function(...a){
 if(academyView==='bb60lab'){
  const academy=$('academy');academy.classList.remove('academy-quiz-active','bb59-library');academy.classList.toggle('bb59-secret',!!bb46AcademyReturn);academy.scrollTop=0;academyShareSync();
  $('academyTitle').textContent='💻 Computer Lab';$('academySub').textContent='Choose a STEM subject or an interactive learning activity.';$('academyCount').textContent=activeStripes()+' active stripes · '+Object.keys(mastery).length+' / '+academyBooks.length+' badges earned';
  const subjects=['Physics','Maths Mechanics','Materials Science','Chemistry','Programming','Robotics','Science, Design & Money'];
  $('academyMain').innerHTML='<div class="bb60-lab-grid">'+subjects.filter(s=>academyBooks.some(b=>b.category===s)).map(s=>academyButton(s.toUpperCase()+' ▶','bb60subject:'+s,false,'academy-action academy-primary')).join('')+academyButton('REACTION & MEMORY LAB ▶','lab',false,'academy-action academy-primary')+academyButton('ALL LIBRARY COURSES ▶','shelf')+'</div>';return
 }
 const result=bb60RenderPrior(...a);
 if(academyView==='shelf'){
  const select=$('academySubject');if(select){const present=new Set([...select.options].map(o=>o.value));for(const subject of [...new Set(academyBooks.map(b=>b.category))])if(!present.has(subject)){const opt=document.createElement('option');opt.value=subject;opt.textContent=subject;select.append(opt)}if(academySubjectFilter)select.value=academySubjectFilter}
  if(bb46AcademyReturn?.bb60Activity==='lab'){const row=document.createElement('div');row.className='academy-toolbar';row.innerHTML=academyButton('← COMPUTER LAB','bb60lab');$('academyMain').prepend(row)}
 }
 return result
};
const bb60ActionPrior=academyAction;academyAction=function(action){
 if(action==='bb60lab'){bb60LabHub();return}
 if(action.startsWith('bb60subject:')){academyCollectionList(action.slice(12));return}
 return bb60ActionPrior(action)
};


/* V61: campaign encounter budget, heavy impact rules and shared breathing guide. */
const bb61Budget=5;
let bb61Selected=new Set(),bb61Owner=null,bb61At=-Infinity,bb61Map=-1;
const bb61On=()=>(campaign()||bbGresActive()||!!window.bbFieldContext?.hopeFight())&&mode==='play'&&player&&!replay&&!replayDraw&&!insertionActive()&&!extractionMovie()&&!bridgeStandActive();
const bb61Hostile=b=>!!b&&b.hp>0&&!b.ally&&!b.escort&&!b.civilian&&!b.cityMayor&&!b.boundMayor&&!b.bbRCSurrender&&!b.bbRCCaptured;
const bb61Boss=b=>!!(b?.boss||b?.objectiveBoss||b?.morfiaBoss||b?.tribeBoss||b?.bbGoldBoss||b?.cityStealthBoss||b?.giantHunter||b?.finaleReserved||b?.finaleHunter||b?.bbRCScientist||b?.gresKind==='church');
function bb61Select(force=false){
 if(!bb61On())return;
 const reset=bb61Owner!==player||bb61Map!==map||matchElapsed<bb61At;
 if(reset){bb61Selected=new Set();bb61Owner=player;bb61Map=map;bb61At=-Infinity}
 if(!force&&matchElapsed-bb61At<.23&&[...bb61Selected].every(b=>b.hp>0&&!b.destroyed&&!b.landed))return;
 bb61At=matchElapsed;
 const candidates=[];
 for(const b of bots)if(bb61Hostile(b))candidates.push(b);
 for(const p of heliPilots)if(bb61Hostile(p)&&!p.landed)candidates.push(p);
 for(const v of junglePatrols)if(v.hp>0&&!v.destroyed&&!v.mounted)candidates.push(v);
 const scored=[];
 for(const b of new Set(candidates)){
  const distance=Math.hypot(b.x-player.x,b.z-player.z,Math.max(0,Math.abs((b.y||0)-(player.y||0))-4)*.35);
  const former=bb61Selected.has(b);if(distance>(former?105:82))continue;
  scored.push({b,score:distance-(former?12:0)-(bb61Boss(b)&&distance<32?7:0)});
 }
 scored.sort((a,b)=>a.score-b.score);
 bb61Selected=new Set(scored.slice(0,((map===bbGresMap||window.bbFieldContext?.hopeOn())&&!bb46MobileAuto())?8:bb61Budget).map(q=>q.b));
}
const bb61Allowed=b=>!bb61On()||!bb61Hostile(b)||bb61Selected.has(b)||(!bots.includes(b)&&!heliPilots.includes(b));
const bb61PatrolAllowed=v=>!bb61On()||v.destroyed||v.mounted||bb61Selected.has(v);
const bb61Update=update;update=function(dt){if(bb61On())bb61Select();return bb61Update(dt)};
const bb61Bot=updateBot;updateBot=function(b,dt){if(!bb61Allowed(b)){b.moving=false;return}return bb61Bot(b,dt)};
const bb61Clear=ensureRobotClear;ensureRobotClear=function(b){if(bb61Allowed(b))return bb61Clear(b)};
const bb61Fire=botFire;botFire=function(b,...a){if(bb61Allowed(b))return bb61Fire(b,...a)};
const bb61SoldierFire=soldierFire;soldierFire=function(b,...a){if(bb61Allowed(b))return bb61SoldierFire(b,...a)};
const bb61RobotModel=robotModel;robotModel=function(b,...a){if(bb61Allowed(b))return bb61RobotModel(b,...a)};
const bb61BossLabel=enemyBossLabel;enemyBossLabel=function(b,...a){return bb61Allowed(b)&&bb61BossLabel(b,...a)};
function bb61Filtered(fn,changeBots=false,changeAir=true){
 if(!bb61On())return fn();
 const oldB=bots,oldP=heliPilots,oldV=junglePatrols;
 if(changeBots)bots=oldB.filter(bb61Allowed);
 if(changeAir){heliPilots=oldP.filter(bb61Allowed);junglePatrols=oldV.filter(bb61PatrolAllowed)}
 try{return fn()}finally{if(changeBots)bots=oldB;if(changeAir){heliPilots=oldP;junglePatrols=oldV}}
}
const bb61Mesh=dynamicGeometry;dynamicGeometry=function(...a){bb61Select();return bb61Filtered(()=>bb61Mesh(...a),false,true)};
const bb61Ray=raycast;raycast=function(o,d,max=60,targets=bots,...a){return bb61Filtered(()=>bb61Ray(o,d,max,bb61On()?targets.filter(bb61Allowed):targets,...a),false,true)};
const bb61Labels=patrolLabels;patrolLabels=function(...a){return bb61Filtered(()=>bb61Labels(...a),false,true)};
const bb61PatrolTick=updateJunglePatrols;updateJunglePatrols=function(dt){
 if(!bb61On())return bb61PatrolTick(dt);
 const oldV=junglePatrols,oldP=heliPilots,activeV=oldV.filter(bb61PatrolAllowed),activeP=oldP.filter(bb61Allowed),sleepV=oldV.filter(v=>!activeV.includes(v)),sleepP=oldP.filter(p=>!activeP.includes(p));
 junglePatrols=activeV;heliPilots=activeP;
 try{return bb61PatrolTick(dt)}finally{
  const vs=new Set([...junglePatrols,...sleepV]),ps=new Set([...heliPilots,...sleepP.filter(p=>!p.landed&&p.hp>0)]);junglePatrols=[...oldV.filter(v=>vs.delete(v)),...vs];heliPilots=[...oldP.filter(p=>ps.delete(p)),...ps];
 }
};
const bb61Heavy=w=>/bazooka|rocket|launcher/i.test(typeof w==='string'?w:(w?.id||w?.name||''));
function bb61Wall(b){return !!b&&!!wallKey(b)&&!b.bbDrum&&!/tree|garden|rail|fence|church|yew/i.test(b[6]||'')}
function bb61Rect(p,impact){
 const hit=impact?.wallBlock||impact?.vehicle?.block;
 const close=(x,z,w,d)=>Math.abs(p.x-x)<=w/2+.55&&Math.abs(p.z-z)<=d/2+.55;
 if(map===bbGresMap){
  const house=bbGresHouses.find(h=>h.sides.includes(hit)||((!hit||hit[6]==='gresRoof')&&close(h.x,h.z,h.w,h.d)));
  if(house)return {x:house.x,z:house.z,w:house.w,d:house.d,y:0,h:house.h,walls:house.sides.filter(bb61Wall)};
  return null;
 }
 if(map===CITY_MAP){
  const lot=impact?.vehicle?.house||cityHouseLots.find(h=>{const f=wallHouseFaces.get(h),key=hit&&wallKey(hit);return f&&((key&&Object.values(f).includes(key))||(!hit&&close(h.x,h.z,Math.abs(Math.sin(h.yaw))>.5?h.d:h.w,Math.abs(Math.sin(h.yaw))>.5?h.w:h.d)))});
  if(lot){const along=Math.abs(Math.sin(lot.yaw))>.5,keys=new Set(Object.values(wallHouseFaces.get(lot)||{}));return {x:lot.x,z:lot.z,w:along?lot.d:lot.w,d:along?lot.w:lot.d,y:0,h:lot.h,walls:obstacles().filter(b=>keys.has(wallKey(b)))}}
 }
 // Find an actual enclosed rectangular wall shell, not nearby unrelated walls.
 if(!bb61Wall(hit)||wallHouseGroups.has(hit))return null;
 const [x,z,w,h,d,y=0]=hit,wide=w>=d,axis=wide?0:1,cross=wide?1:0,L=wide?w:d;
 const radius=Math.min(45,Math.max(16,L+14));const pool=cityPhysicsNear(x,z,radius).filter(b=>bb61Wall(b)&&Math.abs(b[0]-x)<radius+b[2]/2&&Math.abs(b[1]-z)<radius+b[4]/2&&Math.abs((b[5]||0)-y)<.7&&b[3]>.9);
 const extent=b=>axis===0?b[2]:b[4],depth=b=>axis===0?b[4]:b[2];
 const a=hit[axis],front=hit[cross],min=a-L/2,max=a+L/2;
 let best=null;
 for(const opp of pool){
  if(opp===hit||extent(opp)<depth(opp)||Math.abs(opp[cross]-front)<2||Math.abs(opp[cross]-front)>36)continue;
  if(Math.abs(opp[axis]-a)>(extent(opp)+L)*.48)continue;
  const back=opp[cross],low=Math.min(front,back),high=Math.max(front,back),center=(low+high)/2;
  const sides=pool.filter(b=>depth(b)>extent(b)&&Math.abs(b[cross]-center)<=depth(b)/2+.7&&b[cross]-depth(b)/2<=low+.85&&b[cross]+depth(b)/2>=high-.85);
  const left=sides.filter(b=>b[axis]<=a+.12&&Math.abs(b[axis]-min)<Math.max(2.4,L*.4)).sort((a,b)=>Math.abs(a[axis]-min)-Math.abs(b[axis]-min))[0];
  const right=sides.filter(b=>b!==left&&b[axis]>=a-.12&&Math.abs(b[axis]-max)<Math.max(2.4,L*.4)).sort((a,b)=>Math.abs(a[axis]-max)-Math.abs(b[axis]-max))[0];
  if(!left||!right||right[axis]-left[axis]<2)continue;
  const lo=left[axis],hi=right[axis],size=hi-lo,score=size*(high-low);
  if(best&&score>=best.score)continue;
  const walls=pool.filter(b=>{const u=b[axis],v=b[cross],same=extent(b)>=depth(b);
   return same?(Math.min(Math.abs(v-front),Math.abs(v-back))<.55&&u+extent(b)/2>=lo-.4&&u-extent(b)/2<=hi+.4):
   (Math.min(Math.abs(u-lo),Math.abs(u-hi))<.55&&v+depth(b)/2>=low-.4&&v-depth(b)/2<=high+.4)});
  best={x:axis===0?(lo+hi)/2:center,z:axis===0?center:(lo+hi)/2,w:axis===0?size:high-low,d:axis===0?high-low:size,y,h:Math.max(h,opp[3],left[3],right[3]),walls,score};
 }
 return best;
}
let bb61Blast=null;
const bb61Hit=hitBot;hitBot=function(b,damage,freeze,head,source,bounced,location){
 if(bb61Blast&&b!==bb61Blast.direct&&(bb61Boss(b)||b.ally||b.escort||b.civilian||b.cityMayor||b.boundMayor||b.bbRCScientist))return;
 return bb61Hit(b,damage,freeze,head,source,bounced,location);
};
function bb61Demolish(p,impact,source){
 const shape=bb70Tower(p,impact)||bb61Rect(p,impact)||bb70Adjacent(p,impact);if(!shape)return;
 const groups=new Map(),hit=impact?.wallBlock,hitKey=wallKey(hit);
 for(const b of shape.walls){
  if(!wallKey(b)||wallIsBroken(b))continue;
  const face=b[2]>=b[4]?(b[1]<shape.z?'north':'south'):(b[0]<shape.x?'west':'east');
  if(!groups.has(face))groups.set(face,[]);groups.get(face).push(b)
 }
 const distance=b=>Math.hypot(Math.max(0,Math.abs(p.x-b[0])-b[2]/2),Math.max(0,Math.abs(p.z-b[1])-b[4]/2),Math.max(0,(b[5]||0)-p.y,p.y-((b[5]||0)+b[3])));
 const rank=a=>a.some(b=>b===hit||hitKey&&wallKey(b)===hitKey)?-1:Math.min(...a.map(distance));
 const chosen=[...groups.values()].sort((a,b)=>rank(a)-rank(b)).slice(0,shape.tower?4:2);
 const unique=new Set();let count=0;
 for(const face of chosen){let removed=false;for(const b of face){const k=wallKey(b);if(unique.has(k))continue;unique.add(k);removed=breachPiece(b,V(b[0],(b[5]||0)+Math.min(.8,b[3]/2),b[1]))||removed}if(removed)count++}
 if(!count)return;
 if(shape.robotSide){bbRC.bb70BrokenTowers??=new Set();bbRC.bb70BrokenTowers.add(shape.robotSide);bbRC.mesh=null}
 if(bb61Blast)bb61Blast.structureHandled=true;
 for(const b of bots){
  if(!bb70Soldier(b)||Math.abs(b.x-shape.x)>shape.w/2+.1||Math.abs(b.z-shape.z)>shape.d/2+.1||(b.y||0)<shape.y-.5||(b.y||0)>shape.y+shape.h+.1)continue;
  hitBot(b,Math.max(10000,b.hp*20),false,false,source,false,{zone:'area',point:V(b.x,b.y+1,b.z),normal:null});
 }
 announce(shape.tower?'LOOKOUT TOWER BREACHED':count+' BUILDING WALL'+(count===1?'':'S')+' BREACHED');
}
const bb61Vehicle=hqVehicleDamage;hqVehicleDamage=function(v,damage,source,impact){
 if(bb61On()&&bb61Heavy(source)&&v&&!v.mounted&&!v.destroyed&&v!==hqRide?.vehicle&&v!==cityRide?.car&&!v.extraction&&/heli|jeep|gunship|armor|chinook|truck/i.test([v.type,v.name].join(' '))){
  if(v.patrol&&v.type==='helicopter')return damageAttackHeli(v,'tankGun',impact);
  damage=Math.max(damage,(v.hp||0)+1,(v.maxHp||0)+1,10000);
 }
 return bb61Vehicle(v,damage,source,impact);
};
const bb61Boom=boom;boom=function(s,p,impact=null){
 if(!bb61On()||!bb69TreeWeapon(s))return bb61Boom(s,p,impact);
 const previous=bb61Blast;bb61Blast={direct:impact?.bot||null};
 try{bb61Demolish(p,impact||surfaceAt(p),s.weapon);return bb61Boom(s,p,impact)}finally{bb61Blast=previous}
};
const bb61MegaImpact=bb54Impact;bb54Impact=function(j,p,hit){const old=bb61Blast;bb61Blast={direct:hit?.bot||null};try{bb61Demolish(p,hit||surfaceAt(p),'academy_bazooka');return bb61MegaImpact(j,p,hit)}finally{bb61Blast=old}};
/* Breathing guide: same non-scoring visual across all meditation routes. */
const bb61ZenCSS=document.createElement('style');bb61ZenCSS.textContent=
'.bb61-breathe-host{position:relative!important;isolation:isolate;min-height:150px}.bb61-breathe-circle{position:absolute;left:50%;top:50%;width:clamp(100px,25vmin,180px);aspect-ratio:1;border-radius:50%;background:#030607;transform:translate(-50%,-50%) scale(.66);pointer-events:none;z-index:0;box-shadow:0 0 0 1px #e6e9e15c}.bb61-breathe-guide{position:absolute;bottom:9px;left:50%;transform:translateX(-50%);z-index:4;color:#fff;background:#071e24e8;border:1px solid #d5e7db;border-radius:9px;padding:6px 12px;font-weight:800;white-space:nowrap;pointer-events:none}.bb61-breathe-cta{position:absolute;left:9px;top:9px;z-index:4;background:#f8e6a3;color:#132b2c;border:1px solid #fff4d2;border-radius:9px;max-width:76%;padding:7px 10px;font-size:clamp(11px,2.4vw,14px);line-height:1.15;font-weight:900;box-shadow:0 2px 6px #0006;cursor:pointer}.bb61-breathe-host .zen-clock{left:auto!important;right:9px;top:9px;z-index:4}.bb61-breathe-host .zen-disc{z-index:1;background:transparent;box-shadow:none;width:clamp(65px,15vmin,105px)}.bb61-breathe-host #paceFocusDot,.bb61-breathe-dot{position:relative;z-index:1;width:52px!important;height:52px!important;margin:0!important;animation:none!important;box-shadow:none!important;border:2px solid #fff}.bb61-breathe-stage{display:grid;place-items:center;min-height:clamp(165px,32vh,260px);width:100%;border-radius:15px;overflow:hidden;background:radial-gradient(ellipse at 50% 12%,#b1ceac,#527e72 57%,#274d51)}#paceVisual.bb61-breathe-host{display:grid;place-items:center;min-height:190px}#paceVisual[hidden]{display:none!important}#paceVisual.bb61-breathe-host .pace-caption{display:none}.bb61-breathe-cta.bb61-noticed{background:#a6e6b6}';document.head.append(bb61ZenCSS);
const bb61Guides=new WeakMap();
function bb61Guide(host,{clickable=true,short=false}={}){
 let g=bb61Guides.get(host);if(g)return g;
 host.classList.add('bb61-breathe-host');
 const circle=document.createElement('div'),cue=document.createElement('div'),cta=document.createElement('button');
 circle.className='bb61-breathe-circle';circle.setAttribute('aria-hidden','true');
 cue.className='bb61-breathe-guide';cue.textContent='Breathe in gently';
 cta.type='button';cta.className='bb61-breathe-cta';cta.textContent='CLICK / TAP ON COLOUR CHANGE';cta.hidden=!clickable;
 host.prepend(circle);host.append(cue,cta);
 g={circle,cue,cta,short,clickable};bb61Guides.set(host,g);return g;
}
function bb61Breath(g,t){
 const inhale=g.short?3:4,exhale=g.short?4:6,cycle=inhale+exhale,u=Math.max(0,t)%cycle;
 const f=u<inhale?u/inhale:1-(u-inhale)/exhale,scale=.65+.70*(.5-.5*Math.cos(Math.PI*f));
 g.circle.style.transform='translate(-50%,-50%) scale('+scale.toFixed(3)+')';
 g.cue.hidden=t>=4*cycle;if(!g.cue.hidden){const label=u<inhale?'Breathe in gently':'Breathe out slowly';if(g.cue.textContent!==label)g.cue.textContent=label}
}
function bb61Notice(g){g.cta.classList.add('bb61-noticed');setTimeout(()=>g.cta.classList.remove('bb61-noticed'),500)}
// Academy: preserve original Zen scoring, nature imagery, music, pause and input handlers.
const bb61Zen=window.ArenaZenFocus;
if(bb61Zen?.mount){
 let disposeGuide=()=>{};const oldClose=bb61Zen.close;bb61Zen.close=function(...a){disposeGuide();return oldClose.apply(this,a)};const oldMount=bb61Zen.mount;bb61Zen.mount=function(root,opts){
  disposeGuide();
  const result=oldMount.call(this,root,opts);let guide=null,frame=0,last=null,elapsed=0,previousRemaining=null;
  const mountGuide=()=>{
   const land=root.querySelector('.zen-land'),clock=land?.querySelector('#zenClock');
   if(!clock||!bb61Zen.running()){guide=null;last=null;return}
   if(guide?.host===land)return;
   const minutes=clock.textContent.split(':').map(Number),remaining=minutes[0]*60+minutes[1];
   if(previousRemaining===null||remaining>previousRemaining+1)elapsed=0;
   previousRemaining=remaining;guide={host:land,clock,g:bb61Guide(land,{clickable:land.dataset.zen==='tap'})};last=null;
  };
  const observer=new MutationObserver(mountGuide);observer.observe(root,{childList:true});
  const tick=t=>{if(!root.isConnected||!root.querySelector('.zen-wrap')){observer.disconnect();return}
   if(bb61Zen.running()){mountGuide();if(guide){if(last!=null)elapsed+=Math.min(.25,(t-last)/1000);last=t;const parts=guide.clock.textContent.split(':').map(Number);previousRemaining=parts[0]*60+parts[1];bb61Breath(guide.g,elapsed)}}
   else last=null;
   frame=requestAnimationFrame(tick);
  };frame=requestAnimationFrame(tick);disposeGuide=()=>{observer.disconnect();cancelAnimationFrame(frame)};
  return result;
 };
}
// Play-break meditation retains the existing colour-recall question and daily cash.
const bb61PaceRefresh=paceRefresh;paceRefresh=function(...a){
 const result=bb61PaceRefresh(...a);
 if(paceMeditating){const host=$('paceVisual'),g=bb61Guide(host);bb61Breath(g,paceMeditationTime);
  if(!g.bound){g.bound=true;g.cta.addEventListener('click',()=>bb61Notice(g));$('paceFocusDot').addEventListener('click',()=>bb61Notice(g))}
 }return result;
};
// Optional thirty-second mission meditation; four 7-second gentle cycles fit the shorter session.
bbRCFocus=function(r){
 bbRCScreen('MEDITATION · RESET YOUR FOCUS','30 SECONDS · OPTIONAL','Relax your shoulders. Follow the circle only if comfortable; breathe naturally whenever you prefer.');
 const host=document.createElement('div');host.className='bb61-breathe-stage';const dot=document.createElement('div');dot.className='bb61-breathe-dot';dot.style.cssText='border-radius:50%;background:#ef5252';host.append(dot);options.append(host);
 const g=bb61Guide(host,{short:true});let changed=-1;host.addEventListener('click',()=>bb61Notice(g));
 button('SKIP FOCUS BREAK',()=>bbRCBonus(r));const started=performance.now(),tick=()=>{
  if(bbRC!==r||modal.hidden||heading.textContent!=='MEDITATION · RESET YOUR FOCUS'||!host.isConnected)return;
  const t=(performance.now()-started)/1000,left=Math.max(0,30-t),idx=t<9?0:t<21?1:2;
  if(idx!==changed){changed=idx;dot.style.background=['#ef5252','#4aa9d6','#e9d45e'][idx]}
  bb61Breath(g,t);status.textContent='FOCUS · '+Math.ceil(left)+' SECONDS';
  if(left>0){requestAnimationFrame(tick);return}r.focused=true;bbHeavyEarn(r);bbRCBonus(r)
 };requestAnimationFrame(tick)
};


/* V62: mobile combat geometry, local hit lookup, and Wrexham guest shortcut. */
const bb62Mobile=()=>bb61On()&&bb46MobileAuto()&&!rendererWaitingFrame&&!playerPitRescue&&!lagoonRun;
let bb62Camera=null;
const bb62Render=renderWorld;renderWorld=function(c){
 const old=bb62Camera;bb62Camera=bb62Mobile()?c:null;
 try{return bb62Render(c)}finally{bb62Camera=old}
};
// Conservative bounding sphere tests: skip drawing only, never alter enemy state or hitboxes.
function bb62Visible(p,r=2.2){
 const c=bb62Camera;if(!c||!p||!Number.isFinite(p.x)||!Number.isFinite(p.z))return true;
 const x=p.x-c.o.x,y=(p.y||0)+r*.45-c.o.y,z=p.z-c.o.z;
 const depth=x*c.f.x+y*c.f.y+z*c.f.z;if(depth<-r)return false;
 const horizon=c.farClip||54;if(depth>horizon+r+8)return false;
 const d=Math.max(0,depth)+r;
 const side=x*c.r.x+y*c.r.y+z*c.r.z,up=x*c.u.x+y*c.u.y+z*c.u.z;
 return Math.abs(side)*c.sx<=d+r*c.sx&&Math.abs(up)*c.sy<=d+r*c.sy;
}
function bb62SimpleEnemy(b){
 const human=!!b.humanEnemy,a={...b,yaw:b.yaw||0,poseHeight:1,gaitPose:null,flipAngle:0},outfit=human?enemySoldierOutfit(b):null;
 const body=b.freeze>0?'#92e5ff':b.flash>0?'#fff1a6':outfit?.color||b.armor||'#586e77',dark=outfit?.secondary||'#293b49',head=outfit?.appearance?.skinColor||'#889fac',boots='#26333a';
 const gait=bb67FootCycle(b);
 if(human){
  for(const k of [-1,1]){const f=gait[k===1?1:0];bb67Leg(a,k*.16,.77,f,.105,dark,boots,.25);local(a,k*.37,.83,.09-f.z*.30,.19,.59,.22,body)}
  local(a,0,.75,0,.61,.72,.36,body);local(a,0,1.43,.015,.42,.42,.41,head);
  local(a,0,1.81,-.015,.43,.09,.43,outfit?.appearance?.hair||'#423b32');
  if(b.cityRival){local(a,-.21,.82,.19,.076,.57,.028,b.id%2?'#e7edf1':'#2361a6');local(a,.21,.82,.19,.076,.57,.028,b.id%2?'#e7edf1':'#2361a6')}
  local(a,.25,1.09,.39,.14,.17,.72,'#3b454d');
 }else{
  for(const k of [-1,1]){const f=gait[k===1?1:0];bb67Leg(a,k*.24,.61,f,.145,'#718a9c',dark,.38);local(a,k*.62,.64,.06-f.z*.25,.26,.70,.32,body)}
  local(a,0,.58,0,.85,.77,.56,body);local(a,0,1.35,.03,.64,.64,.60,head);
  local(a,0,1.58,.34,.43,.10,.045,b.flash>0?'#fff1a6':'#ed7660');local(a,.59,.91,.40,.22,.21,.80,dark)
 }
}
const bb62Robot=robotModel;robotModel=function(b,...a){
 if(!bb62Camera||!b||!bb61Allowed(b))return bb62Robot(b,...a);
 const radius=(b.cityCombatVehicle?5:2.4)*(b.scale||1);
 if(!bb62Visible(b,radius))return;
 const ordinary=bb61Hostile(b)&&bb61Selected.has(b)&&!bb61Boss(b)&&!b.hunter&&!b.camouflage&&!b.cityCombatVehicle&&!b.fortGunner&&!b.prone&&!b.crouched&&!b.flipAngle&&!b.sideMotion?.roll&&!b.sideMotion?.t&&!b.treePlatformFall&&!b.canyonFall&&!b.taserT&&!b.captureT&&!b.detachedLeg&&!b.roofAir&&!b.routeAmbush&&!b.canopyGuard&&(b.poseHeight||1)>.96;
 const distance=dist(b,player),busy=bb61Selected.size>=3,threshold=busy?10:17;
 if(ordinary&&distance>threshold)return bb62SimpleEnemy(b);
 return bb62Robot(b,...a)
};
const bb62Car=cityCarVariant;cityCarVariant=function(a,col,detail){if(bb62Camera&&!bb62Visible(a,3.8))return;return bb62Car(a,col,bb62Camera&&dist(a,player)>13?false:detail)};
const bb62Bus=cityBus;cityBus=function(a,col,detail){if(bb62Camera&&!bb62Visible(a,5))return;return bb62Bus(a,col,bb62Camera&&dist(a,player)>14?false:detail)};
const bb62Lamp=cityLampMesh;cityLampMesh=function(a,...rest){if(bb62Camera&&!bb62Visible(a,4.2))return;return bb62Lamp(a,...rest)};
const bb62Human=humanModel;humanModel=function(p,outfit,walk,armed){
 // Pub patrons, guide NPCs and parachutists are culled conservatively when entirely behind the camera.
 if(bb62Camera&&p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&!bb62Visible(p,3.1*(p.scale||1)))return;
 return bb62Human(p,outfit,walk,armed)
};
const bb62Signals=cityTrafficSignals;cityTrafficSignals=function(...a){if(bb62Camera&&dist(player,CITY_ROUNDABOUT)>55)return;return bb62Signals(...a)};
// Use the existing spatial collision index for point impacts instead of scanning the entire map per shot.
const bb62SurfacePrior=surfaceAt;surfaceAt=function(p,d=null){
 if(!bb61On()||![CITY_MAP,JUNGLE_MAP,bbGresMap].includes(map)||!Number.isFinite(p.x)||!Number.isFinite(p.z))return bb62SurfacePrior(p,d);
 const candidates=cityPhysicsNear(p.x,p.z,.14);
 if(map===JUNGLE_MAP&&(morfiaMode()||tribeMode()))for(const b of candidates)if((b.bbDrum||b.bbMorfiaWall)&&!wallIsBroken(b)&&nearBlock(p,b,.075))return {zone:'wall',normal:d?mul(d,-1):V(0,0,1),surfaceKind:b[6],wallBlock:b};
 let best=.13,hit=null;
 for(const block of candidates){
  if(wallIsBroken(block))continue;const [x,z,w,h,l,y=0,kind,tree]=block;
  const min=V(x-w/2,y,z-l/2),max=V(x+w/2,y+h,z+l/2);
  if(p.x<min.x-.13||p.x>max.x+.13||p.z<min.z-.13||p.z>max.z+.13||p.y<min.y-.13||p.y>max.y+.13)continue;
  for(const key of ['x','y','z'])for(const side of [-1,1]){
   const face=side===1?max[key]:min[key],delta=Math.abs(p[key]-face);
   if(delta>=best||['x','y','z'].some(k=>k!==key&&(p[k]<min[k]-.06||p[k]>max[k]+.06)))continue;
   const normal=V(0,0,0);normal[key]=side;best=delta;
   hit={zone:key==='y'?(side===1?'platform':'ceiling'):'wall',normal,surfaceKind:kind||'wall',wallBlock:block,tree:kind==='tree'||kind==='branch'?tree:undefined}
  }
 }
 if(hit)return hit;
 if(p.y<.13)return {zone:'ground',normal:V(0,1,0)};
 if(Math.abs(Math.abs(p.x)-LIMIT)<.15)return {zone:'wall',normal:V(-Math.sign(p.x),0,0)};
 if(Math.abs(p.z-LIMIT)<.15||Math.abs(p.z-worldMinZ())<.15)return {zone:'wall',normal:V(0,0,-Math.sign(p.z))};
 return {zone:'air',normal:d?mul(d,-1):null};
};
// Limit cosmetic particles only. Damage, explosions, projectiles, and smoke grenades are unaffected.
const bb62Effects=updateEffects;updateEffects=function(dt){
 if(bb62Mobile()){const crowded=bb61Selected.size>=3;
  const cap=(list,n)=>{if(list.length>n)list.splice(0,list.length-n)};
  cap(particles,crowded?34:52);cap(debris,crowded?24:38);cap(tracers,crowded?24:36);cap(heliSmokePuffs,crowded?22:34);
 }
 return bb62Effects(dt)
};
// Capture only the active encounter for mobile replays rather than copying all dormant AI data.
const bb62Snapshot=replaySnapshot;replaySnapshot=function(...a){
 if(!bb62Mobile())return bb62Snapshot(...a);
 return bb61Filtered(()=>bb62Snapshot(...a),true,true)
};
// Preserve the current path when the combat AI has already spent its mobile path budget.
const bb62Path=cachedPathfind;cachedPathfind=function(b,goal,clearance=null){
 if(bb62Mobile()&&inFrameSimulation&&bb61Selected.has(b)&&bb48AIPaths>=2&&b.bb48RouteGoal&&dist(b.bb48RouteGoal,goal)<7){
  const route=b.path||b.cityPath; if(route?.length)return route.slice()
 }
 return bb62Path(b,goal,clearance)
};
// Direct link uses a separate guest save namespace (set by the account layer before engine startup).
const bb62GuestLink=new URL(location.pathname,location.origin);bb62GuestLink.searchParams.set('mission','wrexham');bb62GuestLink.searchParams.set('guest','1');
const bb62LinkStyle=document.createElement('style');bb62LinkStyle.textContent='#bb62-wrexham-link{display:block;color:#ffdf91;text-decoration:none;font-weight:800;border:1px solid #d6ad61;border-radius:9px;padding:8px 11px;margin:6px 0 10px;text-align:center;background:#213643;font-size:13px}#bb62-wrexham-link:hover,#bb62-wrexham-link:focus-visible{background:#38566a;color:#fff4d7}';document.head.append(bb62LinkStyle);
const bb62CityButton=document.querySelector('[data-map="'+CITY_MAP+'"]');if(bb62CityButton){
 const a=document.createElement('a');a.id='bb62-wrexham-link';a.href=bb62GuestLink.href;a.target='_blank';a.rel='noopener noreferrer';a.textContent='PLAY WREXHAM AS GUEST ↗';bb62CityButton.after(a)
}
function bb62Direct(){
 const q=new URLSearchParams(location.search),mission=q.get('mission');
 if(!['wrexham','gresford'].includes(mission)||q.has('room')||q.has('academy')||mode!=='menu')return;
 if(briefingState)briefingClose(false);
 if(mission==='gresford'){
  selectLocationGame(bbGresMap);if(map!==bbGresMap)return;
  if(briefingOpen('shared-gresford')){$('briefingTitle').textContent='Gresford campaign · '+(q.get('guest')==='1'?'Guest play':'Heritage Defence');$('briefingStart').textContent='▶ START GRESFORD CAMPAIGN'}
  return;
 }
 cityChoose();if(!cityContract()||map!==CITY_MAP)return;
 if(briefingOpen('shared-wrexham')){$('briefingTitle').textContent='Wrexham campaign · '+(q.get('guest')==='1'?'Guest play':'Derby District');$('briefingStart').textContent='▶ START WREXHAM CAMPAIGN'}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bb62Direct,{once:true});else bb62Direct();


/* V63: Gresford heritage placards during normal play and the village stroll. */
const bb63History=[
 {title:'Gresford · Gresffordd',anchors:[[-8,73],[-5,61],[3,80]],lines:['GRESFORD MEANS','GRASSY FORD IN','OLD ENGLISH'],fact:'The name is generally traced to the Old English words græs and ford, meaning grassy ford.'},
 {title:'Domesday Book',anchors:[[38,49],[34,66],[46,68]],lines:['GRESFORD APPEARS','AS GRETFORD IN','THE 1086 DOMESDAY'],fact:'Gresford was recorded as Gretford in the Domesday Book of 1086.'},
 {title:'Gresford’s ancient yews',anchors:[[-43,-19],[-30,-15],[-45,-18]],lines:['CHURCHYARD YEWS','DATED TO AROUND','AD 500'],fact:'The village was the site of an early Celtic church. Some churchyard yews have been dated to around AD 500.'},
 {title:'All Saints’ Church',anchors:[[-26,-28],[-28,-30],[-24,-25]],lines:['GRADE I CHURCH','MEDIEVAL GLASS &','FAMOUS BELLS'],fact:'All Saints’ has more surviving medieval stained glass than any other Welsh church. Its bells are one of the Seven Wonders of Wales.'},
 {title:'Roman finds',anchors:[[-54,-33],[-55,-42],[-52,-27]],lines:['ROMAN ALTAR FOUND','INSIDE THE CHURCH','IN 1908'],fact:'A Roman altar thought to depict Nemesis was discovered in the church in 1908. Roman coins from AD 150–300 have also been found locally.'},
 {title:'All Saints’ Primary School',anchors:[[-42,12],[-38,7],[-59,12]],lines:['THE VILLAGE SCHOOL','STILL USES PART OF','ITS 1874 BUILDING'],fact:'Part of the original 1874 school building is still used, built in memory of former Bishop of St Asaph Thomas Vowler Short.'},
 {title:'Historic village wells',anchors:[[33,48],[29,61],[5,32]],lines:['GRESFORD HAS TWO','HISTORIC WELLS','WITH LOCAL STORIES'],fact:'Parsonage Well has the carved initials A:E:M:N. All Saints’ Well, also called St Catherine’s Well, may have been a pilgrimage site.'},
 {title:'Gresford mining heritage',anchors:[[1,116],[1,92],[22,98]],lines:['REMEMBERING THE','266 MINERS LOST','22 SEPTEMBER 1934'],fact:'The Gresford Colliery disaster claimed 266 lives on 22 September 1934. The mine began producing coal in 1911 and closed in 1973.'},
 {title:'Gresford railway history',anchors:[[-55,-66],[-59,-69],[-72,-30]],lines:['GRESFORD HALT','CLOSED IN 1964','ON THE STEEP BANK'],fact:'The steep Gresford Bank sometimes required extra engines to assist trains. Gresford Halt closed in 1964.'},
 {title:'Gresford Athletic FC',anchors:[[-37,134],[-34,145],[-64,135]],lines:['GRESFORD ATHLETIC','FOUNDED IN 1946','CLAPPERS LANE'],fact:'Founded in 1946, Gresford Athletic won league titles in 1996, 2001 and 2015. The club returned to Clappers Lane in April 2026.'},
 {title:'Gresford Cricket Club',anchors:[[22,127],[25,137],[-15,119]],lines:['GRESFORD CRICKET','CLUB PLAYS AT','CLAPPERS LANE'],fact:'Gresford Cricket Club shares the Clappers Lane recreation area with the village football club.'},
 {title:'Pant-yr-Ochain heritage',anchors:[[62,158],[67,148],[50,176]],lines:['PANT-YR-OCHAIN','HOUSE BUILT IN','THE 1550S'],fact:'Edward Almer built the original Pant-yr-Ochain house in the 1550s. Sir Foster Cunliffe bought and enlarged it in 1785.'}
];
const bb63Source='https://en.wikipedia.org/wiki/Gresford',bb63ClubSource='https://en.wikipedia.org/wiki/Gresford_Athletic_F.C.';
function bb63GresGuidesActive(){return bbGresActive()&&!!bbGresRun&&!bbGresRun.tour&&!bbGresRun.roamPrompt&&!finishResult}
function bb63GroundSpot(h,used){
 for(const [x,z] of h.anchors){
  for(const [dx,dz] of [[0,0],[2,0],[-2,0],[0,2],[0,-2],[4,3],[-4,3],[3,-4],[-3,-4]]){
   const p=bb53OutdoorSpot(x+dx,z+dz,true);
   if(!p||used.some(a=>dist(a,p)<6))continue;
   // Avoid interiors, the football pitch, cricket oval, and the protected yew enclosure.
   const f=bbGresFootball,c=bbGresCricket,k=bbGresChurch;
   if(Math.abs(p.x-k.x)<k.w/2+.7&&Math.abs(p.z-k.z)<k.d/2+.7)continue;
   if(Math.abs(p.x-f.x)<f.w/2+.5&&Math.abs(p.z-f.z)<f.d/2+.5)continue;
   if(((p.x-c.x)/(c.rx+1))**2+((p.z-c.z)/(c.rz+1))**2<1)continue;
   if(dist(p,bbGresTree)<6.1)continue;
   return p
  }
 }
 return null
}
const bb63GuidesPrior=bb53Guides;bb53Guides=function(){
 if(!bbGresActive())return bb63GuidesPrior();
 if(!bb63GresGuidesActive())return [];
 const r=bbGresRun;
 if(!r.bb63Guides){const guides=[];for(const h of bb63History){const p=bb63GroundSpot(h,guides);if(p)guides.push({...h,...p,source:h.title==='Gresford Athletic FC'?bb63ClubSource:bb63Source,yaw:0,walk:0,scale:1,moving:false,name:'Josh Page · History Buff'})}r.bb63Guides=guides}
 return r.bb63Guides
};
const bb63Geometry=dynamicGeometry;dynamicGeometry=function(...a){
 const base=bb63Geometry(...a);if(!bb63GresGuidesActive()||!player)return base;
 const guides=bb53Guides().filter(g=>dist(player,g)<=46&&bb62Visible(g,3.2));if(!guides.length)return base;
 const previous=vertices;vertices=[];
 try{for(const g of guides)bb53DrawGuide(g);const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out}
 finally{vertices=previous}
};


/* V64 — original fictional Respect escort, course illustrations, and alternating jungle insertions. */
function bb64ValuesArt(i,p){
 const el=document.createElement('canvas');el.className='bb58-diagram';el.width=1000;el.height=330;el.style.cssText='width:100%;max-height:165px;object-fit:contain;border-radius:12px;margin:6px 0';el.setAttribute('role','img');el.setAttribute('aria-label',p[0]+': '+p[1]);
 const g=el.getContext('2d');if(!g)return null;g.scale(2,2);
 const bg=g.createLinearGradient(0,0,500,165);bg.addColorStop(0,'#163a42');bg.addColorStop(1,'#0e222c');g.fillStyle=bg;g.fillRect(0,0,500,165);
 const labels=[['EQUAL VOICES','Your choice · my choice'],['ASK FIRST','Respect a no'],['PERSONAL SPACE','Let each person choose'],['ASK FOR HELP','Feelings are normal'],['MAKE IT RIGHT','Apologise · change'],['STAY CALM','Pause · listen'],['OWN GOALS','Support each other'],['THINK CRITICALLY','Check the message'],['REAL STRENGTH','Kindness · courage'],['KEEP LEARNING','Actions matter']];
 const colors=['#6bd9c8','#e2ad73','#8fc7f2','#e7a2a7','#bf9af2'];
 function rr(x,y,w,h,r,col){g.fillStyle=col;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()}
 function txt(s,x,y,size,col){g.fillStyle=col;g.font='700 '+size+'px system-ui';g.textAlign='center';g.fillText(s,x,y)}
 function person(x,skin,shirt,hair){rr(x-25,76,50,54,10,shirt);rr(x-11,63,22,18,4,skin);rr(x-20,38,40,35,8,skin);rr(x-21,34,42,12,5,hair);rr(x-11,51,4,5,2,'#27313a');rr(x+7,51,4,5,2,'#27313a');rr(x-5,63,10,2,1,'#744f43');rr(x-33,84,9,31,4,skin);rr(x+24,84,9,31,4,skin)}
 person(92,'#ca946d',colors[i%5],'#38322f');person(408,'#9e6f51',colors[(i+2)%5],'#202c36');
 rr(147,36,206,76,14,'#e8f1e6');txt(['=','?','↔','♥','✓','Ⅱ','★','?','✦','↗'][i],250,70,32,'#19736e');txt(labels[i][0],250,96,14,'#17383c');
 txt(labels[i][1],250,145,15,'#dceae3');return el;
}
const bb64LateOutfit={color:'#18191c',secondary:'#673a2c',body:{fashion:4,build:1,hairChoice:8,beard:4,beardColor:1,footwear:4,tattoo:1},appearance:{skinColor:'#c18d70',hair:'#242129',hairStyle:0,eyeStyle:2},stripes:0};
function bb64LateModel(p){
 humanModel(p,bb64LateOutfit,p.walk||0,false);
 // Original block-built cigar, with a small ember; no external skin texture.
 local(p,.10,1.52,.29,.058,.062,.23,'#794b30');local(p,.10,1.525,.41,.060,.062,.035,'#b88e50');local(p,.10,1.525,.43,.047,.048,.019,'#d97b38');
}
const bb64Outfit=enemySoldierOutfit;enemySoldierOutfit=function(b){
 if(!b?.bb64Goon)return bb64Outfit(b);
 const i=b.bb64Goon-1;return {color:['#eff1eb','#28588a','#16191e'][i%3],secondary:['#353a43','#544537','#2c3034'][i%3],body:{fashion:4,build:i%2?1:0,hairChoice:[8,1,3,6,2][i%5],beard:[4,0,3,5,1][i%5],beardColor:i%3?1:2,footwear:2},appearance:{skinColor:['#bd8e70','#d5aa84','#a47759'][i%3],hair:['#2e2623','#75533a','#302b28'][i%3],eyeStyle:2},weapon:'#303a42',weaponKind:b.enemyWeapon};
};
function bb64PrisonInit(j){
 const x=j.mansion.x,z=j.mansion.z+200;j.prison={x,z,y:0};j.parts=[];j.ambush=[];j.guardSerial=0;
 const inside=(xx,zz)=>Math.abs(xx-x)<35&&Math.abs(zz-z)<34;
 const moved=(o,k,n)=>{bb52Moved.push([o,k,o[k]]);o[k]=n};
 for(const t of jungleTrees)if(inside(t.x,t.z)){const i=t.index,shift=-700-t.z-(i||0)*.025;moved(t,'z',t.z+shift);const perch=junglePerches[i];if(perch)moved(perch,'z',perch.z+shift);for(const b of arenas[JUNGLE_MAP].blocks)if(b[7]===i&&['tree','branch'].includes(b[6]))moved(b,1,b[1]+shift)}
 for(const b of jungleShrubs)if(inside(b[0],b[1]))moved(b,1,-720-b[1]*.015);
 const part=(dx,y,dz,w,h,d,col,solid=false)=>bb52Part(j,'prison',x+dx,y,z+dz,w,h,d,col,solid);
 const stone='#777f80',dark='#39464c',trim='#a8b2aa',water='#236a7b';
 part(0,.012,0,50,.03,44,'#9d9f93');
 // Broad water moat and bank barriers, leaving the north bridge open.
 part(-28,.049,0,7,.05,58,water);part(28,.049,0,7,.05,58,water);part(0,.049,26,49,.05,7,water);
 for(const k of [-1,1]){part(k*15.5,.049,-26,18,.05,7,water);part(k*31.5,0,0,.24,2,58,dark,true);part(k*17.5,0,-29.5,28,.18,.40,trim);part(k*17.5,.18,-29.5,28,1.3,.20,dark,true)}
 part(0,0,29.5,63,1.5,.20,dark,true);
 part(0,.025,-26,9,.12,13,'#66747a');for(const k of [-1,1]){part(k*4.25,.14,-26,.18,1.1,13,dark,true);for(let q=-31;q<=-21;q+=2)part(k*4.25,.14,q,.24,1.2,.24,trim)}
 for(const k of [-1,1]){part(k*24,0,0,1.4,9,44,stone,true);part(k*24,9,0,2,.55,45,trim);part(k*15,0,-21,18,9,1.5,stone,true)}
 part(0,0,21,49,9,1.5,stone,true);part(0,9,21,50,.55,2,trim);
 // Two open steel door leaves, leaving the entrance and bridge traversable.
 part(0,6.5,-21,12,2.8,2,stone,true);for(const k of [-1,1]){part(k*6.4,0,-21,1.2,6.7,2.2,trim,true);part(k*5.8,0,-18.2,.37,6.2,5.3,dark,true);for(let n=0;n<5;n++)part(k*5.57,.9+n*1.05,-18.2,.13,.16,5.15,'#87999d')}
 for(const dx of [-21,21])for(const dz of [-18,18]){part(dx,0,dz,6,12,6,stone,true);part(dx,12,dz,7,.5,7,trim);part(dx,12.5,dz,6.8,1,6.8,dark);part(dx,10.4,dz-3.06,2.5,.9,.15,'#243b45');part(dx,10.4,dz+3.06,2.5,.9,.15,'#243b45')}
 // Inner cell blocks and clear central walkway.
 for(const k of [-1,1]){part(k*15,0,6,13,5.5,21,'#87928d',true);part(k*15,5.5,6,14,.4,22,dark);for(let n=-2;n<=2;n++){part(k*8.42,2.3,6+n*3.5,.10,1.8,2.1,'#253a45');for(let b=-1;b<=1;b++)part(k*8.34,2.3,6+n*3.5+b*.53,.1,1.8,.07,trim)}}
 part(0,0,14,8,3,.6,dark,true);part(0,.02,4,8,.045,14,'#b8b9ad');
 j.rendezvous=bb68RoutePoint(x,j.mansion.z+38,'CLEAR MANSION GOONS');
 j.road=bb68RoutePoint(x,j.mansion.z+104,'ESCORT ROUTE · CLEAR AMBUSH');
 j.approach=bb47Exact({x,z:z-34,y:0},'PRISON BRIDGE · CLEAR GOONS');
 j.exit=bb47Exact({x,z:z+2,y:0},'PRISON · SECURE HANDOVER');navCache.clear();buildMap(true)
}
const bb64Land=jungleLandscape;jungleLandscape=function(...a){const ret=bb64Land(...a);if(mode==='play'&&jobRun?.kind==='bbvalues'&&jobRun.prison){const j=jobRun;for(const p of j.parts)box(p.x,p.y,p.z,p.w,p.h,p.d,p.col);bbGriffinSign(j.prison.x,7.2,j.prison.z-22.1,'SECURE PRISON',1)}return ret};
function bb64Goons(j,p,count){
 const out=[];for(let i=0;i<count;i++){
  const side=i%2?-1:1,q=bb44FindFoot(p.x+side*(5+i*2),p.z+(i<2?4:-4),0,0,18);
  if(!q)continue;const id=6400+j.guardSerial++,b=makeBot(id),hp=Math.round(105*diffSpec().hp);
  Object.assign(b,q,{bb64Goon:1+j.guardSerial,humanEnemy:true,hunter:false,boss:false,objectiveBoss:false,name:'LATE · GOON',scale:1,hp,maxHp:hp,enemyWeapon:i%2?'sidearm':'rifle',safePose:{...q},cooldown:2+i*.4,yaw:Math.atan2(player.x-q.x,player.z-q.z)});bots.push(b);j.guards.push(b);out.push(b)
 }return out
}
function bb64Vehicle(j,p,air=false){
 const q=air?{x:p.x+18,z:p.z-12,y:14}:patrolSpawn(p.x+15,p.z+5);if(!q)return null;
 const v={...q,y:air?14:0,id:6490+j.guardSerial++,name:air?'GOON ATTACK HELICOPTER':'GOON ARMOURED JEEP',type:air?'helicopter':'jeep',patrol:true,yaw:0,gunYaw:0,w:air?3.2:2.4,d:air?6.4:4.4,h:air?2.75:2.55,color:'#49545b',maxHp:air?30:230,hp:air?30:230,hits:0,cooldown:3.8,flash:0,phase:1.7,route:[],nav:0,goal:null,stuck:0,damageFlash:0,smokeClock:0,failT:0,pilotEjected:false,crash:null};junglePatrols.push(v);return v
}
function bb64RespectStage(j,s){
 j.step=s;j.ambush=[];j.stageSpawn=false;
 const target=s===2?j.rendezvous:s===3?j.road:s===4?j.approach:j.exit;
 const notice=['','', 'COURSE PASSED · ANDREW LATE REJECTS ITS LESSONS · ESCORT TO PRISON','MANSION SECURED · ESCORT THROUGH THE JUNGLE','ROUTE SECURED · FIGHT THE PRISON GOONS','PRISON SECURED · CROSS THE BRIDGE AND HAND HIM OVER'][s];
 bb47Set(j,target,notice);
 if(s===2){j.stageSpawn=true;j.ambush=bb64Goons(j,target,3)}
}
function bb64RespectTick(j){
 const t=j.target,d=dist(player,t);
 if(j.step<5&&!j.stageSpawn&&d<43){j.stageSpawn=true;j.ambush=bb64Goons(j,t,j.step===4?4:3);if(j.step===3)bb64Vehicle(j,t);if(j.step===4){bb64Vehicle(j,t);bb64Vehicle(j,t,true)}}
 if(j.step<5){if(!j.stageSpawn||j.ambush.some(b=>b.hp>0)||d>6||dist(j.person,t)>15)return false;bb47Collect(j,t);bb64RespectStage(j,j.step+1);return false}
 if(bb47Reach(t)&&dist(j.person,t)<7){bb47Collect(j,t);finishMission(true,'OPERATION RESPECT · PRISON HANDOVER COMPLETE');return true}return false
}
const bb64Objective=objectiveTarget;objectiveTarget=function(...a){
 const j=jobRun;if(bb47Active()&&j.kind==='bbvalues'&&!finishResult&&j.step>=2&&j.step<5&&j.stageSpawn){const live=j.ambush.filter(b=>b.hp>0).sort((a,b)=>dist(player,a)-dist(player,b));if(live.length&&dist(player,j.target)<60)return {p:live[0],name:'GOONS · '+live.length+' LEFT'}}
 const target=bb64Objective(...a);
 // Random deployments can be on the opposite side of the canyon; route to the existing crossing.
 if(bb47Active()&&target?.p&&player&&j.kind!=='bbpuppies'&&((player.z>CANYON.south+1&&target.p.z<CANYON.north)||(player.z<CANYON.north-1&&target.p.z>CANYON.south))){const north=target.p.z<CANYON.north;const approach=north?CANYON.south+CANYON.ramp:CANYON.north-CANYON.ramp,far=north?CANYON.north-CANYON.ramp:CANYON.south+CANYON.ramp,aligned=Math.abs(player.x-CANYON.x)<3.0;return {p:{x:CANYON.x,z:aligned?far:approach,y:0},name:'CROSS LOG BRIDGE'}}
 return target
};
// First-aid multiple-choice questions also advance automatically; physical practice remains manual.
const bb64FirstAid=firstAidAnswer;firstAidAnswer=function(i){const m=firstAidModal,q=firstAidStep();const good=m&&q?.options&&!m.ready&&i===q.answer;const result=bb64FirstAid(i);if(good&&m.ready)setTimeout(()=>{if(firstAidModal===m&&firstAidStep()===q&&m.ready)firstAidContinue()},850);return result};
const bb64Start=start;
function bb64Deployment(zip,origin){
 const home=bb44FootPoint(INSERT_DROP.x,INSERT_DROP.z,0)||safeGround(INSERT_DROP.x,INSERT_DROP.z);
 if(!zip){Object.assign(player,home,{yaw:Math.PI,vy:0,inv:Math.max(player.inv||0,7)});announce('FRIENDLY HQ · HELIPAD LANDING');return}
 let goal=null;for(let n=0;n<24&&!goal;n++){const a=Math.random()*Math.PI*2,r=12+Math.random()*28;const x=origin.x+Math.cos(a)*r,z=origin.z+Math.sin(a)*r;if(z>CANYON.north-8&&z<CANYON.south+7||z>LIMIT-4||z<worldMinZ()+4)continue;goal=bb44FootPoint(x,z,0)}
 if(!goal)goal=home;const from={x:goal.x+2,z:goal.z+5,y:goal.y+12};playerChute={bb64Zip:true,origin:from,goal,t:0,duration:3.2};Object.assign(player,from,{yaw:Math.PI,vy:0,inv:Math.max(player.inv||0,8)});announce('ZIPLINE INSERTION · HOLD ON')
}
start=function(...a){const was=mode,ret=bb64Start(...a);if(was!=='play'&&mode==='play'&&map===JUNGLE_MAP&&match==='contract'&&player){const origin={x:player.x,z:player.z};bb64Deployment(Math.random()<.5,origin);if(playerChute&&Math.random()<.55){delete playerChute.bb64Zip;playerChute.origin.y=playerChute.goal.y+28;playerChute.duration=5;player.y=playerChute.origin.y;announce('PARACHUTE INSERTION · PREPARE TO LAND')}refreshMissionGuide();updateHUD()}return ret};
const bb64Insertion=beginInsertion;beginInsertion=function(...a){const result=bb64Insertion(...a);if(map===JUNGLE_MAP&&insertionActive()&&Math.random()<.5){const origin={x:48,z:92};finishInsertion();bb64Deployment(true,origin);if(playerChute&&Math.random()<.55){delete playerChute.bb64Zip;playerChute.origin.y=playerChute.goal.y+28;playerChute.duration=5;player.y=playerChute.origin.y;announce('PARACHUTE INSERTION · PREPARE TO LAND')}}return result};
const bb64Chute=tickPlayerChute;tickPlayerChute=function(dt){const q=playerChute;if(!q?.bb64Zip)return bb64Chute(dt);q.t+=dt;const u=clamp(q.t/q.duration,0,1);Object.assign(player,{x:q.origin.x+(q.goal.x-q.origin.x)*u,z:q.origin.z+(q.goal.z-q.origin.z)*u,y:q.origin.y+(q.goal.y-q.origin.y)*u,vy:0});if(u>=1){bb44RestoreFoot(q.goal,'',4);announce('ZIPLINE LANDING COMPLETE · ON FOOT')}return true};
const bb64Geo=dynamicGeometry;dynamicGeometry=function(...a){const base=bb64Geo(...a),q=playerChute;if(!q?.bb64Zip)return base;const old=vertices;vertices=[];try{roundSegment(V(q.origin.x,q.origin.y+3,q.origin.z),V(q.goal.x,q.goal.y+1.4,q.goal.z),.035,.035,'#b7c3bf',6);const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out}finally{vertices=old}};


/* V66 — stable Gresford entrance guidance and shared campaign-stage notices. */
const bb66Style=document.createElement('style');
bb66Style.textContent=`
@media(min-width:768px) and (min-height:481px) and (pointer:fine){
 html:not(.mobile-fps-layout) #hud.single-wayfinder #objectiveNavArrow{width:80.5px!important;height:80.5px!important;min-width:80.5px!important;min-height:80.5px!important}
 html:not(.mobile-fps-layout) #hud.single-wayfinder #objectiveNavName{font-size:28.75px!important}
 html:not(.mobile-fps-layout) #hud.single-wayfinder #objectiveNav.nav-boost #objectiveNavArrow{width:98.9px!important;height:98.9px!important;min-width:98.9px!important;min-height:98.9px!important}
 html:not(.mobile-fps-layout) #hud.single-wayfinder #objectiveNav.nav-boost #objectiveNavName{font-size:34.5px!important}
 html:not(.mobile-fps-layout) #hud.single-wayfinder #objectiveNav:not([hidden]){min-height:101px!important}
}
`;document.head.append(bb66Style);
function bb66Entrance(r,p){
 const g=bbGresYard;
 // Keep one gate selected until the player has passed its railing. No nearest-gate oscillation.
 if(!r.bb66Gate)r.bb66Gate=p.z<g.B-1?'north':p.z>=g.F-2||p.x<g.R-2?'front':'side';
 const goal=r.bb66Gate==='north'?{x:g.north,z:g.B+1.55,y:0}:r.bb66Gate==='front'?{x:g.front,z:g.F-1.55,y:0}:{x:g.R-1.55,z:g.side,y:0};
 const name=r.bb66Gate==='north'?'CHURCHYARD LARGE GATE':r.bb66Gate==='front'?'CHURCHYARD FRONT GATE':'CHURCHYARD SMALL GATE';
 let q=r.bb66Route;
 // Calculate the route only when needed, never on every rendered frame.
 const recheck=q&&matchElapsed>=q.nextCheck;
 const obstructed=recheck&&!bbJoshClearPath(p,q.points[q.i]||goal,.38);
 if(!q||q.gate!==r.bb66Gate||(recheck&&(dist(p,q.from)>12||obstructed))){
  let points=[];
  if(!bbJoshClearPath(p,goal,.38)){try{points=cachedPathfind(p,goal,{r:.38,h:1.82})||[]}catch{}}
  q=r.bb66Route={gate:r.bb66Gate,from:{x:p.x,z:p.z},nextCheck:matchElapsed+2,points:points.map(a=>({x:a.x,z:a.z,y:0})),i:0};
 }
 if(recheck)q.nextCheck=matchElapsed+2;
 while(q.i<q.points.length&&dist(p,q.points[q.i])<1.35)q.i++;
 // The last segment must guide through the actual opening, not stop at the outside edge.
 if(q.i>=q.points.length)return{p:goal,name};
 return{p:q.points[q.i],name};
}
const bb66ObjectivePrior=objectiveTarget;
objectiveTarget=function(...a){
 if(!bbGresActive()||!bbGresRun||!player||finishResult)return bb66ObjectivePrior(...a);
 const r=bbGresRun;
 if(r.tour||r.roaming||r.roamPrompt||r.mayor)return bb66ObjectivePrior(...a);
 if(!r.restored&&!r.praying){
  const g=bbGresYard,inside=player.x>g.L+.65&&player.x<g.R-.65&&player.z>g.B+.65&&player.z<g.F-.65;
  if(!inside)return bb66Entrance(r,player);
  r.bb66Gate=null;r.bb66Route=null;
  // Start with the yew, even if the church door happens to be closer.
  return{p:bbGresTree,name:'PROTECT THE ANCIENT YEW'};
 }
 return bb66ObjectivePrior(...a)
};
function bb66Stage(r){
 if(r.mayor?.delivered)return ['complete','MAYOR SAFE AT THE ALTAR','Mission complete. Josh can offer the optional church history tour.'];
 if(r.mayor?.released)return ['escort','MAYOR RESCUED','Escort the mayor to the church bells beside the altar.'];
 if(r.mayor)return r.mayor.guards.some(b=>b.hp>0)?['mayor','NEXT OBJECTIVE · RESCUE THE MAYOR','Follow This Way to the cricket club changing rooms. Defeat the guards.']:['untie','GUARDS CLEARED','Approach the mayor and untie him.'];
 if(!r.restored)return ['yew','FIRST OBJECTIVE · PROTECT THE YEW','Follow This Way through the churchyard gate and stop the loggers.'];
 const guards=bots.some(b=>b.gresKind==='church'&&b.hp>0);
 if(!r.collected)return guards?['bells','YEW RESTORED · RECOVER THE BELLS','Enter the church, defeat the bosses and recover the bells.']:['bells-clear','CHURCH GUARDS CLEARED','Recover the bells beside the altar.'];
 if(guards)return ['bosses','BELLS RECOVERED','Defeat the remaining church bosses.'];
 return ['cricket','CHURCH SECURED','Next objective: rescue the mayor at the cricket club.'];
}
const bb66UpdatePrior=updateMission;
updateMission=function(dt){
 const out=bb66UpdatePrior(dt),r=bbGresRun;
 if(!bbGresActive()||!r||r.tour||r.roaming||r.roamPrompt||finishResult||paused||r.praying||!modal.hidden)return out;
 const [key,title,detail]=bb66Stage(r);if(r.bb66Stage!==key){r.bb66Stage=key;showOrderNotice(title,detail)}
 return out;
};


/* V66 — complete first-person parachute/zipline body rig. */
const bb66FP=firstPersonGeometry;
firstPersonGeometry=function(...a){
 if(!playerChute||mode!=='play')return bb66FP(...a);
 const old=vertices;vertices=[];
 try{
  const sleeve=uniformColor(),skin=accountLayer?.appearance()?.skinColor||'#c89a76',strap='#424b45',edge='#76826e';
  // Connected shoulders and chest sit at the bottom of the view, not suspended hand blocks.
  box(0,-.98,.80,.91,.42,.48,sleeve);box(0,-.86,1.025,.75,.29,.11,'#485a4d');
  box(0,-.83,1.09,.68,.075,.045,strap);box(0,-.79,1.12,.18,.14,.055,'#7e8c84');
  for(const k of [-1,1]){
   const shoulder=V(k*.37,-.70,.76),elbow=V(k*.54,-.52,.91),wrist=V(k*.45,-.28,1.06);
   roundSegment(shoulder,elbow,.16,.135,sleeve,8);
   roundSegment(elbow,wrist,.135,.097,sleeve,8);
   roundSegment(V(k*.47,-.35,1.00),wrist,.106,.09,skin,8);
   box(k*.44,-.31,1.05,.19,.23,.24,skin);
   box(k*.44,-.19,1.16,.18,.085,.09,'#aa805e');
   box(k*.47,-.16,.91,.039,.82,.045,'#b7b091',k*.21);
   box(k*.29,-.94,1.07,.115,.39,.07,strap,k*.13);
   box(k*.29,-.72,1.12,.13,.08,.06,edge);
  }
  return new Float32Array(vertices)
 }finally{vertices=old}
};


/* V67 — distance-based gait, breached-home reactions, and Operation Respect escort. */
function bb67Point(a,x,y,z){const s=a.scale||1,cy=Math.cos(a.yaw||0),sy=Math.sin(a.yaw||0);return V(a.x+(x*cy+z*sy)*s,(a.y||0)+y*s,a.z+(-x*sy+z*cy)*s)}
function bb67Limb(a,x,y,z,X,Y,Z,r,R,col){const s=a.scale||1;roundSegment(bb67Point(a,x,y,z),bb67Point(a,X,Y,Z),r*s,R*s,col,4)}
const bb67Gait=new WeakMap();
function bb67FootCycle(b){
 let s=bb67Gait.get(b);const t=matchElapsed;
 if(!s||t<s.t||t-s.t>.8){s={x:b.x,z:b.z,t,phase:0,weight:0};bb67Gait.set(b,s)}
 const dt=t-s.t;
 if(dt>0){const d=Math.hypot(b.x-s.x,b.z-s.z),v=d<3?d/dt:0;s.phase=(s.phase+(d<3?d/1.05:0))%1;s.weight+=(Math.min(1,v/.9)-s.weight)*Math.min(1,dt*13);Object.assign(s,{x:b.x,z:b.z,t})}
 return [0,.5].map(off=>{const p=(s.phase+off)%1,stance=p<.58,u=stance?p/.58:(p-.58)/.42,w=s.weight;return {z:(stance?.25-.50*u:-.25+.50*u)*w,lift:stance?0:.16*Math.sin(Math.PI*u)*w,knee:stance?.035:.13*Math.sin(Math.PI*u)*w}})
}
function bb67Leg(a,x,h,f,r,col,boots,w){const ky=(h+f.lift+.1)*.5,kz=f.z*.48+f.knee;bb67Limb(a,x,h,0,x,ky,kz,r,r*.86,col);bb67Limb(a,x,ky,kz,x,f.lift+.11,f.z,r*.86,r*.76,col);local(a,x,f.lift,f.z+.06,w,.13,w*1.45,boots)}
window.bb109RobotRenderAPI={allowed:bb61Allowed,gait:bb67FootCycle,leg:bb67Leg};
const bb67Side=sidePoseFor;sidePoseFor=function(b){const existing=bb67Side(b);if(existing)return existing;if(mode!=='play'||!b||b.humanEnemy||b.operator||b.escort||b.hunter||b.boss||b.objectiveBoss||b.cityCombatVehicle||b.prone||b.posture||b.flipAngle||b.rollT||b.detachedLeg||(b.poseHeight||1)<.98||!bots.includes(b))return null;const cycle=bb67FootCycle(b),s=bb67Gait.get(b);if(!s||s.weight<.03)return null;const feet=cycle.map((f,i)=>{const p=bb67Point(b,i?.24:-.24,0,f.z);return{x:p.x,z:p.z,lift:f.lift*(b.scale||1)}});return {side:true,weight:1,feet,drop:.015*s.weight,bob:0,sway:0,pelvisYaw:0,shoulderYaw:0,tilt:0,forwardLean:0,limbs:[-1,1].map(side=>({side,arm:0,elbow:1.4,ankle:0}))}};
const bb67WalkKey=walkActorKey;walkActorKey=function(p){return bb67WalkKey(p)||(p===player?'player':p.id!=null?'actor:'+p.id:p.name?'named:'+p.name:null)};
function bb67Resident(a,outfit,angry){
 if(!angry)return humanModel(a,outfit,0,false);
 const p={...a,yaw:Math.atan2(player.x-a.x,player.z-a.z),gaitPose:null,poseHeight:1},c=outfit.color,skin=outfit.appearance?.skinColor||'#d2ae8e',hair=outfit.appearance?.hair||'#423b32',t=matchElapsed*5+(a.phase||a.x*.7),mouth=.045+.085*(.5+.5*Math.sin(t*1.7));
 for(const k of [-1,1]){local(p,k*.15,.12,0,.25,.66,.25,outfit.secondary||'#485058');local(p,k*.15,0,.06,.26,.14,.38,'#283138');
  const u=Math.sin(t+k*1.1),ex=k*(.45+.10*u),ey=1.06+.17*u,hx=k*(.61+.12*Math.sin(t*.72+k)),hy=1.39+.26*u;
  bb67Limb(p,k*.30,1.34,0,ex,ey,.13,.105,.095,c);bb67Limb(p,ex,ey,.13,hx,hy,.23,.085,.078,skin);local(p,hx,hy-.06,.23,.15,.14,.14,skin)
 }
 local(p,0,.75,0,.58,.65,.36,c);local(p,0,1.37,0,.40,.42,.38,skin);local(p,0,1.74,-.025,.42,.10,.40,hair);local(p,0,1.44,-.17,.41,.29,.08,hair);
 for(const k of [-1,1]){local(p,k*.095,1.59,.196,.095,.045,.024,'#eee8df');local(p,k*.095,1.59,.211,.037,.037,.012,'#302a26');for(let n=0;n<4;n++)local(p,k*(.05+n*.03),1.655+n*.013,.213,.036,.026,.026,hair)}
 local(p,0,1.48,.201,.15,mouth,.026,'#482522');local(p,0,1.48+mouth*.6,.218,.115,.018,.012,'#e9d7c5')
}
function bb67CityBroken(a){return !!a.shell?.some(p=>{const b=wallShellBlocks.get(p);return b&&wallIsBroken(b)})}
const bb67CityHome=cityHomeGeometry;
cityHomeGeometry=function(...args){
 bb67CityHome(...args);if(map!==CITY_MAP||!wallDamage.size)return;
 for(const a of cityHouseLots){if(dist(a,player)>26||!bb67CityBroken(a))continue;
  // The original city renderer draws door-exposed residents; its calls are replaced below.
  if(dist(a,player)<10&&a.panels?.some(p=>p.panel==='door'&&p.destroyed))continue;
  for(let n=0;n<a.residentCount;n++){const p=cityLotPoint(a,(n-.5)*1.13,-a.d*.20);bb67Resident({...p,y:0,yaw:a.yaw,scale:.94,phase:n+a.seed%19},{color:n?'#738a7e':'#7f688d',appearance:{skinColor:['#c58d68','#ac775c','#e3b99a'][a.seed%3],hair:'#594538'}},true)}
 }
};
const bb67Human=humanModel;humanModel=function(p,o,...args){
 if(mode==='play'&&map===CITY_MAP&&wallDamage.size&&(o.color==='#738a7e'||o.color==='#7f688d')&&p.id==null&&cityHouseLots.some(a=>Math.abs(a.x-p.x)<a.w/2+1&&Math.abs(a.z-p.z)<a.d/2+1&&bb67CityBroken(a)))return bb67Resident(p,o,true);
 return bb67Human(p,o,...args)
};
const bb67Respect=()=>bb47Active()&&jobRun.kind==='bbvalues';
const bb67RespectSelected=()=>bb47Selected()&&jobSelected.kind==='bbvalues';
const bb67Deploy=operatorCanDeploy;operatorCanDeploy=function(...a){return bb67RespectSelected()||bb67Deploy(...a)};
const bb67Wages=operatorWages;operatorWages=function(...a){return bb67RespectSelected()||bb67Respect()?0:bb67Wages(...a)};
const bb67OpStart=operatorStart;operatorStart=function(...a){
 if(!bb67Respect()&&!bb67RespectSelected())return bb67OpStart(...a);
 academySquad=[];squadOrder='follow';squadAnchor=null;squadPace=0;squadLastPlayer={x:player.x,z:player.z};
 for(const [i,id] of ['stone','reed'].entries()){const sp=operatorSpec(id);let o=operatorSpawn(sp,i,2);if(!o){const q=bb44FindFoot(player.x+(i?2:-2),player.z+2,player.y||0,0,20)||{x:player.x,z:player.z,y:player.y};const kit=cleanOperatorKit(null);o={...q,id:800+i,operator:id,kit,ally:true,escort:true,scale:1,yaw:player.yaw,name:sp.name,hp:sp.hp,maxHp:sp.hp,walk:0,cooldown:1,navT:0,path:[],safePose:{...q},gunFlash:0,coverCD:0,healCD:8,withdrawn:false,vy:0,level:1,dispatch:null,rollT:0,rollCD:2,stuckT:0,expression:'calm',specialUses:operatorMissionUses(kit),specialReady:0,specialBoostUntil:0,specialShield:0}}Object.assign(o,{kit:cleanOperatorKit(null),storyLoan:true,vehicleMounted:false,bb67Role:i?'pull':'lead'});academySquad.push(o)}
 bb67Lead()
};
function bb67Lead(){const a=academySquad.find(o=>o.bb67Role==='lead');if(a){squadNamedLead=a.id;operatorSelected=a.id;squadFormation='ahead';squadOrder='follow';squadLeadCache=null}}
const bb67Ask=squadAskNext;squadAskNext=function(...a){if(bb67Respect()){bb67Lead();return false}return bb67Ask(...a)};
const bb67Start=start;start=function(...a){const was=mode,r=bb67Start(...a);if(was!=='play'&&mode==='play'){walkActorState.clear();walkLabEnabled=true}if(was!=='play'&&bb67Respect()){const p=playerChute?.goal||player;for(const [i,o] of academySquad.entries()){if(!o.bb67Role)continue;const q=bb44FindFoot(p.x+(i?2:-2),p.z+2,p.y||0,0,12);if(q)Object.assign(o,q,{safePose:{...q},path:[],goal:null,navT:0})}bb67Lead()}return r};
const bb67OpUpdate=updateOperator;updateOperator=function(a,i,dt){
 if(bb67Respect()&&a.bb67Role){if(a.hp<=0||a.withdrawn){a.hp=Math.max(1,a.maxHp);a.withdrawn=false}
  if(jobRun.step>=2&&a.bb67Role==='pull'){a.gunFlash=0;return}
  if(a.bb67Role==='lead'&&(squadOrder!=='follow'||squadFormation!=='ahead'))bb67Lead()
 }
 return bb67OpUpdate(a,i,dt)
};
function bb67CartFollow(j,dt){
 if(!j.person||capturedAirborne()||playerChute)return;
 const a=j.person,q={x:player.x,z:player.z,y:player.y||0},last=j.trail.at(-1);
 if(!last||dist(last,q)>.34||Math.abs(last.y-q.y)>.24){j.trail.push(q);if(j.trail.length>400)j.trail.shift()}
 // Keep the puller ten metres behind along the actual breadcrumb trail, with the cage another 1.65m behind.
 const handover=j.step===5&&dist(player,j.exit)<5,lag=handover?2.3:11.65;
 let total=0,prev=a;for(const p of j.trail){total+=Math.hypot(p.x-prev.x,p.z-prev.z);prev=p}total+=dist(prev,q);
 let budget=Math.min(Math.max(0,total-lag),dt*Math.min(20,7+Math.max(0,total-lag)*1.25)),moved=0;
 while(budget>.001&&j.trail.length){
  const p=j.trail[0],d=dist(a,p);
  if(d<.045&&Math.abs(a.y-p.y)<.18){if(j.trail.length>1){j.trail.shift();continue}break}
  const k=Math.min(1,budget/Math.max(.001,d)),yaw=d>.015?Math.atan2(p.x-a.x,p.z-a.z):a.yaw;
  if(Number.isFinite(yaw))a.yaw=yaw;
  a.x+=(p.x-a.x)*k;a.z+=(p.z-a.z)*k;a.y+=(p.y-a.y)*Math.min(1,Math.max(k,dt*7));
  const step=Math.min(d,budget);moved+=step;budget-=step;if(k>=.999&&j.trail.length>1)j.trail.shift();else break
 }
 a.moving=moved>.002;a.walk=a.moving?(a.walk||0)+moved*5:0;
 const o=academySquad.find(b=>b.bb67Role==='pull');if(o){const yaw=a.yaw||0;Object.assign(o,{x:a.x+Math.sin(yaw)*1.65,z:a.z+Math.cos(yaw)*1.65,y:a.y,yaw,moving:a.moving,walk:a.walk,gunFlash:0,vehicleMounted:false})}
 bb67AirTick(j,dt)
}
function bb67CartModel(j){const a=j.person,c='#4d575c',r='#9ba7a9';
 local(a,0,.14,0,1.44,.16,1.78,c);local(a,0,.30,0,1.36,.11,1.7,r);
 for(const k of [-1,1]){for(const z of [-.64,.64]){local(a,k*.75,.02,z,.19,.38,.40,'#22292c');local(a,k*.86,.105,z,.05,.19,.20,r)}
  for(let z=-.79;z<=.80;z+=.26)local(a,k*.66,.40,z,.065,2.05,.065,c);
  for(let x=-.65;x<=.66;x+=.26)local(a,x,.40,k*.80,.065,2.05,.065,c);
  for(const y of [.39,1.42,2.39]){local(a,k*.66,y,0,.10,.09,1.65,r);local(a,0,y,k*.8,1.4,.09,.10,r)}
  bb67Limb(a,k*.32,.28,.83,k*.22,.94,1.42,.045,.045,r)
 }
 local(a,0,.91,1.42,.53,.07,.07,c);local(a,0,2.46,0,1.45,.10,1.76,c);local(a,.45,1.32,.85,.17,.20,.10,'#ceab54');
 bb64LateModel({...a,y:a.y+.41,moving:false,walk:0,scale:.94})
}
const bb67OpModel=operatorHeroModel;operatorHeroModel=function(a,...args){if(bb67Respect()&&jobRun.step>=2&&a.bb67Role==='pull')return humanModel(a,operatorOutfit(a),a.walk||0,false);return bb67OpModel(a,...args)};
function bb67SupportOffer(j){
 j.course=true;
 const resume=()=>{if(jobRun!==j)return;j.course=false;bbRCDismiss()};
 bbRCScreen('OPTIONAL · HELICOPTER SUPPORT','60-SECOND MEDITATION','Take one minute to reset your focus and unlock a friendly helicopter for the prison escort.');
 button('START 60-SECOND MEDITATION',()=>{
  bbRCScreen('FOCUS BREAK','60 SECONDS · HELICOPTER SUPPORT','Breathe comfortably and follow the circle. Tap when the centre changes colour.');
  const host=document.createElement('div'),dot=document.createElement('button');host.className='bb61-breathe-stage';dot.className='bb61-breathe-dot';dot.type='button';host.append(dot);options.append(host);const g=bb61Guide(host);dot.onclick=()=>bb61Notice(g);g.cta.onclick=()=>bb61Notice(g);
  button('CONTINUE WITHOUT SUPPORT',resume);const begin=performance.now();
  const tick=()=>{if(jobRun!==j||!j.course||modal.hidden||!host.isConnected)return;const t=(performance.now()-begin)/1000;bb61Breath(g,t);dot.style.background=['#f4cb66','#89d8b1','#89c4df'][Math.floor(t/4)%3];status.textContent=Math.max(0,Math.ceil(60-t))+' SECONDS REMAINING';if(t>=60){j.bb67Air={x:player.x,z:player.z+10,y:(player.y||0)+14,yaw:0,hits:0,cityAir:true,clock:0};resume();announce('FRIENDLY HELICOPTER SUPPORT ACTIVE');return}requestAnimationFrame(tick)};tick()
 });
 button('CONTINUE WITHOUT SUPPORT',resume)
}
function bb67AirTick(j,dt){
 const a=j.bb67Air;if(!a)return;const phase=matchElapsed*.26,x=player.x+Math.sin(phase)*13,z=player.z+Math.cos(phase)*13;
 a.x+=(x-a.x)*Math.min(1,dt*1.8);a.z+=(z-a.z)*Math.min(1,dt*1.8);a.y+=(Math.max(14,(player.y||0)+14)-a.y)*Math.min(1,dt*2);a.yaw=phase+Math.PI/2;
 a.clock-=dt;if(a.clock>0)return;a.clock=1.65;
 const from=V(a.x,a.y+1,a.z),targets=bots.filter(b=>b.bb64Goon&&b.hp>0&&bb61Allowed(b)&&dist(a,b)<45).sort((u,v)=>dist(a,u)-dist(a,v));
 for(const b of targets){const q=V(b.x,b.y+1,b.z);if(!lineClear(from,q))continue;addTrace(from,q,'#fff0a4',.16,2);hitBot(b,35,false,false,'operator');return}
 const v=junglePatrols.find(v=>!v.destroyed&&v.name?.startsWith('GOON ')&&dist(a,v)<45&&lineClear(from,V(v.x,v.y+1,v.z)));if(v){const q=V(v.x,v.y+1,v.z);addTrace(from,q,'#fff0a4',.16,2);hqVehicleDamage(v,35,'operator',q)}
}
const bb67Geo=jobGeometry;jobGeometry=function(...a){bb67Geo(...a);if(bb67Respect()&&jobRun.bb67Air&&!finishResult)heliModel(jobRun.bb67Air,matchElapsed)};


/* V68 — shorter checkpoint legs and heavy-weapon tree destruction. */
function bb68RoutePoint(x,z,label){
 const p=bb44FindFoot(x,z,0,0,12)||bb44FindFoot(x,z,0,0,28)||safeGround(x,z);
 return bb47Exact(p,label)
}
function bb68RespectRoute(j){
 j.bb68RouteIndex=0;j.bb68Route=[j.key,
  bb68RoutePoint(48,34,'CHECKPOINT · CROSS THE LOG BRIDGE'),
  bb68RoutePoint(42,-63,'CHECKPOINT · RECOVER ROUTE INTEL'),
  bb68RoutePoint(25,-158,'CHECKPOINT · JUNGLE OUTPOST'),
  bb68RoutePoint(-30,-235,'CHECKPOINT · SECURE THE TRAIL'),
  bb68RoutePoint(-57,-320,'CHECKPOINT · MANSION APPROACH'),
  bb68RoutePoint(JUNGLE_HQ.x+8,JUNGLE_HQ.z+37,'CHECKPOINT · MANSION ACCESS FILE')];
 // If a local clearing is displaced, add a short bridging checkpoint rather than skip ahead.
 const route=[j.bb68Route[0]];
 for(const target of [...j.bb68Route.slice(1),j.mansion]){
  let prev=route.at(-1),tries=0;
  while(Math.hypot(target.x-prev.x,target.z-prev.z)>94&&tries++<12){
   const d=Math.hypot(target.x-prev.x,target.z-prev.z),f=72/d,p=bb68RoutePoint(prev.x+(target.x-prev.x)*f,prev.z+(target.z-prev.z)*f,'CHECKPOINT · ROUTE WAYPOINT');
   if(dist(p,prev)<20||dist(p,target)>=d)break;route.push(p);prev=p
  }
  if(target!==j.mansion)route.push(target)
 }
 j.bb68Route=route;
}
function bb68CacheMesh(p){const x=p.x+.72,z=p.z+.66,y=p.y||0;
 box(x,y+.04,z,.65,.32,.48,'#576b58');box(x,y+.36,z,.69,.095,.52,'#324942');for(const k of [-1,1])box(x+k*.22,y+.09,z+.25,.08,.24,.045,'#b6bda0');box(x,y+.26,z+.26,.17,.08,.05,'#e6c779')
}
const bb68Fires=new Map();
function bb68Ignite(key,x,z,y,w,h,hit){
 if(bb68Fires.has(key))return;
 bb68Fires.set(key,{x,z,y,w,h,born:matchElapsed,phase:Math.random()*6.28,arena:map});
 const n=lite()?9:19;
 for(let i=0;i<n;i++){
  const a=Math.random()*Math.PI*2,r=Math.random()*(1+w),height=y+.25+Math.random()*Math.max(.5,h-.25),leaf=i%3===0;
  debris.push({p:V(x+Math.sin(a)*r,height,z+Math.cos(a)*r),v:V(Math.sin(a)*(2+Math.random()*5),1+Math.random()*5,Math.cos(a)*(2+Math.random()*5)),w:leaf?.40+Math.random()*.35:.12+Math.random()*.20,h:leaf?.28:.35+Math.random()*.80,d:leaf?.40:.13,rot:Math.random()*6.28,spin:(Math.random()-.5)*9,color:leaf?'#52743b':i%2?'#775139':'#b38b58',age:0,life:1.3+Math.random()*1.1})
 }
 const limit=lite()?55:125;if(debris.length>limit)debris.splice(0,debris.length-limit)
}
const bb68TreeCollider=treeColliders;treeColliders=function(t){
 if(t.bb68Shattered&&t.felled)return [[t.x,t.z,t.w,t.fallPivot,t.w,0,'tree',t.index]];
 return bb68TreeCollider(t)
};
const bb68TreeMesh=fallenTreeMesh;fallenTreeMesh=function(t,stump=true,log=true){
 if(!t.bb68Shattered)return bb68TreeMesh(t,stump,log);
 if(stump){box(t.x,0,t.z,t.w,t.fallPivot,t.w,'#3e2e25');box(t.x,t.fallPivot-.04,t.z,t.w*.87,.055,t.w*.87,'#76563d')}
};
const bb68ResetTrees=resetJungleTrees;resetJungleTrees=function(...a){for(const t of jungleTrees)delete t.bb68Shattered;bb68Fires.clear();return bb68ResetTrees(...a)};
const bb68ResetWalls=wallReset;wallReset=function(...a){bb68Fires.clear();return bb68ResetWalls(...a)};
function bb68TreeHit(p,b,r,direct){
 if(b===direct)return true;
 const y=b[5]||0;return Math.hypot(Math.max(0,Math.abs(p.x-b[0])-b[2]/2),Math.max(0,Math.abs(p.z-b[1])-b[4]/2),Math.max(0,y-p.y,p.y-y-b[3]))<=r
}
function bb68JungleBlast(p,r,hit=null,mega=false){
 let count=0;const direct=Number.isInteger(hit?.tree)?hit.tree:['tree','branch'].includes(hit?.wallBlock?.[6])?hit.wallBlock[7]:null;
 for(const t of jungleTrees){
  if(t.bb68Shattered||t.z<worldMinZ()-1)continue;
  const q=direct===t.index,near=Math.hypot(t.x-p.x,t.z-p.z)<=r+(t.w||0)*.5&&(mega||p.y<=t.h+r&&p.y>=-r);
  if(!q&&!near)continue;
  const riders=treePlatformActors(t),old=t.felled;
  t.bb68Shattered=true;t.fallPivot=.52;t.fallYaw=Math.atan2(t.x-p.x,t.z-p.z);t.felled=true;t.fallT=1;t.bent=true;t.branchGone=true;t.hits=Math.max(t.hits||0,21);
  if(junglePerches[t.index])junglePerches[t.index].broken=true;
  if(!old)treesDestroyed++;treeReplaceColliders(t);bulletMarks=bulletMarks.filter(m=>m.tree!==t.index);
  for(const a of riders){bb69BlastRiders?.add(a);treePlatformFallStart(a,t)}
  bb68Ignite(t,t.x,t.z,0,t.w,t.h,p);count++
 }
 if(count){navCache.clear();buildMap();ensurePlayerTreeClear();announce('TREES SHATTERED · '+count+' · STUMPS BURNING')}
 return count
}
const bb68WallKey=wallKey;wallKey=function(b){if(map===CITY_MAP&&b?.[6]==='city:tree')return b;return bb68WallKey(b)};
const bb68WallShot=wallShotCommit;wallShotCommit=function(key,...a){if(map===CITY_MAP&&key?.[6]==='city:tree')return;return bb68WallShot(key,...a)};
function bb68DropUrban(b){
 for(const a of [...bots,...academySquad]){
  if(a.hp<=0||a.withdrawn||a.bb68Fall||a.y<(b[5]||0)+1.3||a.y>(b[5]||0)+b[3]+2.2||Math.hypot(a.x-b[0],a.z-b[1])>Math.max(b[2],b[4])/2+2.0&&a.gresPerchTree!==b)continue;
  const q=bb44FindFoot(a.x,a.z,0,0,6)||{x:a.x,z:a.z,y:0};
  a.bb68Fall={x:a.x,z:a.z,y:a.y,end:q,t:0,life:Math.max(.30,Math.sqrt(Math.max(.35,a.y-q.y)*2/9.8))};a.gresPerchTree=null;a.hunterHop=null;a.hunterPendingHop=null;a.roofJump=null;a.roofAir=false;a.routePerch=false;a.crouched=false;a.path=[];a.navT=0
 }
}
function bb68UrbanBlast(p,r,hit){
 const blocks=map===bbGresMap?bbGresBlocks:cityBlocks;
 for(const b of blocks){
  const isTree=map===bbGresMap?bbGresTreeKinds.has(b[6]):b[6]==='city:tree';
  if(!isTree||bb68Fires.has(b)||!bb68TreeHit(p,b,r,hit?.wallBlock))continue;
  if(map===bbGresMap){
   if(!wallIsBroken(b)){const v=wallDamage.get(b)||{hits:0,visualHits:0,arena:map,breached:false};v.hits=19;wallDamage.set(b,v);wallShotCommit(b,'bb68-'+(++friendlyShotSerial),p)}
   const f=bbGresFelled.get(b);if(f)f.mesh=[];
  }else{if(!wallIsBroken(b))breachPiece(b,p)}
  if(!wallIsBroken(b))continue;
  bb68DropUrban(b);for(const a of bots)if(a.bb68Fall)bb69BlastRiders?.add(a);bb68Ignite(b,b[0],b[1],b[5]||0,Math.max(b[2],b[4]),b[3],p)
 }
}
const bb68Bot=updateBot;updateBot=function(b,dt){
 const f=b.bb68Fall;if(!f||b.hp<=0)return bb68Bot(b,dt);
 f.t=Math.min(f.life,f.t+dt);const u=f.t/f.life;b.x=f.x+(f.end.x-f.x)*u;b.z=f.z+(f.end.z-f.z)*u;b.y=f.y+(f.end.y-f.y)*u*u;b.moving=true;
 if(u>=1){Object.assign(b,f.end);b.bb68Fall=null;b.safePose={...f.end};b.moving=false;b.walk=0;b.cooldown=.7}
};
const bb68Boom=boom;boom=function(s,p,impact=null){
 if(mode!=='play'||!bb69TreeWeapon(s))return bb68Boom(s,p,impact);
 const previous=bb69BlastRiders;bb69BlastRiders=new Set();
 try{const hit=impact||surfaceAt(p),r=Math.min(3.2,Math.max(1.1,(s.blast||2.8)*.85));bb69DestroyTrees(p,r,hit);return bb68Boom(s,p,impact)}finally{bb69BlastRiders=previous}
};
bb54FellTrees=function(p,r){return bb68JungleBlast(p,r,null,true)};
const bb68Geo=dynamicGeometry;dynamicGeometry=function(...a){
 const base=bb68Geo(...a);if(mode!=='play'||!bb68Fires.size)return base;
 const old=vertices;vertices=[];
 try{
  let animated=0;
  for(const f of bb68Fires.values()){
   if(f.arena!==map||Math.hypot(f.x-player.x,f.z-player.z)>65)continue;
   const y=f.y+(map===JUNGLE_MAP?.52:map===bbGresMap?.32:.45),w=Math.max(.24,f.w*.8),t=matchElapsed-f.born;
   if(map===CITY_MAP)box(f.x,f.y,f.z,w,.45,w,'#473329');
   box(f.x,y-.075,f.z,w,.09,w,'#362c25');
   if(t>60||animated>=(lite()?7:15))continue;animated++;
   const n=lite()?3:6;for(let i=0;i<n;i++){const ph=f.phase+i*2.399+t*5,dx=Math.sin(ph)*w*.35,dz=Math.cos(ph)*w*.35,h=.30+.50*(.5+.5*Math.sin(ph*1.6));box(f.x+dx,y,f.z+dz,.14+w*.23,h,.16+w*.22,i%2?'#ff8c26':'#e75620',ph);box(f.x+dx*.6,y+.03,f.z+dz*.6,.10,h*.58,.12,'#ffd56a',ph)}
   for(let i=0;i<(lite()?2:4);i++){const u=(t*.52+i*.25+f.phase)%1,s=.19+u*.65;box(f.x+u*.42,y+.68+u*2.2,f.z+Math.sin(f.phase+i)*u*.24,s,s*.7,s,['#494842','#3c3c39','#2e302d','#56554d'][i],u*2)}
  }
  const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out
 }finally{vertices=old}
};


/* V69 — visible short-leg route checkpoints, trailing escort, and launcher canopy impacts. */
let bb69Route=null,bb69RoutePlayer=null,bb69BlastRiders=null;
const bb69RouteOn=()=>mode==='play'&&!finishResult&&player&&!playerChute&&!capturedAirborne()&&!insertionActive()&&!extractionMovie()&&!replayDraw&&((map===JUNGLE_MAP&&['contract','extraction'].includes(match))||(map===CITY_MAP&&match==='contract')||(bbGresActive()&&!bbGresRun?.tour&&!bbGresRun?.roaming&&!bbGresRun?.roamPrompt));
const bb69Dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z,(a.y||0)-(b.y||0));
function bb69Point(x,z,from,max=12){
 const q=bb44FindFoot(x,z,0,0,max);
 return q&&bb69Dist(from,q)<=96&&bb69Dist(from,q)>=12?q:null
}
function bb69Checkpoint(from,goal){
 const d=dist(from,goal),leg=Math.min(80,Math.max(38,d*.50));
 // In built-up towns, choose a point along an existing navigable street route.
 if(map!==JUNGLE_MAP){
  try{
   const path=cachedPathfind(from,{x:goal.x,z:goal.z,y:0},{r:.43,h:1.82})||[];
   let p=from,travel=0;
   for(const q of path){const s=dist(p,q);
    if(s>.02&&travel+s>=leg){const u=(leg-travel)/s,at=bb69Point(p.x+(q.x-p.x)*u,p.z+(q.z-p.z)*u,from,8);if(at&&dist(at,goal)<d-5)return at;break}
    travel+=s;p=q
   }
  }catch{}
 }
 const yaw=Math.atan2(goal.x-from.x,goal.z-from.z);
 for(const length of [leg,Math.min(65,leg*.8),Math.min(45,leg*.6),25])for(const off of [0,.16,-.16,.32,-.32,.60,-.60]){
  const q=bb69Point(from.x+Math.sin(yaw+off)*length,from.z+Math.cos(yaw+off)*length,from,12);
  if(q&&dist(q,goal)<d-8)return q
 }
 return null
}
function bb69BridgeGoal(t){
 if(map!==JUNGLE_MAP||!t?.p||t.away)return t;
 const north=player.z>CANYON.south+1&&t.p.z<CANYON.north-1,south=player.z<CANYON.north-1&&t.p.z>CANYON.south+1;
 if(!north&&!south)return t;
 const rope=jobRun?.kind==='bbpuppies'&&jobRun.step>=2,broken=jobRun?.kind==='bbpuppies'&&jobRun.step===1;
 if(broken)return t;const x=rope?ROPE_X:CANYON.x,aligned=Math.abs(player.x-x)<2.8;
 const z=north?(aligned?CANYON.north-CANYON.ramp:CANYON.south+CANYON.ramp):(aligned?CANYON.south+CANYON.ramp:CANYON.north-CANYON.ramp);
 return {p:{x,z,y:0},name:rope?'CROSS THE ROPE BRIDGE':'CROSS THE LOG BRIDGE'}
}
const bb69Objective=objectiveTarget;
objectiveTarget=function(...a){
 let t=bb69Objective(...a);
 if(!bb69RouteOn()||!t?.p||t.away){bb69Route=null;return t}
 if(bb69RoutePlayer!==player){bb69Route=null;bb69RoutePlayer=player}
 t=bb69BridgeGoal(t);const g=t.p;if(!Number.isFinite(g.x)||!Number.isFinite(g.z))return t;
 const name=t.name||'NEXT ASSET',d=bb69Dist(player,g);
 let r=bb69Route;
 if(r&&(r.arena!==map||r.name!==name||dist(r.goal,g)>14||Math.abs((r.goal.y||0)-(g.y||0))>4)){bb69Route=null;r=null}
 if(r?.p){
  const gap=bb69Dist(player,r.p);
  if(bb107CheckpointContains(r.p)){const reached=r.p;bb69Route=null;r=null;bb97RouteReward(reached);showOrderNotice('CHECKPOINT COMPLETE','')}
  else if(d<13||gap>99||dist(player,g)<dist(r.p,g)-8){bb69Route=null;r=null}
  else return {p:r.p,name:'CHECKPOINT',bb69Checkpoint:true}
 }
 if(d<=(bbGresActive()?48:98)){bb69Route=null;return t}
 if(r&&r.failed&&matchElapsed<r.retry&&dist(player,r.from)<12)return t;
 const p=bb69Checkpoint(player,g);
 if(!p){bb69Route={arena:map,name,goal:{...g},from:{x:player.x,z:player.z},failed:true,retry:matchElapsed+3};return t}
 bb69Route={arena:map,name,goal:{...g},p};return {p,name:'CHECKPOINT',bb69Checkpoint:true}
};
const bb69NavHUD=objectiveNavHUD;objectiveNavHUD=function(...a){const out=bb69NavHUD(...a);if(bb69RouteOn()&&bb69Route?.p)$('objectiveNavName').textContent='CHECKPOINT';return out};
const bb69SquadDest=squadNextDestination;squadNextDestination=function(...a){const target=bb69SquadDest(...a);if(target&&bb69RouteOn()&&bb69Route?.p)return {...target,p:bb69Route.p,detail:''};return target};
const bb69Start=start;start=function(...a){if(mode!=='play'){bb69Route=null;bb69RoutePlayer=null}return bb69Start(...a)};
const bb69Geo=dynamicGeometry;dynamicGeometry=function(...a){
 const base=bb69Geo(...a),p=bb69Route?.p;if(!p||!bb69RouteOn()||dist(player,p)>100||bbGresActive())return base;
 const old=vertices;vertices=[];
 try{
  const x=p.x,z=p.z,y=p.y||0,pulse=.5+.5*Math.sin(matchElapsed*3.5);
  box(x,y+.025,z,3.0,.05,3.0,'#389d86');box(x,y+.078,z,2.65,.025,2.65,'#1a574e');
  for(const k of [-1,1])for(const l of [-1,1]){box(x+k*1.30,y+.10,z+l*1.30,.22,.30,.22,'#b1ffde')}
  box(x,y+.12,z,.65,.37,.46,'#45574e');box(x,y+.48,z,.68,.09,.49,'#8ed5bc');box(x,y+.05,z,.09,1.40,.09,'#ade7cf');box(x,y+1.45+pulse*.12,z,.37,.12,.37,'#e6ffe9');
  const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out
 }finally{vertices=old}
};
function bb69TreeWeapon(s){
 if(!s||s.freeze||!s.blast)return false;
 const w=s.weapon,id=typeof w==='string'?w:(w?.id||'');
 return /bazooka|rocket/i.test(id)||['bb_grenade_launcher','storm_combo','suncluster'].includes(id)||bb61Heavy(w)||fxProfile(w).kind==='rocket'
}
function bb69DestroyTrees(p,r,hit){
 if(map===JUNGLE_MAP)bb68JungleBlast(p,r,hit);
 else if(map===CITY_MAP||map===bbGresMap)bb68UrbanBlast(p,r,hit)
}
const bb69Grenade=explodeGrenade;explodeGrenade=function(q){
 if(mode!=='play'||!q?.g||q.g.smoke||q.g.blackout||q.g.freeze||!(q.g.damage>0))return bb69Grenade(q);
 const old=bb69BlastRiders;bb69BlastRiders=new Set();
 try{bb69DestroyTrees(q.p,Math.min(3.2,q.g.radius||2.8),surfaceAt(q.p));return bb69Grenade(q)}finally{bb69BlastRiders=old}
};
const bb69Riders=treePlatformActors;treePlatformActors=function(t,...a){
 const out=bb69Riders(t,...a);
 if(!bb69BlastRiders)return out;
 for(const b of [...bots,...academySquad])if(b.hp>0&&!b.withdrawn&&!b.treePlatformFall&&b.y>2&&b.y<t.h+3&&Math.hypot(b.x-t.x,b.z-t.z)<3.5&&!out.includes(b))out.push(b);
 return out
};
const bb69Clear=ensureRobotClear;ensureRobotClear=function(b,...a){if(b.treePlatformFall||b.bb68Fall)return;return bb69Clear(b,...a)};
const bb69Hit=hitBot;hitBot=function(b,dmg,...a){
 if(bb69BlastRiders?.has(b)&&!b.humanEnemy&&b.hp>0&&dmg>=b.hp)dmg=Math.max(0,b.hp-1);
 if(dmg<=0)return;return bb69Hit(b,dmg,...a)
};
const bb69Ray=raycast;raycast=function(o,d,max,...a){
 const base=bb69Ray(o,d,max,...a);
 if(mode!=='play'||!(map===JUNGLE_MAP||map===CITY_MAP||map===bbGresMap)||!shots.some(s=>s.p===o&&s.d===d&&bb69TreeWeapon(s)))return base;
 let nearest=base.distance,tree=null,block=null;const end=add(o,mul(d,nearest));
 const test=(x,z,y,w,h,idx,b)=>{
  if(x<Math.min(o.x,end.x)-w||x>Math.max(o.x,end.x)+w||z<Math.min(o.z,end.z)-w||z>Math.max(o.z,end.z)+w)return;
  const t=rayBox(o,d,V(x-w/2,y,z-w/2),V(x+w/2,y+h,z+w/2),nearest);
  if(t<nearest-.0001){nearest=t;tree=idx;block=b}
 };
 if(map===JUNGLE_MAP){
  for(const t of jungleTrees){if(t.felled||t.bent||!hunterTreeVisible(t))continue;test(t.x,t.z,t.h-2.4,4.8+(t.index%5)*.45,3.5,t.index,null)}
 }else{
  const list=map===bbGresMap?bbGresBlocks:cityBlocks;
  for(const b of list){if(!(map===bbGresMap?bbGresTreeKinds.has(b[6]):b[6]==='city:tree')||wallIsBroken(b))continue;test(b[0],b[1],(b[5]||0)+b[3]-1.7,3.7,2.9,undefined,b)}
 }
 if(nearest>=base.distance-.0001)return base;
 return {distance:nearest,point:add(o,mul(d,nearest)),zone:'wall',normal:mul(d,-1),surfaceKind:'tree',tree,wallBlock:block,bot:null,core:null,animal:null,vehicle:null,ally:null,fortGate:null}
};


/* V70 — town loadouts, paired building breaches and instant arcade blast defeats. */
function bb70RCRail(b){return !!b&&map===JUNGLE_MAP&&bbRC?.blocks?.includes(b)&&Math.abs(b[5]-bbRCTowerY)<.01&&b[3]>=.89&&b[3]<=1.01&&Math.min(b[2],b[4])<.2}
const bb70WallKey=wallKey;wallKey=function(b){return b?.[6]==='hqTowerRail'||bb70RCRail(b)?b:bb70WallKey(b)};
function bb70Tower(p,impact){
 if(map!==JUNGLE_MAP)return null;
 const hit=impact?.wallBlock, direct=/^hqTower/.test(hit?.[6]||'');
 if(bbRC?.blocks?.length){for(const side of [-1,1]){const x=bbRC.site.x+side*8.7,z=bbRC.site.z-3.4;if(Math.abs(p.x-x)>1.85||Math.abs(p.z-z)>1.85||Math.abs(p.y-bbRCTowerY)>2.6)continue;const walls=bbRC.blocks.filter(b=>bb70RCRail(b)&&Math.abs(b[0]-x)<1.7&&Math.abs(b[1]-z)<1.7);if(walls.length)return {x,z,w:3.2,d:3.2,y:0,h:5.4,walls,tower:true,robotSide:side}}}
 const decks=hqBlocks.filter(b=>b[6]==='hqTowerDeck'&&Math.abs(p.x-b[0])<=b[2]/2+1&&Math.abs(p.z-b[1])<=b[4]/2+1&&(direct||Math.abs(p.y-(b[5]+b[3]))<1.8));
 if(!decks.length)return null;
 const d=decks.sort((a,b)=>Math.hypot(a[0]-p.x,a[1]-p.z)-Math.hypot(b[0]-p.x,b[1]-p.z))[0],y=d[5]+d[3];
 const walls=hqBlocks.filter(b=>b[6]==='hqTowerRail'&&Math.abs(b[0]-d[0])<=d[2]/2+.2&&Math.abs(b[1]-d[1])<=d[4]/2+.2&&Math.abs(b[5]-y)<.3);
 return walls.length?{x:d[0],z:d[1],w:d[2],d:d[4],y:y-3.75,h:6.5,walls,tower:true}:null
}
function bb70Adjacent(p,impact){
 const hit=impact?.wallBlock;if(!bb61Wall(hit)||wallIsBroken(hit))return null;
 const [x,z,w,h,d,y=0,kind]=hit,wide=w>=d;
 const pool=cityPhysicsNear(x,z,Math.max(w,d)+5).filter(b=>b!==hit&&bb61Wall(b)&&!wallIsBroken(b)&&b[6]===kind&&Math.abs((b[5]||0)-y)<.45&&(b[2]>=b[4])!==wide);
 const gap=b=>Math.hypot(Math.max(0,Math.abs(b[0]-x)-(b[2]+w)/2),Math.max(0,Math.abs(b[1]-z)-(b[4]+d)/2));
 const nearest=pool.filter(b=>gap(b)<.7).sort((a,b)=>Math.hypot(p.x-a[0],p.z-a[1])-Math.hypot(p.x-b[0],p.z-b[1]))[0];
 if(!nearest)return {x,z,w,d,y,h,walls:[hit]};
 const loX=Math.min(x-w/2,nearest[0]-nearest[2]/2),hiX=Math.max(x+w/2,nearest[0]+nearest[2]/2),loZ=Math.min(z-d/2,nearest[1]-nearest[4]/2),hiZ=Math.max(z+d/2,nearest[1]+nearest[4]/2);
 return {x:(loX+hiX)/2,z:(loZ+hiZ)/2,w:hiX-loX,d:hiZ-loZ,y,h:Math.max(h,nearest[3]),walls:[hit,nearest]}
}
function bb70Soldier(b){return bb61Hostile(b)&&!!(b.humanEnemy||b.fortGunner)&&!bb61Boss(b)}
const bb70Terrain=blastTerrain;blastTerrain=function(p){if(bb61Blast?.structureHandled)return;return bb70Terrain(p)};
const bb70HeavySource=s=>bb61Heavy(s)||['storm_combo','suncluster'].includes(typeof s==='string'?s:s?.id);
const bb70Hit=hitBot;hitBot=function(b,dmg,freeze,head,source,...a){
 if(bb61On()&&!freeze&&bb70Soldier(b)&&(bb61Blast||bb70HeavySource(source)))dmg=Math.max(dmg,b.hp*20+100);
 return bb70Hit(b,dmg,freeze,head,source,...a)
};
let bb70Smoke=[],bb70SmokePlayer=null;
const bb70Defeat=queueDefeatScene;queueDefeatScene=function(b,source,loc,outfit,force){
 if(bb61On()&&(b.humanEnemy||b.fortGunner)&&!bb61Boss(b)&&!b.ally&&!b.escort&&!b.civilian&&(bb61Blast||bb70HeavySource(source))){
  const p=V(b.x,b.y+.8,b.z);visualBlast(p,1.45,true,source,false,loc);makeBlastCrater(b);bbScorchAdd(bbScorchGround(V(b.x,b.y,b.z),true));
  if(bb70SmokePlayer!==player){bb70Smoke=[];bb70SmokePlayer=player}
  const y=floorAt(b.x,b.z,b.y+.25,.025);if(Number.isFinite(y)){bb70Smoke.push({x:b.x,z:b.z,y,born:matchElapsed,phase:Math.random()*6.28});if(bb70Smoke.length>(lite()?8:20))bb70Smoke.shift()}
  return
 }
 return bb70Defeat(b,source,loc,outfit,force)
};
const bb70Geo=dynamicGeometry;dynamicGeometry=function(...a){
 const base=bb70Geo(...a);if(mode!=='play'||!player||bb70SmokePlayer!==player||!bb70Smoke.length)return base;
 bb70Smoke=bb70Smoke.filter(f=>matchElapsed-f.born<38);if(!bb70Smoke.length)return base;
 const old=vertices;vertices=[];try{
 for(const f of bb70Smoke){if(Math.hypot(f.x-player.x,f.z-player.z)>60)continue;const t=matchElapsed-f.born;
 for(let i=0;i<(lite()?2:4);i++){const u=(t*.45+i*.29+f.phase)%1,s=.20+u*.55;box(f.x+u*.33,f.y+.09+u*1.65,f.z+Math.sin(f.phase+i)*u*.22,s,s*.65,s,['#373737','#494744','#2d2d2d','#55534f'][i],u*2)}}
 const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out
 }finally{vertices=old}
};

/* V71 — Pant Lane, The Green, School Hill and High Street streetscape. */
function bb71PantMesh(r){
 const l=Math.hypot(r.X-r.x,r.Z-r.z),ux=(r.X-r.x)/l,uz=(r.Z-r.z)/l;
 const P=(u,v,dy=0)=>{const x=r.x+ux*u-uz*v,z=r.z+uz*u+ux*v;return V(x,bb71PantGrade(x,z)+dy,z)};
 const strip=(a,b,u,U,col,y=.06)=>raceQuad(P(u,a,y),P(U,a,y),P(U,b,y),P(u,b,y),col);
 const marks=[-7.1,-4.0,-2.7,-2.47,-2.35,-2.22,0,2.22,2.35,2.47,2.7,4.0,7.1];
 for(let u=0;u<l+13;u+=2){const U=Math.min(l+13,u+2);
  for(let j=0;j<marks.length-1;j++){const a=marks[j],b=marks[j+1],m=(a+b)/2,road=u<l;strip(a,b,u,U,road&&Math.abs(m)<2.7?'#696d70':road&&Math.abs(m)<4?'#aaa69b':'#76974e',road?.055:.012)}
  if(u<l){for(const s of [-1,1])for(const v of [2.22,2.42])strip(s*v-.045,s*v+.045,u,Math.min(l,U), '#cfb75a',.079)}
 }
 for(let u=3;u<l-2;u+=6)strip(-.055,.055,u,Math.min(u+2.5,l), '#dfdfce',.083)
}
function bb71Window(x,y,z,w,h,sg=1){
 box(x,y,z,w+.18,h+.17,.12,'#333b40');box(x,y+.08,z+sg*.076,w,h,.07,'#e7e6db');box(x,y+.15,z+sg*.12,w-.15,h-.15,.048,'#789294');
 for(const k of [-1,0,1])box(x+k*w*.24,y+.14,z+sg*.155,.045,h-.13,.035,'#eeeeea');
 box(x,y+h*.59,z+sg*.16,w-.05,.045,.03,'#e8e7df');box(x,y-.06,z+sg*.12,w+.32,.10,.28,'#595d59')
}
function bb71Gable(x,z,w,base,depth,peak,body){
 const front=z+depth/2;box(x,0,z,w,base,depth,body);
 triangle(V(x-w/2,base,front),V(x+w/2,base,front),V(x,base+peak,front),rgb(body));
 for(const s of [-1,1]){
  const low=x+s*(w/2+.14),a=V(x,base+peak+.05,z-depth/2-.2),b=V(x,base+peak+.05,front+.27),d=V(low,base-.03,z-depth/2-.2),e=V(low,base-.03,front+.27);cityFaceQuad(a,b,e,d,'#41464a');
  for(let j=1;j<7;j++){const t=j/7,X=x+s*(w/2+.14)*t,Y=base+peak*(1-t)+.058;box(X,Y,z,.045,.035,depth+.45,'#65676a')}
  roundSegment(V(x,base+peak,front+.13),V(low,base,front+.13),.09,.09,'#303639',5)
 }
}
function bb71FormerPubMesh(){
 const q=bb71FormerPub,f=q.z+q.d/2,body='#e2e1d6',dark='#30373c';
 box(q.x,0,q.z,q.w,q.h,q.d,body);bbHomeRoof({...q,seed:0,face:0},'#4b5053',body);
 for(const dx of [-3.7,3.7])bb71Gable(q.x+dx,f-.8,3.75,q.h,1.7,1.6,body);
 for(const dx of [-3.7,0,3.7]){bb71Window(q.x+dx,2.9,f+.09,1.10,1.32);if(dx)bb71Window(q.x+dx,.83,f+.09,2.23,1.45)}
 for(const dx of [-5.55,-1.8,1.8,5.55])for(let j=0;j<9;j++)box(q.x+dx,.15+j*.50,f+.07,j%2?.48:.31,.30,.12,dark);
 box(q.x,0,f+.045,1.15,2.30,.16,dark);box(q.x,1.32,f+.14,.75,.65,.035,'#627a7a');box(q.x+.38,1.02,f+.22,.075,.08,.04,'#beaa79');
 bb71Gable(q.x,f+.49,2.65,2.33,1.15,.78,body);
 // Restore visible closed door over the porch façade.
 box(q.x,0,f+1.10,1.12,2.15,.11,'#394342');box(q.x,.99,f+1.17,.82,.98,.04,'#6e8686');
 bbGriffinSign(q.x-3.7,4.33,f+.15,'YEW TREE',1);
 for(const dx of [-2.8,2.9]){box(q.x+dx,4.8,q.z-.6,.76,2.3,.78,'#925d46');box(q.x+dx,7.07,q.z-.6,.97,.16,.96,'#665d53');for(let i=0;i<3;i++)box(q.x+dx+(i-1)*.25,7.2,q.z-.6,.17,.34,.18,'#9c7659')}
 box(q.x,.016,f+.76,q.w+.35,.06,1.45,'#a9a9a2');
 const sx=q.x-5.0,sz=f+.82;box(sx,0,sz,.16,3.55,.17,'#655039');box(sx+.52,3.23,sz,1.15,.16,.16,'#655039');box(sx+.48,2.0,sz,1.04,1.12,.12,'#754c3d');box(sx+.48,2.07,sz+.07,.88,.90,.035,'#375749');bbGriffinSign(sx+.48,2.18,sz+.15,'YEW',1);
 for(let i=0;i<7;i++){const x=q.x-5+i*1.55;box(x,0,f+.53,.87,.55,.70,'#3c633a');box(x+.09,.36,f+.53,.88,.44,.67,'#598047')}
}
function bb71TakeawayMesh(){
 const q=bb71Takeaway,f=q.z-q.d/2;
 box(q.x,0,q.z,q.w,q.h,q.d,'#e8e6db');bbHomeRoof({...q,seed:2,face:1},'#6d6b63','#e8e6db');
 box(q.x,0,f-.04,q.w,.60,.10,'#31383a');box(q.x-4.1,0,f-.07,1.12,2.15,.15,'#252d30');box(q.x-4.1,1.1,f-.16,.78,.72,.04,'#647b7e');
 for(const [dx,w] of [[-1.55,2.4],[2.6,3.35]]){bb71Window(q.x+dx,.67,f-.08,w,1.54,-1);box(q.x+dx,1.70,f-.19,w,.065,.04,'#e3e6df')}
 bbGriffinSign(q.x,2.20,f-.18,'YEW TREE TAKEAWAY',-1);
 bbGriffinSign(q.x-1.55,.99,f-.21,'YEW TREE',-1);
 box(q.x+.9,2.8,q.z-.55,.52,1.22,.56,'#8e604b');
 // The high street elevation also carries shop glazing.
 const X=q.x-q.w/2-.045;box(X,0,q.z,.11,.66,q.d,'#31383a');box(X,.83,q.z,.12,1.4,3.7,'#cbcfc8');box(X-.08,.96,q.z,.055,1.16,3.47,'#789093');for(const j of [-1,0,1])box(X-.12,.95,q.z+j*.93,.035,1.19,.052,'#ededdf')
}
function bb71SchoolMesh(){
 const x=-49,z=4,f=-2.05,stone='#b3a18c';box(x,0,z,16,4,12,stone);bbHomeRoof({x,z,w:16,d:12,h:4,seed:0,face:1},'#4d5558',stone);
 for(const dx of [-5.4,0,5.4]){bb71Gable(x+dx,f+.8,4.7,4,1.7,1.55,stone);for(const a of [-.78,.78])bb71Window(x+dx+a,1.04,f-.10,.85,1.70,-1)}
 for(let i=-3;i<=3;i++)bb71Window(x+i*2,1.3,10.06,1.20,1.45,1);
 box(x,0,f-.14,1.5,2.4,.18,'#535b55');box(x,1.1,f-.25,1.11,1.12,.035,'#7d9290');bbGriffinSign(x,2.83,f-.25,'ALL SAINTS SCHOOL',-1);
 box(x,.016,f-1.55,2.35,.06,3.0,'#b8b3a2');for(const s of [-1,1])for(let i=0;i<6;i++){let X=x+s*(2.5+i*1.28);box(X,0,f-2.1,1.30,.59,.67,'#456d39');box(X,.50,f-2.1,1.31,.62,.72,'#537d40')}
}
function bb71StreetMesh(){
 bb71FormerPubMesh();bb71TakeawayMesh();
 const t=bb71Terrace,X=t.x-t.w/2;box(t.x,0,t.z,t.w,t.h,t.d,'#deded4');bbHomeRoof({...t,seed:0,face:0},'#4d5352','#deded4');
 box(X-.04,0,t.z,.12,.42,t.d,'#343a3a');for(const dz of [-2.4,2.1]){box(X-.09,.2,t.z+dz,.14,2.02,.95,'#3c4445');box(X-.09,2.9,t.z+dz,.12,1.3,1.06,'#eee9dc');box(X-.17,3.01,t.z+dz,.04,1.11,.86,'#738b91')}
 box(X-.09,.91,t.z+.18,.13,1.18,1.8,'#e1e3d9');box(X-.16,1.0,t.z+.18,.042,1.0,1.61,'#799497');box(X-.185,1.0,t.z+.18,.035,1.0,.07,'#f1f0e6');
 for(const q of [{x:-10,z:-34.7,s:'PANT LANE'},{x:-19,z:-31,s:'THE GREEN'},{x:-6,z:-5.8,s:'HIGH STREET'},{x:-31,z:-10.8,s:'SCHOOL HILL'},{x:5,z:-5.5,s:'LAKE'}]){box(q.x,0,q.z,.11,1.64,.11,'#525a55');bbGriffinSign(q.x,1.17,q.z,q.s,1);bbGriffinSign(q.x,1.17,q.z,q.s,-1)}
 // Double yellow lines and pale kerbs round the church, without adding road collision.
 for(const x of [-17.67,-17.46,-12.54,-12.33])box(x,.093,-35,.066,.013,55.5,'#d1b958');
 for(const z of [-9.92,-9.70,-4.90,-4.68])box(-40,.094,z,44,.013,.065,'#d1b958');
 for(const x of [-17.96,-12.04])box(x,.065,-35,.18,.085,55.5,'#adada2');
 for(const z of [-10.24,-4.37])box(-40,.065,z,45,.085,.18,'#adada2');
 // Mark the junction with short give-way dashes, kept clear of the running lane.
 for(let i=0;i<5;i++)box(-11.7,.098,-37.0+i*.96,.23,.014,.57,'#e6e3d6');
 // Hedged front gardens on the High Street approach, with drop kerbs and overhead wires.
 for(const [x,z] of [[-7,1],[-2,7],[4,15],[9,24],[13,31]]){for(let i=0;i<5;i++){let X=x+i*.70;box(X,.03,z,.72,.56,.72,'#5c7050');box(X,.49,z,.77,.69,.79,['#416935','#50753d','#5b8145'][i%3])}}
 const poles=[[-8,-34],[-8,-10],[1,11],[12,32],[23,52]];
 for(const [x,z] of poles){box(x,0,z,.17,4.8,.17,'#79694e');box(x,4.53,z,1.08,.10,.11,'#504e44');for(const s of [-1,1])box(x+s*.42,4.65,z,.14,.13,.14,'#858e8a')}
 for(let i=1;i<poles.length;i++){const [x,z]=poles[i-1],[X,Z]=poles[i];for(const s of [-1,1]){let old=V(x+s*.42,4.72,z);for(let j=1;j<=5;j++){const u=j/5,q=V(x+(X-x)*u+s*.42,4.72-.48*Math.sin(u*Math.PI),z+(Z-z)*u);roundSegment(old,q,.017,.017,'#414743',4);old=q}}}
}
window.bb95SupportAPI={treeWeapon:bb69TreeWeapon,treeHit:bb68TreeHit,footPoint:bb44FootPoint,emergency:bb44EmergencyGround,restoreFoot:bb44RestoreFoot,setEmergency(fn){bb44EmergencyGround=fn},park(v){bb44LastHeli=v;bb44LastHeliUntil=matchElapsed+2}};
})();


/* V72: co-op flight controls and guaranteed recovery to foot. */
(function(){
 const isCoop=()=>match==='friend'&&!!coopRun;
 const priorExit=hqDismountVehicle,priorFlight=tickCapturedFlight,priorHUD=hqVehicleHUD;
 hqDismountVehicle=function(){
  const f=capturedHeli();if(!isCoop()||!f||!capturedAirborne())return priorExit();
  const r=hqRide,v=r.vehicle,origin={x:player.x,z:player.z,y:player.y},yaw=player.yaw;
  if(origin.y<=.8){f.phase='landed';player.y=0;return priorExit()}
  if(flightLandingClear()){f.phase='landing';f.bb72ExitAfter=true;stopInput();announce('LANDING · AUTOMATIC EXIT');return true}
  // If a normal landing is blocked, leave by parachute instead of trapping the player.
  const goal=window.bb95SupportAPI.emergency(origin,f.safe);let park=null;
  for(const d of [2,4,7,10,15,22,32,45,60]){for(let i=0;i<24;i++){const t=i*Math.PI/12,x=origin.x+Math.sin(t)*d,z=origin.z+Math.cos(t)*d;if(flightGroundClear(x,z,2.1)&&[-1,1].every(k=>flightGroundClear(x+k*Math.sin(yaw)*v.d*.30,z+k*Math.cos(yaw)*v.d*.30,1.55))){park={x,z,y:0,yaw};break}}if(park)break}
  if(park){Object.assign(v,park,{mounted:false});hqVehiclePlace(v)}else{v.mounted=false;v.destroyed=true;v.hp=0;hqVehicleRemove(v)}
  window.bb95SupportAPI.park(v);
  hqRide=null;vehicleOn=r.prior||'';weaponSlot='gun';grenadeOverride='';scopeStartedAt=null;holdScoped=false;grenadeLatch=false;
  if(origin.y-goal.y<=1.1){window.bb95SupportAPI.restoreFoot(goal,r.prior,2);announce('AIRCRAFT EXIT · ON FOOT');return true}
  const duration=clamp((origin.y-goal.y)/4,2,5);playerChute={origin,goal,t:0,duration};
  applyLoadout(false);Object.assign(player,origin,{vy:0,rollT:0,crouched:false,inv:Math.max(player.inv||0,duration+3)});stopInput();announce('EMERGENCY EXIT · PARACHUTE DEPLOYED');return true;
 };
 tickCapturedFlight=function(dt,mx,mz){
  const f=capturedHeli();
  if(isCoop()&&f&&f.phase==='takeoff'&&(!Number.isFinite(f.height)||f.height<1))f.height=flightCruiseHeight();
  const result=priorFlight(dt,mx,mz);
  if(isCoop()&&f?.bb72ExitAfter&&f.phase==='landed')hqDismountVehicle();
  return result;
 };
 hqVehicleHUD=function(...args){
  const result=priorHUD(...args),f=capturedHeli(),exit=$('hqHeliExit');
  if(isCoop()&&f&&exit&&mode==='play'&&!paused&&!playerChute&&!finishResult){
   exit.hidden=false;exit.disabled=false;exit.textContent=f.phase==='takeoff'?'ABORT / EXIT · J / △':capturedAirborne()?'LAND & EXIT · J / △':'EXIT AIRCRAFT · J / △';
  }
  return result;
 };
})();

/* Coop admin mobile hold-to-rise control. */
(function(){const b=document.createElement('button');b.type='button';b.textContent='↑ FLY';b.className='btn';b.style.cssText='position:absolute;right:13px;top:46%;z-index:99;pointer-events:auto;background:#243955;color:#ffdd87;border:2px solid #e8c86c;padding:9px 14px;touch-action:none';b.hidden=true;($('stage')||document.body).append(b);b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();window.bb73FlyHeld=true;b.setPointerCapture?.(e.pointerId)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{window.bb73FlyHeld=false};const prev=friendHUD;friendHUD=function(...args){const result=prev(...args);b.hidden=!(mode==='play'&&coopRun&&!paused&&!playerChute&&!capturedHeli()&&ownerPowerActive('fly'));if(b.hidden)window.bb73FlyHeld=false;return result};})();

/* V82 — Advance collapse falls even for enemies outside the active AI render budget. */
const bb82RoofBot=updateBot;updateBot=function(b,dt){if(b.bb82RoofFall&&b.treePlatformFall)return treePlatformFallTick(b,dt);return bb82RoofBot(b,dt)};
const bb82RoofUpdate=update;update=function(dt){
 const falling=map===JUNGLE_MAP&&mode==='play'&&!paused?[...new Set([...bots,...academySquad])].filter(a=>a.bb82RoofFall&&a.treePlatformFall).map(a=>[a,a.treePlatformFall,a.treePlatformFall.t]):[];
 const result=bb82RoofUpdate(dt);
 if(map===JUNGLE_MAP&&mode==='play'&&!paused)for(const [a,f,t] of falling){
  if(a.treePlatformFall===f&&f.t===t)treePlatformFallTick(a,dt);
  if(!a.treePlatformFall)delete a.bb82RoofFall
 }
 return result
};

/* V83 — One-off field supply rewards at asset-free campaign checkpoints. */
const bb83ID='bb_checkpoint_hybrid',bb83OperatorID='bb_checkpoint_twin';
const bb83Profile={id:bb83OperatorID,name:'Twin Rotary',role:'Field reinforcement',localOnly:true,fee:0,wage:0,hp:240,damage:168,rate:.23,speed:5.3,range:31,color:'#344e58',skin:'#b58d6f',hair:'#303438',hairStyle:3,build:1,height:3};
OPERATOR_PROFILES.push(bb83Profile);
const bb83Weapon={...item(guns,'bb_uzimax'),id:bb83ID,name:'MEGA UZI · BURST ROCKET',visual:'smg',cost:0,dmg:75,rate:item(guns,'bb_uzimax').rate/2,mag:90,rocket:{damage:175,blast:3.0,delay:1.25},desc:'Campaign-only field reward: double-rate SMG; automatically launches a rocket after every five rapid rounds.'};
fxType[bb83ID]='metal';
const bb97ID='bb_checkpoint_rotary',bb97Gun={...item(guns,'hunterrotary'),id:bb97ID,name:'THUNDER ROTARY · SUPERWEAPON',visual:'rotary',cost:0,dmg:125,rate:.043,mag:300,range:60,color:'#7ce8ff',desc:'Campaign loan: high-power rapid rotary with a large magazine.'};
fxType[bb97ID]='metal';
const bb83Labels={weapon:'MEGA UZI · AUTO ROCKET EVERY 5 ROUNDS',shield:'FORCE FIELD GENERATOR · RECHARGING SHIELD',speed:'SPEED BOOST · +50% ON FOOT',operator:'TWIN ROTARY OPERATOR · TWO MINIGUNS',air:'FRIENDLY HELICOPTER · AIR SUPPORT',rotary:'THUNDER ROTARY · SUPERWEAPON'};
const bb83Colors={weapon:'#e1b05c',shield:'#6ccde9',speed:'#d29bf0',operator:'#80d6a5',air:'#73e9ff',rotary:'#fbe18b'};
let bb83Run=null,bb83Clicks=[],bb83FriendMotion=false,bb83Fault=false;
function bb83Safe(fn){if(bb83Fault)return;try{return fn()}catch(e){bb83Fault=true;console.warn('Field reward disabled for this mission:',e)}}
function bb83Enabled(){return !bb83Fault&&mode==='play'&&!!player&&!finishResult&&(['contract','extraction'].includes(match)||!!coopRun||window.bbFieldContext?.isGresford()||window.bbFieldContext?.hopeOn())}
function bb83Foot(){return !vehicleOn&&!hqRide&&!capturedHeli()&&!playerChute&&!cityRide&&!cityShortcutTransit}
function bb83State(){
 if(!bb83Run){bb83Run={player,seen:new Set(),order:['weapon','shield','speed','operator'].sort(()=>Math.random()-.5),count:0,marker:null,weapon:false,speed:false,shield:false,operator:false,previous:active,pending:false,grenadeAt:0,fieldDogs:[],dogOffers:new Set(),dogGranted:0,dogLimit:bb105Gres()?2:Math.max(0,2-liveDogs().length),offers:new Map(),air:null,airGranted:false,rotary:false};bb83Clicks=[]}
 bb83Run.player=player;return bb83Run
}
function bb83Key(p){return map+':'+Math.round(p.x/3)+':'+Math.round(p.z/3)+':'+Math.round((p.y||0)/2)}
function bb83Checkpoint(t){
 if(!t?.p||t.away)return false;const p=t.p,n=(p.label||t.name||'').toUpperCase();
 if(!Number.isFinite(p.x)||!Number.isFinite(p.z)||p.done||p.hp!=null||p.vehicle||p.asset||p.advancedMath||p===player)return false;
 if((captureAssets||[]).some(a=>a===p||Math.hypot(a.x-p.x,a.z-p.z)<3))return false;
 // Only route / landmark checkpoints, never the required collectible, quiz or rescue target.
 if(/COLLECT|RECOVER|ACCESS FILE|ASSET|INTEL|KEY|FOOD|WATER|QUIZ|COURSE|BOSS|GOONS|GUARDS|RESCUE|EXTRACTION|SHELTER|SAFE|PAY |REPAIR|DESTROY|CAPTURE|HELI|ROCKET|TECHNICIAN|MAYOR|BELLS/.test(n))return false;
 return /CHECKPOINT|WAYPOINT|ROUTE WAYPOINT|JUNGLE ENTRANCE|LOG BRIDGE|CHURCHYARD.*GATE|STADIUM.*GATE|FRONT ENTRANCE|EXIT UNI|VISIT THE CHURCH|RECREATION FIELD|CO-OP|PELICAN CROSSING|CROSS SAFELY|RETURN ACROSS THE ROAD|CROSS LOG BRIDGE/.test(n)
}
function bb83Kind(s){
 // Keep the Hope village non-combat; co-op uses local movement rewards without changing host damage authority.
 if(window.bbFieldContext?.hopeOn())return 'shield';
 if(coopRun)return 'speed';
 if(map===JUNGLE_MAP){if(!s.weapon)return 'weapon';if(!s.airGranted)return 'air';if(!s.rotary)return 'rotary';if(!s.operator&&operatorSupports())return 'operator';if(!s.speed)return 'speed';if(!s.shield)return 'shield';return !s.air?'air':s.count%2?'shield':'speed'}
 const available=s.order.filter(k=>!s[k]&&(k!=='operator'||operatorSupports()));
 return available[0]||'shield'
}
function bb83Marker(){
 if(!bb83Enabled()||window.bbFieldContext?.hopeOn()||paused||insertionActive()||extractionMovie()||playerChute||window.bbFieldContext?.modalOpen())return null;
 const s=bb83State(),t=objectiveTarget();if(!bb83Checkpoint(t)){s.marker=null;return null}
 const p=t.p,key=bb83Key(p);if(s.seen.has(key)){s.marker=null;return null}
 if(!s.marker||s.marker.key!==key)s.marker=bb97Offer(s,p,key);
 return s.marker
}
function bb83Deploy(s){
 if(!s.pending||!bb83Enabled()||!bb83Foot()||paused)return false;
 const a=operatorSpawn(bb83Profile,academySquad.length,academySquad.length+1);if(!a)return false;
 const kit=cleanOperatorKit(null);Object.assign(a,{id:Math.max(799,...academySquad.map(o=>Number(o.id)||799))+1,kit:{...kit,armour:'heavy',weapon:'rotary'},hp:7,maxHp:7,vehicleMounted:false,bb83Twin:true,storyLoan:true,scale:1.15,specialUses:{},cooldown:.2});
 academySquad.push(a);squadLeadCache=null;s.pending=false;s.operator=true;announce(bb83Labels.operator);return true
}
let bb83ToastTimer=0;
function bb83Toast(label,col){let el=document.getElementById('bb83RewardToast');if(!el){el=document.createElement('div');el.id='bb83RewardToast';Object.assign(el.style,{position:'fixed',top:'18%',left:'50%',transform:'translateX(-50%)',zIndex:'9999',pointerEvents:'none',maxWidth:'82vw',padding:'10px 14px',borderRadius:'9px',background:'#102329',font:'bold 14px system-ui',textAlign:'center',boxShadow:'0 4px 16px #0008'});document.body.append(el)}el.textContent='BONUS UNLOCKED · '+label;el.style.color=col;el.style.border='2px solid '+col;el.hidden=false;clearTimeout(bb83ToastTimer);bb83ToastTimer=setTimeout(()=>el.hidden=true,3400);}
window.bbHopeBonusToast=(label)=>bb83Toast(label,'#73f1d9');
function bb83Grant(s,k){
 if(k==='weapon'){
  if(!item(guns,bb83ID))guns.push(bb83Weapon);
  s.weapon=true;if(active!==bb83ID&&active!==bb97ID)s.previous=active;
  if(!window.bbMissionCombatSlots?.add(bb83ID,bb83Foot())){
   s.weapon=false;return bb83Grant(s,'shield');
  }
 }else if(k==='rotary'){if(!item(guns,bb97ID))guns.push(bb97Gun);if(active!==bb83ID&&active!==bb97ID)s.previous=active;s.rotary=!!window.bbMissionCombatSlots?.add(bb97ID,bb83Foot());if(!s.rotary)return bb83Grant(s,'shield')}
 else if(k==='air'){bb97AirStart(s)}
 else if(k==='shield'){s.shield=true;player.maxShield=Math.max(player.maxShield,150);player.shield=player.maxShield}
 else if(k==='speed'){s.speed=true}
 else if(k==='operator'){s.pending=true;s.operator=true;bb83Deploy(s)}
 bb83Toast(k==='operator'&&s.pending?'TWIN ROTARY REINFORCEMENT · JOINING AT NEXT SAFE SPOT':bb83Labels[k],bb83Colors[k]);sound(840,'sine',.16);return true
}
function bb97Offer(s,p,key=bb83Key(p)){
 if(s.offers.has(key))return s.offers.get(key);
 if([...s.offers.values()].some(q=>Math.hypot(q.x-p.x,q.z-p.z)<30))return null;
 const dog=!coopRun&&(bb105Gres()?s.dogGranted<2:map===JUNGLE_MAP&&s.dogOffers.size<s.dogLimit&&s.fieldDogs.length+liveDogs().length<2);
 if(dog)s.dogOffers.add(key);
 const m={key,x:p.x,z:p.z,y:p.y||0,kind:bb83Kind(s),dog};s.offers.set(key,m);return m
}
function bb93FieldKit(i){return {...makeDog(i?'Echo':'Scout'),adopted:true,owned:DOG_ITEMS.map(g=>g.id),breed:i?'shepherd':'boxer',coat:i?2:0,armor:'dogKnight',gun:'dogArc',weapon:'ion',teeth:'dogTeeth',horn:'dogHorn',boots:'dogBounce',training:10,aggression:10}}
function bb93FieldActor(p,i){return {x:p.x,z:p.z,y:p.y||0,yaw:player.yaw,walk:0,modelScale:1.12,gunFlash:0,gunCD:.35,state:'active',fieldIndex:i,stuck:0,hp:100,maxHp:100}}
function bb97DogGoal(i){return bb112ScoutGoal({fieldIndex:i,hp:100,maxHp:100});}
function bb93FieldJoin(s,p){
 if(!p.dog||s.dogGranted>=s.dogLimit||(!bb105Gres()&&s.fieldDogs.length+liveDogs().length>=2))return;
 const i=s.fieldDogs.length,goal=bb97DogGoal(i)||{x:player.x,z:player.z,y:player.y};
 s.fieldDogs.push(bb93FieldActor(goal,i));s.dogGranted++;
 bb83Toast((i?'ECHO':'SCOUT')+' JOINED · '+bb83Labels[p.kind],'#84f5dd');
}
function bb93FieldTick(s,dt){if((map!==JUNGLE_MAP&&!bb105Gres())||coopRun)return;for(const a of s.fieldDogs){if(!bb83Foot()){bb111ResetCharge(a);continue}bb112ScoutTick(a,dt,()=>true)}}
function bb97AirStart(s){
 s.airGranted=true;
 if(s.air){s.air.until=matchElapsed+45;return}
 const yaw=player.yaw+.45;
 s.air={x:player.x-Math.sin(yaw)*26,z:player.z-Math.cos(yaw)*26,y:Math.max(18,player.y+16),yaw:player.yaw,hits:0,cityAir:true,cityGunship:true,arrived:false,cd:0,until:matchElapsed+45};
}
function bb97AirTick(s,dt){
 const a=s.air;if(!a)return;
 if(matchElapsed>=a.until){s.air=null;announce('FRIENDLY HELICOPTER · RETURNING TO BASE');return}
 const yaw=player.yaw+.46,x=player.x+Math.sin(yaw)*13,z=player.z+Math.cos(yaw)*13,y=Math.max(13,player.y+11);
 const dx=x-a.x,dz=z-a.z,l=Math.hypot(dx,dz),step=Math.min(l,dt*24);
 if(l>.1){a.x+=dx/l*step;a.z+=dz/l*step;a.yaw=Math.atan2(dx,dz)}
 a.y+=(y-a.y)*Math.min(1,dt*2);a.cd=Math.max(0,a.cd-dt);
 if(!a.arrived&&l<5){a.arrived=true;announce('FRIENDLY HELICOPTER ON STATION · 45 SECOND COVER');sound(420,'sine',.2)}
 if(!a.arrived||a.cd>0)return;
 const origin=V(a.x,a.y+.7,a.z),target=bots.filter(b=>b.hp>0&&!b.humanEnemy&&!b.tribeBoss&&dist(b,player)<35&&lineClear(origin,V(b.x,b.y+.9,b.z))).sort((u,v)=>dist(u,player)-dist(v,player))[0];
 if(target){a.cd=.65;const t=V(target.x,target.y+.9,target.z);addTrace(origin,t,'#9bf5ff',.15,1);hitBot(target,95,false,false,'operator',false,{point:t,zone:'body'})}
 else{a.cd=4;player.maxShield=Math.max(player.maxShield,80);player.shield=Math.min(player.maxShield,player.shield+20)}
}
function bb97GrantMarker(s,p){
 if(!p||s.seen.has(p.key))return false;
 s.seen.add(p.key);s.count++;if(s.marker?.key===p.key)s.marker=null;
 bb83Grant(s,p.kind);bb93FieldJoin(s,p);return true
}
function bb97RouteReward(p){
 if(!bb83Enabled()||paused||!bb83Foot()||!bb107CheckpointContains(p)||window.bbFieldContext?.hopeOn()||window.bbFieldContext?.modalOpen())return;
 bb83Safe(()=>{const s=bb83State(),key=bb83Key(p);if(!s.seen.has(key))bb97GrantMarker(s,bb97Offer(s,p,key))})
}
function bb83Collect(){
 const s=bb83State(),old=s.marker;if(bb83Foot()&&!window.bbFieldContext?.hopeOn()&&!window.bbFieldContext?.modalOpen()){for(const p of s.offers.values())if(!s.seen.has(p.key)&&bb107CheckpointContains(p)){bb97GrantMarker(s,p);return}}
 if(old&&bb83Foot()&&(bb107CheckpointContains(old))){bb97GrantMarker(s,old);return}
 const p=bb83Marker();if(!p||!bb83Foot()||!(bb107CheckpointContains(p)))return;
 bb97GrantMarker(s,p)
}
const bb83Mission=updateMission;updateMission=function(dt){
 if(bb83Enabled()&&!paused)bb83Safe(bb83Collect);
 const out=bb83Mission(dt);
 if(bb83Enabled()&&!paused)bb83Safe(()=>{const s=bb83State();if(s.shield){player.maxShield=Math.max(player.maxShield,150);if(matchElapsed-(player.lastHurt||0)>3)player.shield=Math.min(player.maxShield,player.shield+18*dt)}if(s.pending)bb83Deploy(s);bb93FieldTick(s,dt);bb97AirTick(s,dt)});
 return out
};
const bb83Friend=friendUpdate;friendUpdate=function(dt){
 if(coopRun&&bb83Enabled()&&!paused&&!coopCountdown())bb83Safe(bb83Collect);
 bb83FriendMotion=!!coopRun;try{return bb83Friend(dt)}finally{bb83FriendMotion=false}
};
const bb83Move=movementSpeedMultiplier;movementSpeedMultiplier=function(){return bb83Move()*(mode==='play'&&window.bbFieldContext?.hopeOn()&&bb83Foot()?1.6:bb83Enabled()&&bb83Run?.speed&&bb83Foot()?1.5:1)};
const bb83Translate=translate;translate=function(a,dx,dz,...v){const boost=bb83FriendMotion&&a===player&&bb83Run?.speed&&bb83Foot()&&!ownerPowerActive('fly')?1.5:1;return bb83Translate(a,dx*boost,dz*boost,...v)};
const bb83Rate=operatorRate;operatorRate=function(p,lvl){return p?.id===bb83OperatorID?.23:bb83Rate(p,lvl)};
const bb83Power=operatorAttackPower;operatorAttackPower=function(a,p){return bb83Power(a,p)*(a.bb83Twin?2:1)};
const bb83OperatorModel=operatorHeroModel;operatorHeroModel=function(a,...args){
 if(!a.bb83Twin)return bb83OperatorModel(a,...args);humanModel(a,operatorOutfit(a),a.walk||0,false);
 for(const k of [-1,1]){local(a,k*.48,.78,.38,.30,.28,.54,'#35454c');local(a,k*.48,.76,.16,.33,.37,.35,'#58625e');for(let i=0;i<6;i++){const th=i*Math.PI/3;local(a,k*.48+Math.sin(th)*.105,.98+Math.cos(th)*.105,.76,.052,.052,.68,'#9ba9ac')}local(a,k*.48,.91,1.08,.26,.25,.12,'#303d42');if(a.gunFlash>0)local(a,k*.48,.95,1.22,.20,.20,.26,'#ffbd55')}
};
const bb83Conventional=conventionalGeometry;conventionalGeometry=function(g,x,y,z,col,sleeve,pointing){
 const result=bb83Conventional(g,x,y,z,col,sleeve,pointing);if(g.id===bb83ID){roundSegment(V(x,y-.15,z+.15),V(x,y-.15,z+.86),.095,.095,'#54646a',10);box(x,y-.22,z+.37,.22,.12,.38,'#34474f');box(x,y-.11,z+.55,.23,.11,.10,'#d9ae60')}return result
};
const bb83Geometry=dynamicGeometry;dynamicGeometry=function(...a){
 const base=bb83Geometry(...a),p=bb83Run?.marker,seen=p&&dist(player,p)<=(bb105Gres()?85:45),dogs=map===JUNGLE_MAP||bb105Gres()?(bb83Run?.fieldDogs||[]):[];const air=bb83Run?.air,previous=[...(bb83Run?.offers?.values()||[])].filter(m=>m!==p&&!bb83Run.seen.has(m.key)&&dist(player,m)<45).slice(-6);if(!bb83Enabled()||(!seen&&!dogs.length&&!air&&!previous.length))return base;
 const old=vertices;vertices=[];try{
 for(const m of previous){if(bb105Gres())bb105CheckpointMesh(m,dogs.length,bb83Run.dogGranted<2&&m.dog);else{box(m.x,m.y+.05,m.z,.8,.50,.65,'#263239');box(m.x,m.y+.55,m.z,.85,.12,.70,'#ffdb32');box(m.x,m.y+1.2,m.z,.15,1.8,.15,'#222a31');bb105Plaque(m.x,m.y+3,m.z,Math.atan2(player.x-m.x,player.z-m.z),'CHECK',.10,2.2);bb105Plaque(m.x,m.y+2.25,m.z,Math.atan2(player.x-m.x,player.z-m.z),'POINT',.10,2.2)}}if(seen&&bb105Gres()){bb105CheckpointMesh(p,dogs.length,bb83Run.dogGranted<2&&p.dog)}else if(seen){const col=bb83Colors[p.kind];box(p.x,p.y+.05,p.z,.78,.42,.62,'#35464b');box(p.x,p.y+.45,p.z,.84,.13,.68,col);for(const k of [-1,1])box(p.x+k*.27,p.y+.05,p.z,.075,.52,.65,'#ccd5cc');box(p.x,p.y+.63,p.z,.22,.22,.22,col,matchElapsed);if(p.dog)dogModel(bb93FieldActor({...p,x:p.x+1.0},dogs.length),bb93FieldKit(dogs.length))}
 for(const d of dogs)if(dist(d,player)<53){dogModel(d,bb93FieldKit(d.fieldIndex));bb112DogHealthModel(d)}if(air)heliModel(air,matchElapsed);
 const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out
 }finally{vertices=old}
};
const bb83Save=save;save=function(...a){if(active!==bb83ID&&active!==bb97ID)return bb83Save(...a);const tmp=active;active=bb83Run?.previous||'pulse';try{return bb83Save(...a)}finally{active=tmp}};
function bb83Clear(){if(active===bb83ID||active===bb97ID)active=bb83Run?.previous||'pulse';for(const id of [bb83ID,bb97ID]){window.bbMissionCombatSlots?.remove(id);const i=guns.findIndex(g=>g.id===id);if(i>=0)guns.splice(i,1)}bb83Run=null;bb83Clicks=[];bb83Fault=false;const t=document.getElementById('bb83RewardToast');if(t)t.hidden=true}
const bb83Reset=resetWorld;resetWorld=function(...a){bb83Clear();return bb83Reset(...a)};
const bb83Lobby=lobby;lobby=function(...a){bb83Clear();return bb83Lobby(...a)};
// V97: forgiving, direction-independent jungle extraction and contract helipads.
const bb97PadBase=onHelipad;
function bb97PadNear(a,p){
 if(!a||!p)return false;
 const frontGate=Math.hypot(p.x-INSERT_DROP.x,p.z-INSERT_DROP.z)<7&&Math.abs(a.x-INSERT_BASE.gateX)<3.2&&Math.abs(a.z-INSERT_BASE.front)<3;
 if(Math.hypot(a.x-p.x,a.z-p.z)>9&&!frontGate)return false;
 const y=a.y||0,ground=floorAt(a.x,a.z,y+.12,.25);
 return Math.abs(y-ground)<.55&&Math.abs(y-(p.y||0))<2.4
}
onHelipad=function(a,p){
 if(bb97PadBase(a,p))return true;
 return map===JUNGLE_MAP&&mode==='play'&&bb97PadNear(a,p)
};
const bb97JobReach=jobReach;jobReach=function(p,...a){
 if(map===JUNGLE_MAP&&mode==='play'&&p&&/HELI.?PAD|HELICOPTER|EXTRACTION/.test(String(p.label||'').toUpperCase())&&bb83Foot()&&bb97PadNear(player,p))return true;
 return bb97JobReach(p,...a)
};
const bb97Overlay=drawHUDOverlay;drawHUDOverlay=function(c,...args){
 const out=bb97Overlay(c,...args);if(!bb83Enabled()||(map!==JUNGLE_MAP&&!bb105Gres()))return out;
 for(const a of bb83Run?.fieldDogs||[]){const p=project(V(a.x,a.y+1.4,a.z),c);if(p&&p.z>0&&p.x>8&&p.x<W-8&&p.y>12&&p.y<H-8){fx.font='800 12px system-ui';fx.textAlign='center';fx.fillStyle='#8affda';fx.fillText((a.fieldIndex?'ECHO':'SCOUT')+' · '+Math.round(a.hp??100)+'%'+((a.hp??100)<50?' · STEALTH':' · SCOUTING'),p.x,p.y)}}
 const a=bb83Run?.air;if(a){const p=project(V(a.x,a.y+2.7,a.z),c);if(p&&p.z>0&&p.x>8&&p.x<W-8&&p.y>12&&p.y<H-8){fx.font='800 12px system-ui';fx.textAlign='center';fx.fillStyle='#8affda';fx.fillText('FRIENDLY AIR SUPPORT',p.x,p.y)}}
 return out
};
const bb97EvacHUD=evacHUD;evacHUD=function(...a){const out=bb97EvacHUD(...a);const el=$('evacArrival');if(map===JUNGLE_MAP&&extractionRun?.evacWaiting&&el)el.textContent='HELICOPTER INBOUND · '+Math.max(0,Math.ceil(extractionRun.evacWaitLeft||0))+'s · STAY WITHIN 9m OF PAD';return out};


/* V95 — arcade jungle support damage, rope ladders and roof-safe parachutes. */
const bb95Pillar=b=>!!b&&['hqTrunk','hqPost','hqTowerLeg','canopy:trunk','canopy:post'].includes(b[6]);
const bb95Platform=b=>!!b&&['hqDeck','hqTowerDeck','hqRoof','hqTowerRoof','hqFactoryRoof','canopy:deck','canopy:roof'].includes(b[6]);
const bb95Attached=b=>!!b&&['hqWall','hqPost','hqRail','hqPanel','hqConsole','hqCrate','hqTowerRail','hqTowerLeg','hqTowerBrace','hqLabRack','hqLabBench','hqRoof','hqTowerRoof','hqFactoryRoof','hqWalkway','canopy:post','canopy:wall','canopy:roof','canopy:rail','canopy:bridge','canopy:ropeRail'].includes(b[6]);
const bb95Parts=()=>[...hqBlocks,...canopyParts,...riverHutParts];
const bb95On=()=>map===JUNGLE_MAP&&mode==='play'&&!finishResult&&(match!=='friend'||!!coopRun);
const bb95Top=b=>(b[5]||0)+b[3];
function bb95Supports(s,list){
 if(!bb95Platform(s))return [];
 const y=s[5]||0,top=bb95Top(s);
 return list.filter(b=>bb95Pillar(b)&&b[3]>=1.35&&Math.max(b[2],b[4])<2.1&&(b[5]||0)<y-.45&&(Math.abs(bb95Top(b)-y)<=Math.max(.55,top-y+.1)||s[6]==='canopy:deck'&&b[6]==='canopy:trunk'&&bb95Top(b)>=top)&&Math.abs(b[0]-s[0])<=s[2]/2+.14&&Math.abs(b[1]-s[1])<=s[4]/2+.14);
}
function bb95Ratio(supports,broken){return supports.length>=1&&supports.filter(broken).length>=Math.ceil(supports.length*.75)}
function bb95CheckSections(){
 if(!bb95On())return;
 const blocks=obstacles(),set=new Set(blocks),parts=bb95Parts();
 for(const s of parts){
  if(!bb95Platform(s)||!set.has(s)||window.bb74SupportAPI.broken(s))continue;
  const supports=bb95Supports(s,parts).filter(b=>set.has(b));
  if(!bb95Ratio(supports,window.bb74SupportAPI.broken))continue;
  const deck=['hqDeck','hqTowerDeck','canopy:deck'].includes(s[6]),base=Math.min(...supports.map(b=>b[5]||0)),top=bb95Top(s);
  const attached=deck?parts.filter(b=>b!==s&&set.has(b)&&bb95Attached(b)&&!window.bb74SupportAPI.broken(b)&&((['hqWalkway','canopy:bridge'].includes(b[6])&&Math.abs(bb95Top(b)-top)<.15&&Math.abs(b[0]-s[0])<=s[2]/2+b[2]/2+.35&&Math.abs(b[1]-s[1])<=s[4]/2+b[4]/2+.35)||((b[5]||0)>=top-.12&&(b[5]||0)<top+8&&Math.abs(b[0]-s[0])<=s[2]/2+.12&&Math.abs(b[1]-s[1])<=s[4]/2+.12))):[];
  const riders=[...new Set([s,...attached].flatMap(window.bb74SupportAPI.riders))];
  window.bb74SupportAPI.collapse(s,supports.map(b=>[b]),s[2]<s[4]?'x':'z',base,true);
  if(!window.bb74SupportAPI.broken(s))continue;
  for(const b of attached)window.bb74SupportAPI.breach(b);
  for(const a of riders)window.bb74SupportAPI.drop(a);
  announce(deck?'SUPPORTS LOST · PLATFORM SECTION COLLAPSED':'SUPPORTS LOST · ROOF SECTION COLLAPSED');
 }
}
function bb95PillarBlast(s,p,hit){
 if(!bb95On()||!window.bb95SupportAPI.treeWeapon(s))return;
 const radius=Math.min(3.2,Math.max(1.1,(s.blast||2.8)*.85));let count=0;
 const set=new Set(obstacles());
 for(const b of bb95Parts())if(bb95Pillar(b)&&set.has(b)&&!window.bb74SupportAPI.broken(b)&&window.bb95SupportAPI.treeHit(p,b,radius,hit?.wallBlock)){if(window.bb74SupportAPI.breach(b,p))count++}
 if(count){announce('SUPPORT DESTROYED · '+count);bb95CheckSections()}
}
function bb95Ladders(){
 const out=[],set=new Set(obstacles()),parts=bb95Parts();
 for(const deck of parts){
  if(!['hqDeck','hqTowerDeck','canopy:deck'].includes(deck[6])||!set.has(deck)||window.bb74SupportAPI.broken(deck))continue;
  for(const post of bb95Supports(deck,parts)){
   if(!set.has(post)||window.bb74SupportAPI.broken(post))continue;
   const dx=post[0]-deck[0],dz=post[1]-deck[1],alongX=deck[2]/2-Math.abs(dx)<deck[4]/2-Math.abs(dz),sign=Math.sign(alongX?dx:dz)||1,top=bb95Top(deck);
   const x=alongX?deck[0]+sign*(deck[2]/2+.38):post[0],z=alongX?post[1]:deck[1]+sign*(deck[4]/2+.38);
   const bottom=floorAt(x,z,(post[5]||0)+.7,.20);
   if(top-bottom<1.6||blocked(x,z,bottom,.31,1.7))continue;
   const end={x:x-(alongX?sign*1.14:0),z:z-(alongX?0:sign*1.14),y:top};
   if(blocked(end.x,end.z,top,.30,1.7)){// Try a short sideways step away from a pillar or rail.
    if(alongX)end.z+=dz>0?-1.25:1.25;else end.x+=dx>0?-1.25:1.25;
    if(blocked(end.x,end.z,top,.30,1.7))continue;
   }
   out.push({post,deck,x,z,bottom,top,end,alongX,sign});
  }
 }
 return out;
}
let bb95LadderRide=null,bb95LadderLock=0,bb95LadderCache=[],bb95LadderStamp=-1,bb95LadderMap=-1;
function bb95GetLadders(){
 if(bb95LadderMap!==map||bb95LadderStamp!==wallDamage.size){bb95LadderMap=map;bb95LadderStamp=wallDamage.size;bb95LadderCache=bb95Ladders()}
 return bb95LadderCache;
}
function bb95LadderMove(dt,mx,mz){
 if(!bb95On()||vehicleOn||hqRide||playerChute||insertionActive()||extractionMovie()||playerPitRescue||ownerPowerActive('fly')){bb95LadderRide=null;return false}
 if(bb95LadderRide){
  const r=bb95LadderRide,l=r.l;
  if(window.bb74SupportAPI.broken(l.post)||window.bb74SupportAPI.broken(l.deck)){bb95LadderRide=null;player.vy=-.3;return false}
  r.t=Math.min(1,r.t+dt/r.duration);
  const u=r.t,v=u<.12?u/.12:u>.87?(u-.87)/.13:1;
  const from=r.up?{x:l.x,z:l.z,y:l.bottom}:l.end,to=r.up?l.end:{x:l.x,z:l.z,y:l.bottom};
  if(u<.12)Object.assign(player,{x:from.x+(l.x-from.x)*v,z:from.z+(l.z-from.z)*v,y:from.y});
  else if(u<.87)Object.assign(player,{x:l.x,z:l.z,y:from.y+(to.y-from.y)*(u-.12)/.75});
  else Object.assign(player,{x:l.x+(to.x-l.x)*v,z:l.z+(to.z-l.z)*v,y:to.y});
  player.vy=0;player.crouched=false;
  if(u>=1){Object.assign(player,to,{vy:0});bb95LadderRide=null;bb95LadderLock=matchElapsed+1.2;announce(r.up?'ROPE LADDER · ON PLATFORM':'ROPE LADDER · ON GROUND')}
  return true;
 }
 if(matchElapsed<bb95LadderLock||Math.hypot(mx,mz)<.15||player.vy>.4)return false;
 const sy=Math.sin(player.yaw),cy=Math.cos(player.yaw),vx=cy*mx+sy*mz,vz=cy*mz-sy*mx;
 for(const l of bb95GetLadders()){
  if(window.bb74SupportAPI.broken(l.post)||window.bb74SupportAPI.broken(l.deck))continue;
  const up=Math.abs(player.y-l.bottom)<.45,down=Math.abs(player.y-l.top)<.45;if(!up&&!down)continue;
  const p=up?l:l.end,dist2=Math.hypot(player.x-p.x,player.z-p.z);
  if(dist2>1.10)continue;
  const tx=l.x-player.x,tz=l.z-player.z,d=Math.hypot(tx,tz);
  if(d>.18&&(vx*tx+vz*tz)/d<.16)continue;
  bb95LadderRide={l,up,t:0,duration:Math.max(1.4,(l.top-l.bottom)/2.9)};player.vy=0;announce(up?'CLIMBING ROPE LADDER':'DESCENDING ROPE LADDER');return true;
 }
 return false;
}
function bb95DrawLadders(){
 for(const l of bb95GetLadders()){
  if(window.bb74SupportAPI.broken(l.post)||window.bb74SupportAPI.broken(l.deck)||Math.hypot(l.x-player.x,l.z-player.z)>42)continue;
  const h=l.top-l.bottom+.18;
  for(const k of [-1,1])box(l.x+(l.alongX?0:k*.31),l.bottom,l.z+(l.alongX?k*.31:0),.055,h,.055,'#c4ac79');
  for(let y=l.bottom+.22;y<l.top;y+=.32)box(l.x,y,l.z,l.alongX?.10:.69,.066,l.alongX?.69:.10,'#a48050');
  box(l.x-(l.alongX?l.sign*.38:0),l.top+.05,l.z-(l.alongX?0:l.sign*.38),l.alongX?.85:.70,.075,l.alongX?.70:.85,'#b79a6d');
 }
}
function bb95RoofPoint(x,z,above){
 if(map!==JUNGLE_MAP||!Number.isFinite(above))return null;
 let best=null;
 for(const b of cityPhysicsNear(x,z,.20)){
  if(!bb95Platform(b)&&!['hqWalkway','canopy:bridge'].includes(b[6]))continue;
  if(wallIsBroken(b)||Math.abs(x-b[0])>b[2]/2-.08||Math.abs(z-b[1])>b[4]/2-.08)continue;
  const y=bb95Top(b);if(y>above+.06||y<.4||best&&best.y>=y||blocked(x,z,y,.31,1.78))continue;
  best={x,z,y};
 }
 return best;
}
queueMicrotask(()=>{
 const key=wallKey;wallKey=function(b){if(map===JUNGLE_MAP&&(bb95Pillar(b)||bb95Platform(b)||bb95Attached(b)))return b;return key(b)};
 // The HQ's decorative gable and tall tree crowns are drawn separately after its collider loop.
 const hqGeometry=jungleHQGeometry;jungleHQGeometry=function(...args){
  const capture=wallCapture;let after=vertices.length;
  wallCapture=function(block,start){capture(block,start);after=vertices.length};
  try{hqGeometry(...args)}finally{wallCapture=capture}
  const roof=hqBlocks.find(b=>b[6]==='hqRoof'&&b[0]===JUNGLE_HQ.x&&b[1]===JUNGLE_HQ.z);
  const crowns=hqBlocks.filter(b=>b[6]==='hqTrunk'&&b[3]>8);
  for(let i=after;i+17<vertices.length;i+=18){
   const x=(vertices[i]+vertices[i+6]+vertices[i+12])/3,y=(vertices[i+1]+vertices[i+7]+vertices[i+13])/3,z=(vertices[i+2]+vertices[i+8]+vertices[i+14])/3;
   const k=roof&&y>roof[5]-.08&&Math.abs(x-roof[0])<6.0&&Math.abs(z-roof[1])<5.0?roof:crowns.find(b=>y>bb95Top(b)-1.2&&Math.abs(x-b[0])<3.5&&Math.abs(z-b[1])<3.5);
   if(k){const last=wallCaptureRanges.at(-1);if(last?.key===k&&last.end===i)last.end=i+18;else wallCaptureRanges.push({key:k,start:i,end:i+18})}
  }
 };
 const cast=raycast;raycast=function(o,d,max,...a){const result=cast(o,d,max,...a);if(!bb95On()||!shots.some(s=>s.p===o&&s.d===d&&window.bb95SupportAPI.treeWeapon(s)))return result;
  let best=result.distance,bestTree=null;for(const b of bb95Parts()){if(!['canopy:trunk','hqTrunk'].includes(b[6])||b[3]<8||window.bb74SupportAPI.broken(b)||!obstacles().includes(b))continue;
   const t=rayBox(o,d,V(b[0]-3,bb95Top(b)-1.5,b[1]-3),V(b[0]+3,bb95Top(b)+3,b[1]+3),best);if(t<best-.0001){best=t;bestTree=b}}
  return bestTree?{distance:best,point:add(o,mul(d,best)),zone:'wall',normal:mul(d,-1),surfaceKind:bestTree[6],wallBlock:bestTree}:result;
 };
 const explosion=boom;boom=function(s,p,hit){const result=explosion(s,p,hit);bb95PillarBlast(s,p,hit);return result};
 let lastBreached=-1,lastArena=-1;
 const tick=update;update=function(dt){const out=tick(dt);if(bb95On()&&!paused){let n=0;for(const v of wallDamage.values())if(v.breached)n++;if(n!==lastBreached||lastArena!==map){lastBreached=n;lastArena=map;bb95CheckSections()}}else lastArena=-1;return out};
 const move=cityShortcutMove;cityShortcutMove=function(dt,mx,mz){return bb95LadderMove(dt,mx,mz)||move(dt,mx,mz)};
 const geometry=dynamicGeometry;dynamicGeometry=function(...a){const base=geometry(...a);if(!bb95On())return base;const old=vertices;vertices=[];try{bb95DrawLadders();const out=new Float32Array(base.length+vertices.length);out.set(base);out.set(vertices,base.length);return out}finally{vertices=old}};
 const reset=wallReset;wallReset=function(...a){bb95LadderRide=null;bb95LadderLock=0;bb95LadderStamp=-1;bb95LadderCache=[];return reset(...a)};
 const emergency=window.bb95SupportAPI.emergency;window.bb95SupportAPI.setEmergency((origin,safe)=>bb95RoofPoint(origin.x,origin.z,(origin.y||0)-1.2)||emergency(origin,safe));
 const chute=tickPlayerChute;tickPlayerChute=function(dt){
  const c=playerChute;if(map!==JUNGLE_MAP||!c||c.bb64Zip||!c.goal||!Number.isFinite(c.duration)||c.duration<=0)return chute(dt);
  // A roof destroyed while descending must not remain a floating landing target.
  if(c.goal.y>.4&&!window.bb95SupportAPI.footPoint(c.goal.x,c.goal.z,c.goal.y)){const low=bb95RoofPoint(c.goal.x,c.goal.z,player.y)||emergency(c.goal,null);c.origin={x:player.x,z:player.z,y:player.y};c.goal=low;c.t=0;c.duration=clamp((player.y-low.y)/4,1,5)}
  const u=clamp((c.t+Math.max(0,dt))/c.duration,0,1),drift=Math.min(1,u*2.8);
  const x=c.origin.x+(c.goal.x-c.origin.x)*drift,z=c.origin.z+(c.goal.z-c.origin.z)*drift,ny=Math.max(c.goal.y,c.origin.y+(c.goal.y-c.origin.y)*u+Math.sin(Math.PI*u)*.6);
  const landing=bb95RoofPoint(x,z,player.y+.07);
  if(landing&&ny<=landing.y+.045&&player.y>=landing.y-.06){window.bb95SupportAPI.restoreFoot(landing,'',3);announce('PARACHUTE LANDING · ON ROOF / PLATFORM');return true}
  return chute(dt);
 };
});

/* V105 — Gresford: Hope-style route checkpoints and two mission recruit dogs. */
function bb107CheckpointContains(p){return !!p&&Math.abs(player.x-p.x)<=1.5&&Math.abs(player.z-p.z)<=1.5&&Math.abs((player.y||0)-(p.y||0))<1.6}
function bb105Contains(p){return bb107CheckpointContains(p)}
function bb105Plaque(x,y,z,yaw,label,step=.12,w=0){
 const start=vertices.length,width=w||label.length*4*step+.35,h=step*5+.36;
 // Narrow backing strips avoid painter-order masking on angled signs.
 const count=Math.ceil(width/.16),sw=width/count;
 for(let j=0;j<count;j++)box(-width/2+(j+.5)*sw,0,0,sw+.006,h,.17,'#1e2428');
 box(0,0,.08,width+.12,.065,.16,'#d8b838');box(0,h-.06,.08,width+.12,.065,.16,'#d8b838');
 for(const k of [-1,1])box(k*(width/2+.02),0,.08,.06,h,.16,'#d8b838');
 for(let i=0;i<label.length;i++){const g=bb105Glyphs[label[i]];if(!g)continue;for(let row=0;row<5;row++)for(let col=0;col<3;col++)if(g[row]&(1<<(2-col)))box(-(-label.length*2*step+i*4*step+col*step+step*.5),.18+(4-row)*step,.24,step*.88,step*.88,.075,'#ffdf29')}
 const c=Math.cos(yaw),s=Math.sin(yaw);for(let i=start;i<vertices.length;i+=6){const X=vertices[i],Z=vertices[i+2];vertices[i]=x+X*c+Z*s;vertices[i+1]+=y;vertices[i+2]=z-X*s+Z*c}
}
function bb105CheckpointMesh(p,dogIndex,reward){
 const col='#ffdf22',black='#202326',h=.12;
 for(const k of [-1,1]){
  box(p.x+k*1.5,p.y+h+.01,p.z,.12,.05,3,col);box(p.x,p.y+h+.01,p.z+k*1.5,3,.05,.12,col);box(p.x+k*3,p.y+h,p.z,.30,.08,6,black);box(p.x,p.y+h,p.z+k*3,6,.08,.30,black);
  for(let i=0;i<12;i+=2){const u=-2.75+i*.5;box(p.x+k*3,p.y+h+.082,p.z+u,.31,.025,.49,col);box(p.x+u,p.y+h+.082,p.z+k*3,.49,.025,.31,col)}
  for(const j of [-1,1]){const x=p.x+k*3,z=p.z+j*3;box(x,p.y+h,z,.41,1.65,.41,black);for(const y of [.25,.85,1.42])box(x,p.y+h+y,z,.43,.22,.43,col)}
 }
 const y=p.y+3.65+Math.sin(matchElapsed*3)*.16;box(p.x,y,p.z,.58,.58,.58,col,Math.PI/4+matchElapsed*.45);
 let sx=p.x+2.45,sz=p.z+2.45;for(const [dx,dz] of [[2.45,2.45],[-2.45,2.45],[2.45,-2.45],[-2.45,-2.45]]){const x=p.x+dx,z=p.z+dz;if(!blocked(x,z,p.y,.25,3.3)){sx=x;sz=z;break}}const yaw=Math.atan2(player.x-sx,player.z-sz);
 box(sx,p.y+.04,sz,.28,3.26,.28,'#3e474a');box(sx,p.y+.08,sz,.46,.12,.46,black);
 bb105Plaque(sx,p.y+2.45,sz,yaw-.10,'CHECK',.12,2.8);
 bb105Plaque(sx,p.y+1.48,sz,yaw+.10,'POINT',.12,2.8);
 box(p.x,p.y+.18,p.z,.82,.42,.82,black);box(p.x,p.y+.60,p.z,.88,.15,.88,col);
 if(reward){const x=p.x-1.25,z=p.z+1.35;dogModel(bb93FieldActor({x,z,y:floorAt(x,z,p.y+.3,.25)},dogIndex),bb93FieldKit(dogIndex));box(p.x+1.15,p.y+.16,p.z+1.25,.76,.32,.54,'#25363e');box(p.x+1.15,p.y+.48,p.z+1.25,.65,.11,.38,'#ffdb33');box(p.x+1.15,p.y+.60,p.z+1.25,.23,.17,.82,'#7595a6')}

}

function bb105Gres(){return mode==='play'&&match==='gauntlet'&&!!window.bbFieldContext?.isGresford()}
const bb105Glyphs={C:[7,4,4,4,7],H:[5,5,7,5,5],E:[7,4,6,4,7],K:[5,5,6,5,5],P:[7,5,7,4,4],O:[7,5,5,5,7],I:[7,2,2,2,7],N:[5,7,7,7,5],T:[7,2,2,2,2]};
const bb105Nav=objectiveNavHUD;objectiveNavHUD=function(...a){const out=bb105Nav(...a);if(bb105Gres()&&bb83Run?.marker&&!finishResult&&$('objectiveNavName'))$('objectiveNavName').textContent='CHECKPOINT';return out};

/* V108: distinct original robot chassis for Gresford and Hope. */
const bb108ModelPrior=robotModel;
robotModel=function(b,...args){
 const api=window.bb109RobotRenderAPI;if(!api||!b||b.bb108Robot==null||!b.hp||b.hp<=0||!api.allowed(b)||typeof player==='undefined'||!player||dist(b,player)>82)return bb108ModelPrior(b,...args);
 if(b.gresTool){const result=bb108ModelPrior(b,...args);local(b,0,1.84,-.17,.40,.13,.28,b.id%2?'#ffb35c':'#73d9df');return result}
 const i=b.bb108Robot%4,a={...b,yaw:b.yaw||0,poseHeight:b.poseHeight||1},body=b.flash>0?'#fff1a6':b.freeze>0?'#92e5ff':b.armor||'#75838a',metal='#687a86',dark='#26343d',glow=['#65e8ff','#ffc55b','#c2f979','#fa8666'][i],width=[.66,1.05,.83,.76][i],head=[.48,.61,.73,.50][i],gait=api.gait(b);
 for(const k of [-1,1]){const f=gait[k===1?1:0];api.leg(a,k*width*.28,.66,f,i===1?.20:.13,metal,dark,i===1?.45:.33);local(a,k*(width/2+.12),.72,.035-f.z*.24,i===1?.37:.24,.61,.35,body)}
 local(a,0,.60,0,width,.79,i===1?.68:.49,body);local(a,0,.91,.30,width*.64,.17,.09,dark);local(a,0,.94,.36,width*.48,.075,.06,glow);local(a,0,1.38,.02,head,.54,i===2?.70:.49,metal);local(a,0,1.63,.30,head*.84,.14,.10,dark);
 if(i===2){for(const k of [-1,0,1])local(a,k*.20,1.66,.36,.10,.09,.055,glow);local(a,0,1.91,0,.07,.34,.07,metal);local(a,0,2.22,0,.16,.15,.16,glow)}
 else local(a,0,1.66,.36,head*.62,.065,.05,glow);
 if(i===1){for(const k of [-1,1]){local(a,k*.66,1.12,0,.43,.31,.59,body);local(a,k*.55,.97,.42,.26,.25,.88,dark)}}
 else if(i===3){for(const k of [-1,1]){local(a,k*.38,1.30,-.14,.25,.40,.35,body);local(a,k*.45,1.12,.45,.18,.14,.71,dark)}local(a,0,1.96,-.14,.33,.12,.31,body);local(a,0,.82,-.35,.48,.58,.27,dark)}
 else local(a,width*.53,.98,.40,.19,.19,.71,dark);
};

/* V110 — friendly-fire placards, shared by standard operators and Hope's two custom allies. */
const bb110FriendlyPrior=friendlyShotHit;
friendlyShotHit=function(a,serial){if(!a)return;const first=a.bb110WarnUntil<=matchElapsed||!a.bb110WarnUntil;a.bb110WarnUntil=matchElapsed+4;
 if(a.name)bb110FriendlyPrior(a,serial);if(first)announce('WE ARE UR TEAM!')};
const bb110RayPrior=raycast;
raycast=function(o,d,max=60,targets=bots,includeWildlife=false,includeAllies=false){
 const r=bb110RayPrior(o,d,max,targets,includeWildlife,includeAllies);
 if(!includeAllies)return r;
 let best=r.distance,who=null,zone=null;
 for(const a of window.bb110HopeAllies?.()||[]){const hit=robotRayHit(o,d,{...a,hp:100,scale:1,humanEnemy:true},best);if(hit.zone&&hit.distance<best){best=hit.distance;who=a;zone=hit.zone}}
 return who?{distance:best,ally:who,bot:null,core:null,animal:null,vehicle:null,fortGate:null,point:add(o,mul(d,best)),zone,normal:mul(d,-1)}:r;
};
const bb110OperatorPrior=operatorHeroModel;
operatorHeroModel=function(a,...args){
 if(!a||!(a.bb110WarnUntil>matchElapsed)||!window.bb110TeamPlacard)return bb110OperatorPrior(a,...args);
 const pose={...a,yaw:Math.atan2(player.x-a.x,player.z-a.z),moving:false};
 humanModel(pose,operatorOutfit(a),0,false);window.bb110TeamPlacard(a);
};


/* V111 – shared arcade canine running tackles. No attacks on friendly or protected actors. */
function bb111Hostile(b){
 return !!(b&&b.hp>0&&!b.ally&&!b.escort&&!b.civilian&&!b.cityMayor&&!b.boundMayor&&!b.bbRCScientist&&!b.bb74Resident&&!b.tribeAwait&&!b.tribeBoss&&!b.finaleReserved&&!b.bbDealerNet&&!b.bbRCSurrender&&!(b.captureT>0)&&!b.finaleHunter&&!b.giantHunter&&!b.raceCar&&!b.cityCombatVehicle&&!b.fortGunner&&!b.canopyGuard&&!b.canyonEdgeGuard&&!b.treePlatformFall&&!b.canyonFall&&!b.ringFighter&&!b.friendDuelAvatar&&!morfiaBossLocked(b));
}
function bb111Combat(){if(mode!=='play'||paused||finishResult||coopRun)return false;const c=window.bbFieldContext;if(c?.hopeOn())return !!c.hopeFight();if(c?.isGresford())return true;return !['friend','race','clay','parkour','ring','practice'].includes(match)}
function bb111ResetCharge(a){a.runup=0;a.bb111Tried=false;a.bb111Target=null;a.bb111Leap=null;a.leap=0}
function bb111StartLeap(a,b){
 if(!bb111Hostile(b)||b.bb111Down||b.bb111DownUntil>matchElapsed||Math.abs(b.y-a.y)>.85)return false;
 const d=dist(a,b),head=b.y+1.60*(b.scale||1);if(d>3.35||d<1.25||!lineClear(V(a.x,a.y+.62,a.z),V(b.x,head,b.z)))return false;
 const dx=(b.x-a.x)/d,dz=(b.z-a.z)/d;
 a.bb111Leap={b,t:0,x:a.x,z:a.z,y:a.y,dx,dz,height:Math.max(.8,Math.min(2.1,(head-a.y-.62)/.84)),hit:false};
 a.yaw=Math.atan2(dx,dz);a.leapT=a.bounceT=0;a.runup=0;a.cd=1.8;a.bb111AttackCD=1.8;a.gunFlash=0;return true
}
function bb111Attempt(a,b){
 if(!bb111Combat()||a.bb111Tried||(a.runup||0)<3||dist(a,b)>3.1||dist(a,b)<1.35||!bb111Hostile(b))return false;
 if(b.bb111Down||b.bb111DownUntil>matchElapsed||Math.abs(b.y-a.y)>.85||!lineClear(V(a.x,a.y+.62,a.z),V(b.x,b.y+1.60*(b.scale||1),b.z)))return false;
 a.bb111Tried=true;return Math.random()<.5&&bb111StartLeap(a,b)
}
function bb111LeapTick(a,dt){
 const q=a.bb111Leap;if(!q)return false;
 if(!bb111Combat()){bb111ResetCharge(a);return false}
 const b=q.b,prev=q.t;q.t=Math.min(1,q.t+dt/.50);const t=q.t;
 const h=Math.sin(Math.PI*t)*q.height,old=a.leap||0;
 if(!q.hit&&bb111Hostile(b)){
  const d=Math.hypot(b.x-q.x,b.z-q.z)||1,u=Math.min(1,t/.68),reach=Math.max(0,d-.68),x=q.x+(b.x-q.x)/d*reach*u,z=q.z+(b.z-q.z)/d*reach*u;
  if(!blocked(x,z,a.y+h,.28,.65)&&lineClear(V(a.x,a.y+old+.42,a.z),V(x,a.y+h+.42,z))){a.x=x;a.z=z;a.yaw=Math.atan2(b.x-x,b.z-z)}else{bb111ResetCharge(a);return true}
  if(t>=.68&&prev<.68&&dist(a,b)<1.35&&lineClear(V(a.x,a.y+h+.62,a.z),V(b.x,b.y+1.60*(b.scale||1),b.z))){
   q.hit=true;const hp=b.hp,amount=Math.round(Math.min(155,b.maxHp||100)*.20),point=V(b.x,b.y+1.60*(b.scale||1),b.z);
   hitBot(b,amount,false,false,'dog-charge',false,{point,zone:'body'});
   if(b.hp>0&&b.hp<hp){b.bb111Down={t:0,dx:q.dx,dz:q.dz};b.bb111DownUntil=matchElapsed+3.0;b.dogImmune=Math.max(b.dogImmune||0,2.1);b.cooldown=Math.max(b.cooldown||0,1.9)}
   if(b.hp<hp){sound(105,'triangle',.13,.035)}
  }
 }
 a.leap=Math.max(0,h);a.walk+=dt*14;
 if(t>=1){a.bb111Leap=null;a.leap=0;a.runup=0;a.bb111Tried=false;a.bb111Target=null;a.y=floorAt(a.x,a.z,a.y+.15,.28)}
 return true
}
function bb111FieldAttack(a,dt,filter){
 a.bb111AttackCD=Math.max(0,(a.bb111AttackCD||0)-dt);
 if(!bb111Combat()||(a.hp??100)<50){bb111ResetCharge(a);return false}
 if(a.bb111Leap)return bb111LeapTick(a,dt);
 const candidates=bots.filter(b=>bb111Hostile(b)&&filter(b)&&!b.bb111Down&&dist(b,player)<36&&dist(a,b)<31&&Math.abs(b.y-a.y)<2.2);
 const b=candidates.sort((p,q)=>dist(a,p)-dist(a,q))[0];
 if(!b||dist(a,player)>32){bb111ResetCharge(a);return false}
 if(a.bb111Target!==b){a.runup=0;a.bb111Tried=false;a.bb111Target=b}
 const d=dist(a,b),clear=lineClear(V(a.x,a.y+.5,a.z),V(b.x,b.y+.85,b.z));if(a.bb111AttackCD<=0&&bb111Attempt(a,b))return true;
 if(d>1.20||!clear){const before=dist(a,b);bb112DogMove(a,b,dt,11.6);const progress=before-dist(a,b);a.runup=progress>0?Math.min(8,(a.runup||0)+progress):Math.max(0,(a.runup||0)-dt*2);if(a.bb111AttackCD<=0)bb111Attempt(a,b);return true}
 if(a.bb111AttackCD<=0){a.bb111AttackCD=.62;a.yaw=Math.atan2(b.x-a.x,b.z-a.z);hitBot(b,18,false,false,'companion',false,{point:V(b.x,b.y+.55,b.z),zone:'body'});a.runup=0;a.bb111Tried=false}
 return true
}
const bb111BotPrior=updateBot;
updateBot=function(b,dt){
 const k=b?.bb111Down;if(!k||b.hp<=0){if(k)delete b.bb111Down;return bb111BotPrior(b,dt)}
 if(!bb111Combat()){delete b.bb111Down;return bb111BotPrior(b,dt)}
 k.t+=dt;b.walk=0;b.moving=false;b.flash=Math.max(0,(b.flash||0)-dt);
 if(k.t<.32){const step=Math.min(dt,.32-k.t+dt)*4.8,x=b.x+k.dx*step,z=b.z+k.dz*step,y=floorAt(x,z,b.y+.30,robotRadius(b));
  if(Math.abs(y-b.y)<.42&&!blocked(x,z,y,robotRadius(b),robotHeight(b))&&!(map===JUNGLE_MAP&&inRiver(x,z)&&y<.3)){b.x=x;b.z=z;b.y=y}}
 if(k.t>=1.65){delete b.bb111Down;b.cooldown=Math.max(b.cooldown||0,.3)} 
};
const bb111RobotPrior=robotModel;
robotModel=function(b,...args){
 const k=b?.bb111Down;if(!k||b.hp<=0)return bb111RobotPrior(b,...args);
 const first=vertices.length,result=bb111RobotPrior(b,...args);
 if(vertices.length<=first)return result;
 const angle=Math.PI/2*(k.t<.30?Math.min(1,k.t/.30):k.t<1.05?1:Math.max(0,1-(k.t-1.05)/.60)),sn=Math.sin(angle),cs=Math.cos(angle);let minY=Infinity;
 for(let i=first;i<vertices.length;i+=6){const yy=vertices[i+1]-b.y,along=(vertices[i]-b.x)*k.dx+(vertices[i+2]-b.z)*k.dz,n=yy*sn+along*(cs-1);vertices[i]+=k.dx*n;vertices[i+2]+=k.dz*n;vertices[i+1]=b.y+yy*cs-along*sn;minY=Math.min(minY,vertices[i+1])}
 if(minY<b.y)for(let i=first+1;i<vertices.length;i+=6)vertices[i]+=b.y-minY;
 return result
};

updateDogOne=function(dt){
const a=dogActor;if(!a||!player||a.state==='lost')return;dog.aggression=dog.health<50?3:10;if(a.bb111Leap&&(a.state!=='active'||dog.health<50||a.called||!bb111Combat()))bb111ResetCharge(a);
a.attackWait=Math.max(0,(a.attackWait||0)-dt);a.hurtT=Math.max(0,(a.hurtT||0)-dt);a.safeT=Math.max(0,(a.safeT||0)-dt);a.voiceCD=Math.max(0,(a.voiceCD||0)-dt);a.hurtVoiceCD=Math.max(0,(a.hurtVoiceCD||0)-dt);a.pantCD=Math.max(0,(a.pantCD||0)-dt);a.howlCD=Math.max(0,(a.howlCD||0)-dt);a.whistleCD=Math.max(0,(a.whistleCD||0)-dt);
a.barkT=Math.max(0,(a.barkT||0)-dt);a.barkCD=(a.barkCD??rand(9,23))-dt;if(a.barkCD<=0){a.barkCD=rand(16,32);if(['active','called'].includes(a.state)&&!(a.downT>0))dogVoice('idle',a)}
if(a.state==='carried'){dogCarry(a,dt);return}
if(a.state==='rescue'){if(dogPickup(a))return;a.rescueT=Math.max(0,a.rescueT-dt);if(a.rescueT<=0)dogLost(a);return}
if(a.state==='latched'){const b=bots.find(b=>b.id===a.latchTarget&&b.hp>0);if(!b){dogUnlatch(a);return}a.latchT=Math.max(0,a.latchT-dt);dogLatchPose(a,b);
const ticks=Math.min(2,Math.floor((1-a.latchT+1e-6)*2)),newTicks=ticks-(a.latchTicks||0);
if(newTicks>0){a.latchTicks=ticks;const damage=newTicks*(a.latchDamage||3),p=V(a.x+Math.sin(a.yaw)*.65,a.y+.48,a.z+Math.cos(a.yaw)*.65);if(a.latchGear==='dogTeeth'){b.flash=.12;sparkAt(p,'#87edff',3)}else hitBot(b,damage,false,false,a.latchGear||'companion',false,{zone:a.latchZone,point:p})}
if(a.latchT<=.500001&&b.dogGrabCD<=0&&robotCanThrowDog(b,true)){throwDogOff(a,b);return}
if(b.hp<=0||a.latchT<.0001)dogUnlatch(a);return}
if(a.state==='held'){const b=bots.find(b=>b.id===a.grabber);if(!robotCanThrowDog(b)){if(b)b.dogHolding=false;a.state=a.called?'called':'active';if(a.carryRequested)dogRetreat();a.safeT=1.6;a.leap=0;a.y= Math.max(0,floorAt(a.x,a.z,a.y+.05,.34));announce(dog.name.toUpperCase()+' · FREED!');dogVoice('free',a);return}
const sc=b.scale||1,px=b.x+Math.sin(b.yaw)*.68*sc,pz=b.z+Math.cos(b.yaw)*.68*sc,py=b.y+.82*sc;if(!blocked(px,pz,py,.34,.87)){a.x=px;a.z=pz;a.y=py}else{a.x=b.x;a.z=b.z;a.y=b.y+.82*sc}a.yaw=b.yaw;a.holdT-=dt;
if(a.holdT<=0)throwDogOff(a,b);return}
if(a.state==='thrown'){
a.throwT=Math.min(a.throwDuration,a.throwT+dt);const t=a.throwT/a.throwDuration;Object.assign(a,dogThrowArc(a,t));
if(t>=1){Object.assign(a,a.throwTo);a.state='throwRecover';a.throwRecoverT=2;a.walk=0;a.safeT=Math.max(a.safeT,2.05);announce(dog.name.toUpperCase()+' · LANDED SAFELY · 2s RECOVERY')}
return}
if(a.state==='throwRecover'){
a.throwRecoverT=Math.max(0,a.throwRecoverT-dt);a.walk=0;if(a.throwRecoverT>1e-6)return;
if(dog.health<=25){dogEmergency(a);return}
if(a.carryRequested){dogRetreat();return}
a.state=dog.health<=40?'evade':a.called?'called':'active';a.cd=.2;a.throwReturnT=a.state==='active'?10:0;a.path=[];a.nav=0;a.safeT=.45;announce(dog.name.toUpperCase()+' · '+(a.state==='active'?'BACK IN ACTION!':a.state==='evade'?'RANGED SUPPORT ONLY':'RETURNING TO YOU'));return}
if(a.state==='retreat'){updateDogRetreat(a,dt);return}if(a.state==='hiding'){if(dist(a,player)<5&&Math.abs(a.y-player.y)<1.35){a.state='retreat';a.seekCover=false;a.escapeT=0;a.hidingGoal=a.followGoal=null;a.path=[];a.nav=0}return}
if(a.state==='resting'){if(!dogPickup(a))dogRest(a,dt);return}
if(a.downT>0){a.downT=Math.max(0,a.downT-dt);a.walk=0;return}
if(a.bb111Leap){bb111LeapTick(a,dt);return}
if(a.bounceT>0){dogBounceUpdate(a,dt);return}
if(dog.health<50&&a.state==='active')a.state='evade';if(dog.health<50&&a.state==='called')a.state='evade';if(a.called&&a.state==='active')a.state='called';
if(a.state==='called'){a.cd=Math.max(a.cd,1);a.gunFlash=0;a.leap=a.leapT=0;dogFollow(a,dt,false);return}
a.gunCD=Math.max(0,(a.gunCD||0)-dt);a.gunFlash=Math.max(0,(a.gunFlash||0)-dt);const gun=dogGear(dog.gun)||(a.state==='evade'?{id:'dogReserve',dmg:5,range:9,rate:2.4,color:'#58e8ff'}:null);
if(gun&&a.gunCD<=0){const range=(gun.range+dogSkill('focus')*.75)*(breedSpec().range||1),o=V(a.x,a.y+.86+(a.leap||0),a.z);let target=bots.filter(b=>b.hp>0&&!b.tribeBoss&&!morfiaBossLocked(b)&&dist(a,b)<range&&(a.state==='evade'||dist(player,b)<(6+(dog.aggression||8)*3)*(breedSpec().range||1))).sort((x,y)=>dist(a,x)-dist(a,y)).find(b=>{const p=V(b.x,b.y+1.0*(b.scale||1),b.z);return lineClear(o,p)&&!smokeBlocks(o,p)});
a.gunCD=target?Math.max(1.5,gun.rate*1.35*(1-dogSkill('focus')*.04)*(breedSpec().shot||1)):.25;
if(target){let p=V(target.x,target.y+1.0*(target.scale||1),target.z),d=unit(sub(p,o)),r=raycast(o,d,Math.min(range,len(sub(p,o))+.7));a.gunYaw=Math.atan2(d.x,d.z);if(r.bot&&bots.includes(r.bot)&&r.bot.hp>0){a.gunFlash=.12;addTrace(o,r.point,gun.color,.17,2.1);if(gun.freeze)dogStunOnce(r.bot);hitBot(r.bot,Math.round(gun.dmg*.7+dogSkill('logic')),false,false,gun.id,false,r);sound(gun.id==='dogFrost'?520:gun.id==='dogArc'?195:340,'triangle',.08,.028)}}}
if(a.state==='evade'){const threat=bots.filter(b=>b.hp>0).sort((b,c)=>dist(a,b)-dist(a,c))[0];if(!a.evadeGoal||dist(a,a.evadeGoal)<.8||(a.evadeCD||0)<=0){const t=threat?Math.atan2(a.x-threat.x,a.z-threat.z):player.yaw;a.evadeGoal=safeGround(clamp(a.x+Math.sin(t+rand(-1.2,1.2))*5,-LIMIT+2,LIMIT-2),clamp(a.z+Math.cos(t+rand(-1.2,1.2))*5,-LIMIT+2,LIMIT-2));if(dist(a,player)>16)a.evadeGoal=dogOwnerSpot(a,false);a.evadeCD=2.7;a.path=[];a.nav=0}a.evadeCD-=dt;dogMoveTo(a,a.evadeGoal,dt,5.1);return}
a.cd=Math.max(0,a.cd-dt);a.leapT=Math.max(0,a.leapT-dt);a.leap=a.leapT?Math.sin(a.leapT/.48*Math.PI)*.62:0;
a.throwReturnT=Math.max(0,(a.throwReturnT||0)-dt);const returnTarget=a.throwReturnT>0?bots.find(b=>b.id===a.throwReturn&&b.hp>0&&b.y<.8):null;if(!returnTarget||dist(a,returnTarget)<2.1)a.throwReturnT=0;
const aggression=dog.aggression||8,range=(6+aggression*3)*(breedSpec().range||1),near=returnTarget||bots.filter(b=>bb111Hostile(b)&&!b.bb111Down&&b.y<.8&&dist(player,b)<range).sort((x,y)=>dist(a,x)-dist(a,y))[0];
const target=near&&(aggression===10||a.cd<(dog.boots?2.5:1.0))?near:null,goal=target||bb112ScoutGoal({fieldIndex:dogContext%2,hp:dog.health,maxHp:100})||dogOwnerSpot(a,false);
const d=dist(a,goal);if(!target||a.runTarget!==target.id){a.runup=0;a.bb111Tried=false;a.runTarget=target?.id}
if(d>2&&a.pantCD<=0&&!target){dogPant(a);a.pantCD=rand(7,13)}
if(!target&&d<=2&&a.howlCD<=0&&a.voiceCD<=0){dogVoice('howl',a);a.howlCD=rand(28,50)}
if(d>(target?1.12:.8)){
a.nav-=dt;const direct=lineClear(V(a.x,.42,a.z),V(goal.x,.42,goal.z));
if(direct)a.path=[];else if(a.nav<=0){a.path=cachedPathfind(a,goal);a.nav=.7}
while(a.path.length&&dist(a,a.path[0])<.45)a.path.shift();
const point=a.path[0]||goal,dx=point.x-a.x,dz=point.z-a.z,len2=Math.hypot(dx,dz);
if(len2>.02){const speed=(7.3+dog.training*.22+dogSkill('memory')*.18)*(breedSpec().speed||1);a.yaw=Math.atan2(dx,dz);const before=dist(a,goal),ox=a.x,oz=a.z;translate(a,dx/len2*Math.min(speed*dt,len2),dz/len2*Math.min(speed*dt,len2),.35);a.walk+=dt*12;if(target){const gain=before-dist(a,goal),travel=Math.hypot(a.x-ox,a.z-oz);a.runup=gain>.001?Math.min(8,(a.runup||0)+Math.min(travel,gain)):Math.max(0,(a.runup||0)-2*dt)}}
}
a.y=Math.max(floorAt(a.x,a.z,a.y+.06,.34),a.y-dt*4);if(target&&a.cd<=0&&bb111Attempt(a,target)){dogVoice('attack',a);return}
if(target&&a.cd<=0&&!(target.dogImmune>0)&&dist(a,target)<1.65&&lineClear(V(a.x,.55,a.z),V(target.x,target.y+.75,target.z))){
a.runup=0;a.bb111Tried=false;a.leapT=.48;dogVoice('attack',a);a.yaw=Math.atan2(target.x-a.x,target.z-a.z);a.cd=(2.2-dog.training*.08)*(dog.armor==='dogKnight'?.65:dog.armor==='alloy'?.75:dog.armor==='vest'?.9:1)*(1-dogSkill('memory')*.07)*(breedSpec().cd||1);
const n=a.attackIndex=(a.attackIndex||0)+1,gear=dog.teeth&&dog.horn?(n%2?dog.teeth:dog.horn):dog.teeth||dog.horn||'companion',zone=['leg','arm'][Math.floor((n-1)/(dog.teeth&&dog.horn?2:1))%2],scale=target.scale||1,p=V(target.x,target.y+(zone==='leg'?.35:zone==='arm'?1.03:.8)*scale,target.z);
if(zone==='arm'){p.x+=Math.cos(target.yaw||0)*.54*scale;p.z-=Math.sin(target.yaw||0)*.54*scale}
const damage=(8+dog.training*.8+dogSkill('logic')+(dog.weapon==='ion'?16:dog.weapon==='pulse'?8:0)+(gear==='dogHorn'?13:0))*(breedSpec().damage||1);
if(gear==='dogTeeth'&&!taserRobot(target,1,p,zone))return;
dogLatch(a,target,zone,gear,gear==='dogTeeth'?12:damage);announce(dog.name.toUpperCase()+' · '+(gear==='dogTeeth'?'TASER GRIP':gear==='dogHorn'?'SPIKE GRIP':'BITE GRIP')+' · '+zone.toUpperCase()+' · 1s');sound(gear==='dogTeeth'?690:gear==='dogHorn'?145:380,'triangle',.13,.03);
}
};

const bb111DogStartPrior=dogStartOne;dogStartOne=function(...a){dog.aggression=10;const out=bb111DogStartPrior(...a);if(dogActor){dogActor.cd=0;dogActor.gunCD=0;dogActor.attackWait=Math.min(1,dogActor.attackWait||0)}return out};

/* V112 — forward scouting, health-aware checkpoint companions. */
function bb112DogWalkable(x,z,baseY){const y=floorAt(x,z,baseY+.35,.28);if(!Number.isFinite(y)||Math.abs(y-baseY)>1||blocked(x,z,y,.28,.8)||(map===JUNGLE_MAP&&inRiver(x,z)&&y<.3))return null;return {x,z,y}}
/* V114 — checkpoint dogs independently pursue hostile game NPCs.
   The player is a moving leash anchor, not a formation destination during combat. */
const BB114_DOG_MIN=2.25,BB114_DOG_MAX=50;
function bb114DogTarget(b,filter){
 if(!b||!(b.hp>0)||b.ally||b.escort||b.civilian||b.captureT>0||b.bb111Down||!filter(b))return false;
 const context=window.bbFieldContext;
 if(context?.hopeOn())return !!context.hopeDogTarget?.(b);
 return bb111Hostile(b)&&!b.gresEscape&&!b.gresEscaped;
}
function bb112ScoutGoal(a){
 const i=a.hopeDog??a.fieldIndex??0,side=i%2===0?-1:1,stealth=(a.hp??100)<50;
 const f=stealth?-6:9,heading=player.yaw,options=[[f,side*3],[f,side*6],[f,-side*5],[0,side*8],[-f,side*4],[0,-side*5],[3,side*3],[-3,side*3]];
 for(const [forward,lateral] of options){
  const p=bb112DogWalkable(player.x+Math.sin(heading)*forward+Math.cos(heading)*lateral,player.z+Math.cos(heading)*forward-Math.sin(heading)*lateral,player.y);
  if(p&&dist(p,player)>=BB114_DOG_MIN)return p
 }
 return null;
}
function bb114DogStandOff(a,b){
 const dp=dist(b,player);
 // Melee near the player is replaced with a flanking firing position.
 if(dp>=4.0&&dp<=47.5)return b;
 let heading=dp<.1?player.yaw:Math.atan2(b.x-player.x,b.z-player.z);
 const ring=dp<4?4.7:47.0,side=(a.hopeDog??a.fieldIndex??0)%2?1:-1;
 if(dp<4)heading+=side*.95;
 for(const turn of [0,side*.5,-side*.5,side*1.1,-side*1.1,Math.PI]){
  const angle=heading+turn,x=player.x+Math.sin(angle)*ring,z=player.z+Math.cos(angle)*ring;
  const p=bb112DogWalkable(x,z,a.y);
  if(p)return p
 }
 return bb112ScoutGoal(a);
}
function bb112DogMove(a,goal,dt,speed){
 if(!goal||dist(a,goal)<.24){a.walk=0;return false}
 const d=dist(a,goal),angle=Math.atan2(goal.x-a.x,goal.z-a.z),oldRange=dist(a,player);
 const direct=lineClear(V(a.x,a.y+.55,a.z),V(goal.x,(goal.y??a.y)+.65,goal.z));
 const side=(a.hopeDog??a.fieldIndex??0)%2?1:-1;
 // A small-radius path is only requested after the local steering has stalled.
 if(direct&&(a.bb114Stuck||0)<.38){a.bb112Path=[]}
 else if((a.bb114Stuck||0)>.38&&matchElapsed>=(a.bb112PathT||0)){
  a.bb112PathT=matchElapsed+1.55+((a.hopeDog??a.fieldIndex??0)%2)*.29;
  try{a.bb112Path=cachedPathfind(a,goal,{r:.30,h:.82})||[]}catch{a.bb112Path=[]}
  a.bb114PathGoal={x:goal.x,z:goal.z};
 }
 if(a.bb114PathGoal&&dist(a.bb114PathGoal,goal)>5){a.bb112Path=[];a.bb114PathGoal=null}
 while(a.bb112Path?.length&&dist(a,a.bb112Path[0])<.70)a.bb112Path.shift();
 const wp=a.bb112Path?.[0],aim=wp?Math.atan2(wp.x-a.x,wp.z-a.z):angle;
 const step=Math.min(d,dt*speed,wp?Math.max(.10,dist(a,wp)):Infinity,.85);
 let best=null,bestScore=-Infinity;
 for(const offset of [0,side*.48,-side*.48,side*.95,-side*.95,side*1.48,-side*1.48,side*2.10,-side*2.10,Math.PI]){
  const yaw=aim+offset,x=a.x+Math.sin(yaw)*step,z=a.z+Math.cos(yaw)*step,newRange=Math.hypot(x-player.x,z-player.z);
  // Do not tuck under the player, even when a robot is chasing them.
  if(oldRange<BB114_DOG_MIN?newRange<oldRange+.01:newRange<BB114_DOG_MIN)continue;
  if(oldRange>BB114_DOG_MAX?newRange>oldRange+((a.bb114Stuck||0)>.6?.32:0):newRange>BB114_DOG_MAX)continue;
  const p=bb112DogWalkable(x,z,a.y);if(!p)continue;
  const progress=dist(a,wp||goal)-dist(p,wp||goal),score=progress+Math.cos(offset)*step*.12;
  if(score>bestScore){best={...p,yaw};bestScore=score}
  if(offset===0&&progress>step*.7)break;
 }
 if(!best){a.walk=0;a.bb114Stuck=(a.bb114Stuck||0)+dt;return false}
 const progress=d-dist(best,goal);
 a.bb114Stuck=progress<step*.15?(a.bb114Stuck||0)+dt:Math.max(0,(a.bb114Stuck||0)-dt*2);
 Object.assign(a,best);a.walk=(a.walk||0)+step*9;return true
}
function bb114DogVisible(a,b){
 return Math.abs((b.y||0)-a.y)<5&&lineClear(V(a.x,a.y+.77,a.z),V(b.x,(b.y||0)+.95*(b.scale||1),b.z))
}
function bb114DogFire(a,b,stealth){
 const o=V(a.x,a.y+.77,a.z),p=V(b.x,(b.y||0)+.95*(b.scale||1),b.z);
 a.gunCD=stealth?1.35:.30;a.gunFlash=.15;a.gunYaw=Math.atan2(b.x-a.x,b.z-a.z);
 addTrace(o,p,'#76eaff',.16,1.25);
 hitBot(b,stealth?17:40,false,false,'companion',false,{point:p,zone:'body'});
}
function bb112ScoutTick(a,dt,filter){
 a.hp=Number.isFinite(a.hp)?a.hp:100;a.maxHp=100;a.gunFlash=Math.max(0,(a.gunFlash||0)-dt);a.gunCD=Math.max(0,(a.gunCD||0)-dt);
 a.bb111AttackCD=Math.max(0,(a.bb111AttackCD||0)-dt);
 const stealth=a.bb112Stealth=a.hp<50,range=dist(a,player),combat=bb111Combat();
 a.state=a.hp<=0?'hiding':stealth?'evade':'active';
 if(!combat||stealth||range<BB114_DOG_MIN||range>48.7)bb111ResetCharge(a);
 if(a.hp<=0){bb112DogMove(a,bb112ScoutGoal(a),dt,8);return}
 // Recover distance before attacking; a sprinting player cannot strand dogs at a checkpoint.
 if(range<BB114_DOG_MIN||range>49){
  const goal=bb112ScoutGoal(a);
  if(range<BB114_DOG_MIN){
   const side=(a.hopeDog??a.fieldIndex??0)%2?1:-1,angle=range>.15?Math.atan2(a.x-player.x,a.z-player.z):player.yaw+side*Math.PI/2;
   const retreat=bb112DogWalkable(player.x+Math.sin(angle)*4.7,player.z+Math.cos(angle)*4.7,player.y);
   bb112DogMove(a,retreat||goal,dt,16);
  }else bb112DogMove(a,goal,dt,22);
  return
 }
 const enemies=combat?bots.filter(b=>bb114DogTarget(b,filter)&&dist(b,player)<=BB114_DOG_MAX&&Math.abs((b.y||0)-a.y)<6):[];
 if(a.bb111Leap){
  if(bb114DogTarget(a.bb111Leap.b,filter)&&dist(a.bb111Leap.b,player)>4.5){bb111LeapTick(a,dt);return}
  bb111ResetCharge(a);
 }
 // Firing and pursuit are separate. Even a moving dog fires at any visible target.
 const visible=enemies.filter(b=>dist(a,b)<(stealth?18:32)&&bb114DogVisible(a,b)).sort((u,v)=>dist(a,u)-dist(a,v));
 let b=stealth?null:a.bb111Target;
 if(!enemies.includes(b))b=null;
 if(!b)b=visible[0]||enemies.sort((u,v)=>dist(a,u)-dist(a,v))[0]||null;
 if(!stealth&&b&&a.bb111Target!==b){a.runup=0;a.bb111Tried=false;a.bb111Target=b;a.bb112Path=[];a.bb114Stuck=0}
 const d=b?dist(a,b):Infinity,charging=!!b&&!stealth&&!a.bb111Tried&&(a.runup||0)>2.3&&d>1.25&&d<7.5&&dist(b,player)>4.5&&a.bb111AttackCD<=0;
 if(a.gunCD<=0&&visible.length&&!charging){
  const shot=visible.includes(b)?b:visible[0];
  bb114DogFire(a,shot,stealth)
 }
 if(stealth||!b){bb111ResetCharge(a);const goal=bb112ScoutGoal(a);if(goal&&dist(a,goal)>.50)bb112DogMove(a,goal,dt,stealth?9:15);else a.walk=0;return}
 if(b.hp<=0){bb111ResetCharge(a);return}
 if(d<3.15&&dist(b,player)>4.5&&a.bb111AttackCD<=0&&bb111Attempt(a,b))return;
 if(d<1.45&&dist(b,player)>4.0&&bb114DogVisible(a,b)){
  a.walk=0;a.yaw=Math.atan2(b.x-a.x,b.z-a.z);
  if(a.bb111AttackCD<=0){hitBot(b,24,false,false,'companion',false,{point:V(b.x,(b.y||0)+.65,b.z),zone:'body'});a.bb111AttackCD=.40;a.bb111Tried=false;a.runup=0}
  return
 }
 const goal=bb114DogStandOff(a,b);
 if(goal){
  const before=dist(a,b),moved=bb112DogMove(a,goal,dt,16.5),progress=before-dist(a,b);
  a.runup=moved&&progress>0?Math.min(8,(a.runup||0)+progress):Math.max(0,(a.runup||0)-dt);
  if(dist(b,player)>4.5&&a.bb111AttackCD<=0&&bb111Attempt(a,b))return
 }
}
function bb112DogHealthModel(a){
 if(!Number.isFinite(a.hp))return;const yaw=Math.atan2(player.x-a.x,player.z-a.z),p={x:a.x,y:a.y+(a.leap||0)+1.42,z:a.z,yaw,scale:1};local(p,0,0,0,.94,.09,.025,'#15252e');const w=.88*Math.max(0,a.hp)/100;if(w>0)local(p,-.44+w/2,.012,.02,w,.065,.03,a.hp<50?'#ffd451':'#6af8b0')
}
const bb112FirePrior=botFire;
botFire=function(b,...args){
 if(!bb111Combat()||!bb111Hostile(b)||b.bb111Down||b.dogStun>0||b.taserT>0||b.captureT>0||blackoutT>0)return bb112FirePrior(b,...args);
 const dogs=window.bbFieldContext?.hopeOn()?(window.bb112HopeDogs?.()||[]):(bb83Run?.fieldDogs||[]);
 const o=V(b.x,botMuzzleY(b),b.z),a=dogs.filter(a=>a.hp>0&&(!a.bb112HurtUntil||matchElapsed>=a.bb112HurtUntil)&&dist(a,b)<Math.min(a.hp<50?7:16,dist(b,player)+4)&&lineClear(o,V(a.x,a.y+.52,a.z))).sort((p,q)=>dist(p,b)-dist(q,b))[0];
 if(a&&Math.random()<(a.hp<50?.10:.45)){a.hp=Math.max(0,a.hp-(b.boss?24:17));a.bb112HurtUntil=matchElapsed+2.75;a.hurtT=.3;b.yaw=Math.atan2(a.x-b.x,a.z-b.z);b.flash=.1;b.cooldown=Math.max(b.cooldown||0,.9);addTrace(o,V(a.x,a.y+.52,a.z),'#ff9b78',.14,1.4);enemyGunfire(b);return}
 return bb112FirePrior(b,...args)
};

/* V113: count successful round emissions, not pointer events. Shared across keyboard, controller and touch. */
function bb113BurstRocketRound(state,now,serial){
 if(!state||now-state.last>.65||serial!==state.serial+1)state={count:0,last:now,serial:serial-1};
 state.last=now;state.serial=serial;state.count++;const fire=state.count>=5;if(fire)state.count=0;
 return {state,fire};
}
const bb113RocketPrior=shoot;
shoot=function(...args){
 const p=player,armed=!!p&&bb83Enabled()&&bb83Foot()&&!paused&&weaponSlot==='gun'&&currentGun()?.id===bb83ID&&!(window.bbFieldContext?.hopeOn()&&!window.bbFieldContext?.hopeFight())&&!window.bbFieldContext?.modalOpen()&&!rendererBlocked;
 const before=friendlyShotSerial;
 if(p&&!armed)p.bb113RocketBurst=null;
 const result=bb113RocketPrior(...args);
 if(!armed||p!==player||friendlyShotSerial===before||currentGun()?.id!==bb83ID)return result;
 const r=bb113BurstRocketRound(p.bb113RocketBurst,matchElapsed,friendlyShotSerial);p.bb113RocketBurst=r.state;
 if(r.fire){
  const g=currentGun(),d=look(player.yaw,player.pitch),o=add(eye(),mul(d,.48));
  shots.push({p:o,d,v:26,life:2.15,damage:g.rocket.damage,blast:g.rocket.blast,color:'#ffae63',weapon:'academy_bazooka'});
  gunSound(item(guns,'academy_bazooka'));kick=Math.max(kick,.26);shake=Math.max(shake,.10);
  if(eligibleCareer())career.shots++;
 }
 return result;
};
