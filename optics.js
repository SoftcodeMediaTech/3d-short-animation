import {T,art,flat,group,box,ball,mesh,cyl,basic,pi,tau,ring,clip,rod,V} from './king/studio.js'
export const ink=0x10263e,steel=0x35546d,ivory=0xfff2ca,cyan=0x42f7ff
export const hoop=(g,c,x,y,z,r,t)=>{let m=ring(g,c,x,y,z,r,t);m.rotation.x=0;return m}
export function disc(g,c,x,y,z,r,d){let m=cyl(g,c,x,y,z,r,d);m.rotation.x=pi/2;return m}
export function label(g,x,y,z,w,h,str,col='#fff7d9',bg=null){
 const map=art(512,160,(c,W,H)=>{
  if(bg){c.fillStyle=bg;c.fillRect(0,0,W,H)}
  c.fillStyle=col;c.font='900 125px "DejaVu Sans"';c.textAlign='center';c.textBaseline='middle';c.fillText(str,256,85,490)
 })
 return flat(g,basic(0xffffff,{map,transparent:true,depthWrite:false}),x,y,z,w,h)
}
const halo=art(128,128,c=>{let a=c.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'#ffffff');a.addColorStop(.29,'#ffffff52');a.addColorStop(1,'#ffffff00');c.fillStyle=a;c.fillRect(0,0,128,128)})
export function glow(g,x,y,z,r,color){
 const s=new T.Sprite(new T.SpriteMaterial({map:halo,color,opacity:.62,depthWrite:false,blending:T.AdditiveBlending}))
 g.add(s);s.position.set(x,y,z);s.scale.set(r,r,1);return s
}
export function arrow(g,color,scale=1){
 const a=group(g),b=group(a)
 for(let j=0;j<2;j++){
  const c=basic(j?color:0x0b2137),d=j?0:.035
  box(b,c,0,.34,.05*j,.144+2*d,.68+d,.043,.017)
  mesh(b,new T.ConeGeometry(.21+d,.37+2*d,3),c,0,.78,.05*j).rotation.y=pi/2
 }
 b.scale.setScalar(scale);return a
}
export function bubbles(g,n){
 const map=art(100,100,c=>{
  let a=c.createRadialGradient(49,46,12,50,50,47);a.addColorStop(0,'#7fdfff12');a.addColorStop(.76,'#60fff759');a.addColorStop(1,'#ffffffdf')
  c.fillStyle=a;c.beginPath();c.arc(50,50,46,0,tau);c.fill()
  c.lineCap='round';c.beginPath();c.arc(50,50,34,3.7,4.45);c.strokeStyle='#fff';c.lineWidth=9;c.stroke()
 })
 const batch=new T.InstancedMesh(new T.PlaneGeometry(1,1),basic(0xffffff,{map,transparent:true,depthWrite:false}),n)
 g.add(batch);batch.frustumCulled=false
 const m=new T.Matrix4()
 return fn=>{let i=0;for(let j=0;j<n;j++){let [x,y,z,r]=fn(j);if(r>.001)batch.setMatrixAt(i++,m.makeScale(r,r,1).setPosition(x,y,z))}
 batch.count=i;batch.instanceMatrix.needsUpdate=true}
}
