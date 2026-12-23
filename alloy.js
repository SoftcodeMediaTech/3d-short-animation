import {T,V,group,box,mesh,cyl,rod,ball,ring,art,flat,basic,random,pi,tau} from './king/studio.js'
import {disc,hoop} from './optics.js'
// metres. Dull skin and weathered antifouling; the sail and shoulders have a high-vis stripe.
export const metal=(color,metalness=.54,roughness=.34,extra={})=>new T.MeshStandardMaterial({color,metalness,roughness,...extra})
export const rubber=metal(0x15212a,.15,.63),edge=metal(0x42525c),inox=metal(0xb9c1c5,.84,.25),bronze=metal(0xc18d50,.74,.32),gold=metal(0xf2ae24,.28,.39),white=metal(0xd5ddde,.12,.43)
export const paint=[0xe8a522,0xb73822].map(c=>metal(c,.25,.39))
export const colorLamp=[0xffcf69,0xff4622]
export function print(p,x,y,z,w,h,str,color='#dee5e1',font='bold'){
 const map=art(768,192,(ctx,W,H)=>{
  ctx.fillStyle=color;ctx.font=font+' 154px "DejaVu Sans"';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillText(str,W/2,H*.548,W*.97)
 })
 return flat(p,basic(0xffffff,{map,alphaTest:.32}),x,y,z,w,h)
}
const rnd=random(971)
const weather=art(2048,1024,(c,w,h)=>{
 c.fillStyle='#949494';c.fillRect(0,0,w,h)
 for(let i=0;i<62000;i++){
  const x=rnd()*w,y=rnd()*h
  c.fillStyle=i%2?'#11111127':'#ffffff2e'
  c.fillRect(x,y,i%17?1+rnd()*6:25*rnd(),.6+rnd()*2)
  if(!(i%6))c.fillRect(x,y,1,15*rnd())
 }
})
weather.colorSpace=T.NoColorSpace
const dims=[[-3.36,.093],[-3.15,.13],[-2.8,.224],[-2.1,.51],[-1.7,.647],[-1.37,.701],[-1.14,.716],[1.38,.716],[1.99,.696],[2.54,.611],[2.86,.495],[3.12,.316],[3.22,.16],[3.245,.012]]
const profile=new T.CatmullRomCurve3(dims.map(([x,y])=>V(x,y,0))).getPoints(150)
export function radius(x){
 const j=profile.findIndex(q=>q.x>=x)
 if(j<1)return .09
 const a=profile[j-1],b=profile[j];return a.y+(x-a.x)*(b.y-a.y)/(b.x-a.x)
}
export function skin(g,r){
 const map=art(2048,1024,(c,w,h)=>{
  c.fillStyle='#26323b';c.fillRect(0,0,w,h)
  c.fillStyle='#18232b';c.fillRect(0,0,w,334);c.fillRect(0,h-334,w,334)
  c.fillStyle=r?'#be3c27':'#d79b27';c.fillRect(0,430,w,164)
  for(let j=0;j<18;j++)for(let i=0;i<25;i++){
   let x=i*86-(j%2)*43,y=j*57
   c.fillStyle='rgba(160,178,193,'+(rnd()*.066)+')';c.fillRect(x,y,85,56)
   c.strokeStyle='#10182277';c.lineWidth=.82;c.strokeRect(x,y,86,57)
  }
  for(let i=0;i<50000;i++){
   const x=rnd()*w,y=rnd()*h;c.fillStyle=i%2?'#00000013':'#ffffff0e';c.fillRect(x,y,1+rnd()*6,.5+rnd()*2)
   if(!(i%18))c.fillRect(x,y,1,25*rnd())
  }
  for(let u of [.099,.292,.691,.876]){c.fillStyle='#060c13bd';c.fillRect(w*u,0,5,h);c.fillStyle='#dbe6e5a5';c.fillRect(w*u+5,0,1.5,h)}
 })
 const mat=metal(0xffffff,.38,.46,{map,roughnessMap:weather,bumpMap:weather,bumpScale:.004})
 const reveal={value:0},tide={value:0},height={value:0}
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{reveal,tide,height})
  s.vertexShader='varying vec3 hull;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhull=position;')
  s.fragmentShader='varying vec3 hull;uniform float reveal,tide,height;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>',`
    vec2 q=abs(hull.xy-vec2(-.38,-.045))-vec2(1.62,.382);
    float cut=length(max(q,0.))+min(max(q.x,q.y),0.)-.094;
    if (hull.z>.01 && max(cut,hull.x-(-2.16+3.64*reveal))<0.)discard;
    if(length(vec2(abs(hull.x)-.52,hull.z-.077))<.115 && hull.y<-.55)discard;
  `.replace('if(length',r?'if(false && length':'if(length')).replace('#include <opaque_fragment>',`
     float wet=1.-smoothstep(-.4,.018,hull.y+height);
     float ripple=sin(hull.x*7.+tide*2.3+2.*sin(hull.y*6.))+sin(hull.x*4.+hull.z*6.-tide*1.4);
     outgoingLight*=mix(vec3(1.),vec3(.65,.94,1.08)*(1.+.67*smoothstep(1.1,2.,ripple)),wet);
     #include <opaque_fragment>`)
 }
 const points=[],normals=[],uv=[],idx=[],N=80
 for(let i=0;i<profile.length;i++){
  let p=profile[i],d=profile[Math.min(i+1,150)].clone().sub(profile[Math.max(i-1,0)]).normalize()
  for(let k=0;k<=N;k++){
   const a=tau*(k/N-.5),c=Math.cos(a),s=Math.sin(a)
   points.push(p.x,c*p.y,s*p.y);normals.push(-d.y,c*d.x,s*d.x);uv.push((p.x+3.36)/6.605,k/N)
   if(i&&k){let b=i*(N+1)+k;idx.push(b-N-2,b-N-1,b,b-N-2,b,b-1)}
  }
 }
 const geo=new T.BufferGeometry();geo.setIndex(idx)
 for(const [key,arr,n] of [['position',points,3],['normal',normals,3],['uv',uv,2]])geo.setAttribute(key,new T.Float32BufferAttribute(arr,n))
 const casing=mesh(g,geo,mat);casing.receiveShadow=true
 // Opaque domed sonar cap, flush seams, paired flood slots and draft index.
 for(let x of [-3.05,-2.13,-1.56,1.56,2.11,2.65]){
  if(!r&&x===-1.56)continue
  const rim=ring(g,x===2.65?rubber:edge,x,0,0,radius(x),x===2.65?.018:.009)
  rim.rotation.set(0,pi/2,0)
 }
 for(let j of [-1,1]){
  for(let i=0;i<11;i++){
   const x=1.62+i*.076
   box(g,rubber,x,.36,j*Math.sqrt(radius(x)**2-.36**2),.045,.093,.021,.009).rotation.x=-j*.55
  }
  if(r||j<0)for(let i=0;i<6;i++){
   const x=-2.03+.095*i
   box(g,rubber,x,.23,j*Math.sqrt(radius(x)**2-.23**2),.06,.076,.026,.01)
  }
 }
 for(let k=0;k<10;k++){
  let y=(k-5)*.057
  box(g,white,2.48,y,Math.sqrt(radius(2.48)**2-y*y),k%2?.054:.11,.012,.013)
 }
 print(g,1.93,.065,.71,.62,.192,r?'R–08':'S–12')
 print(g,1.93,-.103,.703,.53,.068,'SURVEY   /   06')
 for(let j=0;j<3;j++)disc(g,edge,1.81+.135*j,-.239,.658,.033,.015)
 return (t,y,f)=>{tide.value=t;height.value=y;reveal.value=f}
}
export function screw(g,r,bladeCount,span){
 const shaft=group(g)
 cyl(shaft,inox,0,0,0,.126*span,.49*span)
 ball(shaft,bronze,0,.125*span,0,.181*span,.275*span,.181*span)
 for(let k=0;k<bladeCount;k++){
  const a=group(shaft);a.rotation.y=k*tau/bladeCount
  const geo=new T.PlaneGeometry(1,1,16,8),p=geo.attributes.position
  for(let i=0;i<p.count;i++){
   let u=p.getX(i)+.5,v=p.getY(i),s=.06+.94*Math.pow(Math.sin(u*pi),.56),pitch=.96-.55*u
   p.setXYZ(i,(.112+.846*u)*span,(v*Math.sin(pitch)*.42*s+.048*Math.cos(v*3.14))*span,(.33*u*u+v*Math.cos(pitch)*.43*s)*span)
  }
  geo.computeVertexNormals();let mat=bronze.clone();mat.side=T.DoubleSide
  mesh(a,geo,mat)
 }
 return shaft
}
export function bridge(g,r){
 const a=group(g,.42,.58,0)
 box(a,rubber,0,.083,0,2.25,.175,.55,.085)
 const fin=box(a,edge,0,.473,0,1.16,.91,.4,.152)
 fin.castShadow=true
 box(a,paint[r],0,.86,0,1.139,.126,.405,.057)
 box(a,rubber,0,.919,0,1.064,.084,.368,.033)
 print(a,.021,.551,.203,.64,.32,r?'08':'12')
 for(let i=0;i<6;i++)box(a,rubber,-.36+i*.14,.765,.199,.098,.052,.015,.006)
 for(let i=0;i<3;i++){
  const x=i*.29-.32,h=[.37,.49,.68][i]
  cyl(a,rubber,x,.97,0,.075,.127);cyl(a,inox,x,.94+h/2,0,.034,h)
  cyl(a,rubber,x,.97+h,0,.055,.109)
  if(i===2){disc(a,edge,x,1.69,.039,.068,.127);disc(a,basic(0x47acbc),x,1.69,.104,.045,.009)}
 }
 for(let j of [-1,1]){
  let tab=box(a,edge,-.028,.252,.588*j,.51,.059,.88,.028)
  tab.rotation.y=-.093*j
  box(a,paint[r],-.066,.252,1.019*j,.45,.06,.049,.022)
 }
 for(let x of [-1.89,1.69,2.21]){
  const q=group(g,x,radius(x),0)
  cyl(q,rubber,0,0,0,.266,.062);cyl(q,edge,0,.034,0,.209,.02)
  ring(q,inox,0,.04,0,.196,.01)
  for(let i=0;i<8;i++)cyl(q,inox,.162*Math.cos(i*pi/4),.048,.162*Math.sin(i*pi/4),.014,.023,.014,6)
 }
 for(let i=0;i<4;i++){
  let a=group(g,-2.7,0,0);a.rotation.x=i*pi/2
  let tab=box(a,edge,0,.536,0,.558,.94,.101,.049);tab.rotation.z=.184
  box(a,paint[r],-.079,.973,0,.555,.111,.103,.031).rotation.z=.184
  box(a,rubber,-.34,.588,0,.093,.71,.067,.026).rotation.z=.184
 }
 const boss=group(g,-3.407,0,0);boss.rotation.z=pi/2
 screw(boss,r,7,.459)
}
