import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {planFx,renderFx} from './sfx.mjs'
import {rate,plan,render} from './score.mjs'

function wav(file,samples){
 const b=Buffer.alloc(44+2*samples.length)
 b.write('RIFF');b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8)
 b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(2,22)
 b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*4,28);b.writeUInt16LE(4,32)
 b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(b.length-44,40)
 for(let i=0;i<samples.length;i++)b.writeInt16LE(Math.round(Math.min(1,Math.max(-1,samples[i]))*32767),44+i*2)
 fs.writeFileSync(file,b)
}
function decode(ff,file,offset,seconds,dir){
 const temp=path.join(dir,'.speech-'+process.pid+'.wav')
 try{
  execFileSync(ff,['-v','error','-xerror','-i',file,'-ss',String(offset),'-t',String(seconds),'-vn','-ar',String(rate),'-ac','2','-c:a','pcm_s16le','-y',temp])
  const buf=fs.readFileSync(temp)
  let i=12
  while(i+8<=buf.length&&buf.toString('ascii',i,i+4)!=='data'){
   const size=buf.readUInt32LE(i+4);i+=8+size+size%2
  }
  assert(i+8<=buf.length,'No PCM in voice')
  const n=buf.readUInt32LE(i+4)/2
  assert(n>=2*rate*(seconds-.08),'Audio shorter than picture')
  return new Int16Array(buf.buffer,buf.byteOffset+i+8,n)
 }finally{fs.rmSync(temp,{force:true})}
}
export function soundtrack({ff,seconds,shots,music,audio,effects=[],sfxStem=null,fxGain=1,withMusic=true,offset=0,dir='renders'}){
 fs.mkdirSync(dir,{recursive:true})
 const score=withMusic?plan(seconds,shots,music):{cues:[],notes:[]}
 const track=withMusic?render(seconds,score):new Float32Array(2*Math.round(seconds*rate))
 const events=planFx(seconds,effects,fxGain)
 const fx=events.length?renderFx(seconds,events):sfxStem?new Float32Array(track.length):null
 if(sfxStem){
  const stem=decode(ff,sfxStem.file,0,seconds,dir)
  for(let i=0;i<Math.min(fx.length,stem.length);i++)fx[i]+=stem[i]/32768*(sfxStem.gain??1)
 }
 const speech=audio?decode(ff,audio,offset,seconds,dir):null
 // 10 ms loudness windows, with 60 ms lookahead and a slow release.
 const block=rate/100*2,env=[]
 for(let n=0;n<track.length;n+=block){
  let energy=0
  if(speech)for(let j=n;j<Math.min(n+block,speech.length);j++)energy+=(speech[j]/32768)**2
  env.push(Math.sqrt(energy/block))
 }
 const active=env.filter(x=>x>.004).sort((a,b)=>a-b)
 const level=active[Math.floor(active.length*.73)]??.081
 const gain=speech?Math.min(1.65,Math.max(.035,level/.09)):.94
 let duck=0,peak=0
 for(let n=0;n<track.length;n+=block){
  const a=n/block
  const ahead=Math.max(...env.slice(a,a+7))
  const next=Math.min(1,ahead/Math.max(.003,level*.23))
  const last=duck
  duck+=(next-duck)*(next>duck?.45:.027)
  for(let i=n;i<Math.min(n+block,track.length);i++){
   const d=last+(duck-last)*(i-n)/block
   track[i]*=gain*(1-.56*d)
   if(fx)fx[i]*=gain*(1-.34*d)
   peak=Math.max(peak,Math.abs(track[i]) + (fx?Math.abs(fx[i]):0))
  }
 }
 if(peak>.79)for(let i=0;i<track.length;i++){track[i]*=.79/peak;if(fx)fx[i]*=.79/peak}
 const bed=path.join(dir,'music.wav')
 if(withMusic)wav(bed,track)
 else fs.rmSync(bed,{force:true})
 if(fx){
  wav(path.join(dir,'sfx.wav'),fx)
  for(let i=0;i<track.length;i++)track[i]+=fx[i]
 }else fs.rmSync(path.join(dir,'sfx.wav'),{force:true})
 fs.writeFileSync(path.join(dir,'sfx-cues.json'),JSON.stringify({seconds,events,sfxStem},null,2)+'\n')
 fs.writeFileSync(path.join(dir,'music-cues.json'),JSON.stringify({seconds,...score},null,2)+'\n')
 if(!speech){
  if(!fx&&withMusic){fs.rmSync(path.join(dir,'mix.wav'),{force:true});return bed}
  const combined=path.join(dir,'mix.wav')
  wav(combined,track)
  return combined
 }
 // Round only the loudest transients. Avoid hard clipping and leave AAC headroom.
 for(let i=0;i<track.length;i++){
  const x=1.32*(track[i]+(speech[i]??0)/32768)
  track[i]=Math.abs(x)>.65?Math.sign(x)*(.65+.195*Math.tanh((Math.abs(x)-.65)/.195)):x
 }
 const mix=path.join(dir,'mix.wav')
 wav(mix,track)
 return mix
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const {frames,fps,shots,binary,audio,offset,config,effects,fxGain,sfxStem}=await import('./config.mjs')
 const music=await import('../music.js')
 const voice=process.argv[2]??audio
 console.log(soundtrack({ff:binary('ffmpeg'),seconds:frames/fps,shots,music,audio:voice,offset,effects,fxGain,sfxStem,withMusic:config.music===true}))
}
