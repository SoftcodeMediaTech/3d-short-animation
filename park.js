import {T,V,group,box,rod,cyl,ball,ring,mesh,art,pi,tau,random,basic,picture,shadow,ease} from './king/studio.js'
import {lightSet} from './src/finishes.js'
import {satin,lacquer,brass,finishLighting} from './studio/surfaces.js'
import {relief,sunDirection} from './studio/environment.js'
export const steel=new T.MeshStandardMaterial({color:0xc1d3e1,roughness:.28,metalness:.83,...relief('steel')})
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
 lightSet(room,'room');lightSet(cast,'stage')
 const pier=group(room),mid=group(room)
 const sky=mesh(room,new T.SphereGeometry(245,44,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;void main(){vec3 n=normalize(v);float t=smoothstep(-.07,.55,n.y); vec3 c=mix(vec3(1.,.89,.68),vec3(.12,.53,.96),pow(t,.45)); c+=vec3(.7,.41,.16)*pow(max(0.,dot(n,normalize(vec3(-.5,.28,-1.)))),16.);gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}))
 sky.renderOrder=-200
 room.fog=new T.FogExp2(0xb2def1,.009);cast.fog=new T.FogExp2(0xb8def0,.005)
 const floor=new T.MeshStandardMaterial({color:0xcdab81,roughness:.91,...relief('stone',23,23)})
 box(pier,floor,0,-.24,0,134,.44,108)
 box(pier,0x3198ac,0,-.85,0,390,.3,360)
 for(let j=0;j<58;j++){
  let a=tau*j/58,r=108+rnd()*40
  const m=mesh(mid,new T.IcosahedronGeometry(1,1),[0x478293,0x4e8796,0x467576][j%3],Math.sin(a)*r,-2,Math.cos(a)*r)
  m.scale.set(20+rnd()*26,8+rnd()*28,23)
 }
 for(let j=0;j<46;j++){
  let x=-115+5*j,h=4+13*rnd()
  box(mid,[0xd8b089,0xb2bfc1,0xd8c9ac][j%3],x,h/2,-70,4.9,h,7)
  for(let i=2;i<h;i+=1.6)box(mid,0x4a7387,x,i,-66.45,4,.64,.12)
 }
 const wheel=group(mid,-27,16,-25)
 for(let z of [-1,1]){
  for(let r of [3,11.8,12.7,13.2])ring(wheel,r<12?cream:red,0,0,z,r,.13).rotation.x=0
  for(let j=0;j<20;j++){
   let a=j*tau/20,x=13*Math.sin(a),y=13*Math.cos(a)
   rod(wheel,cream,V(0,0,z),V(x,y,z),.062)
   if(z===1){box(wheel,[red,teal,yellow][j%3],x,y-1,0,1.95,1.15,2.2,.15);box(wheel,navy,x,y-.14,0,1.78,.78,2);box(wheel,cream,x,y+.34,0,2.08,.17,2.32)}
  }
  for(let d of [-1,1])rod(wheel,teal,V(0,0,z*1.7),V(d*6,-16,z*3),.47)
 }
 cyl(wheel,yellow,0,0,0,2,5).rotation.x=pi/2
 for(let i=0;i<14;i++){
  let x=-48+7*i,z=-18-3*(i%2),c=[red,teal,yellow,0xcb3158][i%4]
  box(mid,cream,x,1.8,z,6.85,3.6,5);box(mid,navy,x,1.65,z+2.53,5.6,2.3,.15)
  box(mid,c,x,1,z+2.87,6,.8,.83)
  for(let j=0;j<11;j++) box(mid,j%2?cream:c,x+(j-5)*.62,3.45,z+2.9,.63,.16,2.55).rotation.x=.36
  for(let j=-3;j<=3;j++)ball(mid,light,x+j*.9,2.96,z+4.1,.085)
  const tent=group(mid,x,3.6,z)
  for(let j=0;j<12;j++)mesh(tent,new T.CylinderGeometry(.15,4,2.9,1,1,true,j*pi/6,pi/6),j%2?cream:c,0,1.4,0)
  cyl(tent,steel,0,3.35,0,.036,1.27)
  box(tent,c,.51,3.7,0,1.05,.47,.04)
 }
 for(let i=0;i<52;i++){
  const x=i<38?-57+i*3.25:38+Math.sin(i)*5,z=i<38?-11-rnd()*3:2+(i-38)*2.9
  const tr=group(mid,x,0,z),h=3+rnd()*4
  cyl(tr,0x824d2b,0,h*.47,0,.13,h,.28,8)
  for(let j=0;j<8;j++){
   let a=j*tau/8+i,k=j%2
   const leaf=mesh(tr,new T.IcosahedronGeometry(1,1),[0x327858,0x488544,0x7f9f39][j%3],1.1*Math.sin(a),h+k*.67,1.1*Math.cos(a))
   leaf.scale.set(.56,.2,1.51);leaf.rotation.set(k?-.44:.27,a,0,'YXZ')
  }
  shadow(tr,0,0,4,3)
 }
 for(let i=0;i<5;i++){
  const y=33+rnd()*9,x=-56+24*i
  for(let j=0;j<5;j++)ball(mid,basic(0xfef6ed),x+j*3,y+rnd()*1.6,-82,6,1.7+rnd()*2,4)
 }
 // Long approach and exit, second hill and cross bracing behind the midway
 for(let j=0;j<70;j++){
  let x=-70+j*2,y=7+14*(.5+.5*Math.sin(.088*x-1.2))
  const next=7+14*(.5+.5*Math.sin(.088*(x+2)-1.2))
  for(let d of [-1,1])rod(mid,teal,V(x,y,-36+d),V(x+2,next,-36+d),.17)
  box(mid,cream,x,y-.2,-36,.24,.19,2.7)
  if(j%3===0){cyl(mid,0x45576a,x,y/2,-36,.23,y);rod(mid,0x45576a,V(x,y-.3,-36),V(x+4,0,-36),.14)}
 }
 // Bend along the park shuttle route.
 for(let i=-24;i<=24;i++){
  let a=i*.048,seg=group(pier,18,0,14);seg.rotation.y=a
  box(seg,0x394757,10,.006,0,6.9,.048,.72)
  for(let d of [-1,1])box(seg,cream,10+d*3.17,.034,0,.1,.015,.72)
  if(i%3)box(seg,0xffb431,10,.038,0,.09,.02,.53)
  if(i%6===0){cyl(seg,navy,14,2.3,0,.07,4.6);ball(seg,light,14,4.62,0,.27)}
 }
 // Avoid depth seams at road joints.
 batch(pier);batch(mid)
 finishLighting(room,cast,true)
 cast.getObjectByName('shadow floor').visible=false
 for(let s of [room,cast]){
  const sun=s.getObjectByName('Sunlight'),span=s===room?53:23
  sun.target.position.set(0,10,0);sun.position.copy(sun.target.position).addScaledVector(sunDirection,90)
  Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:.2,far:182})
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.021;sun.shadow.mapSize.set(2048,2048)
 }
 sky.castShadow=false;sky.receiveShadow=false
}
