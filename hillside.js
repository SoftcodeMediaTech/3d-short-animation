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
const card=new T.PlaneGeometry()
function crownTexture(rnd){
 return art(384,384,g=>{
  for(let i=0;i<44;i++){
   const a=rnd()*tau,r=Math.sqrt(rnd())*134,x=192+cos(a)*r,y=192+sin(a)*r*.86
   const tint=rnd()*.32+.8-y*.0015
   for(let j=0;j<105;j++){
    const b=rnd()*tau,l=rnd()**.6*49,k=tint*(.44+.8*rnd()-.31*sin(b))
    g.fillStyle='rgb('+Math.round(125*k)+','+Math.round(168*k+16)+','+Math.round(47*k+13)+')'
    g.beginPath();g.ellipse(x+cos(b)*l,y+sin(b)*l,4+rnd()*7,2.3+rnd()*3.6,b+rnd(),0,tau);g.fill()
   }
  }
 })
}
function orchard(o,rnd){
 const shades=[0xa3bb7b,0xeeffaa,0xb6e97c,0xf5ffde].map(color=>new T.MeshLambertMaterial({map:crownTexture(rnd),color,side:T.DoubleSide,alphaTest:.46,emissive:0x102009}))
 const bark=surface('brown_mud_rocks_01',0xf3b48b,1.62,1,2,.63)
 const branchGeo=new T.CylinderGeometry(.51,1,1,7)
 function limb(p,a,b,r){
  const v=b.clone().sub(a),stem=mesh(p,branchGeo,bark,...a.clone().lerp(b,.5).toArray())
  stem.scale.set(r,v.length(),r);stem.quaternion.setFromUnitVectors(V(0,1,0),v.normalize())
 }
 function leaves(p,x,y,z,w,h,d){
  const k=mesh(p,card,shades[d],x,y,z)
  k.rotation.set(-.12-rnd()*.69,rnd()*pi-pi/2,(rnd()-.5)*.94,'YXZ');k.scale.set(w,h,1)
 }
 function tree(x,z,h){
  const t=group(o,x,-.04,z),base=V(.02,.37,.03)
  t.scale.setScalar(h)
  limb(t,V(0,-.02,0),base,.043)
  for(let i=0;i<9;i++){
   const a=2.4*i+.31*rnd(),r=.14+rnd()*.26,tip=V(r*cos(a),.57+.042*i,r*sin(a)),elbow=tip.clone().lerp(base,.5)
   elbow.y-=.063;limb(t,base,elbow,.021);limb(t,elbow,tip,.013)
   for(let j=0;j<4;j++){
    const v=tip.clone().add(V(.126*cos(1.7*j),rnd()*.125,.126*sin(1.7*j)))
    limb(t,tip,v,.007)
    for(let k=0;k<3;k++)leaves(t,v.x,v.y+.055*k,v.z,.43,.36,k===0?0:1+Math.floor(rnd()*3))
   }
  }
 }
 for(const pos of [[-9.17,-4.9,5.15],[12.84,-8.1,5.4],[-14,-11,6.25],[13,-1,5],[-13.5,6,5.3],[7,-14,4.7],[-8,-17,5],[11,8,6],[-14,-3,5.2],[11,-16,5]])tree(...pos)
 return leaves
}
// A small tree in the middle distance has a connected trunk and a lit and shaded side.
// Its broad face points at the centre of the terrace, never edge-on along the sightline.
function copses(o){
 const rand=random(26343),styles=[]
 for(let k=0;k<5;k++){
  const map=art(256,256,g=>{
   g.strokeStyle='#513e2c'
   for(let i=0;i<9;i++){
    const x=55+rand()*145,y=46+rand()*78
    g.beginPath();g.moveTo(128,248);g.lineTo(129,170);g.lineTo(x,y);g.lineWidth=4;g.stroke()
   }
   for(let j=0;j<44;j++){
    const a=rand()*tau,r=rand()**.64,cx=128+cos(a)*r*94,cy=93+sin(a)*r*63
    const shade=.96-(cx+cy)*.00185+.24*rand()
    for(let i=0;i<68;i++){
     const b=rand()*tau,l=rand()**.6*29,u=shade*(.71+.43*rand()-.19*sin(b))
     g.fillStyle='rgb('+Math.round(101*u)+','+Math.round(148*u)+','+Math.round(56*u)+')'
     g.beginPath();g.arc(cx+l*cos(b),cy+l*sin(b),3+rand()*4,0,tau);g.fill()
    }
   }
  })
  styles.push(new T.MeshBasicMaterial({map,alphaTest:.45,color:k%2?0xc4e5c7:0xfcffd5}))
 }
 return (x,y,z,s,t)=>{
  const b=mesh(o,card,styles[Math.floor(rand()*5)],x,y+s*.26,z)
  b.rotation.y=-t
  b.scale.set(s*(.66+.41*rand()),s*(.89+rand()*.39),1)
 }
}
export function hills(o){
 const rnd=random(8912),leaves=orchard(o,rnd),distant=copses(o)
 const ridge=surface('rocky_terrain_02',0xc5ffd5,2.68,13,1.6,1.45)
 ridge.vertexColors=true;ridge.side=T.DoubleSide
 for(let i=0;i<5;i++){
  const geo=new T.PlaneGeometry(1,1,i<2?394:262,i<2?41:22),a=geo.attributes.position,cols=[]
  for(let j=0;j<a.count;j++){
   const t=a.getX(j)*tau,v=a.getY(j)+.5,r=22+23*i+v*26
   const spine=7+i*2.42+4.06*sin(t*6+2*i)+2.35*sin(t*13+7*i)+1.18*sin(t*21)-15*Math.exp(-(((t-1.70)/.39)**2))
   const folds=sin(t*39+v*3)+.59*sin(t*57+v*5)+.3*sin(t*95-v*22)+.16*cos(t*141+v*32)
   const y=-14+v*(14+spine)+1.65*sin(t*11+v*6)+1.13*cos(t*24-4*v)+folds*.69+.56*rnd()
   const x=r*sin(t),z=-r*cos(t)
   a.setXYZ(j,x,y,z)
   const c=new T.Color([0xe7ffc4,0xc0e3c9,0x9eb5c9,0x9da5c5,0xa5becd][i]).lerp(new T.Color(0xffc998),Math.max(0,folds)*.39).multiplyScalar(.8+.34*rnd()+.16*sin(t*51)+.12*sin(t*86+v*11))
   cols.push(c.r,c.g,c.b)
   if(i<2&&v>.23&&t>-.91&&t<2.86&&rnd()<.171+.134*sin(t*23+v*6)){
    distant(x,y,z,.86+1.48*rnd(),t)
   }
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals();mesh(o,geo,ridge)
 }
 // The worn strip bends through the grass. Shared height function for roots and gravel.
 const height=(x,z)=>-.029-.48*Math.max(0,hypot(x,z*.68)-16)
 const border=(x,z)=>Math.min(1.53-.33*sin(x*1.31)+.12*cos(x*4)-z,z+2.29+.36*sin(x*1.4),x+3.52,5.74-x)
 const path=(x,z)=>Math.max(border(x,z),1.64-Math.abs(x+sin(z*.46)*.85),1.66-Math.abs(z+4.58))
 function floor(mat,w,d,n,func){
  const g=new T.PlaneGeometry(1,1,n,n),{position:a,uv}=g.attributes,colors=[]
  for(let j=0;j<a.count;j++){
   const x=a.getX(j)*w,z=-a.getY(j)*d
   const [xx,yy,zz,c]=func(x,z)
   a.setXYZ(j,xx,yy,zz);uv.setXY(j,xx,-zz);colors.push(c.r,c.g,c.b)
  }
  mat.vertexColors=true
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();mesh(o,g,mat)
 }
 floor(surface('leafy_grass',0xffffff,1.66,.21,.21,.89),68,68,186,(x,z)=>{
  const wear=Math.min(1,Math.max(0,path(x,z)+.4+.41*rnd()))
  const c=new T.Color(0x94f463).lerp(new T.Color(0xffc489),wear).multiplyScalar(.84+.19*sin(3*x+2*z)+.27*rnd())
  return [x,height(x,z),z,c]
 })
 floor(surface('grassy_cobblestone',0xffe1be,1.86,.39,.39,1.21),9.26,3.82,62,(x,z)=>{
  x+=1.11+.115*sin(z*8)+.062*rnd()
  z+=-.38-.33*sin(x*1.31)+.12*cos(x*4)+.086*rnd()
  let f=Math.min(1,Math.max(0,2*border(x,z)))
  return [x,-.003-.034*(1-f)**3,z,new T.Color(0xc0be73).lerp(new T.Color(0xfff7ed),f).multiplyScalar(.87+.19*rnd())]
 })
 const gravel=surface('brown_mud_rocks_01',0xffdfa9,2.69,.78,.78,.93)
 floor(gravel,3.4,14.7,55,(x,z)=>{
  z-=5.51
  return [x-sin(z*.46)*.85+.22*(rnd()-.5),-.014-.022*(Math.abs(x)/1.7)**5,z,new T.Color(0xffe5b4).multiplyScalar(.66+.51*rnd())]
 })
 const rock=new T.IcosahedronGeometry(1,0)
 const chips=[0xffdbb1,0xe4ab79,0xb08771,0xa59470].map(c=>surface('sandstone_blocks_05',c,1.03,.15,.17,.84))
 for(let j=0;j<2430;j++){
  const x=rnd()*26-13,z=5-rnd()*22,d=path(x,z)
  if((Math.abs(x)<7.2&&Math.abs(z+4.58)<1.61)||(z< -6.05&&Math.abs(x)>2.9&&z> -11.53)||border(x,z)>-.05||Math.hypot(x-4.63,z+1.63)<1.01)continue
  const r=.012+rnd()**4*(d>.14?.039:d>-.57?.105:.38)
  const m=mesh(o,rock,chips[j%4],x,height(x,z)+.019,z)
  m.scale.set(r,r*(.3+rnd()*.57),r*.82);m.rotation.y=j
 }
 // Bent blades, broad at the shaded crown and tapered in the sun.
 const verts=[],colors=[]
 for(let n=0;n<5300;n++){
  const x=rnd()*26-13,z=rnd()*20-15,d=path(x,z)
  if(border(x,z)>-.04||(z< -6.05&&Math.abs(x)>2.9&&z> -11.53)||Math.hypot(x-4.63,z+1.63)<1.01||d>.1||d>0&&rnd()<.53||rnd()<.21*sin(2*x+z)+.14)continue
  const h=(.064+.25*rnd())*(d>-.32?.59:1),c=new T.Color().setHSL(.19+rnd()*.081,.69,.29+rnd()*.23)
  for(let j=0;j<13;j++){
   const t=rnd()*tau,v=rnd()*.132,u=x+v*cos(t),w=z+v*sin(t),y=height(u,w)-.006
   const l=h*(.57+rnd()*.82),dx=l*cos(t)*.61,dz=l*sin(t)*.61,r=.009+.012*rnd()
   const ax=r*sin(t),az=-r*cos(t)
   verts.push(u-ax,y,w-az,u+ax,y,w+az,u+dx,y+l,w+dz)
   for(let k of [.32,.44,1.62])colors.push(c.r*k,c.g*k,c.b*k)
  }
 }
 const blades=new T.BufferGeometry()
 blades.setAttribute('position',new T.Float32BufferAttribute(verts,3));blades.setAttribute('color',new T.Float32BufferAttribute(colors,3));blades.computeVertexNormals()
 mesh(o,blades,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x172204}))
 return leaves
}
