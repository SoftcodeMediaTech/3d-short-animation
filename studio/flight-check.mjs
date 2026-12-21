// Sweep the actual camera centre against the visible triangles, including
// distant scenery, outside of the more conservative doorway and window tests.
import {build,indexAt,fps,shots} from './config.mjs'
import {views} from './direction.js'
import {Vector3,Raycaster} from 'three'
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
const stage=build(false),ray=new Raycaster(),reports=[]
const {camera,pose,cast,room,blueAxle}=stage
const widths=[52.2,52.8,53.1,53.3,53.5].map(t=>{
 pose(t,indexAt(t))
 const [a,b]=[14.26,17.74].map(x=>new Vector3(x,62.55,-106).project(camera))
 assert(Math.abs(a.y)<.65&&Math.abs((a.x+b.x)*.5)<.15,'Window should remain framed')
 return (b.x-a.x)/2
})
assert(widths[0]>.02&&widths[0]<.06&&widths.at(-1)>.68)
assert(widths.every((v,i)=>!i||v>widths[i-1]))
console.log('Projected window widths',widths)
for(const [start,end] of [[37,40.7],[51,54.75],[56.7,60.8]]){
 let last=null,rotation=null,angle=0,step=0,trackingFrames=0,maxOffset=0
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
   // Once the camera tips downward, keep the wheel visible as it grows
   // from a distant mark to the main subject until the finish ribbon.
   if(t>=58.4&&t<60.12){
    const axle=blueAxle.getWorldPosition(new Vector3())
    const ndc=axle.clone().project(camera)
    maxOffset=Math.max(maxOffset,Math.abs(ndc.x),Math.abs(ndc.y))
    assert(ndc.z>=-1&&ndc.z<=1&&maxOffset<.28,'Axle outside tracking area '+frame)
    ray.set(camera.position,axle.clone().sub(camera.position).normalize())
    ray.far=camera.position.distanceTo(axle)-.71
    const blocked=ray.intersectObjects(targets,false)[0]
    assert(!blocked,'Obstructed view of blue axle at '+frame)
    trackingFrames++
   }
  }
  last=camera.position.clone()
  rotation=camera.quaternion.clone()
 }
 // Per-frame limits in world units differ with the distance covered by each route.
 const budget=start<50?1.7:start<55?4.96:8.7
 assert(step<budget&&angle<11,'Camera jump on flight at '+start)
 reports.push({start,end,maxDegreesPerFrame:angle,maxDistancePerFrame:step,trackingFrames,maxOffset})
}
writeFileSync('renders/flights.json',JSON.stringify(reports,null,2))
console.log('Three single-view camera paths checked against visible geometry',reports)
