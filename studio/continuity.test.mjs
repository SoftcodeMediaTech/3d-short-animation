import assert from 'node:assert/strict'
import {PerspectiveCamera,Scene,Mesh,BoxGeometry,MeshBasicMaterial} from 'three'
import {continuity} from './continuity.js'
import {routeAudit} from './route-audit.js'
const camera=new PerspectiveCamera(46,9/16,.01,300),stage={room:new Scene(),cast:new Scene(),camera}
assert.throws(()=>continuity([{blendFrames:4}]),/single view/)
for(const mutate of [c=>{c.position.y=20},c=>c.rotateY(.55),c=>{c.zoom=2}]){
 const audit=continuity([]),c=camera.clone()
 audit.sample(0,c)
 mutate(c)
 assert.throws(()=>audit.sample(1,c),/jump/)
}
const audit=continuity([])
audit.sample(0,camera)
assert.throws(()=>audit.sample(2,camera),/repeated/)
assert.throws(()=>audit.sample(1,camera.clone()),/switched/)
assert.throws(()=>audit.finish(2),/Incomplete/)
audit.sample(1,camera)
assert.equal(audit.finish(2).steps,1)
const settings={crossings:[['door',0,1,[0,0,0],[1,1,.2],-1]],flights:[{from:0,to:1}]}
function pass(x){
 const check=routeAudit(stage,settings,30)
 for(let f=0;f<=30;f++){
  camera.position.set(x,0,2-4*f/30)
  check.sample(f)
 }
 return check.finish()
}
assert.equal(pass(0).gates[0].through,1)
assert.throws(()=>pass(.99),/clearance/)
stage.room.add(new Mesh(new BoxGeometry(),new MeshBasicMaterial()))
assert.throws(()=>pass(0),/Obstruction/)
console.log('Single camera, lens, openings and visible obstacles OK')

// Allow exactly the declared edit. Adjacent frames remain subject to limits.
{
 const a=continuity([{at:0},{at:1/30,cut:true}]),c=camera.clone()
 a.sample(0,c);c.position.x+=65;a.sample(1,c)
 assert.deepEqual(a.finish(2).cuts,[1])
 c.position.x+=65;assert.throws(()=>a.sample(2,c),/jump/)
}
