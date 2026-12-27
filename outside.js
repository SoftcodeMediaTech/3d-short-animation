import {T,V,group,mesh,box,cyl,rod,ball,art,pi,tau,random,shadow,basic} from './king/studio.js'
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js'
import {relief} from './studio/environment.js'
const S=Math.sin,C=Math.cos,make=opts=>new T.MeshStandardMaterial(opts)
const maps={}
export async function preload(){
 const load=new T.TextureLoader()
 await Promise.all(['leafy_grass','wood_table_worn','asphalt_02'].map(async key=>{
  const tex=await load.loadAsync('/media/'+key+'.jpg')
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;maps[key]=tex
 }))
 const {data,width:w,height:h}=new RGBELoader().setDataType(T.FloatType).parse(await (await fetch('/media/sky.hdr')).arrayBuffer())
 const rgb=new Uint8Array(w*h*4),env=new Uint16Array(w*h/4)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  let k=(j*w+i)*4
  for(let ch=0;ch<3;ch++){
   const u=data[k+ch]*[1.12,1.13,1.16][ch]
   rgb[k+ch]=255*Math.pow(u/([2.23,.698,.21][ch]+u),.50)
   if(!(j%4||i%4)){
    const a=(j/4*w/4+i/4)*4
    env[a+ch]=T.DataUtils.toHalfFloat(j<h/2?Math.min(16,u):[.11,.132,.066][ch]);env[a+3]=15360
   }
  }
  rgb[k+3]=255
 }
 const sky=new T.DataTexture(rgb,w,h),hdr=new T.DataTexture(env,w/4,h/4,T.RGBAFormat,T.HalfFloatType)
 for(const t of [sky,hdr]){t.flipY=true;t.mapping=T.EquirectangularReflectionMapping;t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true}
 sky.colorSpace=T.SRGBColorSpace;maps.sky=sky;maps.hdr=hdr
}
function tile(key,x=1,y=x){
 if(!maps[key])return null
 const t=maps[key].clone();t.repeat.set(x,y);t.needsUpdate=true;return t
}
export function lighting(room,cast){
 if(!maps.sky)return
 room.background=maps.sky;room.backgroundIntensity=1.043
 room.backgroundRotation.y=2.0
 room.environment=maps.hdr;room.environmentIntensity=.68;room.environmentRotation.y=2.0
 // Assign outdoor reflections only to the machinery, retaining the cast's lighting.
 cast.traverse(o=>{
  if(o.isMesh && (o.material.isMeshPhysicalMaterial || o.material.metalness>.7))reflective.add(o.material)
 })
 for(let m of reflective){m.envMap=maps.hdr;m.envMapIntensity=1.15;m.envMapRotation.y=2}
}
const reflective=new Set()
export function enamel(color,rough=.31,metal=.51){
 const m=make({color,metalness:metal,roughness:rough,...relief('steel')})
 m.normalScale.setScalar(.29)
 reflective.add(m);return m
}
export const timber=make({roughness:.79,color:0xda9761,...relief('oak',3,1)})
export function lumber(){
 if(maps.wood_table_worn&&!timber.map){timber.map=tile('wood_table_worn',1.5,.16);timber.color.setRGB(2.2,2.04,1.67)}
 return timber
}
function grove(parent,rnd){
 // Clusters of overlapping branchlets, with irregular silhouettes and sunlit outer leaves.
 const map=art(384,384,g=>{
  g.clearRect(0,0,384,384)
  for(let q=0;q<154;q++){
   const a=rnd()*tau,r=155*Math.sqrt(rnd()),x=192+C(a)*r,y=192+S(a)*r
   const l=Math.min(248,Math.floor(110+82*rnd()+50*(1-y/380)))
   for(let j=0;j<32;j++){
    const z=rnd()*tau,s=30*rnd(),v=l-42*rnd()
    g.fillStyle='rgb('+v+','+v+','+v+')'
    g.beginPath();g.ellipse(x+C(z)*s,y+S(z)*s,2+rnd()*5,1.9+rnd()*2.6,z,0,tau);g.fill()
   }
  }
 })
 const leaves=make({map,roughness:.97,alphaTest:.49,side:T.DoubleSide})
 const bark=make({color:0x51392b,roughness:.98})
 const crowns=[],trunks=[],temp=new T.Object3D()
 function stem(a,b,r){
  const d=b.clone().sub(a)
  temp.position.lerpVectors(a,b,.5);temp.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize())
  temp.scale.set(r,d.length(),r);temp.updateMatrix();trunks.push(temp.matrix.clone())
 }
 function tree(x,y,z,h){
  const tint=new T.Color([0x57852b,0x668936,0x407334,0x396c37,0x79a135,0x4c7831][Math.floor(rnd()*6)])
  const root=V(x,y-.12,z),joint=V(x+.12,y+.37*h,z)
  stem(root,joint,h*.033)
  for(let k=0;k<7;k++){
   const a=k*2.4+x,r=(.11+rnd()*.16)*h*(1-k*.084)
   const tip=V(x+C(a)*r,y+h*(.47+k*.069),z+S(a)*r)
   stem(joint,tip,h*.016)
   for(let j=0;j<3;j++){
    temp.position.copy(tip);temp.rotation.set((rnd()-.5)*1.36,j*pi/3+rnd()*.52,rnd()*2)
    const s=h*(.35+rnd()*.23)
    temp.scale.set(s,s*.92,1);temp.updateMatrix()
    crowns.push([temp.matrix.clone(),tint.clone().multiplyScalar(.54+.168*k+.39*rnd())])
   }
  }
 }
 for(const d of [-1,1]){
  for(let i=0;i<52;i++)if(i<8||i>14&&i%5<2)tree(d*(42+rnd()*14),0,-32+5*i,7+rnd()*12)
  for(let i=0;i<16&&d<0;i++)tree(-43+6*i,0,117+d*(176+rnd()*10),8+rnd()*8)
  for(let z of [-9,27,76,98,138])tree(d*(24+rnd()*2),0,z,6+rnd()*3)
 }
 // Irregular shelterbelts along parcel boundaries, clear of the route.
 for(const d of [-1,1]){
  for(let j=0;j<12;j++){
   const z=271+89*j+rnd()*45
   for(let i=0;i<3;i++)tree(d*(54+7*i+rnd()*6),0,z+17*rnd(),6+9*rnd())
  }
  for(let k=0;k<4;k++)tree(d*(25+7*k),0,1415+11*rnd(),9+7*rnd())
 }
 for(let i=0;i<23;i++)tree((i-11)*6,0,1468+6*rnd(),10+12*rnd())
 const canopy=new T.InstancedMesh(new T.PlaneGeometry(),leaves,crowns.length)
 crowns.forEach(([mat,tint],i)=>{canopy.setMatrixAt(i,mat);canopy.setColorAt(i,tint)})
 const wood=new T.InstancedMesh(new T.CylinderGeometry(.32,1,1,7),bark,trunks.length)
 trunks.forEach((m,i)=>wood.setMatrixAt(i,m))
 canopy.name='tree crowns';wood.name='tree trunks';parent.add(wood,canopy)
}
export function batch(p){
 p.updateWorldMatrix(true,true)
 const bags=new Map(),inv=p.matrixWorld.clone().invert()
 p.traverse(o=>{
  if(o.isMesh&&!o.material.transparent&&!o.children.length){
   let k=o.geometry.uuid+o.material.uuid
   if(!bags.has(k))bags.set(k,[])
   bags.get(k).push(o)
  }
 })
 for(const bag of bags.values())if(bag.length>=3){
  let inst=new T.InstancedMesh(bag[0].geometry,bag[0].material,bag.length)
  bag.forEach((o,i)=>{inst.setMatrixAt(i,o.matrixWorld.clone().premultiply(inv));o.removeFromParent()})
  p.add(inst)
 }
}
export function land(p){
 const rnd=random(674),meadow=make({map:tile('leafy_grass',68,68),roughness:.98,vertexColors:true})
 meadow.color.setRGB(.49,1.38,.31)
 const ground=new T.PlaneGeometry(710,710,150,150)
 ground.rotateX(-pi/2)
 const v=ground.attributes.position,cols=[]
 for(let i=0;i<v.count;i++){
  let x=v.getX(i),z=v.getZ(i),r=Math.hypot(x,Math.max(0,-z-194)),h=Math.max(0,Math.min(1,(r-159)/111))
  const w=.82+.115*C(x*.17+z*.1)+.103*S(z*.35+x*.26)+.084*rnd()
  cols.push(w,w,w);v.setY(i,-.029+h*(24+12*S(x*.067+z*.046)+5*C(z*.13)+3*C(x*.124)+.85*rnd()))
 }
 ground.setAttribute('color',new T.Float32BufferAttribute(cols,3));ground.computeVertexNormals()
 mesh(p,ground,meadow,0,0,112);grove(p,rnd)
}
export function tar(x,y){
 let m=make({color:0xffffff,roughness:.94,map:tile('asphalt_02',x,y)})
 m.color.setRGB(1.64,1.76,2.11)
 m.bumpMap=m.map;m.bumpScale=.018
 return m
}
