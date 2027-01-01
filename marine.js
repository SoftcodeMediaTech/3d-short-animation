import {pipeline,pressureLock,deepLighting} from './dive.js'
import {capsule,bellShell,benthos,fishBody} from './shipwright.js'
import {T,V,group as G,box as B,ball as S,cyl as C,ring as O,random,pi,tau,art,mesh,basic,stroke,flat,bump,ease,clip} from './king/studio.js'
import {iron,ivory,marine,yellow,oxide,wood,rock,floor,metal,black,red,hot,gold,blue,rim,disk,bar,label,bolts,ao,glow} from './yard.js'
export const bed=-176
export function ocean(room,cast){
 const r=random(880),reef=G(room,-24,bed,0)
 const waterLight=deepLighting(room,reef,cast)
 B(reef,rock,0,-1.51,-3,110,2.6,58);benthos(reef)
 for(let i=0;i<102;i++){
  let x=r()*54-27,z=-7.54-r()*22,k=r()**2*2.22+.18
  const o=mesh(reef,new T.IcosahedronGeometry(k,1),rock,x,-.31,z)
  o.scale.set(.91,.32+.58*r(),1.137);o.rotation.z=r()*.63
  r();r()
 }
 for(let i=0;i<50;i++){
  const x=r()*18-9,z=r()*6-3
  if((x<2.65&&x>-6.1)||z<-.4)continue
  const o=G(reef,x,0,z);let c=[0xff6940,0xcf3473,0x00ada4,0xf6ce42][i%4]
  for(let d=-2;d<=2;d++){let h=.36+r()*.87
   stroke(o,c,.055,[0,0,0],[d*.121,h*.54,0],[d*.15,h,0])
   S(o,c,d*.15,h,0,.064)
  }
 }
 for(let i=0;i<108;i++)S(reef,rock,r()*16-8,0,2+r()*3,.09+r()*.18,.087,.12)
 const repair=pipeline(reef)
 const fish=Array.from({length:5},(_,i)=>{
  const f=G(reef);fishBody(f,i);f.scale.setScalar(.53+.061*i)
  return f
 })
 const bubbles=Array.from({length:31},(_,i)=>{
  let p=G(reef);rim(p,0x75e5f9,0,0,0,.095,.008)
  S(p,hot,-.041,.061,0,.021);return p
 })
 const particles=new T.BufferGeometry(),points=[]
 for(let i=0;i<6700;i++)points.push(r()*31-39,-7-r()*168,6-r()*22)
 particles.setAttribute('position',new T.Float32BufferAttribute(points,3))
 room.add(new T.Points(particles,new T.PointsMaterial({color:0xcdfcff,size:.045,transparent:true,opacity:.56})))
 for(let j=0;j<35;j++){
  let x=-24+r()*19-9,y=-13-j*4.6
  const a=glow(room,x,y,-8-r()*8,1.5+r()*4,32,0x64f9ff,.062);a.material.rotation=-.25
 }
 // Diving bell on two cables. Open front for the continuous sectional view.
 const bell=G(room),cables=[],pressurize=pressureLock(bell)
 bellShell(bell)
 for(let d of [-1,1]){

  B(bell,metal,d*1.974,2.36,-.92,.113,4.84,.86)
  C(bell,yellow,d*1.89,2.372,d>0?-.487:1.419,.074,4.79)

  C(bell,oxide,d*1.37,1.94,-.841,.251,3.34)
  for(let y of [.6,1.84,3.14])C(bell,metal,d*1.37,y,-.84,.273,.113)
  bar(bell,iron,[d*1.48,4.94,0],[0,6.02,0],.126)
  cables.push(C(room,black,0,0,0,.042,1))
 }
 disk(bell,marine,0,2.97,-1.12,.816,.133);rim(bell,metal,0,2.97,-1.003,.861,.101);bolts(bell,0,2.97,-.96,.846)
 label(bell,0,4.174,-.71,1.716,.329,'BELL   02','#f6b625','#132333')
 let lt=glow(bell,0,4.05,.15,2.72,1.42)
 return {...repair,bell,update(t,bx,by){
  bell.position.set(bx,by,0)
  pressurize(t,bx);waterLight(t)
  cables.forEach((o,i)=>{let h=9.85-by-6.01;o.scale.y=h;o.position.set(bx,9.85-h/2,i?.465:-.465)})
  reef.visible=t>3.4&&t<8.9
  lt.material.opacity=.34+.15*Math.sin(8*t)
  repair.update(t)
  fish.forEach((o,i)=>{o.position.set((t-5.96)*2.9+i*.5-4,4.6+Math.sin(i*5+t*2)*.37,-3.74-i*.32);o.rotation.y=.32*Math.sin(12*t+i)})
  bubbles.forEach((o,i)=>{let u=(i*.117+t*.72)%1;o.position.set(-1.557-.287*Math.sin(i+u*7),3.46+4*u,-.286+.177*Math.sin(11*i));o.scale.setScalar((.22+.53*Math.sin(pi*u))*(1-ease(6.629,7.186,t)))})
 }}
}
export function trouble(room,cast){
 const r=random(235)
 const smokeMap=art(256,256,g=>{
 for(let j=0;j<86;j++){let x=128+r()*107-54,y=128+r()*107-54,d=23+r()*50,a=g.createRadialGradient(x,y,0,x,y,d);a.addColorStop(0,'#ffffff64');a.addColorStop(.5,'#e6e1df47');a.addColorStop(1,'#ffffff00');g.fillStyle=a;g.fillRect(x-d,y-d,d*2,d*2)}
 })
 // Billows have different shear profiles. Premade textures keep the distorted
 // flame fronts deterministic across independently rendered frames.
 const lobes=Array.from({length:6},(_,k)=>art(160,320,(ctx,w,h)=>{
   const grain=Float32Array.from({length:4096},()=>r()-.5)
   function noise(u,v){
    const i=Math.floor(u),j=Math.floor(v),a=ease(0,1,u-i),b=ease(0,1,v-j)
    const at=(x,y)=>grain[(x+64*y)&4095]
    return (at(i,j)*(1-a)+at(i+1,j)*a)*(1-b)+(at(i,j+1)*(1-a)+at(i+1,j+1)*a)*b
   }
   const rgba=new Uint8ClampedArray(w*h*4)
   for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const q=1-j/h,x=i/w-.5,id=(j*w+i)*4
    const bend=.18*Math.sin(10*q+2*k)*q+.13*noise(x*5,q*7)+.035*noise(x*13,q*15)
    const turbulence=(noise((x+bend)*10,q*6)+.55*noise(x*32,q*17)+.27*noise(x*70,q*53))
    const heat=.9-q-2.27*Math.abs(x+bend)+(.39+.19*q)*turbulence
    rgba[id]=255;rgba[id+1]=50+204*ease(.01,.61,heat)
    rgba[id+2]=15+195*ease(.41,.92,heat)
    rgba[id+3]=255*ease(-.08,.18,heat)*ease(0,.12,q)*ease(0,.09,1-q)*ease(.5,.38,Math.abs(x))
   }
   const im=ctx.createImageData(w,h);if(im){im.data.set(rgba);ctx.putImageData(im,0,0)}
 }))
 const plumes=Array.from({length:72},(_,i)=>{
  const smoke=i%3===0
  const o=new T.Sprite(new T.SpriteMaterial({map:smoke?smokeMap:lobes[Math.floor(r()*6)],color:smoke?0x39333c:0xffffff,transparent:true,depthWrite:false,fog:true,toneMapped:false}))
  cast.add(o);return {o,smoke,x:r(),u:r(),z:r(),rate:.66+r()*.71}
 })
 const sparks=Array.from({length:51},(_,i)=>{
  const o=B(cast,basic(i%3?0xff9c19:0xffed91),0,0,0,.012,.082,.012)
  return {o,s:r(),x:r()-.5,rate:.45+.63*r()}
 })
 const burn=glow(cast,11.71,1.01,-1.74,5.27,4.56,0xff6d19)
 burn.material.blending=T.AdditiveBlending
 const alarm=G(room,8.43,3.9,-2.66)
 disk(alarm,black,0,0,0,.323,.269);const bulb=S(alarm,basic(0xff3613),0,0,.19,.245)
 const a=glow(alarm,0,0,.46,3.81,3.81,0xff2010)
 const light=new T.PointLight(0xff4705,0,12);room.add(light)
 const warn=new T.PointLight(0xff3a07,0,12);cast.add(warn)
 const jets=Array.from({length:79},(_,i)=>{let o=S(cast,i%2?0x7cddff:hot,0,0,0,.022,.092,.025);return o})
 return t=>{
  const fire=1-ease(2.97,3.86,t)+ease(27.17,27.9,t),p=.57+.42*Math.sin(16*t)
  a.material.opacity=fire*p;bulb.material.color.set(fire*p>.46?0xffad12:0x9d0e07)
  const blink=.47+.21*Math.sin(23*t)+.17*Math.sin(13.926*t)+.13*Math.sin(32.8*t)
  const start=t<4
  light.position.set(start?-18.03:11.7,1.7,-.87);light.intensity=fire*(35+33*blink)
  warn.position.set(start?-16:t<33?9.8:t<38?-5:11.7,2.5,.92);warn.intensity=fire*(6+9*p+4*blink)
  burn.visible=fire>.005;burn.position.x=start?-19.23:11.71
  burn.material.opacity=(.24+.25*blink)*fire
  for(const [i,{o,smoke,x,u,z,rate}] of plumes.entries()){
   o.visible=fire>.005
   if(!o.visible)continue
   const f=(u+t*rate*(smoke?.272:.94))%1
   const x0=start?(x<.34?-19.4+2.1*x:x<.6?-9+(x-.34)*4.4:6.2+(x-.6)*11):10.75+1.94*x
   const roof=start&&x>.599?5.71:0
   const jet=1+.25*Math.sin(7.51*t+9*x)+.21*Math.sin(11.2*t+33*x)
   const height=(start?5.4:3.82)*(.45+.61*jet)*(.7+z*.5)
   const y=smoke?2.6+f*13:height*.4+f*f*1.06
   const drift=smoke?(f*f*8+.26*Math.sin(4*t+i)):(.162*Math.sin(t*7+i)+f*.18)
   o.position.set(x0-drift,roof+y,-2.41+z*.49+(smoke?.26:0))
   const w=fire*(smoke?3.91+f*5.7:(start?2.31:1.58)*(.9+.22*jet-.34*f))
   o.scale.set(w,smoke?w*.88:height*fire,1)
   o.material.rotation=smoke?f*2+.22*i:.17*Math.sin(t*7+i)+.1*f
   o.material.opacity=(smoke?.66*(1-f*f):.87*(1-f**3))*ease(0,.12,f)*fire
  }
  sparks.forEach(({o,s,x,rate},i)=>{
   const a=(s+t*rate)%1
   o.visible=fire>.04
   o.position.set((start?-19.02:11.7)+1.71*x-.76*a*a+.14*Math.sin(8*t+i),.3+4.74*a,-1.81+.08*x)
   o.rotation.z=.41*a+.35*Math.sin(11*t+i)
   o.scale.setScalar(fire*1.44*Math.sin(a*pi))
  })
  jets.forEach((o,i)=>{let d=i<36,u=(i*.071+t*(d?2.16:1.04))%1,k=d?ease(14.51,14.82,t)*(1-ease(15.68,16.16,t)):bump(t,52.12,1.61)
   o.visible=k>.01
   if(d)o.position.set(-9+(.27+.67*u)*Math.sin(i*73),4.1-3.96*u,.19+Math.cos(i*4.8)*(.23+u*.49))
   else o.position.set(22+(i%2?1:-1)*(3.1+u*3.28+.4*Math.sin(i)),-5.61+Math.sin(u*pi)*(1.91+i%5)*k,2.16+Math.cos(i*27))
   o.scale.setScalar(d?.021:.033+.042*Math.sin(26*i)**2);o.scale.y*=d?4:2.38;o.rotation.z=d?.13*Math.sin(i*7):u*pi
  })
 }
}
export function launch(room){
 const boat=G(room)
 capsule(boat)
 // Hoop and umbilical trunk end at the port docking flange
 B(room,marine,5.1,3.67,-5.1,20.5,1.42,2.58,.24)
 B(room,marine,5.1,1.54,-6.36,20.5,3.07,.19,.07)
 B(room,ivory,15.11,2.49,-3.12,1.5,3.33,4.82,.3)
 for(let i=0;i<8;i++){
   bar(room,i%2?yellow:iron,[14.99+.089*i,2.51,-.19],[15.08+.089*i,2.51,-.19],1.14)
 }
 bar(room,iron,[15.515,2.51,-.19],[15.71,2.51,-.19],1.21)
 for(let k=0;k<12;k++){
   let a=k*pi/6
   bar(room,metal,[15.705,2.51+1.08*Math.cos(a),-.19+1.08*Math.sin(a)],[15.76,2.51+1.08*Math.cos(a),-.19+1.08*Math.sin(a)],.066)
 }
 const collar=G(room,15.71,2.51,-.19)
 bar(collar,iron,[0,0,0],[1.09,0,0],1.01)
 for(let j=0;j<11;j++){
  const x=j*.099
  bar(collar,j===10||j===0?oxide:j%2?metal:black,[x,0,0],[x+.093,0,0],j%2?1.062:1.114)
 }
 for(let d of [-1,1]){
  bar(collar,yellow,[0,d*.71,.87],[1.088,d*.71,.87],.111)
  bar(collar,metal,[.046,d*.72,.95],[.91,d*.72,.95],.056)
  bar(boat,iron,[-5.199,d*.765+2.51,-.19],[-4.193,d*.765+2.51,-.19],.364)
 }
 bar(boat,black,[-5.203,2.51,-.19],[-4.96,2.51,-.19],1.105)
 bar(boat,paintForLock(),[-5.092,2.51,-.19],[-4.366,2.51,-.19],1.082)
 function paintForLock(){return new T.MeshStandardMaterial({color:0xe54809,roughness:.379,metalness:.32})}
 const foamMap=art(512,256,g=>{
   const rnd=random(267)
   for(let j=0;j<1920;j++){
    const a=rnd()*tau,b=rnd(),cx=256+202*Math.cos(a)*b,cy=128+91*Math.sin(a)*b,sz=(1-b)*19+1+rnd()*4
    g.fillStyle=j%2?'#fffefac0':'#c6f5ffb9';g.beginPath();g.ellipse(cx,cy,sz*1.72,sz,0,0,tau);g.fill()
   }
 })
 const rng=random(73)
 const foam=Array.from({length:39},(_,i)=>{
  const o=new T.Sprite(new T.SpriteMaterial({map:foamMap,color:0xe5fbff,transparent:true,depthWrite:false}))
  room.add(o);return {o,u:rng(),w:rng(),phase:rng()*tau}
 })
 return {boat,pose(t){
  const w=ease(50.38,52.66,t),q=Math.max(0,t-52.61),x=22+.78*q,y=-5.77*w+w*(.18*Math.sin(3*q)-.51*Math.exp(-q*2)*Math.sin(8*q))
  boat.position.set(x,y,0);boat.rotation.z=w*(.095*Math.sin(q*6)*Math.exp(-q)+.035*Math.sin(2.5*q))
  collar.scale.x=1-ease(50.25,50.573,t)*.996
  const impact=ease(52.01,52.28,t)
  foam.forEach(({o,u,w,phase},i)=>{
   const plume=bump(t,52.079+u*.301,.71+w*.51)
   o.visible=t>52.01
   o.position.set(x-6.2+i*.323+plume*(i-19)*.108,-5.807+.061*Math.sin(phase+t*7)+plume*(.27+u*.57+Math.abs(i-19)*.077),2.24+.31*Math.sin(i*5+3*t))
   o.scale.set((2.28+u)*impact,.28+u*.36+plume*(1.69+2.11*w),1)
   o.material.rotation=.012*Math.cos(t+phase)-.043*(i-19)*plume
   o.material.opacity=impact*(.58+.376*plume)
  })
 }}
}
