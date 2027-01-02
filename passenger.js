import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {mountNateWalker} from './NateWalker.js'
import {sofa} from './props.js'
import {plaid} from './flat.js'
import {pizza,mobile,at,toward} from './takeout.js'
import {gesture} from './studio/direction.js'
import {sprout} from './sprout.js'

const refuse=gesture(15.215,{head:6,body:9,hand:9,hold:19,release:8})
const legs=gesture(18.569,{head:10,body:11,hand:8,hold:29,release:11})
const point=gesture(26.764,{head:6,body:8,hand:9,hold:23,release:11})
export function passenger(parent){
 const {p,cushions,rest,lever,knob,handle}=sofa(parent)
 lever.position.x=-.269;knob.position.set(-.288,.302,.662);handle(lever.position.toArray(),knob.position.toArray())
 const under=p.children[0].children.find(o=>o.material?.transparent)
 const lumbar=box(p,weave(0xd27e3d),-.895,.673,.187,.75,.173,.555,.083)
 const pillow=box(p,weave(0xfac26d),-.967,.777,.218,.593,.29,.585,.126)
 lumbar.rotation.z=-.12;pillow.rotation.z=-.29
 const bol=box(p,weave(0xa74c35),1.019,.837,.031,.347,.479,.231,.097);bol.rotation.z=-.36
 shadow(p,-.147,.24,2.59,.84,.591,.56)
 let clock=0
 const hinge=group(p),nate=mountNateWalker(hinge,{worldScale:1})
 const drape=plaid(p,{},pos=>{
  const uncover=ease(18.81,20.27,clock)
  if(!uncover)return
  // Slide over the toes and bunch above the foot cushion. Keep adjacent
  // cross sections ordered so the hem cannot double back through itself.
  const ripple=.017*S(6.6*clock)+.021*Q(clock,28.58,29,29.3,29.87)
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
   const u=(i%121)/120,v=Math.floor(i/121)/108
   const ridge=S(31*u+2.2*v+.24*S(clock*2.1))
   const hanging=ease(.44,.8,v)
   const folded=.625+.51*u+(.61-.17*u)*ease(58.6,60.54,clock)+.014*C(13*v+5*u)+.021*ridge
   const across=y+.158*ease(58.6,60.54,clock)-.098*(1-hanging)+.061*ridge*(1-hanging)+ripple*v
   const out=z+(.055*ridge+.015*C(11*v+6*u))*hanging
   pos.setXYZ(i,lerp(x,folded,uncover),lerp(y,across,uncover)+.112*S(uncover*pi),lerp(z,out,uncover))
  }
 })
 const order=pizza(p),{p:cell,tick}=mobile(p,true)
 const left=nate.arms[1].marker,right=nate.arms[0].marker
 const front=group(p,0,.343,.567)
 const seatGrip=[[-1.44,.394,.37],[-1.44,.394,-.341],[1.44,.394,.37],[1.44,.394,-.341]].map(a=>group(p,...a))
 const eye=t=>Q(t,10.71,10.789,10.854,10.93)+Q(t,14.425,14.492,14.584,14.68)+Q(t,21.13,21.22,21.28,21.4)+Q(t,25.173,25.237,25.308,25.38)+Q(t,28.31,28.41,28.48,28.56)+Q(t,34.13,34.21,34.27,34.4)+Q(t,39.12,39.19,39.24,39.35)
 function act(t,delivery){
  const breathe=S(t*2.44)+.21*S(t*4.3)
  const see=ease(9.61,10.63,t),shake=refuse(t),knee=legs(t),ask=point(t)
  const grip=Q(t,23.86,24.47,26.71,27.31),gift=Q(t,12.143,12.78,13.66,14.192)
  const wallet=Q(t,12.638,13.216,13.62,14.16),phone=ease(31.38,32.97,t)
  const hoist=ease(28.491,29.552,t),sway=Q(t,28.778,29.46,31.797,33.64)
  const toss=Q(t,13.043,13.281,13.389,13.649)
  const turn=Q(t,11.96,12.62,13.93,14.36)
  const wobble=S((t-15.517)*12.3)*shake.head
  const expression=t<10?'doze':t<11.74?'sleepy':t<13.39?'happy':t<14.46?'smug':t<15.42?'doubletake':t<16.59?'bored':t<18.73?'sideeye':t<20.37?'doubt':t<21.85?'deadpan':t<23.77?'yawn':t<24.83?'doubletake':t<26.823?'angry':t<28.34?'smug':t<29.6?'doubt':t<32.2?'bored':t<35?'happy':'sleepy'
  hinge.position.set(-.075,.724+.011*breathe-.012*sway,.209)
  hinge.rotation.set(0,1.132-.12*turn-.166*phone-.074*knee.body,1.259+.021*S(2.44*t)-.148*knee.body-.078*gift+.039*sway*S(12*t),'ZYX')
  let L=toward([.206,.825,.154],[.159,.856,.399],gift)
  L=toward(L,[.245,.728,.345],grip)
  L[2]+=.059*ease(12.413,13.056,t)
  let R=toward([-.28,.859,.183],[-.354,.819,.387],wallet)
  R=toward(R,[-.345,.836,.297],grip)
  R=toward(R,[-.368,.754,.223],ask.hand)
  R=toward(R,[-.287,1.047,.392],phone)
  R[0]+=.128*toss;R[1]+=.151*toss;R[2]+=.071*toss
  R[1]+=.016*S(3.6*t);L[2]+=.025*S(2*t)
  nate(t,0,0,expression,{y:-.654,pose:'rest',breath:breathe,lean:.018*breathe-.056*ask.body,
   pitch:-.052+.043*shake.body+.088*gift+.122*toss+.079*phone+.044*grip,
   turn:-.839+.115*turn+.136*knee.head+.31*wobble+.17*phone+.057*S(t*2.23),
   look:.12+.575*see-.427*knee.eyes-.66*phone+.12*C(t*2.2),lookY:.22*knee.eyes+.38*ask.eyes+.093*C(t*3),
   blink:Math.max(eye(t),1-see),nod:.104+.037*breathe+.411*knee.head+.17*ask.head-.131*grip+.154*phone+.062*sway*S(17*t),tilt:-.204+.129*toss+.071*C(t*2.31)+.064*grip+.172*shake.head,
   hands:{L:{target:L,kind:t>12.05?'open':'relax',pole:[1,-.61,.01],rotation:[-.22,.06,.6+.546*gift]},
    R:{target:R,kind:phone>.06||wallet>.1?'grip':ask.hand>.1?'point':'relax',pole:[-1,-.51,.13],rotation:[-.46-1.192*ask.hand,-.29+.48*ask.hand,-.079]}},
   feet:{L:[.099,.184+.072*knee.body,.102+.212*knee.body+.032*S(3*t)],R:[-.113,.159+.084*knee.body,.181+.157*knee.body+.018*C(t*3.1)]}})
  nate.head.userData.expression=expression
  p.updateWorldMatrix(true,true)
  const gripR=p.worldToLocal(at(right)),gripL=p.worldToLocal(at(left))
  const open=ease(9.44,10.91,t)
  clock=t
  drape(54-open*2.57+.021*S(3*t))
  const handoff=ease(12.403,12.91,t),set=ease(13.237,14.536,t)
  order.base.rotation.set(-.032-.047*knee.body,-.153+.077*S(2*t)*(1-set),-.026+.023*set*C(3*t))
  const onHand=gripL.add(V(.106,.033,.051).applyQuaternion(order.base.quaternion))
  order.base.position.copy(delivery??onHand).lerp(onHand,handoff)
  order.lid.rotation.x=-.137*Q(t,13,13.268,13.39,13.77)-.089*sway*(1+C(t*8))
  cell.visible=t>31.39
  cell.rotation.set(-.302+.124*S(t*3),-.282+.114*S(2*t),-1.447+.064*C(t*3.29))
  cell.position.copy(gripR).sub(V(.072,-.119,-.06).applyQuaternion(cell.quaternion))
  tick.position.x=-.121+.242*((t%4)/4)
  if(under)under.visible=hoist<.02
 }
 return {p,cushions,rest,hinge,lumbar,pillow,lever,knob,handle,bol,under,drape,nate,order,cell,act,left,right,front,seatGrip}
}
// Drive the actual bound wrist bones. Blend out locomotion before the hand
// makes contact. Rotation is solved in shoulder space, never in screen space.
export function reach(agent,index,goal,u){
 const {arm,elbow,hand,d}=agent.limbs[index]
 elbow.position.set(.116*d,-.138,.022);hand.position.set(.085*d,-.122,.046)
 if(!u)return
 const end=arm.parent.worldToLocal(at(goal)).sub(arm.position)
 const length=end.length(),forward=end.clone().normalize()
 const pole=V(d*.33,-1,-.32)
 pole.addScaledVector(forward,-pole.dot(forward)).normalize()
 const mid=end.clone().multiplyScalar(.529).addScaledVector(pole,Math.sqrt(Math.max(.00023,.182**2-(length*.529)**2)))
 const rotate=(joint,child,direction)=>{
  const q=new T.Quaternion().setFromUnitVectors(child.position.clone().normalize(),direction.clone().normalize())
  joint.quaternion.slerp(q,u)
  child.position.setLength(lerp(child.position.length(),direction.length(),u))
 }
 rotate(arm,elbow,mid)
 rotate(elbow,hand,end.sub(mid).applyQuaternion(arm.quaternion.clone().invert()))
}
export function liftingCrew(parent){
 const agents=Array.from({length:4},()=>sprout(parent))
 const step=(t,j,x,y,z,yaw,s,opt={})=>agents[j].pose(t,x,y,z,{s,yaw,phase:j*2.1,turn:.12*S(t*3+j),nod:.16+.105*C(2*t+j),...opt})
 return {agents,step}
}
