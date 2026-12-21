import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {frames,fps} from './config.mjs'
const {events}=JSON.parse(readFileSync('renders/sfx-cues.json'))
const pcm=readFileSync('renders/sfx.wav')
assert.equal(pcm.length,44+frames*(48000/fps)*4)
assert.equal(events.filter(e=>e.type==='swivel').length,4)
const stop=events.filter(e=>e.type==='felt').map(e=>Math.round((e.at+e.duration)*fps))
assert.deepEqual(stop,[836,998])
assert.equal(events.find(e=>e.type==='tear').at,1805/30)
assert(events.every(e=>e.at+e.duration<=frames/fps+.00001))
let sum=0,peak=0
for(let j=44;j<pcm.length;j+=2){
 const v=pcm.readInt16LE(j)/32768
 sum+=v*v
 peak=Math.max(peak,Math.abs(v))
}
console.log({count:events.length,peak,db:10*Math.log10(sum/((pcm.length-44)/2))})
assert(peak>.05&&peak<.98)
