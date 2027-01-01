import {weather} from './lookdev.js'
import * as T from 'three'
import {pi,group,box,ball,cyl,ring,bar,shadow,batch,seed,mat,metal,paint,lit,label,sign,text,texture,ease,sat,V} from './kit.js'
export function effects(cast,{fires,blastAt=9.36,randomSeed=7718}={}){
 const rand=seed(randomSeed),smokes=[],fire=[],pieces=[],burn=group(cast,-3.74,-.075,9.114)
 const fRand=seed(829)
 const cloud=texture(256,256,(g,w,h)=>{
  for(let j=0;j<288;j++){
   const a=fRand()*6.283,r=(.9+fRand()*.1)*Math.sqrt(fRand())*89
   const x=128+Math.cos(a)*r,y=128+Math.sin(a)*r,d=19+fRand()*21
   const gradient=g.createRadialGradient(x,y,0,x,y,d)
   const v=110+Math.floor(60*fRand()+.42*(128-y))
   gradient.addColorStop(0,'rgba('+v+','+v+','+v+',.67)')
   gradient.addColorStop(1,'rgba('+v+','+v+','+v+',0)')
   g.fillStyle=gradient;g.fillRect(x-d,y-d,2*d,2*d)
  }
 })
 const heat=texture(128,128,g=>{
  const gradient=g.createRadialGradient(64,64,1,64,64,64)
  for(const [k,c] of [[0,'#fffabb'],[.21,'#ffba59e0'],[.46,'#ff661575'],[.73,'#ff390421'],[1,'#ff3e0a00']])gradient.addColorStop(k,c)
  g.fillStyle=gradient;g.fillRect(0,0,128,128)
 })
 function sprite(parent,map,color,opacity=1){
  const material=new T.SpriteMaterial({map,color,opacity,transparent:true,depthWrite:false,blending:map===heat?T.AdditiveBlending:T.NormalBlending})
  const s=new T.Sprite(material);parent.add(s);return s
 }
 const fireClock={value:0}
 const glowTex=texture(256,256,(c,w,h)=>{
  const g=c.createRadialGradient(128,128,10,128,128,127)
  for(const [t,col] of [[0,'#fff6abff'],[.36,'#ffcb51ff'],[.58,'#ff872dff'],[.82,'#d22c0ed8'],[1,'#65231700']])g.addColorStop(t,col)
  c.fillStyle=g;c.fillRect(0,0,w,h)
 })
 function fluid(p,shape,i){
  const flame=sprite(p,shape?glowTex:heat,0xffffff)
  flame.material.blending=T.NormalBlending
  flame.material.customProgramCacheKey=()=>shape?'blast-fbm':'flame-fbm'
  flame.material.onBeforeCompile=shader=>{
   shader.uniforms.tNow=fireClock
   shader.uniforms.weatherMap={value:weather()}
   shader.uniforms.tileOffset={value:i*.383}
   shader.fragmentShader='uniform float tNow,tileOffset;uniform sampler2D weatherMap;\n'+shader.fragmentShader.replace('#include <map_fragment>',"".concat(`
    vec2 pos=vMapUv;
    vec2 wind=vec2(tileOffset+.23*pos.x,.225*pos.y-tNow*.39);
    float detail=texture2D(weatherMap,wind*2.74).r;
    float f=.68*texture2D(weatherMap,wind).r+.32*detail;
    vec2 bend=pos+vec2(f-.52,detail-.53)*vec2(.226,.172);
    vec4 fl=texture2D(map,bend);
    float r=length(bend-vec2(.5));
    float a=1.-smoothstep(.34,.49,r);
    float heatVal=clamp(.91-1.28*r+.82*(f-.48),.0,1.);
    vec3 litFire=mix(vec3(.44,.029,.003),vec3(2.96,.336,.008),smoothstep(.04,.57,heatVal));
    litFire+=vec3(2.6,2.27,.48)*pow(heatVal,4.);
    diffuseColor.rgb*=litFire;
    diffuseColor.a*=a*fl.a;
   `))
  }
  return flame
 }
 const flare=sprite(burn,heat,0xffb368)
 const coal=[0x3b3442,0x514953,0x766166,0x554756,0x393237].map(c=>mat(c))
 for(const [x,z,y,s] of fires??[[-5.75,12.715,.46,1],[5.3,12.64,.43,.94],[12.7,17.4,6.2,1.18],[-23,19,5.7,1.2],[25,9.9,.5,.83],[-2,24,5,1.4]]){
  const p=group(cast,x,y,z)
  for(let k=0;k<17;k++)smokes.push({o:ball(p,coal[k%5],0,0,0,1,1,1,true),f:sprite(p,cloud,k%2?0x705e69:0x504559,.85),k,s})
  for(let k=0;k<11;k++){
   const o=fluid(p,false,k);o.position.set((rand()-.5)*1.92,0,(rand()-.5)*1.43)
   fire.push({flare:k===0?sprite(p,heat,0xffaf60,.89):null,o,k})
  }
 }
 const blast=[]
 for(let i=0;i<55;i++){
  const x=rand()*2-1,y=rand()*1.42,z=rand()-.5
  const o=ball(burn,coal[i%5],0,0,0,1,1,1,true)
  const flame=fluid(burn,true,i)
  blast.push({o,flame,x,y,z,b:rand()+.37,edge:i%2?sprite(burn,cloud,0x574452,.79):null,hot:i%4?null:sprite(burn,heat,0xffcd86,.58)})
 }
 for(let i=0;i<49;i++){
  const o=box(burn,i%2?0x372937:lit(0xffbe40),0,0,0,.092,.038,.184)
  pieces.push({o,v:V(rand()*12-6,rand()*9+3,rand()*6-3)})
 }
 const flash=new T.PointLight(0xff8217,0,18,2);cast.add(flash);flash.position.set(-3.65,2,8.45)
 function move(t){
  fireClock.value=t
  for(let {o,f,k,s} of smokes){
   const q=(k/17+t*.101)%1
   o.position.set(-q*q*4+.32*Math.sin(q*22),q*11,.46*Math.sin(q*26+k));o.rotation.z=3*q+k
   const radius=(.59+1.22*q)*s*(1-ease(.8,1,q))
   o.visible=false;o.scale.setScalar(.64*radius)
   f.position.copy(o.position);f.scale.setScalar(3.36*radius);f.material.rotation=.22*t+k
  }
  for(let {o,k,flare:glow} of fire){
   if(glow){glow.scale.setScalar(4+.4*Math.sin(t*19));glow.position.y=1.03}
   const f=(k/12+t*(1+.14*(k%4)))%1
   o.position.y=.49+f*1.19;o.scale.set(1.49-.81*f,1.51+1.33*Math.sin(pi*f),1);o.material.rotation=.18*Math.sin(t*11+k);o.material.opacity=.97*(1-ease(.47,1,f))*ease(0,.1,f)
  }
  const d=t-blastAt,b=ease(0,.43,d),smoke=ease(.08,.7,d)
  flare.position.set(.12,1.88,-2.36)
  flare.scale.setScalar(9*b);flare.material.opacity=.92*(1-ease(.26,1.21,d))
  burn.visible=d>0;flash.intensity=235*ease(0,.074,d)*(1-ease(.11,.84,d))
  for(const a of blast){
   const {o,flame,x,y,z}=a,r=a.b*b
   o.position.set(2.5*b*x-d*.56,1.1+b*y*2.22+d*1.05,z*b*4)
   o.visible=false;o.scale.setScalar(r*(.77+smoke*.83));o.rotation.z=d*.53+x
   flame.position.set(2.13*b*x,1+b*y*2+d*.46,z*b*3.54-.68)
   flame.scale.setScalar(Math.max(.001,3.17*r*(1-ease(.48,1.64,d))))
   flame.material.rotation=x-d;flame.visible=d<1.68
   if(a.edge){a.edge.position.copy(o.position);a.edge.scale.setScalar(o.scale.x*3.43);a.edge.material.rotation=x+d*.26}
   if(a.hot){a.hot.position.copy(flame.position);a.hot.position.z-=.55;a.hot.scale.setScalar(flame.scale.x*1.42)}
  }
  for(const {o,v} of pieces){o.position.copy(v).multiplyScalar(d);o.position.y+=.65-5.9*d*d;o.rotation.set(11*d,v.x*2*d,v.y*d);o.visible=o.position.y>.033}
 }
 return move
}
