import {T,group,V,box,cyl,rod,ball,mesh,flat,art,basic,ease,pi,random} from './king/studio.js'
import {batch,lumber} from './outside.js'
import {road} from './village.js'
// Height here is local Z. The modeller's sloping table faces the audience.
export function model(desk){
 const sheet=group(desk,0,2.007,0)
 sheet.rotation.x=-1.27
 const rnd=random(334),base=group(sheet)
 box(base,lumber(),0,0,-.076,2.96,1.305,.128,.026)
 const field=art(1280,608,(g,w,h)=>{
  g.fillStyle='#a39648';g.fillRect(0,0,w,h)
  for(let i=0;i<13;i++)for(let j=0;j<7;j++){
   const x=i*99,y=j*89
   g.fillStyle=['#9cb82b','#ddbb48','#d3c961','#8aa342','#e6b231','#649a3f'][~~(rnd()*6)]
   g.fillRect(x,y,98,87)
   g.fillStyle='#67451127'
   for(let k=1;k<12;k++)g.fillRect(x+k*8,y,1,87)
  }
  for(let i=0;i<15500;i++){g.fillStyle=i%2?'#ffe58865':'#3d5b2c44';g.fillRect(w*rnd(),h*rnd(),2,3)}
  g.strokeStyle='#fff2b8';g.lineWidth=3;g.setLineDash([13,9]);g.beginPath();g.moveTo(125,304);g.lineTo(1150,304);g.stroke()
 })
 flat(base,new T.MeshStandardMaterial({map:field,roughness:.88}),0,0,.002,2.91,1.26)
 function blocks(x,y,kind,name){
  const town=group(base,x,y,.013)
  box(town,0xe6c88d,0,0,0,.49,.277,.019)
  for(let i=-1;i<=1;i++){
   const h=i? .081:kind===0?.182:.127
   box(town,[0xffeec5,0xc66239,0xfbcd73][kind],i*.133,0,h/2+.01,.13,.164,h)
   box(town,[0x184362,0x8d2f22,0x047779][kind],i*.133,0,h+.023,.138,.187,.026)
   for(let d of [-1,1])box(town,0x173457,i*.133+.034*d,-.084,h*.48,.033,.006,h*.52)
  }
  const plate=art(384,96,g=>{
   g.fillStyle=['#194258','#932b12','#06565a'][kind];g.fillRect(0,0,384,96)
   g.textAlign='center';g.fillStyle='#fff9d9';g.font='900 69px DejaVu Sans';g.fillText(name,192,74,362)
  })
  flat(town,basic(0xffffff,{map:plate}),0,-.171,.015,.514,.131)
 }
 blocks(-1.12,.402,0,'HALL');blocks(.07,.411,1,'SCHOOL');blocks(1.114,.402,2,'MARKET')
 for(let i=0;i<34;i++){
  const x=rnd()*2.77-1.39,y=i%2?.37+rnd()*.22:-.589-rnd()*.011
  if(y>0&&Math.min(...[-1.12,.07,1.11].map(a=>Math.abs(x-a)))<.318)continue
  ball(base,[0x42701d,0x265934,0x568021][i%3],x,y,.05,.032,.032,.067)
 }
 batch(base)
 const pen=group(sheet)
 rod(pen,0xf9cf86,V(0,0,0),V(-.053,.034,.122),.031)
 rod(pen,0x292638,V(0,0,.003),V(-.018,.012,.041),.014)
 rod(pen,0xf73122,V(-.053,.034,.122),V(-.328,.211,.756),.044)
 rod(pen,0xf6b128,V(-.303,.195,.699),V(-.328,.211,.756),.047)
 rod(pen,0xff9584,V(-.328,.211,.756),V(-.35,.225,.806),.041)
 // One shared curve drives the wrist, the graphite point and both edges of the ink.
 const path=u=>V(-1.142+2.284*u,.048*road(51+77*u),.012)
 const n=130,attr=new T.BufferAttribute(new Float32Array(6*(n+1)),3)
 const geo=new T.BufferGeometry(),indices=[]
 for(let j=0;j<n;j++){const i=j*2;indices.push(i,i+2,i+1,i+1,i+2,i+3)}
 geo.setIndex(indices);geo.setAttribute('position',attr)
 const ink=mesh(sheet,geo,basic(0xe9200a,{side:T.DoubleSide}));ink.frustumCulled=false
 function draw(t){
  const u=ease(16.07,17.66,t),pick=ease(15.79,16.07,t),up=ease(17.66,18.24,t)
  const q=path(u)
  pen.position.copy(q).lerp(V(-1.29,-.444,.051),1-pick)
  pen.position.z+=.319*Math.sin(pi*pick)+.237*up
  pen.position.x-=.57*up
  pen.rotation.set(0,1.972*(1-pick),-.266*(1-pick)+.14*Math.sin(u*16)-.21*up,'ZYX')
  for(let j=0;j<=n;j++){
   const pt=path(Math.min(j/n,u))
   attr.setXYZ(j*2,pt.x,pt.y-.028,.011);attr.setXYZ(j*2+1,pt.x,pt.y+.028,.011)
  }
  attr.needsUpdate=true;geo.setDrawRange(0,Math.ceil(n*u)*6)
 }
 return {sheet,pen,draw,path}
}
