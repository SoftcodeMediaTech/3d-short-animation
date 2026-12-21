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
export const {duration,captions,shots,indexAt,build}=story
export const effects=config.sfx===true&&!potato?story.sfx??[]:[]
export const fxGain=config.sfxGain??1
export const hasBed=config.music===true||effects.length>0
export const fps=30,frames=Math.round(duration*fps),chunks=8
assert(Number.isSafeInteger(frames)&&frames>=chunks,'Durasi minimum 8 frame')
// An excerpt keeps all animation, music and captions on the original clock.
export const towerOnly=process.env.TESS_TOWER_ONLY==='true'
export const descentOnly=process.env.TESS_DESCENT_ONLY==='true'
export const firstFrame=descentOnly?1701:towerOnly?1509:process.env.TESS_FLIGHT_ONLY==='true'?1005:0
export const endFrame=descentOnly?1847:towerOnly?1644:frames
export const outputFrames=endFrame-firstFrame
assert(firstFrame>=0&&endFrame<=frames)
assert(outputFrames>=chunks)
export function bounds(i){
 assert(Number.isInteger(i)&&i>=1&&i<=chunks,'Bagian 1 sampai 8')
 return [firstFrame+Math.floor((i-1)*outputFrames/chunks),firstFrame+Math.floor(i*outputFrames/chunks)]
}
export const starts=shots.map(s=>potato?s[0]:s.at)
export function binary(name){
 const local='node_modules/@'+name+'-installer/'+process.platform+'-'+process.arch+'/'+name
 if(process.env[name.toUpperCase()])return process.env[name.toUpperCase()]
 if(['linux','darwin'].includes(process.platform)&&fs.existsSync(local)){fs.chmodSync(local,0o755);return local}
 return name
}
