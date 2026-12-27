import {T,V,pi,random,group,box,cyl,rod,mesh,art,flat,picture} from './king/studio.js'
import {enamel,tar} from './outside.js'
import {label} from './village.js'

const steel=enamel(0xc1cccf,.28,.78),track=enamel(0x353941,.61,.48)
const safety=enamel(0xf9a20e,.32,.35),rubber=0x1b2127
function millFinish(){
 const rand=random(291)
 const tex=art(1024,512,(g,w,h)=>{
 g.fillStyle='#91969a';g.fillRect(0,0,w,h)
 for(let i=0;i<2650;i++){
 g.fillStyle=['#fff7e324','#231f1a23','#dcd4c723','#4f413745'][i%4]
 g.fillRect(rand()*w-134,rand()*h,25+rand()*325,rand()*2.6)
 }
 for(let i=0;i<12500;i++){
 const y=rand()**3*256
 g.fillStyle=i%3?'#4a2d1b53':'#17161633';g.fillRect(rand()*w,i%2?y:h-y,rand()*5,rand()*3)
 }
 })
 return new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.013,metalness:.64,roughness:.408})
}
export const drum=millFinish()
const warning=picture(512,80,(g,w,h)=>{
 g.fillStyle='#191d21';g.fillRect(0,0,w,h)
 g.fillStyle='#ffba08'
 for(let x=-64;x<520;x+=82){
 g.beginPath();g.moveTo(x,0);g.lineTo(x+40,0);g.lineTo(x+81,h);g.lineTo(x+41,h);g.fill()
 }
})
function hose(p,...points){
 const path=new T.CatmullRomCurve3(points.map(a=>V(...a)))
 mesh(p,new T.TubeGeometry(path,14,.033,7),rubber)
}
function station(p,h,z,w){
 const cab=group(p,0,h,z)
 for(let d of [-1,1]){
 box(cab,rubber,d*.863,-.157,1.187,.419,.26,.179,.053)
 box(cab,0xfff8dd,d*.863,-.157,1.283,.344,.179,.027)
 rod(cab,rubber,V(d*.91,-.168,.9),V(d*(w-.09),-.31,1.03),.03)
 box(cab,rubber,d*(w-.09),-.617,1.03,.239,.577,.11,.039)
 box(cab,steel,d*(w-.09),-.617,.974,.211,.546,.019)
 }
 box(cab,rubber,0,-.118,0,w*1.85,.089,2.19)
 cyl(cab,rubber,.806,.165,-.342,.142,.144)
 cyl(cab,enamel(0xff6814),.806,.33,-.342,.093,.223,.123)
}
export function detailRoller(p){
 station(p,4.166,-1.11,1.44)
 flat(p,warning,0,1.739,2.214,2.11,.218)
 label(p,'RD  82',0,4.172,.096,1.22,.211,'#212732','#fff4da')
 for(let d of [-1,1]){
 const axle=(z,r,len,x,y=.897)=>cyl(p,steel,d*x,y,z,r,len,r,12).rotation.z=pi/2
 for(let a of [-1,1]){
 const z=a*1.385
 axle(z,.217,.157,1.394)
 for(let j=0;j<8;j++)axle(z+.146*Math.cos(j*pi/4),.029,.037,1.486,.897+.146*Math.sin(j*pi/4))
 hose(p,[1.418*d,.963,z],[1.52*d,1.506,z-.25*a],[1.28*d,1.563,.371*a],[1.076*d,1.304,.066*a])
 box(p,steel,0,1.302,a*2.23,2.341,.139,.082).rotation.x=-a*.38
 }
 for(let j=0;j<3;j++)box(p,track,d*1.242,.58+.399*j,-.037,.447,.071,.622)
 for(let j=0;j<8;j++)box(p,rubber,1.214*d,2.118,.598+.149*j,.039,.427,.059)
 rod(p,steel,V(d*.92,2.005,-1.648),V(d*.92,2.792,-1.47),.045)
 rod(p,steel,V(d*.92,2.792,-1.47),V(d*.92,2.792,-.366),.045)
 }
}
// A tracked finisher parked at the works boundary. The hopper faces the
// supply end, with a levelling screed and two tow arms at the rear.
export function finisher(root){
 const p=group(root,-12.31,0,99.12)
 p.rotation.y=2.996
 box(p,track,0,.826,-.16,2.415,.946,5.024,.125)
 box(p,safety,0,1.797,-.479,2.931,1.468,4.489,.166)
 box(p,rubber,0,2.442,-.51,2.924,.173,4.322,.063)
 for(let d of [-1,1]){
 const side=group(p,1.365*d,0,0)
 box(side,rubber,0,.633,-.141,.612,.96,3.973,.192)
 for(let i=0;i<6;i++){
 const z=-2.068+i*.763
 for(let [x,r,c] of [[0,.551,track],[.344,.386,safety],[.389,.219,track],[.433,.109,steel]]){
 cyl(side,c,d*x,.611,z,r,x?.076:.603,r,24).rotation.z=pi/2
 }
 }
 for(let a of [-1,1]){
 for(let j=0;j<16;j++)box(side,track,0,.61+a*.552,-1.951+.238*j,.736,.113,.206)
 for(let j=0;j<8;j++){
 const u=(j+.5)*pi/8
 box(side,track,0,.61+.553*Math.cos(u),-.159+a*(1.909+.553*Math.sin(u)),.736,.113,.202).rotation.x=a*u
 }
 }
 for(let i=0;i<13;i++)box(side,rubber,.11*d,1.944,-.09+i*.121,.061,.511,.061)
 label(side,'AP  540',d*.126,1.96,-1.443,1.853,.521,'#232930','#ffca31').rotation.y=d*pi/2
 const hopper=group(p,d*1.743,1.851,2.719);hopper.rotation.z=-d*.388
 box(hopper,safety,0,0,0,.155,1.733,2.383,.056)
 box(hopper,track,0,.875,0,.189,.085,2.418)
 rod(p,steel,V(1.478*d,.885,1.828),V(1.949*d,2.028,2.651),.077)
 rod(p,track,V(1.478*d,.885,1.828),V(1.747*d,1.541,2.303),.108)
 const bar=group(p,1.737*d,1.02,-2.149);bar.rotation.x=-.247
 box(bar,safety,0,0,0,.181,.284,2.931,.08)
 hose(p,[1.431*d,2.051,-1.979],[1.752*d,1.771,-2.679],[1.873*d,.814,-3.513],[1.725*d,.59,-3.58])
 for(let a of [0,1])cyl(p,track,d*1.248,3.71,-2.31+a*2.153,.066,2.567)
 box(p,track,d*.791,2.82,-1.434,.893,.268,.967,.116)
 box(p,rubber,d*.791,3.28,-1.891,.911,1.013,.241,.109)
 rod(p,steel,V(d*.791,2.477,-.427),V(d*.791,3.389,-.668),.049)
 box(p,track,d*.791,3.444,-.668,.813,.216,.498,.057).rotation.x=-.21
 for(let k=-1;k<=1;k++)cyl(p,k===1?0xff5414:steel,d*.791+k*.177,3.592,-.657,.051,.079)
 }
 box(p,safety,0,1.138,2.776,2.95,.241,2.49)
 box(p,tar(2,2),0,1.352,2.679,2.756,.248,2.077,.094)
 flat(p,warning,0,1.132,4.023,2.943,.225)
 box(p,track,0,.283,-3.493,4.42,.509,1.271,.063)
 box(p,safety,0,.627,-3.483,4.432,.224,1.233)
 flat(p,warning,0,.63,-4.104,4.413,.207).rotation.y=pi
 box(p,safety,0,4.973,-1.247,3.425,.21,2.934,.083)
 station(p,4.973,-1.024,1.652)
 cyl(p,track,-.898,3.287,1.062,.111,1.681)
 cyl(p,steel,-.898,4.118,1.062,.148,.166)
 return p
}
