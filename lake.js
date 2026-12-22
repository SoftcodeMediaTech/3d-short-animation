import {T,V,box,ball,cyl,ring,group,pi,tau,flat,rod,art,random,ease,basic,mesh,shadow,stroke} from './king/studio.js'
import {brass,lacquer} from './studio/surfaces.js'
let rnd
export const navy=0x132739,light=basic(0xffefb0),amber=0xf39832
export function hoop(p,c,x,y,z,r,s){let m=ring(p,c,x,y,z,r,s);m.rotation.x=0;return m}
export function glow(p,x,y,z,r,color,alpha=.55){
 const m=new T.SpriteMaterial({map:halo,color,transparent:true,opacity:alpha,blending:T.AdditiveBlending,depthWrite:false})
 const s=new T.Sprite(m);p.add(s);s.position.set(x,y,z);s.scale.set(r,r,1);return s
}
const halo=art(128,128,g=>{let a=g.createRadialGradient(64,64,1,64,64,64);a.addColorStop(0,'white');a.addColorStop(.24,'#ffffff79');a.addColorStop(1,'#ffffff00');g.fillStyle=a;g.fillRect(0,0,128,128)})
function patina(sand){
 const map=art(1024,1024,g=>{
  g.fillStyle=sand?'#98a496':'#304252';g.fillRect(0,0,1024,1024)
  for(let i=0;i<42000;i++){
   const x=rnd()*1024,y=rnd()*1024,a=1+Math.pow(rnd(),8)*34
   g.fillStyle=sand?(i%2?'#c4fbdf22':'#092c4a18'):['#10172822','#ffac6422','#9b432b33','#72e8d622'][i%4]
   g.fillRect(x,y,sand?a:.22*a,sand?.15*a:a)
  }
  if(!sand)for(let j=0;j<4;j++){
   let y=j*256;g.fillStyle='#0f1b28';g.fillRect(0,y,1024,8);g.fillStyle='#84a99c';g.fillRect(0,y+8,1024,3)
   for(let x=30;x<1024;x+=64){
    g.fillStyle='#131b28';g.beginPath();g.arc(x,y+28,8,0,tau);g.fill();g.fillStyle='#aa8b68';g.beginPath();g.arc(x-2,y+25,5,0,tau);g.fill()
   }
  }
 });map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(sand?8:4,sand?8:1)
 return new T.MeshStandardMaterial({map,roughness:.88,bumpMap:map,bumpScale:.035})
}
export function wreck(room,cast){
 rnd=random(151);const names=[]
 const floor=flat(room,patina(true),0,0,0,110,110);floor.rotation.x=-pi/2;floor.receiveShadow=true
 const ship=group(room,0,0,-7.5)
 const iron=patina(false),rust=0x954539
 box(ship,iron,0,3.42,-5,31,8.4,10,1.15)
 for(let y of [.45,3.62,6.94,7.48])box(ship,y===6.94?rust:0x304251,0,y,0,29,.22,.25,.06)
 for(let x=-13;x<=13;x+=2){
  box(ship,0x273849,x,5.22,.01,.15,3,.13)
  ball(ship,0x0a1421,x+1,5.39,.04,.57,.57,.07)
  hoop(ship,brass,x+1,5.39,.1,.59,.092)
  cyl(ship,0x394d57,x,8.1,-1,.047,1.45)
  for(let i=0;i<6;i++)ball(ship,0x315343,x+.85+rnd()*.38,4.79-rnd()*.3,.15,.05,.05+rnd()*.25,.08)
 }
 for(let h of [8.22,8.74])box(ship,0x746354,0,h,-1,26,.08,.1)
 for(let j=0;j<2;j++){
  const y=8.9+j*2.64
  box(ship,0xb2aa86,0,y,-5,19-4*j,2.64,6,.22)
  box(ship,rust,0,y+1.27,-5,20-4*j,.24,6.5)
  for(let x=-8+2*j;x<=8-2*j;x+=1.6)box(ship,navy,x,y,-1.98,1.21,1.37,.13,.06)
 }
 for(let x of [-4,4]){
  let f=group(ship,x,12.7,-5);f.rotation.z=.13
  cyl(f,rust,0,2.1,0,1.08,4.3,1.33);cyl(f,navy,0,4,0,1.13,1.34)
  for(let h of [2,3.3,4.6])ring(f,brass,0,h,0,h==2?1.21:1.14,.061)
 }
 for(let d of [-1,1]){
  let m=group(ship,11*d,7.6,-3);m.rotation.z=d*.17
  cyl(m,0x6e5041,0,5,0,.1,10,.22)
  box(m,0x6e5041,0,7.5,0,5,.17,.19)
  stroke(m,0x302e34,.041,[0,9,0],[-3*d,3,0],[-8*d,0,0])
 }
 for(let k of [-1,1]){
  const a=group(ship,k*6,2.2,.14)
  box(a,0x996b39,0,0,0,6.24,1.63,.2,.1)
  box(a,0x142333,0,0,.105,6.06,1.48,.1,.06)
  const label=art(1536,384,g=>{
   g.fillStyle='#122332';g.fillRect(0,0,1536,384)
   g.lineWidth=6;g.strokeStyle='#cb914a';g.strokeRect(22,22,1492,340)
   g.fillStyle='#ffe39b';g.font='bold 196px "DejaVu Serif"';g.textAlign='center';g.textBaseline='middle';g.fillText('UNSINKABLE',768,202,1420)
   if(k===1){
    const fade=g.createLinearGradient(0,0,1536,0)
    fade.addColorStop(0,'#09152100');fade.addColorStop(.282,'#09152100');fade.addColorStop(.315,'#0b1926');fade.addColorStop(1,'#0b1926')
    g.fillStyle=fade;g.fillRect(0,0,1536,384)
   }
   for(let j=0;j<9400;j++){g.fillStyle=j%2?'#52291150':'#ebd8b731';g.fillRect(rnd()*1536,rnd()*384,rnd()*8,rnd()*6)}
  })
  const mat=basic(0xffffff,{map:label})
  flat(a,mat,0,0,.162,6,1.45)
  names.push({mat,k})
  for(let x of [-2.95,2.95])for(let y of [-.67,.67])ball(a,brass,x,y,.17,.052)
 }
 const anchor=group(ship,0,2.9,.33);anchor.rotation.z=-.26
 hoop(anchor,brass,0,1.39,0,.36,.09);cyl(anchor,0x695547,0,0,0,.115,2.44)
 box(anchor,brass,0,.75,0,1.74,.19,.19)
 stroke(anchor,0x64524a,.15,[-1.25,-.41,0],[-.86,-1,0],[0,-1.27,0],[.86,-1,0],[1.25,-.41,0])
 for(let j=0;j<18;j++)hoop(ship,0x60554a,Math.sin(j*.28)*.24,4.7+j*.41,.58,.25,.062).rotation.y=j%2?1.3:.1
 for(let i=0;i<145;i++){
  let x=rnd()*54-27,z=rnd()*31-10
  if(Math.abs(x)<10&&z>-6&&z<7)continue
  let h=.09+rnd()**3*.91
  const r=mesh(room,new T.DodecahedronGeometry(h,0),[0x485567,0x62827c,0x766453][i%3],x,.1,z)
  r.scale.set(1.3,.5+rnd(),1)
  if(i%4===1)for(let j=-2;j<=2;j++)stroke(room,j%2?0x286e58:0x50a477,.055,[x,0,z],[x+j*.14,Math.abs(x)<10?.38:1,z],[x+j*.3+.16,(1.23+rnd())*(Math.abs(x)<10?.36:1),z])
 }
 // Submerged light shafts and drifting particles
 const sky=mesh(room,new T.SphereGeometry(112,32,24),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 v;void main(){float y=normalize(v).y;gl_FragColor=vec4(mix(vec3(.018,.17,.29),vec3(.23,.85,.88),smoothstep(-.25,.82,y)),1.);}' }))
 const rays=art(128,512,g=>{let a=g.createLinearGradient(0,0,128,0);a.addColorStop(0,'#ffffff00');a.addColorStop(.45,'#ffffffea');a.addColorStop(1,'#ffffff00');g.fillStyle=a;g.fillRect(0,0,128,512)})
 for(let i=0;i<18;i++)flat(room,basic(0x7fffea,{transparent:true,map:rays,opacity:.045+.075*rnd(),depthWrite:false,blending:T.AdditiveBlending}),rnd()*55-30,17,-3-rnd()*21,1+5*rnd(),70).rotation.z=-.37
 const pts=new T.BufferGeometry(),ps=[]
 for(let i=0;i<2700;i++)ps.push(50*rnd()-25,31*rnd()-2,rnd()*23-8)
 pts.setAttribute('position',new T.Float32BufferAttribute(ps,3))
 const snow=new T.Points(pts,new T.PointsMaterial({map:halo,size:.071,opacity:.67,color:0xa1f9ff,transparent:true,depthWrite:false}));cast.add(snow)
 const fishes=[]
 for(let i=0;i<18;i++){
  const f=group(room);let color=i%3?0x1d6075:0xe28d35
  ball(f,color,0,0,0,.34,.133,.081)
  mesh(f,new T.ConeGeometry(.126,.22,3),color,-.37,0,0).rotation.z=-pi/2
  ball(f,light,.19,.033,.064,.026);fishes.push(f)
 }
 return t=>{
  snow.position.set(.4*Math.sin(t*.4),t*.056,0)
  fishes.forEach((o,i)=>{o.position.set((i*1.6+1.74*t)%36-18,9+i%7+.32*Math.sin(3*t+i),-3-i%4);o.rotation.y=.29*Math.sin(10*t+i)})
  for(let {mat,k} of names)mat.color.setScalar(1.34*(k==1?ease(22.33,23.38,t):ease(63.57,64.21,t)))
 }
}
