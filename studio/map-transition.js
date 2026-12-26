import * as T from 'three'
const V=(...a)=>new T.Vector3(...a)
const clip=x=>Math.min(1,Math.max(0,x)),mix=(a,b,u)=>a+(b-a)*u
const smooth=q=>q*q*q*(10+q*(6*q-15))

// Correspondence between set coordinates and the scaled model on the map.
// A similarity transform is rigid apart from a single uniform scale factor.
export function connect(t,move,stage,map){
 const a=map.camera,b=stage.camera
 const {model,subject}=move
 model.updateWorldMatrix(true,false)
 const from=model.matrixWorld.clone()
 if(subject){
  subject.updateWorldMatrix(true,false)
  from.multiply(subject.matrixWorld.clone().invert())
 }
 const origin=new T.Vector3(),turn=new T.Quaternion(),scale=new T.Vector3()
 from.decompose(origin,turn,scale)
 const inverse=turn.clone().invert()
 const focus=V(...move.focus)
 const target=focus.clone().applyMatrix4(from)
 const mapPoint=target.clone().project(a),setPoint=focus.clone().project(b)
 const distanceA=-target.applyMatrix4(a.matrixWorldInverse).z/scale.x
 const distanceB=-focus.clone().applyMatrix4(b.matrixWorldInverse).z
 const q=clip((t-move.start)/(move.end-move.start))
 const lag=move.lag??.185
 const travel=smooth(q),pitch=smooth(clip((q-lag)/(1-lag)))
 const fov=mix(a.fov,b.fov,travel)
 const depth=Math.exp(mix(Math.log(distanceA),Math.log(distanceB),travel))
 const half=depth*Math.tan(T.MathUtils.degToRad(fov/2))
 const point=mapPoint.lerp(setPoint,travel)
 // Interpolate heading independently of the position. Reconstruct both eyes
 // from one focal point, its image position and a logarithmic dolly distance.
 const orientation=inverse.multiply(a.quaternion).slerp(b.quaternion,pitch)
 const offset=V(point.x*half*b.aspect,point.y*half,-depth).applyQuaternion(orientation)
 b.position.copy(focus).sub(offset)
 b.quaternion.copy(orientation)
 a.position.copy(b.position).applyMatrix4(from)
 a.quaternion.copy(turn).multiply(orientation)
 for(const c of [a,b]){
  c.fov=fov
  c.updateProjectionMatrix()
  c.updateMatrixWorld(true)
 }
 return {from,point,travel,depth}
}
