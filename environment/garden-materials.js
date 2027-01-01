import * as T from 'three'
import {ease,seed,pi,mat,sat,lerp} from './kit.js'
const tau=2*pi
// A seeded, continuous height field. One evaluation supplies albedo, occlusion,
// micro-normal and roughness for each of the garden's three painted surfaces.
function field(source){
 const table=Float32Array.from({length:65536},source)
 const v=(i,j,n,m)=>table[((i%n+n)%n+((j%m+m)%m)*257)&65535]
 return (u,w,n,m=n)=>{
  const a=u*n,b=w*m,i=Math.floor(a),j=Math.floor(b),f=ease(0,1,a-i),g=ease(0,1,b-j)
  return lerp(lerp(v(i,j,n,m),v(i+1,j,n,m),f),lerp(v(i,j+1,n,m),v(i+1,j+1,n,m),f),g)
 }
}
function painted(size,h,paint,gain){
 if(typeof window==='undefined')return {}
 const w=size,count=w*h,albedo=new Uint8Array(4*count),arm=new Uint8Array(4*count),normals=new Uint8Array(4*count),height=new Float32Array(count)
 const rnd=seed(31799),noise=field(rnd),byte=x=>Math.round(255*sat(x))
 for(let j=0,i=0;j<h;j++)for(let k=0;k<w;k++,i++){
  const [r,g,b,heightAt,rough,ao]=paint((k+.5)/w,(j+.5)/h,noise,rnd)
  albedo.set([byte(r),byte(g),byte(b),255],4*i)
  arm.set([byte(ao),byte(rough),0,255],4*i)
  height[i]=heightAt
 }
 for(let j=0,i=0;j<h;j++)for(let k=0;k<w;k++,i++){
  const x=(height[j*w+(k+w-1)%w]-height[j*w+(k+1)%w])*gain
  const y=(height[Math.max(j-1,0)*w+k]-height[Math.min(h-1,j+1)*w+k])*gain
  const q=.5/Math.hypot(x,y,1)
  normals.set([byte(.5+x*q),byte(.5+y*q),byte(.5+q),255],i*4)
 }
 function map(bytes,color=false){
  const im=new T.DataTexture(bytes,w,h,T.RGBAFormat)
  im.wrapS=T.RepeatWrapping;im.magFilter=T.LinearFilter;im.minFilter=T.LinearMipmapLinearFilter
  im.generateMipmaps=true;im.anisotropy=4;im.needsUpdate=true
  if(color)im.colorSpace=T.SRGBColorSpace
  return im
 }
 const packed=map(arm)
 return {map:map(albedo,true),normalMap:map(normals),aoMap:packed,aoMapIntensity:.85,roughnessMap:packed}
}
const stripe=(x,c,w)=>1-ease(w*.7,w,Math.abs(x-c))
function clay(u,v,n,r){
 const fleck=r(),dust=n(u,v,130,37),mottle=n(u,v,17,6),pour=n(u,v,68,4)
 const pits=(fleck<.018||dust<.062)?1:0
 const salt=ease(.57,.8,pour*.35+mottle*.45+dust*.2)*(1-ease(.05,.49,v))
 const y=v+.0012*Math.sin(8*pi*u)+.0017*(dust-.5)
 const groove=Math.sin(tau*(y*83+n(u,v,8,4)*.6))
 const ring=stripe(y,.655,.005)+stripe(y,.777,.005)
 const phase=u*28,zig=Math.abs((phase-Math.floor(phase))-.5)*2
 const motif=stripe(y,.684+.064*zig,.007)+stripe(y,.735,.008)*stripe(zig,.204,.135)
 const slip=sat((ring+motif)*(.82+.17*dust)),stain=1-.17*ease(.71,.98,pour)*(1-ease(.11,.72,y))
 const light=(.97+.134*(mottle-.5)+.079*(dust-.5)+.053*(fleck-.5)+.012*groove-pits*.15)*stain
 const h=(fleck-.5)*.024+.047*dust+.011*groove+.037*slip-.104*pits+.12*mottle
 return [light*(.81+.14*slip)+.064*salt,light*(.377+.39*slip)+.17*salt,light*(.209+.31*slip)+.197*salt,h,
 .82+.15*(mottle-.5)-.19*slip-.16*(1-stain),.97-.28*pits-.16*stripe(v,.822,.024)]
}
function hosta(u,t,n,r){
 const x=Math.abs(2*u-1),cell=n(u,t,57,22),cloud=n(u,t,10,5)
 const brush=n(u,t,97,8)*.55+n(u,t,35,4)*.45
 const line=x*(1.08+.54*(t-.52)),wave=Math.abs(Math.sin(7.4*pi*line))
 const vein=(1-ease(.0,.31,wave))*(1-ease(.83,1,x))
 const mid=1-ease(.006,.046*(1-.82*t),x)
 const edge=ease(.762,.815,x+.19*(brush-.5)+.079*Math.sin(t*9+u*5)+.048*(cell-.5))
 const tint=.87+.206*cloud+.144*(brush-.5)+.052*(r()-.5)+.051*Math.cos(line*14.8*pi)
 const streak=.55*vein+.87*mid+.045*(cell-.5)
 const h=.114*mid+.029*vein+.037*Math.cos(line*pi*14.8)+.017*cell+.002*r()
 return [tint*(.186+.44*edge+.31*streak),tint*(.427+.263*edge+.21*streak),tint*(.217+.071*edge+.054*streak),
 h,.394+.15*cloud+.077*cell,.75+.22*ease(.03,.69,t)]
}
function loam(u,v,n,r){
 const bits=r(),mulch=n(u,v,43),rock=n(u,v,105)
 const value=.82+.36*(n(u,v,11)-.38)+.3*(bits-.5)+.26*(rock-.5)+.34*(mulch-.5)
 return [value*.267,value*.162,value*.099,.38*mulch+.12*bits+.16*rock,.88+.1*bits,.64+.26*rock]
}
let cache
export function botanicalMaterials(){
 if(cache)return cache
 const double={vertexColors:true,side:T.DoubleSide}
 const decorate=(name,m,kind)=>{
  m.name=name;m.userData.garden=kind
  if(m.side===T.DoubleSide)m.shadowSide=T.DoubleSide
  return m
 }
 const pottery=painted(1024,320,clay,1.95)
 cache={
  pot:decorate('Pot · wheel thrown',mat(0xffffff,1,0,{...pottery,vertexColors:true}),'ceramic'),
  soil:decorate('Loam',mat(0xffffff,1,0,painted(384,384,loam,2.35)),'soil'),
  hosta:decorate('Hosta · variegated',mat(0xffffff,1,0,{...double,...painted(320,512,hosta,2.67)}),'leaf'),
  foliage:decorate('Garden · foliage',mat(0xffffff,.588,0,double),'leaf'),
  blooms:decorate('Garden · petals',mat(0xffffff,.54,0,double),'petal'),
  wood:decorate('Garden · stems and mulch',mat(0xffffff,.86,0,double),'loam'),
  dew:decorate('Dew',new T.MeshPhysicalMaterial({color:0xc6e8bd,roughness:.063,metalness:.04,clearcoat:1,ior:1.333,opacity:.54,transparent:true,depthWrite:false}),'dew')
 }
 return cache
}
