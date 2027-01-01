import {T,V,mesh,group as G,box as B,ball as S,pi,tau,stroke,ease,bump,basic,random} from './king/studio.js'
import {iron,ivory,marine,metal,black,oxide,yellow,red,hot,bar,rim,disk,label,glow,ao} from './yard.js'
import {relief} from './studio/environment.js'

// Longitudinal section. Leave the two cut lips, welded frames and backing
// flanges in the picture so the cylinder still reads as a closed volume.
function cylinder(g) {
 const steel=marine.clone();steel.side=T.DoubleSide
 const arc=(r,angle)=>[2.56+r*Math.cos(angle),-.06+r*Math.sin(angle)]
 for(const [a,b] of [[-.91,.484],[pi-.462,pi+.83]]){
  const s=mesh(g,new T.CylinderGeometry(2.828,2.828,13.56,54,1,true,a,b-a),steel,-12.26,2.56,-.06)
  // Cylinder is along X, positive radial angle towards the open side.
  s.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V(0,0,1),V(1,0,0),V(0,1,0)))
  for(const t of [a,b]){
   const [y,z]=arc(2.794,t)
   bar(g,metal,[-19.04,y,z],[-5.48,y,z],.082)
  }
  for(const x of [-18.9,-16.58,-14.3,-12.02,-9.74,-7.46,-5.58]){
   const pts=Array.from({length:17},(_,i)=>[x,...arc(2.863,a+(b-a)*i/16)])
   stroke(g,iron,.119,...pts)
   stroke(g,metal,.035,...pts.map(([x,y,z])=>[x+.13,y,z]))
  }
 }
 for(const y of [-.07,5.2]){
  B(g,iron,-12.26,y,1.358,13.59,.219,.32,.045)
  B(g,metal,-12.26,y+.072,1.525,13.56,.034,.033,.012)
  for(let j=0;j<=34;j++) disk(g,metal,-18.92+j*.39,y,1.538,.041,.053)
 }
 // Separate sides of the food lock: a radial gland and paired interlocks.
 for(const s of [-1,1]){
  const x=-5.6+s*.464
  for(const [y,h] of [[.65,1.30],[3.92,2.45]]){
   B(g,iron,x,y,1.432,.106,h,.133,.025)
   B(g,metal,x,y,1.502,.044,h,.032,.014)
  }
  B(g,black,-5.6+s*.222,3.941,1.504,.348,.158,.08,.033)
 }
 label(g,-5.60,4.81,1.55,.85,.286,'AIRLOCK','#f4bf4a','#102932')
 for(const [x,z] of [[-7.68,-1.1],[-4.14,-1.89]]){
  B(g,iron,x,4.52,z-.048,1.55,.379,.08,.025)
  for(const d of [-1,1])bar(g,metal,[x+d*.497,4.68,z-.048],[x+d*.497,5.106,z-.048],.026)
 }
 label(g,-7.68,4.53,-1.1,1.48,.311,'11 BAR','#014459','#d0f9ff')
 label(g,-4.14,4.51,-1.89,1.34,.305,'1 BAR','#30394c','#f6edbd')
 // Receiver ring and a narrow copper breath line to the pressure regulator.
 stroke(g,oxide,.049,[-6.02,4.98,1.48],[-6.02,4.64,1.48],[-5.93,4.5,1.48],[-5.81,4.42,1.48])
 return [-1,1].map(s=>disk(g,basic(0x93ed8c),-5.6+s*.222,3.94,1.56,.061,.033))
}

function observationPort(port){
 const wall=new T.Shape()
 wall.moveTo(-2.99,-2.65);wall.lineTo(1.352,-2.65);wall.lineTo(1.352,2.398)
 wall.lineTo(-2.99,2.398);wall.closePath()
 const opening=new T.Path()
 opening.absarc(0,0,1.046,0,tau,true);wall.holes.push(opening)
 const casing=ivory.clone();casing.color.setHex(0x7d989d)
 mesh(port,new T.ExtrudeGeometry(wall,{depth:.17,bevelEnabled:true,bevelThickness:.011,bevelSize:.009,curveSegments:52}),casing,0,0,-.225)
 for(let y of [-2.53,-1.86,1.96,2.304]){
   B(port,iron,-.823,y,-.046,4.357,.084,.083,.028)
   for(let k=0;k<12;k++)disk(port,metal,-2.91+.38*k,y,.005,.032,.046)
 }
 for(const x of [-2.91,-2.58,1.308])B(port,marine,x,-.15,-.025,.063,4.97,.073,.021)
 for(let i=0;i<4;i++)B(port,iron,-2.087,.52+.159*i,-.01,.761,.089,.102,.031)
 for(let y of [-1.03,.27])disk(port,metal,-2.07,y,.05,.104,.165)
 stroke(port,yellow,.052,[-2.07,-1.03,.113],[-2.07,-.96,.26],[-2.07,.153,.26],[-2.07,.27,.113])
 label(port,0,1.591,-.013,2.324,.398,'SAT 02    /    11 BAR')
 label(port,-.343,-1.55,-.012,2.25,.282,'DO NOT OPEN','#b5351d','#fff6dc')
 rim(port,metal,0,0,-.127,1.04,.055)
 const glass=new T.MeshPhysicalMaterial({roughness:.21,transparent:true,opacity:.094,depthWrite:false,color:0x8ecfff,clearcoat:.67})
 disk(port,glass,0,0,-.038,1.023,.046)
 for(const t of [.39,1.15]){
  const p=Array.from({length:12},(_,i)=>[.926*Math.cos(t+i*.032),.926*Math.sin(t+i*.032),.014])
  stroke(port,0xc1e6ed,.015,...p)
 }
}

// Folding stretcher bed. Its outboard runner stays at deck height in the
// cutaway when stowed. The quilt follows the hip line, with a rolled hem.
function foldingBunk(g){
 const bed=G(g,-12.83,0,.467)
 const cotton=new T.MeshStandardMaterial({color:0xf8ecdb,roughness:.99,...relief('linen',4,1)})
 const fabric=new T.MeshStandardMaterial({color:0x07627b,roughness:.9,side:T.DoubleSide,...relief('linen',3,1)})
 B(bed,iron,0,.78,0,4.188,.18,1.334,.07)
 B(bed,cotton,0,.949,0,4.108,.208,1.276,.095)
 S(bed,cotton,1.376,1.099,0,.608,.113,.611)
 for(const d of [-1,1]){
  for(const z of [-.537,.537])bar(bed,metal,[d*1.758,.012,z],[d*1.358,.713,z],.057)
  disk(bed,metal,d*1.39,.79,.659,.061,.083)
 }
 const cover=G(bed,-2.01,0,0)
 const point=(u,v)=>{
  const a=v*pi
  const swell=1.211+.193*ease(.1,.68,u)+.029*Math.cos(u*45+3*v)+.019*Math.sin(3*u+v*39)
  return [u*2.76,1.006+swell*Math.pow(Math.max(0,Math.sin(a)),.68),-Math.cos(a)*.666]
 }
 const geo=new T.PlaneGeometry(1,1,46,22),p=geo.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%47/46,Math.floor(i/47)/22))
 geo.computeVertexNormals()
 mesh(cover,geo,fabric)
 for(const u of [.91,.939,.984])stroke(cover,u===.939?oxide:ivory,.018,...Array.from({length:24},(_,i)=>point(u,i/23)))
 for(let y of [1.02,1.087])stroke(cover,y>1.05?ivory:oxide,.019,...Array.from({length:16},(_,i)=>[i*.182,y+.06*Math.sin(i*.37),.682]))
 label(bed,.02,.78,.676,.997,.171,'BUNK  02')
 ao(bed,0,.031,0,5.38,1.92,true)
 return (t,diver)=>{
  const lift=ease(13.454,13.809,t)-ease(14.136,14.494,t)
  const deployed=ease(13.582,13.835,t)-ease(14.126,14.398,t)
  bed.visible=deployed>0
  bed.scale.y=Math.max(.001,deployed)
  cover.scale.x=.012+.988*(ease(13.684,13.917,t)-ease(14.116,14.294,t))
  diver.root.rotation.z=-pi*.5*lift
  if(lift<=0)return
  const hop=.257*Math.sin(pi*lift)
  const p=diver.root.position
  p.lerp(V(-14.496,1.813+.022*Math.sin(t*14),.461),lift)
  p.y+=hop
  p.x-=.806*hop
  diver.head.rotation.z*=1-lift
  const still=ease(0,.31,lift)
  diver.body.quaternion.slerp(new T.Quaternion(),still)
  diver.body.position.multiplyScalar(1-still)
  diver.ground.visible=false
 }
}

function shower(g){
 const r=random(451)
 const droplets=Array.from({length:55},(_,i)=>{
  const a=tau*i/55,d=.103+.237*r(),phase=r()
  const m=basic(i%3?0x8bc5eb:0xf4ffff,{transparent:true,opacity:.39,depthWrite:false})
  const o=S(g,m,0,0,0,.011,.12,.011)
  const splash=S(g,m,0,0,0,.015,.039,.015)
  return {o,splash,phase,ca:Math.cos(a),sa:Math.sin(a),d}
 })
 const pool=S(g,new T.MeshPhysicalMaterial({transparent:true,opacity:.35,color:0x6dabc8,roughness:.17,depthWrite:false,clearcoat:.87}),-9,.041,.201,.866,.01,.669)
 return t=>{
  const q=ease(14.53,14.84,t)-ease(15.6,16.03,t)
  pool.scale.x=.01+.804*ease(14.55,15.44,t)
  pool.visible=t>14.55
  for(const {o,splash,phase,ca,sa,d} of droplets){
   o.visible=splash.visible=q>.001
   if(q<=.001)continue
   const u=(t*2.4+phase)%1
   o.position.set(-9+ca*(d+.502*u),4.044-3.973*u,.237+sa*(d+.603*u))
   o.rotation.z=ca*.132;o.rotation.x=-sa*.14
   o.material.opacity=q*(.27+.12*sa)
   splash.position.set(-9+ca*(d+.433+.4*u),.062+.16*Math.sin(u*pi),.223+sa*(d+.37+.31*u))
   splash.rotation.z=ca*(u-.47)*2.56
  }
 }
}

export function living(room,cast,diver,port){
 const lamp=cylinder(room)
 observationPort(port)
 const bunk=foldingBunk(room),rinse=shower(cast)
 return t=>{
  port.visible=t>=26.3
  lamp[0].material.color.setHex(t>=18.55&&t<19.12?0x4cffe2:0xcd3d18)
  lamp[1].material.color.setHex(t<18.24?0x4cffe2:0xcd3d18)
  bunk(t,diver);rinse(t)
 }
}
