// Local +Z is forward. Cross sections run bottom to top, in metres.
import {T,mesh,group,V,S,C,pi} from './production.js'
const cache=new Map()
function shared(key,make){
 if(!cache.has(key))cache.set(key,make())
 return cache.get(key)
}
function surface(points,n,r,uv){
 const idx=[]
 for(let i=0;i<r-1;i++)for(let j=0;j<n;j++){
  const a=i*n+j,b=i*n+(j+1)%n
  idx.push(a,b,a+n,b,b+n,a+n)
 }
 for(let j=1;j<n-1;j++){
  const k=(r-1)*n
  idx.push(0,j+1,j,k,k+j,k+j+1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals()
 return g
}
// [height, half width, half depth, shift forward, lateral offset]
export function profile(rows,n=16,p=.79,hard=false){
 return shared(JSON.stringify(['p',rows,n,p,hard]),()=>{
  const xyz=[],uv=[],f=a=>Math.sign(a)*Math.pow(Math.abs(a)<1e-8?0:Math.abs(a),p)
  rows.forEach(([y,w,d,z=0,x=0],i)=>{
   for(let j=0;j<n;j++){
    const a=j*pi*2/n
    xyz.push(x+w*f(S(a)),y,z+d*f(C(a)))
    uv.push(j/n,i/(rows.length-1))
   }
  })
  const g=surface(xyz,n,rows.length,uv)
  if(!hard)return g
  const cut=g.toNonIndexed();cut.computeVertexNormals();return cut
 })
}
export const form=(root,m,rows,n,p,hard)=>mesh(root,profile(rows,n,p,hard),m,0,0,0)
// Bevelled plates, centred about the local XY plane.
export function plate(parent,m,xy,z=0,d=.008,b=.0015){
 const geo=shared(JSON.stringify(['b',xy,d,b]),()=>{
  const path=new T.Shape(xy.map(([x,y])=>new T.Vector2(x,y)))
  const g=new T.ExtrudeGeometry(path,{depth:d,bevelEnabled:b>0,bevelSegments:1,bevelSize:b,bevelThickness:b})
  g.translate(0,0,-d/2);return g
 })
 return mesh(parent,geo,m,0,0,z)
}
// Tapered, swept section. Hair locks, eyelids, piping, digit joints.
export function sweep(parent,m,knots,n=7,ratio=1){
 const geo=shared(JSON.stringify(['s',knots,n,ratio]),()=>{
  const points=knots.map(k=>V(...k.slice(0,3))),curve=new T.CatmullRomCurve3(points,false,'catmullrom',.4)
  const count=(knots.length-1)*3,xyz=[],uv=[]
  let X=V(1,0,0)
  if(Math.abs(X.dot(curve.getTangent(0)))>.9)X=V(0,1,0)
  for(let i=0;i<=count;i++){
   const j=Math.min(Math.floor(i/3),knots.length-2),u=i/3-j
   const w=knots[j][3]*(1-u)+knots[j+1][3]*u
   const c=curve.getPoint(i/count),Y=curve.getTangent(i/count),Z=V().crossVectors(X,Y).normalize()
   X=V().crossVectors(Y,Z).normalize()
   for(let l=0;l<n;l++){
    const a=2*pi*l/n
    xyz.push(...c.clone().addScaledVector(X,w*S(a)).addScaledVector(Z,ratio*w*C(a)).toArray())
    uv.push(l/n,i/count)
   }
  }
  return surface(xyz,n,count+1,uv)
 })
 return mesh(parent,geo,m,0,0,0)
}
// Place a shaped segment from proximal (1) to distal (0), with an explicit bend plane.
export function span(g,a,b){
 const y=V(...a).sub(V(...b)),length=y.length()
 y.normalize()
 const x=V().crossVectors(y,Math.abs(y.z)>.986?V(0,1,0):V(0,0,1)).normalize()
 if(x.x<0)x.negate()
 const z=V().crossVectors(x,y)
 g.position.fromArray(b);g.scale.y=length
 g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))
}
export function hinge(from,to,pole,a,b){
 const delta=V(...to).sub(V(...from)),l=Math.max(.0001,delta.length()),v=delta.normalize()
 const u=V(...pole);u.addScaledVector(v,-u.dot(v)).normalize()
 const t=Math.min(l*.64,Math.max(.36*l,(l*l+a*a-b*b)/(2*l)))
 return V(...from).addScaledVector(v,t).addScaledVector(u,Math.sqrt(Math.max(0,a*a-t*t))).toArray()
}
export function localPoint(g,x,y,z){return V(x,y,z).applyQuaternion(g.quaternion).add(g.position).toArray()}
export function boot(root,sole,upper,trim){
 const g=group(root)
 form(g,sole,[[-.08,.072,.143,.045],[-.069,.079,.15,.045],[-.038,.081,.15,.045],[-.031,.075,.14,.045]],12,.47)
 form(g,upper,[[-.038,.077,.145,.045],[.004,.075,.142,.044],[.022,.072,.132,.037],[.047,.069,.087,.01],[.12,.063,.073]],16,.64)
 form(g,trim,[[-.045,.08,.15,.045],[-.035,.08,.15,.045]],12,.48)
 return g
}
