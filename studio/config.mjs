import {captionTrack} from './captions.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
export const config=JSON.parse(fs.readFileSync('project.json','utf8'))
export const {formats,audio,offset,mode}=config
assert(['potato','story'].includes(mode),'mode potato | story')
assert(Array.isArray(formats)&&formats.length>0&&new Set(formats).size===formats.length&&formats.every(f=>['wide','short'].includes(f)),'formats wide | short')
assert(audio===null||(/^media\/voice\.(wav|flac|mp3|m4a|aac|ogg)$/.test(audio)&&fs.statSync(audio).isFile()),'Periksa media/voice')
assert(Number.isFinite(offset)&&offset>=0,'Offset audio tidak valid')
const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(a,k)=>a[k]??(()=>{})})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
export const potato=mode==='potato'
export const story=potato?{...await import('../king/beats.js'),...await import('../king/stage.js'),duration:30}:await import('../story.js')
export const {duration,shots,indexAt,build}=story
export const captions=potato?story.captions:captionTrack(story.captions,duration)
export const effects=config.sfx===true&&!potato?story.sfx??[]:[]
export const fxGain=config.sfxGain??1
export const sfxStem=config.sfx===true&&!potato?story.sfxStem??null:null
if(sfxStem){
 const {file,gain=1,seconds}=sfxStem
 assert(/^(sounds|media)\/[\w.-]+\.(flac|wav|mp3|m4a|aac|ogg)$/i.test(file)&&fs.statSync(file).isFile(),'Periksa trek efek suara')
 assert(Number.isFinite(gain)&&gain>=0&&gain<=5,'Gain trek efek tidak valid')
 assert(Math.round(seconds*30)===Math.round(duration*30),'Sesuaikan trek efek dengan durasi cerita baru')
}
export const hasBed=config.music===true||effects.length>0||!!sfxStem
export const fps=30,frames=Math.round(duration*fps),chunks=8
assert(Number.isSafeInteger(frames)&&frames>=chunks,'Durasi minimum 8 frame')
export function bounds(i){
 assert(Number.isInteger(i)&&i>=1&&i<=chunks,'Bagian 1 sampai 8')
 if(config.partition){
  const cuts=config.partition
  assert(cuts.length===chunks+1&&cuts[0]===0&&cuts[chunks]===frames&&cuts.every((x,j)=>Number.isInteger(x)&&(!j||cuts[j-1]<x)))
  return cuts.slice(i-1,i+1)
 }
 return [Math.floor((i-1)*frames/chunks),Math.floor(i*frames/chunks)]
}
import {reviewFrames} from './visual.js'
export const verifyDirection=!!(config.visualStandard||story.visualPlan)
export const directionFrames=verifyDirection?reviewFrames(story.visualPlan,fps,frames):[]
export const starts=shots.map(s=>potato?s[0]:s.at)
export function binary(name){
 const local='node_modules/@'+name+'-installer/'+process.platform+'-'+process.arch+'/'+name
 if(process.env[name.toUpperCase()])return process.env[name.toUpperCase()]
 if(['linux','darwin'].includes(process.platform)&&fs.existsSync(local)){fs.chmodSync(local,0o755);return local}
 return name
}
