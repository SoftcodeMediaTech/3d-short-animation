import {model} from './maquette.js'
import {sedan,schoolBus} from './vehicles.js'
import {T,V,group,box,cyl,ball,rod,ring,pi,art,mesh,shadow,flat,basic,picture,ease,mix,clip,bump} from './king/studio.js'
import {lumber,enamel,batch} from './outside.js'
import {label,road,bearing,planY} from './village.js'
const yellow=0xffb323,ivory=0xfff3cd,ink=0x162535,steel=enamel(0xbac8d4,.23,.76),paint=enamel(0xe8291b,.29,.31),dark=0x211e28
export function chart(parent,w,h){
 const m=picture(1024,640,g=>{
  g.fillStyle='#fff0c1';g.fillRect(0,0,1024,640);g.strokeStyle='#809b8d55';g.lineWidth=2
  for(let j=0;j<26;j++){g.beginPath();g.moveTo(40*j,0);g.lineTo(40*j,640);g.moveTo(0,40*j);g.lineTo(1024,40*j);g.stroke()}
  for(let i=0;i<11;i++)for(let j=0;j<7;j++){
   const x=i*93,y=j*91
   g.fillStyle=['#7da73273','#edab2c68','#a6c94887','#dfbd3465','#f6cc4063'][(17*i+7*j+i*j)%5]
   g.beginPath();g.moveTo(x+2,y+2);g.lineTo(x+91,y+2);g.lineTo(x+91,y+88);g.lineTo(x+17,y+88);g.fill()
  }
  g.strokeStyle='#26415e';g.lineWidth=8;g.strokeRect(13,13,998,614)
  for(const [x,y,name,c] of [[126,165,'HALL','#1a5175'],[493,451,'SCHOOL','#c4431e'],[867,158,'MARKET','#007359']]){
   g.fillStyle=c;g.fillRect(x-59,y-44,118,70);g.beginPath();g.moveTo(x-89,y-44);g.lineTo(x,y-94);g.lineTo(x+89,y-44);g.fill()
   g.fillStyle='#fff1ca';g.fillRect(x-13,y-21,26,48);g.fillRect(x-46,y-26,16,21);g.fillRect(x+30,y-26,16,21)
   g.fillStyle='#1a3144';g.font='900 44px DejaVu Sans';g.textAlign='center';g.fillText(name,x,y+77)
  }
  g.strokeStyle='#344963';g.lineWidth=27;g.lineCap='round';g.beginPath();for(let k=0;k<=150;k++)g.lineTo(78+610*k/150,315-435*planY(k/150));g.lineTo(950,315);g.stroke()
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
 let desk=group(cast,0,0,-32.12)
 for(let d of [-1,1])for(let e of [-1,1])box(desk,lumber(),d*1.56,.85,e*.47,.16,1.7,.16,.03)
 box(desk,lumber(),0,1.67,0,3.69,.17,1.42,.045)
 box(desk,lumber(),0,1.17,.49,3.15,.83,.15,.04)
 for(const s of [-1,1]){
 box(desk,lumber(),s*1.256,.845,.01,.734,1.512,1.18,.021)
 for(let j=0;j<3;j++){
  box(desk,0x694027,s*1.256,.395+.458*j,.619,.663,.414,.071,.019)
  box(desk,0xb69455,s*1.256,.483+.458*j,.684,.28,.049,.059,.013)
 }
 }
 label(desk,'MAYOR',0,1.18,.57,1.34,.411,'#2d2622','#d9bd80')
 const terrain=model(desk)
 const ruler=rule(desk,2.21)
 for(let x of [-1.58,1.59]){
 cyl(desk,ink,x,1.95,0,.14,.38)
 for(let j=-1;j<=1;j++)cyl(desk,j?yellow:paint,x+j*.062,2.21,0,.026,.5).rotation.z=-j*.092
 }
 return {...terrain,ruler}
}
export function coupe(cast){
 const {base,shell,doors,roll,wheel}=sedan(cast)
 const board=group(shell,-.107,1.805,1.025),map=chart(board,2.91,1.68)
 map.position.y=.84;board.scale.set(.554,.388,.42)
 board.rotation.order="YXZ";board.rotation.y=pi
 box(map,0x64331e,0,0,-.068,2.92,1.69,.035,.013)
 for(const d of [-1,1])box(map,0xbb7745,.988*d,0,-.094,.137,1.69,.021)
 box(map,0xf5b741,0,-.41,-.102,.368,.41,.029,.012)
 const ruler=rule(map,1.854),pencil=group(map)
 rod(pencil,0xb61e29,V(0,0,.018),V(.24,.41,.28),.037);ball(pencil,ink,0,0,0,.023)
 const marks=[]
 for(let i=0;i<32;i++)marks.push(rod(map,0xf02419,tip(i/32),tip((i+1)/32),.027))
 function tip(u){return V(.48+.78*u,-.01-.343*Math.sin(pi*u),.019)}
 function fold(t){
 const f=ease(57.35,58.39,t),q=ease(59.68,60.77,t),u=ease(61.06,62.57,t)
 board.rotation.x=-mix(1.642,1.224,f)
 ruler.position.set(-.136-.28*q,-.036-.564*q,.061);ruler.rotation.z=-.116*q
 const lift=ease(60.96,61.085,t),finish=ease(62.57,62.94,t)
 pencil.rotation.x=-.568*(1-lift)
 pencil.position.copy(tip(u)).add(V(.503,-.583,.009).multiplyScalar(1-lift))
 pencil.position.z+=.112*Math.sin(pi*lift)+.154*finish
 pencil.position.x-=.226*finish
 marks.forEach((m,i)=>m.visible=i+.5<32*u)
 }
 function boarding(t){
 const open=ease(29.61,30.062,t)-ease(30.83,31.31,t)
 for(let [obj,d] of doors)obj.rotation.y=-1.39*d*open
 }
 return {base,shell,wheel,roll,board,map,ruler,pencil,fold,boarding,doors}
}
export const coach=schoolBus
