import {T,V,group,mesh,art,random,pi,box,cyl,ring,rod,ball,basic,tau} from './king/studio.js'
import {relief} from './studio/environment.js'
import {tile} from './textures.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export const C=Math.cos,S=Math.sin
export const M=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.78,...options})
export function materials(){
 const W=(color)=>M(color,{map:tile('wood_table_worn',1,.56),...relief('oak',1.9,.45)})
 const flag=M(0xb31923,{side:T.DoubleSide})
 const cloth=art(384,384,(g,w,h)=>{
  const r=random(53)
  g.fillStyle='#fff7e4';g.fillRect(0,0,w,h)
  for(let x=0;x<w;x+=3){g.fillStyle='rgba(102,73,41,'+r()*.14+')';g.fillRect(x,0,2,h)}
  for(let x=0;x<w;x+=64){g.fillStyle='#ab7a5269';g.fillRect(x,0,2,h);g.fillStyle='#fffeef';g.fillRect(x+3,0,3,h)}
  for(let i=0;i<1200;i++){g.fillStyle='#543c230e';g.fillRect(r()*384,r()*384,2,6)}
 })
 const clothMat=c=>M(c,{map:cloth,side:T.DoubleSide,roughness:1})
 return {wood:W(0xc2844c),timber:W(0x744327),cherry:W(0x994e2e),pale:W(0xffce88),edge:M(0x38221d),rope:M(0xbf884f),tar:M(0x241e21),
 metal:M(0x656473,{...relief('steel'),roughness:.36,metalness:.76}),bronze:M(0xf3b04a,{metalness:.58,roughness:.38}),
 wall:M(0xead7b6,{map:tile('medieval_blocks_03',2.5,2.5),...relief('stone',2.5,2.5)}),lime:M(0xfbd8a0,{map:tile('plastered_wall_02'),...relief('stone')}),
 soil:M(0xc79258,{map:tile('plastered_wall_02',7,9),...relief('rock',7,9)}),
 roof:M(0xb65535,{map:tile('roof_tiles_14',2,1),...relief('stone',2,1)}),lead:M(0x4d676a,{...relief('steel')}),
 grass:M(0x879451,{map:tile('plastered_wall_02',8,8),...relief('rock',9,7)}),
 sail:clothMat(0xffe7bd),red:clothMat(0xbf2823),flags:flag,blue:clothMat(0x324578),cream:M(0xffe3b7),dark:M(0x292531)}
}
// Batch static hardware in local space. Animated components are kept outside these batches.
export function pack(root){
 root.updateWorldMatrix(true,true)
 const inv=root.matrixWorld.clone().invert(),sets=new Map()
 root.traverse(m=>{
  if(!m.isMesh||m.material.transparent||m.children.length||!m.geometry.attributes.uv)return
  if(!sets.has(m.material))sets.set(m.material,[])
  sets.get(m.material).push(m)
 })
 for(const [material,arr] of sets){
  if(arr.length<3)continue
  let geos=arr.map(o=>{
   const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
   for(const key of Object.keys(g.attributes))if(!['position','normal','uv'].includes(key))g.deleteAttribute(key)
   return g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld))
  })
  const merged=mergeGeometries(geos)
  arr.forEach(o=>o.removeFromParent());mesh(root,merged,material)
  geos.forEach(g=>g.dispose())
 }
 return root
}
export function painted(o){o.traverse(m=>{if(m.isMesh&&!m.material.transparent){m.castShadow=true;m.receiveShadow=true}});return o}
export function cable(parent,material,points,rad,n=10){
 return mesh(parent,new T.TubeGeometry(new T.CatmullRomCurve3(points),n,rad,6,false),material)
}
export function barrel(p,m,x,y,z,s=1){
 const g=group(p,x,y,z);g.scale.setScalar(s)
 for(const d of [-1,1])cyl(g,m.cherry,0,.45+d*.225,0,d>0?.291:.352,.45,d>0?.352:.291,14)
 for(const [j,r] of [[.06,.306],[.25,.333],[.64,.334],[.84,.306]])cyl(g,m.metal,0,j,0,r,.049,r,14)
 cyl(g,m.pale,0,.904,0,.265,.02,.265,14)
 return g
}
export function tether(g,mat,r){
 const o=cyl(g,mat,0,0,0,r,1,r,9),up=V(0,1,0)
 return (p,q)=>{o.position.lerpVectors(p,q,.5);o.scale.y=p.distanceTo(q);o.quaternion.setFromUnitVectors(up,q.clone().sub(p).normalize())}
}
