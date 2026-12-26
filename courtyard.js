import {surface,masonry} from './stone.js'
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
import {slab} from './stone.js'
import {haram} from './haram.js'
function work(o,materials,d){
 // Sample rests at table height after the porter puts it down.
 const q=group(o,2.9*d,0,-.57)
 box(q,wood,0,1.16,0,1.72,.14,.68,.025)
 for(let a of [-1,1])for(let b of [-1,1])box(q,wood,.68*a,.545,.24*b,.11,1.09,.12)
 for(let i=0;i<5;i++)box(q,materials[i%4],0,.1+.166*i,0,1.08,.157,.55,.018).rotation.y=.06*sin(i*47)
 const p=group(o,4.72*d,0,.28)
 for(let i of [-1,1])box(p,wood,0,.09,.56*i,1.91,.18,.19)
 for(let i=-2;i<=2;i++)box(p,wood,i*.38,.22,0,.35,.08,1.7)
 for(let i=0;i<6;i++)box(p,materials[i%4],0,.344+.17*i,0,1.49,.16,1.46,.017).rotation.y=.02*sin(i)
 const tool=group(p,0,1.414,0);tool.rotation.y=-.43
 cyl(tool,wood,.1,0,0,.066,1.03).rotation.z=pi*.5
 cyl(tool,black,-.39,.018,0,.137,.49).rotation.x=pi*.5
 for(let i=0;i<3;i++){
  const c=group(o,d*4.74,0,2.53+i*3.21)
  box(c,black,0,.039,0,.71,.078,.71,.034)
  cyl(c,0xf15313,0,.559,0,.085,.962,.303)
  for(let j of [0,1])cyl(c,0xffeee3,0,.505+j*.235,0,.191-j*.053,.119,.22-j*.053)
 }
}
export function set(room,cast){
 lightSet(room,'room');lightSet(cast,'stage');room.userData.exterior=true
 const o=group(room);wood.map=tile('wood_table_worn');wood.bumpMap=wood.map;wood.bumpScale=.018;wood.color.set(0xf5c59c)
 haram(o);finishing(o)
 const fields=[]
 const apron=slab(true,57)
 apron.map.wrapS=apron.map.wrapT=T.RepeatWrapping;apron.map.repeat.set(5,8);apron.color.set(0xc1bdba)
 box(o,apron,0,-.083,3.9,13.5,.164,19.4)
 box(o,0x867a69,0,-.032,5.6,7.22,.06,12)
 for(let d of [-1,1]){
  let mats=Array.from({length:4},(_,k)=>slab(d===1,k+4*(d+1)))
  fields.push(mats)
  for(let j=0;j<8;j++)for(let k=0;k<2;k++){
   let b=box(o,mats[Math.floor(rng()*4)],d*(.9+k*1.8),-.055,.35+1.5*j,1.793,.11,1.493,.009)
   b.rotation.y=pi*(j%2)
  }
  work(o,mats,d)
 }
 batch(o);finishLighting(room,cast,true)
 if(maps.sky){room.background=maps.sky;room.backgroundRotation.y=2;room.environment=maps.hdr;room.environmentRotation.y=2}
 const floor=cast.getObjectByName('shadow floor');floor.scale.set(2.71,2.75,1);floor.material.opacity=.53
 room.children.find(l=>l.isHemisphereLight).intensity=.89
 room.fog=new T.FogExp2(0xffeddf,.00159)
 const lights=[]
 for(let s of [room,cast]){
  const sun=s.getObjectByName('Sunlight'),r=s===room?23:13
  sun.target.position.set(0,0,s===room?-3:0);sun.position.copy(sun.target.position).add(V(-18,29,15))
  if(s===room)sun.shadow.mapSize.set(3072,3072)
  lights.push(sun)
  Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,far:85});sun.shadow.camera.updateProjectionMatrix()
 }
 return {fields,lights}
}
function finishing(o){
 for(let d of [-1,1]){
  // Cast metal drain grates run along the two outer kerbs.
  for(let j=0;j<8;j++){
   const z=.35+j*1.5
   box(o,black,3.651*d,.001,z,.082,.008,1.482)
   for(let n=-13;n<=13;n++)box(o,navy,3.651*d,.008,z+.054*n,.081,.008,.016)
  }
  // A pair of metal buckets with a wooden brush and a folded length of hose.
  for(let i=0;i<2;i++){
   const q=group(o,d*(4.67+i*1.04),0,-2.26)
   const steel=metal(i?0x6b8488:0xbcc2bc,.26,.6)
   const profile=[[.001,.002],[.318,.002],[.394,.716],[.371,.716],[.296,.046],[.001,.046]]
   mesh(q,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),28),steel)
   ring(q,steel,0,.708,0,.391,.024)
   for(let y of [.07,.51,.55])ring(q,steel,0,y,0,.315+.11*y,.012)
   if(i){
    let hand=rod(q,wood,V(.05,.28,0),V(-.365,1.45,.21),.045)
    cyl(q,0x6d604e,0,.397,0,.331,.06)
   }else{
    const bail=mesh(q,new T.TorusGeometry(.406,.015,6,28,pi),steel,0,.64,0)
    bail.rotation.x=-.71
   }
  }
  for(let j=0;j<4;j++)ring(o,navy,d*5.82,.075+j*.105,3.51,.663+j*.032,.055)
 }
}
