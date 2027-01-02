import * as T from 'three'
import {pencil,washGLSL} from './etch.js'
import {weather} from './lookdev.js'
// The two layers share an HDR buffer and depth. AO and reflections are in linear light.
// The single viewing camera stays fixed. The reflected camera uses each visible receiver's height.
const vertexShader=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`
const fragmentShader=`
varying vec2 vUv;
uniform sampler2D image,depthTex,wetNoise,planar,porchMirror;
uniform mat4 invProjection,invView,mirrorVP,porchVP;
uniform vec2 px;
uniform float focal,projScale,reflectionOn,porchOn;
uniform float setId;
uniform float floorFinish,floorY,tableOn;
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
 for(int i=0;i<14;i++){
  float fraction=(float(i)+.55)/14.;
  vec3 v=viewAt(vUv+px*stepPx*fraction*offset)-P;
  float d=length(v);
  sum+=max(0.,dot(N,v)/max(d,.0001)-bias-.035)*(1.-smoothstep(.0,radius,d));
  offset=mat2(-.7374,.6755,-.6755,-.7374)*offset;
 }
 return clamp(1.-3.28*sum/14.,.48,1.);
}
${washGLSL}
// Reflect the moving set in the clear coat, then soften it at grazing
// angles. Anisotropic noise breaks up lacquer and brushed steel differently.
vec3 coated(vec3 rgb,vec3 W,vec3 V,vec3 normal,float y,float type,mat4 vp,sampler2D mirrorMap){
 if(abs(W.y-y)>.0026||V.y<=0.||dot(mat3(invView)*normal,vec3(0.,1.,0.))<.8)return rgb;
 float wood=1.-step(1.5,type);
 float desk=step(.445,y);
 vec4 q=vp*vec4(W.x,y,W.z,1.);
 vec2 p=q.xy/q.w*.5+.5;
 vec3 grain=texture2D(wetNoise,W.xz*mix(vec2(1.3,.67),vec2(.69,5.1),wood)).rgb;
 float cloud=texture2D(wetNoise,W.xz*.43).r;
 p+=(grain.rg-.5)*vec2(.005,.012);
 float fall=smoothstep(.0,.042,min(min(p.x,p.y),min(1.-p.x,1.-p.y)));
 float grazing=pow(1.-clamp(V.y,0.,1.),2.6);
 vec2 dx=vec2(.0034,.008)*(.52+grain.r)*(1.+grazing);
 vec3 shade=.28*texture2D(mirrorMap,p).rgb;
 shade+=.18*(texture2D(mirrorMap,p+dx).rgb+texture2D(mirrorMap,p-dx).rgb+
              texture2D(mirrorMap,p+vec2(-dx.x,dx.y)).rgb+texture2D(mirrorMap,p+vec2(dx.x,-dx.y)).rgb);
 float wet=type>4.5?.162+.326*grazing:type>3.5?.265+.273*grazing:type>2.5?.038+.119*grazing:mix(.155+.245*grazing,.062+.171*grazing,wood)+desk*.041;
 return mix(rgb,min(shade,vec3(1.72)),wet*fall*(.57+.61*cloud));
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
 // Rain that dripped from the planters. Sidewalk slabs are 11 cm above the road.
 if(porchOn>.5 && abs(W.y+.0005)<.0019 && abs(W.x)<1.92 && W.z<2.31){
  vec2 delta=vec2(abs(W.x)-1.126,W.z-1.121);
  vec3 broad=texture2D(wetNoise,W.xz*1.07).rgb;
  vec3 grain=texture2D(wetNoise,W.xz*vec2(3.47,3.2)).rgb;
  float contour=length(delta/vec2(.566,.972))+.36*(broad.r-.5)+.097*(grain.g-.5);
  float damp=1.-smoothstep(.78,1.08,contour);
  float pool=1.-smoothstep(.765,.81,contour);
  vec4 reflected=porchVP*vec4(W.x,-.0005,W.z,1.);
  vec2 st=reflected.xy/reflected.w*.5+.5+(grain.rg-.5)*vec2(.004,.008);
  float edge=smoothstep(0.,.028,min(min(st.x,st.y),min(1.-st.x,1.-st.y)));
  float f=.127+.789*pow(1.-clamp(V.y,0.,1.),2.65);
  rgb=mix(rgb*(1.-.43*damp),texture2D(porchMirror,st).rgb,
       edge*(pool*.84+damp*.16)*f);
 }
 if(floorFinish>.5)rgb=coated(rgb,W,V,n,floorY,floorFinish,mirrorVP,planar);
 if(tableOn>.5&&abs(W.x-.058)<1.04&&abs(W.z-2.923)<.358)
  rgb=coated(rgb,W,V,n,.446,1.,porchVP,porchMirror);
 // Small optical softness outside the focused depth. Keep outlines and phone lettering sharp.
 float coc=clamp((abs(-p.z-focal)-.5)/max(1.,-p.z),0.,1.);
 if(coc>.13&&-p.z>focal){
  vec2 d=px*(.48+coc*1.86);
  vec3 nearby=texture2D(image,vUv+d).rgb+texture2D(image,vUv-d).rgb+
   texture2D(image,vUv+vec2(-d.x,d.y)).rgb+texture2D(image,vUv+vec2(d.x,-d.y)).rgb;
  rgb=mix(rgb,nearby*.25,.61*coc);
 }
 rgb=airLight(rgb,W,V,length(p));
 // Integrate the four pairs of cold overhead lamps along the view ray.
 // End the integral at the first visible solid so the shafts stay behind the actors.
 if(setId==4.){
  vec3 eye=invView[3].xyz;
  float L=min(16.,length(p));
  float offset=fract(dot(floor(gl_FragCoord.xy),vec2(.754877,.56984)));
  float density=0.;
  for(int j=0;j<20;j++){
   vec3 loc=eye-V*L*(float(j)+offset)*.05;
   float drop=5.32-loc.y;
   float aisle=clamp(floor((loc.z+4.32)/2.52+.5),0.,3.);
   vec2 axis=vec2(abs(loc.x)-4.719+.19*drop,loc.z+4.32-2.52*aisle);
   float radius=.24+.287*max(0.,drop);
   float radial=dot(axis,axis)/(radius*radius);
   float v=1.-smoothstep(.0,1.,radial);
   density+=v*smoothstep(.0,.17,drop)*(1.-smoothstep(3.94,5.28,drop))/(1.+max(drop,0.));
  }
  rgb+=vec3(.026,.121,.171)*density*L*.05;
 }
 gl_FragColor=vec4(rgb,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb=paperFinish(gl_FragColor.rgb,-p.z);
}`
export function cinema(renderer,room,cast,camera,W,H,live=false){
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.994
 const main=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:live?0:2,depthTexture:new T.DepthTexture(W,H,T.UnsignedIntType)})
 const w=Math.round(W/3),h=Math.round(H/3)
 const mirror=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType})
 const reflected=camera.clone(),mirrorVP=new T.Matrix4()
 const porchMirror=new T.WebGLRenderTarget(Math.round(W/2),Math.round(H/2),{type:T.HalfFloatType})
 const porchVP=new T.Matrix4(),frustum=new T.Frustum(),pv=new T.Matrix4()
 const roadBounds=new T.Box3(new T.Vector3(-55,-.13,4.24),new T.Vector3(55,-.097,14.39))
 const wetSpots=[-1,1].map(s=>new T.Box3(new T.Vector3(s*1.126-.794,-.004,0),new T.Vector3(s*1.126+.794,.003,2.31)))
 const bay=room.userData.bay
 const finish=({flat:1,kitchen:2,showroom:1,bunker:2,bridge:4,westminster:3,shibuya:5,runway:6,basalt:7})[bay]||0
 const floorY=0
 const bounds=(x,z,w,d,y)=>new T.Box3().setFromCenterAndSize(new T.Vector3(x,y,z),new T.Vector3(w,.005,d))
 const floors=finish===1?[bounds(0,0,19,22,0)]:finish>=3&&finish!==4?[bounds(0,0,finish===6?84:26,15,0)]:finish===4?[bounds(0,.75,14.19,12.25,0)]:finish===1?[bounds(-2.745,1.4,1.186,5.44,floorY),bounds(2.745,1.4,1.186,5.44,floorY),
  bounds(0,-.52,4.27,1.4,floorY),bounds(0,3.474,4.26,1.31,floorY)]
  :finish===2?[bounds(0,.9,8.05,5.81,0)]:[bounds(0,-19,67,49,floorY)]
 const table=bounds(.058,2.923,2.09,.719,.446)
 const uniforms={
  setId:{value:finish},
  floorY:{value:floorY},floorFinish:{value:0},tableOn:{value:0},
  seconds:{value:0},strokes:{value:pencil()},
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
 function render(t=0){
  uniforms.seconds.value=t
  draw(main,camera)
  if(!finish||finish===3)sun.shadow.autoUpdate=false
  uniforms.focal.value=camera.focus||10
  uniforms.projScale.value=H*.5*camera.projectionMatrix.elements[5]
  // A reflected frustum with a near clip at the water plane.
  frustum.setFromProjectionMatrix(pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  const hasRoad=room.userData.exterior&&frustum.intersectsBox(roadBounds)&&camera.position.y>-.11
  uniforms.reflectionOn.value=hasRoad?1:0
  const hasPorch=room.userData.exterior&&camera.position.y>0&&wetSpots.some(b=>b.distanceToPoint(camera.position)<9&&frustum.intersectsBox(b))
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
  const seeFloor=finish>0&&finish!==7&&camera.position.y>.048&&floors.some(b=>frustum.intersectsBox(b))
  const seeTable=bay==='flat'&&camera.position.y>.471&&frustum.intersectsBox(table)
  uniforms.floorFinish.value=seeFloor?finish:0
  uniforms.tableOn.value=seeTable?1:0
  if(seeFloor)reflect(floorY,mirror,mirrorVP)
  if(seeTable)reflect(.446,porchMirror,porchVP)
  if(hasRoad)reflect(-.112,mirror,mirrorVP)
  if(hasPorch)reflect(-.0005,porchMirror,porchVP)
  renderer.autoClear=true;renderer.setRenderTarget(null);renderer.render(fx,screen)
 }
 render.dispose=()=>{
  for(const target of [main,mirror,porchMirror])target.dispose()
  quad.geometry.dispose()
  filter.dispose()
 }
 return render
}
