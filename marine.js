import {T,V,group as G,box as B,ball as S,cyl as C,ring as O,random,pi,tau,art,mesh,basic,stroke,flat,bump,ease,clip} from './king/studio.js'
import {iron,ivory,marine,yellow,oxide,wood,rock,floor,metal,black,red,hot,gold,blue,rim,disk,bar,label,bolts,ao,glow} from './yard.js'
export const bed=-176
export function ocean(room,cast){
 const r=random(880),reef=G(room,-24,bed,0)
 B(reef,rock,0,-1.3,-3,110,2.6,58)
 for(let i=0;i<102;i++){
  let x=r()*54-27,z=-4-r()*22,k=r()*3+.18
  const o=mesh(reef,new T.IcosahedronGeometry(k,1),rock,x,-.31,z)
  o.scale.set(1,.51+r(),1.16);o.rotation.z=r()*4
  for(let d of [-1,1])bar(reef,i%2?0x108f84:0x33aa76,[x,0,z+k],[x+d*.35,k+.43+r(),z+k],.067)
 }
 for(let i=0;i<50;i++){
  const x=r()*18-9,z=r()*6-3
  if(x<2.65&&x>-6.1)continue
  const o=G(reef,x,0,z);let c=[0xff6940,0xcf3473,0x00ada4,0xf6ce42][i%4]
  for(let d=-2;d<=2;d++){let h=.36+r()*.87
   stroke(o,c,.055,[0,0,0],[d*.121,h*.54,0],[d*.15,h,0])
   S(o,c,d*.15,h,0,.064)
  }
 }
 for(let i=0;i<108;i++)S(reef,rock,r()*16-8,0,2+r()*3,.09+r()*.18,.087,.12)
 const pipe=G(reef,0,0,-1.62)
 bar(pipe,marine,[-1.62,1.068,0],[23,1.068,0],.88)
 stroke(pipe,marine,.88,[-34,1.068,-3.69],[-5.96,1.068,-3.69],[-2.7,1.068,-3.28],[-1.98,1.068,-1.15],[-1.62,1.068,0])
 for(let x=-1.1;x<18;x+=3.38){
  bar(pipe,yellow,[x,1.068,0],[x+.225,1.068,0],.98)
  B(pipe,iron,x+.11,.25,0,.62,.49,2.25,.05)
  for(let a=0;a<tau;a+=pi/5)bar(pipe,metal,[x-.041,1.068+.92*Math.sin(a),.92*Math.cos(a)],[x+.274,1.068+.92*Math.sin(a),.92*Math.cos(a)],.048)
 }
 const valve=G(reef,.8,2.03,.56)
 C(pipe,iron,.8,2,0,.243,.464);bar(reef,metal,[.8,2.03,-1.62],[.8,2.03,.586],.131)
 rim(valve,red,0,0,0,.55,.081);disk(valve,metal,0,0,.012,.14,.166)
 for(let j=0;j<3;j++)B(valve,red,0,0,0,.07,1.05,.065).rotation.z=j*pi/3
 const grip=G(valve,0,.55,.166);disk(grip,black,0,0,0,.081,.35)
 const fish=Array.from({length:15},(_,i)=>{
  const f=G(reef);S(f,i%3?gold:0x74d6ff,0,0,0,.37,.18,.115)
  S(f,0xff794b,-.34,0,0,.129,.202,.041);S(f,black,.19,.04,.097,.039)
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
  const a=glow(room,x,y,-8-r()*8,1.5+r()*4,32,0x64f9ff,.23);a.material.rotation=-.25
 }
 // Diving bell on two cables. Open front for the continuous sectional view.
 const bell=G(room),cables=[]
 B(bell,iron,0,2.38,-1.45,3.83,4.89,.4,.2)
 for(let d of [-1,1]){
  B(bell,yellow,0,2.39+2.51*d,-.09,4.22,.23,3.13,.107)
  B(bell,metal,d*1.974,2.36,-.92,.113,4.84,.86)
  C(bell,yellow,d*1.89,2.372,1.419,.074,4.79)
  B(bell,black,0,2.396+2.512*d,1.48,3.977,.075,.019)
  C(bell,oxide,d*1.37,1.94,-.841,.251,3.34)
  for(let y of [.6,1.84,3.14])C(bell,metal,d*1.37,y,-.84,.273,.113)
  bar(bell,iron,[d*1.48,4.94,0],[0,6.02,0],.126)
  cables.push(C(room,black,0,0,0,.042,1))
 }
 disk(bell,marine,0,2.97,-1.12,.816,.133);rim(bell,metal,0,2.97,-1.003,.861,.101);bolts(bell,0,2.97,-.96,.846)
 label(bell,0,4.43,-1.18,1.97,.436,'BELL   02','#f6b625','#132333')
 let lt=glow(bell,0,4.05,.15,2.72,1.42)
 return {valve,grip,bell,update(t,bx,by){
  bell.position.set(bx,by,0)
  cables.forEach((o,i)=>{let h=9.85-by-6.01;o.scale.y=h;o.position.set(bx,9.85-h/2,i?.465:-.465)})
  reef.visible=t>3.4&&t<8.9
  lt.material.opacity=.34+.15*Math.sin(8*t)
  valve.rotation.z=-1.08+.89*Math.sin(8.2*t)*ease(4,4.85,t)*(1-ease(6.48,6.96,t))
  fish.forEach((o,i)=>{o.position.set((t-5.96)*2.9+i*.5-4,4.6+Math.sin(i*5+t*2)*.37,-3.74-i*.32);o.rotation.y=.32*Math.sin(12*t+i)})
  bubbles.forEach((o,i)=>{let u=(i*.117+t*.72)%1;o.position.set(-1.1-.32*Math.sin(i+u*7),2.89+4*u,.33+.271*Math.sin(11*i));o.scale.setScalar(.25+.84*Math.sin(pi*u))})
 }}
}
export function trouble(room,cast){
 const r=random(235)
 const smokeMap=art(256,256,g=>{
 for(let j=0;j<86;j++){let x=128+r()*107-54,y=128+r()*107-54,d=23+r()*50,a=g.createRadialGradient(x,y,0,x,y,d);a.addColorStop(0,'#ffffff64');a.addColorStop(.5,'#e6e1df47');a.addColorStop(1,'#ffffff00');g.fillStyle=a;g.fillRect(x-d,y-d,d*2,d*2)}
 })
 const flameMap=art(256,512,g=>{
 let a=g.createLinearGradient(0,477,60,24);a.addColorStop(0,'#fffde1');a.addColorStop(.25,'#ffda28');a.addColorStop(.62,'#ff6600');a.addColorStop(1,'#fe170055')
 g.fillStyle=a;g.beginPath();g.moveTo(128,508);g.bezierCurveTo(-90,378,156,213,51,15);g.quadraticCurveTo(159,118,143,252);g.quadraticCurveTo(219,186,194,87);g.bezierCurveTo(297,207,222,480,128,508);g.fill()
 })
 const plumes=Array.from({length:92},(_,i)=>{
  let smoke=i%3===0
  const o=new T.Sprite(new T.SpriteMaterial({map:smoke?smokeMap:flameMap,color:smoke?0x423b42:0xffffff,transparent:true,depthWrite:false,fog:true,toneMapped:false}))
  cast.add(o);return {o,smoke,x:r(),u:r(),z:r()}
 })
 const alarm=G(room,8.43,3.9,-2.66)
 disk(alarm,black,0,0,0,.323,.269);const bulb=S(alarm,basic(0xff3613),0,0,.19,.245)
 const a=glow(alarm,0,0,.46,3.81,3.81,0xff2010)
 const light=new T.PointLight(0xff4705,0,12);room.add(light)
 const warn=new T.PointLight(0xff3a07,0,12);cast.add(warn)
 const jets=Array.from({length:79},(_,i)=>{let o=S(cast,i%2?0x7cddff:hot,0,0,0,.022,.092,.025);return o})
 return t=>{
  const fire=1-ease(2.97,3.86,t)+ease(27.17,27.9,t),p=.57+.42*Math.sin(16*t)
  a.material.opacity=fire*p;bulb.material.color.set(fire*p>.46?0xffad12:0x9d0e07)
  light.position.set(t<4?-8:10,2.38,1.24);light.intensity=fire*(19+13*p)
  warn.position.set(t<4?-9:t<33?8:-4,3.66,1.88);warn.intensity=fire*(3+11*p)
  for(const [i,{o,smoke,x,u,z}] of plumes.entries()){
   const f=(u+t*(smoke?.38:1.61))%1,h=smoke?3.5+f*11:.2+f*2.26
   let xx=t<4?-11+8*x:9.6+4.6*x
   if(t<4)xx=x<.77?-11.42+1.84*x:-4.11+x
   o.visible=fire>.005
   o.position.set(xx+Math.sin(t*6+i)*.21-(smoke?f*(t<4?4:8):0),h,-1.58+z*1.47)
   let s=fire*(smoke?4.7+f*5:1.31*(1-f*.59));o.scale.set(s,s*(smoke?1:2.3),1)
   o.material.rotation=(smoke?f*2:.27*Math.sin(t*9+i));o.material.opacity=(smoke?.72:.94)*(1-f**3)*fire
  }
  jets.forEach((o,i)=>{let d=i<36,u=(i*.071+t*(d?2.16:1.04))%1,k=d?ease(14.51,14.82,t)*(1-ease(15.68,16.16,t)):bump(t,52.12,1.61)
   o.visible=k>.01
   if(d)o.position.set(-9+(.27+.67*u)*Math.sin(i*73),4.1-3.96*u,.19+Math.cos(i*4.8)*(.23+u*.49))
   else o.position.set(22+(i%2?1:-1)*(3.21+u*3.44),-5.61+Math.sin(u*pi)*(1.91+i%5)*k,2.16+Math.cos(i*27))
   o.scale.setScalar(d?.021:.131);o.scale.y*=d?4:2.38;o.rotation.z=d?.13*Math.sin(i*7):u*pi
  })
 }
}
export function launch(room){
 const boat=G(room),paint=edgeLight(new T.MeshStandardMaterial({color:0xff5906,roughness:.315,metalness:.137}),.61)
 // Cylindrical pressure cell in its own buoyant orange shell
 B(boat,paint,0,-.21,-.28,10.48,1.31,4.03,.642)
 B(boat,paint,0,2.125,-1.38,9.84,4.72,2.32,1.08)
 B(boat,paint,0,4.47,-.15,9.79,.74,3.63,.342)
 for(let d of [-1,1]){
  S(boat,paint,d*4.65,1.91,-.42,1.63,2.72,2.065)
  B(boat,paint,d*2.91,2.26,.32,2.926,4.23,2.47,.43)
  B(boat,black,d*2.75,2.63,1.551,1.91,1.26,.092,.045)
  B(boat,0x173655,d*2.75,2.63,1.618,1.69,1.082,.089,.044)
  B(boat,0x699ab8,d*2.75,2.63,1.671,.55,1.04,.018).rotation.z=.27
  B(boat,ivory,d*3.46,4.32,.16,.345,.945,3.22,.132)
  C(boat,iron,d*3.87,5.18,-.077,.055,1.43)
  S(boat,red,d*3.87,5.93,-.077,.116)
  for(let j=0;j<3;j++)B(boat,black,d*(2.28+j*.46),1.36,1.61,.3,.068,.037)
 }
 B(boat,black,0,.341,1.688,10.69,.177,.189,.078)
 B(boat,paint,0,1.063,1.4,3.46,1.29,.43,.15)
 B(boat,paint,0,4.19,1.4,3.46,.6,.43,.15)
 disk(boat,blue,0,2.76,-.133,1.66,.092)
 rim(boat,iron,0,2.773,1.695,1.38,.245);rim(boat,metal,0,2.773,1.837,1.372,.137)
 rim(boat,black,0,2.773,1.918,1.206,.053)
 bolts(boat,0,2.773,1.968,1.397,24)
 label(boat,0,.983,1.65,2.43,.5,'RESCUE  02','#fff2c9','#1a2634')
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
 const foam=Array.from({length:33},(_,i)=>S(room,i%3?0x9adfef:hot,0,0,0,.69,.09,.34))
 return {boat,pose(t){
  const w=ease(50.38,52.66,t),q=Math.max(0,t-52.61),x=22+.78*q,y=-5.77*w+w*(.18*Math.sin(3*q)-.51*Math.exp(-q*2)*Math.sin(8*q))
  boat.position.set(x,y,0);boat.rotation.z=w*(.095*Math.sin(q*6)*Math.exp(-q)+.035*Math.sin(2.5*q))
  foam.forEach((o,i)=>{o.visible=t>52.23;o.position.set(x-6.4+i*.395,-5.77+.08*Math.sin(i+t*7),1.83+.42*Math.sin(i*5+3*t));o.scale.y=.084+.27*bump(t,52.43,1.24)})
 }}
}
import {edgeLight} from './studio/surfaces.js'
