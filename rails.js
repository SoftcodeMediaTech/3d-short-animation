import {enamel} from './outdoors.js'
import {T,V,group,box,rod,cyl,ball,mesh,pi,tau,basic,ease,mix,clip} from './king/studio.js'
import {steel,cream,light,yellow,navy} from './park.js'
const red=enamel(0xa82415,.36,.42),teal=enamel(0x264350,.42,.51),iron=enamel(0x424b50,.51,.72)
export const shape=t=>ease(29.8,31.62,t)
const c=Math.cos,s=Math.sin
// A vertical loop separated at the crossing by a helical offset. Tangent
// at both ends stays horizontal as the two radii of curvature change.
export function rail(a,u){
 const q=Math.max(0,Math.min(tau,a)),b=a-q,r=11,k=.24*u
 const x=r*((1+k*c(q))*s(q)+b*(1+k))
 // Crest and return beyond the road, keeping the end behind the distant trees.
 const run=Math.max(0,Math.abs(x)-17),h=run-26
 const ramp=h<0?run:26+17*s(h/17)
 const gradient=h<0?1:c(h/17)
 const y=5+r*(1-c(q))+.018*ramp*ramp/(1+.00056*ramp*ramp)
 const z=-1.94*c(q/2)
 const dx=r*(c(q)+k*c(2*q)),dy=b?dx*gradient*Math.sign(b)*.036*ramp/(1+.00056*ramp*ramp)**2:r*s(q),dz=.97*s(q/2)
 const theta=Math.atan2(dy,dx),bank=Math.atan2(dz,Math.hypot(dx,dy))
 const dir=V(dx,dy,dz).normalize(),up=V(-s(theta),c(theta),0),side=up.clone().cross(dir)
 const p=V(x,y,z)
 return {p,dir,up,side,theta,bank,at:(i=0,h=0,d=0)=>p.clone().addScaledVector(side,i).addScaledVector(up,h).addScaledVector(dir,d)}
}
function inst(parent,g,m,n){
 const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;o.castShadow=true;o.receiveShadow=true;parent.add(o)
 const tmp=new T.Object3D()
 return (i,a,b,tint)=>{
  const delta=b.clone().sub(a)
  tmp.position.lerpVectors(a,b,.5)
  tmp.quaternion.setFromUnitVectors(V(0,1,0),delta.clone().normalize())
  tmp.scale.set(1,delta.length()+.008,1);tmp.updateMatrix()
  o.setMatrixAt(i,tmp.matrix);o.instanceMatrix.needsUpdate=true
  if(tint!==undefined){o.setColorAt(i,new T.Color(tint));o.instanceColor.needsUpdate=true}
 }
}
export function track(scene){
 const root=group(scene)
 const A=Array.from({length:417},(_,j)=>(j-80)*tau/160),n=A.length-1
 const rods=(r,m,n)=>inst(root,new T.CylinderGeometry(r,r,1,12),m,n)
 const spine=rods(.285,red,n),pipes=rods(.099,steel,n*2),trim=rods(.086,red,n*2),braces=rods(.069,red,n),ties=inst(root,new T.BoxGeometry(.145,1,.145),red,n),bulbs=rods(.05,basic(0xffffff),n),columns=rods(.275,teal,100),cross=rods(.105,steel,100),foot=rods(.52,new T.MeshStandardMaterial({color:0x536470}),100)
 const plates=inst(root,new T.BoxGeometry(.226,1,.23),iron,n*2)
 const bolts=inst(root,new T.CylinderGeometry(.049,.049,1,6),steel,n*2)
 const collars=rods(.326,iron,n/8)
 const baseFlanges=rods(.46,iron,100)
 const diagonal=rods(.082,iron,n/2)
 let prev=-1
 return t=>{
  const u=shape(t)
  if(prev!==u){
   const f=A.map(a=>rail(a,u))
   let count=0
   for(let i=0;i<n;i++){
    const m=f[i],l=f[i+1]
    spine(i,m.at(0,-.65),l.at(0,-.65))
    for(let j=0;j<2;j++){
     let k=(2*j-1)*1.02
     pipes(i*2+j,m.at(k),l.at(k));trim(i*2+j,m.at(k,-.22),l.at(k,-.22))
    }
    if(i%8===0)collars(i/8,m.at(0,-.65,-.061),m.at(0,-.65,.061))
    if(i%2===0)diagonal(i/2,m.at(-.88,-.22),f[i+2].at(-.88,-.22).lerp(l.at(0,-.65),.81))
    for(let j=0;j<2;j++){
     const d=j*2-1
     plates(2*i+j,m.at(1.02*d,-.31),m.at(1.02*d,-.114))
     bolts(2*i+j,m.at(1.198*d,-.224),m.at(1.27*d,-.224))
    }
    ties(i,m.at(-1.22,-.22),m.at(1.22,-.22))
    braces(i,m.at(i%2?1:-1,-.22),m.at(0,-.66))
    if((i%10===0&&(i<=80||i>=240))||[94,108,120,132,148,160,172,188,200,212,226].includes(i)){
     const j=m.at(0,-.7),k=j.clone()
     const high=i>=108&&i<=212
     k.z=high?-5.9:j.z
     k.x+=high?j.x*.11:0
     k.y+=high?1:0
     const end=V(k.x,0,k.z)
     columns(count,k,end)
     if(high)columns(count+1,k,j)
     else columns(count+1,j,j.clone().add(V(0,-.36,0)))
     baseFlanges(count,end.clone().add(V(0,.61,0)),end.clone().add(V(0,.71,0)))
     baseFlanges(count+1,k.clone().lerp(end,.13),k.clone().lerp(end,.13).add(V(0,.159,0)))
     foot(count/2,end,end.clone().add(V(0,.62,0)))
     cross(count,j.clone().lerp(k,.07),k.clone().lerp(end,.22))
     cross(count+1,k.clone().lerp(end,.19),end.clone().add(V(k.x>0?1.9:-1.9,0,-.4)))
     count+=2
    }
   }
   // End unused instances outside the camera frustum, including default unit matrices.
   for(const o of root.children)if(o.instanceMatrix.count===100)o.count=o.material.color.getHex()===0x536470?count/2:count
   prev=u
  }
  for(let i=0;i<n;i++){
   const a=A[i],b=A[i+1],f=rail(a,u),g=rail(b,u)
   let power=0
   if(t>37.4&&t<49.6){
    const mid=mix(.18,pi,ease(41,43,t))
    power=Math.exp(-((a-mid)**2)/.9)*ease(37.4,38,t)*(1-ease(48.8,49.6,t))
   }
   const p=f.at(-1.205,-.22)
   bulbs(i,p,p.clone().lerp(g.at(-1.205,-.22),power>.2?.96:.29),power>.26?0x4dfff8:0xffc15b)
  }
 }
}
// Cubic pose keys map screen time to position, including slow motion at the crown.
export function progress(list,t){
 const j=list.findLastIndex(k=>k[0]<=t)
 if(j<0)return list[0][1]
 if(j===list.length-1)return list[j][1]
 const [a,x,v=0]=list[j],[b,y,w=0]=list[j+1],h=b-a,u=(t-a)/h
 return mix(x,y,u*u*(3-2*u))+h*u*(1-u)*((1-u)*v-u*w)
}
export const first=[[3,-4],[5,-1.52,1.3],[6.3,.15,1.65],[7.6,2.02,.96],[8.6,2.7,.35],[10.05,3.07,.146],[11.56,3.34,.245],[13,4.5,1.65],[14.36,6.6,1.9],[16.5,10]]
export const fast=[[12,-3.4],[14.9,.17,2.5],[16.47,2.87,.67],[17.36,3.27,.35],[18.66,3.98,.93],[20.13,5.93,1.36],[20.62,tau,.26],[21.9,6.42,.064],[23.6,6.94,1.18],[25,10]]
export const repeat=[[20,-2],[22.2,1.33,2.3],[23.83,3.07,.22],[24.73,3.34,.51],[25.7,4.62,2.56],[26.48,6.28,.58],[27.35,6.58,.55],[29.6,10]]
export const proof=[[35.7,-3],[38,-.48,.67],[39.33,.03,.27],[40.4,.54,.83],[42,2.41,.79],[43,2.93,.22],[44.8,3.15,.1],[46.68,3.46,.26],[48.4,4.71,1.8],[49.75,7.2,1.6],[52,10]]
export const finalRide=[[48,-3.6],[49.89,-.828,.984],[50.67,-.405,.24],[51.42,-.245,.2],[52.24,-.01,.56],[53.47,1.56,1.64],[54.47,2.74,.52],[55.46,3.02,.112],[57.35,3.115,.04],[59.83,3.21,.046],[61,3.31,.13]]
