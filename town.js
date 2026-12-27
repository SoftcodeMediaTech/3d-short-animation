import {T,V,group,box,cyl,rod,ball,ring,pi,mesh,basic,art,picture,flat,shadow,ease,mix,bump,clip,line,gold} from './king/studio.js'
import {lumber,enamel} from './outside.js'
import {label} from './village.js'
const navy=0x0d3447,trim=0xffd77a,black=0x251b23,teal=0x075563,white=0xffead4
function bulletin(p,x,z){
 const n=group(p,x,0,z)
 box(n,lumber(),0,2.53,0,2.45,2.331,.18)
 box(n,0x315959,0,2.51,.092,2.239,2.111,.045)
 for(let i=0;i<5;i++){
 let card=group(n,-.697+i%3*.69,2.74-.79*Math.floor(i/3),.132+i*.007)
 card.rotation.z=Math.sin(i*9)*.09
 box(card,i%2?0xf5eaaf:0xfffff2,0,0,0,.599,.724,.015)
 box(card,i%2?0x336985:0xc24b28,0,.23,.013,.425,.069,.009)
 for(let j=0;j<5;j++)box(card,0x766455,0,.064-.068*j,.012,.41-.022*(j%3),.018,.009)
 ball(card,0xd52b17,0,.32,.014,.04)
 }
 label(n,'NOTICE BOARD',0,3.433,.162,2.23,.348,'#074b4a')
}
function windowGlass(){
 return picture(512,512,(g,a,b)=>{
 const grad=g.createLinearGradient(0,0,0,512);grad.addColorStop(0,'#5d8eae');grad.addColorStop(.6,'#d2edf2');grad.addColorStop(1,'#98b37a')
 g.fillStyle=grad;g.fillRect(0,0,a,b)
 for(let i=0;i<7;i++){
 g.fillStyle='#ffffff48';g.beginPath();g.moveTo(i*188-433,b);g.lineTo(i*188,0);g.lineTo(i*188+57,0);g.lineTo(i*188-376,b);g.fill()
 }
 })
}
function counter(p){
 const alcove=group(p,0,0,-5.32)
 box(alcove,teal,0,2.1,0,8.85,4.19,.17)
 box(alcove,lumber(),0,.77,.16,8.89,1.54,.122)
 for(let k=-8;k<=8;k++)box(alcove,0x753913,.526*k,.77,.232,.034,1.53,.08)
 for(let y of [.08,1.57,4.071])box(alcove,trim,0,y,.233,8.85,.078,.17)
 const glass=windowGlass()
 for(let d of [-1,1]){
 const w=group(alcove,d*2.818,2.871,.174)
 flat(w,glass,0,0,.098,2.112,2.174)
 for(let i=-1;i<2;i++){
 box(w,white,1.043*i,0,.149,.059,2.214,.066)
 box(w,white,0,1.067*i,.15,2.138,.062,.069)
 }
 for(let j=0;j<5;j++){
 let c=cyl(alcove,j%2?0x9b1523:0xc62128,d*(1.42-j*.151),2.743,.338,.131,2.62,.157,11)
 c.rotation.z=-d*.094
 }
 box(alcove,gold,d*1.18,2.32,.518,.869,.136,.05,.018)
 for(let y of [.31,3.92])box(alcove,trim,d*4.24,y,.51,.728,.28,.961)
 cyl(alcove,white,d*4.24,2.12,.51,.275,3.44,.321,16)
 }
 const seal=group(alcove,0,3.104,.18)
 cyl(seal,navy,0,0,0,.771,.119).rotation.x=pi/2
 ring(seal,gold,0,0,.073,.701,.056).rotation.x=0
 for(let i=0;i<5;i++){
 let a=group(seal,0,0,.11);a.rotation.z=2*pi*i/5
 cyl(a,trim,0,.245,0,0,.47,.167,3)
 }
 label(alcove,'PUBLIC WORKS',0,1.913,.326,1.97,.376,'#0f394a','#ffe48e')
 bulletin(p,6.638,-5.41)
 for(let d of [-1,1]){
 const pot=group(p,d*3.824,0,-4.37)
 cyl(pot,0x873818,0,.431,0,.422,.862,.279)
 cyl(pot,0xda7642,0,.788,0,.464,.202)
 for(let i=0;i<14;i++){
 const a=group(pot,0,.885,0);a.rotation.y=i*2.4
 const leaf=ball(a,[0x167345,0x689325,0x31653b][i%3],0,.293,.245,.089,.517,.126)
 leaf.rotation.x=.15+.095*i
 }
 }
}
function bike(p,x,z,tint){
 const a=group(p,x,0,z);a.rotation.y=-pi*.33
 const tire=.559
 for(let d of [-1,1]){
 const wheel=group(a,.867*d,.613,0)
 ring(wheel,black,0,0,0,tire,.05).rotation.x=0
 ring(wheel,0xbac0c7,0,0,0,.507,.017).rotation.x=0
 for(let j=0;j<7;j++){
 const r=j*pi/7,v=V(.514*Math.cos(r),.514*Math.sin(r),0)
 rod(wheel,0x9eafb4,v,v.clone().negate(),.0075)
 }
 }
 for(const [a1,a2] of [[[-.867,.613],[-.25,1.442]],[[-.867,.613],[0,.619]],[[0,.619],[-.25,1.442]],[[0,.619],[.61,1.478]],[[.867,.613],[.542,1.745]],[[-.25,1.442],[.61,1.478]]])rod(a,tint,V(...a1,.061),V(...a2,.061),.044)
 box(a,black,-.26,1.529,.057,.491,.114,.274,.046)
 rod(a,black,V(.531,1.736,-.364),V(.531,1.736,.445),.044)
 box(a,0xaa7438,.871,1.528,0,.45,.36,.61,.047)
 for(let j=0;j<4;j++)box(a,0xeac689,.871,1.408+j*.076,0,.472,.025,.64)
 rod(a,black,V(.041,.649,.013),V(-.11,0,-.31),.027)
}
export function neighborhood(p){
 counter(group(p,0,0,-29.8))
 for(let i=0;i<3;i++)bike(p,12.88,123.83+i*1.68,[0xc44122,0x3867b7,0x411e39][i])
 for(let d of [-1,1]){
 const bench=group(p,12.81,120+d*8.23);bench.rotation.y=-pi/2
 if(d>0)bench.position.z+=1.39
 for(let j=-1;j<=1;j++)box(bench,lumber(),0,.618,j*.218,3.64,.142,.201)
 for(let j of [-1,1])box(bench,navy,j*1.368,.315,0,.159,.63,.55)
 for(let j=0;j<2;j++)box(bench,lumber(),0,.918+j*.348,-.31,3.64,.261,.147)
 }
 // Patchwork bunting above the stalls with eyelets, guy wires and bell.
 for(let j=0;j<2;j++){
 const p0=group(p,0,0,243+j*3.6)
 for(let d of [-1,1])cyl(p0,navy,10.65*d,4.353,0,.082,8.706)
 const pt=x=>V(x,7.32+1.36*x*x/113.4,0)
 for(let i=0;i<30;i++){
 let x=-10.65+i*.71
 rod(p0,black,pt(x),pt(x+.71),.016)
 const v=pt(x+.355)
 let f=cyl(p0,[0xec4828,0xf2bb27,0x148b73,0xf6efdb][i%4],v.x,v.y-.305,0,.302,.614,0,4)
 f.rotation.y=pi/4
 }
 }
 const bell=group(p,14.58,6.12,122.47)
 cyl(bell,gold,0,0,0,.27,.65,.54)
 ring(bell,gold,0,-.321,0,.545,.061)
 ball(bell,black,0,-.414,0,.139)
 rod(bell,navy,V(0,.33,0),V(0,.68,0),.057)
 box(bell,navy,.43,.726,0,1.445,.125,.221)
}
export function carry(actor,k){
 const face=actor.body.children.filter(o=>o.name==='hand')[0]
 const bag=group(face);bag.rotation.z=-pi/2
 if(k<2){
 const pack=group(actor.body,0,2,-.478)
 box(pack,0x136bad,0,0,0,.721,.964,.346,.104)
 box(pack,0xf3ac1b,0,-.15,-.185,.614,.436,.143,.049)
 for(let d of [-1,1])box(pack,0x083e5d,d*.298,.276,.194,.071,.493,.22,.027)
 }else{
 for(let d of [-1,1])rod(bag,0xb97730,V(),V(d*.223,-.426,0),.021)
 box(bag,0xc6853f,0,-.735,0,.68,.726,.502,.039)
 box(bag,0xedbc70,0,-.441,0,.69,.14,.52,.034)
 for(let i=-1;i<=1;i++)ball(bag,i===0?0x609336:0xe24618,i*.194,-.311,0,.123)
 }
}
