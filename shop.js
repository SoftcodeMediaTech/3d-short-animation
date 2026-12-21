import {T,group,box,cyl,ball,ring,flat,pi,tau,art,random,basic,mesh,shadow,line} from './king/studio.js'
import {brass,satin,lacquer} from './studio/surfaces.js'
import {relief} from './studio/environment.js'
export const blue=0x009dbc,red=0xeb3630,cream=0xffe6ac,navy=0x152946,dark=0x211e2e
const grain=random(398)
function timber(color){
 const map=art(1024,256,g=>{
 g.fillStyle='#fff2da';g.fillRect(0,0,1024,256)
 for(let j=0;j<650;j++){
  const y=grain()*256
  g.strokeStyle=j%3?'#8724321b':'#571f3512';g.lineWidth=grain()*3
  g.beginPath();g.moveTo(0,y);g.bezierCurveTo(345,y+12*Math.sin(y*.1),570,y-13,1024,y);g.stroke()
 }})
 return new T.MeshStandardMaterial({color,map,roughness:.61,...relief('oak',2,1)})
}
export const wood=timber(0xb86736),honey=timber(0xf7b965)
export function sign(p,str,x,y,z,w,h,bg,fg='#fff2bc',font='Georgia'){
 const map=art(1024,256,(g,W,H)=>{
 g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=fg;g.strokeStyle=fg;g.lineWidth=6;g.strokeRect(16,16,992,224)
 g.font='bold 165px '+font;g.textBaseline='middle';g.textAlign='center';g.fillText(str,512,137,915)})
 return flat(p,new T.MeshStandardMaterial({map,roughness:.52}),x,y,z,w,h)
}
export function checks(p,x,y,z,w,h){
 const map=art(512,128,g=>{for(let a=0;a<16;a++)for(let b=0;b<4;b++){g.fillStyle=(a+b)%2?'#19243b':'#fff3d2';g.fillRect(a*32,b*32,32,32)}})
 return flat(p,new T.MeshStandardMaterial({map,side:T.DoubleSide}),x,y,z,w,h)
}
export function disc(p,m,x,y,z,r,h,n=64){
 const d=cyl(p,m,x,y,z,r,h,r,n);d.rotation.x=pi/2;return d
}
function rim(p,m,r,t,z){ring(p,m,0,0,z,r,t).rotation.x=0}
export function wheel(p,color){
 const root=group(p),paint=lacquer(color),weights=[]
 disc(root,dark,0,0,0,.67,.235,96)
 disc(root,paint,0,0,0,.626,.25,96)
 for(const s of [-1,1]){
  rim(root,brass,.58,.011,s*.126)
  rim(root,paint,.614,.021,s*.122)
 }
 disc(root,navy,0,0,.128,.528,.012)
 disc(root,navy,0,0,-.128,.528,.012)
 disc(root,brass,0,0,-.149,.118,.036)
 disc(root,dark,0,0,-.172,.064,.018,6)
 for(let j=0;j<6;j++){
  const ray=group(root);ray.rotation.z=tau*(j+.5)/6
  box(ray,paint,0,.313,.14,.154,.456,.033,.015)
  box(ray,paint,0,.313,-.14,.131,.446,.023,.01)
  box(ray,dark,0,.31,-.154,.038,.404,.007)
  box(ray,dark,0,.31,.158,.056,.414,.011,.005)
  const w=group(ray);weights.push(w)
  disc(w,0x6a3016,0,0,.18,.095,.049,32)
  disc(w,brass,0,0,.214,.092,.071,40)
  disc(w,0xffc451,0,0,.252,.074,.008,32)
  disc(w,brass,0,0,.262,.045,.014,6)
  box(w,0x6e4024,0,0,.27,.037,.009,.004)
  disc(w,brass,0,0,-.168,.078,.024,12)
  disc(w,honey,0,0,-.187,.043,.015,6)
 }
 disc(root,brass,0,0,.18,.121,.11)
 disc(root,navy,0,0,.24,.086,.042,6)
 disc(root,brass,0,0,.266,.039,.018)
 const white=basic(0xfffef6)
 box(root,white,0,.418,.176,.088,.49,.022,.008)
 box(root,white,0,.65,.002,.088,.038,.326,.006)
 box(root,white,0,.43,-.14,.088,.455,.02)
 root.traverse(o=>{if(o.isMesh)o.castShadow=true})
 return {root,weights}
}
export function car(p,x,y,z,c,model=false){
 const a=group(p,x,y,z)
 box(a,c,0,.16,0,1,.24,.41,.076);ball(a,c,-.065,.26,0,.32,.21,.187)
 ball(a,0x95d8e5,-.04,.32,.038,.207,.11,.16)
 for(const d of [-1,1]){
 if(model&&d===1){
  disc(a,navy,.306,.116,.212,.108,.019)
  disc(a,brass,.306,.116,.237,.042,.051,6)
  continue
 }
 disc(a,navy,d*.306,.116,.166,.133,.166,24)
 disc(a,cream,d*.306,.116,.254,.07,.018,24)
 }
 disc(a,cream,0,.184,.212,.087,.015,24)
 return a
}
export function kit(p,x,y,z){
 const b=group(p,x,y,z)
 box(b,0xe29a3e,0,.345,0,1.07,.69,.7,.022)
 checks(b,0,.599,.353,1.04,.14)
 sign(b,'RALLY',0,.346,.354,1.02,.327,'#aa2430')
 box(b,navy,0,.076,.353,1.06,.089,.01)
 return b
}
export function shop(room){
 for(const d of [-1,1]){
  const wall=group(room,11*d,0,0)
  wall.rotation.y=-d*pi/2
  box(wall,0x24757a,0,3.1,0,24,10,.15)
  for(let i=-5;i<=5;i++){
   box(wall,wood,1.81*i,3,.14,.131,7,.25)
   box(wall,honey,1.81*i+.908,1.12,.18,1.6,2.21,.071)
   box(wall,wood,1.81*i+.908,2.23,.21,1.81,.14,.135)
   box(wall,brass,1.81*i+.908,2.37,.21,1.81,.044,.091)
  }
 }
 // An open bay through the rear wall leads straight to the midway.
 for(const [x,w] of [[-7.67,24.66],[15.87,16.26]])box(room,0x226069,x,4,-5.6,w,12,.2)
 // From high up we see the roof before the awning.
 const roof=group(room,0,10.049,3.553)
 box(roof,0x8f6860,0,0,0,40.45,.251,18.74)
 box(roof,0xd05734,0,.15,0,40.38,.116,18.61)
 for(let j=-18;j<=18;j++)box(roof,0xe88a53,j*1.092,.223,0,.065,.086,18.61)
 for(const d of [-1,1]){
  box(roof,cream,0,.264,d*9.295,40.65,.413,.173)
  box(roof,cream,d*20.194,.264,0,.174,.413,18.57)
  box(room,0x24666d,d*20.139,5,3.554,.159,10.01,18.76)
  for(const j of [-1,0,1]){
   box(roof,navy,j*8.51,.278,d*3.64,6.23,.209,3.31)
   box(roof,0x609aae,j*8.51,.404,d*3.64,6.04,.128,3.14)
   for(let k=-1;k<=1;k++)box(roof,cream,j*8.51+k*1.49,.488,d*3.64,.078,.087,3.19)
  }
 }
 // Shop facade visible from the far side of the race.
 const front=group(room,0,0,-5.762);front.rotation.y=pi
 box(front,red,0,9.84,0,40.55,.36,.43)
 box(front,honey,0,9.51,.074,40.55,.29,.335)
 box(front,navy,0,6.697,.092,40.51,.18,.305)
 sign(front,'TOY WORKS',0,8.047,.276,11.31,2.048,'#992638')
 for(const s of [-1,1])checks(front,s*6.86,8.043,.27,2.12,1.96)
 for(let j=-6;j<=6;j++){
  const x=j*3.1
  box(front,cream,x-1.54,3.33,.134,.158,6.44,.341)
  if(j===-2)continue
  box(front,wood,x,.82,.18,2.75,1.61,.224)
  box(front,0x81cfe5,x,3.81,.15,2.62,4.01,.217)
  for(const d of [-1,0,1])box(front,cream,x,3.81+d*1.27,.31,2.61,.097,.081)
  box(front,cream,x,3.81,.31,.121,4.004,.083)
  for(let k=-3;k<=3;k++)box(front,k%2?cream:red,x+.409*k,5.954,.38,.413,.634,.693,.06)
 }
 box(room,0x226069,6.2,8,-5.6,3.08,3.75,.2)
 for(const d of [-1,1]){
  box(room,honey,6.2+1.534*d,3.01,-5.33,.2,6.15,.62)
  box(room,brass,6.2+1.448*d,3.01,-4.973,.052,6.15,.12)
 }
 box(room,wood,6.2,6.32,-5.23,3.34,.51,.51)
 sign(room,'RACE PARK',6.2,6.34,-4.91,2.59,.46,'#94252b')
 checks(room,6.2,6.016,-4.94,3,.15)
 for(let i=-3;i<=3;i++){
  const x=i*3.1
  box(room,wood,x-1.54,3.24,-5.1,.17,7,.74)
  if(i===2)continue
  if(i%3===0){
   const sky=art(128,256,g=>{const a=g.createLinearGradient(0,0,0,256);a.addColorStop(0,'#69b3da');a.addColorStop(1,'#ffefb1');g.fillStyle=a;g.fillRect(0,0,128,256)})
   flat(room,basic(0xffffff,{map:sky}),x,3.5,-5.2,2.86,4.54)
   for(let j=-1;j<=1;j++){
    box(room,honey,x+j*.733,3.48,-5.1,.058,4.61,.091)
    box(room,wood,x,3.49+j*1.11,-5.06,2.96,.08,.18)
   }
   for(let j=0;j<8;j++)box(room,j%2?cream:red,x-1.26+.36*j,5.57,-4.99,.36,.65,.33,.075)
  }else{
   box(room,0x542f35,x,3.2,-5.36,3,6.38,.15)
   for(let j=0;j<5;j++){
    const y=.49+1.22*j
    box(room,wood,x,y,-4.9,3,.14,.96)
    box(room,honey,x,y+.039,-4.4,3,.059,.05)
    for(let k=-1;k<=1;k++){
     const a=group(room,x+.919*k,y+.07,-4.87),c=[red,blue,cream,0xec8821][Math.floor(grain()*4)]
     if((j+i+18)%3===0)kit(a,0,0,0).scale.setScalar(.82)
     else if((j+i+18)%3===1)car(a,0,0,.1,c).scale.setScalar(.84)
     else{
      cyl(a,c,0,.398,0,.156,.55,.21,16);cyl(a,cream,0,.77,0,.006,.25,.16,20)
      disc(a,brass,0,.494,.162,.092,.05,16);disc(a,navy,0,.494,.19,.066,.012,16)
      for(const s of [-1,1])box(a,c,s*.204,.16,0,.107,.32,.15).rotation.z=s*.24
     }
    }
   }
  }
 }
 for(let i=-7;i<20;i++)box(room,i%2?honey:wood,1,-.065,i*.63-1,44,.13,.622)
 for(let i=-4;i<=4;i++){
 const b=group(room,i*3.6,4.72,-2.98)
 cyl(b,dark,0,1.53,0,.024,3);cyl(b,brass,0,0,0,.117,.33,.433);ball(b,basic(0xffe5a0),0,-.187,0,.146)
 }
 sign(room,'TOY WORKS',0,4.82,-4.43,3.63,.87,'#143545')
}
export function counter(p){
 const a=group(p)
 box(a,wood,0,1.31,.26,9,.23,1.43,.04).receiveShadow=true
 box(a,honey,0,1.37,.984,8.98,.058,.019)
 box(a,navy,0,.601,.261,8.6,1.2,1.188)
 for(const d of [-1,1]){
  for(const x of [1,3])box(a,wood,x*d,.61,.868,1.95,1.033,.077,.026)
  kit(a,d*3.953,1.427,-.085)
 }
 const display=group(a,0,1.43,.17)
 kit(display,-.27,0,-.36)
 const toy=car(display,.14,0,.41,red)
 const prize=kit(a,2.94,1.43,.475);prize.scale.setScalar(.83)
 const lid=group(prize,0,.69,-.34)
 box(lid,red,0,.034,.34,1.11,.07,.75,.024)
 checks(lid,0,.073,.354,1.05,.64).rotation.x=-pi/2
 box(prize,0x441f20,0,.692,0,1.016,.003,.65)
 const stands=[]
 for(const d of [-1,1]){
  const x=d*.921,b=group(a,x,1.43,-.11)
  box(b,navy,0,.057,.054,1.49,.114,.68,.04)
  box(b,brass,0,.113,0,1.355,.046,.66,.016)
  box(b,0x19656f,0,.49,-.162,.261,.765,.195,.034)
  disc(b,brass,0,.855,.011,.118,.471)
  sign(b,d<0?'TESS':'MAX',0,.024,.399,1.01,.194,d<0?'#006c88':'#aa2826')
  const brake=group(b,d*.95,.855,.23)
  box(brake,satin(0xf6dbac),0,0,0,.106,.319,.259,.026)
  box(brake,brass,d*.084,0,0,.079,.382,.28,.021)
  box(brake,navy,d*.162,-.36,-.16,.136,.79,.181,.023)
  box(brake,brass,d*.162,-.803,-.16,.185,.104,.217,.019)
  box(brake,brass,d*.136,0,-.053,.176,.129,.36,.012)
  stands.push({b,brake})
 }
 return {a,display,toy,prize,lid,stands}
}
export const x0=-3.45,tilt=.166,finish=5.45
const cs=Math.cos(tilt),sn=Math.sin(tilt)
export const height=x=>2.42-(x-x0)*Math.tan(tilt)
export function track(p){
 const root=group(p),lane=group(root,x0,2.42,0)
 lane.rotation.z=-tilt
 box(lane,wood,5.735,-.149,0,12.53,.296,4.46,.025).receiveShadow=true
 const sh=[]
 for(const s of [-1,1]){
  const z=-s*1.08
  box(lane,honey,5.735,-.025,z,12.53,.05,2.03).receiveShadow=true
  for(const side of [-1,1])box(lane,s<0?blue:red,5.735,.006,z+side*.875,12.53,.01,.093)
  for(let j=1;j<16;j++){
   const x=-1+j*.78
   box(lane,cream,x,.007,z-.683,.36,.014,.056)
  }
  for(let i=0;i<5;i++){
   const x=-3.76+2.91*i
   box(root,wood,x,height(x)*.5-.14,s*1.89,.2,height(x)-.28,.234)
  }
  sh.push(shadow(lane,0,z,1.48,.704))
  for(let a=0;a<2;a++)for(let j=-4;j<=4;j++)
   box(lane,(a+j)%2?cream:navy,(finish-x0)/cs+(a-.5)*.186,.009,z+j*.192,.186,.01,.192)
 }
 const gate=group(lane,.81,0,0)
 for(let s of [-1,1]){
  cyl(gate,brass,0,1.11,s*2.32,.054,2.4)
  ball(gate,brass,0,2.367,s*2.32,.104)
 }
 const arm=group(gate,0,.67,0)
 box(arm,navy,0,0,0,.082,.146,4.68,.018)
 for(let k=-7;k<=7;k++)box(arm,cream,.043,0,.3*k,.01,.146,.15)
 const paper=[]
 for(let d of [-1,1]){
  const z=d*2.061
  cyl(root,brass,finish,height(finish)+.915,z,.042,1.83)
  ball(root,red,finish,height(finish)+1.86,z,.098)
  const half=group(root,finish,height(finish)+.736,z)
  const flag=checks(half,0,0,-d*1.032,2.064,.36)
  flag.rotation.y=pi/2
  paper.push(half)
 }
 const confetti=[],rnd=random(745)
 for(let i=0;i<88;i++){
  const a=box(root,[red,cream,blue,brass,0xffbc2d][i%5],0,0,0,.058,.132,.012)
  confetti.push([a,rnd(),rnd(),rnd(),rnd()])
 }
 return {root,lane,gate,arm,sh,paper,confetti}
}
