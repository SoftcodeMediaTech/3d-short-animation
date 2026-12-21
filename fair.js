import {T,V,group,box,ball,cyl,mesh,flat,art,random,shadow,pi,tau,rod,basic,ring,ease,clip,bump} from './king/studio.js'
import {brass,satin,lacquer} from './studio/surfaces.js'
import {blue,red,navy,cream,wood,honey,kit,car,sign,disc,checks,finish,height} from './shop.js'

import {city} from './tower.js'
import {person} from './studio/actors.js'
// A porter crosses the shop in front of the workbench.
export function showroom(parent){
 const root=group(parent)
 const porter=person(root,'worker',8,{color:0x358659})
 const cart=group(root,1.2,0,1.08)
 box(cart,red,0,.43,0,2.61,.19,1.05,.054)
 for(const x of [-.94,.94]){
  disc(cart,navy,x,.235,.411,.233,.146);disc(cart,brass,x,.235,.493,.114,.026)
 }
 const packs=[]
 for(let j=0;j<3;j++){
  const b=kit(cart,(j-1)*.84,.536,0);b.scale.setScalar(.755);packs.push(b)
 }
 const sample=car(root,0,0,0,red,true)
 const loose=group(root)
 disc(loose,navy,0,0,0,.165,.154)
 disc(loose,cream,0,0,.082,.091,.016)
 disc(loose,brass,0,0,.096,.043,.022,6)
 box(loose,cream,0,.119,.08,.026,.074,.013)
 sample.scale.setScalar(1.24)
 for(let d of [-1,1])rod(cart,navy,V(-1.24,.51,d*.358),V(-1.529,1.472,d*.358),.036)
 rod(cart,brass,V(-1.529,1.472,-.402),V(-1.529,1.472,.402),.045)
 const shade=shadow(root,0,0,.46,.256)
 shadow(cart,0,0,3.32,1.04)
 return {root,cart,packs,sample,loose,porter,shade}
}
function bunting(p,a,b,count){
 const cols=[red,0xffce38,blue,0xfff2cf]
 for(let k=0;k<count;k++){
  const knot=u=>a.clone().lerp(b,u).add(V(0,-.65*Math.sin(pi*u),0))
  const x=knot(k/count),y=knot((k+1)/count),m=x.clone().lerp(y,.5)
  rod(p,navy,x,y,.016)
  const v=new T.BufferGeometry()
  v.setAttribute('position',new T.Float32BufferAttribute([...x.toArray(),...y.toArray(),m.x,m.y-.47,m.z+.11],3))
  v.computeVertexNormals()
  mesh(p,v,new T.MeshStandardMaterial({color:cols[k%4],side:T.DoubleSide,roughness:.72}))
 }
}
export function fairground(room,cast){
 const p=group(room),rng=random(420)
 const traffic=city(p)
 const skyTex=art(2048,512,g=>{
  const v=g.createLinearGradient(0,0,0,512)
  for(const [y,c] of [[0,'#15358f'],[.25,'#247cdb'],[.42,'#69b8fb'],[.5,'#ffebbe'],[1,'#ffc887']])v.addColorStop(y,c)
  g.fillStyle=v;g.fillRect(0,0,2048,512)
  const rnd=random(991)
  g.save();g.scale(1,.26)
  for(let j=0;j<61;j++){
   const x=rnd()*2048,y=(122+115*rnd())/.26
   for(let k=0;k<22;k++){
    const u=x+136*rnd(),v=y+14*rnd(),r=2+13*rnd()
    const tint=g.createRadialGradient(u,v,0,u,v,r)
    tint.addColorStop(0,'#fff7e739');tint.addColorStop(1,'#fff3db00')
    g.fillStyle=tint;g.fillRect(u-r,v-r,2*r,2*r)
   }
  }
  g.restore()
 })
 mesh(p,new T.SphereGeometry(362,52,36),basic(0xffffff,{side:T.BackSide,map:skyTex,fog:false}))
 for(let j=0;j<17;j++){
  const a=j*tau/17,c=group(p,63*Math.sin(a),6+rng()*6,63*Math.cos(a))
  if(c.position.z<-31||c.position.z>0)continue
  for(let k=-2;k<=2;k++)ball(c,0xfff9f1,k*1.1,.2*rng(),0,1.5,.55+(2-Math.abs(k))*.42,1.11)
  ball(p,j%2?0x5c9784:0x537995,52*Math.sin(a),-3,52*Math.cos(a),7,4+rng()*3,7)
 }
 box(p,0x80b148,0,-.136,12.1,140,.24,84)
 for(let i=-9;i<=9;i++)box(p,i%2?wood:honey,.1,-.079,i*.613,23,.16,.603)
 for(let i=-8;i<=8;i++){
  const x=i*1.85,z=-10-rng()*3.6,h=1.3+rng()*3
  if(Math.abs(x)<6)continue
  const house=group(p,x,0,z)
  box(house,[cream,0xe9916f,0xffbf53,0x5cb7c6][(i+8)%4],0,h/2,0,1.73,h,1.71)
  cyl(house,i%2?0xbe3544:0x304e7f,0,h+.58,0,.035,1.28,1.4,4).rotation.y=pi*.25
  for(const s of [-1,1]){
   box(house,navy,s*.434,h-.556,.864,.476,.705,.064)
   box(house,cream,s*.434,h-.556,.903,.038,.705,.027)
   box(house,cream,s*.434,h-.54,.905,.476,.044,.027)
  }
  const tree=group(p,x+.41,0,-8.2-rng()*1.45)
  cyl(tree,wood,0,.906,0,.123,1.9)
  for(let j=0;j<3;j++)ball(tree,[0x247667,0x53a564,0x9ebc42][j],.26*(j-1),1.46+.57*j,0,.73,.883,.71)
 }
 for(let i=-2;i<=2;i++){
  const z=4*i
  for(const d of [-1,1]){
   const roof=group(p,(d>0?14.37:10.93)*d,0,z)
   cyl(roof,cream,0,1.084,0,1.95,2.2,1.95,16)
   for(let k=0;k<16;k++)mesh(roof,new T.CylinderGeometry(.04,2.36,1.89,1,1,true,k*tau/16,tau/16),k%2?cream:(i%2?blue:red),0,3.11,0)
   ball(roof,brass,0,4.17,0,.146)
  }
 }
 // Leave the sightline from the tower to the blue lane open.
 for(const [x,y] of [[-9,-3],[6.67,12.67]]){
  for(const end of [x,y])cyl(p,wood,end,3,-6.94,.06,6)
  bunting(p,V(x,5.8,-6.94),V(y,5.8,-6.94),13)
 }
 const ferris=group(p,-6.8,3.85,-9.13)
 for(const d of [-1,1])rod(p,navy,V(-6.8+d*1.791,0,-9.13),V(-6.8,3.85,-9.13),.14)
 for(const r of [3.06,3.34])ring(ferris,cream,0,0,0,r,.066).rotation.x=0
 const cars=[]
 for(let j=0;j<14;j++){
  const spoke=group(ferris)
  spoke.rotation.z=tau*j/14
  box(spoke,cream,0,1.634,0,.051,3.31,.065)
  const basket=group(spoke,0,3.25,.12)
  box(basket,j%2?red:blue,0,-.36,0,.83,.41,.57,.067)
  box(basket,cream,0,-.135,0,.874,.055,.61)
  cars.push(basket)
 }
 // A tiled pedestrian path, lamp posts and trees give the long flights parallax.
 const plaza=group(p,0,0,-17.7)
 box(plaza,0xe9b169,0,-.029,0,10,.065,23.22)
 for(let i=-10;i<=10;i++)box(plaza,i%2?0xd5915f:0xe4ad6f,0,.007,1.1*i,8.8,.014,1.076)
 for(let d of [-1,1]){
  box(plaza,cream,4.49*d,.04,0,.18,.087,23.32)
  box(plaza,red,d*3.98,.019,0,.081,.022,23)
  for(let k=0;k<5;k++){
   const z=-9+k*4.5,x=d*4.713
   cyl(plaza,navy,x,1.525,z,.072,3.05)
   cyl(plaza,brass,x,.33,z,.15,.62)
   ball(plaza,basic(0xffefb8),x,3.28,z,.32)
   cyl(plaza,navy,x,3.627,z,.06,.37,.2,8)
   const tree=group(plaza,6.98*d,0,z+1.62)
   cyl(tree,wood,0,1.04,0,.15,2.08)
   ball(tree,0x267669,0,2.82,0,1.32,1.92,1.33)
   ball(tree,0x60ac5c,0,3.69,.23,.959,1.49,.94)
   if(k<3){
    const house=group(plaza,d*(10.1+.5*(k%2)),0,z)
    const h=4.76+k*.902
    box(house,[0xd98251,0xe2ab49,0x478b9e][k],0,h/2,0,4.41,h,4.18)
    box(house,cream,0,h,0,4.68,.29,4.43)
    box(house,0x594740,0,h+.16,0,4.21,.052,3.98)
    for(const side of [-1,1]){
     const x=side*.978
     box(house,0xaeada5,x,h+.457,.37,1.47,.566,1.634)
     cyl(house,navy,x,h+.75,.37,.609,.035)
     cyl(house,0x5e7281,x,h+.776,.37,.38,.029)
     for(const y of [1.18,3.16]){
      box(house,cream,x,y,-2.116,1.24,1.647,.094)
      box(house,0x33637b,x,y,-2.177,1.06,1.466,.034)
      box(house,cream,x,y,-2.207,.073,1.488,.04)
      box(house,wood,x,y-.829,-2.25,1.391,.093,.297)
     }
    }
    for(const a of [-1,1])for(const y of [1.14,3.12]){
     box(house,navy,a, y,2.113,.93,1.46,.09)
     box(house,cream,a,y,2.167,.067,1.44,.067)
     box(house,navy,-d*2.23,y,a,.1,1.46,.96)
    }
   }
  }
 }
 for(const s of [-1,1])for(let j=0;j<4;j++){
  const tree=group(p,s*(3+j*2.97),0,16.86+1.88*(j%2))
  if(s>0&&j>0)continue
  cyl(tree,wood,0,1.48,0,.187,2.96)
  ball(tree,0x267669,0,3.41,0,1.77,2.55,1.69)
  ball(tree,0x75b857,0,4.76,.011,1.34,1.81,1.31)
 }
 // Flags, lamps and ticket booths frame the route from street to racetrack.
 for(const d of [-1,1]){
  for(const s of [-1,1]){
   const q=group(p,d*11.94,0,s*12.53)
   cyl(q,wood,0,3.66,0,.063,7.32)
   ball(q,brass,0,7.35,0,.161)
   box(q,d>0?red:blue,d*.98,6.81,0,1.96,.91,.044)
   checks(q,d*.99,6.81,.027,1.53,.61)
   checks(q,d*.99,6.81,-.027,1.53,.61)
  }
  for(let j=0;j<4;j++){
   const hedge=group(p,d*14.65,0,-26.21+j*3.56)
   box(hedge,cream,0,.349,0,1.47,.681,3.265,.044)
   for(const z of [-.95,0,.95])ball(hedge,0x46815a,0,.999,z,.75,.881,.79)
  }
  for(let k=0;k<2;k++){
   const flower=group(p,d*6.117,0,-28.432+k*14)
   box(flower,honey,0,.273,0,2.356,.554,.924,.064)
   for(let i=-3;i<=3;i++){
    ball(flower,0x337155,i*.309,.674,0,.31,.31,.359)
    ball(flower,i%2?0xe43621:0xffcc32,i*.307,.896,-.102,.144,.167,.15)
   }
  }
 }
 const boulevard=group(p,7.22,0,14.28)
 boulevard.rotation.y=.52
 box(boulevard,0xe7ae65,0,-.053,0,9.18,.112,22)
 for(const d of [-1,1]){
  for(let i=d>0?-1:-3;i<=3;i++){
   const x=d*3.59
   cyl(boulevard,wood,x,2.44,i*2.66,.093,4.88)
   ball(boulevard,brass,x,4.95,i*2.66,.168)
   if(i<3)bunting(boulevard,V(x,4.86,i*2.66),V(x,4.86,(i+1)*2.66),6)
  }
  cyl(boulevard,red,d*3.46,3.86,0,.186,7.72)
  for(let k=0;k<9;k++)cyl(boulevard,cream,d*3.46,.52+k*.784,0,.191,.32)
 }
 box(boulevard,navy,0,7.43,0,7.54,1.09,.38)
 sign(boulevard,'RACE PARK',0,7.455,.215,4.79,.963,'#af2331')
 for(const d of [-1,1])checks(boulevard,d*2.991,7.46,.21,1.105,.83)
 const rails=group(p,0,0,-1.73)
 for(let j=-10;j<=10;j++){
  box(rails,cream,j,.66,-4.5,.11,1.32,.1)
  ball(rails,brass,j,1.34,-4.5,.093)
 }
 for(let y of [.38,1.07])box(rails,red,0,y,-4.5,20,.113,.122)
 const wheelMat=basic(0xfff4b3,{transparent:true,opacity:.7,depthWrite:false})
 const glints=Array.from({length:6},(_,i)=>{
  const o=group(cast)
  for(let a of [0,pi/2])ball(o,wheelMat,0,0,0,.024,.132,.014).rotation.z=a
  return o
 })
 const speed=Array.from({length:22},(_,i)=>box(cast,i%2?cream:0xffcd36,0,0,0,.21+(i%4)*.12,.012,.012))
 const burst=Array.from({length:18},(_,i)=>ball(cast,0xfff5de,0,0,0,.09))
 return {p,animate(t,wheels,centers,race){
   traffic(t);p.visible=race;ferris.rotation.z=t*.11
   cars.forEach((o,i)=>o.rotation.z=-t*.11-tau*i/14)
   glints.forEach((o,k)=>{
    const start=race?53.55+.244*k:t<8?.77+.483*k:11.02+.303*k
    const u=bump(t,start-.1,race?.68:.254)
    o.visible=u>.01
    if(o.visible){
     const target=wheels[race||t>=8?1:0].weights[k]
     o.position.copy(target.localToWorld(V(.028,.026,.297)));o.scale.setScalar(u);o.rotation.z=t*3.2
    }
   })
   speed.forEach((o,k)=>{
    const u=(t*(2.91+.14*(k%4))+.438*k)%1
    const [x,y,z]=centers[0]
    o.visible=race&&t>59.02&&t<60.42
    o.position.set(x-.61-u*1.66,y-.45+1.05*((k*.76)%1)+u*.29,z+.22+(k%3)*.04)
    o.scale.x=Math.sin(pi*u)*ease(59.02,59.43,t);o.rotation.z=-.166
   })
   burst.forEach((o,i)=>{
    const u=(t-(race?46.44:22.17)-.03*(i%7))/.66,d=i%2?-1:1
    o.visible=u>=0&&u<1
    o.position.set(race?-3.69-u*1.24:d*(1.565+u*.34),race?2.499+u*.38:2.36+u*(.65+i*.033),race?1.08*d:.36+(i%5)*.058)
    o.scale.setScalar(.029+Math.max(0,Math.sin(u*pi))*(.043+.013*(i%4)))
   })
 }}
}
