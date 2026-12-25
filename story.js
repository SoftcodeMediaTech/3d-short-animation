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
import {duration,captions} from './timing.js'

export * from './timing.js'
export {preload} from './textures.js'

// Story-specific visual plan audited by studio/visual.js & Review frames.
export const visualPlan={
 locations:[
  {name:'Tanki air RAE',at:2.2,detail:'Tanki baja ber-rivet, kaca inspeksi, crane gantry, tangga, selang & genangan air'},
  {name:'Penerbangan Comet',at:11.0,detail:'Dua pesawat jet Comet bersayap swept airfoil di atas awan lembut & bukit'},
  {name:'Meja uji pabrik',at:20.2,detail:'Blueprint uji statis 16.000 siklus, lampu meja hangat, perkakas & dial kuningan'},
  {name:'Meja analogi bengkel',at:54.5,detail:'Pompa balon merah & dua kanvas tegangan persegi vs oval di meja kayu'},
  {name:'Hanggar jendela oval',at:63.5,detail:'Hanggar bertruss baja & lampu gantung, tangga inspeksi & pesawat berjendela oval'}
 ],
 actions:[
  {from:18.9,to:22.2,actor:'chief',prop:'factoryGauge',contact:'factory gauge',event:'Engineer bends deep checking 16,000-cycle factory gauge and reacts'},
  {from:23.6,to:27.8,actor:'tech',prop:'valveWheel',contact:'valve wheel',event:'Mechanic cranks red pump valve wheel energetically watching pressure'},
  {from:37.3,to:39.8,actor:'chief',prop:'tearPanel',contact:'safety rail',event:'Engineer leans in, then jumps back purple with steam & flying cap as hull rips'}
 ],
 analogy:{
  from:53.2,to:58.6,
  objects:['sheetSquare','sheetOval'],
  actors:['testerA','testerB'],
  contacts:['clamp sq','clamp oval'],
  activity:'Two workshop testers pull square-cutout and oval-cutout canvas frames with equal travel',
  fixed:'Clamp pull distance',
  changed:'Cutout corner radius (90° square vs smooth oval)',
  outcome:'Square cutout turns red & tears while oval cutout glides intact',
  returnAt:63.0,returnTo:'ovalWindow',
  consequence:'Engineers round every airplane window corner into an oval'
 }
}

export const staticSun=true,agoraAssets=true
export const reviewTimes=[
 0.4, 2.2, 4.4, 6.9, 9.5, 11.4, 14.5, 17.2,
 19.6, 21.8, 24.5, 27.2, 30.2, 33.8, 36.8,
 37.95, 38.45, 39.4, 41.6, 44.8, 47.4,
 50.4, 52.5, 55.8, 57.9, 58.6,
 61.5, 63.5, 66.2, 68.8
]

// Single-take continuous camera path across the unified 1954 Farnborough airfield.
const k=[],beats=[]
function K(t,x,y,z,r,a=0,h=0,l=0){k.push([t,x,y,z,r,a,h,l])}
function B(line,action,reaction,camera){beats.push({at:k.at(-1)[0],line,action,reaction,camera})}

K(0.0, 0.55, 2.35, -0.5, 11.4, -0.06, 0.85)
B('In 1954, British engineers sank a jet','Gantry crane lowers Comet fuselage into water tank','Chief strides briskly pointing upward','Wide establishing view of RAE tank')
K(2.2, 0.45, 2.15, -0.7, 10.6, -0.03, 0.55)
K(5.2, 0.35, 1.92, -0.8, 9.6, 0.01, 0.40)
K(7.8, 0.25, 2.05, -0.8, 9.4, 0.04, 0.42)
B('They were not throwing it away','Comet settles beneath glass wall','Chief waves playfully laughing','Smooth hold before tilting to sky')
K(8.1, -0.2, 2.25, -1.2, 8.2, 0.06, 0.48)
K(10.6, -1.6, 9.2, -16.2, 9.2, 0.08, 0.2)
B('World first commercial jetliner','Two swept-wing Comets cruise above soft clouds','Airframe banks smoothly','Tilt up from tank into airfield sky')
K(13.2, -2.0, 10.6, -17.2, 8.4, 0.03, 0.15)
K(14.55, -2.1, 10.8, -17.5, 7.4, 0.0, 0.10)
B('Two broke apart mid-flight','Square cutout tears with vapor plume','Fragment separates upward','Hold breakup in sky frame')
K(16.4, -2.6, 8.8, -15.5, 9.4, -0.08, 0.55)
K(18.6, -7.5, 2.15, 1.25, 6.2, 0.06, 0.38)
B('Factory tests showed 16,000 cycles','Chief bends deep checking proof gauge and blueprint','Surprised nod to confident grin','Swoop down to factory bench')
K(20.4, -7.45, 2.18, 1.25, 5.4, 0.04, 0.34)
K(22.6, -7.35, 2.15, 1.25, 5.7, 0.08, 0.35)
K(23.3, -2.65, 2.05, 1.55, 5.9, 0.06, 0.40)
B('Pumped water in and out','Tech pumps valve wheel energetically','Eyes dart from dial to fuselage','Slide from factory bench to tank pump')
K(25.6, -2.6, 2.02, 1.55, 5.3, 0.04, 0.36)
K(28.4, -2.3, 2.05, 1.40, 5.9, 0.02, 0.38)
K(30.4, -0.4, 1.98, -0.5, 7.2, -0.04, 0.32)
B('Hundreds passed, metal spotless','Counter climbs past 400','Tech grins proudly','Pan onto submerged fuselage')
K(34.2, -0.2, 2.02, -0.6, 6.9, 0.02, 0.28)
K(36.9, 0.85, 2.12, -0.3, 7.6, 0.04, 0.30)
K(37.4, 1.15, 2.18, 0.35, 7.4, 0.05, 0.34)
B('Aluminum wall ripped wide open','Square cutout flaps burst open with spray','Chief jumps back purple with steam & flying cap','Hold rupture and shocked reaction together')
K(38.5, 1.15, 2.22, 0.45, 7.2, 0.03, 0.34)
K(40.1, 1.12, 2.15, 0.35, 7.5, 0.04, 0.36)
K(42.8, 1.15, 2.02, -0.2, 7.6, 0.06, 0.38)
B('Once drained, culprit obvious','Water drops revealing jagged hole','Chief leans in with magnifier','Track drain down to torn panel')
K(45.2, 2.05, 1.92, 0.65, 7.8, 0.09, 0.52)
B('Tank tear and seabed wreckage','Shows matching square corner tear on table','Chief inspects and points emphatically','Pan from tank tear to seabed table')
K(48.6, 2.65, 1.88, 1.15, 7.6, 0.08, 0.52)
K(49.2, 6.65, 1.82, 1.15, 5.4, 0.04, 0.36)
B('Cabin air inflates like balloon','Tester A pumps brass pump vigorously inflating balloon','Eyes widen nervously as balloon grows','Glide across apron to analogy bench')
K(52.2, 6.80, 1.85, 1.15, 5.6, 0.02, 0.38)
K(53.0, 9.02, 2.02, 0.85, 8.6, 0.0, 0.42)
B('Tension flows around every opening','Both testers lean hard pulling square vs oval clamps','Square tester steams purple, cap flies; oval laughs','Centered comparison frame')
K(55.9, 9.02, 2.02, 0.85, 8.4, 0.0, 0.38)
K(58.8, 9.02, 2.04, 0.85, 8.6, 0.0, 0.40)
K(60.4, 7.35, 2.18, -4.45, 7.2, 0.02, 0.34)
B('Airplane windows are never square','Sweep back to sunlit hangar bay','Chief glides caliper around oval window','Continuous return into Bay 5')
K(63.0, 7.28, 2.24, -5.25, 5.55, 0.0, 0.28)
K(66.2, 7.32, 2.22, -5.25, 5.45, 0.0, 0.26)
K(duration, 7.38, 2.22, -5.25, 5.65, 0.02, 0.28)

export const shots=beats.map((b,i)=>{
 const short=k.filter(q=>q[0]>=b.at&&q[0]<=(beats[i+1]?.at??duration))
 return {...b,short,wide:short.map(row=>row.slice())}
})
export const indexAt=t=>shots.findLastIndex(s=>s.at<=t)

export const cameraObstacles=[
 {name:'tankBody',center:[0,1.68,-1.66],size:[7.0,3.2,3.1],margin:.15},
 {name:'factoryBench',center:[-7.4,1.08,1.2],size:[2.8,.4,1.22],margin:.08},
 {name:'analogyBench',center:[8.4,.92,1.3],size:[4.5,.4,1.22],margin:.08}
]

// Custom 1954 British RAE engineer & mechanic headwear + high-vis straps (comet/passengers.js quality!)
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

// Handheld brass forensic magnifying glass for chief engineer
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

const world=(node,x=0,y=0,z=0)=>node.localToWorld(V(x,y,z))
const reach=(v,guide,w=1)=>({body})=>[...body.worldToLocal(v.clone()).toArray(),'grip',0,0,0,body.worldToLocal(guide.clone()),w]

export function build(wide=false){
 const room=new T.Scene(),cast=new T.Scene()
 const camera=new T.PerspectiveCamera(52,wide?16/9:9/16,.025,180)

 // Bright sunlit exterior lighting matching assets/comet/park.js
 const hemiR=new T.HemisphereLight(0xc2dcff,0x7d705e,.66);room.add(hemiR)
 const sunR=new T.DirectionalLight(0xfff1d8,3.4);sunR.name='Sunlight';sunR.castShadow=true;room.add(sunR)
 const rimR=new T.DirectionalLight(0xffdba8,.44);rimR.name='Warm rim';rimR.position.set(14,10,-12);room.add(rimR)
 const coolR=new T.DirectionalLight(0xaad2ff,.36);coolR.name='Cool bounce';coolR.position.set(10,6,14);room.add(coolR)

 const hemiC=new T.HemisphereLight(0xc8e0ff,0x8a7868,.92);cast.add(hemiC)
 const sunC=new T.DirectionalLight(0xfff0d4,2.7);sunC.name='Sunlight';sunC.castShadow=true;cast.add(sunC)
 const rimC=new T.DirectionalLight(0xffe0b8,1.3);rimC.name='Warm rim';rimC.position.set(12,7,-9);cast.add(rimC)
 const coolC=new T.DirectionalLight(0xb2d8ff,.46);coolC.name='Cool bounce';coolC.position.set(8,5,10);cast.add(coolC)

 const air=buildAirfield(room,cast)
 const tank=buildTankAndComet(room,cast)

 finishLighting(room,cast,true)
 if(maps.sky){
  room.background=maps.sky;room.backgroundRotation.y=1.6;room.backgroundIntensity=1.32
  room.environment=maps.hdr;room.environmentRotation.y=1.6;room.environmentIntensity=.72
  bindHdrToMetals()
 }
 room.fog=new T.FogExp2(0xc6ddf0,.0082)
 for(const sc of [room,cast]){
  const sun=sc.getObjectByName('Sunlight')
  sun.target.position.set(0,4,0)
  sun.position.copy(sun.target.position).addScaledVector(sunDirection,48)
  Object.assign(sun.shadow.camera,{left:-22,right:22,top:18,bottom:-18,near:1,far:92})
  sun.shadow.mapSize.set(2048,2048)
  sun.shadow.camera.updateProjectionMatrix()
 }

 // Rickclips cartoon cast with rich 1954 aerospace costumes + twin steam emitters!
 const chief=person(cast,'foreman',1,{color:0x264462,robe:false})
 rAeHeadwear(chief,0x243447,true,false)
 const chiefSteam=steam(chief.head,37.92)

 const tech=person(cast,'worker',2,{color:0x1b7a68,robe:false})
 rAeHeadwear(tech,0xf2a81d,true,true)

 const testerA=person(cast,'worker',3,{color:0xb84824,robe:false})
 rAeHeadwear(testerA,0x8c3c1e,false,false)
 const testerASteam=steam(testerA.head,55.95)

 const testerB=person(cast,'worker',4,{color:0x1e6692,robe:false})
 rAeHeadwear(testerB,0x1d4d6b,false,false)

 const crewA=person(cast,'worker',6,{color:0x4b5b6b,robe:false})
 rAeHeadwear(crewA,0x3a4856,false,true)

 const magnifier=makeMagnifier(cast)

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
 const gValve=gesture(23.8,{hold:52})
 const gShock=gesture(37.86,{eyes:2,head:5,body:6,hand:5,hold:44})
 const gModern=gesture(62.2,{hold:45})
 const gRip=gesture(57.58,{eyes:2,head:4,body:6,hand:5,hold:40})

 const chiefR=chief.body.children.filter(o=>o.name==='hand')[1]
 const chiefL=chief.body.getObjectByName('hand')
 const techR=tech.body.children.filter(o=>o.name==='hand')[1]
 const tAL=testerA.body.getObjectByName('hand')
 const tBR=testerB.body.children.filter(o=>o.name==='hand')[1]
 let anchors=[]

 function pose(t,i){
  air.drive(t);tank.drive(t);path(camera,t,i);anchors=[]
  const ck=gCheck(t),vl=gValve(t),sh=gShock(t),md=gModern(t),rp=gRip(t)
  magnifier.visible=false

  // --- LEAD ENGINEER `chief` (ultra-active Bp.jpg-grade choreography!) ---
  if(t<16.8){
   // Zone 1 opening: brisk stride -> deep skyward point -> splash hop -> playful double-wave laugh!
   const stride=ease(0.0,1.65,t)
   const cx=2.85-0.88*stride,cz=2.45-0.06*stride
   const walking=t<1.65?.78:0
   const splashHop=bump(t,3.55,.42)*.26
   const laughBeat=t>6.35&&t<7.85
   const wave=ease(0.4,1.2,t)*(1-ease(5.4,6.2,t))
   chief(t,cx,cz,laughBeat?'laugh':t>3.5&&t<4.3?'shock':'smirk',{
    run:walking,jump:splashHop,
    yaw:-0.38+0.28*ease(5.6,6.4,t),
    turn:-0.26*ease(0,2.2,t)+0.26*ease(5.2,6.4,t)+0.16*Math.sin(t*5)*wave,
    nod:-0.36*(1-ease(4.8,6.2,t))+0.14*Math.sin(t*12)*(laughBeat?1:0),
    lean:0.12*Math.sin(t*4)*(laughBeat?1:.35),
    look:-0.42*(1-ease(5.2,6.2,t)),
    lookY:-0.68*(1-ease(4.8,6.2,t)),
    R:[0.62+0.34*wave,1.88+0.78*wave+0.12*Math.sin(t*10)*wave,0.40,'point'],
    L:laughBeat?[-0.68,2.35+0.25*Math.sin(t*14),0.32]:undefined
   })
   chiefSteam(t,0)
  }else if(t<23.1){
   // Zone 3: Factory bench — energetic step in, deep B438 inspection bend & baffled reaction!
   const gPt=world(air.factoryGauge,0,0.04,0.06)
   const actW=ease(18.7,19.4,t)*(1-ease(22.3,22.9,t))
   const x=-7.42,z=0.04
   const rTarget=V(x+0.45,1.72,z+0.32).lerp(gPt,actW)
   const bend=ease(18.5,19.5,t)*(1-ease(20.9,21.6,t))
   chief(t,x,z,t<19.8?'doubt':t<20.8?'shock':'grin',{
    yaw:0.22,
    turn:0.24*ck.head+0.12*Math.sin(t*4),
    nod:0.28*bend-0.14*(1-bend)*ck.head,
    pitch:0.34*bend,
    lean:-0.18*ck.body-0.12*bend,
    look:0.38*ck.eyes,lookY:0.26*bend,
    R:reach(rTarget,V(x+0.68,2.05,z+0.55),actW),
    L:[-0.56-0.22*Math.sin(t*6)*ck.hand,1.75+0.55*ck.hand,0.34]
   })
   chiefSteam(t,0)
   if(actW===1)anchors.push([chiefR,gPt,'factory gauge'])
  }else if(t<40.4){
   // Zone 1 RUPTURE! Deep lean-in -> explosive jump back, PURPLE flush, STEAM puffs, & FLYING CAP!
   const railPt=world(tank.rail,-0.32,1.32,0.0)
   const holdW=ease(36.9,37.45,t)*(1-ease(39.9,40.35,t))
   const x=1.68,z=1.58
   const rTarget=V(x+0.46,1.65,z+0.28).lerp(railPt,holdW)
   const inspect=ease(35.3,37.3,t)*(1-ease(37.82,38.0,t))
   const blow=t>37.85
   const flyT=Math.max(0,t-37.88)
   const hatOff=blow&&t<40.2?[flyT*0.78,0.22+Math.max(0,2.3*flyT-1.5*flyT*flyT),-0.08,-flyT*1.8]:[0,0,0,0]
   const face=t<37.86?'doubt':t<39.15?'shock':'panic'
   const purple=blow?ease(37.88,38.12,t):0
   chief(t,x,z,face,{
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
    R:reach(rTarget,V(x+0.32,1.95,z+0.46),holdW),
    L:[-0.58-0.38*sh.hand,1.65+1.05*sh.hand,0.34]
   })
   chiefSteam(t,purple*(1-ease(39.8,40.3,t)))
   if(holdW===1)anchors.push([chiefR,railPt,'safety rail'])
  }else if(t<59.5){
   // Zone 1 forensic seabed wreckage — deep bend inspecting with brass magnifying glass & emphatic point!
   const walk=t>40.5&&t<42.2?.65:0
   const bend=ease(42.2,43.4,t)*(1-ease(45.8,46.6,t))
   const pointBack=ease(46.2,47.0,t)
   chief(t,1.68,1.92,t<44.0?'doubt':t<46.5?'shock':'talk',{
    run:walk,
    yaw:0.38-0.78*pointBack,
    turn:0.28*bend-0.35*pointBack,
    pitch:0.38*bend,
    nod:0.28*bend-0.12*pointBack,
    lean:-0.20*bend+0.12*Math.sin(t*8)*pointBack,
    look:0.35-0.75*pointBack,lookY:0.34*bend,
    L:[-0.54,1.82+0.55*pointBack,0.42,'point'],
    R:[0.48+0.12*Math.sin(t*5)*bend,1.82+0.25*bend,0.52]
   })
   chiefSteam(t,0)
   magnifier.visible=t>41.8&&t<48.8
   if(magnifier.visible){
    magnifier.position.copy(world(chiefR,0,0.08,0.02))
    magnifier.rotation.set(0.35,-0.25,0.22)
   }
  }else{
   // Zone 5 finale: proud stride beside gleaming oval fuselage -> caliper sweep -> joyful arms-wide laugh!
   const calPt=world(air.ovalWindow,0,0.32,0.04)
   const calW=ease(61.5,62.4,t)*(1-ease(67.2,68.0,t))
   const finaleOpen=ease(67.6,68.4,t)
   const x=6.78,z=-3.65
   const rTarget=V(x+0.48,1.92,z+0.34).lerp(calPt,calW)
   chief(t,x,z,t<63.2?'smirk':t<67.8?'grin':'laugh',{
    run:t<61.4?.52:0,
    yaw:-0.06,turn:0.12*md.head-.04+0.12*Math.sin(t*5)*finaleOpen,
    nod:-0.06*md.head+0.08*Math.sin(t*12)*finaleOpen,
    lean:0.08*Math.sin(t*4)*finaleOpen,
    look:0.18*md.eyes,lookY:-0.06,
    R:finaleOpen>.2?[0.68,2.35+0.18*Math.sin(t*10)*finaleOpen,0.34]:reach(rTarget,V(x+0.55,2.25,z+0.35),calW),
    L:finaleOpen>.2?[-0.68,2.35+0.18*Math.cos(t*10)*finaleOpen,0.34]:undefined
   })
   chiefSteam(t,0)
   if(calW===1)anchors.push([chiefR,calPt,'oval caliper'])
  }

  // --- MECHANIC `tech` (actively cranks red pump valveWheel with torso bounce & darting eyes!) ---
  const showTech=t>22.2&&t<43.5
  tech.root.visible=showTech
  if(showTech){
   const wPt=world(tank.valveWheel,0,0.26,0.0)
   const turnW=ease(23.2,23.8,t)*(1-ease(27.7,28.4,t))
   const pumping=t>23.2&&t<28.2?Math.sin((t-23.2)*6.5):0
   const proud=t>29.2&&t<35.2
   const shockNow=t>37.85
   const tx=-3.05,tz=1.92
   const rTarget=V(tx+0.44,1.62,tz+0.28).lerp(wPt,turnW)
   tech(t,tx,tz,shockNow?'shock':proud?'laugh':t<25.2?'smirk':'talk',{
    yaw:0.52,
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

  // --- EVERYDAY ANALOGY TESTERS (`testerA` pumps balloon -> runs -> Tug-of-war -> STEAM + FLYING CAP!) ---
  const showTesters=t>48.6&&t<60.1
  testerA.root.visible=showTesters
  testerB.root.visible=showTesters
  if(showTesters){
   // 48.6–52.2: testerA vigorously pumps the brass air pump inflating the giant red balloon!
   const isPumping=t<52.25
   const runOver=ease(52.15,52.88,t)
   const ax=6.38+(7.48-6.38)*runOver,az=0.05
   const pullW=ease(52.85,53.3,t)*(1-ease(58.7,59.2,t))
   const pumpCycle=isPumping?(Math.sin((t-49.0)*5.2)*.5+.5):0
   const sqPt=world(air.clampSq,0,0.34,0)
   const ovPt=world(air.clampOval,0,0.34,0)
   const pumpPt=world(air.pumpPlunger,0,0.05,0)
   const bx=10.58,bz=0.05
   const strain=ease(53.4,57.4,t)
   const tore=t>57.45
   const aFly=Math.max(0,t-57.48)
   const aHat=tore?[-aFly*0.68,0.20+Math.max(0,2.1*aFly-1.5*aFly*aFly),-0.06,aFly*1.9]:[0,0,0,0]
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
     run:t>52.15&&t<52.88?.78:0,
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

  // Distant airfield crew walking across tarmac behind tank (hidden during Bay 5 finale)
  crewA.root.visible=t<14.0
  crewA(t,-6.5+t*.18,-5.8,'smirk',{yaw:1.35,run:.52,scale:.88})

  camera.focus=t>9.5&&t<16.8?17.5:Math.max(.5,(camera.position.z+1.2)/Math.max(.35,-camera.getWorldDirection(V()).z))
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
