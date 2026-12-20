import {views,focusBlur} from './direction.js'
import {setInkLighting} from './ink.js'
import {T,pi,tau,random,ease,bump,clip} from '../king/studio.js'
import {build,shots,indexAt,captions,accentTimes,flashTimes} from '../story.js'
const wide=new URLSearchParams(location.search).has('wide')
const W=wide?1920:1080,H=wide?1080:1920
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(W,H)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.debug.onShaderError=(gl,p,v,f)=>{throw Error([gl.getProgramInfoLog(p),gl.getShaderInfoLog(v),gl.getShaderInfoLog(f)].join('\n'))}
const {room,cast,camera,pose,panels}=build(wide)
const canvas=document.createElement('canvas')
document.body.appendChild(canvas)
canvas.width=W;canvas.height=H
const ctx=canvas.getContext('2d')
let outgoing
const rand=random(7811)
const dust=Array.from({length:48},()=>[rand(),rand(),rand(),rand()])
const streaks=Array.from({length:103},()=>[rand()*tau,rand(),rand()])
function glow(x,y,r,c){
 const v=ctx.createRadialGradient(x,y,0,x,y,r)
 v.addColorStop(0,c);v.addColorStop(1,'#ffaf3c00');ctx.fillStyle=v;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function drawLayer(layer,split){
 if(!split){renderer.render(layer,camera);return}
 renderer.setScissorTest(true)
 for(let j=0;j<2;j++){
  const y=j?0:H/2
  renderer.setViewport(0,y,W,H/2);renderer.setScissor(0,y,W,H/2)
  renderer.render(layer,panels[j])
 }
 renderer.setScissorTest(false);renderer.setViewport(0,0,W,H)
}
function scene(t,index){
 const split=shots[index].set==='play'
 const {dark}=shots[index],blur=focusBlur(shots,t,index)
 setInkLighting(cast,room,!!dark)
 pose(t,index)
 renderer.setViewport(0,0,W,H)
 drawLayer(room,split)
 ctx.save()
 ctx.fillStyle='#19152b';ctx.fillRect(0,0,W,H);ctx.filter='blur('+blur+'px)';ctx.drawImage(renderer.domElement,0,0,W,H,0,0,W,H);ctx.restore()
 ctx.fillStyle=dark?'#120933ae':'#15143809';ctx.fillRect(0,0,W,H)
 if(!dark&&!room.userData.exterior)glow(.23*W,.31*H,625,'#ffdb8610')
 renderer.setViewport(0,0,W,H)
 drawLayer(cast,split)
 ctx.drawImage(renderer.domElement,0,0)
 if(split){
  ctx.save();ctx.fillStyle='#ffedb5';ctx.fillRect(0,H/2-5,W,10)
  ctx.font='900 44px "DejaVu Sans",Arial,sans-serif'
  for(let j=0;j<2;j++){
   const y=H/2*j+(j?91:58)
   ctx.fillStyle=j?'#aa2826':'#006c88';ctx.fillRect(0,y,213,72)
   ctx.fillStyle='white';ctx.fillText(j?'MAX':'TESS',37,y+51)
  }
  ctx.restore()
 }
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
function titles(t){
 const [start,str,accent]=captions.findLast(c=>t>=c[0])??[0,""]
 if(!str)return
 const sc=1+.081*bump(t,start,.148)
 ctx.save();ctx.translate(W/2,wide?947:t>=53.47&&t<58.79?960:1358);ctx.scale(wide?sc*.78:sc,wide?sc*.78:sc)
 ctx.textBaseline='middle';ctx.textAlign='center';ctx.lineJoin='round'
 const font=' "DejaVu Sans",Arial,sans-serif'
 ctx.font='900 96px'+font
 ctx.font='900 '+Math.min(86,Math.floor(96*794/ctx.measureText(str).width))+'px'+font
 ctx.shadowColor='#170820bd';ctx.shadowBlur=15;ctx.shadowOffsetY=11
 ctx.lineWidth=17;ctx.strokeStyle='#1d1229';ctx.strokeText(str,0,0)
 ctx.shadowColor='transparent'
 ctx.fillStyle=accent?'#fff1aa':'#fffef6';ctx.fillText(str,0,0)
 ctx.restore()
}
window.paint=frame=>{
 const t=frame/30,i=indexAt(t)
 const layers=views(shots,t,i)
 if(layers.length===1)scene(t,i)
 else{
  // Composite the two independent WebGL renders before drawing captions and accents once.
  if(!outgoing){outgoing=document.createElement('canvas');outgoing.width=W;outgoing.height=H}
  scene(t,layers[0][0])
  outgoing.getContext('2d').drawImage(canvas,0,0)
  scene(t,i)
  ctx.save();ctx.globalAlpha=1-layers[1][1];ctx.drawImage(outgoing,0,0);ctx.restore()
 }
 accents(t);titles(t)
 return canvas.toDataURL('image/jpeg',.968).split(',')[1]
}
