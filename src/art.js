import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export {T}
export const V=(...a)=>new T.Vector3(...a), pi=Math.PI, tau=2*pi, ink=0x211c30
export function add(p,m,x=0,y=0,z=0){p.add(m);m.position.set(x,y,z);return m}
export const group=(p,...a)=>add(p,new T.Group(),...a)
const geometries=new Map(), mats=new Map()
export function geo(key,fn){if(!geometries.has(key))geometries.set(key,fn());return geometries.get(key)}
export const basic=(color,o={})=>new T.MeshBasicMaterial({color,...o})
export function mat(c){
 if(c.isMaterial)return c
 if(!mats.has(c)) mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.68}))
 return mats.get(c)
}
export function mesh(p,g,c,...a){return add(p,new T.Mesh(g,mat(c)),...a)}
export function box(p,c,x,y,z,w,h,d,r=0){
 const geometry=geo([w,h,d,r].join('/'),()=>r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d))
 return mesh(p,geometry,c,x,y,z)
}
export function ball(p,c,x,y,z,w,h=w,d=w){
 const m=mesh(p,geo('sphere',()=>new T.SphereGeometry(1,32,22)),c,x,y,z)
 m.scale.set(w,h,d);return m
}
export function cyl(p,c,x,y,z,r,h,r2=r,n=40){
 return mesh(p,geo('c'+[r,h,r2,n],()=>new T.CylinderGeometry(r,r2,h,n)),c,x,y,z)
}
export function ring(p,c,x,y,z,r,s){
 const m=mesh(p,geo('r'+[r,s],()=>new T.TorusGeometry(r,s,10,64)),c,x,y,z)
 m.rotation.x=pi/2;return m
}
const edge=basic(ink,{side:T.BackSide})
export function line(m,thick=.045){
 const outline=new T.Mesh(m.geometry,edge);outline.scale.setScalar(1+thick)
 m.add(outline);return m
}
export function rod(p,c,from,to,r){
 const v=to.clone().sub(from),mid=from.clone().lerp(to,.5)
 const o=cyl(p,c,...mid.toArray(),r,1,r,12)
 o.scale.y=v.length();o.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return o
}
export function art(w,h,fn){
 const can=typeof document==='undefined'?{width:w,height:h}:document.createElement('canvas');can.width=w;can.height=h
 if(can.getContext)fn(can.getContext('2d'),w,h)
 const m=new T.CanvasTexture(can);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4
 return m
}
export function random(seed){return ()=>((seed=seed*16807%2147483647)/2147483647)}
export function kitchen(p,stage,timber,brass){
 const cream=0xffda96, teal=0x207879, dark=0x184253,red=0xcb4228, green=0x45944e
 const rnd=random(9401)
 const tiles=new T.MeshStandardMaterial({map:art(1024,1024,g=>{
  g.fillStyle='#a17f60';g.fillRect(0,0,1024,1024)
  for(let j=0;j<16;j++)for(let k=-1;k<8;k++){
   let x=k*128+j%2*64,y=j*64
   g.fillStyle=['#eee1b7','#ffe5b9','#f2d9b0','#ffecca'][Math.floor(rnd()*4)]
   g.beginPath();g.roundRect(x+1,y+1,126,62,5);g.fill()
   g.fillStyle='#fffce8';g.fillRect(x+4,y+3,120,3)
  }
 })})
 tiles.bumpMap=tiles.map;tiles.bumpScale=.0016;tiles.roughness=.29
 tiles.map.wrapS=T.RepeatWrapping;tiles.map.repeat.x=2
 box(p,0xdf9559,0,3,-3.15,16,8,.22)
 box(p,tiles,0,1.63,-3,16,5,.1)
 box(p,0xf8d9a5,0,6.15,0,16,.1,17)
 box(p,0xe8a95e,0,0,0,16,.05,16)
 for(let sign of [-1,1]){
  let wall=group(p,sign*6,2.9,0);wall.rotation.y=-sign*pi/2
  box(wall,tiles,0,0,0,16,7,.1)
 }
 function cabinet(x,y,h){
  box(p,dark,x,y,-2.59,1.37,h,.77,.03)
  for(let s of [-1,1]){
   const a=x+s*.34
   box(p,teal,a,y,-2.18,.666,h-.04,.09,.026)
   box(p,0x18545b,a,y,-2.123,.543,h-.19,.026,.01)
   box(p,0x297e7c,a,y,-2.10,.50,h-.235,.03,.012)
   for(let sign of [-1,1]){
    box(p,0xa28444,a+.23*sign,y,-2.079,.012,h-.29,.009)
    box(p,0x68947a,a,y+(h/2-.137)*sign,-2.079,.46,.012,.009)
   }
   ball(p,brass,x+s*.116,y+(y>3?-.45:.25),-2.02,.052)
  }
  box(p,timber,x,y+h/2,-2.54,1.38,.10,1,.028)
 }
 for(let i=-4;i<=4;i++){cabinet(i*1.38,.64,1.24);if(i>0||i< -2)cabinet(i*1.38,4.18,1.52)}
 box(p,cream,0,1.32,-2.39,12,.13,1.36,.04)
 box(p,timber,0,1.225,-2.38,12,.085,1.3)
 // A backlit window with a painted garden behind a deep wooden frame.
 const garden=art(512,620,(g,w,h)=>{
  let sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#6acaff');sky.addColorStop(.68,'#fff8ae');sky.addColorStop(1,'#ffdb80');g.fillStyle=sky;g.fillRect(0,0,w,h)
  for(let i=0;i<280;i++){g.fillStyle=['#93bc49','#629351','#d4ed74','#f9f4ad'][Math.floor(rnd()*4)]
   let x=rnd()*w;g.beginPath();g.arc(x,480+90*Math.sin(x/100)+rnd()*220,rnd()*47+10,0,tau);g.fill()}
 })
 box(p,basic(0xffffff,{map:garden}),-1.95,3.17,-2.88,2.75,3.15,.1)
 for(let x of [-3.33,-1.95,-.57])box(p,cream,x,3.17,-2.77,.096,3.34,.15,.015)
 for(let y of [1.58,3.24,4.75])box(p,cream,-1.95,y,-2.77,2.89,.12,.2,.012)
 box(p,timber,-1.95,1.52,-2.68,3.07,.13,.58,.025)
 for(let j=0;j<16;j++)box(p,j%2?red:cream,-3.32+j*.182,4.56,-2.53,.188,.51+.06*Math.cos(j*1.3),.14,.06)
 function plant(x,y,z,k){
  let pot=group(p,x,y,z);pot.scale.setScalar(k)
  cyl(pot,red,0,.18,0,.205,.35,.14);cyl(pot,0xff9342,0,.33,0,.225,.09)
  for(let j=0;j<12;j++){
   const a=j*2.4
   ball(pot,j%2?0x327342:green,.14*Math.cos(a),.45+rnd()*.31,.14*Math.sin(a),.089,.26,.08).rotation.z=Math.cos(a)*.89
  }
 }
 plant(-2.82,1.65,-2.56,1.1);plant(-1.11,1.65,-2.56,.83)
 box(p,timber,.12,3.39,-2.59,1.5,.1,.72,.025)
 for(let j=0;j<5;j++){
  let x=-.39+.26*j
  cyl(p,[red,teal,brass,cream,dark][j],x,3.62,-2.46,.109,.32)
  cyl(p,timber,x,3.79,-2.46,.118,.065)
 }
 rod(p,brass,V(.75,3.13,-2.38),V(3.76,3.13,-2.38),.034)
 for(let j=0;j<5;j++){
  const x=.94+j*.59, y=2.34+.11*(j%3)
  rod(p,dark,V(x,3.14,-2.34),V(x,y,-2.34),.041)
  let pan=group(p,x,y,-2.34);pan.rotation.x=pi/2
  cyl(pan,j%2?dark:0xbb5026,0,0,0,.235,.11,.2)
  ring(pan,brass,0,.07,0,.23,.019)
 }
 // Enamel kettle, cooker, bread board and tins
 box(p,dark,1.62,.82,-1.93,1.53,1.32,.5,.06)
 box(p,0x314155,1.62,.7,-1.65,1.29,.69,.09,.03)
 for(let j=0;j<4;j++)ball(p,brass,1.13+.33*j,1.23,-1.64,.082)
 ball(p,red,1.55,1.75,-2.12,.4,.33,.4);cyl(p,brass,1.55,2.02,-2.12,.225,.08)
 ring(p,dark,1.55,2.05,-2.12,.268,.045).rotation.x=0
 rod(p,red,V(1.75,1.71,-2.1),V(2.07,2,-2.1),.086)
 for(let j=0;j<4;j++){
  let x=2.55+j*.4,h=.36+.25*rnd()
  cyl(p,j%2?teal:cream,x,1.38+h/2,-2.22,.175,h)
  cyl(p,timber,x,1.39+h,-2.22,.18,.085)
 }
 for(const x of [-2.37,2.2]){
  rod(p,dark,V(x,6.1,-.88),V(x,4.62,-.88),.019)
  cyl(p,dark,x,4.58,-.88,.093,.2)
  cyl(p,0xff7829,x,4.34,-.88,.14,.4,.42)
  ring(p,brass,x,4.14,-.88,.414,.031)
  ball(p,basic(0xfff3af),x,4.12,-.88,.146)
  add(p,new T.PointLight(0xffae47,4.1,3.4),x,4.02,-.88)
 }
 // A real foreground counter occludes the character below the waist.
 const counter=group(stage,0,-.055,.045)
 const shadowMap=art(128,128,g=>{
  const grad=g.createRadialGradient(64,64,0,64,64,64)
  grad.addColorStop(0,'#42131cc9');grad.addColorStop(1,'#42131c00')
  g.fillStyle=grad;g.fillRect(0,0,128,128)
 })
 const sm=basic(0xffffff,{map:shadowMap,transparent:true,depthWrite:false})
 function contact(x,z,w,h){
  const plane=mesh(counter,new T.PlaneGeometry(w,h),sm,x,1.074,z)
  plane.rotation.x=-pi/2
  return plane
 }
 const moving=contact(0,.89,1.52,.94)
 const cloth=new T.MeshStandardMaterial({map:art(256,256,g=>{
   g.fillStyle='#ffefc1';g.fillRect(0,0,256,256)
   g.fillStyle='#db432477'
   for(let j=0;j<8;j++){g.fillRect(32*j,0,16,256);g.fillRect(0,32*j,256,16)}
 })})
 box(counter,cloth,-1.28,1.083,1.11,1.17,.018,1.246)
 box(counter,cloth,-1.28,.814,1.74,1.17,.565,.019)
 box(counter,timber,0,.991,1.07,7,.16,1.29,.055)
 box(counter,dark,0,.525,1,6.7,.81,1)
 for(let j=-5;j<6;j++)box(counter,teal,j*.59,.51,1.51,.555,.75,.07,.013)
 for(const x of [-1.21,1.27]){
  contact(x,1.15,1.12,.68)
  if(x<0){
   const bowl=new T.MeshStandardMaterial({color:0x168e91,roughness:.22})
   cyl(counter,bowl,x,1.19,1.11,.375,.20,.22)
   ring(counter,cream,x,1.29,1.11,.37,.017)
   ring(counter,0xe8a23f,x,1.25,1.11,.348,.011)
   for(let j=0;j<4;j++){
    const xx=x+.18*Math.cos(j*2),yy=1.33+.08*(j%2),zz=1.09+.154*Math.sin(2*j)
    ball(counter,new T.MeshStandardMaterial({color:j%2?0xe82d1b:0xffa118,roughness:.31}),xx,yy,zz,.144,.138,.144)
    cyl(counter,timber,xx,yy+.144,zz,.013,.084)
    ball(counter,green,xx+.056,yy+.17,zz,.067,.018,.039).rotation.z=.4
   }
  }else{
   cyl(counter,cream,x,1.3,1.13,.16,.45,.135)
   ring(counter,teal,x,1.507,1.13,.159,.018)
   ring(counter,teal,x,1.185,1.13,.144,.011)
   for(let j=-1;j<=1;j++){
    rod(counter,timber,V(x,1.3,1.13),V(x+.18*j,1.9,1.13),.029)
    ball(counter,timber,x+.195*j,1.942,1.13,.073,.116,.031).rotation.z=-j*.264
   }
  }
 }

 return glass=>{
   moving.position.x=glass.position.x+.132
   moving.scale.setScalar(1+glass.position.y*.08)
   moving.position.z=glass.position.z
   sm.opacity=.58-.17*Math.min(2,glass.position.y-1.8)
 }
}
