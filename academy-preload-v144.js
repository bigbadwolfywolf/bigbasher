// Preserve late-registered armoury rewards during the legacy engine's synchronous startup saves.
(function(){
 const storage=window.ArenaAccounts?.storage;if(!storage)return;
 const original=storage.setItem,superId=id=>typeof id==='string'&&(id.startsWith('bb144_')||id.startsWith('book_bb144_'));
 storage.setItem=function(key,value){
  if(key==='clash-academy-v1'||key==='clash-first-strike-v1'){
   try{
    const prior=JSON.parse(storage.getItem(key)||'{}'),next=JSON.parse(value);
    if(key==='clash-academy-v1'){
     for(const field of ['mastery','reviewed','courseHistory'])for(const [id,entry] of Object.entries(prior[field]||{}))if(superId(id)&&!(id in (next[field]||{})))(next[field]||(next[field]={}))[id]=entry;
    }else{
     next.owned=[...new Set([...(next.owned||[]),...(prior.owned||[]).filter(superId)])];
     if(superId(prior.active)&&next.owned.includes(prior.active))next.active=prior.active;
    }
    value=JSON.stringify(next)
   }catch{}
  }
  return original.call(storage,key,value)
 };
 window.BB144FinishPreload=()=>{storage.setItem=original;delete window.BB144FinishPreload};
})();
