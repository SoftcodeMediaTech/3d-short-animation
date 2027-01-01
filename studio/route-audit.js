import {cutList} from './edits.js'
import {cameraGuard} from './obstacles.js'
import {Raycaster,Vector3} from 'three'
import {passageGap} from './travel.js'

// Test the active world at each frame, including the segment since the last frame.
export function routeAudit(stage,{crossings=[],flights=[],cameraObstacles=[],shots=[]},fps){
 const {camera,room,cast}=stage,ray=new Raycaster()
 const edits=cutList(shots)
 const guard=cameraGuard(cameraObstacles.filter(o=>!o.location))
 const guards=new Map(shots.map(s=>[s.location,cameraGuard(cameraObstacles.filter(o=>o.location&&o.location===s.location))]))
 const gates=crossings.map(([name,a,b,center,size,sign])=>({
  name,start:Math.floor(a*fps),end:Math.ceil(b*fps),center:new Vector3(...center),size,sign,
  through:0,minimum:Infinity
 }))
 const trips=flights.map(({from,to,approach,follow})=>({
  start:Math.floor(from*fps),end:Math.floor(to*fps),approach,follow,
  widths:[],trackingFrames:0,maxOffset:0,segments:0
 }))
 let previous=null
 function sample(frame){
  if(!gates.length&&!trips.length&&!cameraObstacles.length)return
  const eye=camera.getWorldPosition(new Vector3())
  camera.updateMatrixWorld()
  if(edits.some(e=>e.frame===frame))previous=null
  guard(previous,eye,camera,frame/fps,frame)
  guards.get(shots.findLast(s=>s.at<=frame/fps)?.location)?.(previous,eye,camera,frame/fps,frame)
  for(const g of gates){
   if(!previous||frame<=g.start||frame>g.end)continue
   const a=previous.clone().sub(g.center),b=eye.clone().sub(g.center)
   const gap=passageGap(a,b,...g.size,.14)
   if(gap!=null)g.minimum=Math.min(g.minimum,gap)
   if(a.z*g.sign<0&&b.z*g.sign>=0)g.through++
  }
  for(const trip of trips){
   if(frame<trip.start||frame>trip.end)continue
   const {approach,follow}=trip
   if(approach?.times.some(t=>Math.round(t*fps)===frame)){
    const [a,b]=[approach.left,approach.right].map(v=>new Vector3(...v).project(camera))
    if([a,b].some(v=>Math.abs(v.z)>1||Math.abs(v.y)>.65)||Math.abs(a.x+b.x)>.3)throw Error('Opening outside frame '+frame)
    trip.widths.push(Math.abs(a.x-b.x)/2)
   }
   if(!previous||frame===trip.start)continue
   const objects=[]
   for(const layer of [room,cast]){
    layer.updateMatrixWorld(true)
    layer.traverseVisible(o=>{if(o.isMesh)objects.push(o)})
   }
   function clear(a,b,padding){
    ray.far=a.distanceTo(b)+padding
    if(ray.far<=0||a.equals(b))return
    ray.set(a,b.clone().sub(a).normalize())
    const hit=ray.intersectObjects(objects,false)[0]
    if(hit)throw Error('Obstruction at '+frame+' '+hit.object.name)
   }
   clear(previous,eye,.1)
   trip.segments++
   if(follow&&frame/fps>=follow.from&&frame/fps<follow.to){
    const target=stage[follow.name].getWorldPosition(new Vector3())
    const p=target.clone().project(camera)
    trip.maxOffset=Math.max(trip.maxOffset,Math.abs(p.x),Math.abs(p.y))
    if(!(Math.abs(p.z)<=1&&trip.maxOffset<=(follow.margin??.32)))throw Error('Lost target at '+frame)
    clear(eye,target,-follow.radius)
    trip.trackingFrames++
   }
  }
  previous=eye
 }
 function finish(){
  for(const g of gates)if(g.through!==1||!(g.minimum>0&&Number.isFinite(g.minimum)))throw Error('Opening clearance '+g.name+' '+g.minimum)
  for(const {segments,start,end,approach,widths,follow,trackingFrames} of trips){
   if(!segments||segments!==end-start)throw Error('Incomplete flight '+start)
   if(follow&&!trackingFrames)throw Error('Missing tracking frames')
   if(approach&&!(widths.length===approach.times.length&&widths[0]>0&&widths[0]<=(approach.small??.08)&&widths.at(-1)>=(approach.large??.68)&&widths.every((v,i)=>!i||v>widths[i-1])))throw Error('Opening must grow from a small distant target '+widths)
  }
  return {gates,trips,cameraObstacles:cameraObstacles.map(o=>o.name)}
 }
 return {sample,finish}
}
