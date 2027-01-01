import assert from 'node:assert/strict'
import {Vector3,PerspectiveCamera} from 'three'
import {captionTrack,drawCaption} from './captions.js'
import {cameraGuard} from './obstacles.js'
const input=[[0,'His boss said,'],[.9,''],[1.3,'go faster!',true]]
const track=captionTrack(input,2)
assert.equal(track.map(c=>c[1]).filter(Boolean).join(' '),'His boss said, go faster!')
assert.deepEqual(track.slice(-2),input.slice(-2))
assert.ok(track.every(c=>c[1].split(' ').length<=2))
assert.deepEqual(captionTrack(track,2),track)
const ink=[]
const ctx={save(){},restore(){},translate(x,y){ink.push([x,y])},strokeText(s){ink.push([s,this.lineWidth,this.strokeStyle])},fillText(){}}
drawCaption(ctx,track,1,false)
assert.equal(ink.length,0)
drawCaption(ctx,track,1.4,false)
assert.deepEqual(ink.slice(0,2),[[540,1340],['go faster!',19,'#0a0810']])
assert(ctx.font.includes('88px'))
const test=cameraGuard([{name:'deck',center:[0,0,0],size:[2,2,2],margin:.1,targetWindows:[[1,2]]}])
const cam=new PerspectiveCamera(),a=new Vector3(0,0,3),b=new Vector3(0,0,-3)
cam.position.copy(a);cam.focus=6
assert.throws(()=>test(a,b,cam,0,0),/Camera crossed/)
assert.throws(()=>test(a,a,cam,1,30),/Focus blocked/)
test(null,a,cam,.5,15)
cam.focus=1
test(a,a,cam,1,30)
console.log('Comet V3 · caption timing, ink and camera clearance OK')
