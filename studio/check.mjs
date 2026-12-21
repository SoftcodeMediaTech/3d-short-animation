import assert from 'node:assert/strict'
import {mkdirSync,writeFileSync} from 'node:fs'
import {Vector3} from 'three'
const {crossings}=await import('../flights.js')
import {passageGap} from './travel.js'
import {planFx} from './sfx.mjs'
import {cameraPath,views} from './direction.js'
import {plan} from './score.mjs'
import * as music from '../music.js'
import {effects,fxGain,config,duration,frames,firstFrame,endFrame,formats,build,indexAt,starts,shots,captions,bounds,fps,potato,story,audio} from './config.mjs'
function ordered(times){
 assert(times.length&&times.every((t,i)=>Number.isFinite(t)&&t>=0&&(!i||t>times[i-1])),'Urutan waktu')
}
planFx(frames/fps,effects,fxGain)
if(config.music)plan(frames/fps,shots,music)
ordered(starts);assert.equal(starts[0],0)
assert(starts.at(-1)<duration)
ordered(captions.map(c=>c[0]))
for(const [t,s] of captions)assert(t<=duration&&typeof s==='string'&&(!s||t<duration),'Teks di luar waktu')
const points=new Set()
for(let i=1;i<=8;i++){
 const [a,b]=bounds(i)
 if(i>1)assert.equal(bounds(i-1)[1],a)
 points.add(a);points.add(b-1)
}
if(!potato)for(const t of [...story.flashTimes,...story.accentTimes])assert(Number.isFinite(t)&&t>=0&&t<duration,'Aksen di luar waktu')
for(const [i,s] of shots.entries()){
 const a=starts[i],b=starts[i+1]??duration
 assert(Math.ceil(a*fps)<Math.min(frames,Math.ceil(b*fps)),'Shot tanpa frame')
 for(const q of [0,.25,.5,.75])points.add(Math.ceil((a+(b-a)*q)*fps))
 if(potato)continue
 if(s.blendFrames!=null){
  assert(i>0&&Number.isInteger(s.blendFrames)&&s.blendFrames>=4&&s.blendFrames<=8,'Durasi bauran')
  assert(Math.ceil(a*fps)+s.blendFrames<=Math.ceil(b*fps),'Bauran bertumpuk')
  for(let j=0;j<=s.blendFrames;j++)points.add(Math.ceil(a*fps)+j)
 }
 for(const prop of ['action','reaction','camera','line'])assert(typeof s[prop]==='string'&&s[prop].trim(),prop+' kosong pada '+a)
 for(const f of formats){
  const keys=s[f];assert(keys?.length>=2,'Kamera '+f+' pada '+a)
  ordered(keys.map(k=>k[0]))
  for(const k of keys){
   assert(k.length===8&&k.every(Number.isFinite)&&k[4]>0,'Kunci kamera pada '+a)
   points.add(Math.round(k[0]*fps))
  }
  assert(keys[0][0]<=a&&keys.at(-1)[0]>=b-.001,'Rentang kamera pada '+a)
 }
}
for(const f of formats){
 if(!potato)cameraPath(shots,f==='wide')
 const {cast,pose,camera,room}=build(f==='wide')
 if(!potato){
  assert(shots.every(s=>!s.blendFrames),'Flight must use one view at every frame')
  const checks=[]
  for(const [name,from,to,origin,bounds,sign] of crossings){
   const centre=new Vector3(...origin)
   let previous=null,through=0,minimum=Infinity
   for(let frame=Math.floor(from*fps);frame<=Math.ceil(to*fps);frame++){
    const t=frame/fps
    pose(t,indexAt(t))
    const current=camera.position.clone().sub(centre)
    if(previous){
     const gap=passageGap(previous,current,...bounds,.14)
     if(gap!=null)minimum=Math.min(minimum,gap)
     if(previous.z*sign<0&&current.z*sign>=0)through++
    }
    previous=current
   }
   assert(through===1&&minimum>0&&Number.isFinite(minimum),name+' clearance '+minimum)
   checks.push({name,through,minimum,lensRadius:.14})
  }
  mkdirSync('renders',{recursive:true})
  writeFileSync('renders/window.json',JSON.stringify(checks))
 }
 // Compare actual view and lens on both sides, including custom camera code.
 if(!potato)for(let i=1;i<shots.length;i++){
  if(shots[i].blendFrames)continue
  const read=index=>{
   pose(shots[i].at,index);camera.updateMatrixWorld(true)
   return [...camera.matrixWorld.elements,...camera.projectionMatrix.elements]
  }
  const a=read(i-1),b=read(i)
  assert(a.every((v,j)=>Math.abs(v-b[j])<1e-6),'Kamera meloncat pada '+shots[i].at+' ('+f+')')
 }
 function sample(n){
  const t=n/fps,i=indexAt(t)
  assert.equal(i,starts.findLastIndex(a=>a<=t))
  if(!potato){
   for(const [index,alpha] of views(shots,t,i)){
    assert(alpha>=0&&alpha<=1)
    if(index!==i){pose(t,index);camera.updateMatrixWorld(true);assert(camera.matrixWorld.elements.every(Number.isFinite))}
   }
  }
  pose(t,i);camera.updateMatrixWorld(true)
  const v=[...camera.matrixWorld.elements,...camera.projectionMatrix.elements]
  for(const scene of [room,cast]){
   scene.updateMatrixWorld(true)
   scene.traverseVisible(o=>{if(o.isMesh)v.push(...o.matrixWorld.elements)})
  }
  assert(v.length>32&&v.every(Number.isFinite),'Pose tidak valid '+t)
  return v
 }
 const pivot=Math.floor(.56*frames),initial=sample(pivot)
 for(const n of [...points].sort((a,b)=>a-b))if(n<frames)sample(n)
 assert.deepEqual(sample(pivot),initial,'Pose berubah menurut urutan render')
}
mkdirSync('renders',{recursive:true})
const stamp=t=>{const ms=Math.round(t*1000);return String(Math.floor(ms/3600000)).padStart(2,'0')+new Date(ms).toISOString().slice(13,23).replace('.',',')}
const subs=[]
for(const [i,[a,s]] of captions.entries())if(s&&a<endFrame/fps&&(captions[i+1]?.[0]??duration)>firstFrame/fps){
 const start=firstFrame/fps
 subs.push([subs.length+1,stamp(Math.max(0,a-start))+' --> '+stamp(Math.min(captions[i+1]?.[0]??duration,endFrame/fps)-start),s].join('\n'))
}
writeFileSync('renders/captions.srt',subs.join('\n\n')+'\n')
if(!potato)writeFileSync('renders/adegan.json',JSON.stringify(shots,null,2))
console.log({frames,formats,shots:shots.length,audio,parts:Array.from({length:8},(_,j)=>bounds(j+1))})
