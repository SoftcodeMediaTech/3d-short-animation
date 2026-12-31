import {setInkLighting} from './ink.js'
import {lightEnvironment} from './environment.js'
// Linear radiance map. Three prefilters it for the roughness of each surface.
// Tall side windows and a narrow overhead strip give moving, curved highlights.
import {T,art,random,pi,tau} from '../king/studio.js'
const environments=new Map()
export function reflections(outside=false){
 if(environments.has(outside))return environments.get(outside)
 const w=512,h=256,buf=new Uint16Array(w*h*4)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const a=(i+.5)/w*tau-pi,b=((j+.5)/h-.5)*pi
  const x=Math.cos(a)*Math.cos(b),y=Math.sin(b),z=Math.sin(a)*Math.cos(b)
  let r=.049,g=.036,v=.061
  const add=(power,c1,c2,c3)=>{r+=power*c1;g+=power*c2;v+=power*c3}
  if(y>0)add(.08+y*(outside?.5:.21),.67,.82,1.08)
  if(y<-.18)add(.095,1,.59,.37)
  if(Math.abs(y)<.048)add(outside?1.45:.58,1,.84,.74)
  if(x<-.85&&z>-.41&&z<.12&&y>-.28&&y<.47)add(z<-.31?8:2.5,.9,.92,1.05)
  if(x>.71&&z<-.44&&y>-.12&&y<.63)add(2.3,1,.65,.41)
  if(z<-.57&&y>.39&&y<.5)add(14,1,.94,.8)
  if(z>.65&&Math.abs(x+.44)<.034&&y>.035&&y<.67)add(3.15,1,.91,.82)
  if(!outside&&Math.abs(x)>.52&&z<-.6&&y>-.28&&y<.33)add(1.5,1,.64,.23)
  const k=4*(j*w+i)
  buf[k]=T.DataUtils.toHalfFloat(r);buf[k+1]=T.DataUtils.toHalfFloat(g)
  buf[k+2]=T.DataUtils.toHalfFloat(v);buf[k+3]=15360
 }
 const env=new T.DataTexture(buf,w,h,T.RGBAFormat,T.HalfFloatType)
 env.mapping=T.EquirectangularReflectionMapping;env.needsUpdate=true
 environments.set(outside,env)
 return env
}
const maps=new Map()
export function grain(type='stone'){
 if(maps.has(type))return maps.get(type)
 const rnd=random(913),fabric=type==='silk',metal=type==='steel'
 const m=art(256,256,g=>{
  g.fillStyle='#b5b5b5';g.fillRect(0,0,256,256)
  for(let y=0;y<256;y+=2)for(let x=0;x<256;x+=2){
   const l=154+63*rnd()+(fabric?26*Math.cos((x+y)*pi/4):0)
   g.fillStyle='rgb('+l+','+l+','+l+')';g.fillRect(x,y,2,2)
  }
  for(let i=0;i<1300;i++){
   g.fillStyle=i%2?'#100d1730':'#fffff33a'
   g.fillRect(rnd()*256,rnd()*256,metal?36*rnd():rnd()*4,metal?.55:rnd()*2)
  }
 })
 m.colorSpace=T.NoColorSpace;m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=8
 m.repeat.set(fabric?3:2,fabric?1.25:2)
 maps.set(type,m);return m
}
export const brass=new T.MeshStandardMaterial({color:0xffc354,metalness:.79,roughness:.21,envMapIntensity:1.4})
export function satin(color,opts={}){
 return new T.MeshPhysicalMaterial({color,roughness:.55,clearcoat:.23,clearcoatRoughness:.22,
  bumpMap:grain('silk'),bumpScale:.0014,roughnessMap:grain('silk'),...opts})
}
export function lacquer(color){
 return new T.MeshPhysicalMaterial({color,roughness:.36,clearcoat:.5,clearcoatRoughness:.17})
}
// Ink-like tapered glint on the light-facing curved edge. Computed in
// camera space per fragment so it follows the silhouette during turns.
export function edgeLight(mat,strength){
 mat.customProgramCacheKey=()=> 'edgeLight-'+strength
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   float edge=dot(normal,normalize(vViewPosition));
   // Normalised diffusion on curved thin surfaces. Chord length increases
   // toward the centre, with longer scattering distance in the red band.
   #if NUM_DIR_LIGHTS > 0
     vec3 lightVector=directionalLights[0].direction;
     float chord=2.0*max(.013,edge);
     vec3 radius=vec3(.245,.131,.083);
     vec3 diffuseProfile=.25*exp(-chord/radius)+.75*exp(-chord/(3.0*radius));
     float backlit=pow(max(0.,dot(-lightVector,normalize(vViewPosition)-normal*.54)),2.);
     float wrap=clamp((dot(normal,lightVector)+.46)*.685,0.,1.);
     outgoingLight+=diffuseProfile*(.18*wrap+.39*backlit)*diffuseColor.rgb*directionalLights[0].color;
   #endif
   float sweep=smoothstep(.25,.82,dot(normal.xy,vec2(-.76,.65)));
   outgoingLight+=vec3(.22,.32,.38)*pow(clamp(1.-edge,0.,1.),3.0);
   float width=fwidth(edge)*.6+.009;
   float line=1.-smoothstep(.014,.014+width,abs(edge-.412));
   outgoingLight+=vec3(.86,.91,1.)*sweep*(.082*(1.-smoothstep(.27,.85,edge))+line)*${strength.toFixed(3)};
   #include <opaque_fragment>`)
 }
 return mat
}
export function finishLighting(room,cast,outside=false){
 const env=reflections(outside)
 for(const scene of [room,cast]){
  const stage=scene===cast
  scene.environment=env;scene.environmentIntensity=stage?.72:.59
  for(const o of scene.children){
   if(o.isHemisphereLight){o.intensity=stage?.91:.64;o.groundColor.set(outside?0xd58c86:0xb796a8)}
   if(o.name==='Sunlight'){
    o.position.set(-5.4,7.03,stage?3.26:2.8)
    o.intensity=stage?2.51:outside?3.16:2.13
    o.color.set(outside?0xffebce:0xffe4b8)
    o.shadow.mapSize.set(stage?1024:1536,stage?1024:1536)
    o.shadow.normalBias=.013
   }
   if(o.name==='Cool bounce')o.intensity=stage?.42:.28
   if(o.name==='Warm rim')o.intensity=stage?2.06:.85
  }
 }
 lightEnvironment(room,outside)
 setInkLighting(cast,room)
 // The two render layers use the same camera. A transparent receiver in
 // the actor layer places real moving shadows onto the textured floor.
 const mat=new T.ShadowMaterial({color:0x150e26,opacity:outside?.38:.32,depthWrite:false})
 const floor=new T.Mesh(new T.PlaneGeometry(13,12),mat)
 floor.name='shadow floor';floor.rotation.x=-pi/2;floor.receiveShadow=true;floor.position.y=.012
 cast.add(floor)
 room.traverse(o=>{
  if(!o.isMesh||o.material.transparent||o.material.isMeshBasicMaterial)return
  o.receiveShadow=true
  o.castShadow=!o.geometry.isPlaneGeometry&&o.geometry.type!=='PlaneGeometry'
 })
}
