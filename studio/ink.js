// Lines are defined in face coordinates. There is no temporal noise or
// dependence on the previous frame, including when rendering out of order.
import {T,V,pi,tau,random,clip,art,mesh,basic,bump,dot,path} from '../king/studio.js'
const sets=new WeakMap()
export function setInkLighting(cast,room,dark=false){
 sets.set(cast,{room,dark})
}
function lighting(cast,head){
 const {room,dark}=sets.get(cast)??{room:cast,dark:false}
 const day=!!room.userData.exterior
 const key=room.getObjectByName('Sunlight')??cast.getObjectByName('Sunlight')
 const direction=key?key.getWorldPosition(V()).sub(key.target.getWorldPosition(V())):V(-1,1,.6)
 direction.normalize().applyQuaternion(head.getWorldQuaternion(new T.Quaternion()).invert())
 const power=key?(key.visible?clip(key.intensity/(day?4.23:1.24)):0):.86
 const tint=key?.color??new T.Color(0xffead9)
 const hue=tint.clone().multiplyScalar(1/Math.max(.01,tint.r,tint.g,tint.b))
 const strength=power*(dark?.52:1)
 // Linear RGB endpoints for warm interiors, daylight and blue night scenes.
 const shade=new T.Color(dark?0x24152f:day?0x171320:0x21172a)
 const sun=new T.Color(dark?0x493461:day?0x39262a:0x382333).multiply(hue)
 sun.lerp(shade,1-strength)
 return {direction,day,dark,shade,sun}
}
// Preserve the silhouette's diameter. Only the border between the white
// porcelain and the ink moves with the key, strongest under the jaw.
export function contour(face){
 const geo=face.geometry,base=geo.attributes.normal,inside=geo.attributes.position
 const shell=geo.clone(),outside=shell.attributes.position
 const colors=new T.Float32BufferAttribute(new Float32Array(base.count*3),3)
 shell.setAttribute('color',colors)
 const rim=mesh(face,shell,basic(0xffffff,{vertexColors:true,side:T.BackSide}))
 rim.name='ink contour';rim.scale.setScalar(1.022)
 const color=new T.Color(),waves=[]
 for(let j=0;j<base.count;j++){
  const x=base.getX(j),y=base.getY(j),z=base.getZ(j)
  const ripple=.0045*Math.sin(5*x+3*y+4*z)+.0021*Math.sin(13*y-8*x+7*z)
  const r=1+ripple*(1-x*x)
  outside.setXYZ(j,r*x,r*y,r*z)
  waves.push(.0026*Math.cos(9*y+11*x+5*z)+.0016*Math.sin(31*y+17*z))
 }
 outside.needsUpdate=true
 return ({direction,day,shade,sun})=>{
  for(let j=0;j<base.count;j++){
   const x=base.getX(j),y=base.getY(j),z=base.getZ(j)
   const light=x*direction.x+y*direction.y+z*direction.z
   const weight=clip(.5-.48*light-.16*y)
   const size=(day?.043:.041)+(day?.039:.041)*weight+waves[j]
   // Preserve the central expression plane, including the UV seam at the back.
   const keep=clip((z-.28)*1.65)
   const k=1.022-size+keep*keep*(3-2*keep)*(size-.022)
   inside.setXYZ(j,x*k,y*k,z*k)
   color.copy(shade).lerp(sun,clip(.43+.61*light+.09*y))
   colors.setXYZ(j,color.r,color.g,color.b)
  }
  inside.needsUpdate=colors.needsUpdate=true
 }
}
let grainCanvas
function paper(g){
 if(!grainCanvas)grainCanvas=art(128,128,ctx=>{
  const rand=random(6079)
  for(let i=0;i<5200;i++){
   ctx.fillStyle=i%2?'#f1dcc516':'#2b18232a'
   ctx.fillRect(128*rand(),128*rand(),1+3*rand(),.6+rand())
  }
 }).image
 return g.createPattern(grainCanvas,'repeat')
}
// A closed ribbon sampled along a quadratic. Each end has its own pressure.
function stroke(g,fill,a,c,b,width,start=.11,end=.08,peak=.5){
 const left=[],right=[]
 for(let i=0;i<=28;i++){
  const u=i/28,t=1-u
  const dx=t*(c[0]-a[0])+u*(b[0]-c[0]),dy=t*(c[1]-a[1])+u*(b[1]-c[1])
  const x=t*t*a[0]+2*u*t*c[0]+u*u*b[0],y=t*t*a[1]+2*u*t*c[1]+u*u*b[1]
  const f=u<peak?u/peak:t/(1-peak)
  const w=(start*t+end*u+(1-start*t-end*u)*Math.pow(Math.sin(f*pi/2),.66))*(1+.021*Math.sin(17*u))
  const r=width*w*.5/Math.max(1,Math.hypot(dx,dy))
  left.push([x-r*dy,y+r*dx]);right.push([x+r*dy,y-r*dx])
 }
 g.beginPath()
 for(const p of left.concat(right.reverse()))g.lineTo(...p)
 g.closePath();fill()
}
// Correlated asymmetry, including a slightly flatter lower eyelid.
// Smooth, periodic terms meet exactly at the join.
function oval(g,fill,x,y,w,h,d,tilt=0){
 g.save();g.translate(x,y);g.rotate(tilt);g.beginPath()
 for(let k=0;k<52;k++){
  const a=k*tau/52,c=Math.cos(a),s=Math.sin(a)
  const r=1+.018*Math.sin(3*a+.66*d)+.009*Math.cos(5*a-d)+.005*Math.sin(8*a)
  g.lineTo(w*r*(c-.029*d*s*s),h*r*(s-.055*Math.max(0,s)**4))
 }
 g.closePath();fill();g.restore()
}
function mouth(g,fill,state,t,phase){
 const smile=state==='grin',soft=state==='shy'
 if(state==='talk'||state==='laugh'){
  const h=state==='talk'?12+24*(.5+.5*Math.sin(17*t+phase)):39+6*Math.sin(22*t)
  const w=state==='talk'?40-.18*h:60
  g.beginPath();g.moveTo(256-w,316)
  g.bezierCurveTo(222,316-h*.61,282,316-h*.47,256+w,313)
  g.bezierCurveTo(260+w*.64,317+h*1.54,257-w*.54,319+h*1.45,256-w,316)
  g.closePath();fill()
 }else if(state==='rage'||state==='panic'){
  const y=state==='rage'?312:317
  g.save();g.translate(256,y);g.rotate(state==='rage'?-.05:.063)
  g.beginPath();g.moveTo(-41,-10);g.bezierCurveTo(-40,-30,35,-29,42,-13)
  g.quadraticCurveTo(48,6,38,18);g.bezierCurveTo(19,25,-35,26,-40,14)
  g.closePath();fill()
  g.fillStyle='#fffaf3';g.beginPath();g.roundRect(-34,-15,69,30,8);g.fill()
  stroke(g,fill,[-36,-1],[0,2],[36,-2],4.5,.6,.65)
  for(const x of [-18,1,19])stroke(g,fill,[x-1,-16],[x+1,0],[x,16],4.6,.63,.75)
  g.restore()
  if(state==='panic'){
   g.beginPath();g.moveTo(403,148);g.bezierCurveTo(388,176,365,206,400,213)
   g.bezierCurveTo(440,212,422,174,403,148);g.closePath();g.fillStyle='#8de2df';g.fill();g.strokeStyle='#517778';g.lineWidth=5;g.stroke()
  }
 }else if(state==='shock'||state==='cry'||state==='doubt'){
  const small=state==='doubt'
  oval(g,fill,256,small?314:321,small?19:32,small?9:21,1,small?-.17:.073)
 }else if(smile||soft||state==='smirk'){
  const w=smile?59:soft?33:46
  stroke(g,fill,[256-w,306],[253,smile?369:348],[256+w,state==='smirk'?291:303],smile?17:13,.22,.1,.46)
 }else stroke(g,fill,[226,316],[253,306],[283,315],10,.23,.14)
}
export function facialInk(cast,head,face,g){
 const edge=contour(face),grain=paper(g)
 return (t,state,phase,opt)=>{
  const env=lighting(cast,head)
  edge(env)
  const {shade,sun,direction}=env
  const gradient=g.createLinearGradient(256-165*direction.x,256+165*direction.y,256+165*direction.x,256-165*direction.y)
  gradient.addColorStop(0,shade.getStyle())
  gradient.addColorStop(1,sun.getStyle())
  const fill=()=>{g.fillStyle=gradient;g.fill();g.fillStyle=grain;g.fill()}
  const shock=['shock','cry','panic'].includes(state),rage=state==='rage'
  const smile=['grin','laugh'].includes(state),doubt=state==='doubt',shy=state==='shy'
  const blink=shock||rage?0:bump((t+phase)%3.19,1.58,.114)
  for(const d of [-1,1]){
   const x=256+d*(shock?62:57),y=233+d*(doubt?8:-1.6)
   const tilt=rage?24:shock||shy?-15:doubt||state==='smirk'?13:3
   const by=y-(shock?78:rage?35:59)+(doubt||state==='smirk'?18*d:0)
   stroke(g,fill,[x-d*43,by+tilt],[x-d*4,by-18+d*2],[x+d*41,by-tilt],(rage?25:18)+d,.14,.32,.56)
   if(shy||smile||state==='cry')dot(g,x+d*33,282,34,12,'#ffafbf87')
   if(opt.squint)stroke(g,fill,[x+d*36,y-22],[x-d*28,y],[x+d*36,y+18],15,.35,.2)
   else if(smile||blink>.8)stroke(g,fill,[x-36,y+6],[x-3,y-28+d*3],[x+36,y+4],13,.3,.21)
   else{
    const w=(shock?54:doubt?41:state==='talk'?32:0)*(1-.032*d)
    const h=(shock?54:doubt?29:34)*(1-blink)*(1+.034*d)
    if(w){
     oval(g,fill,x,y,w,h,d,.048*d)
     oval(g,()=>{g.fillStyle='#fffdfa';g.fill()},x+.96*d,y+1.4,w-10,Math.max(1,h-10),d,.048*d)
    }
    const u=x+Math.max(-1,Math.min(1,opt.look||0))*(w?w*.49:8)
    const v=y+(shy?7:0)+Math.max(-1,Math.min(1,opt.lookY||0))*(w?h*.47:6)
    oval(g,fill,u,v,(w?13:17)*(1-.032*d),(w?13:rage?25:21)*(1-blink)*(1+.031*d),d,-.059*d)
   }
   if(state==='cry')path(g,'#5ac7eb',15,[x,282],[x+d*18,320,x+d*19,369])
  }
  mouth(g,fill,state,t,phase)
 }
}
