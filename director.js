import {T,V,pi,ease,S,lerp} from './production.js'
import {cinema} from './cinema.js'
import {look,preload} from './lookdev.js'
import {lightSet} from './src/finishes.js'
const params=new URLSearchParams(location.search), W=Number(params.get('w'))||1920,H=W*9/16
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'})
renderer.setSize(W,H)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.domElement.addEventListener("webglcontextlost",()=>{window.failed=true})
const output=document.createElement('canvas');output.width=W;output.height=H;document.body.appendChild(output)
const ctx=output.getContext('2d',{alpha:false})
const shade=ctx.createRadialGradient(W/2,H*.45,W*.19,W/2,H*.49,W*.63)
shade.addColorStop(0,'rgba(20,5,26,0)');shade.addColorStop(1,'rgba(20,5,26,.20)')
const worlds=new Map()
function setup(which,build){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(34,W/H,.034,150)
 room.userData.street=which==='avenue'
 if(!room.userData.street){lightSet(room,'room');lightSet(cast,'stage')}
 function view(from,to,fov=34,roll=0){
  camera.position.fromArray(from);camera.up.set(0,1,0);camera.lookAt(...to);camera.rotateZ(roll)
  camera.focus=camera.position.distanceTo(V(...to));camera.fov=fov;camera.updateProjectionMatrix();camera.updateMatrixWorld()
 }
 const play=build(room,cast,view)
 look(room,cast)
 if(!room.userData.street){
  for(const s of [room,cast]){
   const k=s.getObjectByName('Sunlight'),interior=which==='flat'
   k.target.position.set(0,.87,0);k.position.set(-4.5,interior?4.25:6,interior?1.8:2.7)
   k.shadow.mapSize.setScalar(s===cast?1536:2048)
   k.shadow.normalBias=s===cast?.0025:.005
   k.shadow.needsUpdate=true
   s.fog=new T.FogExp2(interior?0xffcca1:0x426c86,interior?.031:.073)
   s.environmentIntensity=s===cast?.32:.23
  }
 }
 const draw=cinema(renderer,room,cast,camera,W,H)
 return t=>{const overlay=play(t);draw(t);return overlay}
}
function locationName(t){
 if(t<5.84||t>=19.26&&t<23.86||t>=27.7&&t<29.45)return 'avenue'
 if(t>=40.27&&t<51.32)return 'bunker'
 return 'flat'
}
window.paint=async n=>{
 if(window.failed)throw Error('lost WebGL context')
 const t=n/30,key=locationName(t)
 if(!worlds.has(key)){
  const {build}=await import('./'+key+'.js');worlds.set(key,setup(key,build))
 }
 const overlay=worlds.get(key)(t)
 ctx.drawImage(renderer.domElement,0,0);ctx.fillStyle=shade;ctx.fillRect(0,0,W,H)
 ctx.save();ctx.scale(W/1920,H/1080)
 if(overlay)overlay(ctx)
 ctx.restore()
 return output.toDataURL('image/jpeg',.975).split(',')[1]
}
window.ready=preload()
if(!params.has('run'))window.ready.then(()=>window.paint(Math.round(30*Number(params.get('t')||0))))
