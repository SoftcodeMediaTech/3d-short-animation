import {T,V,group,box,ball,cyl,ring,mesh,line,ease,bump,pi} from './king/studio.js'
import {person} from './studio/actors.js'
import {satin,finishLighting} from './studio/surfaces.js'
import {sunDirection} from './studio/environment.js'
import {steam} from './studio/reactions.js'
import {cameraPath,gesture} from './studio/direction.js'
import {actorProbes,solid,checkClearance} from './studio/clearance.js'
import {maps,bindHdrToMetals} from './textures.js'
import {buildTankAndComet} from './comet.js'
import {buildAirfield} from './airfield.js'
import {duration} from './timing.js'

export * from './timing.js'
export {preload} from './textures.js'

// Story-specific visual plan synced to 1.25x VO (duration = 1670/30 = 55.667 s).
export const visualPlan={
 locations:[
  {name:'Tanki air RAE 1:1',at:1.75,detail:'Tanki baja 29m ber-rivet, Comet 1 skala 1:1 di dalam kaca, catwalk baja bertangga ganda & crane 14.8m'},
  {name:'Stratosfer Comet',at:8.8,detail:'Dua jet Comet jauh di angkasa tinggi di atas hamparan awan lalu meledak hebat berasap hitam'},
  {name:'Meja uji pabrik',at:16.16,detail:'Blueprint uji statis 16.000 siklus, lampu meja hangat, perkakas & dial kuningan'},
  {name:'Kabin & meja analogi',at:43.6,detail:'Kabin 3D bertekanan di atas penyangga baja, pompa balon & dua kanvas tegangan persegi vs oval'},
  {name:'Hanggar jendela oval 1:1',at:50.8,detail:'Hanggar raksasa bertruss baja, lampu gantung, platform inspeksi & jet berjendela oval 1:1'}
 ],
 actions:[
  {from:15.12,to:17.76,actor:'chief',prop:'factoryGauge',contact:'factory gauge',event:'Engineer bends deep checking 16,000-cycle factory gauge and reacts quickly'},
  {from:19.04,to:22.24,actor:'tech',prop:'valveWheel',contact:'valve wheel',event:'Mechanic cranks red pump valve wheel rapidly watching pressure'},
  {from:29.84,to:31.84,actor:'chief',prop:'tearPanel',contact:'safety rail',event:'Engineer leans in on catwalk, then jumps back purple with steam & flying cap as hull rips'}
 ],
 analogy:{
  from:42.72,to:46.88,
  objects:['sheetSquare','sheetOval'],
  actors:['testerA','testerB'],
  contacts:['clamp sq','clamp oval'],
  activity:'Two workshop testers pull square-cutout and oval-cutout canvas frames with equal travel',
  fixed:'Clamp pull distance',
  changed:'Cutout corner radius (90° square vs smooth oval)',
  outcome:'Square cutout turns hot purple-red & tears while oval cutout glides intact',
  returnAt:50.40,returnTo:'ovalWindow',
  consequence:'Engineers round every airplane window corner into an oval'
 }
}

export const staticSun=true,agoraAssets=true
export const reviewTimes=[
 0.35, 1.75, 3.5, 5.5, 7.68, 8.8, 11.45, 11.96, 12.52, 14.0,
 15.68, 17.44, 19.6, 21.76, 23.2, 24.8, 27.8, 29.4,
 30.36, 30.76, 31.52, 34.8, 35.4, 37.3,
 40.3, 41.95, 44.64, 46.32, 46.88,
 49.44, 50.8, 52.96, 55.04
]

// Piecewise continuous waypoint walker — ZERO teleportation for every character!
function walkPath(t,wps){
 if(t<=wps[0][0])return {x:wps[0][1],y:wps[0][2],z:wps[0][3],yaw:wps[0][4]??0,moving:0}
 for(let i=0;i<wps.length-1;i++){
  const a=wps[i],b=wps[i+1]
  if(t<=b[0]){
   const dt=Math.max(1e-5,b[0]-a[0])
   const u=(t-a[0])/dt
   const x=a[1]+(b[1]-a[1])*u
   const y=a[2]+(b[2]-a[2])*u
   const z=a[3]+(b[3]-a[3])*u
   const dist=Math.hypot(b[1]-a[1],b[2]-a[2],b[3]-a[3])
   const moving=dist>0.08?1:0
   const yaw=moving?Math.atan2(b[1]-a[1],b[3]-a[3]):(b[4]??a[4]??0)
   return {x,y,z,yaw,moving}
  }
 }
 const last=wps.at(-1)
 return {x:last[1],y:last[2],z:last[3],yaw:last[4]??0,moving:0}
}

// Single unbroken penetration-free path for `chief` synced to 1.25x VO (55.667s).
const chiefWalk=[
 [0.0, 6.2, 0, 6.6, -0.45],
 [0.96, 2.8, 0, 6.3, -0.35],
 [6.24, 2.8, 0, 6.3, -0.10],
 // Jog left along apron to factoryBench while camera visits stratosphere
 [10.56, -13.4, 0, 5.8, -1.55],
 [12.32, -13.4, 0, 3.3, -3.14],
 [14.32, -16.55, 0, 3.3, 0.22],
 [18.00, -16.55, 0, 3.3, 0.22],
 // Jog right around factoryBench & clear of pumpConsole to foot of LEFT catwalk stairs
 [18.88, -13.4, 0, 3.3, 1.57],
 [19.52, -13.4, 0, 5.4, 0.0],
 [21.84, -4.0, 0, 5.4, 1.57],
 [22.56, -3.65, 0.05, 1.45, 3.05],
 // Climb EXACT tread line UP left steel catwalk staircase & sprint across deck (camera FOLLOWS!)
 [23.84, -1.25, 3.25, 1.45, 1.57],
 [25.60, 4.05, 3.25, 1.20, -0.26],
 [33.28, 4.05, 3.25, 1.20, -0.26],
 // Sprint RIGHT across catwalk, run DOWN exact right tread line & jog to wreckTable (camera FOLLOWS!)
 [34.24, 8.25, 3.25, 1.45, 1.57],
 [35.36, 10.65, 0.05, 1.45, 1.57],
 [36.16, 12.05, 0, 3.25, 0.28],
 [38.80, 12.05, 0, 3.25, 0.28],
 // Jog cleanly through wide open sunlit aisle (x=16.8, clear of cabinCutaway & gantry leg!) into Bay 5
 [40.32, 16.8, 0, 2.5, 1.38],
 [45.44, 16.8, 0, -12.8, 3.14],
 [46.72, 13.9, 0, -15.25, -2.2],
 [47.84, 15.6, 1.45, -15.25, 1.57],
 [48.64, 16.65, 1.45, -15.45, 0.12],
 [duration, 16.65, 1.45, -15.45, 0.12]
]

// Single-take FAST kinetic camera path synced to 1.25x VO (55.667s).
const k=[],beats=[]
function K(t,x,y,z,r,a=0,h=0,l=0){k.push([t,x,y,z,r,a,h,l])}
function B(line,action,reaction,camera){beats.push({at:k.at(-1)[0],line,action,reaction,camera})}

// 0–6.24s: Fast energetic push-in & low-angle orbit showing true 1:1 Comet/tank/gantry scale!
K(0.0, 3.2, 6.0, -3.6, 26.2, 0.26, -2.5)
B('In 1954, British engineers sank a jet','Gantry lowers 1:1 Comet rapidly into colossal tank','Chief sprints in pointing skyward','Fast low-angle establishing push-in')
K(1.2, 2.2, 5.6, -4.2, 23.2, 0.10, -2.0)
K(4.16, 1.5, 5.2, -4.2, 21.8, -0.02, -1.7)
K(5.04, 1.6, 5.1, -4.0, 21.2, -0.08, -1.5)
K(6.24, 1.5, 5.2, -4.0, 21.0, -0.04, -1.5)
B('They were not throwing it away','Comet settles deep beneath clear glass','Chief double-waves laughing energetically','Quick whip hold before sky rocket')
// Fast 1.36s rocket climb high into the Stratosphere (y=65, distant twin Comets!)
K(7.60, 0.4, 65.0, -56.0, 38.0, 0.12, -0.8)
B('World first commercial jetliner','Two distant Comets streak across deep blue stratosphere','Contrails stream over cloud sea below','Rocket climb to high-altitude sky')
K(10.24, 0.8, 65.2, -56.5, 36.5, 0.06, -0.6)
K(11.24, 1.2, 65.4, -57.0, 36.0, 0.02, -0.4)
B('Two broke apart mid-flight','Both Comets detonate in bright fireballs & thick black smoke','Shards fly as jets pitch into smoky dives','Distant blast view with shock-roll jolt')
K(11.42, 1.4, 65.6, -57.2, 34.5, 0.0, -0.2, 0.032)
K(11.90, 1.6, 65.8, -57.5, 34.2, -0.02, 0.1, -0.028)
K(12.96, 1.4, 65.4, -57.0, 37.0, -0.04, 0.4, 0.0)
// Fast diagonal dive onto chief jogging into factoryBench
K(13.84, -10.5, 19.0, -10.0, 14.5, 0.18, 1.4)
K(14.56, -16.5, 2.15, 4.6, 6.2, 0.12, 0.44)
B('Factory tests showed 16,000 cycles','Chief arrives briskly and bends deep checking gauge','Rapid double-take to confident grin','Fast swoop diving onto factory bench')
K(16.48, -16.5, 2.18, 4.6, 5.2, 0.05, 0.36)
K(18.08, -16.4, 2.15, 4.6, 5.5, 0.06, 0.38)
// Snappy 0.64s whip-glide to tech at pumpConsole (-10.95, 0, 2.95)
K(18.72, -10.0, 2.08, 2.9, 6.6, 0.16, 0.42)
B('Pumped water in and out','Tech spins red valve wheel furiously','Darting eyes between dial and tank','Fast lateral whip to pump console')
K(20.64, -10.0, 2.05, 2.9, 6.0, 0.08, 0.36)
K(22.40, -9.8, 2.10, 2.8, 6.4, 0.04, 0.38)
// ACTIVE FOLLOW CAM: tracks `chief` running UP left catwalk stairs & across deck!
K(23.04, -3.5, 2.4, 1.8, 9.2, 0.08, 0.55)
B('Hundreds passed, metal spotless','Chief sprints UP left catwalk staircase','Camera glides rapidly alongside him','Active fast stair-climb follow shot')
K(24.00, -0.8, 4.6, 1.4, 9.8, 0.04, 0.45)
K(25.68, 2.4, 5.55, -1.0, 10.6, -0.06, 0.30)
K(28.00, 2.65, 5.75, -0.85, 10.4, 0.04, 0.28)
K(29.76, 2.65, 5.82, -0.85, 10.6, 0.04, 0.26)
B('Aluminum wall ripped wide open','Glowing corner stress flares then wall rips wide open','Chief jumps back purple with steam & flying cap','Locked punchy macro frame')
K(30.80, 2.65, 5.82, -0.85, 10.6, 0.04, 0.26)
K(32.08, 2.65, 5.75, -0.85, 10.8, 0.04, 0.28)
K(33.28, 2.65, 5.55, -0.95, 10.6, 0.06, 0.30)
// ACTIVE FOLLOW CAM: tracks `chief` sprinting RIGHT across catwalk & DOWN right stairs to wreckTable!
K(34.32, 7.6, 4.9, 1.2, 9.8, 0.08, 0.42)
B('Once drained, culprit obvious','Chief runs right & races DOWN steel stairs','Camera tracks swiftly to seabed wreckage','Active fast stair-descent follow shot')
K(35.36, 10.6, 2.4, 2.0, 8.8, 0.08, 0.45)
K(36.24, 12.2, 2.02, 4.5, 7.4, 0.08, 0.45)
B('Tank tear and seabed wreckage','Shows matching square corner tear on table','Chief inspects and points emphatically','Fast arrival settle on wreckage table')
K(38.72, 12.4, 2.00, 4.5, 7.2, 0.06, 0.44)
// Snappy 0.56s whip-glide to 3D cabin cutaway + balloon pump
K(39.28, 17.9, 2.38, 2.2, 9.6, 0.05, 0.38)
B('Cabin air inflates like balloon','Tester A pumps red balloon fast while pax reacts in 3D cabin','Outward pressure ring pulses around cabin','Fast whip to cabin cutaway')
K(41.60, 18.0, 2.40, 2.2, 9.2, 0.04, 0.38)
// ACTIVE FOLLOW CAM: tracks `testerA` sprinting along clear corridor (z=3.25) to analogyBench (x=24.0)!
K(42.00, 20.4, 2.15, 3.8, 8.8, 0.02, 0.42)
K(42.48, 24.0, 2.12, 4.6, 9.4, 0.0, 0.44)
B('Tension flows around every opening','Tester A dashes to clamp; both pull equally','Square tester steams purple, cap flies; oval laughs','Centered comparison frame')
K(44.80, 24.0, 2.12, 4.6, 9.2, 0.0, 0.40)
K(47.12, 24.0, 2.14, 4.6, 9.4, 0.0, 0.42)
// Fast 1.52s sweeping arc cleanly over & right of cabinCutaway into open Hangar Bay 5 doors!
K(47.88, 23.0, 7.8, -2.5, 11.8, 0.22, 1.6)
K(48.64, 17.6, 4.55, -16.6, 11.4, -0.14, -0.45)
B('Airplane windows are never square','Sweep fast into towering sunlit hangar bay','Chief glides caliper briskly around 1:1 oval window','Fast grand finale sweep into Bay 5')
K(50.24, 17.6, 4.52, -16.4, 9.6, 0.02, 0.12)
K(52.96, 17.6, 4.48, -16.4, 9.2, 0.04, 0.14)
K(duration, 17.8, 4.48, -16.4, 9.6, 0.06, 0.18)

export const shots=beats.map((b,i)=>{
 const short=k.filter(q=>q[0]>=b.at&&q[0]<=(beats[i+1]?.at??duration))
 return {...b,short,wide:short.map(row=>row.slice())}
})
export const indexAt=t=>shots.findLastIndex(s=>s.at<=t)

export const cameraObstacles=[
 {name:'tankBody',center:[0,4.45,-5.2],size:[29.2,8.4,9.4],margin:.2},
 {name:'pumpConsole',center:[-9.6,1.2,2.9],size:[1.5,2.4,1.0],margin:.1},
 {name:'factoryBench',center:[-16.5,1.12,4.6],size:[3.0,.4,1.30],margin:.1},
 {name:'wreckTable',center:[12.2,1.10,4.5],size:[2.6,.4,1.25],margin:.1},
 {name:'balloonStand',center:[16.8,.96,4.9],size:[1.6,.4,1.0],margin:.1},
 {name:'cabinCutaway',center:[19.2,2.60,-0.5],size:[2.8,2.8,2.8],margin:.1},
 {name:'analogyBench',center:[24.0,.94,4.6],size:[4.6,.4,1.25],margin:.1}
]

function rAeHeadwear(actor,capColor,goggles=false,hardhat=false){
 const h=actor.hat;h.clear()
 const brass=new T.MeshStandardMaterial({color:0xd8a846,metalness:.82,roughness:.28})
 const lens=new T.MeshStandardMaterial({color:0x608ea8,roughness:.15,metalness:.6})
 if(hardhat){
  const shell=satin(capColor,{roughness:.52,clearcoat:.18})
  line(ball(h,shell,0,.44,0,.55,.30,.50),.04)
  line(cyl(h,shell,0,.40,.05,.60,.05,.60,40),.03).scale.z=.93
  box(h,shell,0,.70,0,.15,.10,.42,.04)
  for(const d of [-1,1]){
   box(actor.body,satin(0xffb41e),d*.24,2.04,.28,.095,.70,.055,.015).rotation.z=d*.08
   box(actor.body,satin(0xfff4d6),d*.23,1.91,.32,.098,.07,.02)
  }
 }else{
  const cap=satin(capColor,{roughness:.66,clearcoat:.08})
  ball(h,cap,0,.46,0,.53,.19,.47)
  ball(h,satin(0x1f2228),0,.41,.24,.51,.045,.34)
 }
 if(goggles){
  for(const sx of [-1,1]){
   cyl(h,brass,sx*.16,.49,.45,.092,.052,.092,18).rotation.x=pi/2
   cyl(h,lens,sx*.16,.49,.475,.070,.018,.070,16).rotation.x=pi/2
  }
 }
}

function makeMagnifier(cast){
 const g=group(cast)
 const brass=new T.MeshStandardMaterial({color:0xd8a846,metalness:.85,roughness:.24})
 const wood=new T.MeshStandardMaterial({color:0x5a3420,roughness:.78})
 cyl(g,wood,0,-.22,0,.032,.36,.038,10)
 const r=ring(g,brass,0,.14,0,.18,.026);r.rotation.x=0
 mesh(g,new T.CircleGeometry(.16,20),new T.MeshPhysicalMaterial({color:0xcff0ff,transparent:true,opacity:.35,roughness:.06}),0,.14,0)
 g.visible=false
 return g
}

function makeCoffeeCup(cast){
 const g=group(cast)
 const ceramic=new T.MeshStandardMaterial({color:0xf2eee4,roughness:.35})
 const coffee=new T.MeshStandardMaterial({color:0x3b2214,roughness:.18})
 cyl(g,ceramic,0,0,0,.09,.18,.075,14)
 cyl(g,coffee,0,.085,0,.076,.018,.076,12)
 const hd=ring(g,ceramic,.095,0,0,.048,.015);hd.rotation.x=0
 g.visible=false
 return g
}

const world=(node,x=0,y=0,z=0)=>node.localToWorld(V(x,y,z))
const reach=(v,guide,w=1)=>({body})=>[...body.worldToLocal(v.clone()).toArray(),'grip',0,0,0,body.worldToLocal(guide.clone()),w]

export function build(wide=false){
 const room=new T.Scene(),cast=new T.Scene()
 const camera=new T.PerspectiveCamera(52,wide?16/9:9/16,.05,420)

 const hemiR=new T.HemisphereLight(0xaad0ff,0x5c6272,.56);room.add(hemiR)
 const sunR=new T.DirectionalLight(0xfff0cc,3.8);sunR.name='Sunlight';sunR.castShadow=true;room.add(sunR)
 const rimR=new T.DirectionalLight(0xffd89e,.48);rimR.name='Warm rim';rimR.position.set(28,18,-22);room.add(rimR)
 const coolR=new T.DirectionalLight(0x8ab8f0,.42);coolR.name='Cool bounce';coolR.position.set(18,12,26);room.add(coolR)

 const hemiC=new T.HemisphereLight(0xc2dcff,0x747686,.86);cast.add(hemiC)
 const sunC=new T.DirectionalLight(0xfff0d0,2.9);sunC.name='Sunlight';sunC.castShadow=true;cast.add(sunC)
 const rimC=new T.DirectionalLight(0xffe0b2,1.35);rimC.name='Warm rim';rimC.position.set(24,14,-18);cast.add(rimC)
 const coolC=new T.DirectionalLight(0x9bc8ff,.48);coolC.name='Cool bounce';coolC.position.set(14,8,20);cast.add(coolC)

 const air=buildAirfield(room,cast)
 const tank=buildTankAndComet(room,cast)

 finishLighting(room,cast,true)
 if(maps.sky){
  room.background=maps.sky;room.backgroundRotation.y=1.6;room.backgroundIntensity=1.34
  room.environment=maps.hdr;room.environmentRotation.y=1.6;room.environmentIntensity=.76
  bindHdrToMetals()
 }
 room.fog=new T.FogExp2(0xc4dcf2,.0032)
 for(const sc of [room,cast]){
  const sun=sc.getObjectByName('Sunlight')
  sun.target.position.set(4,6,-6)
  sun.position.copy(sun.target.position).addScaledVector(sunDirection,72)
  Object.assign(sun.shadow.camera,{left:-36,right:36,top:26,bottom:-26,near:1,far:130})
  sun.shadow.mapSize.set(2048,2048)
  sun.shadow.bias=-0.0004
  sun.shadow.normalBias=0.045
  sun.shadow.camera.updateProjectionMatrix()
 }

 // Permanent 1954 cast — NEVER hidden, NEVER teleported!
 const chief=person(cast,'foreman',1,{color:0x244260,robe:false})
 rAeHeadwear(chief,0x203042,true,false)
 const chiefSteam=steam(chief.head,30.30)

 const tech=person(cast,'worker',2,{color:0x1a7866,robe:false})
 rAeHeadwear(tech,0xf2a81d,true,true)

 const pax=person(cast,'foreman',5,{color:0x6e4e36,robe:false})

 const testerA=person(cast,'worker',3,{color:0xb84824,robe:false})
 rAeHeadwear(testerA,0x8c3c1e,false,false)
 const testerASteam=steam(testerA.head,44.76)

 const testerB=person(cast,'worker',4,{color:0x1e6692,robe:false})
 rAeHeadwear(testerB,0x1d4d6b,false,false)

 const crewA=person(cast,'worker',6,{color:0x4b5b6b,robe:false})
 rAeHeadwear(crewA,0x3a4856,false,true)

 const magnifier=makeMagnifier(cast)
 const coffeeCup=makeCoffeeCup(cast)

 const probes=[
  actorProbes('chief',chief),
  actorProbes('tech',tech),
  actorProbes('testerA',testerA),
  actorProbes('testerB',testerB)
 ]
 // Expanded collision solids enforcing ZERO actor-vs-object penetration across EVERY major structure!
 const solids=[
  ...air.obstacles.map(o=>solid(o.name,o.node,o.size,o.offset)),
  solid('pumpConsole',tank.pump,[1.42,2.2,.92],[0,1.1,0]),
  solid('tankShell',tank.root,[29.2,8.6,9.5],[0,4.3,0])
 ]
 const path=cameraPath(shots,wide)

 // Tight, punchy, FAST staggered gestures synced to 1.25x VO!
 const gCheck=gesture(15.20,{eyes:2,head:3,body:4,hand:4,lead:1,hold:24,release:5})
 const gValve=gesture(19.12,{eyes:2,head:3,body:4,hand:4,lead:1,hold:38,release:5})
 const gShock=gesture(30.28,{eyes:2,head:3,body:4,hand:3,lead:1,hold:32,release:5})
 const gModern=gesture(49.44,{eyes:2,head:3,body:4,hand:4,lead:1,hold:34,release:5})
 const gRip=gesture(46.02,{eyes:2,head:3,body:4,hand:4,lead:1,hold:28,release:5})

 const chiefR=chief.body.children.filter(o=>o.name==='hand')[1]
 const chiefL=chief.body.getObjectByName('hand')
 const techR=tech.body.children.filter(o=>o.name==='hand')[1]
 const paxR=pax.body.children.filter(o=>o.name==='hand')[1]
 const tAL=testerA.body.getObjectByName('hand')
 const tBR=testerB.body.children.filter(o=>o.name==='hand')[1]
 let anchors=[]

 function pose(t,i){
  air.drive(t);tank.drive(t);path(camera,t,i);anchors=[]
  const ck=gCheck(t),vl=gValve(t),sh=gShock(t),md=gModern(t),rp=gRip(t)
  const cw=walkPath(t,chiefWalk)
  magnifier.visible=false
  coffeeCup.visible=true

  // --- LEAD ENGINEER `chief` (100% continuous unbroken path — controlled stair strides!) ---
  if(cw.moving){
   const onStairs=(t>22.5&&t<23.9)||(t>34.2&&t<35.4)||(t>46.7&&t<47.9)
   chief(t,cw.x,cw.z,onStairs?'smirk':'talk',{
    y:cw.y,
    run:onStairs?0.72:1.38,
    yaw:cw.yaw,
    turn:0.16*Math.sin(t*13),
    nod:onStairs?-0.14:0.08*Math.sin(t*15),
    pitch:onStairs?0.16:0.14,
    lean:0.09*Math.sin(t*11),
    look:0.20*Math.sin(t*9),
    lookY:onStairs?-0.20:0.0
   })
   chiefSteam(t,0)
  }else if(t<6.4){
   const splashHop=bump(t,2.84,.28)*.34
   const laughBeat=t>5.00&&t<6.20
   const wave=ease(0.24,0.62,t)*(1-ease(4.32,4.72,t))
   chief(t,cw.x,cw.z,laughBeat?'laugh':t>2.8&&t<3.35?'shock':'smirk',{
    y:cw.y,jump:splashHop,
    yaw:-0.36+0.28*ease(4.64,5.00,t),
    turn:-0.28*ease(0,1.0,t)+0.28*ease(4.4,4.88,t)+0.22*Math.sin(t*12)*wave,
    nod:-0.42*(1-ease(4.0,4.64,t))+0.18*Math.sin(t*20)*(laughBeat?1:0),
    lean:0.16*Math.sin(t*9)*(laughBeat?1:.45),
    look:-0.42*(1-ease(4.16,4.72,t)),
    lookY:-0.74*(1-ease(4.0,4.72,t)),
    R:[0.62+0.36*wave,1.94+0.88*wave+0.18*Math.sin(t*16)*wave,0.40,'point'],
    L:laughBeat?[-0.70,2.38+0.32*Math.sin(t*20),0.32]:undefined
   })
   chiefSteam(t,0)
  }else if(t<18.4){
   const gPt=world(air.factoryGauge,0,0.04,0.06)
   const actW=ease(14.96,15.28,t)*(1-ease(17.80,18.04,t))
   const bend=ease(14.80,15.16,t)*(1-ease(16.72,17.08,t))
   const rTarget=V(cw.x+0.45,1.72,cw.z+0.32).lerp(gPt,actW)
   chief(t,cw.x,cw.z,t<15.68?'doubt':t<16.56?'shock':'grin',{
    y:cw.y,yaw:0.22,
    turn:0.28*ck.head+0.16*Math.sin(t*10),
    nod:0.32*bend-0.18*(1-bend)*ck.head,
    pitch:0.40*bend,
    lean:-0.22*ck.body-0.14*bend,
    look:0.42*ck.eyes,lookY:0.28*bend,
    R:reach(rTarget,V(cw.x+0.68,2.05,cw.z+0.55),actW),
    L:[-0.56-0.28*Math.sin(t*13)*ck.hand,1.75+0.62*ck.hand,0.34]
   })
   chiefSteam(t,0)
   if(actW===1)anchors.push([chiefR,gPt,'factory gauge'])
  }else if(t<33.6){
   const railPt=world(tank.rail,-0.32,1.35,0.0)
   const holdW=ease(29.56,29.88,t)*(1-ease(31.88,32.20,t))
   const lTarget=V(cw.x-0.46,cw.y+1.65,cw.z+0.28).lerp(railPt,holdW)
   const inspect=ease(27.68,29.44,t)*(1-ease(30.24,30.36,t))
   const blow=t>30.28&&t<32.20
   const flyT=Math.max(0,t-30.29)
   const hatOff=blow?[flyT*0.72,0.28+Math.max(0,2.5*flyT-1.5*flyT*flyT),-0.08,-flyT*1.8]:[0,0,0,0]
   const face=t<30.28?'doubt':t<31.28?'shock':blow?'panic':'doubt'
   const purple=blow?ease(30.29,30.46,t):0
   chief(t,cw.x,cw.z,face,{
    y:cw.y,yaw:-0.26,
    turn:-0.32*sh.head+.10,
    nod:0.28*inspect-0.26*sh.head,
    pitch:0.38*inspect-0.20*sh.body,
    lean:-0.28*inspect+0.36*sh.body,
    look:-0.45*sh.eyes,lookY:inspect*.22-sh.eyes*.28,
    jump:blow?bump(t,30.29,.30)*.40:0,
    stance:blow?.24*sh.body:0,
    hatOffset:hatOff,
    flush:.92*purple,
    L:reach(lTarget,V(cw.x-0.38,cw.y+1.95,cw.z+0.42),holdW),
    R:[0.60+0.42*sh.hand,1.68+1.12*sh.hand,0.34]
   })
   chiefSteam(t,purple*(1-ease(31.84,32.20,t)))
   if(holdW===1)anchors.push([chiefL,railPt,'safety rail'])
   magnifier.visible=t>32.24&&t<33.28
   if(magnifier.visible){
    magnifier.position.copy(world(chiefR,0,0.08,0.02))
    magnifier.rotation.set(0.35,-0.25,0.22)
   }
  }else if(t<39.2){
   const bend=ease(36.20,36.64,t)*(1-ease(37.52,37.84,t))
   const pointBack=ease(37.44,37.84,t)
   chief(t,cw.x,cw.z,t<36.72?'doubt':t<37.52?'shock':'talk',{
    y:cw.y,
    yaw:0.34-0.78*pointBack,
    turn:0.30*bend-0.36*pointBack,
    pitch:0.42*bend,
    nod:0.30*bend-0.14*pointBack,
    lean:-0.22*bend+0.16*Math.sin(t*13)*pointBack,
    look:0.34-0.76*pointBack,lookY:0.36*bend,
    L:[-0.56,1.82+0.62*pointBack,0.42,'point'],
    R:[0.48+0.16*Math.sin(t*11)*bend,1.82+0.28*bend,0.52]
   })
   chiefSteam(t,0)
   magnifier.visible=true
   magnifier.position.copy(world(chiefR,0,0.08,0.02))
   magnifier.rotation.set(0.35,-0.25,0.22)
  }else{
   const calPt=world(air.ovalWindow,0,0.62,0.04)
   const calW=ease(48.88,49.32,t)*(1-ease(53.76,54.12,t))
   const finaleOpen=ease(53.96,54.36,t)
   const rTarget=V(cw.x+0.48,cw.y+1.95,cw.z+0.34).lerp(calPt,calW)
   chief(t,cw.x,cw.z,t<50.40?'smirk':t<54.00?'grin':'laugh',{
    y:cw.y,yaw:0.12,
    turn:0.16*md.head-.04+0.18*Math.sin(t*11)*finaleOpen,
    nod:-0.08*md.head+0.12*Math.sin(t*20)*finaleOpen,
    lean:0.12*Math.sin(t*10)*finaleOpen,
    look:0.22*md.eyes,lookY:-0.06,
    R:finaleOpen>.2?[0.70,2.40+0.24*Math.sin(t*18)*finaleOpen,0.34]:reach(rTarget,V(cw.x+0.55,cw.y+2.25,cw.z+0.35),calW),
    L:finaleOpen>.2?[-0.70,2.40+0.24*Math.cos(t*18)*finaleOpen,0.34]:undefined
   })
   chiefSteam(t,0)
   if(calW===1)anchors.push([chiefR,calPt,'oval caliper'])
  }

  // --- MECHANIC `tech` (stands completely clear of pumpConsole at x=-10.95, zero clipping!) ---
  const wPt=world(tank.valveWheel,0,0.32,0.0)
  const turnW=ease(18.64,19.00,t)*(1-ease(22.24,22.52,t))
  const pumping=t>18.64&&t<22.56?Math.sin((t-18.64)*13.5):0
  const proud=t>23.36&&t<28.16
  const shockNow=t>30.28&&t<32.64
  const tx=-10.95,tz=2.95
  const rTarget=V(tx+0.44,1.62,tz+0.28).lerp(wPt,turnW)
  tech(t,tx,tz,shockNow?'shock':proud?'laugh':t>18.4&&t<20.16?'smirk':'talk',{
   yaw:0.65,
   turn:0.24*vl.head+0.18*Math.sin(t*6.0)-0.08,
   nod:0.18*vl.head+0.18*pumping,
   pitch:0.20*turnW+0.12*pumping,
   lean:-0.14*vl.body+0.16*pumping,
   look:0.35*vl.eyes+0.32*Math.sin(t*9.0),
   lookY:0.14-0.24*Math.sin(t*6.8),
   jump:shockNow?bump(t,30.29,.30)*.34:0,
   R:reach(rTarget,V(tx+0.20,1.98,tz+0.96),turnW),
   L:proud?[-0.66,2.28+0.24*Math.sin(t*20),0.32]:undefined
  })
  if(turnW===1)anchors.push([techR,wPt,'valve wheel'])

  // --- 1954 AIRLINE PASSENGER `pax` seated cleanly inside relocated 3D cabin cutaway (19.2, 2.60, -0.5)! ---
  const infl=t>38.9&&t<42.3?ease(39.28,41.28,t):0
  pax(t,19.35,-0.62,infl<.15?'smirk':infl<.65?'doubt':'shock',{
   y:0.63,seated:true,seatMix:1,
   yaw:-0.18,
   turn:-0.16+0.18*Math.sin(t*10)*infl,
   nod:0.08-0.22*infl,
   lean:0.12*Math.sin(t*16)*infl,
   look:-0.25,lookY:-0.14*infl,
   R:[0.44,1.92+0.18*Math.sin(t*14)*infl,0.52],
   L:[-0.52,1.98+0.22*infl,0.44]
  })
  coffeeCup.position.copy(world(paxR,0,0.08,0.04))
  coffeeCup.rotation.set(0.12*Math.sin(t*20)*infl,0,0.16*Math.cos(t*18)*infl)

  // --- EVERYDAY ANALOGY TESTERS (`testerA` sprints cleanly along z=3.25 to relocated analogyBench x=24.0!) ---
  const isPumping=t<41.68
  const runOver=ease(41.68,42.20,t)
  const ax=16.35+(22.55-16.35)*runOver,az=3.68+(3.25-3.68)*runOver
  const pullW=ease(42.24,42.60,t)*(1-ease(46.96,47.28,t))
  const pumpCycle=t>39.04&&t<41.68?(Math.sin((t-39.2)*12.5)*.5+.5):0
  const sqPt=world(air.clampSq,0,0.38,0)
  const ovPt=world(air.clampOval,0,0.38,0)
  const pumpPt=world(air.pumpPlunger,0,0.05,0)
  const bx=25.45,bz=3.25
  const strain=ease(42.64,45.92,t)
  const tore=t>45.96
  const aFly=Math.max(0,t-45.97)
  const aHat=tore?[-aFly*0.72,0.24+Math.max(0,2.4*aFly-1.5*aFly*aFly),-0.06,aFly*2.2]:[0,0,0,0]
  const aFlush=strain>0.48?ease(44.00,45.12,t):0
  testerASteam(t,aFlush*(1-ease(47.36,47.92,t)))

  if(isPumping){
   testerA(t,ax,az,t<39.84?'smirk':t<40.96?'doubt':'shock',{
    yaw:0.25,turn:0.25,nod:0.22-0.30*pumpCycle,
    pitch:0.30*(1-pumpCycle)+0.06,
    lean:0.12*Math.sin(t*16),
    jump:0.06*pumpCycle,
    look:0.35,lookY:0.12-0.32*pumpCycle,
    L:reach(pumpPt,V(ax-0.35,2.05,az+0.42),1),
    R:reach(pumpPt,V(ax+0.35,2.05,az+0.42),1)
   })
  }else{
   const dashing=t>=41.68&&t<=42.20
   const lA=V(ax-0.42,1.72,az+0.3).lerp(sqPt,pullW)
   testerA(t,ax,az,tore?'cry':t>44.0?'panic':'doubt',{
    run:dashing?1.55:0,
    yaw:dashing?1.45:0.16,
    turn:0.18*pullW+(tore?-.30:0),
    nod:tore?-0.22:0.22*strain,
    pitch:tore?-0.24:0.18*strain,
    lean:tore?-0.46*rp.body:-0.36*strain*pullW,
    stance:0.24*pullW,
    jump:tore?bump(t,45.97,.30)*.38:0,
    hatOffset:aHat,
    flush:aFlush*.88,
    look:0.25,lookY:tore?-0.22:0.22,
    L:dashing?undefined:reach(lA,V(ax-0.38,2.15,az+0.45),pullW),
    R:tore?[0.70,2.68+0.28*Math.sin(t*20),0.32]:undefined
   })
  }
  const rB=V(bx+0.42,1.72,bz+0.3).lerp(ovPt,pullW)
  testerB(t,bx,bz,tore?'laugh':t>43.84?'grin':'smirk',{
   yaw:-0.16,turn:-0.18*pullW+0.18*Math.sin(t*16)*(tore?1:0),
   nod:0.12*pullW+0.14*Math.sin(t*20)*(tore?1:0),
   lean:0.28*strain*pullW+0.16*Math.sin(t*14)*(tore?1:0),
   stance:0.18*pullW,
   look:-0.25,lookY:0.16,
   R:reach(rB,V(bx+0.38,2.15,bz+0.45),pullW),
   L:tore?[-0.68,2.30+0.28*Math.sin(t*18),0.3]:undefined
  })
  if(pullW===1){
   anchors.push([tAL,sqPt,'clamp sq'])
   anchors.push([tBR,ovPt,'clamp oval'])
  }

  // Background airfield crew continuously patrolling left tarmac (never vanishes!)
  const patrol=Math.sin(t*.20)
  crewA(t,-20.0+patrol*8.0,-14.5,'smirk',{yaw:Math.cos(t*.20)>=0?1.57:-1.57,run:1.05,scale:.95})

  camera.focus=t>6.9&&t<13.4?36.0:Math.max(.5,(camera.position.z+2.2)/Math.max(.35,-camera.getWorldDirection(V()).z))
 }

 function contacts(report){
  checkClearance(report,probes,solids)
  for(const [node,target,label] of anchors)report('hand',label,0.001-world(node).distanceTo(target))
 }

 const subjects={
  chief,tech,testerA,testerB,
  factoryGauge:air.factoryNeedle,
  valveWheel:tank.valveWheel,
  tearPanel:tank.flapL,
  sheetSquare:air.sheetSquare,
  sheetOval:air.sheetOval,
  ovalWindow:air.ovalWindow
 }

 return {
  room,cast,camera,pose,contacts,subjects,compare:air.compare,
  tank,air
 }
}
