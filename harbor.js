import {T,group,box,ball,rod,V,cyl,ring,flat,pi,tau,basic,art,random,mesh,stroke,clip,ease} from './king/studio.js'
import {brass,lacquer,grain} from './studio/surfaces.js'
import {ink,steel,ivory,cyan,glow,label,bubbles,hoop} from './optics.js'
const randColor=[0x0a5c72,0x155274,0x233e6a,0x417379]
export function harbor(room,cast){
 const rnd=random(3102),sky=art(2048,1536,(c,w,h)=>{
  let bg=c.createLinearGradient(0,0,0,h)
  for(let [p,v] of [[0,'#3679dc'],[.28,'#72ccf9'],[.435,'#fff1b3'],[.45,'#ffb569'],[.451,'#46dcec'],[.54,'#098ab8'],[.7,'#064782'],[1,'#0a143f']])bg.addColorStop(p,v)
  c.fillStyle=bg;c.fillRect(0,0,w,h)
  for(let i=0;i<140;i++){
   c.fillStyle='#fffcee8c';c.beginPath();c.ellipse(rnd()*w,400+rnd()*260,rnd()*96,1+rnd()*8,0,0,tau);c.fill()
  }
  for(let i=0;i<50;i++){
   let x=rnd()*w;c.fillStyle='#b3fffb12';c.beginPath();c.moveTo(x,693);c.lineTo(x+rnd()*80,693);c.lineTo(x-240,1350);c.lineTo(x-330,1350);c.fill()
  }
 })
 room.background=new T.Color(0x5fb9e6)
 flat(room,basic(0xffffff,{map:sky,fog:false}),0,-3,-27,88,60)
 const sea=group(room),blue=basic(0x1ebbd6,{side:T.DoubleSide,transparent:true,opacity:.5,depthWrite:false})
 const water=art(1024,1024,c=>{
  for(let i=0;i<3000;i++){let x=rnd()*1024,y=rnd()*1024;c.fillStyle=i%3?'#baffffad':'#04489ac9';c.beginPath();c.ellipse(x,y,3+27*rnd(),.6+2.3*rnd(),-.06,0,tau);c.fill()}
 })
 water.wrapS=water.wrapT=T.RepeatWrapping;water.repeat.set(6,5)
 flat(sea,blue,0,0,0,90,65).rotation.x=pi/2
 const seaTop=flat(sea,basic(0xa8ffff,{map:water,transparent:true,side:T.DoubleSide,depthWrite:false}),0,.01,0,90,65);seaTop.rotation.x=pi/2
 const timber=new T.MeshStandardMaterial({color:0xa7633a,bumpMap:grain('oak'),bumpScale:.008})
 for(let i=-13;i<=13;i++){
  let x=i*1.7
  if(Math.abs(i)<4)continue
  box(room,timber,x,1,-6,1.68,.37,3)
  cyl(room,0x444051,x,-6,-5,.21,15.9)
  cyl(room,ivory,x,1.73,-5,.222,.14)
  if(i%3===0){hoop(room,0xff552d,x,1.02,-4.42,.45,.105);for(let j of [-1,1])box(room,ivory,x+.45*j,1.02,-4.42,.226,.15,.215)}
 }
 for(let i=0;i<24;i++){
  let x=-39+i*3.45
  const isle=mesh(room,new T.DodecahedronGeometry(1,0),i%2?0x587f85:0x54647d,x,-1,-16-rnd()*9)
  isle.scale.set(2+rnd()*4,1.5+Math.abs(x)*.36*rnd(),4)
 }
 const light=group(room,-7.5,1.1,-9.1)
 for(let i=0;i<6;i++)cyl(light,i%2?0xf25135:ivory,0,.63+i*1.24,0,1.16-.085*i,1.25,1.245-.085*i)
 cyl(light,ink,0,7.49,0,1.1,.21);cyl(light,basic(0xffeb89),0,8.17,0,.69,1.21)
 for(let j=0;j<6;j++)cyl(light,ink,.72*Math.sin(j*pi/3),8.17,.72*Math.cos(j*pi/3),.05,1.21)
 cyl(light,0xbb3431,0,9.03,0,.12,.81,1.12);glow(light,0,8.16,.83,3.55,0xffc450)
 for(let j=0;j<7;j++){
  const b=group(room,3.5+j*2,1,-10-rnd()*3)
  const paint=[0xc4513d,0xc98538,0xe5ba76,0x198286][j%4]
  let h=2+rnd()*2;box(b,paint,0,h/2,0,2,h,3)
  for(let d of [-1,1])box(b,ink,.55*d,h+.33,0,1.42,.21,3.3).rotation.z=-d*.53
  for(let d of [-1,1])box(b,basic(0xffdf90),.45*d,h-.64,1.52,.52,.7,.05)
 }
 const depth=group(room,0,0,-.62)
 box(depth,ink,0,-7.2,0,.43,16.4,.28,.04)
 for(let j=0;j<=27;j++){
  const y=-j*.5,c=j===20?0xffcd33:ivory
  box(depth,c,0,y,.15,j%2?.19:.45,.054,.03)
  if(j%2===0){
   box(depth,ink,0,y,.18,.94,.42,.1,.045)
   label(depth,0,y,.24,.88,.367,j/2+' m',j===20?'#ffe154':'#dfffff')
  }
 }
 for(let j of [-1,1]){
  const a=group(room,j*7.7,0,-.55)
  cyl(a,0x193653,0,-6,0,.096,15)
  for(let i=0;i<14;i++)cyl(a,i===10?0xffd134:ivory,0,-i,0,.16,.24)
  ball(a,0xff6335,0,.25,0,.56,.76,.56);ring(a,ivory,0,.25,0,.55,.07)
  for(let k=0;k<18;k++)box(room,basic(0xffd554),j*(.63+k*.4),-10,-2,.25,.043,.04)
 }
 // Two independent hangers stop clear of the moving hulls.
 const reef=group(room,0,-14.8,0)
 box(reef,0x438893,0,-.6,0,82,1,70)
 for(let i=0;i<90;i++){
  const x=rnd()*46-23,z=-3-rnd()*16
  const r=mesh(reef,new T.DodecahedronGeometry(1,0),randColor[i%4],x,.03,z)
  r.rotation.z=rnd();r.scale.set(.5+2*rnd(),.6+rnd()*Math.min(10,Math.abs(z)*.54),1+rnd())
 }
 for(let i=0;i<30;i++){
  const a=group(reef,rnd()*29-14,0,-1-rnd()*2.8),color=[0xff764d,0xce517b,0x12ab89,0xd5a336][i%4]
  a.scale.setScalar(.41+.47*rnd())
  for(let d of [-1,0,1]){
   let y=1.2+rnd()*1.8
   stroke(a,color,.104,[0,0,0],[d*.45,.65,.05],[d*.68,y*.62,.2],[d*.54,y,.31])
   ball(a,color,d*.54,y,.31,.105)
  }
 }
 const fish=[]
 for(let i=0;i<21;i++){
  const f=group(room),c=i%4?0x4ad7dd:0xffb539
  ball(f,c,0,0,0,.33,.135,.083);ball(f,ink,.19,.026,.07,.026)
  const fin=mesh(f,new T.ConeGeometry(.16,.23,3),c,-.37,0,0);fin.rotation.z=-pi/2
  fish.push([f,fin,rnd()*19,rnd()*2.2])
 }
 const fizz=bubbles(room,120)
 const rings=[]
 for(let j of [-1,1])for(let k=0;k<4;k++)rings.push([ring(cast,basic(0xc6ffff,{transparent:true,depthWrite:false}),3.85*j,.031,0,1,.016),j,k])
 return (t,hero,red)=>{
  water.offset.set(t*.023,t*.019)
  fish.forEach(([f,fin,x,h],i)=>{
   const d=i<11?1:-1
   f.position.set(d*((x+1.43*t)%36-18),(i<11?-6.4:-11.4)+h+.19*Math.sin(t*1.5+x),-4-h*1.3)
   f.rotation.y=d<0?pi:0;fin.rotation.y=.61*Math.sin(t*14+i)
  })
  fizz(i=>[(i*13.817)%27-13,(i*.743+t*.44)%14-14,-2-(i%5),.037+(i%7)*.014])
  for(let [m,j,k] of rings){
   let u=(t*.62+k*.25)%1,y=j===1?red:hero
   m.scale.set(2.52+u*1.7,1,1.17+u*1.4);m.material.opacity=(1-u)*.81*clip(2.2-Math.abs(y))
  }
 }
}
