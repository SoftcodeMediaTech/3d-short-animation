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

// Story-specific visual plan audited by studio/visual.js & Review frames.
export const visualPlan={
 locations:[
  {name:'Tanki air RAE 1:1',at:2.2,detail:'Tanki baja 29m ber-rivet, Comet 1 skala 1:1, catwalk baja bertangga ganda, crane gantry 14.8m & genangan'},
  {name:'Stratosfer Comet',at:11.0,detail:'Dua jet Comet jauh di angkasa tinggi di atas hamparan awan lalu meledak hebat berasap hitam'},
  {name:'Meja uji pabrik',at:20.2,detail:'Blueprint uji statis 16.000 siklus, lampu meja hangat, perkakas & dial kuningan'},
  {name:'Kabin & meja analogi',at:54.5,detail:'Potongan kabin 3D bertekanan, pompa balon merah & dua kanvas tegangan persegi vs oval'},
  {name:'Hanggar jendela oval 1:1',at:63.5,detail:'Hanggar raksasa bertruss baja, lampu gantung, platform inspeksi & jet berjendela oval 1:1'}
 ],
 actions:[
  {from:18.9,to:22.2,actor:'chief',prop:'factoryGauge',contact:'factory gauge',event:'Engineer bends deep checking 16,000-cycle factory gauge and reacts quickly'},
  {from:23.8,to:27.8,actor:'tech',prop:'valveWheel',contact:'valve wheel',event:'Mechanic cranks red pump valve wheel rapidly watching pressure'},
  {from:37.3,to:39.8,actor:'chief',prop:'tearPanel',contact:'safety rail',event:'Engineer leans in on catwalk, then jumps back purple with steam & flying cap as hull rips'}
 ],
 analogy:{
  from:53.4,to:58.6,
  objects:['sheetSquare','sheetOval'],
  actors:['testerA','testerB'],
  contacts:['clamp sq','clamp oval'],
  activity:'Two workshop testers pull square-cutout and oval-cutout canvas frames with equal travel',
  fixed:'Clamp pull distance',
  changed:'Cutout corner radius (90° square vs smooth oval)',
  outcome:'Square cutout turns hot purple-red & tears while oval cutout glides intact',
  returnAt:63.0,returnTo:'ovalWindow',
  consequence:'Engineers round every airplane window corner into an oval'
 }
}

export const staticSun=true,agoraAssets=true
export const reviewTimes=[
 0.4, 2.2, 4.4, 6.9, 9.6, 11.0, 14.32, 14.95, 15.65, 17.5,
 19.6, 21.8, 24.5, 27.2, 29.5, 31.2, 34.8, 36.8,
 37.95, 38.45, 39.4, 42.8, 44.2, 46.6,
 50.4, 52.45, 55.8, 57.9, 58.6,
 61.8, 63.5, 66.2, 68.8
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

// Single unbroken life-trajectory for `chief` (zero teleports, climbs real stairs up & down!).
const chiefWalk=[
 [0.0, 6.2, 0, 6.6, -0.45],
 [1.2, 2.8, 0, 6.3, -0.35],
 [7.8, 2.8, 0, 6.3, -0.10],
 // Jog left along apron to factoryBench while camera visits stratosphere
 [13.2, -13.4, 0, 5.8, -1.55],
 [15.4, -13.4, 0, 3.3, -3.14],
 [17.9, -16.55, 0, 3.3, 0.22],
 [22.5, -16.55, 0, 3.3, 0.22],
 // Jog right around factoryBench & pump to foot of LEFT catwalk stairs
 [23.6, -13.4, 0, 3.3, 1.57],
 [24.4, -13.4, 0, 5.4, 0.0],
 [27.3, -4.0, 0, 5.4, 1.57],
 [28.2, -3.8, 0, 1.45, 3.05],
 // Climb UP the left steel catwalk staircase & sprint across deck (camera FOLLOWS!)
 [29.8, -1.2, 3.25, 1.45, 1.57],
 [32.0, 4.05, 3.25, 1.08, -0.26],
 [41.6, 4.05, 3.25, 1.08, -0.26],
 // Sprint RIGHT across catwalk, run DOWN right stairs & jog to wreckTable (camera FOLLOWS!)
 [42.8, 8.2, 3.25, 1.45, 1.57],
 [44.2, 10.7, 0, 1.45, 1.57],
 [45.2, 12.05, 0, 3.25, 0.28],
 [48.5, 12.05, 0, 3.25, 0.28],
 // Jog continuously through open sunlit aisle into Hangar Bay 5 & climb rolling platform steps
 [50.4, 17.0, 0, 2.4, 1.38],
 [56.8, 17.0, 0, -12.8, 3.14],
 [58.4, 13.9, 0, -15.25, -2.2],
 [59.8, 15.6, 1.45, -15.25, 1.57],
 [60.8, 16.65, 1.45, -15.45, 0.12],
 [duration, 16.65, 1.45, -15.45, 0.12]
]

// Single-take FAST kinetic camera path across the 1:1 Farnborough airfield & high stratosphere.
const k=[],beats=[]
function K(t,x,y,z,r,a=0,h=0,l=0){k.push([t,x,y,z,r,a,h,l])}
function B(line,action,reaction,camera){beats.push({at:k.at(-1)[0],line,action,reaction,camera})}

// 0–7.8s: Fast energetic push-in & low-angle orbit showing true 1:1 Comet/tank/gantry scale!
K(0.0, 3.2, 6.0, -3.6, 26.2, 0.26, -2.5)
B('In 1954, British engineers sank a jet','Gantry lowers 1:1 Comet rapidly into colossal tank','Chief sprints in pointing skyward','Fast low-angle establishing push-in')
K(1.5, 2.2, 5.6, -4.2, 23.2, 0.10, -2.0)
K(5.2, 1.5, 5.2, -4.2, 21.8, -0.02, -1.7)
K(6.3, 1.6, 5.1, -4.0, 21.2, -0.08, -1.5)
K(7.8, 1.5, 5.2, -4.0, 21.0, -0.04, -1.5)
B('They were not throwing it away','Comet settles deep beneath clear glass','Chief double-waves laughing energetically','Quick whip hold before sky rocket')
// Fast 1.7s rocket climb high into the Stratosphere (y=64, zero hangar/ground visible!)
K(9.5, 0.4, 65.0, -56.0, 38.0, 0.12, -0.8)
B('World first commercial jetliner','Two distant Comets streak across deep blue stratosphere','Contrails stream over cloud sea below','Rocket climb to high-altitude sky')
K(12.8, 0.8, 65.2, -56.5, 36.5, 0.06, -0.6)
K(14.05, 1.2, 65.4, -57.0, 36.0, 0.02, -0.4)
B('Two broke apart mid-flight','Both Comets detonate in bright fireballs & thick black smoke','Shards fly as jets pitch into smoky dives','Distant blast view with shock-roll jolt')
K(14.28, 1.4, 65.6, -57.2, 34.5, 0.0, -0.2, 0.032)
K(14.88, 1.6, 65.8, -57.5, 34.2, -0.02, 0.1, -0.028)
K(16.2, 1.4, 65.4, -57.0, 37.0, -0.04, 0.4, 0.0)
// Fast diagonal dive onto chief jogging into factoryBench
K(17.3, -10.5, 19.0, -10.0, 14.5, 0.18, 1.4)
K(18.2, -16.5, 2.15, 4.6, 6.2, 0.12, 0.44)
B('Factory tests showed 16,000 cycles','Chief arrives briskly and bends deep checking gauge','Rapid double-take to confident grin','Fast swoop diving onto factory bench')
K(20.6, -16.5, 2.18, 4.6, 5.2, 0.05, 0.36)
K(22.6, -16.4, 2.15, 4.6, 5.5, 0.06, 0.38)
// Snappy 0.8s whip-glide to tech frantically cranking valveWheel
K(23.4, -9.6, 2.08, 2.9, 6.0, 0.18, 0.42)
B('Pumped water in and out','Tech spins red valve wheel furiously','Darting eyes between dial and tank','Fast lateral whip to pump console')
K(25.8, -9.6, 2.05, 2.9, 5.3, 0.08, 0.36)
K(28.0, -9.3, 2.10, 2.8, 5.8, 0.04, 0.38)
// ACTIVE FOLLOW CAM: tracks `chief` running UP the left catwalk stairs & across deck!
K(28.8, -3.5, 2.4, 1.8, 9.2, 0.08, 0.55)
B('Hundreds passed, metal spotless','Chief sprints UP left catwalk staircase','Camera glides rapidly alongside him','Active fast stair-climb follow shot')
K(30.0, -0.8, 4.6, 1.4, 9.8, 0.04, 0.45)
K(32.1, 2.4, 5.55, -1.0, 10.6, -0.06, 0.30)
K(35.0, 2.65, 5.75, -0.85, 10.4, 0.04, 0.28)
K(37.2, 2.65, 5.82, -0.85, 10.6, 0.04, 0.26)
B('Aluminum wall ripped wide open','Glowing corner stress flares then wall rips wide open','Chief jumps back purple with steam & flying cap','Locked punchy macro frame')
K(38.5, 2.65, 5.82, -0.85, 10.6, 0.04, 0.26)
K(40.1, 2.65, 5.75, -0.85, 10.8, 0.04, 0.28)
K(41.6, 2.65, 5.55, -0.95, 10.6, 0.06, 0.30)
// ACTIVE FOLLOW CAM: tracks `chief` sprinting RIGHT across catwalk & running DOWN right stairs to wreckTable!
K(42.9, 7.6, 4.9, 1.2, 9.8, 0.08, 0.42)
B('Once drained, culprit obvious','Chief runs right & races DOWN steel stairs','Camera tracks swiftly to seabed wreckage','Active fast stair-descent follow shot')
K(44.2, 10.6, 2.4, 2.0, 8.8, 0.08, 0.45)
K(45.3, 12.2, 2.02, 4.5, 7.4, 0.08, 0.45)
B('Tank tear and seabed wreckage','Shows matching square corner tear on table','Chief inspects and points emphatically','Fast arrival settle on wreckage table')
K(48.4, 12.4, 2.00, 4.5, 7.2, 0.06, 0.44)
// Snappy 0.7s whip-glide to 3D cabin cutaway + balloon pump
K(49.1, 18.0, 2.25, 3.4, 7.9, 0.05, 0.35)
B('Cabin air inflates like balloon','Tester A pumps red balloon fast while pax reacts in 3D cabin','Outward pressure ring pulses around cabin','Fast whip to cabin cutaway')
K(52.0, 18.2, 2.28, 3.4, 7.6, 0.04, 0.36)
// ACTIVE FOLLOW CAM: tracks `testerA` sprinting from balloon pump to analogyBench!
K(52.5, 19.8, 2.15, 4.0, 8.4, 0.02, 0.42)
K(53.1, 23.2, 2.12, 4.6, 9.4, 0.0, 0.44)
B('Tension flows around every opening','Tester A dashes to clamp; both pull equally','Square tester steams purple, cap flies; oval laughs','Centered comparison frame')
K(56.0, 23.2, 2.12, 4.6, 9.2, 0.0, 0.40)
K(58.9, 23.2, 2.14, 4.6, 9.4, 0.0, 0.42)
// Fast 1.9s sweeping entry through open Hangar Bay 5 doors right as chief steps onto platform!
K(60.8, 17.6, 4.55, -16.6, 11.4, -0.14, -0.45)
B('Airplane windows are never square','Sweep fast into towering sunlit hangar bay','Chief glides caliper briskly around 1:1 oval window','Fast grand finale sweep into Bay 5')
K(62.8, 17.6, 4.52, -16.4, 9.6, 0.02, 0.12)
K(66.2, 17.6, 4.48, -16.4, 9.2, 0.04, 0.14)
K(duration, 17.8, 4.48, -16.4, 9.6, 0.06, 0.18)

export const shots=beats.map((b,i)=>{
 const short=k.filter(q=>q[0]>=b.at&&q[0]<=(beats[i+1]?.at??duration))
 return {...b,short,wide:short.map(row=>row.slice())}
})
export const indexAt=t=>shots.findLastIndex(s=>s.at<=t)

export const cameraObstacles=[
 {name:'tankBody',center:[0,4.45,-5.2],size:[29.2,8.4,9.4],margin:.2},
 {name:'factoryBench',center:[-16.5,1.12,4.6],size:[3.0,.4,1.30],margin:.1},
 {name:'wreckTable',center:[12.2,1.10,4.5],size:[2.6,.4,1.25],margin:.1},
 {name:'balloonStand',center:[16.8,.96,4.9],size:[1.6,.4,1.0],margin:.1},
 {name:'analogyBench',center:[23.2,.94,4.6],size:[4.6,.4,1.25],margin:.1}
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

 // Permanent 1954 cast — NEVER hidden or teleported!
 const chief=person(cast,'foreman',1,{color:0x244260,robe:false})
 rAeHeadwear(chief,0x203042,true,false)
 const chiefSteam=steam(chief.head,37.92)

 const tech=person(cast,'worker',2,{color:0x1a7866,robe:false})
 rAeHeadwear(tech,0xf2a81d,true,true)

 const pax=person(cast,'foreman',5,{color:0x6e4e36,robe:false})

 const testerA=person(cast,'worker',3,{color:0xb84824,robe:false})
 rAeHeadwear(testerA,0x8c3c1e,false,false)
 const testerASteam=steam(testerA.head,55.95)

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
 const solids=air.obstacles.map(o=>solid(o.name,o.node,o.size,o.offset))
 const path=cameraPath(shots,wide)

 // Tight, punchy, FAST staggered gestures (eyes -> head -> body -> hands!)
 const gCheck=gesture(19.0,{eyes:2,head:3,body:4,hand:4,lead:1,hold:30,release:5})
 const gValve=gesture(23.9,{eyes:2,head:3,body:4,hand:4,lead:1,hold:48,release:5})
 const gShock=gesture(37.86,{eyes:2,head:3,body:4,hand:3,lead:1,hold:40,release:5})
 const gModern=gesture(61.8,{eyes:2,head:3,body:4,hand:4,lead:1,hold:42,release:5})
 const gRip=gesture(57.52,{eyes:2,head:3,body:4,hand:4,lead:1,hold:36,release:5})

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

  // --- LEAD ENGINEER `chief` (100% continuous unbroken path — runs, climbs stairs, reacts!) ---
  if(cw.moving){
   const climbing=t>28.1&&t<30.0||t>58.3&&t<60.0
   const fastRun=t>28.1&&t<32.0||t>41.6&&t<45.2
   chief(t,cw.x,cw.z,climbing?'smirk':'talk',{
    y:cw.y,
    run:fastRun?1.52:1.28,
    yaw:cw.yaw,
    turn:0.18*Math.sin(t*12),
    nod:climbing?-0.16:0.08*Math.sin(t*14),
    pitch:climbing?0.18:0.14,
    lean:0.10*Math.sin(t*10),
    look:0.22*Math.sin(t*8),
    lookY:climbing?-0.22:0.0
   })
   chiefSteam(t,0)
  }else if(t<8.0){
   const splashHop=bump(t,3.55,.32)*.34
   const laughBeat=t>6.25&&t<7.75
   const wave=ease(0.3,0.75,t)*(1-ease(5.4,5.9,t))
   chief(t,cw.x,cw.z,laughBeat?'laugh':t>3.5&&t<4.15?'shock':'smirk',{
    y:cw.y,jump:splashHop,
    yaw:-0.36+0.28*ease(5.8,6.25,t),
    turn:-0.28*ease(0,1.2,t)+0.28*ease(5.5,6.1,t)+0.22*Math.sin(t*10)*wave,
    nod:-0.42*(1-ease(5.0,5.8,t))+0.18*Math.sin(t*18)*(laughBeat?1:0),
    lean:0.16*Math.sin(t*8)*(laughBeat?1:.45),
    look:-0.42*(1-ease(5.2,5.9,t)),
    lookY:-0.74*(1-ease(5.0,5.9,t)),
    R:[0.62+0.36*wave,1.94+0.88*wave+0.18*Math.sin(t*15)*wave,0.40,'point'],
    L:laughBeat?[-0.70,2.38+0.32*Math.sin(t*18),0.32]:undefined
   })
   chiefSteam(t,0)
  }else if(t<23.0){
   const gPt=world(air.factoryGauge,0,0.04,0.06)
   const actW=ease(18.7,19.1,t)*(1-ease(22.25,22.55,t))
   const bend=ease(18.5,18.95,t)*(1-ease(20.9,21.35,t))
   const rTarget=V(cw.x+0.45,1.72,cw.z+0.32).lerp(gPt,actW)
   chief(t,cw.x,cw.z,t<19.6?'doubt':t<20.7?'shock':'grin',{
    y:cw.y,yaw:0.22,
    turn:0.28*ck.head+0.16*Math.sin(t*9),
    nod:0.32*bend-0.18*(1-bend)*ck.head,
    pitch:0.40*bend,
    lean:-0.22*ck.body-0.14*bend,
    look:0.42*ck.eyes,lookY:0.28*bend,
    R:reach(rTarget,V(cw.x+0.68,2.05,cw.z+0.55),actW),
    L:[-0.56-0.28*Math.sin(t*12)*ck.hand,1.75+0.62*ck.hand,0.34]
   })
   chiefSteam(t,0)
   if(actW===1)anchors.push([chiefR,gPt,'factory gauge'])
  }else if(t<42.0){
   const railPt=world(tank.rail,-0.32,1.35,0.0)
   const holdW=ease(36.95,37.35,t)*(1-ease(39.85,40.25,t))
   const lTarget=V(cw.x-0.46,cw.y+1.65,cw.z+0.28).lerp(railPt,holdW)
   const inspect=ease(34.6,36.8,t)*(1-ease(37.80,37.94,t))
   const blow=t>37.85&&t<40.25
   const flyT=Math.max(0,t-37.86)
   const hatOff=blow?[flyT*0.72,0.28+Math.max(0,2.5*flyT-1.5*flyT*flyT),-0.08,-flyT*1.8]:[0,0,0,0]
   const face=t<37.85?'doubt':t<39.1?'shock':blow?'panic':'doubt'
   const purple=blow?ease(37.86,38.05,t):0
   chief(t,cw.x,cw.z,face,{
    y:cw.y,yaw:-0.26,
    turn:-0.32*sh.head+.10,
    nod:0.28*inspect-0.26*sh.head,
    pitch:0.38*inspect-0.20*sh.body,
    lean:-0.28*inspect+0.36*sh.body,
    look:-0.45*sh.eyes,lookY:inspect*.22-sh.eyes*.28,
    jump:blow?bump(t,37.86,.36)*.40:0,
    stance:blow?.24*sh.body:0,
    hatOffset:hatOff,
    flush:.92*purple,
    L:reach(lTarget,V(cw.x-0.38,cw.y+1.95,cw.z+0.42),holdW),
    R:[0.60+0.42*sh.hand,1.68+1.12*sh.hand,0.34]
   })
   chiefSteam(t,purple*(1-ease(39.8,40.25,t)))
   if(holdW===1)anchors.push([chiefL,railPt,'safety rail'])
   magnifier.visible=t>40.3&&t<41.6
   if(magnifier.visible){
    magnifier.position.copy(world(chiefR,0,0.08,0.02))
    magnifier.rotation.set(0.35,-0.25,0.22)
   }
  }else if(t<49.0){
   const bend=ease(45.25,45.8,t)*(1-ease(46.9,47.3,t))
   const pointBack=ease(46.8,47.3,t)
   chief(t,cw.x,cw.z,t<45.9?'doubt':t<46.9?'shock':'talk',{
    y:cw.y,
    yaw:0.34-0.78*pointBack,
    turn:0.30*bend-0.36*pointBack,
    pitch:0.42*bend,
    nod:0.30*bend-0.14*pointBack,
    lean:-0.22*bend+0.16*Math.sin(t*12)*pointBack,
    look:0.34-0.76*pointBack,lookY:0.36*bend,
    L:[-0.56,1.82+0.62*pointBack,0.42,'point'],
    R:[0.48+0.16*Math.sin(t*10)*bend,1.82+0.28*bend,0.52]
   })
   chiefSteam(t,0)
   magnifier.visible=true
   magnifier.position.copy(world(chiefR,0,0.08,0.02))
   magnifier.rotation.set(0.35,-0.25,0.22)
  }else{
   const calPt=world(air.ovalWindow,0,0.62,0.04)
   const calW=ease(61.1,61.65,t)*(1-ease(67.2,67.65,t))
   const finaleOpen=ease(67.45,67.95,t)
   const rTarget=V(cw.x+0.48,cw.y+1.95,cw.z+0.34).lerp(calPt,calW)
   chief(t,cw.x,cw.z,t<63.0?'smirk':t<67.5?'grin':'laugh',{
    y:cw.y,yaw:0.12,
    turn:0.16*md.head-.04+0.18*Math.sin(t*10)*finaleOpen,
    nod:-0.08*md.head+0.12*Math.sin(t*18)*finaleOpen,
    lean:0.12*Math.sin(t*9)*finaleOpen,
    look:0.22*md.eyes,lookY:-0.06,
    R:finaleOpen>.2?[0.70,2.40+0.24*Math.sin(t*16)*finaleOpen,0.34]:reach(rTarget,V(cw.x+0.55,cw.y+2.25,cw.z+0.35),calW),
    L:finaleOpen>.2?[-0.70,2.40+0.24*Math.cos(t*16)*finaleOpen,0.34]:undefined
   })
   chiefSteam(t,0)
   if(calW===1)anchors.push([chiefR,calPt,'oval caliper'])
  }

  // --- MECHANIC `tech` (permanently at pump console — zero pop-in!) ---
  const wPt=world(tank.valveWheel,0,0.32,0.0)
  const turnW=ease(23.3,23.75,t)*(1-ease(27.8,28.15,t))
  const pumping=t>23.3&&t<28.2?Math.sin((t-23.3)*12.0):0
  const proud=t>29.2&&t<35.2
  const shockNow=t>37.85&&t<40.8
  const tx=-10.35,tz=2.85
  const rTarget=V(tx+0.44,1.62,tz+0.28).lerp(wPt,turnW)
  tech(t,tx,tz,shockNow?'shock':proud?'laugh':t>23.0&&t<25.2?'smirk':'talk',{
   yaw:0.46,
   turn:0.36*vl.head+0.26*Math.sin(t*5.5)-0.12,
   nod:0.18*vl.head+0.18*pumping,
   pitch:0.24*turnW+0.12*pumping,
   lean:-0.18*vl.body+0.18*pumping,
   look:0.45*vl.eyes+0.4*Math.sin(t*8.0),
   lookY:0.14-0.28*Math.sin(t*6.2),
   jump:shockNow?bump(t,37.86,.34)*.34:0,
   R:reach(rTarget,V(tx+0.52,1.98,tz+0.5),turnW),
   L:proud?[-0.66,2.28+0.24*Math.sin(t*18),0.32]:undefined
  })
  if(turnW===1)anchors.push([techR,wPt,'valve wheel'])

  // --- 1954 AIRLINE PASSENGER `pax` (permanently seated inside 3D pressurized cabin cutaway!) ---
  const infl=t>48.6&&t<52.9?ease(49.1,51.6,t):0
  pax(t,19.55,1.68,infl<.15?'smirk':infl<.65?'doubt':'shock',{
   y:0.28,seated:true,seatMix:1,
   yaw:-0.18,
   turn:-0.16+0.18*Math.sin(t*9)*infl,
   nod:0.08-0.22*infl,
   lean:0.12*Math.sin(t*14)*infl,
   look:-0.25,lookY:-0.14*infl,
   R:[0.44,1.92+0.18*Math.sin(t*13)*infl,0.52],
   L:[-0.52,1.98+0.22*infl,0.44]
  })
  coffeeCup.position.copy(world(paxR,0,0.08,0.04))
  coffeeCup.rotation.set(0.12*Math.sin(t*18)*infl,0,0.16*Math.cos(t*16)*infl)

  // --- EVERYDAY ANALOGY TESTERS (permanently visible — `testerA` sprints fast between benches!) ---
  const isPumping=t<52.10
  const runOver=ease(52.10,52.75,t)
  const ax=16.35+(21.75-16.35)*runOver,az=3.68+(3.25-3.68)*runOver
  const pullW=ease(52.8,53.25,t)*(1-ease(58.7,59.1,t))
  const pumpCycle=t>48.8&&t<52.10?(Math.sin((t-49.0)*10.5)*.5+.5):0
  const sqPt=world(air.clampSq,0,0.38,0)
  const ovPt=world(air.clampOval,0,0.38,0)
  const pumpPt=world(air.pumpPlunger,0,0.05,0)
  const bx=24.65,bz=3.25
  const strain=ease(53.3,57.4,t)
  const tore=t>57.45
  const aFly=Math.max(0,t-57.46)
  const aHat=tore?[-aFly*0.72,0.24+Math.max(0,2.4*aFly-1.5*aFly*aFly),-0.06,aFly*2.2]:[0,0,0,0]
  const aFlush=strain>0.48?ease(55.0,56.4,t):0
  testerASteam(t,aFlush*(1-ease(59.2,59.9,t)))

  if(isPumping){
   testerA(t,ax,az,t<49.8?'smirk':t<51.2?'doubt':'shock',{
    yaw:0.25,turn:0.25,nod:0.22-0.30*pumpCycle,
    pitch:0.30*(1-pumpCycle)+0.06,
    lean:0.12*Math.sin(t*14),
    jump:0.06*pumpCycle,
    look:0.35,lookY:0.12-0.32*pumpCycle,
    L:reach(pumpPt,V(ax-0.35,2.05,az+0.42),1),
    R:reach(pumpPt,V(ax+0.35,2.05,az+0.42),1)
   })
  }else{
   const dashing=t>=52.10&&t<=52.75
   const lA=V(ax-0.42,1.72,az+0.3).lerp(sqPt,pullW)
   testerA(t,ax,az,tore?'cry':t>55.0?'panic':'doubt',{
    run:dashing?1.55:0,
    yaw:dashing?1.45:0.16,
    turn:0.18*pullW+(tore?-.30:0),
    nod:tore?-0.22:0.22*strain,
    pitch:tore?-0.24:0.18*strain,
    lean:tore?-0.46*rp.body:-0.36*strain*pullW,
    stance:0.24*pullW,
    jump:tore?bump(t,57.46,.36)*.38:0,
    hatOffset:aHat,
    flush:aFlush*.88,
    look:0.25,lookY:tore?-0.22:0.22,
    L:dashing?undefined:reach(lA,V(ax-0.38,2.15,az+0.45),pullW),
    R:tore?[0.70,2.68+0.28*Math.sin(t*18),0.32]:undefined
   })
  }
  const rB=V(bx+0.42,1.72,bz+0.3).lerp(ovPt,pullW)
  testerB(t,bx,bz,tore?'laugh':t>54.8?'grin':'smirk',{
   yaw:-0.16,turn:-0.18*pullW+0.18*Math.sin(t*14)*(tore?1:0),
   nod:0.12*pullW+0.14*Math.sin(t*18)*(tore?1:0),
   lean:0.28*strain*pullW+0.16*Math.sin(t*12)*(tore?1:0),
   stance:0.18*pullW,
   look:-0.25,lookY:0.16,
   R:reach(rB,V(bx+0.38,2.15,bz+0.45),pullW),
   L:tore?[-0.68,2.30+0.28*Math.sin(t*16),0.3]:undefined
  })
  if(pullW===1){
   anchors.push([tAL,sqPt,'clamp sq'])
   anchors.push([tBR,ovPt,'clamp oval'])
  }

  // Background airfield crew continuously patrolling left tarmac (never vanishes!)
  const patrol=Math.sin(t*.16)
  crewA(t,-20.0+patrol*8.0,-14.5,'smirk',{yaw:Math.cos(t*.16)>=0?1.57:-1.57,run:.95,scale:.95})

  camera.focus=t>8.6&&t<16.8?28.0:Math.max(.5,(camera.position.z+2.2)/Math.max(.35,-camera.getWorldDirection(V()).z))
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
