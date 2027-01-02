// Cross sections follow the cushion, shin and toe, then turn down over the edge.
// s measures progress along the fabric, not horizontal depth.
import {S,C,pi,ease,lerp,Q} from './production.js'
const profile=[
 [.665,-.067],[.787,-.038],[.916,.028],[.963,.144],[.957,.273],[.934,.403],
 [.887,.528],[.799,.618],[.689,.659],[.569,.683],[.449,.712],[.336,.73],
 [.22,.761],[.117,.816],[.061,.928],[.04,1.05]
]
export function cubic(a,b,c,d,t){
 return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
}
function section(q,axis){
 const i=Math.min(14,Math.floor(q))
 return cubic(profile[Math.max(0,i-1)][axis],profile[i][axis],profile[i+1][axis],profile[Math.min(15,i+2)][axis],Math.min(1,q-i))
}
const bump=(d,k)=>Math.exp(-d*d*k)
export function couch(u,v,t,a,j,advance=0){
 const s=v+advance,q=11*s,side=ease(.76,1,u)
 const slip=ease(0,.46,advance)
 const toes=ease(.389,.641,u)*(1-ease(.822,1,u))
 const knee=bump(u-.409,79)
 const f=u+.028*S(5*v+u*3)+.023*C(7*v-u*6)-.033*v
 // Broad gathers follow the knees, with smaller ripples along each free edge.
 const flutes=.034*S(23*f+1.6)+.013*C(37*f-1.4)+.011*S(12*f+v*2)
 const loose=ease(.34,.88,s),back=1-ease(0,.21,s)
 const wrinkle=(.62+.38*loose)*flutes+.012*S(15*v-9*u)+.007*C(14*u+19*v)
 const ridge=(.048*knee+.101*toes+.027*bump(u-.11,63))*(1-.89*side)
 const rise=ridge*(1-ease(.53,.947,s))+.049*toes*ease(.24,.59,s)*(1-ease(.71,.969,s))
 const edge=ease(.435,.706,s)
 const breathing=.012*S(2.2*t-1.38*u)*bump(v-.46,7)
 let x=-.178+1.027*u+.021*S(8*v+1.3*u)+.032*loose*(u-.5)+.063*(1-u)*Q(t,12.63,13.32,15.6,16.4)
 let y=section(q,0)+rise+wrinkle*(1-edge-back*1.54)+breathing-.091*side*bump(s-.439,9)+.05*S(5*u+.13)*loose
 let z=section(q,1)+wrinkle*(edge-back)+.047*toes*edge+.012*S(11*u+v*3)
 if(advance){
  x+=slip*((u-1)*.223-.016+.013*C(6*u+7*v))
  z+=slip*(.074*edge+.012*C(6*u))
 }
 if(t>=51.3){
  const tuck=ease(51.52,53.51,t),hood=tuck*(1-ease(.1,.39,u))
  x-=1.026*hood+.332*tuck*S(pi*u)
  z+=.085*tuck*v
  y+=tuck*(.438*(1-ease(.12,.61,u))+.141*S(pi*u))*ease(0,.216,v)*(1-ease(.55,.927,v))
 }
 a[j]=x;a[j+1]=y;a[j+2]=z
}
