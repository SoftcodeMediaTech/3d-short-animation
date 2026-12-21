// Sweep the actual camera centre against the visible triangles, including
// distant scenery, outside of the more conservative doorway and window tests.
import {build,indexAt,fps,shots} from './config.mjs'
import {views} from './direction.js'
import {Raycaster} from 'three'
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
const stage=build(false),ray=new Raycaster(),reports=[]
const {camera,pose,cast,room}=stage
for(const [start,end] of [[37,40.7],[51,54.75],[56.7,60.8]]){
 let last=null,rotation=null,angle=0,step=0
 for(let frame=Math.floor(start*fps);frame<=end*fps;frame++){
  const t=frame/fps,i=indexAt(t)
  assert.equal(views(shots,t,i).length,1)
  pose(t,i)
  if(last){
   const delta=camera.position.clone().sub(last),length=delta.length()
   angle=Math.max(angle,rotation.angleTo(camera.quaternion)*180/Math.PI)
   step=Math.max(length,step)
   ray.set(last,delta.normalize())
   ray.far=length+.1
   const targets=[]
   for(const scene of [room,cast]){
    scene.updateMatrixWorld(true)
    scene.traverseVisible(o=>{if(o.isMesh)targets.push(o)})
   }
   const hit=ray.intersectObjects(targets,false)[0]
   assert(!hit,'Lens crosses geometry at '+frame+' '+hit?.object.name)
  }
  last=camera.position.clone()
  rotation=camera.quaternion.clone()
 }
 // Limit the per-frame travel to 4% of the new path length (7% on the faster descent).
 const budget=start<50?1.7:start<55?4.96:8.7
 assert(step<budget&&angle<11,'Camera jump on flight at '+start)
 reports.push({start,end,maxDegreesPerFrame:angle,maxDistancePerFrame:step})
}
writeFileSync('renders/flights.json',JSON.stringify(reports,null,2))
console.log('Three single-view camera paths checked against visible geometry',reports)
