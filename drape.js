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
 let x=-.082+.939*u+.021*S(8*v+1.3*u)+.032*loose*(u-.5)+.063*(1-u)*Q(t,12.63,13.32,15.6,16.4)
 let y=section(q,0)+rise+wrinkle*(1-edge-back*1.54)+breathing-.091*side*bump(s-.439,9)+.05*S(5*u+.13)*loose
 let z=section(q,1)+wrinkle*(edge-back)+.047*toes*edge+.012*S(11*u+v*3)
 // The left edge turns back under the wrist. Gather more material at the
 // knee when the phone reaches toward the distant table.
 if(t<22){
  const reach=Q(t,15.847,16.681,17.345,18.143)
  const clear=(1-ease(20.01,21.86,t))*(1-Q(t,12.636,13.08,15.57,16.019))
  const fold=clear*ease(.252,.498,v)*(1-ease(.73,1.19,v))*(1-u)**1.29
  x+=fold*(.218+.148*reach)
  y+=fold*(.027+.013*reach)*C(22*u-2*v)
  z+=fold*(.031+.019*reach)*S(21*u-3*v)*ease(.36,.68,v)
 }
 if(advance){
  x+=slip*((u-1)*.157-.026+.013*C(6*u+7*v))
  z+=slip*(.074*edge+.012*C(6*u))
 }
 if(t>=51.3){
  const tuck=ease(51.52,53.51,t)
  x-=tuck*(1.145*(1-ease(.006,.646,u))+.126*S(pi*u))
  const head=bump(x+.785,4.43),chest=bump(x+.346,6.7)
  const covered=ease(.232,.825,tuck)
  const lower=ease(.456,.91,v)
  const lengthwise=.032*S(16*u+4.8*v)+.016*C(31*u-6*v)
  z+=covered*(.089*v+lower*(lengthwise+.067*head))
  y+=covered*((.438*head+.132*chest)*ease(0,.18,v)*(1-ease(.518,.888,v))
      +.035*S(11*u+.36)+.055*S(5*u)*lower-.138*bump(x+1.236,59)*ease(.12,.28,v))
  const gathers=covered*ease(.285,.71,v)
  const bias=x+.056*S(7*v+x*3)
  z+=gathers*(.048*S(15*bias+1.3)+.018*C(23*bias+v*3))
  y+=.042*tuck*lower*C(8.3*u+1.74*v)+gathers*(.025*S(13*bias)+.075*head-.094*chest)
  x+=gathers*(.03*S(12*bias+v)+.043*S(v*7))
 }
 a[j]=x;a[j+1]=y;a[j+2]=z
}
