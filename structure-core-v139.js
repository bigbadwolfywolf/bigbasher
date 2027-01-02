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
 // Every decoration is stored in the local coordinates of exactly one supporting piece.
 for(const a of p){a.fixtures=[];const x=a.x-cx,z=a.z-cz;
  const part=(kind,dx,dy,dz,w,h,d,color)=>a.fixtures.push({kind,dx,dy,dz,w,h,d,color});
  const long=a.w>a.d,side=long?Math.sign(z):Math.sign(x);
  const face=(kind,u,v,depth,width,height,thickness,color)=>part(kind,long?u:side*(a.w/2+depth),v,long?side*(a.d/2+depth):u,long?width:thickness,height,long?thickness:width,color);
  if(a.material==='stone'&&a.y===1.5&&((long&&Math.abs(x)>3)||( !long&&Math.abs(z)<.1))){
   face('window frame',0,.04,.025,1.12,.92,.075,'#d1d8d6');face('window glass',0,.04,.08,.96,.76,.04,'#476b82');face('window mullion',0,.04,.105,.045,.76,.035,'#d1d8d6');face('window sill',0,-.43,.095,1.18,.10,.22,'#b8c0c0');
  }
  if(a.material==='stone'&&a.y===0&&long&&Math.abs(x-1.6)<.1){face('lamp bracket',0,.43,.035,.16,.24,.08,'#30363a');face('lamp',0,.44,.14,.23,.27,.16,'#e3d9a0');face('lamp cap',0,.60,.14,.29,.055,.2,'#30363a')}
  if(a.material==='stone'&&a.y===0&&!long&&Math.abs(z)<.1){face('sign',0,.27,.055,.92,.36,.095,'#354c5d');face('sign trim',0,.27,.111,.81,.08,.025,'#d8ba76')}
  if(a.slab&&a.y===3&&Math.abs(x+1.6)<.1&&Math.abs(z+1.6)<.1){part('vent base',0,a.h/2+.09,0,.72,.18,.62,'#717d80');part('vent housing',0,a.h/2+.35,0,.54,.42,.45,'#aab2ad');part('vent lid',0,a.h/2+.59,0,.70,.09,.60,'#4b555b')}
  if(a.slab&&a.y===4.89&&Math.abs(x)<.1){part('antenna mount',0,a.h/2+.055,0,.32,.11,.32,'#707d84');part('antenna mast',0,a.h/2+.42,0,.07,.75,.07,'#a8b4ba');part('antenna aerial',0,a.h/2+.73,0,.68,.065,.065,'#a8b4ba')}
  if(a.slab&&a.y===4.89&&Math.abs(x)>1){part('roof flashing',0,a.h/2+.04,0,a.w,.08,.12,'#667781')}
 }
 for(const a of p)for(const b of p){if(a===b)continue;if(Math.abs(a.y-(b.y+b.h))<EPS&&overlap(a,b,'x')>EPS&&overlap(a,b,'z')>EPS)a.v.push(b.id);if(a.slab&&b.slab&&Math.abs(a.y-b.y)<EPS){const ox=overlap(a,b,'x'),oz=overlap(a,b,'z');if((Math.abs(ox)<EPS&&oz>EPS)||(Math.abs(oz)<EPS&&ox>EPS))a.adj.push([b.id,Math.hypot(a.x-b.x,a.z-b.z)])}}
 return p;
}
function support(p,s=defaults){const dist=p.map(a=>a.state==='fixed'&&a.hp>0&&a.y<=EPS?0:Infinity);for(let tries=0;tries<p.length;tries++){let changed=false;for(const a of p){if(a.state!=='fixed'||a.hp<=0)continue;let d=dist[a.id];if(a.v.some(id=>dist[id]<Infinity))d=0;if(a.slab)for(const [id,span] of a.adj){const score=dist[id]+span;if(score<=s.roofSpan+EPS)d=Math.min(d,score)}if(d<dist[a.id]){dist[a.id]=d;changed=true}}if(!changed)break}return dist;}
function detach(p,now,point,s=defaults){const supported=support(p,s);for(const a of p)if(a.state==='fixed'&&a.hp>0&&!Number.isFinite(supported[a.id])){const dx=point.x-a.x,dz=point.z-a.z,n=Math.hypot(dx,dz)||1;a.state='pending';a.fallAt=now+s.fallDelay;a.tx=dx/n;a.tz=dz/n;}return p;}
function hit(p,id,amount,now,point,s=defaults){const a=p[id];if(!a||a.hp<=0||a.state==='gone'||!Number.isFinite(amount)||amount<=0)return false;a.hp=Math.max(0,a.hp-amount);if(a.hp===0){a.state='gone';a.breakAt=now;detach(p,now,point||a,s)}return true;}
function boxDistance(a,p){const dx=Math.max(0,Math.abs(p.x-a.x)-a.w/2),dy=Math.max(0,a.y-p.y,p.y-a.y-a.h),dz=Math.max(0,Math.abs(p.z-a.z)-a.d/2);return Math.hypot(dx,dy,dz)}
function blast(p,at,range,damage,now,s=defaults){let changed=false;for(const a of p){if(a.hp<=0||a.state==='gone')continue;const d=boxDistance(a.pose?{...a,...a.pose}:a,at);if(d>=range)continue;a.hp=Math.max(0,a.hp-damage*Math.max(.04,1-d/range));if(a.hp<=0){a.state='gone';a.breakAt=now;changed=true}}if(changed)detach(p,now,at,s);}
function arenaCenter(key){return key==='ice'?[-10.5,-2]:[-16,13]}
// Parent-centred rigid-body transform for any attached box, including offset fixtures.
function partCorners(parent,pose,part){const rx=pose.rx||0,rz=pose.rz||0,cx=Math.cos(rx),sx=Math.sin(rx),cz=Math.cos(rz),sz=Math.sin(rz),pts=[];for(const yy of [-1,1])for(const zz of [-1,1])for(const xx of [-1,1]){const x=(part.dx||0)+xx*part.w/2,y=(part.dy||0)+yy*part.h/2,z=(part.dz||0)+zz*part.d/2,ny=y*cx-z*sx,nz=y*sx+z*cx;pts.push({x:pose.x+x*cz-ny*sz,y:pose.y+parent.h/2+x*sz+ny*cz,z:pose.z+nz})}return pts}
function fixtureBottom(parent,pose){let bottom=Infinity;for(const part of parent.fixtures||[])for(const p of partCorners(parent,pose,part))bottom=Math.min(bottom,p.y);return bottom}
const api={defaults,layout,support,detach,hit,blast,boxDistance,arenaCenter,partCorners,fixtureBottom};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.BB135Structure=api;
})(typeof window==='undefined'?globalThis:window);
