import {porchPots,hedge} from './garden.js'
import {architectural,frontDoor,maple,sidewalks,streetscape} from './district.js'
import {surface} from './lookdev.js'
import * as T from 'three'
import {lightSet} from '../src/finishes.js'
import {finishLighting} from '../studio/surfaces.js'
import {mat,metal,paint,worn,lit,add,group,mesh,box,ball,cyl,bar,label,sign,text,texture,shadow,batch,seed,V,pi} from './kit.js'
const white=0xfff6e0,iron=metal(0x263646),glass=mat(0x334457,.147,.55),wood=worn(0x98543a,'oak'),roof=0x3c485a
const steel=metal(0x88969b)
function windowBay(p,x,y,z,w,h,shutters=false){
 box(p,white,x,y,z,w+.18,h+.18,.12)
 box(p,glass,x,y,z+.07,w,h,.05)
 box(p,white,x,y,z+.11,.036,h,.04);box(p,white,x,y+.08,z+.105,w,.045,.04)
 box(p,white,x,y-h*.5-.09,z+.046,w+.33,.08,.24)
 if(shutters)for(let i of [-1,1]){
  const u=x+i*(w*.5+.23)
  box(p,roof,u,y,z,.32,h+.12,.09)
  for(let k=-4;k<5;k++)box(p,0x526075,u,y+k*.135,z+.059,.29,.06,.03)
 }
}
export function house(p,x,z,n,far,porch=!far&&!x){
 const g=group(p,x,0,z);if(far)g.rotation.y=pi
 const wall=[0xf5ce8c,0x8dbdc0,0xec9c7b,0xc8ca96,0xe8bb9a][n%5],tile=[0xa33f2e,0x4a596f,0x893f39][n%3]
 const facade=n%3===0?surface('brick',n%2?0xf7dec3:0xffe0ca,2.68,2.23,.93,1.09):surface('stucco',wall,2.77,2.2,.93,.6)
 box(g,facade,0,2.9,-2.8,6.94,5.8,5.55)
 if(Math.abs(x)<=24)architectural(g,n,far)
 if(n%3===1)for(let j=0;j<31;j++)box(g,wall,0,.21+.181*j,-.009,6.93,.032,.049)
 for(let i of [-1,1])box(g,white,i*3.405,2.82,.01,.14,5.64,.11)
 for(const y of [.15,2.91,5.58])box(g,white,0,y,0,7,.14,.15)
 for(const u of [-2.09,0,2.09])windowBay(g,u,4.22,.04,1.13,1.45,true)
 for(const u of [-2.2,2.2])windowBay(g,u,1.56,.04,1.49,1.39,true)
 for(const i of [-1,1]){
  box(g,surface("tiles",0xfff5e2,3,1.53,.91),0,6.36,-2.7+i*1.68,7.5,.19,3.96).rotation.x=.45*i
  box(g,white,0,5.49,-2.7+i*3.45,7.55,.155,.17)
 }
 box(g,0x974c3c,-2,6.75,-2.7,.62,2,.62);box(g,white,-2,7.78,-2.7,.75,.15,.75)
 box(g,white,0,1.25,.077,1.52,2.53,.235);box(g,0x3d2526,0,1.16,.206,1.25,2.32,.038)
 const door=group(g,-.61,.01,.24);if(porch)door.rotation.y=-1.36
 const red=paint(n%2?0x176b6c:0xbe3324)
 box(door,red,.61,1.14,0,1.21,2.27,.09,.035)
 for(const i of [.325,.895])for(const y of [.52,1.65]){
  box(door,0x812d22,i,y,.049,.47,.83,.027,.01)
  box(door,red,i,y,.07,.4,.765,.03,.015)
 }
 ball(door,metal(0xfac575),1.092,1.05,.106,.063)
 label(g,.96,1.67,.143,.446,.207,String(317+n), '#203148','#fff9da')
 box(g,roof,0,2.69,.39,2.65,.132,1.12,.04).rotation.x=.11
 for(const i of [-1,1])bar(g,white,[i*1.08,2.08,.108],[i*1.08,2.62,.76],.062)
 box(g,iron,-1,1.88,.139,.1,.355,.13);box(g,lit(0xffefbe),-1,1.88,.223,.153,.24,.113)
 if(porch){
  frontDoor(door,g)
  box(g,wood,0,.007,.708,1.4,.014,.73)
  const welcome=label(g,0,.016,.7,1.16,.265,'GO AWAY','#945035','#ffdeaa');welcome.rotation.x=-pi/2
  porchPots(g)
 }
}
export function shop(p,x,n){
 const g=group(p,x,0,-.22),trim=[0x943c2e,0x427579,0xd6a244][n%3]
 box(g,n%2?surface('stucco',0xf0dcac,2.39,3.387):surface('brick',0xf0d6c7,2.39,3.387),0,4.23,-2.5,6,8.46,5)
 for(let j of [4.4,6.94])for(let u of [-1.94,0,1.94])windowBay(g,u,j,0,1.41,1.84)
 for(let i=-2;i<=2;i++){
  box(g,glass,1.13*i,1.33,.017,1.086,2.51,.14)
  box(g,iron,1.13*i,1.68,.106,1.11,.05,.048)
 }
 box(g,trim,0,2.77,.08,6,.59,.25)
 label(g,0,2.78,.211,4.06,.444,['FITNESS  •  24H','MORNING BREW','MARKET'][n%3],'#24283b','#fff4d0')
 for(let i=-8;i<=8;i++)box(g,i%2?white:trim,i*.35,2.38,.49,.35,.08,1).rotation.x=.35
}
export function street(room,cast){
 const r=seed(378),city=group(room)
 room.fog=new T.FogExp2(0xffe4d0,.028);cast.fog=new T.FogExp2(0xffe4d0,.024)
 sidewalks(city,r);streetscape(city)
 road(city)
 for(let i=-7;i<=7;i++){
  house(city,i*7.52,17.76,i+8,true)
  if(i<=0)house(city,i*7.55,0,-i,false)
  if(i!==0&&Math.abs(i)<5)maple(city,i*7.52-2.3,15.27,.82+r()*.3,r)
  if(Math.abs(i)>1&&Math.abs(i)<5)maple(city,i*6.55,1.79,.91+r()*.2,r)
 }
 for(let n=0;n<9;n++)shop(city,6.49+6*n,n)
 for(let i=-14;i<=14;i++){
  const x=i*3.15
  if(x<0&&x>=-9.5){
   hedge(city,x)
   for(let k=0;k<22;k++){r();r();r()}
  }else if(x>12||x<0){
   box(city,0x2e4b21,x,.38,1.08,3.16,.74,.68,.15)
   for(let k=0;k<22;k++)ball(city,k%3?0x46863e:0x619846,x+(r()-.5)*3.02,.65+.08*r(),1.07+(r()-.5)*.43,.28,.22,.26,true)
  }
  if(i%3===0)for(const z of [4.03,14.3]){
   const u=x+(z>10?1.5:i===3?1.34:-4.54),d=z>10?-1:1
   lamp(city,u,z,d)
  }
 }
 skyline(city,r)
 maple(city,-3.3,1.1,.98,r)
 for(let i=0;i<2;i++){
  const u=-1.52-i*.62
  wasteBin(city,u,i,1.91)
 }
 shelter(city,4.25,1.06)
 stopSign(city,8.55,4.094)
 for(let i=0;i<155;i++){
  const x=r()*36-18,z=r()*4
  if(Math.abs(x)<.74||z>2&&z<3.5)continue
  box(city,i%3?0xa57339:0xd29246,x,.006,z,.035+.07*r(),.005,.036).rotation.y=r()*6
 }
 batch(city)
 city.traverse(o=>{if(o.isMesh&&o.material.name==='MAT_road')o.userData.asphalt=true})
 setupSun(room,cast)
 return city
}
export function setupSun(room,cast){
 lightSet(room,'room');lightSet(cast,'stage');finishLighting(room,cast,true)
 const floor=cast.getObjectByName('shadow floor');floor.position.set(2,.003,1.25);floor.scale.set(1.75,1,1)
 for(const s of [room,cast]){
  const key=s.getObjectByName('Sunlight'),v=key.position.clone().sub(key.target.position).normalize()
  key.target.position.set(2,1,4);key.position.copy(key.target.position).addScaledVector(v,26)
  const span=s===room?19:8
  Object.assign(key.shadow.camera,{left:-span,right:span,bottom:-span,top:span,near:1,far:55})
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.mapSize.set(2048,s===room?2048:1536)
  key.shadow.normalBias=s===room?.016:.004
  if(s===cast){s.environmentIntensity=.46;key.intensity=2.16;s.getObjectByName('Warm rim').intensity=1.22}
 }
}

export function road(city){
 box(city,surface("road",0x989b9f,28,2.66,.928,.782),0,-.227,9.35,110,.21,10.3)
 box(city,surface("road",0x61c7ae,28,.27,.826,.635),0,-.123,4.82,110,.021,1.08)
 for(const z of [5.39,12.61,9.07,9.25])box(city,z<6||z>12?white:0xfbc563,0,-.106,z,110,.014,.08)
 for(let j=-8;j<=8;j++)for(const z of [7.24,11.09])box(city,white,j*5.6,-.109,z,2.1,.012,.088)
 box(city,worn(0xcec7b7),0,-.098,16.2,100,.196,4.5)
}
export function lamp(city,u=0,z=0,d=1){
   cyl(city,iron,u,2.5,z,.055,5,.081);cyl(city,iron,u,.22,z,.127,.44)
   bar(city,iron,[u,4.98,z],[u,5.28,z+d*1.23],.06)
   box(city,iron,u,5.29,z+d*1.35,.28,.115,.65,.042)
   box(city,lit(0xfff7da),u,5.224,z+d*1.35,.25,.027,.61)
}
export function skyline(city,r){
 // Glass towers beyond the terraced houses
 for(let i=0;i<53;i++){
  const x=i<33?r()*100-50:(i%2?1:-1)*(36+r()*14),z=i<33?29+r()*16:r()*39-15,h=8+r()*20
  box(city,i%2?glass:0x798793,x,h/2,z,5.8,h,5.6)
  for(let u=-2;u<=2;u++)box(city,0x92a2a5,x+u*1.1,h*.5,z,.089,h,5.64)
  box(city,0x616875,x+.531,h+.433,z,2.55,.87,2.89)
  for(let j=1;j<h;j+=1.45)box(city,0xc1ccd0,x,j,z,5.89,.11,5.69)
 }
}
export function wasteBin(city,u=0,i=0,z=0){
  cyl(city,i?0x34648f:0x3c6651,u,.45,z,.288,.88,.243)
  cyl(city,0x24494a,u,.91,z,.318,.105)
  box(city,0x204144,u,.998,z,.168,.082,.065,.024)
}
export function shelter(city,x=0,z=0){
 const stop=group(city,x,0,z)
 for(let i of [-1,1]){
  box(stop,iron,i*1.57,1.22,0,.081,2.45,.08)
  box(stop,iron,i*1.23,.245,.32,.087,.48,.44)
 }
 box(stop,iron,0,2.49,.34,3.67,.122,1.52,.035)
 box(stop,0xe9bc41,0,2.445,1.1,3.65,.088,.076)
 box(stop,mat(0x446579,.18,.3,{transparent:true,opacity:.45,depthWrite:false}),0,1.33,0,3.09,2.06,.03)
 for(let i=0;i<4;i++)box(stop,surface("timber",0xffe3c8,1.6,.12,.62),0,.504,.162+i*.126,2.92,.073,.107,.018)
 box(stop,surface("timber",0xffe3c8,1.6,.24,.62),0,.874,.117,2.92,.37,.065)
 label(stop,-.77,1.89,.08,1.38,.41,'BUS   08','#184168','#fff2d5')
}
export function stopSign(city,x=0,z=0){
 const pole=group(city,x,0,z);cyl(pole,steel,0,1.31,0,.043,2.62);box(pole,iron,0,2.31,0,.566,.69,.061,.051)
 for(let d of [-1,1])label(pole,0,2.31,d*.035,.49,.605,'08','#f2be3d','#15213a',d>0?0:pi)
}
