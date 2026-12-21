// Metres in the exterior. The opening is a missing glazed bay on floor 13.
// The other offices have view-dependent glass with a reflected skyline.
import {T,art,group,box,mesh,flat,cyl,random,pi,basic} from './king/studio.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {relief} from './studio/environment.js'
const metal=(color,roughness=.36)=>new T.MeshStandardMaterial({color,metalness:.57,roughness})
const frame=metal(0x233439),alloy=metal(0x919ba1),bronze=metal(0xb37d4e)
const stone=new T.MeshStandardMaterial({color:0xf8e4c8,roughness:.74,...relief('stone',2,3)})
const shadow=basic(0x13222a),light=basic(0xffdfa5)

function compact(root){
 const bins=new Map()
 root.updateMatrixWorld(true)
 const inv=root.matrixWorld.clone().invert()
 root.traverse(o=>{
  if(!o.isMesh)return
  const a=bins.get(o.material)??[]
  a.push(o.geometry.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld)))
  bins.set(o.material,a)
 })
 root.clear()
 for(const [material,geos] of bins){
  const geo=mergeGeometries(geos)
  if(!geo)throw Error('Incompatible facade shapes')
  mesh(root,geo,material)
  for(const g of geos)g.dispose()
 }
}
function reflectiveGlass(){
 const randomize=random(179)
 const horizon=art(2048,1024,(g,w,h)=>{
  const sky=g.createLinearGradient(0,0,0,h)
  for(const [stop,color] of [[0,'#165595'],[.3,'#68acd2'],[.485,'#ffe7c7'],[.56,'#527188'],[1,'#203847']])sky.addColorStop(stop,color)
  g.fillStyle=sky;g.fillRect(0,0,w,h)
  for(let i=0;i<190;i++){
   const x=randomize()*w,y=randomize()*318+129,r=10+randomize()*54
   const cloud=g.createRadialGradient(x,y,0,x,y,r)
   cloud.addColorStop(0,'#fff8e66a');cloud.addColorStop(1,'#fff8e600')
   g.fillStyle=cloud;g.fillRect(x-r,y-r,r*2,r*2)
  }
  for(let k=0;k<3;k++)for(let x=-10;x<w;){
   const a=Math.floor(18+randomize()*67),y=418+137*k+randomize()*126-112*randomize()
   g.fillStyle=['#637d92','#3b596f','#1c3545'][k];g.fillRect(x,y,a,h-y)
   g.fillStyle='#efba7859';g.fillRect(x,y,4+a*.13,h-y)
   for(let j=y+6;j<h;j+=9)for(let i=4;i<a-3;i+=6){
    g.fillStyle=randomize()<.06?'#ffe3b6a0':randomize()<.46?'#f6e8db45':'#131f2885'
    g.fillRect(x+i,j,4,5)
   }
   x+=a+1
  }
 })
 horizon.wrapS=T.RepeatWrapping
 return new T.ShaderMaterial({uniforms:{sky:{value:horizon}},
 vertexShader:`
 varying vec3 posW,normalW;
 varying vec2 pane;
 void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  posW=p.xyz; normalW=normalize(mat3(modelMatrix)*normal);pane=uv;
  gl_Position=projectionMatrix*viewMatrix*p;
 }`,
 fragmentShader:`
 uniform sampler2D sky;
 varying vec3 posW,normalW;
 varying vec2 pane;
 float rnd(vec2 p){return fract(sin(dot(p,vec2(17.2,49.7)))*15132.647);}
 void main(){
  vec2 index=vec2(floor((posW.x-16.+2.2)/4.4),floor(posW.y/5.));
  float seed=rnd(index);
  vec3 eye=normalize(posW-cameraPosition);
  vec3 ray=reflect(eye,normalW);
  vec2 p=vec2(.5+atan(ray.x,ray.z)/6.283185,.5+asin(clamp(ray.y,-1.,1.))/3.14159);
  vec2 q=pane-.5;
  p+=.007*q*dot(q,q)+vec2(.009*seed,.005*rnd(index+2.));
  vec3 reflection=texture2D(sky,p).rgb*vec3(.38,.67,.82);
  float blind=step(.64,seed)*smoothstep(.08,.095,pane.y-.85*rnd(index+22.));
  float lit=step(.79,rnd(index+43.));
  vec3 inside=mix(vec3(.009,.033,.046),vec3(.66,.355,.124),lit);
  inside+=blind*mix(vec3(.08,.09,.094),vec3(.22,.19,.13),seed)*(.8+.16*cos(pane.y*213.));
  inside+=vec3(1.,.76,.43)*step(.945,pane.y)*step(abs(q.x),.33)*lit;
  float edge=clamp(10.*min(min(pane.x,1.-pane.x),min(pane.y,1.-pane.y)),0.,1.);
  vec3 c=mix(inside,reflection,.36+.29*seed+.18*abs(eye.x));
  c*=.51+.49*edge;
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`})
}
function citySkin(seed,color){
 const rnd=random(seed)
 const map=art(384,768,(g,w,h)=>{
  g.fillStyle=color;g.fillRect(0,0,w,h)
  for(let y=0;y<h;y+=48){
   g.fillStyle='#0c233a73';g.fillRect(0,y,w,3)
   for(let x=0;x<w;x+=32){
    g.fillStyle=rnd()<.09?'#f8d091':rnd()<.4?'#253e51':'#506c81'
    g.fillRect(x+4,y+6,24,33)
    g.fillStyle='#132e4b94';g.fillRect(x+4,y+6,24,5)
    g.fillStyle='#dddee490';g.fillRect(x+4,y+39,24,2)
    g.fillStyle='#1024388c';g.fillRect(x+15,y+6,2,34)
   }
  }
 })
 return new T.MeshStandardMaterial({map,roughness:.5,metalness:.12})
}
export function city(parent){
 const p=group(parent),rnd=random(381)
 const skins=['#949ba2','#a66c52','#e5d1b5','#658498','#446079'].map((c,i)=>citySkin(i*171+79,c))
 // A cross street, low roofs and a second skyline recede behind the tower.
 box(p,0x72777c,0,-.3,-113,310,.5,168)
 for(const side of [-1,1]){
  box(p,0xd5cbbf,side*17,.037,-65,3,.15,70)
  for(let j=0;j<11;j++)box(p,0xe5e0ca,side*5,.024,-32-j*4.5,.17,.05,2.2)
  for(let j=0;j<6;j++){
   const x=side*(39+rnd()*11),z=-39-j*23
   const h=9+j*4+17*rnd()
   if(side===1&&j>2)continue
   const w=16+rnd()*7
   box(p,skins[Math.floor(rnd()*5)],x,h/2,z,w,h,16)
   box(p,0xd5d1ca,x,h+.15,z,w+.51,.45,16.42)
   box(p,0x666d74,x-1,h+1.81,z,w*.52,3.2,8.4)
   for(let k=-2;k<=2;k++){
    box(p,0x7b878c,x+k*2.3,h+.77,z+6,1.9,1.19,2.2)
    box(p,0x2d434f,x+k*2.3,h+1.39,z+6,1.47,.08,1.55)
   }
  }
 }
 for(let j=-6;j<=6;j++)for(let k=0;k<2;k++){
  const x=23*j+7*rnd(),z=-163-34*k,h=23+rnd()*62
  box(p,skins[Math.floor(rnd()*5)],x,h/2,z,21,h,23)
  box(p,0x65727c,x,h+1.86,z,12,3.8,14)
  cyl(p,frame,x+4,h+7,z,.127,11)
 }
 // Seen beyond the midway on the way down. Staggered roofs provide scale
 // all the way to the horizon, with the track in a clear central opening.
 const blocks=group(p)
 box(blocks,0x7a8585,0,-.42,131,400,.43,323)
 for(let j=-6;j<=6;j++)for(let i=0;i<7;i++){
  if(i<3&&Math.abs(j)<2)continue
  const x=j*26+rnd()*2,z=-16+33*i,w=15+6*rnd(),h=(i<3?10:15)+rnd()*(i<4?19:41)
  box(blocks,0xb2aaa2,x,.039,z,23.7,.12,28)
  box(blocks,skins[Math.floor(5*rnd())],x,h/2,z,w,h,21.4)
  box(blocks,alloy,x,h+.174,z,w+.43,.371,21.87)
  box(blocks,0x8c8e91,x,h+.426,z,w-.53,.183,20.84)
  box(blocks,0x5e6b74,x+2,h+1.54,z-2.6,w*.67,2.18,8.3)
  for(let a=-1;a<=1;a++){
   box(blocks,0xbabec2,x+a*3,h+1.09,z+6.24,2.64,1.43,2.62)
   box(blocks,frame,x+a*3,h+1.823,z+6.24,2.14,.112,2.16)
  }
 }
 for(const d of [-1,1]){
  for(let i=0;i<4;i++){
   const z=-16+20*i,x=d*34
   box(blocks,0x626c74,x,.018,z,9.73,.097,20.11)
   for(let j=-2;j<=2;j++)box(blocks,0xffdd96,x,.075,z+3.9*j,.121,.041,2.3)
   const w=9+2*rnd(),h=6+10*rnd()
   if(d>0&&i>=2)continue
   box(blocks,skins[(i+3)%5],d*22.8,h/2,z,w,h,13.5)
   box(blocks,0xcebaa0,d*22.8,h+.17,z,w+.46,.36,13.94)
   box(blocks,0x65747e,d*22.8,h+1.017,z+2,w*.54,1.35,6.33)
  }
 }
 compact(p)
 return street(parent,rnd)
}
export function highRise(g){
 const facade=group(g,0,0,7.612),glass=reflectiveGlass()
 const height=95,width=39.6,depth=26,mid=4.4
 // Open volume behind the target. No backdrop covers the window.
 box(facade,frame,mid,-30.21,-depth/2,width,59.54,depth-.66)
 box(facade,frame,mid,22.07,-depth/2,width,25.8,depth-.66)
 for(const s of [-1,1]){
  const w=15.4+s*4.4
  box(facade,frame,s*(4.4+w*.5),4.35,-depth/2,w,9.67,depth-.66)
  const side=group(facade,mid+s*width*.5,0,-depth*.5)
  side.rotation.y=s*pi/2
  box(side,0x1d303f,0,-12.5,-.55,depth,height,.92)
  for(let i=-3;i<=3;i++){
   const x=i*3.65
   box(side,stone,x+1.74,-12.5,.11,.24,height,.48)
   for(let k=-12;k<=6;k++){
    flat(side,glass,x,2.55+5*k,.088,3.29,3.72)
    box(side,alloy,x,5*k+.61,.19,3.29,.13,.35)
    box(side,frame,x,2.55+5*k,.09,.066,3.75,.12)
   }
  }
 }
 for(let k=-12;k<=6;k++){
  const floor=k*5
  box(facade,0x293b46,mid,floor+.057,-.079,width,1.305,.61)
  box(facade,bronze,mid,floor+.55,.364,width,.095,.34)
  box(facade,shadow,mid,floor+.36,.243,width,.17,.055)
  box(facade,alloy,mid,floor-.512,.287,width,.073,.229)
  for(let j=-3;j<=5;j++){
   const x=j*4.4,y=floor+2.55
   for(const s of [-1,1]){
    box(facade,frame,x+1.872*s,y,.035,.251,3.91,.43)
    box(facade,frame,x,y+s*1.778,.03,3.754,.149,.429)
    box(facade,alloy,x+s*1.792,y,.259,.061,3.55,.063)
    box(facade,bronze,x,y+s*1.804,.255,3.695,.061,.116)
   }
   // Recessed glass, pressure plates and a continuous drip edge.
   box(facade,stone,x,floor+.665,.247,4.163,.164,.89)
   box(facade,shadow,x,floor+4.302,.19,3.53,.073,.178)
   if(j||k){
    flat(facade,glass,x,y,.012,3.54,3.488)
    box(facade,frame,x,y,.108,.085,3.48,.151)
    box(facade,alloy,x,y,.193,.031,3.48,.03)
    box(facade,frame,x,y+1.037,.099,3.55,.079,.118)
   }
  }
 }
 for(let j=-4;j<=5;j++){
  const x=(j+.5)*4.4
  box(facade,shadow,x,-12.5,.26,.715,height,.58)
  box(facade,stone,x,-12.5,.574,.471,height,.98)
  box(facade,bronze,x-.232,-12.5,1.085,.051,height,.086)
  box(facade,metalEdge,x,-12.5,1.081,.049,height,.041)
  for(let k=-12;k<=6;k++)box(facade,0x827462,x,k*5,1.076,.472,.025,.035)
 }
 // A narrow pair of hinged panes opens outward at the 13th storey.
 for(const s of [-1,1]){
  const pivot=group(facade,s*1.728,2.546,.29)
  pivot.rotation.y=s*1.576
  const panel=group(pivot,-s*.787,0,0)
  box(panel,new T.MeshStandardMaterial({color:0x8ec9de,metalness:.24,roughness:.16,transparent:true,opacity:.34}),0,0,0,1.52,3.25,.031)
  for(const d of [-1,1]){
   box(panel,frame,.785*d,0,0,.075,3.34,.089)
   box(panel,alloy,0,d*1.638,0,1.58,.073,.097)
   box(panel,bronze,.779*s,d*1.211,0,.11,.244,.123)
  }
  box(panel,bronze,-s*.69,-.158,-.089,.048,.32,.063)
  box(facade,stone,3.308*s,2.55,-.354,2.78,5.08,.32)
  box(facade,bronze,1.796*s,2.55,-.313,.103,3.592,.417)
 }
 box(facade,stone,0,2.55-1.95,-.12,3.58,.31,.883)
 box(facade,stone,0,2.55+1.95,-.12,3.58,.31,.883)
 box(facade,stone,0,6.93,-.318,8.8,4.51,.52)
 // Double-height bronze lobby with illuminated soffit and granite plinth.
 box(facade,frame,mid,-54.62,1.149,16.63,10.45,.395)
 for(let j=-4;j<=4;j++){
  box(facade,0x436571,mid+j*1.8,-54.54,1.41,1.73,9.9,.27)
  box(facade,bronze,mid+j*1.8-.89,-54.56,1.665,.113,10.21,.265)
 }
 box(facade,bronze,mid,-55.256,3.51,17.52,.62,5.76)
 box(facade,light,mid,-55.596,3.51,17.36,.104,5.64)
 for(const d of [-1,1]){
  box(facade,stone,mid+d*8.51,-54.82,1.61,.621,10.32,1.482)
  box(facade,bronze,mid+d*7.88,-57.64,5.98,.25,4.432,.25)
  box(facade,shadow,mid+d*1.07,-57.7,1.69,2.131,4.02,.131)
  box(facade,bronze,mid+d*.192,-57.91,1.916,.12,1.54,.15)
 }
 box(facade,stone,mid,-59.62,3.82,18.05,.486,6.39)
 for(const k of [-10,-5,1,6]){
  const y=k*5+.12
  box(facade,bronze,mid,y,1.103,width+.744,.193,.417)
  box(facade,shadow,mid,y-.187,1.092,width+.744,.197,.29)
 }
 // Setback crown, mechanical penthouse, parapet, antenna and warning lights.
 for(const [y,d,h,m] of [[34.631,1.04,.511,frame],[35.21,1.58,.68,stone],[35.65,1.67,.132,bronze]])
 for(const s of [-1,1]){
  box(facade,m,mid,y,s===1?0:-depth,width+1,h,d)
  box(facade,m,mid+width*.5*s,y,-depth*.5,d,h,depth)
 }
 box(facade,alloy,mid,36.982,-13,28,4.84,17.3)
 for(let i=0;i<13;i++)box(facade,frame,mid,35.36+i*.318,-4.24,27.45,.161,.31)
 box(facade,frame,mid,39.56,-13,28.6,.33,17.9)
 for(const x of [-4,8]){
  cyl(facade,alloy,x,43.35,-9,.135,8.48)
  cyl(facade,light,x,47.68,-9,.164,.259)
 }
 compact(facade)
}
const metalEdge=metal(0xe2b978)

function street(p,rnd){
 const plots=group(p),cars=[]
 // The avenue ends at a pedestrian crossing in front of the park.
 box(plots,0x5e6469,0,.012,-31.79,75.5,.092,5.405)
 for(let j=-9;j<=9;j++)box(plots,0xfff4d5,j*1.32,.074,-32.19,.717,.05,3.162)
 box(plots,0xfff4d5,0,.031,-35.61,22.64,.073,.309)
 for(const d of [-1,1]){
  box(plots,0xcccbc2,d*11.76,.187,-29.08,13.166,.28,.703)
  const signal=group(plots,d*12.17,0,-35.68)
  cyl(signal,frame,0,2.18,0,.102,4.36)
  box(signal,frame,0,4.096,0,.66,1.59,.622)
  for(const k of [-1,0,1])cyl(signal,k===1?basicRed:shadow,0,4.08+k*.486,-.343,.209,.07).rotation.x=pi/2
 }

 // Set the podium well back from the crossing, with a kerb and service lane.
 box(plots,0xb6b0a6,36,.045,-123.2,76,.265,53.2)
 box(plots,0xc9c3b4,36,.13,-96.68,76,.27,.43)
 box(plots,0xcbc6b9,33,.04,-61.46,34,.266,58.39)
 box(plots,0xb5b2ac,-38,.06,-72,46,.276,89)
 for(let i=-3;i<=3;i++){
  box(plots,0xf1ece1,1.36*i,.03,-83,.61,.064,4.36)
  box(plots,0xf1ece1,11.44,.03,-92.98+i*1.207,4.81,.064,.55)
 }
 for(const d of [-1,1]){
  box(plots,0xf0c050,d*.158,.026,-56.84,.092,.045,47)
  box(plots,0xfffae1,11.62*d,.023,-56.84,.098,.043,47)
  for(let j=0;j<6;j++){
   const z=-34.66-10.32*j,x=d*14.04
   cyl(plots,frame,x,4.48,z,.095,8.94)
   box(plots,frame,x-d*1.11,8.88,z,2.37,.105,.1)
   box(plots,light,x-d*2.29,8.76,z,1.03,.135,.397)
  }
  for(let j=0;j<19;j++){
   const x=j<11?d*17.66:3.91+(j-11)*5.31,z=j<11?-34.8-j*5.105:-97.96
   if(j>=11&&(d<0||Math.abs(x-20.4)<7))continue
   const trunk=group(plots,x,0,z)
   box(trunk,0x524e49,0,.2,0,2.59,.34,2.59)
   cyl(trunk,0x644733,0,2.71,0,.189,5.05,.314,9)
   for(let b=0;b<17;b++){
    const az=b*2.39,r=1.42*rnd()
    const o=mesh(trunk,leaf,leafPaint[Math.floor(rnd()*4)],r*Math.cos(az),4.45+3.33*rnd(),r*Math.sin(az))
    o.scale.set(.75+rnd()*.82,1.01+rnd(),1.04+rnd()*.63)
   }
  }
 }
 for(let i=0;i<10;i++){
  const x=(i%2?1:-1)*(i%3===0?3.17:8.3),z=-32-i*5.32
  const car=group(p,x,.08,z)
  cars.push([car,z,i%2?-1:1])
  if(i%2)car.rotation.y=pi
  const paint=[0x9f3430,0x244555,0xbabec1,0xe1a423,0xedeee9][i%5]
  box(car,paint,0,.636,0,1.92,.736,4.42,.141)
  box(car,0x19374b,0,1.14,.1,1.76,.772,2.62,.189)
  box(car,paint,0,1.52,.054,1.663,.109,2.43,.042)
  for(const d of [-1,1]){
   box(car,light,d*.65,.68,2.219,.469,.212,.026)
   box(car,basicRed,d*.65,.69,-2.218,.469,.188,.026)
   for(const k of [-1,1])cyl(car,0x10151b,d*.911,.353,k*1.31,.349,.188,.349,12).rotation.z=pi/2
  }
  box(car,0x353238,0,.053,0,2.05,.07,4.51)
 }
 for(let j=0;j<5;j++)for(let i=0;i<2;i++){
  const x=21.61+j*7.2
  box(plots,0xf1c26a,x,.054,-93.33+i*.226,5.51,.046,.089)
 }
 compact(plots)
 return t=>{
  const dt=Math.max(-1,Math.min(t-(t<56?52.17:58.61),1))
  for(const [car,z,d] of cars){
   const approach=z+d*4.25*dt
   car.position.z=d===1?Math.min(-38.82,approach):approach
  }
 }
}
const leaf=new T.IcosahedronGeometry(1,1)
const leafPaint=[0x315f47,0x51784d,0x2d6251,0x75904a]
const basicRed=basic(0xf04a31)
