import {T,V} from './production.js'
import {lightSet} from './src/finishes.js'
import {look} from './environment/lookdev.js'
import {cinema} from './environment/cinema.js'
import {registerPass} from './environment/runtime.js'
import './environment/index.js'
import {clearances} from './clearance.js'
import {holdout} from './holdout.js'
import {orbit} from './orbit.js'
import {at} from './takeout.js'
import {shots,indexAt,operator} from './lens.js'
export {duration,shots,indexAt} from './lens.js'
export * from './timing.js'
export const visualPlan={
 locations:[
 {name:'Couch and tray',at:1.37,detail:'Corrugated carton, upholstery, braided drawstrings, cheese and knurled bolts'},
 {name:'Command alert',at:5.78,detail:'Red beacons wash the pipes and railings in the command gallery'},
 {name:'Recognition bay',at:8.6,detail:'Recessed scanner, track, rivets, identity strip and a live capture'},
 {name:'Earth orbit',at:15.944,detail:'Continent contours, lights, clouds, atmosphere, aim rings and gun turrets'},
 {name:'Override console',at:20.161,detail:'Satin brass, milled shoulders, luminous switch and knurled base'},
 {name:'Starboard hatch',at:22.603,detail:'Sliding metal doors, pneumatic cylinders, running rails and airlock'},
 {name:'Defense shield',at:24.461,detail:'Impact waves travel across the triangular shield to the scanner'},
 {name:'Under the couch',at:34.532,detail:'Tapered timber feet, woven upholstery, handle and polished deck'},
 {name:'Lever and staff',at:38.117,detail:'Two grips, telescoping wood and metal end cap'},
 {name:'Recliner',at:42.707,detail:'Seat stitching, metal rivets, backrest and dress uniform'},
 {name:'The stowaway',at:50.976,detail:'Striped tail, eyelashes, whiskers and cream paws between the cushions'},
 {name:'Witness gallery',at:54.79,detail:'Telemetry relays, instrument pods, medals and backlit ceiling'}],
 actions:[{from:36.129,to:37.772,actor:'nate',prop:'hand',event:'Offer the telescoping cane',contact:'handle'}],
 analogy:{from:1.154,to:2.118,actors:['nate'],objects:['parcel','wedge'],activity:'Pass the last slice',fixed:'The carton remains on the table',changed:'The slice comes within reach',outcome:'Nate takes a bite and the Emperor has a friend',contacts:['pizza'],returnTo:'parcel',returnAt:4.133,consequence:'Nate returns the favor with his cane'}
}
export const reviewTimes=[0,9,18,23,30,38,47,54,62,74,88,102,119,130,138,154,169,187,207,221,244,261,281,299,323,345,357,371,384,399,419,441,442,457,474,490,510,525,533,534,562,583,605,624,651,668,685,701,712,719,727,733,743,761,783,798,818,831,854,873,891,912,929,951,972,989,1008,1028,1043,1053,1063,1081,1100,1122,1141,1155,1169,1187,1204,1215,1228,1241,1255,1277,1293,1308,1327,1347,1361,1382,1407,1433,1447,1458,1471,1490,1509,1524,1546,1563,1585,1599,1629,1656].map(f=>f/30)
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
 ['Cloud deck','orbit',[0,-3.977,-1.84],[6.92,6.614,5.879]]
].map(([name,location,center,size])=>({name,location,center,size,margin:.025}))
const makers={court:holdout,orbit}

function receiver(cast,x,y,z,w,d,opacity){
 const plane=new T.Mesh(new T.PlaneGeometry(w,d),new T.ShadowMaterial({color:0x181125,opacity,depthWrite:false}))
 plane.position.set(x,y,z);plane.rotation.x=-Math.PI/2;plane.receiveShadow=true;cast.add(plane)
}
export function build(){
 const camera=new T.PerspectiveCamera(38,16/9,.028,245),travel=operator(camera)
 const subjects={},cache=new Map()
 function prepare(name){
  if(cache.has(name))return cache.get(name)
  const room=new T.Scene(),cast=new T.Scene(),bridge=name==='court',mil=name==='bunker'
  const city=name==='orbit'
  room.userData.bay=bridge?'bridge':'basalt'
  lightSet(room,'room');lightSet(cast,'stage')
  const play=makers[name](room,cast,subjects)
  if(bridge)receiver(cast,0,.002,1.2,name==='runway'?79:21,24,bridge?.56:.43)
  if(bridge)receiver(cast,0,.294,0,2.49,2.476,.55)
  look(room,cast);registerPass(room,cinema)
  const [color,fog,density,span,roomKey,actorKey,rim]=({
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
  const dist=(a,b)=>at(a).distanceTo(at(b))
  const face=(a,label,r)=>report('lens',label,dist(camera,a.head)-r)
  if(loc==='court'){
   clearances(s,t,report)
   face(s.E,'Emperor',.836);face(s.nate,'Nate',.342)
   for(const {a,j,d} of s.army)face(a,'guard '+d+' '+j,.39)
   if(t>.599&&t<.917)report('hand','lift pizza',.011-dist(s.E.limbs[0].hand,s.goal))
   if(t>=1.546&&t<1.724)report('hand','pizza',.113-dist(s.rig.left,s.wedge))
   if(t>6.51&&t<12.611)face(s.scanned,'scan',.747)
   if(s.root.visible&&t>6.6)report('lens','button',dist(camera,s.button)-.209)
   if(t>21.963)face(s.carter,'Carter',.207)
   if(t>24.213&&t<24.323)report('shield','right palm',.027-dist(s.palm,s.impact))
   if(t>35.291){
    report('staff','fixed length',.0001-Math.abs(.731-dist(s.start,s.end)))
    report('stick','deck',Math.min(at(s.start).y,at(s.end).y)-.028)
   }
   if(t>=35.292&&t<38.019)report('hand','handle',.006-dist(s.hand,s.rig.left))
   if(t>=38.032)report('hand','emperor grip',.006-dist(s.pad,s.grip))
   if(t>=40.292&&t<41.396)report('tip','two inches',.0005-Math.abs(dist(s.end,s.bull)-.0508))
   if(t>41.747&&t<44.056)s.hands.forEach((h,j)=>report('hand','push '+j,.006-dist(h,s.grips[j])))
   if(t>48.12)report('lens','kitten',dist(camera,s.catHead)-.171)
  }else{
   report('lens','Earth',dist(camera,s.earth)-5.85)
   for(const {ship,j} of s.fleet)report('camera','saucer '+j,dist(camera,ship)-ship.scale.x)
  }
 }
 return {get room(){return active?.room},get cast(){return active?.cast},camera,subjects,pose,contacts}
}
