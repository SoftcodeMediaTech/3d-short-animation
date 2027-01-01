import {prepareEnvironment,environmentPass} from '../environment/runtime.js'
import {T,pi,tau,random,ease,bump,clip} from './studio.js'
import {build} from './stage.js'
import {shots,indexAt,captions} from './beats.js'
const wide=new URLSearchParams(location.search).has('wide')
const W=wide?1920:1080,H=wide?1080:1920
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(W,H)
renderer.debug.onShaderError=(gl,p,v,f)=>{throw Error([gl.getProgramInfoLog(p),gl.getShaderInfoLog(v),gl.getShaderInfoLog(f)].join('\n'))}
await prepareEnvironment()
const {room,cast,camera,pose}=build(wide)
const projectEnvironment=environmentPass(renderer,room,cast,camera,W,H)
if(projectEnvironment){renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap}
const canvas=document.createElement('canvas'),copy=document.createElement('canvas')
document.body.appendChild(canvas)
for(const c of [canvas,copy]){c.width=W;c.height=H}
const ctx=canvas.getContext('2d'),aux=copy.getContext('2d')
const rand=random(7811)
const dust=Array.from({length:94},()=>[rand(),rand(),rand(),rand()])
const streaks=Array.from({length:103},()=>[rand()*tau,rand(),rand()])
function glow(x,y,r,c){
 const v=ctx.createRadialGradient(x,y,0,x,y,r)
 v.addColorStop(0,c);v.addColorStop(1,'#ffaf3c00');ctx.fillStyle=v;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function scene(t,index){
 const shot=shots[index][1],dark=['vanish','haunted','ominous'].includes(shot)
 pose(t,index)
 if(projectEnvironment){projectEnvironment(t);ctx.drawImage(renderer.domElement,0,0);return}
 renderer.setViewport(0,0,W/2,H/2)
 renderer.render(room,camera)
 ctx.save()
 ctx.filter='blur(7px)';ctx.drawImage(renderer.domElement,0,H/2,W/2,H/2,-W/60,-H/60,W*31/30,H*31/30);ctx.restore()
 ctx.fillStyle=dark?'#120933ae':'#25182e2d';ctx.fillRect(0,0,W,H)
 if(!dark)glow(164,424,876,'#ffca785a')
 renderer.setViewport(0,0,W,H)
 renderer.render(cast,camera)
 ctx.drawImage(renderer.domElement,0,0)
 if(dark){
  const f=shot==='vanish'?ease(15.833,17.01,t)*(1-ease(17.44,18.11,t)):shot==='haunted'?.42*ease(19.46,20,t):.67
  ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=f
  glow(.47*W,.43*H,782,'#0adada58');ctx.restore()
 }else glow(0,147,906,'#ffbc751e')
 for(let [x,y,p,k] of dust){
  ctx.fillStyle=dark?'#b4fff977':'#fff6c368'
  ctx.beginPath();ctx.arc(W*x+28*Math.sin(t*1.32+p*55),H*((y+10-t*.031*k)%1),.92+p*2,0,tau);ctx.fill()
 }
 const v=ctx.createRadialGradient(W*.508,H*.45,365,W*.5,H*.45,1220)
 v.addColorStop(0,'#20082f00');v.addColorStop(1,dark?'#090320d4':'#26051b9f')
 ctx.fillStyle=v;ctx.fillRect(0,0,W,H)
}
function accents(t){
 const power=Math.max(...[.641,6.29,9.886,17.226,24.53,28.013].map(a=>bump(t,a,.509)))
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
 if(t>17.32&&t<17.544){ctx.fillStyle='rgba(197,255,250,'+.44*bump(t,17.32,.224)+')';ctx.fillRect(0,0,W,H)}
}
function titles(t){
 const [start,str]=captions.findLast(c=>t>=c[0])
 if(!str)return
 const accent=/FIRED|horrified|FIVE|POTATO|disappeared|laughing|circle|then/.test(str)
 const sc=1+.081*bump(t,start,.148)
 ctx.save();ctx.translate(W/2,wide?947:1462);ctx.scale(wide?sc*.78:sc,wide?sc*.78:sc)
 ctx.textBaseline='middle';ctx.textAlign='center';ctx.lineJoin='round'
 const font=' "DejaVu Sans",Arial,sans-serif'
 ctx.font='900 96px'+font
 ctx.font='900 '+Math.min(96,Math.floor(96*916/ctx.measureText(str).width))+'px'+font
 ctx.shadowColor='#170820bd';ctx.shadowBlur=15;ctx.shadowOffsetY=11
 ctx.lineWidth=17;ctx.strokeStyle='#1d1229';ctx.strokeText(str,0,0)
 ctx.shadowColor='transparent'
 ctx.fillStyle=accent?'#ffe453':'#fffef6';ctx.fillText(str,0,0)
 ctx.restore()
}
window.paint=frame=>{
 const t=frame/30,i=indexAt(t)
 const prev=shots[i][0],next=shots[i+1]?.[0]??40
 const cut=t-prev<.083?i:next-t<.083?i+1:0
 if([1,6,8].includes(cut)){
  const time=shots[cut][0]
  scene(t,cut-1);aux.drawImage(canvas,0,0)
  scene(t,cut)
  ctx.globalAlpha=1-ease(time-.083,time+.083,t);ctx.drawImage(copy,0,0);ctx.globalAlpha=1
 }else scene(t,i)
 accents(t);titles(t)
 return canvas.toDataURL('image/jpeg',.968).split(',')[1]
}
