// Sectional view of BELL 02. The hull is drawn around the viewport and
// sectioned away again only after the two collars lock together.
import {T,V,group as G,box as B,cyl as C,ring as O,pi,tau,mesh,basic,random,ease} from './king/studio.js'
import {iron,metal,ivory,marine,yellow,black,hot,red,bar,rim,disk,label,glow,bolts} from './yard.js'

export function pressureLock(bell){
 const ochre=yellow.clone();ochre.color.set(0xe6940e);ochre.side=T.DoubleSide
 const enc=G(bell),center=3.096,radius=1.181
 const panels=[]
 // Each strip follows the actual curvature. No metal underneath the window.
 for(const d of [-1,1]){
   const point=[],uv=[],idx=[]
   for(let i=0;i<=100;i++){
     const a=(100-i)*pi/200,x=Math.sin(a)*2.028,z=1.706*Math.cos(a)-.106
     const dy=Math.sqrt(Math.max(0,radius**2-x*x))
     for(const y of [.225,center-dy,center+dy,4.725]){
       point.push(d*x,y,z);uv.push(d*x*.54,y*.6)
     }
     if(i>0)for(let v of [0,2]){
       const m=i*4+v
       idx.push(m-4,m,m+1,m-4,m+1,m-3)
     }
   }
   const shape=new T.BufferGeometry()
   shape.setAttribute('position',new T.Float32BufferAttribute(point,3))
   shape.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   shape.setIndex(idx);shape.computeVertexNormals()
   mesh(enc,shape,ochre);panels.push(shape)
 }
 const trims=G(enc,0,center,1.606)
 const collar=mesh(trims,new T.CylinderGeometry(1.187,1.187,.42,72,1,true),iron)
 collar.rotation.x=pi/2;collar.position.z=-.197
 for(const [m,r,w,z] of [[iron,1.261,.137,.03],[black,1.167,.062,.109],[metal,1.281,.039,.164],[metal,1.391,.024,.06]])rim(trims,m,0,0,z,r,w)
 bolts(trims,0,0,.174,1.271,20)
 disk(trims,new T.MeshPhysicalMaterial({transparent:true,opacity:.1,color:0x8beeff,roughness:.11,depthWrite:false}),0,0,.105,1.151,.025)
 label(trims,0,-1.656,.019,1.82,.36,'BELL  02','#123347','#ffffff')
 const tell=disk(trims,red,0,-2.055,.019,.122,.095)
 for(let d of [-1,1]){
   const x=d*1.58
   bar(trims,iron,[x,-2.64,-.419],[x,1.485,-.419],.065)
   for(let y of [-2.493,-1.01,.28,1.417])bar(trims,metal,[x,y,-.447],[x,y,-.632],.082)
   B(trims,ivory,d*.761,-2.078,-.064,.66,.106,.11,.024)
 }
 const tunnel=G(bell,1.934,1.79,.192)
 const skin=iron.clone();skin.side=T.DoubleSide
 function half(g,mat,r,depth,a){
   const shell=mesh(g,new T.CylinderGeometry(r,r,depth,44,1,true,a,pi),mat)
   shell.rotation.z=-pi/2
   return shell
 }
 const body=G(tunnel),section=G(body)
 half(body,skin,1.863,1,pi*.5)
 half(section,ochre,1.868,1,-pi*.5)
 for(let j=0;j<4;j++){
   const a=.84+j*.165
   B(body,j===0?hot:metal,0,1.814*Math.cos(a),-1.803*Math.sin(a),1,.042,.06)
 }
 B(body,iron,0,-1.85,.14,1,.119,1.687)
 B(body,yellow,0,-1.85,1.007,1,.105,.061)
 const joints=[]
 for(let i=0;i<=3;i++){
   const joint=G(tunnel),front=G(joint)
   joints.push({joint,front})
   const r=i===3?1.958:1.907
   for(const [g,a] of [[joint,pi*.5],[front,-pi*.5]]){
     half(g,skin,r,.131,a)
     half(g,ochre,r+.01,.061,a)
   }
   for(let j=0;j<11;j++){
     const a=pi*(j+.5)/11
     bar(joint,metal,[-.067,1.813*Math.cos(a),-1.813*Math.sin(a)],[.067,1.813*Math.cos(a),-1.813*Math.sin(a)],.071)
   }
 }
 const collarEnd=joints[3].joint
 const clamps=[]
 for(let d of [-1,1]){
   const lever=G(collarEnd,0,1.981*d,.942)
   B(lever,iron,.129,0,0,.524,.176,.419,.058)
   B(lever,yellow,.316,-.126*d,0,.141,.253,.41,.038)
   disk(lever,metal,0,0,.225,.068,.065)
   clamps.push({lever,d})
 }
 const equal=basic(0x55ff97),wait=basic(0xff4139)
 const signal=disk(collarEnd,wait,0,1.703,1.108,.115,.07)
 const led=glow(collarEnd,0,1.703,1.201,.86,.86,0xff3d09,.52)
 const gate=G(tunnel)
 B(gate,iron,0,0,0,.118,3.573,3.072,.04)
 B(gate,metal,0,0,1.572,.218,3.565,.115,.047)
 for(let i=0;i<13;i++)B(gate,i%2?black:yellow,0,-1.623+i*.269,1.646,.21,.267,.042).rotation.z=.134
 return (t,bx)=>{
   const close=ease(7.745,8.054,t),reveal=ease(10.227,10.543,t)
   const visible=close*(1-reveal)
   enc.visible=visible>0
   trims.visible=visible>.4
   trims.scale.setScalar(.001+.999*ease(.4,.781,visible))
   for(const p of panels)p.setDrawRange(0,12*Math.ceil(100*visible))
   const k=ease(9.554,10.181,t)
   const len=.146+k*(-18.967-bx-1.934-.146)
   tunnel.visible=t>9.48&&t<16
   body.position.x=len/2;body.scale.x=len
   section.scale.z=.001+1-reveal;section.visible=reveal<1
   joints.forEach(({joint,front},i)=>{
     joint.position.x=len*i/3
     joint.visible=i===3||len>.47
     front.scale.z=.001+1-reveal;front.visible=reveal<1
   })
   const clamped=ease(10.148,10.296,t)
   clamps.forEach(({lever,d})=>lever.rotation.z=d*1.115*(1-clamped))
   signal.material=tell.material=clamped>.8?equal:wait
   led.material.color.copy(signal.material.color)
   gate.position.set(len*.921,3.74*ease(10.312,10.622,t),0)
   gate.visible=t<10.622
 }
}

export function deepLighting(room,reef,cast){
 const skylights=room.children.filter(o=>o.isDirectionalLight||o.isHemisphereLight).map(o=>({o,c:o.color.clone(),power:o.intensity}))
 const blue=new T.Color(0x60c7f0),deepSea=new T.Color(0x001c33)
 const light=new T.SpotLight(0xcfeaff,0,7,.415,.7,1.7)
 reef.add(light,light.target)
 const fill=new T.PointLight(0x80e1ff,0,9,1.86)
 fill.position.set(-2.33,3.98,1.63);reef.add(fill)
 // Dissolved material made visible in the moving helmet lamp.
 const beam=mesh(reef,new T.ConeGeometry(.707,1,40,1,true),basic(0xb2e7fc,{transparent:true,opacity:.068,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}))
 const mote=new T.BufferGeometry(),data=[],r=random(7811)
 for(let j=0;j<2270;j++)data.push(17*r()-9,8*Math.pow(r(),2),9*r()-6)
 mote.setAttribute('position',new T.Float32BufferAttribute(data,3))
 cast.userData.helmetLamp=(origin)=>{
   light.position.copy(reef.worldToLocal(origin))
   const h=light.position.clone().sub(light.target.position)
   beam.position.copy(light.position).lerp(light.target.position,.5)
   beam.quaternion.setFromUnitVectors(V(0,1,0),h.clone().normalize())
   beam.scale.y=h.length()
 }
 const snow=new T.Points(mote,new T.PointsMaterial({color:0xbce4fd,size:.017,opacity:.44,transparent:true,depthWrite:false}))
 reef.add(snow)
 return t=>{
   const depth=ease(3.833,4.489,t)*(1-ease(8.416,9.14,t))
   for(const {o,power,c} of skylights){
     o.color.copy(c).lerp(blue,depth*.88)
     o.intensity=power*(1-depth*(o.isHemisphereLight?.79:.81))
   }
   if(!depth)return
   room.background.lerp(deepSea,depth);room.fog.color.lerp(deepSea,depth)
   room.fog.density+=.032*depth*ease(4.999,5.531,t)
   const target=light.target.position
   target.set(.76+.116*Math.cos(t*7)-1.425*(1-ease(5.07,5.63,t)),1.972+.123*Math.sin(t*7.3),-.54)
   const strength=ease(4.69,5.444,t)*(1-ease(6.984,7.269,t))
   light.intensity=13*strength;fill.intensity=11.1
   beam.material.opacity=.048*strength
   snow.position.set((t-6)*.251,.04*Math.sin(t*.57),.06*Math.cos(t*1.2))
 }
}
