import {T,V,group,box,ball,cyl,mesh,flat,art,random,shadow,pi,tau,rod,basic,ring,ease,clip,bump} from './king/studio.js'
import {brass,satin,lacquer} from './studio/surfaces.js'
import {blue,red,navy,cream,wood,honey,kit,car,sign,disc,checks,finish,height} from './shop.js'

// The sales floor is separate from the test bench. The cart holds all the winning kits.
export function showroom(parent){
 const root=group(parent)
 const deck=group(root,0,0,-1.35)
 box(deck,navy,0,.55,0,9,1.1,.9)
 box(deck,honey,0,1.15,0,9.1,.13,1.03)
 for(let x=-3;x<=3;x++)for(let j=0;j<3-Math.floor(Math.abs(x)/2);j++)
  kit(deck,x*1.094,1.22+j*.704,0)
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
 const base=group(root,-.45,.01,0)
 for(const d of [-1,1]){
  box(base,d<0?blue:red,d*.42,.006,0,.82,.018,6)
  for(let k=0;k<10;k++)box(base,cream,d*.73,.018,k*.56-2.7,.032,.01,.22)
 }
 return {root,cart,packs,sample,loose}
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
 const skyTex=art(8,512,g=>{
  const v=g.createLinearGradient(0,0,0,512)
  for(const [y,c] of [[0,'#15358f'],[.25,'#247cdb'],[.42,'#69b8fb'],[.5,'#ffebbe'],[1,'#ffc887']])v.addColorStop(y,c)
  g.fillStyle=v;g.fillRect(0,0,8,512)
 })
 mesh(p,new T.SphereGeometry(54,52,36),basic(0xffffff,{side:T.BackSide,map:skyTex,fog:false}))
 for(let j=0;j<17;j++){
  const a=j*tau/17,c=group(p,26*Math.sin(a),4+rng()*5,26*Math.cos(a))
  for(let k=-2;k<=2;k++)ball(c,0xfff9f1,k*1.1,.2*rng(),0,1.5,.55+(2-Math.abs(k))*.42,1.11)
  ball(p,j%2?0x5c9784:0x537995,21*Math.sin(a),-3,21*Math.cos(a),7,4+rng()*3,7)
 }
 box(p,0x80b148,0,-.126,0,50,.24,50)
 for(let i=-9;i<=9;i++)box(p,i%2?wood:honey,.1,-.079,i*.613,23,.16,.603)
 for(let i=-8;i<=8;i++){
  const x=i*1.85,z=-10-rng()*3.6,h=1.3+rng()*3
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
   const roof=group(p,10.93*d,0,z)
   cyl(roof,cream,0,1.084,0,1.95,2.2,1.95,16)
   for(let k=0;k<16;k++)mesh(roof,new T.CylinderGeometry(.04,2.36,1.89,1,1,true,k*tau/16,tau/16),k%2?cream:(i%2?blue:red),0,3.11,0)
   ball(roof,brass,0,4.17,0,.146)
  }
 }
 for(let x=-9;x<=9;x+=6){
  cyl(p,wood,x,3,-6.94,.06,6)
  if(x<9)bunting(p,V(x,5.8,-6.94),V(x+6,5.8,-6.94),13)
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
   p.visible=race;ferris.rotation.z=t*.11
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
    o.visible=race&&t>56.96&&t<60.42
    o.position.set(x-.61-u*1.66,y-.45+1.05*((k*.76)%1)+u*.29,z+.22+(k%3)*.04)
    o.scale.x=Math.sin(pi*u)*ease(56.96,58.92,t);o.rotation.z=-.166
   })
   burst.forEach((o,i)=>{
    const u=(t-(race?46.44:22.17)-.03*(i%7))/.66,d=i%2?-1:1
    o.visible=u>=0&&u<1
    o.position.set(race?-3.69-u*1.24:d*(1.565+u*.34),race?2.499+u*.38:2.36+u*(.65+i*.033),race?1.08*d:.36+(i%5)*.058)
    o.scale.setScalar(.029+Math.max(0,Math.sin(u*pi))*(.043+.013*(i%4)))
   })
 }}
}
