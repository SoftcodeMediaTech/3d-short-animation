import {T,V,group,box,cyl,rod,mesh,art,pi,random,flat,ease} from './king/studio.js'
import {lumber,batch} from './outside.js'
const {sin,cos}=Math
const mat=opts=>new T.MeshStandardMaterial({roughness:.94,...opts})
function stitch(texture,a,b){
 texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.repeat.set(a,b);texture.anisotropy=4
 return texture
}
// Broken up patches of dry earth and different heights of grass. The
// mask is evaluated in world coordinates so blade roots match the soil.
const noiseSeed=random(17261),lut=Array.from({length:16384},()=>noiseSeed()*2-1)
function noise(x,z){
 const i=Math.floor(x),j=Math.floor(z)
 const f=(a,b)=>lut[(a&127)+128*(b&127)]
 const a=ease(0,1,x-i),b=ease(0,1,z-j)
 return ((1-a)*f(i,j)+a*f(i+1,j))*(1-b)+((1-a)*f(i,j+1)+a*f(i+1,j+1))*b
}
function cover(x,z){
 const turf=noise(x*.57,z*.51)*1.35+.87*noise(x*1.18,z*1.31)+.55*noise(x*3.4,z*2.69)+.42*noise(x*6.45,z*5.77)
 return turf+.34-.85*Math.exp(-((Math.abs(x+2.6)-.79)**2)*9)+.92*ease(7,10,Math.abs(x))+.87*ease(13,17,Math.abs(z-91))
}
export function clearing(early){
 const rand=random(9863)
 const dirt=stitch(art(1024,1024,(g,w)=>{
  g.fillStyle='#b57d48';g.fillRect(0,0,w,w)
  for(let k=0;k<650;k++){
   const x=rand()*w,y=rand()*w,r=rand()*79+4
   const grad=g.createRadialGradient(x,y,0,x,y,r)
   grad.addColorStop(0,['#85452267','#efc7858d','#7851346b','#db986377'][k%4]);grad.addColorStop(1,'#a26d3e00')
   g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r)
  }
  for(let j=0;j<54000;j++){g.fillStyle=['#49351d66','#ffe3b588','#411e0a45','#ffc68569'][j%4];g.fillRect(rand()*w,rand()*w,1+rand()*4,1+rand()*2)}
 }),5,8)
 const grid=new T.PlaneGeometry(24,38,168,268);grid.rotateX(-pi/2)
 const pos=grid.attributes.position,col=[]
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i)+91,u=T.MathUtils.smoothstep(cover(x,z),-.71,1.32)
  const margin=Math.hypot(x/11.54,(z-91)/18.72)
  const edge=ease(.63,.948,margin+.161*noise(x*.32,z*.36))
  const green=.83+.16*noise(x*.51,z*.51)
  pos.setY(i,-.038*edge)
  col.push((1.08-.87*u)*(1-edge)+.24*green*edge,(.97+.32*u)*(1-edge)+1.17*green*edge,(.89-.71*u)*(1-edge)+.29*edge)
 }
 grid.setAttribute('color',new T.Float32BufferAttribute(col,3))
 mesh(early,grid,mat({map:dirt,bumpMap:dirt,bumpScale:.014,vertexColors:true}),0,-.006,91)
 const points=[],colors=[],palette=[0x659424,0x81b52b,0x507322,0x97be2f,0x537825,0xb0c13f].map(c=>new T.Color(c))
 function tuft(x,z,h,n){
  const tint=palette[~~(rand()*palette.length)]
  const v=.7+.55*rand()
  for(let b=0;b<n;b++){
   const a=rand()*6.283,dx=cos(a),dz=sin(a),j=.084*rand(),X=x+dx*j,Z=z+dz*j
   const W=.012+rand()*.013,H=h*(.44+.55*rand()),k=.03+H*rand()*.66
   points.push(X-W*dz,-.011,Z+W*dx,X+W*dz,-.011,Z-W*dx,X+k*dx,H,Z+k*dz)
   for(let f of [.31,.5,1.68])colors.push(tint.r*v*f,tint.g*v*f,tint.b*v*f)
  }
 }
 for(let i=0;i<36900;i++){
  const x=rand()*21-10.5,z=73+rand()*36,u=cover(x,z)
  if(u<rand()*1.02-.52||Math.hypot(x/11.55,(z-91)/18.8)+.16*noise(x*.32,z*.36)>1.02)continue
  tuft(x,z,.076+rand()*.17+.058*u,6)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
 const grass=mesh(early,geo,mat({vertexColors:true,side:T.DoubleSide}));grass.castShadow=true
 const rock=new T.DodecahedronGeometry(1)
 for(let i=0;i<1100;i++){
  const x=rand()*18-9,z=74+rand()*31
  if(cover(x,z)>.4)continue
  const o=mesh(early,rock,[0xb59269,0xa56438,0x735945,0xc3ad8b][i%4],x,.002,z)
  o.scale.setScalar(.011+rand()**2*.069);o.scale.y*=.46;o.scale.z*=1.43;o.rotation.y=rand()*pi
 }
}
// Furrows, headlands, baled hay and a receding utility line give the aerial
// shot stable, familiar units of scale even during the flight.
export function valley(room,road){
 const p=group(room),rng=random(187)
 const rows=stitch(art(512,512,(g,w)=>{
 g.fillStyle='#e3daae';g.fillRect(0,0,w,w)
 for(let x=0;x<w;x+=32){
  const grad=g.createLinearGradient(x,0,x+32,0)
  for(let [a,c] of [[0,'#8d7947'],[.19,'#d3c886'],[.5,'#fffee6'],[.83,'#c4b277'],[1,'#8d7947']])grad.addColorStop(a,c)
  g.fillStyle=grad;g.fillRect(x,0,32,w)
 }
 for(let i=0;i<24000;i++){g.fillStyle=i%2?'#503a215c':'#ffffc366';g.fillRect(w*rng(),w*rng(),1+3*rng(),1+7*rng())}
 }),3,2)
 const crops=[0xd6b345,0x89b33f,0xf5c243,0x9fbc57,0xae743b,0x629235].map(color=>mat({map:rows,color,bumpMap:rows,bumpScale:.036}))
 const hay=mat({map:rows,color:0xebba63}),wood=lumber()
 for(let d of [-1,1]){
  for(let k=0;k<4;k++)for(let j=0;j<11;j++){
   const inner=k===0,from=inner?(j<2||j>4&&j<8?10.8:34):61+(k-1)*32
   const w=inner?58-from:30,depth=24.3,z=19+j*26.6
   flat(p,crops[(j*3+k*5+Math.floor(rng()*5))%6],d*(from+w*.5),-.019,z,w,depth).rotation.x=-pi/2
   if(j%2===0&&k===1)for(let i=0;i<6;i++){
    const a=group(p,d*(from+4+rng()*21),.88,z+rng()*22-11)
    cyl(a,hay,0,0,0,.89,1.92,.89,16).rotation.z=1.57
   }
  }
  for(let z of [26,34,152,168,187]){
   const a=group(p,d*(13+rng()*5),.76,z)
   a.rotation.y=rng()*2
   cyl(a,hay,0,0,0,.76,1.54,.76,28).rotation.z=pi/2
   for(let q of [-1,1])cyl(a,0x93642d,q*.49,0,0,.769,.039,.769,28).rotation.z=pi/2
  }
  for(let start of [32,138]){
   for(let i=0;i<5;i++){
    const z=start+14*i,x=d*(start===32?16.8:8.7)
    if(start===32&&i>=2)continue
    cyl(p,wood,x,3.6,z,.094,7.2,.167,8)
    box(p,wood,x,6.88,z,1.72,.145,.144)
    for(let a of [-.68,.68]){
     cyl(p,0x425460,x+a,7.045,z,.074,.22)
     if(i===(start===32?1:4))continue
     const pt=t=>V(x+a,7.153-1.97*t*(1-t),z+t*14)
     for(let k=0;k<6;k++)rod(p,0x303237,pt(k/6),pt((k+1)/6),.014)
    }
   }
  }
  for(let i=0;i<17;i++){
   const x=d*(22+9.3*i),z=267+rng()*19,h=6+8*rng()
   box(p,[0xf6b889,0xffcb7e,0xe4956b][i%3],x,h/2,z,8.9,h,7.8)
   for(let j=0;j<3;j++)box(p,0x44647c,x,h-.94-1.72*j,z-3.91,7.8,.94,.03)
   for(let q of [-1,1])box(p,0xa64029,x+q*2.18,h+.96,z,5.1,.29,8.6).rotation.z=-q*.44
  }
 }
 // Verge wildflowers, gravel and bands of short grass around the paved shoulders.
 const gravel=group(room);gravel.name="ballast"
 const grass=[],rgb=[],stones=new T.DodecahedronGeometry(1)
 for(let i=0;i<13100;i++){
   const z=8+rng()*227,d=i%2?1:-1
   if(z<23&&d<0||z>109&&z<131&&d>0)continue
   const x=road(z)+d*(4.51+rng()**2*3.3)
   if(i%5===0){
    const o=mesh(gravel,stones,[0x745649,0xb49275,0xe1c49b,0x6e665b][i%4],road(z)+d*(3.96+rng()*.527),-.011,z)
    o.scale.setScalar(.026+rng()**2*.083);o.scale.y*=.55;o.rotation.y=z
   }
   const c=new T.Color([0x95b520,0x759124,0x506c1b,0x82b332,0xbb9c40,0x75a726][~~(rng()*6)])
   const h=.079+.14*rng()+.066*noise(x,z)
   for(let l=0;l<5;l++){
    const a=6.28*rng(),s=sin(a),v=cos(a),X=x+s*.047,Z=z+v*.047
    grass.push(X-v*.022,-.036,Z+s*.022,X+v*.022,-.036,Z-s*.022,X+s*.088,h*(.66+.45*rng()),Z+v*.088)
    for(let f of [.26,.44,1.61])rgb.push(c.r*f,c.g*f,c.b*f)
   }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(grass,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals()
 const verge=group(room)
 mesh(verge,geo,mat({side:T.DoubleSide,vertexColors:true}))
 verge.name='verge'
 batch(gravel);batch(p)
}
