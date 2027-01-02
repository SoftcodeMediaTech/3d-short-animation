// One continuous surface for shoulders, belly, hands, toes and limbs.
// The bind mesh is evaluated just once and shared by the entire patrol.
import {T,V,group,ease,pi,S,C} from './production.js'
import {MarchingCubes} from 'three/addons/objects/MarchingCubes.js'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {sweep} from './sculpt.js'

const sat=x=>Math.min(1,Math.max(0,x))
function blend(a,b,r){
 const k=Math.max(r-Math.abs(a-b),0)
 return Math.min(a,b)-k*k/(4*r)
}
function capsule(x,y,z,ax,ay,az,bx,by,bz,r,R){
 const dx=bx-ax,dy=by-ay,dz=bz-az,p=x-ax,q=y-ay,h=z-az
 const t=sat((p*dx+q*dy+h*dz)/(dx*dx+dy*dy+dz*dz))
 return Math.sqrt((p-dx*t)**2+(q-dy*t)**2+(h-dz*t)**2)-r-(R-r)*t
}
function field(x,y,z){
 x=Math.abs(x)
 const cap=(...a)=>capsule(x,y,z,...a)
 let dist=cap(0,.49,.005,0,.711,0,.225,.176)
 dist=blend(dist,cap(0,.682,0,0,.931,0,.155,.098),.091)
 if(y<.51){
  const leg=cap(.133,.376,0,.164,.092,0,.101,.073)
  const foot=cap(.158,.052,0,.285,.054,.115,.068,.063)
  const pad=cap(.167,.053,-.029,.191,.051,.11,.068,.055)
  dist=blend(dist,blend(leg,blend(foot,pad,.049),.05),.076)
  dist=Math.max(dist,.002-y)
 }
 if(x>.089&&y>.246&&y<.877){
  const upper=cap(.151,.746,0,.269,.608,.022,.065,.06)
  const fore=cap(.269,.608,.022,.354,.486,.068,.06,.051)
  let arm=blend(upper,fore,.026)
  arm=blend(arm,cap(.352,.486,.068,.408,.439,.082,.057,.068),.018)
  if(x>.292&&y<.581){
   // A separate thumb and three splayed, blunt fingertips.
   let fingers=cap(.386,.403,.076,.405,.320,.092,.031,.023)
   fingers=blend(fingers,cap(.413,.413,.078,.49,.335,.082,.031,.024),.014)
   fingers=blend(fingers,cap(.432,.442,.075,.535,.41,.08,.032,.024),.013)
   fingers=blend(fingers,cap(.407,.473,.084,.485,.503,.099,.032,.025),.014)
   arm=blend(arm,fingers,.027)
  }
  dist=blend(dist,arm,.045)
 }
 return dist
}
const edgeCache=new WeakMap()
// Reverse triangles and displace along their own normals. Works in the GLB too.
export function contour(g,amount=.007){
 if(edgeCache.has(g))return edgeCache.get(g)
 const c=g.clone(),pos=c.attributes.position,n=c.attributes.normal
 for(let i=0;i<n.count;i++){
  const v=V().fromBufferAttribute(n,i).normalize()
  pos.setXYZ(i,pos.getX(i)+amount*v.x,pos.getY(i)+amount*v.y,pos.getZ(i)+amount*v.z)
  n.setXYZ(i,-v.x,-v.y,-v.z)
 }
 if(!c.index)c.setIndex(Array.from({length:pos.count},(_,i)=>i))
 const f=c.index.array
 for(let i=0;i<f.length;i+=3){const j=f[i+1];f[i+1]=f[i+2];f[i+2]=j}
 edgeCache.set(g,c)
 return c
}
let geometry
function sharedMesh(){
 if(geometry)return geometry
 const N=86,s=.628,centre=.481
 const mc=new MarchingCubes(N,new T.MeshBasicMaterial(),false,false,66000)
 mc.isolation=0;mc.field.fill(-.32)
 for(let k=24;k<=62;k++)for(let j=4;j<N-4;j++)for(let i=2;i<N-2;i++){
  mc.field[i+N*(j+k*N)]=-field((2*i/N-1)*s,(2*j/N-1)*s+centre,(2*k/N-1)*s)
 }
 mc.update()
 if(mc.count<300||mc.count>=66000*3)throw Error('Invalid silhouette')
 const g=new T.BufferGeometry()
 for(const key of ['position','normal'])g.setAttribute(key,new T.BufferAttribute(mc.geometry.attributes[key].array.slice(0,3*mc.count),3))
 g.scale(s,s,s);g.translate(0,centre,0);g.normalizeNormals()
 geometry=mergeVertices(g,.00002)
 const p=geometry.attributes.position,weights=[],joints=[]
 // Index 0 pelvis and 1 spine. Six secondary bones on either side.
 for(let i=0;i<p.count;i++){
  const x=Math.abs(p.getX(i)),y=p.getY(i),base=p.getX(i)<0?2:8
  const z=p.getZ(i)
  const chest=capsule(x,y,z,0,.49,.005,0,.711,0,.225,.176)
  const shoulder=capsule(x,y,z,.151,.746,0,.269,.608,.022,.065,.06)
  const sleeve=capsule(x,y,z,.269,.608,.022,.354,.486,.068,.06,.051)
  // Only blend into the spine across the shoulder joint. Preserve the
  // negative space under a raised arm, including the inside of the elbow.
  const seam=.012+.091*ease(.57,.737,y)
  const arm=Math.max(ease(.281,.359,x),ease(-seam,seam,chest-Math.min(shoulder,sleeve)))*ease(.231,.286,y)
  // Long linear transition keeps the abdomen from folding over a raised knee.
  const thigh=sat((.438-y)/.274)*ease(.008,.085,x)
  const lower=ease(.534,.671,(.269-x)*.42+(y-.608)*.74+.608)
  const wrist=1-ease(.397,.547,y-(x-.354)*.85)
  const hip=ease(.164,.265,y),foot=1-ease(.079,.161,y),bend=ease(.39,.676,y)
  const set=[[0,(1-thigh)*(1-arm)*(1-bend)],[1,(1-thigh)*(1-arm)*bend],
   [base,arm*lower],[base+1,arm*(1-lower)*(1-wrist)],[base+2,arm*(1-lower)*wrist],
   [base+3,thigh*(1-arm)*hip],[base+4,thigh*(1-arm)*(1-hip)*(1-foot)],[base+5,thigh*(1-arm)*(1-hip)*foot]]
  const top=set.sort((a,b)=>b[1]-a[1]).slice(0,4),sum=top.reduce((s,v)=>s+v[1],0)
  for(const [index,w] of top){joints.push(index);weights.push(w/sum)}
 }
 geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4))
 geometry.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
 mc.material.dispose();mc.geometry.dispose();g.dispose()
 return geometry
}
function rig(root,skin,line){
 const bones=[]
 function bone(p,name,x,y,z){
  const b=new T.Bone();b.position.set(x,y,z);b.name=name;p.add(b);bones.push(b);return b
 }
 const pelvis=bone(root,'Pelvis',0,.36,0),body=bone(pelvis,'Chest',0,.127,0)
 const limbs=[-1,1].map(d=>{
  const side=d<0?'R':'L',arm=bone(body,'UpperArm_'+side,.153*d,.259,0)
  const elbow=bone(arm,'Forearm_'+side,.116*d,-.138,.022),hand=bone(elbow,'Hand_'+side,.085*d,-.122,.046)
  const thigh=bone(pelvis,'Thigh_'+side,.133*d,.012,0)
  const knee=bone(thigh,'Shin_'+side,.017*d,-.154,0),foot=bone(knee,'Foot_'+side,.014*d,-.126,0)
  return {arm,elbow,hand,thigh,knee,foot,d}
 })
 root.updateWorldMatrix(true,true)
 const skeleton=new T.Skeleton(bones)
 const main=sharedMesh()
 for(const [g,m] of [[main,skin],[contour(main,.0065),line]]){
  const model=new T.SkinnedMesh(g,m);model.name=m===skin?'Lime':'Ink'
  model.frustumCulled=false;model.castShadow=model.receiveShadow=m===skin
  root.add(model);model.bind(skeleton)
 }
 return {limbs,pelvis,body}
}
export function anatomy(root,skin,line){
 const {limbs,pelvis,body}=rig(root,skin,line)
 function move(t,o){
  const {phase=0,walk=0,wave=0,lean=0,tilt=0,sit=0,jump=0,rest=0,lift=0,beat}=o
  const angle=beat??(t*8.4+phase*1.71),stride=S(angle)*walk
  const slow=beat??(t*3.13+phase),breath=S(slow)*.006
  const down=.29*(1-C(.628*stride))
  pelvis.position.set(.015*stride,.36+jump-down-.179*sit,0)
  pelvis.rotation.set(0,-.096*stride,0)
  body.position.y=.127+breath
  body.rotation.set(lean*.4+.042*walk+.07*rest,.216*stride,tilt-.044*stride-.046*wave)
  for(const {arm,elbow,hand,thigh,knee,foot,d} of limbs){
   const raised=d===(o.mirrorWave?1:-1)?wave:0
   const swing=d*stride,air=Math.max(0,d*C(angle))*walk
   arm.rotation.set(.771*swing-.078,.07*d,d*(-.152+.034*S(slow+.6)+.718*raised+.107*wave))
   elbow.rotation.set(-.17-.36*Math.max(0,-swing),.059*d,d*(.074+.658*raised))
   hand.rotation.set(.086+.037*S(slow),0,d*(.074+raised*(.383+.256*S(slow*2))))
   thigh.rotation.x=-.628*swing-.686*air-1.41*sit-.97*lift
   knee.rotation.x=1.154*air+1.38*sit+.42*lift
   foot.rotation.x=-thigh.rotation.x-knee.rotation.x+.083*air
  }
  return {slow,angle,stride,breath}
 }
 return {limbs,body,move}
}
