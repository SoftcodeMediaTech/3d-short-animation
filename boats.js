import {T,V,group,box,cyl,ball,rod,pi,tau,art,ring,mesh,flat,stroke,basic,clip,ease,bump,random} from './king/studio.js'
import {ink,steel,ivory,cyan,glow,hoop,disc,arrow,label,bubbles} from './optics.js'
import {brass,lacquer} from './studio/surfaces.js'
import {person} from './studio/actors.js'
import {gesture} from './studio/direction.js'
import {hullY,ballast} from './ballast.js'
const listen=gesture(13.65,{hold:92}),tease=gesture(16.22,{hold:42}),brake=gesture(24.93,{hold:32}),panic=gesture(27.64,{hold:115}),plunge=gesture(18.6,{hold:63})
const drilling=gesture(.14,{hold:58}),venting=gesture(41.55,{hold:44}),trim=gesture(50.45,{hold:70}),proud=gesture(59.38,{hold:35}),seal=gesture(61.39,{hold:46}),wave=gesture(68.17,{hold:88})
export function vessel(cast,r){
 const g=group(cast),c=r?0xe33325:0xffab05,paint=lacquer(c),dark=basic(0x0b1d36)
 const x=r?3.85:-3.85
 const skin=mesh(g,new T.CapsuleGeometry(1.23,2.95,12,40),paint,0,0,-.16)
 skin.rotation.z=pi/2;skin.castShadow=true;skin.receiveShadow=true
 for(let d of [-1,1]){
  for(let k=0;k<2;k++){let band=ring(g,k?brass:ink,d*(1.53+k*.074),0,-.16,1.225,k?.018:.047);band.rotation.z=pi/2}
  let fin=box(g,paint,-2.34,d*.77,-.14,.89,.9,.26,.12);fin.rotation.z=d*.41
  box(g,ink,-2.64,d*.92,-.15,.17,.57,.27,.04).rotation.z=d*.41
 }
 const tail=group(g,-2.92,0,-.16)
 cyl(tail,steel,.14,0,0,.14,.64).rotation.z=pi/2
 const vane=group(tail)
 for(let k=0;k<4;k++){let blade=group(vane);blade.rotation.x=k*pi/2;ball(blade,brass,0,.37,0,.073,.312,.174).rotation.y=.66}
 ring(tail,ink,0,0,0,.737,.053).rotation.z=pi/2
 ball(tail,brass,-.13,0,0,.16)
 const port=group(g,.56,.136,1.12)
 disc(port,paint,0,0,-.28,1.087,.59);disc(port,dark,0,0,.03,.95,.12)
 hoop(port,ink,0,0,.22,.984,.141);hoop(port,brass,0,0,.294,.87,.04)
 for(let i=0;i<16;i++)disc(port,brass,Math.cos(i*pi/8)*.992,Math.sin(i*pi/8)*.992,.362,.041,.034)
 const driver=person(port,r?'foreman':'worker',r,{color:r?0xbc3024:0x217bba})
 driver.ground.visible=false
 const panel=group(port,0,-.485,.54)
 box(panel,steel,0,0,0,1.44,.32,.178,.08)
 box(panel,ink,0,.027,.093,1.27,.226,.036,.035)
 for(let k=0;k<4;k++)disc(panel,basic(k===0?0xff5331:0x57ffdb),-.49+k*.118,.04,.121,.033,.021)
 const button=ball(panel,basic(0xff5b39),.44,.166,-.139,.092,.046,.092)
 const pulse=glow(panel,.44,.185,.019,.47,0xffab2c)
 const glass=mesh(port,new T.SphereGeometry(.863,32,20,0,tau,0,pi/2),basic(0x77eeff,{transparent:true,opacity:.054,depthWrite:false}),0,0,.37)
 glass.rotation.x=pi/2;glass.scale.set(1,.55,1)
 for(let k of [0,1])mesh(port,new T.TorusGeometry(.775-.068*k,.018,6,20,.57-.23*k),basic(0xffffff,{transparent:true,opacity:.61,depthWrite:false}),0,0,.61+.065*k).rotation.z=1.88
 const lamp=group(g,2.34,-.02,.45)
 disc(lamp,ink,0,0,0,.288,.26);hoop(lamp,brass,0,0,.139,.224,.054)
 ball(lamp,basic(0xffedb2),0,0,.161,.214,.214,.075)
 glow(lamp,0,0,.26,1.68,0xffd370)
 for(let i=0;i<5;i++)ball(g,brass,1.85,-.54+i*.25,.992,.047)
 const pod=group(g,0,1.19,-.19)
 box(pod,ink,0,0,0,1.65,.31,.92,.15)
 box(pod,paint,0,.17,0,1.49,.43,.784,.155)
 for(let i=0;i<4;i++)box(pod,ink,-.43+i*.287,.19,.39,.178,.121,.064,.032)
 let rotor,shaft,bubbleJet,mech,hoist
 if(!r){
  stroke(pod,brass,.14,[.18,.3,0],[.18,.81,0],[.28,1,0],[.69,1,0])
  cyl(pod,ink,.715,1,0,.202,.236).rotation.z=pi/2;ball(pod,cyan,.83,1,0,.04,.155,.155)
  mech=ballast(g,paint)
 }else{
  hoist=group(pod,0,0,0)
  cyl(hoist,ink,0,10,0,.033,19.8)
  box(hoist,0xf57718,0,.47,0,.47,.58,.29,.066)
  for(let k of [-1,0,1])box(hoist,ink,0,.47+.149*k,.148,.42,.057,.016).rotation.z=.22
  for(let k of [-1,1])rod(hoist,steel,V(.13*k,.32,0),V(.17*k,-.042,0),.057)
  shaft=group(pod,0,.4,0)
  cyl(shaft,steel,0,.28,0,.173,.65)
  cyl(shaft,brass,0,.37,0,.191,.143)
  rotor=group(shaft,0,.67,0)
  for(let i=0;i<4;i++){
   const blade=group(rotor);blade.rotation.y=i*pi/2
   const o=ball(blade,lacquer(0xffbd39),1.16,0,0,1.08,.084,.358);o.rotation.x=.55
   const tip=ball(blade,ivory,1.99,0,0,.118,.084,.227);tip.rotation.x=.55
  }
  ball(rotor,ink,0,0,0,.344,.28,.344);ball(rotor,brass,0,.19,0,.213,.115,.213)
  bubbleJet=bubbles(g,90)
  for(let i=0;i<3;i++)box(g,steel,-1.97+i*.163,0,.981,.087,.55,.11,.042).rotation.z=-.19
  for(let i of [-1,1]){
   rod(g,steel,V(i*1.42,-.8,.07),V(i*1.64,-1.48,.07),.096)
   box(g,ink,i*1.64,-1.46,.07,.31,.171,1.42,.077)
  }
 }
 const display=group(g,r?-.994:1.965,r?.05:-.57,r?1.263:1.053)
 const w=r?1.04:1.06
 box(display,steel,0,0,0,w,.52,.116,.045);box(display,ink,0,0,.066,w-.066,.434,.063,.036)
 const levels=Array.from({length:11},(_,j)=>label(display,0,0,.107,w-.09,.399,j+' m',j===10?'#5cffbd':'#ffffff'))
 const forces=group(g),arrows=[arrow(forces,0x48ffe6),arrow(forces,0xff6843)]
 arrows[1].rotation.z=pi
 const clock=group(g,0,3.14,.91)
 box(clock,ink,0,0,0,2.65,.89,.183,.15)
 box(clock,steel,0,0,.1,2.48,.755,.056,.09)
 box(clock,ink,0,0,.145,2.37,.654,.056,.05)
 const times=Array.from({length:61},(_,j)=>label(clock,0,0,.19,2.29,.68,j===60?'01:00':'00:'+String(j).padStart(2,'0'),j===60?'#56ffbb':'#ffec97'))

 function pose(t){
  const y=hullY(t,r)
  g.position.set(x,y,0)
  const idx=Math.max(0,Math.round(-y))
  levels.forEach((a,i)=>a.visible=i===idx)
  const timer=r?ease(23.38,23.85,t)-ease(27.76,28.29,t):ease(56.35,56.88,t)-ease(61.06,61.55,t)
  clock.visible=timer>.001;clock.scale.setScalar(Math.max(.001,timer))
  const seconds=r?Math.min(3,Math.max(0,Math.floor(t-24.44))):Math.round(3*ease(56.72,57.36,t)+27*ease(57.86,58.22,t)+30*ease(58.87,59.28,t))
  times.forEach((o,j)=>o.visible=j===seconds)
  const weight=r?ease(31.6,32.23,t)-ease(34.06,34.66,t):ease(53.04,53.71,t)-ease(56.06,56.75,t)
  forces.visible=weight>0;forces.scale.setScalar(Math.max(.0001,weight))
  arrows[0].position.set(1.64,1.25,1.32);arrows[1].position.set(1.64,-1.39,1.32)
  arrows[0].scale.set(1.52,r?2.8:1.93,1);arrows[1].scale.set(1.52,r?1.33:2.81-.88*ease(53.69,55.56,t),1)
  if(r){
   const lowered=ease(10.22,12.4,t)
   shaft.position.y=.4+4.82*(1-lowered)-.088*bump(t,12.33,.39)
   hoist.position.y=shaft.position.y+1.01+10*ease(12.43,13.88,t)
   hoist.visible=t<14.04
   rotor.rotation.y=.24+2.77*ease(10.22,12.4,t)+5*ease(12.44,14,t)+17*Math.max(0,Math.min(t-18.63,6.68))+3.68*ease(25.31,25.97,t)
   const strength=ease(18.68,19.34,t)-ease(25.37,26.07,t)
   bubbleJet(i=>{let u=(t*1.25+.1324*i)%1;return [Math.cos(i*27)*(1.88+.47*u),2.27+u*4,Math.sin(i*27)*1.75,.154*Math.sin(pi*u)*strength]})
  }else mech.pose(t)
  const d=r?(t<16?listen:t<18.56?tease:t<24?plunge:t<27.6?brake:panic):(t<10?drilling:t<41?listen:t<50?venting:t<56?trim:t<61?proud:t<67?seal:wave)
  const v=d(t),p=v.hand
  const talk=r&&t>=16.29&&t<18.56,press=d===brake||d===venting||d===trim||d===seal||d===drilling
  const joy=d===wave||d===proud
  const state=r?(t>=15.15&&t<16.29?'laugh':talk?(Math.sin(t*31)>-.38?'talk':'smirk'):t>27.63?(t<29.42?'shock':'panic'):t>24.3?'doubt':t>13.6&&t<15.15?'doubt':'grin'):joy?'grin':press&&v.eyes>.3?'doubt':t<19?'smirk':'grin'
  const scale=.432,yy=-1.178
  const reach=press?p*(d===trim?.84+.16*Math.sin(t*9):1):0
  const panicPose=d===panic?p:0
  const left=d===tease?p:d===listen?.52*p:0
  driver(t,0,.196,state,{y:yy,scale,look:(r?-1:1)*v.eyes*(press?-.16:.72),lookY:press?.75*v.eyes:.14,turn:(r?-.46:.22)*v.head,nod:(press?.23:-.08)*v.head,lean:(r?.062:-.059)*v.body,tilt:talk?.126:.061*v.head,hop:v.hat,flush:panicPose*.74,
   L:[-.79-.61*left-.16*panicPose,2.01+.53*left+1.21*panicPose,.47,left>.6?'point':'relax',left*1.35],
   R:({body})=>{
    const end=V(.44,-.282-yy,.401-.196).divideScalar(scale).sub(body.position).applyQuaternion(body.quaternion.clone().invert())
    const arm=V(.84+(joy?.23*p*Math.sin(12*t):0),2.07+(joy?1.11:0)*p+1.08*panicPose,.41).lerp(end,reach)
    arm.y+=.37*Math.sin(pi*reach);return arm.toArray()
   }})
  pulse.material.opacity=.16+.65*reach;button.material.color.set(reach>.86?0x57ff9c:0xff4630)
 }
 return {g,driver,pose,panel,mech,shaft}
}
