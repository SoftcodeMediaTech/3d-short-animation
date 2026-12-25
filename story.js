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
  {name:'Tanki air RAE 1:1',at:2.2,detail:'Tanki baja 29m ber-rivet, Comet 1 skala 1:1, catwalk baja, crane gantry 14.8m & genangan'},
  {name:'Penerbangan Comet',at:11.0,detail:'Dua jet Comet bersayap swept airfoil di atas awan lembut bertekstur & bukit'},
  {name:'Meja uji pabrik',at:20.2,detail:'Blueprint uji statis 16.000 siklus, lampu meja hangat, perkakas & dial kuningan'},
  {name:'Kabin & meja analogi',at:54.5,detail:'Potongan kabin 3D bertekanan, pompa balon merah & dua kanvas tegangan persegi vs oval'},
  {name:'Hanggar jendela oval 1:1',at:63.5,detail:'Hanggar raksasa bertruss baja, lampu gantung, platform inspeksi & jet berjendela oval 1:1'}
 ],
 actions:[
  {from:18.9,to:22.2,actor:'chief',prop:'factoryGauge',contact:'factory gauge',event:'Engineer bends deep checking 16,000-cycle factory gauge and reacts'},
  {from:23.8,to:27.8,actor:'tech',prop:'valveWheel',contact:'valve wheel',event:'Mechanic cranks red pump valve wheel energetically watching pressure'},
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
 0.4, 2.2, 4.4, 6.9, 9.6, 11.4, 14.6, 17.4,
 19.6, 21.8, 24.5, 27.2, 30.8, 34.4, 36.8,
 37.95, 38.45, 39.4, 41.6, 44.8, 47.2,
 50.4, 52.2, 55.8, 57.9, 58.6,
 61.8, 63.5, 66.2, 68.8
]

// Single-take continuous camera path across the true 1:1 1954 Farnborough airfield.
const k=[],beats=[]
function K(t,x,y,z,r,a=0,h=0,l=0){k.push([t,x,y,z,r,a,h,l])}
function B(line,action,reaction,camera){beats.push({at:k.at(-1)[0],line,action,reaction,camera})}

// 0–7.9s: Low-angle 1:1 hero reveal (B103 scale: tiny engineer on apron below colossal 26-unit Comet & 14.8m gantry!)
K(0.0, 2.0, 5.8, -4.5, 25.5, 0.22, -2.4)
B('In 1954, British engineers sank a jet','Gantry crane lowers 1:1 Comet fuselage into colossal water tank','Chief strides on apron looking skyward','Low-angle establishing view of 1:1 RAE tank')
K(2.6, 1.8, 5.5, -4.5, 23.8, 0.12, -2.1)
K(5.6, 1.4, 5.2, -4.2, 22.0, 0.02, -1.8)
K(7.9, 1.2, 5.2, -4.2, 21.0, -0.04, -1.6)
B('They were not throwing it away','Comet settles deep beneath clear glass wall','Chief waves playfully laughing on apron','Smooth low-angle hold before sweeping sky climb')
K(10.6, -1.0, 26.0, -30.0, 27.5, 0.12, -0.8)
B('World first commercial jetliner','Two swept-wing Comets cruise above sunlit cloud deck','Airframe banks smoothly','Sweep up into high-altitude sky')
K(13.2, -1.4, 26.2, -30.0, 25.0, 0.06, -0.5)
K(14.6, -1.6, 26.2, -30.0, 23.5, 0.0, -0.3)
B('Two broke apart mid-flight','Square cutout tears with wispy vapor plume','Roof fragment tumbles upward','Hold mid-air breakup cleanly')
K(16.4, -2.6, 24.5, -27.5, 24.0, -0.06, 0.4)
// Midpoint arc knot keeping diagonal dive clear of tank & gantry
K(17.6, -12.0, 9.5, -6.0, 11.5, 0.18, 1.2)
K(18.7, -16.5, 2.15, 4.6, 5.9, 0.12, 0.42)
B('Factory tests showed 16,000 cycles','Chief bends deep checking proof gauge and blueprint','Surprised nod to confident grin','Dive down to factory static bench')
K(20.6, -16.5, 2.18, 4.6, 5.3, 0.05, 0.36)
K(22.8, -16.4, 2.15, 4.6, 5.6, 0.06, 0.38)
K(23.6, -9.6, 2.08, 2.9, 6.2, 0.18, 0.42)
B('Pumped water in and out','Tech cranks red valve wheel energetically','Eyes dart from PSI gauge to tank','Lateral glide to hydraulic pump console')
K(25.8, -9.6, 2.05, 2.9, 5.5, 0.08, 0.36)
K(28.6, -9.3, 2.10, 2.8, 6.0, 0.04, 0.38)
// Sweep diagonally upward from pump station up onto elevated catwalk (y=3.25)
K(30.8, 2.2, 5.55, -1.6, 11.4, -0.10, 0.25)
B('Hundreds passed, metal spotless','Counter climbs past 400','Comet pulses under rippling water','Climb up onto elevated steel catwalk')
K(34.4, 2.45, 5.65, -1.2, 10.8, 0.02, 0.28)
K(37.2, 2.65, 5.82, -0.85, 10.6, 0.04, 0.26)
B('Aluminum wall ripped wide open','Glowing stress flares at square corners then rips wide open','Chief jumps back purple with steam & flying cap','Locked macro close-up (B17 technique)')
K(38.5, 2.65, 5.82, -0.85, 10.6, 0.04, 0.26)
K(40.1, 2.65, 5.75, -0.85, 10.8, 0.04, 0.28)
K(42.8, 2.65, 5.45, -1.0, 10.8, 0.08, 0.32)
B('Once drained, culprit obvious','Water drops revealing jagged square hole','Chief inspects closely with brass magnifier','Track drain down to torn fuselage panel')
K(45.4, 12.2, 2.02, 4.5, 7.6, 0.08, 0.45)
B('Tank tear and seabed wreckage','Shows matching square corner tear on table','Chief inspects and points emphatically','Diagonal glide to seabed wreckage table')
K(48.5, 12.4, 2.00, 4.5, 7.4, 0.06, 0.44)
K(49.4, 17.6, 2.25, 3.4, 7.8, 0.06, 0.35)
B('Cabin air inflates like balloon','Tester A pumps red balloon while passenger reacts in 3D cabin cutaway','Outward pressure ring pulses around cabin','Glide across apron to cabin cutaway')
K(52.2, 17.8, 2.28, 3.4, 7.6, 0.04, 0.36)
K(53.2, 23.2, 2.12, 4.6, 9.4, 0.0, 0.44)
B('Tension flows around every opening','Both testers pull square vs oval clamps equally','Square tester steams purple, cap flies; oval laughs','Centered comparison frame')
K(56.0, 23.2, 2.12, 4.6, 9.2, 0.0, 0.40)
K(58.9, 23.2, 2.14, 4.6, 9.4, 0.0, 0.42)
// Grand sweeping reverse-diagonal glide into towering sunlit Hangar Bay 5
K(61.6, 17.6, 4.55, -16.6, 11.4, -0.14, -0.45)
B('Airplane windows are never square','Sweep through open doors into towering sunlit hangar bay','Chief glides caliper around giant 1:1 oval window','Grand finale approach into Bay 5')
K(63.0, 17.6, 4.52, -16.4, 9.6, 0.02, 0.12)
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

// Custom 1954 British RAE engineer, mechanic & passenger headwear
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
 const camera=new T.PerspectiveCamera(52,wide?16/9:9/16,.05,380)

 // High-contrast sunlit cinema lighting (B79 / B1797 warm golden sun vs cool blue-slate shadow fill)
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
 room.fog=new T.FogExp2(0xc4dcf2,.0036)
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

 // Rickclips cartoon cast with 1954 aerospace costumes + twin steam emitters!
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

 // Dynamic staggered gestures (eyes -> head -> body -> hands!)
 const gCheck=gesture(19.2,{hold:34})
 const gValve=gesture(24.0,{hold:52})
 const gShock=gesture(37.86,{eyes:2,head:5,body:6,hand:5,hold:44})
 const gModern=gesture(62.2,{hold:45})
 const gRip=gesture(57.58,{eyes:2,head:4,body:6,hand:5,hold:40})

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
  magnifier.visible=false
  coffeeCup.visible=false

  // --- LEAD ENGINEER `chief` (1:1 apron -> factory bench -> elevated catwalk -> wreckage -> Bay 5 platform!) ---
  if(t<16.8){
   // Zone 1 opening: brisk stride on concrete apron (y=0) looking way UP at the colossal 1:1 Comet & gantry!
   const stride=ease(0.0,1.8,t)
   const cx=5.2-1.6*stride,cz=6.6-0.25*stride
   const walking=t<1.8?.80:0
   const splashHop=bump(t,3.55,.42)*.26
   const laughBeat=t>6.35&&t<7.85
   const wave=ease(0.4,1.2,t)*(1-ease(5.4,6.2,t))
   chief(t,cx,cz,laughBeat?'laugh':t>3.5&&t<4.3?'shock':'smirk',{
    run:walking,jump:splashHop,
    yaw:-0.42+0.32*ease(5.6,6.4,t),
    turn:-0.26*ease(0,2.2,t)+0.24*ease(5.2,6.4,t)+0.16*Math.sin(t*5)*wave,
    nod:-0.42*(1-ease(4.8,6.2,t))+0.14*Math.sin(t*12)*(laughBeat?1:0),
    lean:0.12*Math.sin(t*4)*(laughBeat?1:.35),
    look:-0.42*(1-ease(5.2,6.2,t)),
    lookY:-0.72*(1-ease(4.8,6.2,t)),
    R:[0.62+0.34*wave,1.92+0.82*wave+0.12*Math.sin(t*10)*wave,0.40,'point'],
    L:laughBeat?[-0.68,2.35+0.25*Math.sin(t*14),0.32]:undefined
   })
   chiefSteam(t,0)
  }else if(t<23.1){
   // Zone 3: Factory bench at (-16.5, 0, 4.6) — chief stands behind at z=3.30 facing +Z camera!
   const gPt=world(air.factoryGauge,0,0.04,0.06)
   const actW=ease(18.7,19.4,t)*(1-ease(22.3,22.9,t))
   const x=-16.55,z=3.30
   const rTarget=V(x+0.45,1.72,z+0.32).lerp(gPt,actW)
   const bend=ease(18.5,19.5,t)*(1-ease(20.9,21.6,t))
   chief(t,x,z,t<19.8?'doubt':t<20.8?'shock':'grin',{
    yaw:0.22,
    turn:0.24*ck.head+0.12*Math.sin(t*4),
    nod:0.28*bend-0.14*(1-bend)*ck.head,
    pitch:0.36*bend,
    lean:-0.18*ck.body-0.12*bend,
    look:0.38*ck.eyes,lookY:0.26*bend,
    R:reach(rTarget,V(x+0.68,2.05,z+0.55),actW),
    L:[-0.56-0.22*Math.sin(t*6)*ck.hand,1.75+0.55*ck.hand,0.34]
   })
   chiefSteam(t,0)
   if(actW===1)anchors.push([chiefR,gPt,'factory gauge'])
  }else if(t<43.2){
   // Zone 1 ELEVATED CATWALK (y = 3.25!) — eye-level right beside the colossal 1:1 square cutout!
   const railPt=world(tank.rail,-0.32,1.35,0.0)
   const holdW=ease(36.9,37.45,t)*(1-ease(39.9,40.35,t))
   const x=4.05,z=1.08
   const lTarget=V(x-0.46,3.25+1.65,z+0.28).lerp(railPt,holdW)
   const inspect=ease(34.8,37.3,t)*(1-ease(37.82,38.0,t))
   const blow=t>37.85&&t<40.3
   const flyT=Math.max(0,t-37.88)
   const hatOff=blow?[flyT*0.72,0.28+Math.max(0,2.4*flyT-1.5*flyT*flyT),-0.08,-flyT*1.6]:[0,0,0,0]
   const face=t<37.86?'doubt':t<39.15?'shock':blow?'panic':'doubt'
   const purple=blow?ease(37.88,38.12,t):0
   chief(t,x,z,face,{
    y:3.25,
    yaw:-0.26,
    turn:-0.28*sh.head+.10,
    nod:0.24*inspect-0.22*sh.head,
    pitch:0.34*inspect-0.18*sh.body,
    lean:-0.26*inspect+0.34*sh.body,
    look:-0.45*sh.eyes,lookY:inspect*.2-sh.eyes*.25,
    jump:blow?bump(t,37.88,.48)*.36:0,
    stance:blow?.22*sh.body:0,
    hatOffset:hatOff,
    flush:.92*purple,
    L:reach(lTarget,V(x-0.38,3.25+1.95,z+0.42),holdW),
    R:[0.58+0.38*sh.hand,1.68+1.05*sh.hand,0.34]
   })
   chiefSteam(t,purple*(1-ease(39.8,40.3,t)))
   if(holdW===1)anchors.push([chiefL,railPt,'safety rail'])
   magnifier.visible=t>40.6&&t<43.1
   if(magnifier.visible){
    magnifier.position.copy(world(chiefR,0,0.08,0.02))
    magnifier.rotation.set(0.35,-0.25,0.22)
   }
  }else if(t<59.5){
   // Forensic seabed wreckage table at (12.2, 0, 4.5) — chief inspects with magnifier & points!
   const walk=t>43.3&&t<44.6?.62:0
   const bend=ease(44.2,45.2,t)*(1-ease(46.8,47.5,t))
   const pointBack=ease(46.8,47.6,t)
   chief(t,12.05,3.25,t<45.2?'doubt':t<46.8?'shock':'talk',{
    run:walk,
    yaw:0.34-0.74*pointBack,
    turn:0.26*bend-0.32*pointBack,
    pitch:0.38*bend,
    nod:0.28*bend-0.12*pointBack,
    lean:-0.18*bend+0.12*Math.sin(t*8)*pointBack,
    look:0.32-0.72*pointBack,lookY:0.34*bend,
    L:[-0.54,1.82+0.55*pointBack,0.42,'point'],
    R:[0.48+0.12*Math.sin(t*5)*bend,1.82+0.25*bend,0.52]
   })
   chiefSteam(t,0)
   magnifier.visible=t>44.0&&t<48.5
   if(magnifier.visible){
    magnifier.position.copy(world(chiefR,0,0.08,0.02))
    magnifier.rotation.set(0.35,-0.25,0.22)
   }
  }else{
   // Zone 5 FINALE: Rolling steel inspection platform (y = 1.45) right beside the giant 1:1 oval window!
   const calPt=world(air.ovalWindow,0,0.62,0.04)
   const calW=ease(61.5,62.4,t)*(1-ease(67.2,68.0,t))
   const finaleOpen=ease(67.6,68.4,t)
   const x=16.65,z=-15.45
   const rTarget=V(x+0.48,1.45+1.95,z+0.34).lerp(calPt,calW)
   chief(t,x,z,t<63.2?'smirk':t<67.8?'grin':'laugh',{
    y:1.45,
    run:t<61.2?.48:0,
    yaw:0.12,turn:0.12*md.head-.04+0.12*Math.sin(t*5)*finaleOpen,
    nod:-0.06*md.head+0.08*Math.sin(t*12)*finaleOpen,
    lean:0.08*Math.sin(t*4)*finaleOpen,
    look:0.18*md.eyes,lookY:-0.06,
    R:finaleOpen>.2?[0.68,2.35+0.18*Math.sin(t*10)*finaleOpen,0.34]:reach(rTarget,V(x+0.55,1.45+2.25,z+0.35),calW),
    L:finaleOpen>.2?[-0.68,2.35+0.18*Math.cos(t*10)*finaleOpen,0.34]:undefined
   })
   chiefSteam(t,0)
   if(calW===1)anchors.push([chiefR,calPt,'oval caliper'])
  }

  // --- MECHANIC `tech` at Hydraulic Pump Station (-9.6, 0, 2.9) ---
  const showTech=t>22.2&&t<40.8
  tech.root.visible=showTech
  if(showTech){
   const wPt=world(tank.valveWheel,0,0.32,0.0)
   const turnW=ease(23.3,23.9,t)*(1-ease(27.7,28.4,t))
   const pumping=t>23.3&&t<28.2?Math.sin((t-23.3)*6.5):0
   const proud=t>29.2&&t<35.2
   const shockNow=t>37.85
   const tx=-10.35,tz=2.85
   const rTarget=V(tx+0.44,1.62,tz+0.28).lerp(wPt,turnW)
   tech(t,tx,tz,shockNow?'shock':proud?'laugh':t<25.2?'smirk':'talk',{
    yaw:0.46,
    turn:0.32*vl.head+0.22*Math.sin(t*2.8)-0.12,
    nod:0.14*vl.head+0.14*pumping,
    pitch:0.20*turnW+0.08*pumping,
    lean:-0.16*vl.body+0.14*pumping,
    look:0.45*vl.eyes+0.4*Math.sin(t*4.2),
    lookY:0.14-0.25*Math.sin(t*3.1),
    jump:shockNow?bump(t,37.88,.45)*.28:0,
    R:reach(rTarget,V(tx+0.52,1.98,tz+0.5),turnW),
    L:proud?[-0.64,2.22+0.18*Math.sin(t*12),0.32]:undefined
   })
   if(turnW===1)anchors.push([techR,wPt,'valve wheel'])
  }

  // --- 1954 AIRLINE PASSENGER `pax` seated inside 3D pressurized Comet cabin cutaway (48.4–52.8s) ---
  const showPax=t>48.4&&t<52.8
  pax.root.visible=showPax
  if(showPax){
   const infl=ease(49.2,51.8,t)
   pax(t,18.95,1.68,infl<.35?'smirk':infl<.72?'doubt':'shock',{
    y:0.28,
    seated:true,seatMix:1,
    yaw:-0.18,
    turn:-0.16+0.12*Math.sin(t*5)*infl,
    nod:0.08-0.18*infl,
    lean:0.08*Math.sin(t*9)*infl,
    look:-0.25,lookY:-0.12*infl,
    R:[0.44,1.92+0.12*Math.sin(t*8)*infl,0.52],
    L:[-0.52,1.98+0.16*infl,0.44]
   })
   coffeeCup.visible=true
   coffeeCup.position.copy(world(paxR,0,0.08,0.04))
   coffeeCup.rotation.set(0.08*Math.sin(t*12)*infl,0,0.12*Math.cos(t*11)*infl)
  }

  // --- EVERYDAY ANALOGY TESTERS (`testerA` pumps balloon -> runs -> Tug-of-war -> STEAM + FLYING CAP!) ---
  const showTesters=t>48.6&&t<60.1
  testerA.root.visible=showTesters
  testerB.root.visible=showTesters
  if(showTesters){
   const isPumping=t<52.25
   const runOver=ease(52.15,52.95,t)
   const ax=16.35+(21.75-16.35)*runOver,az=3.68+(3.25-3.68)*runOver
   const pullW=ease(52.9,53.4,t)*(1-ease(58.7,59.2,t))
   const pumpCycle=isPumping?(Math.sin((t-49.0)*5.2)*.5+.5):0
   const sqPt=world(air.clampSq,0,0.38,0)
   const ovPt=world(air.clampOval,0,0.38,0)
   const pumpPt=world(air.pumpPlunger,0,0.05,0)
   const bx=24.65,bz=3.25
   const strain=ease(53.4,57.4,t)
   const tore=t>57.45
   const aFly=Math.max(0,t-57.48)
   const aHat=tore?[-aFly*0.68,0.22+Math.max(0,2.2*aFly-1.5*aFly*aFly),-0.06,aFly*1.9]:[0,0,0,0]
   const aFlush=strain>0.55?ease(55.4,56.8,t):0
   testerASteam(t,aFlush*(1-ease(59.2,59.9,t)))

   if(isPumping){
    testerA(t,ax,az,t<50.5?'smirk':t<51.6?'doubt':'shock',{
     yaw:0.25,turn:0.25,nod:0.18-0.25*pumpCycle,
     pitch:0.26*(1-pumpCycle)+0.06,
     lean:0.08*Math.sin(t*8),
     jump:0.04*pumpCycle,
     look:0.35,lookY:0.12-0.28*pumpCycle,
     L:reach(pumpPt,V(ax-0.35,2.05,az+0.42),1),
     R:reach(pumpPt,V(ax+0.35,2.05,az+0.42),1)
    })
   }else{
    const lA=V(ax-0.42,1.72,az+0.3).lerp(sqPt,pullW)
    testerA(t,ax,az,tore?'cry':t>55.2?'panic':'doubt',{
     run:t>52.15&&t<52.95?.80:0,
     yaw:0.16,
     turn:0.18*pullW+(tore?-.28:0),
     nod:tore?-0.18:0.18*strain,
     pitch:tore?-0.22:0.14*strain,
     lean:tore?-0.44*rp.body:-0.32*strain*pullW,
     stance:0.22*pullW,
     jump:tore?bump(t,57.48,.48)*.32:0,
     hatOffset:aHat,
     flush:aFlush*.88,
     look:0.25,lookY:tore?-0.2:0.22,
     L:reach(lA,V(ax-0.38,2.15,az+0.45),pullW),
     R:tore?[0.68,2.65+0.2*Math.sin(t*14),0.32]:undefined
    })
   }
   const rB=V(bx+0.42,1.72,bz+0.3).lerp(ovPt,pullW)
   testerB(t,bx,bz,tore?'laugh':t>55.0?'grin':'smirk',{
    yaw:-0.16,turn:-0.18*pullW+0.12*Math.sin(t*9)*(tore?1:0),
    nod:0.10*pullW+0.10*Math.sin(t*14)*(tore?1:0),
    lean:0.26*strain*pullW+0.12*Math.sin(t*8)*(tore?1:0),
    stance:0.18*pullW,
    look:-0.25,lookY:0.16,
    R:reach(rB,V(bx+0.38,2.15,bz+0.45),pullW),
    L:tore?[-0.65,2.25+0.2*Math.sin(t*12),0.3]:undefined
   })
   if(pullW===1){
    anchors.push([tAL,sqPt,'clamp sq'])
    anchors.push([tBR,ovPt,'clamp oval'])
   }
  }else testerASteam(t,0)

  // Distant airfield crew walking across concrete apron behind tank
  crewA.root.visible=t<10.0
  crewA(t,-18.5+t*.45,-14.8,'smirk',{yaw:1.35,run:.55,scale:.95})

  camera.focus=t>9.5&&t<16.8?20.5:Math.max(.5,(camera.position.z+2.2)/Math.max(.35,-camera.getWorldDirection(V()).z))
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
