import {T,V,group,box,cyl,ball,rod,pi,tau,art,ring,mesh,flat,stroke,basic,clip,ease,bump} from './king/studio.js'
import {ink,steel,ivory,cyan,glow,hoop,disc,arrow,label,bubbles} from './optics.js'
import {brass,lacquer} from './studio/surfaces.js'
export const hullY=(t,r)=>r?
 .24-10.24*ease(18.94,23.56,t)+3*ease(27.49,32.22,t)+7.24*ease(31.5,38.6,t)+.062*Math.sin(t*3)*(1-ease(18,19,t)+ease(38.6,39,t)):
 .24+3.4*(1-ease(2.96,5.13,t))-.28*bump(t,4.62,1.1)-9.31*ease(45.91,50.86,t)-.93*ease(50.1,55.44,t)+10.24*ease(65.8,69.87,t)+.27*bump(t,69.09,1.19)+.056*Math.sin(3.4*t)*(ease(5,6,t)-ease(41,44,t)+ease(69,70,t))
const water=basic(0x00b5fb),crest=basic(0xb2ffff),air=basic(0xffe7a3),dark=basic(0x091531)
function chamber(p,x,y,w,h,paint){
 const a=group(p,x,y,1.03)
 box(a,ink,0,0,0,w+.19,h+.18,.58,.088)
 box(a,brass,0,0,.276,w+.092,h+.09,.082,.038)
 box(a,air,0,0,.32,w,h,.03)
 const gas=bubbles(a,26)
 const airLabel=label(a,0,0,.386,.91,.383,'AIR','#8e4c1d')
 airLabel.visible=w>1
 const fluid=box(a,water,0,0,.355,w,.99,.025)
 const surface=box(a,crest,0,0,.372,w,.036,.01)
 for(let i=1;i<7;i++)box(a,ink,-w*.5+.06,h*(i/7-.5),.39,i%2?.09:.15,.022,.02)
 const cover=group(a,0,h*.5,.42)
 box(cover,paint,0,-h/2,0,w+.068,h+.059,.046,.02)
 for(let d of [-1,1])for(let k of [-1,1])disc(cover,brass,d*(w*.5-.072),-h/2+k*(h*.5-.068),.03,.032,.025)
 return {a,set(t,fill,open){
  const height=h*fill
  airLabel.visible=w>1&&fill<.55&&open>.94
  airLabel.position.y=height/2
  gas(i=>{
   let v=(i*.238+t*.67)%1
   return [(i*.737%1-.5)*(w-.11),-h/2+height+v*(h-height),.378,.116*(1-fill)*Math.sin(v*pi)*open]
  })
  fluid.scale.y=Math.max(.002,height);fluid.position.y=(height-h)/2
  surface.position.y=height-h/2;surface.visible=fill>.015&&fill<.985
  cover.scale.y=Math.max(.001,1-open);cover.visible=open<.999
 }}
}
export function ballast(sub,paint){
 const main=chamber(sub,0,-1.12,2.33,.83,paint),trim=chamber(sub,-1.79,-.86,.61,.91,paint)
 label(trim.a,0,.63,.45,.8,.26,'TRIM','#ffffff','#15293b')
 const ports=[],streams=[],bores=[]
 const press=group(sub,0,-1.65,1.12)
 box(press,steel,0,-1.24,0,1.96,.23,.55,.04)
 for(let i=0;i<7;i++)box(press,0xffac12,-.81+.27*i,-1.24,.28,.14,.21,.018).rotation.z=-.38
 for(let d of [-1,1]){
  const x=d*.646,a=group(sub,x,-1.641,1.126)
  cyl(a,steel,0,-.025,0,.236,.118)
  ring(a,brass,0,-.081,0,.204,.053)
  const port=cyl(a,dark,0,-.09,0,.173,.045)
  ports.push(port)
  const drill=group(press,x,0,0)
  cyl(drill,ink,0,-.83,0,.203,.52)
  cyl(drill,0xf37818,0,-.99,0,.26,.33)
  cyl(drill,brass,0,-.56,0,.146,.17,.2)
  const bit=group(drill,0,-.48,0)
  cyl(bit,steel,0,.163,0,.109,.33)
  cyl(bit,brass,0,.368,0,.01,.118,.116)
  for(let k=0;k<3;k++){
   const pts=Array.from({length:15},(_,i)=>V(.111*Math.cos(i*.36+k*tau/3),i*.023,.111*Math.sin(i*.36+k*tau/3)))
   mesh(bit,new T.TubeGeometry(new T.CatmullRomCurve3(pts),19,.019,5,false),ivory)
  }
  const spark=glow(drill,0,-.091,.15,.85,0xffcd60)
  bores.push({drill,bit,spark})
  const a1=arrow(sub,0x65faff,.78)
  const a2=arrow(sub,0x74ffff,.78)
  const tube=cyl(sub,basic(0x21efff,{transparent:true,opacity:.63,depthWrite:false}),x,-2.23,1.14,.122,1.37,.2)
  streams.push({a1,a2,tube,x})
 }
 const pipe=0xca6621
 stroke(sub,pipe,.092,[-1,-.65,1.22],[-1,.34,1.23],[-1,1.12,1.13],[-1,1.54,1.1])
 for(let y of [-.43,.43,.86,1.42])cyl(sub,brass,-1,y,1.21,.146,.085)
 const top=group(sub,-1,1.54,1.1)
 cyl(top,ink,0,.03,0,.229,.101)
 const lid=group(top,-.202,.095,0)
 cyl(lid,0xe33224,.202,0,0,.226,.083);ball(lid,brass,.202,.044,0,.09,.042,.09)
 const valve=group(sub,-1,.64,1.4)
 hoop(valve,0xff312a,0,0,0,.246,.052)
 for(let k=0;k<3;k++)box(valve,0xd62817,0,0,0,.48,.04,.057).rotation.z=k*pi/3
 disc(valve,brass,0,0,.035,.077,.09)
 const tank=group(sub,-1.92,.55,.919)
 cyl(tank,0x1b74be,0,0,0,.244,1);for(let d of [-1,1]){ball(tank,0x157ac1,0,.498*d,0,.244,.18,.244);cyl(tank,brass,0,.33*d,0,.262,.073)}
 label(tank,0,0,.25,.46,.23,'AIR')
 stroke(sub,pipe,.064,[-1.92,1.18,.92],[-1.86,1.28,.93],[-1.3,1.23,1.09],[-1.18,.31,1.22],[-1,.14,1.22])
 const vent=bubbles(sub,59),jets=bubbles(sub,65),mist=bubbles(sub,27)
 const signs=[arrow(sub,0xffdb42,.59),arrow(sub,0xffdb42,.59)]
 const pump=group(sub,-2.13,-1.22,1.315)
 stroke(pump,steel,.082,[.15,0,0],[-.13,0,0],[-.25,-.12,0],[-.25,-.26,0])
 const outlet=arrow(pump,0x52fff3,.64);outlet.rotation.z=pi
 return {ports,bores,press,pose(t){
  const fill=ease(44.55,47.95,t)-ease(64.23,67.91,t)
  main.set(t,fill,ease(37.55,38.49,t))
  const drain=.33*ease(51,51.68,t)+.38*ease(51.9,52.55,t)+.29*ease(52.67,53.5,t)
  trim.set(t,.87-.48*drain,ease(50.49,51.16,t))
  press.position.x=-7.2*ease(2.04,3.36,t);press.visible=t<3.36
  bores.forEach(({bit,drill,spark},i)=>{
   const u=t-i*.61;drill.position.y=-.39+.4*ease(-.12,.32,u)-.44*ease(.79,1.16,u)
   bit.rotation.y=t*28;ports[i].scale.setScalar(.001+.999*ease(.26,.76,u))
   spark.material.opacity=bump(u,.25,.57)*(.62+.32*Math.sin(t*48))
  })
  const open=ease(42.64,43.29,t)-ease(61.83,62.26,t)
  valve.rotation.z=4.72*(ease(42.18,43.16,t)-ease(61.5,62.24,t));lid.rotation.z=open*1.75
  const inflow=ease(44.35,45,t)-ease(47.41,47.96,t),outflow=ease(64.2,65,t)-ease(67.34,67.99,t),f=inflow+outflow
  const dir=t<60?1:-1
  for(const {a1,a2,x,tube} of streams){
   tube.visible=f>.01;tube.scale.x=tube.scale.z=Math.max(.01,f)
   ;[a1,a2].forEach((a,i)=>{
    let u=(t*1.4+i*.5)%1
    a.visible=f>.012;a.rotation.z=dir>0?0:pi;a.position.set(x,-2.14+dir*(u-.68)*1.58,1.64)
    a.scale.setScalar(Math.max(.002,f*Math.sin(u*pi)))
   })
  }
  const airIn=ease(62.4,63.2,t)-ease(66,67,t)
  const airOut=ease(43.13,43.65,t)-ease(46.5,47.44,t)
  signs.forEach((a,i)=>{
   let u=(t*1.32+i*.5)%1
   a.visible=airIn+airOut>.01;a.position.set(-1,.36+(u-.65)*dir*2.07,1.62)
   a.rotation.z=dir===1?0:pi;a.scale.setScalar(Math.max(.001,(airIn+airOut)*Math.sin(pi*u)))
  })
  vent(i=>{let u=(t*1.29+i*.267)%1;return [-1+Math.cos(i*12)*(.14+u*.36),1.69+u*2.22,1.18+.16*Math.sin(i),airOut*Math.sin(pi*u)*(.128+i%5*.024)]})
  jets(i=>{let u=(t*1.7+i*.131)%1;return[(i%2?1:-1)*.646+.206*Math.sin(i*19+t*4),-2.21+dir*(u-.5)*1.62,1.38+.09*Math.cos(i*2),f*Math.sin(pi*u)*.108]})
  const pumpOn=ease(51.04,51.34,t)-ease(53.23,53.65,t)
  outlet.visible=pumpOn>.02;outlet.position.set(-.25,-.35,.2);outlet.scale.setScalar(Math.max(.01,pumpOn*(.91+.17*Math.sin(8*t))))
  mist(i=>{let u=(t*1.47+i*.223)%1;return[-2.38+.16*Math.sin(i*11),-1.44-u*1.35,1.36,.11*pumpOn*Math.sin(pi*u)]})
 }}
}
