import * as T from 'three'
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js'
import {mat,seed,texture} from './kit.js'
const assets={},surfaceCache=new Map()
const sets={road:'asphalt_02',brick:'red_brick_03',cement:'concrete_wall_004',timber:'wood_table_worn',tiles:'roof_tiles_14',stucco:'plastered_wall_02'}
const url=file=>new URL('./pbr/'+file,import.meta.url).href
let loading
export function preload(){
 if(typeof window==='undefined')return Promise.resolve()
 return loading??=load().catch(e=>{loading=undefined;throw e})
}
async function load(){
 const l=new T.TextureLoader()
 const jobs=[new RGBELoader().loadAsync(url('sky.hdr')).then(t=>{t.mapping=T.EquirectangularReflectionMapping;assets.sky=t})]
 for(const [k,name] of Object.entries(sets))for(const ch of ['diff','arm','nor_gl']){
  jobs.push(l.loadAsync(url(name+'_'+ch+'.jpg')).then(t=>{
   if(ch==='diff')t.colorSpace=T.SRGBColorSpace
   t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;assets[k+ch]=t
  }))
 }
 await Promise.all(jobs)
 surfaceCache.clear()
}
export function surface(k,color,x=1,y=1,rough=.9,amount=.68){
 const id=[k,color,x,y,rough,amount].join('/');if(surfaceCache.has(id))return surfaceCache.get(id)
 const uv=ch=>{let t=assets[k+ch]?.clone();if(t){t.repeat.set(x,y);t.needsUpdate=true}return t}
 const m=mat(color,rough);m.name='MAT_'+k
 if(assets[k+'diff']){
  m.map=uv('diff');m.normalMap=uv('nor_gl');m.roughnessMap=m.aoMap=uv('arm')
  m.aoMapIntensity=.92;m.normalScale.set(amount,amount)
  if(k==='road')m.bumpScale=.014
 }
 surfaceCache.set(id,m);return m
}
// A tileable, seeded multi-octave value-noise field. Also drives the wet-film mask.
let noise
export function weather(){
 if(noise)return noise
 const N=512,arr=new Uint8Array(N*N*4),r=seed(935)
 const grids=[4,8,16,32,64,128,256].map(k=>[k,Float32Array.from({length:k*k},()=>r())])
 const mix=(a,b,x)=>a+(b-a)*x
 function per(x,y,[k,g]){
  let a=x*k,b=y*k,i=Math.floor(a),j=Math.floor(b)
  a-=i;b-=j;a=a*a*(3-2*a);b=b*b*(3-2*b)
  let p=(j%k)*k,q=((j+1)%k)*k,h=(i+1)%k
  return mix(mix(g[p+i],g[p+h],a),mix(g[q+i],g[q+h],a),b)
 }
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  let a=0,b=0,i=4*(x+y*N)
  for(let j=0;j<grids.length;j++){const v=per(x/N,y/N,grids[j]);a+=v*.429*Math.pow(.58,j);if(j>=3)b+=v*.25}
  arr[i]=Math.min(255,Math.max(0,128+410*(a-.5)));arr[i+1]=255*b;arr[i+2]=r()*255;arr[i+3]=255
 }
 noise=new T.DataTexture(arr,N,N,T.RGBAFormat)
 noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.generateMipmaps=true
 noise.minFilter=T.LinearMipmapLinearFilter;noise.magFilter=T.LinearFilter;noise.needsUpdate=true;return noise
}
export function look(room,cast){
 if(assets.sky){
  room.background=room.environment=cast.environment=assets.sky
  room.backgroundIntensity=.81;room.environmentIntensity=.46;cast.environmentIntensity=.38
  room.backgroundRotation.y=room.environmentRotation.y=cast.environmentRotation.y=-1.54
 }
 const sun=new T.Vector3(-.72,.684,.478).normalize()
 for(const s of [room,cast]){
  const a=s===cast,k=s.getObjectByName('Sunlight')
  k.position.copy(k.target.position).addScaledVector(sun,28)
  k.color.set(0xffe1b2);k.intensity=a?2.53:3.25;k.shadow.bias=-.000075;k.shadow.normalBias=a?.0038:.009
  k.shadow.mapSize.setScalar(a?1536:3072)
  s.getObjectByName('Warm rim').intensity=a?1.13:.27
  s.getObjectByName('Cool bounce').intensity=a?.45:.31
  s.children.filter(o=>o.isHemisphereLight).forEach(o=>{o.intensity=a?.92:.68;o.color.set(0xd1e4ff);o.groundColor.set(0xc38c75)})
 }
 room.fog=new T.FogExp2(0xe6c8a4,.026);cast.fog=new T.FogExp2(0xe6c8a4,.024)
 applyMaterials(room,sun)
 applyMaterials(cast,sun,true)
}
export function applyMaterials(scene,sun=new T.Vector3(-.72,.684,.478).normalize(),actors=false){
 const done=new Set()
 scene.traverse(o=>{
  const m=o.material
  if(!m?.isMeshStandardMaterial||done.has(m))return
  done.add(m)
  const garden=m.userData.garden,petal=garden==='petal',blade=garden==='leaf'
  const skin=/^(Skin|Hands|Ear_blush|Expression)$/.test(m.name),leaf=m.name==='foliage'||blade||petal,actor=actors&&!!m.name
  const masonry=m.name.startsWith('MAT_')
  if(!garden&&!skin&&!leaf&&!actor&&!masonry&&m.metalness<.115)return
  // Preserve any custom shader already installed by the episode's actor rig.
  if(m.onBeforeCompile!==T.Material.prototype.onBeforeCompile)return
  const thickness=petal?.063:blade?.116:leaf?.15:m.name==='Hands'?.42:m.name==='Expression'?.68:.25
  if(skin)m.roughness=.61
  m.customProgramCacheKey=()=>['morning',skin,leaf,actor,masonry,thickness,m.name].join('_')
  m.onBeforeCompile=shader=>{
   shader.uniforms.uSolar={value:sun};shader.uniforms.uNoise={value:weather()}
   if(masonry){
    shader.vertexShader='varying vec3 vDistrict;\n'+shader.vertexShader.replace('#include <project_vertex>',`
     vec4 district=vec4(transformed,1.);
     #ifdef USE_INSTANCING
      district=instanceMatrix*district;
     #endif
     vDistrict=(modelMatrix*district).xyz;
     #include <project_vertex>`)
    shader.fragmentShader='varying vec3 vDistrict; uniform sampler2D uNoise;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     vec2 coords=vec2(vDistrict.x+vDistrict.z*.57,vDistrict.y+vDistrict.z);
     vec3 freckles=texture2D(uNoise,coords*.31).rgb;
     float stain=texture2D(uNoise,coords*vec2(.145,.042)).r;
     float patina=clamp(.68*freckles.r+.32*stain,0.,1.);
     diffuseColor.rgb*=.79+.31*patina+.16*freckles.g;
     roughnessFactor=clamp(roughnessFactor+.25*(patina-.45),.17,1.);
     ${m.name==='MAT_road'?`float wet=smoothstep(.54,.65,texture2D(uNoise,vDistrict.xz*vec2(.136,.225)).r*.82+.18*freckles.g);
      diffuseColor.rgb*=mix(1.,.61,wet);roughnessFactor=mix(roughnessFactor,.235,wet);`:
      `float damp=(1.-smoothstep(.09,.75,vDistrict.y))*(.63+.37*stain);
       diffuseColor.rgb*=1.-.33*damp;`}
    `)
   }
   if(!masonry)shader.fragmentShader='uniform vec3 uSolar;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 lightDir=normalize(mat3(viewMatrix)*uSolar);
    vec3 eye=normalize(vViewPosition);
    float nv=max(0.,dot(normal,eye));
    float fresnel=pow(1.-nv,3.54);
    float sunHit=smoothstep(-.32,.86,dot(normal,lightDir));
    outgoingLight+=vec3(1.,.74,.43)*fresnel*(.15+.85*sunHit)*${skin?'.195':actor?'.294':blade?'.088':petal?'.154':garden?'.087':'.12'};
    ${skin||leaf?`
     // Single-scatter backlight with a wrapped diffuse lobe, using optical thickness by tissue type.
     float nl=dot(normal,lightDir);
     float wrap=max(0.,(nl+.46)/1.46)-max(0.,nl);
     vec3 H=normalize(lightDir+normal*.32);
     float back=pow(max(0.,dot(eye,-H)),3.6);
     float pathLength=${thickness.toFixed(3)}*(.45+nv);
     ${blade||petal?`pathLength*=.47+1.38*smoothstep(.0,.76,1.-diffuseColor.g);
     back+=.36*pow(max(0.,-nl),1.6);`:''}
     vec3 attenuation=exp(-vec3(${petal?'1.1,1.5,2.1':leaf?'2.7,.89,4.2':'1.1,2.4,3.7'})*pathLength);
     outgoingLight+=diffuseColor.rgb*attenuation*(.52*wrap+.91*back)*vec3(${petal?'1.09,.95,.84':leaf?'1.13,1.14,.78':'1.,.59,.37'});`:''}
    #include <opaque_fragment>`)
  }
 })
}
