import {T,V,group,box,ball,rod,ring,cyl,basic,mesh,art,pi,tau,random,flat,shadow,ease,mix,line} from './king/studio.js'
import {person} from './studio/actors.js'
import {satin} from './studio/surfaces.js'
import {wood,gilt,navy,burnt,black,vase} from './nandana.js'
import {maps} from './textures.js'
export const world=(o,...q)=>o.localToWorld(V(...q))
export function dress(cast,i,color,cloth){
 const a=person(cast,'guest',i,{color,robe:true}),h=a.hat
 h.clear()
 const fabric=satin(cloth)
 line(ball(h,fabric,0,.49,-.03,.551,.269,.49),.035)
 for(let j=0;j<3;j++){
  const wrap=ring(h,fabric,0,.384+j*.074,0,.513-.019*j,.095)
  wrap.rotation.z=(j===1?-.127:.125)
  wrap.scale.y=.91
 }
 const band=ring(h,i===0?navy:burnt,0,.394,0,.552,.043)
 band.scale.y=.91;band.rotation.z=-.14
 if(!i){ball(h,gilt,-.17,.429,.502,.084,.1,.038);ball(h,navy,-.17,.43,.534,.049,.067,.022)}
 for(let child of a.body.getObjectByName('jacket').children)if(child.isGroup)child.visible=false
 const trim=satin(!i?0xffcf69:0xffe3bd)
 for(let d of [-1,1]){
  const strip=new T.PlaneGeometry(.104,.757,4,16),p=strip.attributes.position
  for(let j=0;j<p.count;j++){
   const u=p.getY(j)/.757+.5,x=p.getX(j)+d*(u-.44)*.48
   let r=.413-.16*Math.max(0,u-.38)-.096*Math.max(0,u-.88)
   p.setXYZ(j,x,1.57+.757*u,.827*Math.sqrt(Math.max(.001,r*r-x*x))+.038+.016*d)
  }
  strip.computeVertexNormals();trim.side=T.DoubleSide;mesh(a.body,strip,trim)
 }
 // A calf-length hem keeps the original rig's footfalls visible.
 const skirt=a.root.getObjectByName('robe')
 for(const child of skirt.children){
  const height=.55
  if(child.position.y>.4){
   child.scale.y=(1.38-height)/(1.38-.083)
   child.position.y=(1.38+height)/2
  }else child.position.y=height+.027
 }
 a.palms=a.body.children.filter(p=>p.name==='hand')
 return a
}
export function neighbours(cast){
 const citizens=[0x923c27,0xd99d3b,0x286589,0x6e3160,0x418353,0x9b3732,0x444f92,0x237366].map((color,i)=>{
  const a=dress(cast,i+3,color,[0xffe0ae,0x93391f,0xe6b565,0xe6c19d][i%4])
  const load=group(a.body,0,1.75,.62)
  if(i%2===0)vase(load,0,-.28,0,.88,i===2?0x367a88:0xae5431)
  else{
   cyl(load,0x9a532b,0,0,0,.434,.39,.285,20)
   for(let j=0;j<5;j++)ring(load,0xd39748,0,j*.069-.11,0,.33+j*.03,.021)
   for(let j=0;j<10;j++)ball(load,j%2?0xf39e16:0xad3515,.279*Math.cos(2.4*j),.207+.07*Math.sin(j*1.3),.26*Math.sin(2.4*j),.117)
  }
  return {a,load}
 })
 // Arc-length parameterised circuit. The carriers walk continuously through
 // both bends. The seam lies on a matched tangent and never teleports a root.
 function lane(d){
  const h=5.44,r=.87,span=h*2,arc=pi*r,loop=2*(span+arc)
  d%=loop
  if(d<span)return [-h+d,-3.71,pi/2]
  if(d<span+arc){
   const t=(d-span)/r
   return [h+r*Math.sin(t),-4.58+r*Math.cos(t),pi/2+t]
  }
  if(d<2*span+arc)return [h-(d-span-arc),-5.45,1.5*pi]
  const t=(d-2*span-arc)/r
  return [-h-r*Math.sin(t),-4.58-r*Math.cos(t),pi*1.5+t]
 }
 const pose=t=>{
  for(let [i,{a,load}]of citizens.entries()){
   const u=t+i*2.3,m=Math.sin(2*u),v=Math.sin(u*.76),vendor=i>=4
   let [x,z,yaw]=vendor?[[10,-10.44],[-5.23,-9],[5.5,-9.44],[-10.42,-8.14]][i-4]:lane(t*1.82+2.57+i*6.807)
   let wave=vendor?Math.max(0,v):0,lift=vendor?.27*wave:.037*m
   const height=vendor?2.02:1.73,forward=(i%2?.83:.748)+wave*.15
   load.position.set(0,height+lift,forward)
   const w=i%2?.411:.274
   a(t,x,z,v>.65?'talk':m>.1?'smirk':'grin',{scale:vendor?.92:.84+.018*i,run:vendor?0:.53,yaw:vendor?.21*v:yaw,turn:vendor?.23*m:-.2*Math.sin(yaw)+.14*m,look:v,nod:.084*m,pitch:.021+.042*wave,lean:.023*v,
    L:[-w,height+lift,forward],R:[w,height+lift,forward]})
  }
 }
 return Object.assign(pose,{citizens})
}
export const sx=.19,sy=2.67,sz=.59
export function instrument(cast){
 const mount=group(cast,sx,sy,sz)
 for(let j=0;j<3;j++){
  const a=2.094*j+.39
  rod(mount,wood,V(.05*Math.cos(a),-.25,.05*Math.sin(a)),V(.55*Math.cos(a),-sy+.04,.55*Math.sin(a)),.059)
  rod(mount,burnt,V(0,-1.34,0),V(.33*Math.cos(a),-1.25,.33*Math.sin(a)),.023)
 }
 cyl(mount,gilt,0,-.53,0,.19,.117,.23)
 cyl(mount,navy,0,-.64,0,.151,.14)
 cyl(mount,wood,0,-.29,-.115,.106,.55)
 shadow(cast,sx,sz,1.37,.88)
 const disk=group(mount,0,0,-.04)
 cyl(disk,gilt,0,0,0,.505,.095).rotation.x=pi/2
 cyl(disk,navy,0,0,.048,.467,.031).rotation.x=pi/2
 for(let r of [.461,.368,.35,.289,.124])ring(disk,gilt,0,0,.07,r,.007).rotation.x=0
 for(let j=0;j<64;j++){
  let a=tau*j/64
  box(disk,gilt,.415*Math.cos(a),.415*Math.sin(a),.071,j%4?.035:.081,.011,.018).rotation.z=a
  if(j%8===0)box(disk,gilt,.199*Math.cos(a),.199*Math.sin(a),.074,.201,.021,.012).rotation.z=a
 }
 const rail=group(mount,0,0,.095)
 box(rail,wood,0,0,0,1.81,.108,.138,.019)
 for(let d of [-1,1]){
  box(rail,gilt,0,d*.048,.069,1.83,.019,.018)
  box(rail,burnt,d*.828,0,0,.095,.144,.189,.018)
  box(rail,gilt,d*.828,.109,0,.061,.156,.069)
  ring(rail,gilt,d*.828,.23,0,.083,.024).rotation.set(0,pi/2,0)
 }
 cyl(rail,gilt,0,0,.087,.125,.122).rotation.x=pi/2
 ball(rail,black,0,0,.16,.065,.065,.032)
 const grip=group(rail,-.56,0,.327)
 cyl(grip,gilt,0,0,-.129,.046,.26).rotation.x=pi/2
 ball(grip,burnt,0,0,0,.076)
 const pointer=group(rail,.825,.232,0)
 const ray=group(rail,.827,.231,0)
 const beam=basic(0xffd53a,{transparent:true,opacity:.85})
 box(ray,beam,2.5,0,0,5,.023,.023)
 cyl(mount,gilt,0,0,.289,.027,.086).rotation.x=pi/2
 const plumb=group(mount,0,0,.33)
 rod(plumb,gilt,V(),V(0,-.68,0),.007)
 cyl(plumb,burnt,0,-.684,0,.063,.15,.002)
 const knob=group(mount,-.23,-.603,.095)
 cyl(knob,gilt,.08,0,0,.046,.21).rotation.z=pi/2
 ball(knob,navy,0,0,0,.081)
 return {rail,grip,knob,plumb,pointer,ray,beam}
}
export const GX=4.63,GY=2.27,GZ=-1.63,R=1.517
export function model(cast){
 const base=group(cast,GX,GY,GZ)
 const earth=mesh(base,new T.SphereGeometry(R,80,52),new T.MeshStandardMaterial({map:maps.earth??null,emissiveMap:maps.earth??null,emissive:0x666666,roughness:.84,color:0xffffff}))
 const halo=ring(base,gilt,0,0,0,R+.125,.051);halo.rotation.x=0
 ring(base,burnt,0,0,0,R+.196,.021).rotation.x=0
 for(let j=0;j<48;j++){
  let a=j*tau/48
  box(base,gilt,1.704*Math.cos(a),1.704*Math.sin(a),0,j%4?.078:.154,.024,.06).rotation.z=a
 }
 cyl(base,wood,0,-1.993,0,.25,.52,.57)
 for(let [r,y] of [[.656,.068],[.52,.175],[.296,.476],[.279,.535]])cyl(base,gilt,0,y-GY,0,r,.062)
 shadow(cast,GX,GZ,2.92,1.55)
 // Offset the crank on a bracket outside the graduation ring.
 box(base,burnt,-1.812,-.26,.053,.412,.152,.118)
 cyl(base,gilt,-1.937,-.26,.127,.069,.191).rotation.x=pi/2
 const wheel=group(base,-1.937,-.26,.162)
 cyl(wheel,navy,0,0,.05,.233,.113).rotation.x=pi/2
 ring(wheel,gilt,0,0,.115,.22,.024).rotation.x=0
 box(wheel,gilt,0,0,.131,.673,.071,.067)
 const handle=group(wheel,-.297,0,.312)
 cyl(handle,burnt,0,0,-.06,.051,.288).rotation.x=pi/2
 ball(handle,gilt,0,0,0,.071)
 const theta=.63,top=V(0,R/Math.cos(theta),0)
 const mountain=new T.ConeGeometry(.308,top.y-R+.059,13,7)
 const p=mountain.attributes.position
 for(let i=0;i<p.count;i++){const f=1+.18*Math.cos(i*4.13);p.setZ(i,p.getZ(i)*f);p.setX(i,p.getX(i)*f)}
 mountain.computeVertexNormals()
 mesh(base,mountain,0x876543,0,(top.y+R-.059)/2,0)
 cyl(base,0xffeedb,0,top.y-.051,0,.001,.102,.081,12)
 return {base,earth,wheel,handle,theta,top}
}
