import {group,ball,basic,pi} from '../king/studio.js'
// One emitter per actor. Evaluate it on every pose, including the release.
export function steam(head,start=0){
 const clouds=[]
 const pearl=basic(0xfffbee)
 for(const d of [-1,1])for(let i=0;i<3;i++){
  const p=group(head)
  ball(p,pearl,0,0,0,.103,.084,.074)
  ball(p,pearl,d*.065,.031,0,.074,.071,.067)
  ball(p,pearl,-d*.067,-.008,0,.072,.048,.054)
  clouds.push({p,d,i})
 }
 return (t,amt)=>{
  for(const {p,d,i} of clouds){
   const u=(Math.max(0,t-start)*1.91+i/3+(d===1?.13:0))%1
   p.visible=amt>.002
   p.position.set(d*(.615+.477*u),.08+.58*u*u,.052)
   p.scale.setScalar(.014+amt*Math.sin(pi*u)*(.58+.66*u))
  }
 }
}
