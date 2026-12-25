import {height} from './bukit.js'
import {siege} from './kepung.js'
import {T,V,pi,ease,clip} from './king/studio.js'
import {cameraPath} from './studio/direction.js'
import {shots,indexAt} from './lensa.js'
import {materials} from './bahan.js'
import {world,Z,slope,level} from './selat.js'
import {fleet} from './kapal.js'
import {blockade,pos} from './awak.js'
import {slipway} from './galata.js'
export * from './timing.js'
export * from './lensa.js'
export {preload} from './textures.js'
export const staticSun=true,agoraAssets=true
export const cameraObstacles=[
 {name:'Galata',center:[19.3,8,-2.61],size:[6.35,16,6.35],margin:.14},
 {name:'Benteng',center:[13.8,2.85,3.4],size:[2.92,5.7,14.4],margin:.1},
 {name:'Air',center:[0,-.5,0],size:[160,1,160],margin:.1,targetWindows:[[1.45,2.25],[28.8,32.64]]}]
export const visualPlan={
 locations:[{at:4.33,name:'Teluk Tanduk Emas',detail:'Layar, gelombang dan dinding pesisir'},{at:10.83,name:'Tembok darat Konstantinopel',detail:'Barisan infanteri, panji, meriam, parit dan dua tembok pertahanan'},{at:13.65,name:'Dermaga Bizantium',detail:'Prajurit berzirah menarik rantai melalui rol kayu'},{at:25.38,name:'Galata',detail:'Menara dan rumah di kaki bukit'},{at:27.11,name:'Punggung bukit',detail:'Batu dan pohon menyembunyikan jalur kapal'},{at:28.31,name:'Lembah Galata',detail:'Lintasan di lereng belakang, kayu bertumpuk dan panji'},{at:36.13,name:'Lintasan',detail:'Bilah kayu, penggulung dan garis pantai'}],
 actions:[{from:12.32,to:14.97,actor:'lead',prop:'iron',event:'Regu Bizantium membentangkan rantai',contact:'rantai kiri 3'},
 {from:28.84,to:29.55,actor:'worker',prop:'hoe',event:'Meratakan tanah dengan cangkul',contact:'cangkul'},
 {from:30.11,to:30.61,actor:'helper',prop:'board',event:'Memasang papan di bawah rol',contact:'papan'},
 {from:30.98,to:31.82,actor:'helper',prop:'brush',event:'Mengolesi kayu',contact:'oles'},
 {from:32.82,to:34.11,actor:'puller',prop:'tow',event:'Menguji tali penarik kapal',contact:'tarik 0'}],
 analogy:{from:45.11,to:46.24,objects:['firstLog','span'],actors:['guard'],contacts:['engkol'],activity:'Penjaga menahan rantai pada kayu apung',fixed:'Kapal memerlukan jalan ke teluk',changed:'Kayu menopang rantai di air dan lambung di darat',outcome:'Rantai masih utuh meski kapal sudah masuk',returnAt:49.96,returnTo:'big',consequence:'Kapal mencapai perairan di sebelah dalam rantai'}
}
export function build(){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(54,9/16,.036,162)
 const m=materials(),sky=world(room,cast,m),boats=fleet(room,cast,m),gate=blockade(cast,m),ramp=slipway(cast,m)
 const actors=[gate.guard,ramp.worker,ramp.helper,ramp.puller],lens=cameraPath(shots,false)
 function groupForHarbour(scene){
  const g=new T.Group()
  for(const obj of scene.children.slice())if(obj.isGroup||obj.isMesh)g.add(obj)
  scene.add(g);return g
 }
 const sea=groupForHarbour(room),port=groupForHarbour(cast),army=siege(room,m)
 const sun=room.getObjectByName('Sunlight')
 let held=[]
 function pose(t,i=indexAt(t)){
  held=[]
  const attach=(hand,o,label)=>held.push([hand,o,label])
  const land=t>=234/30&&t<367/30
  if(land||army.root.visible!==land)sun.shadow.needsUpdate=true
  army.root.visible=land;sea.visible=port.visible=!land
  room.fog.density=land?.0123:t>=749/30&&t<1289/30?.0126:t>=1419/30?.012:.0167
  if(land){
   army.move(t)
   sun.target.position.set(0,0,10);sun.position.set(-21,31,31)
  }else{
   sun.target.position.set(5,0,-12);sun.position.set(-18,27,2)
   sky(t);boats.animation(t);gate.act(t,attach);ramp.move(t,attach)
   if(t>=367/30&&t<485/30){
    const key=cast.getObjectByName('Sunlight')
    key.position.set(-32,19,14);key.target.position.set(-16,1,0)
   }
  }
  camera.fov=land?64:t>=749/30&&t<865/30?63:54;camera.updateProjectionMatrix()
  lens(camera,t,i)
  camera.userData.renderFocus=Math.min(23,4.79*camera.focus)
 }
 function contacts(report,t){
  if(army.root.visible){
   report('camera','army',camera.position.y-4.24)
   report('march','ditch',15.79-.45-.123-.139-(t-7.8)*.461*1.035-6.58)
   return
  }
  if(t>=367/30&&t<485/30)for(let {actor,link,i} of gate.team){
   report('head '+i,'camera',pos(actor.head).distanceTo(camera.position)-.34)
   report('hand '+i,'link',.38-pos(actor.left).distanceTo(pos(link)))
   if(i)report('head '+i,'next',pos(actor.head).distanceTo(pos(gate.team[i-1].actor.head))-.601)
   for(const foot of actor.feet)report('foot '+i,'pier',pos(foot).y-.485)
  }
  const {x,y,z}=camera.position
  if(x>=10&&z<0)report('lens','ridge',y-height(x,z)-.63)
  for(const [hand,o,label] of held) report('hand',label,.0012-pos(hand).distanceTo(pos(o)))
  for(const [j,a] of actors.entries()){
   report('camera','head '+j,pos(a.head).distanceTo(camera.position)-.35)
   if(j)for(const foot of a.feet){const f=pos(foot);report('foot '+j,'track',f.y-level(f.x))}
  }
  for(let [label,o] of [['small',ramp.small],['big',ramp.big]]){
   const p=pos(o)
   report(label,'ramp',p.y-level(p.x)-.456)
  }
  report('deck','chain',pos(gate.firstLog).z-.604-.06)
  report('boats','keels',pos(ramp.small).distanceTo(pos(ramp.big))-6.2)
  report('lens','slope',camera.position.y-Math.max(0,level(camera.position.x))-.05)
 }
 return {room,cast,camera,pose,contacts,subjects:{...gate,...ramp}}
}
