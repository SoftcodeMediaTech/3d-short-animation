// Runs in Node and in the renderer. Camera motion alone cannot move an actor here.
import {Vector3,Quaternion,Matrix4,Frustum} from 'three'
function check(ok,message){
 if(!ok)throw Error('Rickclips · '+message)
}
const text=x=>typeof x==='string'&&x.trim().length>0
const pos=o=>o.getWorldPosition(new Vector3())
const rot=o=>o.getWorldQuaternion(new Quaternion())
export function reviewFrames(plan,fps,frames){
 const points=new Set()
 const time=t=>{
  const f=Math.round(t*fps)
  check(Number.isFinite(t)&&t>=0&&f<frames,'waktu visualPlan di luar durasi '+t)
  points.add(f)
  return f
 }
 check(plan?.locations?.length&&plan?.actions?.length,'isi visualPlan.locations dan actions sesuai VO')
 for(const l of plan.locations){
  check(text(l.name)&&text(l.detail),'lokasi perlu nama dan detail kehidupan sehari-hari')
  time(l.at)
 }
 const g=plan.analogy
 check(g&&[g.activity,g.fixed,g.changed,g.outcome,g.returnTo,g.consequence].every(text),'analogi perlu kegiatan, kondisi tetap, perubahan, akibat dan cara kembali')
 check(g.objects?.length===2&&g.objects.every(text)&&g.objects[0]!==g.objects[1]&&g.actors?.length&&g.actors.every(text),'daftarkan dua objek pembanding dan pemeran')
 for(const a of plan.actions)check([a.actor,a.prop,a.event,a.contact].every(text),'aksi perlu tokoh, benda, peristiwa dan titik kontak')
 for(const a of [...plan.actions,g]){
  const start=time(a.from),end=time(a.to)
  check(end-start>=3,'rentang gerak terlalu singkat '+a.from)
  for(const f of [start-2,start+2,Math.round((start+end)/2),end-2,end+2])if(f>=0&&f<frames)points.add(f)
 }
 check(time(g.returnAt)>Math.round(g.to*fps),'tunjukkan akibat setelah analogi')
 return [...points].sort((a,b)=>a-b)
}
function projected(node,camera){
 for(let p=node;p;p=p.parent)if(!p.visible)return false
 const q=pos(node).project(camera)
 return Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(q.z))<=1
}
function state(node){
 return {position:pos(node),rotation:rot(node)}
}
function motion(node,initial){
 return Math.max(initial.position.distanceTo(pos(node)),initial.rotation.angleTo(rot(node)))
}
export function directionAudit(stage,plan,fps,frames){
 const preview=reviewFrames(plan,fps,frames)
 const {camera,subjects}=stage
 function subject(key,actor=false){
  const s=subjects?.[key]
  check(actor?s?.head?.isObject3D&&s?.body?.isObject3D:s?.isObject3D,'build().subjects tidak memuat '+key)
  return s
 }
 const g=plan.analogy,back=subject(g.returnTo)
 const spans=[...plan.actions,g].map(a=>{
  const actors=(a===g?a.actors:[a.actor]).map(k=>subject(k,true))
  const props=(a===g?a.objects:[a.prop]).map(k=>subject(k))
  check(new Set(props).size===props.length,'dua nama merujuk ke benda yang sama')
  const labels=a===g?(g.contacts??[]):[a.contact]
  check(Array.isArray(labels)&&labels.every(text),'label kontak tidak valid')
  const hands=actors.flatMap(a=>a.body.children.filter(o=>o.name==='hand'))
  check(hands.length,'gunakan tangan rig person')
  return {a,actors,props,hands,first:Math.round(fps*a.from),last:Math.round(fps*a.to),
   label:a.event??a.activity,seen:0,contacts:new Map(labels.map(k=>[k,new Set()])),expressions:actors.map(()=>new Set()),
   body:0,head:0,hand:0,change:props.map(()=>0)}
 })
 let current=[],returned=false,comparison,frame
 function sample(f){
  frame=f
  current=spans.filter(s=>s.first<=f&&f<=s.last)
  camera.updateMatrixWorld(true)
  if(f===Math.round(g.returnAt*fps))returned=projected(back,camera)
  if(f===Math.round(g.to*fps)&&stage.compare){
   comparison=stage.compare()
   const {fixed,changed,outcome}=comparison
   for(const list of [fixed,changed,outcome])check(list?.length===2&&list.every(Number.isFinite),'ukur kedua kondisi analogi')
   const close=([x,y])=>Math.abs(x-y)<=1e-5*Math.max(1,Math.abs(x),Math.abs(y))
   check(close(fixed)&&!close(changed)&&!close(outcome),'perbandingan tidak menunjukkan akibat yang berbeda dengan kondisi tetap')
  }
  for(const s of current){
   const {actors,hands,props}=s
   if(!s.base)s.base={b:actors.map(a=>state(a.body)),h:actors.map(a=>a.head.quaternion.clone()),hands:hands.map(o=>o.position.clone()),p:props.map(state)}
   const {b,h,hands:grips,p}=s.base
   let visible=props.every(o=>projected(o,camera))
   actors.forEach(({head,body},j)=>{
    const facing=head.getWorldDirection(new Vector3()).dot(pos(camera).sub(pos(head)).normalize())
    visible&&=projected(head,camera)&&facing>.3
    s.body=Math.max(s.body,motion(body,b[j]))
    s.head=Math.max(s.head,h[j].angleTo(head.quaternion))
   })
   if(visible){
    s.seen++
    actors.forEach(({head},j)=>{if(text(head.userData.expression))s.expressions[j].add(head.userData.expression)})
   }
   hands.forEach((o,j)=>{s.hand=Math.max(s.hand,o.position.distanceTo(grips[j]))})
   props.forEach((o,j)=>{s.change[j]=Math.max(s.change[j],motion(o,p[j]))})
  }
 }
 function contact(a,b,gap){
  if(a!=='hand'||!Number.isFinite(gap)||gap<-.00001)return
  for(const s of current)s.contacts.get(b)?.add(frame)
 }
 function finish(){
  const result=spans.map(s=>{
   const {first,last,seen,label,body,head,hand,change}=s
   const contactFrames=Object.fromEntries([...s.contacts].map(([key,hits])=>[key,hits.size]))
   const ratio=seen/(last-first+1)
   const fail=(ok,message)=>check(ok,label+' ('+first+'–'+last+') '+message)
   fail(ratio>=.8,'wajah dan benda kurang terlihat bersama, periksa framing')
   fail(body>.04&&head>.045&&hand>.09,'gerak badan, kepala atau tangan terlalu kecil')
   fail(s.expressions.some(set=>set.size>=2),'ekspresi terlihat tidak berubah')
   fail(change.some(x=>x>.01),'benda tidak berubah saat aksi')
   for(const [key,n] of Object.entries(contactFrames))fail(n>0,'kontak tangan tidak terukur '+key)
   return {label,first,last,seen,ratio,body,head,hand,change,contactFrames,expressions:s.expressions.map(set=>[...set])}
  })
  check(returned,'benda utama tidak terlihat saat kembali dari analogi')
  return {preview,locations:plan.locations,analogy:g,comparison,returned,result}
 }
 return {sample,contact,finish}
}
// Validate the actual loaded 3D set. Semantic realism is still reviewed in preview frames.
export function environmentAudit(room,location,camera){
 room.updateMatrixWorld(true)
 camera?.updateMatrixWorld(true)
 const view=camera&&new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 const surfaces=new Set(),maps=new Set()
 let shadows=false,light=false,depthMin=Infinity,depthMax=-Infinity
 room.traverseVisible(o=>{
  if(o.isLight&&o.intensity>0)light=true
  if(!o.isMesh||(view&&!view.intersectsObject(o)))return
  for(const m of [o.material].flat()){
   if(!m?.visible||m.isMeshBasicMaterial)continue
   surfaces.add(m)
   if(m.map?.image||m.normalMap?.image||m.bumpMap?.image)maps.add(m)
   const z=camera?pos(o).applyMatrix4(camera.matrixWorldInverse).z:pos(o).z
   depthMin=Math.min(depthMin,z);depthMax=Math.max(depthMax,z)
   shadows||=o.receiveShadow
  }
 })
 check(surfaces.size>=2&&maps.size>0&&shadows&&light&&depthMax-depthMin>.1,
  'periksa material bertekstur, penerima bayangan, kedalaman dan sumber cahaya di '+location)
}
