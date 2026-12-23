import {cockpit} from './pilots.js'
import {T,V,group,box,cyl,ball,mesh,ring,rod,pi,tau,flat,art,basic,clip,ease,bump,stroke,random} from './king/studio.js'
import {disc,hoop,bubbles,glow} from './optics.js'
import {metal,skin,bridge,screw,edge,rubber,inox,bronze,paint,print,white,gold} from './alloy.js'
export const X=4.12
const rnd=random(71)
export function hullY(t,r){
 const wave=.067*Math.sin(2.38*t)+.034*Math.cos(4.12*t)
 return r?-.313-9.687*ease(18.91,23.61,t)+ease(27.58,29.53,t)+ease(29.8,30.41,t)+ease(30.61,31.09,t)+6.687*ease(31.6,38.04,t)+wave*(1-ease(18,19.4,t)+ease(38,39,t)):
 -.313+4.05*(1-ease(2.84,5.17,t))-.116*bump(t,4.64,1.24)-8.82*ease(45.95,50.87,t)-.867*ease(50.13,55.4,t)+9.687*ease(65.68,69.61,t)+.153*bump(t,69.08,1.19)+wave*(ease(4.93,6,t)-ease(41,43,t)+ease(69,70,t))
}
function hoist(g,r){
 const rig=group(g)
 for(let d of [-1,1]){
  const a=group(rig,r?d*.49:d*1.36,0,r?1.96:0)
  cyl(a,edge,0,9,0,.018,18)
  cyl(a,paint[r],0,.165,0,.055,.207)
  ring(a,inox,0,.02,0,.061,.013).rotation.x=0
  if(!r)box(g,rubber,d*1.36,.717,0,.183,.122,.106,.033)
 }
 return rig
}
function thruster(g){
 const unit=group(g,0,0,1.96)
 const hook=hoist(g,1)
 const fan=screw(unit,1,5,.778)
 for(let j of [-1,1]){
  ring(unit,edge,0,j*.164,0,.82,.045)
  ring(unit,inox,0,j*.195,0,.82,.015)
  box(g,edge,j*.51,-.242,.966,.17,.18,.826,.03)
  box(unit,paint[1],j*.499,.175,0,.15,.109,.102,.021)
 }
 const wall=cyl(unit,paint[1],0,0,0,.822,.312,.822,80)
 wall.geometry=new T.CylinderGeometry(.824,.824,.312,80,1,true);wall.material=wall.material.clone();wall.material.side=T.DoubleSide
 for(let i=0;i<4;i++){
  let a=group(unit);a.rotation.y=i*pi/2
  box(a,edge,.46,-.184,0,.71,.034,.074,.016)
 }
 // A matching port-side drive cancels the roll moment during a vertical dive.
 const port=group(g);port.scale.z=-1
 const twin=unit.clone(),portHook=hook.clone()
 port.add(twin,portHook)
 const twinFan=twin.children[0]
 for(let j of [-1,1])box(port,edge,j*.51,-.242,.966,.17,.18,.826,.03)
 const jet=bubbles(unit,105),otherJet=bubbles(twin,105)
 return {unit,pose(t,y){
   unit.position.y=-.244+4.19*(1-ease(10.32,12.54,t))
   unit.visible=t>8.85
   hook.position.y=unit.position.y+.299+10*ease(12.56,14.29,t)
   hook.visible=unit.visible&&t<14.3
   fan.rotation.y=.138+1.11*ease(11.9,13.55,t)+13.18*Math.max(0,Math.min(6.56,t-18.62))+3.65*ease(25.18,25.97,t)
   const power=ease(18.68,19.29,t)-ease(25.24,26,t)
   twin.position.y=unit.position.y;portHook.position.y=hook.position.y;portHook.visible=hook.visible
   twin.visible=unit.visible;twinFan.rotation.y=fan.rotation.y
   for(const bubblesOf of [jet,otherJet])bubblesOf(i=>{let u=(t*1.4+i*.231)%1;return [Math.cos(i*24)*(.17+(i%21)*.03+.3*u),.13+u*2.29,Math.sin(i*24)*.55,.09*power*Math.sin(pi*u)]})
 }}
}
function chamber(g,x,w,trim){
 const a=group(g,x,-.073,.154)
 const h=.661
 box(a,rubber,0,0,-.145,w+.06,h+.064,.36,.04)
 box(a,edge,0,0,.025,w,h,.067,.02)
 const mat=metal(0x8a9fa5,.48,.45)
 for(let k=0;k<6;k++)box(a,mat,(k-2.5)*w/6,0,.065,w/6-.006,h-.036,.03,.012)
 for(let j of [-1,1]){
  box(a,inox,0,j*h/2,.24,w+.037,.04,.086,.007)
  box(a,inox,j*w/2,0,.24,.045,h+.036,.086,.006)
 }
 for(let k=0;k<=10;k++)box(a,white,-w/2+.063,-.28+k*.056,.298,k%2?.053:.092,.009,.009)
 const fluid=box(a,metal(0x009ecc,.17,.24,{emissive:0x035f92,transparent:true,opacity:.88,depthWrite:false}),0,0,.137,w-.053,1,.105)
 const meniscus=box(a,basic(0x8effff),0,0,.207,w-.046,.014,.042)
 const air=print(a,.018,0,.107,1.38,.165,'TRAPPED AIR')
 const gas=bubbles(a,42)
 return fill=>{
  const u=fill*.625
  air.visible=!trim&&fill<.45;air.position.y=u/2
  fluid.scale.y=Math.max(.001,u);fluid.position.y=-.313+u/2
  meniscus.position.y=-.313+u
  gas(i=>{const v=(i*.618+fill*.6)%1;return [(i*.372%1-.5)*(w-.095),-.314+v*u,.22,.03*Math.sin(v*pi)*fill]})
 }
}
function ballast(g){
 const inner=group(g),lift=hoist(g,0)
 const main=chamber(inner,.104,1.97,false),trim=chamber(inner,-1.47,.717,true)
 box(inner,rubber,-.38,-.04,-.245,3.65,1.13,.155,.06)
 const airPack=group(inner,-.43,.345,.267)
 for(let d of [-1,1]){
  const m=group(airPack,.49*d,0,0);m.rotation.z=pi/2
  cyl(m,paint[0],0,0,0,.079,.77)
  for(let s of [-1,1]){ball(m,edge,0,s*.382,0,.08);cyl(m,inox,0,s*.266,0,.09,.036)}
 }
 box(airPack,rubber,0,0,.095,1.17,.118,.014,.005)
 print(airPack,0,0,.104,1.11,.107,'COMPRESSED AIR','#f1cb57')
 const valve=group(g,-.875,.666,.052)
 cyl(valve,rubber,0,0,0,.189,.123);cyl(valve,inox,0,.049,0,.152,.052)
 cyl(valve,basic(0x071823),0,.08,0,.124,.027)
 ring(valve,bronze,0,.084,0,.139,.013)
 const lid=group(valve,-.141,.105,0)
 cyl(lid,paint[0],.141,.006,0,.149,.048)
 cyl(lid,edge,.141,.046,0,.071,.038)
 for(let j=0;j<8;j++)cyl(lid,inox,.141+.121*Math.sin(j*pi/4),.036,.121*Math.cos(j*pi/4),.011,.012,.011,6)
 const pipe=group(inner)
 stroke(pipe,bronze,.038,[-.876,.49,.06],[-.876,.22,.06],[-.876,.125,.277],[-.62,.125,.303])
 for(let y of [-.25,.03,.315]){
  rod(inner,bronze,V(-1.11,y,.347),V(-.919,y,.347),.029)
  disc(inner,edge,-1.04,y,.347,.069,.107);disc(inner,inox,-1.04,y,.41,.034,.022)
 }
 const ports=[],drills=[],waterJets=[],shavings=[]
 const base=group(g,0,-.724,.077)
 box(base,edge,0,-.877,0,1.61,.133,.371,.033)
 for(let j=0;j<13;j++)box(base,j%2?rubber:gold,-.706+j*.117,-.874,.187,.109,.114,.009).rotation.z=.23
 for(let d of [-1,1]){
   const x=d*.52,port=group(g,x,-.708,.077)
   cyl(port,edge,0,-.005,0,.163,.046)
   ring(port,inox,0,-.028,0,.133,.017)
   const hole=cyl(port,basic(0x030b13),0,-.032,0,.118,.014)
   ports.push(hole)
   for(let i=0;i<10;i++)cyl(port,inox,.152*Math.sin(i*pi/5),-.031,.152*Math.cos(i*pi/5),.009,.013,.009,6)
   cyl(inner,bronze,x,-.486,.077,.096,.17)
   cyl(inner,inox,x,-.471,.077,.112,.043)
   const drill=group(base,x,0,0),bit=group(drill)
   cyl(drill,rubber,0,-.738,0,.13,.402)
   cyl(drill,paint[0],0,-.509,0,.174,.253)
   for(let i=0;i<6;i++)ring(drill,rubber,0,-.387-.025*i,0,.175,.009)
   cyl(bit,edge,0,-.345,0,.094,.087,.14)
   cyl(bit,inox,0,-.179,0,.061,.272)
   cyl(bit,edge,0,-.036,0,.009,.087,.068)
   for(let i=0;i<2;i++){
    let pt=Array.from({length:37},(_,j)=>V(.061*Math.sin(j*.26+i*pi),-.31+j*.0073,.061*Math.cos(j*.26+i*pi)))
    mesh(bit,new T.TubeGeometry(new T.CatmullRomCurve3(pt),38,.012,6,false),bronze)
   }
   const spark=glow(drill,0,0,.07,.34,0xffb642)
   drills.push({drill,bit,spark})
   for(let k=0;k<22;k++){const dot=box(base,k%3?inox:basic(0xffbf73),0,0,0,.005,.039,.006);shavings.push({dot,d,u:rnd(),z:rnd(),x:rnd()})}
 }
 const vent=bubbles(g,80),stream=bubbles(g,102),pump=bubbles(g,39)
 const streaks=[]
 for(let i=0;i<28;i++)streaks.push(cyl(g,basic(i%3?0x7aefff:0xffffff,{transparent:true,opacity:.47,depthWrite:false}),0,0,0,.006,.093,.001,6))
 const turn=group(inner,-1.429,-.432,.23)
 disc(turn,edge,0,0,0,.132,.152);hoop(turn,inox,0,0,.083,.096,.014)
 box(turn,gold,0,0,.106,.162,.032,.016)
 stroke(inner,bronze,.027,[-1.48,-.35,.21],[-1.593,-.44,.21],[-1.63,-.52,.18],[-1.63,-.66,.1])
 cyl(g,edge,-1.63,-.681,.092,.064,.052)
 const spray=Array.from({length:46},()=>glow(g,0,0,0,.1,0xe5faff))
 return {base,drills,pose(t,y){
  const show=ease(37.59,38.77,t)-ease(53.38,54.22,t)+ease(62.29,63.18,t)-ease(67.11,68.09,t)
  const fill=.004+.992*(ease(44.43,48,t)-ease(64.13,67.86,t))
  const loading=ease(44.46,44.99,t)-ease(47.62,48.13,t)
  const blow=ease(64.18,64.94,t)-ease(67.58,68.18,t)
  const adjust=ease(50.98,51.45,t)-ease(53.09,53.57,t)
  const air=ease(43.11,43.73,t)-ease(46.58,47.56,t)
  const open=ease(42.31,43.21,t)-ease(61.63,62.27,t)
  lift.position.y=.828+9*ease(5.08,6.94,t);lift.visible=t<7
  inner.visible=show>.001
  main(fill);trim(.85-.354*ease(51.03,53.46,t))
  lid.rotation.z=1.71*open;turn.rotation.z=-16*Math.max(0,Math.min(2.46,t-51.01))
  base.visible=t<3.31;base.position.x=-5*ease(1.63,2.55,t)
  drills.forEach(({drill,bit,spark},i)=>{
    let u=t-i*.608
    drill.position.y=-.214+.256*ease(-.12,.31,u)-.291*ease(.749,1.099,u)
    bit.rotation.y=t*37
    spark.material.opacity=.51*bump(u,.18,.65)
    ports[i].scale.setScalar(.001+.999*ease(.195,.71,u))
  })
  for(let {dot,d,u,x,z} of shavings){
    const a=(t+u*.37)% .37
    dot.visible=bump(t-(d>0?.608:0),.21,.68)>.1
    dot.position.set(d*.52+(.076+a*1.35)*(x-.5),-.035-a*a*5,.06+a*z)
    dot.rotation.set(a*22,u*12,x+a*18)
  }
  spray.forEach((s,i)=>{
   const v=(t*1.84+i*.724)%1,spread=.055+v*.24
   s.visible=air>.001&&y>-.76
   s.position.set(-.875+v*.18+spread*Math.sin(i*31+t),.805+v*1.16,.07+spread*Math.cos(i*23+t))
   s.material.opacity=air*(1-v)*.22
   s.scale.set(.087+v*.52,.19+v*.6,1)
  })
  vent(i=>{const v=(t*1.77+i*.717)%1;return [-.875+(.1+v*.33)*Math.cos(i*35+t*2),.759+v*1.53,.08+.138*Math.sin(i*19),.051*Math.sin(v*pi)*air*clip((-y-.76-v*1.53)*6)]})
  const sign=t<60?1:-1,active=loading+blow
  stream(i=>{const v=(t*1.52+i*.571)%1;return [(i%2?1:-1)*.52+(.057+.198*v)*Math.sin(i*78+t),-1.246+sign*(v-.5)*1.04,.11+.116*Math.sin(i*31),.065*Math.sin(v*pi)*active]})
  streaks.forEach((s,i)=>{
   let v=(t*1.57+i*.719)%1
   s.position.set((i%2?1:-1)*.52+.097*Math.sin(i*2),-1.24+sign*(v-.5)*.97,.172+.074*Math.cos(i));s.scale.setScalar(Math.max(.001,active*Math.sin(v*pi)));s.visible=active>.01
  })
  pump(i=>{let v=(t*1.25+i*.491)%1;return [-1.63-.11*v+.06*Math.sin(i*62),-.7-v*.81,.142+.08*Math.sin(i),.052*Math.sin(v*pi)*adjust]})
  return show
 }}
}
export function vessel(cast,r){
 const g=group(cast),finish=skin(g,r);bridge(g,r)
 const system=r?thruster(g):ballast(g),crew=cockpit(g,r)
 const signal=group(g,1.35,.74,0)
 cyl(signal,edge,0,0,0,.069,.11);ball(signal,basic(r?0xff3512:0xffd55e),0,.07,0,.057)
 const beacon=glow(signal,0,.083,.04,.53,r?0xff360d:0xffc441)
 const bow=group(g,2.72,.13,.561)
 disc(bow,edge,0,0,0,.096,.078);disc(bow,basic(0xdef5ff),0,0,.043,.068,.015)
 const lamp=glow(bow,0,0,.06,.74,0x96deff)
 return {g,system,crew,pose(t){
   crew.pose(t)
   const y=hullY(t,r)
   g.position.set(r?X:-X,y,0)
   beacon.material.opacity=.14+.68*Math.pow(.5+.5*Math.cos(t*6.48),8)
   lamp.material.opacity=.47+.27*clip(-y)
   finish(t,y,system.pose(t,y)||0)
 }}
}
