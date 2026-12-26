import {world} from './crew.js'
import {T,V} from './king/studio.js'
export function audit(team,crowd,camera,g,anchors,pilgrims){
 const box=(c,w,h,d)=>new T.Box3().setFromCenterAndSize(c,V(w,h,d))
 const tables=[-1,1].map(d=>box(V(d*2.9,.615,-.57),1.72,1.23,.68))
 return function contacts(report,t){
  for(let [p,q,k] of anchors)report('hand',k,.002-world(p).distanceTo(q))
  const cast=team.concat(crowd.people)
  for(let [i,a]of cast.entries()){
   for(let j=0;j<i;j++){
    let b=cast[j]
    report('kepala '+i,'kepala '+j,world(a.head).distanceTo(world(b.head))-.62*(a.root.scale.x+b.root.scale.x))
    report('jalur '+i,'jalur '+j,a.root.position.distanceTo(b.root.position)-1.55)
   }
   report('kamera','kepala '+i,world(a.head).distanceTo(camera.position)-.75)
   if(i>=2){report('jemaah '+i,'area uji',-a.root.position.z-7.12);continue}
   let b=team[1-i]
   report('batu '+i,'meja',a.stone.position.y-.41*Math.cos(a.stone.rotation.x)-.076*Math.abs(Math.sin(a.stone.rotation.x))-.61*Math.abs(Math.sin(a.stone.rotation.z))-1.23)
   for(let [j,table]of tables.entries()){
    report('lensa','meja '+j,table.distanceToPoint(camera.position)-.09)
    for(let f of a.feet)report('kaki '+i,'meja '+j,table.distanceToPoint(world(f,0,0,.11))-.15)
   }
   report('kepala '+i,'kacamata',g.worldToLocal(world(a.head)).length()-.509)
   for(let f of a.feet){
    let p=world(f)
    report('telapak '+i,'lantai',p.y-.029)
    for(let shoe of b.shoes)report('telapak '+i,'sandal teman',p.distanceTo(shoe.position)-.44)
    for(let f2 of b.feet)report('telapak '+i,'telapak teman',p.distanceTo(world(f2))-.43)
   }
   for(let f of a.palms){
    const p=world(f)
    report('tangan '+i,'kepala teman',p.distanceTo(world(b.head))-.68)
    report('tangan '+i,'wajah',p.distanceTo(world(a.head))-.61)
    for(let f2 of b.palms)report('tangan '+i,'tangan teman',p.distanceTo(world(f2))-.129)
   }
   for(let limb of a.body.children.filter(n=>n.name==='arm'||n.name==='leg'))for(let m of limb.children){
    let p=world(m)
    for(let [j,table]of tables.entries())report(limb.name+i,'meja '+j,table.distanceToPoint(p)-.031)
    if(limb.name==='arm'){
     for(let n of team){
      const q=n.head.worldToLocal(p.clone())
      report('lengan '+i,'wajah '+team.indexOf(n),Math.hypot(q.x/.64,q.y/.586,q.z/.519)-1)
     }
     report('lengan '+i,'batu',box(V(),1.22,.82,.145).distanceToPoint(a.stone.worldToLocal(p))-.031)
    }
   }
  }
  for(let [i,a]of team.entries()){
   const face=world(a.head)
   for(let x of [-.41,-.205,0,.205,.41])for(let y of [-.143,0,.143]){
    const l=a.head.worldToLocal(world(g,x,y,-.03))
    report('bingkai','muka '+i,Math.hypot(l.x/.608,l.y/.554,l.z/.486)-1)
    const v=a.hat.worldToLocal(world(g,x,y,-.03))
    report('bingkai','pinggiran helm '+i,Math.max(Math.abs(v.y-.348)-.034,Math.hypot(v.x/.665,(v.z-.045)/.593)-1))
   }
   for(let [j,shoe]of a.shoes.entries()){
    const f=a.feet[j]
    for(let z of [0,.095,.19]){
     const v=shoe.worldToLocal(world(f,0,0,z))
     const sole=box(V(0,.035,.086),.242,.068,.433)
     report('kaki '+i+'-'+j,'sol',sole.distanceToPoint(v)-.029)
     for(let k=0;k<2;k++){
      const radius=Math.hypot(v.x,(v.y-.071)/.886)
      report('kaki '+i+'-'+j,'tali',Math.hypot(.886*(radius-.104),v.z-.114-k*.052)-.0521)
     }
    }
    report('sandal '+i,'sandal satu pasang',world(shoe,0,0,.09).distanceTo(world(a.shoes[1-j],0,0,.09))-.254)
    report('kaki '+i,'kaki satu pasang',world(f,0,0,.09).distanceTo(world(a.feet[1-j],0,0,.09))-.068)
    report('lensa','sandal '+i,camera.position.distanceTo(world(shoe))-.33)
   }
   for(let q of crowd.people){
    for(let f of q.body.children.filter(c=>c.name==='hand')){
     report('warga','tukang '+i,world(f).distanceTo(world(a.body,0,2,0))-.562)
    }
   }
  }
  for(let [i,a]of crowd.people.entries()){
   for(let [j,b]of crowd.people.entries())if(j>i){
    for(let p of a.body.children.filter(c=>c.name==='hand')){
     report('warga '+i,'badan '+j,world(p).distanceTo(world(b.body,0,1.8,0))-.57)
    }
   }
  }
  // Dynamic sweep of each procession ring, sorted into 2.3-unit bins.
  const bins=new Map()
  let clearance=2.3
  for(const p of pilgrims.centers){
   const x=Math.floor(p.x/2.3),z=Math.floor(p.z/2.3)
   for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
    const near=bins.get((x+dx)*2048+z+dz)
    if(near)clearance=Math.min(clearance,near.distanceTo(p))
   }
   bins.set(x*2048+z,p)
   report('jemaah tawaf','Hijr dan Ka’bah',Math.hypot(p.x,p.z+111)-27.35)
   report('jemaah tawaf','jalur terdekat',-p.z-15.55)
  }
  report('jemaah tawaf','sesama jemaah',clearance-1.52)
  report('kamera','lantai',camera.position.y-.18)
 }
}
