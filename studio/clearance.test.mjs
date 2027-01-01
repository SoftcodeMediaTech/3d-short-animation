import {Object3D,Vector3} from 'three'
import {solid} from './clearance.js'
import assert from 'node:assert/strict'
const parent=new Object3D(),panel=new Object3D()
parent.add(panel);parent.rotation.z=Math.PI/2;parent.position.set(1,2,3)
const board=solid('board',panel,[4,.2,2]),wheel=solid('wheel',panel,[2,2,.2],[0,0,0],'disc')
board.refresh();wheel.refresh()
assert(board.gap(new Vector3(1,3,3))<0)
assert(board.gap(new Vector3(1.2,3,3))>.09)
assert(wheel.gap(new Vector3(1,2,3))<0)
assert(wheel.gap(new Vector3(1.9,2.9,3))>0)
parent.position.set(10,2,3);board.refresh()
assert(board.gap(new Vector3(1,3,3))>8)
console.log('Moving board and rim clearance OK')
