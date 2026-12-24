import {T,V,group,ball,stroke,cyl,basic,ease,bump,pi} from './king/studio.js'
import {satin} from './studio/surfaces.js'
// A thought cloud over the carriage holds a tiny, visibly imagined elephant.
export function weightGag(cast){
 const cloud=group(cast),white=basic(0xfffbec),grey=satin(0x8da2c4),pink=satin(0xf29699),black=basic(0x172337)
 const body=group(cloud,0,.06,0),face=group(body,0,.09,.22)
 for(let i=0;i<10;i++){
  const a=i*pi/5
  ball(cloud,white,.794*Math.cos(a),.563*Math.sin(a),-.843,.477,.44,.157)
 }
 ball(cloud,white,0,0,-.835,.956,.75,.159)
 ball(cloud,white,-.36,-1,-.52,.138)
 ball(cloud,white,-.53,-1.26,-.41,.086)
 ball(body,grey,0,-.126,-.197,.536,.589,.442)
 ball(face,grey,0,.08,0,.507,.53,.394)
 const ears=[]
 for(let d of [-1,1]){
  const ear=group(face,.39*d,.115,-.16);ears.push(ear)
  ball(ear,grey,d*.22,0,0,.375,.442,.1)
  ball(ear,pink,d*.24,.008,.041,.274,.312,.078)
  ball(face,black,d*.216,.127,.353,.056,.081,.041)
  ball(face,white,d*.211,.15,.39,.016)
  ball(face,pink,d*.305,-.006,.297,.069,.039,.023)
  ball(body,grey,d*.44,-.496,.062,.19,.238,.261)
  ball(body,pink,d*.44,-.511,.255,.126,.159,.071)
  cyl(face,white,d*.184,-.308,.31,.078,.294,.01).rotation.x=-.53
 }
 stroke(face,grey,.107,[0,.04,.33],[0,-.18,.502],[.039,-.394,.567],[.276,-.456,.61],[.388,-.31,.69])
 ball(face,grey,.388,-.31,.69,.111)
 return (t,f,camera)=>{
  const u=ease(21.78,22.15,t)*(1-ease(23.07,23.42,t))
  cloud.visible=u>0
  cloud.scale.setScalar(u*(.66+.09*bump(t,22.12,.33)))
  cloud.position.copy(f.at(-.46,3.41+.18*bump(t,22.21,.45),.1))
  cloud.quaternion.copy(camera.quaternion)
  face.rotation.z=.112*Math.sin(t*7)
  ears.forEach((e,i)=>e.rotation.y=(2*i-1)*(.14+.216*Math.sin(t*17)))
 }
}
