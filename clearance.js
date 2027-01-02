import {V} from './production.js'
import {at} from './takeout.js'

// Distances measured in metres. Capsules follow the bones in world space.
// Keep touch tests separate from clearance tests so a miss fails the review.
function segment(p,a,b){
 const u=b.clone().sub(a)
 return p.distanceTo(u.multiplyScalar(Math.min(1,Math.max(0,p.clone().sub(a).dot(u)/Math.max(1e-8,u.lengthSq())))).add(a))
}
export function clearances(v,t,check){
 const {nate,rig,E,army,carter,catHead,cat,stick,button}=v
 const N=at(nate.head),M=at(E.head),B=at(button)
 const couch=o=>rig.p.worldToLocal(o.clone())
 check('head','Nate and Emperor',N.distanceTo(M)-.984)
 check('Nate','deck',Math.min(...nate.feet.map(o=>at(o).y-.107)))
 check('Nate','face to shoes',Math.min(...nate.feet.map(o=>at(o).distanceTo(N)-.326)))
 if(t<3){
  const slice=at(v.wedge),cup=v.tray.localToWorld(V(-.481,.631,-.144))
  check('pizza','carton bottom',v.parcel.worldToLocal(slice.clone()).y-.04)
  check('pizza','drink',segment(slice,cup,cup.clone().add(V(0,.465,0)))-.237)
  check('pizza','eyes',N.distanceTo(slice)-.22)
 }
 if(t>21.917){
  const h=at(carter.head),r=at(carter.root),b=at(carter.body)
  check('Carter','deck',v.ground())
  check('Carter','Nate',h.distanceTo(N)-.486)
  check('Carter','Emperor',h.distanceTo(M)-.968)
  check('Carter','console',segment(B,r,b)-.681)
  let u=100
  for(const {a} of army){
   const g=at(a.head)
   u=Math.min(u,segment(g,r,h)-.6,segment(at(a.body),r,b)-.439)
  }
  check('Carter','guards',u)
  if(t>=24.04&&t<25.51){
   check('field','both hands',v.field())
   check('field','Carter head',h.distanceTo(V(1.016,.745,4.659))-.94)
  }
  if(t>=41.74&&t<44.06)for(const [j,hand] of v.hands.entries()){
   check('wrist '+j,'sofa end',-couch(at(hand)).x-1.543)
  }
 }
 if(stick.visible){
  const a=at(v.start),b=at(v.end)
  check('staff','floor',Math.min(a.y-.03,b.y-.019))
  check('staff','green button',segment(B,a,b)-.165)
  check('staff','Nate head',segment(N,a,b)-.248)
  check('staff','Emperor head',segment(M,a,b)-.743)
  check('staff','chest',segment(at(E.body),a,b)-.367)
  check('staff','boots',Math.min(...nate.feet.map(o=>segment(at(o),a,b)-.117)))
  check('staff','knees',Math.min(...E.limbs.map(o=>segment(at(o.knee),a,b)-.189)))
  if(t>=34.79&&t<=35.32)check('hand','pick up stick',.026-at(v.hand).distanceTo(at(rig.left)))
 }
 if(cat.visible){
  const h=at(catHead),core=cat.localToWorld(V(-.036,.114,0))
  check('kitten','Nate face',h.distanceTo(N)-.403)
  check('kitten','cushion',couch(core).y-.702)
  check('kitten','Emperor torso',segment(core,at(E.body),at(E.body.parent))-.512)
  check('kitten','Emperor hands',Math.min(...E.limbs.map(o=>Math.min(at(o.hand).distanceTo(h),at(o.hand).distanceTo(core))-.301)))
  check('kitten','knees',Math.min(...E.limbs.map(o=>Math.min(at(o.knee).distanceTo(h)-.319,at(o.knee).distanceTo(core)-.295))))
  const a=at(v.start),b=at(v.end)
  check('kitten','stick',Math.min(segment(h,a,b)-.176,segment(core,a,b)-.169))
 }
}
