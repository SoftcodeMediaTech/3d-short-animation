import {fields} from './farm.js'
import {T,V,pi,random,group,box,cyl,rod,ball,ring,mesh,art,basic,picture,flat,shadow,ease} from './king/studio.js'
import {finishLighting} from './studio/surfaces.js'
import {lightSet} from './src/finishes.js'
import {sunDirection,relief} from './studio/environment.js'
import {lighting,lumber,land,tar,batch,enamel} from './outside.js'
const navy=0x153652,cream=0xffefcf,red=0xcd4234,teal=0x047b87,gold=0xffbf38
export const road=z=>3.4*ease(6,15,z)-6.8*ease(15,26,z)+5.85*ease(26,37,z)-2.45*ease(37,45,z)
export const bearing=z=>Math.atan((road(z+.1)-road(z-.1))*5)
export function label(p,text,x,y,z,w,h,bg='#154364',fg='#fff6db'){
 const m=picture(1024,200,(g,a,b)=>{
  g.fillStyle=bg;g.fillRect(0,0,a,b);g.strokeStyle=fg;g.lineWidth=5;g.strokeRect(10,10,1004,180)
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font='900 130px DejaVu Sans';g.fillText(text,512,108,936)
 })
 return flat(p,m,x,y,z,w,h)
}
function paving(base,p){
 const stone=new T.MeshStandardMaterial({color:0xc3ad90,...relief('stone',15,12),map:art(768,768,(g,w)=>{
 g.fillStyle='#826b63';g.fillRect(0,0,w,w)
 const r=random(57)
 for(let i=0;i<16;i++)for(let j=-1;j<8;j++){
 let x=j*96+i%2*48,y=i*48;g.fillStyle=['#fff7e8','#eadfcc','#ded1c2','#f8e9d5'][Math.floor(4*r())];g.beginPath();g.roundRect(x+1,y+1,94,46,4);g.fill();g.fillStyle='#ffffff77';g.fillRect(x+4,y+2,87,2)
 }
 for(let i=0;i<30000;i++){g.fillStyle='#58352617';g.fillRect(r()*w,r()*w,1+r()*3,1)}
 })})
 stone.map.wrapS=stone.map.wrapT=T.RepeatWrapping;stone.map.repeat.set(2,2)
 for(let [x,z,w,h] of [[0,-1,24,14],[0,75,28,15],[11,53,10,18],[-5.35,10,10.61,8]])flat(z===10?p:base,stone,x,-.003,z,w,h).rotation.x=-pi/2
 function strip(l,r,y,m,a=5.96,b=70){
  const geo=new T.BufferGeometry(),v=[],uv=[],idx=[]
  for(let j=0;j<=256;j++){
   const z=a+(b-a)*j/256,x=road(z),k=j*2
   v.push(x+l,y,z,x+r,y,z);uv.push(0,j/256,1,j/256)
   if(j)idx.push(k-2,k,k-1,k-1,k,k+1)
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();mesh(p,geo,m)
 }
 strip(-4.52,4.52,-.017,0xab8959);strip(-3.92,3.92,0,tar(1.5,12))
 for(let d of [-1,1]){
 strip(d*3.55-.07,d*3.55+.07,.007,cream)
 for(let z=8;z<67;z+=3){
 if(d<0&&z<=14)continue
 const x=road(z)+4.52*d
 box(p,cream,x,.44,z,.15,.88,.15);box(p,navy,x,.67,z,.16,.25,.16);box(p,gold,x,.67,z+.083,.111,.13,.015)
 }
 }
 for(let z=7;z<68;z+=3.4){
 if(z>48&&z<57)continue
 const m=box(p,0xffca51,road(z),.009,z,.124,.008,1.52);m.rotation.y=bearing(z)
 }
 for(let i=-4;i<=4;i++)box(p,0xfff7d9,i*.81,.009,53.85,.49,.009,2.74)
 for(let z of [16,22,33]){
 const d=z===16?-1:1,q=group(p,road(z)+5.1*d,0,z)
 cyl(q,navy,0,1.36,0,.054,2.72)
 for(let j of [0,1]){
 let b=group(q,0,2.56,0);b.rotation.y=j*pi
 box(b,navy,0,0,0,1.17,1.47,.12)
 for(let s of [-1,1])box(b,gold,0,s*.266,.072,.75,.23,.023).rotation.z=-s*d*.87
 }
 }
}
function house(parent,x,z,yaw,title,tint,n=3){
 const p=group(parent,x,0,z);p.rotation.y=yaw
 const w=n*3.38,h=title?8.4:7.1,mid=Math.floor(n/2),base=title?navy:0x496976
 const stucco=new T.MeshStandardMaterial({color:tint,...relief('stone',6,4)})
 box(p,stucco,0,h/2,-3.1,w,h,6.2)
 for(let y of [.36,h*.55,h-.16])box(p,cream,0,y,-3.09,w+.31,.28,6.58)
 const roof=group(p,0,h,-3.1)
 for(let d of [-1,1]){
 let side=group(roof,0,.61,d*1.88);side.rotation.x=d*.365
 box(side,0xae462c,0,0,0,w+1,.21,4.1)
 for(let i=0;i<=n*10;i++)box(side,0xdb603c,(i-n*5)*.338,.125,0,.12,.083,4.13)
 box(side,cream,0,-.12,d*2,w+1.06,.27,.16)
 }
 box(p,0xb25537,w*.32,h+1,-4.6,.85,2.3,.9);box(p,cream,w*.32,h+2.13,-4.6,1,.19,1.1)
 for(let j=-mid;j<=mid;j++){
 const a=j*3.38
 for(let row=0;row<2;row++){
 const door=j===0&&!row,b=door?1.95:row?h-1.86:2.62,H=door?3.92:2.19
 box(p,cream,a,b,.1,2.44,H+.26,.22)
 box(p,base,a,b,.23,2.22,H,.1)
 for(let d of [-1,1]){
 box(p,door?teal:0x6092a4,a+d*.524,b,.299,.976,H-.21,.065)
 box(p,door?navy:0x95c4d1,a+d*.524,b+H*.19,.338,.83,H*.37,.02)
 if(door){
 box(p,0x115367,a+d*.524,b-.86,.354,.74,1.27,.03)
 ball(p,gold,a+d*.17,b-.09,.42,.078)
 }
 }
 if(!door){
 box(p,cream,a,b-1.17,.23,2.57,.13,.57)
 if(!row){
 box(p,0x9c492b,a,b-1.03,.399,1.89,.34,.34)
 for(let i=-3;i<=3;i++){ball(p,0x326e33,a+i*.256,b-.81,.4,.21,.18,.18);ball(p,i%2?red:gold,a+i*.256,b-.69,.51,.118)}
 }
 }
 }
 }
 if(title){
 box(p,navy,0,4.73,.48,7.22,1.11,.38)
 label(p,title,0,4.73,.69,7.1,1.04)
 for(let d of [-1,1]){
 box(p,cream,d*(w/2-.39),2.33,.43,.61,4.66,.76)
 let pole=group(p,d*4.33,4.36,.32);pole.rotation.x=.72
 cyl(pole,navy,0,1.24,0,.04,2.48)
 for(let i=0;i<3;i++)box(pole,[red,cream,teal][i],d*.67,2.22-.29*i,0,1.32,.294,.07)
 }
 const clock=group(p,0,h+1,.12)
 box(clock,cream,0,0,-1.77,3.54,3.88,3.54)
 box(clock,base,0,1.94,-1.77,3.9,.27,3.94)
 cyl(clock,red,0,2.88,-1.77,0,1.8,2.75,4).rotation.y=pi/4
 for(let [r,color,depth] of [[1.39,navy,.05],[1.22,cream,.15]])cyl(clock,color,0,0,depth,r,.16).rotation.x=pi/2
 for(let j=0;j<12;j++)box(clock,navy,Math.sin(j*pi/6),Math.cos(j*pi/6),.25,.07,.18,.04).rotation.z=-j*pi/6
 for(let d of [-1,1])rod(clock,navy,V(0,0,.27),V(.61*d,.45,.27),.053)
 }
}
function stalls(p){
 for(let j=-2;j<=2;j++){
 const s=group(p,j*5.31,0,76+Math.abs(j)*.32);s.rotation.y=pi
 const c=[teal,red,0x137a49,red,teal][j+2]
 for(let d of [-1,1])for(let e of [-1,1])box(s,lumber(),d*2.27,2.12,e*1.42,.14,4.24,.14)
 for(let i=-5;i<=5;i++){
 const f=i%2?cream:c
 box(s,f,i*.462,4.3,0,.46,.11,4).rotation.x=.17
 box(s,f,i*.462,3.76,1.96,.462,.51,.085)
 }
 box(s,lumber(),0,.75,1,4.52,1.5,1.13)
 for(let i=-2;i<=2;i++){
 box(s,0xaa703c,i*.87,1.59,1,.85,.19,1)
 for(let k=0;k<8;k++)ball(s,[gold,red,0x83ad31][(i+j+6)%3],i*.87+(k%3-1)*.26,1.77+.15*(k>5),.68+.3*Math.floor(k/3),.14)
 }
 }
 for(let d of [-1,1])cyl(p,navy,d*6.29,3.69,71,.107,7.38)
 box(p,teal,0,6.65,71,12.69,1.65,.24)
 label(p,'MARKET',0,6.65,70.87,12.54,1.58,'#006861').rotation.y=pi
}
export function village(room,cast){
 lightSet(room,'room');lightSet(cast,'stage')
 room.fog=new T.FogExp2(0xc8e1f4,.0096);cast.fog=new T.FogExp2(0xd3e5f4,.006)
 land(room)
 let p=group(room),paved=group(room),meadow=fields(room);paving(p,paved)
 house(p,0,-6,0,'VILLAGE HALL',0xffcd82,5)
 house(p,15.71,54,-pi/2,'SCHOOL',0xf6ae58,5)
 for(let d of [-1,1])for(let j=0;j<7;j++){
 if(j>=1&&j<=3||d>0&&[4,5].includes(j))continue
 house(p,d*(18.5+Math.sin(j*3.8)),j*12+1,-d*pi/2,null,[0xed8251,0xffd395,0x87b6b2,0xffecbc,0xe69377][(j+d+5)%5])
 }
 for(let d of [-1,1]){
 for(let i=0;i<11;i++)box(p,[0xce3b32,0x1d78a3,gold,teal][i%4],6.56,.86,54+d*(3.36+.6*i),.47,1.72,.19)
 for(let y of [.37,1.23])box(p,cream,6.73,y,54+d*6.34,.14,.145,6.89)
 cyl(p,navy,6.55,1.24,54+3*d,.116,2.48);ball(p,gold,6.55,2.48,54+3*d,.222)
 }
 for(let [x,z] of [[-6,43],[7.5,47],[-7,60],[10,1],[-10,-2],[-9,68]]){
 const l=group(p,x,0,z)
 cyl(l,navy,0,2.66,0,.071,5.32);cyl(l,navy,0,.36,0,.118,.7,.23)
 cyl(l,navy,0,5.32,0,.38,.18);ball(l,cream,0,5.76,0,.42,.52,.42);cyl(l,navy,0,6.28,0,.08,.3,.51)
 }
 for(let d of [-1,1])for(let z of [4,46,60,74]){
 for(let j=0;j<14;j++)ball(p,j%2?0x68992f:0x518231,d*11,.53,z-2+j*.31,.59,.58,.58)
 }
 stalls(p)
 batch(p);batch(paved);finishLighting(room,cast,true);lighting(room,cast)
 const floor=cast.getObjectByName('shadow floor');floor.scale.set(4,8,1);floor.position.set(0,.019,32);floor.material.opacity=.51
 for(let s of [room,cast]){
 const sun=s.getObjectByName('Sunlight'),span=s===room?55:43
 sun.target.position.set(0,3,32);sun.position.copy(sun.target.position).addScaledVector(sunDirection,92)
 Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:.2,far:190})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.024;sun.shadow.mapSize.set(2048,2048)
 }
 room.getObjectByName('tree crowns').castShadow=true
 return t=>{
  const done=t>=14.65
  paved.visible=done;meadow.visible=!done
  const sun=room.getObjectByName('Sunlight')
  if(sun.userData.paved!==done){sun.shadow.needsUpdate=true;sun.userData.paved=done}
 }
}
