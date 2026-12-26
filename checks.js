import {V} from './king/studio.js'
// Continuous checks on actor roots, the head, lower robe, loads and hands.
// Ignore intentional hand-to-grip and fixed assembly joints.
export function traffic(a,b,crowd,camera,staff,dial,globe){
 const people=[{a},{a:b},...crowd.citizens],last=[],names=['ilmuwan','murid',...crowd.citizens.map((_,i)=>'warga '+i)]
 const fixtures=[]
 function zone(x,z,w,d,y,h,name){fixtures.push({x,z,w:w/2,d:d/2,y,h,name})}
 for(const [x,z] of [[-5.23,-9.36],[5.5,-9.8],[-10.42,-8.5],[10,-10.8]]){
  zone(x,z+1.49,3.25,.83,0,1.51,'meja')
  for(const sign of [-1,1])zone(x+sign*2.005,z+2.07,.13,.13,0,3.93,'tiang kios')
  for(let j=0;j<4;j++)zone(x-1.36+.87*j,z+2.37,.59,.59,0,.94,'guci kios')
 }
 for(const [x,z] of [[-4.52,-1.37],[-3.47,-1.61],[7.24,-1.64],[8.5,-2.81],[-2.49,-2.03]])zone(x,z,.95,.95,0,1.57,'tembikar')
 zone(-1,-17,10.5,11.9,0,12.2,'menara dan tangga')
 for(const [x,z] of [[-9.17,-4.9],[12.84,-8.1],[-14,-11],[13,-1],[-13.5,6],[7,-14],[-8,-17],[11,8],[-14,-3],[11,-16]])zone(x,z,.52,.52,0,4.5,'pohon')
 const point=(obj,x=0,y=0,z=0)=>obj.localToWorld(V(x,y,z))
 const dist=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
 function fixtureGap(report,name,p,r,bottom,top){
  for(const box of fixtures){
   if(bottom>=box.h||top<=box.y)continue
   const dx=Math.max(0,Math.abs(p.x-box.x)-box.w),dz=Math.max(0,Math.abs(p.z-box.z)-box.d)
   report(name,box.name,Math.hypot(dx,dz)-r)
  }
 }
 return (report,t)=>{
  const earth=point(globe.base),knob=point(dial.knob),mount=point(dial.rail),frame=Math.round(t*30)
  const nodes=people.map(({a,load},i)=>{
   const s=a.root.scale.x,name=names[i],root=point(a.root),head=point(a.head),hat=point(a.hat,0,.47,0)
   const cargo=load&&point(load,0,i%2?0:.12,0),r=(i%2?.45:.33)*s
   const prev=last[i]
   report(name,'tetap di panggung',a.root.visible&&a.root.parent&&a.body.visible&&a.head.visible?1:-1)
   if(prev?.f===frame-1){
    report(name,'langkah kontinu',.09-root.distanceTo(prev.root))
    report(name,'kepala kontinu',.18-head.distanceTo(prev.head))
    if(cargo)report(name,'muatan kontinu',.16-cargo.distanceTo(prev.cargo))
   }
   last[i]={root,head,cargo,f:frame}
   for(const foot of a.feet)report(name,'telapak',point(foot).y-.029*s)
   fixtureGap(report,name,root,.615*s,0,1.38*s)
   fixtureGap(report,name,head,.623*s,head.y-.57*s,head.y+.73*s)
   for(const p of [head,hat])report('kamera',name,camera.position.distanceTo(p)-.69*s)
   if(cargo){
    fixtureGap(report,'bawaan '+i,cargo,r,cargo.y-(i%2?.2:.4)*s,cargo.y+.52*s)
    report(name,'muatan ke tubuh',dist(root,cargo)-r-.34*s)
    report(name,'muatan ke wajah',head.distanceTo(cargo)-r-.55*s)
    report('kamera','bawaan '+i,camera.position.distanceTo(cargo)-r-.1)
   }
   if(i<2){
    for(const p of [head,hat]){
     const local=dial.rail.worldToLocal(p.clone())
     report(name,'bilah',Math.hypot(Math.max(0,Math.abs(local.x)-.934),Math.max(0,Math.abs(local.y)-.072),Math.max(0,Math.abs(local.z)-.095))-.612)
     report(name,'piringan',p.distanceTo(mount)-1.123)
     report(name,'kenop',p.distanceTo(knob)-.695)
     report(name,'model',p.distanceTo(earth)-2.13)
     report(name,'tepi globe',Math.hypot(Math.hypot(p.x-earth.x,p.y-earth.y)-1.699,p.z-earth.z)-.666)
    }
    for(const arm of a.body.children.filter(m=>m.name==='arm'))for(const segment of arm.children){
     const p=point(segment)
     report(name,'lengan ke wajah',head.distanceTo(p)-.566)
     report(name,'lengan ke globe',earth.distanceTo(p)-1.55)
     report(name,'lengan ke bingkai globe',Math.hypot(Math.hypot(p.x-earth.x,p.y-earth.y)-1.699,p.z-earth.z)-.105)
     report(name,'lengan ke piringan',Math.hypot(Math.max(0,Math.hypot(p.x-mount.x,p.y-mount.y)-.505),Math.max(0,Math.abs(p.z-mount.z+.135)-.06))-.035)
     const local=dial.rail.worldToLocal(p.clone())
     report(name,'lengan ke bilah',Math.hypot(Math.max(0,Math.abs(local.x)-.923),Math.max(0,Math.abs(local.y)-.056),Math.max(0,Math.abs(local.z)-.073))-.033)
     if(p.y<3.07&&Math.abs(p.y-1.69)>.12)report(name,'lengan ke patok',p.distanceTo(point(staff,0,p.y,0))-.077)
    }
   }
   return {root,head,cargo,r,s,name}
  })
  for(let i=0;i<nodes.length;i++)for(let j=0;j<i;j++){
   let a=nodes[i],b=nodes[j]
   report(a.name,b.name,dist(a.root,b.root)-.62*(a.s+b.s))
   report(a.name,b.name,a.head.distanceTo(b.head)-.63*(a.s+b.s))
   for(let [u,v]of [[a,b],[b,a]])if(u.cargo)report(u.name,'bawaan vs '+v.name,dist(u.cargo,v.root)-u.r-.46*v.s)
   if(a.cargo&&b.cargo)report(a.name,b.name,a.cargo.distanceTo(b.cargo)-a.r-b.r)
  }
  fixtureGap(report,'lensa',camera.position,.18,camera.position.y-.18,camera.position.y+.18)
 }
}
