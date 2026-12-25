import {T,V,group,box,ball,cyl,ring,ease,pi} from './king/studio.js'
import {person} from './studio/actors.js'
import {satin,finishLighting} from './studio/surfaces.js'
import {cameraPath,gesture} from './studio/direction.js'
import {actorProbes,solid,checkClearance} from './studio/clearance.js'
import {maps} from './textures.js'
import {buildTankAndComet} from './comet.js'
import {buildAirfield} from './airfield.js'
import {duration,captions} from './timing.js'

export * from './timing.js'
export {preload} from './textures.js'

// Story-specific visual plan audited by studio/visual.js & Review frames.
export const visualPlan={
 locations:[
  {name:'Tanki air RAE',at:2.2,detail:'Tanki baja ber-rivet, kaca inspeksi, crane gantry, pipa & apron beton'},
  {name:'Penerbangan Comet',at:11.0,detail:'Dua pesawat jet Comet di atas awan dan atap hanggar Farnborough'},
  {name:'Meja uji pabrik',at:20.2,detail:'Blueprint uji statis 16.000 siklus, cincin fuselage & pengukur kuningan'},
  {name:'Meja analogi bengkel',at:54.5,detail:'Balon merah & dua lembaran kanvas tegangan persegi vs oval di meja kayu'},
  {name:'Hanggar jendela oval',at:63.5,detail:'Badan pesawat aluminium modern dengan deretan jendela oval & rangka penyangga'}
 ],
 actions:[
  {from:18.9,to:22.2,actor:'chief',prop:'factoryGauge',contact:'factory gauge',event:'Engineer checks 16,000-cycle factory gauge and nods confidently'},
  {from:23.6,to:27.8,actor:'tech',prop:'valveWheel',contact:'valve wheel',event:'Mechanic turns red pump valve wheel to cycle tank water pressure'},
  {from:37.3,to:39.8,actor:'chief',prop:'tearPanel',contact:'safety rail',event:'Engineer watches Comet fuselage rip open and recoils holding rail'}
 ],
 analogy:{
  from:53.2,to:58.6,
  objects:['sheetSquare','sheetOval'],
  actors:['testerA','testerB'],
  contacts:['clamp sq','clamp oval'],
  activity:'Two workshop testers pull square-cutout and oval-cutout canvas frames by the exact same distance',
  fixed:'Clamp pull distance',
  changed:'Cutout corner radius (90° square vs smooth oval)',
  outcome:'Square cutout concentrates stress and tears while oval cutout glides intact',
  returnAt:63.0,returnTo:'ovalWindow',
  consequence:'Engineers round every airplane window corner into an oval'
 }
}

export const staticSun=true,agoraAssets=true
export const reviewTimes=[
 0.4, 2.2, 4.4, 6.9, 9.5, 11.4, 14.5, 17.2,
 19.6, 21.8, 24.5, 27.2, 30.2, 33.8, 36.8,
 37.95, 38.6, 39.6, 41.6, 44.8, 47.4,
 50.4, 53.5, 55.8, 57.9, 58.6,
 61.5, 63.5, 66.2, 68.8
]

// Single-take continuous camera path across the unified 1954 Farnborough airfield.
// Each key: [time, targetX, targetY, targetZ, radius, azimuth, relHeight, roll]
const k=[],beats=[]
function K(t,x,y,z,r,a=0,h=0,l=0){k.push([t,x,y,z,r,a,h,l])}
function B(line,action,reaction,camera){beats.push({at:k.at(-1)[0],line,action,reaction,camera})}

K(0.0, 0.55, 2.35, -0.5, 11.4, -0.06, 0.85)
B('In 1954, British engineers sank a jet','Gantry crane lowers Comet fuselage into water tank','Chief looks up and directs hoist','Wide establishing view of RAE tank')
K(2.2, 0.45, 2.15, -0.7, 10.6, -0.03, 0.55)
K(5.2, 0.35, 1.92, -0.8, 9.6, 0.01, 0.40)
K(7.8, 0.25, 2.05, -0.8, 9.4, 0.04, 0.42)
B('They were not throwing it away','Comet settles beneath glass wall','Chief smiles reassuringly','Smooth hold before tilting to sky')
K(8.1, -0.2, 2.25, -1.2, 8.2, 0.06, 0.48)
K(10.6, -1.6, 9.2, -16.2, 9.2, 0.08, 0.2)
B('World first commercial jetliner','Two Comets cruise above clouds','Airframe banks smoothly','Tilt up from tank into airfield sky')
K(13.2, -2.0, 10.6, -17.2, 8.4, 0.03, 0.15)
K(14.55, -2.1, 10.8, -17.5, 7.4, 0.0, 0.10)
B('Two broke apart mid-flight','Square cutout tears with vapor plume','Fragment separates upward','Hold breakup in sky frame')
K(16.4, -2.6, 8.8, -15.5, 9.4, -0.08, 0.55)
K(18.6, -7.5, 2.15, 1.25, 6.2, 0.06, 0.38)
B('Factory tests showed 16,000 cycles','Chief taps brass proof gauge and blueprint','Confident nod','Swoop down to factory bench')
K(20.4, -7.45, 2.18, 1.25, 5.4, 0.04, 0.34)
K(22.6, -7.35, 2.15, 1.25, 5.7, 0.08, 0.35)
K(23.3, -2.65, 2.05, 1.55, 5.9, 0.06, 0.40)
B('Pumped water in and out','Tech turns red valve wheel','Watches pressure needle','Slide from factory bench to tank pump')
K(25.6, -2.6, 2.02, 1.55, 5.3, 0.04, 0.36)
K(28.4, -2.3, 2.05, 1.40, 5.9, 0.02, 0.38)
K(30.4, -0.4, 1.98, -0.5, 7.2, -0.04, 0.32)
B('Hundreds passed, metal spotless','Counter climbs past 400','Water bubbles calmly','Pan onto submerged fuselage')
K(34.2, -0.2, 2.02, -0.6, 6.9, 0.02, 0.28)
K(36.9, 0.85, 2.12, -0.3, 7.6, 0.04, 0.30)
K(37.4, 1.15, 2.18, 0.35, 7.4, 0.05, 0.34)
B('Aluminum wall ripped wide open','Square cutout flaps burst open','Chief recoils gripping safety rail','Hold rupture and shocked reaction together')
K(38.5, 1.15, 2.22, 0.45, 7.2, 0.03, 0.34)
K(40.1, 1.12, 2.15, 0.35, 7.5, 0.04, 0.36)
K(42.8, 1.15, 2.02, -0.2, 7.6, 0.06, 0.38)
B('Once drained, culprit obvious','Water drops revealing jagged hole','Chief leans in surprised','Track drain down to torn panel')
K(45.2, 2.05, 1.92, 0.65, 7.8, 0.09, 0.52)
B('Tank tear and seabed wreckage','Shows matching square corner tear on table','Chief compares both holes','Pan from tank tear to seabed table')
K(48.6, 2.65, 1.88, 1.15, 7.6, 0.08, 0.52)
K(49.2, 6.75, 1.72, 1.25, 4.9, 0.04, 0.32)
B('Cabin air inflates like balloon','Red latex balloon inflates beside pump','Rhythmic expansion visual','Glide across apron to analogy bench')
K(52.2, 6.85, 1.75, 1.25, 5.1, 0.02, 0.34)
K(53.0, 9.02, 2.02, 0.85, 8.6, 0.0, 0.42)
B('Tension flows around every opening','Both testers pull square vs oval clamps','Square corners glow red then rip','Centered comparison frame')
K(55.9, 9.02, 2.02, 0.85, 8.4, 0.0, 0.38)
K(58.8, 9.02, 2.04, 0.85, 8.6, 0.0, 0.40)
K(60.4, 7.35, 2.18, -4.45, 7.2, 0.02, 0.34)
B('Airplane windows are never square','Sweep back to sunlit hangar bay','Modern oval fuselage gleans','Continuous return into Bay 5')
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

// Custom 1954 British RAE engineer & mechanic headwear on Rickclips cartoon silhouette
function rAeHeadwear(actor,capColor,goggles=false){
 const h=actor.hat;h.clear()
 const cap=satin(capColor,{roughness:.68,clearcoat:.08})
 ball(h,cap,0,.46,0,.53,.19,.47)
 ball(h,satin(0x1f2228),0,.41,.24,.51,.045,.34)
 if(goggles){
  const brass=new T.MeshStandardMaterial({color:0xd8a846,metalness:.82,roughness:.28})
  const lens=new T.MeshStandardMaterial({color:0x608ea8,roughness:.15,metalness:.6})
  for(const sx of [-1,1]){
   cyl(h,brass,sx*.16,.48,.43,.095,.055,.095,18).rotation.x=pi/2
   cyl(h,lens,sx*.16,.48,.455,.072,.02,.072,16).rotation.x=pi/2
  }
 }
}

const world=(node,x=0,y=0,z=0)=>node.localToWorld(V(x,y,z))
const reach=(v,guide,w=1)=>({body})=>[...body.worldToLocal(v.clone()).toArray(),'grip',0,0,0,body.worldToLocal(guide.clone()),w]

export function build(wide=false){
 const room=new T.Scene(),cast=new T.Scene()
 const camera=new T.PerspectiveCamera(52,wide?16/9:9/16,.025,160)

 // Ambient + directional studio/sunlight matching Comet V3
 const hemiR=new T.HemisphereLight(0xb8d4ff,0x786c5c,.62);room.add(hemiR)
 const sunR=new T.DirectionalLight(0xffefd6,3.2);sunR.name='Sunlight';sunR.position.set(-10,16,12);sunR.castShadow=true;room.add(sunR)
 const rimR=new T.DirectionalLight(0xffd7a8,.4);rimR.name='Warm rim';rimR.position.set(12,8,-10);room.add(rimR)
 const coolR=new T.DirectionalLight(0xaad0ff,.35);coolR.name='Cool bounce';coolR.position.set(8,5,12);room.add(coolR)

 const hemiC=new T.HemisphereLight(0xc2dcff,0x8a7868,.88);cast.add(hemiC)
 const sunC=new T.DirectionalLight(0xffeed4,2.5);sunC.name='Sunlight';sunC.position.set(-10,16,12);sunC.castShadow=true;cast.add(sunC)
 const rimC=new T.DirectionalLight(0xffe0b8,1.2);rimC.name='Warm rim';rimC.position.set(10,6,-8);cast.add(rimC)
 const coolC=new T.DirectionalLight(0xb2d8ff,.45);coolC.name='Cool bounce';coolC.position.set(8,5,10);cast.add(coolC)

 const air=buildAirfield(room,cast)
 const tank=buildTankAndComet(room,cast)

 finishLighting(room,cast,true)
 if(maps.sky){
  room.background=maps.sky;room.backgroundRotation.y=1.1
  room.environment=maps.hdr;room.environmentRotation.y=1.1
 }
 room.fog=new T.FogExp2(0xdce8f4,.012)
 for(const sc of [room,cast]){
  const sun=sc.getObjectByName('Sunlight')
  Object.assign(sun.shadow.camera,{left:-18,right:18,top:14,bottom:-14,near:1,far:48})
  sun.shadow.camera.updateProjectionMatrix()
 }

 // Rickclips cartoon cast with 1954 aerospace costumes (exact style from plugin!)
 const chief=person(cast,'foreman',1,{color:0x264462,robe:false})
 rAeHeadwear(chief,0x243447,true)
 const tech=person(cast,'worker',2,{color:0x2e6b5e,robe:false})
 rAeHeadwear(tech,0xd9a828,true)
 const testerA=person(cast,'worker',3,{color:0xb8522a,robe:false})
 rAeHeadwear(testerA,0x8c3c1e,false)
 const testerB=person(cast,'worker',4,{color:0x25658a,robe:false})
 rAeHeadwear(testerB,0x1d4d6b,false)
 // Subtle background airfield crew for lived-in scale
 const crewA=person(cast,'worker',6,{color:0x4b5b6b,robe:false})
 rAeHeadwear(crewA,0x3a4856,false)

 const probes=[
  actorProbes('chief',chief),
  actorProbes('tech',tech),
  actorProbes('testerA',testerA),
  actorProbes('testerB',testerB)
 ]
 const solids=air.obstacles.map(o=>solid(o.name,o.node,o.size,o.offset))
 const path=cameraPath(shots,wide)

 // Smooth acting gestures led by eyes -> head -> body -> hands
 const gCheck=gesture(19.2,{hold:34})
 const gValve=gesture(23.8,{hold:52})
 const gShock=gesture(37.88,{hold:42})
 const gModern=gesture(62.2,{hold:45})

 const chiefR=chief.body.children.filter(o=>o.name==='hand')[1]
 const techR=tech.body.children.filter(o=>o.name==='hand')[1]
 const tAL=testerA.body.getObjectByName('hand')
 const tBR=testerB.body.children.filter(o=>o.name==='hand')[1]
 let anchors=[]

 function pose(t,i){
  air.drive(t);tank.drive(t);path(camera,t,i);anchors=[]
  const ck=gCheck(t),vl=gValve(t),sh=gShock(t),md=gModern(t)

  // --- LEAD ENGINEER `chief` ---
  if(t<16.8){
   // Zone 1 opening: directing Comet lowering into giant water tank
   const wave=ease(0.5,1.2,t)*(1-ease(4.5,5.5,t))
   chief(t,1.98,2.42,t<6.2?'smirk':'grin',{
    yaw:-0.35,turn:-0.25*ease(0,2.5,t)+0.25*ease(5.5,7.0,t),
    nod:-0.28*ease(0.2,1.8,t)+0.28*ease(5.0,6.5,t),
    look:-0.3,lookY:-0.55*(1-ease(4.8,6.5,t)),
    R:[0.58+0.25*wave,1.85+0.45*wave,0.38]
   })
  }else if(t<23.1){
   // Zone 3: Factory proof bench (checks 16,000-cycle dial!)
   const gPt=world(air.factoryGauge,0,0.04,0.06)
   const actW=ease(18.7,19.4,t)*(1-ease(22.3,22.9,t))
   const x=-7.42,z=0.04
   const rTarget=V(x+0.45,1.72,z+0.32).lerp(gPt,actW)
   chief(t,x,z,t<20.2?'doubt':'grin',{
    yaw:0.22,turn:0.18*ck.head,nod:0.14*ck.head-.06,lean:-0.12*ck.body,
    look:0.25*ck.eyes,lookY:0.18,
    R:reach(rTarget,V(x+0.68,2.05,z+0.55),actW)
   })
   if(actW===1)anchors.push([chiefR,gPt,'factory gauge'])
  }else if(t<40.4){
   // Zone 1 rupture! Braces hand on safety stanchion rail and recoils when wall rips open
   const railPt=world(tank.rail,-0.32,1.32,0.0)
   const holdW=ease(36.9,37.45,t)*(1-ease(39.9,40.35,t))
   const x=1.68,z=1.58
   const rTarget=V(x+0.46,1.65,z+0.28).lerp(railPt,holdW)
   const face=t<37.86?'doubt':t<39.2?'shock':'panic'
   chief(t,x,z,face,{
    yaw:-0.28,turn:-0.22*sh.head+.12,nod:-0.14*sh.head+.18,
    lean:0.22*sh.body-.08,look:-0.35*sh.eyes,lookY:-0.15,
    hop:1.2*sh.hat,flush:0.55*sh.body,
    R:reach(rTarget,V(x+0.25,1.95,z+0.4),holdW),
    L:[-0.58-0.25*sh.hand,1.65+0.78*sh.hand,0.34]
   })
   if(holdW===1)anchors.push([chiefR,railPt,'safety rail'])
  }else if(t<59.5){
   // Zone 1 forensic seabed wreckage inspection (cleanly beside wreckTable)
   chief(t,1.68,1.92,t<44.0?'doubt':'shock',{
    yaw:0.35,turn:0.25*ease(43.2,45.2,t)-0.15,nod:0.22,
    lean:-0.10,look:0.25,lookY:0.32,
    L:[-0.48,1.72,0.38,'point']
   })
  }else{
   // Zone 5 finale: inspecting redesigned modern oval window (full smiling face visible!)
   const calPt=world(air.ovalWindow,0,0.32,0.04)
   const calW=ease(61.5,62.4,t)*(1-ease(68.2,69.2,t))
   const x=6.78,z=-3.65
   const rTarget=V(x+0.45,1.88,z+0.32).lerp(calPt,calW)
   chief(t,x,z,t<63.5?'smirk':'grin',{
    yaw:-0.06,turn:0.08*md.head-.04,nod:-0.06*md.head,
    look:0.15*md.eyes,lookY:-0.06,
    R:reach(rTarget,V(x+0.55,2.25,z+0.35),calW)
   })
   if(calW===1)anchors.push([chiefR,calPt,'oval caliper'])
  }

  // --- MECHANIC `tech` (operates red pump valveWheel!) ---
  const showTech=t>22.2&&t<43.5
  tech.root.visible=showTech
  if(showTech){
   const wPt=world(tank.valveWheel,0,0.26,0.0)
   const turnW=ease(23.2,23.8,t)*(1-ease(27.7,28.4,t))
   const tx=-3.05,tz=1.92
   const rTarget=V(tx+0.44,1.62,tz+0.28).lerp(wPt,turnW)
   tech(t,tx,tz,t<25.2?'smirk':t<37.85?'talk':'shock',{
    yaw:0.52,turn:0.24*vl.head-.1,nod:0.12*vl.head,
    lean:-0.14*vl.body,look:0.35*vl.eyes,lookY:0.12,
    R:reach(rTarget,V(tx+0.52,1.98,tz+0.5),turnW)
   })
   if(turnW===1)anchors.push([techR,wPt,'valve wheel'])
  }

  // --- EVERYDAY ANALOGY TESTERS (`testerA` square vs `testerB` oval!) ---
  const showTesters=t>50.5&&t<60.1
  testerA.root.visible=showTesters
  testerB.root.visible=showTesters
  if(showTesters){
   const pullW=ease(52.8,53.3,t)*(1-ease(58.7,59.2,t))
   const sqPt=world(air.clampSq,0,0.34,0)
   const ovPt=world(air.clampOval,0,0.34,0)
   const ax=7.48,az=0.05
   const bx=10.58,bz=0.05
   const lA=V(ax-0.42,1.72,az+0.3).lerp(sqPt,pullW)
   const rB=V(bx+0.42,1.72,bz+0.3).lerp(ovPt,pullW)
   const tore=t>57.45
   testerA(t,ax,az,tore?'shock':t>55.2?'panic':'doubt',{
    yaw:0.16,turn:0.18*pullW+(tore?-.22:0),nod:tore?-0.16:0.12*pullW,
    lean:tore?0.18:-0.14*pullW,look:0.2,lookY:0.15,
    hop:tore?0.12:0,flush:tore?0.45:0,
    L:reach(lA,V(ax-0.38,2.15,az+0.45),pullW)
   })
   testerB(t,bx,bz,t>57.45?'grin':'smirk',{
    yaw:-0.16,turn:-0.16*pullW,nod:0.08*pullW,
    lean:-0.10*pullW,look:-0.2,lookY:0.15,
    R:reach(rB,V(bx+0.38,2.15,bz+0.45),pullW)
   })
   if(pullW===1){
    anchors.push([tAL,sqPt,'clamp sq'])
    anchors.push([tBR,ovPt,'clamp oval'])
   }
  }

  // Distant airfield crew walking across tarmac behind tank (hidden when Zone 5 bay is active)
  crewA.root.visible=t<14.0
  crewA(t,-6.5+t*.18,-5.8,'smirk',{yaw:1.35,run:.48,scale:.88})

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
