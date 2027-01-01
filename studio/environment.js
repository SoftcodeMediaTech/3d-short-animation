// World-space lighting and tileable surface maps for sets only.
// The cast retains the original 1.3.1 lighting and material library.
import {T,V,random,pi,tau} from '../king/studio.js'
export const sunDirection=V(-5.4,4.7,3.26).normalize()
const clamp=x=>Math.min(1,Math.max(0,x))
const cache=new Map()
function texture(data,w,h,color=false){
 const t=new T.DataTexture(data,w,h,T.RGBAFormat)
 t.wrapS=t.wrapT=T.RepeatWrapping
 t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter
 t.generateMipmaps=true;t.anisotropy=4
 if(color)t.colorSpace=T.SRGBColorSpace
 t.needsUpdate=true
 return t
}
// Interpolated periodic noise stays continuous over repeated UVs.
function noise(seed){
 const rnd=random(seed),table=Float32Array.from({length:65536},()=>rnd()-.5)
 return (x,y,n,m=n)=>{
  x*=n;y*=m
  const i=Math.floor(x),j=Math.floor(y)
  const a=(i%n)&255,b=((i+1)%n)&255,c=((j%m)&255)<<8,d=(((j+1)%m)&255)<<8
  let u=x-i,v=y-j;u*=u*(3-2*u);v*=v*(3-2*v)
  return (table[c+a]*(1-u)+table[c+b]*u)*(1-v)+(table[d+a]*(1-u)+table[d+b]*u)*v
 }
}
export function relief(type='stone',rx=1,ry=1){
 const key=[type,rx,ry].join('/')
 if(cache.has(key))return cache.get(key)
 const s=256,n=noise(351),rnd=random(78),height=new Float32Array(s*s)
 const norm=new Uint8Array(4*s*s),orm=new Uint8Array(norm.length)
 const wood=type==='oak',steel=type==='steel',rock=type==='rock'
 for(let j=0,k=0;j<s;j++)for(let i=0;i<s;i++,k++){
  const x=i/s,y=j/s,a=n(x,y,5),b=n(x,y,15),c=n(x,y,58)
  const micro=rnd()-.5
  const h=wood?n(x,y,5,105)+.39*n(x,y,21,214):steel?.24*n(x,y,160,4):a+.48*b+.31*c+.11*micro
  height[k]=h
  orm[4*k]=Math.round(255*clamp(.97+.09*c+.14*b))
  orm[4*k+1]=Math.round(255*clamp((steel?.81:rock?.93:.83)+.24*a+.13*b+.09*c+.19*micro))
  orm[4*k+2]=orm[4*k+3]=255
 }
 for(let j=0,k=0;j<s;j++)for(let i=0;i<s;i++,k++){
  const dx=height[j*s+((i+1)%s)]-height[j*s+((i+s-1)%s)]
  const dy=height[((j+1)%s)*s+i]-height[((j+s-1)%s)*s+i]
  const scale=rock?1.65:wood?.41:steel?.27:.98
  const inv=1/Math.hypot(dx*scale,dy*scale,1)
  norm[4*k]=128-127*dx*scale*inv;norm[4*k+1]=128-127*dy*scale*inv
  norm[4*k+2]=128+127*inv;norm[4*k+3]=255
 }
 const normalMap=texture(norm,s,s),roughnessMap=texture(orm,s,s)
 for(const t of [normalMap,roughnessMap])t.repeat.set(rx,ry)
 const maps={normalMap,roughnessMap,aoMap:roughnessMap}
 cache.set(key,maps);return maps
}
// Equirectangular HDR illumination in linear space. The exterior background
// and the reflections use the same sky, independent of the camera yaw.
export function radiance(outside){
 const id=outside?'day':'windows'
 if(cache.has(id))return cache.get(id)
 const w=512,h=256,buf=new Uint16Array(4*w*h),n=noise(137)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const u=(i+.5)/w,v=(j+.5)/h,a=u*tau-pi,b=v*pi-pi/2
  const x=Math.cos(a)*Math.cos(b),y=Math.sin(b),z=Math.sin(a)*Math.cos(b)
  let r=.045,g=.041,blue=.059
  if(outside){
   const c=clamp(y*1.76),mu=Math.max(0,x*sunDirection.x+y*sunDirection.y+z*sunDirection.z)
   const sun=45*Math.pow(mu,1300)+1.22*Math.pow(mu,13)
   const clouds=clamp(2.1*(n(u,v,13,45)+.48*n(u,v,35,77)+.26*n(u,v,90,175)-.16))*.36
   r=.036+.53*(1-c)**3+sun+clouds
   g=.19+.47*(1-c)**2+sun*.91+clouds
   blue=.69+.33*(1-c)+sun*.79+clouds
   if(y<-.052){r=.184;g=.084;blue=.078}
  }else{
   // High arched windows, strips of candlelight and a cool stone floor.
   const horizontal=Math.abs(x)
   const pane=Math.abs(horizontal-.53)<.104&&z<0&&y>-.097&&y<.54
   const shaft=Math.abs(z+.23)<.09&&y>.013&&y<.65
   if(pane||shaft){
    const L=pane?3.8:1.65
    r+=L;g+=L*.86;blue+=L*.55
   }
   if(z<-.60&&Math.abs(horizontal-.48)<.045&&Math.abs(y-.09)<.09){r+=13;g+=8.7;blue+=2.4}
   if(y<-.18){r=.108;g=.075;blue=.067}
   if(y>.55){r=.052;g=.071;blue=.12}
  }
  const k=4*(j*w+i)
  buf[k]=T.DataUtils.toHalfFloat(r);buf[k+1]=T.DataUtils.toHalfFloat(g)
  buf[k+2]=T.DataUtils.toHalfFloat(blue);buf[k+3]=15360
 }
 const t=new T.DataTexture(buf,w,h,T.RGBAFormat,T.HalfFloatType)
 t.mapping=T.EquirectangularReflectionMapping;t.magFilter=t.minFilter=T.LinearFilter
 t.needsUpdate=true;t.name=id;cache.set(id,t)
 return t
}
export function lightEnvironment(room,exterior){
 room.environment=radiance(exterior)
 room.environmentIntensity=exterior?.45:.69
 room.userData.exterior=exterior
 if(exterior){room.background=room.environment;room.backgroundIntensity=1.07}
 for(const light of room.children){
  if(light.name==='Sunlight'){
   if(exterior){
    light.target.position.set(0,1,-4)
    light.position.copy(light.target.position).addScaledVector(sunDirection,18)
    Object.assign(light.shadow.camera,{left:-12,right:12,bottom:-9,top:9,near:.3,far:38})
    light.shadow.camera.updateProjectionMatrix()
    light.shadow.mapSize.set(2048,1536)
   }else light.position.set(-4.7,7.1,1.9)
   light.intensity=exterior?4.23:1.24
   light.color.set(exterior?0xffefd9:0xffebc3)
   light.shadow.normalBias=.008
  }
  if(light.isHemisphereLight){
   light.color.set(exterior?0xb2c7ff:0xbbbfe7)
   light.groundColor.set(exterior?0x77547b:0x735956)
   light.intensity=exterior?.51:.48
  }
  if(light.name==='Warm rim')light.intensity=exterior?.2:.44
  if(light.name==='Cool bounce')light.intensity=exterior?.23:.31
 }
}
// Tinted, deformed pebbles with worn corners and dark undersides. The
// smallest chips live on the textured bed instead of individual draw calls.
export function ballast(rail){
 const rand=random(1459),shapeCount=6
 const stone=new T.MeshStandardMaterial({roughness:.88,vertexColors:true})
 const swatches=[0x995f52,0x846468,0xae8174,0x675866,0xbbb2ae,0x6d4040,0xa86146,0x8b8a99].map(x=>new T.Color(x))
 const dummy=new T.Object3D()
 for(let j=0;j<shapeCount;j++){
  const geo=new T.SphereGeometry(1,8,6),v=geo.attributes.position,col=[]
  for(let i=0;i<v.count;i++){
   const x=v.getX(i),y=v.getY(i),z=v.getZ(i)
   const r=1+.096*Math.cos(x*5+j)*Math.sin(4*z+j*1.7)+.071*Math.sin(y*6+z*3+j)
   v.setXYZ(i,(x+.126*z*y)*r,(y+.135*x)*r,z*r)
   const occlusion=.32+.68*clamp(y+.39)
   col.push(occlusion,occlusion,occlusion)
  }
  geo.computeVertexNormals()
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
  const stones=new T.InstancedMesh(geo,stone,1090)
  stones.name='ballast-'+j
  for(let i=0;i<stones.count;i++){
   const z=3-13*rand(),x=-1.9+3.54*rand()
   const t=Math.abs(z-.64*Math.round(z/.64))
   const r=(.018+.052*rand())*(t<.14&&Math.abs(x)<1.34?.52:1)
   dummy.position.set(x,-.151-.017*rand(),z)
   dummy.rotation.set(.65*(rand()-.5),tau*rand(),.61*(rand()-.5))
   dummy.scale.set(r*(.92+.46*rand()),r*(.53+.33*rand()),r*(.8+.54*rand()))
   dummy.updateMatrix();stones.setMatrixAt(i,dummy.matrix)
   stones.setColorAt(i,swatches[Math.floor(rand()*swatches.length)])
  }
  rail.add(stones)
 }
}
