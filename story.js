import {T,V} from './production.js'
import {lightSet} from './src/finishes.js'
import {look} from './environment/lookdev.js'
import {cinema} from './environment/cinema.js'
import {registerPass} from './environment/runtime.js'
import './environment/index.js'
import {support} from './support.js'
import {homeworld,london,tokyo,emporium} from './landscapes.js'
import {build as bunker} from './bunker.js'
import {sortie} from './sortie.js'
import {at} from './takeout.js'
import {shots,indexAt,operator} from './lens.js'
export {duration,shots,indexAt} from './lens.js'
export * from './timing.js'
export const visualPlan={
 locations:[
 {name:'Imperial causeway',at:2.95,detail:'Ventilation louvers, linked breastplates, floor markings and gold kick plate'},
 {name:'Standing beds',at:15.56,detail:'Chipped standing stones, facets, crystals, ringed moon and gravel'},
 {name:'Recliner',at:19.36,detail:'Satin edging, piping, collapsed cushion, trim and the plaid'},
 {name:'Westminster',at:26.63,detail:'Two-storey bus, gilded stone tower, bridge rail and a scarlet phone booth'},
 {name:'Shibuya',at:32.7,detail:'Timber bench, wet pavement, hand-set bus sign, planters, lanterns and rain'},
 {name:'New York',at:35.17,detail:'Fire escapes, sliding glass front, layered brick and plants'},
 {name:'Sleep department',at:39.2,detail:'Stitched mattress, piping, quilted headboard and bedside lamps'},
 {name:'Bunker 07',at:42.3,detail:'Radar, guard chairs and sliding armored door'},
 {name:'Air base',at:44.76,detail:'Carter under glass, folding landing gear, brushed metal, hangars and runway lights'},
 {name:'Final slice',at:48.31,detail:'Cockpit tray, pepperoni, crumbs and an empty carton'}],
 actions:[{from:7.93,to:9.4,actor:'nate',prop:'parcel',event:'Move the box',contact:'box'}],
 analogy:{from:9.877,to:11.751,actors:['nate'],objects:['seat','parcel'],activity:'Offer a place beside him',fixed:'Carton resting on the left arm',changed:'Empty cushion yields to the palm',outcome:'The Emperor tries it',contacts:['pat'],returnTo:'seat',returnAt:19.46,consequence:'Everyone feels the padding'}
}
export const reviewTimes=[0,11,22,30,33,41,54,72,91,109,129,154,179,207,229,242,258,275,290,304,313,324,343,359,376,395,416,428,429,450,472,491,510,536,537,550,564,580,595,615,632,651,669,691,719,720,742,774,803,837,865,887,900,911,917,938,939,961,979,997,1018,1046,1047,1076,1093,1116,1134,1150,1167,1183,1204,1221,1236,1237,1263,1281,1300,1315,1316,1333,1348,1366,1380,1396,1404,1405,1425,1445,1464,1491,1512,1535,1554,1568,1581,1596].map(f=>f/30)
export const cameraObstacles=[
 ['Sofa back','court',[-1.3,1.01,3.131],[2.667,.57,.227]],
 ['Podium','court',[0,.138,0],[2.33,.281,2.3]],
 ['Window','court',[0,3,-5.29],[14,6,.26]],
 ['Obsidian','basalt',[0,.188,0],[1.182,.371,.831]],
 ['Parapet','westminster',[0,.39,-3.761],[19,.765,.338]],
 ['Shelter','shibuya',[0,2.498,-.155],[3.095,.176,1.611]],
 ['Lamp rail','showroom',[0,3.22,4.692],[18,.235,1.27]],
 ['Glass left','showroom',[-2.839,1.541,4.299],[1.805,3.082,.053]],
 ['Glass right','showroom',[2.839,1.541,4.299],[1.805,3.082,.053]],
 ['Mattress','showroom',[0,.444,-.178],[2.372,.565,1.778]],
 ['Command wall','bunker',[0,1.58,4.258],[8,3.315,.274]],
 ['Tarmac','runway',[0,-.22,0],[80,.44,28]]
].map(([name,location,center,size])=>({name,location,center,size,margin:.025}))
const makers={court:support,basalt:homeworld,westminster:london,shibuya:tokyo,showroom:emporium,bunker,runway:sortie}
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
  const city=['westminster','shibuya','runway','basalt'].includes(name)
  room.userData.bay=bridge?'bridge':name
  lightSet(room,'room');lightSet(cast,'stage')
  const play=makers[name](room,cast,subjects)
  receiver(cast,0,.002,1.2,name==='runway'?79:21,24,bridge?.56:.43)
  if(bridge)receiver(cast,0,.294,0,2.49,2.476,.55)
  look(room,cast);registerPass(room,cinema)
  const [color,fog,density,span,roomKey,actorKey,rim]=({
   court:[0xabc7ec,0x354869,.037,7.09,1.76,2.43,0x9bd9ff],
   basalt:[0xff985d,0x844862,.045,8,2.85,2.128,0x54e8ff],
   westminster:[0xffd898,0xe3bfb0,.021,16,2.782,2.494,0xffbe68],
   shibuya:[0xb0dbff,0x4b5884,.044,8,1.26,1.974,0xff859b],
   showroom:[0xffe6b7,0xd0a180,.022,11,1.81,2.073,0xffd191],
   bunker:[0x99cff2,0x1a384a,.036,5,1.613,2.035,0x80ecf8],
   runway:[0xffcd91,0x94a1bd,.017,34,2.589,2.457,0xace5ff]
  })[name]
  for(const s of [room,cast]){
   const key=s.getObjectByName('Sunlight'),actor=s===cast
   key.target.position.set(name==='runway'?10:0,bridge?1.71:1,0)
   key.position.set(bridge?-3.44:mil?-1.615:city?-11:-2.1,bridge?5.43:mil?3.051:city?19:3.713,bridge?3.61:mil?2.2:city?9:2.464)
   Object.assign(key.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:.038,far:city?83:29})
   key.shadow.camera.updateProjectionMatrix()
   key.shadow.mapSize.setScalar(actor?1536:2048)
   key.shadow.normalBias=actor?.0025:.006
   key.shadow.autoUpdate=actor||mil||bridge||name==='showroom'||name==='westminster'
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
   face(s.E,'Emperor',.822);face(s.nate,'Nate',.326)
   report('plate','base',s.parcel.position.y-.629)
   if(t>.981&&t<1.081)report('toe','obstacle',.198-dist(s.toe,s.stop))
   if(t>=7.933&&t<8.062)report('hand','box',.13-dist(s.rig.left,s.parcel))
   if([304,305,323,324,343,344].includes(Math.round(t*30)))report('hand','pat',.077-dist(s.rig.left,s.spot))
   if(t>=19.099)report('cushion','frame',s.seat.position.y-.395)
   if(t>46.79)report('hand','too far',dist(s.rig.left,s.crust)-.06)
   for(const {a,j,d} of s.army)face(a,'guard '+d+' '+j,.392)
  }else if(loc==='basalt'){
   for(const {a} of s.rocks)face(a,'sleepers',.36)
  }else if(loc==='westminster'){
   face(s.guard,'London guard',.484)
   if(t<29.791)for(let j=0;j<2;j++)report('hand','rifle '+j,.013-dist(s.guard.limbs[j].hand,[s.h1,s.h2][j]))
   report('weapon','stone',s.gun.position.y-.112)
   for(const {q} of s.team)face(q,'troops',.37)
  }else if(loc==='shibuya'){
   s.bench.forEach((q,j)=>{face(q,'commuter '+j,.369);if(j)report('passenger '+j,'neighbor',dist(q.head,s.bench[j-1].head)-.652)})
  }else if(loc==='showroom'){
   for(const q of s.shoppers)face(q,'battalion',.34)
   report('bed','frame',s.mat.position.y-.503)
   for(const [j,q] of s.shoppers.slice(0,3).entries()){
    const top=s.mat.position.y+.222*s.mat.scale.y
    for(const limb of q.limbs){
     const foot=at(limb.foot)
     report('foot '+j+' '+limb.d,'mattress edge',Math.max(foot.z-.946,foot.y-.067-top))
    }
    if(j)report('shopper '+j,'neighbor',dist(q.head,s.shoppers[j-1].head)-.667)
   }
  }else if(loc==='bunker'){
   face(s.carter,'Carter',.196)
   for(const q of s.watch)face(q,'watch',.144)
  }else if(loc==='runway'){
   face(s.fighter.pilot,'pilot',.148)
   report('plane','pavement',s.fighter.body.position.y-1.399)
  }
 }
 return {get room(){return active?.room},get cast(){return active?.cast},camera,subjects,pose,contacts}
}

