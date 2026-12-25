import {T,V,group,box,ball,cyl,rod,ring,mesh,pi,tau,ease,random} from './king/studio.js'
import {aluminumSkin,tankSteel,hazardStripe,gaugeDial,createCycleDisplay} from './textures.js'
import {relief} from './studio/environment.js'

const darkSteel=new T.MeshStandardMaterial({color:0x2b343d,...relief('steel',2,2),roughness:.48,metalness:.72})
const brassMat=new T.MeshStandardMaterial({color:0xd8a846,roughness:.28,metalness:.82})
const redPaint=new T.MeshStandardMaterial({color:0xb82924,roughness:.42,metalness:.25})
const rubberMat=new T.MeshStandardMaterial({color:0x1b1e22,roughness:.88,metalness:.05})
const glassDark=new T.MeshStandardMaterial({color:0x142636,roughness:.12,metalness:.65})

// Builds the hero de Havilland Comet 1 fuselage inside the giant RAE water tank,
// complete with riveted aluminum skin, square windows, ADF cutout, internal ribs,
// lifting hoist slings, rising/draining water volume, bubble stream, dynamic tear,
// and front pump console with rotating valve wheel & 0000->3057 cycle counter.
export function buildTankAndComet(room,cast){
 const root=group(cast,0,0,-1.6)
 const roomTank=group(room,0,0,-1.6)
 const tankMat=tankSteel()

 // Heavy concrete tank plinth (room layer)
 box(roomTank,new T.MeshStandardMaterial({color:0x666a6d,...relief('stone',4,1),roughness:.86}),0,.12,0,7.5,.24,3.8)
 // Steel tank shell: back, left, right, floor, and heavy I-beam stiffeners
 box(roomTank,tankMat,0,1.68,-1.66,7.1,3.36,.16)
 box(roomTank,tankMat,-3.48,1.68,0,.16,3.36,3.44)
 box(roomTank,tankMat,3.48,1.68,0,.16,3.36,3.44)
 box(roomTank,tankMat,0,.09,0,7.1,.18,3.44)
 // Top steel rim & front frame around clear inspection glass
 box(roomTank,darkSteel,0,3.38,-1.66,7.28,.14,.32)
 box(roomTank,darkSteel,0,3.38,1.64,7.28,.14,.22)
 box(roomTank,darkSteel,0,.28,1.64,7.28,.34,.22)
 for(const x of [-3.46,3.46])box(roomTank,darkSteel,x,1.68,1.64,.24,3.44,.24)
 // Vertical I-beam structural stiffeners along exterior tank walls
 for(let i=-3;i<=3;i++){
  const x=i*1.08
  if(Math.abs(i)>=1&&Math.abs(i)<=2)box(roomTank,darkSteel,x,1.8,1.72,.07,2.95,.07)
  box(roomTank,darkSteel,x,1.68,-1.79,.16,3.36,.16)
 }
 // Horizontal tie bands & bolts
 for(const y of [.95,1.85,2.75]){
  box(roomTank,darkSteel,0,y,-1.83,7.22,.09,.08)
  for(const sx of [-1,1])box(roomTank,darkSteel,sx*3.6,y,0,.09,.09,3.4)
 }
 // Side inspection catwalk behind left edge (adds realistic 1954 industrial scale)
 const catwalk=group(roomTank,-4.45,0,-1.0)
 box(catwalk,darkSteel,0,2.35,0,1.6,.09,2.8)
 for(const x of [-.7,.7])for(const z of [-1.25,1.25])cyl(catwalk,darkSteel,x,1.18,z,.055,2.36,.055,10)
 for(let k=0;k<7;k++)box(catwalk,hazardStripe(),-.75,2.45+0.02,-.9+k*.35,.15,.03,.03)
 // Overhead steel gantry crane straddling the water tank
 const gantry=group(roomTank,0,0,0)
 for(const sx of [-1,1]){
  for(const sz of [-1.85,1.55])box(gantry,darkSteel,sx*4.15,3.1,sz,.26,6.2,.26)
  box(gantry,darkSteel,sx*4.15,6.18,-.15,.30,.32,3.8)
  // Diagonal cross-bracing
  rod(gantry,darkSteel,V(sx*4.15,3.8,-1.85),V(sx*4.15,5.9,1.55),.045)
 }
 // Main yellow-black hazard bridge beam
 box(gantry,hazardStripe(),0,6.25,0,8.7,.42,.38)
 box(gantry,darkSteel,0,6.49,0,8.8,.1,.48)
 box(gantry,darkSteel,0,5.99,0,8.8,.08,.44)
 // Hoist trolley carriage & winch drum
 const trolley=group(gantry,0,5.82,0)
 box(trolley,darkSteel,0,0,0,2.6,.22,.68)
 for(const sx of [-1,1])cyl(trolley,brassMat,sx*.95,-.12,0,.13,.38,.13,16).rotation.x=pi/2

 // Clear thick glass front panel (subtle reflections, keeps submerged fuselage sharp!)
 const frontGlass=mesh(cast,new T.PlaneGeometry(6.76,2.92),new T.MeshPhysicalMaterial({
  color:0xd8f1ff,transparent:true,opacity:.14,roughness:.08,metalness:.1,depthWrite:false,side:T.DoubleSide
 }),0,1.88,1.62)
 frontGlass.name='tankGlass'

 // Submerged animated water volume & rippling surface
 const waterGeo=new T.BoxGeometry(6.72,1,3.14)
 const waterMat=new T.MeshPhysicalMaterial({
  color:0x2b8da8,transparent:true,opacity:.32,roughness:.12,metalness:.05,depthWrite:false
 })
 const waterVol=mesh(cast,waterGeo,waterMat,0,.5,0)
 waterVol.name='waterVolume'
 const surfGeo=new T.PlaneGeometry(6.72,3.14,24,10)
 surfGeo.rotateX(-pi/2)
 const surfBase=surfGeo.attributes.position.array.slice()
 const waterSurf=mesh(cast,surfGeo,new T.MeshPhysicalMaterial({
  color:0x6dd5ee,transparent:true,opacity:.48,roughness:.09,metalness:.12,depthWrite:false,side:T.DoubleSide
 }),0,1.0,0)

 // Hero de Havilland Comet 1 fuselage (lowered from hoist into water tank)
 const aluMat=aluminumSkin(true,false)
 const comet=group(cast,0,1.72,0)
 comet.name='cometFuselage'
 // Smooth lathe fuselage along Y then rotated to align with X
 const profile=[
  [0.01,-3.18],[0.24,-3.05],[0.52,-2.72],[0.76,-2.28],[0.91,-1.76],
  [0.97,-1.2],[0.97,1.45],[0.92,2.05],[0.76,2.62],[0.45,3.05],[0.16,3.26],[0.01,3.30]
 ]
 const hullGeo=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),40)
 hullGeo.rotateZ(-pi/2)
 const hull=mesh(comet,hullGeo,aluMat)
 hull.castShadow=true;hull.receiveShadow=true
 // Cockpit brow & multi-pane framed glass windows near nose (-X)
 const cockpit=group(comet,-2.48,.52,0)
 for(const ang of [-.52,-.18,.18,.52]){
  const pane=box(cockpit,glassDark,.06+Math.abs(ang)*.18,0,Math.sin(ang)*.55,.26,.22,.22,.02)
  pane.rotation.y=-ang
 }
 // Wing roots with iconic Comet Ghost jet intakes & recessed fairing (no giant black disc!)
 for(const sz of [-1,1]){
  const wing=box(comet,aluminumSkin(false,false),-.15,-.22,sz*1.12,1.88,.11,.92,.03)
  wing.rotation.y=-sz*.18
  for(const ix of [-.32,.18]){
   cyl(comet,darkSteel,-1.04,-.22,sz*(.92+ix*.34),.13,.26,.11,18).rotation.z=pi/2
  }
 }
 // Vertical tailfin
 const fin=box(comet,aluminumSkin(false,false),2.55,.95,0,.85,1.25,.09,.02)
 fin.rotation.z=.22
 // BOAC-style fin stripe
 box(comet,new T.MeshStandardMaterial({color:0x16345d,roughness:.45}),2.62,.95,0,.78,.28,.105)
 // Characteristic **SQUARE** Comet passenger windows along front (+Z) side!
 for(let i=0;i<6;i++){
  const wx=-1.35+i*.58
  // Thick dark outer frame & sharp 90° corners
  box(comet,darkSteel,wx,.14,.945,.30,.30,.05)
  box(comet,glassDark,wx,.14,.965,.24,.24,.03)
  // Tiny subtle glint bar across each square window
  box(comet,new T.MeshStandardMaterial({color:0x6e9db8,roughness:.18,metalness:.5}),wx-.04,.17,.982,.09,.06,.008)
 }
 // Forward sharp-cornered **SQUARE** ADF / Escape Cutout right on upper-front shoulder (tear origin!)
 const tearAnchor=group(comet,.42,.56,.82)
 tearAnchor.rotation.x=-.48
 // Dark hollow interior cutaway behind the tear panel so ripping wide open shows real ribs/stringers
 box(tearAnchor,new T.MeshStandardMaterial({color:0x121922,roughness:.92}),0,0,-.14,.62,.48,.16)
 for(const rx of [-.20,0,.20])box(tearAnchor,darkSteel,rx,0,-.09,.035,.46,.08)
 for(const ry of [-.14,.14])box(tearAnchor,darkSteel,0,ry,-.09,.60,.035,.08)
 // Riveted square cutout collar frame
 box(tearAnchor,darkSteel,0,0,.008,.44,.36,.024)
 box(tearAnchor,glassDark,0,0,.022,.36,.28,.018)
 // Animated **tearPanel** aluminum skin flaps hinging wide open from sharp square corner!
 const tearPanel=group(tearAnchor,0,0,.026)
 tearPanel.name='tearPanel'
 const flapMat=aluminumSkin(false,false)
 const flapL=group(tearPanel,-.26,0,0)
 box(flapL,flapMat,.13,0,0,.28,.34,.02)
 const flapR=group(tearPanel,.26,0,0)
 box(flapR,flapMat,-.13,0,0,.28,.34,.02)
 // Jagged red-orange hairline fatigue cracks spreading from sharp square corners
 const crackGlow=group(tearAnchor,0,0,.032)
 const crackMat=new T.MeshStandardMaterial({color:0x1b1214,emissive:0xff3c28,emissiveIntensity:0,roughness:.35})
 for(const [sx,sy] of [[1,1],[-1,1],[1,-1],[-1,-1]]){
  const seg=box(crackGlow,crackMat,sx*.22,sy*.17,0,.18,.024,.012)
  seg.rotation.z=sx*sy*.72
 }

 // Hoist chains & yellow lifting sling straps connecting gantry trolley to Comet fuselage
 const slingL=group(cast,-1.05,0,-1.6),slingR=group(cast,1.05,0,-1.6)
 const chainMats=[new T.MeshStandardMaterial({color:0x363b42,metalness:.75,roughness:.45}),hazardStripe()]
 const chainL=cyl(slingL,chainMats[0],0,3.8,0,.028,1,0.028,8)
 const chainR=cyl(slingR,chainMats[0],0,3.8,0,.028,1,0.028,8)
 const strapL=ring(comet,chainMats[1],-1.05,0,0,1.01,.045);strapL.rotation.set(0,pi/2,0)
 const strapR=ring(comet,chainMats[1],1.05,0,0,1.01,.045);strapR.rotation.set(0,pi/2,0)

 // Rising bubble instanced particles during pump cycles & rupture burst!
 const bubbleGeo=new T.SphereGeometry(.042,10,8)
 const bubbleMat=new T.MeshPhysicalMaterial({color:0xdff8ff,transparent:true,opacity:.68,roughness:.12,depthWrite:false})
 const bubbleCount=48
 const bubbles=new T.InstancedMesh(bubbleGeo,bubbleMat,bubbleCount)
 const rng=random(7712)
 const bSeeds=Array.from({length:bubbleCount},()=>[(rng()-.5)*4.6,rng(),(rng()-.5)*1.4+.3,.5+rng()*.8])
 root.add(bubbles)

 // Fine translucent water-jet spray cone bursting out at tear origin (37.8–40.3s)
 const spray=group(tearAnchor,0,0,.06)
 const sprayMat=new T.MeshStandardMaterial({color:0xd6f4ff,transparent:true,opacity:.48,roughness:.12})
 for(let i=0;i<28;i++){
  const a=i*tau/28+(rng()-.5)*.2,rad=.06+rng()*.38,zOut=.08+rng()*.68
  const drop=ball(spray,sprayMat,Math.cos(a)*rad,Math.sin(a)*rad*.8,zOut,.026+rng()*.022,.024,.055+rng()*.04)
  drop.rotation.y=Math.cos(a)*.25
 }
 spray.visible=false

 // Exterior cast-iron hydraulic pump & steel flanged pipe connecting to tank wall
 const pump=group(cast,-2.2,0,1.75)
 pump.name='pumpConsole'
 box(pump,darkSteel,0,.62,0,.92,1.24,.58,.03)
 box(pump,tankSteel(),0,1.30,.02,.96,.18,.62,.02)
 // Flanged feed pipe back into the tank
 cyl(pump,darkSteel,0,.48,-.92,.14,1.32,.14,16).rotation.x=pi/2
 for(const z of [-.35,-1.52])cyl(pump,brassMat,0,.48,z,.20,.06,.20,16).rotation.x=pi/2
 // Rotating red cast-iron **valveWheel** (tech grips this!)
 const valveWheel=group(pump,0,1.02,.38)
 valveWheel.name='valveWheel'
 const rim=ring(valveWheel,redPaint,0,0,0,.28,.038)
 rim.rotation.x=0
 for(let i=0;i<4;i++){
  const sp=cyl(valveWheel,redPaint,0,0,0,.022,.54,.022,8)
  sp.rotation.z=i*pi/4
 }
 cyl(valveWheel,brassMat,0,0,-.06,.055,.16,.055,14).rotation.x=pi/2
 // Brass PSI pressure gauge atop console
 const psiStand=group(pump,-.26,1.62,.08)
 cyl(psiStand,brassMat,0,-.15,0,.03,.24,.03,12)
 cyl(psiStand,brassMat,0,.02,0,.22,.08,.22,24).rotation.x=pi/2
 mesh(psiStand,new T.CircleGeometry(.19,24),new T.MeshStandardMaterial({map:gaugeDial('PSI','8.25 MAX',.75),roughness:.35}),0,.02,.042)
 const psiNeedle=group(psiStand,0,.02,.048)
 box(psiNeedle,redPaint,0,.07,0,.014,.14,.008)
 // Dynamic 4-digit mechanical cycle counter (`0000` -> `3057`)
 const cycleDisplay=createCycleDisplay()
 box(pump,darkSteel,.18,1.56,.06,.56,.26,.12,.015)
 mesh(pump,new T.PlaneGeometry(.50,.21),new T.MeshBasicMaterial({map:cycleDisplay.tex}),.18,1.56,.122)

 // Foreground inspection safety stanchion rail (chief braces hand here during rupture!)
 const rail=group(cast,1.28,0,1.10)
 rail.name='safetyRail'
 cyl(rail,darkSteel,0,.64,0,.04,1.28,.04,12)
 cyl(rail,darkSteel,0,.03,0,.18,.06,.18,14)
 ball(rail,hazardStripe(),0,1.32,0,.075)
 cyl(rail,brassMat,-.38,1.28,0,.03,.76,.03,10).rotation.z=pi/2

 const dummy=new T.Object3D()
 const tempColor=new T.Color()

 function drive(t){
  // Lower Comet fuselage smoothly from overhead crane into water tank during 0–4.0s
  const lower=ease(.25,3.85,t)
  const hullY=3.45-1.73*lower
  comet.position.y=hullY
  // Slight pressure-cycle breathing bulge during pumping (23–37.8s)
  const pumpPhase=t>23.1&&t<37.9?Math.sin((t-23.1)*3.4)*.5+.5:0
  const bulge=1+pumpPhase*.018
  comet.scale.set(1,bulge,bulge)
  // Update gantry hoist chains
  const topY=5.70,hookY=hullY+.98
  const len=Math.max(.1,topY-hookY)
  for(const c of [chainL,chainR]){c.position.y=hookY+len/2;c.scale.y=len}

  // Water height: fills to 2.95 during 0–4s, pumps up/down 23–37.8s, drains cleanly 40.2–42.8s!
  const drain=ease(40.1,42.8,t)
  const fill=(2.82+.18*pumpPhase)*(1-drain)+.12*drain
  waterVol.scale.y=Math.max(.08,fill)
  waterVol.position.y=.18+Math.max(.08,fill)/2
  waterSurf.position.y=.18+fill
  const pos=surfGeo.attributes.position
  for(let i=0;i<pos.count;i++){
   const x=surfBase[i*3],z=surfBase[i*3+2]
   pos.setY(i,Math.sin(x*1.6+t*3.2)*Math.cos(z*2.1-t*2.5)*(.035+.05*pumpPhase))
  }
  pos.needsUpdate=true;surfGeo.computeVertexNormals()
  waterSurf.visible=drain<.98
  waterVol.visible=drain<.98

  // Bubbles animate vigorously during lowering splash (3.5–6s) and pump cycles (23.1–39.5s)
  const bubbleActive=(t>3.5&&t<6.2)||(t>23.1&&t<40.0)
  bubbles.visible=bubbleActive
  if(bubbleActive){
   const speed=t>37.8?1.6:.85
   for(let i=0;i<bubbleCount;i++){
    const [bx,phase,bz,sc]=bSeeds[i]
    const u=(phase+t*speed)%1
    dummy.position.set(bx,.35+u*Math.max(.3,fill-.25),bz+Math.sin(t*4+i)*.09)
    dummy.scale.setScalar(sc*(.55+u*.65))
    dummy.updateMatrix()
    bubbles.setMatrixAt(i,dummy.matrix)
   }
   bubbles.instanceMatrix.needsUpdate=true
  }

  // ** Aluminum Wall Tear ** at sharp square corner!
  const crackBuild=ease(35.3,37.85,t)
  const rip=ease(37.85,38.45,t)
  flapL.rotation.y=-rip*1.38
  flapR.rotation.y=rip*1.48
  crackMat.emissiveIntensity=crackBuild*(1.8-rip*.9)
  crackGlow.visible=t>35.2&&t<44.5
  spray.visible=t>37.85&&t<40.25
  if(spray.visible){
   const su=(t-37.85)/.8
   spray.scale.setScalar(.8+Math.min(1.6,su))
   spray.rotation.z=t*2.2
  }

  // Mechanical valve wheel & PSI needle & 4-digit cycle counter
  const valveTurn=ease(23.1,24.4,t)*3.8+ease(25.2,26.8,t)*2.6+ease(40.1,41.6,t)*-4.2
  valveWheel.rotation.z=valveTurn
  let cycles=0
  if(t<23.1)cycles=0
  else if(t<29.2)cycles=ease(23.1,29.2,t)*420
  else if(t<32.5)cycles=420+ease(29.2,32.5,t)*580
  else if(t<35.3)cycles=1000+ease(32.5,35.3,t)*1280
  else if(t<37.9)cycles=2280+ease(35.3,37.9,t)*777
  else cycles=3057
  cycleDisplay.update(cycles,t>37.9?'FAILURE · RUPTURED':'PRESSURE CYCLES')
  const psiAngle=t>40.1?.75*pi:.75*pi-(pumpPhase*.65+ease(35.3,37.9,t)*.28)*(1.5*pi)
  psiNeedle.rotation.z=psiAngle
  tempColor.setHex(t>37.9?0x469cb0:0x2b8da8)
  waterMat.color.copy(tempColor)
 }

 return {
  root,comet,waterSurf,valveWheel,tearPanel,flapL,tearAnchor,psiNeedle,frontGlass,rail,
  drive,
  bounds:{
   tankBack:[0,1.68,-3.26],
   tankLeft:[-3.48,1.68,-1.6],
   tankRight:[3.48,1.68,-1.6],
   console:[-2.2,.85,1.75]
  }
 }
}
