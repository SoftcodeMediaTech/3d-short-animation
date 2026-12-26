import {world} from './crew.js'
import {T,V} from './king/studio.js'
export function audit(team,crowd,camera,g,anchors){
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
   if(i>=2){report('pedagang '+i,'kios',a.root.position.z+10.5);continue}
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
  report('kamera','lantai',camera.position.y-.18)
 }
}
