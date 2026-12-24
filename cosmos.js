import {T,V,group,box,ball,rod,ring,cyl,basic,mesh,art,pi,tau,random,flat,shadow,ease} from './king/studio.js'
import {maps} from './textures.js'
function surface(earth){
 const map=maps[earth?'earth':'lroc']??null
 return new T.MeshStandardMaterial({map,emissiveMap:map,emissive:earth?0x8daadc:0x878480,roughness:.9})
}
export function cosmos(cast){
 const sky=group(cast,.55,10.61,-4),earth=ball(sky,surface(true),0,0,0,.43)
 let moon=ball(sky,surface(false),0,0,0,.166)
 let model=group(sky)
 const amber=basic(0x35efff),white=basic(0xffffef)
 const ellipse=a=>V(1.55*(Math.cos(a)-.31),1.474*Math.sin(a),0)
 for(let i=0;i<120;i++){let v=ellipse(i*tau/120);ball(model,i%5?white:amber,v.x,v.y,0,i%5?.009:.02)}
 const diff=Array.from({length:7},()=>ball(model,basic(0xffc146),0,0,0,.012))
 function move(t,camera){
 sky.visible=t>31.79&&t<47.29
 const s=ease(41.31,42.56,t)
 model.visible=earth.visible=s>0
 model.scale.setScalar(.001+.999*s);earth.scale.setScalar(.43*s)
 earth.rotation.y=-1.8+(t-33)*.24;moon.rotation.y=-pi/2+.012*(t-34)
 const mean=-2.36+Math.max(0,t-41.4)*1.047
 let E=mean
 for(let i=0;i<8;i++)E=mean+.31*Math.sin(E)
 const drift=ease(36.26,37.86,t)*.488+ease(38.8,40.64,t)*.34
 const near=V(-1.38+drift,3.53+.13*drift,2.12)
 const far=V(-1.69,1.42,6.17).lerp(near,4)
 if(t>35)far.lerp(camera.position.clone().lerp(near,4),ease(35,36,t))
 moon.position.copy(far.sub(sky.position)).lerp(ellipse(E),s)
 moon.scale.setScalar(.664-.498*s)
 moon.material.emissiveIntensity=1.73-1.34*s

 for(let i=0;i<diff.length;i++)diff[i].position.copy(ellipse(E-(i+1)*.066/(1-.31*Math.cos(E))))
 }
 return Object.assign(move,{moon})
}
