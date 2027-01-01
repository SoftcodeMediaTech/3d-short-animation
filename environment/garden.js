import * as T from 'three'
import {V,pi,seed,lerp,sat,ease,group,mat,box,mesh,shadow,batch} from './kit.js'
import {surface} from './lookdev.js'
import {botanicalMaterials} from './garden-materials.js'

const tau=pi*2,up=V(0,1,0),radial=a=>V(Math.sin(a),0,Math.cos(a)),tangent=a=>V(Math.cos(a),0,-Math.sin(a))
const tint=(hex,q=1)=>new T.Color(hex).multiplyScalar(q)
// One indexed mesh per surface and planting bed. Every leaf keeps its own UVs,
// even after batching. All coordinates are metres relative to the base.
class Patches {
 constructor(){this.p=[];this.uv=[];this.c=[];this.f=[]}
 add(pt,c,u,v){
  this.p.push(pt.x,pt.y,pt.z);this.c.push(c.r,c.g,c.b);this.uv.push(u,v)
 }
 grid(w,h,point,reverse=false){
  let k=this.p.length/3
  for(let j=0;j<=h;j++)for(let i=0;i<=w;i++,k++){
   const [pt,c,u=i/w,v=j/h]=point(i/w,j/h,i,j)
   this.add(pt,c,u,v)
   if(!i||!j)continue
   const a=k-w-2,b=a+1,d=k-1
   if(reverse)this.f.push(a,d,b,b,d,k)
   else this.f.push(a,b,d,b,k,d)
  }
 }
 stem(start,end,r,c,r2=r,n=6){
  const axis=end.clone().sub(start).normalize(),x=V().crossVectors(axis,Math.abs(axis.y)>.9?V(1,0,0):up).normalize()
  const y=V().crossVectors(axis,x)
  this.grid(n,1,(u,t)=>[start.clone().lerp(end,t).addScaledVector(x,lerp(r,r2,t)*Math.cos(u*tau)).addScaledVector(y,lerp(r,r2,t)*Math.sin(u*tau)),c])
 }
 stone(pos,x,y,z,c,a=0,seg=6){
  const d=radial(a),b=tangent(a)
  this.grid(seg,4,(u,v)=>{
   const ang=(v-.5)*pi,q=Math.cos(ang),p=pos.clone().addScaledVector(b,x*Math.sin(u*tau)*q).addScaledVector(d,z*Math.cos(u*tau)*q)
   p.y+=y*Math.sin(ang)
   return [p,c]
  })
 }
 finish(g,m,label){
  if(!this.p.length)return
  const geo=new T.BufferGeometry()
  for(const [name,data,n] of [['position',this.p,3],['color',this.c,3],['uv',this.uv,2]])geo.setAttribute(name,new T.Float32BufferAttribute(data,n))
  geo.setIndex(this.f);geo.computeVertexNormals();geo.computeBoundingSphere()
  const obj=mesh(g,geo,m,0,0,0)
  obj.name=label
  return obj
 }
}
function wheel(g,m){
 const shell=new Patches()
 function throwClay(profile){
  shell.grid(112,profile.length-1,(u,v,i,j)=>{
   const [radius,height,b=1]=profile[j],theta=u*tau
   const rr=radius*(1+.0022*Math.sin(theta*5+.7*height)+.0017*Math.sin(theta*3))
   const pt=radial(theta).multiplyScalar(rr);pt.y=height
   return [pt,tint(0xfffaf4,b),u,height/.452]
  })
 }
 // Saucer with turned foot, raised lip and recessed centre.
 throwClay([[0,.004,.39],[.159,.004,.48],[.162,.001,.5],[.182,.001,.6],[.189,.007,.74],[.197,.009],
 [.215,.041],[.217,.052],[.215,.059,1.13],[.207,.062,1.18],[.2,.06],[.196,.055,.85],[.19,.03,.67],[.18,.024,.54],[0,.024,.57]])
 // Distinct outer wall, rolled overhang, inner shoulder and floor.
 const profile=[[0,.024,.4],[.142,.024,.48],[.148,.025,.54],[.15,.031,.64],[.15,.042,.72],[.148,.045,.61],[.148,.048,.66],[.158,.055,.8],[.159,.062],[.158,.067,.92]]
 for(let i=0;i<=22;i++){
  const t=i/22
  profile.push([.159+.078*t+.006*Math.sin(t*pi),.072+.29*t,.79+.195*Math.sin(.28+t*2.5)])
 }
 profile.push([.239,.368,.59],[.243,.37,.55],[.253,.37,.7],[.259,.375],[.26,.38,1.13],[.258,.387,.81],
 [.261,.393],[.263,.425,1.08],[.268,.43],[.269,.437,1.17],[.267,.445,1.21],[.26,.451,1.32],[.248,.452,1.24],
 [.238,.449,1.11],[.234,.444,.91],[.233,.437,.72],[.229,.396,.48],[.13,.074,.39],[0,.074,.39])
 throwClay(profile)
 shell.finish(g,m.pot,'Terracotta · slip pattern and saucer')
}
function soil(g,m,bits,r){
 const bed=new Patches()
 bed.grid(64,11,(u,v)=>{
  const p=radial(u*tau).multiplyScalar(.232*v)
  p.y=.419-.013*v*v+.0035*Math.sin(p.x*70)*Math.sin(p.z*91)
  return [p,tint(0xffffff),.5+p.x*2.08,.5+p.z*2.08]
 },true)
 bed.finish(g,m.soil,'Potting soil')
 const colors=[0x58321b,0x90512c,0x372119,0xccb08d,0x624537,0x743c22,0xd9caba]
 for(let i=0;i<228;i++){
  const q=.071+.15*Math.sqrt(r()),p=radial(r()*tau).multiplyScalar(q),w=.002+.006*r()
  p.y=.418-.013*(q/.232)**2+.0035*Math.sin(p.x*70)*Math.sin(p.z*91)
  bits.stone(p,w,.002+.004*r(),w*(.56+r()*1.2),tint(colors[Math.floor(r()*colors.length)]),r()*pi,5)
 }
}
function rosette(g,m,r,side){
 const blades=new Patches(),bits=new Patches(),dew=new Patches()
 soil(g,m,bits,r)
 // Hosta. Outer leaves arch over the lip. Young leaves are paler, narrower
 // and more upright, with a central fold, asymmetric crinkles and a tapered tip.
 for(let i=0;i<26;i++){
  const row=i<10?0:i<18?1:i<24?2:3
  const angle=side*.61+i*2.39996+r()*.26
  const d=radial(angle),l=tangent(angle)
  const reach=[.366,.318,.209,.099][row]*(.86+r()*.21)
  const lift=[.261,.321,.338,.368][row]*(.9+r()*.17)
  const droop=[.246,.141,.05,.005][row]*(.73+r()*.43)
  const width=[.091,.089,.075,.05][row]*(.82+r()*.31)
  const twist=(r()-.5)*1.06,sway=(r()-.5)*.125,root=.065-.016*row
  const pale=tint([0xc6e6b6,0xebf2cc,0xfff3b7,0xfff6ad][row],.97+.28*r())
  const base=d.clone().multiplyScalar(root);base.y=.405
  const joint=d.clone().multiplyScalar(root+.053);joint.y=.484+.038*row+.03*r()
  bits.stem(base,joint,.009,tint(0x758138),.005,7)
  const at=(x,t)=>{
   const span=width*Math.pow(Math.sin(pi*Math.pow(t,.79)),.74)*(.998+.095*Math.sin(t*6.3+angle))
   const pos=joint.clone().addScaledVector(d,(reach-root-.053)*Math.pow(t,1.14))
   pos.addScaledVector(l,span*x+sway*t*t)
   pos.y+=t*lift-droop*t*t*(1.43-.43*(1-t))
   const rib=.0021*Math.cos(Math.abs(x)*pi*7.4*(1.08+.54*(t-.52)))
   const wrinkle=Math.pow(Math.abs(x),3)*.011*Math.sin(15*t+2*x+angle)
   pos.y+=span*(.31*x*x+.27*Math.abs(x)+twist*x*(t-.33))+(wrinkle+rib)*Math.sin(pi*t)
   pos.addScaledVector(d,-Math.abs(x)*span*row*.137)
   return pos
  }
  blades.grid(16,17,(u,t)=>{
   const x=2*u-1
   return [at(x,t),pale.clone().multiplyScalar((.51+.56*ease(0,.61,t))*(1-.088*Math.cos(pi*x)))]
  },true)
  if(row<2)for(let j=0;j<4;j++){
   const p=at((r()-.5)*1.23,.29+r()*.51),s=.0014+.0038*r()
   p.y+=.0007;dew.stone(p,s,s*.78,s*1.22,tint(0xffffff),angle,7)
  }
 }
 bits.finish(g,m.wood,'Petioles · perlite and bark')
 blades.finish(g,m.hosta,'Variegated hosta · 26 curled blades')
 dew.finish(g,m.dew,'Water drops')
}
export function hosta(pot,variation=3298,side=1){
 const m=botanicalMaterials()
 wheel(pot,m)
 rosette(pot,m,seed(variation),side)
 shadow(pot,0,0,.664,.664,.0017,.76)
}
export function porchPots(house){
 for(const side of [-1,1]){
  const pot=group(house,side*1.126,0,.59)
  pot.name=side===1?'Porch · east planter':'Porch · west planter'
  hosta(pot,side>0?3298:1223,side)
 }
}
// Leaves on low branches and runners. The midrib is a ridge on the surface,
// and the pair of adjacent edges share a petiole rather than a billboard.
function smallLeaf(buffer,root,az,length,width,rise,c,roll=0,kind=0){
 const d=radial(az),l=tangent(az)
 const [nx,ny]=kind===2?[2,3]:kind===1?[6,7]:[4,5]
 buffer.grid(nx,ny,(u,t)=>{
  const x=2*u-1
  const curve=kind===1?.79:1
  const spread=Math.sin(pi*(t*.998+.001))**curve
  const w=spread*width*(kind===1?1+.19*Math.cos(t*5*pi):1)
  const p=root.clone().addScaledVector(d,length*t).addScaledVector(l,x*w)
  p.y+=rise*t+spread*width*(.41-.28*x*x+roll*x)
  if(kind===1)p.z+=.006*Math.cos(x*6)*spread
  return [p,c.clone().multiplyScalar((.66+.42*t)*(Math.abs(x)<.05?1.45:.94))]
 },true)
}
const palette=[0xf45531,0xff8455,0xdb2916,0xffd25e,0xfff0cf,0xf66b42]
function daisy(blooms,stems,r,base,hue,sz){
 const normal=V(r()-.5,.37+.94*r(),.38+r()).normalize()
 const side=V().crossVectors(up,normal).normalize(),top=V().crossVectors(normal,side)
 const n=8+Math.floor(r()*5)
 for(let k=0;k<n;k++){
  const a=tau*k/n+sz*59
  const d=side.clone().multiplyScalar(Math.sin(a)).addScaledVector(top,Math.cos(a))
  const l=side.clone().multiplyScalar(Math.cos(a)).addScaledVector(top,-Math.sin(a))
  const span=sz*(.85+.22*r()),curl=r()*.54
  const tone=tint(hue,.84+.35*r())
  blooms.grid(4,5,(u,t)=>{
   const x=2*u-1,f=Math.sin((.003+.992*t)*pi)**.55,w=span*f*(.18+t*.145)
   const p=base.clone().addScaledVector(d,span*(.07+t*.92)).addScaledVector(l,w*x)
   p.addScaledVector(normal,span*(t*.25-f*.14+curl*t*t)+w*x*x*.29)
   return [p,tone.clone().multiplyScalar(.49+.72*Math.sqrt(t))]
  })
 }
 const pollen=base.clone().addScaledVector(normal,.13*sz)
 stems.stone(pollen,.227*sz,.22*sz,.227*sz,tint(0xe69b22),0,8)
 for(let j=0;j<8;j++){
  const p=pollen.clone().addScaledVector(normal,.16*sz).addScaledVector(side,.135*sz*Math.cos(j*2.4)).addScaledVector(top,.135*sz*Math.sin(j*2.4))
  stems.stone(p,sz*.054,sz*.057,sz*.054,tint(j%2?0xffd64d:0xffba22),0,4)
 }
}
export function flowerBox(parent,x,variation=x>0?351:683){
 const boxroot=group(parent,x,.787,.414),m=botanicalMaterials()
 boxroot.name='Cedar window box'
 const r=seed(variation),leaves=new Patches(),stems=new Patches(),blooms=new Patches()
 const cedar=surface('timber',0x76998a,2.65,.33,.82,.64),cap=surface('timber',0xb1c3a6,2.3,.18,.62,.57)
 const nail=mat(0x895a2e,.31,.61)
 box(boxroot,0x232c23,0,.101,0,1.633,.19,.286,.007)
 box(boxroot,m.soil,0,.202,0,1.573,.025,.233)
 for(const k of [-1,1]){
  box(boxroot,cedar,k*.802,.115,0,.052,.216,.317,.008)
  box(boxroot,cap,k*.806,.218,0,.07,.046,.354,.008)
  for(const y of [.075,.157])box(boxroot,cedar,0,y,k*.149,1.625,.081,.028,.004)
  box(boxroot,cap,0,.218,k*.148,1.645,.047,.048,.007)
  box(boxroot,cedar,0,.024,k*.141,1.64,.032,.045,.004)
  for(const u of [.498,.776]){
   box(boxroot,0x40473e,u*k,.11,.164,.043,.222,.011,.004)
   for(const v of [.068,.152])mesh(boxroot,stud,nail,u*k,v,.172,.008,.008,.004)
  }
  box(boxroot,0x35403b,k*.5,-.036,.012,.061,.06,.313,.006)
 }
 for(let i=0;i<23;i++){
  const x=(i/22-.5)*1.448+.032*(r()-.5),base=V(x,.205,.102*r()-.025)
  const top=V(x+.016*(r()-.5),.317+r()*.079,.033+r()*.045)
  stems.stem(base,top,.006,tint(0x3f5523),.004)
  for(let j=0;j<12;j++){
   const pivot=base.clone().lerp(top,.33+r()*.65)
   const color=tint([0x436321,0x819736,0x405f29,0x25481d,0x729029][j%5],.67+.41*r())
   smallLeaf(leaves,pivot,j*2.398+i,.085+.091*r(),.029+.029*r(),(r()-.46)*.135,color,r()-.5,j%4===0?1:0)
  }
  const stem=top.clone().add(V(.035*(r()-.5),.04+.075*r(),.026+r()*.064))
  const hue=palette[(Math.floor(i/3)+(x>0?1:0))%palette.length]
  stems.stem(top,stem,.0031,tint(0x5a721e),.0018)
  daisy(blooms,stems,r,stem,hue,.036+.031*r())
  const off=stem.clone().add(V(.032*(r()-.5),r()*.092-.046,-.069))
  stems.stem(top,off,.0026,tint(0x65832d),.0018)
  if(i%3===0)stems.stone(off,.011,.018,.011,tint(hue))
  else daisy(blooms,stems,r,off,hue,.026+.021*r())
 }
 // Alternating leaves on overhanging ivy.
 for(let k=0;k<7;k++){
  let a=V(-.715+.237*k,.264,.107)
  for(let i=0;i<(k%3===0?10:5);i++){
   const b=V(a.x+.022*Math.sin(i*.82+k*2),i===0?.28:a.y-.028,.204+.018*Math.cos(i*.81))
   stems.stem(a,b,.0026,tint(0x4d6228))
   const side=i%2===0?-1:1
   smallLeaf(leaves,b,side*1.09,.05+.018*r(),.031,-.049,tint(i%3?0x467735:0x829e3e),side*.47,1)
   a=b
  }
 }
 leaves.finish(boxroot,m.foliage,'Ivy and flower leaves')
 blooms.finish(boxroot,m.blooms,'Coral, ivory and apricot petals')
 stems.finish(boxroot,m.wood,'Stems and pollen')
 return boxroot
}
const stud=new T.SphereGeometry(1,8,5)
export function hedge(city,x,variation=701+Math.round(-x*162)){
 const root=group(city,x,0,1.108),m=botanicalMaterials(),r=seed(variation),sprigs=new Patches(),bark=new Patches()
 root.name='Low boxwood hedge'
 // Dense shaded core set behind irregular sprays of small leaves.
 const near=x>-5,half=near?1.37:1.49
 if(near)root.position.x-=.104
 box(root,0x243816,0,.439,0,half*2,.516,.404,.163)
 box(root,0x392719,0,.04,0,half*2+.126,.071,.61,.023)
 box(root,surface('cement',0xc9b79e,3,.128),0,.071,.315,half*2+.164,.137,.057,.011)
 for(let k of [-1,1])box(root,0xb6a48a,k*(half+.056),.071,0,.05,.136,.631,.01)
 for(let i=0;i<15;i++){
  const u=(i/14-.5)*half*1.87
  bark.stem(V(u,.054,0),V(u+.07*r(),.341,.035),.028,tint(0x54371f),.012)
 }
 for(let i=0;i<(near?643:264);i++){
  const a=(r()-.5)*pi*1.64,b=r()*2-1
  const p=V(b*half,.466+Math.sin(a)*(.258+.089*r()),Math.cos(a)*(.239+.062*r()))
  if(i%8===0){p.x=half*(i%16?1:-1);p.z=r()*.48-.24;p.y=.23+r()*.464}
  const variation=.87+.39*r(),light=(.51+ease(.13,.89,p.y)*.68)*variation
  for(let j=0;j<5;j++){
   const hue=[0x466a23,0x77962f,0x659232,0x304f1c,0x3d6d27][Math.floor(r()*5)]
   smallLeaf(sprigs,p,j*2.41+i,.055+.055*r(),.022+.017*r(),.144*(r()-.24),tint(hue,light),r()-.5,2)
  }
 }
 sprigs.finish(root,m.foliage,'Clipped boxwood leaf clusters')
 bark.finish(root,m.wood,'Boxwood twigs')
 shadow(root,0,0,half*2.48,1.18,.001,.62)
 return root
}
