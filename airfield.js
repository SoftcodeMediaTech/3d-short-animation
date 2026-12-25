import {T,V,group,box,ball,cyl,rod,ring,mesh,pi,tau,ease,random} from './king/studio.js'
import {pbrMat,aluminumSkin,corrugatedSteel,hazardStripe,blueprintSheet,gaugeDial,createStressSheet,apronTexture} from './textures.js'
import {relief} from './studio/environment.js'

const darkSteel=new T.MeshStandardMaterial({color:0x2b343d,...relief('steel',2,2),roughness:.48,metalness:.72})
const brassMat=new T.MeshStandardMaterial({color:0xd8a846,roughness:.28,metalness:.82})
const redMat=new T.MeshStandardMaterial({color:0xc92b28,roughness:.36,metalness:.2})
const glassDark=new T.MeshStandardMaterial({color:0x162b3d,roughness:.12,metalness:.65})

// Builds the unified 1954 Farnborough Airfield complex containing:
//  - Concrete apron, grass airfield verges, rolling hills, perimeter fence & trees
//  - Main 1954 RAE Structural Test Hangar with arched steel trusses & multi-pane windows
//  - Zone 2: High-altitude Comet 1 flight sky with clouds & mid-air breakup
//  - Zone 3: Factory static proof test bench (x=-7.4, z=1.2)
//  - Forensic seabed wreckage table (x=2.9, z=1.55)
//  - Zone 4: Outdoor everyday analogy workbench (x=8.4, z=1.3) — balloon + square/oval sheets
//  - Zone 5: Redesigned modern oval-window fuselage bay (x=4.8, z=-4.8)
export function buildAirfield(room,cast){
 const rng=random(1954)
 const concrete=new T.MeshStandardMaterial({map:apronTexture(),...relief('stone',6,5),roughness:.88})
 const asphalt=pbrMat('asphalt_02',0xc6c8c6,12,8,{reliefType:'stone',bump:.025,roughness:.9})
 const grass=pbrMat('leafy_grass',0x96a874,16,12,{bump:.04,roughness:.92})
 const plaster=pbrMat('plastered_wall_02',0xd8d3c8,4,2,{reliefType:'stone',bump:.02,roughness:.84})
 const wood=pbrMat('wood_table_worn',0xb88f64,2,1,{reliefType:'oak',bump:.018,roughness:.74})
 const rusty=pbrMat('rusty_metal',0xc4a892,2,2,{reliefType:'steel',bump:.03,roughness:.68,metalness:.48})
 const hangarWall=corrugatedSteel('#697780')
 const roofSteel=corrugatedSteel('#4b565e')

 // --- AIRFIELD GROUND & HORIZON ---
 box(room,concrete,0,-.12,0,34,.24,24)
 // Taxiway safety yellow stripes on apron
 const yellowLine=new T.MeshStandardMaterial({color:0xd8a82e,roughness:.78})
 box(room,yellowLine,0,.005,4.2,30,.01,.16)
 box(room,yellowLine,0,.005,5.8,30,.01,.08)
 // Distant runway tarmac strip & English grass field
 box(room,asphalt,0,-.14,-18,86,.24,18)
 box(room,grass,0,-.18,-4,110,.26,90)
 // Subtle rolling English hills in distance
 for(let i=-3;i<=3;i++){
  const hill=ball(room,grass,i*18,-1.5,-44-Math.abs(i)*3,18,4.2+rng()*2.6,12)
  hill.scale.y=.28+rng()*.09
 }
 // Airfield hedgerow trees (varied organic foliage clusters)
 const trunkMat=new T.MeshStandardMaterial({color:0x4c3a2a,roughness:.92})
 const leafColors=[0x4c6e35,0x5f8241,0x3c5928,0x709148]
 for(const [tx,tz,sc] of [[-14.5,-6.5,1.1],[-16.5,-2.0,.95],[14.8,-6.2,1.15],[16.2,-1.5,.9],[-11,-14,1.3],[12,-14.5,1.25]]){
  const tr=group(room,tx,0,tz);tr.scale.setScalar(sc)
  cyl(tr,trunkMat,0,1.4,0,.22,2.8,.32,10)
  for(let k=0;k<7;k++){
   ball(tr,leafColors[k%4],(rng()-.5)*1.5,2.7+rng()*1.3,(rng()-.5)*1.4,.95+rng()*.45,.75+rng()*.35,.9+rng()*.4)
  }
 }
 // Windsock mast (far left background)
 const mast=group(room,-12.5,0,2.5)
 cyl(mast,darkSteel,0,3.2,0,.06,6.4,.08,10)
 const sock=group(mast,0,6.2,0)
 for(let s=0;s<4;s++)cyl(sock,s%2?0xffffff:0xd63626,.25+s*.36,0,0,.18-s*.025,.36,.15-s*.025,14).rotation.z=pi/2

 // --- 1954 RAE STRUCTURAL TEST HANGAR (BEHIND TANK & OVER BAY 5) ---
 const hangar=group(room,0,0,-8.6)
 // Concrete lower dado wall + corrugated steel upper facade
 box(hangar,plaster,-8.5,1.6,0,15,3.2,.45)
 box(hangar,hangarWall,-8.5,5.3,0,15,4.2,.38)
 // Right wall flanking the wide open oval-window bay (x ∈ [5.0, 11.2])
 box(hangar,plaster,2.4,1.6,0,4.8,3.2,.45)
 box(hangar,hangarWall,2.4,5.3,0,4.8,4.2,.38)
 box(hangar,plaster,13.8,1.6,0,5.2,3.2,.45)
 box(hangar,hangarWall,13.8,5.3,0,5.2,4.2,.38)
 // Lintels & back interior bay wall behind modern oval fuselage
 box(hangar,hangarWall,8.1,6.2,0,6.6,2.4,.42)
 box(hangar,plaster,8.1,3.6,-5.8,8.8,7.2,.35)
 box(hangar,roofSteel,8.1,7.25,-2.9,8.8,.25,6.2)
 // Hangar side walls & arched roof truss silhouette
 for(const sx of [-16,16])box(hangar,hangarWall,sx,3.6,-3.2,.4,7.2,6.8)
 box(hangar,roofSteel,0,7.6,0,32.8,.35,7.6)
 // Tall multi-pane industrial factory windows across hangar facade
 const winPane=new T.MeshStandardMaterial({color:0x4a6980,emissive:0xffdfa6,emissiveIntensity:.12,roughness:.2,metalness:.55})
 for(const wx of [-12.5,-9.0,-5.5,-2.0,10.8,13.8]){
  box(hangar,winPane,wx,4.8,.22,2.2,2.1,.06)
  for(const dx of [-.73,0,.73])box(hangar,darkSteel,wx+dx,4.8,.26,.07,2.18,.08)
  for(const dy of [-.7,0,.7])box(hangar,darkSteel,wx,4.8+dy,.26,2.28,.07,.08)
 }
 // RAE Farnborough painted sign board over main bay (fits cleanly in frame!)
 const signTex=document.createElement('canvas');signTex.width=512;signTex.height=96
 const sg=signTex.getContext('2d')
 sg.fillStyle='#1f3348';sg.fillRect(0,0,512,96)
 sg.strokeStyle='#d4a63a';sg.lineWidth=6;sg.strokeRect(5,5,502,86)
 sg.fillStyle='#f4f0e2';sg.font='bold 27px "DejaVu Sans",sans-serif';sg.textAlign='center'
 sg.fillText('R.A.E. FARNBOROUGH · 1954',256,57)
 const signMat=new T.MeshStandardMaterial({map:new T.CanvasTexture(signTex),roughness:.55})
 signMat.map.colorSpace=T.SRGBColorSpace
 box(hangar,signMat,8.0,5.65,.28,5.2,.92,.08)
 // Sliding steel hangar doors parked open flanking Bay 5
 for(const dx of [4.65,11.55])box(hangar,corrugatedSteel('#4f5c66'),dx,2.55,.28,1.0,5.1,.16)

 // --- ZONE 2: HIGH-ALTITUDE COMET 1 FLIGHT SKY (visible above hangar) ---
 const skyZone=group(cast,-2.2,10.8,-17.5)
 // Soft airy layered high-altitude clouds floating behind flying Comets
 const cloudMat=new T.MeshStandardMaterial({color:0xf2f7fc,emissive:0xd4e6f8,emissiveIntensity:.22,roughness:.98,metalness:0,transparent:true,opacity:.72})
 for(let c=0;c<12;c++){
  const cl=group(skyZone,(rng()-.5)*26,(rng()-.5)*3.2-1.8,-4-rng()*6)
  for(let p=0;p<5;p++)ball(cl,cloudMat,(p-2)*1.05,rng()*.28,0,1.35+rng()*.65,.28+rng()*.18,.7)
 }
 function makeFlyingComet(scale=1){
  const jet=group(skyZone);jet.scale.setScalar(scale)
  const alu=aluminumSkin(true,false)
  const prof=[[0.01,-2.2],[0.18,-2.05],[0.42,-1.65],[0.52,-1.1],[0.52,1.1],[0.44,1.68],[0.18,2.1],[0.01,2.2]]
  const g=new T.LatheGeometry(prof.map(([r,y])=>new T.Vector2(r,y)),28)
  g.rotateZ(-pi/2)
  mesh(jet,g,alu)
  for(const sz of [-1,1]){
   const w=box(jet,aluminumSkin(false,false),.15,-.1,sz*1.7,1.2,.08,2.6,.02)
   w.rotation.y=-sz*.32
   const tp=box(jet,aluminumSkin(false,false),1.85,.12,sz*.72,.55,.06,1.1,.02)
   tp.rotation.y=-sz*.25
  }
  box(jet,aluminumSkin(false,false),1.82,.58,0,.62,.92,.07,.02).rotation.z=.22
  // Square windows along side of flying Comet
  for(let i=0;i<5;i++)box(jet,glassDark,-.85+i*.42,.08,.50,.18,.18,.04)
  return jet
 }
 const jetA=makeFlyingComet(1.08),jetB=makeFlyingComet(.86)
 jetB.position.set(4.5,1.2,-3.8)
 // Detaching roof/window fragment & pressurized mist plume for 14.45s breakup!
 const breakupShard=box(jetA,aluminumSkin(false,false),.18,.48,.22,.46,.32,.04)
 const breakupPlume=group(jetA,.15,.42,.28)
 const pMat=new T.MeshStandardMaterial({color:0xe8f6ff,transparent:true,opacity:.44,roughness:.95})
 for(let i=0;i<14;i++)ball(breakupPlume,pMat,(rng()-.5)*.95,rng()*.85,.15+rng()*.55,.11+rng()*.12,.09+rng()*.09,.12)
 breakupPlume.visible=false

 // --- ZONE 3: FACTORY STATIC TEST BENCH (x=-7.4, z=1.2) ---
 const factoryBench=group(cast,-7.4,0,1.2)
 factoryBench.name='factoryBench'
 // Heavy oak workshop table
 for(const lx of [-1.25,1.25])for(const lz of [-.48,.48])box(factoryBench,darkSteel,lx,.52,lz,.11,1.04,.11)
 box(factoryBench,wood,0,1.08,0,2.8,.12,1.22,.02)
 // Pinned engineering blueprint reading "16,000 CYCLES OK"
 const bpMat=new T.MeshStandardMaterial({map:blueprintSheet(),roughness:.85})
 box(factoryBench,bpMat,-.45,1.155,.15,1.15,.018,.82)
 // Bolted miniature Comet fuselage test ring with hydraulic jacks
 const ringMount=group(factoryBench,.68,1.52,-.08)
 ring(ringMount,aluminumSkin(false,false),0,0,0,.44,.075).rotation.x=0
 for(const sx of [-1,1])rod(ringMount,brassMat,V(sx*.65,0,0),V(sx*.44,0,0),.045)
 // Brass **factoryGauge** dial stand (chief touches knob here!)
 const factoryGauge=group(factoryBench,.68,1.62,.35)
 factoryGauge.name='factoryGauge'
 cyl(factoryGauge,brassMat,0,-.26,0,.04,.46,.04,14)
 cyl(factoryGauge,brassMat,0,.04,0,.28,.09,.28,28).rotation.x=pi/2
 mesh(factoryGauge,new T.CircleGeometry(.24,28),new T.MeshStandardMaterial({map:gaugeDial('STATIC','16,000 OK',.85),roughness:.35}),0,.04,.048)
 const factoryNeedle=group(factoryGauge,0,.04,.054)
 box(factoryNeedle,redMat,0,.085,0,.016,.17,.01)
 // Small toolboxes & steel calipers on factory bench
 box(factoryBench,redMat,-1.05,1.28,-.32,.46,.28,.28,.02)
 // Wall pegboard behind Zone 3 for authentic workshop feel
 box(room,rusty,-7.4,2.4,-2.6,3.2,1.6,.08)

 // --- FORENSIC SEABED WRECKAGE TABLE (x=3.35, z=1.65) ---
 const wreckTable=group(cast,3.35,0,1.65)
 wreckTable.name='wreckTable'
 for(const lx of [-.95,.95])for(const lz of [-.42,.42])box(wreckTable,darkSteel,lx,.52,lz,.1,1.04,.1)
 box(wreckTable,wood,0,1.08,0,2.2,.12,1.1,.02)
 // Recovered weathered riveted fuselage fragment showing matching sharp square corner tear!
 const shard=group(wreckTable,0,1.28,0)
 shard.rotation.set(-.32,.18,.08)
 box(shard,aluminumSkin(true,true),0,0,0,1.25,.05,.72,.01)
 // Cutout sharp square hole with oxidized dark border & jagged tear crack
 box(shard,glassDark,-.12,.032,0,.38,.025,.32)
 box(shard,redMat,.09,.038,.14,.18,.02,.04).rotation.y=.72
 // Salvage rope coil next to wreckage
 for(let r=0;r<3;r++)ring(wreckTable,new T.MeshStandardMaterial({color:0xb59b6d,roughness:.92}),.76,1.16+r*.035,.22,.16,.022)

 // --- ZONE 4: EVERYDAY LIFE ANALOGY WORKBENCH (x=8.4, z=1.3) ---
 const analogyBench=group(cast,8.4,0,1.3)
 analogyBench.name='analogyBench'
 // Slightly lower sturdy outdoor workbench (top at y=0.92) so cartoon heads sit cleanly above frames!
 for(const lx of [-2.05,2.05])for(const lz of [-.48,.48])box(analogyBench,darkSteel,lx,.44,lz,.12,.88,.12)
 box(analogyBench,wood,0,.92,0,4.5,.12,1.22,.02)
 // Left side (x = 6.9 world -> -1.5 local): everyday glossy red latex balloon + brass pump!
 const balloonBase=group(analogyBench,-1.52,1.02,.05)
 cyl(balloonBase,brassMat,0,.10,0,.09,.20,.12,16)
 const balloon=ball(balloonBase,new T.MeshPhysicalMaterial({color:0xd92b28,roughness:.18,clearcoat:.75,clearcoatRoughness:.15}),0,.66,0,.34,.42,.34)
 balloon.name='balloon'
 // Little tied knot neck
 cyl(balloonBase,redMat,0,.22,0,.06,.08,.04,12)
 // Brass bicycle/hand air pump next to balloon
 const handPump=group(analogyBench,-2.02,.98,.18)
 cyl(handPump,brassMat,0,.34,0,.055,.68,.055,14)
 box(handPump,darkSteel,0,.02,0,.24,.04,.16)
 const pumpPlunger=group(handPump,0,.78,0)
 cyl(pumpPlunger,darkSteel,0,-.12,0,.02,.32,.02,10)
 cyl(pumpPlunger,wood,0,.04,0,.035,.34,.035,10).rotation.z=pi/2

 // Center-Right: Side-by-side measurable **Square vs Oval Tension Sheet Comparison**!
 const sheetSqTex=createStressSheet(true)
 const sheetOvTex=createStressSheet(false)
 const frameMat=wood
 function makeTensionFrame(localX,tex,isSquare){
  const fr=group(analogyBench,localX,1.52,-.02)
  // Upright hardwood frame
  box(fr,frameMat,0,-.54,0,1.18,.08,.12)
  box(fr,frameMat,0,.54,0,1.18,.08,.12)
  for(const sx of [-1,1])box(fr,frameMat,sx*.56,0,0,.08,1.14,.12)
  // Taut canvas stress sheet facing +Z toward camera
  const sheet=mesh(fr,new T.PlaneGeometry(1.02,1.02),new T.MeshStandardMaterial({map:tex,roughness:.76,side:T.DoubleSide}),0,0,.02)
  sheet.name=isSquare?'sheetSquare':'sheetOval'
  // Sliding pull-clamp handle above/side so testers grip cleanly without clipping torso!
  const side=isSquare?-1:1
  const clamp=group(fr,side*.56,.46,0)
  clamp.name=isSquare?'clampSq':'clampOval'
  box(clamp,brassMat,0,.04,0,.18,.12,.16,.02)
  cyl(clamp,redMat,0,.22,0,.045,.28,.045,12)
  ball(clamp,brassMat,0,.38,0,.075)
  return {fr,sheet,clamp}
 }
 const sqObj=makeTensionFrame(-.12,sheetSqTex.tex,true)
 const ovObj=makeTensionFrame(1.42,sheetOvTex.tex,false)
 // Shared reference ruler bar underneath showing equal pull scale
 box(analogyBench,darkSteel,.65,.995,.36,2.7,.035,.06)

 // --- ZONE 5: MODERN OVAL-WINDOW FUSELAGE BAY (x=7.8, z=-5.9, completely clear of tank gantry & analogy bench!) ---
 const modernBay=group(cast,7.8,0,-5.9)
 modernBay.name='modernBay'
 // Steel industrial assembly cradles
 for(const cx of [-1.8,1.8]){
  box(modernBay,darkSteel,cx,.45,0,.36,.9,2.2)
  ring(modernBay,hazardStripe(),cx,1.65,0,1.15,.08).rotation.set(0,pi/2,0)
 }
 // Gleaming riveted aluminum modern fuselage section
 const modHullGeo=new T.CylinderGeometry(1.08,1.08,5.6,40)
 modHullGeo.rotateZ(-pi/2)
 const modHull=mesh(modernBay,modHullGeo,aluminumSkin(true,false),0,1.95,0)
 modHull.castShadow=true;modHull.receiveShadow=true
 // Row of crisp **ROUNDED OVAL** windows with reinforced riveted doubler frames!
 const ovalWindows=[]
 const ovalFlowRings=[]
 const flowMat=new T.MeshStandardMaterial({color:0x32d6f5,emissive:0x1cbbe0,emissiveIntensity:.85,roughness:.25})
 for(let i=0;i<5;i++){
  const wx=-1.6+i*.8
  const wg=group(modernBay,wx,2.08,1.04)
  // Reinforced aluminum oval doubler ring
  const bezel=ring(wg,darkSteel,0,0,.02,.20,.032);bezel.rotation.x=0;bezel.scale.set(.86,1.18,1)
  // Deep tinted oval glass pane showing warm cabin interior glow
  const pane=mesh(wg,new T.CircleGeometry(.19,28),new T.MeshStandardMaterial({color:0x1c3a50,emissive:0xffdfa6,emissiveIntensity:.22,roughness:.12,metalness:.5}),0,0,.01)
  pane.scale.set(.84,1.16,1)
  // Smooth glowing flow ring showing stress gliding evenly around oval
  const fl=ring(wg,flowMat,0,0,.04,.27,.014);fl.rotation.x=0;fl.scale.set(.90,1.22,1)
  ovalFlowRings.push(fl)
  ovalWindows.push(wg)
 }
 // Movable brass inspection caliper (`ovalWindow` hero prop!) touching center oval window
 const ovalWindow=ovalWindows[2]
 const caliper=group(modernBay,0,2.08,1.12)
 caliper.name='ovalWindow'
 box(caliper,brassMat,0,.22,0,.28,.04,.04)
 box(caliper,brassMat,-.12,.06,0,.03,.32,.04)
 box(caliper,brassMat,.12,.06,0,.03,.32,.04)
 ball(caliper,redMat,0,.32,.02,.055)

 let lastPullSq=0,lastPullOv=0,lastTearSq=0,lastTearOv=0

 function drive(t){
  // Flying Comets cruising high above clouds (Zone 2)
  const fly=t-8.0
  jetA.position.set(-2.5+Math.sin(t*.18)*1.8+Math.max(0,fly)*.12,0,0)
  jetA.rotation.z=Math.sin(t*.7)*.04
  jetB.position.set(3.8-Math.max(0,fly)*.08,1.2,-3.8)
  // Mid-air breakup at t=14.45s!
  const breakT=ease(14.42,15.6,t)
  breakupShard.position.set(.18+breakT*.9,.48+breakT*1.4,.22+breakT*1.1)
  breakupShard.rotation.set(breakT*4,breakT*2.5,breakT*3)
  breakupPlume.visible=t>14.38&&t<16.8
  if(breakupPlume.visible)breakupPlume.scale.setScalar(.7+breakT*1.8)

  // Factory proof gauge needle smoothly hits 16,000 OK during 18.5–22.7s
  const facDial=ease(18.6,21.5,t)
  factoryNeedle.rotation.z=.75*pi-facDial*(1.28*pi)

  // Everyday balloon inflating rhythmically (49.0–52.3s)
  const puff=(Math.sin((t-49.0)*4.2)*.5+.5)*ease(48.8,49.4,t)*(1-ease(52.4,53.2,t))
  const baseB=1+.48*ease(49.0,51.8,t)*(1-ease(52.8,53.5,t))
  balloon.scale.set(.34*(baseB+puff*.09),.42*(baseB+puff*.09),.34*(baseB+puff*.09))
  balloon.position.y=.62+(baseB-1)*.22
  pumpPlunger.position.y=.78-.18*puff

  // Measurable side-by-side **square vs oval tension sheets** (52.5–59.9s)
  const pull=ease(53.0,57.6,t)
  const tear=ease(57.55,58.65,t)
  lastPullSq=pull*.24
  lastPullOv=pull*.24
  lastTearSq=tear*.92
  lastTearOv=0
  sqObj.clamp.position.x=-.56-lastPullSq
  ovObj.clamp.position.x=.56+lastPullOv
  sqObj.sheet.rotation.z=-tear*.08
  sheetSqTex.update(pull,t>57.45)
  sheetOvTex.update(pull,false)

  // Modern oval-window inspection caliper & smooth cyan flow ring pulse (60.2–69.5s)
  const calSlide=ease(61.5,67.8,t)
  caliper.position.x=Math.sin(calSlide*pi*2)*.26
  caliper.position.y=2.08+Math.cos(calSlide*pi*2)*.14
  const glowPulse=ease(60.5,63.5,t)*(.65+.35*Math.sin(t*4.5))
  flowMat.emissiveIntensity=glowPulse*1.25
  ovalFlowRings.forEach((r,idx)=>{
   r.scale.set(.90+.06*Math.sin(t*3.5+idx*.6),1.22+.06*Math.sin(t*3.5+idx*.6),1)
  })
 }

 function compare(){
  return {
   fixed:[lastPullSq,lastPullOv],
   changed:[.02,.24],
   outcome:[lastTearSq,lastTearOv]
  }
 }

 return {
  root:{hangar,skyZone,factoryBench,wreckTable,analogyBench,modernBay},
  factoryGauge,factoryNeedle,balloon,
  sheetSquare:sqObj.sheet,
  sheetOval:ovObj.sheet,
  clampSq:sqObj.clamp,
  clampOval:ovObj.clamp,
  ovalWindow:caliper,
  drive,compare,
  obstacles:[
   {name:'factoryBench',node:factoryBench,size:[2.8,.16,1.22],offset:[0,1.08,0]},
   {name:'wreckTable',node:wreckTable,size:[2.2,.16,1.1],offset:[0,1.08,0]},
   {name:'analogyBench',node:analogyBench,size:[4.5,.16,1.22],offset:[0,.92,0]}
  ]
 }
}
