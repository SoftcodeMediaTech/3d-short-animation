import {surfaces} from './surface-list.js'
import {T,V,group,mesh,box,cyl,rod,ball,art,pi,tau,random,shadow,basic} from './king/studio.js'
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js'
import {relief} from './studio/environment.js'
const S=Math.sin,C=Math.cos,make=opts=>new T.MeshStandardMaterial(opts)
export const maps={}
export async function preload(){
 const load=new T.TextureLoader()
 await Promise.all(['earth','wood_table_worn', ...surfaces.map(s=>s[0].slice(0,-4))].map(async key=>{
  const tex=await load.loadAsync('/media/'+key+'.jpg')
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=/_nor_gl|_Rough/.test(key)?T.NoColorSpace:T.SRGBColorSpace;tex.anisotropy=2;maps[key]=tex
 }))
 const {data,width:w,height:h}=new RGBELoader().setDataType(T.FloatType).parse(await (await fetch('/media/sky.hdr')).arrayBuffer())
 const rgb=new Uint8Array(w*h*4),env=new Uint16Array(w*h/4)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  let k=(j*w+i)*4
  for(let ch=0;ch<3;ch++){
   const u=data[k+ch]*[1.12,1.13,1.16][ch]
   rgb[k+ch]=255*Math.pow(u/([2.95,1.24,.235][ch]+u),.50)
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
export function tile(key,x=1,y=x){
 if(!maps[key])return null
 const t=maps[key].clone();t.repeat.set(x,y);t.needsUpdate=true;return t
}
