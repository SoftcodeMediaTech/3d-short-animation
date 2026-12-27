import {T,V,pi,group,box,cyl,rod,ball,ring,mesh,basic,art,flat,shadow,picture,random} from './king/studio.js'
import {label} from './village.js'
import {lumber,enamel} from './outside.js'
const stone=0xe4d6c5,steel=0x294451,dark=0x19272e,brass=0xf8ba43
function masonry(x,y){
 const r=random(7422),tex=art(1024,512,g=>{
 g.fillStyle='#c8a48c';g.fillRect(0,0,1024,512)
 for(let j=0;j<16;j++)for(let i=-1;i<13;i++){
 const x=i*85.333+42.667*(j%2),y=j*32
 g.fillStyle=['#bd5633','#a34c35','#a85a3b','#b46342','#c36443','#af583b'][Math.floor(r()*6)]
 g.fillRect(x+1.5,y+1.25,82.5,29.5)
 g.fillStyle='#6d281784';g.fillRect(x+1.5,y+28.5,82.5,2)
 for(let n=0;n<95;n++){
 g.fillStyle=n%2?'#5c2c212d':'#f8bf923c';g.fillRect(x+3+r()*78,y+2+r()*26,1+r()*3,1+r()*2)
 }
 }
 })
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(x,y)
 return new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.021,roughness:.89})
}
function classroom(){
 const r=random(891)
 return picture(768,512,(g,w,h)=>{
 const grad=g.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#172f43');grad.addColorStop(.8,'#55829b');grad.addColorStop(1,'#243f48')
 g.fillStyle=grad;g.fillRect(0,0,w,h)
 for(let i=0;i<7;i++){g.fillStyle='#d4eef2';g.fillRect(22+122*i,35,77,6)}
 g.fillStyle='#2e514e';g.fillRect(27,131,349,175)
 g.fillStyle='#c9e2e5';g.font='26px DejaVu Sans';g.fillText('3 + 4 = 7',77,213)
 for(let i=0;i<11;i++){
 g.fillStyle='#784634';g.fillRect(i*72,387,61,99)
 g.fillStyle='#c5996f';g.fillRect(i*72,387,61,12)
 }
 for(let i=0;i<9;i++){g.fillStyle='#dbe3d832';g.fillRect(0,10+i*17,w,10)}
 for(let i=0;i<10;i++){
 g.fillStyle='#b6ebff12';g.beginPath();g.moveTo(i*153-255,h);g.lineTo(i*153,0);g.lineTo(i*153+41,0);g.lineTo(i*153-214,h);g.fill()
 }
 })
}
export function campus(root){
 const p=group(root,15.71,0,54);p.rotation.y=-pi/2
 const brick=masonry(4,3),glass=classroom()
 for(let d of [-1,1]){
  cyl(p,0x575855,d*11.314,5.09,.123,.081,10.18)
  for(let y of [1.41,3.69,6.04,8.53])cyl(p,steel,d*11.314,y,.123,.12,.127)
  box(p,0x47545c,d*6.41,10.68,-5.07,2.84,.36,2.27)
  for(let i=0;i<12;i++)box(p,0xb6b9ab,d*6.41+i*.199-1.09,10.876,-5.07,.102,.039,2.16)
 }
 for(let k=-27;k<=27;k++)box(p,stone,k*.41,10.191,.126,.192,.264,.253)
 box(p,brick,0,5.17,-4.739,22.42,10.34,9.48)
 for(let y of [.34,5.004,9.94,10.42])box(p,stone,0,y,-4.68,22.91,.24,9.91)
 for(let x of [-10.94,-6.74,-2.43,2.43,6.74,10.94]){
 box(p,stone,x,5,.19,.359,10.059,.45)
 box(p,0xd4b48e,x,.58,.31,.512,1.15,.57)
 }
 for(let h of [2.69,7.52])for(let x of [-8.821,-4.57,0,4.57,8.821]){
 if(!x&&h<3)continue
 box(p,stone,x,h,.113,3.61,3.24,.249)
 flat(p,glass,x,h,.25,3.39,3.06)
 for(let j=-1;j<=1;j++)box(p,steel,x+j*.863,h,.277,.078,3.091,.134)
 for(let j of [-.64,.74])box(p,steel,x,h+j,.276,3.422,.091,.118)
 box(p,stone,x,h-1.691,.234,3.789,.13,.641)
 }
 // Central double doors with individual panes, kick plates and rail handles.
 box(p,dark,0,2.127,.123,4.12,4.314,.307)
 for(let d of [-1,1]){
 const f=group(p,d*.913,0,.36)
 box(f,0x246277,0,2.042,0,1.793,4.086,.148)
 flat(f,glass,0,2.764,.084,1.56,2.268)
 for(let j=0;j<2;j++)box(f,steel,0,2.46+j*.684,.094,1.61,.046,.031)
 for(let y of [.422,1.33])box(f,steel,0,y,.081,1.487,.611,.05)
 box(f,brass,-.671*d,1.849,.17,.064,.744,.074)
 }
 box(p,steel,0,4.599,1.167,6.17,.188,2.511)
 for(let j=-7;j<=7;j++)box(p,stone,j*.388,4.444,1.298,.079,.175,2.233)
 box(p,0x144053,0,5.122,2.411,6.493,1.163,.249)
 label(p,'SCHOOL',0,5.122,2.547,6.319,1.036,'#143e56')
 for(let d of [-1,1]){
 cyl(p,0xb6b9ab,2.74*d,2.217,2.023,.134,4.434)
 for(let y of [.19,4.25])cyl(p,steel,2.74*d,y,2.023,.24,.355)
 box(p,brick,d*9.26,4.137,-7.64,5,8.274,11)
 }
 const clock=group(p,0,11,-1.32)
 box(clock,masonry(1,1),0,0,0,4.697,4.11,4.563)
 box(clock,stone,0,2.047,0,5.1,.29,5.16)
 cyl(clock,steel,0,3.28,0,.63,2.311,3.57,4).rotation.y=pi/4
 cyl(clock,brass,0,4.85,0,.049,1.19)
 cyl(clock,stone,0,.119,2.32,1.525,.181).rotation.x=pi/2
 ring(clock,steel,0,.119,2.427,1.474,.091).rotation.x=0
 for(let i=0;i<12;i++)box(clock,dark,1.21*Math.sin(i*pi/6),.119+1.21*Math.cos(i*pi/6),2.438,.079,.219,.04).rotation.z=-i*pi/6
 for(let a of [1.096,-.665])rod(clock,steel,V(0,.119,2.469),V(a,.79,2.469),.053)
 const hoop=group(p,-7.25,0,3.272)
 cyl(hoop,steel,0,2.417,0,.096,4.86)
 box(hoop,stone,0,4.837,.14,2.712,1.671,.152)
 for(let d of [-1,1]){
 box(hoop,0xd25022,d*.49,4.77,.221,.054,.74,.019)
 box(hoop,0xd25022,0,4.77+d*.37,.221,1.02,.054,.019)
 }
 ring(hoop,0xd8431a,0,4.28,.692,.458,.049)
 for(let i=0;i<12;i++){
 let a=i*pi/6
 rod(hoop,stone,V(.448*Math.cos(a),4.28,.692+.448*Math.sin(a)),V(.275*Math.cos(a+.26),3.612,.692+.275*Math.sin(a+.26)),.016)
 }
}
export function bazaar(root){
 const p=group(root,0,0,75.9);p.rotation.y=pi
 const wall=masonry(5,2),wood=lumber(),r=random(42417)
 box(p,wall,0,4.112,-8.067,28.91,8.226,.75)
 for(let d of [-1,1]){
 box(p,wall,d*14.07,3.71,-3.66,.644,7.42,9.085)
 for(let k=0;k<2;k++)box(p,stone,d*14.07,.55+k*6.58,-3.66,.838,.282,9.256)
 }
 for(let z of [-7.53,-4.23,-.68,2.81]){
 for(let d of [-1,1]){
 cyl(p,steel,d*12.98,3.669,z,.149,7.338, .168,12)
 rod(p,steel,V(d*12.98,7.316,z),V(0,10.39,z),.137)
 rod(p,steel,V(d*12.98,5.23,z),V(d*10.719,7.316,z),.097)
 }
 box(p,steel,0,7.309,z,26.164,.16,.223)
 for(let k=-5;k<=5;k++){
 const x=k*2.13
 rod(p,steel,V(x,7.31,z),V(x+1.067,10.39-.237*Math.abs(x+1.067),z),.047)
 rod(p,steel,V(x+2.13,7.31,z),V(x+1.067,10.39-.237*Math.abs(x+1.067),z),.047)
 }
 }
 for(let d of [-1,1]){
 const top=group(p,d*6.953,8.91,-2.026);top.rotation.z=-d*.232
 box(top,0x196e6b,0,0,0,14.36,.14,12.69)
 for(let k=0;k<36;k++)box(top,0x61a393,0,.081,-6.14+k*.352,14.38,.07,.063)
 }
 for(let j=-2;j<=2;j++){
 const s=group(p,5.15*j,0,.173)
 const tint=[0x1c6a94,0xdb3a24,0x176541,0xda4f1a,0x117c81][j+2]
 for(let d of [-1,1])for(let e of [-1,1])box(s,wood,d*2.35,2.32,e*1.82,.126,4.64,.123)
 for(let i=-5;i<=5;i++){
 const c=i%2?stone:tint
 box(s,c,i*.461,4.681,.11,.459,.128,4.748).rotation.x=.176
 box(s,c,i*.461,4.052,2.42,.461,.476,.084)
 cyl(s,c,i*.461,3.814,2.42,.23,.082,.23,20).rotation.x=pi/2
 }
 label(s,['BAKERY','ORCHARD','FRESH PRODUCE','FLOWERS','CITRUS'][j+2],0,3.553,2.371,3.46,.51,'#203b3d')
 for(let i=-3;i<=3;i++)box(s,wood,i*.661,.819,1.57,.64,1.574,1.226)
 for(let y of [.27,1.298])box(s,wood,0,y,2.184,4.682,.156,.071)
 for(let tier=0;tier<3;tier++){
 box(s,wood,0,1.61+.24*tier,1.947-tier*.601,4.711,.173,.619)
 for(let i=-2;i<=2;i++){
 const crate=group(s,i*.926,1.704+.24*tier,1.947-tier*.601)
 box(crate,0xa66333,0,.078,.276,.89,.178,.062)
 for(let d of [-1,1])box(crate,0xc38a47,d*.438,.108,0,.036,.208,.561)
 for(let n=0;n<6;n++){
 const c=[0xfeb61b,0xd62b13,0x86af32,0xf57818,0xc01342,0x829539,0x713f76][(j+i+7+tier)%7]
 const x=(n%3-1)*.254+r()*.039,z=(Math.floor(n/3)-.5)*.241
 if(j===-2)ball(crate,0xe99842,x,.173,z,.091,.113,.221).rotation.x=-.44
 else if(j===1){
 rod(crate,0x477439,V(x,.09,z),V(x,.46,z),.018)
 ball(crate,c,x,.478,z,.13,.142,.13)
 }else ball(crate,c,x,.153+r()*.034,z,.129,.135,.129)
 }
 }
 }
 for(let d of [-1,1]){
 const stick=group(s,d*1.23,1.94,1.949)
 box(stick,wood,0,.177,0,.048,.75,.039)
 label(stick,d===1?'2.50':'3.00',0,.48,.02,.608,.285,'#243333')
 }
 for(let i=0;i<4;i++){
 const x=-1.55+i*1.035
 rod(s,dark,V(x,4.32,2.21),V(x,3.748,2.21),.014)
 ball(s,basic(0xffe8ad),x,3.72,2.21,.072)
 }
 }
 box(p,0x124635,0,6.088,3.216,11.69,1.773,.329,.077)
 label(p,'FARMERS’ MARKET',0,6.088,3.388,11.554,1.673,'#154f40','#ffedbd')
}
