import {group,box,cyl,ball,pi,V,ease,rod} from './king/studio.js'
import {finisher} from './plant.js'
import {yard} from './farm.js'
import {road,bearing} from './village.js'
// Time-lapse from the market end. Inset the guide below the new road bed,
// let the screed uncover the blacktop, and paint after the drum has passed.
export function works(room,cast){
 const root=group(cast),paver=finisher(root),roller=yard(root,0,0)
 box(paver,0x32313b,0,.245,-3.56,7.86,.426,.85)
 for(let side of [-1,1]){
  box(paver,0xffaf0f,side*3.01,.52,-3.55,1.75,.13,.74)
  rod(paver,0x3d4652,V(side*1.56,1.29,-1.78),V(side*3.49,.52,-3.53),.093)
  for(let j=-2;j<3;j++)box(paver,j%2?0xffc51f:0x26262b,side*3.01+.32*j,.29,-3.996,.312,.204,.028)
 }
 const roll=roller.children.filter(o=>Math.abs(o.position.y-.897)<.01&&o.isGroup)
 const shadows=[paver,roller].map((o,i)=>{const disc=ball(o,0x393120,0,.004,0,i?1.43:1.99,.012,i?2.21:3.61);disc.castShadow=false;return disc})
 function progress(t){
  return 241+1200*(1-ease(17.73,18.46,t))-144*ease(17.73,18.74,t)-31*ease(18.54,19.22,t)-61*ease(19.14,20.07,t)
 }
 function travel(t){
  const z=progress(t),z2=z+12.2
  root.visible=t>=17.7&&t<21.61
  for(let [o,v] of [[paver,z],[roller,z2]]){
   o.position.set(road(v),0,v)
   o.rotation.y=pi+bearing(v)
  }
  roll.forEach(o=>o.rotation.x=-z2/.897)
  return z
 }
 function check(report,camera,t,markers){
  if(!root.visible)return
  for(let [o,id,l] of [[paver,'paver',4.32],[roller,'roller',2.61]]){
   const v=o.worldToLocal(camera.position.clone())
   report('camera',id,Math.max(Math.abs(v.x)-4,Math.abs(v.z)-l,v.y-5.39))
  }
  const edge=(x,z,r)=>{
   const local=paver.worldToLocal(V(x,.36,z))
   report('screed','roadside posts',Math.max(Math.abs(local.x)-3.93,Math.abs(local.z+3.56)-.44)-r)
  }
  for(let [x,z] of markers)edge(x,z,.13)
  for(let z of [82,88,99])edge(road(z)+(z===82?-5.92:5.92),z,.54)
  report('paver','roller',roller.position.distanceTo(paver.position)-8.4)
 }
 return {travel,check,paver,roller}
}
