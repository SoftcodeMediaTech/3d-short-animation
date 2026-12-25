import {T,V,mesh,group,cyl,rod,random,art,pi,tau} from './king/studio.js'
import {M,C,S,pack} from './bahan.js'
import {tile} from './textures.js'

// Maps are in linear space for normals, sRGB for the stone and grass albedo.
export function finish(key,u,v,gain=1){
 const map=tile(key,u,v)
 const normalMap=tile(key+'_nor',u,v)
 return {map,normalMap,normalScale:new T.Vector2(gain,gain)}
}
export function slopeMaterial(){
 const mat=M(0xffffff,{...finish('rocky_terrain_02',6,10,.85),vertexColors:true,roughness:.96})
 const dry=tile('aerial_grass_rock',6,10)
 const crag=tile('rock_face_03',6,10)
 mat.onBeforeCompile=s=>{
  s.uniforms.dryField={value:dry};s.uniforms.limestone={value:crag}
  s.vertexShader='varying vec3 landPoint;varying float levelness;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n landPoint=position;levelness=normal.y;')
  s.fragmentShader='varying vec3 landPoint; varying float levelness;uniform sampler2D dryField; uniform sampler2D limestone;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   vec2 uv2d=vMapUv+vec2(.018*sin(landPoint.x*.72),.021*cos(landPoint.z*.73));
   vec3 grass=texture2D(map,uv2d).rgb*vec3(1.55,2.13,2.15);
   vec3 field=texture2D(dryField,uv2d*1.93).rgb*vec3(1.1,1.39,1.05);
   float blend=.4+.19*sin(.7*landPoint.x+.31*landPoint.z)+.14*cos(.67*landPoint.z-.18*landPoint.x);
   vec2 faceUV=vec2(.125*landPoint.x+.076*landPoint.z,.18*landPoint.y+.06*landPoint.z);
   float cliffs=1.-smoothstep(.38,.67,levelness+.17*(field.r-.34));
   vec3 ground=mix(grass,field,blend);
   diffuseColor.rgb*=mix(ground,texture2D(limestone,faceUV).rgb*1.33,cliffs);
  `)
 }
 return mat
}
const variants=[]
export function boulder(variant){
 const k=Math.abs(variant|0)%9
 if(variants[k])return variants[k]
 const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),y=p.getY(j),z=p.getZ(j)
  const d=1+.175*C(x*4+z*5+k)*S(y*5+z*2)+.066*C(y*17+x*3+k)
  p.setXYZ(j,x*d+.137*y,y*d*.85-.095*C(x*3),z*d)
 }
 g.computeVertexNormals()
 for(let i=0;i<p.count;i++){
  const n=g.attributes.normal
  const v=V(n.getX(i),n.getY(i),n.getZ(i)).lerp(V(p.getX(i),p.getY(i),p.getZ(i)).normalize(),.68).normalize()
  n.setXYZ(i,v.x,v.y,v.z)
 }
 return variants[k]=g
}
// Branched, cut-out foliage in several planes through each crown.
// Irregular clumps and a darker core give the leaves depth in the aerial views.
let foliage,grassMat
function canopyMap(){
 if(foliage)return foliage
 const f=random(4690)
 const tex=art(512,512,g=>{
  for(let i=0;i<68;i++){
   const a=tau*f(),x=256+176*S(a)*Math.sqrt(f()),y=256+176*C(a)*Math.sqrt(f())
   g.strokeStyle='#756444';g.lineWidth=3;g.beginPath();g.moveTo(256,256);g.lineTo(x,y);g.stroke()
   for(let j=0;j<129;j++){
    const dir=tau*f(),r=71*Math.sqrt(f()),v=.44+.41*f()+.144*(1-y/512)
    g.fillStyle='rgb('+[204,234,143].map(k=>Math.round(k*v)).join(',')+')'
    g.beginPath();g.ellipse(x+r*S(dir),y+r*C(dir),4+f()*10,2+f()*4,dir+.77*f(),0,tau);g.fill()
   }
  }
 })
 tex.anisotropy=2;return foliage=tex
}
function gladeMap(){
 if(grassMat)return grassMat
 const r=random(339)
 const tex=art(256,256,g=>{
  for(let i=0;i<153;i++){
   const x=19+211*r(),w=1+3*r(),d=(r()-.5)*78,y=24+159*r()
   g.fillStyle=['#888145','#d8c074','#b4ba60','#948e44','#888d46'][i%5]
   g.beginPath();g.moveTo(x,256);g.quadraticCurveTo(x+d*.29,211,x+d,y);g.lineTo(x+w,256);g.fill()
  }
 })
 return grassMat=M(0xdad791,{map:tex,side:T.DoubleSide,alphaTest:.42})
}
const cache=new Map()
function leaves(c){
 if(cache.has(c))return cache.get(c)
 const material=M(c,{map:canopyMap(),side:T.DoubleSide,alphaTest:.36,roughness:.95})
 cache.set(c,material)
 return material
}
const sprays=[]
function sprig(seed){
 const k=seed%11
 if(sprays[k])return sprays[k]
 const r=random(2301+k)
 const p=[],n=[],uv=[],idx=[]
 for(let i=0;i<7;i++){
  const a=i*2.39996+r()*.34,q=i<4?.41:.59
  const x=S(a)*q,z=C(a)*q,y=(i-3)*.164
  const w=.85+r()*.27,h=.637+.38*r()
  for(let d of [-1,1])for(let s of [-1,1]){
   const u=x+s*w*C(a)-d*.217*S(a),v=y+h*d,b=z-s*w*S(a)-d*.217*C(a)
   p.push(u,v,b)
   n.push(S(a)*.55,.83,C(a)*.55)
   uv.push((s+1)*.5,(d+1)*.5)
  }
  const j=4*i;idx.push(j,j+1,j+2,j+2,j+1,j+3)
 }
 const g=new T.BufferGeometry()
 for(const [key,arr,size] of [['position',p,3],['normal',n,3],['uv',uv,2]])g.setAttribute(key,new T.Float32BufferAttribute(arr,size))
 g.setIndex(idx)
 return sprays[k]=g
}
const tones=[0x698048,0x9caa51,0x577742,0x7e934e,0x405e38,0x94a35e,0x6c8a44]
export function crown(p,x,y,z,w,h,d,a,tone){
 const v=mesh(p,sprig(Math.abs(Math.floor((x+y+z)*43))),leaves(tones[tone%7]),x,y,z)
 v.scale.set(w,h,d);v.rotation.y=a
 return v
}
export function woodland(parent,m,x,y,z,h,kind){
 const seed=Math.abs(Math.floor((x*7+z*31)*37)),r=random(seed+1453)
 const oak=kind>=2,slim=kind===0
 const stem=cyl(parent,m.timber,x,y+.31*h,z,.012*h,.995*h,.041*h,7)
 stem.rotation.z=.046*C(seed)
 const count=slim?4:oak?8:6
 for(let j=0;j<count;j++){
  const a=j*2.39+seed,u=j/count,w=slim?.108-.043*u:oak?.206:.202-.112*u
  const shift=slim?.035:oak?.226-.131*u:.111-.075*u
  const dy=slim?.28+.784*u:oak?.568+.442*u:.351+.624*u
  const X=x+h*shift*S(a),Y=y+h*dy,Z=z+h*shift*C(a)
  if(oak&&j<5)rod(parent,m.timber,V(x,y+h*.363,z),V(X,Y,Z),h*.016)
  crown(parent,X,Y,Z,w*h*(.83+r()*.33),h*(slim?.224:oak?.206:.153),w*h,a,slim?4:oak?(seed%3+j%2*2):2)
 }
}
export function undergrowth(parent,ground){
 const r=random(66284),patch=group(parent),quad=new T.PlaneGeometry(1,1)
 const mat=gladeMap()
 for(let i=0;i<3360;i++){
  const side=i%2?1:-1
  let x=12.4+36*r(),z=-39+side*(2.84+2.01*r())
  if(i%3===0){x=17+18*r();z=-6-23*r()}
  if(i%5===1){x=12+34*r();z=-46-7*r()}
  const y=ground(x,z)
  if(y<.23)continue
  const h=.093+r()*.312
  for(let j=0;j<2;j++){
   const q=mesh(patch,quad,mat,x,y+.281*h,z)
   q.rotation.y=pi*r()+j*1.55;q.rotation.z=(r()-.5)*.38;q.scale.set(h*1.61,h,1)
  }
 }
 pack(patch)
 patch.traverse(o=>{if(o.isMesh)o.receiveShadow=true})
}
