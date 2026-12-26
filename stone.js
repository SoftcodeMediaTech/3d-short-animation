import {T,V,group,mesh,art,random,pi,tau} from './king/studio.js'
import {tile} from './textures.js'
const {sin,cos,hypot}=Math
export function surface(name,tint,gain,repeat=1,aspect=repeat,strength=.97){
 const map=key=>tile(name+'_'+key,repeat,aspect)
 return new T.MeshStandardMaterial({map:map('Diffuse'),normalMap:map('nor_gl'),normalScale:new T.Vector2(strength,strength),
  roughnessMap:map('Rough'),roughness:1,color:new T.Color(tint).multiplyScalar(gain)})
}
// Each block face gets the same texel density, even on narrow moldings.
export function masonry(root,materials){
 const geoCache=new Map()
 root.traverse(o=>{
  if(!materials.includes(o.material)||!o.geometry?.isBoxGeometry&&o.geometry?.type!=='BoxGeometry')return
  const key=o.geometry.uuid
  if(!geoCache.has(key)){
   const g=o.geometry.clone(),{position:a,normal:n,uv}=g.attributes
   const {width:w,height:h,depth:d}=g.parameters
   for(let i=0;i<a.count;i++){
    const u=n.getX(i)?a.getZ(i):a.getX(i),v=n.getY(i)?a.getZ(i):a.getY(i)
    uv.setXY(i,(u+w*.78+d)/3.55,(v+h*.5)/3.55)
   }
   geoCache.set(key,g)
  }
  o.geometry=geoCache.get(key)
 })
}
// Layered, band-limited turbulence. Four separate cuts of each type of stone.
export function slab(light,k){
 const rand=random(503+k*390),grid=Float32Array.from({length:65536},()=>rand()-.5)
 const lerp=(x,y,t)=>x+(y-x)*t*t*(3-2*t)
 function noise(u,v){
  let a=Math.floor(u),b=Math.floor(v),i=(a+b*256)&65535
  return lerp(lerp(grid[i],grid[(i+1)&65535],u-a),lerp(grid[(i+256)&65535],grid[(i+257)&65535],u-a),v-b)
 }
 const tone=light?220:36
 const map=art(512,512,(g,w,h)=>{
  const im=g.createImageData(w,h);if(!im)return
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=x/w,v=y/h
   let twist=0
   for(let a=2;a<=128;a*=2)twist+=noise(u*a,v*a)/a
   const l=Math.abs(sin(9*(u-.53*v+twist)+k*7)),grain=rand()
   const vein=Math.exp(-l*16)*.25+Math.exp(-l*61)*.56
   const m=tone+(light?twist*59-76*vein+grain*6:twist*57+vein*52+grain*17+55*(grain>.975))
   im.data.set([m+(light?7:-7),m,m+(light?-4:6),255],4*(y*w+x))
  }
  g.putImageData(im,0,0)
 })
 return new T.MeshStandardMaterial({userData:{tone},map,bumpMap:map,bumpScale:light?.012:.032,roughness:light?.29:.59,metalness:.026,envMapIntensity:.45})
}
export function ridge(o){
 for(let j=0;j<2;j++){
 const g=new T.PlaneGeometry(188,44,144,36),a=g.attributes.position
 const rnd=random(731+j)
 for(let i=0;i<a.count;i++){
  let x=a.getX(i),z=a.getY(i),u=(22-Math.abs(z))/22
  a.setXYZ(i,x,-3+u*(12+4*sin(.13*x+j*3)+3*sin(x*.4+z*.26)+2.9*rnd()+j*6),z-94-j*29)
 }
 g.computeVertexNormals();mesh(o,g,surface('rocky_terrain_02',0xffc796,1.37,18,5))
 }
}
