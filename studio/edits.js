// Editorial policy for this episode: only a new scene at a distinct location permits a cut.
export function locationCut(shots,i){
 const current=shots[i],previous=shots[i-1]
 if(!current?.cut)return false
 if(!previous?.location||!current.location||!previous.scene||!current.scene||
    previous.location===current.location||previous.scene===current.scene||
    previous.action===current.action||Math.abs(current.at*30-Math.round(current.at*30))>1e-6){
  throw Error('Cut requires a different scene and place on an exact frame: '+current.at)
 }
 return true
}
export function cutList(shots){
 return shots.flatMap((s,i)=>locationCut(shots,i)?[{frame:Math.round(30*s.at),from:shots[i-1].location,to:s.location,scene:s.scene}]:[])
}
