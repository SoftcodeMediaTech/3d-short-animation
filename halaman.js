import {T,V,group,box,cyl,ball,mesh,art,ring,rod,random,basic,shadow,pi,tau} from './king/studio.js'
import {lightSet} from './src/finishes.js'
import {finishLighting} from './studio/surfaces.js'
import {relief} from './studio/environment.js'
import {maps,tile} from './textures.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const std=(color,opts={})=>new T.MeshStandardMaterial({color,roughness:.79,...opts})
// Static garden batches retain their own material and shadow participation.
function batch(root){
 root.updateMatrixWorld(true)
 const entries=new Map()
 root.traverse(m=>{
  if(!m.isMesh||m.material.transparent||m.geometry.attributes.position.count>750)return
  const mat=m.material
  if(!entries.has(mat))entries.set(mat,[])
  entries.get(mat).push(m)
 })
 for(const [mat,objects] of entries){
  if(objects.length<4)continue
  const geo=mergeGeometries(objects.map(m=>(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(m.matrixWorld)))
  if(!geo)continue
  objects.forEach(o=>o.removeFromParent())
  mesh(root,geo,mat)
 }
}
export function courtyard(room,cast){
 const rand=random(2171),rr=(a,b)=>a+(b-a)*rand()
 const wood=std(0xc78954,{map:tile('wood_table_worn'),...relief('oak')})
 const frame=std(0x254b49,{...relief('oak')}),shade=std(0x262832),white=std(0xffedd1),stone=std(0xc2b9a6,{map:tile('medieval_blocks_03',2,1),...relief('stone')})
 const wall=std(0xffdfae,{map:tile('plastered_wall_02',3,1),...relief('stone',3,1)})
 const terracotta=std(0xec9865,{map:tile('roof_tiles_14',5,1.4),...relief('rock',5,2)})
 const metal=std(0x35393a,{metalness:.63,roughness:.44,...relief('steel')}),brass=std(0xe2a557,{metalness:.51,roughness:.33})
 const glass=std(0x31535d,{metalness:.47,roughness:.22,envMapIntensity:1.6})
 const map=art(1536,1536,(g,w,h)=>{
  g.fillStyle='#4c4946';g.fillRect(0,0,w,h)
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
   let x=i*256,y=j*256,v=rr(133,157)
   g.fillStyle='rgb('+v+','+(v+5)+','+(v+9)+')';g.fillRect(x+1,y+1,253,253)
   g.fillStyle='#efe3c966';g.fillRect(x+2,y+2,252,1.5);g.fillRect(x+2,y+2,1.5,252)
   g.fillStyle='#27282942';g.fillRect(x+2,y+252,252,2)
  }
  for(let i=0;i<65000;i++){g.fillStyle=i%2?'#fffad935':'#1f212538';g.fillRect(rand()*w,rand()*h,rand()*3+1,rand()*2+1)}
  for(let i=0;i<950;i++){g.fillStyle=i%2?'#fcf8d909':'#1f212509';g.beginPath();g.ellipse(rand()*w,rand()*h,rr(3,34),rr(1,9),-.25,0,tau);g.fill()}
 })
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(5,5);map.offset.set(.07,.047)
 const paving=std(0xe8e4e0,{map,bumpMap:map,bumpScale:.008,...relief('stone',6,6)})
 const pavingPlane=mesh(room,new T.PlaneGeometry(16.5,16.5),paving)
 pavingPlane.rotation.x=-pi/2
 box(room,0x948578,0,-.11,0,100,.18,100)
 // Jakarta front stoop. Tiled thresholds, vent blocks, teak panels, grillwork.
 const house=group(room,0,0,-4.32)
 box(house,wall,0,1.85,-1.7,10.1,3.7,3.4)
 box(house,stone,0,.28,.02,10,.56,.1)
 box(house,stone,0,.12,.72,10,.24,1.57)
 box(house,white,0,.24,.72,10,.045,1.63)
 box(house,stone,-.65,.057,1.66,2.65,.114,.35)
 for(let x of [-3.66,2.93]){
  box(house,stone,x,.54,1.28,.52,.83,.5)
  box(house,wall,x,1.97,1.28,.34,2.24,.34)
  for(let y of [1,2.96,3.08])box(house,white,x,y,1.28,.52,.11,.52)
 }
 const door=group(house,-.68,.26,0)
 box(door,shade,0,1.17,.1,1.71,2.34,.14)
 for(let d of [-1,1]){
  const leaf=group(door,.39*d,0,.19)
  box(leaf,wood,0,1.12,0,.76,2.23,.1)
  for(let [y,h] of [[.42,.58],[1.47,1.21]]){
   box(leaf,shade,0,y,.056,.606,h,.035)
   box(leaf,wood,0,y,.081,.56,h-.05,.046,.015)
  }
  rod(leaf,brass,V(-d*.294,.83,.149),V(-d*.294,1.23,.149),.022)
  for(let y of [.84,1.22])box(leaf,brass,-d*.294,y,.11,.052,.067,.11)
 }
 for(let x of [-2.63,1.56,4.17]){
  box(house,white,x,1.61,.086,1.77,1.91,.14)
  box(house,frame,x,1.61,.151,1.61,1.78,.1)
  for(let d of [-1,1])for(let j=0;j<3;j++){
   box(house,glass,x+d*.378,1.08+j*.53,.211,.68,.47,.038)
   box(house,metal,x+d*.37,1.61,.252,.024,1.54,.022)
  }
  box(house,white,x,.66,.19,1.86,.075,.27)
  for(let j=-4;j<=4;j++)box(house,frame,x+j*.176,2.71,.04,.123,.13,.018).rotation.z=pi/4
 }
 box(house,wood,0,3.09,.87,10.5,.17,2.35)
 for(let i=-11;i<=11;i++)box(house,wood,i*.44,3.23,1.08,.08,.22,2.06).rotation.x=.3
 box(house,terracotta,0,3.94,.09,10.9,.17,4.46).rotation.x=.32
 box(house,frame,0,3.18,2.18,10.9,.2,.115)
 for(let n=-33;n<=33;n++)cyl(house,0xab5137,n*.161,3.314,2.17,.055,.18,.067,10).rotation.x=pi/2+.32
 cyl(house,metal,-.68,2.84,.95,.012,.46)
 cyl(house,metal,-.68,2.64,.95,.055,.2,.203)
 ball(house,basic(0xffedbb),-.68,2.51,.95,.09,.107,.09)
 for(let i=0;i<4;i++){
  const shoe=group(house,-1.39+.189*i,.27,1.14+rand()*.14);shoe.rotation.y=rr(-.22,.41)
  ball(shoe,i<2?0x75482d:0x244455,0,.02,0,.081,.023,.184)
  for(let d of [-1,1])rod(shoe,0xe2b06e,V(0,.059,.1),V(.068*d,.036,-.029),.014)
 }
 // Tapered earthenware pots with arched, ribbed tropical leaves
 const greens=[0x1e512c,0x497331,0x7e9b38,0x3b7838,0x88ad4a].map(c=>std(c,{side:T.DoubleSide}))
 function plant(x,z,s,y=0,bloom=false){
  const p=group(room,x,y,z);p.scale.setScalar(s)
  shadow(p,0,0,1.02,.79)
  cyl(p,0xa8462c,0,.25,0,.31,.5,.204)
  for(let h of [.055,.365,.466])ring(p,0xe08a57,0,h,0,.208+.215*h,.019)
  cyl(p,0x402e26,0,.508,0,.288,.016)
  for(let i=0;i<29;i++){
   const a=i*2.4,r=rr(.29,.75),l=rr(.52,1.23),o=group(p)
   o.rotation.y=a
   const g=new T.PlaneGeometry(1,1,2,8),pos=g.attributes.position
   for(let j=0;j<pos.count;j++){
    const u=.5+pos.getY(j),v=pos.getX(j)
    pos.setXYZ(j,v*(.008+.21*Math.sin(u*pi)**.7),.48+l*(u-.72*r*u*u*1.9)-Math.abs(v)*.059,r*u**1.53)
   }
   g.computeVertexNormals();mesh(o,g,greens[i%5])
   if(bloom&&i%3===0){
    const end=V(0,.63+l*.7,.38*r)
    rod(o,greens[1],V(0,.45,0),end,.009)
    for(let j=0;j<4;j++)mesh(o,new T.IcosahedronGeometry(.048,0),j%2?0xe6406b:0xff8992,.04*Math.cos(j*1.57),end.y+.04*Math.sin(j*1.57),end.z)
   }
  }
 }
 for(const a of [[-2.24,-2.27,1.03,0,true],[2.14,-2.33,1.45],[2.89,-2.02,.87,0,true],[-3.11,-2.16,1.65],[1.4,-3.21,.61,.28,true],[-4.17,-1.76,1.19],[4.02,2.13,1.15],[3.97,3.28,1.1,0,true],[-4.1,2.8,1.07]])plant(...a)
 // Street-side fence, palms, roofscape and utility cables beyond the compound.
 for(let d of [-1,1]){
  const fence=group(room,4.54*d,0,1);fence.rotation.y=pi/2
  box(fence,stone,0,.25,0,8,.5,.28)
  for(let i=-22;i<=22;i++)box(fence,metal,i*.18,1,0,.028,1.17,.048)
  for(let y of [.53,1.5])box(fence,metal,0,y,0,8,.052,.085)
  for(let j of [-3,0,3])box(fence,wall,j,.85,0,.34,1.7,.36)
  for(let i=0;i<7;i++){
   const x=rr(10,15)*d,z=rr(-9,7),h=rr(2.75,4.6)
   box(room,wall,x,h/2,z,4,h,4)
   cyl(room,0x964934,x,h+.7,z,.05,1.81,3.5,4).rotation.y=pi/4
   for(let k=-1;k<=1;k++)box(room,glass,x-d*2.01,h-.83,z+k*1.1,.06,.99,.7)
  }
  for(let j of [0,2.5,6]){
   if(d<0&&j===0)j=-4.1;let x=rr(5.2,7.7)*d,h=rr(4.1,6.5)
   cyl(room,wood,x,h/2,j,.11,h,.188,10)
   for(let k=0;k<11;k++){
    const a=k*2.4,g=group(room,x,h,j);g.rotation.y=a
    const f=rr(.25,1.29)
    for(let i=0;i<9;i++){const m=mesh(g,new T.IcosahedronGeometry(1,0),greens[i%4],0,f*Math.sin(i*.39),.25*i);m.scale.set(.32,.061,.49);m.rotation.x=-.68*Math.cos(i*.39)}
   }
  }
  for(let i=0;i<3;i++)rod(room,shade,V(6*d,4.8+i*.26,-12),V(6*d,4.2+i*.26,12),.013)
 }
 batch(room)
 const sunTex=art(512,512,g=>{
  const q=g.createRadialGradient(256,256,0,256,256,256)
  for(const [u,c] of [[0,'#ffffec'],[.104,'#fffdd7'],[.12,'#ffda8aaa'],[.35,'#ffb64054'],[1,'#ff9f2400']])q.addColorStop(u,c)
  g.fillStyle=q;g.fillRect(0,0,512,512)
 })
 const orb=new T.Sprite(new T.SpriteMaterial({map:sunTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}))
 orb.position.set(-46,19,0);orb.scale.setScalar(25);room.add(orb)
 lightSet(room,'room');lightSet(cast,'stage');finishLighting(room,cast,true)
 room.userData.exterior=true;room.fog=new T.FogExp2(0xf6dcb7,.033)
 if(maps.sky){room.background=maps.sky;room.environment=maps.hdr;room.environmentIntensity=.4}
 for(let sc of [room,cast]){
  const sun=sc.getObjectByName('Sunlight')
  sun.target.position.set(0,.6,0);sun.position.set(-10,4.6,0)
  sun.color.set(0xffda9a);sun.intensity=sc===room?3.65:2.66
  sun.shadow.normalBias=.002;sun.shadow.bias=-.00009
  sc.getObjectByName('Warm rim').intensity=sc===room?.39:.97
 }
}
