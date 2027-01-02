import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {sweep} from './sculpt.js'
// The loose corner rolls off the right armrest when the Emperor rises.
// Over the knees, the checked wool takes the weight of the sleeping kitten.
function kneeThrow(cast,v){
 const groupOfCloth=group(cast)
 const nx=52,nz=44,geometry=new T.PlaneGeometry(1,1,nx,nz),pos=geometry.attributes.position
 const m=weave(0xffffff,4),map=texture(768,384,(c,w,h)=>{
  c.fillStyle='#e8a04e';c.fillRect(0,0,w,h)
  for(const d of [0,1]){
   c.save();if(d){c.translate(0,h);c.rotate(-pi*.5)}
   for(let x=0;x<=768;x+=162)for(const [a,b,col] of [[0,68,'#ad372dd2'],[23,27,'#652238ac'],[79,9,'#ffe2bb'],[101,4,'#8e3333']]){
    c.fillStyle=col;c.fillRect(x+a,0,b,768)
   }
   c.restore()
  }
 })
 m.map=map;m.side=T.DoubleSide;map.anisotropy=8
 const sheet=mesh(groupOfCloth,geometry,m,0,0,0);sheet.frustumCulled=false
 const hem=Array.from({length:2},()=>mesh(groupOfCloth,geometry.clone(),m,0,0,0))
 hem.forEach(o=>o.frustumCulled=false)
 const shade=shadow(groupOfCloth,0,0,.689,.365,0,.632)
 v.lap=sheet
 return (t,rise,climb,curl)=>{
  const open=ease(44.425,45.944,t)
  groupOfCloth.visible=open>.001
  if(!groupOfCloth.visible)return
  const landing=ease(50.045,50.393,t)
  const spring=Math.max(0,t-50.351)
  const compression=landing*(.032+.018*S(22*spring)*Math.exp(-spring*6))
  const cx=-.706+.061*rise,cz=4.327+.097*rise
  const level=.968+.252*rise-compression
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
   const u=i/nx,b=j/nz,id=j*(nx+1)+i
   const x=cx+.492-(1-u)*.995*open+.008*S(9*b+4*u)
   const fall=ease(.674,1,b),left=1-ease(0,.192,u),right=ease(.878,1,u)
   const z=cz-.172+.531*b-.172*fall+.021*C(6.2*u+.45*b)+.029*S(22*u)*fall
   const depression=Math.exp(-((x-cx)**2*16+(z-cz)**2*57))
   const y=level+.015+.01*C(17.3*u+3.1*b)+.007*S(31*u-5*b)-.01*depression
    +.021*(1-depression)-.113*left-.093*right-.291*fall+.017*S(18*u+1.6*b)*fall
    +S(open*pi)*(.19+.053*S(8*u))-.141*(1-open)
   pos.setXYZ(id,x,y,z)
   for(let k=0;k<2;k++)hem[k].geometry.attributes.position.setXYZ(id,x+.012*(k+1),y-.025*(k+1),z-.013*(k+1))
  }
  for(const o of [sheet,...hem]){
   o.geometry.attributes.position.needsUpdate=true
   o.geometry.computeVertexNormals()
  }
  shade.visible=climb>.86;shade.position.set(cx,level+.027,cz+.038)
  shade.material.opacity=.66*landing
  return level
 }
}
export function tabby(cast,v,free=false){
 const cover=free?()=>.935:kneeThrow(cast,v)
 const root=group(cast),chest=group(root),head=group(root,.086,.175,.057)
 const caramel=worn(0xe38a36,'rock',2,2),milk=mat(0xffe3ab),rust=mat(0x9d4122),line=lit(0x231833),pink=mat(0xea8475)
 caramel.name='MAT_fur';caramel.roughness=.946
 const body=ball(chest,caramel,-.04,.112,0,.231,.121,.14)
 ball(chest,milk,.095,.089,.026,.091,.087,.103)
 for(let i=0;i<4;i++){
  const x=-.189+.063*i
  const h=Math.sqrt(1-((x+.04)/.231)**2)
  sweep(chest,rust,Array.from({length:9},(_,k)=>{
   const a=-1.177+k*.26
   return [x+.009*C(6*a),.113+.119*h*C(a),.139*h*S(a),.004+.011*S(k*pi/8)]
  }),8)
 }
 ball(head,caramel,0,0,0,.155,.137,.133)
 const gaze=[],ears=[],paws=[]
 for(const d of [-1,1]){
  const ear=group(head,d*.093,.081,-.039);ears.push(ear)
  const side=new T.Shape()
  side.moveTo(-.068,0);side.quadraticCurveTo(-.057,.046,.032*d,.129);side.lineTo(.066,0)
  mesh(ear,new T.ExtrudeGeometry(side,{depth:.035,bevelEnabled:true,bevelSegments:3,bevelSize:.01,bevelThickness:.014}),caramel,0,0,0)
  mesh(ear,new T.ShapeGeometry(side),pink,0,.01,.051,.663,.741,1).material.side=T.DoubleSide
  for(let i=0;i<2;i++)ball(head,rust,.131*d,.029-.049*i,.048,.024,.013,.063).rotation.y=d*.41
  ball(head,milk,d*.039,-.043,.111,.055,.045,.039)
  const eye=group(head,d*.061,.019,.121)
  eye.rotation.y=d*.36
  const pupil=group(eye)
  ball(pupil,line,0,0,0,.023,.031,.014)
  ball(pupil,0xffffff,-.004,.013,.011,.007)
  const closed=sweep(eye,line,[[-.037,0,-.004,.001],[0,-.014,.003,.005],[.035,.003,-.003,.001]],9)
  gaze.push({pupil,closed})
  for(let j=0;j<3;j++)sweep(head,line,[[.068*d,-.038,.144,.0019],[.119*d,-.046+.019*j,.167,.0016],[.198*d,-.063+.038*j,.143,.0006]],6)
  sweep(head,line,[[0,-.042,.157,.002],[.014*d,-.054,.154,.003],[.024*d,-.047,.155,.001]],8)
  for(const hind of [0,1]){
   const leg=group(root,hind?-.149:.101,.086,d*.071)
   ball(leg,caramel,0,-.025,0,.042,.062,.038)
   ball(leg,rust,.007,-.045,0,.041,.01,.039)
   ball(leg,milk,.024,-.063,.009,.057,.033,.048)
   for(let j=-1;j<2;j++)ball(leg,milk,.067,-.065,.009+.024*j,.024,.023,.021)
   paws.push(leg)
  }
 }
 ball(head,pink,0,-.027,.154,.017,.012,.013)
 for(let j=-1;j<=1;j++)sweep(head,rust,[[.041*j,.125,.032,.004],[.033*j,.098,.089,.011],[.029*j,.069+.012*Math.abs(j),.111,.002]],9)
 const tail=Array.from({length:25},(_,i)=>ball(root,i===24?milk:i%6<2?rust:caramel,0,0,0,.043,.042,.045))
 const shade=shadow(root,0,0,.792,.421,.002,.661)
 v.gaze=gaze;v.ears=ears;v.chest=chest;v.shade=shade;v.cat=root;v.catHead=head;v.tail=tail;v.paws=paws
 return (t,rise)=>{
  root.visible=t>47.995
  const n=ease(48.079,48.914,t),climb=ease(48.813,50.427,t),curl=ease(50.439,51.578,t),doze=ease(51.326,51.905,t)
  const walk=Math.max(0,n-.95*curl),hump=4*climb*(1-climb),purr=doze*(.003*C(95*t)+.007*S(5*t))
  const bed=cover(t,rise,climb,curl)
  root.position.set(-1.421+.226*n+.544*climb-.038*curl,.628+.103*n+.205*climb+.223*hump+rise*(.029+.257*climb)+purr,3.642+.733*n+.052*climb+.129*hump-.047*curl)
  if(climb>.756)root.position.y=lerp(root.position.y,bed+.026+purr,ease(.756,1,climb))
  root.rotation.set(.058*S(8*t)*walk,-1.072+.794*climb+.783*curl,.046*C(14*t)*walk+.326*hump*(1-2*climb))
  head.position.set(.111+.032*climb-.071*curl,.176+.047*climb-.084*curl+.014*S(16*t)*walk+purr,.081+.049*curl)
  head.rotation.set(-.25+.326*curl+.054*S(5*t),.821-.494*climb-.477*curl+.098*C(4*t)*(1-doze),.19*S(6*t)*(1-doze)-.244*curl)
  chest.scale.set(1-.11*curl,1-.112*curl+purr*2,1+.19*curl)
  for(const {pupil,closed} of gaze){pupil.scale.y=1-.99*doze;pupil.visible=doze<.86;closed.visible=!pupil.visible}
  ears.forEach((a,i)=>a.rotation.z=(i?1:-1)*(-.144+.135*S(t*13+i)*(1-doze)-.138*curl))
  paws.forEach((p,i)=>{const beat=14*t+i*2.25;p.rotation.z=.644*C(beat)*walk;p.position.y=.086+Math.max(0,S(beat))*.039*walk})
  tail.forEach((p,j)=>{
   const u=j/24,a=pi-.812*pi*u
   p.position.set(lerp(-.201-.337*u,.252*C(a)-.018,curl),lerp(.097+.271*u+.093*S(7*t+6*u)*u,.061+purr,curl),lerp(-.048+.091*S(6*t+3*u)*u,.191*S(a),curl))
  })
  shade.material.opacity=.46+.189*curl
 }
}
