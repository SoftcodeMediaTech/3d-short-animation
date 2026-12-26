import {T,V,group,box,ball,rod,ring,cyl,basic,mesh,art,pi,tau,random,flat,shadow,ease} from './king/studio.js'
import {lightSet} from './src/finishes.js'
import {finishLighting,brass,satin} from './studio/surfaces.js'
import {relief} from './studio/environment.js'
const rng=random(455)
export const metal=(color,roughness=.33,metalness=.59)=>new T.MeshStandardMaterial({color,roughness,metalness})
export const gilt=metal(0xffbd52,.29),burnt=metal(0x954116),navy=metal(0x094050,.39,.35),black=metal(0x241724)
import {tile,maps} from './textures.js'
import {person} from './studio/actors.js'
export const wood=metal(0xffba86,.73,0)
const sin=Math.sin,cos=Math.cos
function material(key,tone,x=1,y=x,b=.021){
 const map=tile(key,x,y)
 return new T.MeshStandardMaterial({color:tone,map,bumpMap:map,bumpScale:b,roughness:.83})
}
function vase(p,x,y,z,s,m=0xb8542b){
 const q=group(p,x,y,z);q.scale.setScalar(s)
 mesh(q,new T.LatheGeometry([[.19,0],[.16,.09],[.3,.43],[.32,.55],[.305,.61],[.14,.77],[.13,.92],[.18,.97],[.17,1],[.11,.99],[.11,.8],[.04,.73]].map(([a,b])=>new T.Vector2(a,b)),20),m)
 for(let d of [-1,1])ring(q,m,d*.2,.755,0,.125,.034).rotation.x=0
 for(let [y,r] of [[.415,.296],[.46,.307],[.61,.306],[.93,.146]])cyl(q,0x552a20,0,y,0,r+.004,.028,r+.002,24)
 return q
}
function canopy(p,x,y,z,w,tone){
 const sheet=new T.PlaneGeometry(w,2.56,30,22),a=sheet.attributes.position
 for(let i=0;i<a.count;i++){
 const u=a.getX(i),v=a.getY(i),s=(1.28-v)/2.56
 a.setXYZ(i,u,.96*(1-s)-.28*sin(pi*s)+.032*cos(u*9),2.4*Math.min(.89,s)-.025*sin(14*u))
 }
 sheet.computeVertexNormals()
 const map=art(512,128,g=>{g.fillStyle='#ffdfaf';g.fillRect(0,0,512,128);g.fillStyle=tone
 for(let j=0;j<8;j++){g.fillRect(j*64,0,31,128);g.fillRect(j*64+36,0,3,128)}
 g.fillRect(0,117,512,3)})
 const awning=mesh(p,sheet,new T.MeshStandardMaterial({map,side:T.DoubleSide}),x,y,z)
 for(let d of [-1,1])cyl(p,wood,x+d*(w*.5-.08),y*.5,z+2.07,.05,y+.35,.065,10)
 rod(p,wood,V(x-w*.5,y+.095,z+2.08),V(x+w*.5,y+.095,z+2.08),.054)
}
function baskets(p,x,z){
 box(p,wood,x,.57,z,3.25,1.14,.83)
 for(let j=0;j<3;j++){
 let q=group(p,x+(j-1)*1.05,1.14,z)
 for(let y of [.06,.21])box(q,wood,0,y,.401,1,.13,.035)
 for(let d of [-1,1])box(q,wood,d*.481,.145,0,.05,.29,.81)
 for(let a=0;a<24;a++){
 let fruit=mesh(q,fruitGeo,[0xb32c13,0xff9926,0x789c28][j],(a%5-2)*.174+rng()*.04,.23+rng()*.11+.135*(a>19),a>19?0:(Math.floor(a/5)-1.5)*.175)
 fruit.scale.set(.098,.105,.096)}
 }
}
const fruitGeo=new T.IcosahedronGeometry(1,1)
function foliage(p,x,z,h){
 const tree=group(p,x,0,z)
 cyl(tree,wood,0,h*.34,0,.069,h*.68,.17,9)
 for(let k=0;k<6;k++){
 let a=k*2.4,r=.21*h,b=V(r*cos(a),h*(.65+.36*rng()),r*sin(a))
 rod(tree,wood,V(0,h*.37,0),b,.058)
 for(let j=0;j<26;j++){
 const o=mesh(tree,fruitGeo,[0x4a7030,0x799635,0x354629,0x95a848][j%4],b.x+(rng()-.5)*1.4,b.y+rng()*.88,b.z+rng()-.5)
 o.scale.set(.12+.23*rng(),.045+rng()*.102,.21);o.rotation.set(rng(),j,.22-.66*rng())}
 }
}
function batch(parent){
 parent.updateMatrixWorld(true)
 const bins=new Map()
 parent.traverse(o=>{if(o.isMesh){const key=o.geometry.uuid+o.material.uuid
 if(!bins.has(key))bins.set(key,[])
 bins.get(key).push(o)}})
 for(let list of bins.values())if(list.length>5){
 const b=new T.InstancedMesh(list[0].geometry,list[0].material,list.length)
 list.forEach((o,i)=>{b.setMatrixAt(i,o.matrixWorld);o.removeFromParent()});parent.add(b)
 }
}
export {vase}
const P=Math.PI
function recess(parent,x,y,z,w,h,trim){
 const g=group(parent,x,y,z),s=new T.Shape()
 s.moveTo(-w/2,0);s.lineTo(-w/2,h*.67)
 s.quadraticCurveTo(-w*.46,h*.86,0,h);s.quadraticCurveTo(w*.46,h*.86,w*.5,h*.67)
 s.lineTo(w*.5,0);s.closePath()
 mesh(g,new T.ShapeGeometry(s),0x23171b)
 for(let d of [-1,1]){
  box(g,trim,d*w*.556,h*.34,.07,.112*w,h*.68,.18)
  for(let i=0;i<4;i++){
   let u=(i+.5)/4,q=box(g,trim,d*w*(.54-.54*u**1.75),h*(.685+.34*u),.071,.18*w,h*.118,.2)
   q.rotation.z=d*Math.atan(.99*w*u**.75/(h*.34))
  }
 }
 box(g,trim,0,.02,.09,w*1.25,.09,.19)
}
function fortress(o){
 const brick=material('medieval_blocks_03',0xffdbab,1,1.43,.19),trim=material('medieval_blocks_03',0xffe1ae,.36,.67,.14),shade=material('medieval_blocks_03',0x916853,.65,1)
 const fort=group(o,-1,0,-17);fort.rotation.y=.15;fort.scale.set(.91,1,.91)
 for(let j=0;j<4;j++){
  const face=group(fort);face.rotation.y=j*P/2
  for(const [y,h,w,z] of [[.3,.6,8.6,4.25],[2.84,4.6,7.9,3.95],[6.93,3.6,7.65,3.825],[10.12,2.85,7.18,3.59]]){
   box(face,brick,0,y,z-.57,w,h,1.14)
   for(let d of [-1,1])for(let k=0;k<2;k++){
    let x=d*w*(k?.434:.292)
    box(face,k?trim:brick,x,y,z+.18,.69,h,.54)
    box(face,shade,x,y-h*.32,z+.18,.78,.21,.62)
    box(face,trim,x,y+h*.36,z+.18,.83,.27,.68)
    box(face,trim,x,y+h*.435,z+.18,.76,.15,.59)
   }
   for(let k=0;k<3;k++)box(face,k===1?shade:trim,0,y+h*.5-.28+.108*k,z+.12,w+.48+.21*k,.138,.77+.18*k)
  }
  box(face,trim,0,2.59,4.035,3.31,4.04,.34)
  box(face,shade,0,2.35,4.23,2.27,3.72,.13)
  recess(face,0,.57,4.305,1.62,3.32,trim)
  for(let d of [-1,1]) {
   box(face,trim,1.415*d,2.43,4.25,.21,3.72,.41)
   for(let y of [.86,1.21,3.98,4.12])box(face,shade,1.415*d,y,4.26,.32,.115,.52)
  }
  for(let [y,z,w,h]of [[5.49,3.84,.94,2.58],[8.99,3.603,.8,1.99]])for(let x of [-1.48,0,1.48])recess(face,x,y,z,w,h,trim)
  for(let k=0;k<108;k++){
   const y=.36+rng()*10.87,x=(rng()-.5)*7.36,z=y<5.1?3.96:y<8.68?3.84:3.604
   if(Math.abs(x)<1.84)continue
   const m=box(face,k%3?trim:shade,x,y,z+.028,.38,.172,.102)
   m.rotation.z=rng()*.095
  }
  for(let d of [-1,1])for(let k=0;k<37;k++){
   let p=mesh(face,fruitGeo,k%3?0x5d7c32:0x7b8f38,d*(2.2+rng()*1.87),.12+rng()*.38,4.57+rng()*.53)
   p.scale.set(.22,.31,.24)
  }
  for(let i=-7;i<8;i++)box(face,trim,i*.49,11.64+rng()*.05,3.43,.41,.25+rng()*.31,.64)
  for(let i=0;i<90;i++){
   const bush=mesh(face,fruitGeo,[0x58752d,0x7e932b,0x3e571e][i%3],rng()*7.3-3.65,11.71+rng()*.18,3.32+rng()*.66)
   bush.scale.set(.12+rng()*.3,.09+rng()*.35,.17)
  }
 }
 box(fort,brick,0,11.46,0,7.31,.37,7.31)
 for(let i=0;i<4;i++)box(fort,trim,0,.08+.145*i,5.73-.28*i,3.71,.165,1)
 for(let i=-3;i<4;i++){
  const x=i*4.35
  box(o,brick,x,1.84,-22.5,4.37,3.68,1.7)
  recess(o,x,0,-21.637,2.25,3.13,trim)
  box(o,trim,x,3.72,-22.4,4.38,.22,1.94)
  for(let a=-1;a<=1;a++)box(o,brick,x+a*1.45,4,-22.52,.87,.66,1.3)
 }
}
function landscape(o){
 const mat=material('plastered_wall_02',0xfff9f4,16,7,.042);mat.vertexColors=true;mat.side=T.DoubleSide
 for(let i=0;i<5;i++){
  const geo=new T.PlaneGeometry(1,1,212,35),a=geo.attributes.position,cols=[]
  for(let j=0;j<a.count;j++){
   const theta=a.getX(j)*tau,v=a.getY(j)+.5,r=22+23*i+v*26
   const ridge=7+i*2.42+5.8*sin(theta*6+2*i)+3.2*sin(theta*13+7*i)+1.9*sin(theta*21)-15*Math.exp(-(((theta-1.70)/.39)**2))
   const y=-14+v*(14+ridge)+1.65*sin(theta*11+v*6)+1.13*cos(theta*24-4*v)+rng()*1.07
   a.setXYZ(j,r*sin(theta),y,-r*cos(theta))
   const c=new T.Color([0x648855,0x517e57,0x6b9476,0x739789,0x80968e][i]).lerp(new T.Color(0xbe9d71),Math.pow(rng(),4)*.7).multiplyScalar(.68+.34*rng())
   cols.push(c.r,c.g,c.b)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals(); mesh(o,geo,mat)
 }
 const ground=material('plastered_wall_02',0xfff5ec,13,13,.12);ground.vertexColors=true
 const land=new T.PlaneGeometry(68,68,119,119),pos=land.attributes.position,c=[]
 for(let j=0;j<pos.count;j++){
  let x=pos.getX(j),z=-pos.getY(j)-8
  let path=Math.min(Math.abs(x+sin(z*.46)*1.4)-3,Math.abs(z+4)-1.73,Math.abs(z)-2.5)
  let d=Math.max(0,Math.hypot(x,z*.68)-16)
  pos.setXYZ(j,x,-.045-.48*d+Math.min(1,Math.max(0,path))*(.18*sin(x)+.14*cos(z*1.67)+.16*rng()),z)
  let shade=new T.Color(0xcaa57a).lerp(new T.Color(0x739337),Math.max(0,Math.min(1,.8*path+.33*sin(z*2)+rng()*.44))).multiplyScalar(.83+.34*rng())
  c.push(shade.r,shade.g,shade.b)
 }
 land.setAttribute('color',new T.Float32BufferAttribute(c,3));land.computeVertexNormals();mesh(o,land,ground)
 const pave=material('cobblestone_floor_08',0xffe0bc,4,3,.075)
 box(o,pave,1,-.137,-.8,12.45,.27,7.62)
 const rock=new T.IcosahedronGeometry(1,0)
 for(let j=0;j<1800;j++){
  let x=rng()*28-14,z=6-rng()*24
  if(Math.abs(x-1)<6.3&&z>-4.65&&z<3.08)continue
  let r=.028+rng()**4*(Math.abs(x)<3||Math.abs(z+5)<1?.11:.49)
  let m=mesh(o,rock,[0xb79069,0xca945c,0x8d715e,0x746750,0x9ea13e][j%5],x,.026,z)
  m.scale.set(r,r*(.3+rng()*.57),r*.82);m.rotation.y=j
 }
 const blade=new T.ConeGeometry(.031,1,3)
 for(let n=0;n<490;n++){
  let x=rng()*28-14,z=rng()*19-14
  if(Math.abs(x)<3.1||Math.abs(z+5)<1.55||Math.abs(x-1)<6.4&&z>-4.8&&z<3.3)continue
  for(let j=0;j<12;j++){
   let m=mesh(o,blade,[0x657822,0x678d29,0x9f9d31,0xb2be46][j%4],x+rng()*.6,.084,z+rng()*.48)
   m.rotation.set(rng()-.5,j,rng()*1.7-.85);m.scale.y=.16+rng()*.65
  }
 }
 for(let [x,z,h] of [[-7,-5.7,6],[9,-9,6],[-11,-11,7],[13,-1,5],[-9,5,6],[7,-14,4.7],[-8,-17,5],[11,8,6]])foliage(o,x,z,h)
}
export function set(room,cast){
 lightSet(room,'room');lightSet(cast,'stage');room.userData.exterior=true
 const o=group(room);wood.map=tile('wood_table_worn');wood.bumpMap=wood.map;wood.bumpScale=.018;wood.color.set(0xf5c59c)
 landscape(o);fortress(o)
 for(let [x,z,tone]of [[-5.23,-9.36,'#a53c20'],[5.5,-9.8,'#1e7367'],[-10.42,-8.5,'#a77022'],[10,-10.8,'#bc4421']]){
  canopy(o,x,3.69,z,4.17,tone);baskets(o,x,z+1.49)
  for(let i=0;i<4;i++)vase(o,x-1.87+i*.76,0,z+2.54,.6+.53*rng(),i%2?0xa14e32:0xd38342)
 }
 for(let [x,z] of [[-3.9,-1.5],[-3.55,-1.2],[6.74,-3.1],[6.14,-3.5],[-2.92,-2.21]])vase(o,x,0,z,.76+.79*rng())
 for(let i=0;i<42;i++){
  const d=i%2?1:-1,x=d*(5+rng()*6.7),z=-13.72+rng()*3.42
  const r=mesh(o,fruitGeo,[0x906646,0x876949,0x534e3d,0x7fa538][i%4],x,.061,z)
  r.scale.set(.38+rng()*.4,.17+rng()*.5,.48);r.rotation.y=i
 }
 batch(o);finishLighting(room,cast,true)
 if(maps.sky){room.background=maps.sky;room.backgroundRotation.y=2;room.environment=maps.hdr;room.environmentRotation.y=2}
 room.fog=new T.FogExp2(0xb5d4e8,.0103)
 for(let s of [room,cast]){
  const sun=s.getObjectByName('Sunlight'),r=s===room?23:8
  sun.position.set(-20,26,20);sun.target.position.set(0,0,s===room?-7:0)
  Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,far:85});sun.shadow.camera.updateProjectionMatrix()
 }
}
