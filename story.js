import {T,V,group,ball,pi,tau,ease,clip,bump,shadow,line} from './king/studio.js'
import {person} from './studio/actors.js'
import {lighting} from './studio/hall.js'
import {travelPath} from './studio/travel.js'
import {cameraPath} from './studio/direction.js'
import {brass,lacquer,satin} from './studio/surfaces.js'
import {blue,red,navy,cream,wheel,shop,counter,track,x0,height,tilt,finish} from './shop.js'
export * from './timing.js'
import {fairground,showroom} from './fair.js'
import {benchAct,salesAct,raceAct} from './acting.js'
import {shots,indexAt} from './lenses.js'
export {shots,indexAt}
const cs=Math.cos(tilt)
const cycle=(t,a,b,c,d)=>ease(a,b,t)-ease(c,d,t)
// Uniform acceleration followed by constant friction torque. Equal initial angular speed.
function spin(t,j){
 const start=17.45,speed=8.7,brake=22.2,stop=j?33.26:27.87
 const u=Math.max(0,Math.min(t-start,1.16)),dt=Math.max(0,Math.min(t,stop)-brake)
 return -speed*(u*u/2.32+Math.max(0,Math.min(t,brake)-start-1.16)+dt-.5*dt*dt/(stop-brake))
}
// Time dilation holds the first quarter turn for comparison. Position and rotation share arc length.
export function travelDistance(t){
 const quarter=.67*pi/2
 const end=(finish-.67-x0)/cs
 const a=clip((t-46.5)/2.385)
 const b=clip((t-51.95)/8.2)
 const after=Math.max(0,t-60.15)
 return quarter*(a*a*.966+.034*ease(48.1,49.414,t)+.061*ease(49.414,52.4,t)*(1-b))+((Math.sqrt(quarter)+(Math.sqrt(end)-Math.sqrt(quarter))*b)**2-quarter)+2.58*(1-Math.exp(-after*.65))
}

import {office} from './office.js'
import {makeAudit} from './audit.js'
export function build(wide){
 const cast=new T.Scene(),room=new T.Scene(),camera=new T.PerspectiveCamera(46,9/16,.035,65)
 const store=group(room)
 shop(store);lighting(room,cast)
 const chairs=office(room,cast)
 const outside=fairground(room,cast),sale=showroom(cast)
 const sun=cast.getObjectByName('Sunlight')
 Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.35,far:25})
 sun.shadow.camera.updateProjectionMatrix()
 const desk=counter(cast),ramp=track(cast),wheels=[wheel(cast,blue),wheel(cast,red)]
 const tess=person(cast,'painter',0,{color:blue}),max=person(cast,'worker',1,{color:red}),owner=person(cast,'foreman',2)
 const bow=group(tess.hat,-.344,.57,.378)
 for(const s of [-1,1])line(ball(bow,satin(0xf44552),.097*s,0,0,.116,.081,.063)).rotation.z=.39*s
 ball(bow,brass,0,0,.066,.058)
 const badge=group(max.hat,0,.516,.435)
 ball(badge,lacquer(red),0,0,0,.087,.08,.032)
 ball(badge,brass,0,0,.029,.037,.037,.011)
 const shadows=[shadow(desk.a,-2.22,.24,1.2,.42),shadow(desk.a,2.22,.24,1.2,.42)]
 // Continuous world-space flight. The camera crosses the opening at z=-9.188.
 const flight=travelPath([
  [51.76,-3.57,5.23,2.52,-2.697,2.942,-1.084,-.02],
  [52.079,-3.514,4.482,2.317,-2.69,2.967,-1.097,-.014],
  [52.357,-3.232,4.26,1.672,-2.29,3.001,-1.83,.007],
  [52.652,-1.734,4.872,-.573,-.056,4.202,-7.585,.052],
  [52.929,-.206,5.113,-5.08,.203,4.879,-12.014,.028],
  [53.166,.344,4.87,-9.32,.35,4.514,-15.547,0],
  [53.417,.003,4.68,-10.668,.352,4.471,-15.779,-.019],
  [53.791,-.105,5.117,-9.77,.33,4.385,-15.822,0],
  [54.081,1.112,5.973,-9.96,.294,4.305,-15.908,.01]
 ])
 const follow=cameraPath(shots,wide),actors={tess,max,owner}
 function pose(time,i){
  const set=shots[i].set,race=set==='race',sales=set==='sales',inOffice=set==='office'
  const t=time
  const fly=t>=51.76&&t<54.08&&(race||inOffice)&&t<58
  const enter=inOffice||race&&t<58.884?ease(52.279,53.184,t):0
  const daylight=race?1-enter:0
  // Distant workers share depth with the facade. Bring them forward once framed.
  const layer=race&&(t<52.51||t>=58.884)?room:cast
  if(chairs.root.parent!==layer)layer.add(chairs.root)
  chairs.bg.visible=chairs.root.visible=race||inOffice
  store.visible=!race&&!inOffice;room.userData.exterior=race||inOffice
  room.fog.density=.016+.001*daylight
  room.getObjectByName('Sunlight').intensity=1.24+1.55*daylight
  room.children.find(o=>o.isHemisphereLight).intensity=.64+.72*daylight
  desk.a.visible=!race&&!inOffice;ramp.root.visible=race;sale.root.visible=desk.a.visible&&t<13.46
  sun.position.set(-5.4+(race?Math.min(6,Math.max(-3,(t-51)*.71))*(1-enter):0),7.03+enter*2.72,3.26-16.8*enter)
  sun.target.position.set(0,2.72*enter,-16.8*enter)
  sun.target.position.x=sun.position.x+5.4
  sun.intensity=2.57+.55*daylight
  sun.color.set(0xffe4b8).lerp(new T.Color(0xfff2db),daylight)
  if(chairs.root.visible)chairs.pose(Math.min(59.02,t))
  const dist=travelDistance(t),centers=[]
  
  const lift=ease(34.46,35.57,t)
  const weights=[]
  for(let j=0;j<2;j++){
   const d=j*2-1,wh=wheels[j],w=wh.root,stand=desk.stands[j]
   const m=ease(14.55+.56*j,15.82+.77*j,t)
   const fall=ease(38.62+j*.19,40.16+j*.21,t)
   const arc=dist*(j?.641:1)
   const x=x0+cs*arc
   const y=height(x)+.67/cs
   const pos=race?[x-.18*(1-fall),y+.55*(1-fall),-d*1.08]:[d*(2.22-1.299*m+.218*lift),2.1+.185*m+.36*Math.sin(pi*m)+.668*lift,.234+.277*Math.sin(pi*m)+.362*ease(34.19,34.652,t)]
   centers.push(pos);w.visible=!inOffice;w.position.set(...pos)
   const atRest=spin(34,j)
   const align=Math.round(atRest/tau)*tau-atRest
   w.rotation.z=race?-arc/.67-align*(1-fall):spin(t,j)
   stand.b.visible=t>13.51
   stand.b.position.y=1.43
   stand.brake.position.x=d*(.971-.248*cycle(t,21.35,22.2,33.42,34.02))
   stand.brake.visible=t>16.65
   stand.brake.position.y=.855+.209*(1-ease(16.65,17.12,t))
   shadows[j].position.y=1.431;shadows[j].visible=m<.28
   ramp.sh[j].position.x=arc-.67*Math.tan(tilt)
   ramp.sh[j].scale.setScalar(.5+.5*fall)
   wh.weights.forEach((o,k)=>{
    const end=j?11.02+k*.303:.77+k*.483
    const q=ease(end-(j?.29:.422),end,t)
    o.position.y=j?.253+.207*q:.461-.221*q
   })
   const step=j?.303:.483, origin=j?11.02:.77
   const k=Math.min(5,Math.max(0,Math.floor((t-origin-.116)/step)+1))
   const next=Math.min(5,k+1),v=ease(origin+k*step-.024,origin+k*step+.116,t)
   const ang=tau*(k+.5+v*(next-k))/6,r=wh.weights[k].position.y*(1-v)+wh.weights[next].position.y*v
   const hand=V(pos[0]-r*Math.sin(ang),pos[1]+r*Math.cos(ang),pos[2]+.303)
   weights.push(hand.toArray())
  }
  desk.display.visible=false
  desk.toy.position.x=-.37+.87*ease(6,7.26,t)
  desk.prize.position.x=2.933-.1*ease(31.45,32.455,t)
  desk.lid.rotation.x=-1.58*ease(32.41,33.24,t)+.201*bump(t,33.227,.321)
  desk.prize.visible=t>=16.5
  ramp.arm.position.y=.67+2.427*ease(46.06,46.53,t)
  ramp.gate.position.x=.81
  ramp.gate.children.slice(0,4).forEach(o=>{o.scale.y=1-ease(49.7,51.4,t);o.visible=t<51.4&&o.position.z<0})
  ramp.gate.children.forEach((o,k)=>{if(k<4)o.position.y=(k%2?2.367:1.11)*(1-ease(49.7,51.4,t))})
  ramp.arm.position.y+=ease(49.48,50.29,t)*3
  ramp.paper.forEach((o,j)=>{const d=j*2-1,q=ease(60.116,60.56,t);o.rotation.y=-d*q*1.48;o.rotation.x=-d*q*(1.07+.18*Math.sin((t-60.15)*6));o.position.y=height(finish)+.736-.49*ease(60.51,61.57,t)})
  for(const [a,u,v,h,k] of ramp.confetti){
   const dt=t-60.15-k*.18
   a.visible=dt>=0&&dt<2.6
   a.position.set(finish+(u-.41)*dt*4,1.71+dt*(2.1+v*4)-3.34*dt*dt,1.01+(h-.6)*dt*3.6)
   a.rotation.set(dt*11,u*32+dt*5,dt*9)
   if(a.position.y<height(a.position.x))a.visible=false
  }
  outside.animate(t,wheels,centers,race)
  if(inOffice){
   for(const a of Object.values(actors))a.root.visible=false
   outside.p.visible=false
  }else if(race)raceAct(t,actors,centers)
  else{
   benchAct(t,actors,centers,weights,desk.lid)
   if(sale.root.visible)salesAct(t,actors,sale)
  }
  follow(camera,time,i)
  if(race){
   camera.position.add(V(x0+cs*dist*.8205,height(x0+cs*dist*.8205)+.67/cs,0))
   camera.updateMatrixWorld(true)
  }else if(inOffice){
   camera.position.add(chairs.root.position);camera.updateMatrixWorld(true)
  }
  if(fly)flight(camera,t,ease(51.76,52.081,t)-ease(53.819,54.08,t))
 }
 return {cast,room,camera,pose,contacts:makeAudit({camera,chairs,desk,ramp,wheels,sale,actors,shots})}
}
