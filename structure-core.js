/* BB135: modular fictional arena structures. Positions are game units. */
(function(root){'use strict';
const defaults={stoneHealth:110,woodHealth:65,roofSpan:1.65,fallDelay:.42,gravity:17.8,stoneBounce:.06,woodBounce:.22,fallDamage:true,fatalRoofCollapse:true,fallDamageScale:.055,maxLoose:45,rubbleSeconds:3.2};
const EPS=.035;
const overlap=(a,b,axis)=>Math.min(a[axis]+a[{x:'w',z:'d'}[axis]]/2,b[axis]+b[{x:'w',z:'d'}[axis]]/2)-Math.max(a[axis]-a[{x:'w',z:'d'}[axis]]/2,b[axis]-b[{x:'w',z:'d'}[axis]]/2);
function layout(cx=-16,cz=13,settings=defaults){let p=[];const add=(x,y,z,w,h,d,material,slab=false)=>p.push({id:p.length,x:cx+x,y,z:cz+z,w,h,d,material,slab,max:material==='stone'?settings.stoneHealth:settings.woodHealth,hp:material==='stone'?settings.stoneHealth:settings.woodHealth,v:[],adj:[],state:'fixed',fallAt:0,tx:0,tz:0});
 const T=1.6,H=1.5,th=.28;for(let k=0;k<2;k++){for(let i=0;i<5;i++){const x=(i-2)*T;for(const z of [-2.4,2.4]){if(i===2&&z===2.4)continue;add(x,k*H,z,T-.012,H,th,'stone')}}for(let j=0;j<3;j++){const z=(j-1)*T;for(const x of [-4,4])add(x,k*H,z,th,H,T-.012,'stone')}}
 for(let i=0;i<5;i++)for(let j=0;j<3;j++)add((i-2)*T,3,(j-1)*T,T,.24,T,'wood',true);
 // An upper gallery with two wood walls, three roof slabs and a prop resting on the deck.
 for(const x of [-2.4,2.4])for(const z of [-.72,.72])add(x,3.24,z,.28,1.65,1.44,'wood');
 for(let i=0;i<3;i++)add((i-1)*T,4.89,0,T,.22,1.6,'wood',true);
 add(0,3.24,1.6,.75,.62,.75,'wood');
 for(const a of p)for(const b of p){if(a===b)continue;if(Math.abs(a.y-(b.y+b.h))<EPS&&overlap(a,b,'x')>EPS&&overlap(a,b,'z')>EPS)a.v.push(b.id);if(a.slab&&b.slab&&Math.abs(a.y-b.y)<EPS){const ox=overlap(a,b,'x'),oz=overlap(a,b,'z');if((Math.abs(ox)<EPS&&oz>EPS)||(Math.abs(oz)<EPS&&ox>EPS))a.adj.push([b.id,Math.hypot(a.x-b.x,a.z-b.z)])}}
 return p;
}
function support(p,s=defaults){const dist=p.map(a=>a.state==='fixed'&&a.hp>0&&a.y<=EPS?0:Infinity);for(let tries=0;tries<p.length;tries++){let changed=false;for(const a of p){if(a.state!=='fixed'||a.hp<=0)continue;let d=dist[a.id];if(a.v.some(id=>dist[id]<Infinity))d=0;if(a.slab)for(const [id,span] of a.adj){const score=dist[id]+span;if(score<=s.roofSpan+EPS)d=Math.min(d,score)}if(d<dist[a.id]){dist[a.id]=d;changed=true}}if(!changed)break}return dist;}
function detach(p,now,point,s=defaults){const supported=support(p,s);for(const a of p)if(a.state==='fixed'&&a.hp>0&&!Number.isFinite(supported[a.id])){const dx=point.x-a.x,dz=point.z-a.z,n=Math.hypot(dx,dz)||1;a.state='pending';a.fallAt=now+s.fallDelay;a.tx=dx/n;a.tz=dz/n;}return p;}
function hit(p,id,amount,now,point,s=defaults){const a=p[id];if(!a||a.hp<=0||a.state==='gone'||!Number.isFinite(amount)||amount<=0)return false;a.hp=Math.max(0,a.hp-amount);if(a.hp===0){a.state='gone';a.breakAt=now;detach(p,now,point||a,s)}return true;}
function boxDistance(a,p){const dx=Math.max(0,Math.abs(p.x-a.x)-a.w/2),dy=Math.max(0,a.y-p.y,p.y-a.y-a.h),dz=Math.max(0,Math.abs(p.z-a.z)-a.d/2);return Math.hypot(dx,dy,dz)}
function blast(p,at,range,damage,now,s=defaults){let changed=false;for(const a of p){if(a.hp<=0||a.state==='gone')continue;const d=boxDistance(a.pose?{...a,...a.pose}:a,at);if(d>=range)continue;a.hp=Math.max(0,a.hp-damage*Math.max(.04,1-d/range));if(a.hp<=0){a.state='gone';a.breakAt=now;changed=true}}if(changed)detach(p,now,at,s);}
function arenaCenter(key){return key==='ice'?[-10.5,-2]:[-16,13]}
const api={defaults,layout,support,detach,hit,blast,boxDistance,arenaCenter};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.BB135Structure=api;
})(typeof window==='undefined'?globalThis:window);
