import {T,V,group as G,box as B,ball as S,ease,bump,pi,basic} from './king/studio.js'
import {person} from './studio/actors.js'
import {iron,metal,ivory,marine,yellow,wood,black,hot,bar,disk,rim,label} from './yard.js'

// A three-dimensional safety demonstrator on the Marlin's starboard recovery station.
// Scale model moves independently of the real boat. The connecting trunk remains sealed.
export function evacuation(room,cast){
 const panel=G(room,12.35,-2.61,2.28)
 B(panel,iron,0,0,-.09,6.85,3.86,.29,.16)
 B(panel,0x062134,0,0,.062,6.63,3.65,.083,.115)
 for(const d of [-1,1])for(const e of [-1,1])disk(panel,metal,3.18*d,1.69*e,.12,.061,.043)
 label(panel,0,1.376,.128,5.77,.476,'EMERGENCY TRANSFER','#ffc121','#0a2036')
 const orange=new T.MeshStandardMaterial({color:0xff5105,metalness:.19,roughness:.35})
 const capsule=G(panel)
 for(let d of [-1,1]){
   const g=d===1?capsule:panel,x=d*1.94
   B(g,d===1?orange:ivory,x,0,.275,2.43,1.84,.41,.20)
   B(g,black,x,0,.479,2.19,1.51,.067,.03)
   B(g,d===1?marine:iron,x,0,.53,2.08,1.39,.066,.029)
   B(g,metal,x,-.653,.756,2.09,.082,.39,.04)
   B(g,hot,x,.626,.604,1.07,.057,.049)
   label(panel,x,-1.25,.13,2.43,.47,d===1?'LIFEBOAT':'BEDROOM','#052235','#fff6d8')
   for(let j=0;j<7;j++)disk(g,metal,x-.93+.31*j,.831,.49,.029,.04)
   for(let n of [-1,1])B(g,metal,x+.86*n,.973,.31,.09,.14,.098)
   bar(g,metal,[x-.91,1.034,.31],[x+.91,1.034,.31],.044)
 }
 for(let h of [-.32,.225]){
  B(panel,wood,-2.39,h,.641,1.24,.072,.143,.021)
  B(panel,ivory,-2.39,h+.093,.652,1.22,.126,.15,.053)
  B(panel,marine,-2.61,h+.169,.677,.79,.056,.12,.025)
  S(panel,ivory,-1.964,h+.195,.65,.183,.062,.06)
 }
 for(let x of [-2.987,-1.79])bar(panel,metal,[x,-.6,.749],[x,.572,.749],.028)
 for(let i=0;i<2;i++){
  const x=1.55+.993*i
  disk(capsule,black,x,.216,.596,.309,.048)
  rim(capsule,metal,x,.216,.62,.297,.032)
  disk(capsule,0x1287b9,x,.216,.63,.253,.029)
 }
 B(panel,0x123845,0,-.206,.535,2.27,.81,.125)
 const lamps=[]
 for(let d of [-1,1]){
  B(panel,yellow,0,-.213+d*.454,.68,2.225,.095,.213,.04)
  for(let x of [-.61,.61])B(panel,metal,x,-.213+d*.484,.7,.09,.192,.205,.024)
 }
 for(let k=0;k<5;k++){
   let m=basic(0x20ffd4),x=-.69+k*.336
   lamps.push(m)
   for(let d of [-1,1])B(panel,m,x,-.881+.084*d,.331,.234,.071,.027).rotation.z=-.72*d
 }
 const token=person(cast,'diver',21,{color:0x087fa2})
 const shutters=[-.64,.64].map(x=>B(panel,iron,x,.707,.75,.085,.84,.203,.036))
 return t=>{
  panel.visible=t<1.4||t>25.76&&t<33.1||t>48
  const p=ease(57.46,59.51,t),step=16*t,c=ease(57.28,57.64,t)-ease(59.44,59.72,t)
  const hand=d=>({body})=>V(d*.57,1.71,.21).lerp(V(.68+d*.35*Math.sin(step),.09+.204*Math.max(0,Math.cos(step)*d),.33*d).sub(body.position).applyQuaternion(body.quaternion.clone().invert()),c).toArray()
  token(t,12.35-1.65+3.67*p,3.278,p<.95?'doubt':'grin',{scale:.283,skipInk:true,y:-3.208,crawl:c,lean:-1.237*c,tilt:.83*c,turn:.22,run:0,L:hand(-1),R:hand(1)})
  token.root.visible=panel.visible;token.ground.visible=false
  lamps.forEach((m,k)=>m.color.set(t>56.88+k*.19?0x22ffb9:0x487777))
  shutters.forEach((b,k)=>b.position.y=-.218+.886*(ease(56.97+.07*k,57.36+.07*k,t)-ease(59.45+.054*k,59.68+.054*k,t)))
 }
}
