// Usage: node studio/export-cast.mjs [output folder]
// Portable rigid-part animation. No rasterisation or browser required.
import {mkdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {imperial} from '../legion.js'
import {actor} from '../people.js'
const folder=process.argv[2]??'renders/Nate-Models'
mkdirSync(folder,{recursive:true})
globalThis.FileReader??=class {
 async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend()}
}
const rad=Math.PI*2,frames=60,clock=Array.from({length:frames+1},(_,i)=>i/30)
function exportClip(models,action,setup){
 const saved=new Map()
 for(let i=0;i<=frames;i++){
  setup(rad*i/frames)
  for(const o of models){
   for(const key of ['position','quaternion','scale']){
    const track=o.uuid+'.'+key
    if(!saved.has(track))saved.set(track,[])
    saved.get(track).push(...o[key].toArray())
   }
  }
 }
 const tracks=[]
 for(const [key,data] of saved){
  const q=key.endsWith('quaternion'),dim=q?4:3
  assert(data.every(Number.isFinite))
  if(!data.some((n,i)=>Math.abs(n-data[i%dim])>1e-6))continue
  tracks.push(new (q?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack)(key,clock,data))
 }
 return new T.AnimationClip(action,2,tracks)
}
const files=['Sprout','Carter','Operator','Carmine','Denim','Violet','Jade','Slate','Ochre']
for(const [j,file] of files.entries()){
 if(process.argv[3]&&file!==process.argv[3])continue
 const stage=new T.Group(),id=j===1?6:j===2?4:j-3
 const a=j?actor(stage,id,{guard:j===2}):imperial(stage)
 const models=[],skip=[]
 a.root.traverse(o=>{
  if(o.material?.map)skip.push(o)
  else models.push(o)
 })
 for(const o of skip)o.removeFromParent()
 let k=0
 for(const o of models)o.name=(o.name?.replaceAll(' ','_')||(o.isMesh?'Surface':'Joint'))+'_'+k++
 function rest(u){
  if(!j)a.pose(0,0,0,0,{beat:u,turn:.074*Math.sin(u)})
  else a(.12+.27*Math.sin(u),0,0,j===1?'angry':'focus',{turn:.13*Math.sin(u),nod:.042*Math.cos(u)})
 }
 const clips=[exportClip(models,'Idle',rest)]
 if(!j)clips.push(exportClip(models,'Advance',u=>{
  a.pose(0,0,0,0,{beat:u*2,walk:.86,lean:.085,turn:-.11*Math.cos(u)})
 }))
 if(!j)clips.push(exportClip(models,'Wave',u=>{
  const wave=Math.min(1,(1-Math.cos(u))*1.25)
  a.pose(0,0,0,0,{beat:2*u,wave,turn:.082*Math.sin(u),tilt:-.055*wave})
 }))
 if(j===1||j===2)clips.push(exportClip(models,'Signal',u=>{
  const v=.5-.5*Math.cos(u)
  a(.1+.28*v,0,0,'angry',{pitch:.083*v,turn:.165*v,hands:{
   L:{kind:'point',target:[.313+.124*v,.844+.511*v,.142+.204*v],rotation:[2.67-1.17*v,.21,-.66*v]}
  }})
 }))
 if(j>2)clips.push(exportClip(models,'Surrender',u=>{
  const hands={}
  for(const d of [-1,1])hands[d>0?'L':'R']={kind:'open',target:[d*(.346+.023*Math.sin(u+d)),1.064+.04*Math.sin(u*2+d),.257],rotation:[-.147,-d*.33,-d*.21]}
  a(.12+.16*Math.sin(u),0,0,'worry',{kneel:1,pitch:.24+.03*Math.sin(u),turn:.13*Math.sin(u),nod:.127+.131*Math.sin(u),hands})
 }))
 rest(0)
 for(const o of models)o.updateMatrix()
 const blob=await new GLTFExporter().parseAsync(a.root,{binary:true,animations:clips,trs:true})
 const {scene,animations}=await new GLTFLoader().parseAsync(blob,'')
 assert.equal(animations.length,j?2:3)
 if(!j){let n=0;scene.traverse(o=>{if(o.isSkinnedMesh){n++;assert.equal(o.skeleton.bones.length,14)}});assert.equal(n,2)}
 const mixer=new T.AnimationMixer(scene)
 for(const clip of animations){
  mixer.clipAction(clip).play()
  for(const t of [.05,.54,1.02,1.52,1.97]){
   mixer.setTime(t)
   const b=new T.Box3().setFromObject(scene,true)
   assert(b.min.y>-.095&&b.min.y<.12&&b.max.y>1.07&&b.max.y<2.36,JSON.stringify(b))
   assert(b.max.x-b.min.x<1.65)
  }
  mixer.stopAllAction()
 }
 writeFileSync(folder+'/'+file+'.glb',new Uint8Array(blob))
 console.log(file,models.length,'nodes',animations.map(c=>c.name+' '+c.tracks.length),blob.byteLength)
}
