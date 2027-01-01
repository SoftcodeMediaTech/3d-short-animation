import {locationCut} from './edits.js'
import assert from 'node:assert/strict'
import {mkdirSync,writeFileSync} from 'node:fs'
import {planFx} from './sfx.mjs'
import {cameraPath} from './direction.js'
import {plan} from './score.mjs'
import * as music from '../music.js'
import {effects,fxGain,config,duration,frames,formats,build,indexAt,starts,shots,captions,bounds,fps,potato,story,audio} from './config.mjs'
function ordered(times){
 assert(times.length&&times.every((t,i)=>Number.isFinite(t)&&t>=0&&(!i||t>times[i-1])),'Urutan waktu')
}
planFx(frames/fps,effects,fxGain)
if(config.music)plan(frames/fps,shots,music)
if(story.reviewTimes){
 ordered(story.reviewTimes)
 assert(story.reviewTimes.every(t=>Math.round(t*fps)<frames),'Preview outside film')
}
ordered(starts);assert.equal(starts[0],0)
assert(starts.at(-1)<duration)
ordered(captions.map(c=>c[0]))
for(const [t,s] of captions)assert(t<=duration&&typeof s==='string'&&(!s||t<duration),'Teks di luar waktu')
if(!potato){
 for(const [i,[t,s]] of captions.entries()){
  assert(s.trim().split(/\s+/u).length<=2&&!/[\r\n]/.test(s),'Periksa takarir '+t)
  const end=captions[i+1]?.[0]??duration
  if(s)assert(Math.ceil(t*fps)<Math.ceil(end*fps),'Takarir tanpa frame '+t)
 }
 for(const f of formats)for(let n=0;n<frames;n++){
  const wide=f==='wide',y=story.captionY?.(n/fps,wide)??(wide?850:1340)
  assert(Number.isFinite(y)&&y>=60&&y<=(wide?1020:1860),'Takarir di luar gambar '+n)
 }
}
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
 assert(!s.blendFrames,'Satu kamera tanpa blendFrames')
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
 const stage=build(f==='wide')
 const {pose,camera}=stage
 // Compare actual view and lens on both sides, including custom camera code.
 if(!potato)for(let i=1;i<shots.length;i++){
  const read=index=>{
   pose(shots[i].at,index);camera.updateMatrixWorld(true)
   return [...camera.matrixWorld.elements,...camera.projectionMatrix.elements]
  }
  const a=read(i-1),b=read(i)
  if(locationCut(shots,i)){
   assert(a.every(Number.isFinite)&&b.every(Number.isFinite)&&a.some((v,j)=>Math.abs(v-b[j])>.001),'Invalid edit at '+shots[i].at)
   continue
  }
  assert(a.every((v,j)=>Math.abs(v-b[j])<1e-6),'Kamera meloncat pada '+shots[i].at+' ('+f+')')
 }
 function sample(n){
  const t=n/fps,i=indexAt(t)
  assert.equal(i,starts.findLastIndex(a=>a<=t))
  pose(t,i);camera.updateMatrixWorld(true)
  const v=[...camera.matrixWorld.elements,...camera.projectionMatrix.elements]
  for(const scene of [stage.room,stage.cast]){
   scene.updateMatrixWorld(true)
   // Moving a group between room and cast may change sibling order.
   // Compare the same mesh within the same layer across independent seeks.
   const meshes=[]
   scene.traverseVisible(o=>{if(o.isMesh)meshes.push(o)})
   v.push(meshes.length)
   for(const o of meshes.sort((a,b)=>a.id-b.id))v.push(o.id,...o.matrixWorld.elements)
  }
  assert(v.length>34&&v.every(Number.isFinite),'Pose tidak valid '+t)
  return v
 }
 const pivot=Math.floor(.56*frames),initial=sample(pivot)
 for(const n of [...points].sort((a,b)=>a-b))if(n<frames)sample(n)
 assert.deepEqual(sample(pivot),initial,'Pose berubah menurut urutan render')
}
mkdirSync('renders',{recursive:true})
const stamp=t=>{const ms=Math.round(t*1000);return String(Math.floor(ms/3600000)).padStart(2,'0')+new Date(ms).toISOString().slice(13,23).replace('.',',')}
const subs=[]
for(const [i,[a,s]] of captions.entries())if(s)subs.push([subs.length+1,stamp(a)+' --> '+stamp(captions[i+1]?.[0]??duration),s].join('\n'))
writeFileSync('renders/captions.srt',subs.join('\n\n')+'\n')
if(!potato)writeFileSync('renders/adegan.json',JSON.stringify(shots,null,2))
console.log({frames,formats,shots:shots.length,audio,parts:Array.from({length:8},(_,j)=>bounds(j+1))})
