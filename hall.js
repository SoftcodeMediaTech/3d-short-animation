import {ashlar,municipal,archive,pane} from './architecture.js'
import {T,V,pi,group,box,cyl,rod,ball,ring,art,flat,basic,random,ease} from './king/studio.js'
import {lumber,enamel} from './outside.js'
import {label} from './village.js'
import {relief} from './studio/environment.js'

export const officeZ=-29.8, threshold=officeZ+11
const limestone=0xe4d6c2,green=0x233b3b,brass=0xb68a4a,ink=0x173546
// The facade is built around two real voids. The public line goes through
// the side entrance. The main doors swing into the portico.
export function civicHall(root,cast){
 const p=group(root,0,0,threshold)
 const trim=enamel(brass,.319,.52)
 const wall=ashlar(),glass=pane(),plaster=new T.MeshStandardMaterial({color:0xddd1bd,...relief('stone',7,5)})
 municipal(p)
 const rand=random(2891)
 const parquet=art(1024,1024,g=>{
 for(let j=0;j<20;j++)for(let i=-1;i<5;i++){
 const x=i*256+j%2*128,y=j*51.2
 g.fillStyle=['#ac6944','#c58653','#bb8251','#c08c5f'][Math.floor(rand()*4)]
 g.fillRect(x,y,256,51.2)
 for(let k=0;k<42;k++){
 g.fillStyle=k%2?'#46231421':'#ffe39828';g.fillRect(x+rand()*152,y+50*rand(),rand()*104,1+rand())
 }
 g.strokeStyle='#663719';g.strokeRect(x,y,256,51.2)
 }
 })
 parquet.wrapS=parquet.wrapT=T.RepeatWrapping;parquet.repeat.set(3,2)
 flat(p,new T.MeshStandardMaterial({map:parquet,bumpMap:parquet,bumpScale:.011,roughness:.54}),0,.006,-8.4,23.8,16.8).rotation.x=-pi/2
 // Woven runner and brass inlay below the municipal seal.
 const rug=art(1024,512,(g,w,h)=>{
 g.fillStyle='#7a2431';g.fillRect(0,0,w,h)
 for(let n=0;n<30000;n++){
 g.fillStyle=n%2?'#d3976044':'#3b173e4d';g.fillRect(rand()*w,rand()*h,4,1)
 }
 for(let inset of [10,18,53,60]){
 g.strokeStyle='#edc279';g.lineWidth=4;g.strokeRect(inset,inset,w-2*inset,h-2*inset)
 }
 for(let i=0;i<30;i++)for(let y of [35,477]){
 g.save();g.translate(47+32*i,y);g.rotate(.785);g.fillStyle='#eeae64';g.fillRect(-7,-7,14,14);g.restore()
 }
 })
 flat(p,new T.MeshStandardMaterial({map:rug,roughness:.94}),0,.014,-13.36,9.218,5.623).rotation.x=-pi/2
 const sign=group(p,0,5.253,-15.763)
 sign.scale.set(.83,.8,1)
 box(sign,lumber(),0,0,0,8.934,1.7,.211)
 box(sign,trim,0,0,.121,8.584,1.314,.064)
 label(sign,'OFFICE OF THE MAYOR',0,0,.157,8.436,1.177,'#292522','#ecd9aa')
 for(let d of [-1,1]){
 box(p,lumber(),d*4.498,5.945,-16.21,.147,4.691,.365)
 box(p,limestone,d*2.21,7.39,-16.629,4.238,2.109,.133)
 for(let j=-1;j<=1;j++){
 box(p,glass,d*2.21+j*1.321,7.39,-16.53,1.245,1.855,.109)
 }
 }
 box(p,plaster,0,5,-17,24,10,.4)
 box(p,wall,0,8.02,0,24,4.04,.51)
 box(p,wall,-7.76,3,0,8.48,6,.51)
 box(p,wall,3.881,3,0,.722,6,.51)
 box(p,wall,9.825,3,0,4.35,6,.51)
 box(p,green,5.945,5.51,0,3.41,.98,.48)
 box(p,limestone,0,9.79,-8.31,24.92,.52,18.28)
 box(p,0x485153,0,10.28,-8.33,24.91,.498,18.242)
 for(let z of [-3.25,-7.85,-12.55]){
 box(p,lumber(),0,9.421,z,23.7,.31,.25)
 for(let x of [-7,0,7]){
 cyl(p,ink,x,8.947,z,.042,.89)
 cyl(p,trim,x,8.36,z,.24,.413,.823)
 cyl(p,basic(0xfff0c9),x,8.133,z,.687,.048)
 }
 }
 for(let d of [-1,1]){
 box(p,plaster,11.85*d,5,-8.39,.31,10,16.83)
 for(let y of [.35,1.21,8.822])box(p,lumber(),11.65*d,y,-8.41,.172,.158,16.75)
 for(let z of [-2.3,-6.79,-11.32,-15.33]){
 box(p,limestone,d*11.62,4.91,z,.22,5.86,3.48)

 for(let k of [-1,0,1])box(p,green,d*11.44,4.91+k*1.45,z,.066,.066,3.1)
 box(p,green,d*11.44,4.91,z,.082,5.363,.083)
 }
 for(let z of [-6.08,-10.3]){
 box(p,lumber(),d*10.31,.76,z,1.688,.21,3.64)
 box(p,green,d*10.31,.931,z,1.535,.237,3.52,.098)
 for(let k of [-1,1])box(p,ink,d*10.31,.391,z+1.39*k,1.28,.762,.113)
 }
 for(let x of [7.988,11.558]){
 const col=group(p,d*x,0,.59)
 cyl(col,limestone,0,3.27,0,.286,6.54,.356,20)
 for(let y of [.281,6.26])box(col,limestone,0,y,0,.826,.561,.848,.045)
 }
 for(let x of [9.73,10.88]){
 box(p,green,d*x,3.28,.299,.981,4.94,.12)
 for(let k=0;k<3;k++)box(p,glass,d*x,1.75+k*1.562,.38,.824,1.406,.055)
 }
 const rack=group(p,d*8.347,0,-16.05)
 box(rack,0x32211a,0,3.11,0,5.296,6.223,.921)
 const index=archive(rack)
 for(let j=0;j<6;j++){
 box(rack,lumber(),0,.5+j*.902,.483,5.157,.097,.626)
 for(let k=0;k<21;k++){
 const h=.51+rand()*.29
 index((k-10)*.238,.552+j*.902+h/2,h)
 box(rack,[0x392921,0x48342a,0x69261f,0x304743,0x665136][Math.floor(rand()*5)],(k-10)*.238,.552+j*.902+h/2,.564,.214,h,.393)
 }
 }
 }
 for(let y of [6.14,9.242])box(p,limestone,0,y,.417,24.5,.331,.89)
 box(p,green,0,7.681,.419,12.407,1.99,.29)
 label(p,'VILLAGE HALL',0,7.681,.576,12.22,1.884,'#2b3736','#efd9a4')
 label(p,'PUBLIC DESK',5.947,5.508,.263,3.389,.82,'#174456')
 label(p,'MAYOR’S OFFICE',-5.618,3.384,.312,3.391,.969,'#144154','#ffdd93')
 for(let y of [1.361,2.566,4.699])box(p,limestone,-5.643,y,.289,3.471,.097,.095)
 const clock=group(p,0,11.33,-1.268)
 box(clock,wall,0,0,0,4.381,4.27,3.272)
 cyl(clock,0x4a5a58,0,2.97,0,.24,1.92,3.39,4).rotation.y=pi/4
 cyl(clock,green,0,0,1.689,1.808,.175).rotation.x=pi/2
 cyl(clock,limestone,0,0,1.81,1.638,.09).rotation.x=pi/2
 for(let k=0;k<12;k++)box(clock,green,1.341*Math.sin(k*pi/6),1.341*Math.cos(k*pi/6),1.878,.086,.29,.037).rotation.z=-k*pi/6
 for(let x of [-.88,.55])rod(clock,green,V(0,0,1.914),V(x,.949,1.914),.052)
 const leaves=[]
 for(let d of [-1,1]){
 const pivot=group(cast,d*3.49,0,threshold+.532),s=group(pivot,-d*1.741,0,0)
 leaves.push([d,pivot])
 for(let x of [-1,1])box(s,green,x*1.635,2.971,0,.21,5.942,.164)
 for(let y of [.266,2.279,5.761])box(s,green,0,y,0,3.352,.366,.183)
 box(s,0x235767,0,1.206,0,3.138,1.792,.101)
 box(s,new T.MeshPhysicalMaterial({color:0x76bfe1,transparent:true,opacity:.36,roughness:.17,depthWrite:false}),0,4.012,0,3.084,3.191,.034)
 box(s,trim,-d*1.267,2.478,.195,.082,1.508,.112)
 }
 // The two leaves swing outward to clear the approach.
 box(p,ink,0,6.105,-.506,14.481,.143,.33)
 return t=>{for(let [d,s] of leaves)s.rotation.y=d*(1.549*ease(9.86,10.53,t)+(d<0?1.506*ease(10.53,11.13,t):0))}
}
