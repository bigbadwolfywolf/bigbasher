/* Big Basher account service. Public browser configuration only. */
(function(){
'use strict';
const CONFIG={url:'https://vporjusdujltdivigemm.supabase.co',publishableKey:'sb_publishable_yuKHqE3wzZC_WfhJw1r4pw_93F5RTgt',redirect:'https://bigbadwolfywolf.github.io/bigbasher/'};
const KEYS=['clash-first-strike-v1','clash-arena-career-v2','clash-academy-v1','clash-clay-scores-v1','clash-math-clay-scores-v1','clash-learning-v1','clash-companion-v1','clash-avatar-v1'];
let sessionStore;try{sessionStore=window.sessionStorage}catch{}if(!sessionStore){sessionStore={getItem(){return null},setItem(){throw new Error('Session storage unavailable')},removeItem(){}}}
const AV=KEYS[7], AUTH='bb.session.v1', GUEST='bb.guest.name', PREFIX='bb.player.', uuid=x=>typeof x==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x);
const read=(k,store=localStorage)=>{try{return JSON.parse(store.getItem(k)||'null')}catch{return null}};
const write=(k,v,store=localStorage)=>{try{store.setItem(k,JSON.stringify(v));return true}catch{return false}};
const remove=(k,store=localStorage)=>{try{store.removeItem(k)}catch{}};
const raw=(k)=>{try{return localStorage.getItem(k)}catch{return null}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const configured=()=>/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(CONFIG.url)&&/^sb_publishable_[A-Za-z0-9_-]+$/.test(CONFIG.publishableKey);
let session=read(AUTH,sessionStore),uid=null,meta=null,owner=false,ownerUnlocked=false,ready=false,syncing=null,refreshing=null,syncTimer=null,conflict=null,bridge=null,view='home',draft=null,busy=false,panel=null,status='Guest · saved on this browser',recoveryToken=null;
const validSession=(s)=>s&&uuid(s.id)&&typeof s.access==='string'&&typeof s.refresh==='string';
if(!configured()||!validSession(session))session=null;
if(session){const m=read(PREFIX+session.id+'.meta');if(m&&Number.isInteger(m.revision)&&m.revision>0){uid=session.id;meta=m;status='Checking online save…'}}
const keyFor=(k,id=uid)=>id&&KEYS.includes(k)?PREFIX+id+'.'+k:k;
function setMeta(){if(uid&&meta)write(PREFIX+uid+'.meta',meta)}
function snapshot(id=uid){const out={};for(const k of KEYS){const v=read(keyFor(k,id));if(v!==null)out[k]=v}return out}
function saveDirty(){if(!uid||!meta)return;meta.dirty=true;setMeta();status='Changes saved on this device · syncing…';refreshLabel();if(ready&&!conflict){clearTimeout(syncTimer);syncTimer=setTimeout(()=>syncNow(),1400)}}
const storage={getItem(k){return raw(keyFor(k))},setItem(k,v){const key=keyFor(k);try{if(localStorage.getItem(key)===String(v))return;localStorage.setItem(key,String(v));if(uid&&KEYS.includes(k))saveDirty()}catch{status='Device storage unavailable';refreshLabel()}}};
const palettes={hair:['#473326','#1b1d29','#a46a39','#e1bd70','#ac5746','#e4e1d9','#7c6eb0','#36a4a1'],skin:['#efc59f','#c89a76','#ac7955','#805139','#55372c','#f2d6bd'],eyes:['#263644','#41679b','#6e925d','#794f35','#ac7cb0','#46bdd1']};
const opts={hairStyle:['Short','Spiky','Swept','Mohawk','Bun','Curly','Long','Bald','Afro','Dreadlocks'],eyeStyle:['Classic','Wide','Focused','Happy'],mouthStyle:['Smile','Neutral','Grin','Surprised','Determined'],hairColor:['Brown','Black','Copper','Blonde','Auburn','Silver','Purple','Teal'],eyeColor:['Dark','Blue','Green','Brown','Violet','Cyan'],skin:['Warm light','Tan','Medium','Deep','Dark','Fair']};
const defaults={hairStyle:0,hairColor:0,eyeStyle:0,eyeColor:0,mouthStyle:0,skin:1};
function cleanAvatar(x){const a={};for(const k in defaults){const v=x&&x[k];a[k]=Number.isInteger(v)&&v>=0&&v<opts[k].length?v:defaults[k]}return a}
function avatar(){return cleanAvatar(read(keyFor(AV)))}
function appearance(a=avatar()){a=cleanAvatar(a);return {...a,hair:palettes.hair[a.hairColor],skinColor:palettes.skin[a.skin],eye:palettes.eyes[a.eyeColor]}}
function setAvatar(a){storage.setItem(AV,JSON.stringify(cleanAvatar(a)));if(bridge)bridge.refreshAvatar()}
const safeName=n=>typeof n==='string'&&/^[A-Za-z][A-Za-z0-9]{3,27}$/.test(n);
function name(){return uid&&safeName(meta?.username)?meta.username:safeName(read(GUEST))?read(GUEST):'Guest'}
function refreshLabel(){if(!bridge)return;bridge.label(name(),status,!!uid,configured(),owner)}
const questions=[
 {q:'Which arena would you explore?',o:['Frozen mountain','Space station','Football stadium','Neon city'],p:[['Frost','Glacier','Ice','Snow'],['Nova','Cosmic','Lunar','Star'],['Titan','Stadium','Goal','Arena'],['Neon','Volt','Pixel','Turbo']]},
 {q:'Which companion would join your squad?',o:['Wolf','Falcon','Dragon','Robot'],p:[['Wolf','Hound','Paw','Howl'],['Falcon','Hawk','Wing','Eagle'],['Dragon','Drake','Flame','Wyvern'],['Bot','Mech','Droid','Gear']]},
 {q:'What is your favourite play style?',o:['Clever strategy','Fast movement','Brave defence','Creative adventure'],p:[['Sage','Tactic','Mind','Quest'],['Dash','Swift','Bolt','Rush'],['Guard','Shield','Knight','Brave'],['Spark','Scout','Forge','Mystic']]}
];
const pick=a=>a[Math.floor(Math.random()*a.length)];
function generateNames(a){const start=Math.floor(Math.random()*9000);return Array.from({length:5},(_,i)=>{const x=questions.map((q,j)=>pick(q.p[a[j]]||q.p[Math.floor(Math.random()*q.p.length)]));return (i%2?x[2]+x[1]:x[0]+x[1])+String(1000+(start+i*1747)%9000)})}
function startNames(kind){draft={kind,answers:[],names:[],chosen:'',avatar:avatar(),importGuest:false};view='questions';render()}
function answerQuestion(i){if(!draft||view!=='questions'||!Number.isInteger(i)||i<0||i>3)return;draft.answers.push(i);if(draft.answers.length===3){draft.names=generateNames(draft.answers);draft.answers=[];view='names'}render()}
function chooseName(i){if(!draft||!draft.names[i])return;draft.chosen=draft.names[i];draft.names=[];view='avatar';render()}
function startAvatar(){draft={kind:'edit',avatar:avatar()};view='avatar';render()}
function avatarStep(k,d){if(!draft||!opts[k])return;draft.avatar[k]=(draft.avatar[k]+d+opts[k].length)%opts[k].length;renderAvatarOnly()}
function randomAvatar(){if(!draft)return;for(const k in opts)draft.avatar[k]=Math.floor(Math.random()*opts[k].length);renderAvatarOnly()}
function renderAvatarOnly(){if(!panel||!draft)return;for(const k in opts){const e=panel.querySelector('#bb-val-'+k);if(e)e.textContent=opts[k][draft.avatar[k]]}const cv=panel.querySelector('#bb-avatar-preview');if(cv&&bridge)bridge.preview(cv,appearance(draft.avatar));}
function apiError(text,code=0){const e=new Error(text);e.status=code;return e}
async function request(path,method='GET',body=null,token=null){
 if(!configured())throw apiError('Online accounts are not connected yet.');
 const base=CONFIG.url.replace(/\/$/,'');
 const controller=typeof AbortController==='function'?new AbortController():null;
 const timer=controller?setTimeout(()=>controller.abort(),12000):null;
 try{const headers={'apikey':CONFIG.publishableKey,'Accept':'application/json','Content-Type':'application/json'};if(token)headers.Authorization='Bearer '+token;
  const res=await fetch(base+path,{method,headers,cache:'no-store',body:body===null?undefined:JSON.stringify(body),signal:controller?.signal});
  let data=null;try{data=await res.json()}catch{}if(!res.ok)throw apiError((data?.message||data?.msg||data?.error_description||data?.error||'Request failed').slice(0,220),res.status);return data
 }finally{if(timer)clearTimeout(timer)}
}
function keepSession(a,id){const s={id:id||a.user?.id,access:a.access_token,refresh:a.refresh_token,expires:Date.now()+Math.max(30,Number(a.expires_in)||3600)*1000};if(!validSession(s))throw apiError('Unable to verify the session. Please sign in again.');if(!write(AUTH,s,sessionStore))throw apiError('This browser blocks session storage. Open the game directly in a normal tab.');session=s;return s}
async function token(){if(!session)throw apiError('Please sign in.');if(session.expires>Date.now()+60000)return session.access;
 if(!refreshing){const old=session;refreshing=request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:old.refresh}).then(a=>{if(session===old)keepSession(a,old.id);return session.access}).finally(()=>{refreshing=null})}return refreshing}
async function rpc(fn,body={}){return request('/rest/v1/rpc/'+fn,'POST',body,await token())}
const rowData=x=>Array.isArray(x)?x[0]:x;
async function loadRow(){const rows=await request('/rest/v1/arena_players?select=user_id,username,progress,revision,updated_at&user_id=eq.'+encodeURIComponent(session.id),'GET',null,await token());return rowData(rows)||null}
function validateRow(row){return row&&row.user_id===session?.id&&safeName(row.username)&&Number.isInteger(row.revision)&&row.revision>0&&row.progress&&typeof row.progress==='object'}
function cacheRow(row){if(!validateRow(row))throw apiError('Invalid online save.');const id=session.id;for(const k of KEYS){const target=keyFor(k,id);if(Object.prototype.hasOwnProperty.call(row.progress,k))write(target,row.progress[k]);else remove(target)}const m={username:row.username,revision:row.revision,dirty:false};write(PREFIX+id+'.meta',m);return m}
function reload(){document.location.reload()}
function activateRow(row){cacheRow(row);reload()}
function backup(id=uid){if(id)write(PREFIX+id+'.backup',{at:Date.now(),progress:snapshot(id),meta:read(PREFIX+id+'.meta')})}
async function verifyOwner(){try{owner=(await rpc('arena_is_owner'))===true}catch{owner=false}if(!owner)ownerUnlocked=false;refreshLabel()}
async function unlockOwner(password){
 if(!configured()||!uid||!session||!owner)throw apiError('Owner access is unavailable.');
 if(typeof password!=='string'||!password||password.length>128)throw apiError('Enter your account password.');
 const id=uid,oldAccess=await token(),u=await request('/auth/v1/user','GET',null,oldAccess);
 if(u?.id!==id||!u.email)throw apiError('Please sign in again.');
 // Re-authenticate against Supabase. Do not store the password or trust a local flag.
 let fresh;try{fresh=await request('/auth/v1/token?grant_type=password','POST',{email:u.email,password})}
 catch(e){throw apiError(e.status===429?'Too many attempts. Wait and try again.':'Incorrect password or connection problem. Try again.',e.status)}
 if(fresh?.user?.id!==id||uid!==id||session?.id!==id)throw apiError('Account changed. Please sign in again.');
 if((await request('/rest/v1/rpc/arena_is_owner','POST',{},fresh.access_token))!==true){owner=false;ownerUnlocked=false;refreshLabel();throw apiError('This account does not have owner access.')}
 keepSession(fresh,id);ownerUnlocked=true;
 // End only the old login session, never the newly issued owner session.
 if(oldAccess!==fresh.access_token){try{await request('/auth/v1/logout?scope=local','POST',{},oldAccess)}catch{}}
 refreshLabel();return true
}
function lockOwner(){ownerUnlocked=false}
function installOwnerButton(){
 if(!configured())return;
 const admin=document.getElementById('adminOpen'),profile=document.getElementById('accountOpen');
 if(!admin||!profile)return;
 profile.after(admin);admin.classList.add('bb-owner-glyph');admin.title='Owner powers';admin.setAttribute('aria-label','Unlock owner powers');
 admin.addEventListener('click',e=>{
   if(uid&&owner&&ownerUnlocked)return; // existing game panel handler now runs
   e.preventDefault();e.stopImmediatePropagation();
   if(uid&&owner&&bridge.canOpen())open('owner-auth');
 },true);
 document.getElementById('logout')?.addEventListener('click',lockOwner,true);
}
async function afterLogin(data){
 keepSession(data);
 let row=await loadRow();if(!row){startNames('new');return}
 if(!validateRow(row))throw apiError('Invalid online save.');
 const id=session.id,m=read(PREFIX+id+'.meta');
 if(m?.dirty){reload();return}
 activateRow(row)
}
async function syncNow(){
 if(!uid||!session||!meta||!ready||conflict||!meta.dirty)return false;if(syncing)return syncing;
 clearTimeout(syncTimer);const id=uid,rev=meta.revision,progress=snapshot(),serial=JSON.stringify(progress);
 syncing=(async()=>{try{
  const row=rowData(await rpc('arena_save_progress',{p_revision:rev,p_progress:progress}));if(!validateRow(row)||uid!==id)throw apiError('Unexpected save response.');
  meta.revision=row.revision;meta.dirty=JSON.stringify(snapshot())!==serial;setMeta();status=meta.dirty?'Changes waiting to sync…':'Cloud save up to date';refreshLabel();if(meta.dirty)syncTimer=setTimeout(()=>syncNow(),900);return true
 }catch(e){if(String(e.message).includes('SAVE_CONFLICT')||e.status===409){try{conflict=await loadRow()}catch{}status='Save conflict · open Player Account';}else status='Offline or signed out · changes saved here';refreshLabel();return false}finally{syncing=null}})();return syncing
}
async function boot(){
 if(!session||!uid)return;
 try{const row=await loadRow();if(!validateRow(row))throw apiError('Profile no longer exists.');ready=true;await verifyOwner();
  if(meta.revision!==row.revision){if(meta.dirty){conflict=row;status='Save conflict · open Player Account';refreshLabel();return}if(bridge?.canOpen()){activateRow(row);return}conflict=row;status='New cloud save · open Player Account';refreshLabel();return}
  if(meta.dirty)await syncNow();else{status='Cloud save up to date';refreshLabel()}
 }catch(e){ready=false;owner=false;ownerUnlocked=false;status=e.status===401||e.status===403?'Session expired · sign in again':'Offline · progress saved on this device';refreshLabel()}
}
async function finishDraft(){if(!draft)return;
 if(draft.kind==='edit'){setAvatar(draft.avatar);draft=null;view='home';render();return}
 if(draft.kind==='guest'){write(GUEST,draft.chosen);setAvatar(draft.avatar);draft=null;refreshLabel();view='home';render();return}
 if(!session||!safeName(draft.chosen))throw apiError('Sign in to create your profile.');
 const progress=draft.importGuest?snapshot(null):{};progress[AV]=cleanAvatar(draft.avatar);
 const row=rowData(await rpc('arena_create_profile',{p_username:draft.chosen,p_progress:progress}));if(!validateRow(row))throw apiError('Profile not created.');
 draft=null;activateRow(row)
}
async function logout(force=false){
 if(!force&&uid&&meta?.dirty){await syncNow();if(meta.dirty){view='logout-pending';render();return}}
 if(session){try{await request('/auth/v1/logout?scope=local','POST',{},await token())}catch{}}
 remove(AUTH,sessionStore);session=null;uid=null;meta=null;owner=false;ownerUnlocked=false;reload()
}
async function deleteAccount(){if(!session)return;const deleted=await rpc('arena_delete_account');if(!deleted)throw apiError('Account was not deleted.');const id=session.id;for(const k of KEYS)remove(keyFor(k,id));remove(PREFIX+id+'.meta');remove(PREFIX+id+'.backup');remove(AUTH,sessionStore);session=null;uid=null;meta=null;reload()}
function button(label,action,cls='btn',disabled=false){return '<button type="button" class="'+cls+'" data-action="'+action+'"'+(disabled?' disabled':'')+'>'+esc(label)+'</button>'}
function message(s){const e=panel?.querySelector('#bb-message');if(e)e.textContent=s}
function lock(v){busy=v;const el=panel?.querySelector('#bb-body');if(el)for(const b of el.querySelectorAll('button,input')){if(v&&!b.disabled){b.dataset.bbLock='1';b.disabled=true}else if(!v&&b.dataset.bbLock){delete b.dataset.bbLock;b.disabled=false}}const close=panel?.querySelector('#accountClose');if(close)close.disabled=v}
function header(t,sub=''){return '<h3>'+esc(t)+'</h3>'+(sub?'<p>'+esc(sub)+'</p>':'')}
function authForm(kind){const sign=kind==='register',reset=kind==='reset';return header(sign?'Create your online account':reset?'Reset password':'Sign in','Use a private email address. Children should ask a parent or guardian first.')+'<form id="bb-auth-form"><label>Email address<input id="bb-email" type="email" autocomplete="email" required maxlength="254"></label>'+(!reset?'<label>Password<input id="bb-password" type="password" autocomplete="'+(sign?'new-password':'current-password')+'" required minlength="8" maxlength="128" placeholder="8 or more characters"></label>':'')+'<button class="primary" type="submit">'+(sign?'CREATE ACCOUNT':reset?'SEND RECOVERY EMAIL':'SIGN IN')+'</button></form>'+button('BACK','home')+(!sign&&!reset?button('FORGOT PASSWORD','reset'):'')}
function render(){
 if(!panel)return;const body=panel.querySelector('#bb-body');let html='';
 switch(view){
 case 'home':
  html=header(uid?'Your player profile':'Play your way',uid?'Progress is separate for each online account.':'Guest mode works without an account. Online accounts save progress between devices.')+'<div class="bb-identity"><b>'+esc(name())+'</b><span>'+esc(status)+'</span></div><div class="bb-actions">'+button('CUSTOMISE AVATAR','avatar','primary')+(uid?button('SAVE NOW','sync'):button('CHOOSE GUEST NAME','guest'))+(uid?button('SIGN OUT','logout'):button('SIGN IN','login','btn',!configured()))+(uid?button('DELETE ACCOUNT','delete'):button('CREATE ACCOUNT','register','btn',!configured()))+'</div>'+(!configured()?'<p class="bb-note">Online accounts will be available once the game owner connects the database. Guest progress stays on this browser.</p>':'')+(session&&!uid?button('FINISH ACCOUNT SETUP','continue')+button('SIGN OUT','logout'):'')+(conflict?button('RESOLVE SAVE CONFLICT','conflict','primary'):'')+(!uid?'<div class="bb-actions">'+button('PLAY AS GUEST','close','primary')+'</div>':'');break;
 case 'login':case 'register':case 'reset':html=authForm(view);break;
 case 'owner-auth':html=header('Owner access','Enter your existing private game account password to unlock God Mode and owner tools for this session.')+'<form id="bb-auth-form"><label>Account password<input id="bb-password" type="password" required maxlength="128" autocomplete="current-password"></label><button class="primary" type="submit">UNLOCK OWNER POWERS</button></form>'+button('CANCEL','home');break;
 case 'questions':{const i=draft.answers.length,q=questions[i];html=header('Create your player name','Question '+(i+1)+' of 3 · Game preferences only. Answers are discarded when the names are generated.')+'<div class="bb-progress"><i style="width:'+((i+1)*100/3)+'%"></i></div><h4>'+esc(q.q)+'</h4><div class="bb-options">'+q.o.map((o,j)=>button(o,'answer:'+j)).join('')+'</div>';break}
 case 'names':html=header('Choose one of five names','Select a generated nickname. Only the name you choose is saved.')+'<div class="bb-options">'+draft.names.map((n,i)=>button(n,'name:'+i,'bb-name')).join('')+'</div>'+button('START AGAIN','restart');break;
 case 'avatar':{html=header('Create your avatar',draft.chosen?'Operator: '+draft.chosen:'Change your appearance at any time.')+'<div class="bb-avatar-grid"><div class="bb-preview"><canvas id="bb-avatar-preview" width="220" height="240" aria-label="3D avatar preview"></canvas></div><div class="bb-custom">'+Object.keys(opts).map(k=>'<div class="bb-choice"><label>'+esc({hairStyle:'Hair style',hairColor:'Hair colour',eyeStyle:'Eye shape',eyeColor:'Eye colour',mouthStyle:'Mouth',skin:'Skin tone'}[k])+'</label><div>'+button('◀','prev:'+k)+'<strong id="bb-val-'+k+'">'+esc(opts[k][draft.avatar[k]])+'</strong>'+button('▶','next:'+k)+'</div></div>').join('')+'</div></div><div class="bb-actions">'+button('RANDOMISE','random')+button(draft.kind==='new'?'CONTINUE':'SAVE AVATAR','avatar-done','primary')+'</div>';break}
 case 'import':html=header('Start your online profile','Your current guest save stays on this browser. You may copy it into this new account once.')+'<div class="bb-options">'+button('KEEP MY EXISTING PROGRESS','import:yes','primary')+button('START A NEW CAREER','import:no')+'</div>';break;
 case 'confirm':html=header('Check your email','Open the verification link, then return here to sign in. Ask your parent or guardian for help if needed.')+button('SIGN IN','login','primary');break;
 case 'recovery':html=header('Choose a new password','Enter a new password with at least eight characters.')+'<form id="bb-auth-form"><label>New password<input id="bb-password" type="password" autocomplete="new-password" required minlength="8" maxlength="128"></label><button type="submit" class="primary">UPDATE PASSWORD</button></form>';break;
 case 'conflict':html=header('Two different saves','Another device has updated this account. Choose which version to keep. Your local copy is backed up on this device before switching.')+'<div class="bb-options">'+button('USE THE CLOUD SAVE','cloud','primary')+button('KEEP THIS DEVICE SAVE','local')+'</div>';break;
 case 'logout-pending':html=header('Cloud save still pending','Your latest changes are stored on this device but haven’t reached the cloud. Sign in to the same account here to retry. They won’t be transferred to another account.')+button('KEEP PLAYING','home','primary')+button('SIGN OUT · KEEP LOCAL SAVE','logout-force');break;
 case 'delete':html=header('Delete account?','This permanently removes your online account, books, scores and dog. It cannot be undone.')+button('CANCEL','home','primary')+button('DELETE MY ACCOUNT','delete-confirm','btn');break;
 }
 body.innerHTML=html;message('');if(view==='avatar')renderAvatarOnly();if(bridge)bridge.focusReset()
}
async function runAction(action){
 if(busy)return;const [cmd,arg]=action.split(':');
 if(['home','login','register','reset','delete'].includes(cmd)){draft=null;view=cmd;render();return}
 if(cmd==='close'){close();return}
 if(cmd==='guest'){startNames('guest');return}
 if(cmd==='avatar'){startAvatar();return}
 if(cmd==='answer'){answerQuestion(Number(arg));return}
 if(cmd==='restart'){startNames(draft.kind);return}
 if(cmd==='name'){chooseName(Number(arg));return}
 if(cmd==='prev'||cmd==='next'){avatarStep(arg,cmd==='prev'?-1:1);return}
 if(cmd==='random'){randomAvatar();return}
 if(cmd==='avatar-done'&&draft.kind==='new'){view='import';render();return}
 if(cmd==='conflict'){if(conflict){view='conflict';render()}return}
 lock(true);
 try{
  if(cmd==='avatar-done')await finishDraft();
  else if(cmd==='import'){draft.importGuest=arg==='yes';await finishDraft()}
  else if(cmd==='sync'){await boot();await syncNow();if(conflict)view='conflict';render();message(status)}
  else if(cmd==='logout')await logout();else if(cmd==='logout-force')await logout(true)
  else if(cmd==='continue'){const row=await loadRow();if(row)activateRow(row);else startNames('new')}
  else if(cmd==='cloud'){if(!conflict)return;backup();activateRow(conflict)}
  else if(cmd==='local'){if(!conflict)return;backup();meta.revision=conflict.revision;meta.dirty=true;conflict=null;setMeta();ready=true;if(await syncNow())reload();else{view='home';render();message(status)}}
  else if(cmd==='delete-confirm')await deleteAccount()
 }catch(e){if(cmd==='import'&&/duplicate|unique|23505/i.test(e.message)){draft.names=generateNames([]);draft.chosen='';view='names';render();message('That name was just taken. Choose another.')}else message(e.message||'Connection problem. Please try again.')}finally{lock(false)}
}
async function submit(e){
 if(e.target.id!=='bb-auth-form')return;e.preventDefault();if(busy)return;
 const email=panel.querySelector('#bb-email')?.value.trim(),pw=panel.querySelector('#bb-password')?.value;const which=view;lock(true);
 try{
  if(which==='owner-auth'){
   await unlockOwner(pw);
   const field=panel.querySelector('#bb-password');if(field)field.value='';lock(false);close();document.getElementById('adminOpen')?.click();return
  }
  if(which==='login'){const a=await request('/auth/v1/token?grant_type=password','POST',{email,password:pw});await afterLogin(a)}
  else if(which==='register'){const a=await request('/auth/v1/signup?redirect_to='+encodeURIComponent(CONFIG.redirect),'POST',{email,password:pw});if(a?.access_token)await afterLogin(a);else{view='confirm';render()}}
  else if(which==='reset'){await request('/auth/v1/recover?redirect_to='+encodeURIComponent(CONFIG.redirect),'POST',{email});view='login';render();message('If the account exists, a password recovery link will be sent.')}
  else if(which==='recovery'&&recoveryToken){await request('/auth/v1/user','PUT',{password:pw},recoveryToken);recoveryToken=null;view='login';render();message('Password updated. Sign in with your new password.')}
 }catch(e){if(which==='login'||which==='register'){if(!uid){remove(AUTH,sessionStore);session=null;draft=null;view=which;render()}}message(e.message||'Unable to connect. Please try again.')}finally{const f=panel.querySelector('#bb-password');if(f)f.value='';lock(false)}
}
const css=`
/* Discreet crown next to the account name. Visible only after the backend confirms ownership. */
#adminOpen.bb-owner-glyph{font-size:0!important;min-width:33px;width:33px;height:35px;padding:0!important;display:inline-flex;align-items:center;justify-content:center;border-color:#766b45;color:#eed28a;flex-shrink:0}
#adminOpen.bb-owner-glyph[hidden]{display:none!important}
#adminOpen.bb-owner-glyph::before{content:'♛';font-size:18px;line-height:1}
#adminOpen.bb-owner-glyph:hover,#adminOpen.bb-owner-glyph:focus-visible{border-color:#ffe2a2;background:#453c29}

#accountPanel .bb-card{max-width:740px;width:min(94%,740px);max-height:94%;overflow:auto;padding:18px;border:1px solid #486679;border-radius:18px;background:linear-gradient(145deg,#192a37,#101c27);box-shadow:0 20px 80px #0008}#accountPanel .bb-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}#accountPanel h2{margin:0;color:#f5e6bb}#accountPanel h3{margin:10px 0 4px;color:#e8f0f4;font-size:20px}#accountPanel p{color:#afc3cf;line-height:1.45;font-size:13px;margin:6px 0 12px}#accountPanel h4{font-size:18px;margin:16px 0 12px}#accountPanel .bb-identity{padding:14px;display:grid;gap:5px;background:#172c3b;border:1px solid #426777;border-radius:10px;margin-bottom:14px}#accountPanel .bb-identity b{color:#79e5d0;font-size:21px}#accountPanel .bb-identity span{font-size:12px;color:#a7bdc8}#accountPanel .bb-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}#accountPanel .bb-options{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:8px;margin:12px 0}#accountPanel .bb-options button{min-height:48px}#accountPanel button{white-space:normal}#accountPanel .bb-name{background:linear-gradient(#284d5e,#1c3444);border:1px solid #63c4c0;border-radius:8px;color:#dcfff9;font-size:17px;font-weight:800;cursor:pointer}#accountPanel .bb-progress{height:6px;background:#101b25;border-radius:8px;overflow:hidden}#accountPanel .bb-progress i{display:block;height:100%;background:#79e5d0}#accountPanel form{display:grid;gap:12px;margin:12px 0}#accountPanel form label{display:grid;gap:5px;color:#b9d0dc;font-weight:700}#accountPanel input{padding:12px;background:#0b1b28;color:#e6f4ff;border:1px solid #4c697e;border-radius:8px;width:100%;font-size:16px}#accountPanel .bb-avatar-grid{display:grid;grid-template-columns:minmax(125px,1fr) minmax(190px,1.25fr);gap:14px;align-items:center}#accountPanel .bb-preview{background:radial-gradient(ellipse,#3b5358,#152734);border:1px solid #486275;border-radius:14px;padding:5px;text-align:center}#accountPanel #bb-avatar-preview{position:static!important;width:100%;height:auto;max-height:240px;object-fit:contain}#accountPanel .bb-custom{display:grid;gap:6px}#accountPanel .bb-choice label{font-size:12px;color:#adc4ce;margin-bottom:3px;display:block}#accountPanel .bb-choice>div{display:flex;align-items:center;gap:7px}#accountPanel .bb-choice strong{text-align:center;flex:1;font-size:14px}#accountPanel .bb-choice button{min-width:38px;padding:8px 10px}#bb-message{color:#ffd36d;line-height:1.5;font-weight:700;margin-top:12px;min-height:18px;font-size:12px}#accountPanel .bb-note{background:#243647;border:1px solid #465e6b;padding:10px;border-radius:8px}#bb-account-state{font-size:11px;color:#97cad1;max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#bb-profile-name{font-weight:900;color:#80e8ce;font-size:12px;overflow-wrap:anywhere}#avatarCustomize{margin-top:5px} @media(max-width:520px){#accountPanel .bb-card{width:96%;padding:12px}#accountPanel .bb-avatar-grid{grid-template-columns:1fr}#accountPanel #bb-avatar-preview{max-height:135px;width:125px}#accountPanel .bb-custom{grid-template-columns:1fr 1fr}#accountPanel .bb-choice button{min-width:30px;padding:7px}#accountPanel .bb-choice strong{font-size:12px}}
`;
function open(which='home',force=false){if(!panel||(!force&&!bridge.canOpen()))return;bridge.open();panel.hidden=false;view=which;if(which==='avatar')startAvatar();else render()}
function close(){if(busy||!panel||panel.hidden)return;draft=null;panel.hidden=true;view='home';bridge.close();if(session&&!uid){remove(AUTH,sessionStore);session=null;owner=false}refreshLabel()}
async function checkRedirect(){
 if(!configured())return;const hash=new URLSearchParams(location.hash.slice(1));if(!hash.has('access_token')&&!hash.has('error'))return;
 const type=hash.get('type'),access=hash.get('access_token'),refresh=hash.get('refresh_token'),expiry=Number(hash.get('expires_in'))||3600;
 history.replaceState(null,'',location.pathname+location.search);
 if(uid){open('home',true);message('Sign out of this player before using an account link.');return}
 if(type==='recovery'&&access){recoveryToken=access;open('recovery',true);return}
 if(access&&refresh){try{const u=await request('/auth/v1/user','GET',null,access);open('home',true);await afterLogin({user:u,access_token:access,refresh_token:refresh,expires_in:expiry})}catch(e){open('login',true);message('Verification complete. Sign in to continue.')}}else{open('login',true);message('Link expired or invalid. Sign in or request another recovery link.')}
}
function init(b){
 bridge=b;const style=document.createElement('style');style.textContent=css;document.head.appendChild(style);panel=document.createElement('section');panel.id='accountPanel';panel.className='dialog';panel.hidden=true;panel.innerHTML='<div class="bb-card"><div class="bb-head"><h2>PLAYER ACCOUNT</h2><button id="accountClose" class="btn" type="button">CLOSE</button></div><div id="bb-body"></div><div id="bb-message" role="status"></div></div>';document.querySelector('#stage').appendChild(panel);
 panel.addEventListener('click',e=>{const btn=e.target.closest('button[data-action]');if(btn)runAction(btn.dataset.action);else if(e.target.id==='accountClose')close()});panel.addEventListener('submit',submit);installOwnerButton();refreshLabel();
 if(configured()){if(/(?:access_token|error)=/.test(location.hash))checkRedirect();else boot();window.addEventListener('online',()=>boot());document.addEventListener('visibilitychange',()=>{if(document.hidden)syncNow();else if(bridge.canOpen())boot()})}
}
async function friendRoom(action,code="",state={}){if(!uid||!session)throw apiError("Sign in to play with friends.");return rpc("arena_friend_room",{p_action:action,p_code:code,p_state:state})}
window.ArenaAccounts={friendRoom,storage,avatar,appearance,name,init,open,close,isOpen:()=>!!panel&&!panel.hidden,configured,signedIn:()=>!!uid,ownerAllowed:()=>!!uid&&owner&&ownerUnlocked,sessionActive:()=>!!session,save:syncNow};
})();
