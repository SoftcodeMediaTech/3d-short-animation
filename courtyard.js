import {surface,masonry} from './stone.js'
import {T,V,group,box,ball,rod,ring,cyl,basic,mesh,art,pi,tau,random,flat,shadow,ease} from './king/studio.js'
import {lightSet} from './src/finishes.js'
import {finishLighting,brass,satin} from './studio/surfaces.js'
import {relief} from './studio/environment.js'
const rng=random(455)
export const metal=(color,roughness=.33,metalness=.59)=>new T.MeshStandardMaterial({color,roughness,metalness})
export const gilt=metal(0xffbd52,.29),burnt=metal(0x954116),navy=metal(0x094050,.39,.35),black=metal(0x241724)
import {tile,maps} from './textures.js'
import {person} from './studio/actors.js'
export const wood=metal(0xffba86,.73,0)
const sin=Math.sin,cos=Math.cos
function vase(p,x,y,z,s,m=0xb8542b){
 const q=group(p,x,y,z);q.scale.setScalar(s)
 mesh(q,new T.LatheGeometry([[.19,0],[.16,.09],[.3,.43],[.32,.55],[.305,.61],[.14,.77],[.13,.92],[.18,.97],[.17,1],[.11,.99],[.11,.8],[.04,.73]].map(([a,b])=>new T.Vector2(a,b)),20),m)
 for(let d of [-1,1])ring(q,m,d*.2,.755,0,.125,.034).rotation.x=0
 for(let [y,r] of [[.415,.296],[.46,.307],[.61,.306],[.93,.146]])cyl(q,0x552a20,0,y,0,r+.004,.028,r+.002,24)
 return q
}
function canopy(p,x,y,z,w,tone){
 const sheet=new T.PlaneGeometry(w,2.56,30,22),a=sheet.attributes.position
 for(let i=0;i<a.count;i++){
 const u=a.getX(i),v=a.getY(i),s=(1.28-v)/2.56
 a.setXYZ(i,u,.96*(1-s)-.28*sin(pi*s)+.032*cos(u*9),2.4*Math.min(.89,s)-.025*sin(14*u))
 }
 sheet.computeVertexNormals()
 const map=art(512,128,g=>{g.fillStyle='#ffdfaf';g.fillRect(0,0,512,128);g.fillStyle=tone
 for(let j=0;j<8;j++){g.fillRect(j*64,0,31,128);g.fillRect(j*64+36,0,3,128)}
 g.fillRect(0,117,512,3)})
 const awning=mesh(p,sheet,new T.MeshStandardMaterial({map,side:T.DoubleSide}),x,y,z)
 for(let d of [-1,1])cyl(p,wood,x+d*(w*.5-.08),y*.5,z+2.07,.05,y+.35,.065,10)
 rod(p,wood,V(x-w*.5,y+.095,z+2.08),V(x+w*.5,y+.095,z+2.08),.054)
}
function baskets(p,x,z){
 box(p,wood,x,.57,z,3.25,1.14,.83)
 for(let j=0;j<3;j++){
 let q=group(p,x+(j-1)*1.05,1.14,z)
 for(let y of [.06,.21])box(q,wood,0,y,.401,1,.13,.035)
 for(let d of [-1,1])box(q,wood,d*.481,.145,0,.05,.29,.81)
 for(let a=0;a<24;a++){
 let fruit=mesh(q,fruitGeo,[0xb32c13,0xff9926,0x789c28][j],(a%5-2)*.174+rng()*.04,.23+rng()*.11+.135*(a>19),a>19?0:(Math.floor(a/5)-1.5)*.175)
 fruit.scale.set(.098,.105,.096)}
 }
}
const fruitGeo=new T.IcosahedronGeometry(1,1)
function batch(parent){
 parent.updateMatrixWorld(true)
 const bins=new Map()
 parent.traverse(o=>{if(o.isMesh){const key=o.geometry.uuid+o.material.uuid
 if(!bins.has(key))bins.set(key,[])
 bins.get(key).push(o)}})
 for(let list of bins.values())if(list.length>5){
 const b=new T.InstancedMesh(list[0].geometry,list[0].material,list.length)
 list.forEach((o,i)=>{b.setMatrixAt(i,o.matrixWorld);o.removeFromParent()});parent.add(b)
 }
}
import {ridge,slab} from './stone.js'
export {vase}
function palm(o,x,z,h){
 const trunk=group(o,x,0,z)
 cyl(trunk,wood,0,h/2,0,.188,h,.31,14)
 for(let j=0;j<28;j++)cyl(trunk,0x85513b,0,h*j/28+.1,0,.338-j*.004,.16,.308-j*.004,11)
 for(let j=0;j<21;j++){
  let q=group(trunk,0,h,0);q.rotation.y=2.4*j;q.rotation.z=(j%7)*.196-.21
  const g=new T.BufferGeometry(),p=[],l=2.75+.72*rng()
  for(let i=0;i<44;i++){
   let u=i/44,a=l*u,b=.55*Math.sin(pi*u)-u*u,r=.46*Math.sin(pi*Math.pow(u,.7))+.05
   for(let d of [-1,1])p.push(a,b,0,a+.095,b+.017,0,a+.31,b-.18-.12*rng(),d*r)
   if(i%6===0){const v=(i+6)/44
    rod(q,0x83823b,V(a,b,0),V(v*l,.55*sin(pi*v)-v*v,0),.024)}
  }
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals()
  const c=metal([0x558536,0x6b982c,0x315b31,0x407438][j%4],.8,0);c.side=T.DoubleSide;mesh(q,g,c)
 }
 for(let d of [-1,1])ball(trunk,0xa35322,d*.31,h-.36,0,.18,.38,.23)
}
function clockTower(o){
 const q=group(o,1.25,0,-65),glass=metal(0x22616b,.25,.43),trim=0xdeb479
 q.scale.set(.83,.72,.82)
 for(let a=-2;a<=2;a++){
  const x=6.4*a,h=29-8*Math.abs(a)
  box(q,0xb88760,x,h*.5,0,6.36,h,6)
  box(q,glass,x,h*.5,3,5.07,h-.5,.19)
  for(let i=-2;i<3;i++)box(q,trim,x+1.18*i,h*.5,3.12,.112,h,.21)
  for(let j=1;j<h;j++)box(q,trim,x,j,3.13,5.75,.112,.23)
  box(q,trim,x,h,0,6.75,.34,6.5)
 }
 box(q,0x16625a,0,32,0,6.1,6,5.9)
 const face=group(q,0,32,3.08)
 cyl(face,0xfff7ca,0,0,0,2.65,.2,2.65,72).rotation.x=pi/2
 ring(face,gilt,0,0,.14,2.63,.146).rotation.x=0
 for(let i=0;i<12;i++){let a=i*pi/6;box(face,black,2.28*sin(a),2.28*cos(a),.126,.17,.45,.06).rotation.z=-a}
 rod(face,black,V(0,0,.2),V(.98,1.04,.2),.105);rod(face,black,V(0,0,.2),V(-1.91,.81,.2),.088)
 for(let j=0;j<6;j++)box(q,j%2?gilt:glass,0,35+.65*j,0,6.38-.83*j,.67,6.38-.83*j)
 cyl(q,gilt,0,40,0,.13,5,.82)
 ball(q,gilt,0,41,0,.53)
 mesh(q,new T.TorusGeometry(1.08,.24,12,36,pi*1.59),gilt,0,43.48,0).rotation.z=pi*.705
}
function souk(o){
 const brick=surface('sandstone_blocks_05',0xffe5c6,1.64),trim=0xffdda3
 const pane=metal(0x153b48,.26,.38)
 for(let d of [-1,1]){
 for(let i=0;i<5;i++){
 const x=d*(7.6+6.2*i),z=-15-(i%2)*.48,h=10+(i%3)*1.4,q=group(o,x,0,z)
 box(q,brick,0,h/2,-2.5,6.2,h,5)
 for(let y of [4.88,h])box(q,trim,0,y,0,6.25,.26,.61)
 for(let a=-1;a<=1;a++){
  const x=a*1.83
  box(q,pane,x,1.78,.015,1.54,3.54,.16)
  for(let b of [-1,1])box(q,trim,x+.814*b,1.78,.128,.12,3.56,.24)
  mesh(q,new T.TorusGeometry(.807,.098,8,26,pi),trim,x,3.51,.128)
  mesh(q,new T.CircleGeometry(.8,26,0,pi),pane,x,3.51,.092)
  box(q,wood,x,7.37,.32,1.7,3.49,.73)
  box(q,pane,x,7.44,.72,1.34,2.89,.14)
  for(let b=-3;b<=3;b++)box(q,wood,x+.192*b,7.4,.8,.06,3.03,.17)
  for(let b=-5;b<=5;b++)box(q,wood,x,7.4+.265*b,.84,1.53,.077,.18)
  for(let y of [5.62,9.13])box(q,wood,x,y,.53,1.83,.18,1.11)
 }
 canopy(q,0,3.76,.03,5.63,['#b74223','#058383','#ab6017'][(i+(d===1?1:0))%3]);baskets(q,0,1.51)
 for(let i=0;i<3;i++)vase(q,2-.47*i,0,2.41,.56+.42*rng())
 }
 // White galleries and slender minarets behind the open street
 const q=group(o,d*7.33,0,-28)
 for(let i=0;i<4;i++){
  let y=i*3.63,r=1.08-i*.145
  cyl(q,0xfff0d9,0,y+1.8,0,r,3.6,r+.06,12);cyl(q,trim,0,y+3.55,0,r+.39,.42,r+.07,12)
  for(let b=0;b<5;b++)cyl(q,0xb79982,0,y+.68+b*.45,0,r+.06,.086,r+.076,12)
 }
 cyl(q,0xeeebcf,0,15.61,0,.093,2.39,.79,12);ball(q,gilt,0,17.02,0,.28)
 for(let j=0;j<3;j++){
 let x=d*(j*1.48-3.17);box(q,0xddccae,x,2,-.15,1.49,4,.5)
 box(q,pane,x,1.46,.19,1.11,2.92,.16)
 mesh(q,new T.CircleGeometry(.555,24,0,pi),pane,x,2.92,.277)
 }
 }
 masonry(o,[brick]);clockTower(o)
}
function work(o,materials,d){
 // Sample rests at table height after the porter puts it down.
 const q=group(o,2.9*d,0,-.57)
 box(q,wood,0,1.16,0,1.72,.14,.68,.025)
 for(let a of [-1,1])for(let b of [-1,1])box(q,wood,.68*a,.545,.24*b,.11,1.09,.12)
 for(let i=0;i<5;i++)box(q,materials[i%4],0,.1+.166*i,0,1.08,.157,.55,.018).rotation.y=.06*sin(i*47)
 const p=group(o,4.72*d,0,.28)
 for(let i of [-1,1])box(p,wood,0,.09,.56*i,1.91,.18,.19)
 for(let i=-2;i<=2;i++)box(p,wood,i*.38,.22,0,.35,.08,1.7)
 for(let i=0;i<6;i++)box(p,materials[i%4],0,.344+.17*i,0,1.49,.16,1.46,.017).rotation.y=.02*sin(i)
 const tool=group(p,0,1.414,0);tool.rotation.y=-.43
 cyl(tool,wood,.1,0,0,.066,1.03).rotation.z=pi*.5
 cyl(tool,black,-.39,.018,0,.137,.49).rotation.x=pi*.5
 for(let i=0;i<3;i++){
  const c=group(o,d*4.74,0,2.53+i*3.21)
  box(c,black,0,.039,0,.71,.078,.71,.034)
  cyl(c,0xf15313,0,.559,0,.085,.962,.303)
  for(let j of [0,1])cyl(c,0xffeee3,0,.505+j*.235,0,.191-j*.053,.119,.22-j*.053)
 }
}
export function set(room,cast){
 lightSet(room,'room');lightSet(cast,'stage');room.userData.exterior=true
 const o=group(room);wood.map=tile('wood_table_worn');wood.bumpMap=wood.map;wood.bumpScale=.018;wood.color.set(0xf5c59c)
 ridge(o);souk(o);street(o);finishing(o)
 box(o,surface('sandstone_blocks_05',0xffdfb6,1.26,22,12),0,-.224,-68.5,120,.44,80)
 for(let i=-5;i<=5;i++){
  const q=group(o,i*3.25,0,-44)
  box(q,0xceb197,0,2.92,0,3.25,5.84,1.03)
  box(q,0x425362,0,1.87,.6,2.51,3.74,.2)
  for(let k=-1;k<=1;k++)box(q,0xe9c397,k*.89,1.89,.72,.076,3.78,.1)
  box(q,0xffefd2,0,4.16,.65,3.255,.3,.73)
  box(q,0xffeddd,0,5.88,.36,3.26,.28,1.91)
 }
 for(let d of [-1,1])for(let i=0;i<3;i++)palm(o,d*(4.16+7.5*i),-11.53,7.2+rng()*2.6)
 const fields=[]
 box(o,surface('brown_mud_rocks_01',0xffdbad,2.45,18,15,.32),0,-.126,-2,66,.246,53)
 box(o,0x867a69,0,-.032,5.6,7.22,.06,12)
 for(let d of [-1,1]){
  let mats=Array.from({length:4},(_,k)=>slab(d===1,k+4*(d+1)))
  fields.push(mats)
  for(let j=0;j<8;j++)for(let k=0;k<2;k++){
   let b=box(o,mats[Math.floor(rng()*4)],d*(.9+k*1.8),-.055,.35+1.5*j,1.793,.11,1.493,.009)
   b.rotation.y=pi*(j%2)
  }
  work(o,mats,d)
 }
 batch(o);finishLighting(room,cast,true)
 if(maps.sky){room.background=maps.sky;room.backgroundRotation.y=2;room.environment=maps.hdr;room.environmentRotation.y=2}
 const floor=cast.getObjectByName('shadow floor');floor.scale.set(2,2,1);floor.material.opacity=.53
 room.children.find(l=>l.isHemisphereLight).intensity=.89
 room.fog=new T.FogExp2(0xb3d6f5,.0105)
 const lights=[]
 for(let s of [room,cast]){
  const sun=s.getObjectByName('Sunlight'),r=s===room?23:13
  sun.target.position.set(0,0,s===room?-3:0);sun.position.copy(sun.target.position).add(V(-18,29,15))
  if(s===room)sun.shadow.mapSize.set(3072,3072)
  lights.push(sun)
  Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,far:85});sun.shadow.camera.updateProjectionMatrix()
 }
 return {fields,lights}
}
function finishing(o){
 // Tumbled gravel on fine dust at the boundary of the laid tiles.
 const rand=random(72331),chip=new T.IcosahedronGeometry(1,0)
 const stones=[0x8b6d58,0x695552,0xb59a80,0xdbbb9a,0xaf8771,0x634a3a]
 for(let d of [-1,1]){
  for(let i=0;i<820;i++){
   let x=3.78+Math.pow(rand(),1.66)*2.25,z=rand()*11.7-.33
   if((x>3.68&&x<5.79&&z<1.37)||[2.53,5.74,8.95].some(q=>Math.abs(z-q)<.48&&Math.abs(x-4.74)<.46))continue
   const r=.013+rand()**3*.064
   const b=mesh(o,chip,stones[i%6],x*d,r*.32-.004,z)
   b.rotation.y=6*rand();b.scale.set(r*1.15,r*.49,r*(.54+rand()*.5))
  }
  // Cast metal drain grates run along the two outer kerbs.
  for(let j=0;j<8;j++){
   const z=.35+j*1.5
   box(o,black,3.651*d,.001,z,.082,.008,1.482)
   for(let n=-13;n<=13;n++)box(o,navy,3.651*d,.008,z+.054*n,.081,.008,.016)
  }
  // A pair of metal buckets with a wooden brush and a folded length of hose.
  for(let i=0;i<2;i++){
   const q=group(o,d*(4.67+i*1.04),0,-2.26)
   const steel=metal(i?0x6b8488:0xbcc2bc,.26,.6)
   const profile=[[.001,.002],[.318,.002],[.394,.716],[.371,.716],[.296,.046],[.001,.046]]
   mesh(q,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),28),steel)
   ring(q,steel,0,.708,0,.391,.024)
   for(let y of [.07,.51,.55])ring(q,steel,0,y,0,.315+.11*y,.012)
   if(i){
    let hand=rod(q,wood,V(.05,.28,0),V(-.365,1.45,.21),.045)
    cyl(q,0x6d604e,0,.397,0,.331,.06)
   }else{
    const bail=mesh(q,new T.TorusGeometry(.406,.015,6,28,pi),steel,0,.64,0)
    bail.rotation.x=-.71
   }
  }
  for(let j=0;j<4;j++)ring(o,navy,d*5.82,.075+j*.105,3.51,.663+j*.032,.055)
 }
}
function street(o){
 const light=0xffedcd,cap=0xd8ac6a,shade=0x725442
 // A colonnaded walk between the market and the distant towers.
 for(let i=-4;i<=4;i++){
  let q=group(o,i*2.86,0,-19.37)
  const wall=box(q,0xdec497,0,5.36,0,2.86,2.14,1.23)
  box(q,cap,0,6.45,0,2.861,.146,1.36)
  box(q,light,0,6.58,0,2.861,.143,1.51)
  for(let k=-2;k<=2;k++)box(q,shade,.46*k,5.79,.635,.318,.69,.077,.028)
  for(let d of [-1,1]){
   const p=group(q,d*1.287,0,0)
   cyl(p,light,0,1.73,0,.137,3.46,.139,12)
   for(let [y,r] of [[.16,.161],[.34,.159],[3.29,.148],[3.39,.152]])cyl(p,cap,0,y,0,r,.126,r,12)
  }
  const shape=new T.Shape()
  shape.moveTo(-1.43,4.85);shape.lineTo(-1.43,3.45);shape.lineTo(-1.15,3.45);shape.bezierCurveTo(-1.153,4.11,-.73,4.5,0,4.81);shape.bezierCurveTo(.73,4.5,1.153,4.11,1.15,3.45);shape.lineTo(1.43,3.45);shape.lineTo(1.43,4.85)
  mesh(q,new T.ExtrudeGeometry(shape,{depth:1.36,bevelEnabled:false}),light,0,0,-.68)
  for(let j=0;j<14;j++){
   let a=pi*(j+.5)/14
   box(q,j%2?shade:cap,1.298*cos(a),3.45+1.503*sin(a),.712,.28,.251,.071).rotation.z=a
  }
  rod(q,black,V(0,4.76,.16),V(0,3.66,.16),.023)
  cyl(q,gilt,0,3.53,.16,.205,.18,.32,8)
  ball(q,basic(0xffe896),0,3.31,.16,.157,.211,.157)
 }
 for(let d of [-1,1])for(let i=0;i<4;i++){
  let a=group(o,d*(9.8+7*i),0,-33-(i%2)*3)
  let h=10+4*(i%3)
  box(a,[0xb59c84,0xb78c68,0xf4cca3,0xd3b49b][i],0,h*.5,0,6.9,h,6)
  for(let k=0;k<4;k++)for(let j=0;j<6;j++)box(a,0x374957,k*1.36-2,h-1.3-1.56*j,3.07,.85,1.21,.27)
  box(a,light,0,h+.13,0,7.3,.32,6.28)
  box(a,shade,1,h+.72,.24,2.1,1.22,1.88)
 }
}
