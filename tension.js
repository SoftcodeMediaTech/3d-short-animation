// Absolute 30 Hz sample cache. Gravity, in-plane strain, bend and carpet friction
// are integrated at 120 Hz. A seek and a sequential playback use the same solve.
import {V, S, C, ease, lerp} from './production.js'
export const W=40,H=20
const first=33*30,last=1208,D=W+1,size=D*(H+1)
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
 const hook=V(-.63-.124*draw+.068*load+.185*cat-.087*nate,
   .044+.61*draw+.102*bounce-.138*cat+.112*nate+.011*S(23*t)*load,
   1.427-.318*draw+.094*load-.02*cat-.039*nate)
 const claws=[0,1].map(i=>{
  const touch=ease(36.14+.084*i,36.35+.084*i,t)
  return V(.574+.144*i-.143*nate+.041*cat+.009*S(22*t+i),
   .052+.006*S(t*19+i)+.043*nate,.405+.302*touch-.081*cat+.113*nate+.014*i)
 })
 return [hook,...claws]
}
function simulate(){
 const p=new Float64Array(size*3),prev=new Float64Array(p.length),mass=new Float32Array(size).fill(1)
 const edges=[]
 function edge(i,j,L,k){edges.push([i,j,L,k])}
 const dx=1.43/W,dz=.736/H
 for(let i=0;i<size;i++){
  let x=i%D,y=Math.floor(i/D),u=x/W,v=1-y/H
  p.set([-.63+u*1.43,.057+.012*S(36*u+4*v)+.009*C(39*v),.691+v*.736],i*3)
  if(x)edge(i,i-1,dx,1)
  if(y)edge(i,i-D,dz,1)
  if(x&&y){edge(i,i-D-1,Math.hypot(dx,dz),.64);edge(i-1,i-D,Math.hypot(dx,dz),.64)}
  if(x>=2)edge(i,i-2,2*dx,.26)
  if(y>=2)edge(i,i-D*2,2*dz,.26)
  if(x>=5)edge(i,i-5,dx*5,.19)
  if(y>=5)edge(i,i-D*5,dz*5,.19)
 }
 prev.set(p)
 const pins=grips.map((idx,j)=>({idx,j,at:[34.97,36.35,36.434][j],start:null}))
 const count=edges.length,packed=new Float64Array(edges.flat())
 for(let step=0;step<=4*(last-first);step++){
  const t=first/30+step/120
  for(let a=0;a<p.length;a+=3){
   const friction=p[a+1]<.036?.69:.987
   for(let b=a;b<a+3;b++){
    const q=p[b]
    p[b]+=(q-prev[b])*friction
    prev[b]=q
   }
   p[a+1]-=9.81/14400
  }
  const targets=posePins(t)
  for(const pin of pins){
   const {idx,at,j}=pin
   if(t<at)continue
   mass[idx]=0
   if(!pin.start)pin.start=V().fromArray(p,idx*3)
   pin.start.clone().lerp(targets[j],ease(at,at+.061,t)).toArray(p,idx*3)
  }
  for(let loop=0;loop<10;loop++){
   for(let k=0;k<count;k++){
    const q=(loop%2?count-1-k:k)*4,i=packed[q],j=packed[q+1],a=i*3,b=j*3
    const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2]
    const l=Math.sqrt(x*x+y*y+z*z)+1e-10
    const m=(1-packed[q+2]/l)*packed[q+3]/(mass[i]+mass[j]||1),aa=m*mass[i],bb=m*mass[j]
    p[a]+=x*aa;p[a+1]+=y*aa;p[a+2]+=z*aa
    p[b]-=x*bb;p[b+1]-=y*bb;p[b+2]-=z*bb
   }
   for(let i=0;i<size;i++)if(mass[i]){
    const a=i*3
    p[a+1]=Math.max(.033,p[a+1])
    if(p[a+1]>.145)p[a+2]=Math.max(.641,p[a+2])
   }
  }
  if(!(step%4))nodes.push(new Float32Array(p))
 }
}
export function solver(t,p){
 if(!nodes.length)simulate()
 const state=nodes[Math.max(0,Math.min(nodes.length-1,Math.round(t*30)-first))]
 p.array.set(state)
 return grips.map(i=>V().fromArray(state,i*3))
}
