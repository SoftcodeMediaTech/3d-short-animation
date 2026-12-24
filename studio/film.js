import {preload} from '../outdoors.js'
import {T} from '../king/studio.js'
import {setInkLighting} from './ink.js'
import * as story from '../story.js'
const {build,indexAt,shots,captions}=story
const wide=new URLSearchParams(location.search).has('wide')
const W=wide?1920:1080,H=wide?1080:1920
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(W,H)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.debug.onShaderError=(gl,p,v,f)=>{throw Error([gl.getProgramInfoLog(p),gl.getShaderInfoLog(v),gl.getShaderInfoLog(f)].join('\n'))}
await preload()
const {room,cast,camera,pose}=build(wide)
const canvas=document.createElement('canvas')
document.body.appendChild(canvas)
canvas.width=W;canvas.height=H
const ctx=canvas.getContext('2d')
const vignette=ctx.createRadialGradient(W*.5,H*.46,Math.min(W,H)*.26,W*.5,H*.46,Math.max(W,H)*.67)
vignette.addColorStop(0,'#00142500');vignette.addColorStop(1,'#06204845')
function scene(t,i){
 setInkLighting(cast,room,!!shots[i].dark)
 pose(t,i)
 renderer.autoClear=true
 renderer.render(room,camera)
 // The sun and every shadow caster in the park are stationary.
 room.getObjectByName('Sunlight').shadow.autoUpdate=false
 // The scenery shares the depth buffer with the coach, rails and riders.
 // Only the distant park softens when the lens moves in close.
 const radius=Math.max(0,Math.min(5.6,23/camera.focus-1.09))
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
function titles(t){
 const [,str]=captions.findLast(c=>t>=c[0])??[]
 if(!str)return
 ctx.save();ctx.translate(W/2,story.captionY?.(t,wide)??(wide?937:1514))
 ctx.textBaseline='middle';ctx.textAlign='center';ctx.lineJoin='round'
 ctx.font='bold 88px'+lens
 ctx.shadowColor='#0c0a13a0';ctx.shadowBlur=4;ctx.shadowOffsetY=6
 ctx.lineWidth=19;ctx.strokeStyle='#0a0810';ctx.strokeText(str,0,0,873)
 ctx.shadowColor='transparent';ctx.lineWidth=3;ctx.strokeStyle='#ffffff';ctx.strokeText(str,0,0,873)
 ctx.fillStyle='#ffffff';ctx.fillText(str,0,0,873)
 ctx.restore()
}
window.paint=frame=>{
 const t=frame/30
 scene(t,indexAt(t));titles(t)
 return canvas.toDataURL('image/jpeg',.968).split(',')[1]
}
