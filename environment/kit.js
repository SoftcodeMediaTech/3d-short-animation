import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {relief} from '../studio/environment.js'
export const pi=Math.PI,V=(...p)=>new T.Vector3(...p),sat=x=>Math.max(0,Math.min(1,x)),ease=(a,b,t)=>{const u=sat((t-a)/(b-a));return u*u*(3-2*u)},lerp=(a,b,u)=>a+(b-a)*u
export function seed(k){return ()=>{k=(1664525*k+1013904223)>>>0;return k/4294967296}}
const materials=new Map(),geos=new Map()
export const mat=(color,roughness=.75,metalness=0,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra})
export const metal=c=>mat(c,.32,.53), paint=c=>mat(c,.42,.18), lit=c=>new T.MeshBasicMaterial({color:c})
export const worn=(c,type='stone',x=2,y=2)=>mat(c,.84,.02,relief(type,x,y))
function material(m){if(m.isMaterial)return m;if(!materials.has(m))materials.set(m,mat(m));return materials.get(m)}
function geo(k,create){if(!geos.has(k))geos.set(k,create());return geos.get(k)}
export function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
export const group=(p,...pt)=>add(p,new T.Group(),...pt)
export function mesh(p,g,m,x,y,z,w=1,h=1,d=1){
 const a=add(p,new T.Mesh(g,material(m)),x,y,z);a.scale.set(w,h,d);a.castShadow=a.receiveShadow=!a.material.transparent&&!a.material.isMeshBasicMaterial;return a
}
export function box(p,m,x,y,z,w,h,d,r=0){
 if(r)return mesh(p,geo(['r',w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,1,r)),m,x,y,z)
 return mesh(p,geo('b',()=>new T.BoxGeometry()),m,x,y,z,w,h,d)
}
export function ball(p,m,x,y,z,w,h=w,d=w,low=false){return mesh(p,geo(low?'i':'s',()=>low?new T.IcosahedronGeometry(1,1):new T.SphereGeometry(1,20,14)),m,x,y,z,w,h,d)}
export function cyl(p,m,x,y,z,r,h,r2=r,n=20){return mesh(p,geo('c'+r2/r+'-'+n,()=>new T.CylinderGeometry(1,r2/r,1,n)),m,x,y,z,r,h,r)}
export function bar(p,m,a,b,r){const q=V(...b).sub(V(...a)),o=cyl(p,m,...V(...a).lerp(V(...b),.5).toArray(),r,q.length(),r,9);o.quaternion.setFromUnitVectors(V(0,1,0),q.normalize());return o}
export function ring(p,m,x,y,z,r,d){return mesh(p,geo('t'+d/r,()=>new T.TorusGeometry(1,d/r,8,32)),m,x,y,z,r,r,r)}
export function texture(w,h,draw){
 const canvas=typeof document==='undefined'?{width:w,height:h}:document.createElement('canvas');canvas.width=w;canvas.height=h
 if(typeof window!=='undefined')draw(canvas.getContext('2d'),w,h)
 const img=new T.CanvasTexture(canvas);img.colorSpace=T.SRGBColorSpace;img.anisotropy=4;return img
}
export function text(c,str,x,y,size,ink,w=1e4){c.fillStyle=ink;c.textBaseline='middle';c.textAlign='center';c.font='900 '+size+'px Arial, sans-serif';c.fillText(str,x,y,w)}
export function sign(p,x,y,z,w,h,draw,angle=0,res=768){
 const map=texture(res,Math.max(64,Math.round(res*h/w)),draw)
 const a=mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}),x,y,z);a.rotation.y=angle;return a
}
export const label=(p,x,y,z,w,h,str,bg,fg,angle=0)=>sign(p,x,y,z,w,h,(c,a,b)=>{c.fillStyle=bg;c.fillRect(0,0,a,b);text(c,str,a/2,b*.53,b*.75,fg,a*.92)},angle)
let fogMap
export function shadow(p,x,z,w,h,y=.005,opacity=.44){
 fogMap??=texture(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#191324ff');g.addColorStop(.42,'#191324a0');g.addColorStop(1,'#19132400');c.fillStyle=g;c.fillRect(0,0,128,128)})
 const m=new T.MeshBasicMaterial({map:fogMap,transparent:true,opacity,depthWrite:false})
 const a=mesh(p,geo('plane',()=>new T.PlaneGeometry()),m,x,y,z,w,h,1);a.rotation.x=-pi/2;return a
}
// Batch repeated stationary objects only. Dynamic parent groups retain their pivots.
export function batch(root){
 root.updateWorldMatrix(true,true)
 const inverse=root.matrixWorld.clone().invert(),groups=new Map()
 root.traverse(o=>{
  if(!o.isMesh||o.material.transparent||o.isInstancedMesh)return
  const k=o.geometry.uuid+o.material.uuid
  if(!groups.has(k))groups.set(k,[])
  groups.get(k).push(o)
 })
 for(const items of groups.values()){
  if(items.length<3)continue
  const a=items[0],inst=new T.InstancedMesh(a.geometry,a.material,items.length)
  inst.castShadow=a.castShadow;inst.receiveShadow=a.receiveShadow
  items.forEach((o,i)=>{inst.setMatrixAt(i,inverse.clone().multiply(o.matrixWorld));o.removeFromParent()})
  root.add(inst);inst.computeBoundingSphere()
 }
}
