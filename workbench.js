import {T,V,group,mesh,box,ball,cyl,rod,line,basic,ease,pi,tau} from './king/studio.js'
import {brass} from './studio/surfaces.js'
import {steel,navy,teal,red,yellow,cream} from './park.js'
import {enamel} from './outdoors.js'
const iron=enamel(0x344b54,.42,.67),foundation=new T.MeshStandardMaterial({color:0xada799,roughness:.95})
export function controlDeck(p){
 for(const d of [-1,1]){
  for(const j of [-1,1]){
   const x=d*3,z=j*1.8
   cyl(p,iron,x,-3.4,z,.172,5.85)
   cyl(p,steel,x,-.86,z,.206,.28)
   cyl(p,steel,x,-5.97,z,.254,.09)
   box(p,foundation,x,-6.21,z,.82,.42,.82,.038)
   rod(p,teal,V(x,-5.91,z),V(-x,-.44,z),.082)
   rod(p,iron,V(x,-5.91,z),V(x,-.44,-z),.079)
  }
  box(p,iron,0,-.34,d*1.83,6.99,.282,.21)
  box(p,steel,0,-.45,d*1.83,7,.057,.32)
  cyl(p,steel,-2.72+d*.32,-2.89,-2.19,.041,6.81)
 }
 for(let i=0;i<19;i++)rod(p,steel,V(-3.04,-.26-i*.316,-2.19),V(-2.4,-.26-i*.316,-2.19),.029)
 box(p,iron,-1.8,.515,.88,.846,1.03,.28,.04)
 for(let i=-1;i<=1;i++)box(p,steel,-1.81,.56+.1*i,1.032,.71,.04,.031)
}
// The right-hand slider squeezes the crown of a working track model.
// The lower return flares while its top and bottom mounting points stay fixed.
export function loopGauge(p,plan){
 const cx=-1.77,cy=1.682,z=1.322
 box(p,brass,cx,cy,1.224,1.59,1.59,.092,.038)
 mesh(p,new T.PlaneGeometry(1.525,1.525),plan,cx,cy,1.273)
 for(const d of [-1,1])for(const j of [-1,1])
  cyl(p,steel,cx+d*.733,cy+j*.731,1.281,.024,.025,.024,6).rotation.x=pi/2
 const n=92,track=new T.InstancedMesh(new T.CylinderGeometry(.031,.031,1,10),yellow,n)
 track.frustumCulled=false;p.add(track)
 const carriage=group(p),shaft=box(p,steel,0,0,z,.1,.044,.052)
 const pin=group(carriage,0,.063,.211)
 cyl(carriage,iron,0,0,.063,.049,.13).rotation.x=pi/2
 line(ball(carriage,red,0,0,.14,.094),.084)
 const rim=cyl(p,brass,0,0,z,.057,.091);rim.rotation.x=pi/2
 const tmp=new T.Object3D(),up=V(0,1,0)
 let last=-1
 function set(v){
  const at=a=>V(cx+.54*(1-.34*v*Math.cos(a))*Math.sin(a),cy+.54*Math.cos(a),z)
  if(last!==v){
   for(let i=0;i<n;i++){
    const a=at(i*tau/n),b=at((i+1)*tau/n)
    tmp.position.lerpVectors(a,b,.5);tmp.scale.y=a.distanceTo(b)+.005
    tmp.quaternion.setFromUnitVectors(up,b.sub(a).normalize())
    tmp.updateMatrix();track.setMatrixAt(i,tmp.matrix)
   }
   track.instanceMatrix.needsUpdate=true;last=v
  }
  rim.position.copy(at(.94))
  carriage.position.set(-.485-.32*v,rim.position.y,z)
  shaft.position.lerpVectors(rim.position,carriage.position,.5)
  shaft.scale.x=10*(carriage.position.x-rim.position.x)
  return carriage.position.clone().add(V(0,.063,.211))
 }
 return Object.assign(set,{tip:pin})
}
export function steam(head){
 const clouds=[]
 const pearl=basic(0xfffbee)
 for(const d of [-1,1])for(let i=0;i<3;i++){
  const p=group(head)
  ball(p,pearl,0,0,0,.103,.084,.074)
  ball(p,pearl,d*.065,.031,0,.074,.071,.067)
  ball(p,pearl,-d*.067,-.008,0,.072,.048,.054)
  clouds.push({p,d,i})
 }
 return (t,amt)=>{
  for(const {p,d,i} of clouds){
   const u=(Math.max(0,t-13.92)*1.91+i/3+(d===1?.13:0))%1
   p.visible=amt>.002
   p.position.set(d*(.615+.477*u),.08+.58*u*u,.052)
   p.scale.setScalar(.014+amt*Math.sin(pi*u)*(.58+.66*u))
  }
 }
}
