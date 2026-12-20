import assert from 'node:assert/strict'
import {PerspectiveCamera} from 'three'
import {gesture,cameraPath,views,focusBlur} from './direction.js'
import {planFx,renderFx} from './sfx.mjs'

const move=gesture(.25)
assert(move(.35).eyes>move(.35).head&&move(.35).head>move(.35).hand)
assert.equal(move(.35).body,0)
assert(move(move.land+.01).holding)
assert.equal(move(move.relax-.001).hand,1)
assert.equal(move(move.relax+.5).body,0)
assert(Math.abs(move(.46).trail)>0)
assert.equal(gesture(0,{stay:true})(60).head,1)
const a=[0,0,1,0,5,0,.2,0],b=[1,1,1,0,5,0,.2,0],c=[2,3,1,0,5,0,.2,0]
const shots=[{at:0,short:[a,b],blur:.2},{at:1,short:[b,c],blur:3}]
const cam=new PerspectiveCamera(),path=cameraPath(shots,false)
function x(t,i){path(cam,t,i);return cam.position.x}
const left=x(1,0)-x(.99999,0),right=x(1.00001,1)-x(1,1)
assert(left>.00001&&Math.abs(left-right)<1e-8)
assert.equal(focusBlur(shots,1,1),.2)
const before=x(.61,0)
path(cam,1,1,{target:[7,1,0],weight:.5})
assert.equal(cam.position.x,4)
assert.equal(x(.61,0),before)
shots[1].short=[[1,-1,1,0,5,0,.2,0],c]
assert.throws(()=>cameraPath(shots,false),/Sambungkan/)
shots[1].blendFrames=6
const separate=cameraPath(shots,false)
separate(cam,1,0);assert.equal(cam.position.x,1)
separate(cam,1,1);assert.equal(cam.position.x,-1)
const fades=Array.from({length:6},(_,i)=>views(shots,1+i/30,1)[1][1])
assert(fades.every((v,i)=>v>(fades[i-1]??0)&&v<1))
assert.deepEqual(views(shots,1.2,1),[[1,1]])
assert.throws(()=>planFx(1,[{at:1,type:'tick'}]))
assert.throws(()=>planFx(1,[{at:.1,type:'mystery'}]))
for(const type of ['whoosh','clang','tick','thump','rattle','scrape','puff','splash','rumble','clack']){
 const cues=planFx(.5,[{at:.1,type,pan:-1,duration:.25}])
 const audio=renderFx(.5,cues)
 assert.deepEqual(renderFx(.5,cues),audio)
 assert(audio.every(Number.isFinite)&&audio.some(x=>Math.abs(x)>.001),type)
 assert(audio.every((x,i)=>i>=9600&&i<33600&&i%2===0||x===0),type)
}
console.log('Gestures, camera continuity, transitions and stereo SFX OK')
