import {T,V,mesh,ball,mat,lit,group,shadow,S,C,pi,ease} from './production.js'
import {profile,sweep} from './sculpt.js'
import {anatomy,contour} from './alien-body.js'
export const lime=0x97d634,indigo=0x211f52
const ink=lit(0x1e1e49),white=lit(0xfffefc)
const skin=mat(lime,.53,.01,{emissive:0x568c0d,emissiveIntensity:.206})
skin.name='Skin'
const iris=mat(0x201d53,.31,.02,{emissive:0x161338,emissiveIntensity:.56})
const tongue=mat(0xff7090,.56,0,{emissive:0x6e1e3a,emissiveIntensity:.42})
const blush=lit(0xfba2aa)
const jaw=.457
const radii=v=>[.449*Math.sqrt(1-v*v)*(1+.122*v),.399*Math.sqrt(1-v*v)*(1+.077*v)]
const rings=Array.from({length:45},(_,i)=>{
 const v=S((i/44-.5)*(pi-.015));return [jaw*v,...radii(v)]
})
const cranium=profile(rings,60,1)
function zFace(x,y){
 const [w,d]=radii(y/jaw)
 return d*Math.sqrt(Math.max(.001,1-(x/w)**2))
}
// Conform the eyes, reflected arcs, and lips to the same curved skull surface.
const surfaces=new Map()
function patch(p,key,m,project,n=40,r=10){
 if(!surfaces.has(key)){
  const pos=[],uv=[],index=[]
  for(let i=0;i<=r;i++)for(let j=0;j<n;j++){
   const a=j*2*pi/n,v=i/r,x=C(a)*v,y=S(a)*v
   pos.push(...project(x,y,v));uv.push(x*.5+.5,y*.5+.5)
   if(i){
    const b=(i-1)*n+j,c=(i-1)*n+(j+1)%n
    if(i>1)index.push(b,b+n,c)
    index.push(c,b+n,c+n)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(index);g.computeVertexNormals()
  surfaces.set(key,g)
 }
 return mesh(p,surfaces.get(key),m,0,0,0)
}
function eyes(head,d,tier=0){
 const center=tier?d*.162:d*.218,level=tier>0?.177:tier<0?-.071:-.037
 const z=zFace(center,level)+.004,scale=tier?.65:1
 const pivot=group(head,center,level,z)
 const point=(u,v,extra=0)=>{
  const a=(tier?.414:.602)*d
  const x=center+(.123*u*C(a)+.183*v*S(a))*scale,y=level+(.183*v*C(a)-.123*u*S(a))*scale
  return [x-center,y-level,zFace(x,y)+.006+.044*(1-u*u-v*v)+extra-z]
 }
 const key=d+'/'+tier
 const eye=patch(pivot,'eye'+key,iris,(x,y)=>point(x,y),52,16)
 const gleam=patch(pivot,'arc'+key,white,(x,y)=>point(-d*(.45-.153*y*y)+.12*x*(1+.19*y),.103+.706*y,.004),32,9)
 gleam.castShadow=false
 const close=group(head,center,level,z+.016);close.rotation.y=d*.436;close.scale.setScalar(scale)
 const lid=sweep(close,ink,[[-.111,-.012,-.016,.002],[0,-.04,.018,.011],[.111,-.012,-.016,.002]],9)
 if(tier<0)sweep(head,ink,[-.092,-.056,.013,.072,.096].map(k=>{
  const y=-.202+2.37*k*k,x=center+k
  return [x,y,zFace(x,y)+.011,.006]
 }),8)
 return {pivot,lid,gleam,eye}
}
function smile(head){
 const face=group(head,0,-.282,zFace(0,-.282))
 const spot=(x,y,d=.009)=>[x,y,zFace(x,y-.282)-face.position.z+d]
 patch(face,'smile',ink,(x,y)=>spot(.125*x,.064*y-.025+.046*x*x),48,13)
 patch(face,'tongue',tongue,(x,y)=>spot(.083*x,-.059+.025*y+.019*x*x,.014),40,11)
 patch(face,'tongue gloss',blush,(x,y)=>spot(-.025+.032*x,-.044+.005*y,.018),24,6)
 for(const d of [-1,1])patch(head,'nose'+d,ink,(x,y)=>{
  const a=.027*d+.014*x+.006*y*d,b=-.195+.017*y
  return [a,b,zFace(a,b)+.004]
 },20,4)
 return face
}
function outline(p,obj,thickness){
 const edge=mesh(p,contour(obj.geometry,thickness),ink,0,0,0)
 edge.position.copy(obj.position);edge.quaternion.copy(obj.quaternion);edge.scale.copy(obj.scale)
 edge.castShadow=edge.receiveShadow=false
 return edge
}
function feeler(head,d){
 const a=group(head,d*.225,.312,.089)
 const stem=sweep(a,skin,[[0,0,0,.044],[.071*d,.119,.016,.027],[.15*d,.219,.013,.021]],14)
 outline(a,stem,.008)
 const knob=ball(a,skin,.153*d,.225,.012,.066)
 outline(a,knob,.135)
 ball(a,lit(0xe3f6bd),.137*d,.254,.065,.023,.012,.009).rotation.z=.295*d
 return a
}
export function sprout(p,emperor=false){
 const root=group(p)
 root.name=emperor?'Emperor':'Sprout'
 const {limbs,body,move}=anatomy(root,skin,ink)
 const head=group(body,0,.817,.012);head.name='Head'
 const skull=mesh(head,cranium,skin,0,0,0);outline(head,skull,.011)
 const soft=mat(0xe6ffcd,.3,.01,{emissive:0xa6cc81,emissiveIntensity:.18})
 patch(head,'gloss',soft,(u,v)=>{
  const x=.045+.076*u,y=.333+.038*v-.011*u
  return [x,y,zFace(x,y)+.003]
 },32,9).castShadow=false
 const antennas=[feeler(head,-1),feeler(head,1)]
 const gaze=[-1,1].flatMap(d=>emperor?[eyes(head,d,-1),eyes(head,d,1)]:[eyes(head,d)])
 const brow=[-1,1].map(d=>{
  const stroke=sweep(head,ink,[.083,.13,.193,.249,.294].map(x=>{
   const y=.058+.362*x
   return [d*x,y,zFace(x,y)+.035,x>.28?.009:.021]
  }),10)
  return stroke
 })
 const mouth=smile(head)
 const belly=group(body.parent,0,.048,.222)
 const navel=sweep(belly,ink,Array.from({length:12},(_,i)=>{
  const a=.14+i*.45
  return [.034*C(a),.034*S(a),-.003+.013*S(a),.0015+.0043*S(pi*i/11)]
 }),8,.89)
 navel.castShadow=false
 const floor=shadow(root,0,.027,.957,.494,.007,.57)
 function pose(t,x,y,z,o={}){
  const {s=1,yaw=0,turn=0,nod=0,tilt=0,rest=0,jump=0,talk=0,wave=0}=o
  root.position.set(x,y,z);root.scale.setScalar(s);root.rotation.y=yaw
  const {slow,angle,stride}=move(t,o)
  const alert=(1-rest)*(1-.65*wave)
  head.rotation.set(nod+.055*alert*S(1.61*slow+.9)-.034-.045*(o.walk??0)+.018*S(slow+.6)+.121*rest,
   turn-.097*stride+.082*alert*C(.93*slow),-tilt*.42+.031*S(slow)+wave*.089)
  head.userData.expression=wave>.4?'greet':rest>.8?'sleep':'smile'
  antennas.forEach((a,i)=>{
   const d=i?1:-1
   a.rotation.set(-.093+.057*S(slow+.57*i)-.134*stride,.04*d*C(slow),d*(.042*S(slow+i)+.085*(o.walk??0)*S(angle*2-.64))-.063*wave)
  })
  const blink=Math.max(o.sleepy??0,rest,ease(.992,.9997,C(slow*.627+1.04)))
  for(const {pivot,lid} of gaze){
   pivot.scale.y=Math.max(.006,1-blink);lid.visible=blink>.805
   pivot.visible=!lid.visible
  }
  const stern=o.stern??0
  for(const arc of brow)arc.visible=stern>.32
  mouth.scale.x=1-.239*stern
  mouth.scale.y=1+.178*talk+.075*S(slow)+.029*alert*C(5.4*slow)
  mouth.scale.z=mouth.scale.y
  mouth.scale.y*=1-1.87*stern
  floor.material.opacity=.59*(1-jump)
 }
 return {root,body,head,pose,limbs,gaze,mouth}
}
