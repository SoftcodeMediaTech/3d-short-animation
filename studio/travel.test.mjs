import {PerspectiveCamera,Vector3} from 'three'
import assert from 'node:assert/strict'
import {travelPath} from './travel.js'
const keys=[[0,-2,1,4,0,1,0,0],[1,0,3,1,0,1,-2,.08],[2,1,4,-3,1,1,-6,0]]
const move=travelPath(keys),cam=new PerspectiveCamera()
const sample=t=>{move(cam,t);return cam.matrixWorld.toArray()}
const middle=sample(1)
assert.deepEqual(cam.position.toArray(),[0,3,1])
assert(cam.getWorldDirection(new Vector3()).distanceTo(new Vector3(0,-2,-3).normalize())<1e-8)
sample(2);sample(.36);assert.deepEqual(sample(1),middle)
const left=sample(.99999),right=sample(1.00001)
assert(left.every((v,k)=>Math.abs(v+right[k]-2*middle[k])<1e-7))
sample(0);move(cam,2,.5)
assert.deepEqual(cam.position.toArray(),[-.5,2.5,.5])
assert.throws(()=>travelPath([keys[0],keys[0]]))
console.log('Camera rail, join velocity and random access OK')
import {passageGap} from './travel.js'
const clearance=(x,z=2)=>passageGap(new Vector3(x,0,z),new Vector3(x,0,-z),1,1,.1,.05)
assert(clearance(0)>.94)
assert(clearance(.96)<0)
assert.equal(clearance(.95,0).toFixed(3),'0.000')
assert.equal(passageGap(new Vector3(1,2,3),new Vector3(1,2,4),1,1,.1,.05),null)
console.log('Swept window clearance OK')
