import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,place,weave,tube,V,home} from './production.js'
import {sky,orbital} from './orbit.js'
import {lounge} from './lounge.js'
import {company} from './company.js'
import {setupSun} from './environment/street.js'
import {look} from './environment/lookdev.js'
import {registerPass} from './environment/runtime.js'
import {cinema} from './environment/cinema.js'
import {cameraPath} from './studio/direction.js'
import {shots,indexAt,duration,reviewTimes} from './camera.js'
export {shots,indexAt,duration,reviewTimes}
export const captions=[[0,'']],accentTimes=[1.22,29.84,49.85,68.46,107.99,165.24,185.41,218.8,221.04,247.94],flashTimes=[29.93,185.48,221.09]
export const visualPlan={
 locations:[[4.38,'Maple Avenue','Road markings, wet asphalt and maples'],[11.56,'317','Corduroy suite, paperback spines and reading lamp'],[47.8,'Bunker','Map, footlockers and medal bars'],[94.72,'Orbital bridge','Ribbed pressure hull and Earth'],[136.6,'London','Gilt clock tower'],[141,'Tokyo','Transit map and slatted bench'],[145,'New York','Tufted mattresses and bolsters'],[250.5,'Kitchen','Brass pulls and storage pots']].map(([at,name,detail])=>({at,name,detail})),
 actions:[['cell','phone',13.49,14.82,'Order assistance'],['lever','recliner',217.23,218.27,'Pull handle']].map(([prop,contact,from,to,event])=>({actor:'nate',prop,contact,from,to,event})),
 analogy:{activity:'Reaching a remote control versus buying a spare',fixed:'One viewer on the same seat',changed:'Distance to the control',outcome:'Order on the phone instead of standing',actors:['nate'],objects:['cell','seat'],contacts:['phone'],from:13.43,to:15.01,returnAt:17.72,returnTo:'seat',consequence:'The hidden control is directly under his leg'}
}
export function build(wide){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(36,16/9,.037,138)
 const path=cameraPath(shots,wide)
 setupSun(room,cast)
 const house=home(room,cast),out=sky(room,cast),ship=orbital(room,cast),couch=lounge(cast,ship),ensemble=company(room,cast,couch)
 room.userData.orbitalDeck=true;look(room,cast);registerPass(room,cinema)
 const fill=room.getObjectByName('Sunlight'),key=cast.getObjectByName('Sunlight'),floor=cast.getObjectByName('shadow floor')
 const sun=fill.position.clone().sub(fill.target.position)
 for(const [s,n] of [[key,1024],[fill,1536]])s.shadow.mapSize.setScalar(n)
 const red=new T.Color(0xff4038),cool=new T.Color(0xc0dfff),warm=new T.Color(0xffdfac)
 const anchor=couch.first
 let zone
 function pose(t,i=indexAt(t)){
  const orbital=Q(t,90.31,92.27,236.07,237.48)+ease(253.49,254.97,t),alert=Q(t,165.07,165.71,221.25,221.79)
  const eclipse=Q(t,20.35,21.93,235.9,238.03)
  house(t);out(t);ship.animate(t);couch.pose(t);ensemble(t)
  path(camera,t,i)
  const keys=shots[i].wide,j=Math.min(keys.length-2,keys.findLastIndex(k=>k[0]<=t)),a0=keys[j],a1=keys[j+1]
  const distance=lerp(Math.hypot(a0[4],a0[6]),Math.hypot(a1[4],a1[6]),ease(a0[0],a1[0],t))
  camera.focus=Math.max(.75,Math.min(3,distance))
  const change=orbital>.48?2:t>39.8&&t<51.8||t>147.8&&t<153.38?1:0
  fill.target.position.set(change===1?-7:change===2?4:0,change===2?13:1,4)
  fill.position.copy(fill.target.position).add(sun)
  if(zone!==change){fill.shadow.needsUpdate=true;zone=change}
  const air=change===2
  key.target.position.set(change===1?-7:air&&t>136&&t<148?camera.position.x:0,air?13:1,air?6:t<5.9||t>21.87&&t<23.71?8:0)
  key.position.copy(key.target.position).add(sun);floor.position.set(key.target.position.x,air?12.016:.024,key.target.position.z)
  key.intensity=2.46-.373*eclipse;fill.intensity=2.72-1.13*eclipse+.41*orbital
  fill.color.copy(warm).lerp(cool,.69*eclipse).lerp(red,alert*(.69+.237*S(9*t)))
  key.color.copy(warm).lerp(cool,.25*eclipse).lerp(red,.313*alert)
  room.getObjectByName('Warm rim').color.copy(warm).lerp(red,alert)
  room.getObjectByName('Warm rim').intensity=.57+.97*alert
  for(const a of [room,cast]){a.fog.color.set(air?0x122347:0xe6d3be);a.fog.density=air?.011:.021}
  room.backgroundIntensity=.893-.498*eclipse
  camera.updateMatrixWorld(true)
 }
 return {pose,room,cast,camera,subjects:{...couch.subjects,seat:anchor},contacts:couch.contacts}
}
