import {T,V,group,box,ball,cyl,ring,art,mesh,pi,tau,rod,random,basic,ease,shadow,line,clip} from './king/studio.js'
import {satin} from './studio/surfaces.js'
import {relief} from './studio/environment.js'
export function dress(a,kid){
 a.hat.clear()
 const top=satin(kid?0xf6eacd:0x181427),trim=satin(kid?0xa34c25:0xd9a64b)
 line(cyl(a.hat,top,0,.505,0,.46,kid?.215:.292,.534,48),.03).scale.z=.85
 for(let y of [.429,.468])cyl(a.hat,trim,0,y,0,.532-(y-.408)*.24,.013,undefined,48).scale.z=.858
 if(kid)for(let j=0;j<24;j++){
  const g=group(a.hat);g.rotation.y=tau*j/24
  box(g,trim,0,.527,.495,.042,.042,.009).rotation.z=.785
  g.scale.z=.86
 }
 a.hat.traverse(o=>{if(o.isMesh)o.castShadow=true})
}
export const A=-.875,B=.875
const pale=basic(0xfff5ce),ch=basic(0xfffdf2)
function stroke(p,x,z,X,Z,y=.021){
 const g=group(p,x,y,z),len=Math.hypot(X-x,Z-z)
 g.rotation.y=-Math.atan2(Z-z,X-x)
 const b=group(g)
 box(b,ch,len/2,0,0,len,.003,.035)
 const r=random(175)
 for(let i=0;i<Math.ceil(len*85);i++)box(b,pale,len*r(),.0002,(r()-.5)*.049,.007,.002,.005)
 return w=>{b.scale.x=Math.max(w,.0001);b.visible=w>.002}
}
function phone(cast){
 const p=group(cast)
 box(p,0x151726,0,0,0,.231,.432,.03,.014)
 box(p,0x527d78,0,0,-.013,.236,.437,.018,.008)
 const textures=[0,1,2].map(mode=>art(500,980,(g,w,h)=>{
  let bg=g.createLinearGradient(0,0,0,h)
  bg.addColorStop(0,mode===1?'#a73a2c':'#06383d');bg.addColorStop(1,'#091c31')
  g.fillStyle=bg;g.fillRect(0,0,w,h)
  function label(v,y,s,c='#fff8dc'){g.font='bold '+s+'px sans-serif';g.fillStyle=c;g.textAlign='center';g.fillText(v,250,y)}
  label(mode===2?'MAKKAH':'JAKARTA',94,36,'#f6c567')
  if(mode<2){
   label('16.18',287,142);label('WIB',354,43)
   g.strokeStyle='#ffe7ae';g.lineWidth=13;g.beginPath();g.arc(250,563,113,0,tau);g.stroke()
   g.beginPath();g.moveTo(250,481);g.lineTo(250,563);g.lineTo(309,586);g.stroke()
   label(mode?'ALARM':'28 MEI 2026',802,47)
   label(mode?'Rashdul Kiblat':'Waktu lokal',879,36,'#ffda8e')
  }else{
   label('Rashdul Kiblat',170,47)
   g.fillStyle='#ffcf57';g.beginPath();g.arc(250,306,53,0,tau);g.fill()
   for(let j=0;j<12;j++){
    const a=tau*j/12;g.beginPath();g.lineWidth=8;g.strokeStyle='#ffcf57';g.moveTo(250+70*Math.cos(a),306+70*Math.sin(a));g.lineTo(250+94*Math.cos(a),306+94*Math.sin(a));g.stroke()
   }
   g.fillStyle='#ffe9a4';g.fillRect(246,404,8,147)
   g.fillStyle='#fbe9b8';g.fillRect(35,753,430,13)
   for(let d of [-1,1]){
    const rect=(y,h,fill)=>{g.fillStyle=fill;g.beginPath();g.moveTo(250,y);g.lineTo(250+151*d,y+43);g.lineTo(250+151*d,y+43+h);g.lineTo(250,y+h);g.fill()}
    rect(537,206,d===1?'#12121c':'#282a3b');rect(574,18,'#e3ad47')
   }
   g.fillStyle='#e3ad47';g.fillRect(175,658,39,91)
   label("Ka'bah",851,58)
  }
 }))
 const display=basic(0xffffff,{map:textures[0]})
 mesh(p,new T.PlaneGeometry(.215,.409),display,0,0,.016)
 box(p,0x0d0f18,0,.194,.017,.053,.011,.003,.001)
 return {p,set(t){display.map=textures[t>26?2:t>11.65&&t<13.44?1:0]}}
}
export function props(cast){
 const stick=group(cast,A,0,0)
 const bamboo=new T.MeshStandardMaterial({color:0xc38349,...relief('oak')})
 cyl(stick,0x453229,0,.022,0,.088,.044,.099)
 cyl(stick,bamboo,0,.357,0,.024,.699,.029)
 for(let i=0;i<7;i++)cyl(stick,i%2?0x9a331c:0xedd197,0,.081+i*.094,0,.03,.013)
 cyl(stick,0x922e21,0,.707,0,.026,.01)
 stick.traverse(x=>x.castShadow=true)
 shadow(cast,A,0,.29,.22)
 const line=stroke(cast,A,0,B,0),right=[-1,1].map(d=>stroke(cast,B,0,B-.236,d*.154,.022)),left=[-1,1].map(d=>stroke(cast,A+.114,0,A+.35,d*.154,.022))
 const dot=cyl(cast,ch,B,.022,0,.049,.004)
 const cloth=group(cast)
 box(cloth,0xd05534,0,0,0,.136,.052,.205,.023)
 for(let x of [-.044,-.029])box(cloth,0xffdea4,x,.027,0,.006,.002,.186)
 const chalk=group(cast),blue=group(cast)
 for(let k of [chalk,blue]){
  cyl(k,ch,0,0,0,.018,.144);cyl(k,k===chalk?0x008182:0xd58926,0,.026,0,.019,.055)
 }
 const tel=phone(cast)
 // Sun and shadow are fixed. Only the chalk changes.
 function draw(t){
  const e=(a,b)=>ease(a,b,t)
  dot.visible=t<6.3||t>14.2
  line(1-e(6.24,6.37)+e(16.32,17.94))
  right.forEach((fn,j)=>fn(e(.45+.61*j,1.01+.61*j)-e(3.13,3.68)+e(18.52+.72*j,19.18+.72*j)-e(38.83,39.43)))
  left.forEach((fn,j)=>fn(e(40.46+.79*j,41.19+.79*j)))
  tel.set(t)
 }
 return {draw,stick,dot,cloth,chalk,blue,phone:tel.p}
}
