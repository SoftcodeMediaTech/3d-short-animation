import {T,V,box,ball,cyl,ring,group,pi,tau,flat,rod,art,random,ease,bump,basic,mesh,shadow,stroke} from './king/studio.js'
import {brass,lacquer,satin} from './studio/surfaces.js'
import {person} from './studio/actors.js'
import {gesture} from './studio/direction.js'
import {glow,hoop,light,navy} from './lake.js'
const yellow=0xffa40a,red=0xde3031,steel=0x354f66
export function height(t,r){
 if(r)return 21-14*ease(9.5,22,t)-4.7*ease(19,31,t)
 const d=Math.min(7,Math.max(0,t-48))
 return 22-.39*(Math.min(48,t)+d-d*d/14)
}
const tap=gesture(16.28,{hold:5}),stop=gesture(.22,{hold:27}),shoot=gesture(58.34,{hold:7}),pump=gesture(47.52,{hold:98}),shock=gesture(35.43,{hold:116})
export function diver(cast,r){
 const sub=group(cast),color=r?red:yellow,paint=lacquer(color),glass=basic(0x62faff,{transparent:true,opacity:.072,depthWrite:false})
 const x=r?6:-6,drivers=[]
 ball(sub,paint,0,0,-1.04,2.1,1.65,1.03)
 const back=cyl(sub,navy,0,0,.065,1.52,.1);back.rotation.x=pi/2
 for(let i=0;i<3;i++)hoop(sub,i==1?paint:navy,0,0,.34+i*.23,1.49,i==1?.22:.113)
 for(let j=0;j<26;j++)ball(sub,brass,1.52*Math.cos(j*tau/26),1.52*Math.sin(j*tau/26),.899,.053)
 // The glass is a thin convex skylight over the observation cabin.
 const g=mesh(sub,new T.SphereGeometry(1.39,40,18,0,tau,0,pi/2),glass,0,0,.925)
 g.scale.y=.2;g.rotation.x=pi/2
 for(let i=0;i<2;i++)mesh(sub,new T.TorusGeometry(1.29-.088*i,.021,6,24,.43-i*.16),basic(0xffffff,{transparent:true,opacity:.4,depthWrite:false}),0,0,1.067).rotation.z=2.1
 const props=[]
 for(let d of [-1,1]){
  const h=group(sub,d*2.035,-.12,-.03)
  ball(h,paint,0,0,0,.59,.82,.72)
  cyl(h,steel,0,-.52,0,.55,.19)
  cyl(h,brass,0,-.7,0,.095,.34)
  const hub=group(h,0,-.93,0);props.push(hub)
  ring(h,navy,0,-.93,0,.606,.064)
  ball(hub,brass,0,0,0,.135)
  for(let i=0;i<4;i++){
   let a=group(hub);a.rotation.y=i*pi/2;ball(a,0xfadb83,.31,0,0,.231,.048,.103).rotation.x=.53
  }
  hoop(h,navy,0,0,.617,.245,.069);ball(h,light,0,0,.642,.223,.223,.07)
  glow(h,0,0,.747,1.65,0xffd454,.76)
  rod(sub,steel,V(d*.94,-1,0),V(d*1.35,-1.69,0),.084)
  box(sub,navy,d*1.35,-1.69,0,.19,.16,2.07,.06)
  ball(sub,paint,d*1.35,-1.69,1,.101,.085,.161)
  ball(sub,brass,d*.5,1.67,0,.12)
 }
 cyl(sub,navy,0,1.72,-.2,.348,.18);cyl(sub,brass,0,1.93,-.2,.13,.36)
 ball(sub,basic(r?0xff3f18:0x06ffcf),0,2.15,-.2,.184)
 const lamp=glow(sub,0,2.17,-.18,1.15,r?0xff3730:0x44ffe5)
 for(let i=0;i<(r?1:2);i++){
  const actor=person(sub,i?'foreman':'worker',i+r*2,{color:r?0xdf2d1c:i?0xd48223:0x1878c8})
  actor.ground.visible=false;drivers.push(actor)
  const cap=group(actor.hat,0,.47,.471);ball(cap,brass,0,0,0,.104,.104,.04)
 }
 box(sub,steel,0,-.69,.78,2.33,.67,.234,.09)
 box(sub,navy,0,-.696,.895,2.18,.51,.068,.035)
 const screen=group(sub,.47,-.59,.931)
 box(screen,0x4d99ae,0,0,0,.87,.4,.058,.025)
 box(screen,0x0d2633,0,0,.032,.803,.338,.02)
 const bars=[]
 const button=ball(sub,basic(0x92ffe0),.54,-.344,.884,.074,.045,.074)
 const tapGlow=glow(sub,.54,-.29,.99,.88,0x20ffed)
 for(let d of [-1,1]){
  stroke(sub,0x243650,.038,[d*.94,-.36,.82],[d*.95,-.19,.78],[d*.85,-.11,.72])
  ball(sub,brass,d*.85,-.11,.72,.065)
 }

 for(let j=0;j<11;j++)bars.push(box(screen,basic(0x55ffbf),-.34+j*.067,0,.052,.038,.14,.015))
 for(let j=0;j<4;j++){
  const a=group(sub,-.874+j*.23,-.64,.956)
  ball(a,basic(j%2?0xff634b:0xffdd63),0,0,0,.058)
 }
 const tank=group(sub,0,-1.233,1.015)
 box(tank,brass,0,0,0,1.92,.54,.23,.1)
 box(tank,0x0c233d,0,0,.107,1.79,.428,.09,.032)
 const water=box(tank,basic(0x00c8ff),0,0,.17,1.694,.365,.035)
 for(let n=-7;n<=7;n++)box(tank,light,n*.106,.15,.21,.013,n%3?.05:.123,.015)
 for(let d of [-1,1])stroke(tank,brass,.057,[.89*d,0,0],[1.04*d,0,0],[1.16*d,.09,-.1],[1.24*d,.09,-.16])
 const film=glow(sub,0,-.12,1.4,3.4,0xffffff,0)
 const bubbles=[],rand=random(568),floorShadow=shadow(cast,x,0,6.1,3.75)
 for(let i=0;i<42;i++){
  let b=group(sub);const sz=.018+.074*rand()
  ball(b,glass,0,0,0,sz);ball(b,basic(0xbdfcff,{transparent:true,opacity:.61}),-.32*sz,.51*sz,.73*sz,.23*sz)
  bubbles.push(b)
 }
 const jets=[]
 for(let d of [-1,1])for(let j=0;j<21;j++)jets.push(ball(sub,basic(0xaceafa,{transparent:true,opacity:.38,depthWrite:false}),d*2,0,0,.014,.086,.014))
 function pose(t){
  const y=height(t,r)
  sub.position.set(x,y,0);floorShadow.material=shad;shad.opacity=.82*(1-ease(1.9,6,y))
  sub.visible=true
  if(!sub.visible)return
  const b=stop(t),c=shoot(t),q=tap(t),p=pump(t),u=shock(t)
  const ang=r?Math.max(0,t-27.85)*31-Math.max(0,t-35)*31:23*Math.min(t,1.05)
  props.forEach((m,j)=>m.rotation.y=(1-2*j)*ang)
  lamp.material.opacity=.4+.34*Math.sin(9*t)
  let fill=r?.36:.18+.79*ease(.44,2.83,t)-.89*ease(47,55,t)
  water.scale.y=fill;water.position.y=.182*(fill-1)
  bars.forEach((o,j)=>o.scale.y=.25+(1.02+.95*Math.sin(j+t*3))*((t>13&&t<18)?.35:1))
  film.material.opacity=r?0:bump(t,58.73,.22)
  for(let j=0;j<drivers.length;j++){
   const a=drivers[j],s=r?.54:.48
   tapGlow.material.opacity=bump(t,16.63,.38)*.86
   const ask=t>16.55&&t<19.6
   const state=r?(t>35.7?'panic':t>27?'shock':'grin'):j?(ask?(t<17.92?'doubt':'talk'):t>59?'shock':t>44?'doubt':'grin'):(t<1.6?'doubt':t>58?'grin':ask?'smirk':'grin')
   const hand=r?u:j?q:t>55?c:t>42?p:b
   const xx=r?0:j?.51:-.51
   const flick=j?ease(17,17.5,t)-ease(19.16,19.5,t):0
   const h=hand.hand
   a(t,xx,.405,state,{scale:s,y:-1.128,turn:r?-.31*u.head:j?-.58*flick:.27*(ease(17.5,18,t)-ease(19,20,t)),nod:.09+.18*hand.head-.15*flick,tilt:j?.16*flick:-.046,lean:(j?1:-1)*.04*hand.body,look:j?-.6*flick:.3*Math.sin(t*1.7),lookY:.33+.32*hand.eyes,hop:hand.hat,
    L:j?({body})=>{
     const end=V(.54-xx,-.269+1.128,.884).divideScalar(s).sub(body.position).applyQuaternion(body.quaternion.clone().invert())
     const m=V(-.66,1.85,.47).lerp(end,h)
     m.y+=.4*Math.sin(h*pi)
     return m.toArray()
    }:[-.62+.32*h,1.94-.199*h,.54+.20*h],R:[.61-.25*h+.48*flick,1.99+(r?.69:-.25)*h+.48*flick,.54+.22*h],flush:r?.42*u.body:0})
  }
  bubbles.forEach((b,i)=>{
   const f=(t*.48+i*.127)%1,big=r?bump(t,27,10):bump(t,.25,4)+bump(t,46,9)
   b.position.set((i%2?1:-1)*(1.36+.69*Math.sin(i)+f*.67+.21*Math.cos(t*4+i)),1+f*4.2,-.15+.7*Math.sin(i*12))
   b.scale.setScalar(Math.sin(f*pi)*(.47+big))
  })
  jets.forEach((a,j)=>{
   let f=(t*2.8+j*.473)%1,d=j<21?-1:1
   a.visible=Boolean(r)&&t>28&&t<35
   a.position.set(d*2.035+(.25+f*.41)*Math.cos(9*j),-1.13-f*(y-1.25),Math.sin(21*j)*.35)
  })
 }
 const shad=floorShadow.material.clone()
 return {pose,sub,drivers}
}
