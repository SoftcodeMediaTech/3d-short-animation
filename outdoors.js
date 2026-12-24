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
   rgb[k+ch]=255*Math.pow(u/([1.82,.89,.29][ch]+u),.50)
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
 room.background=maps.sky;room.backgroundIntensity=1.31
 room.backgroundRotation.y=2.0
 room.environment=maps.hdr;room.environmentIntensity=.68;room.environmentRotation.y=2.0
 // Assign outdoor reflections only to the machinery, retaining the cast's lighting.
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
 for(let i=0;i<46;i++){
  const x=-82+3.8*i,z=-31-rnd()*13
  tree(x,0,z,5+rnd()*10)
 }
 for(let j=0;j<22;j++){
  const x=-65+6.2*j
  if(Math.abs(x)>11)tree(x,0,-11.6-rnd()*1.7,4+rnd()*6)
 }
 for(let i=0;i<21;i++)tree(37+rnd()*6,0,-5+i*2.9,4+rnd()*7)
 for(let d of [-1,1])for(let k=0;k<4;k++)tree(d*(d<0?23+7*k:44+6*k),0,6+rnd()*2.5,4+rnd()*3.2)
 const canopy=new T.InstancedMesh(new T.PlaneGeometry(),leaves,crowns.length)
 crowns.forEach(([mat,tint],i)=>{canopy.setMatrixAt(i,mat);canopy.setColorAt(i,tint)})
 const wood=new T.InstancedMesh(new T.CylinderGeometry(.32,1,1,7),bark,trunks.length)
 trunks.forEach((m,i)=>wood.setMatrixAt(i,m))
 canopy.name='tree crowns';wood.name='tree trunks';parent.add(wood,canopy)
}
function road(p){
 const t=tile('asphalt_02',1,3)
 const surf=make({map:t,color:0x858991,roughness:.91,...relief('stone',3,6)})
 const post=enamel(0xd6dbdb,.41,.72),guard=make({color:0x8b969a,metalness:.56,roughness:.38}),mark=make({color:0xebe6d6}),amber=make({color:0xf8b632})
 const at=(a,r,y)=>{
  const bend=Math.max(-1.39,Math.min(1.39,a)),d=10*(a-bend)
  return V(18+C(bend)*r-S(bend)*d,y,14-S(bend)*r-C(bend)*d)
 }
 function ribbon(l,r,y,m,offset=0){
  const g=new T.PlaneGeometry(1,1,1,184),v=g.attributes.position
  for(let i=0;i<v.count;i++){
   const q=2*v.getY(i),a=1.39*q+Math.min(0,q+.56)*16.7,u=v.getX(i)+.5
   g.attributes.uv.setY(i,(a+1.39)/2.78)
   v.setXYZ(i,...at(a,l+(r-l)*u,y+offset*u).toArray())
  }
  g.computeVertexNormals();mesh(p,g,m)
 }
 ribbon(6.3,13.7,.022,surf)
 ribbon(9.964,10.036,.034,amber)
 for(let d of [-1,1]){
  let r=10+d*3.38
  ribbon(r-.05,r+.05,.031,mark)
  const railR=10+d*3.88
  for(let j=-54;j<=13;j++){
   let a=j*.101
   if(j%2===0){
    box(p,post,...at(a,railR,.423).toArray(),.11,.86,.111)
    box(p,amber,...at(a,railR,.93).toArray(),.134,.122,.136)
   }
   for(let y of [.497,.677]){
    const st=at(a,railR,y),end=at(a+.101,railR,y)
    const seg=box(p,guard,...st.clone().lerp(end,.5).toArray(),.105,.196,end.distanceTo(st)+.03)
    seg.rotation.y=Math.max(-1.39,a+.0505)
   }
  }
 }
 for(let a of [-.86,.54]){
  const s=group(p,...at(a,5.64,0).toArray());s.rotation.y=a+.24
  cyl(s,post,0,1.38,0,.052,2.76)
  const label=art(256,256,g=>{
   g.fillStyle='#ffbd24';g.fillRect(0,0,256,256)
   g.strokeStyle='#252322';g.lineWidth=9;g.strokeRect(8,8,240,240)
   g.translate(128,128);g.rotate(-Math.PI/4);g.translate(-128,-128);g.lineWidth=28;g.beginPath();g.moveTo(40,156);g.lineTo(88,99);g.lineTo(136,156);g.stroke()
   g.beginPath();g.moveTo(121,156);g.lineTo(169,99);g.lineTo(217,156);g.stroke()
  })
  const plate=mesh(s,new T.PlaneGeometry(1.22,1.22),make({map:label,side:T.DoubleSide}),0,2.63,.074)
  plate.rotation.z=pi/4
 }
}
export function outdoors(p,mid){
 const rnd=random(9745)
 const meadow=make({color:0x9eda77,map:tile('leafy_grass',34,34),roughness:.98,vertexColors:true})
 meadow.color.setRGB(.49,1.48,.34)
 const ground=new T.PlaneGeometry(440,440,180,180)
 ground.rotateX(-pi/2)
 const v=ground.attributes.position,cols=[]
 for(let i=0;i<v.count;i++){
  let x=v.getX(i),z=v.getZ(i),r=Math.hypot(x*.85,z)
  let h=Math.max(0,Math.min(1,(r-43)/45))
  const w=.82+.115*C(x*.17+z*.1)+.103*S(z*.35+x*.26)+.084*rnd()
  cols.push(w,w,w)
  v.setY(i,-.025+h*(12+8*S(x*.067+z*.046)+5*C(z*.13)+3*C(x*.124)+.85*rnd()))
 }
 ground.setAttribute('color',new T.Float32BufferAttribute(cols,3));ground.computeVertexNormals()
 mesh(p,ground,meadow)
 // Paths through the midway and a gravel service apron along the tracks.
 for(const [z,w,tint] of [[-10.1,5.45,0xb19c80],[0,7.06,0x777267]]){
  const m=make({color:tint,roughness:.98,...relief('rock',90,6),map:tile('asphalt_02',20,2)})
  m.color.multiplyScalar(z===0?4:7)
  box(p,m,0,-.056,z,108,.102,w)
 }
 // Broken stone and tufts around the rail bed, away from the shuttle lane.
 const stone=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),make({roughness:.94}),4300)
 const blade=new T.InstancedMesh(new T.ConeGeometry(1,1,3),make({roughness:.96}),2700)
 const q=new T.Object3D(),rng=random(735)
 for(const item of [stone,blade]){
  for(let i=0;i<item.count;i++){
   const sign=i%2?1:-1,rock=item===stone
   const x=(rng()-.5)*42,z=sign*(rock?3.25+(rng()-.5)*1.11:3.8+rng()*1.47)
   const h=rock?.028+.087*rng():.065+.197*rng()
   q.position.set(x,rock?.004:h*.38,z)
   q.scale.set(rock?h*1.51:.026,rock?h*.67:h,rock?h:.035)
   q.rotation.set(rng()*.51,rng()*tau,rng()-.5)
   q.updateMatrix();item.setMatrixAt(i,q.matrix)
   item.setColorAt(i,new T.Color(rock?0x9e8c7a:0x79ab32).multiplyScalar(.35+rng()*1.25))
  }
  item.receiveShadow=true;item.castShadow=true;p.add(item)
 }
 road(p);grove(mid,rnd)
}
