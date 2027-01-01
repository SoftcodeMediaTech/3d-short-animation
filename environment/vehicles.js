import * as T from 'three'
import {pi,group,box,ball,cyl,ring,bar,shadow,batch,seed,mat,metal,paint,lit,label,sign,text,ease,sat} from './kit.js'
const black=0x17192a,shoes=0x26202a,white=0xfff4d5,tire=0x1e212a,steel=metal(0x8596a5),rim=metal(0xcacdc9),glass=mat(0x20374f,.19,.41)
const colors=[0x653c78,0x9f3833,0x237b83,0xe38a2a,0x48577a,0x58714a,0xc2b18c,0x912b59]
function zHead(p,n,skin){
 const h=group(p),hair=[0x473037,0x242535,0x543c34,0x302136][n%4]
 ball(h,skin,0,0,0,.236,.239,.215)
 for(const d of [-1,1]){
  ball(h,skin,d*.218,-.042,-.006,.05,.055,.039)
  const e=group(h,d*.09,.017,.188);e.rotation.y=d*.32
  ball(e,0x344335,0,0,0,.08,.084,.03)
  ball(e,0xfff1b3,0,0,.013,.068,.07,.025)
  ball(e,0x241624,d*.006,-.005,.037,.024,.025,.009)
  ball(e,0xffffff,.009,.004,.045,.008,.008,.004)
  box(e,hair,0,.072,.048,.151,.024,.027,.009).rotation.z=.35*d
 }
 ball(h,0x362132,0,-.094,.189,.084,.068,.025)
 ball(h,0xa84148,0,-.126,.204,.053,.022,.01)
 for(let j=-1;j<=1;j++)box(h,white,j*.034,-.054,.213,.031,j?.034:.026,.016,.004)
 if(n%4!==3){
  ball(h,hair,0,.143,-.044,.231,.138,.191)
  for(let k=-2;k<=2;k++)ball(h,hair,k*.073,.189-.011*k*k,.058,.09,.11+.025*Math.cos(n+k),.086,true).rotation.z=.45
 }else for(let k=-1;k<=1;k++)ball(h,hair,.008,.242,k*.072,.031,.1,.06,true).rotation.z=-.4
 batch(h);return h
}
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
function chassis(p,w,d,r,axles){
 const b=group(p);box(b,0x202330,0,r+.122,0,w,.265,d*1.77,.045)
 shadow(b,0,0,w*1.44,d*3.6,.011,.88)
 const tires=axles.flatMap(x=>wheels(p,x,d-.05,r))
 return [b,x=>{p.position.x=x;for(const a of tires)a.rotation.z=-x/r}]
}
export function truck(cast,brand='WESTSIDE'){
 const p=group(cast,0,-.107,6.435),[b,drive]=chassis(p,5.8,1.04,.438,[-1.92,-.86,1.981])
 const green=paint(0x10855e),light=paint(0x44ae69),cream=paint(0xf2ead6)
 box(b,green,-.754,1.63,0,3.88,1.982,2.19,.153)
 box(b,cream,2.008,1.58,0,1.67,1.92,2.06,.13)
 box(b,glass,2.044,1.937,0,1.641,.786,2.081,.091)
 box(b,cream,2.004,2.43,0,1.81,.182,2.162,.079)
 box(b,black,2.869,.724,0,.21,.298,2.12,.044)
 box(b,black,2.857,1.082,0,.101,.444,1.09)
 for(let j=0;j<4;j++)box(b,rim,2.915,.932+.096*j,0,.035,.023,.986)
 for(let d of [-1,1]){
  box(b,lit(0xfff397),2.863,1.162,.789*d,.057,.213,.329)
  box(b,cream,2.577,1.95,d*1.028,.095,.851,.067)
  box(b,steel,1.598,1.394,d*1.042,.205,.05,.064)
  box(b,black,2.628,1.785,d*1.188,.208,.317,.081,.031)
  bar(b,black,[2.63,1.66,d*1.02],[2.63,1.68,d*1.195],.033)
  for(let j=0;j<4;j++)box(b,light,-2.351+j*1.084,1.59,d*1.113,.086,1.763,.111)
  box(b,light,-.721,1.666,d*1.191,3.762,1.272,.082,.033)
  sign(b,-.721,1.671,d*1.236,3.59,1.106,(c,w,h)=>{
   c.fillStyle='#fff4d7';c.fillRect(0,0,w,h)
   text(c,brand,w*.355,h*.41,h*.506,'#b72923',w*.655);text(c,'WASTE CO.',w*.83,h*.435,h*.247,'#1c2835',w*.284)
   text(c,'WE ALWAYS COME BACK',w*.397,h*.82,h*.173,'#147e51',w*.713)
  },d<0?pi:0)
  box(b,green,-2.88,1.15,d,1.07,.94,.14,.05).rotation.z=.32
  box(b,lit(0xff4738),-3.298,1.052,d*.984,.067,.23,.157)
  cyl(b,lit(0xffad29),1.732,2.64,.699*d,.104,.14)
 }
 for(let d of [-1,1]){
  for(const h of [.965,2.363]){
   box(b,steel,-.715,h,d*1.172,3.824,.065,.051)
   for(let j=-7;j<=7;j++)ball(b,rim,-.71+j*.25,h,d*1.204,.019,.019,.012,true)
  }
  for(let k=0;k<3;k++)box(b,black,1.478,.796+.088*k,d*1.048,.238,.033,.028)
  bar(b,steel,[-2.676,2.359,d*1.008],[-3.266,1.174,d*1.013],.061)
  bar(b,black,[-2.676,2.359,d*1.008],[-2.884,1.934,d*1.01],.08)
  for(let k=0;k<9;k++)box(b,k%2?0xb81b12:white,-2.431+k*.413,.824,d*1.12,.407,.074,.027)
 }
 box(b,0x152f31,-2.735,1.647,0,.17,1.665,1.84)
 box(b,green,-3.04,.812,0,.847,.33,2.048,.058)
 box(b,light,-3.395,1,0,.19,.426,2.065,.041)
 for(let j=0;j<10;j++)box(b,j%2?0xffbe39:black,-3.5,1.116,-.91+j*.199,.033,.135,.201)
 batch(b);return {p,drive}
}
export function bus(cast,crowded=false){
 const p=group(cast,0,-.107,6.605),[b,drive]=chassis(p,9.6,1.18,.467,[-3.02,3.132])
 const red=paint(0xcd3b24),trim=paint(0xff923f)
 box(b,red,0,1.01,0,9.77,1.092,2.393,.157)
 box(b,glass,0,2.081,0,9.738,1.442,2.366,.121)
 box(b,white,0,2.85,0,9.823,.25,2.438,.093)
 box(b,0x979ca1,-.7,3.048,0,4.62,.275,1.74,.117)
 for(let d of [-1,1]){
  box(b,trim,0,2.713,d*1.213,9.769,.203,.055)
  box(b,white,0,1.416,d*1.219,9.732,.092,.057)
  box(b,black,0,.66,d*1.195,9.61,.059,.064)
  for(let i=-4;i<=4;i++)box(b,0x222c3a,i*1.058,1.966,d*1.21,.082,1.125,.083)
  label(b,.35,1.04,1.214*d,2.973,.39,'WESTSIDE   /   CITY BUS','#c6341d','#fff0c7',d>0?0:pi)
  label(b,-3.591,2.332,d*1.276,1.046,.365,crowded?'08  FULL':'08 CITY','#1a202e','#ffb932',d>0?0:pi)
  box(b,0x192439,d*4.888,.64,0,.108,.231,2.39)
  for(let s of [-1,1])box(b,lit(d>0?0xfff39d:0xe33219),d*4.867,1,s*.949,.091,.275,.324)
 }
 label(b,-4.88,2.375,0,1.81,.435,crowded?'08     FULL':'08     CITY','#171f27','#ffda69',-pi/2)
 for(let d of [-1,1]){
  const side=d<0?-1.536:1.225
  for(let j=-3;j<=3;j++){
   box(b,0x822b22,j*1.169,1.024,d*1.201,.014,.651,.023)
   box(b,steel,j*1.169+.086,1.237,d*1.221,.065,.032,.016)
  }
  box(b,black,0,1.465,side,9.735,.047,.016)
  for(let j=0;j<9;j++)box(b,0x631624,-4.378,.844+j*.056,d*1.21,.614,.019,.019)
  for(let j=-4;j<=4;j++)box(b,steel,j*1.058,2.528,side,.982,.016,.013)
  for(let j=-4;j<5;j++)box(b,lit(0xff8e23),j*1.023,.674,d*1.238,.095,.044,.039)
 }
 batch(b)
 const passengers=[]
 for(let i=0;i<(crowded?16:0);i++){
  const x=-3.95+.526*i,g=group(p,x,1.925,-1.232)
  g.rotation.y=pi
  const skin=[0x9cbc6a,0x75ac69,0x88af83][i%3]
  const h=zHead(g,i,skin);h.scale.setScalar(.914)
  ball(g,colors[i%8],0,-.307,.004,.231,.211,.113)
  cyl(g,skin,0,-.156,0,.091,.189,.093,12)
  const wrist=cyl(g,skin,.179,-.206,.125,.036,.181,.042,10)
  const palm=group(g,.183,-.134,.168)
  ball(palm,skin,0,0,0,.066,.077,.03)
  for(let j=-1;j<=1;j++)ball(palm,skin,.04*j,.066,.009,.017,.062,.015,true)
  passengers.push([h,palm,wrist])
 }
 box(b,mat(0x559ac0,.11,.58,{transparent:true,opacity:.18,depthWrite:false}),0,2.046,-1.497,9.619,1.099,.024)
 for(let k=-4;k<=4;k++)box(b,black,k*1.055,2.017,-1.516,.062,1.153,.035)
 box(b,red,0,1.462,-1.381,9.72,.093,.333)
 box(b,trim,0,2.654,-1.361,9.72,.134,.356)
 return {p,move(t,x){drive(x);passengers.forEach(([h,a,wrist],i)=>{h.position.y=.052+.083*Math.sin(6*t+i*1.56);h.rotation.z=.266*Math.cos(8*t+i);h.rotation.y=.31*Math.cos(4*t+i);a.position.y=-.078+.08*Math.cos(i*43+t*12);wrist.position.y=a.position.y-.098;wrist.rotation.x=.35})}}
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
