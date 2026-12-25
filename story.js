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
 locations:[{at:4.33,name:'Teluk Tanduk Emas',detail:'Layar, gelombang dan dinding pesisir'},{at:10.83,name:'Tembok Konstantinopel',detail:'Benteng batu dan cakrawala berkubah'},{at:27.34,name:'Bukit Galata',detail:'Menara beratap kerucut, rumah beratap genting dan lereng kayu'},{at:36.13,name:'Lintasan',detail:'Bilah kayu, penggulung dan garis pantai'}],
 actions:[{from:12.35,to:13.82,actor:'guard',prop:'pivot',event:'Penjaga memutar engkol rantai',contact:'engkol'},
 {from:28.52,to:29.55,actor:'worker',prop:'hoe',event:'Meratakan tanah dengan cangkul',contact:'cangkul'},
 {from:30.11,to:30.61,actor:'helper',prop:'board',event:'Memasang papan di bawah rol',contact:'papan'},
 {from:30.98,to:31.82,actor:'helper',prop:'brush',event:'Mengolesi kayu',contact:'oles'},
 {from:32.82,to:34.11,actor:'puller',prop:'tow',event:'Menguji tali penarik kapal',contact:'tarik 0'}],
 analogy:{from:45.11,to:46.24,objects:['firstLog','span'],actors:['guard'],contacts:['engkol'],activity:'Penjaga menahan rantai pada kayu apung',fixed:'Kapal memerlukan jalan ke teluk',changed:'Kayu menopang rantai di air dan lambung di darat',outcome:'Rantai masih utuh meski kapal sudah masuk',returnAt:49.96,returnTo:'big',consequence:'Kapal mencapai perairan di sebelah dalam rantai'}
}
export function build(){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(54,9/16,.036,162)
 const m=materials(),sky=world(room,cast,m),boats=fleet(room,cast,m),gate=blockade(cast,m),ramp=slipway(cast,m)
 const actors=[gate.guard,ramp.worker,ramp.helper,ramp.puller],lens=cameraPath(shots,false)
 let held=[]
 function pose(t,i=indexAt(t)){
  held=[]
  const attach=(hand,o,label)=>held.push([hand,o,label])
  sky(t);boats.animation(t);gate.act(t,attach);ramp.move(t,attach)
  lens(camera,t,i)
  camera.userData.renderFocus=Math.min(23,4.79*camera.focus)
 }
 function contacts(report,t){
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
