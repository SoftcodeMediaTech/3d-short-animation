import {prepareEnvironment,environmentPass} from '../environment/runtime.js'
import {captionTrack,drawCaption} from './captions.js'
import {focusBlur} from './direction.js'
import {setInkLighting} from './ink.js'
import {T,pi,tau,random,ease,bump,clip} from '../king/studio.js'
import {environmentAudit} from './visual.js'
import * as story from '../story.js'
import {build,shots,indexAt,captions,accentTimes,flashTimes} from '../story.js'
const wide=new URLSearchParams(location.search).has('wide')
const W=wide?1920:1080,H=wide?1080:1920
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(W,H)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.debug.onShaderError=(gl,p,v,f)=>{throw Error([gl.getProgramInfoLog(p),gl.getShaderInfoLog(v),gl.getShaderInfoLog(f)].join('\n'))}
if(new URLSearchParams(location.search).has("models")){
 window.paint=await (await import("./model-review.js")).review(renderer)
}else{
await Promise.all([story.preload?.(),prepareEnvironment()])
const stage=build(wide)
const {camera,pose}=stage
let room,cast
const passes=new WeakMap()
const locations=new Map((story.visualPlan?.locations??[]).map(l=>[Math.round(l.at*30),l.name]))
const track=captionTrack(captions,story.duration)
const canvas=document.createElement('canvas')
document.body.appendChild(canvas)
canvas.width=W;canvas.height=H
const ctx=canvas.getContext('2d')
const rand=random(7811)
const dust=Array.from({length:48},()=>[rand(),rand(),rand(),rand()])
const streaks=Array.from({length:103},()=>[rand()*tau,rand(),rand()])
function glow(x,y,r,c){
 const v=ctx.createRadialGradient(x,y,0,x,y,r)
 v.addColorStop(0,c);v.addColorStop(1,'#ffaf3c00');ctx.fillStyle=v;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function classicScene(t,index){
 const {dark}=shots[index],blur=focusBlur(shots,t,index)*(story.blurScale?.(t)??1)
 setInkLighting(cast,room,!!dark)
 pose(t,index)
 renderer.setViewport(0,0,W,H)
 renderer.render(room,camera)
 ctx.save()
 ctx.fillStyle='#19152b';ctx.fillRect(0,0,W,H);ctx.filter='blur('+blur+'px)';ctx.drawImage(renderer.domElement,0,0,W,H,0,0,W,H);ctx.restore()
 ctx.fillStyle=dark?'#120933ae':'#15143809';ctx.fillRect(0,0,W,H)
 if(!dark&&!room.userData.exterior)glow(.23*W,.31*H,625,'#ffdb8610')
 renderer.setViewport(0,0,W,H)
 renderer.render(cast,camera)
 ctx.drawImage(renderer.domElement,0,0)
 if(dark){
  const f=.46
  ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=f
  glow(.47*W,.43*H,782,'#0adada58');ctx.restore()
 }else glow(0,147,706,'#ffbc7509')
 for(let [x,y,p,k] of dust){
  ctx.fillStyle=dark?'#b4fff977':'#fff6c368'
  ctx.beginPath();ctx.arc(W*x+28*Math.sin(t*1.32+p*55),H*((y+10-t*.031*k)%1),.92+p*2,0,tau);ctx.fill()
 }
 const v=ctx.createRadialGradient(W*.508,H*.45,365,W*.5,H*.45,1220)
 v.addColorStop(0,'#20082f00');v.addColorStop(1,dark?'#090320d4':'#130e36a8')
 ctx.fillStyle=v;ctx.fillRect(0,0,W,H)
}
function accents(t){
 const power=Math.max(0,...accentTimes.map(a=>bump(t,a,.509)))
 if(power>0){
  ctx.save();ctx.translate(W/2,H*.45)
  for(let [a,k,r] of streaks){
   const v=(1.05-.35*power)*(.84+k*.36)*655
   ctx.save();ctx.rotate(a)
   ctx.beginPath();ctx.moveTo(v,0);ctx.lineTo(1280,14*r);ctx.lineTo(1280,-14*r);ctx.closePath()
   ctx.fillStyle='rgba(255,250,201,'+power*(.29+r*.46)+')';ctx.fill();ctx.restore()
  }
  ctx.restore()
 }
 for(const start of flashTimes)if(t>start&&t<start+.224){ctx.fillStyle='rgba(197,255,250,'+.44*bump(t,start,.224)+')';ctx.fillRect(0,0,W,H)}
}
const vignette=ctx.createRadialGradient(W*.5,H*.46,Math.min(W,H)*.26,W*.5,H*.46,Math.max(W,H)*.67)
vignette.addColorStop(0,'#00142500');vignette.addColorStop(1,'#06204845')
function scene(t,i){
 pose(t,i)
 room=stage.room;cast=stage.cast
 setInkLighting(cast,room,!!shots[i].dark)
 if(!passes.has(room))passes.set(room,environmentPass(renderer,room,cast,camera,W,H))
 const projectEnvironment=passes.get(room)
 const location=locations.get(Math.round(t*30))
 if(location)environmentAudit(room,location,camera)
 if(projectEnvironment){
  projectEnvironment(t)
  ctx.clearRect(0,0,W,H)
  ctx.drawImage(renderer.domElement,0,0)
  ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H)
  return
 }
 renderer.autoClear=true
 renderer.render(room,camera)
 // The sun and every shadow caster in the park are stationary.
 if(story.staticSun)room.getObjectByName('Sunlight').shadow.autoUpdate=false
 // The scenery shares the depth buffer with the coach, rails and riders.
 // Only the distant park softens when the lens moves in close.
 const radius=Math.max(0,Math.min(5.6,23/(camera.focus||Infinity)-1.09))
 ctx.clearRect(0,0,W,H);ctx.save()
 if(radius>.35)ctx.filter='blur('+radius.toFixed(2)+'px)'
 ctx.drawImage(renderer.domElement,0,0)
 ctx.restore()
 renderer.setClearColor(0x000000,0);renderer.clearColor()
 renderer.autoClear=false
 renderer.render(cast,camera)
 ctx.drawImage(renderer.domElement,0,0)
 ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H)
}
const lens=' "DejaVu Sans",sans-serif'
window.paint=frame=>{
 const t=frame/30,i=indexAt(t)
 scene(t,i)
 accents(t)
 story.overlay?.(ctx,t,{W,H,wide,lens})
 drawCaption(ctx,track,t,wide,story.captionY)
 return canvas.toDataURL('image/jpeg',.968).split(',')[1]
}

}
