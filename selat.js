import {finish,woodland,crown,boulder} from './lereng.js'
import {landscape} from './bukit.js'
import {T,V,mesh,group,ball,rod,ring,cyl,box,basic,pi,tau,random,art,clip} from './king/studio.js'
import {maps,tile} from './textures.js'
import {finishLighting} from './studio/surfaces.js'
import {lightSet} from './src/finishes.js'
import {M,C,S,pack,barrel} from './bahan.js'
export const Z=-39,slope=.132,level=x=>(x-11.6)*slope
function water(room){
 const W=384,data=new Uint8Array(W*W*4),r=random(998)
 const waves=Array.from({length:18},(_,i)=>[Math.round(r()*7-3),1+Math.floor(r()*14),r()*tau,.062/(1+i*.12)])
 for(let i=0;i<W*W;i++){
  let x=(i%W)*tau/W,y=(i/W|0)*tau/W,u=0,v=0
  for(let [a,b,p,f] of waves){
   let k=C(a*x+b*y+p+1.18*S(3*x+y*2)+.47*C(7*x-3*y))
   u+=f*a*k/5;v+=f*b*k/6
  }
  const n=V(u,v,1).normalize()
  data.set([(n.x+1)*127.5,(n.y+1)*127.5,(n.z+1)*127.5,255],i*4)
 }
 const tex=new T.DataTexture(data,W,W);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(46,49)
 tex.magFilter=T.LinearFilter;tex.generateMipmaps=true;tex.minFilter=T.LinearMipMapLinearFilter;tex.needsUpdate=true
 const sea=M(0x10637a,{normalMap:tex,normalScale:new T.Vector2(.48,.4),metalness:.32,roughness:.225,envMapIntensity:.87})
 const time={value:0}
 sea.onBeforeCompile=shader=>{
  shader.uniforms.clockSea=time
  shader.vertexShader='uniform float clockSea;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=0.046*sin(position.x*1.24+clockSea*1.62+position.y*.65)+.018*cos(position.y*2.34-clockSea*1.9);')
  shader.fragmentShader='uniform float clockSea;\n'+shader.fragmentShader.replace('#include <normal_fragment_maps>',T.ShaderChunk.normal_fragment_maps.replace('texture2D( normalMap, vNormalMapUv ).xyz','(.65*texture2D(normalMap,vNormalMapUv+vec2(.008,.019)*clockSea).xyz+.35*texture2D(normalMap,vNormalMapUv*1.73-vec2(.019,.035)*clockSea).xyz)'))
 }
 const plane=mesh(room,new T.PlaneGeometry(192,192,202,202),sea,0,0,-12)
 plane.rotation.x=-pi/2;plane.receiveShadow=true
 return t=>{time.value=t}
}
export function world(room,cast,m){
 const animate=water(room),rand=random(4473),rr=(a,b)=>a+rand()*(b-a)
 const green=[0x495627,0x334923,0x657328,0x213f2b,0x79904c].map(c=>M(c))
 const rock=[0xc5b79e,0xdbd2c8,0xeeeeef,0xffeedc].map(c=>M(c,finish("rock_face_03",2,1,.88)))
 const profile=(p,mat,x,y,z,r,h,d=r)=>{
  const tone=green.indexOf(mat)
  if(tone>=0&&r<3)return crown(p,x,y,z,r,h,d,rand()*pi,tone)
  const o=mesh(p,boulder(x+y+z),mat,x,y,z)
  o.scale.set(r,h,d);o.rotation.y=rand()*pi;return o}
 function tree(p,x,y,z,h){
  const slim=rand()<.62
  for(let i=0;i<(slim?3:28);i++)rand()
  woodland(p,m,x,y,z,h,slim?0:2)
 }
 function house(p,x,y,z,s){
  const g=group(p,x,y,z);g.scale.setScalar(s);g.rotation.y=rr(-.21,.21)
  box(g,m.lime,0,1.34,0,3.6,2.85,3.08)
  for(let d of [-1,1]){
   box(g,m.roof,0,3.13,d*.89,4.07,.158,2.04).rotation.x=.433*d
   for(let v of [-1.07,0,1.07]){
    box(g,m.dark,v,2.04,d*1.55,.43,.64,.086)
    box(g,m.dark,d*1.803,1.99,v,.062,.61,.39)
   }
   box(g,m.wood,d*1.72,1.39,1.57,.107,2.8,.08)
  }
  box(g,m.timber,0,1.41,0,3.74,.143,3.18);box(g,m.timber,0,.59,1.55,.79,1.18,.11)
 }
 function tower(p,x,y,z,r,h,battlements=true){
  const g=group(p,x,y,z),count=16
  cyl(g,m.wall,0,h/2,0,r,h,r*1.12,count)
  for(let f of [.14,.77,.92,.98])cyl(g,f===.77?m.cherry:m.wall,0,h*f,0,r*1.108,.202,r*1.118,count)
  for(let i=0;i<count;i++){
   const a=i*tau/count,q=group(g);q.rotation.y=a
   if(battlements)box(q,m.wall,0,h+.25,r*.946,r*.21,.62,r*.203)
   if(i%2===0)box(q,m.dark,0,h*.855,r*1.012,r*.124,h*.085,.061)
  }
  if(!battlements){
   cyl(g,m.lead,0,h+r*.76,0,.09,r*1.57,r*1.2,24)
   cyl(g,m.bronze,0,h+r*1.59,0,.045,.83)
  }
 }
 function wall(p,x,z,len,h){
  box(p,m.wall,x,h/2,z,1.38,h,len)
  for(let y of [.6,h*.62,h*.65,h*.94])box(p,m.cherry,x,y,z,1.414,.084,len)
  for(let j=.45;j<len;j+=1.35)box(p,m.wall,x,h+.3,z-len*.5+j,1.36,.675,.76)
  for(let j=0;j<len;j+=9){
   let b=z-len*.5+j
   tower(p,x,0,b,1.72,h+rr(1.8,2.43))
   for(let k=0;k<15;k++)profile(p,rock[k%4],x+rr(-1.3,1.3),.25,b+rr(0,8.7),rr(.22,1.11),rr(.39,1.25))
  }
 }
 const town=group(room)
 box(town,m.grass,-46,.15,-14,45,2.6,91)
 wall(town,-23.3,-12.6,79,4.91)
 for(let j=0;j<4;j++){
  box(town,m.grass,-41-j*4,1.52+j*1.73,-15,26,2,83)
  for(let i=-7;i<6;i++)house(town,-28.3-j*4.85,2.44+j*1.73,6*i+rr(-.56,.56),rr(.82,1.26))
 }
 const church=group(town,-39,6.15,-26)
 box(church,m.lime,0,3,0,12.2,6,9.5)
 for(let d of [-1,1]){
  box(church,m.wall,d*4.52,4.4,0,1.64,8.8,7)
  ball(church,m.lead,d*4.3,6,0,3.92,3.17,4.2)
 }
 cyl(church,m.lime,0,8.6,0,4.7,3.1)
 ball(church,m.lead,0,9.98,0,4.88,3.52,4.88)
 for(let j=0;j<26;j++)box(church,m.dark,4.68*C(j*tau/26),9.36,4.68*S(j*tau/26),.44,.94,.44)
 pack(town)
 const hills=group(room)
 for(let i=0;i<40;i++){
  const a=i*tau/40
  profile(hills,green[(i+2)%4],72*S(a),-3,70*C(a)-12,rr(13,24),rr(8,19),rr(12,24))
 }
 box(hills,m.grass,-16,1,-65,52,2,16)
 for(let j=-9;j<=1;j++)house(hills,j*4.6,2,-60.5,rr(.72,1.05))
 for(let j=0;j<61;j++)tree(hills,rr(-36,7),1.45,rr(-66,-58),rr(2,7))
 const land=group(room)
 const hill=group(land,11.6,0,Z);hill.rotation.z=Math.atan(slope)
 landscape(room,m)
 box(hill,M(0xfde5cb,finish("grass_path_2",19,2,.98)),27.51,-.082,0,61.02,.164,6.4)
 for(let j=0;j<210;j++){
  const x=rr(.4,40),side=j%2?1:-1
  profile(hill,rock[j%4],x,0,side*rr(2.78,3.79),rr(.04,.38),rr(.05,.36),rr(.04,.26))
  if(j%4===1)profile(hill,green[j%5],x,.16,side*rr(3.19,3.85),rr(.25,.87),rr(.31,.81))
 }
 for(let i=0;i<100;i++)profile(land,rock[i%4],rr(10.87,12.55),.066,rr(-57,19),rr(.17,.91),rr(.13,.63))
 // Keep the ramp free of shoreline boulders.
 land.children.filter(o=>o.isMesh&&Math.abs(o.position.z-Z)<2.64).forEach(o=>land.remove(o))
 for(let i=0;i<64;i++){
  const x=rr(13.9,51),z=rr(3,20)
  tree(land,x,level(x),z,rr(1.75,5.9))
 }
 wall(land,13.8,3.4,14.4,3.92)
 tower(land,19.3,.25,-2.61,2.98,12.55,false)
 for(let j=0;j<4;j++)for(let i=-1;i<=3;i++){
  const x=23.8+j*5,z=i*4.93
  house(land,x,level(x)-.31,z,rr(.79,1.15))
 }
 for(let i=0;i<10;i++){
  const x=19.5+2.7*i,z=Z-3.19-.124*C(i)
  barrel(land,m,x,level(x),z,rr(.71,1.18))
  if(i%2===0)for(let n=0;n<4;n++)box(land,m.wood,x-.79,level(x)+.075+n*.131,z,1.13,.124,.62)
 }
 for(let i=0;i<760;i++){
  const x=rr(12.4,45.2),z=Z+rr(-3.3,3.3)
  if(Math.abs(z-Z)>1.04)profile(land,rock[i%4],x,level(x),z,.02+rand()*.075,.012+rand()*.035)
 }
 pack(hills);pack(land)
 for(const set of [hills,town,land])set.traverse(o=>{if(o.isMesh)o.receiveShadow=o.castShadow=true})
 lightSet(room,'room');lightSet(cast,'stage');finishLighting(room,cast,true)
 room.getObjectByName('shadow floor')?.removeFromParent()
 cast.getObjectByName('shadow floor')?.removeFromParent()
 room.userData.exterior=true
 if(maps.sky){room.background=maps.sky;room.environment=maps.hdr;room.environmentIntensity=.58}
 room.fog=new T.FogExp2(0xe6dccb,.0167);cast.fog=new T.FogExp2(0xe6dccb,.0165)
 const sun=room.getObjectByName('Sunlight')
 sun.target.position.set(5,0,-12);sun.position.set(-18,27,2);sun.color.set(0xffdea3);sun.intensity=3.31
 Object.assign(sun.shadow.camera,{left:-57,right:57,bottom:-49,top:52,near:.1,far:107});sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(3072,3072);sun.shadow.normalBias=.033;sun.shadow.bias=-.00016
 const key=cast.getObjectByName('Sunlight');key.position.set(-16,19,9);key.target.position.set(4,0,-6);key.intensity=2.8;key.color.set(0xffe2aa)
 Object.assign(key.shadow.camera,{left:-17,right:17,bottom:-17,top:17,far:76});key.shadow.camera.updateProjectionMatrix()
 key.shadow.mapSize.set(1536,1536);key.shadow.normalBias=.005
 cast.getObjectByName('Warm rim').intensity=1.32
 const receiver=mesh(cast,new T.PlaneGeometry(47,6.26),new T.ShadowMaterial({opacity:.36,color:0x20172a,depthWrite:false}),31.49,level(31.49)+.012,Z)
 receiver.rotation.order='ZXY';receiver.rotation.z=Math.atan(slope);receiver.rotation.x=-pi/2;receiver.receiveShadow=true
 return t=>{
  animate(t)
  const a=clip((t-24.6)/3.8)-clip((t-41)/2.45)
  key.position.set(-16+28*a,19+2*a,9-33*a);key.target.position.set(4+28*a,2*a,-6-33*a)
 }
}
