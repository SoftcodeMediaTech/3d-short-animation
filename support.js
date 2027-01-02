import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {throne} from './imperial.js'
import {passenger} from './passenger.js'
import {at,toward} from './takeout.js'
import {sprout} from './sprout.js'
const pat=t=>Q(t,9.829,10.135,10.184,10.456)+Q(t,10.476,10.772,10.852,11.151)+Q(t,11.176,11.412,11.53,11.941)
function supper(p,order){
 const tray=group(p,-.16,.004,1.122)
 const steel=metal(0x445f80),cream=weave(0xffe8b2),cheese=mat(0xffb837,.41),crust=worn(0xda792f,'stone')
 for(let d of [-1,1]){
  box(tray,steel,d*.537,.268,0,.085,.561,.441,.025)
  box(tray,gold,d*.538,.066,0,.191,.065,.569,.031)
 }
 box(tray,dark,0,.546,0,1.339,.121,.794,.058)
 box(tray,gold,0,.574,0,1.344,.028,.799,.013)
 box(tray,steel,0,.608,0,1.307,.048,.758,.02)
 const cup=group(tray,-.481,.631,-.144)
 cyl(cup,0x9b2b25,0,.127,0,.081,.251,.059);cyl(cup,cream,0,.259,0,.086,.022)
 bar(cup,hot,[0,.269,0],[-.028,.459,0],.008)
 for(let k=0;k<3;k++)cyl(cup,cream,0,.109+k*.026,0,.073+.002*k,.012)
 const wedge=group(order.base,0,.042,.025)
 const dough=new T.Shape()
 dough.moveTo(-.112,-.145);dough.lineTo(.112,-.145);dough.lineTo(.003,.181);dough.closePath()
 const g=new T.ExtrudeGeometry(dough,{depth:.018,bevelSize:.006,bevelThickness:.008,bevelSegments:3})
 mesh(wedge,g,cheese,0,.002,0).rotation.x=-pi/2
 bar(wedge,crust,[-.109,.017,.139],[.109,.017,.139],.022)
 for(const [x,z] of [[0,-.055],[-.047,.074],[.041,.059]])cyl(wedge,0xc4311a,x,.034,z,.032,.009,.029)
 for(let k=0;k<8;k++)ball(wedge,0x448430,.04*S(k*5),.037,.043+.061*C(k*4),.006,.004,.012)
 const rnd=seed(160)
 for(let i=0;i<38;i++)ball(order.base,i%2?crust:cheese,(rnd()-.5)*.421,.04,(rnd()-.5)*.42,.005+rnd()*.008,.006,.007,true)
 batch(wedge);batch(tray)
 return {wedge,tray}
}
function passengerAct(p,view){
 const {nate,order,cell,hinge,left,right,cushions}=p
 const {tray,wedge}=supper(p.p,order)
 const spot=group(cushions[1],-.6,.115,.168)
 const crust=group(wedge,-.018,.025,-.163)
 Object.assign(view,{nate,parcel:order.base,seat:cushions[1],spot,crust,rig:p,tray,wedge})
 return (t,sink)=>{
  p.act(53.26667+t)
  const finish=t>40,recline=ease(4.42,7.435,t),touch=pat(t)
  const offer=ease(7.78,9.485,t),tap=ease(9.46,9.942,t)-ease(11.722,12.344,t)
  const stretch=Q(t,50.36,51.9,52.248,52.878)
  const look=Q(t,4.12,5.218,7.292,8.257)+Q(t,11.731,12.443,19.746,20.9)
  const breath=S(t*2.44)+.21*S(t*4.3)
  p.under.visible=true
  p.bol.position.x=1.019+.31*recline
  tray.visible=finish;order.pie.visible=!finish;wedge.visible=finish
  const seat=cushions[1]
  seat.scale.y=1-.79*sink-.148*touch;seat.position.y=.474-.067*sink-.017*touch
  hinge.position.lerp(V(-.404-.239*ease(12.066,13.567,t),.671+.009*breath+.012*stretch,.213+.157*stretch),recline)
  hinge.rotation.set(0,lerp(.966,.092+.159*look+.065*stretch,recline),lerp(1.259+.019*breath,.258-.357*tap-.242*stretch,recline),'ZYX')
  const restL=[.206,.825,.213+.018*S(2*t)],restR=[-.287,1.047+.015*S(t*3.6),.392]
  let L=toward(restL,[.286,.928,.298],recline)
  L=toward(L,[-.027,.905,.352],offer)
  L=toward(L,[.405,.876-.258*touch,.081],tap)
  L=toward(L,[.246,.773,.271],ease(11.725,12.457,t))
  L=toward(L,[.27,.633,.702],stretch)
  let R=toward(restR,[-.31,.708,.264],recline)
  const assist=Q(t,7.741,8.213,9.41,9.852)
  R=toward(R,toward([-.056,.901,.359],[-.56,.954,.128],ease(8.235,9.461,t)),assist)
  const expr=t<4.51?'sleepy':t<5.05?'doubletake':t<7.708?'bored':t<8.715?'doubt':t<10.54?'smug':t<12.21?'happy':t<18.87?'deadpan':t<19.611?'doubletake':t<23.4?'smug':t<49.81?'sideeye':t<50.65?'doubt':t<52.427?'angry':'bored'
  nate(t,0,0,expr,{y:-.654,pose:'rest',breath,lean:-.247*tap-.065*stretch+.025*S(3*t),
   pitch:lerp(.05,-.143+.167*tap+.539*stretch,recline),turn:lerp(-.665,.238+.377*look-.263*offer+.218*stretch+.071*S(1.87*t),recline),
   look:.256+.442*look+.253*tap+.327*stretch+.098*C(t*3),lookY:look*.412-.43*tap+.486*Number(finish),nod:.16+.235*tap-.365*look-.274*stretch+.041*C(t*2.5),tilt:.087*S(t*2.1)-.119*tap,
   hands:{L:{target:L,kind:tap>.1?'open':stretch>.15?'point':'relax',rotation:[-.123-1.22*tap-1.37*stretch,.123,.599-.544*tap]},R:{target:R,kind:'grip',rotation:[-.464,-.294,-.086]}},
   feet:{L:toward([.099,.184,.102],[.159,.421,.449],recline),R:toward([-.113,.159,.181],[-.138,.399,.408],recline)}})
  nate.head.userData.expression=expr
  p.p.updateWorldMatrix(true,true)
  const grip=p.p.worldToLocal(at(left)),r=p.p.worldToLocal(at(right))
  cell.position.copy(r).sub(V(.072,-.119,-.06).applyQuaternion(cell.quaternion))
  const put=ease(6.914,7.796,t);cell.position.lerp(V(-.977,.76,.461),put);cell.rotation.x-=1.25*put
  const held=grip.clone().add(V(.087,.04,.047))
  const placed=V(-1.165,.909,.205)
  order.base.position.copy(held).lerp(r.add(V(-.173,.047,.008)),ease(8.04,8.478,t)).lerp(placed,ease(9.068,9.474,t))
  if(finish){
   order.base.position.set(-.151,.639,1.118);order.base.rotation.set(0,-1.571,0);order.lid.rotation.x=-2.139;wedge.rotation.y=1.571;wedge.position.set(.018,.042,0)
  }
 }
}
export function support(room,cast,view){
 const {emperor:E,army,links,flare,jewel,regalia,planet,systems}=throne(room,cast)
 const ride=passenger(cast),act=passengerAct(ride,view)
 ride.p.position.set(-1.374,.035,3.581);ride.p.rotation.set(0,-.196,0)
 const stop=group(room,.283,.316,1.117)
 box(stop,alloy,0,.092,0,.228,.168,.162,.032)
 box(stop,gold,0,.162,0,.235,.049,.177,.018)
 for(const d of [-1,1])box(stop,sunny,d*.061,.191,0,.017,.01,.119)
 const burst=group(cast,.29,.46,1.01)
 for(let j=0;j<11;j++){
  const a=group(burst);a.rotation.z=2*pi*j/11
  box(a,j%2?sunny:hot,0,.236,0,.043,.205,.028,.011)
 }
 const glow=aura(burst,0xff8331,0,0,.06,1.224,.751)
 const specks=Array.from({length:21},(_,i)=>{
  const g=group(cast)
  for(let k=0;k<3;k++)box(g,blue,0,0,0,.164,.022,.018).rotation.z=k*pi/3
  return g
 })
 const relay=new T.PointLight(0x58e9ff,3.27,7,1.41);cast.add(relay)
 Object.assign(view,{E,army,stop,toe:E.limbs[1].foot,systems,links,flare})
 const toe=group(E.limbs[1].foot,0,-.051,.227)
 view.toe=toe
 return t=>{
  systems(t+53.266,0);planet.rotation.y=(53.266+t)*.067
  regalia.rotation.y=.075*C(t+53.266)
  const hit=Q(t,.974,1.08,1.114,1.449),wince=Q(t,1.016,1.219,2.447,3.777)
  const cold=1-ease(.057,.667,t),move=ease(2.847,5.371,t),step=ease(.168,1.043,t)
  const lean=Q(t,4.137,5.738,7.552,8.613),speak=Q(t,5.937,6.079,7.48,7.715)
  const turn=ease(12.061,14.766,t),sit=ease(17.986,18.889,t)
  const weight=ease(18.825,19.489,t),spring=Q(t,19.192,19.436,19.481,19.781)
  const sink=weight+.11*spring,soft=ease(20.187,21.361,t),sleep=ease(21.899,22.618,t)
  act(t,sink)
  const x=.044*step+.039*wince*S(21*t)-.116*move-.633*turn
  const z=.568*step+3.842*move+.398*turn-1.009*sit
  E.pose(t,x,.298*(1-ease(3.454,3.991,t))+.53*sit-.159*sink,z,{
   s:1.952,yaw:-.897*move+.816*turn,walk:.58*Q(t,.129,.464,.582,.967)+.84*Q(t,2.989,3.441,5.118,5.453),phase:2.763,
   tilt:.189*wince+.042*S(3*t)+.079*cold*S(46*t)+.069*sleep,
   nod:.502*wince+.212*move+.047*lean+.054*C(t*3.2)-.416*soft,
   turn:-.061*move-.594*turn+.108*C(2*t)+.553*soft,lean:.128+1.013*lean+.722*Q(t,17.853,18.311,18.628,19.373)-.69*soft,
   stern:.88*speak,talk:1.85*speak*C(22*t),sit,sleepy:Math.max(wince*.749,sleep),rest:soft*.48,
   wave:.75*wince+.378*speak, jump:wince*.084*Math.abs(S(7*t))})
  const leg=E.limbs[1]
  leg.thigh.rotation.x-=.091*hit+1.283*Q(t,1.079,1.271,2.447,3.777)
  leg.knee.rotation.x+=.66*Q(t,1.079,1.271,2.447,3.777)
  E.body.position.y-=.058*soft
  E.mouth.scale.y*=1+speak*(.21+.36*C(23*t))-.6*sleep
  E.mouth.scale.x*=1-.482*wince-.597*sleep
  E.head.userData.expression=sleep>.8?'sleep':speak>.4?'angry':lean>.4?'curious':'awake'
  E.root.children.find(o=>o.material?.transparent).visible=sit<.32
  burst.scale.setScalar(.003+hit);burst.visible=hit>.02;glow.material.opacity=hit*.657
  const link=Q(t,1.09,1.377,2.226,2.737)+Q(t,22.518,23.026,23.769,24.47)
  flare.material.opacity=.151+.42*link+.058*S(8*t)
  relay.position.copy(at(jewel));relay.intensity=.48+link*3.647
  army.forEach(({a,x,z,d,j},i)=>{
   const hop=Q(t,1.48+.034*j,1.721+.034*j,3.851,4.303)
   const air=hop*Math.max(0,S((t-1.63)*12.38+i*.41)),sc=E.root.position
   const rest=ease(23.112+.061*j,24.086,t)
   a.pose(t,x+.059*cold*C(45*t+i),.004,z,{s:.926,phase:i*1.273,yaw:-d*(.416+.21*C(t*2.12+j)),turn:-.27*d*move+.113*S(t*2.75+i),
    lean:.161*hop+.21*rest,rest:rest*.88,nod:.082*S(3*t+i),jump:.293*air+.046*cold*Math.abs(S(40*t+i)),
    tilt:-.261*hop*d+.062*cold*S(43*t)+.051*S(3*t+i),wave:hop*(.822+.147*S(t*8+i)),mirrorWave:d===1})
   a.limbs[1].thigh.rotation.x-=1.32*hop;a.limbs[1].knee.rotation.x+=.52*hop
   const {halo,lamp,beam,guide,bead}=links[i]
   beam.visible=bead.visible=link>.02;beam.material.opacity=link*.53
   halo.material.opacity=.063+.624*(link+cold)
   if(beam.visible){
    const start=at(jewel),end=at(lamp),mid=start.clone().lerp(end,.5);mid.y+=.66
    guide.v0.copy(start);guide.v1.copy(mid);guide.v2.copy(end)
    const pos=beam.geometry.attributes.position
    for(let k=0;k<=30;k++){
     const q=guide.getPoint(k/30)
     for(let h=0;h<7;h++)pos.setXYZ(7*k+h,q.x+.012*C(h*pi/3),q.y+.012*S(h*pi/3),q.z+.008*C(h*pi/3))
    }
    pos.needsUpdate=true;beam.frustumCulled=false
    bead.position.copy(guide.getPoint(((t+1)*1.81+.038*i)%1))
   }
  })
  specks.forEach((g,i)=>{
   g.position.set((i%2?1:-1)*(3.946+S(i*11)),.51+3.07*((i*.17+.712*t)%1),1.1+1.596*S(i))
   g.visible=cold>.008;g.scale.setScalar(.86*cold)
  })
 }
}

