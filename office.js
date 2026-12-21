// The floor and the five casters stay fixed. Only the seat, occupant and cases turn.
import {V,group,box,ball,rod,ring,cyl,pi,tau,ease,bump,shadow,basic,line} from './king/studio.js'
import {officeOrigin} from './flights.js'
import {person} from './studio/actors.js'
import {satin,brass,lacquer} from './studio/surfaces.js'
import {blue,red,cream,honey,wood,navy,disc,sign,checks} from './shop.js'
import {actorProbes,solid,checkClearance} from './studio/clearance.js'
function workplace(room){
 const g=group(room)
 // Open picture window, no glass across the dolly path.
 const front=group(g,0,0,7.612)
 box(front,0x137181,0,-1.223,0,8.8,3.12,.33)
 box(front,0x0e4257,0,.351,0,8.86,.21,.55)
 box(front,honey,0,.48,0,8.92,.108,.62)
 for(const d of [-1,1]){
  box(front,0x13828d,d*3.584,3.258,0,1.624,5.914,.32)
  box(front,cream,d*2.73,2.839,0,.202,4.917,.464)
  box(g,0x2a7380,d*4.368,2.985,.851,.17,6,13.32)
  for(let k=0;k<3;k++)box(front,brass,d*3.55,1.27+k*1.443,.184,.926,.14,.057)
 }
 box(front,navy,0,5.515,0,9.03,1.57,.52)
 sign(front,'RALLY   •   OFFICE',0,5.544,.297,5.813,1.014,'#a52f2f')
 for(let d of [-1,1])checks(front,d*3.638,5.521,.294,1.06,.64)
 for(let j=-8;j<=8;j++)box(front,j%2?cream:red,j*.523,4.759,.283,.52,.353,.644,.062)
 for(let j=-4;j<=4;j++){
  box(front,wood,j*.942,-1.496,.236,.20,2.265,.223)
  box(front,0x225069,j*.942,-1.513,.189,.726,1.937,.127)
 }

 // Clock, cornice, entrance and two window bays establish the entire building.
 box(front,0x1e5661,0,-1.45,-6.81,8.71,2.54,13.4)
 for(const d of [-1,1]){
  box(front,cream,4.215*d,1.85,.17,.334,8.96,.39)
  box(front,honey,4.215*d,1.19,.378,.112,7.377,.086)
  box(front,navy,d*.558,-1.431,.59,1.087,2.57,.096)
  box(front,0x559494,d*.558,-1.126,.657,.91,1.63,.056)
  box(front,brass,d*.192,-1.661,.723,.055,.472,.081)
  for(let k=0;k<2;k++){
   const x=d*(1.863+1.283*k)
   box(front,cream,x,-1.292,.337,1.071,1.81,.129)
   box(front,navy,x,-1.292,.42,.918,1.628,.051)
   box(front,cream,x,-1.292,.464,.058,1.628,.05)
   box(front,cream,x,-1.292,.468,.918,.053,.051)
  }
 }
 box(front,cream,0,6.355,.016,9.48,.285,1.21)
 box(front,red,0,6.676,.016,9.29,.365,1.22)
 box(front,0x175465,0,7.555,-.71,8.75,3.17,.17)
 box(front,cream,0,9.23,-6.71,8.8,.21,12.39)
 for(const d of [-1,1])box(g,0x2a7380,d*4.368,7.536,.851,.17,3.151,13.32)
 box(front,navy,0,7.16,-.76,3.34,1.426,1.411)
 box(front,cream,0,7.94,-.76,3.51,.194,1.55)
 disc(front,brass,0,7.199,.153,.989,.214,40)
 disc(front,cream,0,7.199,.271,.857,.078,40)
 for(let k=0;k<12;k++)box(front,navy,.741*Math.sin(k*pi/6),7.199+.741*Math.cos(k*pi/6),.327,.068,.124,.04).rotation.z=-k*pi/6
 box(front,navy,0,7.494,.361,.073,.591,.044)
 box(front,navy,.175,7.082,.363,.47,.082,.041).rotation.z=-.59
 disc(front,red,0,7.199,.41,.09,.055)
 box(front,0x165263,0,5.544,-.304,8.84,1.517,.091)
 sign(front,'RALLY   •   OFFICE',0,5.544,-.37,5.812,1.01,'#a52f2f').rotation.y=pi
 box(g,0x367887,0,4.61,-6.03,8.79,9.22,.15)
 box(g,honey,0,5.76,-5.91,8.79,.172,.177)
 box(front,honey,0,8.971,-.564,8.98,.178,.341)
 for(const d of [-1,1]){
  box(front,cream,d*3.52,7.657,-.539,.22,2.073,.244)
  for(let k=0;k<4;k++)box(front,brass,d*2.496,7.12+.281*k,-.532,1.23,.085,.147)
 }
 for(let i=-11;i<15;i++)box(g,i%2?wood:honey,0,-.07,i*.51,8.72,.14,.505)
 for(let i=-1;i<=1;i++){
  const bay=group(g,i*2.78,3.35,-5.89);bay.scale.x=.797
  box(bay,navy,0,0,0,3.17,3.95,.106)
  box(bay,basic(0xb6e8ff),0,0,.065,2.96,3.7,.04)
  for(let j=-3;j<=3;j++){
   const h=.67+((j+i*7+18)**2%9)*.184
   box(bay,j%2?0x6f97b7:0x54739f,j*.425,h/2-1.85,.105,.4,h,.022)
   for(let k=0;k<3;k++)box(bay,cream,j*.425,h-.25-k*.19-1.85,.12,.185,.076,.019)
  }
  for(const x of [-.51,.51])box(bay,cream,x,0,.153,.068,3.86,.078)
  box(bay,cream,0,.277,.153,3.03,.073,.08)
  for(let k=0;k<5;k++)box(bay,0xf0b464,0,1.79-.131*k,.232,3,.072,.176).rotation.x=.27
  box(bay,wood,0,-1.907,.154,3.29,.115,.29)
 }
 const desk=group(g,0,0,-4.68)
 box(desk,wood,0,1.28,0,8.54,.14,1.286,.05)
 for(const x of [-3.86,0,3.86]){
  box(desk,0x196170,x,.608,0,1.03,1.21,1.162)
  for(let j=0;j<3;j++){
   box(desk,0x338494,x,.236+.38*j,.592,.953,.34,.047)
   box(desk,brass,x,.291+.38*j,.63,.316,.05,.064)
  }
 }
 for(const d of [-1,1]){
  const pc=group(desk,1.92*d,1.35,0)
  box(pc,cream,0,.063,0,.72,.126,.6,.04)
  box(pc,navy,0,.55,0,1.44,.92,.32,.072)
  box(pc,0x6dced1,0,.56,.166,1.27,.74,.027)
  for(let j=0;j<5;j++)box(pc,cream,-.22,.78-j*.099,.185,.63-j%3*.13,.033,.02)
  box(pc,cream,0,.051,.413,1.083,.096,.322,.034)
  for(let k=0;k<5;k++){
   const b=group(desk,d*(3.34+.172*k),1.35,0)
   box(b,[red,cream,navy,blue,honey][k],0,.424,0,.16,.848,.63,.018)
   box(b,cream,0,.51,.318,.094,.312,.013)
   disc(b,navy,0,.177,.32,.032,.016,12)
  }
  // Filing cabinets along the walls make the upward camera move legible.
  for(let k=0;k<3;k++){
   const file=group(g,d*3.79,0,k*1.46-2.3)
   file.rotation.y=-d*pi/2
   box(file,navy,0,.944,0,1.269,1.888,1.04)
   for(let j=0;j<4;j++){
    box(file,0x396775,0,.26+.45*j,.525,1.195,.41,.053)
    box(file,brass,0,.249+.45*j,.58,.342,.077,.067)
   }
   for(let j=0;j<3;j++)box(file,j%2?cream:0xe98732,0,1.942+j*.116,.044,.702,.109,.844,.014).rotation.y=.12*j
  }
 }
 return g
}
export function officeAngle(t,redSide){
 // Equal initial angular velocities and brake torque. Same torque ratio on restart.
 const dt=redSide?2.18:.946,brake=54.22,start=53.64,rise=.26
 const a=Math.min(rise,Math.max(0,t-start)),u=Math.min(dt,Math.max(0,t-brake))
 const pre=a*a/(2*rise)+Math.max(0,Math.min(t,brake)-start-rise)
 const v=Math.max(0,t-56.91)
 // Orient the blue seat towards the lens at rest without changing the torque.
 const heading=redSide?0:2.34
 return heading+(tau/(brake-start-rise/2+2.18/2))*(pre+u-.5*u*u/dt)+(redSide?1.32:1.32*2.18/.946)*v*v
}
function briefcase(parent){
 const g=group(parent)
 const leather=lacquer(0xe58a16)
 const body=line(box(g,leather,0,-.404,0,.564,.463,.234,.055),.03)
 for(const d of [-1,1]){
  box(g,navy,d*.104,-.091,0,.035,.171,.046,.012)
  box(g,0x9c4817,d*.172,-.403,0,.047,.464,.244,.014)
  for(const z of [-.13,.13])box(g,brass,d*.172,-.356,z,.08,.091,.023,.012)
 }
 box(g,navy,0,-.009,0,.241,.035,.048,.014)
 for(const z of [-.124,.124])disc(g,brass,0,-.403,z,.085,.023,24)
 return {g,body}
}
function station(root,j){
 const d=j?1:-1,c=j?red:blue
 const base=group(root,.363*d,0,j?1.0:-2.07),spin=group(base)
 const seatMat=satin(c)
 shadow(base,0,0,2.18,1.61)
 cyl(base,navy,0,.245,0,.161,.26)
 cyl(base,brass,0,.495,0,.108,.399)
 cyl(base,navy,0,.686,0,.168,.15)
 for(let k=0;k<5;k++){
  const fork=group(base);fork.rotation.y=tau*k/5
  rod(fork,navy,V(0,.262,0),V(0,.205,.651),.062)
  cyl(fork,brass,0,.186,.646,.047,.107)
  const tire=cyl(fork,navy,0,.095,.646,.095,.153)
  tire.rotation.z=pi/2
  const hub=cyl(fork,brass,0,.095,.646,.044,.162)
  hub.rotation.z=pi/2
 }
 box(spin,navy,0,.756,0,1.031,.103,.937,.051)
 const seat=box(spin,seatMat,0,.878,0,1.109,.182,1.02,.088)
 box(spin,cream,0,.843,.509,.931,.031,.01)
 box(spin,navy,0,1.09,-.533,.16,.721,.097,.024)
 const back=box(spin,seatMat,0,1.528,-.524,1.105,.875,.196,.092)
 for(let i=-1;i<2;i++)box(spin,cream,i*.184,1.51,-.621,.044,.609,.013,.006)
 box(spin,navy,0,1.039,.077,.61,.14,.528,.068)
 const actor=person(spin,j?'painter':'worker',j+5,{color:c})
 for(const side of [-1,1]){
  const lens=ring(actor.head,navy,.172*side,.05,.548,.143,.016)
  lens.rotation.x=0
  lens.rotation.y=side*.249
 }
 box(actor.head,navy,0,.068,.582,.076,.032,.023)
 actor.ground.visible=false

 const luggage=[briefcase(spin),briefcase(spin)]
 const name=j?'red clerk':'blue clerk'
 const probes=actorProbes(name,actor)
 const obstacles=[solid(name+' seat',seat,[1.109,.182,1.02]),solid(name+' back',back,[1.105,.875,.196]),
  ...luggage.map(({body},k)=>solid(name+' case '+k,body,[.59,.487,.26]))]
 const scale=.807
 function pose(t){
  spin.rotation.y=officeAngle(t,j)
  const heave=bump(t,56.83,.49),dizzy=bump(t,55.83,.995),pull=ease(53.209,53.71,t)
  const reach=j?1.039+.352*pull:.924-.21*pull
  const sit=ease(53.15,53.587,t),flinch=bump(t,53.569,.413)
  const push=bump(t,53.64,.411)+heave
  const kick=bump(t,54.174,.474)+dizzy
  const face=t<53.64?'doubt':t<54.24?'smirk':j?(t<56.361?'panic':t<56.962?'shock':t<57.91?'rage':'doubt'):(t<55.06?'doubt':t<56.8?'grin':'laugh')
  const targets=luggage.map(({g},k)=>{
   const side=k*2-1
   g.position.set(side*reach*scale,1.791+.073*pull+.056*Math.cos(t*6+side)+.102*push+.095*kick+.154*(1-sit),j?.283+.42*(1-sit):.631+.203*(1-sit))
   g.rotation.z=-side*(.038+.095*heave)
   return ({body})=>[...body.worldToLocal(g.localToWorld(V(0,.052,0))).toArray(),"relax",0,0,0,V(side*.804,2.703,.205),.85]
  })
  actor(t,0,.844*(1-sit),face,{seated:true,seatMix:sit,kick:push+.66*kick,scale,y:(1.104-actor.fit.hem*scale)*sit+.063*flinch,
   nod:.28*(1-sit)-.169*kick+.19*push,
   tilt:.178*dizzy-.16*push,turn:-d*.23+.37*Math.sin(4*t)+.26*flinch,look:-d*.72,lookY:.52*heave,
   pitch:.068+.15*push+.102*flinch,lean:.026*Math.sin(7*t)+.046*dizzy,hop:.136*flinch+(j?.558*dizzy+.11*heave:0),
   hatOffset:[j?.143*dizzy:0,0,0,j?-.547*dizzy:0],L:targets[0],R:targets[1]})
 }
 function contacts(report){
  checkClearance(report,[probes],obstacles)
  for(const [k,{g}] of luggage.entries()){
   const radius=Math.hypot(g.position.x,g.position.z)+.39
   report(name+' bag '+k,'next chair',3.154/2-radius)
   report(name+' bag '+k,'desktop',4.037+base.position.z-radius)
   report(name+' bag '+k,'cabinets',3.27-Math.abs(base.position.x)-radius)
   report(name+' bag '+k,'seat',g.position.y-.695-.969)
  }
 }
 return {pose,contacts}
}
export function office(room,cast){
 const root=group(cast),bg=workplace(room)
 root.position.set(...officeOrigin);bg.position.copy(root.position)
 const seats=[station(root,0),station(root,1)]
 return {root,bg,pose(t){for(const s of seats)s.pose(t)},contacts(report){for(const s of seats)s.contacts(report)}}
}
