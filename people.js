import {T,group,box,bar,ball,cyl,disc,mat,metal,ring,pi,ink,gold,cream,shadow,weave} from './production.js'
import {mountNateWalker} from './NateWalker.js'
const civilian=[
 ['#ad6846','#9c2936','#602331','#322d42',0x27191e],
 ['#ffd2aa','#226594','#e8d8bb','#153451',0x9a471b],
 ['#ec9b77','#675277','#f6cc6c','#493741',0x382331],
 ['#ffd5ab','#268576','#234254','#55383d',0xe68743],
 ['#da997a','#485771','#f7d3a4','#384661',0x412428],
 ['#ab7257','#be7239','#302d36','#18343c',0x231c2b],
 ['#efaf83','#455949','#1b2d29','#353e3a',0x686364]
]
export function actor(p,id){
 const [skin,sleeves,jacket,jeans,hair]=civilian[id]
 const a=mountNateWalker(p,{worldScale:1,skin,sleeves,jacket,jeans,suit:true,outline:true})
 const h=a.head,b=a.body,m=mat(hair,.77),military=id===6
 a.hair.visible=false
 const cap=group(h,0,.016,0)
 ball(cap,m,0,.066,-.067,.238,.18,.196)
 if(id===0||id===2||id===5){
  for(let i=0;i<13;i++)ball(cap,m,.192*Math.sin(i*2.4),.117+.035*Math.cos(i*7),.116*Math.cos(i*2.4)-.054,.087,.095,.099)
  if(id===2)ball(cap,m,.15,.208,-.13,.116)
 }else{
  for(let i=-3;i<=3;i++)ball(cap,m,i*.054,.17-.004*i*i,-.018,.099,.093,.161).rotation.z=.46
  for(const d of [-1,1])ball(cap,m,.208*d,.047,-.053,.035,.116,.124)
  if(!military)for(let j=0;j<3;j++)ball(cap,m,-.065+j*.063,.153+j*.012,.135,.135,.051,.057).rotation.z=.35
 }
 if(id===1||id===4){
  for(let d of [-1,1])ring(h,ink,d*.092,.003,.209,.082,.008).rotation.y=d*.34
  bar(h,ink,[-.021,.008,.238],[.021,.008,.238],.006)
 }
 if(!military){
  if(id%2===0)for(let i=0;i<2;i++)box(b,jacket,0,-.1-.029*i,.129,.234,.014,.009,.004)
  else for(let j=0;j<3;j++)disc(b,jacket,0,-.049-.066*j,.134,.01,.009)
 }else{
  const uniform=weave(0x364437)
  for(let d of [-1,1]){
   const ep=group(b,d*.153,.017,0)
   box(ep,uniform,0,0,0,.097,.038,.17,.014)
   for(let j=-1;j<=1;j++)box(ep,gold,j*.026,.02,0,.012,.008,.149)
   ball(h,0xb5adb1,d*.057,-.106,.196,.065,.021,.022).rotation.z=-d*.24
   ball(h,0xafa7a4,d*.084,.073,.198,.068,.017,.018).rotation.z=d*.18
   box(b,uniform,d*.096,-.042,.108,.072,.118,.031,.012).rotation.z=-d*.61
  }
  const hat=group(h,0,.204,.003);hat.rotation.x=.102
  cyl(hat,uniform,0,.032,0,.291,.105,.243,64).scale.z=.262
  cyl(hat,ink,0,-.025,0,.253,.058,.248,64).scale.z=.227
  ball(hat,0x17262b,0,-.053,.154,.236,.017,.154)
  const braid=ring(hat,gold,0,-.034,0,.244,.008);braid.rotation.x=pi/2;braid.scale.y=.228
  disc(hat,gold,0,.026,.246,.048,.022);disc(hat,ink,0,.026,.259,.029,.009)
  for(let d of [-1,1])box(hat,gold,d*.053,.028,.258,.058,.018,.014).rotation.z=d*.29
  for(let j=0;j<4;j++)disc(b,gold,0,-.096-.067*j,.13,.011,.013)
  const colors=[0xdc4c32,0x4077ac,0x179d80,0x993e52]
  for(let i=0;i<16;i++){
   let d=i<8?-1:1,j=i%4,row=(i>>2)%2
   let badge=group(b,d*(.038+.0325*j),-.109-row*.081,.138-j*j*.00275);badge.rotation.y=d*.24
   box(badge,colors[(i+row)%4],0,0,0,.028,.039,.01)
   box(badge,cream,0,0,.006,.004,.036,.003)
   disc(badge,i%3?gold:metal(0xdddcdc),0,-.029,.009,.0157,.009)
   disc(badge,gold,0,-.029,.015,.009,.006)
  }
 }
 
 return a
}
