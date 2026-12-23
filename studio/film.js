import {T,ease} from '../king/studio.js'
import {build,indexAt,captions,hullY} from '../story.js'
const wide=new URLSearchParams(location.search).has('wide')
const W=wide?1920:1080,H=wide?1080:1920
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(W,H)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.debug.onShaderError=(gl,p,v,f)=>{throw Error([gl.getProgramInfoLog(p),gl.getShaderInfoLog(v),gl.getShaderInfoLog(f)].join('\n'))}
const {room,cast,camera,pose}=build(wide)
const canvas=document.createElement('canvas')
document.body.appendChild(canvas)
canvas.width=W;canvas.height=H
const ctx=canvas.getContext('2d')
const vignette=ctx.createRadialGradient(W*.5,H*.46,W*.26,W*.5,H*.46,H*.67)
vignette.addColorStop(0,'#00142500');vignette.addColorStop(1,'#02131f91')
function scene(t,i){
 pose(t,i)
 renderer.render(room,camera)
 ctx.drawImage(renderer.domElement,0,0)
 renderer.render(cast,camera)
 ctx.drawImage(renderer.domElement,0,0)
 ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H)
}
const lens=' "DejaVu Sans",sans-serif'
function instrument(x,label,value,color){
 ctx.save();ctx.translate(x,225)
 ctx.fillStyle='#031a29bd';ctx.beginPath();ctx.roundRect(0,0,302,143,12);ctx.fill()
 ctx.fillStyle=color;ctx.fillRect(0,12,5,118)
 ctx.font='bold 24px'+lens;ctx.fillText(label,24,42)
 ctx.fillStyle='white';ctx.font='bold 62px'+lens;ctx.fillText(value,21,115,260)
 ctx.restore()
}
function vector(x,y,dir,len,txt,c){
 ctx.save();ctx.translate(x,y);ctx.fillStyle=c;ctx.shadowColor='#061627';ctx.shadowBlur=11
 ctx.fillRect(-4,0,8,len*dir);ctx.translate(0,len*dir)
 ctx.beginPath();ctx.moveTo(-21,0);ctx.lineTo(0,dir*37);ctx.lineTo(21,0);ctx.fill()
 ctx.textAlign='center';ctx.font='bold 33px'+lens;ctx.fillText(txt,0,dir*74+11)
 ctx.restore()
}
function overlay(t){
 const window=(a,b)=>ease(a,a+.21,t)-ease(b-.21,b,t)
 ctx.save()
 const red=t<35,depth=window(19.09,34.71)+window(47.49,61.58)+window(67.81,69.48)
 if(depth>0){
  ctx.globalAlpha=depth
  instrument(77,red?'R–08   DEPTH':'S–12   DEPTH',Math.max(0,-hullY(t,+red)).toFixed(1)+' m',red?'#ffa68e':'#ffce61')
 }
 const hold=window(56.74,61.49)
 if(hold>0){
  ctx.globalAlpha=hold
  const s=Math.round(3*ease(56.72,57.1,t)+27*ease(57.75,58.11,t)+30*ease(58.83,59.22,t))
  instrument(W-408,'HOLD TIME',s===60?'01:00':'00:'+String(s).padStart(2,'0'),'#9eebef')
 }
 const force=window(31.85,34.53)+window(54.04,56.72)
 if(force>0){
  ctx.globalAlpha=force
  vector(W/2,722,-1,force*186,'BUOYANCY','#9af4ff')
  vector(W/2,1130,1,force*(red?87:186),'WEIGHT','#ffce61')
 }
 ctx.restore()
}
function titles(t){
 const [,str]=captions.findLast(c=>t>=c[0])??[]
 if(!str)return
 ctx.save();ctx.translate(W/2,wide?937:1514)
 ctx.textBaseline='middle';ctx.textAlign='center';ctx.lineJoin='round'
 ctx.font='bold 74px'+lens
 ctx.shadowColor='#02101ded';ctx.shadowBlur=16;ctx.shadowOffsetY=5
 ctx.lineWidth=5;ctx.strokeStyle='#031624a8';ctx.strokeText(str,0,0,873)
 ctx.fillStyle='#fcfeff';ctx.fillText(str,0,0,873)
 ctx.restore()
}
window.paint=frame=>{
 const t=frame/30
 scene(t,indexAt(t));overlay(t);titles(t)
 return canvas.toDataURL('image/jpeg',.968).split(',')[1]
}
