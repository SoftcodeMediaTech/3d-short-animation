import {finish} from './lereng.js'
import {T,V,box,mesh,group,ball,cyl,rod,pi,tau,random,ease,art,basic} from './king/studio.js'
import {S,C,pack,painted,M} from './bahan.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Distant infantry use a shared silhouette, sash and wrapped headwear.
// Each soldier is articulated at the hips, with a separate shield and spear.
function geometry(make){
 const parts=[],parent=new T.Group()
 make(parent);parent.updateMatrixWorld(true)
 parent.traverse(o=>{
  if(!o.isMesh)return
  const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
  g.applyMatrix4(o.matrixWorld)
  const c=o.material.color,attr=new T.BufferAttribute(new Float32Array(3*g.attributes.position.count),3)
  for(let i=0;i<attr.count;i++)attr.setXYZ(i,c.r,c.g,c.b)
  g.setAttribute('color',attr);parts.push(g)
 })
 return mergeGeometries(parts)
}
function soldiers(root,men,coat,hat){
 const mat=M(0xffffff,{vertexColors:true})
 const ink=0x281c27
 const batch=(geo,n)=>{
  const o=new T.InstancedMesh(geo,mat,n)
  o.frustumCulled=false;o.castShadow=true;o.receiveShadow=true;root.add(o)
  return o
 }
 const upper=batch(geometry(p=>{
  cyl(p,coat,0,.77,0,.224,.564,.29,9)
  cyl(p,0x69372a,0,.718,0,.275,.084,.28,9)
  cyl(p,0xfff3d7,0,1.04,0,.18,.065,.2,8)
  const o=mesh(p,new T.SphereGeometry(.298,10,7),0xfff7ed,0,1.329,0)
  o.scale.y=.98
  cyl(p,hat,0,1.587,0,.17,.206,.33,10)
  for(let d of [-1,1]){
   cyl(p,0xf6ddae,0,1.489+d*.042,0,.346,.099,.345,10).rotation.z=d*.12
   rod(p,ink,V(.18*d,.973,0),V(.38*d,.821,-.13),.039)
   box(p,ink,d*.104,1.337,-.282,.075,.047,.027)
  }
  cyl(p,0xe1ac55,-.339,.78,-.133,.294,.066,.294,10).rotation.x=1.22
  cyl(p,coat,-.339,.791,-.094,.25,.052,.25,10).rotation.x=1.22
  cyl(p,0xc79349,-.339,.799,-.055,.068,.052,.068,8).rotation.x=1.22
 }),men.length)
 const legs=batch(geometry(p=>{cyl(p,ink,0,-.239,0,.037,.477,.032,6);box(p,ink,0,-.464,-.056,.086,.082,.176)}),men.length*2)
 const pikes=batch(geometry(p=>{
  cyl(p,0x724527,0,.301,0,.019,2.22,.019,5)
  cyl(p,0xe1ceab,0,1.531,0,.003,.268,.064,5)
  cyl(p,0xa82117,0,1.341,0,.035,.11,.06,5)
 }),men.length)
 const tmp=new T.Object3D()
 return (t,slide)=>{
  for(let j=0;j<men.length;j++){
   const [x,z,phase,h,v,yaw]=men[j],u=t*6.14+phase,step=S(u),lift=.04*Math.abs(step),zz=z-slide*v
   const put=(o,i,X,Y,Z,a,b,d)=>{
    tmp.position.set(X,Y,Z);tmp.scale.setScalar(h)
    tmp.rotation.set(a,b,d,'YXZ');tmp.updateMatrix();o.setMatrixAt(i,tmp.matrix)
   }
   put(upper,j,x,lift*h,zz,-.036-.017*C(u),yaw+.071*step,.032*step)
   put(pikes,j,x+.38*h,.84*h+lift,zz-.16*h,-.135+.095*C(u)+.087*S(phase),yaw,.078*S(u))
   for(let k=0;k<=1;k++)put(legs,j*2+k,x+h*(k-.5)*.222,.501*h,zz,(2*k-1)*step*.405,yaw,0)
  }
  for(let o of [upper,pikes,legs])o.instanceMatrix.needsUpdate=true
 }
}
export function siege(room,m){
 const root=group(room),field=group(root),town=group(root),flags=[],r=random(1453),rr=(a,b)=>a+(b-a)*r()
 const green=M(0x49562e),straw=M(0x9a874a),dirt=M(0x8e6745),stone=M(0xb7a585)
 const terrain=art(512,512,g=>{
  g.fillStyle='#b39c61';g.fillRect(0,0,512,512)
  for(let j=0;j<5200;j++){
   g.fillStyle=j%3?'#69462612':'#fff0bb18'
   g.fillRect(512*r(),512*r(),r()*12,r()*7)
  }
 })
 terrain.wrapS=terrain.wrapT=T.RepeatWrapping;terrain.repeat.set(12,9)
 box(field,M(0xebddba,finish("grass_path_2",27,15,.51)),0,-.4,49,169,.8,85)
 box(field,m.grass,0,-.44,-44,169,.88,92)
 box(field,dirt,0,-1.81,4.25,161,1.15,5)
 for(let d of [-1,1])box(field,dirt,0,-1.04,4.25+d*1.9,161,1.03,2.2).rotation.x=-.77*d
 for(let j=0;j<590;j++){
  const x=rr(-47,47),z=rr(6.73,45)
  const q=mesh(field,new T.IcosahedronGeometry(1,0),j%3===0?stone:j%2?straw:dirt,x,0,z)
  q.scale.set(rr(.064,.47),rr(.022,.138),rr(.06,.28))
 }
 function wall(z,h,tall){
  box(town,m.wall,0,h*.5,z,134,h,1.88)
  for(let y of [h*.24,h*.57,h*.605,h-.18])box(town,m.cherry,0,y,z,134,.124,1.936)
  for(let x=-66;x<=66;x+=1.37)box(town,m.wall,x,h+.38,z,.735,.9,1.85)
  for(let j=-6;j<=6;j++){
   const x=j*10.5+(tall?0:5.25),y=h+2.68,w=tall?4.34:3.55
   box(town,m.wall,x,y/2,z+.52,w,y,w)
   for(let a of [.25,.58,.61,.96])box(town,m.cherry,x,y*a,z+.52,w+.126,.147,w+.126)
   box(town,stone,x,y,z+.52,w+.21,.31,w+.21)
   for(let d of [-1,1]){
    for(let i=-2;i<=2;i++){
     box(town,m.wall,x+i*w*.218,y+.45,z+.52+d*w*.441,.554,.856,.56)
     if(Math.abs(i)<2)box(town,m.wall,x+d*w*.441,y+.45,z+.52+i*w*.218,.56,.856,.554)
    }
    for(let i of [-1,0,1])box(town,m.dark,x+i*.825,y-1.4,z+.528+w*.5,.158,.782,.036)
   }
  }
 }
 wall(-9,9.7,true);wall(-1.41,5.43,false)
 for(let j=0;j<10;j++)for(let i=-12;i<=12;i++){
  const x=i*4.52+rr(-.44,.44),z=-14.5-j*4.4
  if(Math.abs(x+6)<9&&Math.abs(z+29)<8)continue
  const h=rr(2,5)+j*.36
  box(town,m.lime,x,h*.5,z,3.81,h,3.62)
  for(let d of [-1,1]){
   box(town,m.roof,x,h+.47,z+.968*d,4.15,.224,2.27).rotation.x=d*.479
   box(town,m.timber,x+.87*d,h-.81,z+1.824,.52,.78,.052)
  }
  if(i%3===0)cyl(town,green,x+2,h*.565,z+2,.034,h*1.31,.781,6)
 }
 const dome=group(town,-6,0,-29)
 box(dome,m.lime,0,5.21,0,13,10.43,11.65)
 for(let d of [-1,1])ball(dome,m.lead,d*4.7,10.38,0,3.95,3.61,4.95)
 cyl(dome,m.lime,0,11.6,0,5,4.1)
 ball(dome,m.lead,0,13.57,0,5,4.275,5)
 for(let i=0;i<24;i++)box(dome,m.dark,5*S(i*tau/24),12.74,5*C(i*tau/24),.341,1.09,.341)
 for(let i=-6;i<=6;i++){
  const q=mesh(town,new T.IcosahedronGeometry(1,1),green,i*12,-1,-69)
  q.scale.set(17,rr(11,20),16)
 }
 const darkRed=M(0xb21019,{side:T.DoubleSide,roughness:.89})
 function standard(x,z,y=0,isDefender=false){
  const base=group(root,x,y,z)
  const h=isDefender?3.56:4.18
  cyl(base,m.timber,0,h/2,0,.042,h,.063,7)
  cyl(base,m.bronze,0,h+.073,0,.008,.428,.093,8)
  const cloth=mesh(base,new T.PlaneGeometry(1,1,12,3),isDefender?m.blue:darkRed,0,h-.17,0)
  flags.push({base,cloth,z,ph:rr(0,tau),size:isDefender?.76:1})
 }
 for(let j=-4;j<=4;j++)standard(j*10.5,-8.91,12.44,true)
 for(let j=-4;j<=4;j++){
  const x=j*10.5
  for(let k=0;k<3;k++){
   const z=9.41+k*1.34
   for(let d of [-1,1])box(field,m.wood,x+d*.51,.35,z,.31,.676,1.34)
   box(field,m.timber,x,.38,z,1.7,.35,.266)
  }
  cyl(field,m.bronze,x,1.087,10.8,.446,4.79,.402,16).rotation.x=pi/2
  for(let z of [8.52,8.72,9.15,11.26,12.6,12.91])cyl(field,m.bronze,x,1.087,z,.508,.122,.508,16).rotation.x=pi/2
  cyl(field,m.dark,x,1.087,8.398,.303,.04,.303,16).rotation.x=pi/2
  for(let d of [-1,1])for(let i=0;i<5;i++)box(field,m.timber,x+d*1.41,.53,8.99+i*.69,.187,1.17,.225).rotation.x=.26
  for(let i=0;i<6;i++)mesh(field,new T.IcosahedronGeometry(.241,1),m.metal,x+1.91,.23,10+i*.54)
 }
 for(let i=-8;i<=8;i++)for(let j=0;j<4;j++){
  const x=5*i,z=42+j*5
  cyl(field,m.cream,x,.525,z,1.735,1.05,1.882,10)
  cyl(field,m.sail,x,1.966,z,.038,1.93,2.202,10)
  cyl(field,m.red,x,1.14,z,1.97,.21,2.18,10)
  box(field,m.timber,x,.54,z-1.74,.77,1.075,.183)
 }
 // Defenders are braced in the gaps between the parapet merlons.
 for(let j=-32;j<32;j++){
  if(Math.abs((j*1.37+.445)-10.5*Math.round((j*1.37+.445)/10.5))<2.34)continue
  const x=-66+(j+48.5)*1.37
  const z=-9.41
  cyl(town,m.blue,x,10.46,z,.23,.61,.265,8)
  mesh(town,new T.SphereGeometry(.282,10,7),m.cream,x,10.951,z)
  cyl(town,m.metal,x,11.21,z,.033,.339,.324,9)
  cyl(town,m.bronze,x,11.056,z,.306,.056,.31,9)
  rod(town,m.timber,V(x+.31,9.89,z),V(x+.36,11.99,z+.31),.024)
 }
 // Crews stay in the lanes between the moving ranks, beside the bronze barrels.
 const artillery=[]
 for(let k=-3;k<=3;k++){
  const x=k*10.5
  for(let d of [-1,1])for(let j=0;j<2;j++)
   artillery.push([x+d*.937,9.26+2.39*j,rr(0,tau),.947,0,d*1.54])
  for(let d of [-1,1])for(let j=0;j<10;j++){
   const z=7.21+j*.79
   box(field,dirt,x+d*.77,-.02,z,.079,.071,.828)
  }
 }
 const crews=soldiers(root,artillery,0x71312b,0x651e17)
 const units=[]
 for(let k=0;k<3;k++){
  const men=[]
  for(let col=-3;col<=3;col++)for(let row=0;row<3;row++){
   if((col+3+row*2)%3!==k)continue
   const cx=col*10.5+5.25+rr(-.23,.23),z0=15.79+row*8.55+rr(-.45,.84)
   for(let j=0;j<8;j++)for(let i=0;i<10;i++){
    const x=cx+(i-4.5)*.887+rr(-.115,.115),z=z0+j*.905+rr(-.123,.123)+.139*S(i*2.86+col)
    men.push([x,z,rr(0,2.6),rr(.868,1.039),rr(.96,1.035),rr(-.205,.205)])
   }
   standard(cx-4.82,z0+1.15)
   standard(cx+1.756,z0+6.77)
  }
  units.push(soldiers(root,men,[0x9d211d,0x08675b,0xb63c1f][k],[0xb21e1a,0x284338,0x762318][k]))
 }
 // Smoke rolls away from the muzzles and drifts across the ditch.
 const puff=art(128,128,g=>{
  const a=g.createRadialGradient(64,64,1,64,64,64)
  a.addColorStop(0,'#ecd8b9e3');a.addColorStop(.6,'#c7b8a051');a.addColorStop(1,'#bfbbb000')
  g.fillStyle=a;g.fillRect(0,0,128,128)
 })
 const smoke=[]
 for(const [x,start] of [[-10.5,7.36],[10.5,8.68],[0,10.57],[-21,10.07]]){
  for(let j=0;j<12;j++){
   const s=new T.Sprite(new T.SpriteMaterial({map:puff,transparent:true,depthWrite:false}))
   root.add(s);smoke.push({s,x,start:start+j*.035,d:rr(-1,1),k:r()})
  }
 }
 pack(field);pack(town);painted(field);painted(town)
 root.visible=false
 return {root,move(t){
  const slide=(t-7.8)*.461
  crews(t,0)
  for(let fn of units)fn(t,slide)
  for(const {base,cloth,z,ph,size} of flags){
   base.position.z=z-(z>0?slide:0)
   const a=cloth.geometry.attributes.position
   for(let i=0;i<a.count;i++){
    const u=i%13/12,v=Math.floor(i/13)/3
    a.setXYZ(i,1.89*size*u,-v*size*(1-.28*u)-.22*u+.117*u*S(8*u-6*t+ph),u*(.29*S(9*u-6*t+ph)+.14*v))
   }
   a.needsUpdate=true;cloth.geometry.computeVertexNormals()
  }
  for(let {s,x,start,d,k} of smoke){
   const u=t-start;s.visible=u>0&&u<3.63
   if(!s.visible)continue
   s.position.set(x+d*u*1.7+u*.63,1.12+u*(1.3+k),8.36-2.77*Math.min(u,.95)-u*k)
   s.scale.setScalar(1.17+u*2.68)
   s.material.opacity=.52*(1-ease(.45,3.53,u));s.material.rotation=d*u*.47
  }
 }}
}
