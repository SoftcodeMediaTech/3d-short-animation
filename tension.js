// One continuous blanket from Nate's lap through the last recoil.
// A 120 Hz PBD grid is independent of the display mesh and render order.
import {couch,cubic} from './drape.js'
import {V, S, C, pi, ease, lerp} from './production.js'
const W=40,H=36
export const columns=W*3,rows=H*3
const first=30*30,last=1208,D=W+1,size=D*(H+1)
const grips=[0,H*D+35,H*D+39]
const yank=(t,at,w=.174)=>ease(at,at+w,t)-ease(at+w+.048,at+w+.284,t)
export function effort(t){
 const cat=yank(t,36.46,.124)+yank(t,37.141,.147)+yank(t,38.02,.115)+yank(t,38.71,.14)+.56*yank(t,39.494,.119)
 const nate=yank(t,36.81,.164)+yank(t,37.508,.179)+yank(t,38.326,.125)+.64*yank(t,39.17,.146)
 const load=ease(36.36,36.615,t)
 return {cat,nate,load,force:nate-cat,draw:ease(35.025,35.59,t)}
}
const nodes=[]
export function posePins(t){
 const {cat,nate,load,draw}=effort(t)
 const bounce= Math.sin(draw*Math.PI)
 const hook=V(-.561-.193*draw+.068*load+.185*cat-.087*nate,
   .048+.606*draw+.102*bounce-.138*cat+.112*nate+.011*S(23*t)*load,
   1.629-.52*draw+.094*load-.02*cat-.039*nate)
 const claws=[0,1].map(i=>{
  const touch=ease(36.14+.084*i,36.35+.084*i,t)
  return V(.574+.144*i-.143*nate+.041*cat+.009*S(22*t+i),
   .052+.006*S(t*19+i)+.043*nate,.405+.302*touch-.081*cat+.113*nate+.014*i)
 })
 return [hook,...claws]
}
const floor=.036,dt=1/120
const ramp=u=>u<0?0:u>1?1:u*u*(3-2*u)
const uv=Array.from({length:size},(_,i)=>[i%D/W,1-Math.floor(i/D)/H])
function restShape(t,p){
 for(let i=0;i<size;i++)couch(uv[i][0],uv[i][1],t,p,i*3)
}
// Links separate weave stretch, shear and bending. Compression needs to buckle.
function buildLinks(){
 const list=[],dx=1.348/W,dz=1.385/H
 function pair(i,j,L,k){list.push(3*i,3*j,L,k)}
 for(let i=0;i<size;i++){
  const x=i%D,y=Math.floor(i/D)
  if(x)pair(i,i-1,dx,1)
  if(y)pair(i,i-D,dz,1)
  if(x&&y){pair(i,i-D-1,Math.hypot(dx,dz),.43);pair(i-1,i-D,Math.hypot(dx,dz),.43)}
  if(x>=2)pair(i,i-2,2*dx,.106)
  if(y>=2)pair(i,i-D*2,2*dz,.106)
  if(x>=4)pair(i,i-4,dx*4,.019)
  if(y>=4)pair(i,i-D*4,dz*4,.019)
 }
 return Float64Array.from(list)
}
// The body moves first on the front left. Release the rest of the quilt in
// order of distance along the support, letting air resistance and gravity
// take over once a strip clears the legs.
function guide(t,p,aim,w){
 for(let i=0;i<size;i++){
  const j=i*3,[u,v]=uv[i]
  const asym=.178*u+.078*S(5.84*u+.941*v)+.034*C(13*u-3*v)
  const elapsed=t-30.596-asym
  const progress=ramp(elapsed/1.276)
  const advance=.954*progress
  const unroll=ramp((v+advance-.593)/.537)
  const free=ramp((v+advance-.522)/.48)*ramp(elapsed/.69)
  couch(u,v,t,aim,j,advance)
  const travel=ramp((elapsed-.04)/1.036)
  const gather=S(u*17+v*4.6)+.47*C(29*v-u*6)
  const left=(1-u)**3
  const flap=v**4
  const spread=ramp((elapsed-.19)/1.04)*unroll
  // Short gust directed out of the window. The free corners lead the centre.
  const billow=Math.sin(pi*travel)*v
  aim[j]=lerp(aim[j],-.507+1.238*u-.044*flap*left+.033*S(7*v+5*u),spread)
  aim[j+2]=lerp(aim[j+2],.691+v*(1.035-.253*left)+.04*gather+.023*S(7*u),spread)+.129*billow+.047*S(15*u+2*v)*unroll*(1-travel)
  aim[j+1]+=billow*(.084+.069*S(11*u))+.033*spread*gather
  const release=ramp((elapsed-.494-.441*(1-v))/.227)
  const stick=1-ramp((elapsed-.035)/.41)
  w[i]=(.98*stick+.225*(1-stick)*(1-free)+.024*free)*(1-release)
  if(elapsed<0)w[i]=1
  // Start the roll with a stable contact at the blanket edge. No y control
  // once outside the cushion. Drag along the surface only until touch-down.
  const after=ramp((elapsed-.564)/.541)*(1-ramp((elapsed-1.275)/.331))
  if(after>0){
   const bias=.039*after*(1-.69*(1-flap)*(1-(1-v)**3))
   p[j]+=bias*(-.531+1.246*u+.029*S(5*v+4*u)-.063*flap*left-p[j])
   p[j+2]+=bias*(.696+v*(1.037-.228*left)+.019*S(13*u-5*v)-p[j+2])
  }
 }
}
// Neighbour search for folded layers. This excludes one ring of structural
// neighbours already handled by the strain constraints.
function layers(){
 const head=new Int32Array(65536),next=new Int32Array(size)
 const offsets=[]
 for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)offsets.push(x+73*y+5113*z)
 return (p,w)=>{
  head.fill(-1)
  for(let i=0;i<size;i++){
   const a=i*3,hash=(Math.floor(p[a]*31)+73*Math.floor(p[a+1]*31)+5113*Math.floor(p[a+2]*31))&65535
   for(const offset of offsets){
    for(let j=head[(hash+offset)&65535];j>=0;j=next[j]){
     if(i-j<=2*D+2&&Math.abs(i%D-j%D)<=2)continue
     const b=j*3,x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2],l=x*x+y*y+z*z
     if(l>=.000784||l<1e-10)continue
     const delta=.84*(1-.028/Math.sqrt(l))/(w[a]+w[b]||1)
     for(let k=0;k<3;k++){const d=(p[b+k]-p[a+k])*delta;p[a+k]+=d*w[a];p[b+k]-=d*w[b]}
    }
   }
   next[i]=head[hash];head[hash]=i
  }
 }
}
function simulate(){
 const p=new Float64Array(size*3),prev=new Float64Array(p.length),mass=new Float32Array(p.length).fill(1)
 const links=buildLinks(),separate=layers(),aim=p.slice(),control=new Float32Array(size)
 const gripsAt=[34.963,36.346,36.43]
 // Wider patches distribute the pull into the weave instead of pinching
 // a single vertex into a hard triangle.
 const pins=[]
 for(let k=0;k<3;k++){
  const stride=k?-D:D
  for(let i=0;i<=1;i++)for(let j=k?-1:0;j<=1;j++){
   pins.push({a:3*(grips[k]+i*stride+j),at:gripsAt[k],k,i,j})
  }
 }
 restShape(29.75,p);prev.set(p)
 const fit=t=>{
  for(let a=0;a<p.length;a+=3){
   if(!mass[a])continue
   const y=p[a+1],z=p[a+2],x=p[a]
   if(y<floor)p[a+1]=floor
   if(z<.625&&y<.611){
    const edge=.493,top=.481,r=.132
    if(z>edge&&y>top){
     const len=Math.hypot(y-top,z-edge)
     if(len<r){p[a+1]=top+(y-top)*r/len;p[a+2]=edge+(z-edge)*r/len}
    }else if(z>edge||y<top)p[a+2]=.625
    else p[a+1]=.613
   }
   // Capsule around the lower legs. Only active before the last fold clears.
   if(t<32.3&&z<.649&&y>.59&&x>-.17&&x<.663){
    const v=z-Math.max(.114,Math.min(.432,z)),u=x-Math.max(-.03,Math.min(.467,x))
    const radius=.163+.031*ease(.28,.49,x)
    const r2=radius*radius-u*u-v*v
    if(r2>0)p[a+1]=Math.max(p[a+1],.747+Math.sqrt(r2))
   }
  }
 }
 for(let step=-30;step<=4*(last-first);step++){
  const t=first/30+step*dt,fall=t<=32.55
  const sliding=t>30.625&&t<32.43
  if(t<=30.625){restShape(t,p);prev.set(p)}
  else{
   for(let a=0;a<p.length;a+=3){
    const contact=ramp((floor+.009-p[a+1])/.009)
    const friction=.992-contact*(sliding?.225:.437)
    for(let k=a;k<a+3;k++){
     const q=p[k]
     p[k]+=(q-prev[k])*(k===a+1?.986-.38*contact:friction)
     prev[k]=q
    }
    p[a+1]-=9.81*dt*dt
   }
   if(fall){
    guide(t,p,aim,control)
    for(let i=0;i<size;i++){
     const q=3*i,k=control[i]
     mass[q]=1-k
     p[q]+=(aim[q]-p[q])*k
     p[q+1]+=(aim[q+1]-p[q+1])*k
     p[q+2]+=(aim[q+2]-p[q+2])*k
    }
   }
   if(t>34.95){
    const targets=posePins(t)
    for(const pin of pins){
     const {a,at,k,i,j}=pin
     if(t<at)continue
     const target=targets[k]
     if(!pin.start)pin.start=V().fromArray(p,a)
     const close=ease(at,at+(k?.135:.151),t)
     const share=!i&&!j?1:i?.11:.209
     mass[a]=1-share
     const x=target.x+j*.0335+(k?.002:.019)*i
     const y=target.y-(k?-.004:.014)*i+(k?0:-.017)*j
     const z=target.z+(k?.038:-.029)*i+(k?0:-.008)*j
     p[a]+=share*(lerp(pin.start.x,x,close)-p[a])
     p[a+1]+=share*(lerp(pin.start.y,y,close)-p[a+1])
     p[a+2]+=share*(lerp(pin.start.z,z,close)-p[a+2])
    }
   }
   for(let loop=0;loop<8;loop++){
    const odd=(loop+step)&1
    for(let q=odd?links.length-4:0;q>=0&&q<links.length;q+=odd?-4:4){
     const a=links[q],b=links[q+1],ma=mass[a],mb=mass[b],s=ma+mb
     if(!s)continue
     const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2]
     const l=Math.sqrt(x*x+y*y+z*z)+1e-10
     const m=(1-links[q+2]/l)*links[q+3]*Math.min(1,1/s)
     const aa=m*ma,bb=m*mb
     p[a]+=x*aa;p[a+1]+=y*aa;p[a+2]+=z*aa
     p[b]-=x*bb;p[b+1]-=y*bb;p[b+2]-=z*bb
    }
    if(loop===6)separate(p,mass)
    fit(t)
   }
  }
  if(t>31.37){
   for(let a=0;a<p.length;a+=3){
    if(!mass[a]||p[a+1]>floor+.013)continue
    const x=p[a]-prev[a],z=p[a+2]-prev[a+2],l=Math.hypot(x,z)
    const stick=(1-ramp((p[a+1]-floor)/.013))*Math.min(1,(t<34.96?.0023:.00139)/(1e-8+l))
    p[a]-=x*stick;p[a+2]-=z*stick
   }
  }
  // Static friction after the trailing hem has landed. Store the relaxed
  // folds until the hook actually displaces the corner.
  if(t>32.45&&t<34.96){
   const still=ease(32.45,33.01,t)
   for(let k=0;k<p.length;k++)p[k]=lerp(p[k],prev[k],still)
  }
  if(step>=0&&!(step%4))nodes.push(new Float32Array(p))
 }
}


// Smooth curvature before subdivision. Stitches at the hook and the two
// claw anchors are interpolated exactly in space and time.
const low=new Float32Array(size*3),tmp=low.slice()
const across=new Float32Array(3*(columns+1)*(H+1))
function refine(p){
 const A=columns+1
 for(let j=0;j<=H;j++)for(let i=0;i<=columns;i++){
  const x=Math.floor(i/3),b=3*(j*D+x),t=i%3/3
  const a=x?b-3:b,c=x<W?b+3:b,d=x<W-1?c+3:c
  for(let k=0;k<3;k++)across[3*(j*A+i)+k]=cubic(low[a+k],low[b+k],low[c+k],low[d+k],t)
 }
 for(let j=0;j<=rows;j++){
  const y=Math.floor(j/3),b=3*y*A,t=j%3/3
  const a=y?b-3*A:b,c=y<H?b+3*A:b,d=y<H-1?c+3*A:c
  for(let k=0;k<3*A;k++){
   const q=cubic(across[a+k],across[b+k],across[c+k],across[d+k],t)
   p[j*3*A+k]=k%3===1?Math.max(floor,q):q
  }
 }
}
export function solver(t,p){
 if(t<30||t>=41)restShape(t,low)
 else{
  if(!nodes.length)simulate()
  const n=Math.max(0,Math.min(nodes.length-1,t*30-first)),f=Math.floor(n),mix=n-f
  const at=i=>nodes[Math.min(nodes.length-1,Math.max(0,f+i))]
  const a=at(-1),b=at(0),c=at(1),d=at(2)
  for(let j=0;j<low.length;j++){
   const mid=lerp(b[j],c[j],mix)
   low[j]=mid+.213*(lerp(a[j],b[j],mix)+lerp(c[j],d[j],mix)-2*mid)
  }
  const softness=ease(30.62,31.53,t)
  for(let it=0;it<3&&softness>0;it++){
   for(let i=0;i<size;i++){
    const k=3*i
    for(let j=k;j<k+3;j++){
     const x=(i%D&&i%D<W)?low[j-3]+low[j+3]-2*low[j]:0
     const y=(i>=D&&i<size-D)?low[j-3*D]+low[j+3*D]-2*low[j]:0
     tmp[j]=low[j]+(x+y)*.139*softness
    }
   }
   low.set(tmp)
  }
  for(const [k,idx] of grips.entries()){
   const a=3*idx,u=ease([34.96,36.346,36.43][k],[35.08,36.48,36.51][k],t)
   for(let j=a;j<a+3;j++)low[j]=lerp(low[j],lerp(b[j],c[j],mix),u)
  }
 }
 refine(p.array)
 return grips.map(i=>V().fromArray(low,i*3))
}
