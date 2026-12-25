import {T,V,mesh,group,ball,rod,ring,cyl,box,basic,pi,tau,random,art,clip,ease,shadow} from './king/studio.js'
import {sailor} from './awak.js'
import {M,C,S,pack,painted,cable,barrel} from './bahan.js'
// Long hull, locally pointing towards -X. The rocker and the sheer rise at the ends.
function strake(root,material,side,lo,hi,flare=0){
 const g=new T.PlaneGeometry(1,1,28,1),p=g.attributes.position,uv=g.attributes.uv
 for(let i=0;i<p.count;i++){
  const u=p.getX(i)*2,q=p.getY(i)>0?hi:lo,b=Math.abs(u),bow=u<0
  const w=(.18+.84*Math.sqrt(q))*(1-(bow?.98:.72)*b**2.6)
  p.setXYZ(i,u*(3.16+q*.45),q*1.24+(.72+.34*u)*b**4+.12*b*b,side*(w+flare))
  uv.setXY(i,(u+1)*.5,p.getY(i)*.65)
 }
 if(side<0){const a=g.index.array;for(let i=0;i<a.length;i+=3){let n=a[i];a[i]=a[i+1];a[i+1]=n}}
 g.computeVertexNormals();mesh(root,g,material)
}
function rigging(p,m,color,raised,detail,canvas){
 const main=group(p)
 cyl(main,m.timber,.16,3.55,0,.055,5.04,.096,12)
 for(let y of [1.55,1.8,3.42,4.84,5.7,5.79])cyl(main,m.rope,.16,y,0,.099,.054,.099,10)
 const a=V(-2.69,2.03,.01),b=V(2.13,5.86,.01),c=V(2.13,1.98,.06)
 const spar=group(main);rod(spar,m.wood,a,b,.054)
 for(let d of [-1,1]){
  const g=new T.PlaneGeometry(1,1,17,15),p0=g.attributes.position
  for(let i=0;i<p0.count;i++){
   const u=p0.getX(i)+.5,v=p0.getY(i)+.5
   const pt=a.clone().lerp(b,u).lerp(c,v*u*(raised?1:.052))
   const bulge=S(pi*u)*S(pi*v)*u*.78+.022*S(30*u)
   p0.setXYZ(i,pt.x,pt.y,pt.z+.138+(raised?bulge:.039*d))
  }
  g.computeVertexNormals()
  if(d===1)mesh(canvas||main,g,m.sail)
  cable(main,m.tar,[V(.16,5.59,0),V(1.21,3.31,d*.46),V(2.06,1.28,d*.81)],.019)
  if(detail)cable(main,m.rope,[V(.16,5.41,0),V(-.65,3.15,d*.53),V(-1.23,1.23,d*.89)],.014)
 }
 if(raised){
  rod(canvas||main,m.rope,a,c,.018);rod(canvas||main,m.rope,b,c,.019)
  for(let j=1;j<8;j++){
   const u=j/8,q=a.clone().lerp(b,u),r=q.clone().lerp(c,u)
   cable(canvas||main,m.rope,[q.clone().add(V(0,0,.14)),q.clone().lerp(r,.5).add(V(0,0,.14+S(pi*u)*u*.78)),r.clone().add(V(0,0,.14))],.006)
  }
 }
 cable(main,m.tar,[V(-3.71,1.88,0),V(-2.09,3.33,0),V(.16,5.91,0)],.016)
 cable(main,m.tar,[V(3.58,2.39,0),V(1.84,3.87,0),V(.16,5.91,0)],.016)
 const banner=new T.PlaneGeometry(1,1,12,1),v=banner.attributes.position
 for(let i=0;i<v.count;i++){let q=v.getX(i)+.5;v.setXYZ(i,.15+q*1.54,5.89+.43*(1-q)*v.getY(i)+.06*S(8*q),.09*S(q*9))}
 banner.computeVertexNormals();mesh(main,banner,color)
}
export function galley(parent,m,{s=1,side='red',raised=true,detail=false,oars=false,launching=false}={}){
 const hull=group(parent);hull.scale.setScalar(s)
 const body=group(hull),stripe=m[side],ribs=detail?10:5
 for(let d of [-1,1]){
  for(let i=0;i<6;i++)strake(body,i===5?stripe:i%2?m.cherry:m.wood,d,i/6,(i+1)/6)
  for(let n of [.21,.42,.78,.99])strake(body,n>.7?m.bronze:m.edge,d,n-.024,n+.018,.016)
  for(let i=-ribs;i<=ribs;i++){
   let u=i/ribs*.8
   const z=d*(1.02*(1-(u<0?.98:.72)*Math.abs(u)**2.6)+.017),y=1.244+(.72+.34*u)*u**4+.12*u*u
   if(detail)box(body,m.pale,u*3.57,y-.069,z,.042,.225,.041)
   if(i%2===0&&Math.abs(u)<.68){
    const k=group(body,u*3.57,y-.103,z+d*.038)
    k.rotation.y=d===1?0:pi
    cyl(k,m.bronze,0,0,.004,.17,.032,.17,12).rotation.x=pi/2
    cyl(k,stripe,0,0,.027,.142,.022,.142,12).rotation.x=pi/2
    cyl(k,m.bronze,0,0,.052,.046,.025,.046,10).rotation.x=pi/2
   }
  }
 }
 const deck=new T.PlaneGeometry(1,1,30,1),pp=deck.attributes.position
 for(let i=0;i<pp.count;i++){
  const u=pp.getX(i)*2
  pp.setXYZ(i,u*3.58,1.205+(.72+.34*u)*u**4+.12*u*u,-pp.getY(i)*2*(1-(u<0?.98:.72)*Math.abs(u)**2.6))
 }
 deck.computeVertexNormals();mesh(body,deck,m.pale)
 rod(body,m.timber,V(-3.15,.46,0),V(-3.81,2.11,0),.088)
 rod(body,m.bronze,V(-3.76,1.99,0),V(-3.86,2.24,0),.083)
 rod(body,m.timber,V(3.15,1.17,0),V(3.66,2.63,0),.104)
 box(body,m.timber,3.46,1.98,0,.157,1.04,.542).rotation.z=-.32
 for(let i=-4;i<5;i++)box(body,m.timber,i*.51,1.266,0,.122,.069,1.73-.042*i*i)
 if(detail){barrel(body,m,1.84,1.32,-.29,.64);barrel(body,m,2.3,1.4,.16,.56)}
 const canvas=launching?group(hull):null
 rigging(body,m,stripe,raised,detail,canvas)
 function unfurl(f){
  const slope=3.83/4.82
  canvas.matrixAutoUpdate=false
  canvas.matrix.set(1,0,0,0,slope*(1-f),f,0,(2.03+slope*2.69)*(1-f),0,0,.24+.76*f,0,0,0,0,1)
  canvas.matrixWorldNeedsUpdate=true
 }
 const helm=detail?sailor(hull,m,side==='blue'?1:3,side==='blue'):null
 pack(body)
 const blades=[]
 if(oars)for(const d of [-1,1])for(let i=-3;i<4;i++){
  const o=group(hull,i*.56,1.17,d*.878)
  rod(o,m.pale,V(0,0,-.14*d),V(0,0,1.89*d),.029)
  box(o,m.wood,0,0,d*1.85,.134,.05,.54)
  blades.push([o,d])
 }
 if(detail)painted(hull)
 const wake=shadow(hull,0,0,9,3.16)
 function waterline(t,ph){
  if(helm)helm(t,1.31,.347,'doubt',{scale:.244,y:1.235,turn:-.43+.2*S(t+ph),look:-.63,lookY:.14,nod:.059*S(3*t+ph),yaw:-.67,pitch:.11,lean:.045*C(2*t+ph)})
  wake.position.y=(-hull.position.y+.052)/s
  wake.visible=hull.position.y<.065
  hull.rotation.x=.028*S(1.48*t+ph)
  for(const [o,d] of blades){o.rotation.order='YXZ';o.rotation.x=d*(.388+.16*S(t*3+ph));o.rotation.y=d*(.29+.41*C(t*3+ph))}
 }
 return {hull,waterline,unfurl}
}
export function fleet(room,cast,m){
 const boats=[]
 for(let row=0;row<5;row++)for(let j=0;j<3;j++){
  const x=-14+j*9+S(j+row)*1.48,z=-24.5-row*5.38+.86*C(j)
  const r=galley(room,m,{s:.64+.11*C(j+row)})
  boats.push({r,x,z,yaw:-.28+.3*C(j),p:j+2*row})
 }
 for(let [x,z,s,yaw] of [[-5.7,-10,.95,.68],[3.81,-11.38,.75,.68],[-15.9,-16,.91,.45]]){
  const r=galley(cast,m,{s,detail:true})
  boats.push({r,x,z,yaw,p:x*.3})
 }
 const guards=[[-12.5,-5.14,.91],[6.04,-3.34,.87]].map(([x,z,s])=>({r:galley(cast,m,{s,side:'blue',raised:true,oars:true,detail:true}),x,z,s}))
 const invader=galley(cast,m,{s:1.025,raised:true,oars:true,detail:true})
 const other=galley(room,m,{s:.91,oars:true})
 function animation(t){
  const earlier=ease(7.8,12.2,t)-ease(32.21,39.63,t)
  for(let {r,x,z,yaw,p} of boats){
   const h=r.hull,s=h.scale.x
   h.visible=earlier<.998
   h.position.set(x-.54*S(.34*t+p),-.368*s+.04*S(t*1.81+p),z+.39*C(.31*t+p)-earlier*53)
   h.rotation.y=yaw+.05*S(t*.26+p);r.waterline(t,p)
  }
  for(const {r,x,z,s} of guards){
   r.hull.position.set(x+.32*S(.43*t+x),-.36*s+.034*S(2*t+x),z+.128*C(t+x))
   r.waterline(t,x);r.hull.rotation.y=.068*S(.64*t+x)
  }
  const f=ease(15,22.8,t)-ease(23,27,t)
  invader.hull.position.set(-6.38-.82*f,-.368+.052*C(2*t),13.6-7.92*f)
  invader.hull.rotation.y=-1.58-.19*(1-f)-.48*ease(23,26,t)
  invader.waterline(t,.3)
  other.hull.position.set(-13.4,-.32,11.4-3.5*f);other.hull.rotation.y=-1.26;other.waterline(t,1)
 }
 return {animation,invader}
}
export function spray(scene,count=55){
 const g=group(scene),r=random(2359),parts=[]
 const mat=basic(0xecfffd,{transparent:true,opacity:.79,depthWrite:false})
 for(let j=0;j<count;j++){
  const a=tau*r(),v=.51+1.55*r()
  parts.push([mesh(g,new T.IcosahedronGeometry(1,0),mat),S(a)*v,C(a)*v,.35+1.57*r(),r()*.37])
 }
 return (x,z,t)=>{
  g.visible=t>=0&&t<1.59
  g.position.set(x,.04,z)
  for(const [o,vx,vz,h,d] of parts){
   const u=clip((t-d)/1.13);o.position.set(vx*u,h*4*u*(1-u),vz*u)
   o.scale.setScalar(.063*S(u*pi));o.scale.y*=1.7
  }
 }
}
