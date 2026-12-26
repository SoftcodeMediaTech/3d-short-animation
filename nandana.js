import {surface,masonry,hills} from './hillside.js'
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
function fortress(o,leaves){
 const brick=surface('sandstone_blocks_05',0xf9b585,1.18,1,1,1.34)
 const trim=surface('sandstone_blocks_05',0xffd29a,1.21,1,1,1.26)
 const shade=surface('sandstone_blocks_05',0xbd7653,1.03,1,1,1.4)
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
  for(let n=0;n<78;n++){
   const x=rng()*7.15-3.575
   leaves(face,x,11.93+.1*sin(x*4),3.61,.87,.43+.62*rng(),n%4)
   if(Math.abs(x)>2)leaves(face,x,.37,4.88,.7+rng(),.59+rng(),n%4)
  }
  for(let i=-7;i<8;i++)box(face,trim,i*.49,11.64+rng()*.05,3.43,.41,.25+rng()*.31,.64)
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
 masonry(o,[brick,trim,shade])
}
export function set(room,cast){
 lightSet(room,'room');lightSet(cast,'stage');room.userData.exterior=true
 const o=group(room);wood.map=tile('wood_table_worn');wood.bumpMap=wood.map;wood.bumpScale=.018;wood.color.set(0xf5c59c)
 const leaves=hills(o);fortress(o,leaves)
 gilt.roughness=.19;gilt.metalness=.76;gilt.envMapIntensity=1.54
 for(let [x,z,tone]of [[-5.23,-9.36,'#a53c20'],[5.5,-9.8,'#1e7367'],[-10.42,-8.5,'#a77022'],[10,-10.8,'#bc4421']]){
  canopy(o,x,3.69,z,4.17,tone);baskets(o,x,z+1.49)
  for(let i=0;i<4;i++)vase(o,x-1.36+i*.87,0,z+2.37,.5+.43*rng(),i%2?0xa14e32:0xd38342)
 }
 for(let [x,z] of [[-4.52,-1.37],[-3.47,-1.61],[7.24,-1.64],[8.5,-2.81],[-2.49,-2.03]])vase(o,x,0,z,.76+.79*rng())
 batch(o);finishLighting(room,cast,true)
 if(maps.sky){room.background=maps.sky;room.backgroundRotation.y=2;room.environment=maps.hdr;room.environmentRotation.y=2}
 room.traverse(m=>{if(m.material?.alphaTest>.1)m.castShadow=true})
 cast.getObjectByName('shadow floor').material.opacity=.55
 room.children.find(l=>l.isHemisphereLight).intensity=.85
 room.fog=new T.FogExp2(0xa8cde5,.0102)
 for(let s of [room,cast]){
  const sun=s.getObjectByName('Sunlight'),r=s===room?23:8
  sun.target.position.set(0,0,s===room?-7:0);sun.position.copy(sun.target.position).add(V(-23,24,19))
  if(s===room){sun.shadow.mapSize.set(3072,3072);sun.intensity=4.61}
  Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,far:85});sun.shadow.camera.updateProjectionMatrix()
 }
}
