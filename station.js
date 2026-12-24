import {enamel,lumber} from './outdoors.js'
import {actorProbes,solid,checkClearance} from './studio/clearance.js'
import {T,V,group,box,rod,cyl,ball,ring,mesh,pi,tau,basic,ease,mix,bump,picture,shadow} from './king/studio.js'
import {gesture} from './studio/direction.js'
import {staff,guest} from './passengers.js'
import {steel,red,teal,cream,light,yellow,navy,badge} from './park.js'
import {controlDeck,loopGauge,steam} from './workbench.js'
import {brass} from './studio/surfaces.js'
const chrome=enamel(0xe9ebe7,.16,.95),bodyPaint=enamel(0x005b60,.235,.48),ochre=enamel(0xe18b15,.27,.36)
const S=Math.sin,C=Math.cos
const point=gesture(.28,{hold:50}),order=gesture(12.93,{hold:43}),pull=gesture(13.63,{hold:27}),reset=gesture(28.01,{hold:23}),brace=gesture(35.09,{hold:37})
const plan=picture(480,480,(g,w,h)=>{
 g.fillStyle='#123664';g.fillRect(0,0,w,h)
 for(let i=0;i<480;i+=24){
  g.fillStyle='#2a5785';g.fillRect(i,0,2,h);g.fillRect(0,i,w,2)
 }
 g.lineWidth=5;g.strokeStyle='#e0f6ff';g.strokeRect(11,11,458,458)
 g.beginPath();g.arc(240,240,170,0,tau);g.stroke()
 g.beginPath();g.moveTo(36,410);g.lineTo(444,410);g.stroke()
},false)
export function station(cast){
 const p=group(cast,-19.35,6.4,9),engineer=staff(p,'worker',3),boss=staff(p,'foreman',6)
 const puff=steam(boss.head)
 controlDeck(p)
 for(let i=-6;i<=6;i++)box(p,lumber(),0,-.115,i*.347,7,.23,.342,.025)
 for(let d of [-1,1]){
  for(let j of [-1,1])cyl(p,teal,3*d,-.5,j*1.8,.16,1)
  for(let j=-2;j<=2;j++)cyl(p,teal,3.3*d,.64,j,.048,1.28)
  for(let y of [.66,1.3])rod(p,brass,V(3.3*d,y,-2.1),V(3.3*d,y,2.1),.069)
 }
 box(p,navy,0,.72,.833,2.68,1.44,.584,.076)
 box(p,bodyPaint,0,1.422,.833,2.78,.29,.714,.081)
 box(p,steel,0,.905,1.151,2.57,.059,.042)
 badge(p,'COMET',.48,.61,1.141,1.17,.29)
 const gauge=loopGauge(p,plan)

 for(let d of [-1,1])for(let j of [-1,1]){

  cyl(p,chrome,.515+d*.307,1.566,.89+j*.166,.038,.04,.038,6)
 }
 box(p,steel,.515,1.572,.89,.8,.038,.422,.018)
 box(p,0x11151c,.515,1.603,.89,.71,.037,.124,.018)
 badge(p,'−    SPEED    +',.574,1.164,1.141,1.15,.23)
 for(let j=0;j<5;j++)box(p,steel,.614,.286+j*.065,1.139,.923,.021,.043)
 for(let y of [1.55,1.69])box(p,brass,-.131,y,1.287,.012,.042,.005)
 const stick=group(p,.515,1.586,.89)
 cyl(stick,steel,0,.37,0,.044,.737)
 const knob=ball(stick,red,0,.73,0,.145)
 ball(p,navy,.515,1.585,.89,.24,.126,.211)
 const leds=[]
 for(let i=0;i<8;i++)leds.push(box(p,light,.07+i*.156,1.408,1.194,.106,.122,.041,.013))
 const alarm=basic(0xff3821)
 const grip=(x,y,z,x0,amt,rest)=>({body})=>{
  let v=V(x-x0,y,z).sub(body.position).applyQuaternion(body.quaternion.clone().invert())
  return V(...rest).lerp(v,amt).toArray()
 }
 const crew=[actorProbes('engineer',engineer),actorProbes('owner',boss)]
 const fixed=[solid('console',p,[2.68,1.44,.584],[0,.72,.833]),solid('blueprint',p,[1.59,1.59,.092],[-1.77,1.682,1.224])]
 let hands,operator
 function update(t){
  let a=point(t),b=order(t),c=pull(t),d=reset(t)
  const speed=ease(14.06,14.59,t)-ease(28.45,28.94,t),ang=.56-speed*1.12
  stick.rotation.z=ang
  leds.forEach((o,i)=>o.material=i<3+5*speed?(i>4?alarm:light):navy)
  let x=.515-.73*S(ang),y=1.586+.73*C(ang)
  let panic=ease(9,10,t)-ease(14.9,15.6,t)+ease(20,21,t)-ease(28.12,28.6,t)
  let gaze=ease(2.13,2.85,t)-ease(12.51,12.98,t)+ease(14.75,15.35,t)-ease(27.89,28.3,t)+ease(29,29.46,t)
  let draw=t<3.2
  const set=ease(.42,1.48,t),reach=1-ease(1.86,2.62,t)
  const pin=gauge(set)
  const rage=ease(13.89,14.41,t)-ease(15.01,15.5,t),slam=bump(t,14.57,.27)
  puff(t,rage)
  const tech=-.53-.17*ease(2,3,t)
  const shift=(body,v)=>v.clone().sub(V(tech,0,0)).sub(body.position).applyQuaternion(body.quaternion.clone().invert())
  const pen=({body})=>{
   const end=V(-.55,1.83,.38).lerp(shift(body,pin),reach)
   end.y+=.32*S(pi*reach); end.x+=.16*S(pi*reach)
   const guide=shift(body,V(-.70,2.24,.81))
   return [...end.toArray(),'relax',0,0,0,guide,reach]
  }
  engineer(t,tech,0,panic>.5?'shock':draw&&t<1.12?'rage':d.body>.25?'smirk':b.body>.4?'panic':'grin',{
   turn:(draw?-.31:.57)-.28*gaze+.14*S(3*t),nod:.18*reach+.03*a.head+.19*d.head-.47*gaze,
   look:draw?-.48+.85*ease(.6,1.68,t):.86,lookY:a.eyes+.83*d.eyes-.89*gaze,
   tilt:.07*S(6*t)+.103*panic,lean:.13*reach+.048*bump(t,1.14,.4)-.253*d.body+.11*b.body,pitch:.21*reach+.123*d.body,hop:.07*b.anticipate,
   L:pen,R:grip(x,y,.991,tech,d.hand,[.52+.19*gaze+.19*set*reach,1.72+.88*gaze+.72*set*reach,.36])})
  boss(t,1.42,0,b.body>.3?(t<14.2?'talk':'rage'):panic>.55?'doubt':t>15&&t<20?'laugh':'smirk',{
   turn:-.42+.105*S(4*t)+.21*c.head,flush:.98*rage,hatOffset:[0,.11*slam,0,-.16*slam],nod:.19*c.head-.37*gaze-.19*b.head+.102*S(12*t)*b.body,tilt:-.14*b.head,
   look:-.8+.61*c.eyes,lookY:-gaze+.91*c.eyes,lean:.23*c.body-.16*b.anticipate-.12*slam,hop:b.hat+.09*rage,pitch:.185*c.body+.05*slam,stance:.23*rage,
   L:grip(x,y,.991,1.42,c.hand,[-.59,1.839,.349]),R:[.68+.38*b.hand-.49*rage,1.69+1.42*b.hand-1.19*rage,.28+.1*rage,rage>.5?'relax':'point',.13]})
  operator=reach===1?engineer.body.children.find(o=>o.name==='hand'):null
  boss.root.visible=t<48
  hands=c.hand===1?boss.body.children.filter(o=>o.name==='hand')[0]:d.hand===1?engineer.body.children.filter(o=>o.name==='hand')[1]:null
 }
 function contacts(report){
  checkClearance(report,crew,fixed)
  report('engineer','boss',engineer.head.getWorldPosition(V()).distanceTo(boss.head.getWorldPosition(V()))-1.26)
  if(operator)report('engineer','gauge pin',.008-operator.getWorldPosition(V()).distanceTo(gauge.tip.getWorldPosition(V())))
  if(hands)report('operator','throttle',.109-hands.getWorldPosition(V()).distanceTo(knob.getWorldPosition(V())))
  for(let [i,a] of [engineer,boss].entries())for(const ft of a.feet)report('operator '+i,'deck',ft.getWorldPosition(V()).y-6.429)
 }
 return {update,contacts}
}
export function bus(cast){
 const p=group(cast),coach=group(p),tires=[]
 shadow(p,0,0,6.6,10)
 box(coach,bodyPaint,0,1.274,0,4.25,1.55,7.43,.33)
 box(coach,ochre,0,1.755,0,4.31,.76,7.49,.25)
 box(coach,cream,0,4.592,0,4.44,.523,7.702,.24)
 box(coach,navy,0,4.34,3.705,2.42,.52,.167,.072)
 badge(coach,'PARK BUS',0,4.34,3.805,2.32,.46)
 box(coach,steel,0,.745,3.734,4.25,.22,.22,.088)
 box(coach,navy,0,1.306,3.717,1.81,.666,.091,.044)
 for(let j=0;j<5;j++)box(coach,steel,0,1.054+.124*j,3.79,1.78,.041,.082)
 box(coach,bodyPaint,0,3,-3.55,4.2,2.5,.179)
 for(let d of [-1,1]){
  for(let i=-3;i<=3;i+=2)box(coach,cream,2*d,3.18,i*1.169,.172,2.43,.173,.044)
  for(let j of [-1,1]){
   let w=group(p,2.038*d,.68,2.29*j);tires.push(w)
   for(let [m,x,r] of [[navy,0,.64],[steel,.028,.42],[teal,.046,.21]])cyl(w,m,d*x,0,0,r,.456).rotation.z=pi/2
  }
  rod(coach,navy,V(d*2,3.82,3.48),V(d*2.51,3.65,3.85),.042)
  box(coach,bodyPaint,2.52*d,3.48,3.856,.35,.68,.21,.083)
  ball(coach,brass,1.565*d,1.37,3.707,.313,.313,.123)
  ball(coach,light,1.565*d,1.37,3.79,.224,.224,.105)
  ball(coach,light,1.65*d,4.55,3.824,.128,.085,.061)
 }
 for(let j=-1;j<3;j++){
  const z=1.61-j*1.46
  box(coach,0x9b3633,0,1.853,z-.38,3.76,.26,.91,.104)
  box(coach,0x9b3633,0,2.308,z-.846,3.76,1.25,.247,.116)
 }
 const glass=new T.MeshPhysicalMaterial({color:0x9cdae4,transparent:true,opacity:.077,roughness:.13,metalness:.21,depthWrite:false})
 box(coach,glass,0,3.196,3.621,3.92,2.19,.032)
 for(let d of [-1,1]){
  box(coach,chrome,d*1.953,3.234,3.615,.073,2.22,.078,.026)
  box(coach,navy,d*1.887,3.197,3.602,.048,2.22,.063)
  box(coach,glass,d*2,3.165,0,.03,2.23,6.81)
  rod(coach,navy,V(d*1.52,2.13,3.796),V(d*.98,2.38,3.744),.021)
  rod(coach,navy,V(d*1.39,2.284,3.744),V(d*.49,2.435,3.744),.033)
  cyl(coach,chrome,d*1.52,2.13,3.789,.06,.05).rotation.x=pi/2
  for(let i=0;i<7;i++)box(coach,chrome,d*(.086+i*.126),1.307,3.788,.019,.625,.081)
  box(coach,chrome,d*1.36,.723,3.784,.148,.452,.243,.052)
  box(coach,navy,d*1.36,.727,3.922,.102,.305,.033,.013)
  for(let k of [-1,1])ring(coach,k===1?chrome:navy,d*1.565,1.37,3.787,.304+.032*k,.018).rotation.x=0
  box(coach,chrome,d*2.143,1.586,0,.05,.073,7.09)
  box(coach,chrome,d*2.143,1.016,0,.041,.056,7.01)
  for(let i=0;i<23;i++)cyl(coach,steel,d*2.149,1.45,(i-11)*.302,.03,.031,.03,8).rotation.z=pi/2
  for(let j of [-1,1])box(coach,navy,d*(1.78+j*.064),1.964,3.723,.066,.052,.053)
 }
 box(coach,chrome,0,2.094,3.717,3.99,.082,.117,.035)
 box(coach,navy,0,2.19,3.624,3.86,.055,.076)
 badge(coach,'P  037',0,.816,3.881,.806,.209,'#f4cb64','#141923')
 const people=[guest(coach,5,0xf78717),guest(coach,4,0x5a469e)]
 let yaw,active
 function update(t){
  active=t
  yaw=.91-.56*ease(31.7,35.47,t)-1.32*ease(34.72,38.45,t)
  p.position.set(18+10*C(yaw),0,14-10*S(yaw));p.rotation.y=yaw
  const slide=ease(35.21,36.1,t)-ease(36.65,37.57,t)
  coach.rotation.z=-.055*slide;coach.position.y=.026*S(16*t)
  tires.forEach(w=>w.rotation.x=-yaw*15.625)
  for(let i=0;i<2;i++){
   const a=people[i],b=brace(t-i*.22)
   a(t,i?.613+.227*slide:-.891+.529*slide,i?2.452:2.519,slide>.3?i?'shock':'panic':t>36.93?'laugh':i?'doubt':'grin',{
    y:1.982-.738*a.fit.hem,scale:.738,seated:true,lean:i?-.315*slide:-.963*slide,pitch:i?-.076:.53*slide,
    nod:.123*S(4*t)+.12*slide,turn:(i?-1:1)*(.17+.399*b.head),look:i?-1:1,hop:.079*b.settle,
    tilt:.085*S(4*t)-.23*slide,lookY:i?slide:-slide,
    L:[-.61-.118*b.hand,1.78+1.18*b.hand,.627],R:[.56,1.92+.272*slide,.65],kick:slide*.49})
   a.ground.visible=false
  }
 }
 function contacts(report){
  const pts=people.map(a=>a.head.getWorldPosition(V()))
  report('bus passenger','neighbour',pts[0].distanceTo(pts[1])-.92)
  for(let j=0;j<2;j++)report('bus rider '+j,'roof',4.2-pts[j].y-.53)
 }
 return {update,contacts,get yaw(){return yaw},target:()=>coach.localToWorld(V(.478*(ease(35.17,36.04,active)-ease(36.67,37.48,active)),2.87,2.551))}
}
