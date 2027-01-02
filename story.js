import {plaza} from './urban.js'
import {T,V,mat,group,box,pi,S,C,ease,lerp} from './production.js'
import {lightSet} from './src/finishes.js'
import {look} from './environment/lookdev.js'
import {cinema} from './environment/cinema.js'
import {registerPass} from './environment/runtime.js'
import {build as street} from './avenue.js'
import {build as home} from './flat.js'
import {build as headquarters} from './bunker.js'
import {shots,indexAt,operator} from './lens.js'
export {duration,shots,indexAt} from './lens.js'
export * from './timing.js'
export const visualPlan={
 locations:[
  {name:'Maple Avenue',at:.23,detail:'Brick terraces, parked vehicles, trees, landing column on wet asphalt'},
  {name:'Court Square',at:4.76,detail:'Mass surrender below the capitol, alien sentries line the square'},
  {name:'317',at:11.44,detail:'Daylit lounge, woven rug, corduroy and pizza boxes'},
 
  {name:'Blue hour',at:30.45,detail:'Glass showers through the sash and the curtains billow'},
  {name:'Command',at:48.21,detail:'Conduit runs, radar consoles, hydraulic blast doors and trip lights'}
 ],
 actions:[
  {from:12.66,to:13.568,event:'Nate raises his phone',actor:'nate',prop:'phone',contact:'phone grip'},
  {from:34.102,to:35.237,event:'Hook the edge of the throw',actor:'nate',prop:'staff',contact:'shaft grip'}
 ],
 analogy:{from:34.26,to:36.584,actors:['nate'],objects:['staff','hem'],activity:'A household stick extends an arm without leaving the cushion',fixed:'Nate keeps his hips planted',changed:'The hook reaches the hem',outcome:'The plaid lifts off the rug',contacts:['shaft grip'],returnAt:39.36,returnTo:'paw',consequence:'Two small paws tug from beneath the sofa'}
}
export const reviewTimes=[0,.8,1.43,1.94,2.33,2.84,3.3,4.24,5.1,5.8,5.9,7.81,9.52,10.69,12.32,13.96,14.72,15.85,16.56,17.8,18.51,19.2,19.24,20.74,21.48,21.96,22.6,23.83,23.89,24.65,25.74,26.2,26.48,26.83,27.62,27.7,28.252,28.73,29.197,29.43,29.47,29.81,30.9,31.47,32.21,33.65,34.81,35.67,36.7,37.49,38.72,39.58,40.23,40.27,42.52,44.5,45.9,46.56,47.42,48.56,49.46,50.83,51.3,51.35,52.47,53.94]
export const crossings=[
 ['317 • outbound',19.13,20.61,[-1.67,2.035,-1.23],[.352,.578,.182],-1],
 ['317 • inbound',22.94,24,[-1.67,2.035,-1.23],[.352,.578,.182],1]
]
export const cameraObstacles=[
 {name:'TV',location:'flat',center:[.15,1.31,3.77],size:[2.21,1.31,.139],margin:.04},
 {name:'Table',location:'flat',center:[.058,.26,2.923],size:[2.09,.39,.72],margin:.052,targetWindows:[[6.1,12],[31,32]]},
 {name:'Seat',location:'flat',center:[0,.351,.014],size:[3.01,.454,1.11],margin:.04},
 {name:'West wall',location:'flat',center:[-3.146,1.7,-1.273],size:[.616,3.4,.163],margin:.04},
 {name:'East wall',location:'flat',center:[1.47,1.7,-1.273],size:[3.94,3.4,.163],margin:.04},
 {name:'Open sash left',location:'flat',center:[-2.056,1.743,-1.17],size:[.047,1.89,.056],margin:.062},
 {name:'Open sash right',location:'flat',center:[-1.284,1.743,-1.17],size:[.047,1.89,.056],margin:.062},
 {name:'Radar console',location:'bunker',center:[-2.44,.746,-1.374],size:[2.25,1.48,1.01],margin:.065},
 {name:'Taxi',location:'avenue',center:[-5.7,.689,12.65],size:[4.1,1.68,1.96],margin:.16},
 {name:'Street lamp',location:'avenue',center:[-4.54,2.45,4.03],size:[.24,5,.24],margin:.1}
]
// Both scenes render into the same depth buffer. Catch the actors' directional
// shadows on their real contact surfaces without copying set geometry.
function catcher(cast,x,y,z,w,d,opacity){
 const plane=new T.Mesh(new T.PlaneGeometry(w,d),new T.ShadowMaterial({color:0x181125,opacity,depthWrite:false}))
 plane.name='contact receiver'
 plane.position.set(x,y,z);plane.rotation.x=-Math.PI/2
 plane.receiveShadow=true;cast.add(plane)
}
export function build(wide=true){
 const camera=new T.PerspectiveCamera(38,16/9,.028,260)
 const travel=operator(camera)
 const subjects={}
 const cache=new Map()
 function prepare(name){
  if(cache.has(name))return cache.get(name)
  const room=new T.Scene(),cast=new T.Scene()
  room.userData.bay=name
  const ext=name==='avenue'
  if(!ext){lightSet(room,'room');lightSet(cast,'stage')}
  const play=({flat:home,avenue:street,bunker:headquarters,plaza})[name](room,cast,subjects)
  if(ext){
   catcher(cast,-3,-.118,9.39,34,9.46,.36)
  }else{
   if(name==='bunker')catcher(cast,0,.002,0,8.1,7.88,.53)
   if(name==='flat'){
    catcher(cast,0,.001,1.39,6.72,5.43,.37)
    catcher(cast,0,.029,1.5,4.248,2.617,.44)
    catcher(cast,.058,.447,2.923,2.058,.695,.49)
   }
   if(name==='plaza')catcher(cast,0,-.001,-17,72,55,.42)
   look(room,cast);registerPass(room,cinema)
   for(const s of [room,cast]){
    const key=s.getObjectByName('Sunlight'),living=name==='flat'
    key.target.position.set(0,.87,0)
    key.position.set(living?-2.81:-2.33,3.16,living?1.39:2.13)
    const span=living?4.36:5.28
    Object.assign(key.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:.045,far:16})
    key.shadow.camera.updateProjectionMatrix()
    key.shadow.mapSize.setScalar(s===cast?1536:2048)
    key.shadow.normalBias=s===cast?.0025:.005
    key.shadow.autoUpdate=s===cast||name==='bunker'||living
    key.shadow.needsUpdate=true
    s.fog=new T.FogExp2(living?0xffcca1:0x426c86,living?.031:.073)
    s.environmentIntensity=s===cast?.32:.23
   }
   if(name==='plaza')for(const s of [room,cast]){
    const k=s.getObjectByName('Sunlight')
    k.target.position.set(0,2,-13);k.position.set(-16,30,7)
    Object.assign(k.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:90})
    k.shadow.camera.updateProjectionMatrix();k.intensity=2.85;s.environmentIntensity=.48
    s.children.find(o=>o.isHemisphereLight).intensity=.83
   }
   if(livingRoom(name))subjects.paw=subjects.paws[1]
  }
  cache.set(name,{room,cast,play})
  return cache.get(name)
 }
 function livingRoom(name){return name==='flat'}
 if(typeof window==='undefined')for(const name of ['flat','avenue','plaza','bunker'])prepare(name)
 let active=cache.get('avenue')
 function pose(t,i=indexAt(t)){
  active=prepare(shots[i].location)
  active.play(t)
  travel(t,i)
 }
 const pos=o=>o.getWorldPosition(V())
 function contacts(report,t,i){
  const bay=shots[i].location
  report('lens',bay+' floor',camera.position.y-.045)
  const {nate,phone,staff,hem,tip,remote,carrier,carter,hatch,soldier}=subjects
  if(bay==='flat'){
   const grip=pos(nate.arms[0].marker)
   const label=nate.head
   report('lens','hair',camera.position.distanceTo(pos(label))-.301)
   report('shoe','seat',pos(nate.feet[0]).y-.562)
   if(phone.visible){
    const edge=phone.localToWorld(V(.04,-.087,-.012))
    report('hand','phone grip',.062-edge.distanceTo(grip))
   }
   if(staff.parent.visible){
    const shaft=new T.Line3(pos(tip),pos(subjects.pommel))
    report('hand','shaft grip',.036-shaft.closestPointToPoint(grip,true,V()).distanceTo(grip))
    if(t>=35.08&&t<40.17)report('tip','hem',.005-pos(hem).distanceTo(pos(tip)))
   }
   if(t>=36.51&&t<40.26)for(const [k,paw] of subjects.paws.entries()){
    report('paw '+k,'carpet',pos(paw).y-.065)
    report('claw '+k,'hem',.006-paw.localToWorld(V(0,-.038,.043)).distanceTo(subjects.anchors[k+1]))
   }
  }else if(bay==='avenue'){
   if(t<5.84)report('lens','lead patrol',camera.position.distanceTo(pos(soldier.head))-.496)
  }else if(bay==='plaza'){
   report('civilians','mass surrender',subjects.total-2000)
  }else{
   report('lens','Carter head',camera.position.distanceTo(pos(carter.head))-.28)
   report('door','officer',pos(carter.body).z-pos(hatch).z-.395)
  }
 }
 return {get room(){return active?.room},get cast(){return active?.cast},camera,subjects,pose,contacts}
}
