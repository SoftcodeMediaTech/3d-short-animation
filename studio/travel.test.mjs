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
