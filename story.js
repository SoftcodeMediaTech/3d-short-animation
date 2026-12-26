import {T,V,group,box,cyl,ball,rod,ring,pi,mesh,basic,art,shadow,flat,ease,mix,bump,clip,line,gold} from './king/studio.js'
import {person} from './studio/actors.js'
import {steam} from './studio/reactions.js'
import {gesture,cameraPath} from './studio/direction.js'
import {coupe,office,coach} from './props.js'
import {village,label,road,bearing} from './village.js'
import {lumber,enamel} from './outside.js'
import {carAt,busAt,cross,ballX,kidX,shots,indexAt,slot} from './route.js'
export * from './timing.js'
export {shots,indexAt,captionY} from './route.js'
export {preload} from './outside.js'
export const parkAssets=true,staticSun=true
export const visualPlan={
locations:[
 {name:'Survey site',at:.48,detail:'Striped marker pegs and a hand mallet in the village square'},
 {name:'Town clerk',at:12.33,detail:'The survey print, pencil cups and a timber trestle at the open counter'},
 {name:'Street',at:19.41,detail:'Blacktop, striped crossing, barriers and school gates'},
 {name:'Queue',at:25.85,detail:'Drivers carry their fare slips to town hall'},
 {name:'School',at:39.23,detail:'Painted fence, basketball and children after class'},
 {name:'Crossing',at:43.6,detail:'Brake dive and a ball still in motion at the bumper'},
 {name:'Market approach',at:58.94,detail:'The second map on the dashboard and the stopped coach behind'}],
actions:[
 {from:.13,to:1.04,event:'Yank up the marker',actor:'engineer',prop:'peg',contact:'pull'},
 {from:2.38,to:3.85,event:'Hammer the pegs',actor:'engineer',prop:'hammer',contact:'mallet'},
 {from:11.34,to:12.33,event:'Slap down a ruler',actor:'mayor',prop:'ruler',contact:'rule'},
 {from:27.58,to:29.45,event:'Wave the complaint',actor:'driver',prop:'ticket',contact:'paper'},
 {from:32.21,to:33.22,event:'Accelerate and turn',actor:'mayor',prop:'wheel',contact:'rim'},
 {from:59.65,to:60.79,event:'Slide the ruler away',actor:'mayor',prop:'measure',contact:'slide'}],
analogy:{from:41.22,to:42.95,activity:'Watch the coasting basketball continue past the braking motorist',fixed:'Same car and crossing',changed:'Brake applied while turning, ahead of the boy',outcome:'The car is stationary while the ball keeps going',objects:['wheel','ball'],actors:['mayor'],contacts:['rim'],returnAt:59.14,returnTo:'map',consequence:'Make the market approach bend too'}
}
export const cameraObstacles=[
 ['hall',[0,4,-9.1],[16.9,8,6.2]],['school',[18.8,4,54],[6.2,8,16.9]],['counter',[0,.88,-2.32],[3.69,1.76,1.42]],['market',[0,2.28,76],[26.5,4.56,4]],['school fence',[6.55,.86,60.4],[.3,1.72,6.5]]
].map(([name,center,size])=>({name,center,size,margin:.08}))
export const reviewTimes=[0,1.68,2.63,3.1,4.68,4.99,5.71,6.46,7.85,9.51,10.51,12.83,13.96,15.21,16.41,17.59,18.34,19.87,20.69,21.64,22.68,23.5,24.4,26.63,27.23,29.73,30.17,30.58,30.95,31.76,33.61,34.66,35.66,36.91,37.67,38.43,39.91,40.83,41.77,42.48,43.58,44.32,45.36,49.53,50.56,51.63,53.47,54.99,56.36,57.68,61.58,62.72,63.89]
const world=(node,x=0,y=0,z=0)=>node.localToWorld(V(x,y,z))
const hand=(p,d)=>p.body.children.filter(o=>o.name==='hand')[d]
const grip=(node,x=0,y=0,z=0,weight=1,d=1)=>({body})=>V(.54*d,1.87,.41).lerp(body.worldToLocal(world(node,x,y,z)),weight).toArray()
// Bring the writing arm around the exposed edge of the plan.
function overEdge(map,point,x,y,z,u){
 return ({body})=>{
  const a=V(.354*1.21,2.41,.11),b=body.worldToLocal(world(point,x,y,z))
  const at=(x,y,z)=>body.worldToLocal(world(map,x,y,z))
  const arm=[a,at(1.65,.28,-.37),at(1.64,.13,.19),b]
  const pts=[...Array(10)].map((_,k)=>{
   const i=k<4?0:k<6?1:2
   const v=i===0?(k+1)/4:i===1?(k-3)/2:(k-5)/4
   return arm[i].clone().lerp(arm[i+1],v)
  })
  const idle=V(.63,2,.49)
  pts.forEach((q,k)=>q.lerp(a.clone().lerp(idle,(k+1)/10),1-u))
  return [...pts[9].toArray(),'relax',0,0,0,null,0,pts]
 }
}
const alert=gesture(39.74,{hold:68}),scorn=gesture(13.47,{hold:46}),ask=gesture(45.71,{hold:57}),realise=gesture(48.48,{hold:61})
const tints=[0x125892,0xe56330,0x13887d,0x7d4c94,0x43852f,0xf39329,0x992850]
function actor(parent,who,i,color){
 let p=person(parent,who,i,{color})
 if(i===0){
 p.hat.clear()
 const hat=enamel(0xffac11,.51,.11)
 line(ball(p.hat,hat,0,.424,0,.575,.312,.513),.04)
 line(ball(p.hat,hat,0,.399,.126,.66,.059,.585),.042)
 box(p.hat,hat,0,.643,.025,.144,.228,.734,.06)
 box(p.hat,0x1e3d51,0,.538,.494,.365,.148,.043,.017)
 box(p.hat,0xffe7a3,0,.539,.519,.233,.045,.013)
 }
 if(i===1)ring(p.hat,gold,0,.516,0,.5,.024).scale.y=.903
 if(i===2){box(p.hat,0x192633,0,.541,.427,.37,.14,.095,.03);label(p.hat,'BUS',0,.54,.479,.34,.13)}
 return p
}
function work(cast){
 const hammer=group(cast),pegs=[],ties=Array.from({length:4},()=>box(cast,lumber(),0,0,0,1,.089,.071,.021))
 cyl(hammer,lumber(),0,.261,0,.041,.91)
 box(hammer,0x282d3c,0,.741,0,.24,.251,.622,.037)
 for(let d of [-1,1])box(hammer,0xa6b8bd,0,.745,.291*d,.259,.26,.08,.023)
 for(let j=-2;j<=2;j++){
 const p=group(cast)
 box(p,lumber(),0,-.836,0,.138,1.67,.138,.01)
 for(let i=0;i<3;i++)box(p,i%2?0xffefd8:0xe92e1b,0,-.16*i-.079,0,.155,.16,.156)
 pegs.push(p)
 }
 function pose(t){
 const up=slot(t,.42,1.16,1.77,2.31),move=ease(1.12,2.24,t)
 const strike=[2.63,3.13,3.63],q=strike.reduce((a,b)=>a+slot(t,b-.31,b,b+.051,b+.36),0)
 let h=1.67+up*1.226-strike.reduce((a,b)=>a+.078*ease(b-.021,b+.038,t),0)
 pegs.forEach((p,i)=>p.position.set(-4.28+(i-2)*.935,h,1.177+(i%2?-.59:.144)*move))
 ties.forEach((a,i)=>{
   let q=pegs[i].position,r=pegs[i+1].position
   a.position.copy(q).lerp(r,.5);a.position.y-=.556;a.scale.x=q.distanceTo(r)-.096
   a.rotation.y=-Math.atan2(r.z-q.z,r.x-q.x)
  })
  let hit=pegs[2].position
 const stow=ease(3.84,4.32,t),angle=.09+1.48*q+.25*up
 hammer.rotation.x=mix(angle,pi/2,stow)
 hammer.position.set(mix(-3.43,-3.42,q),2.12+.34*up+.42*Math.sin(pi*q),.535)
 hammer.position.lerp(V(hit.x,h+.332,hit.z-.745),q).lerp(V(-3.89,.331,.41),stow)
 return {up,q}
 }
 return {pose,pegs,hammer}
}
function play(cast){
 const orange=enamel(0xff6512,.62,.034),orb=group(cast)
 ball(orb,orange,0,0,0,.326)
 for(let a of [0,pi/2])ring(orb,0x392734,0,0,0,.325,.012).rotation.x=a
 ring(orb,0x392734,0,0,0,.325,.012).rotation.set(0,pi/2,0)
 let shade=shadow(cast,0,0,1.04,.67)
 const bounces=[37.09,38.4,39.63,40.76,41.79,42.74,43.6,44.36,45.02,45.59,46.08,46.51,46.84]
 function animate(t){
 let x=ballX(t),h=0
 for(let i=1;i<bounces.length;i++){
 const a=bounces[i-1],b=bounces[i]
 if(t>=a&&t<=b)h=(i===1?4.1:4.81)*(b-t)*(t-a)
 }
 orb.position.set(x,h+.34,cross);orb.rotation.z=-x*3.02
 shade.position.set(x,.024,cross);shade.scale.setScalar(1-.27*h)
 }
 return {animate,orb}
}
export function build(wide){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(52,9/16,.045,360)
 const track=cameraPath(shots,wide)
 const car=coupe(cast),bus=coach(cast),off=office(cast),site=work(cast),game=play(cast)
 const eng=actor(cast,'worker',0,0xff8219),boss=actor(cast,'foreman',1,0x194572),driver=actor(cast,'worker',2,0x135b96),boy=actor(cast,'guest',3,0xf03521)
 const puff=steam(driver.head,28.56),queue=Array.from({length:7},(_,i)=>actor(cast,i%3?'guest':'worker',i+4,tints[(i+1)%7]))
 const locals=Array.from({length:6},(_,i)=>actor(cast,'guest',i+12,tints[i]))
 const ticket=group(hand(driver,1),0,0,0)
 box(ticket,0xfff7da,0,.205,0,.451,.63,.032,.013)
 label(ticket,'BUS',0,.383,.019,.39,.154,'#146b86')
 for(let i=0;i<4;i++)box(ticket,0x234663,0,.224-i*.058,.018,.316,.02,.012)
 const mirror=group(car.shell,-1.616,2.07,.74)
 rod(car.shell,0x363945,V(-1.54,1.645,.815),mirror.position,.04)
 ball(mirror,0x153856,0,0,0,.246,.149,.092);ball(mirror,0xb3d9e4,0,0,-.044,.215,.121,.064)
 const ants=Array.from({length:4},()=>{
 let a=group(off.sheet)
 for(let j=-1;j<=1;j++)ball(a,0x251724,j*.063,0,.04,j===-1?.051:.036)
 for(let j=-1;j<=1;j++)for(let d of [-1,1])rod(a,0x291c23,V(0,0,.048),V(j*.065,.089*d,0),.009)
 return a})
 const {wheel,base,shell,map}=car
 village(room,cast)
 cast.traverse(o=>{if(o.isMesh&&!o.material.transparent&&o.material.side!==T.BackSide&&o.geometry.type!=='PlaneGeometry')o.castShadow=true})
 function pose(t,i=indexAt(t)){
 const S=Math.sin,C=Math.cos,w=slot.bind(null,t),e=(a,b)=>ease(a,b,t),b=(a,d)=>bump(t,a,d)
 const [x,z,yaw]=carAt(t),[bx,bz,by]=busAt(t)
 const a=alert(t),r=realise(t),j=ask(t),s=scorn(t)
 const bank=(bearing(z+1.84)-bearing(z-1.84))*.59
 const brake=w(40.63,41.28,42.28,42.68),lurch=.16*b(42.28,.42)+.215*brake
 base.position.set(x,0,z);base.rotation.y=yaw
 shell.rotation.set(.031*brake-.013*b(42.32,.4),0,-bank*.058)
 const steer=.258*w(40.86,41.61,41.86,42.49)+bank*1.64+.34*w(32,32.68,33.09,33.53)
 wheel.rotation.z=-steer
 car.roll(z-3,bank);car.fold(t)
 bus.p.position.set(bx,0,bz);bus.p.rotation.y=by;bus.roll(bz-9+10*e(47.36,50.83),(bearing(bz+2)-bearing(bz-2))*.51)
 game.animate(t)
 const {q,up}=site.pose(t),slap=w(11.27,11.87,11.92,12.19)
 const ruler=off.ruler
 ruler.position.set(.083+.28*slap,2.115+.872*slap,-.04-.11*slap)
 ruler.rotation.set(-1.27+.9*slap,0,.33*slap,'ZXY')
 ants.forEach((o,k)=>{o.position.set(-1.54-k*.236+3.8*e(12.91,16.63),.388+.036*S(t*32+k),.009);o.scale.setScalar(w(12.95+k*.14,13.34+k*.17,15.74+k*.15,16.23+k*.14))})
 const seat=e(30.39,30.95),ride=e(31,31.3),drive=e(30.98,31.28)
 const stroll=w(4.21,4.49,6.34,6.71),exit=w(27.52,27.84,30.12,30.36)
 for(let d of [-1,1]){
 const m=d===1,p=m?boss:eng,dx=d*(.82+1.969*w(27.47,28.59,30.25,30.94))
 let px=dx,pz=-3.39+6.39*e(28.48,30.19),Y=1.943*b(30.21,.835)
 if(!m){px-=3.46*(1-e(5.03,6.69));pz+=3.53*(1-e(4.21,5.22))}
 const run=exit+(m?0:stroll)
 let state=m?'doubt':'smirk',o={run,stance:.041,y:Y,seated:t>=30.51,seatMix:seat}
 if(t<27.61){
 if(!m){
 const show=w(15.84,16.33,17.48,18.17)
 state=t<.37?'doubt':t<.84?'rage':t<1.89?'grin':t<2.53?'smirk':t<3.84?(q>.64?'rage':'grin'):t<5.11?'laugh':t<13.7?'smirk':t<15.64?'doubt':t<16.28?'shock':t<17.53?'smirk':t<19?'talk':'doubt'
 Object.assign(o,{look:-.66*up+.77*e(6.23,7),lean:.133*up-.124*q+.045*S(t*6),pitch:.24*w(0,.2,.52,1.13)+.218*q-.081*up,nod:.313*(1-e(3.54,4.06))-.234*up+.14*b(16.21,.47),hop:.1*q,turn:.31*e(5.7,6.52)+.116*S(12*t)*show,yaw:2.92*w(4.04,4.59,4.91,5.74)+1.41*w(5.11,5.62,6.05,6.73)})
 if(t<=4.32){
 o.L=grip(site.pegs[2],-.057,-.128,0,1-e(2.24,2.49),-1)
 o.R=grip(site.hammer,0,0,0,1-e(3.78,3.97))
 }else if(t>=6.52){
 o.L=[-.57,1.81+.23*show,.29+.19*show]
 o.R=[.521-.126*show,2.09+.431*show,.464+.239*show,show>.3?'point':'relax',.69*show]
 }
 }else{
 state=t<11.62?'smirk':t<12.67?'rage':t<13.45?'doubt':t<14.88?'talk':t<15.69?'laugh':t<21?'doubt':'shock'
 Object.assign(o,{lean:.149*slap-.123*s.body+.037*C(3*t),pitch:.225*b(12,.56),turn:-.37*s.head+.156*slap+.51*e(20.56,21.84),look:-s.eyes+.82*e(20.54,20.91),nod:.276*w(11,11.58,13.04,13.6)+.27*b(15,.55),hop:.149*b(12.16,.47),
 R:grip(ruler,.933,0,.037,1-e(12.43,13.01)),L:[-.564-.177*s.hand,2.07+.394*s.hand,.49+.087*s.hand,s.hand>.6?'point':'relax',-.6]})
 }
 }else{
 o.yaw=d*1.45*w(27.56,27.89,28.21,28.78)-d*.92*w(30,30.27,30.52,30.96)
 state=t<29?'shock':'grin'
 }
 if(t>30.23){
 o.yaw*=1-seat
 o.lean=(m?1:-1)*.104*b(30.22,.8)-bank*.284+.043*S(4*t)+.134*r.body*(m?1:-1)
 o.pitch=lurch-.094*a.body+.069*S(t*5)*drive+.16*e(57.55,58.61)
 o.turn=m?-.284*w(31,31.68,32.37,32.92)+.52*a.head-.54*j.head-1.41*r.head+.139*C(4*t):.343*w(31,31.67,32.64,33.21)+.42*a.head+.55*j.head-.656*r.head
 o.look=m?a.eyes-.93*j.eyes-r.eyes:j.eyes+a.eyes
 o.nod=.15*C(t*4.1)+.135*brake+.243*e(57.5,58.5)-.24*e(62.57,63.44)
 o.hop=a.hat+.23*b(42.27,.464)
 state=t<32.53?'grin':t<33.3?'doubt':t<34?'shock':t<34.77?'doubt':t<35.52?'shock':t<39.82?'smirk':t<40.74?'shock':t<42.68?'panic':t<45.55?'shock':m?(t<49?'doubt':t<51.06?'shock':t<57?'shy':t<60.06?'doubt':t<62.74?'smirk':'grin'):(t<46.63?'smirk':t<48.4?'talk':t<58.9?'smirk':'grin')
 if(m){
 o.L=grip(wheel,-.432,0,0,drive,-1);o.R=grip(wheel,.432,0,0,drive)
 if(t>57.25){
 o.L=grip(map,.18,.09,-.104,w(57.28,58.28,59.22,59.65),-1)
 o.R=t<=60.91?overEdge(map,car.ruler,.674,0,.014,w(58.86,59.45,60.8,60.91)):overEdge(map,car.pencil,.129,.22,.15,w(60.92,61.08,62.63,63.09))
 }
 }else{
 o.L=grip(mirror,0,0,-.078,drive,-1)
 o.R=[.487+.066*j.hand,1.866+.55*j.hand+.414*a.hand,.441+.225*j.hand,j.hand>.49?'point':'relax',.81]
 mirror.rotation.z=.32*j.hand
 }
 }
 // Keep actors in the same world frame when boarding, independent of render order.
 p.root.rotation.y=yaw*ride
 p(t,px+x+d*.82*(Math.cos(yaw)-1)*ride,pz+z-3-d*.82*Math.sin(yaw)*ride,state,o)
 p.ground.visible=t<30.61
 }
 const march=e(20.54,22.86),rant=w(27.51,28.07,29.54,30.28),fume=w(28.45,29.13,30.01,30.61)
 driver(t,5.6-1.167*march+3.18*(1-e(20.52,21.49)),9.21-11.76*march,t<22?'doubt':t<23.2?'rage':t<27.68?'doubt':t<28.66?'talk':t<30.75?'rage':'shock',{
 yaw:-2.98+2.13*e(21.9,22.92)+.58*w(27.54,28.43,29.76,30.64),run:w(20.5,20.74,22.55,22.94),turn:.27*S(t*6)*rant+.56*e(30.17,31.37),look:-rant,flush:.94*fume,lean:.179*S(t*8)*rant,pitch:.18*rant,nod:.149*C(11*t)*rant,hop:.081*fume,
 R:[.52,1.76+.413*rant+.18*S(15*t)*rant,.633,'relax',1.571,.03,.12],L:[-.55-.31*rant,1.66+.569*rant,.39,'point',-.23]})
 puff(t,fume)
 queue.forEach((p,k)=>{
 let u=e(21.05+k*.42,24.05+k*.42)
 const qz=-.354+k*1.83+12.23*(1-u)
 p(t,5.59+.24*S(k*2)+3.23*ease(2.8,8.67,qz),qz,['rage','doubt','shock','talk'][k%4],{scale:.81+.067*(k%3),yaw:-2.91+.68*u,turn:.29*S(3*t+k),lean:.081*S(4*t+k),run:u>0&&u<1?1:0,nod:.175*C(5*t+k),R:[.537,1.802+.32*S(5*t+k),.482]})
 })
 boy(t,kidX(t),cross+.42+.64*e(37.1,38.19),t<39?'grin':t<41.41?'talk':t<44.23?'shock':'shy',{scale:.659,yaw:-1.165+.744*e(41.1,42.27)+1.72*e(44.05,44.66),turn:-.63*w(41.21,42.29,44.19,44.93),run:.93*b(36.96,.34)+w(38.92,39.31,42.29,42.73)+w(44.11,44.49,47.08,47.53),lean:.23*b(42.08,.65),hop:.152*b(42.11,.5),pitch:.11+.213*b(41.3,.41),look:-1})
 locals.forEach((p,k)=>{
 const school=k<2,shop=k>=4,h=.5-.5*C(t*.24+k)
 const X=school?9.38+k*2.1:shop?-3.4+6.6*h:-9.4-1.53*(k-2)
 const Z=school?50.08+.51*S(2*t+k):shop?71.86+(k-4)*1.68:21+14*h
 p(t,X,Z,school&&t>39&&t<45?'shock':k%2?'grin':'smirk',{scale:school?.63:.83,run:school?.23:.5,yaw:school?-.78:shop?Math.tanh(9*S(t*.24+k))*1.4:pi*.5*(1-Math.tanh(8*S(t*.24+k))),turn:.19*S(t*4+k),lean:.047*C(t*3+k),L:[-.62,2.16+.32*C(4*t+k),.411]})
 })
 track(camera,t,i);camera.focus=Math.max(3.65,Math.min(16,Math.abs(camera.position.y-2)*1.31+3.86))
 }
 const subjects={mayor:boss,engineer:eng,driver,peg:site.pegs[2],hammer:site.hammer,ruler:off.ruler,wheel,mirror,ball:game.orb,ticket,map,measure:car.ruler}
 function contacts(report,t){
 const touch=(p,d,key,node,x=0,y=0,z=0)=>report('hand',key,.012-world(hand(p,d)).distanceTo(world(node,x,y,z)))
 if(t<2.24)touch(eng,0,'pull',site.pegs[2],-.057,-.128)
 if(t<3.78)touch(eng,1,'mallet',site.hammer)
 if(t>11&&t<12.41)touch(boss,1,'rule',off.ruler,.933,0,.037)
 if(t>27&&t<30)touch(driver,1,'paper',ticket)
 if(t>31.28&&t<57.25)touch(boss,1,'rim',wheel,.432)
 if(t>31.28)touch(eng,0,'mirror rim',mirror,0,0,-.078)
 if(t>59.48&&t<60.8)touch(boss,1,'slide',car.ruler,.674,0,.014)
 if(t>61.08&&t<62.62)touch(boss,1,'pen',car.pencil,.129,.22,.15)
 let all=[boss,eng,driver,boy,...queue,...locals]
 const faces=all.map(p=>world(p.head))
 for(let i=0;i<all.length;i++){
 report('camera','face '+i,camera.position.distanceTo(faces[i])-.67*all[i].root.scale.x)
 for(let k=i+1;k<all.length;k++)report('head '+i,'head '+k,faces[i].distanceTo(faces[k])-.614*(all[i].root.scale.x+all[k].root.scale.x))
 }
 const face=world(site.hammer,0,.745,.331)
 report('mallet','paving',face.y)
 if(t<3.82){
 const delta=face.sub(world(site.pegs[2]))
 report('mallet','marker',Math.max(Math.abs(delta.x)-.209,Math.abs(delta.z)-.211,delta.y))
 }
 const localEye=base.worldToLocal(camera.position.clone())
 report('lens','car body',Math.max(Math.abs(localEye.z)-3.14,Math.abs(localEye.x)-2.03,localEye.y-1.7)-.09)
 report('camera','street',camera.position.y-.13)
 for(let [n,obj,r] of [['ball',game.orb,.34],['boy',boy.root,.44],['bus',bus.p,4]]){
 const v=base.worldToLocal(world(obj));report('coupe',n,Math.max(Math.abs(v.x)-2,Math.abs(v.z)-3.12)-r)
 }
 report('boy','ball',world(game.orb).distanceTo(world(boy.root,0,1.5,0))-.76)
 for(const d of [-1,1])for(const e of [-1,1]){
 const v=world(base,d*1.912,.63,e*1.91)
 report('tire','edge',3.91-Math.abs(v.x-road(v.z)))
 }
 }
 return {room,cast,pose,camera,subjects,contacts}
}
export const sfxStem={file:'sounds/crossing.flac',seconds:1921/30,gain:1}
