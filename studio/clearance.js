// Broad geometry checks shared by the browser scene and Node preflight.
// All offsets follow the named anchor, including its scale and parent rotations.
import {Vector3 as V,Matrix4} from 'three'
export function solid(name,node,size,offset=[0,0,0],kind='box'){
 if(!node?.isObject3D||size.length!==3||size.some(n=>!(n>0&&Number.isFinite(n))))throw Error('Invalid solid '+name)
 const half=size.map(v=>v/2),inv=new Matrix4(),q=new V(),scale=new V(),c=new V(...offset)
 let factor=1
 return {name,node,refresh(){
  node.updateWorldMatrix(true,false)
  inv.copy(node.matrixWorld).invert()
  factor=Math.min(...scale.setFromMatrixScale(node.matrixWorld).toArray())
  if(!(factor>0))throw Error('Singular solid '+name)
 },gap(point){
  q.copy(point).applyMatrix4(inv).sub(c)
  const u=kind==='disc'?Math.hypot(q.x,q.y)-half[0]:Math.abs(q.x)-half[0]
  const v=kind==='disc'?-Infinity:Math.abs(q.y)-half[1],w=Math.abs(q.z)-half[2]
  return factor*(Math.hypot(Math.max(0,u),Math.max(0,v),Math.max(0,w))+Math.min(0,Math.max(u,v,w)))
 }}
}
export function actorProbes(name,actor){
 const parts=[]
 function point(node,label,r,x=0,y=0,z=0){parts.push([node,label,r,new V(x,y,z)])}
 point(actor.head,'head',.61)
 point(actor.hat,'hat',.36,0,.51)
 for(const s of [-.42,.42])point(actor.hat,'brim',.23,s,.46)
 const r=.433*actor.fit.width
 for(let k=0;k<3;k++)point(actor.body,'coat',r,0,actor.fit.hem+.31+k*.331)
 actor.root.traverse(o=>{
  if(o.name==='hand')point(o,'hand',.064)
  if(o.name==='foot')for(const z of [0,.095,.19])point(o,'foot',.047,0,0,z)
  if(o.name==='arm'||o.name==='leg')for(const bone of o.children){
   // Sample every drawn segment, including the tip. Inflate for the distance between samples.
   for(let k=0;k<5;k++)point(bone,o.name,.046,0,k/4-.5)
  }
 })
 return {name,root:actor.root,parts}
}
export function checkClearance(report,actors,obstacles){
 const pt=new V()
 for(const s of obstacles)s.refresh()
 for(const {name,root,parts} of actors){
  if(!root.visible)continue
  root.updateWorldMatrix(true,true)
  const scale=root.getWorldScale(new V()).x
  for(const [node,label,r,local] of parts){
   if(!node.visible)continue
   pt.copy(local).applyMatrix4(node.matrixWorld)
   for(const s of obstacles)report(name+'.'+label,s.name,s.gap(pt)-r*scale)
  }
 }
}
