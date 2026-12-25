import {Box3,Vector3,Ray} from 'three'

// World-space padded boxes. Test the swept lens between frames as well
// as the line to the point of interest during specified follow intervals.
export function cameraGuard(spec=[]){
 const boxes=spec.map(({name,center,size,margin=0,targetWindows=[]})=>{
  if(!name||[center,size].some(v=>v?.length!==3||!v.every(Number.isFinite))||
    size.some(x=>x<=0)||!Number.isFinite(margin)||margin<0||
    targetWindows.some(([a,b])=>!Number.isFinite(a)||!Number.isFinite(b)||a<0||b<=a))
   throw Error('Invalid camera obstacle '+name)
  const box=new Box3().setFromCenterAndSize(new Vector3(...center),new Vector3(...size)).expandByScalar(margin)
  return {name,box,targetWindows}
 })
 const ray=new Ray(),hit=new Vector3()
 function blocked(a,b,box){
  if(box.containsPoint(a)||box.containsPoint(b))return true
  if(a.equals(b))return false
  ray.origin.copy(a);ray.direction.subVectors(b,a).normalize()
  return ray.intersectBox(box,hit)!==null&&a.distanceToSquared(hit)<=a.distanceToSquared(b)
 }
 return (previous,eye,camera,t,frame)=>{
  for(const {box,name,targetWindows} of boxes){
   if(blocked(previous??eye,eye,box))throw Error('Camera crossed '+name+' at frame '+frame)
   if(!targetWindows.some(([a,b])=>t>=a&&t<=b))continue
   if(!(Number.isFinite(camera.focus)&&camera.focus>0))throw Error('Missing focus distance at frame '+frame)
   const target=camera.getWorldDirection(new Vector3()).multiplyScalar(camera.focus).add(eye)
   if(blocked(eye,target,box))throw Error('Focus blocked by '+name+' at frame '+frame)
  }
 }
}
