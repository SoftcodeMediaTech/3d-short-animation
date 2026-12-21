// World-space rail. Each knot is [seconds, eyeX, eyeY, eyeZ, aimX, aimY, aimZ, roll].
// Evaluate by absolute time so random seeks and parallel jobs stay identical.
import {Vector3} from 'three'
export function travelPath(keys){
 if(keys.length<2||keys.some((q,i)=>q.length!==8||!q.every(Number.isFinite)||i&&q[0]<=keys[i-1][0]))throw Error('Invalid camera rail')
 const m=keys.map((q,i)=>q.map((v,k)=>{
  if(!i||i===keys.length-1)return 0
  const a=keys[i-1],b=keys[i+1],u=(v-a[k])/(q[0]-a[0]),w=(b[k]-v)/(b[0]-q[0])
  return u*w<=0?0:2*u*w/(u+w)
 }))
 return (camera,t,weight=1)=>{
  const i=Math.max(0,Math.min(keys.length-2,keys.findLastIndex(q=>q[0]<=t)))
  const a=keys[i],b=keys[i+1],dt=b[0]-a[0],p=Math.min(1,Math.max(0,(t-a[0])/dt))
  const [,x,y,z,u,v,w,r]=a.map((q,k)=>q+(b[k]-q)*p*p*(3-2*p)+dt*p*(1-p)*((1-p)*m[i][k]-p*m[i+1][k]))
  const eye=new Vector3(x,y,z),target=new Vector3(u,v,w)
  if(eye.distanceTo(target)<.05||Math.hypot(x-u,z-w)<.01)throw Error('Degenerate camera at '+t)
  if(weight<=0)return
  const from=camera.position.clone(),orientation=camera.quaternion.clone()
  camera.position.copy(eye);camera.lookAt(target);camera.rotateZ(r)
  if(weight<1){
   camera.position.lerpVectors(from,eye,weight)
   camera.quaternion.slerpQuaternions(orientation,camera.quaternion.clone(),weight)
  }
  camera.updateMatrixWorld(true)
 }
}

// Minimum clearance of a lens travelling through a rectangular opening.
// Evaluate on the full slab, including the segment between successive frames.
// Points, half-sizes and radius must use the opening's local coordinates.
export function passageGap(start,end,halfWidth,halfHeight,halfDepth,radius){
 const a=start.z,b=end.z,d=b-a,depth=halfDepth+radius
 if(Math.min(a,b)>depth||Math.max(a,b)<-depth)return null
 const t1=d?(-depth-a)/d:0,t2=d?(depth-a)/d:1
 const left=Math.max(0,Math.min(t1,t2)),right=Math.min(1,Math.max(t1,t2))
 const limit=axis=>Math.max(...[left,right].map(t=>Math.abs(start[axis]+t*(end[axis]-start[axis]))))
 return Math.min(halfWidth-limit('x'),halfHeight-limit('y'))-radius
}
