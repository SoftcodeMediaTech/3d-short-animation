import {T,V} from './production.js'
import {lightSet} from './src/finishes.js'
import {look} from './environment/lookdev.js'
import {cinema} from './environment/cinema.js'
import {registerPass} from './environment/runtime.js'
import './environment/index.js'
import {accord,relief} from './accord.js'
import {morning} from './morning.js'
import {pantry} from './pantry.js'
import {observatory} from './observatory.js'
import {inspect} from './inspection.js'
import {at} from './takeout.js'
import {shots,indexAt,operator} from './lens.js'
export {duration,shots,indexAt} from './lens.js'
export * from './timing.js'
export const visualPlan={
 locations:[
 ['Recliner',2.236,'Brass hinge, lacquered knob, buckled cushion, knit sleeve'],
 ['Emergency override',5.47,'Green domed cap, rack, warning dial and precision bezel'],
 ['Cancellation',6.504,'Backlit sign, retracting pedestal and reflected green light'],
 ['Low orbit',8.513,'Cloud cover and beacon rings receding under the fleet'],
 ['Sleeping tabby',9.764,'Curled tail, blanket fringe, embroidered stripes'],
 ['Treaty',16.237,'Rotating miniature upholstery and illuminated dial'],
 ['Second demand',17.733,'Two independent hologram projectors and a sleeping kitten'],
 ['Hallway',21.832,'Door trim, tiled lobby and open oak door'],
 ['Medal',23.973,'Ribbon, enamel inlay, rosette and gold clasp'],
 ['Carter',27.483,'Dress cap, uniform details, bookshelf and terracotta hosta'],
 ['Wake-up',31.593,'Whiskers, jaw, amber fur and recessed cushions'],
 ['Kitchen',34.497,'Ceramic tile, teak fronts, retro fridge, crockery and herbs'],
 ['Pet pantry',36.812,'Pullout rails, copper hopper, pellets and glazed bowl'],
 ['Long range relay',38.569,'Crown, brass ribs, panoramic windows and blue tracking rings'],
 ['Hologram',44.627,'Magnified live feline performance on the projector'],
 ['Other worlds',52.612,'Three distinct planetary bodies and moons']
 ].map(([name,at,detail])=>({name,at,detail})),
 actions:[{from:1.69,to:2.802,actor:'nate',prop:'knob',event:'Nate pulls the recliner handle',contact:'lever'}],
 analogy:{from:24.122,to:25.267,actors:['walker'],objects:['medal','phone'],activity:'Request delivery by email',fixed:'The medal stays with the visitor',changed:'Nate raises the phone instead of standing up',outcome:'Carter asks what could get Nate up',contacts:['phone'],returnTo:'phone',returnAt:25.789,consequence:'The cat gets him off the sofa immediately'}
}
export const reviewTimes=[0,7,14,21,29,34,42,49,57,63,69,74,81,87,94,99,104,111,117,123,131,137,145,151,158,161,165,168,176,184,193,206,219,231,232,247,264,281,282,291,305,318,327,338,356,371,388,404,421,433,446,462,476,489,502,513,524,536,548,556,565,576,585,595,611,623,624,637,651,667,679,691,701,713,722,731,740,749,757,773,782,793,806,822,846,858,872,889,901,912,925,936,942,947,951,957,963,968,973,977,982,987,993,1001,1009,1013,1014,1025,1034,1041,1047,1053,1060,1066,1072,1079,1087,1096,1102,1111,1120,1128,1129,1146,1163,1183,1201,1221,1236,1247,1257,1268,1282,1298,1311,1329,1336,1347,1362,1374,1386,1401,1417,1429,1438,1445,1452,1461,1467,1476,1483,1491,1502,1517,1531,1541,1551,1563,1576,1587].map(f=>f/30)
export const cameraObstacles=[
 ['Sofa back','court',[-1.3,1.01,3.131],[2.667,.57,.227]],
 ['Podium','court',[0,.138,0],[2.33,.281,2.3]],
 ['Window','court',[0,3,-5.29],[14,6,.26]],
 ['Cabinet','court',[1.808,2.828,1.082],[4.013,2.802,.226]],
 ['Override','court',[1.016,.42,4.659],[.762,.762,.753]],
 ['Left console','court',[-5.72,.557,2.012],[.611,1.059,2.31]],
 ['Right console','court',[5.72,.557,2.012],[.611,1.059,2.31]],
 ['Column','court',[-1.91,1.449,-1.91],[.291,2.884,.365]],
 ['Canopy','court',[0,6.44,.04],[9.443,.21,9.181]],
 ['Starboard lock','court',[4.76,1.899,-4.35],[3.57,3.734,.228]],
 ['Fuselage','court',[7.23,3,.7],[.17,8.42,13]],
 ['Home TV','flat',[.15,1.31,3.774],[2.09,1.181,.137]],
 ['Coffee table','flat',[.058,.395,2.923],[2.09,.106,.719]],
 ['Sofa','flat',[0,.29,0],[2.956,.577,1.149]],
 ['Frame','flat',[3.342,1.232,2.325],[.23,2.489,.12]],
 ['Book shelf','flat',[-3.35,1.3,0],[.22,2.603,2]],
 ['Counter','kitchen',[.58,1.086,0],[6.27,.157,1.052]],
 ['Refrigerator','kitchen',[-3.144,1.11,.013],[1.137,2.222,1.195]],
 ['Holographic table','watch',[-.28,.501,3.611],[2.67,1.013,2.67]],
 ['Port console','watch',[-5.72,.557,2.012],[.611,1.059,2.31]],
 ['Cloud deck','orbit',[0,-3.977,-1.84],[6.92,6.614,5.879]]
].map(([name,location,center,size])=>({name,location,center,size,margin:.025}))
const makers={court:accord,orbit:relief,flat:morning,kitchen:pantry,watch:observatory}
function receiver(cast,x,y,z,w,d,opacity){
 const plane=new T.Mesh(new T.PlaneGeometry(w,d),new T.ShadowMaterial({color:0x181125,opacity,depthWrite:false}))
 plane.position.set(x,y,z);plane.rotation.x=-Math.PI/2;plane.receiveShadow=true;cast.add(plane)
}
export function build(){
 const camera=new T.PerspectiveCamera(38,16/9,.028,245),travel=operator(camera)
 const subjects={},cache=new Map()
 function prepare(name){
  if(cache.has(name))return cache.get(name)
  const room=new T.Scene(),cast=new T.Scene(),bridge=name==='court'||name==='watch',mil=name==='flat'||name==='kitchen'
  const city=name==='orbit'
  room.userData.bay=bridge?'bridge':mil?name:'basalt'
  lightSet(room,'room');lightSet(cast,'stage')
  const play=makers[name](room,cast,subjects)
  if(mil)receiver(cast,0,name==='flat'?.029:.0015,1.5,8.7,5.4,.43)
  if(bridge)receiver(cast,0,.002,1.2,name==='runway'?79:21,24,bridge?.56:.43)
  if(bridge)receiver(cast,0,.294,0,2.49,2.476,.55)
  look(room,cast);registerPass(room,cinema)
  const [color,fog,density,span,roomKey,actorKey,rim]=({
   watch:[0xb5d7ff,0x293858,.037,7.1,1.81,2.371,0x8bdcff],
   flat:[0xffe4be,0xe7b987,.048,4.64,1.902,2.322,0xffeca6],
   kitchen:[0xffebc9,0xe4b980,.039,4.74,1.813,2.296,0xffeba0],
   court:[0xabc7ec,0x354869,.037,7.09,1.76,2.43,0x9bd9ff],
   orbit:[0xffd39f,0x223562,.008,17,2.726,2.633,0x71d8ff]
  })[name]
  for(const s of [room,cast]){
   const key=s.getObjectByName('Sunlight'),actor=s===cast
   key.target.position.set(name==='runway'?10:0,bridge?1.71:1,0)
   key.position.set(bridge?-3.44:mil?-1.615:city?-11:-2.1,bridge?5.43:mil?3.051:city?19:3.713,bridge?3.61:mil?2.2:city?9:2.464)
   Object.assign(key.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:.038,far:city?83:29})
   key.shadow.camera.updateProjectionMatrix()
   key.shadow.mapSize.setScalar(actor?1536:2048)
   key.shadow.normalBias=actor?.0025:.006
   key.shadow.autoUpdate=actor||city||mil||bridge||name==='showroom'||name==='westminster'
   key.shadow.needsUpdate=true
   s.fog=new T.FogExp2(fog,density)
   s.environmentIntensity=actor?.32:city?.35:.26
   key.intensity=actor?actorKey:roomKey;key.color.set(actor?0xffe0bd:color)
   const back=s.getObjectByName('Warm rim');back.color.set(rim);back.intensity=actor?1.89:.583
  }
  cache.set(name,{room,cast,play});return cache.get(name)
 }
 if(typeof window==='undefined')for(const k of shots)prepare(k.location)
 let active=cache.get('court')
 function pose(t,i=indexAt(t)){
  active=prepare(shots[i].location);active.play(t);travel(t,i)
 }
 function contacts(report,t,i){
  const loc=shots[i].location,s=subjects
  report('lens',loc+' floor',camera.position.y-.06)
  inspect(s,camera,t,report,loc)
 }
 return {get room(){return active?.room},get cast(){return active?.cast},camera,subjects,pose,contacts}
}
