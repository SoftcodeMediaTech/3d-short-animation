// Compare successive samples in world space, including a parented camera.
export function continuity(shots,{distance=8.7,degrees=11,fov=4}={}){
 if(shots.some(s=>s.blendFrames))throw Error('Continuous camera requires a single view')
 const cuts=shots.filter(s=>s.cut).map(s=>Math.round(s.at*30))
 if(cuts.some((f,i)=>f<=0||f<=cuts[i-1]))throw Error('Invalid cut')
 const limits={distance,degrees,fov},peak={}
 let previous,source,frames=0
 function sample(frame,camera){
  if(frame!==frames)throw Error('Missing or repeated camera frame '+frame)
  if(source&&source!==camera)throw Error('Camera switched at '+frame)
  source=camera
  const p=camera.getWorldPosition(camera.position.clone())
  const q=camera.getWorldQuaternion(camera.quaternion.clone())
  const angle=camera.getEffectiveFOV()
  if(![...p.toArray(),...q.toArray(),angle].every(Number.isFinite))throw Error('Invalid camera at '+frame)
  if(previous&&!cuts.includes(frame)){
   const changes={distance:p.distanceTo(previous.p),degrees:q.angleTo(previous.q)*180/Math.PI,fov:Math.abs(angle-previous.angle)}
   for(const [key,value] of Object.entries(changes)){
    if(!Number.isFinite(value)||value>limits[key])throw Error('Camera jump at '+frame+' '+key+' '+value)
    if(!peak[key]||value>peak[key].value)peak[key]={frame,value}
   }
  }
  previous={p,q,angle}
  frames++
 }
 function finish(expected){
  if(frames!==expected)throw Error('Incomplete camera audit')
  if(cuts.some(n=>n>=frames))throw Error('Cut after end')
  return {frames,steps:frames-1-cuts.length,cuts,limits,peak}
 }
 return {sample,finish}
}
