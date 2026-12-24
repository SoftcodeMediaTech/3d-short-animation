import {T,V,group,box,ball,mesh,pi,tau,basic,art,clip,ease,mix} from './king/studio.js'
import {person} from './studio/actors.js'
import {cameraPath,gesture} from './studio/direction.js'
import {courtyard} from './halaman.js'
import {props,dress,A,B} from './alat.js'
import {shots,indexAt} from './lensa.js'
export * from './lensa.js'
export * from './timing.js'
export {preload} from './textures.js'
export const staticSun=true,agoraAssets=true
export const cameraObstacles=[
 {name:'teras',center:[0,1.65,-4.54],size:[10,3.3,.94],margin:.09,targetWindows:[[0,51.1]]},
 {name:'tongkat',center:[A,.36,0],size:[.061,.72,.061],margin:.03},
 {name:'lantai',center:[0,-.13,0],size:[16,.26,16],margin:.04}]
export const visualPlan={
 locations:[{at:2.32,name:'Halaman Jakarta',detail:'Teras teduh, ubin kasar, daun, kusen dan genting'}, {at:33.76,name:'Matahari sore',detail:'Langit, pagar besi, kabel listrik dan pohon di gang'}],
 actions:[
 {from:2.77,to:3.8,actor:'adik',prop:'cloth',contact:'lap',event:'Adik menyeka kepala panah'},
 {from:9.04,to:9.56,actor:'kakak',prop:'phone',contact:'ponsel',event:'Periksa waktu pada ponsel'},
 {from:13.28,to:13.96,actor:'kakak',prop:'chalk',contact:'kapur',event:'Kakak meraih ujung bayangan'},
 {from:40.49,to:41.36,actor:'adik',prop:'blue',contact:'kapur adik',event:'Adik membalik arah panah'}],
 analogy:{from:38.68,to:39.39,actors:['adik'],objects:['cloth','dot'],contacts:['lap'],activity:'Hapus ujung panah satu kali lagi',fixed:'Garis penghubung titik kapur dan kaki tongkat',changed:'Letak mata panah',outcome:'Arah hadap berbalik, cahaya mengenai pipi',returnAt:42.02,returnTo:'stick',consequence:'Lihat panah yang mengarah ke tongkat kemudian putar badan'}
}
const world=o=>o.getWorldPosition(V()),sin=Math.sin,cos=Math.cos
function reach(pt,w,side,base){
 return ({body})=>{
  const local=body.worldToLocal(pt.clone())
  return [...V(...(base??[side*.555,1.43,.31])).lerp(local,w).toArray(),'relax']
 }
}
function path(t,keys){
 let i=Math.max(0,keys.findLastIndex(k=>k[0]<=t))
 const a=keys[i],b=keys[i+1]??a
 const u=i===keys.length-1?0:ease(a[0],b[0],t)
 return V(...a.slice(1)).lerp(V(...b.slice(1)),u)
}
function tip(t,x,d,start,step,stroke){
 const j=t<start+step?0:1
 let q=ease(start+step*j,start+step*j+stroke,t)
 if(j===0&&t>start+stroke)q=1-ease(start+stroke,start+step,t)
 return V(x+d*.236*q,.096,j?.154*q:-.154*q)
}
function warmth(actor){
 const light=new T.PointLight(0xff8424,0,1.35,2)
 actor.root.add(light);light.position.set(-1.3,2.38,0)
 return light
}
export function build(wide=false){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(54,9/16,.012,95)
 courtyard(room,cast)
 const k=person(cast,'koko',0,{color:0x007574}),a=person(cast,'koko',3,{color:0xe8791f})
 dress(k,false);dress(a,true)
 const tools=props(cast),{cloth,phone,chalk,blue,stick}=tools
 const glint=art(128,128,g=>{
  const ramp=g.createRadialGradient(64,64,0,64,64,64)
  for(const [p,c] of [[0,'#ffb25fff'],[.38,'#ffa02a98'],[1,'#ff961300']])ramp.addColorStop(p,c)
  g.fillStyle=ramp;g.fillRect(0,0,128,128)
 })
 const gleam=new T.Sprite(new T.SpriteMaterial({map:glint,depthWrite:false,transparent:true}))
 cast.add(gleam)
 const lens=cameraPath(shots,wide),lit=warmth(k)
 const surprise=gesture(2.52,{hold:35}),peer=gesture(6.51,{hold:26}),check=gesture(8.79,{hold:93}),point=gesture(22.54,{hold:56}),aha=gesture(25.46,{hold:32}),kid=gesture(2.28,{hold:31}),smile=gesture(40.6,{hold:44}),warm=gesture(49.41,{hold:60,hand:12})
 const [kl,kr]=k.body.children.filter(n=>n.name==='hand'),[al,ar]=a.body.children.filter(n=>n.name==='hand')
 let anchors=[]
 function pose(t,i=indexAt(t)){
  const E=(x,y)=>ease(x,y,t),G=(x,y,z,h)=>E(x,y)-E(z,h)
  const h=surprise(t),p=peer(t),c=check(t),o=point(t),b=aha(t),q=kid(t),s=smile(t),m=warm(t)
  const bend=1-E(5.48,6.31)+G(12.6,13.69,19.97,21.41)
  const studying=G(7.14,7.81,8.59,9.16),flash=G(26.12,27.22,32,32.73)
  const walkBack=G(14.87,15.19,15.99,16.3),drawLine=G(16.33,16.66,17.82,18.06),step=G(41.8,42.34,43.07,43.51)
  const back=E(20.63,21.77),turn=E(43.62,45.22)
  const kx=.326+.114*E(12.71,13.61)-.99*E(14.89,16.22)+1.02*E(16.25,18.02)+.405*E(41.86,43.47)
  const kz=-.548-.13*h.body-.27*G(38.98,39.43,40.42,41.52)+.548*E(42.36,43.45)
  const yaw=.245*bend-.24*studying+back*1.57-.998*G(25.57,26.65,32.29,33.06)-pi*turn
  const working=1-E(1.77,2.67)+G(13.09,14.12,19.9,20.58)
  const alarm=G(9,9.57,12.34,13.02)
  const telWeight=alarm+flash
  const tel=V(kx-.39,1.135+.009*sin(43*t)*G(11.58,11.8,12.41,12.54),-.038)
  const telGrip=tel.clone().add(V(-.104,-.081,-.003))
  let hand=tip(t,B,-1,.45,.61,.56)
  if(t>12){
   hand=path(t,[[12,.64,.55,-.23],[13.57,B,.23,-.03],[14.17,B,.096,0],[14.58,B,.096,0],[14.93,.84,.245,0],[15.58,.07,.268,0],[16.29,A+.087,.096,.016],[16.35,A+.087,.096,.016],[17.94,B,.096,0],[18.23,B,.14,0],[18.5,B,.096,0]])
   if(t>=18.51)hand=tip(t,B,-1,18.52,.72,.66)
  }
  const grab=G(23.59,24.54,25.54,26.35)
  const gaze=G(32.16,32.95,35.22,36.36)
  const expression=t<1.64?'shy':t<1.8?'grin':t<2.65?'smirk':t<4.53?'shock':t<9.28?'doubt':t<11.67?'shy':t<13.64?'shock':t<16.12?'doubt':t<18.8?'talk':t<20.3?'smirk':t<25.84?'doubt':t<27.23?'shock':t<32.65?'grin':t<35.61?'talk':t<40.48?'shock':t<44.88?'doubt':t<49.98?'grin':'laugh'
  k(t,kx,kz,expression,{
   scale:.494,crouch:bend,run:.72*(walkBack+drawLine+step),pitch:.38*bend-.143*h.body+.12*studying-.113*b.body,
   lean:-.17*h.body+.13*p.body+.089*c.body-.12*b.body+.068*sin(t*2.7)+.084*m.body,
   yaw,turn:.16*bend+.38*h.head-.47*p.head-.277*c.head-.41*flash-.44*o.head-.56*b.head-.94*gaze+.28*turn+.11*sin(t*3.24),
   nod:.22*bend+.095*sin(t*3.44)-.32*h.head+.36*studying+.18*c.head+.28*o.head-.31*b.head-.32*gaze+.36*G(35.55,36.51,44.24,45.27)-.11*m.head,
   look:.62*bend+.76*h.eyes-.91*p.eyes-.87*c.eyes-.44*o.eyes-.67*b.eyes-.76*gaze+.27*turn,
   lookY:.79*bend-.72*h.eyes+.68*studying+.49*c.eyes-.6*gaze+.51*o.eyes-.61*m.eyes,
   tilt:.15*h.head-.12*c.head-.13*b.head+.08*sin(2.3*t)+.11*m.head,hop:h.hat+b.hat,
   L:reach(telGrip,telWeight,-1,[-.57-.26*h.hand-.52*o.hand-.24*b.hand,1.46+.72*h.hand+.94*o.hand+1.04*b.hand+.31*bend,.31+.23*o.hand+.38*bend]),
   R:reach(hand,working,1,[.55+.24*h.hand-.068*m.hand+.2*grab,1.44+.88*h.hand+.74*grab+1.415*m.hand,.22+.33*h.hand-.75*grab+.167*m.hand])
  })
  const juniorSquat=G(1.65,2.76,4.08,5.38)+G(37.51,38.65,42.26,43.38)
  const ax=1.317+.085*E(4.23,5.17)-.125*E(37.1,38.5)-1.56*E(39.36,40.55)-.28*E(43.31,44.96)
  const az=-.435-.62*G(4.12,5.35,36.64,38.42)+.207*G(39.38,39.72,40.05,40.42)-1.12*E(42.38,44.38)
  const clean=G(2.39,3.04,3.69,4.28)+G(38.06,38.75,39.38,39.64)
  const slide=G(39.24,39.58,40.41,40.66)
  const write=G(39.51,40.45,42.01,42.53)
  const swipe=t<20?E(3.07,3.68):E(38.75,39.39)
  const wiping=V(B+.044-.27*swipe,.08,.108*sin(swipe*3*pi))
  const draw=tip(t,A+.114,1,40.46,.79,.73)
  const target=wiping.lerp(draw,E(39.41,40.42))
  const listen=G(5.17,6.42,19.52,20.59)+G(26.75,27.55,32.5,33.6)
  a(t,ax,az,t<2.9?'doubt':t<4.59?'grin':t<7?'talk':t<12?'smirk':t<14?'shock':t<20?'grin':t<26?'doubt':t<33?'smirk':t<38.85?'doubt':t<40.99?'shy':t<42.6?'smirk':'laugh',{
   scale:.414,crouch:juniorSquat,run:.86*slide+.65*G(42.4,42.76,44.18,44.47)+.45*G(4.07,4.36,5.04,5.39)+.42*G(36.55,36.93,38.17,38.58),
   yaw:-.34-.68*slide+.93*E(42.8,44.17),pitch:.36*juniorSquat+.094*listen-.073*s.body,
   lean:.068*sin(3.8*t)+.142*q.body-.125*s.body,turn:-.33*listen-.23*q.head+.22*s.head+.123*cos(t*3.14),
   nod:.19*juniorSquat+.15*q.head-.28*s.head+.071*sin(t*4.12)-.18*listen,look:-.51-.41*q.eyes+.83*s.eyes+.82*E(43,44.5),
   lookY:.5*juniorSquat+.39*q.eyes-.47*s.eyes-.28*listen,tilt:.12*cos(t*2.2)+.12*s.head,hop:q.hat+s.hat,
   L:reach(target,clean+write,-1,[-.54-.24*listen,1.62+.56*listen+.24*juniorSquat,.34+.21*listen]),
   R:[.52+.15*q.hand+.23*s.hand,1.42+.23*juniorSquat+.89*s.hand+.44*q.hand,.35+.25*juniorSquat]})
  k.root.updateMatrixWorld(true);a.root.updateMatrixWorld(true)
  anchors=[]
  function grip(obj,palm,tag,weight,offset=V()){
   obj.visible=weight>.001
   if(!obj.visible)return
   obj.position.copy(world(palm)).sub(offset)
   obj.scale.setScalar(clip(weight*3))
   anchors.push([tag,palm,obj,offset])
  }
  grip(cloth,al,'lap',clean,V(0,.033,0))
  grip(blue,al,'kapur adik',write)
  grip(phone,kl,'ponsel',telWeight,V(-.104,-.081,-.003));phone.rotation.x=-.14
  grip(chalk,kr,'kapur',working)
  tools.draw(t)
  lit.intensity=1.54*G(23.75,24.74,25.61,26.33)+.65*G(45.35,46.91,50.92,51.6)
  lit.position.y=2.18+.92*turn
  gleam.material.opacity=.48*G(23.89,24.84,25.5,26.06)+.31*G(48.77,49.93,50.86,51.55)
  gleam.scale.setScalar(t<32?.436:.212)
  gleam.position.copy(t<32?k.body.localToWorld(V(0,2.08,-.388)):k.head.localToWorld(V(.326,-.141,.43)))
  lens(camera,t,i)
  camera.userData.backgroundFocus=4.2+4*G(6.9,7.58,8.5,9.1)+5*G(32,33.4,37.55,38.32)
 }
 function contacts(report,t){
  for(let [label,hand,obj,offset] of anchors){
   report('hand',label,.001-world(hand).distanceTo(world(obj).add(offset)))
   if(obj!==phone)report(label,'paving',obj.position.y-(obj===cloth?.026:.072))
  }
  for(const [name,actor,scale] of [['kakak',k,.494],['adik',a,.414]]){
   const head=world(actor.head)
   report('lens',name,head.distanceTo(camera.position)-.622*scale-.05)
   for(const foot of actor.feet){
    const pos=world(foot)
    report(name,'floor',pos.y-.029*scale)
    report(name,'stick',Math.hypot(pos.x-A,pos.z)-.105)
   }
  }
  report('head kakak','head adik',world(k.head).distanceTo(world(a.head))-.61*(.494+.414))
 }
 return {room,cast,camera,pose,contacts,subjects:{kakak:k,adik:a,...tools}}
}
