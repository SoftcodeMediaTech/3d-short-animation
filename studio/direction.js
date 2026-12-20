// Absolute time only. Playback, seeks and each of the eight workers evaluate the same pose.
const unit=x=>Math.max(0,Math.min(1,x))
function smooth(x){const u=unit(x);return u*u*(3-2*u)}
const valid=(v,msg)=>{if(!v)throw Error(msg)}
// at = first eye movement in seconds. Durations and offsets are in frames at 30 fps.
// The main pose settles before the hold. A delayed release can return to a neutral pose.
export function gesture(at,{eyes=3,head=6,body=8,hand=7,lead=2,lag=3,hold=21,release=8,stay=false}={}){
 valid(Number.isFinite(at)&&at>=0,'Waktu gestur')
 for(const v of [eyes,head,body,hand,lag,release])valid(Number.isInteger(v)&&v>=1,'Durasi gestur')
 for(const v of [lead,hold])valid(Number.isInteger(v)&&v>=0,'Jeda gestur')
 const end=Math.max(eyes,lead+head,lead+1+body,lead+2+hand)
 const relax=end+hold
 const pulse=(x,w)=>Math.sin(Math.PI*unit(x/w))**2
 function sample(t){
  const f=(t-at)*30
  const channel=(delay,length,back=release)=>smooth((f-delay)/length)-(stay?0:smooth((f-relax-delay)/back))
  const tilt=channel(lead,head)
  // Hat can trail the move by a few frames without modifying the face mesh.
  const trail=channel(lead+lag,head)-tilt
  return {eyes:channel(0,eyes,eyes),head:tilt,body:channel(lead+1,body),hand:channel(lead+2,hand),
   anticipate:pulse(f,lead+3),settle:pulse(f-end+1,lag+2),trail,
   hat:.075*(pulse(f-end+1,lag+2)+(stay?0:.63*pulse(f-relax-release,lag+2))),
   holding:f>=end&&(stay||f<relax)}
 }
 return Object.assign(sample,{land:at+end/30,relax:stay?Infinity:at+relax/30})
}

// Shape-preserving cubic Hermite curves. Local extrema stop; monotone runs pass
// through their knots at a shared speed, including knots between story beats.
function spline(keys){
 const rows=keys.map(k=>k.slice())
 for(let j=1;j<rows.length;j++){
  valid(rows[j][0]>rows[j-1][0],'Waktu kamera harus meningkat')
  for(const p of [5,7]){
   const d=rows[j][p]-rows[j-1][p]
   rows[j][p]=rows[j-1][p]+Math.atan2(Math.sin(d),Math.cos(d))
  }
 }
 const tangent=rows.map((k,j)=>k.map((v,p)=>{
  if(!j||j===rows.length-1)return 0
  const a=rows[j-1],b=rows[j+1],h=k[0]-a[0],g=b[0]-k[0]
  const l=(v-a[p])/h,r=(b[p]-v)/g
  return l*r<=0?0:3*(h+g)/((h+2*g)/l+(2*h+g)/r)
 }))
 return t=>{
  const i=Math.min(rows.length-2,Math.max(0,rows.findLastIndex(k=>k[0]<=t)))
  const a=rows[i],b=rows[i+1],h=b[0]-a[0],u=unit((t-a[0])/h)
  return a.map((v,p)=>v+(b[p]-v)*smooth(u)+h*u*(1-u)*((1-u)*tangent[i][p]-u*tangent[i+1][p]))
 }
}
export function cameraPath(shots,wide){
 const field=wide?'wide':'short',tracks=[]
 let keys=[],first=0
 function finish(last){
  const path=spline(keys)
  for(let i=first;i<last;i++)tracks[i]=path
  keys=[];first=last
 }
 for(let i=0;i<shots.length;i++){
  const s=shots[i],part=s[field]
  valid(part?.length>=2&&part.every(k=>k.length===8&&k.every(Number.isFinite)&&k[4]>0),'Kunci kamera '+field)
  if(s.blendFrames!=null){
   valid(i>0&&Number.isInteger(s.blendFrames)&&s.blendFrames>=4&&s.blendFrames<=8,'Bauran kamera 4–8 frame pada shot masuk')
   finish(i)
  }
  if(keys.length){
   const a=keys.at(-1),b=part[0]
   valid(Math.abs(a[0]-s.at)<1e-7&&a.every((v,j)=>Math.abs(v-b[j])<1e-7),'Sambungkan kunci '+field+' di '+s.at+' atau beri blendFrames untuk set lain')
   keys.push(...part.slice(1))
  }else keys.push(...part)
 }
 finish(shots.length)
 return (camera,t,i=shots.findLastIndex(s=>s.at<=t),focus=null)=>{
  const [,x,y,z,r,az,h,roll]=tracks[i](t)
  const w=focus?unit(focus.weight??1):0
  const center=[x,y,z].map((v,j)=>w?v+(focus.target[j]-v)*w:v)
  camera.position.set(center[0]+r*Math.sin(az),center[1]+h,center[2]+r*Math.cos(az))
  camera.lookAt(...center);camera.rotateZ(roll);camera.updateMatrixWorld(true)
 }
}
// Cross-set transition samples both actual 3D poses at absolute t. No prior-frame cache.
export function views(shots,t,i){
 const s=shots[i],n=s.blendFrames
 if(!n||i===0)return [[i,1]]
 let start=Math.round(s.at*30)
 if(start/30<s.at)start++
 const f=Math.round(t*30)-start
 if(f>=n)return [[i,1]]
 return [[i-1,1],[i,smooth((f+1)/(n+1))]]
}
export function focusBlur(shots,t,i){
 const s=shots[i],v=s.blur??.52
 if(!i||s.blendFrames)return v
 const a=shots[i-1].blur??.52
 return a+(v-a)*smooth((t-s.at)*30/6)
}
