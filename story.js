import {works} from './works.js'
import {bayX,bayZ} from './square.js'
import {carry} from './town.js'
import {survey,vest} from './survey.js'
import {T,V,group,box,cyl,ball,rod,ring,pi,mesh,basic,art,shadow,flat,ease,mix,bump,clip,line,gold} from './king/studio.js'
import {person} from './studio/actors.js'
import {steam} from './studio/reactions.js'
import {gesture,cameraPath} from './studio/direction.js'
import {coupe,office,coach} from './props.js'
import {village,label,road,bearing,markers} from './village.js'
import {lumber,enamel} from './outside.js'
import {carAt,busAt,cross,stop,ballX,kidX,bounces,brakeAt,restAt,shots,indexAt,slot} from './route.js'
export * from './timing.js'
export {shots,indexAt,captionY} from './route.js'
export {preload} from './outside.js'
export const parkAssets=true,staticSun=true
export const visualPlan={
locations:[
 {name:'Survey site',at:.48,detail:'Striped marker pegs and a hand mallet in unpaved open farmland'},
 {name:'Town clerk',at:12.33,detail:'The survey print, pencil cups and a timber trestle at the open counter'},
 {name:'Street',at:19.41,detail:'Blacktop, striped crossing, barriers and school gates'},
 {name:'Queue',at:25.35,detail:'Drivers carry their fare slips to town hall'},
 {name:'Staff parking',at:29.42,detail:'The mayor and engineer walk from the hall to opposite doors of the car'},
 {name:'School',at:39.23,detail:'Painted fence, basketball and children after class'},
 {name:'Crossing',at:43.6,detail:'Brake dive and a ball still in motion at the bumper'},
 {name:'Market approach',at:58.94,detail:'The cabin from the open driver window, then their view of the map'}],
actions:[
 {from:.13,to:1.04,event:'Yank up the marker',actor:'engineer',prop:'peg',contact:'pull'},
 {from:2.38,to:3.85,event:'Hammer the pegs',actor:'engineer',prop:'hammer',contact:'mallet'},
 {from:11.34,to:12.33,event:'Slap down a ruler',actor:'mayor',prop:'ruler',contact:'rule'},
 {from:22.83,to:24.12,event:'Wave the complaint',actor:'driver',prop:'ticket',contact:'paper'},
 {from:32.21,to:33.22,event:'Accelerate and turn',actor:'mayor',prop:'wheel',contact:'rim'},
 {from:57.31,to:58.28,event:'Open the plan',actor:'mayor',prop:'map',contact:'unfold'}],
analogy:{from:41.22,to:42.95,activity:'Watch the coasting basketball continue past the braking motorist',fixed:'Same car and crossing',changed:'Brake applied while turning, ahead of the boy',outcome:'The car is stationary while the ball keeps going',objects:['wheel','ball'],actors:['mayor'],contacts:['rim'],returnAt:59.51,returnTo:'map',consequence:'Make the market approach bend too'}
}
export const cameraObstacles=[
 ['back wall',[0,5,-35.8],[24,10,.4]],['ceiling',[0,9.79,-27.11],[24.92,.52,18.28]],
 ['left facade',[-7.76,3,-18.8],[8.48,6,.51]],['right facade',[7.76,3,-18.8],[8.48,6,.51]],['lintel',[0,8.02,-18.8],[24,4.04,.51]],['school',[20.45,5.2,120],[9.5,10.4,22.4]],['counter',[0,.88,-32.12],[3.69,1.76,1.42]],['market',[0,5.18,1452.6],[28.9,10.36,11.47]],['school fence',[6.55,.86,126.4],[.3,1.72,6.5]]
].map(([name,center,size])=>({name,center,size,margin:.08}))
const passes=[[10.44,10.91,-1],[17.81,18.21,1],[20.98,21.37,-1],[26.09,26.75,1]]
export const crossings=passes.map(([a,b,sign],k)=>['Hall doors '+(k+1),a,b,[0,3,-18.8],[3.36,2.96,.53],sign])
export const flights=passes.map(([from,to])=>({from,to}))
export const reviewTimes=[0,.32,.67,1.29,1.49,1.68,2.05,2.63,3.1,3.61,3.91,4.16,4.44,4.68,4.99,5.55,5.91,6.13,6.46,6.93,7.13,7.35,7.54,7.68,7.85,8.11,8.39,8.68,8.99,9.28,9.72,10.04,10.34,10.51,10.65,10.85,11.08,12.83,13.96,15.21,15.73,16.12,16.41,16.68,16.91,17.15,17.36,17.59,17.76,18.02,18.22,18.34,18.56,18.75,18.92,19.1,19.31,19.62,19.87,20.35,20.65,20.69,20.91,21.23,21.48,21.64,21.84,21.92,22.68,23.5,24.4,24.68,25.35,25.82,26.23,26.53,26.95,27.23,27.54,27.88,28.06,28.39,28.63,28.95,29.28,29.63,29.73,29.91,30.17,30.39,30.58,30.79,30.95,31.76,32.16,32.81,33.61,34.66,35.66,36.91,37.17,37.48,37.81,38.03,38.43,38.85,39.4,39.91,40.18,40.53,40.78,40.95,41.17,41.33,41.52,41.77,41.89,42.02,42.19,42.48,42.87,43.32,43.58,44.32,44.78,45.05,45.36,46.83,47.88,49.53,50.56,51.07,51.63,52.37,53.47,54.26,54.99,55.71,56.36,57.68,58.07,58.43,58.74,58.94,59.14,59.44,59.77,60.32,60.78,61.1,61.58,62.15,62.53,62.72,62.93,63.11,63.25,63.47,63.57,63.74,63.85,63.93,64]
const world=(node,x=0,y=0,z=0)=>node.localToWorld(V(x,y,z))
const hand=(p,d)=>p.body.children.filter(o=>o.name==='hand')[d]
const grip=(node,x=0,y=0,z=0,weight=1,d=1)=>({body})=>V(.54*d,1.87,.41).lerp(body.worldToLocal(world(node,x,y,z)),weight).toArray()
const alert=gesture(40.63,{hold:36}),scorn=gesture(13.47,{hold:46}),ask=gesture(45.71,{hold:57}),realise=gesture(48.48,{hold:61})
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
function play(cast){
 const orange=enamel(0xff6512,.62,.034),orb=group(cast)
 ball(orb,orange,0,0,0,.326)
 for(let a of [0,pi/2])ring(orb,0x392734,0,0,0,.325,.012).rotation.x=a
 ring(orb,0x392734,0,0,0,.325,.012).rotation.set(0,pi/2,0)
 let shade=shadow(cast,0,0,1.04,.67)
 function animate(t){
 let x=ballX(t),h=0
 for(let i=1;i<bounces.length;i++){
 const a=bounces[i-1],b=bounces[i]
 if(t>=a&&t<=b)h=10.16*(b-t)*(t-a)
 }
 orb.position.set(x,h+.34,cross);orb.rotation.z=-x*3.02
 shade.position.set(x,.024,cross);shade.scale.setScalar(1-.27*h)
 }
 return {animate,orb}
}
export function build(wide){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(52,9/16,.052,3600)
 const track=cameraPath(shots,wide)
 const car=coupe(cast),bus=coach(cast),off=office(cast),game=play(cast)
 const eng=actor(cast,'worker',0,0xff8219),boss=actor(cast,'foreman',1,0x194572),driver=actor(cast,'worker',2,0x135b96),boy=actor(cast,'guest',3,0xf03521)
 const operator=actor(bus.p,'worker',33,0x2d668f)
 operator.ground.visible=false
 const crew=[eng,actor(cast,'worker',22,0xfada30),actor(cast,'worker',23,0xfb6814)]
 crew.forEach((p,i)=>{vest(p);if(i){p.hat.clear();line(ball(p.hat,0xffb71c,0,.42,0,.575,.31,.52));line(ball(p.hat,0xffb71c,0,.4,.12,.663,.055,.6))}})
 const site=survey(cast,crew)
 const puff=steam(driver.head,23.51),queue=Array.from({length:7},(_,i)=>actor(cast,i%3?'guest':'worker',i+4,tints[(i+1)%7]))
 const vendors=[0,1,2].map(i=>actor(cast,'guest',i+31,tints[i+2]))
 const locals=Array.from({length:6},(_,i)=>actor(cast,'guest',i+12,tints[i]))
 carry(boy,0);locals.forEach(carry)
 queue.forEach((customer,k)=>{
 const paper=group(hand(customer,1))
 box(paper,0xffefce,0,.167,0,.384,.526,.026)
 box(paper,[0x154f6c,0xff810e,0x2d7867][k%3],0,.322,.016,.302,.095,.009)
 for(let i=0;i<3;i++)box(paper,0x382c2a,0,.156-i*.048,.016,.254,.015,.009)
 })
 const ticket=group(hand(driver,1),0,0,0)
 box(ticket,0xfff7da,0,.205,0,.451,.63,.032,.013)
 label(ticket,'BUS',0,.383,.019,.39,.154,'#146b86')
 for(let i=0;i<4;i++)box(ticket,0x234663,0,.224-i*.058,.018,.316,.02,.012)
 const mirror=group(car.shell,-1.477,1.679,.739)
 rod(car.shell,0x363945,V(-1.466,1.432,.815),mirror.position,.04)
 box(mirror,0x293041,0,0,0,.216,.073,.161,.03)
 const ants=Array.from({length:4},()=>{
 let a=group(off.sheet)
 for(let j=-1;j<=1;j++)ball(a,0x251724,j*.063,0,.04,j===-1?.051:.036)
 for(let j=-1;j<=1;j++)for(let d of [-1,1])rod(a,0x291c23,V(0,0,.048),V(j*.065,.089*d,0),.009)
 return a})
 const {wheel,base,shell,map}=car
 const dateSite=village(room,cast),plant=works(room,cast)
 const builders=[plant.paver,plant.roller].map((p,i)=>{
 const person=actor(p,'worker',42+i,0xe88317)
 vest(person);person.ground.visible=false
 return person
 })
 cast.traverse(o=>{if(o.isMesh&&!o.material.transparent&&o.material.side!==T.BackSide&&o.geometry.type!=='PlaneGeometry')o.castShadow=true})
 function pose(t,i=indexAt(t)){
 const S=Math.sin,C=Math.cos,w=slot.bind(null,t),e=(a,b)=>ease(a,b,t),b=(a,d)=>bump(t,a,d)
 const [x,z,yaw,path]=carAt(t),[bx,bz,by]=busAt(t)
 const a=alert(t),r=realise(t),j=ask(t),s=scorn(t)
 const bank=(bearing(z+1.84)-bearing(z-1.84))*.59
 const brake=w(brakeAt,brakeAt+.115,restAt-.035,restAt+.126)
 const lurch=.238*b(brakeAt+.04,.33)+.113*brake-.109*b(restAt,.294)
 base.position.set(x,0,z);base.rotation.y=yaw
 shell.rotation.set(.026*brake+.009*b(brakeAt,.22)-.012*b(restAt+.037,.215)+.004*b(restAt+.252,.18),0,-bank*.058)
 const steer=.046*w(41.13,41.31,41.71,41.92)+bank*1.64+.34*w(32,32.68,33.09,33.53)
 wheel.rotation.z=-steer
 car.roll(path,bank);car.fold(t);car.boarding(t)
 bus.p.position.set(bx,0,bz);bus.p.rotation.y=by;bus.roll(bz-12+19.3*e(47.4,50.88),(bearing(bz+2)-bearing(bz-2))*.51)
 const curve=bearing(bz+1.7)-bearing(bz-1.7)
 bus.busRim.rotation.z=-curve*.82
 operator(t,.894,3.654,Math.abs(curve)>.32?'doubt':'smirk',{scale:.855,y:1.244,seated:true,turn:.366*curve+.1*C(2*t),lean:-.177*curve,nod:.074*S(6*t),L:grip(bus.busRim,-.345,0,0,1,-1),R:grip(bus.busRim,.345,0,0,1)})
 operator.ground.visible=false
 game.animate(t)
 dateSite(t,plant.travel(t));site.pose(t)
 builders.forEach((worker,i)=>worker(t,0,i?-1.28:-1.47,'smirk',{scale:.74,seated:true,y:i?1.44:2.18,turn:.18*S(7*t),nod:.14*C(9*t),L:[-.38,1.8,.47],R:[.38,1.8,.47]}))
 const slap=w(11.27,11.87,11.92,12.19)
 off.draw(t)
 const ruler=off.ruler
 ruler.position.set(.083+.28*slap,2.06+.925*slap-.085*e(15.27,15.82),-.04-.11*slap+.288*e(15.27,15.82))
 ruler.rotation.set(-1.27+.9*slap,0,.33*slap,'ZXY')
 ants.forEach((o,k)=>{o.position.set(-1.54-k*.236+3.8*e(12.91,16.63),-.19+.019*S(t*32+k),.013);o.scale.setScalar(w(12.95+k*.14,13.34+k*.17,15.74+k*.15,16.23+k*.14))})
 const seat=e(30.17,30.85),ride=e(31,31.3),drive=e(30.98,31.28)
 const stroll=w(4.21,4.49,6.34,6.71),exit=w(23.51,23.74,29.42,29.72)+.5*w(29.8,29.99,30.15,30.33)
 for(let d of [-1,1]){
 const m=d===1,p=m?boss:eng
 const pace=(a,b)=>{const v=clip((t-a)/(b-a));return .74*v+.26*v*v*(3-2*v)}
 const leave=pace(24.12,27.56),side=pace(27.44,28.59),along=pace(28.54,29.62)
 const pull=e(29.6,30.06),enter=e(30.34,30.98)
 // Move round the desk, through the doors, across the sidewalk behind
 // the parked car, then forward to the handles. Enter from either side.
 const half=.82+1.74*e(23.51,24.11)-1.36*w(24.48,25.23,27.29,28.43)+.225*side+1.52*pull
 const px=mix(d*half,d*.82,enter)
 const pz=-33.19+16.16*leave+5.14*along+.773*pull-.55*w(29.61,29.77,29.94,30.16)-.307*w(30.15,30.56,30.78,31.07)
 const Y=.126*b(30.02,.531)-.855*seat
 if(!m&&t<7.23)continue
 const run=exit+(m?0:stroll)
 let state=m?'doubt':'smirk',o={run,stance:.041,y:Y,seated:t>=30.17,seatDrop:.855,seatMix:seat}
 if(t<23.51){
 if(!m){
 const show=w(15.84,16.33,17.48,18.17)
 const protest=w(16.02,16.33,16.7,17.09)
 state=t<12.16?'smirk':t<12.81?'shock':t<13.7?'smirk':t<15.64?'doubt':t<16.28?'shock':t<17.53?'smirk':t<19?'talk':'doubt'
 Object.assign(o,{look:.87-.75*protest,lean:-.162*b(12.03,.55)+.143*show-.095*b(16.34,.61),pitch:.121*show-.139*b(12.08,.51),nod:.248*w(11.64,12.24,12.63,13.1)+.193*b(16.21,.47),hop:.21*b(12.09,.45)+.094*b(16.09,.38),turn:.39*e(10.46,10.92)+.38*S(15*t)*protest,yaw:.13*show})
 if(t>=7.23){
 o.L=[-.57,1.81+.23*show,.29+.19*show]
 o.R=[.521-.126*show,2.09+.431*show,.464+.239*show,show>.3?'point':'relax',.69*show]
 if(t>15.28&&t<21.48){
  o.R=grip(off.pen,-.144,.093,.332,w(15.28,15.78,20.45,21.48))
  o.L=grip(off.sheet,-1.361,.109,.036,w(15.56,16,17.77,18.45),-1)
  o.lean+=.16*e(16.07,17.6)*show
  o.pitch-=.032*show;o.nod+=.117*show;o.turn+=.41*e(16.09,17.6)*show
 }
 }
 }else{
 state=t<11.62?'smirk':t<12.67?'rage':t<13.45?'doubt':t<14.88?'talk':t<15.69?'laugh':t<21?'doubt':'shock'
 Object.assign(o,{lean:.149*slap-.192*s.body+.086*C(4*t)+.174*b(14.03,.46),pitch:.31*b(12,.56)+.134*s.body,turn:-.46*s.head+.156*slap+.19*S(11*t)*s.head+.51*e(20.56,21.84),look:-s.eyes+.82*e(20.54,20.91),nod:.276*w(11,11.58,13.04,13.6)+.27*b(15,.55),hop:.149*b(12.16,.47),
 R:t<13.01?grip(ruler,.933,0,.037,1-e(12.43,13.01)):[.54+.55*s.hand,1.87+.49*s.hand+.16*S(13*t)*s.hand,.41+.16*s.hand],L:t>15.18&&t<16.32?grip(ruler,.908,0,.037,w(15.18,15.27,15.82,16.32),-1):[-.564-.295*s.hand,2.07+.331*s.hand+.19*s.hand*C(9*t),.49+.087*s.hand,s.hand>.6?'point':'relax',-.6]})
 }
 }else{
 o.yaw=d*1.47*w(23.51,23.71,24.01,24.31)-1.48*w(27.22,27.59,28.36,28.82)-d*1.26*w(29.29,29.61,30.52,30.96)
 o.turn=.28*S(t*5+d)*exit+.48*d*w(25.06,25.44,26.15,26.48)
 o.nod=.09*C(t*9)*exit+.19*w(29.31,29.66,30.12,30.42)
 o.lean=.052*S(t*7)*exit
 if(t>29.41&&t<=30.26){
 const node=car.doors.find(pair=>pair[1]===d)[0]
 o[m?'L':'R']=grip(node,d*.104,1.394,-2.107,w(29.41,29.61,30.032,30.26),-d)
 }
 state=t<29?'shock':'grin'
 }
 if(t>30.23){
 o.yaw*=1-seat
 o.crouch=.216*w(30.33,30.55,30.83,31.11)
 o.lean=(m?1:-1)*.104*b(30.22,.8)-bank*.39+.079*S(4*t)+.091*r.body*(m?1:-1)
 o.pitch=lurch*1.02-.155*a.body+.069*S(t*5)*drive-.075*e(57.55,58.61)
 o.turn=m?-.284*w(31,31.68,32.37,32.92)+.52*a.head-.54*j.head-1.41*r.head+.139*C(4*t):.343*w(31,31.67,32.64,33.21)+.42*a.head+.55*j.head-.656*r.head
 o.look=m?a.eyes-.93*j.eyes-r.eyes:j.eyes+a.eyes
 o.nod=.15*C(t*4.1)+.135*brake+.243*e(57.5,58.5)-.24*e(62.57,63.44)
 o.hop=.33*a.hat+.07*b(restAt,.247)+.046*b(33.55,.36)+.048*b(34.78,.32)
 state=t>57.81&&t<58.65?'grin':t<32.53?'grin':t<33.3?'doubt':t<34?'shock':t<34.77?'doubt':t<35.52?'shock':t<40.58?'smirk':t<41.11?'shock':t<42.16?'panic':t<45.55?'shock':m?(t<49?'doubt':t<51.06?'shock':t<57?'shy':t<60.06?'doubt':t<62.74?'smirk':'grin'):(t<46.63?'smirk':t<48.4?'talk':t<58.9?'smirk':'grin')
 if(m){
 o.L=grip(wheel,-.432,0,0,drive,-1);o.R=grip(wheel,.432,0,0,drive)
 if(t>57.25){
 o.L=grip(map,-.51,-.714,.034,w(57.27,57.72,59.22,59.65),-1)
 o.R=t<=60.8?grip(car.ruler,.674,0,.014,e(58.86,59.45)):({body})=>{
 const u=e(60.8,60.96),v=world(car.ruler,.674,0,.014).lerp(world(car.pencil,.129,.22,.15),u)
 v.y+=.119*S(pi*u)
 return body.worldToLocal(v).toArray()
 }
 }
 }else{
 o.L=grip(mirror,0,0,-.078,drive,-1)
 o.R=[.487+.093*j.hand,1.866+.55*j.hand+.414*a.hand+.238*S(t*9)*j.hand+.29*w(33,33.4,35.52,36.07),.441+.225*j.hand,j.hand>.49?'point':'relax',.81]
 mirror.rotation.z=.32*j.hand
 }
 }
 // Keep actors in the same world frame when boarding, independent of render order.
 p.root.rotation.y=yaw*ride
 p(t,px+(m?.49:.56)*w(16.41,17.45,17.94,19.75)+x*side+d*.82*(Math.cos(yaw)-1)*ride,pz+z-bayZ-d*.82*Math.sin(yaw)*ride,state,o)
 p.ground.visible=t<30.61
 }
 const march=e(20.54,22.86),rant=w(22.61,23.07,24.19,24.54),fume=w(23.13,23.66,24.21,24.79)
 driver(t,5.88-1.447*e(21.46,22.86)+3.78*(1-e(17.78,20.66)), -13.36-18.99*march+62.57*(1-e(10.17,20.54)),t<22?'doubt':t<22.97?'rage':t<23.58?'talk':t<24.41?'rage':t<27.55?'doubt':'shock',{
 yaw:-2.98+2.13*e(21.9,22.92)+.58*w(22.54,23.43,24.18,24.64),run:w(10.17,10.63,22.55,22.94),turn:.27*S(t*6)*rant+.56*e(30.17,31.37),look:-rant,flush:.94*fume,lean:.206*S(t*8)*rant-.18*b(22.63,.48),crouch:.147*b(22.77,.34),pitch:.24*rant+.21*b(22.49,.59),nod:.149*C(11*t)*rant,hop:.081*fume,
 R:[.52,1.76+.413*rant+.18*S(15*t)*rant,.633,'relax',1.571,.03,.12],L:[-.55-.31*rant,1.66+.569*rant,.39,'point',-.23]})
 puff(t,fume)
 queue.forEach((p,k)=>{
 let u=e(21.05+k*.42,24.05+k*.42)
 const qz=-30.154+k*2.28+19.24*(1-u)+64.8*(1-e(10.51,21.04))
 const wave=w(23.39+k*.298,23.69+k*.298,24.66+k*.301,24.99+k*.301)+w(26.21+k*.26,26.51+k*.26,27.21+k*.26,27.57+k*.26)
 p(t,5.84+.11*S(k*2)+3.98*ease(-13.02,-2.13,qz),qz,wave>.48?(k%2?'talk':'rage'):['doubt','shock','smirk','talk'][k%4],{scale:.81+.067*(k%3),yaw:-2.91+.68*u,turn:.46*S(4*t+k),lean:.12*S(5*t+k),hop:.1*wave,run:w(10.51,10.89,23.81+k*.42,24.17+k*.42),nod:.175*C(5*t+k),R:[.537+.242*wave,1.76+.756*wave+.216*S(8*t+k),.482,"relax",1.571]})
 })
 const chase=w(39.42,39.69,41.61,restAt),back=w(44.34,44.83,46.05,46.58)
 boy(t,kidX(t),cross+1.12,t<38.48?'grin':t<39.24?'shock':t<41.28?'talk':t<44.3?'shock':'shy',{
  scale:.659,yaw:-1.47-.53*e(41.52,41.98)-2.71*e(44.07,44.61),
  turn:-.34*w(41.13,41.53,43.13,43.69)+.37*w(43.24,43.61,43.91,44.14),
  run:1.39*chase+.97*back,lean:.098*b(41.67,.39),crouch:.236*b(41.74,.32),
  hop:.104*b(41.87,.27),pitch:.025+.24*b(39.26,.31)+.193*chase-.25*b(41.62,.34)+.095*b(41.92,.29),
  nod:.19*w(42.73,43.25,43.99,44.44),look:-1})
 locals.forEach((p,k)=>{
 const school=k<2,shop=k>=4,h=.5-.5*C(t*.24+k)
 const X=school?7.66+k*.354:shop?-3.4+6.6*h:-7.12+1.48*(k-2)
 const Z=school?114.46+2.095*k+.27*S(2*t+k):shop?1443.65+(k-4)*2.2:104.98+3.29*h
 p(t,X,Z,school&&t>39&&t<45?'shock':k%2?'grin':'smirk',{scale:school?.63:.83,run:school?.23:.5,yaw:school?-.78:shop?Math.tanh(9*S(t*.24+k))*1.4:pi*.5*(1-Math.tanh(8*S(t*.24+k))),turn:.19*S(t*4+k),lean:.047*C(t*3+k),L:school?[-.66,1.91+.52*w(39.33,39.64,42.48,43.31)+.21*C(7*t+k),.411]:[-.677,1.67+.089*C(5*t+k),.34+.18*S(4*t+k)]})
 })
 vendors.forEach((p,k)=>{
 const wave=.5+.5*S(5*t+k*1.64)
 p(t,(k-1)*5.15,1450.46,wave>.69?'talk':'grin',{scale:.924,yaw:pi-.185*S(t*3+k),lean:.065*C(t*5+k),nod:.13*wave,turn:.28*S(3*t+k),R:[.68+.18*S(7*t+k),1.93+.85*wave,.53,'relax'],L:[-.52,2.14+.211*C(t*3+k),.56]})
 })
 // Track the rig's live wrist rather than the predicted screen position.
 const lift=w(0,.31,.96,1.79),strike=w(2.11,2.46,3.65,3.99)
 const weight=.641*lift+.467*strike
 const wrist=weight>0?world(hand(eng,strike>0?1:0)):V()
 if(strike>0)wrist.lerp(world(site.staff[0].hammer,0,.745,.331),.385)
 track(camera,t,i,weight>0?{target:wrist.toArray(),weight}:null)
 camera.zoom=1-.215*w(39.49,40.55,41.42,41.94)-.127*w(41.42,41.94,43.3,44.32)-.211*w(3.64,4.26,5.37,5.96)-.147*w(6.36,6.79,10.38,10.97)-.176*w(17.7,18.48,19.73,20.83)-.224*w(15.84,16.79,17.63,18.16)-.164*w(32.93,33.74,35.53,36.69)-.224*w(25.44,25.96,30.56,31.27)-.302*w(25.87,26.37,26.56,27.21)-.175*w(31.42,31.98,32.47,32.91)+.144*w(50.37,51.73,54.02,54.84)-.142*w(54.02,54.84,56.47,57.64)+.46*w(45.5,46.32,49.53,50.21)+.211*w(57.34,57.91,58.14,58.64)-.637*w(58.32,59.22,60.52,61.26)-.443*w(60.52,61.26,62.54,63.15)-.423*w(62.54,62.98,63.13,63.72)
 // Raise the near plane during aerial shots to retain distant road markings.
 camera.near=.052+2.9*w(7.52,7.91,8.85,9.16)+2*w(50.69,51.54,55.67,56.96)+4*e(63.26,63.52)+65*e(63.68,63.92)
 if(t>=63.13){
  const u=clip((t-63.13)/.72)
  const fov=80.4-78.25*(u-.059*Math.sin(2*pi*u)/(2*pi))
  camera.zoom=Math.tan(26*pi/180)/Math.tan(fov*pi/360)
 }
 camera.updateProjectionMatrix();camera.focus=Math.max(3.65,Math.min(16,Math.abs(camera.position.y-2)*1.31+3.86))
 }
 const subjects={mayor:boss,engineer:eng,driver,peg:site.staff[0].peg,hammer:site.staff[0].hammer,ruler:off.ruler,wheel,mirror,ball:game.orb,ticket,map,measure:car.ruler}
 function contacts(report,t){
 const touch=(p,d,key,node,x=0,y=0,z=0)=>report('hand',key,.012-world(hand(p,d)).distanceTo(world(node,x,y,z)))
 site.check(report,t);plant.check(report,camera,t,markers)
 touch(operator,1,'bus wheel',bus.busRim,.345)
 if(t>11&&t<12.41)touch(boss,1,'rule',off.ruler,.933,0,.037)
 if(t>=16.07&&t<=17.66){
 touch(eng,1,'drawing hand',off.pen,-.144,.093,.332)
 touch(eng,0,'model hand',off.sheet,-1.361,.109,.036)
 const tip=world(off.pen)
 report('model','pencil tip',.002-tip.distanceTo(off.sheet.localToWorld(off.path(ease(16.07,17.66,t)))))
 const q=tip.project(camera)
 report('drawing','tip in frame',.969-Math.max(Math.abs(q.x),Math.abs(q.y)))
 }
 if(t>22.72&&t<24.45)touch(driver,1,'paper',ticket)
 if(t>=29.62&&t<=30.03)for(const [door,d] of car.doors)touch(d>0?boss:eng,d>0?0:1,'door handle '+d,door,d*.104,1.394,-2.107)
 if(t>31.28&&t<57.25)touch(boss,1,'rim',wheel,.432)
 if(t>31.28)touch(eng,0,'mirror rim',mirror,0,0,-.078)
 if(t>=57.72&&t<=59.2)touch(boss,0,'unfold',map,-.51,-.714,.034)
 if(t>=59.46&&t<=62.57){
 const normal=world(map,0,0,1).sub(world(map)).normalize()
 report("POV","printed side",normal.dot(camera.position.clone().sub(world(map)).normalize())-.46)
 const tip=t<60.8?car.ruler:car.pencil
 const pt=world(tip).project(camera)
 report('POV','active tool',.965-Math.max(Math.abs(pt.x),Math.abs(pt.y)))
 }
 if(t>59.48&&t<60.8)touch(boss,1,'slide',car.ruler,.674,0,.014)
 if(t>=60.96&&t<63.4)touch(boss,1,'pen',car.pencil,.129,.22,.15)
 let all=[boss,eng,driver,boy,...queue,...locals,...vendors,...crew.slice(1)]
 const faces=all.map(p=>world(p.head))
 for(let i=0;i<all.length;i++){
 report('camera','face '+i,camera.position.distanceTo(faces[i])-.67*all[i].root.scale.x)
 for(let k=i+1;k<all.length;k++)report('head '+i,'head '+k,faces[i].distanceTo(faces[k])-.614*(all[i].root.scale.x+all[k].root.scale.x))
 }
 if(t>=27.31&&t<=31.52){
 for(const [door,d] of car.doors){
 const p=d>0?boss:eng
 for(const [key,pos,r] of [['hip',world(p.body,0,1.61,0),.405],['foot A',world(p.feet[0]),.059],['foot B',world(p.feet[1]),.059]]){
 const q=door.worldToLocal(pos)
 const delta=V(Math.max(0,Math.abs(q.x)-.09),Math.max(0,Math.abs(q.y-1.01)-.65),Math.max(0,Math.abs(q.z+1.212)-1.212))
 report('door '+d,key,delta.length()-r)
 }
 }
 }
 if(t>=30.49){
 for(const [role,p] of [['mayor',boss],['engineer',eng]]){
 for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
 const {x,y,z}=shell.worldToLocal(world(p.hat,i*.175,.802-.032*i*i-.069*j*j,.24*j))
 if(Math.abs(x)<1.57&&z<.58&&z>-1.46)report(role,'roof',3.291-.133*(x/1.57)**6-y)
 if(t>=31&&y>1.74&&y<3.25)report(role,'glass',1.92-.901*(y-1.74)-z)
 }
 }
 }
 if(t>=37&&t<=46.6){
 // Expanded plan-view bounds include suspension compression, mirrors, limbs
 // and the basketball seams. No credit for vertical clearance on a bounce.
 for(const [id,obj,r] of [['ball',game.orb,.34],['pupil',boy.root,.72]]){
  const v=base.worldToLocal(world(obj))
  const gap=Math.hypot(Math.max(0,Math.abs(v.x)-2.18),Math.max(0,Math.abs(v.z)-4.98))-r
  report('bumper',id,gap-1)
 }
 if(t>=restAt) report('sedan','stationary',.00001-Math.abs(base.position.z-stop))
 }
 if(t>=14.65)for(const [x,z] of markers){
 for(const [id,node,width,nose,rear] of [['sedan',base,2,4.84,4.44],['bus',bus.p,2.09,5.53,5.65]]){
 const q=node.worldToLocal(V(x,0,z))
 report(id,'bollards',Math.max(Math.abs(q.x)-width,q.z-nose,-q.z-rear)-.14)
 }
 }
 if(t<14.65)for(let [machine,x,z,w,h,l] of [['paver',-12.31,99.12,2.7,5.6,4.5],['roller',-11.71,87.6,2.6,4.5,2.8]]){
 const a=camera.position
 report('lens',machine,Math.max(Math.abs(a.x-x)-w,Math.abs(a.z-z)-l,a.y-h))
 }
 // Separating axis test for the two vehicle footprints, including overhang.
 const [a,b]=[base,bus.p].map((o,k)=>{
 const u=o.rotation.y
 return {p:world(o,0,0,k?-.085:.235),s:[[V(Math.cos(u),0,-Math.sin(u)),k?2.09:2.01],[V(Math.sin(u),0,Math.cos(u)),k?5.62:4.675]]}
 })
 const delta=a.p.clone().sub(b.p)
 const radius=(o,v)=>o.s.reduce((r,[n,l])=>r+l*Math.abs(v.dot(n)),0)
 const gaps=[...a.s,...b.s].map(([v])=>Math.abs(v.dot(delta))-radius(a,v)-radius(b,v))
 report('coupe','bus',Math.max(...gaps)-.085)
 const coachEye=bus.p.worldToLocal(camera.position.clone())
 report('lens','bus',Math.max(Math.abs(coachEye.z)-5.68,Math.abs(coachEye.x)-2.41,coachEye.y-5.67)-.12)
 const localEye=base.worldToLocal(camera.position.clone())
 if(t>=58.59&&t<=63.23){
 const {x,y,z}=localEye
 // Clearance inside the car must be tested against actual surfaces.
 if(Math.abs(x)<1.845){
 report('POV','roof',3.147-y)
 report('POV','dashboard',y-2.075)
 report('POV','windshield',1.92-.901*(y-1.74)-z-.096)
 report('POV','rear pillar',z+.67)
 }
 if(Math.abs(x)>1.36&&Math.abs(x)<2.27){
 report('POV','side sill',y-1.92)
 report('POV','window top',3.115-y)
 report('POV','front pillar',1.868-.87*(y-1.73)-z-.153)
 }
 }else report('lens','car body',Math.max(Math.abs(localEye.z)-4.91,Math.abs(localEye.x)-2.18,localEye.y-3.42)-.09)
 report('camera','street',camera.position.y-.13)
 for(let [n,obj,r] of [['ball',game.orb,.34],['boy',boy.root,.44]]){
 const v=base.worldToLocal(world(obj));report('coupe',n,Math.max(Math.abs(v.x)-2,Math.abs(v.z)-4.92)-r)
 }
 report('boy','ball',world(game.orb).distanceTo(world(boy.root,0,1.5,0))-.76)
 for(const d of [-1,1])for(const e of [-1,1]){
 const v=world(base,d*1.935,.706,e>0?3.045:-2.84)
 const stall=Math.min(v.x+13.47,-2.15-v.x,v.z+16.38,-5.51-v.z)
 const approach=Math.min(3.97-Math.abs(v.x-bayX),v.z+6.12,-1.91-v.z)
 const apron=Math.max(stall,approach,Math.min(v.z+2.01,6.01-v.z))
 report('tire','edge',Math.max(apron,3.91-Math.abs(v.x-road(v.z))))
 }
 }
 return {room,cast,pose,camera,subjects,contacts}
}
export const sfxStem={file:'sounds/crossing.flac',seconds:1921/30,gain:1}
