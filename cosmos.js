import {T,V,group,box,ball,rod,ring,cyl,basic,mesh,art,pi,tau,random,flat,shadow,ease} from './king/studio.js'
import {gilt} from './observatory.js'
function surface(earth){
 const rand=random(earth?42:441)
 const map=art(1024,512,g=>{
 g.fillStyle=earth?'#126ed2':'#e9e1c9';g.fillRect(0,0,1024,512)
 if(earth){
 const continents=[[[460,228],[503,192],[572,202],[588,250],[628,272],[559,370],[533,380],[500,300],[460,290]],[[490,175],[514,123],[607,81],[815,92],[905,170],[786,274],[707,209],[668,267],[623,208],[561,181],[543,193]],[[223,232],[277,242],[356,294],[269,414],[252,368]],[[50,86],[323,79],[248,190],[240,247],[175,210]],[[805,346],[900,314],[907,376],[816,383]]]
 for(let poly of continents){g.beginPath();for(let i=0;i<poly.length;i++){let [x,y]=poly[i],[a,b]=poly[(i+1)%poly.length];for(let j=0;j<28;j++)g.lineTo(x+(a-x)*j/28+rand()*12,y+(b-y)*j/28+rand()*12)}g.fillStyle='#64b76a';g.fill()}
 for(let j=0;j<140;j++){let x=rand()*1024,y=rand()*512;for(let n=0;n<30;n++){g.fillStyle='#e5ffff4a';g.beginPath();g.ellipse(x+n*2,y+Math.sin(n*.13)*9+rand()*7,rand()*12,rand()*4,0,0,tau);g.fill()}}
 }else for(let i=0;i<3700;i++){let r=1+rand()**9*28,x=rand()*1024,y=rand()*512
 g.fillStyle='#574f592c';g.beginPath();g.ellipse(x,y,1.35*r,r,0,0,tau);g.fill();g.strokeStyle='#fff7c878';g.stroke()}
 })
 return new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0x64657c,roughness:.89})
}
export function cosmos(cast){
 const sky=group(cast,.55,8.87,-4),earth=ball(sky,surface(true),0,0,0,.373)
 let moon=ball(sky,surface(false),0,0,0,.166)
 let model=group(sky),guess=group(model)
 const amber=basic(0x35efff),white=basic(0xffffef)
 const ellipse=a=>V(1.55*(Math.cos(a)-.31),1.474*Math.sin(a),0)
 for(let i=0;i<120;i++){let v=ellipse(i*tau/120);ball(model,i%5?white:amber,v.x,v.y,0,i%5?.009:.02)}
 let target=ring(guess,amber,0,0,.22,.21,.010);target.rotation.x=0
 for(let i=0;i<4;i++){let p=group(guess);p.rotation.z=i*pi/2;box(p,amber,0,.231,.22,.012,.09,.015)}
 const diff=Array.from({length:7},()=>ball(model,basic(0xffc146),0,0,0,.012))
 function move(t,camera){
 sky.visible=t>31.79&&t<47.29
 const s=ease(41.31,42.56,t)
 model.visible=earth.visible=s>0
 model.scale.setScalar(.001+.999*s);earth.scale.setScalar(.373*s)
 earth.rotation.y=-1.8+(t-33)*.24;moon.rotation.y=t*.077
 const mean=-2.36+Math.max(0,t-41.4)*1.047
 let E=mean
 for(let i=0;i<8;i++)E=mean+.31*Math.sin(E)
 const drift=ease(36.26,37.86,t)*.488+ease(38.8,40.64,t)*.34
 const near=V(-1.38+drift,3.53+.13*drift,2.12)
 const far=camera.position.clone().lerp(near,4)
 moon.position.copy(far.sub(sky.position)).lerp(ellipse(E),s)
 moon.scale.setScalar(.664-.498*s)
 moon.material.emissiveIntensity=2.6-1.85*s
 guess.visible=false
 for(let i=0;i<diff.length;i++)diff[i].position.copy(ellipse(E-(i+1)*.066/(1-.31*Math.cos(E))))
 }
 return Object.assign(move,{moon})
}
