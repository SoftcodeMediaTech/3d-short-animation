import {T,group,box,mesh,art,random,cyl,pi,flat,shadow,V,rod} from './king/studio.js'
import {batch} from './outside.js'

// Continuous agricultural parcels. Survey and asphalt share their setback.
function grain(color,seed){
 const map=art(512,512,(g,w)=>{
  const r=random(seed)
  g.fillStyle=color;g.fillRect(0,0,w,w)
  for(let j=0;j<32;j++){
   g.fillStyle=j%7===0?'#35250732':'#392a171b';g.fillRect(16*j,0,4,w)
   g.fillStyle='#fff7c01a';g.fillRect(16*j+5,0,5,w)
  }
  for(let i=0;i<30000;i++){
   g.fillStyle=i%2?'#fffcb42b':'#27220a22';g.fillRect(w*r(),w*r(),2,1+6*r())
  }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping
 return new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:1})
}
function parcels(root,road){
 const p=group(root),r=random(983),crop=['#e8b337','#9cb133','#659234','#d99c2d','#bfc052','#638d36','#95b15a'].map((c,i)=>grain(c,456+i))
 flat(p,crop[5],0,-.045,1110,2650,2050).rotation.x=-pi/2
 for(const side of [-1,1]){
  for(let row=0;row<4;row++){
   let z=139+(side>0?4:0),j=0
   while(z<1395){
    const end=Math.min(1396,z+38+r()*63+row*27)
    const mat=crop[j===0&&row===0?(side<0?0:1):Math.floor(7*r())]
    const v=[],uv=[],tri=[]
    for(let i=0;i<=48;i++){
     const a=z+(end-z)*i/48,k=2*i,edge=road(a)+side*(6.04+1.17*Math.cos(a*.104))
     for(let f of [0,1]){
      const n=row+f,x=(n?side*[0,57,133,246,536][n]:edge)+.67*side*(1-2*f)
      v.push(x,.017,a);uv.push((x+.14*a)/20,a/21)
     }
     if(i)tri.push(k-2,k,k-1,k-1,k,k+1)
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(v,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geo.setIndex(tri);geo.computeVertexNormals()
    mesh(p,geo,mat);z=end+1.45;j++
   }
  }
  for(let i=0;i<(side>0?0:7);i++){
   const z=154+i*19,x=side*36
   cyl(p,0x704328,x,3.8,z,.145,7.6,.19,9)
   box(p,0x764931,x,7.12,z,2.31,.153,.17)
   for(const s of [-1,1]){
    const pt=t=>V(x+s*.92,7.36-3.5*t*(1-t),z+19*t)
    cyl(p,0x324042,x+s*.92,7.29,z,.093,.245)
    if(i<6)for(let k=0;k<5;k++)rod(p,0x373431,pt(k/5),pt((k+1)/5),.022)
   }
  }
  for(let i=0;i<29;i++){
   const z=169+Math.floor(i/6)*101+r()*46+(side>0?64:0),x=side*(29+r()*24)
   const a=group(p,x,.98,z);a.rotation.y=.5+r()*.23
   cyl(a,0xd59c48,0,0,0,.97,2.27,.97,20).rotation.z=pi/2
   for(let q of [-1,1])cyl(a,0x996733,q*.77,0,0,.975,.065,.975,20).rotation.z=pi/2
   shadow(p,x+.53,z+.33,5.8,3.5).position.y=.052
  }
 }
 batch(p)
}
// Glass spandrels, window bays, recessed floor lines and reflections at a
// constant story height. Towers step down towards the produce exchange.
function curtainWall(i){
 const map=art(512,1024,(g,w,h)=>{
  const r=random(257+i),gl=g.createLinearGradient(0,0,w,0)
  gl.addColorStop(0,'#365d77');gl.addColorStop(.34,'#b5d5e8');gl.addColorStop(.39,'#89b6d1');gl.addColorStop(1,'#215577')
  g.fillStyle=gl;g.fillRect(0,0,w,h)
  for(let y=0;y<h;y+=64)for(let x=0;x<w;x+=48){
   g.fillStyle=r()>.64?'#10224447':'#fff4d615';g.fillRect(x,y,48,64)
   g.fillStyle=['#ffe8cb','#a6d6e8','#f8f7f2','#6b8a98'][i];g.fillRect(x,y,48,i%2?6:17);g.fillRect(x,y,i%2?3:10,64)
   g.fillStyle='#14273999';g.fillRect(x,y+(i%2?6:17),48,5)
   g.fillStyle='#ffffff6e';g.fillRect(x,y,2,64)
   if(r()<.17){g.fillStyle='#ffefce73';g.fillRect(x+10,y+21,38,19)}
  }
  const fade=g.createLinearGradient(0,0,0,h)
  fade.addColorStop(0,'#bfe4ff39');fade.addColorStop(1,'#14283d86')
  g.fillStyle=fade;g.fillRect(0,0,w,h)
 })
 return new T.MeshStandardMaterial({map,metalness:.12,roughness:.41,emissiveMap:map,emissive:0x989ca0})
}
function skyline(root){
 const p=group(root),r=random(32127),materials=[0,1,2,3].map(curtainWall)
 function block(m,x,y,z,w,h,d){box(p,m,x,y,z,1,1,1).scale.set(w,h,d)}
 for(let layer=0;layer<5;layer++){
  for(let i=-11;i<=11;i++){
   const x=i*67+(layer%2)*31+r()*10-5,z=1574+layer*78+r()*18
   let h=(23+layer*12+layer*60*Math.exp(-Math.pow(x/230,2)))*(.66+.45*r())
   const w=29+23*r(),d=30+18*r(),m=materials[Math.floor(r()*4)],shell=[0xe1ded1,0xfff7e5,0x9eaeb7,0xf0e2d0][(i+layer+12)%4]
   if(Math.abs(x)<40&&layer<2)continue
   let y=0
   while(h>0){
    const b=Math.min(h,80)
    block(m,x,y+b/2,z,w,b,d)
    block(shell,x,y+b-.6,z,w+1.1,1.25,d+1.1)
    for(const side of [-1,1])block(shell,x+side*(w*.5-1.2),y+b/2,z-d/2,1.9,b,1.3)
    if((i+layer)%3===0)for(let k of [-.28,0,.28])block(shell,x+k*w,y+b/2,z-d/2-.1,1.56,b,1.5)
    if(i%3===1)for(let k=1;k<b/15;k++)block(shell,x,y+15*k,z-d/2-.1,w,1.21,1.44)
    y+=b;h-=b
   }
   block(0x728893,x,y+3,z,w*.72,6,d*.74)
   block(shell,x+2,y+7,z,w*.4,5,d*.45)
   if(layer>2&&i%2===0)block(0xb0513e,x+2,y+22,z,1.65,26,1.65)
  }
 }
 batch(p)
}
export function hinterland(root,road){
 const distant=group(root)
 parcels(distant,road);skyline(distant)
 distant.name='Agricultural belt and wholesale district'
}
