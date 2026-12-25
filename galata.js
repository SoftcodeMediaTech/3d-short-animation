import {T,V,group,box,ball,rod,cyl,ring,mesh,pi,tau,shadow,clip,ease,random,basic} from './king/studio.js'
import {gesture} from './studio/direction.js'
import {M,pack,painted,C,S,tether,barrel} from './bahan.js'
import {pos,aim,sailor} from './awak.js'
import {Z,slope,level} from './selat.js'
import {galley,spray} from './kapal.js'
export function slipway(cast,m){
 const timber=group(cast),grade=Math.atan(slope)
 for(let side of [-1,1]){
  for(let j=-3;j<21;j++){
   const x=18.002+2.6*j
   if(side===1&&j===4)continue
   const o=box(timber,m.cherry,x,level(x)+.074,Z+side*.681,2.606,.145,.455)
   o.rotation.z=grade
   for(let d of [-1,1])cyl(timber,m.metal,x+d,level(x+d)+.154,Z+side*.682,.029,.021,.029,8)
  }
 }
 const rolls=[]
 for(let i=0;i<75;i++){
  const x=9.52+.732*i,q=group(cast,x,level(x)+.302,Z),log=group(q)
  rod(log,i%2?m.wood:m.timber,V(0,0,-1.27),V(0,0,1.27),.154)
  for(let d of [-1,1]){
   cyl(log,m.pale,0,0,1.271*d,.145,.014,.145,18).rotation.x=pi/2
   ring(log,m.timber,.012,-.009,1.28*d,.087,.009).rotation.x=0
   box(log,m.timber,.023,.06,1.287*d,.014,.082,.006).rotation.z=-.45
  }
  rolls.push({x,q,log});painted(log)
 }
 const board=group(cast,28.402,level(28.402)+.074,Z+.681)
 box(board,m.wood,0,0,0,2.606,.145,.455,.017)
 const plankGrip=group(board,.48,.083,.16);painted(board)
 const worker=sailor(cast,m,0),helper=sailor(cast,m,1),team=[2,3,4].map(i=>sailor(cast,m,i))
 const hoe=group(cast),haft=group(hoe,0,.881,0),low=group(hoe,0,.445,0)
 rod(hoe,m.pale,V(0,.025,0),V(0,1.3,0),.031)
 box(hoe,m.metal,0,0,0,.49,.083,.183,.018);painted(hoe)
 const brush=group(cast)
 cyl(brush,m.timber,0,.24,0,.026,.499)
 box(brush,m.pale,0,.049,0,.158,.086,.137)
 box(brush,m.tar,0,-.024,0,.154,.076,.15)
 const brushHand=group(brush,0,.352,0);painted(brush)
 const tub=group(timber,30.322,level(30.322),Z+2.65)
 cyl(tub,m.cherry,0,.221,0,.284,.43,.226,16)
 cyl(tub,m.tar,0,.441,0,.247,.012)
 for(let y of [.096,.369])ring(tub,m.metal,0,y,0,.237+.125*y,.02)
 const clods=[],rand=random(929)
 for(let j=0;j<42;j++){
  const o=mesh(cast,new T.IcosahedronGeometry(.024+rand()*.042,0),j%2?m.timber:m.soil)
  clods.push({o,x:26.472+rand()*.46,z:Z+1.18+rand()*.316,h:.12+rand()*.19})
 }
 const trial=galley(cast,m,{s:.643,detail:true,raised:false}),big=galley(cast,m,{s:1.11,detail:true,raised:true,launching:true})
 const trials=spray(cast),launch=spray(cast,101)
 const ties=team.map(()=>tether(cast,m.rope,.028))
 const handles=team.map(()=>group(cast)),pull=gesture(32.8,{hold:81}),proud=gesture(35.34,{hold:28}),oil=gesture(30.6,{hold:35})
 const spread=group(cast)
 const smear=M(0x553316,{metalness:.16,roughness:.24})
 const gel=box(spread,smear,0,0,0,.167,.012,.93)
 const pole=rolls[26]
 pack(timber);painted(timber)
 function place(b,x,z,t,sea,drift){
  const q=b.hull,s=q.scale.x,gradeMix=1-sea
  q.position.set(x,Math.max(level(x)+.457,-.347*s+sea*(.039*S(2.9*t)+.072*C(t*4))),z)
  q.rotation.z=grade*gradeMix+.027*S(t*2.3)*sea
  q.rotation.y=drift
  b.waterline(t,1.4);q.rotation.x*=sea
 }
 function move(t,contact){
  const E=(a,b)=>ease(a,b,t),G=(a,b,c,d)=>E(a,b)-E(c,d),w=pull(t),l=proud(t),v=oil(t)
  const hoeing=G(27.2,28.04,29.93,30.54)
  const rake=E(28.42,29.48)
  const clear=E(31.3,32.91),hx=26.612+.16*rake-.39*clear
  hoe.position.set(hx,level(hx)+.043+.37*(1-hoeing),Z+1.58-.761*rake-2.63*clear)
  hoe.rotation.x=-.38+.55*rake;hoe.rotation.z=.28-.477*rake
  for(const {o,x,z,h} of clods)o.position.set(x,level(x)+.026+h*(1-rake),z-.422*rake)
  worker(t,26.422, Z+.39-2.65*clear,t<28.66?'doubt':t<29.55?'rage':'grin',{scale:.472,y:level(26.422)+.456*(1-E(32.32,32.86)),run:.67*G(31.22,31.49,32.69,32.98),pitch:.12+.26*hoeing,lean:.18-.38*rake,nod:.18+.18*C(6*t),lookY:.74,turn:.24-.32*rake,tilt:.11*S(5*t),look:.74-rake,L:aim(pos(haft),-1),R:aim(pos(low),1)})
  contact(worker.left,haft,'cangkul');contact(worker.right,low,'batang')
  const placement=E(29.72,30.68)
  board.position.set(28.402,level(28.402)+.074+.605*(1-placement),Z+.681+.97*(1-placement))
  board.rotation.z=grade+.179*(1-placement)
  const lift=1-E(30.65,31.05),brushW=E(30.67,31.14)
  const grease=E(31.21,32.23),retreat=E(32.23,33.62)
  brush.position.set(pole.x+.22*(1-brushW)+.49*retreat,level(pole.x)+.521+.36*(1-brushW)+.32*E(32.25,32.71),Z+1.22-.918*grease-2.27*retreat)
  brush.rotation.x=-.38+.22*S(9*t);brush.rotation.z=.163+.24*S(7*t)
  spread.position.set(pole.x,level(pole.x)+.457,Z+1.22-.46*grease)
  gel.scale.z=.001+grease;spread.visible=t<34.2
  const reach=G(29.56,30.44,32.2,33.14)
  const tx=28.972+.51*retreat
  helper(t,tx,Z+.253-2.32*retreat,t<30.22?'doubt':t<30.85?'talk':t<31.73?'smirk':t<32.69?'grin':'doubt',{
   y:level(tx),scale:.495,run:.64*G(32.18,32.51,33.32,33.65),pitch:.2+.29*reach,lean:.13*S(4*t)-.12*v.body,nod:.14+.22*v.head+.067*C(t*5),
   yaw:-.26-.23*reach,turn:.087+.23*S(5.5*t),tilt:.071*C(5*t),look:-.35+.48*S(6*t),lookY:.53+.42*v.eyes,
   L:aim(pos(plankGrip),-1,lift),R:aim(pos(brushHand),1,brushW,[.55,1.66,.25])})
  if(lift>.999)contact(helper.left,plankGrip,'papan')
  if(brushW>.999)contact(helper.right,brushHand,'oles')
  brush.visible=t>30.68
  const xs=33.592-2.25*E(32.74,35.22)-26.402*E(35.21,39.38)-9.83*E(39.38,45.36)
  const xb=42.072-4.08*E(35.26,37.83)-30.852*E(37.83,42.18)-6.66*E(42.18,50.6)
  const wet=ease(8.2,4.44,xs),wetB=ease(10.7,6.84,xb)
  place(trial,xs,Z-2.28*E(38.65,41.26)-3.18*E(41.26,45.8),t,wet,-.37*E(38.78,40.83))
  place(big,xb,Z,t,wetB,.14*E(42,48))
  big.unfurl(.055+.945*E(40.76,42.39))
  for(let {x,q,log} of rolls){
   const load=ease(x+2.48,x-2.48,xs),large=ease(x+4.11,x-4.11,xb)
   log.rotation.z=load*29.47+large*52.11
   if(x>=27.152&&x<=29.862){
    const a=1-E(30.29,30.85)
    q.position.y=level(x)+.302+.119*a
    q.rotation.x=-.145*a
   }
  }
  // Tow lines drop at the water's edge. The crew steps clear of the keel.
  for(let j=0;j<3;j++){
   const sm=j===0,X=sm?xs:xb,d=j===2?-1:1
   const start=sm?32.58:35.85,end=sm?37.16:40.34
   const moved=E(start,end),pulling=G(start,start+.43,end-.31,end+.06),released=E(end-.16,end+.21)
   const stop=sm?12.65:14.05,x=Math.max(stop,X-(sm?4.02:6.39))+released*.35
   const z=Z+d*(1.77+.62*released),y=level(x)
   const anchor=V(X-(sm?2.194:3.84),level(X-(sm?2.194:3.84))+(sm?1.3:1.94),Z)
   const rope=handles[j]
   rope.position.set(x+.251+.086*S(t*6.21),y+.886-.072*pulling+.083*C(t*7.1),z-d*.201)
   const reach=rope.position.clone().lerp(anchor,.083)
   const a=team[j]
   a(t,x,z,t<start+.12?'doubt':t<start+1.32?'rage':t<end-.44?'talk':'grin',{
    y,scale:.47,yaw:.28+.167*S(t*3+j),run:.81*pulling,
    lean:.13*S(t*5.6+j)+.246*pulling-.059*l.body,pitch:.14*pulling+.011*S(t*3),
    turn:.24*C(t*4)+.22*w.head-.39*l.head,look:.62*C(t*5.6)+.28*w.eyes-.64*l.eyes,
    nod:.132*S(5*t)+.18*w.head-.2*l.head,tilt:.14*S(t*3.1)+.12*l.head,hop:l.hat,
    L:aim(rope.position,-1,1-released,[-.98,2.3,.36]),R:aim(reach,1,1-released,[.81,1.82,.26])})
   if(!released)contact(a.left,rope,'tarik '+j)
   const endPt=rope.position.clone().lerp(anchor,released)
   ties[j](endPt,anchor)
  }
  trials(xs-1.55,Z,t-38.09)
  launch(xb-2.19,Z,t-41.02)
 }
 return {worker,helper,puller:team[0],board,brush,hoe,roller:pole.log,tow:handles[0],small:trial.hull,big:big.hull,move}
}
