import * as T from 'three'
import {pi,group,box,ball,cyl,ring,bar,shadow,batch,seed,mat,metal,paint,lit,label,sign,text,ease,sat} from './kit.js'
const black=0x17192a,shoes=0x26202a,white=0xfff4d5,tire=0x1e212a,steel=metal(0x8596a5),rim=metal(0xcacdc9),glass=mat(0x20374f,.19,.41)
const colors=[0x653c78,0x9f3833,0x237b83,0xe38a2a,0x48577a,0x58714a,0xc2b18c,0x912b59]
function wheels(p,x,z,r){
 const list=[]
 for(const d of [-1,1]){
  const b=group(p,x,r,z*d);list.push(b)
  function disc(m,z,w,h){cyl(b,m,0,0,z*d,w,h,w,28).rotation.x=pi/2}
  disc(tire,0,r,.215);disc(steel,.104,r*.691,.04);disc(0x253443,.122,r*.48,.021);disc(rim,.138,r*.269,.031)
  for(let k=0;k<6;k++)ball(b,rim,r*.36*Math.sin(k*pi/3),r*.36*Math.cos(k*pi/3),d*.141,.022,.022,.012,true)
  batch(b)
 }
 return list
}
const alloy=metal(0xa2a9b2),rubber=mat(0x17191d,.78),seal=mat(0x151c25,.43),chrome=metal(0xd8d5be)
function hull(p,m,profile,depth,bevel=.021){
 const shape=new T.Shape(profile.map(([x,y])=>new T.Vector2(x,y)))
 const geom=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,steps:1})
 const v=new T.Mesh(geom,m);v.position.z=-depth/2;v.castShadow=v.receiveShadow=true;p.add(v);return v
}
export function car(cast,n,z){
 const p=group(cast,0,-.11,z),b=group(p),sedan=n%3!==1,van=n===4
 const matPaint=new T.MeshPhysicalMaterial({color:[0xbc2c13,0x394d64,0xf1ad31,0xc9c4b8,0x41665e,0x67657a][n%6],roughness:.27,metalness:.3,clearcoat:.83,clearcoatRoughness:.191})
 const windows=mat(0x203044,.138,.45,{envMapIntensity:1.18})
 shadow(b,0,0,5.3,2.63,.003,.92)
 const tires=wheels(p,1.269,.873,.331).concat(wheels(p,-1.218,.873,.331))
 for(const [i,w] of tires.entries()){
  const dir=i%2===0?-1:1
  ring(w,rubber,0,0,dir*.1,.282,.053);ring(w,alloy,0,0,dir*.147,.213,.009)
  for(let j=0;j<7;j++){
   const a=j*2*pi/7
   box(w,alloy,.132*Math.cos(a),.132*Math.sin(a),dir*.151,.16,.029,.018,.008).rotation.z=a+.024
  }
  ball(w,chrome,0,0,dir*.164,.049,.049,.017)
  batch(w)
 }
 // Wheel wells follow the axle centers. Curved shoulder line and beveled sill.
 const profile=[[-1.928,.344],[-1.966,.661],[-1.833,.828],[-1.462,.906],[-.228,.916],[1.088,.849],[1.604,.776],[1.923,.631],[1.937,.388],[1.878,.314]]
 for(const x of [1.269,-1.218])for(let j=0;j<=12;j++)profile.push([x+.427*Math.cos(pi*j/12),.298+.427*Math.sin(pi*j/12)])
 hull(b,matPaint,profile,1.635,.061)
 const top=van?1.554:sedan?1.364:1.484,back=sedan?-.81:-1.297
 hull(b,matPaint,[[-1.581,.882],[back-.066,top-.025],[back+.125,top+.013],[.121,top],[.289,top-.066],[1.076,.825]],1.442,.045)
 hull(b,windows,[[-1.477,.927],[back-.015,top-.06],[back+.14,top-.063],[.153,top-.066],[.874,.895],[.33,.899]],1.501,.014)
 hull(b,windows,[[.269,top-.049],[.243,top-.057],[.944,.859],[1.019,.846]],1.347,.016)
 hull(b,windows,[[back-.092,top-.031],[back-.157,top-.103],[-1.64,.897],[-1.384,.916]],1.29,.014)
 for(let d of [-1,1]){
  box(b,seal,-.326,1.115,d*.773,.069,top-.913,.026).rotation.z=-.122
  bar(b,alloy,[-1.47,.92,.793*d],[.921,.882,.793*d],.012)
  bar(b,matPaint,[.185,top-.033,d*.781],[.975,.881,d*.781],.033)
  bar(b,matPaint,[back-.055,top-.042,d*.777],[-1.524,.914,d*.777],.036)
  bar(b,seal,[-.332,.898,d*.879],[-.365,.302,d*.879],.006)
  bar(b,seal,[.709,.88,d*.879],[.72,.322,d*.879],.006)
  box(b,seal,0,.326,d*.867,1.6,.074,.062,.024)
  box(b,alloy,0,.353,d*.9,1.574,.016,.01)
  for(const x of [-.918,-.177]){
   box(b,black,x,.794,d*.871,.188,.054,.026,.023)
   box(b,chrome,x,.797,d*.887,.158,.027,.028,.012)
  }
  bar(b,black,[.681,.907,.737*d],[.618,.969,.885*d],.031)
  box(b,matPaint,.642,.977,.923*d,.137,.116,.181,.046)
  box(b,windows,.578,.975,.925*d,.016,.091,.146,.007)
  box(b,black,1.922,.602,.629*d,.125,.156,.401,.055)
  box(b,lit(0xfff4d1),1.984,.61,.614*d,.037,.081,.351,.016)
  box(b,lit(0xff9c3c),1.963,.566,.782*d,.046,.038,.086,.012)
  box(b,0x6a1b23,-1.973,.684,d*.562,.082,.154,.506,.041)
  box(b,lit(0xff472a),-2.016,.707,d*.563,.017,.042,.432,.008)
  for(let j=0;j<5;j++)box(b,steel,1.959,.559-.042*j,d*.228,.026,.015,.425)
  box(b,black,1.946,.379,.61*d,.082,.114,.27,.04)
  box(b,lit(0xffd8a9),1.987,.398,.642*d,.013,.033,.164)
 }
 box(b,seal,1.951,.508,0,.064,.238,.89,.032)
 box(b,alloy,1.987,.598,0,.028,.028,.91)
 for(let j=0;j<4;j++)box(b,steel,1.987,.539-j*.034,0,.03,.014,.819)
 for(let d of [-1,1]){
  box(b,black,1.938*d,.299,0,.112,.091,1.588,.043)
  box(b,slatePlate,2.014*d,d===1?.446:.605,0,.045,.128,.449,.01)
  label(b,2.04*d,d===1?.446:.604,0,.409,.103,'NW  '+(381+n*23),'#ece8cf','#162539',d*pi/2)
 }
 if(n%5===2){
  box(b,0xffe398,-.235,top+.148,0,.423,.186,.518,.044)
  for(let d of [-1,1])label(b,-.235,top+.15,.264*d,.343,.124,'TAXI','#ffd264','#291e21',d<0?pi:0)
 }
 batch(b)
 return {p,drive(x){p.position.x=x;for(const w of tires)w.rotation.z=-x/.331}}
}
const slatePlate=0x32363b
