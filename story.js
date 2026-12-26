import {traffic} from './checks.js'
import {T,V,group,box,ball,rod,ring,cyl,pi,ease,mix,shadow} from './king/studio.js'
import {cameraPath,gesture} from './studio/direction.js'
import {set,wood,gilt} from './nandana.js'
import {world,dress,neighbours,instrument,model,GX,GY,GZ,R,sx,sy,sz} from './actors-nandana.js'
import {duration} from './timing.js'
export * from './timing.js'
export {preload} from './textures.js'
export const agoraAssets=true,staticSun=true
export const reviewTimes=[0,.84,2,3.6,5.43,6.47,7.6,8.75,10,11.48,13.3,14.46,15.64,17.4,19.55,20.9,21.96,22.85,23.46,23.91,24.24,24.57,24.9,26.32,27.52,28.8,30.35,32.34,34.23,36.42,37.4,39.75,41.45,43.26,45.85,47.1,49.98,52.76,54.78,56.41,58.3,59.53,61.24]
export const visualPlan={
 locations:[{name:'Teras pengamatan',at:1.5,detail:'Batu lembah, kaki kayu, alat ukur kuningan, pedagang dan pembawa air.'},{name:'Pasar Nandana',at:21.65,detail:'Relung menara berundak dan kios buah di kaki benteng.'},{name:'Peraga di pelataran',at:31,detail:'Bola Bumi, puncak yang diperbesar dan roda putar pada alas kayu.'}],
 actions:[
 {from:1.46,to:3.8,actor:'ilmuwan',prop:'rail',event:'Meluruskan mistar pada bandul',contact:'gagang'},
 {from:5.38,to:6.85,actor:'ilmuwan',prop:'plumb',event:'Memeriksa bandul lalu tersentak',contact:'gagang'},
 {from:8.05,to:10.47,actor:'ilmuwan',prop:'rail',event:'Menurunkan lengan sampai tepat',contact:'gagang'},
 {from:25.05,to:27.25,actor:'ilmuwan',prop:'rail',event:'Mengulangi pengukuran',contact:'gagang'},
 {from:28.99,to:30.57,actor:'murid',prop:'wheel',event:'Memutar bola peraga',contact:'engkol'},
 {from:58.76,to:61.15,actor:'ilmuwan',prop:'rail',event:'Menunjukkan kembali selisih arah',contact:'gagang'}],
 analogy:{from:8.1,to:10.5,actors:['ilmuwan'],objects:['rail','pointer'],contacts:['gagang'],activity:'Membidik dataran dari teras dengan dua kemiringan',fixed:'Panjang lengan dari sumbu ke garis bidik',changed:'Kemiringan lengan',outcome:'Ujung bidikan turun',returnAt:60.4,returnTo:'rail',consequence:'Sudut turun ditemukan kembali pada segitiga model.'}
}
export const cameraObstacles=[{name:'Nandana',center:[-1,6,-17],size:[9,12,9],margin:.2,targetWindows:[[0,14],[28,61]]},{name:'Kios',center:[-5.23,1.78,-8],size:[4,3.56,2.44],margin:.14},{name:'Globe',center:[GX,GY,GZ],size:[3.4,3.55,3.1],margin:.15},{name:'Tripod',center:[sx,1.2,sz],size:[.84,2.48,.83],margin:.1}]
const keys=[],beats=[]
function K(t,x,y,z,r,az=0,h=0,l=0){keys.push([t,x,y,z,r,az,h,l])}
function B(line,action,reaction,camera){beats.push({at:keys.at(-1)[0],line,action,reaction,camera})}
K(0,-1.91,2.12,.09,7.78,.16,1.11,-.031)
B('Puncak gunung','Ilmuwan bergegas ke alat','Melirik engsel dan meraih tuas','Turun dari lereng')
K(1.38,-.69,2.26,.43,5.48,.22,.37)
K(2.54,-.4,2.43,.53,5.28,.32,.18,.023)
K(3.6,-.34,2.48,.52,5.11,.15,.25)
B('Mendatar','Meluruskan lengan','Bandul tetap menggantung','Ikuti arah lengan')
K(4.63,-.39,2.58,.58,4.96,.04,.07)
K(5.68,-.59,2.77,.45,4.41,.34,.04,-.024)
K(6.25,-.88,2.89,.4,5.17,.31,.17)
B('Kok langit','Tubuh tertarik mundur','Mata membesar ke langit','Lihat wajah dan lubang')
K(7.21,-1.06,3.14,.47,5.83,.29,-.77,.039)
K(8.04,-.52,2.55,.47,5.74,.37,.06)
B('Turunkan','Putar tuas','Alat turun ke arah dataran','Sejajarkan kamera dengan skala')
K(9.43,-.39,2.56,.55,5.98,.17,.18)
K(10.43,-.55,2.54,.47,6.15,.18,.29)
K(11.25,-.02,2.45,.71,3.54,.05,.19)
B('Setengah derajat','Jari mengikuti skala','Beda garis tampak','Dorong ke piringan')
K(12.68,.19,2.48,.74,2.34,0,.07)
K(13.73,.19,2.48,.74,2.17,0,0)
K(14.49,-.52,2.39,.38,6.74,-.1,.64)
B('Seribu tahun','Pembawa air melintas antara pengukuran dan pasar','Ilmuwan mengangkat patok ukur','Lewati teras')
K(15.28,-2.38,2.07,-.13,6.8,.17,1.06,-.022)
K(15.93,-3.19,2.12,-1.31,8.8,.25,1.34,-.036)
K(16.81,-3.03,2.09,-.72,8.02,.26,1.04)
K(18.17,-2.58,2.16,.04,7.14,.13,.57,.026)
K(19.71,-2.69,2.79,.24,3.83,.21,.16)
B('Al-Biruni','Ilmuwan menunjuk ke dataran','Terlihat jarak dari benteng ke patok','Tarik jauh membuka tampak menara')
K(20.34,-2.54,2.45,.12,5.58,.12,.57)
K(21.47,-.81,5.16,-12.9,28.62,-.24,5.45,-.025)
K(22.21,-.6,4.92,-11.45,26.36,-.27,6.02)
K(22.85,-2.11,2.13,-.52,9.63,-.46,3.1,-.04)
K(23.46,2.45,2.72,1.32,5.82,-1.665,1.09,-.018)
K(23.99,2.82,2.62,1.42,5.71,-1.688,.99,0)
K(24.53,.22,2.27,.65,6.43,-.81,1.64,.048)
K(25.19,-.47,2.43,.43,5.78,.18,.62)
B('Sudut turun','Bandingkan arah dari patok','Ilmuwan menyelaraskan kembali alat','Menyapu di depan teras')
K(25.59,-.45,2.46,.43,5.32,.47,.15)
K(27.23,-.33,2.43,.62,5.37,.089,.13)
K(28.29,1.34,2.15,-1.1,7.77,-.17,.74,-.037)
B('Bumi dari samping','Murid menggerakkan peraga','Bola berputar','Ikuti arah bidik sampai roda')
K(29.24,2.65,2.25,GZ,6.52,-.23,.78)
K(30.28,3.14,2.29,GZ,7.27,-.095,.58,.022)
K(31.23,4.29,2.52,GZ,7.61,.04,.13)
B('Ikuti garis','Mistar menyentuh puncak model','Titik singgung bersinar','Dekati puncak')
K(32.8,5.07,3.37,GZ,4.93,.1,.2)
K(34.5,5.29,3.49,GZ,4.45,.014,.16)
B('Ke pusat','Garis kedua ditarik','Berhenti di pusat','Turun mengikuti titik')
K(36.77,5.08,2.97,GZ,5.59,-.062,.08)
K(37.73,4.91,2.55,GZ,5.45,-.14,-.36)
B('Sambungkan','Pusat menuju puncak','Segitiga tertutup','Kembali ke puncak')
K(39.85,4.87,3.13,GZ,6.39,-.035,.3)
K(41.28,4.66,2.54,GZ,6.99,.074,.08)
B('Sudut di pusat','Sorot sudut pusat','Bandingkan dengan puncak','Dorong lalu angkat')
K(42.95,4.83,2.57,GZ,4.76,.13,-.24)
K(44.67,5.06,3.11,GZ,5.48,0,0)
K(46.77,5.02,3.18,GZ,5.98,-.034,.25)
B('Jari-jari','Rentangkan ruas pita','Panjang kedua memuat tinggi tambahan','Lebarkan bingkai lalu dekati gunung')
K(48.51,4.65,2.65,GZ,6.94,.02,.12)
K(50.82,4.99,2.94,GZ,5.94,.043,-.16)
K(52.64,4.78,3.35,GZ,5.04,-.055,.05)
K(53.95,4.86,3.25,GZ,5.53,-.071,.17)
B('Begitulah caranya','Tangan murid beralih ke ilmuwan','Keduanya membandingkan hasil','Mundur sepanjang garis semula')
K(55.53,3.42,2.16,-1.14,9.22,.05,1.17)
K(56.76,1.73,2.04,.02,12.12,.19,2.03,.025)
K(58.49,-.22,2.39,.37,6.89,.37,.64)
B('Setengah derajat','Putar kembali bidikan','Ilmuwan tersenyum','Tutup pada wajah dan skala')
K(59.83,-.32,2.41,.57,5.56,.18,.07)
K(60.7,-.49,2.54,.55,5.25,.21,.01)
K(duration,-.58,2.61,.47,4.96,.32,.13)
export const shots=beats.map((b,i)=>({...b,short:keys.filter(k=>k[0]>=b.at&&k[0]<=(beats[i+1]?.at??duration))}))
export const indexAt=t=>shots.findLastIndex(b=>b.at<=t)
const hold=(t,a,b,c,d)=>ease(a,b,t)-ease(c,d,t)
const gasp=gesture(5.89,{hold:23}),joy=gesture(9.65,{hold:18}),wave=gesture(18.23,{hold:43}),end=gesture(60.02,{hold:35})
let view
export function build(wide){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(54,9/16,.022,245)
 set(room,cast)
 const crowd=neighbours(cast),a=dress(cast,0,0x007378,0xffe7be),b=dress(cast,1,0xb63b20,0xecad37),dial=instrument(cast),globe=model(cast),path=cameraPath(shots,false)
 const staff=group(cast,-3.57,0,.37)
 cyl(staff,wood,0,1.5,0,.043,3);for(let i=0;i<21;i++)cyl(staff,i%5?0xe1c07c:0xae3321,0,.21+i*.129,0,.046,i%5?.021:.066)
 ball(staff,gilt,0,3,0,.073)
 const anchors=[]
 function reach(actor,index,node,weight,rest,label){
  return ({body})=>{
   const goal=world(node),local=body.worldToLocal(goal.clone())
   if(weight>.999999)anchors.push([actor.palms[index],goal,label])
   const guide=label==='gagang'?body.worldToLocal(goal.clone().add(V(-.51,-.54,.16))):null
   return [...V(...rest).lerp(local,weight).toArray(),'grip',0,0,0,guide,weight]
  }
 }
 function pose(t,i){
  path(camera,t,i);camera.focus=Math.hypot(camera.position.x<0?camera.position.x*.22:0,camera.position.z-.31)
  if(t>=20.68&&t<=24.61)camera.focus+=12*hold(t,20.68,21.49,24.01,24.61)
  anchors.length=0;crowd(t)
  const H=(...args)=>hold(t,...args),E=(p,q)=>ease(p,q,t),peek=H(4.61,5.53,5.98,6.3)+H(8.04,8.52,9.7,10.21)+H(24.46,25.12,26.97,27.57)+H(58.67,59.44,59.93,60.38)
  const alarm=gasp(t),j=joy(t),w=wave(t),happy=end(t),point=H(10.64,11.19,13.73,14.41)+H(54.66,55.36,57.39,58.07)
  const drop=E(8.22,9.64)-E(22.63,23.42)+E(25.5,26.96)-E(55.65,57.18)+E(59.07,60.15)
  dial.rail.rotation.z=.239*(1-E(1.68,3.59))-.126*drop
  dial.plumb.rotation.z=.093*Math.sin(8*t)*(.25+H(1.6,2.1,3.34,4.66)+H(5.5,6.02,6.33,7.74)+H(8.2,8.72,9.22,10.55))
  dial.ray.visible=t>3.3&&t<10.72||t>23.15&&t<28.12||t>59
  dial.ray.scale.x=.01+.99*(H(3.34,4.04,10.19,10.7)+H(23.15,23.82,27.26,28.12)+E(59,59.87))
  const approach=E(0,1.41),move=H(14.43,15.86,23.22,24.47)
  const grip=H(1.19,1.74,13.96,14.42)+H(24.23,24.91,27.64,28.17)+E(58,58.72)
  staff.rotation.z=-.055+.148*H(16.5,18.02,20.26,21.4)
  const holdStaff=H(15.9,16.52,22.71,23.22)
  const staffGrip=world(staff,0,1.69,0)
  const tilt=.106*Math.sin(3.69*t)+.13*point
  const state=t<1.4?'smirk':t<3.12?'doubt':t<4.61?'grin':t<6?'doubt':t<7.56?'shock':t<9.72?'doubt':t<10.79?'grin':t<13.91?'talk':t<16.81?'smirk':t<18.56?'doubt':t<20.81?'grin':t<24.6?'talk':t<26.52?'doubt':t<28?'grin':t<54?'smirk':t<58.73?'talk':t<60.13?'doubt':'grin'
  // A double take, then a two-beat fist pump. The gripping hand stays on the pivot.
  const pulse=(start,length)=>Math.sin(pi*Math.min(1,Math.max(0,(t-start)/length)))**2
  const hop=(start,length)=>{const u=Math.max(0,Math.min(1,(t-start)/length));return 4*u*(1-u)}
  const jump=.197*hop(6.036,.36)+.145*hop(10.17,.32)
  const bob=pulse(6.19,.32)-.43*pulse(6.51,.23)
  const check=pulse(6.42,.49),second=pulse(6.91,.54)
  const cheer=H(9.71,9.99,10.48,10.79),pump=pulse(9.77,.36)+pulse(10.13,.47)
  const left=[-.69-.28*alarm.hand-.21*w.hand-.19*cheer,1.45+1.36*alarm.hand+1.15*w.hand+1.29*happy.hand+.13*Math.cos(t*5)+.84*cheer+.69*pump,.33]
  const x=-1.449-1.3*(1-approach)-1.173*move-.065*peek-.15*alarm.body
  const depart=H(14.12,14.62,15.69,16.23),back=H(22.93,23.4,24.26,24.83)
  a(t,x,-.001-.091*peek+.095*move,state,{jump,hatOffset:[-.05*bob,.047*bob,0,.26*bob+.103*pump],run:.48*H(0,.07,1.17,1.41)+.51*(H(14.43,14.63,15.66,15.86)+H(23.22,23.42,24.27,24.47)),yaw:.39+.58*peek+.71*(1-approach)-.3*w.body-1.67*depart+.94*back-.39*move,stance:.09,
   lean:-.136*peek+.146*alarm.body-.058*Math.cos(t*3.45)+.079*j.body+.088*happy.body,pitch:.071+.095*peek-.12*alarm.body,
   turn:.14+.21*peek-.13*alarm.head-.57*j.head-.58*w.head-.75*happy.head+.52*check-.27*second+.12*Math.sin(t*2.69),
   look:.69-1.45*alarm.eyes-1.31*j.eyes-1.4*w.eyes-1.39*happy.eyes+.19*Math.cos(3.1*t+.35),lookY:.46-.48*peek-1.45*alarm.eyes-.96*w.eyes-.89*happy.eyes,
   nod:.13-.19*peek-.26*alarm.head-.22*w.head+.09*Math.cos(4.31*t)+.25*check-.19*second,tilt:tilt-.17*alarm.head+.22*bob+.15*pump,hop:alarm.hat*2+j.hat+happy.hat,flush:.34*alarm.body,
   L:({body})=>{if(holdStaff===1)anchors.push([a.palms[0],staffGrip,'tongkat']);return [...V(...left).lerp(body.worldToLocal(staffGrip.clone()),holdStaff).toArray(),happy.hand>.61?'point':'grip']},
   R:reach(a,1,dial.grip,grip,[.65+.39*point+.26*w.hand,1.54+.25*Math.sin(t*3)+1.3*point+1.07*w.hand,.45],'gagang')})
  const crank=H(28.35,29.06,31,31.5)+H(53.29,53.97,55.47,55.83)
  const rot=E(29.12,31.41)+E(53.96,55.38)
  globe.wheel.rotation.z=rot*2*pi
  globe.earth.rotation.set(-.28,-1.31-rot*1.75-.12*Math.sin(t*.4),.28)
  const up=H(30.18,30.64,31.4,32.2)+H(39.83,40.62,42.22,43.1)+H(55.15,55.63,57.68,58.38)
  const turn=H(27.73,28.54,30.01,30.58)+H(53.13,53.89,55,55.59)
  const wobble=pulse(29.48,.36)-.68*pulse(29.84,.33)+.33*pulse(30.17,.29)
  const travel=H(27.53,28.85,55.82,57.2),toward=H(27.28,27.72,28.59,29.05),returning=H(55.56,55.99,56.95,57.46)
  b(t,1.11+.55*travel+.091*turn,GZ-.66+.41*travel,t<29.56?'doubt':t<30.28?'shock':up>.4?'grin':Math.sin(3*t)>.25?'talk':'smirk',{
   run:.42*(H(27.53,27.75,28.65,28.85)+H(55.82,56.04,57,57.2)),yaw:.63*turn-.49+.22*Math.sin(t*1.44)+1.08*toward-.92*returning,look:turn*1.6-.75,lookY:.44-.89*up,turn:.44*turn+.2*Math.sin(t*2.9),tilt:.17*Math.cos(t*3.64)+.32*wobble,hatOffset:[0,0,0,-.22*wobble],lean:-.121*crank+.089*Math.sin(t*3)+.091*wobble,pitch:.162*crank+.047,nod:.19*crank-.32*up+.064*Math.sin(t*4),
   R:reach(b,1,globe.handle,crank,[.58+.31*up,1.69+1.17*up+.12*Math.cos(t*2.6),.42],'engkol'),
   L:[-.64-.38*up,1.48+.37*Math.sin(t*3.9)+1.22*up,.31,up>.5?'point':'grip']})
  view={camera,dial,globe}
 }
 const checkTraffic=traffic(a,b,crowd,camera,staff,dial,globe)
 function contacts(report,t){
  checkTraffic(report,t)
  for(const [p,goal,k] of anchors)report('hand',k,.002-world(p).distanceTo(goal))
  for(const [name,actor]of [['ilmuwan',a],['murid',b]]){
   const head=world(actor.head)
   report('kamera',name,head.distanceTo(camera.position)-.71)
   report(name,'bola bumi',head.distanceTo(world(globe.base))-R-.55)
   report(name,'tiang',head.distanceTo(world(staff,0,2.82,0))-.609)
   for(let d of [-1,1])report(name,'lubang '+d,head.distanceTo(world(dial.rail,.828*d,.23,0))-.63)
  }
  report('lensa','lantai',camera.position.y-.21)
  report('tripod','pengamat',Math.hypot(a.root.position.x-sx,a.root.position.z-sz)-1.14)
  report('murid','engkol',Math.hypot(b.root.position.x-GX+1.937,b.root.position.z-GZ)-.728)
 }
 function compare(){
  const tip=dial.pointer.position,ang=dial.rail.rotation.z
  return {fixed:[tip.length(),world(dial.pointer).distanceTo(world(dial.rail))],changed:[0,ang],outcome:[sy+tip.y,world(dial.pointer).y]}
 }
 return {room,cast,camera,pose,contacts,compare,staff,crowd,subjects:{ilmuwan:a,murid:b,...dial,...globe}}
}
// Markup follows real world points through the same moving camera as the actors.
export function overlay(g,t,{W,H}){
 const {globe,camera,dial}=view,{base,theta,top}=globe
 const sun='#ffda43',ice='#50f8ff',rim='#121c30',cream='#fff7e6',orange='#ff7044'
 const project=v=>{const q=v.clone().project(camera);return [(1+q.x)*W/2,(1-q.y)*H/2]}
 const F=(a,b)=>ease(a,b,t),gate=(...r)=>hold(t,...r)
 function path(pts,col,w=9,dash=[]){
  g.save();g.lineJoin=g.lineCap='round';g.setLineDash(dash)
  g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))
  g.strokeStyle=rim;g.lineWidth=w+7;g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke();g.restore()
 }
 const mix2=(p,q,f)=>p.map((v,i)=>mix(v,q[i],f))
 function dot([x,y],col,r=14){g.fillStyle=col;g.strokeStyle=rim;g.lineWidth=6;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill();g.stroke()}
 function trace(p,q,f,c,w){if(f<=0)return;let u=mix2(p,q,f);path([p,u],c,w);dot(u,c)}
 function badge([x,y],str,col=cream,size=40){
  g.save();g.font='bold '+size+'px "DejaVu Sans"';g.textAlign='center';g.textBaseline='middle'
  const w=g.measureText(str).width+40;x=Math.min(W-w/2-23,Math.max(w/2+23,x))
  g.fillStyle='#0d2036eb';g.beginPath();g.roundRect(x-w/2,y-size*.8,w,size*1.63,16);g.fill()
  g.fillStyle=col;g.fillText(str,x,y+1);g.restore()
 }
 function arc(o,a,b,r,c){
  const A=Math.atan2(a[1]-o[1],a[0]-o[0]),B=Math.atan2(b[1]-o[1],b[0]-o[0]),d=Math.atan2(Math.sin(B-A),Math.cos(B-A))
  path(Array.from({length:25},(_,j)=>[o[0]+r*Math.cos(A+d*j/24),o[1]+r*Math.sin(A+d*j/24)]),c,9)
 }
 g.save()
 const close=gate(10.75,11.43,13.8,14.22),show=gate(24.86,25.37,27.61,28.12)+gate(58.74,59.41,61.28,61.36)
 if(close+show>0){
  g.globalAlpha=close+show
  let p=project(world(dial.rail)),h=project(world(dial.rail.parent,1.3,0,.095)),q=project(world(dial.rail,1.3,0,0))
  path([p,h],cream,6,[16,15]);path([p,q],sun,7);arc(p,h,q,180,sun)
  badge([W*.5,426],'≈ 0,5°',sun,72);badge([W*.5,536],'Sudut diperbesar',cream,32)
 }
 if(t>=20.79&&t<23.58){g.globalAlpha=gate(20.79,21.1,22.35,22.76);badge([540,237],'Benteng Nandana',cream,49)}
 if(t>=30.15&&t<=54.92){
  g.globalAlpha=gate(30.15,30.91,54.2,54.92)
  const loc=(x,y)=>project(world(base,x,y,0))
  const O=loc(0,0),M=loc(0,top.y),T=loc(R*Math.sin(theta),R*Math.cos(theta)),D=loc(0,R),L=loc(1.13,top.y)
  badge([540,305],'Ilustrasi • skala diperbesar',cream,35)
  if(t>=40.19){
   g.save();g.globalAlpha*=F(40.19,40.68)*.38;g.fillStyle='#032849'
   g.beginPath();g.moveTo(...M);g.lineTo(...T);g.lineTo(...O);g.closePath();g.fill();g.restore()
  }
  dot(M,sun,15);path([M,L],cream,5,[12,13])
  trace(M,T,F(31.26,33.9),sun,14)
  trace(T,O,F(35.54,37.29),ice,15+7*gate(47,47.8,50.8,51.2))
  trace(O,M,F(37.93,40.2),cream,13)
  if(t>=40.19){
   let a=mix2(T,M,.139),b=mix2(T,O,.105)
   path([a,[a[0]+b[0]-T[0],a[1]+b[1]-T[1]],b],orange,9)
   dot(M,sun);dot(O,ice)
  }
  if(t>42.09){
   arc(O,M,T,88+12*Math.sin(6*t),sun)
   if(t>43.48)arc(M,L,T,91+12*Math.sin(6*t),sun)
  }
  if(t>43.56&&t<46.97)badge([540,1310],'Sudut sama',sun,42)
  if(t>47.12){
   const u=mix2(O,T,.51)
   badge([u[0]+68,u[1]+34],'R',ice,50)
   if(t>51.31){
    trace(O,D,F(51.31,52.26),ice,11)
    badge([O[0]-54,(O[1]+D[1])/2],'R',ice,46)
    if(t>52.31){trace(D,M,F(52.31,53.27),orange,13);badge([D[0]-101,(D[1]+M[1])/2],'tinggi',orange,34)}
   }
  }
 }
 g.restore()
}
