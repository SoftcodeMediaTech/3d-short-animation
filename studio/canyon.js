import {ballast,relief,radiance} from './environment.js'
import {finishLighting,grain} from './surfaces.js'
import {T,box,ball,flat,cyl,group,rod,V,pi,random,picture,path,shadow} from '../king/studio.js'
import {lightSet} from '../src/finishes.js'

// A single plank has its own grain, edge wear and scattered dark knots.
function plank(seed,tint){
 const rand=random(seed)
 const mat=picture(1024,128,(g,w,h)=>{
  g.fillStyle=tint;g.fillRect(0,0,w,h)
  const knot=140+rand()*732
  for(let n=0;n<370;n++){
   let y=rand()*h
   g.lineWidth=rand()*1.7+.3;g.strokeStyle=n%3?'#431a173e':'#ffda9435'
   g.beginPath()
   for(let x=0;x<=w;x+=6){
    const flow=(y-61)*.76*Math.exp(-(((x-knot)/105)**2+((y-61)/28)**2))
    g.lineTo(x,y+flow+Math.sin(x*.014+n*.13)*2+.81*rand())
   }
   g.stroke()
  }
  for(let n=0;n<6;n++){
   g.beginPath();g.ellipse(knot,61,7+6*n,2+1.6*n,.016,0,pi*2);g.strokeStyle='#48212a80';g.stroke()
  }
  for(let j=0;j<115;j++){
   const x=rand()*w,y=rand()*h
   path(g,j%2?'#ffdab83b':'#251b2547',.83,[x,y],[x+12+rand()*113,y+rand()*2])
  }
  for(let y of [1,126])path(g,'#ffe7c26b',2,[0,y],[w,y])
 })
 mat.bumpMap=mat.map;mat.bumpScale=.007;mat.map.anisotropy=12
 Object.assign(mat,relief('oak'));mat.roughness=.69
 return mat
}
// A second, exterior set. Rails and sleepers follow the local negative Z axis.
export function canyon(room,cast){
 lightSet(room,'room');lightSet(cast,'stage')
 room.fog=new T.Fog(0x93abd9,8.7,43)
 const rand=random(415)
 const strata=picture(1024,512,(g,w,h)=>{
  const r=random(1049)
  const tones=['#a71824','#ec441b','#ff8732','#ac222b','#f9581e','#ed7030']
  for(let y=-6;y<h+6;){
   const k=11+r()*79
   g.fillStyle=tones[Math.floor(r()*tones.length)];g.fillRect(0,y,w,k+2)
   for(let j=0;j<138;j++){
    const x=r()*w,dy=r()*k
    path(g,j%4?'#43233b1f':'#ffd49529',r()*4,[x,y+dy],[x+177*r(),y+dy+2])
   }
   path(g,'#61222e91',1.5,[0,y],[w,y])
   path(g,'#ffce8473',2,[0,y+2],[w,y+2])
   y+=k
  }
  for(let i=0;i<68;i++){
   const x=r()*w,y=r()*h,d=22+r()*122
   path(g,'#4c132f5c',1.2,[x,y],[x+7,y+.27*d],[x-9,y+.7*d],[x-5,y+d])
  }
 })
 Object.assign(strata,relief('rock',4,2))
 strata.roughness=.86
 // A cut through the sandstone. Shared strata continue around ledges
 // while the joints vary in depth along the length of the cutting.
 const wall=new T.PlaneGeometry(1,1,360,102)
 const {position,uv}=wall.attributes
 for(let i=0;i<position.count;i++){
  const z=42*position.getX(i)-14
  const t=position.getY(i)+.5
  const y=-.48+t*(9+.5*Math.sin(z*.72)+.16*Math.sin(z*3))
  const h=y-.063*Math.sin(z*1.4)-.028*Math.sin(z*4)-.083*z
  const joints=Math.pow(Math.abs(Math.sin(z*2.3+.19*y+.6*Math.sin(z*4.7))),18)
  const shelf=.21*Math.tanh(9*Math.sin(2.47*h))+.067*Math.tanh(7*Math.sin(7*h))
  const x=5.61+.32*Math.sin(.78*z)+.08*Math.sin(z*4+y*.4)+.23*joints+shelf
  position.setXYZ(i,x+.02*Math.sin(22*z+9*h),y,z)
  uv.setXY(i,(z+35)/14,h/7)
 }
 wall.computeVertexNormals()
 strata.map.wrapS=strata.map.wrapT=T.RepeatWrapping
 const cliff=new T.Mesh(wall,strata);cliff.name='sandstone cut';room.add(cliff)
 // Isolated mesas across the valley.
 for(let j=0;j<17;j++){
  const x=j<11?-(j<5?13.7+rand()*5:11+rand()*6):-13.6+(j-11)*3.56,z=j<11?5-j*3.18:-33.8-.97*Math.sin(j)
  const h=j<11?3.6+rand()*4:4.2+rand()*5
  const rock=group(room,x,-.32,z)
  const radius=2.24+rand()*.96,seed=rand()*22
  const geo=new T.CylinderGeometry(1,1,h,44,32)
  const v=geo.attributes.position
  for(let k=0;k<v.count;k++){
   const a=Math.atan2(v.getX(k),v.getZ(k)),t=v.getY(k)/h+.5
   const shelf=Math.sin(t*23+seed)*.049+Math.tanh(7*Math.sin(39*t+seed))*.032
   const r=radius*(1-.38*t+shelf+.079*Math.sin(6*a+t*4+seed)+.048*Math.sin(15*a+3*t+seed))
   v.setXYZ(k,r*v.getX(k),v.getY(k)+.105*Math.sin(a*3+seed+4*t)+.055*Math.cos(a*6+seed),r*v.getZ(k)*1.29)
  }
  geo.computeVertexNormals()
  const m=new T.Mesh(geo,strata);m.position.y=h*.5;rock.add(m)
 }
 box(room,new T.MeshStandardMaterial({color:0xb55236,...relief('rock',15,15)}),0,-.45,-14,45,.16,48)
 // Dark timber beneath the board joints. Sunlight cannot pass through
 // the platform and reveal the ground between consecutive planks.
 box(room,0x34202a,1.104,-.197,-14.52,3.67,.064,39.7)
 const scatter=random(893)
 for(let j=0;j<110;j++){
  const x=j%3?-3.87-scatter()*3.6:3.13+scatter()*2.12,z=3-scatter()*19,r=.048+.18*scatter()
  const rock=ball(room,j%2?0x923934:0xdd8552,x,-.399,z,r*1.38,r,r*.844)
  rock.rotation.y=2*scatter()
  if(j%5===0)for(let i=-2;i<=2;i++){
   const leaf=cyl(room,i%2?0x917a28:0x9f9642,x+i*.05,-.264,z-.15,.005,.31+.19*scatter(),.049,5)
   leaf.rotation.z=-i*.48
  }
 }
 const rail=group(room,-2.38,0,0);rail.rotation.y=-.016
 const boards=['#b26a41','#9d5a38','#bd7952','#a56046','#b87548'].map((c,i)=>plank(173+i*317,c))
 const timber=plank(570,'#805440')
 const railTop=new T.MeshStandardMaterial({color:0xffc5ae,metalness:.93,roughness:.19,...relief('steel',1,8),envMap:radiance(true),envMapIntensity:7.85})
 railTop.name='polished steel'
 const iron=new T.MeshStandardMaterial({color:0x3b3749,metalness:.69,roughness:.46,bumpMap:grain(),bumpScale:.004})
 for(let j=-9;j<=53;j++){
  const z=-.64*j
  box(rail,timber,0,-.185,z,2.672,.17,.254,.015)
  for(const d of [-1,1]){
   box(rail,iron,d*.837,-.095,z,.342,.04,.19)
   cyl(rail,0xbda499,d*1.002,-.051,z,.034,.058,.036,6)
  }
 }
 for(const d of [-1,1]){
  box(rail,iron,d*.837,-.074,-14,.176,.032,40,.006)
  box(rail,iron,d*.837,-.018,-14,.074,.14,40)
  box(rail,iron,d*.837,.043,-14,.121,.047,40,.009)
  box(rail,railTop,d*.837,.071,-14,.088,.021,40,.006)
 }
 ballast(rail)
 const bed=picture(512,512,(g,w,h)=>{
  const r=random(319)
  g.fillStyle='#412a31';g.fillRect(0,0,w,h)
  for(let i=0;i<5100;i++){
   const x=w*r(),y=h*r(),rad=1+5*r()
   g.fillStyle=['#553338','#9f644f','#683639','#84524d','#60434b','#a88981'][i%6]
   g.beginPath();g.ellipse(x,y,rad*1.48,rad,r()*pi,0,2*pi);g.fill()
   path(g,'#ffdebc6d',1,[x-rad,y],[x,y-rad])
  }
 })
 bed.map.wrapT=T.RepeatWrapping;bed.map.repeat.y=10
 Object.assign(bed,relief('rock',2,20))
 flat(rail,bed,0,-.17,-14,4.2,40).rotation.x=-pi/2
 for(let j=-10;j<67;j++){
  const z=-.513*j
  box(room,boards[(j+10)%5],1.104,-.089,z,3.68,.173,.486,.014).rotation.y=(j%3)*.00064
  for(let x of [-.584,2.79])cyl(room,iron,x,.002,z,.023,.008,.023,8)
 }
 for(let i=0;i<7;i++){
  const z=1-i*4.25,x=3.87-.043*i
  box(room,timber,x,1.756,z,.149,4.326,.153)
  box(room,timber,x,3.633,z,1.289,.133,.126)
  for(let d of [-1,1]){
   cyl(room,0x354459,x+.475*d,3.825,z,.073,.241)
   if(i<6){
    let a=V(x+.475*d,3.873,z)
    for(let j=1;j<=8;j++){
     const u=j/8,b=V(x+.475*d-.043*u,3.873-.284*Math.sin(u*pi),z-4.25*u)
     rod(room,0x352540,a,b,.014);a=b
    }
   }
  }
  shadow(room,x+.14,z,1.21,.68).position.y=-.359
 }
 for(let i=0;i<4;i++){
  const o=group(room,-5.5-rand()*2,-.395,-1.8-5*i)
  o.scale.setScalar(.38+rand()*.42)
  shadow(room,o.position.x+.18,o.position.z,1.76,.82).position.y=-.359
  cyl(o,0x2d7766,0,1.13,0,.169,2.305,.198,10)
  ball(o,0x3f8067,0,2.272,0,.17)
  for(let d of [-1,1]){
   const y=1.23+.24*d
   box(o,0x2a695a,d*.211,y,0,.482,.213,.208,.092)
   cyl(o,0x37795c,d*.407,y+.231,0,.109,.626,.118,10)
   ball(o,0x468568,d*.407,y+.541,0,.109)
  }
 }
 finishLighting(room,cast,true)
}
