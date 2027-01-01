/* Big Basher: quick battle chat and arena pubs. */
(function(){
'use strict';
if(window.BBArenaPub)return;window.BBArenaPub=true;
const phrases=['Hello, I like your gun','Let’s dance','Let’s shoot sky stuff','Good game!','Nice shot!','Rematch?','Ready when you are!','Great teamwork!','Follow me!','Wait here!','Cover me!','Enemy on the left!','Enemy on the right!','Let’s take the helicopter!','I need backup!','Thanks for helping!','Asset secured!','All clear!'];
const root=document.createElement('div');root.id='bbBattleExtras';root.hidden=true;
root.innerHTML='<button id="bbTalk" type="button" class="btn">💬 TALK</button><div id="bbTalkChoices" hidden></div><div id="bbTalkNotice" role="status" hidden></div><div id="bbPubMarker" hidden></div><div id="bbPubMenu" hidden><b id="bbPubTitle">THE ARENA PUB</b><div id="bbPubStatus"></div><button id="bbPint" class="btn" type="button">BUY A PINT · £5</button><div id="bbInsultPrompt" hidden role="dialog" aria-modal="true" aria-labelledby="bbInsultTitle"><section><h2 id="bbInsultTitle">Do you want to insult the locals?</h2><p id="bbPubPromptSubtitle">The Turf · Jungle</p><div class="bbPubChoices"><button id="bbInsult" class="btn cta" type="button">YES</button><button id="bbInsultNo" class="btn cta" type="button">NO</button></div><small id="bbPubPromptKeys">← → SELECT · ENTER CONFIRM · Y / N</small></section></div><div id="bbWC" hidden><b>UNISEX TOILET</b><div id="bbWCStatus"></div><div class="bbPubChoices"><button id="bbPoo" class="btn" type="button">HAVE A POO</button><button id="bbWee" class="btn" type="button">HAVE A WEE</button></div></div><button id="bbPubPunch" class="btn" type="button" hidden>PUNCH</button></div>';
(document.getElementById('stage')||document.querySelector('main')||document.body).appendChild(root);
const style=document.createElement('style');style.textContent='#bbBattleExtras{position:absolute;top:max(136px,env(safe-area-inset-top));right:12px;z-index:90;width:min(230px,48vw);display:flex;flex-direction:column;align-items:flex-end;gap:6px;pointer-events:none;color:#f5f3e7;font-size:12px}#bbBattleExtras[hidden],#bbBattleExtras [hidden]{display:none!important}#bbBattleExtras button{pointer-events:auto;font-weight:850;font-size:12px;min-height:34px;padding:5px 9px;white-space:normal}#bbTalkChoices,#bbPubMenu,#bbTalkNotice{pointer-events:auto;background:#182a36ed;border:1px solid #d5b66d;border-radius:9px;padding:8px;display:grid;gap:6px;max-width:100%;box-shadow:0 4px 12px #0008}#bbPubMarker{background:#332b20ed;color:#ffe19a;border:1px solid #f5cc71;padding:7px 10px;border-radius:7px;letter-spacing:.04em;font-weight:900;box-shadow:0 3px 8px #0008;white-space:nowrap}#bbPubStatus{font-size:11px;line-height:1.35}@media(max-height:440px){#bbBattleExtras{top:48px;right:6px;width:175px}#bbBattleExtras button{min-height:28px;font-size:11px;padding:4px 6px}}';style.textContent+=' #bbWC{display:grid;gap:6px;padding:6px;border:1px solid #708d82;border-radius:6px;background:#263e40} .bbPubChoices{display:flex;gap:5px;flex-wrap:wrap} .bbPubChoices button{flex:1}';document.head.appendChild(style);
const el=id=>document.getElementById(id);
const pubDialog=el('bbInsultPrompt');root.parentNode.appendChild(pubDialog);
const talkNotice=el('bbTalkNotice');root.parentNode.appendChild(talkNotice);talkNotice.setAttribute('aria-live','polite');
style.textContent+=' #bbTalkNotice{position:absolute;z-index:155;left:50%;top:17%;transform:translateX(-50%);box-sizing:border-box;width:max-content;max-width:min(86%,680px);background:#102631f7;color:#fff4c9;border:3px solid #ffd36d;border-radius:13px;padding:12px 20px;box-shadow:0 6px 21px #000b;font:950 36px/1.18 system-ui,sans-serif;overflow-wrap:anywhere;text-align:center;pointer-events:none}#bbTalkNotice[hidden]{display:none!important}#bbTalkNotice.bbOwn{left:auto;right:12px;top:17%;transform:none;font-size:14px;border-width:1px;padding:7px 10px;max-width:45%}#bbTalkChoices{max-height:min(65vh,420px);overflow-y:auto;overscroll-behavior:contain}@media(max-width:600px){#bbTalkNotice{font-size:clamp(24px,7vw,34px);padding:10px 12px;top:18%}}@media(max-height:440px){#bbTalkNotice{font-size:28px;top:12%;padding:7px 12px;max-width:68%}#bbTalkNotice.bbOwn{font-size:13px}#bbTalkChoices{max-height:calc(100dvh - 100px)}}';
style.textContent+=' #bbInsultPrompt{position:absolute;inset:0;z-index:175;display:grid;place-items:center;padding:12px;background:rgba(7,17,27,.88);pointer-events:auto;overflow:auto;box-sizing:border-box} #bbInsultPrompt[hidden]{display:none!important} #bbInsultPrompt section{box-sizing:border-box;width:min(520px,100%);background:#10232e;color:#edf8fa;border:1px solid #5b7b87;border-radius:12px;padding:clamp(12px,3vw,24px);text-align:center;box-shadow:0 10px 30px #0009} #bbInsultPrompt h2{font-size:clamp(18px,3vw,28px);margin:0 0 8px} #bbInsultPrompt p{color:#c6dce3;margin:0 0 16px} #bbInsultPrompt button{min-height:48px;font-size:clamp(16px,2vw,22px);font-weight:900;touch-action:manipulation} #bbInsultPrompt button.bbSelected{outline:3px solid #fff5b0;outline-offset:2px} #bbInsultPrompt small{display:block;color:#c6dce3;margin-top:13px;font-size:12px}';
for(let i=0;i<phrases.length;i++){const b=document.createElement('button');b.type='button';b.className='btn';b.textContent=phrases[i];b.onclick=()=>{if(performance.now()-lastTalk<1500)return;const ok=window.BBTeamChatSend?.(i)||window.BBQuickChatSend?.(i);if(ok){lastTalk=performance.now();window.BBQuickChatReceive('You',i,true);el('bbTalkChoices').hidden=true}};el('bbTalkChoices').appendChild(b)}
let lastTalk=-Infinity,noticeUntil=0,pub=null,drink=null,pints=0,enteredAt=-1,inside=false,fight=false,fightDone=false,patrons=[],barman=null,punchUntil=0,vomitAt=-1,siteAttempted=false,fightOffered=false,toiletUse=null,pubSpeechUntil=0,promptOpen=false,promptKind=null,barOffered=false,wcOffered=false,promptSelection=false,promptPausedBefore=false,playerOpponent=null,angryUntil=0;
window.BBQuickChatReceive=function(who,id,own=false){if(!Number.isInteger(id)||!phrases[id]||mode!=='play')return;talkNotice.classList.toggle('bbOwn',own);talkNotice.textContent=String(who||'Player').slice(0,40)+': '+phrases[id];talkNotice.hidden=false;noticeUntil=performance.now()+5000};
el('bbTalk').onclick=()=>{el('bbTalkChoices').hidden=!el('bbTalkChoices').hidden};
function allowed(){return mode==='play'&&!replayDraw&&map!==CITY_MAP&&![RING_MAP,RACE_MAP,CLAY_MAP].includes(map)&&(map===JUNGLE_MAP||['duel','friend','gauntlet','invasion','practice','raid'].includes(match))}
function isJungle(){return map===JUNGLE_MAP||map===DUEL_JUNGLE_MAP}
function clearPub(){if(toiletUse&&player)player.crouched=toiletUse.wasCrouched;toiletUse=null;fightOffered=false;pubSpeechUntil=0;if(promptOpen)paused=promptPausedBefore;promptOpen=false;promptKind=null;barOffered=wcOffered=false;playerOpponent=null;angryUntil=0;pubDialog.hidden=true;el('bbWC').hidden=true;pub=null;siteAttempted=false;drink=null;pints=0;enteredAt=-1;inside=fight=fightDone=false;patrons=[];barman=null;punchUntil=0;vomitAt=-1;root.hidden=true;el('bbTalkChoices').hidden=true;el('bbTalkNotice').hidden=true;el('bbPubMarker').hidden=true;el('bbPubMenu').hidden=true}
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
 const limit=map===CITY_MAP?10:20;
 q.hits++;q.lastSerial=serial;wallStreak=null;
 if(q.hits>=limit){q.breached=true;wallMaskGroup(key,true);navCache.clear();wallFragments(p,8);announce('METAL FENCE BREACHED · '+limit+' / '+limit)}
 else if(q.hits%5===0){announce('METAL FENCE · '+q.hits+' / '+limit);wallFragments(p,2)}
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
  const S=jungle?PUB_SCALE:1,dir=jungle?-1:1,block=(dx,dz,w,h,d,dy=0,tag='')=>[x+dx*S*dir,z+dz*S*dir,w*S,h,d*S,y+dy,'bbPub',tag];
  pub={x,z,y,radius,scale:S,dir,blocks:[block(-3.5,0,.24,2.7,7),block(3.5,0,.24,2.7,7),block(0,-3.5,7,2.7,.24),block(-2.2,3.5,2.6,2.7,.24),block(2.2,3.5,2.6,2.7,.24),block(0,3.5,1.8,.55,.24,2.15),block(0,0,7.3,.22,7.3,2.7),block(0,-2.1,4.4,1.02,.58,0,'bar')],fences:[]};
  if(jungle){pub.blocks.push(block(2.4,.85,2.2,2.48,.13,0,'wcwall'),block(1.3,1.13,.13,2.48,.55,0,'wcwall'),block(1.3,2.99,.13,2.48,1.02,0,'wcwall'),block(1.3,2.08,.13,.33,1.39,2.15,'wcwall'),block(-2.38,1.92,1.10,.77,1.70,0,'pool'));}
  if(jungle){
   const R=PUB_RADIUS,gate=1.35,segment=(xx,zz,w,d)=>metalPanels([x+xx*dir,z+zz*dir,w,2.1,d,y,'ibFence']);
   pub.fences=[...segment(-R,-(R+gate)/2,.14,R-gate),...segment(-R,(R+gate)/2,.14,R-gate),...segment(R,0,.14,R*2),...segment(0,-R,R*2,.14),...segment(-(R+gate)/2,R,R-gate,.14),...segment((R+gate)/2,R,R-gate,.14),
    ...segment(-gate,R-0.64,.14,1.28),...segment(gate,R-0.64,.14,1.28),...segment(-R+.64,-gate,1.28,.14),...segment(-R+.64,gate,1.28,.14)];
  }
  const actor=(dx,dz,a,i,offDuty=false)=>({x:x+dx*S*dir,y,z:z+dz*S*dir,yaw:a+(dir===-1?Math.PI:0),hp:3,walk:0,bbPubActor:true,offDuty,bbPubIndex:i});const tableSeats=jungle?[[-3.14,-.02,Math.PI/2],[-1.70,-.02,-Math.PI/2],[1.72,-.05,Math.PI/2],[3.16,-.05,-Math.PI/2]]:[[-2.4,.95,0],[2.4,.95,0],[2.4,2.85,Math.PI]];pub.tableSeats=tableSeats;barman={...actor(0,-2.85,0,50),hp:99,bbBarman:true};patrons=tableSeats.map(([dx,dz,yaw],i)=>({...actor(dx,dz,yaw,i),seated:true}));if(jungle)patrons.push(actor(-1.25,-1.0,Math.PI,4),actor(1.65,-1.0,Math.PI,5),actor(.32,-1.05,.45,6,true),actor(.88,-.52,-2.2,7,true));break;
 }
}
const oldPhysics=cityPhysicsBounds;
cityPhysicsBounds=function(x0,z0,x1,z1){
 const source=oldPhysics(x0,z0,x1,z1),out=[];
 for(const b of source){if(metalKinds.has(b[6])&&!b.bbMetal&&!wallIsBroken(b)){for(const p of metalPanels(b))if(p[0]+p[2]/2>=x0-.15&&p[0]-p[2]/2<=x1+.15&&p[1]+p[4]/2>=z0-.15&&p[1]-p[4]/2<=z1+.15)out.push(p)}else out.push(b)}
 if(pub&&allowed()&&!(x1<pub.x-pub.radius-1||x0>pub.x+pub.radius+1||z1<pub.z-pub.radius-1||z0>pub.z+pub.radius+1))out.push(...pub.blocks,...pub.fences);
 return out;
};
function atPub(){return pub&&player&&Math.abs(player.x-pub.x)<3.35*pub.scale&&Math.abs(player.z-pub.z)<3.35*pub.scale&&Math.abs(player.y-pub.y)<2}
function pubLocal(){return pub&&player?{x:(player.x-pub.x)/pub.scale*pub.dir,z:(player.z-pub.z)/pub.scale*pub.dir}:null}
function inWC(){const q=pubLocal();return map===JUNGLE_MAP&&atPub()&&q.x>1.42&&q.z>1.00}
function nearBar(){const q=pubLocal();return atPub()&&q.z<-.35&&!toiletUse}
function worldPub(dx,dz){return {x:pub.x+dx*pub.scale*pub.dir,z:pub.z+dz*pub.scale*pub.dir,y:pub.y}}
const combatPatrons=()=>patrons.filter(p=>!p.offDuty);
function buy(){if(!nearBar()||pints>=6||fight)return;if(coins<5){el('bbPubStatus').textContent='Not enough game cash.';return}coins-=5;save();pints++;if(pints>=2)drink={pints,start:matchElapsed,until:matchElapsed+60,sickUntil:0};if(pints===6){vomitAt=matchElapsed+2.2;announce('TOO MUCH · FEELING SICK')}else if(pints>=2)announce('MOVEMENT IMPAIRED · '+pints+' PINTS')}
el('bbPint').onclick=()=>openPubPrompt('beer');
function selectPubChoice(yes){promptSelection=yes;for(const [id,selected] of [['bbInsult',yes],['bbInsultNo',!yes]]){const b=el(id);b.classList.toggle('bbSelected',selected);if(selected)b.focus({preventScroll:true})}}
function openPubPrompt(kind='insult'){
 if(promptOpen||paused||fight||toiletUse)return;
 if(kind==='beer'&&(!nearBar()||pints>=6))return;
 if(kind==='wc'&&(!inWC()||vehicleOn||hqRide))return;
 promptKind=kind;promptPausedBefore=paused;promptOpen=true;
 if(kind==='beer')barOffered=true;if(kind==='wc')wcOffered=true;
 el('bbInsultTitle').textContent=kind==='wc'?'Do you want: Poo / Wee?':kind==='beer'?'Order a beer?':'Do you want to insult the locals?';
 el('bbPubPromptSubtitle').textContent=kind==='beer'?'£5 per pint · '+pints+' / 6 ordered':kind==='wc'?'Unisex toilet':'The Turf · Jungle';
 el('bbInsult').textContent=kind==='wc'?'POO':'YES';el('bbInsultNo').textContent=kind==='wc'?'WEE':'NO';
 el('bbPubPromptKeys').textContent=kind==='wc'?'← → SELECT · ENTER CONFIRM · P / W · ESC LEAVE':'← → SELECT · ENTER CONFIRM · Y / N';
 clearInput();paused=true;pubDialog.hidden=false;root.hidden=true;selectPubChoice(false);
}
function closePubPrompt(yes){
 if(!promptOpen)return;const kind=promptKind;promptKind=null;promptOpen=false;pubDialog.hidden=true;clearInput();paused=promptPausedBefore;
 if(kind==='insult'){fightOffered=true;if(yes)startPubBrawl()}
 else if(kind==='beer'){if(yes)buy()}
 else if(kind==='wc'&&yes!==null)toiletBegin(yes?'poo':'wee');
}
el('bbInsult').onclick=()=>closePubPrompt(true);
el('bbInsultNo').onclick=()=>closePubPrompt(false);
window.addEventListener('keydown',e=>{if(!promptOpen)return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;const k=e.key.toLowerCase();switch(k){case 'arrowleft':case 'arrowup':selectPubChoice(true);break;case 'arrowright':case 'arrowdown':selectPubChoice(false);break;case 'tab':selectPubChoice(!promptSelection);break;case 'enter':case ' ':closePubPrompt(promptSelection);break;case 'y':if(promptKind!=='wc')closePubPrompt(true);break;case 'n':if(promptKind!=='wc')closePubPrompt(false);break;case 'p':if(promptKind==='wc')closePubPrompt(true);break;case 'w':if(promptKind==='wc')closePubPrompt(false);break;case 'escape':if(promptKind==='wc')closePubPrompt(null);break}},true);
window.addEventListener('keyup',e=>{if(promptOpen){e.preventDefault();e.stopImmediatePropagation()}},true);
function startPubBrawl(){
 if(!atPub()||!isJungle()||fight||fightDone||toiletUse)return;
 const locals=combatPatrons().filter(p=>p.hp>0);if(!locals.length)return;
 playerOpponent=locals.reduce((a,b)=>Math.hypot(a.x-player.x,a.z-player.z)<=Math.hypot(b.x-player.x,b.z-player.z)?a:b);
 fight=true;angryUntil=matchElapsed+1.5;
 for(const p of locals){p.seated=false;p.bbAngry=true;p.yaw=Math.atan2(player.x-p.x,player.z-p.z);p.next=angryUntil+.45;if(p.bbDrink)p.bbDrink.start=null}
 for(const p of [barman,...patrons.filter(p=>p.offDuty)]){p.next=angryUntil+.35;if(p.bbDrink)p.bbDrink.start=null}
 announce('PUB BRAWL · YOUR TEAM HAS YOUR BACK');
}
function approachPubActor(p,target,dt,speed,stop){const dx=target.x-p.x,dz=target.z-p.z,d=Math.hypot(dx,dz);p.yaw=Math.atan2(dx,dz);if(d>stop){const step=Math.min(d-stop,dt*speed);p.x+=dx/d*step;p.z+=dz/d*step;p.walk=(p.walk||0)+dt*7}return d}
function tickPubBrawl(dt){
 const locals=combatPatrons(),helpers=[barman,...patrons.filter(p=>p.offDuty)].filter(Boolean);
 if(matchElapsed<angryUntil){for(const p of locals)if(p.hp>0)p.yaw=Math.atan2(player.x-p.x,player.z-p.z);return}
 const opponent=playerOpponent;
 if(opponent&&opponent.hp>0){const d=approachPubActor(opponent,player,dt,.8,1.3);if(d<1.6&&matchElapsed>=opponent.next){opponent.next=matchElapsed+1.4;opponent.swing=matchElapsed+.32;if(match!=='friend')hurt(16,opponent,false)}}
 const others=locals.filter(p=>p!==opponent&&p.hp>0);
 for(let i=0;i<helpers.length;i++){const h=helpers[i],target=others[i%others.length];if(!target||target.hp<=0)continue;const d=approachPubActor(h,target,dt,2.1,1.0);if(d<1.3&&matchElapsed>=h.next){h.next=matchElapsed+.7;h.swing=matchElapsed+.32;target.hp=Math.max(0,target.hp-1);target.flash=matchElapsed+.18}}
 for(let i=0;i<others.length;i++){const p=others[i],h=helpers[i%helpers.length];if(p.hp<=0||!h)continue;const d=approachPubActor(p,h,dt,1.2,1.05);if(d<1.4&&matchElapsed>=p.next){p.next=matchElapsed+1.05;p.swing=matchElapsed+.32}}
 if(locals.every(p=>p.hp<=0)){fight=false;fightDone=true;playerOpponent=null;for(const p of locals)p.bbAngry=false;announce('PUB BRAWL OVER · YOUR TEAM WINS')}
}
function punch(){if(!fight||!atPub()||matchElapsed<punchUntil)return false;punchUntil=matchElapsed+.48;player.pubPunchT=.32;player.pubPunchSide=!player.pubPunchSide;const target=playerOpponent;if(target&&target.hp>0&&Math.hypot(target.x-player.x,target.z-player.z)<2.1&&dot(unit(V(target.x-player.x,0,target.z-player.z)),look(player.yaw,0))>.35){target.hp--;target.flash=matchElapsed+.18;sound(155,'triangle',.075,.03)}return true}
el('bbPubPunch').onclick=punch;
const oldShoot=shoot;shoot=function(...a){if((isJungle()||fight)&&atPub()){if(fight&&!toiletUse)punch();return}return oldShoot.apply(this,a)};
const oldFriendShoot=friendShoot;friendShoot=function(...a){if((isJungle()||fight)&&atPub()){if(fight&&!toiletUse)punch();return}return oldFriendShoot.apply(this,a)};
const oldDrink=cityDrinkEffect;cityDrinkEffect=function(){return oldDrink()||(drink&&matchElapsed<drink.until?drink:null)};
function pubTick(dt){if(!allowed())return;findSite();if(!pub)return;const here=atPub();if(here&&!inside){enteredAt=matchElapsed;announce(isJungle()?'THE TURF · JUNGLE':'THE ARENA PUB')}if(!here&&inside){enteredAt=-1;if(fight){fight=false;fightDone=true;playerOpponent=null;for(const p of combatPatrons())p.bbAngry=false}}inside=here;
 if(vomitAt>=0&&matchElapsed>=vomitAt&&drink){vomitAt=-1;drink.sickUntil=matchElapsed+1.3;drink.sickPoint={x:player.x,y:player.y,z:player.z,yaw:player.yaw};announce('FEELING SICK');sound(105,'triangle',.2,.04)}
 if(drink&&matchElapsed>=drink.until){drink=null;pints=0}if(fight&&here)tickPubBrawl(dt);
 const dist=Math.hypot(player.x-pub.x,player.z-pub.z);el('bbPubMarker').hidden=here||isJungle();const angle=Math.atan2(pub.x-player.x,pub.z-player.z)-(player.yaw||0),arrows=['↑','↗','→','↘','↓','↙','←','↖'],direction=arrows[((Math.round(angle/(Math.PI/4))%8)+8)%8];el('bbPubMarker').textContent=direction+' '+(isJungle()?'THE TURF · JUNGLE':'ARENA PUB')+' · '+Math.round(dist)+'m';el('bbPubMenu').hidden=!here;el('bbPubTitle').textContent=isJungle()?'THE TURF · JUNGLE':'THE ARENA PUB';el('bbPubStatus').textContent=fight?'Brawl in progress · punch or fire button':'Barman · '+pints+' / 6 pints'+(drink?' · movement impaired':'')+(nearBar()?' · Joey Jones portrait':' · approach the bar');el('bbPint').disabled=!nearBar()||pints>=6||fight;if(!nearBar()&&!toiletUse)barOffered=false;if(!inWC())wcOffered=false;if(here&&isJungle()&&!fight&&!fightDone&&!fightOffered&&enteredAt>=0&&matchElapsed-enteredAt>=5&&!inWC()&&!toiletUse)openPubPrompt();else if(here&&map===JUNGLE_MAP&&match!=='friend'&&!fight&&!toiletUse){if(inWC()&&!wcOffered)openPubPrompt('wc');else if(nearBar()&&!barOffered&&pints<6)openPubPrompt('beer')}el('bbPubPunch').hidden=!fight;el('bbWC').hidden=!inWC()||fight;el('bbWCStatus').textContent=toiletUse?(toiletUse.kind==='poo'?'Sitting… ':'Using toilet… ')+Math.max(0,Math.ceil(toiletUse.until-matchElapsed))+'s':'Choose an option';el('bbPoo').disabled=el('bbWee').disabled=!!toiletUse;if(here||dist<18)for(const a of [barman,...patrons])tickPubPerson(a,fight);
}
const oldUpdate=update;update=function(dt){if(promptOpen){paused=true;stopInput();return}const before=matchElapsed,wasX=player?.x,wasZ=player?.z;if(toiletUse&&mode==='play'&&!paused)holdToilet();const out=oldUpdate(dt);if(toiletUse&&mode==='play'&&!paused){holdToilet();if(matchElapsed>=toiletUse.until)finishToilet()}const active=mode==='play'&&!paused&&!replayDraw;root.hidden=!active;el('bbTalk').hidden=match!=='friend'||(!window.BBTeamActive?.()&&!['duel','coop'].includes(friendState?.mode));if(!active||el('bbTalk').hidden)el('bbTalkChoices').hidden=true;if(!active||performance.now()>noticeUntil)el('bbTalkNotice').hidden=true;if(active&&(!pub||matchElapsed>before)){pubTick(matchElapsed>before?Math.min(.1,dt):0);if(drink&&match==='friend'&&Math.hypot(player.x-wasX,player.z-wasZ)>.01)translate(player,Math.sin(matchElapsed*2.7)*drink.pints*.06*dt,Math.cos(matchElapsed*2.1)*drink.pints*.06*dt,.34)}if(!allowed()){el('bbPubMarker').hidden=true;el('bbPubMenu').hidden=true}return out};

// Small framed, original low-poly wall art; the central portrait is A3 in world metres.
function pubPictures(x,y,z){
 const d=pub.dir||1,wall=z+(-3.5*pub.scale+.18)*d;
 const picture=(cx,cy,w,h,rows,palette,gold=false)=>{
  const fx=x+cx*d,fz=wall,frame=gold?'#d7ac45':'#533d28';
  box(fx,y+cy-.025,fz,w+.055,h+.05,.035,frame);box(fx,y+cy,fz+.023*d,w,h,.018,'#b6c2b6');
  const rh=h/rows.length,cw=w/rows[0].length;
  for(let r=0;r<rows.length;r++)for(let c=0;c<rows[r].length;c++){const col=palette[rows[r][c]];if(col)box(fx-w/2+cw*(c+.5),y+cy+h-rh*(r+1),fz+.038*d,cw+.001,rh+.001,.009,col)}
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
  const p=project(V(pub.x,pub.y+5.15,pub.z),c);
  if(p&&p.x>40&&p.x<W-40&&p.y>25&&p.y<H-25)labelTactic(p.x,p.y,'#ffd66a','THE TURF · '+Math.round(Math.hypot(player.x-pub.x,player.z-pub.z))+' m');
 }
 return out;
};

// The Turf has the same furnishings and colour palette as the Wrexham game,
// scaled to the jungle plot. All coordinates below are local to the front door.
function pubPoint(dx,dy,dz){return V(pub.x+dx*pub.scale*pub.dir,pub.y+dy,pub.z+dz*pub.scale*pub.dir)}
function pubBox(dx,dy,dz,w,h,d,c){const a=pubPoint(dx,dy,dz);box(a.x,a.y,a.z,w*pub.scale,h,d*pub.scale,c)}
function pubTube(dx,dy,dz,dx2,dy2,dz2,r1,r2,c,n=8){roundSegment(pubPoint(dx,dy,dz),pubPoint(dx2,dy2,dz2),r1,r2,c,n)}
function turfSign(){
 const glyphs={T:['111','010','010','010','010'],H:['101','101','111','101','101'],E:['111','100','110','100','111'],U:['101','101','101','101','111'],R:['110','101','110','101','101'],F:['111','100','110','100','100'],' ':['000','000','000','000','000']};
 const phrase='THE TURF',unit=.071;
 pubBox(0,2.20,3.65,2.5,.42,.10,'#28383d');
 [...phrase].forEach((ch,i)=>glyphs[ch].forEach((row,r)=>[...row].forEach((v,k)=>{if(v==='1')pubBox(-(i*4+k-15)*unit,2.24+(4-r)*.054,3.72,unit*.89,.047,.025,'#f4e9c9')})));
}
function turfRoof(){
 const a=pubPoint(-3.88,3.05,-3.84),b=pubPoint(3.88,3.05,-3.84),c=pubPoint(3.88,3.05,3.84),d=pubPoint(-3.88,3.05,3.84),u=pubPoint(0,4.55,-2.45),v=pubPoint(0,4.55,2.45);
 turfRoofFace(a,d,v,u,'#364553');turfRoofFace(b,u,v,c,'#455766');triangle(a,u,b,rgb('#35454e'));triangle(d,c,v,rgb('#3a4b57'));if(!gl){triangle(b,u,a,rgb('#35454e'));triangle(v,c,d,rgb('#3a4b57'))}
 pubBox(-1.45,3.78,-1.55,.45,1.2,.42,'#946b5a');pubBox(-1.45,4.94,-1.55,.55,.10,.52,'#62605b');
 pubBox(0,2.75,3.7,2.45,.13,.5,'#758d7f');
 // Slate-roofed porch visually frames the canyon-facing door.
 const pa=pubPoint(-1.10,2.65,4.30),pb=pubPoint(0,3.20,4.30),pc=pubPoint(0,3.20,3.47),pd=pubPoint(-1.10,2.65,3.47),pe=pubPoint(1.10,2.65,4.30),pf=pubPoint(1.10,2.65,3.47);
 turfRoofFace(pa,pb,pc,pd,'#40525e');turfRoofFace(pe,pf,pc,pb,'#40525e');
}
function pubFrame(dx,dy,dz,kind=0){
 const colors=['#bb2b35','#91aa97','#d1b477'],c=colors[kind%3];pubBox(dx,dy,dz,.65,.47,.04,'#b3914d');pubBox(dx,dy+.035,dz+.027,.56,.40,.025,'#e4dfce');
 if(kind===0){pubBox(dx,dy+.13,dz+.051,.27,.22,.014,c);for(const k of [-1,1])pubBox(dx+k*.18,dy+.24,dz+.052,.13,.08,.015,c)}
 else{for(let j=0;j<5;j++)pubBox(dx,dy+.08+j*.065,dz+.051,.43-(j%2)*.12,.032,.014,j%2?c:'#6c7772')}
}
function renderArenaPub(){const {x,y,z}=pub;const b=(dx,dy,dz,w,h,d,c)=>box(x+dx*pub.scale,y+dy,z+dz*pub.scale,w*pub.scale,h,d*pub.scale,c);const timber=isJungle()?'#88623b':'#e2d3b1';b(0,.01,0,7,.065,7,'#70513a');for(const q of pub.blocks){box(q[0],q[5],q[1],q[2],q[3],q[4],q[3]<.3?'#3f4339':timber)}for(const p of pub.fences)drawMetal(p);for(let i=-3;i<=3;i++){b(i,.08,-3.36,.1,2.55,.09,'#5c402c');b(-3.36,.08,i,.09,2.55,.1,'#5c402c');b(3.36,.08,i,.09,2.55,.1,'#5c402c')}b(0,2.93,0,7.6,.18,7.6,'#743d31');b(0,3.11,0,6.6,.25,6.6,'#65372d');b(0,2.3,3.64,2.2,.43,.09,'#443424');b(-2.15,1.25,3.64,1.55,.75,.05,'#b3d4ca');b(2.15,1.25,3.64,1.55,.75,.05,'#b3d4ca');for(const k of [-1,1]){b(k*2.15,1.25,3.67,.07,.75,.05,'#623d2b');b(k*2.15,1.60,3.67,1.55,.07,.05,'#623d2b')}b(0,1.03,-2.1,4.8,.12,.8,'#3b2b21');for(let i=-2;i<=2;i++){b(i*.65,1.15,-2.1,.12,.24,.14,'#dcac4f');b(i*.65,1.38,-2.1,.13,.035,.15,'#f5e1b4')}b(0,1.4,-3.31,5,.06,.36,'#65432d');for(let i=-3;i<=3;i++)b(i*.6,1.47,-3.22,.16,.44,.17,i%2?'#688358':'#b4843e');for(const dx of [-2.4,2.4]){b(dx,.0,1.9,.13,.75,.13,'#433225');b(dx,.75,1.9,.9,.13,.9,'#744a31')}

pubPictures(x,y,z);
}
function renderTurf(){
 const b=pubBox;
 b(0,.01,0,7,.065,7,'#6d6259');for(let i=-14;i<=14;i++)b(i*.23,.079,0,.009,.008,6.8,'#4e4943');
 for(const q of pub.blocks){const c=q[7]==='bar'?'#a4b0a7':q[7]==='pool'?'#795239':q[7]==='wcwall'?'#8a6947':q[3]<.3?'#d8d4c8':'#e8dfc8';box(q[0],q[5],q[1],q[2],q[3],q[4],c)}
 for(const p of pub.fences)drawMetal(p);
 for(const k of [-1,1]){
  b(k*3.40,.10,0,.08,1.04,6.75,k<0?'#bb2b35':'#a4b0a7');b(k*3.34,1.14,0,.13,.10,6.7,k<0?'#8d2328':'#c2c7bb');
  for(let i=-3;i<=3;i++)b(k*3.33,.12,i*.85,.025,.94,.035,k<0?'#96252d':'#8e9a92');
  for(const z of [-1.2,.45]){b(k*3.52,.90,z,.065,1.0,.95,'#758d7f');b(k*3.57,.99,z,.05,.83,.76,'#b3d4ca');b(k*3.60,1.35,z,.06,.05,.82,'#758d7f')}
 }
 for(const k of [-1,1]){
  b(k*2.16,.05,3.48,2.45,.94,.08,'#bb2b35');b(k*2.16,1.01,3.47,2.46,.09,.12,'#a12a31');b(k*2.17,.83,3.64,1.4,1.15,.07,'#758d7f');b(k*2.17,.93,3.69,1.22,.95,.035,'#a8c3bb');b(k*2.17,1.39,3.72,1.22,.045,.045,'#758d7f');b(k*2.17,.93,3.72,.055,.95,.045,'#758d7f');
 }
 b(0,2.75,0,6.9,.14,6.9,'#e8e5dd');for(const z of [-2,0,2])b(0,2.57,z,6.8,.20,.14,'#e3dfd3');turfRoof();
 b(0,1.03,-2.10,4.8,.12,.8,'#c69553');for(let i=-8;i<=8;i++)b(i*.25,.13,-1.78,.015,.81,.02,'#7e9086');
 for(let row=0;row<5;row++)for(let i=-10;i<=10;i++)b(i*.24,1.02+row*.25,-3.36,.23,.23,.05,['#517e78','#638c84','#4f746f'][(i+row+12)%3]);
 for(const yy of [1.31,1.82]){b(0,yy,-3.19,4.9,.055,.34,'#6e482e');for(let i=-7;i<=7;i++){const h=.18+Math.abs(i%3)*.045;b(i*.30,yy+.055,-3.15,.11,h,.13,['#35654c','#ba7d3e','#773b41'][(i+9)%3]);b(i*.30,yy+.055+h,-3.15,.045,.055,.05,'#827659')}}
 for(let i=-3;i<=3;i++){pubTube(i*.61,1.15,-2.1,i*.61,1.42,-2.1,.042,.035,'#bfc8ca');b(i*.61,1.43,-2.02,.09,.14,.09,['#bb2b35','#35654c','#38454d'][(i+3)%3])}
 pubPictures(pub.x,pub.y,pub.z);
 // Additional memorabilia faces into the room, away from the back-bar bottles.
 for(const [dx,dz,i] of [[-2.45,3.31,0],[-1.65,3.31,1],[2.55,.94,2]]){const q=pubPoint(dx,1.75,dz);box(q.x,q.y,q.z,.62,.43,.045,'#b3914d');box(q.x,q.y+.045,q.z-.024*pub.dir,.54,.34,.022,'#e4dfce');for(let j=0;j<3;j++)box(q.x,q.y+.09+j*.09,q.z-.04*pub.dir,.35,.035,.012,['#bb2b35','#507b72','#54656b'][(i+j)%3])}
 if(map===JUNGLE_MAP){
  // Compact blue Turf pool table at front-left, clear of the bathroom and entrance.
  b(-2.38,.78,1.92,1.13,.055,1.74,'#84c9e0');for(const k of [-1,1]){
   b(-2.38+k*.53,.82,1.92,.10,.10,1.8,'#b08458');b(-2.38,.82,1.92+k*.84,1.18,.10,.10,'#b08458');
   for(const n of [-1,0,1])pubTube(-2.38+k*.49,.921,1.92+n*.76,-2.38+k*.49,.932,1.92+n*.76,.065,.065,'#252f32');
  }
  for(let row=0;row<3;row++)for(let i=0;i<=row;i++)pubTube(-2.38+(i-row/2)*.065,.84,1.72+row*.07,-2.38+(i-row/2)*.065,.90,1.72+row*.07,.038,.025,(i+row)%2?'#edb92f':'#c92b38');
  b(-2.38,2.42,1.92,.36,.23,.42,'#7e8b8e');b(-2.38,2.39,1.92,.32,.04,.38,'#fff4cb');
  renderWC();
 }
 for(const [dx,dz] of [[-2.42,-.02],[2.44,-.05]]){pubTube(dx,.05,dz,dx,.68,dz,.075,.065,'#6e482e');pubTube(dx,.68,dz,dx,.77,dz,.42,.42,'#c69553')}
}
function renderWC(){
 const b=pubBox;
 // Wood office-style partition, open inward door, and private room with porcelain fixtures.
 for(const z of [1.0,3.20])b(1.25,.04,z,.09,2.42,.075,'#50392d');
 b(1.22,2.18,2.08,.06,.11,1.44,'#4c3527');
 if(toiletUse){b(1.31,.06,2.08,.075,2.08,1.32,'#88603e');b(1.25,1.06,2.56,.07,.055,.12,'#e1c990')}
 else{b(1.79,.06,1.39,1.0,2.08,.075,'#88603e');b(2.17,1.06,1.34,.12,.055,.06,'#e1c990')}
 for(let i=0;i<6;i++)b(1.23,.10+i*.33,3.01,.025,.022,.92,'#694d38');
 b(1.22,1.73,2.96,.025,.24,.35,'#e8dfc8');b(1.19,1.77,2.96,.02,.12,.085,'#36464b');
 // Toilet back against outer wall, seat points towards the door.
 b(3.11,.34,2.08,.30,.54,.49,'#f0eee5');b(3.11,.88,2.08,.33,.07,.51,'#e4e5df');
 const seat=pubPoint(2.78,.40,2.08);roundSegment(V(seat.x,pub.y+.04,seat.z),V(seat.x,pub.y+.38,seat.z),.19,.32,'#e8e8e1',10);roundSegment(V(seat.x,pub.y+.38,seat.z),V(seat.x,pub.y+.46,seat.z),.38,.38,'#f6f5ee',12);roundSegment(V(seat.x,pub.y+.463,seat.z),V(seat.x,pub.y+.472,seat.z),.24,.24,'#718d91',12);
 b(3.09,.04,1.17,.39,.73,.36,'#b6b0a3');b(3.08,.77,1.17,.48,.11,.45,'#f1f1ea');b(3.08,.89,1.17,.045,.18,.045,'#aeb8b8');b(3.42,1.20,1.17,.035,.50,.45,'#9cb7bc');
 b(2.90,.91,2.65,.14,.18,.22,'#e9e6da');b(3.15,.10,2.85,.32,.40,.27,'#5c6a66');
}
function toiletBegin(kind){
 if(!inWC()||fight||toiletUse||paused||vehicleOn||hqRide)return;
 const pos=worldPub(kind==='poo'?2.76:2.12,2.08);
 toiletUse={kind,until:matchElapsed+(kind==='poo'?5:3),pos,wasCrouched:!!player.crouched,yaw:Math.atan2(pub.dir*(kind==='poo'?-1:1),0)};
 clearInput();holdToilet();announce(kind==='poo'?'USING TOILET · 5 SECONDS':'USING TOILET');
}
function holdToilet(){if(!toiletUse||!player)return;stopInput();Object.assign(player,toiletUse.pos,{yaw:toiletUse.yaw,pitch:0,vy:0,crouched:toiletUse.kind==='poo',rollT:0});}
function finishToilet(){const w=toiletUse;if(!w)return;toiletUse=null;const exit=worldPub(2.12,2.08);Object.assign(player,exit,{yaw:Math.atan2(-pub.dir,0),crouched:false,vy:0});clearInput();if(w.kind==='poo'){avatarSpeak('Ooooo, needed that!','YOU',avatarBody.accent,false,true);announce('OOOOO, NEEDED THAT!')}else announce('ALL DONE');}
el('bbPoo').onclick=()=>{openPubPrompt('wc');if(promptOpen&&promptKind==='wc')selectPubChoice(true)};el('bbWee').onclick=()=>openPubPrompt('wc');
const eyeBeforeWC=eye;
eye=function(){if(toiletUse?.kind==='poo'&&player)return V(player.x,player.y+1.05,player.z);return eyeBeforeWC()};
const handsBeforeWC=firstPersonStrikeGeometry;
firstPersonStrikeGeometry=function(){
 if(toiletUse){vertices=[];if(toiletUse.kind==='poo')for(const k of [-1,1]){box(k*.20,-.72,.50,.25,.24,.49,'#33424b');box(k*.20,-.80,.78,.21,.15,.27,'#242d34')}return new Float32Array(vertices)}
 if(map===JUNGLE_MAP&&atPub()){vertices=[];if(fight)for(const k of [-1,1]){const u=matchElapsed<punchUntil&&((player.pubPunchSide?1:-1)===k)?Math.sin(Math.PI*clamp((punchUntil-matchElapsed)/.48,0,1)):0;roundSegment(V(k*.35,-.64,.23),V(k*.23,-.31,.49+u*.63),.10,.12,uniformColor());box(k*.23,-.35,.49+u*.63,.22,.22,.28,'#c49776')}return new Float32Array(vertices)}
 return handsBeforeWC();
};

// Shared independent pint/casual-chat animation for both Turf pubs.
function tickPubPerson(p,fighting=false){
 if(!p||p.hp<=0||p.down||fighting)return;
 if(!p.bbDrink){p.bbDrink={fill:5,next:matchElapsed+3+Math.random()*11,start:null,refill:0,seed:Math.random()*6.28,drained:false};return}
 const d=p.bbDrink;if(p.bbBarman)return;
 if(d.start!=null){const t=matchElapsed-d.start;if(t>=.85&&!d.drained){d.fill=Math.max(0,d.fill-1);d.drained=true}if(t>=1.75){d.start=null;d.next=matchElapsed+5+Math.random()*12;if(d.fill===0)d.refill=matchElapsed+12+Math.random()*13}return}
 if(d.fill===0&&d.refill&&matchElapsed>=d.refill){d.fill=5;d.refill=0;d.next=matchElapsed+3+Math.random()*8}
 if(d.fill>0&&matchElapsed>=d.next){d.start=matchElapsed;d.drained=false}
}
function pintMesh(a,x,y,z,fill,ht,sc){
 const pt=(xx,yy,zz)=>bossLocalPoint(a,xx,yy*ht,zz),base=pt(x,y-.035,z),height=.235*ht*sc,level=fill/5,up=V(0,height,0),top=add(base,up),middle=add(base,mul(up,level));
 if(level>0){roundSegment(base,middle,.084*sc,.087*sc,'#d6a747',10);roundSegment(add(middle,V(0,-.014*sc,0)),middle,.086*sc,.086*sc,'#f2dfaa',10)}
 if(level<1)roundSegment(middle,top,.083*sc,.087*sc,'#9baeb1',10);
 roundSegment(top,add(top,V(0,.013*sc,0)),.09*sc,.09*sc,'#dbe3df',10);
 const q=pt(x+.10,y+.05,z);roundSegment(q,add(q,V(0,.11*sc,0)),.025*sc,.025*sc,'#b8c7c7',6);
}
function drawPubPerson(render,p,outfit,walk=0,armed=false,fighting=false){
 if(!p||p.hp<=0||p.down)return render(p,outfit,walk,armed);
 const d=p.bbDrink||{fill:5,seed:(p.bbPubIndex??p.index??0)*1.71,start:null},t=d.start==null?-1:matchElapsed-d.start,u=t<0?0:t<.55?clamp(t/.55,0,1):t<1.15?1:clamp((1.75-t)/.60,0,1),lift=u*u*(3-2*u);
 const face=npcFace,arms=npcGaitArms;
 npcFace=function(a,f){if(!a.bbPubAnim)return face(a,f);if(fighting)return [2,Math.sin(matchElapsed*9+d.seed)>.15?3:4];return [0,lift>.7?3:Math.sin(matchElapsed*8+d.seed)>.15?3:0]};
 npcGaitArms=function(a,q,ht,sh,armLength,c,dd,skin,bare,polo,phase,armed,beckon){
  if(!q.bbPubAnim)return arms(a,q,ht,sh,armLength,c,dd,skin,bare,polo,phase,armed,beckon);
  const sc=a.scale||1,point=(x,y,z)=>bossLocalPoint(a,x,y*ht,z),w=Math.sin(matchElapsed*2.8+d.seed),g=(.5+.5*Math.sin(matchElapsed*1.8+d.seed));
  for(const k of [-1,1]){
   const jab=fighting&&p.swing>matchElapsed&&k===1,drinkHand=!fighting&&k===1&&!q.bbBarman,handX=fighting?k*(jab?.22:.36):drinkHand?.36-.25*lift:k*(.42+.12*g),handY=fighting?1.27+.12*w:drinkHand?1.02+.46*lift:1.05+.16*w,handZ=fighting?(jab?.78:.44+.10*g):drinkHand?.29+.035*lift:.32+.10*g;
   const shoulder=point(k*.34*sh,1.30,0),elbow=point(k*(drinkHand?.37-.07*lift:.44)*sh,drinkHand?1.02+.10*lift:1.04,.13),hand=point(handX,handY,handZ);
   roundSegment(shoulder,elbow,.104*sh*sc,.084*sh*sc,c,6);roundSegment(elbow,hand,.079*sh*sc,.063*sh*sc,dd,6);local(a,handX,handY*ht-.04,handZ,.13,.11*ht,.15,skin);
   if(drinkHand)pintMesh(a,handX,handY+.015,handZ+.045,d.fill,ht,sc);
  }
 };
 try{return render({...p,posture:!fighting&&p.seated?'seated':fighting&&p.seated?null:p.posture,crouched:p.seated?false:p.crouched,bbPubAnim:true,humanEnemy:true,guideGestureUntil:matchElapsed+1,moving:fighting},outfit,fighting?walk:0,false)}finally{npcFace=face;npcGaitArms=arms}
}
function junglePubOutfit(p){
 const i=p.bbPubIndex||0;return {color:p.bbBarman?'#172947':p.offDuty?'#171b20':['#8f563d','#315f65','#c5a274','#7e5264','#4c6c4e','#b9a68d'][i%6],secondary:p.offDuty?'#252b31':'#344039',body:{fashion:p.offDuty?1:4,build:i%5===2?2:0,beard:i%4===1?1:0},appearance:{skinColor:['#bd956e','#a57650','#e4b48e','#75513c'][i%4],hair:['#49392c','#242525','#695039'][i%3],hairStyle:i%6}};
}
const oldDynamic=dynamicGeometry;
dynamicGeometry=function(){
 const data=oldDynamic();if(!pub||!allowed()||dist(player,pub)>115)return data;
 if(vertices.length!==data.length)vertices=Array.from(data);
 if(isJungle())renderTurf();else renderArenaPub();
 for(const [dx,dz,yaw] of pub.tableSeats||[]){const q=worldPub(dx,dz);cityPubChair(q.x,q.z,q.y,yaw+(pub.dir===-1?Math.PI:0),'#a77a45')}
 for(const p of [barman,...patrons]){if(!p)continue;if(p.hp<=0){local(p,0,.03,0,.6,.22,1.5,'#4c4a49');continue}drawPubPerson(humanModel,p,junglePubOutfit(p),p.walk||0,false,fight);if(p.swing>matchElapsed)local(p,.23,1.15,.38,.16,.18,.50,'#c79b75')}
 if(drink?.sickUntil>matchElapsed&&drink.sickPoint){const t=1-clamp((drink.sickUntil-matchElapsed)/1.3,0,1);for(let i=0;i<7;i++){const u=clamp(t*1.7-i*.06,0,1);if(u>0&&u<1)local(drink.sickPoint,Math.sin(i*2.4)*u*.2,1.15*(1-u*u),.48+u*1.1,.05,.06,.07,'#b4ab64')}}
 return new Float32Array(vertices)
};

// The original Wrexham Turf uses the same patron rig and five-second decision delay.
const cityPubTickBase=cityPubTick;
cityPubTick=function(j,dt){
 const p=j?.pub;if(!p)return cityPubTickBase(j,dt);
 const here=cityPubInside();
 if(here&&!paused){p.bbEnteredAt??=matchElapsed;for(const a of [p.wayne,...p.fans]){if(a===p.wayne)a.bbBarman=true;tickPubPerson(a,p.fight)}}
 else if(!here)p.bbEnteredAt=null;
 if(!p.prompted&&here&&!paused&&matchElapsed-(p.bbEnteredAt??matchElapsed)<5)return false;
 return cityPubTickBase(j,dt);
};
const cityPubActorsBase=cityPubActors;
cityPubActors=function(j){
 const p=j?.pub;if(!p||p.fight)return cityPubActorsBase(j);
 const original=humanModel;
 humanModel=function(a,o,w,armed){const source=a===p.wayne?p.wayne:p.fans.find(f=>f===a||f.index!=null&&f.index===a.index);if(!source)return original(a,o,w,armed);return drawPubPerson(original,{...a,bbBarman:source===p.wayne,bbDrink:source.bbDrink},o,w,armed,false)};
 try{return cityPubActorsBase(j)}finally{humanModel=original}
};
})();
