import * as T from 'three'
import {weather} from './lookdev.js'
// The two layers share an HDR buffer and depth. AO and reflections are in linear light.
// The single viewing camera stays fixed. The secondary camera only samples the wet street.
const vertexShader=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`
const fragmentShader=`
varying vec2 vUv;
uniform sampler2D image,depthTex,wetNoise,planar,porchMirror;
uniform mat4 invProjection,invView,mirrorVP,porchVP;
uniform vec2 px;
uniform float focal,projScale,reflectionOn,porchOn;
float depthAt(vec2 p){return texture2D(depthTex,clamp(p,px,1.-px)).x;}
vec3 viewAt(vec2 uv){
 vec4 view=invProjection*vec4(2.*uv-1.,2.*depthAt(uv)-1.,1.);
 return view.xyz/view.w;
}
float occlusion(vec3 P,vec3 N){
 float radius=clamp(-P.z*.047,.054,.42),bias=.014+.006*min(1.,-P.z);
 float stepPx=clamp(projScale*radius/(-P.z),4.,69.);
 float angle=6.283185*fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00583))));
 vec2 offset=vec2(sin(angle),cos(angle));
 float sum=0.;
 for(int i=0;i<8;i++){
  float fraction=(float(i)+.55)/8.;
  vec3 v=viewAt(vUv+px*stepPx*fraction*offset)-P;
  float d=length(v);
  sum+=max(0.,dot(N,v)/max(d,.0001)-bias-.035)*(1.-smoothstep(.0,radius,d));
  offset=mat2(-.7374,.6755,-.6755,-.7374)*offset;
 }
 return clamp(1.-3.28*sum/8.,.48,1.);
}
void main(){
 vec3 p=viewAt(vUv);
 vec3 W=(invView*vec4(p,1.)).xyz;
 vec3 V=normalize(invView[3].xyz-W);
 vec3 rgb=texture2D(image,vUv).rgb;
 vec3 n=cross(dFdx(p),dFdy(p));
 n=n/max(1.e-8,length(n));
 if(dot(n,-p)<0.)n=-n;
 if(-p.z<41.)rgb*=occlusion(p,n);
 // Irregular patches of freshly wetted asphalt and the green cycle lane.
 if(reflectionOn>.5 && abs(W.y+.115)<.011 && W.z>4.24 && W.z<14.39){
  vec3 micro=texture2D(wetNoise,W.xz*vec2(.42,.51)).rgb;
  vec3 pattern=texture2D(wetNoise,W.xz*vec2(.136,.225)).rgb;
  float damp=smoothstep(.49,.63,pattern.r*.83+.17*micro.g);
  float grazing=pow(1.-clamp(V.y,0.,1.),3.5);
  vec4 uvw=mirrorVP*vec4(W.x,-.112,W.z,1.);
  vec2 pick=uvw.xy/uvw.w*.5+.5;
  pick+=vec2((pattern.g-.5)*.006,(micro.r-.5)*.022+(micro.b-.5)*.006);
  float border=smoothstep(.0,.036,min(min(pick.x,pick.y),min(1.-pick.x,1.-pick.y)));
  vec3 shine=texture2D(planar,pick).rgb;
  float factor=border*(.112+.61*grazing)*(.06+.94*damp);
  rgb=mix(rgb,min(shine,vec3(3.2)),factor);
 }
 // Brushed orbital deck in the second mirror.
 if(porchOn>.5 && abs(W.y-12.)<.014 && W.z>=2.9 && W.z<10.6){
  vec2 delta=vec2(abs(W.x)-1.126,W.z-1.121);
  vec3 broad=texture2D(wetNoise,W.xz*1.07).rgb;
  vec3 grain=texture2D(wetNoise,W.xz*vec2(3.47,3.2)).rgb;
  float contour=length(delta/vec2(.566,.972))+.36*(broad.r-.5)+.097*(grain.g-.5);
  float damp=1.-smoothstep(.78,1.08,contour);
  float pool=1.-smoothstep(.765,.81,contour);
  vec4 reflected=porchVP*vec4(W.x,12.,W.z,1.);
  vec2 st=reflected.xy/reflected.w*.5+.5+(grain.rg-.5)*vec2(.004,.008);
  float edge=smoothstep(0.,.028,min(min(st.x,st.y),min(1.-st.x,1.-st.y)));
  float f=.127+.789*pow(1.-clamp(V.y,0.,1.),2.65);
  rgb=mix(rgb,texture2D(porchMirror,st).rgb,
       edge*(.52+.1*grain.r)*f);
 }
 // Small optical softness outside the focused depth. Keep outlines and phone lettering sharp.
 float coc=clamp((abs(-p.z-focal)-.5)/max(1.,-p.z),0.,1.);
 if(coc>.13&&-p.z>focal){
  vec2 d=px*(.48+coc*1.86);
  vec3 nearby=texture2D(image,vUv+d).rgb+texture2D(image,vUv-d).rgb+
   texture2D(image,vUv+vec2(-d.x,d.y)).rgb+texture2D(image,vUv+vec2(d.x,-d.y)).rgb;
  rgb=mix(rgb,nearby*.25,.61*coc);
 }
 gl_FragColor=vec4(rgb,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`
export function cinema(renderer,room,cast,camera,W,H,live=false){
 // Resolve nearby opaque surfaces first to reduce hidden fragment work in software WebGL.
 if(renderer.setOpaqueSort)renderer.setOpaqueSort((a,b)=>a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||a.z-b.z||a.material.id-b.material.id||a.id-b.id)
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.994
 const main=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:0,depthTexture:new T.DepthTexture(W,H,T.UnsignedIntType)})
 const w=Math.round(W/3),h=Math.round(H/3)
 const mirror=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType})
 const reflected=camera.clone(),mirrorVP=new T.Matrix4()
 const deck=room.userData.orbitalDeck===true; const porchMirror=new T.WebGLRenderTarget(Math.round(W/(deck?4:2)),Math.round(H/(deck?4:2)),{type:T.HalfFloatType})
 const porchVP=new T.Matrix4(),frustum=new T.Frustum(),pv=new T.Matrix4()
 const roadBounds=new T.Box3(new T.Vector3(-55,-.13,4.24),new T.Vector3(55,-.097,14.39))
 const wetSpots=[-1,1].map(s=>new T.Box3(new T.Vector3(s*1.126-.794,-.004,0),new T.Vector3(s*1.126+.794,.003,2.31)))
 const uniforms={
  porchMirror:{value:porchMirror.texture},porchVP:{value:porchVP},porchOn:{value:0},
  image:{value:main.texture},depthTex:{value:main.depthTexture},wetNoise:{value:weather()},planar:{value:mirror.texture},
  invProjection:{value:camera.projectionMatrixInverse},invView:{value:camera.matrixWorld},mirrorVP:{value:mirrorVP},
  px:{value:new T.Vector2(1/W,1/H)},focal:{value:1},projScale:{value:H*.5*camera.projectionMatrix.elements[5]},reflectionOn:{value:0}
 }
 const fx=new T.Scene(),screen=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const filter=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,depthTest:false,depthWrite:false,toneMapped:true})
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),filter);quad.frustumCulled=false;fx.add(quad)
 const up=new T.Vector3(0,1,0),sun=room.getObjectByName('Sunlight')
 const pavement=[];room.traverse(o=>{if(o.userData.asphalt)pavement.push(o)})
 function draw(target,cam){
  renderer.setRenderTarget(target);renderer.autoClear=true
  renderer.render(room,cam)
  renderer.autoClear=false;renderer.render(cast,cam)
 }
 function render(){
  draw(main,camera)
  sun.shadow.autoUpdate=false
  uniforms.focal.value=camera.focus||10
  uniforms.projScale.value=H*.5*camera.projectionMatrix.elements[5]
  // A reflected frustum with a near clip at the water plane.
  frustum.setFromProjectionMatrix(pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  const hasRoad=camera.position.y<12&&frustum.intersectsBox(roadBounds)&&camera.position.y>-.11
  uniforms.reflectionOn.value=hasRoad?1:0
  const hasPorch=deck ? camera.position.y>12 && frustum.intersectsBox(new T.Box3(new T.Vector3(-4,11.99,4),new T.Vector3(5,12.01,10))) : camera.position.y>0&&wetSpots.some(b=>b.distanceToPoint(camera.position)<9&&frustum.intersectsBox(b))
  uniforms.porchOn.value=hasPorch?1:0
  function reflect(below,target,vp){
   reflected.position.copy(camera.position);reflected.position.y=2*below-camera.position.y
   reflected.up.copy(up).applyQuaternion(camera.quaternion).reflect(up)
   const dir=camera.getWorldDirection(new T.Vector3()).reflect(up)
   reflected.lookAt(dir.add(reflected.position));reflected.updateMatrixWorld(true)
   const projection=reflected.projectionMatrix.copy(camera.projectionMatrix)
   vp.multiplyMatrices(projection,reflected.matrixWorldInverse)
   // Plane.applyMatrix4 mutates its normal. Keep world up invariant across
   // both reflection passes and when the viewer jumps to another shot.
   const plane=new T.Plane(up.clone(),-below-.006).applyMatrix4(reflected.matrixWorldInverse)
   const a=new T.Vector4(...plane.normal.toArray(),plane.constant)
   const corner=new T.Vector4(Math.sign(a.x),Math.sign(a.y),1,1).applyMatrix4(camera.projectionMatrixInverse)
   a.multiplyScalar(2/a.dot(corner))
   const e=projection.elements;e[2]=a.x;e[6]=a.y;e[10]=a.z+1;e[14]=a.w
   reflected.projectionMatrixInverse.copy(projection).invert()
   const prev=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false
   const shown=pavement.filter(o=>o.visible)
   for(const o of shown)o.visible=false
   try{draw(target,reflected)}
   finally{
    for(const o of shown)o.visible=true
    renderer.shadowMap.autoUpdate=prev
   }
  }
  if(hasRoad)reflect(-.112,mirror,mirrorVP)
  if(hasPorch)reflect(deck?12.0:-.0005,porchMirror,porchVP)
  renderer.autoClear=true;renderer.setRenderTarget(null);renderer.render(fx,screen)
 }
 render.dispose=()=>{
  for(const target of [main,mirror,porchMirror])target.dispose()
  quad.geometry.dispose()
  filter.dispose()
 }
 return render
}
