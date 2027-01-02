/* Standalone lobby uses document scrolling; embedded/fullscreen play keeps the original game layout. */
(()=>{'use strict';
const root=document.documentElement,stage=$('stage'),menu=$('menu'),quick=$('bb137PlayNow');
if(!stage||!menu||!quick)return;
let home=false,restoreScroll=0,wasInPlay=false;
const teamGrid=menu.querySelector('.online-play-grid');
if(teamGrid)for(const id of ['bbTeam21','bbTeam22']){const b=$(id);if(b)teamGrid.append(b)}
const status=$('bb137Status'),pace=$('paceStatus');if(status&&pace)status.after(pace);
function selectedStatus(){if(!status)return;const normal=match==='extraction'&&extractionVariant==='rescue'&&$('title').textContent.replace(/\s+/g,'').toUpperCase()==='OPERATIONEXTRACTION';status.hidden=normal}
new MutationObserver(selectedStatus).observe($('title'),{childList:true,subtree:true,characterData:true});selectedStatus();
function standalone(){return window.top===window.self&&!root.classList.contains('game-embed')&&!root.classList.contains('game-expanded')&&!root.classList.contains('game-immersive')&&!root.classList.contains('mobile-fps-layout')&&!document.fullscreenElement&&!document.webkitFullscreenElement}
function isHome(){return standalone()&&mode==='menu'&&!menu.hidden&&padCurrentPanel()==='menu'&&!Array.from(stage.children).some(el=>el.matches('.dialog,[aria-modal="true"]')&&!el.hidden&&el!==menu)}
function syncHome(){
 selectedStatus();const next=isHome();if(next===home){root.classList.toggle('bb137-home',next);return}
 if(home){restoreScroll=window.scrollY||0;if(mode==='play')restoreScroll=0}
 home=next;root.classList.toggle('bb137-home',home);layoutDirty=true;
 if(!home){window.scrollTo(0,0);if(mode==='play')wasInPlay=true}
 else{const y=wasInPlay?0:restoreScroll;wasInPlay=false;requestAnimationFrame(()=>{if(home)window.scrollTo(0,y)})}
}
function quickStart(){if(mode!=='menu'||accountLayer?.isOpen()||briefingState)return false;return launchModeGame('extraction')}
quick.onclick=quickStart;
$('friendPrivateOpen').onclick=()=>{friendRoomType='duel';friendOpen(false)};
$('bb137AvatarJump').onclick=()=>{const el=$('lobbyCustomizer');el.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});$('lobbySurprise').focus({preventScroll:true})};
// Preserve all other modes and the selected/replay button. Default controller focus is Play Now.
const defaultPad=padDefault;padDefault=function(panel,buttons){return panel==='menu'&&buttons.includes(quick)?quick:defaultPad(panel,buttons)};
const priorScroll=scrollTargetFor;scrollTargetFor=function(panel){return home&&panel==='menu'?document.scrollingElement:priorScroll(panel)};
// Menu panels are hidden by the existing engine. Watch only direct panel visibility and fullscreen state.
const visibility=new MutationObserver(syncHome);
visibility.observe(menu,{attributes:true,attributeFilter:['hidden']});
for(const child of stage.children){if(child!==menu&&(child.matches('section,.dialog,[aria-modal="true"]')||['shop','academy','hqDesignerPanel','hudSettingsPanel','rankPanel'].includes(child.id)))visibility.observe(child,{attributes:true,attributeFilter:['hidden']})}
visibility.observe(root,{attributes:true,attributeFilter:['class']});
document.addEventListener('fullscreenchange',syncHome);document.addEventListener('webkitfullscreenchange',syncHome);
const previousStart=start;start=function(...args){const out=previousStart.apply(this,args);syncHome();return out};
const previousLobby=lobby;lobby=function(...args){const out=previousLobby.apply(this,args);syncHome();return out};
// The obsolete in-game username/password form is never used by verified account owners.
$('adminFields').hidden=true;
syncHome();
})();