// Two matched roundabouts. Riders, deck size, initial speed and input timing are identical.
// The riders' distance from the pivot changes. Speeds are illustrative, in slow motion.
import {T,V,group,cyl,ball,rod,ring,box,pi,tau,ease,bump,clip,shadow} from './king/studio.js'
import {person} from './studio/actors.js'
import {satin,lacquer,brass} from './studio/surfaces.js'
import {red,blue,navy,honey,cream} from './shop.js'
import {actorProbes,solid,checkClearance} from './studio/clearance.js'
const radius=1.355,deckY=.342,scale=.344
const speed=4.42
export function turn(t,j){
 const stop=j?56.338:55.203
 const u=Math.min(stop-54.28,Math.max(0,t-54.28))
 const brake=speed*(Math.min(0,t-54.28)+u-.5*u*u/(stop-54.28))
 const v=Math.max(0,t-56.82)
 return brake+(j?1.54:3.45)*v*v
}
export function playground(cast){
 const root=group(cast),rides=[]
 for(let j=0;j<2;j++){
  const color=j?red:blue,span=j?1.027:.482
  const anchor=group(root,j?3:-3,0,0)
  const rotor=group(anchor,.367,0,0)
  const mat=lacquer(color)
  cyl(anchor,navy,.367,.089,0,.308,.178)
  cyl(rotor,mat,0,.246,0,radius,.184,radius,80).castShadow=true
  cyl(rotor,honey,0,.333,0,1.292,.018,1.292,80).receiveShadow=true
  for(const r of [.48,1.026,1.24])ring(rotor,mat,0,deckY-.009,0,r,.01)
  cyl(rotor,brass,0,.806,0,.056,.935)
  ball(rotor,brass,0,1.28,0,.098)
  for(let k=0;k<12;k++){
   const spoke=group(rotor);spoke.rotation.y=k*tau/12
   box(spoke,cream,0,.251,1.351,k===0?.193:.062,.137,.016)
   if(k===0)box(spoke,0xffffff,0,.352,.738,.104,.014,1.171)
  }
  const kids=[],poles=[]
  for(const side of [-1,1]){
   const g=group(rotor,side*span,deckY,0)
   const kid=person(g,side===1?'painter':'worker',side+4,{color:side===1?0xf49719:0x2ba867})
   kids.push(kid)
   const post=cyl(g,navy,.241,.393,.202,.025,.786)
   ball(g,brass,.241,.801,.202,.041)
   poles.push(solid('grip '+side,post,[.05,.786,.05]))
  }
  const staff=person(anchor,'worker',7,{color})
  const lever=group(anchor,-1.284,.083,.424)
  cyl(lever,navy,0,.412,0,.041,.824)
  ball(lever,mat,0,.842,0,.103)
  cyl(anchor,brass,-1.284,.06,.424,.146,.12)
  shadow(anchor,.367,0,3.67,3.54)
  const probes=[actorProbes('operator '+j,staff),...kids.map((k,i)=>actorProbes('passenger '+j+'-'+i,k))]
  const deck=solid('roundabout '+j,rotor,[2*radius,.19,2*radius],[0,.247,0])
  // For the operator the square is conservative. Riders use a ground plane under their feet.
  const pole=solid('pivot '+j,rotor,[.112,.94,.112],[0,.811,0])
  const cam=new T.PerspectiveCamera(46,1080/960,.04,65)
  rides.push({anchor,rotor,span,staff,lever,kids,cam,probes,deck,pole,poles})
 }
 function pose(t){
  const squeeze=ease(54.16,54.425,t)-ease(56.351,56.63,t)
  const effort=ease(56.573,56.806,t)-ease(57.221,57.69,t)
  const drive=ease(56.765,57.302,t)
  const strain=bump(t,54.38,1.826)+bump(t,56.912,1.73)
  for(const [j,{anchor,rotor,staff,lever,kids,cam}] of rides.entries()){
   rotor.rotation.y=turn(t,j)+.724
   lever.rotation.z=.369*squeeze-.257*drive
   const grip=lever.localToWorld(V(0,.844,.154))
   const tug=(1+j*.34)*strain
   staff(t,-1.822,0,j&&t>54.67?'panic':t<54.39?'doubt':t<55.63?'rage':t<56.73?'grin':'talk',{
    scale:.579,turn:.56,lookY:.57,look:.87,nod:.216+.143*tug,tilt:.087*strain,
    lean:-.156+.249*squeeze-.266*drive+.043*j*Math.sin(28*t)*strain,pitch:.035*tug,hop:.084*bump(t,54.31,.427),
    L:[-.58-.327*effort,1.992+.821*squeeze+.926*effort,.275],
    R:({body})=>body.worldToLocal(grip.clone()).toArray()})
   kids.forEach((kid,k)=>{
    kid(t,0,0,t>56.31&&t<56.97?'doubt':j&&t>54.98&&t<56.1?'shock':'laugh',{
     scale,turn:.16*(1-2*k),tilt:.1*(1-2*k)*tug,look:1-2*k,lean:.046*(k?1:-1)*tug,
     L:[-.655,2.493+.726*strain,.29],
     R:({body})=>body.worldToLocal(kid.root.parent.localToWorld(V(.241,.756,.151))).toArray()})
   })
   const dist=4.44-.214*ease(53.27,54.318,t)+.24*ease(56.45,58.825,t)
   const az=-.119+.262*ease(53.17,58.84,t)
   cam.position.set(anchor.position.x+dist*Math.sin(az),3.35-.232*ease(55.13,56.522,t),dist*Math.cos(az))
   cam.lookAt(anchor.position.x-.326,.841,0)
   cam.updateMatrixWorld()
  }
 }
 function contacts(report){
  for(const [j,{rotor,probes,deck,pole,poles,lever,span}] of rides.entries()){
   const handle=solid('handle '+j,lever,[.082,.824,.082],[0,.412,0])
   checkClearance(report,[probes[0]],[deck,pole,handle])
   checkClearance(report,probes.slice(1),[handle])
   const control=lever.localToWorld(V(0,.842,0)).sub(rotor.getWorldPosition(V(0,0,0)))
   report('lever '+j,'edge',Math.hypot(control.x,control.z)-radius-.103)
   checkClearance(report,probes.slice(1),[pole,...poles])
   for(const kid of probes.slice(1)){
    const bottom=kid.root.getWorldPosition(V(0,0,0)).y
    report(kid.name,'platform',bottom-deckY)
    report(kid.name,'rim',radius-span-.25)
   }
   report('passengers '+j,'each other',2*span-.68)
  }
 }
 return {root,pose,contacts,cameras:rides.map(r=>r.cam)}
}
