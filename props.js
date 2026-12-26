import {T,V,group,box,cyl,ball,rod,ring,pi,art,mesh,shadow,flat,basic,picture,ease,mix,clip,bump} from './king/studio.js'
import {lumber,enamel,batch} from './outside.js'
import {label,road,bearing} from './village.js'
const yellow=0xffb323,ivory=0xfff3cd,ink=0x162535,steel=enamel(0xbac8d4,.23,.76),paint=enamel(0xe8291b,.29,.31),dark=0x211e28
export function chart(parent,w,h){
 const m=picture(1024,640,g=>{
  g.fillStyle='#fff0c1';g.fillRect(0,0,1024,640);g.strokeStyle='#809b8d55';g.lineWidth=2
  for(let j=0;j<26;j++){g.beginPath();g.moveTo(40*j,0);g.lineTo(40*j,640);g.moveTo(0,40*j);g.lineTo(1024,40*j);g.stroke()}
  g.strokeStyle='#26415e';g.lineWidth=8;g.strokeRect(13,13,998,614)
  for(const [x,y,name,c] of [[126,165,'HALL','#1a5175'],[493,451,'SCHOOL','#c4431e'],[867,158,'MARKET','#007359']]){
   g.fillStyle=c;g.fillRect(x-59,y-44,118,70);g.beginPath();g.moveTo(x-89,y-44);g.lineTo(x,y-94);g.lineTo(x+89,y-44);g.fill()
   g.fillStyle='#fff1ca';g.fillRect(x-13,y-21,26,48);g.fillRect(x-46,y-26,16,21);g.fillRect(x+30,y-26,16,21)
   g.fillStyle='#1a3144';g.font='900 44px DejaVu Sans';g.textAlign='center';g.fillText(name,x,y+77)
  }
  g.strokeStyle='#344963';g.lineWidth=27;g.lineCap='round';g.beginPath();g.moveTo(78,315);g.bezierCurveTo(328,315,288,169,386,233);g.bezierCurveTo(495,370,531,280,574,277);g.bezierCurveTo(637,273,627,315,688,315);g.lineTo(950,315);g.stroke()
  g.lineWidth=4;g.strokeStyle='#fff0aa';g.setLineDash([12,13]);g.stroke()
 },false)
 const p=group(parent);box(p,ivory,0,0,-.03,w,h,.056,.022);flat(p,m,0,0,.002,w,h)
 return p
}
export function rule(parent,w){
 const p=group(parent)
 box(p,0xf5a724,0,0,0,w,.159,.053,.021)
 flat(p,picture(1024,96,g=>{
 g.fillStyle='#ffc330';g.fillRect(0,0,1024,96);g.fillStyle='#271b19'
 for(let i=0;i<61;i++){g.fillRect(32+16*i,1,4,i%5?24:49);if(!(i%5)){g.font='bold 33px DejaVu Sans';g.fillText(i/5,22+16*i,88)}}
 }),0,0,.028,w,.155)
 return p
}
export function office(cast){
 let desk=group(cast,0,0,-2.32)
 for(let d of [-1,1])for(let e of [-1,1])box(desk,lumber(),d*1.56,.85,e*.47,.16,1.7,.16,.03)
 box(desk,lumber(),0,1.67,0,3.69,.17,1.42,.045)
 box(desk,0x124b59,0,1.17,.49,3.15,.83,.15,.04)
 label(desk,'MAYOR',0,1.18,.57,1.87,.512,'#0f3743','#ffdb78')
 let sheet=chart(desk,2.85,1.26);sheet.rotation.x=-1.27;sheet.position.set(0,2.007,0)
 const ruler=rule(desk,2.21)
 for(let x of [-1.58,1.59]){
 cyl(desk,ink,x,1.95,0,.14,.38)
 for(let j=-1;j<=1;j++)cyl(desk,j?yellow:paint,x+j*.062,2.21,0,.026,.5).rotation.z=-j*.092
 }
 return {sheet,ruler}
}
function tires(p,long,side,r){
 const list=[]
 for(let d of [-1,1])for(let e of [-1,1]){
 const knuckle=group(p,d*side,r,e*long),hub=group(knuckle)
 for(let [x,a,b,c] of [[0,r,.39,dark],[.19,.74*r,.037,ivory],[.22,.58*r,.065,steel],[.25,.35*r,.08,ink]]){
 cyl(hub,c,d*x,0,0,a,b).rotation.z=pi/2
 }
 for(let i=0;i<5;i++)ball(hub,steel,d*.29,.23*r*Math.cos(i*1.257),.23*r*Math.sin(i*1.257),.043)
 list.push({knuckle,hub,e})
 }
 return (travel,turn)=>list.forEach(({knuckle,hub,e})=>{hub.rotation.x=travel/r;knuckle.rotation.y=e>0?turn:0})
}
export function coupe(cast){
 const base=group(cast),shell=group(base),roll=tires(base,1.91,1.72,.637)
 shadow(base,0,0,5.78,8.22)
 box(shell,ink,0,.35,0,3.1,.185,5.47,.09)
 for(let d of [-1,1]){
 box(shell,paint,d*1.529,1.01,0,.18,1.27,5.66,.083)
 box(shell,steel,d*1.53,1.65,0,.19,.07,5.54,.03)
 box(shell,0x6e3029,d*.82,1.245,0,1.24,.366,1.02,.149)
 box(shell,0x83332a,d*.82,1.58,-.541,1.24,1.66,.27,.12)
 box(shell,ivory,d*.82,2.26,-.54,1.155,.097,.29,.038)
 box(shell,steel,d*1.63,1.43,.16,.083,.08,.38,.033)
 for(let e of [-1,1]){
 box(shell,paint,d*1.631,1.423,e*1.905,.742,.293,1.915,.14)
 box(shell,steel,d*1.63,1.4,e*1.905,.757,.048,1.826,.021)
 }
 for(let [a,z,c] of [[.347,2.858,steel],[.281,2.94,ivory],[.145,2.495,goldLight()]]){
 cyl(shell,c,d*1.215,1.246,z,a,.153).rotation.x=pi/2
 }
 box(shell,redLamp(),d*1.21,1.1,-2.85,.45,.32,.155,.071)
 }
 box(shell,paint,0,1.041,2.014,3.12,1.24,1.78,.18)
 box(shell,paint,0,1.064,-1.816,3.15,1.28,2.13,.19)
 box(shell,ink,0,1.119,2.909,1.65,.74,.115,.051)
 for(let i=-6;i<=6;i++)box(shell,steel,i*.117,1.103,2.98,.053,.63,.051,.02)
 for(let d of [-1,1])box(shell,steel,0,.656,d*2.991,3.54,.21,.196,.087)
 label(shell,'CIVIC  01',0,.715,3.106,1.01,.296)
 for(let d of [-1,1])box(shell,ivory,d*.311,1.666,1.99,.122,.011,1.39)
 const wheel=group(shell,.82,2.09,.838)
 rod(shell,steel,V(.82,1.49,1.24),wheel.position,.068)
 ring(wheel,ink,0,0,0,.432,.047).rotation.x=0
 for(let i=0;i<3;i++)rod(wheel,steel,V(),V(.43*Math.cos(i*2.094+.49),.43*Math.sin(i*2.094+.49),0),.039)
 ball(wheel,redLamp(),0,0,0,.11,.11,.065)
 const board=group(shell,0,1.731,1.177),map=chart(board,2.91,1.68)
 map.position.y=.84;board.scale.set(.765,.565,.82)
 box(map,0x64331e,0,0,-.068,2.92,1.69,.035,.013)
 for(const d of [-1,1])box(map,0xbb7745,.988*d,0,-.094,.137,1.69,.021)
 box(map,0xf5b741,0,-.41,-.102,.368,.41,.029,.012)
 const ruler=rule(map,1.854),pencil=group(map)
 rod(pencil,0xb61e29,V(0,0,.018),V(.24,.41,.28),.037);ball(pencil,ink,0,0,0,.023)
 const marks=[]
 for(let i=0;i<32;i++)marks.push(rod(map,0xf02419,tip(i/32),tip((i+1)/32),.027))
 function tip(u){return V(.48+.78*u,-.01-.343*Math.sin(pi*u),.019)}
 function fold(t){
 const f=ease(57.43,58.97,t),q=ease(59.68,60.77,t),u=ease(61.06,62.57,t)
 board.rotation.x=mix(1.56,-.107,f)
 ruler.position.set(-.136-.28*q,-.036-.564*q,.061);ruler.rotation.z=-.116*q
 pencil.position.copy(tip(u)).add(V(.254,-.536,.081).multiplyScalar(1-ease(60.52,61.07,t)))
 marks.forEach((m,i)=>m.visible=i+.5<32*u)
 }
 return {base,shell,wheel,roll,board,map,ruler,pencil,fold}
}
function goldLight(){return basic(0xffdd6c)}
function redLamp(){return basic(0xee2525)}
export function coach(cast){
 const p=group(cast),roll=tires(p,2.48,1.665,.7)
 shadow(p,0,0,6,11)
 for(let [y,h,c] of [[.99,1.1,yellow],[1.72,.37,ink],[2,.22,yellow],[3.05,1.938,0x215068],[4.24,.53,yellow]])box(p,c,0,y,0,3.16,h,7.46,.113)
 for(let z of [-1.96,1.96]){box(p,0xe39614,0,4.666,z,1.81,.13,1.267,.048);box(p,0x546269,0,4.742,z,1.6,.05,1.09);for(let j=-3;j<=3;j++)box(p,0xe4c679,0,4.779,z+j*.128,1.57,.032,.047)}
 box(p,ivory,0,4.548,0,3.52,.196,7.84,.092)
 for(let d of [-1,1]){
 for(let j=-3;j<=3;j++)box(p,yellow,d*1.589,3.01,j*1.119,.106,2.03,.116)
 box(p,steel,0,.65,d*3.765,3.63,.247,.196,.069)
 label(p,'SCHOOL BUS',0,4.21,d*3.742,2.48,.47,'#ffae15','#211925').rotation.y=d<0?pi:0
 cyl(p,ivory,d*1.17,1.169,3.756,.23,.09).rotation.x=pi/2
 }
 box(p,ink,0,1.23,3.74,1.46,.677,.129)
 for(let i=0;i<5;i++)box(p,steel,0,1+i*.119,3.815,1.34,.046,.043)
 box(p,yellow,0,2.949,3.75,.139,2,.14)
 return {p,roll}
}
