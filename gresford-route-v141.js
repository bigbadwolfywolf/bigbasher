/* V141 — one optional long-distance checkpoint per leg, clear turn-by-turn arrows.
   Existing story gates, rescue, historical tour, rewards and physics remain unchanged. */
(()=>{
'use strict';
const api=window.BB141GresRoute;if(!api)return;
const on=()=>api.active()&&!!api.run()&&!!player&&!finishResult&&!api.run().tour&&!api.run().roaming&&!api.run().roamPrompt;
const leg=r=>!r.restored?'church':r.mayor?.released&&!r.mayor.delivered?'return':r.mayor&&!r.mayor.released?'cricket':'local';
const reachedPrior=bb107CheckpointContains;
bb107CheckpointContains=function(p){if(on()&&p&&Math.abs((player.y||0)-(p.y||0))<1.7)return Math.hypot(player.x-p.x,player.z-p.z)<=3.2;return reachedPrior(p)};
api.wrapCheckpoint((cpPrior,from,goal)=>{
 if(!on())return cpPrior(from,goal);
 const r=api.run(),k=leg(r),seen=r.bb141LongLegs||(r.bb141LongLegs={});
 if(k==='local'||seen[k]||dist(from,goal)<68)return null;
 // Choose the first clear, obvious road section on the actual walking path.
 let path=[];try{path=cachedPathfind(from,{x:goal.x,z:goal.z,y:goal.y||0},{r:.43,h:1.82})||[]}catch{}
 const options=[];let prev=from,travel=0;
 for(const step of path){const d=dist(prev,step);if(d<.01)continue;
  for(let u=4;u<=d;u+=4){const x=prev.x+(step.x-prev.x)*u/d,z=prev.z+(step.z-prev.z)*u/d,n=travel+u;if(n<28||n>82||dist(from,{x,z})<22||dist({x,z},goal)<14)continue;
   const road=api.roadGap(x,z);if(road>3.1)continue;
   const p=api.foot(x,z);if(!p||dist(p,goal)>=dist(from,goal)-8||blocked(p.x,p.z,p.y,.80,1.8))continue;
   options.push({p,score:Math.abs(n-58)+road*6})
  }travel+=d;prev=step;if(travel>90)break
 }
 options.sort((a,b)=>a.score-b.score);
 const result=options[0]?.p||null;if(result)seen[k]=true;return result;
});
const checkpointPrior=bb83Checkpoint;
bb83Checkpoint=function(t){return on()?!!t?.bb69Checkpoint&&checkpointPrior(t):checkpointPrior(t)};
// Keep the current objective's wording. The waypoint arrow points at a walkable bend,
// rather than across a wall; it is guidance, not another checkpoint to collect.
const targetPrior=objectiveTarget;
objectiveTarget=function(...args){
 const target=targetPrior(...args);if(!on()||!target?.p||target.away||!Number.isFinite(target.p.x)||target.bb69Checkpoint)return target;
 const p=target.p,d=dist(player,p),r=api.run(),key=target.name||'Next objective';if(d<5||p.hp!=null){r.bb141Way=null;return target}
 let q=r.bb141Way;if(q?.direct&&q.key===key&&dist(q.goal,p)<5&&matchElapsed<q.retry&&dist(q.from,player)<8)return target;
 if(!q||q.key!==key||dist(q.goal,p)>5||matchElapsed>=q.retry&&(dist(q.from,player)>10||!q.path.length)){
  if(api.clearPath(player,p,.40)){r.bb141Way={direct:true,key,goal:{x:p.x,z:p.z},from:{x:player.x,z:player.z},path:[],retry:matchElapsed+1.2};return target}
  let path=[];try{path=cachedPathfind(player,{x:p.x,z:p.z,y:p.y||0},{r:.40,h:1.80})||[]}catch{}
  q=r.bb141Way={key,goal:{x:p.x,z:p.z},from:{x:player.x,z:player.z},path:path.filter(v=>Number.isFinite(v.x)&&Number.isFinite(v.z)),retry:matchElapsed+2.8}
 }
 while(q.path.length&&dist(player,q.path[0])<2.3)q.path.shift();
 if(!q.path.length)return target;
 // Skip insignificant bends if the next segment is directly visible.
 let i=0;if((q.lookAt||0)<=matchElapsed){q.lookAt=matchElapsed+.5;for(let j=1;j<Math.min(q.path.length,8);j++){if(dist(player,q.path[j])>27||!api.clearPath(player,q.path[j],.40))break;i=j}}
 if(i>0)q.path.splice(0,i);
 return {...target,p:{...q.path[0],y:q.path[0].y||0},bb141Turn:true}
};
const hudPrior=objectiveNavHUD;
objectiveNavHUD=function(...args){const out=hudPrior(...args);if(!on())return out;const o=$('objectiveNavName');if(!o)return out;
 if(api.route()?.p){const k=leg(api.run());o.textContent=k==='church'?'CHECKPOINT · CHURCH':k==='cricket'?'CHECKPOINT · CRICKET CLUB':'CHECKPOINT · RETURN';}
 const label=$('bbGresPhase');if(label){const r=api.run();label.textContent=!r.restored?'1 / 3 · ANCIENT YEW':!r.mayor?'2 / 3 · CHURCH BELLS':!r.mayor.delivered?'3 / 3 · MAYOR ESCORT':'MISSION COMPLETE'}
 return out
};
})();
