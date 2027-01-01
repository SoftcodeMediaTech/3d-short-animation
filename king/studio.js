import {T,V,mesh,group,box,cyl,rod,ball,ring,pi,tau,ink,art,random,basic,line} from '../src/art.js'
export * from '../src/art.js'
export const clip=x=>Math.min(1,Math.max(0,x)),mix=(a,b,q)=>a+(b-a)*q
export function ease(a,b,t){let u=clip((t-a)/(b-a));return u*u*(3-2*u)}
export const bump=(t,a,d=.3)=>t<a||t>=a+d?0:Math.sin(pi*(t-a)/d)
export const gold=new T.MeshStandardMaterial({color:0xffb535,metalness:.22,roughness:.3})
export const glint=0xffde85,cream=0xffefd1,red=0xc71e42,navy=0x1b1736
export const fabric=new Map()
export function felt(c){
 if(!fabric.has(c)){
  let rand=random(79)
  const map=art(144,144,g=>{
   for(let y=0;y<144;y++)for(let x=0;x<144;x++){
    const v=206+34*rand()+12*((x+y)%2)
    g.fillStyle='rgb('+v+','+v+','+v+')';g.fillRect(x,y,1,1)
   }
  })
  map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(3,2)
  fabric.set(c,new T.MeshStandardMaterial({map,color:c,roughness:.91}))
 }
 return fabric.get(c)
}
export function flat(p,m,x,y,z,w,h){
 return mesh(p,new T.PlaneGeometry(w,h),m,x,y,z)
}
export function stroke(p,c,r,...pts){
 return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>V(...q))),Math.max(10,pts.length*4),r,8,false),c)
}
const shade=new T.MeshBasicMaterial({map:art(128,128,g=>{
 let a=g.createRadialGradient(64,64,0,64,64,64)
 a.addColorStop(0,'#150618cb');a.addColorStop(.5,'#170b254f');a.addColorStop(1,'#100b2700')
 g.fillStyle=a;g.fillRect(0,0,128,128)
}),transparent:true,depthWrite:false})
export function shadow(p,x,z,w,h){let o=flat(p,shade,x,.023,z,w,h);o.rotation.x=-pi/2;return o}
export function dot(g,x,y,w,h,col,a=0){g.fillStyle=col;g.beginPath();g.ellipse(x,y,w,h,a,0,tau);g.fill()}
export function path(g,col,n,...pts){
 g.lineWidth=n;g.strokeStyle=col;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(...pts[0])
 for(const q of pts.slice(1)){if(q.length===2)g.lineTo(...q);else if(q.length===4)g.quadraticCurveTo(...q);else g.bezierCurveTo(...q)}
 g.stroke()
}
export function diamond(p,x,y,z,w,c=gold){
 let j=box(p,c,x,y,z,w,w,.034,.01);j.rotation.z=pi/4;return j
}
export function picture(w,h,draw,lit=true){
 const map=art(w,h,draw);map.anisotropy=4
 return lit?new T.MeshStandardMaterial({map,roughness:.9}):basic(0xffffff,{map})
}
export function palace(scene){
 // Glazed windows, gold tracery, wood panels and damask carpet.
 const windows=picture(384,896,(g,w,h)=>{
  const a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'#2a83b7');a.addColorStop(.64,'#afecff');a.addColorStop(1,'#fff6b6')
  g.fillStyle=a;g.fillRect(0,0,w,h)
  for(let i=-12;i<14;i++)for(let d of [-1,1])path(g,'#fff4cb8c',5,[0,i*128],[w,i*128+d*512])
  for(let x of [12,126,258,372])path(g,'#375475',15,[x,0],[x,h])
  for(let y of [12,312,746,884])path(g,'#435978',18,[0,y],[w,y])
  for(let i=0;i<3;i++)path(g,'#46748c',14,[i*128,230],[i*128,144,i*128+64,96],[i*128+124,144,i*128+124,230])
 },false)
 const tiles=picture(768,768,(g,w)=>{
  const r=random(317)
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   g.save();g.translate(192*i,192*j)
   g.fillStyle=(i+j)%2?'#63748d':'#c5bbac';g.fillRect(0,0,192,192)
   g.strokeStyle='#f6daaa77';g.lineWidth=3;g.strokeRect(4,4,184,184)
   for(let l=0;l<48;l++)path(g,'#ffe6bd19',1,[r()*180,0],[r()*180,90,r()*180,190])
   g.restore()
  }
 })
 tiles.map.wrapT=tiles.map.wrapS=T.RepeatWrapping;tiles.map.repeat.set(5,5)
 flat(scene,tiles,0,0,3,25,25).rotation.x=-pi/2
 const rug=picture(512,1024,(g,w,h)=>{
  g.fillStyle='#9f1f3d';g.fillRect(0,0,w,h)
  for(let d of [0,1]){
   for(let i of [10,19,46,56])path(g,'#ecab56',i===19?6:2,[d?w-i:i,0],[d?w-i:i,h])
   for(let i=0;i<32;i++){dot(g,d?479:33,i*32+14,6,9,'#ffcc77',.7)}
  }
  for(let j=-1;j<=5;j++)for(let i=-1;i<3;i++){
   const x=128+i*256,y=j*256
   path(g,'#d3595035',9,[x-116,y],[x,y+116],[x+116,y],[x,y-116],[x-116,y])
  }
 })
 rug.map.wrapT=T.RepeatWrapping;rug.map.repeat.y=3
 flat(scene,rug,0,.011,4,3.7,21).rotation.x=-pi/2
 box(scene,0x284767,0,4,-4.2,23,10,.3)
 for(let i=-4;i<=4;i++){
  const x=i*2.5
  flat(scene,windows,x,3.95,-4,1.9,5.52)
  for(const d of [-1,1]){
   box(scene,0x433e65,x+1.05*d,3.3,-3.94,.23,6.6,.33)
   box(scene,gold,x+.98*d,3.25,-3.72,.052,6.5,.06)
   for(const y of [.24,1.17,5.06])box(scene,gold,x+1.05*d,y,-3.79,.4,.14,.43,.032)
  }
  const fold=group(scene,x,0,-3.5)
  for(let j=-2;j<=2;j++){
   const y=5.35-.2*Math.cos(j*.8)
   ball(fold,j%2?0x7f183e:0xb92146,j*.51,y,0,.74,.72,.35)
  }
  stroke(fold,gold,.034,[-1.22,4.96,.34],[0,4.35,.36],[1.22,4.96,.34])
  for(let d of [-1,1]){
   for(let j=0;j<3;j++){
    const dx=1.07-j*.137
    stroke(fold,j===1?0x891538:0xcd2546,.144,[d*dx,.5,.02],[d*1.09,2,.1],[d*(dx-.2),4.44,.11],[d*.42,5,.095])
   }
   cyl(fold,gold,1.09*d,2,.09,.2,.18)
  }
  box(scene,0x44213b,x,.6,-3.35,2.52,1.25,.18)
  box(scene,0x673443,x,.6,-3.23,2.17,.89,.09,.04)
  for(let y of [.12,1.15,1.26])box(scene,gold,x,y,-3.16,2.5,.044,.12)
  diamond(scene,x,.61,-3.14,.28)
 }
 for(let d of [-1,1])for(let i=0;i<5;i++){
  const x=d*4.2,z=-2.9+2.65*i
  cyl(scene,0xffd397,x,3.3,z,.328,6.6,.4,12)
  for(let y of [.14,.36,.67,4.29,4.61,5.06])cyl(scene,y===.36?navy:gold,x,y,z,.49,.157)
  box(scene,navy,x,.18,z,.98,.36,.98,.09)
 }
 // Tufted throne.
 const throne=group(scene,0,0,-1.94)
 for(const [c,w,z] of [[0x5b2b36,2.47,-.2],[gold,2.36,-.11],[0x931536,2.12,0]]){
  box(throne,c,0,1.69,z,w,3.18,.2,.095)
  ball(throne,c,0,3.1,z,w/2,1,.132)
 }
 for(let y=0;y<7;y++)for(let i=-1;i<=1;i++)ball(throne,gold,.56*i+(y%2?.19:-.06),.95+.38*y,.15,.046)
 for(let d of [-1,1]){
  cyl(throne,gold,d*1.09,1.79,.16,.081,3.58)
  ball(throne,gold,d*1.09,3.65,.16,.155)
  box(throne,gold,d*.976,1,.6,.19,.26,1.03,.073)
  cyl(throne,gold,d*.98,.54,1,.09,1)
 }
 box(throne,felt(0xab153a),0,.63,.56,1.94,.37,1.24,.15)
 for(let i=-2;i<=2;i++){let y=4.08-.083*i*i;diamond(throne,.34*i,y,.12,.36);diamond(throne,.34*i,y,.16,.187,0x187080)}
 shadow(scene,0,-1.37,3.8,2.2)
 return throne
}
