import {outdoors,lighting,enamel,lumber} from './outdoors.js'
import {T,V,group,box,rod,cyl,ball,ring,mesh,art,pi,tau,random,basic,picture,shadow,ease} from './king/studio.js'
import {lightSet} from './src/finishes.js'
import {satin,lacquer,brass,finishLighting} from './studio/surfaces.js'
import {relief,sunDirection} from './studio/environment.js'
export const steel=enamel(0xd7dee5,.205,.89)
export const red=lacquer(0xf13d25),teal=lacquer(0x006b80),cream=lacquer(0xffeab4),navy=lacquer(0x14273f),light=basic(0xffedac),yellow=lacquer(0xffa10c)
export function badge(p,s,x,y,z,w,h,bg='#11283c',fg='#fff0b7'){
 const tex=picture(512,128,g=>{
  g.fillStyle=bg;g.fillRect(0,0,512,128);g.strokeStyle=fg;g.lineWidth=4;g.strokeRect(7,7,498,114)
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font='bold 83px DejaVu Sans';g.fillText(s,256,68,466)
 },false)
 return mesh(p,new T.PlaneGeometry(w,h),tex,x,y,z)
}

export function batch(p){
 p.updateWorldMatrix(true,true)
 const bags=new Map(),inv=p.matrixWorld.clone().invert()
 p.traverse(o=>{
  if(o.isMesh&&!o.material.transparent&&!o.children.length){
   let k=o.geometry.uuid+o.material.uuid
   if(!bags.has(k))bags.set(k,[])
   bags.get(k).push(o)
  }
 })
 for(const bag of bags.values())if(bag.length>=3){
  let inst=new T.InstancedMesh(bag[0].geometry,bag[0].material,bag.length)
  bag.forEach((o,i)=>{inst.setMatrixAt(i,o.matrixWorld.clone().premultiply(inv));o.removeFromParent()})
  p.add(inst)
 }
}
export function world(room,cast){
 const rnd=random(279)
 const wood=lumber()
 lightSet(room,'room');lightSet(cast,'stage')
 const pier=group(room),mid=group(room)
 room.fog=new T.FogExp2(0xc3dbed,.0095);cast.fog=new T.FogExp2(0xd8e1e4,.0037)
 outdoors(pier,mid)
 const wheel=group(mid,-36.05,16,-25)
 for(let z of [-1,1]){
  for(let r of [3,11.8,12.7,13.2])ring(wheel,r<12?cream:red,0,0,z,r,.13).rotation.x=0
  for(let j=0;j<20;j++){
   let a=j*tau/20,x=13*Math.sin(a),y=13*Math.cos(a)
   rod(wheel,cream,V(0,0,z),V(x,y,z),.062)
   rod(wheel,steel,V(2.85*Math.sin(a+.295),2.85*Math.cos(a+.295),z),V(x,y,z),.033)
   if(z===1){
    rod(wheel,steel,V(x,y,1.14),V(x,y,-1.14),.113)
    for(let k of [-1,0,1])box(wheel,steel,x+k*.828,y-.137,1.027,.043,.912,.054)
    box(wheel,[red,teal,yellow][j%3],x,y-1,0,1.95,1.15,2.2,.15);box(wheel,navy,x,y-.14,0,1.78,.78,2);box(wheel,cream,x,y+.34,0,2.08,.17,2.32)}
  }
  for(let d of [-1,1])rod(wheel,teal,V(0,0,z*1.7),V(d*6,-16,z*3),.47)
 }
 cyl(wheel,steel,0,0,0,1.88,5).rotation.x=pi/2
 cyl(wheel,red,0,0,2.53,1.62,.154).rotation.x=pi/2
 cyl(wheel,cream,0,0,2.65,.766,.163).rotation.x=pi/2
 for(let k=0;k<12;k++)ball(wheel,light,1.282*Math.sin(k*pi/6),1.282*Math.cos(k*pi/6),2.651,.095)

 for(let i=0;i<14;i++){
  let x=-48+7*i,z=-18-3*(i%2),c=[red,teal,yellow,0xcb3158][i%4]
  box(mid,wood,x,1.8,z,6.85,3.6,5);box(mid,navy,x,1.65,z+2.53,5.6,2.3,.15)
  box(mid,c,x,1,z+2.87,6,.8,.83)
  box(mid,wood,x,1.47,z+2.98,6.22,.13,1.07)
  for(let j=-3;j<=3;j++){
   box(mid,wood,x+j*.92,1.8,z+2.667,.076,3.58,.085)
   if(j!==3)for(let h=0;h<3;h++)cyl(mid,[cream,teal,red][h],x+j*.92+.21+h*.21,1.7,z+2.87,.078,.324)
  }
  for(let j=0;j<11;j++) box(mid,j%2?cream:c,x+(j-5)*.62,3.45,z+2.9,.63,.16,2.55).rotation.x=.36
  for(let j=-3;j<=3;j++)ball(mid,light,x+j*.9,2.96,z+4.1,.085)
  const tent=group(mid,x,3.6,z)
  for(let j=0;j<12;j++)mesh(tent,new T.CylinderGeometry(.15,4,2.9,1,1,true,j*pi/6,pi/6),j%2?cream:c,0,1.4,0)
  cyl(tent,steel,0,3.35,0,.036,1.27)
  box(tent,c,.51,3.7,0,1.05,.47,.04)
 }
 // Fencing leaves the maintenance lane open at the operator position.
 for(let d of [-1,1]){
  for(let x=-42;x<=42;x+=2){
   if(d>0&&x>=-22&&x<=-18)continue
   const z=4.42*d
   cyl(mid,steel,x,.734,z,.049,1.49)
   for(let h of [.22,1.34])rod(mid,steel,V(x,h,z),V(x+2,h,z),.041)
   for(let k=1;k<9;k++)cyl(mid,0x293841,x+k*.22,.78,z,.016,1.14,.016,6)
  }
 }
 // Long approach and exit, second hill and cross bracing behind the midway
 for(let j=0;j<70;j++){
  let x=-70+j*2,y=7+14*(.5+.5*Math.sin(.088*x-1.2))
  const next=7+14*(.5+.5*Math.sin(.088*(x+2)-1.2))
  for(let d of [-1,1])rod(mid,teal,V(x,y,-36+d),V(x+2,next,-36+d),.17)
  box(mid,cream,x,y-.2,-36,.24,.19,2.7)
  if(j%3===0){cyl(mid,0x45576a,x,y/2,-36,.23,y);rod(mid,0x45576a,V(x,y-.3,-36),V(x+4,0,-36),.14)}
 }
 batch(pier);batch(mid)
 finishLighting(room,cast,true)
 lighting(room,cast)
 const receiver=cast.getObjectByName('shadow floor')
 receiver.scale.set(6,6,1);receiver.position.y=.042
 receiver.material.opacity=.43
 receiver.material.color.set(0x182029)
 for(let s of [room,cast]){
  const sun=s.getObjectByName('Sunlight'),span=s===room?54:39
  sun.intensity*=s===room?1.22:1.07
  sun.target.position.set(0,10,0);sun.position.copy(sun.target.position).addScaledVector(sunDirection,90)
  Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:.2,far:182})
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.021;sun.shadow.mapSize.set(2048,2048)
 }

}
