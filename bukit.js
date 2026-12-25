import {T,V,mesh,group,cyl,box,rod,random,art,clip,ease,pi,tau} from './king/studio.js'
import {pack,M,S,C} from './bahan.js'
const sq=x=>x*x
const mound=(x,z,cx,cz,w,h)=>Math.exp(-sq((x-cx)/w)-sq((z-cz)/h))
// The ridge between the approaches to the harbour and the work site.
// Keep a level cross section through the road and a sloping beach at the launch.
export function height(x,z){
 const shore=ease(10.52,19,x),base=(x-11.6)*.132
 const crest=-18.4+2.46*S(.242*x)+1.34*C(.49*x)
 const ridge=12.8*mound(x,z,31,crest,24,7.7)+6.31*mound(x,z,17,-22,8,7)
  +6.47*mound(x,z,40,-20,8,10)+6.4*mound(x,z,49,-9,9,12)
 const back=12.7*mound(x,z,21,-55,10,9)+14.6*mound(x,z,44,-58,15,10)
  +5.92*mound(x,z,36,-50,8,6)+7.52*mound(x,z,59,-43,9,16)
 const uneven=.49*S(x*.81+z*.6)+.32*C(x*.46-z*.8)+.14*S(x*2.4+z*1.4)
 const edge=ease(3.41,8.5,Math.abs(z+39))*ease(-4.7,-11,z)
 return base+shore*edge*(ridge+back+uneven+.28)
}
export function landscape(parent,m){
 const rand=random(22553),rr=(a,b)=>a+rand()*(b-a)
 const terrain=art(512,512,g=>{
  g.fillStyle='#e0dcb7';g.fillRect(0,0,512,512)
  for(let j=0;j<18000;j++){
   g.fillStyle=j%4?'#5150392b':'#faf2b536'
   g.fillRect(rand()*512,rand()*512,rr(1,6),rr(1,5))
  }
 })
 terrain.wrapS=terrain.wrapT=T.RepeatWrapping;terrain.repeat.set(13,19)
 const g=new T.PlaneGeometry(66,114,152,228)
 g.rotateX(-pi/2);g.translate(42,0,-29)
 const p=g.attributes.position,colors=new T.BufferAttribute(new Float32Array(p.count*3),3)
 const c=new T.Color(),rock=new T.Color(0xcfb696)
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),z=p.getZ(j),y=height(x,z)
  p.setY(j,y-.052)
  const slope=Math.hypot(height(x-.5,z)-height(x+.5,z),height(x,z-.5)-height(x,z+.5))
  c.set(0x669340).lerp(new T.Color(0x9fb754),.46+.19*S(.59*x+.71*z)+.26*C(z*.47-x*.28))
  c.lerp(rock,ease(1.16,2.36,slope)*.59).multiplyScalar(rr(.91,1.06))
  colors.setXYZ(j,c.r,c.g,c.b)
 }
 g.setAttribute('color',colors);g.computeVertexNormals()
 const surface=mesh(parent,g,M(0xffffff,{map:terrain,vertexColors:true,roughness:.97}))
 surface.receiveShadow=surface.castShadow=true
 const oak=[0x41572d,0x718340,0x395631,0x596a32,0x283f25,0x858434].map(c=>M(c))
 const stones=[0x998a75,0xb0a089,0x897866,0xbba886,0x73675a].map(c=>M(c))
 const camp=(x,z)=>z>-47.36&&z<-42.21&&(Math.abs(x-30.68)<2.49||Math.abs(x-36.62)<2.49)
 const vegetation=group(parent),shrub=new T.IcosahedronGeometry(1,0)
 const lump=(material,x,y,z,w,h,d,angle)=>{
  const o=mesh(vegetation,shrub,material,x,y,z)
  o.scale.set(w,h,d);o.rotation.y=angle
  return o
 }
 function pine(x,z,h,kind){
  if(camp(x,z))return
  const y=height(x,z)
  cyl(vegetation,m.timber,x,y+h*.086,z,h*.022,h*1.19,h*.057,6)
  if(kind===0){
   for(let i=0;i<3;i++)lump(oak[4],x,y+(.48+.187*i)*h,z,h*(.151-.024*i),h*.357,h*(.15-.02*i),rr(0,pi))
  }else if(kind===1){
   for(let i=0;i<3;i++)cyl(vegetation,oak[(i+2)%5],x,y+h*(.45+.168*i),z,.012,h*.498,h*(.264-i*.042),8)
  }else{
   const tone=Math.floor(rand()*4)
   for(let i=0;i<6;i++){
    const a=i*tau/5,r=i===5?0:h*.176
    lump(oak[(tone+(i===5?1:0))%4],x+r*C(a),y+(i===5?.89:.717)*h,z+r*S(a),.248*h,.251*h,.276*h,a)
   }
  }
 }
 for(let i=0;i<1390;i++){
  const x=rr(12.21,64),z=rr(-67,-6.2),y=height(x,z)
  const road=Math.abs(z+39)
  if(camp(x,z)||road<3.8||y<.02||Math.hypot(x-19.3,z+2.61)<4.2)continue
  const pass=x>21&&x<33&&z>-31&&z<-7
  const near=z>-36&&z<-27&&x<44
  const side=z<-43&&z>-47
  const steep=Math.hypot(height(x+1,z)-y,height(x,z+1)-y)
  if(steep>1.81||i%6===0){
   const r=rr(.34,1.41)*(near||side?.54:pass?.56:1)
   lump(stones[i%5],x,y-.48*r,z,r,r*rr(.73,1.38),r*rr(.56,1.35),rr(0,pi))
  }else if(near||i%6===0||(pass&&x>23.6&&x<28.5)){
   const q=rr(.23,.73)
   lump(oak[i%5],x,y+.07,z,q,.73*q,q*.89,rr(0,pi))
  }else pine(x,z,rr(1.31,side?3.53:4.46),i%4)
 }
 // Shrub patches and wind-bent pines on both faces of the pass.
 for(let j=0;j<150;j++){
  const x=rr(16,42),z=rr(-24,-7.24)
  if(x>24.2&&x<28.1&&z<-13.5)continue
  if(j%4===0)pine(x,z,rr(1.76,3.32),j%5)
  else{
   const radius=rr(.42,1.23)
   for(let i=0;i<3;i++){
    const a=x+rr(-.45,.45),b=z+rr(-.45,.45)
    lump(oak[(j+i)%5],a,height(a,b)-.16,b,radius*.9,radius*.88,radius*.87,i)
   }
  }
 }
 for(let j=0;j<122;j++){
  const x=rr(12.6,56),z=rr(-59,-47.51)
  pine(x,z,rr(1.42,4.26),j%4)
 }
 // Tall silhouettes, off the camera's path, give the ridge a readable crest.
 for(let x of [16.9,18.1,19.65,20.6,22.55,23.32,29.1,30.3,32.8,34.2,34.99,36.32,38.6,42.5]){
  const z=-18.4+2.46*S(.242*x)+1.34*C(.49*x)
  pine(x,z,rr(2.13,4.27),0)
 }
 for(let j=0;j<9;j++)pine(15+j*3.28,rr(-46,-44.5),rr(2.66,4.47),j%4)
 // Stacked timber, a couple of canvas shelters and marker pennants along the trail.
 for(let x of [20,26,32,39,46]){
  const z=-43.53,y=height(x,z)
  for(let i=0;i<6;i++){
   const k=i<3?i:i<5?i-2.5:1
   const a=y+.16+(i<3?0:i<5?.28:.56)
   rod(vegetation,m.cherry,V(x-1.3,a-.17,z+.31*k),V(x+1.3,a+.17,z+.31*k),.146)
  }
 }
 for(let x of [24.81,35.82,41.29]){
  const z=-42.04,y=height(x,z)
  cyl(vegetation,m.wood,x,y+1.61,z,.039,3.52,.057,9)
  const flag=new T.PlaneGeometry(1,1,8,2),q=flag.attributes.position
  for(let i=0;i<q.count;i++){
   const u=q.getX(i)+.5,v=q.getY(i)
   q.setXYZ(i,u*1.68,.77*v*(1-.87*u)-.21*u,.164*S(7*u))
  }
  flag.computeVertexNormals();mesh(vegetation,flag,m.red,x,y+2.98,z)
 }
 for(let x of [30.68,36.62]){
  // Canvas sits on a graded earthen bed away from the trees.
  const bed=height(x,-44.67)
  box(vegetation,m.soil,x,bed-.344,-44.67,3.59,.92,3.28).rotation.z=.134
  const z=-44.67,y=height(x,z)+.38
  for(let d of [-1,1])box(vegetation,m.sail,x,y+.642,z+.67*d,3.32,.117,2.27).rotation.x=d*.882
  for(let d of [-1,1])cyl(vegetation,m.wood,x+1.47*d,y+.614,z,.041,2.43,.057,9)
 }
 pack(vegetation);vegetation.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}})
}
