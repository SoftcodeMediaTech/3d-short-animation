import {T,V} from './production.js'
import {lightSet} from './src/finishes.js'
import {look} from './environment/lookdev.js'
import {cinema} from './environment/cinema.js'
import {registerPass} from './environment/runtime.js'
import {mapleAvenue} from './environment/index.js'
import {doorstep,at} from './takeout.js'
import {flat,skyway} from './abduction.js'
import {court} from './imperial.js'
import {shots,indexAt,operator} from './lens.js'
export {duration,shots,indexAt} from './lens.js'
export * from './timing.js'
export const visualPlan={
 locations:[
  {name:'Maple Avenue 317',at:1.2,detail:'Joe crosses the doormat beside the terracotta plants and calls twice'},
  {name:'The delivery',at:11.83,detail:'Worn wood floor, shivering curtains, plaid, TV glow, pizza cartons and the two handoffs'},
  {name:'The pickup',at:31.25,detail:'The chair travels from the brick terrace to the beam over the cycle lane'},
  {name:'The bridge',at:40.4,detail:'A segmented orrery, a cold light on brushed metal and a gas giant beyond the viewport'}
 ],
 actions:[{from:3.91,to:5.04,event:'Check the instructions',actor:'driver',prop:'note',contact:'screen grip'}],
 analogy:{from:12.936,to:13.726,actors:['nate'],objects:['tip','parcelIn'],activity:'Return a tip to the delivery driver',fixed:'Nate stays on his cushion',changed:'The parcel comes to him and the coin flies back',outcome:'The order is paid for without standing',contacts:['pizza','coin'],returnAt:15.91,returnTo:'awake',consequence:'The soldier demands the same effort Nate just avoided'}
}
export const reviewTimes=[0,0.78,1.44,2.1,2.6,3.36,4.17,4.9,5.78,6.96,8.22,8.91,9.2,9.85,10.63,11.26,11.9,12.43,12.91,13.43,13.91,14.61,15.26,15.89,16.44,17.25,18.21,18.94,19.81,20.5,21.4,22.34,23.48,24.39,24.9,25.52,26.22,26.9,27.47,28.11,28.77,29.47,30.04,31.41,32.51,33.56,34.31,35.42,36.14,36.77,37.37,37.82,38.1,38.8,39.39,39.7,40.5,41.73,42.36,43.35,44.19,45.55,46.83,47.53,48.85,49.59,50.43,51.38,52.03,52.62,53.11,53.23]
export const cameraObstacles=[
 {name:'TV',location:'flat',center:[.15,1.31,3.77],size:[2.21,1.31,.139],margin:.04},
 {name:'Table',location:'flat',center:[.058,.26,2.923],size:[2.09,.39,.72],margin:.052},
 {name:'Seat',location:'flat',center:[0,.351,.014],size:[3.01,.454,1.11],margin:.04},
 {name:'West stair',location:'court',center:[-3.25,.07,1.2],size:[.3,.14,11.36],margin:.06},
 {name:'Window',location:'court',center:[0,3.65,-5.63],size:[14.5,6.8,.36],margin:.1},
 {name:'Front door',location:'porch',center:[-.48,1.14,.81],size:[.37,2.28,1.27],margin:.052}
]
function receiver(cast,x,y,z,w,d,opacity){
 const plane=new T.Mesh(new T.PlaneGeometry(w,d),new T.ShadowMaterial({color:0x181125,opacity,depthWrite:false}))
 plane.position.set(x,y,z);plane.rotation.x=-Math.PI/2
 plane.receiveShadow=true;cast.add(plane)
}
export function build(){
 const camera=new T.PerspectiveCamera(38,16/9,.028,260),travel=operator(camera)
 const subjects={},cache=new Map()
 function prepare(name){
  if(cache.has(name))return cache.get(name)
  const room=new T.Scene(),cast=new T.Scene(),living=name==='flat'
  const ext=name==='porch'||name==='skyway'
  room.userData.bay=living?'flat':name==='court'?'bunker':name
  if(ext){
   mapleAvenue(room,cast)
   room.backgroundIntensity=.437
   receiver(cast,0,-.118,9.39,32,9.46,.36)
  }else{lightSet(room,'room');lightSet(cast,'stage')}
  const play=({flat,porch:doorstep,skyway,court})[name](room,cast,subjects)
  if(!ext){
   if(living){
    receiver(cast,0,.001,1.39,6.72,5.43,.37)
    receiver(cast,0,.029,1.5,4.248,2.617,.44)
    receiver(cast,.058,.447,2.923,2.058,.695,.49)
    subjects.awake=subjects.nate.head
   }else{
    receiver(cast,0,.002,1.2,14.03,12.13,.56)
    receiver(cast,0,.294,0,2.15,1.97,.49)
   }
   look(room,cast);registerPass(room,cinema)
   for(const s of [room,cast]){
    const key=s.getObjectByName('Sunlight')
    key.target.position.set(0,living?.87:1.71,0)
    key.position.set(living?-2.81:-3.44,living?3.16:5.43,living?1.39:3.61)
    const span=living?4.36:7.09
    Object.assign(key.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:.045,far:25})
    key.shadow.camera.updateProjectionMatrix()
    key.shadow.mapSize.setScalar(s===cast?1536:2048)
    key.shadow.normalBias=s===cast?.0025:.005
    key.shadow.autoUpdate=s===cast||living
    key.shadow.needsUpdate=true
    s.fog=new T.FogExp2(living?0xffcca1:0x354869,living?.031:.037)
    s.environmentIntensity=s===cast?.32:.23
    if(!living){
     key.intensity=s===cast?2.43:1.76;key.color.set(s===cast?0xffe0b6:0xabc7ec)
     s.getObjectByName('Warm rim').color.set(0x9bd9ff)
     s.getObjectByName('Warm rim').intensity=s===cast?1.99:.6
    }
   }
  }
  cache.set(name,{room,cast,play})
  return cache.get(name)
 }
 if(typeof window==='undefined')for(const k of shots)prepare(k.location)
 let active=cache.get('porch')
 function pose(t,i=indexAt(t)){
  active=prepare(shots[i].location)
  active.play(t);travel(t,i)
 }
 function contacts(report,t,i){
  const loc=shots[i].location,s=subjects
  report('lens',loc+' floor',camera.position.y-.05)
  const gap=(a,b)=>at(a).distanceTo(at(b))
  if(loc==='porch'){
   report('lens','driver',gap(camera,s.driver.head)-.164)
   if(t>3.81&&t<8.78)report('hand','screen grip',.004-s.note.localToWorld(V(.087,-.126,-.068)).distanceTo(at(s.driver.body.children.filter(o=>o.name==='hand')[1])))
   if(t<8.5)report('hand','carton',.112-gap(s.parcel,s.porchGrip))
   if(Math.abs(t-2.1)<.02||Math.abs(t-2.6)<.02)report('hand','bell',.052-gap(s.point,s.bell))
  }else if(loc==='flat'){
   report('lens','hair',gap(camera,s.nate.head)-.286)
   report('patrol','strength',s.crew.length+s.troop.length-12)
   if(t>=12.92)report('hand','pizza',.008-s.parcelIn.localToWorld(V(-.106,-.033,-.051)).distanceTo(at(s.rig.left)))
   if(t>=12.99&&t<13.215)report('hand','coin',.068-gap(s.tip,s.rig.right))
   if(t>=13.789&&t<14.116)report('hand','cash received',.068-gap(s.tip,s.tipHand))
   s.crew.forEach((agent,j)=>{
    if(t>=(j<2?24.54:25.72)&&t<26.91)report('soldier '+j,'intercept',.009-gap(agent.limbs[j%2].hand,[s.rig.right,s.rig.left,...s.rig.nate.feet][j]))
    if(t>=28.66)for(const arm of agent.limbs)report('soldier '+j,'carry',.009-gap(arm.hand,s.rig.seatGrip[j]))
   })
  }else if(loc==='skyway'){
   report('lens','Nate',gap(camera,s.ride.nate.head)-.286)
   report('hand','pizza on board',.008-s.ride.order.base.localToWorld(V(-.106,-.033,-.051)).distanceTo(at(s.ride.left)))
   if(t>32.1)report('hand','TV',.009-s.ride.cell.localToWorld(V(.072,-.119,-.06)).distanceTo(at(s.ride.right)))
   for(const [j,agent] of s.haulers.entries())for(const arm of agent.limbs)report('soldier '+j,'outside',.009-gap(arm.hand,s.ride.seatGrip[j]))
  }else{
   report('lens','Emperor',gap(camera,s.emperor.head)-.94)
   report('lens','sofa',gap(camera,s.visitor.nate.head)-.31)
   report('seat','deck',s.visitor.p.position.y)
  }
 }
 return {get room(){return active?.room},get cast(){return active?.cast},camera,subjects,pose,contacts}
}
