import {T,V,group,box,ball,cyl,rod,ring,mesh,stroke,pi,tau,ease,random} from './king/studio.js'
import {enamelMat,aluminumSkin,tankSteel,hazardStripe,gaugeDial,createCycleDisplay,createCornerStressOverlay,createDiamondPlateTexture,applyHdr} from './textures.js'
import {relief} from './studio/environment.js'

const darkSteel=enamelMat(0x232d37,.44,.76)
const lightSteel=enamelMat(0x52616e,.48,.68)
const brassMat=applyHdr(new T.MeshStandardMaterial({color:0xdeb04a,roughness:.24,metalness:.88}),1.38)
const redPaint=enamelMat(0xc42a24,.34,.28)
const glassDark=applyHdr(new T.MeshStandardMaterial({color:0x102232,roughness:.09,metalness:.78}),1.45)

// Swept tapered airfoil helper (shared silhouette with flying Comet jets!)
function makeSweptFin(parent,mat,span,rootChord,tipChord,sweep,thick=.24){
 const sh=new T.Shape()
 sh.moveTo(-rootChord*.45,0)
 sh.lineTo(rootChord*.55,0)
 sh.lineTo(sweep+tipChord*.45,span)
 sh.lineTo(sweep-tipChord*.55,span)
 sh.closePath()
 const geo=new T.ExtrudeGeometry(sh,{depth:thick,bevelEnabled:true,bevelThickness:.045,bevelSize:.035,bevelSegments:2})
 geo.translate(0,0,-thick/2)
 return mesh(parent,geo,mat)
}

export function buildTankAndComet(room,cast){
 // True 1:1 scale megastructure centered at (0, 0, -5.2)
 // 1 meter ~= 2.0 world units; Comet 1 fuselage radius = 2.95 (diam 5.9), length = 26.0
 const TZ=-5.2
 const root=group(cast,0,0,TZ)
 const roomTank=group(room,0,0,TZ)
 const tankMat=tankSteel()

 // Heavy concrete tank plinth (31.0 x 0.45 x 10.6)
 const plinth=box(roomTank,new T.MeshStandardMaterial({color:0x6e7173,...relief('stone',8,3),roughness:.88}),0,.225,0,31.2,.45,10.8)
 plinth.receiveShadow=true

 // Colossal steel riveted tank shell (29.0 wide x 8.4 tall x 9.2 deep)
 box(roomTank,tankMat,0,4.45,-4.6,29.0,8.4,.42)
 box(roomTank,tankMat,-14.35,4.45,0,.42,8.4,9.2)
 box(roomTank,tankMat,14.35,4.45,0,.42,8.4,9.2)
 const floor=box(roomTank,tankMat,0,.38,0,28.8,.22,9.0);floor.receiveShadow=true

 // Heavy dark-steel top rim, bottom curb & front glass frame
 box(roomTank,darkSteel,0,8.68,-4.6,29.6,.42,.78)
 box(roomTank,darkSteel,0,8.68,4.52,29.6,.42,.58)
 box(roomTank,darkSteel,0,.72,4.52,29.6,.68,.58)
 for(const x of [-14.35,14.35])box(roomTank,darkSteel,x,4.52,4.52,.66,8.6,.66)

 // Vertical structural I-beam buttresses & glazing mullions (spaced cleanly around hero window)
 for(let i=-4;i<=4;i++){
  const x=i*3.2
  // Back wall heavy external buttress
  box(roomTank,darkSteel,x,4.45,-4.95,.36,8.4,.52)
  // Front mullion posts (skip x=0, 3.2 so the hero ADF cutout stays crystal clear!)
  if(Math.abs(i)>=2||i===-1)box(roomTank,darkSteel,x,4.68,4.62,.16,7.4,.18)
 }
 // Horizontal external tie bands
 for(const y of [2.1,4.45,6.8]){
  box(roomTank,darkSteel,0,y,-5.05,29.4,.26,.24)
  for(const sx of [-1,1])box(roomTank,darkSteel,sx*14.68,y,0,.24,.26,9.2)
 }
 // Side steel exterior ribs
 for(const sx of [-1,1])for(const sz of [-3.0,0,3.0]){
  box(roomTank,darkSteel,sx*14.62,4.45,sz,.36,8.4,.32)
 }

 // Overhead colossal steel gantry crane (y = 14.8, span 32.4, double legs at x = ±15.6)
 const gantry=group(roomTank,0,0,0)
 for(const sx of [-1,1]){
  for(const sz of [-4.95,4.75])box(gantry,darkSteel,sx*15.6,7.4,sz,.62,14.8,.62)
  box(gantry,darkSteel,sx*15.6,14.65,-.1,.74,.74,10.6)
  // Diagonal cross-bracing between gantry legs
  rod(gantry,darkSteel,V(sx*15.6,2.0,-4.95),V(sx*15.6,8.2,4.75),.10)
  rod(gantry,darkSteel,V(sx*15.6,2.0,4.75),V(sx*15.6,8.2,-4.95),.10)
  rod(gantry,darkSteel,V(sx*15.6,8.2,-4.95),V(sx*15.6,14.4,4.75),.10)
  rod(gantry,darkSteel,V(sx*15.6,8.2,4.75),V(sx*15.6,14.4,-4.95),.10)
 }
 // Main yellow-black hazard bridge beam
 box(gantry,hazardStripe(),0,14.85,0,32.6,1.02,.96)
 box(gantry,darkSteel,0,15.46,0,32.8,.24,1.22)
 box(gantry,darkSteel,0,14.22,0,32.8,.22,1.10)
 // Hoist trolley carriage & twin brass winch drums
 const trolley=group(gantry,0,13.68,0)
 box(trolley,darkSteel,0,0,0,13.6,.56,1.68)
 for(const sx of [-1,1])cyl(trolley,brassMat,sx*6.2,-.34,0,.38,.96,.38,20).rotation.x=pi/2

 // --- ELEVATED STEEL INSPECTION CATWALK (y = 3.25 world, right-front of tank) ---
 // Places human engineer at TRUE 1:1 eye level right next to the 5.9-unit tall Comet fuselage!
 const deckMat=createDiamondPlateTexture()
 const catwalk=group(room,3.5,0,1.45)
 catwalk.name='catwalk'
 const deck=box(catwalk,deckMat,0,3.17,0,9.4,.16,2.6);deck.receiveShadow=true;deck.castShadow=true
 // Yellow safety toe kick along tank side & outer ends
 box(catwalk,hazardStripe(),0,3.30,-1.24,9.4,.14,.08)
 box(catwalk,hazardStripe(),-4.65,3.30,0,.08,.14,2.52)
 // Heavy steel support columns anchored to concrete apron (y=0)
 for(const cx of [-4.4,-1.5,1.5,4.4]){
  for(const cz of [-1.1,1.1])box(catwalk,darkSteel,cx,1.58,cz,.18,3.16,.18)
  rod(catwalk,darkSteel,V(cx,.4,-1.1),V(cx,2.8,1.1),.055)
 }
 // Horizontal cross-stringers under deck
 for(const cz of [-1.15,0,1.15])box(catwalk,darkSteel,0,2.98,cz,9.3,.18,.14)
 // Tank-side safety guardrail (keeps camera sightline from +Z completely unobstructed!)
 for(const rx of [-4.4,-2.2,0,2.2,4.4])cyl(catwalk,lightSteel,rx,3.92,-1.18,.045,1.34,.045,10)
 rod(catwalk,hazardStripe(),V(-4.5,4.58,-1.18),V(4.5,4.58,-1.18),.052)
 rod(catwalk,lightSteel,V(-4.5,3.92,-1.18),V(4.5,3.92,-1.18),.036)
 // Angled steel access stairs descending right toward apron (x = 8.2 -> 10.6 world)
 for(const sz of [-.65,.65])rod(catwalk,darkSteel,V(4.7,3.12,sz),V(7.2,0.06,sz),.07)
 for(let s=0;s<9;s++){
  const u=s/8
  box(catwalk,deckMat,4.9+u*2.15,2.95-u*2.72,0,.38,.06,1.25)
  if(s%2===0){
   rod(catwalk,lightSteel,V(4.9+u*2.15,2.95-u*2.72,-.65),V(4.9+u*2.15,4.15-u*2.72,-.65),.032)
  }
 }
 rod(catwalk,hazardStripe(),V(4.7,4.32,-.65),V(7.2,1.25,-.65),.042)
 // Matching LEFT steel access stairs descending toward pump/factory aisle (world x = -1.2 -> -3.7, z = 1.45)
 for(const sz of [-.65,.65])rod(catwalk,darkSteel,V(-4.7,3.12,sz),V(-7.2,0.06,sz),.07)
 for(let s=0;s<9;s++){
  const u=s/8
  box(catwalk,deckMat,-4.9-u*2.15,2.95-u*2.72,0,.38,.06,1.25)
  if(s%2===0){
   rod(catwalk,lightSteel,V(-4.9-u*2.15,2.95-u*2.72,-.65),V(-4.9-u*2.15,4.15-u*2.72,-.65),.032)
  }
 }
 rod(catwalk,hazardStripe(),V(-4.7,4.32,-.65),V(-7.2,1.25,-.65),.042)

 // Foreground catwalk safety stanchion handle (`rail` gripped by `chief` during 37.3–39.8s)
 // World base at (4.15, 3.25, 0.55)
 const rail=group(cast,4.15,3.25,0.55)
 rail.name='safetyRail'
 cyl(rail,darkSteel,0,.68,0,.048,1.36,.048,12)
 cyl(rail,darkSteel,0,.03,0,.20,.06,.20,14)
 ball(rail,hazardStripe(),0,1.40,0,.082)
 cyl(rail,brassMat,-.46,1.35,0,.038,.92,.038,12).rotation.z=pi/2

 // Clear thick glass front panel spanning the 28-unit inspection window (parented to `root` at TZ=-5.2!)
 const frontGlass=mesh(root,new T.PlaneGeometry(27.8,7.4),new T.MeshPhysicalMaterial({
  color:0xd8f1ff,transparent:true,opacity:.11,roughness:.06,metalness:.14,depthWrite:false,side:T.DoubleSide
 }),0,4.68,4.48)
 frontGlass.name='tankGlass'

 // Submerged animated water volume & rippling surface (parented to `root` at TZ=-5.2!)
 const waterGeo=new T.BoxGeometry(28.3,1,8.6)
 const waterMat=new T.MeshPhysicalMaterial({
  color:0x217e9b,transparent:true,opacity:.26,roughness:.09,metalness:.06,depthWrite:false
 })
 const waterVol=mesh(root,waterGeo,waterMat,0,.5,0)
 waterVol.name='waterVolume'
 const surfGeo=new T.PlaneGeometry(28.3,8.6,34,12)
 surfGeo.rotateX(-pi/2)
 const surfBase=surfGeo.attributes.position.array.slice()
 const waterSurf=mesh(root,surfGeo,new T.MeshPhysicalMaterial({
  color:0x6fdcf2,transparent:true,opacity:.48,roughness:.07,metalness:.16,depthWrite:false,side:T.DoubleSide
 }),0,1.0,0)

 // --- TRUE 1:1 DE HAVILLAND COMET 1 FUSELAGE (radius = 2.95, length = 26.0, parented to `root`!) ---
 const aluMat=aluminumSkin(false,false)
 const aluPlain=aluminumSkin(false,false)
 const comet=group(root,0,4.35,0)
 comet.name='cometFuselage'
 const profile=[
  [0.01,-13.0],[0.55,-12.5],[1.32,-11.4],[2.05,-9.8],[2.62,-7.8],
  [2.92,-5.4],[2.95,-3.2],[2.95,5.8],[2.82,7.8],[2.32,9.8],[1.42,11.6],[0.52,12.6],[0.01,13.0]
 ]
 const hullGeo=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),52)
 hullGeo.rotateZ(-pi/2)
 const hull=mesh(comet,hullGeo,aluMat)
 hull.castShadow=true;hull.receiveShadow=true
 // Sleek horizontal nose-to-tail 1954 BOAC cheatline stripe along +Z side!
 const navyMat=enamelMat(0x14325c,.38,.25)
 const goldStripe=enamelMat(0xe0b03b,.35,.40)
 box(comet,navyMat,0.4,.32,2.92,16.8,.42,.08)
 box(comet,goldStripe,0.4,.56,2.91,16.8,.09,.08)
 box(comet,goldStripe,0.4,.08,2.91,16.8,.09,.08)

 // Cockpit brow & multi-pane framed glass windows near nose (-X)
 const cockpit=group(comet,-9.9,1.58,0)
 for(const ang of [-.56,-.28,0,.28,.56]){
  const pane=box(cockpit,glassDark,.14+Math.abs(ang)*.42,0,Math.sin(ang)*1.75,.52,.48,.48,.04)
  pane.rotation.y=-ang
 }
 // True swept tapered wing stubs sized cleanly INSIDE tank glass (1.4 + 2.55 = 3.95 < 4.48)
 for(const sz of [-1,1]){
  const wing=makeSweptFin(comet,aluPlain,2.55,6.4,3.4,1.35,.32)
  wing.rotation.x=sz>0?pi/2:-pi/2;wing.position.set(-.6,-.78,sz*1.4)
  for(const ix of [-.28,.18]){
   cyl(comet,darkSteel,-3.65,-.75,sz*(2.5+ix*.95),.34,.88,.30,20).rotation.z=pi/2
  }
 }
 // Towering swept vertical tailfin + BOAC stripe + horizontal stabilizers
 const fin=makeSweptFin(comet,aluPlain,5.4,4.4,1.6,2.15,.26)
 fin.position.set(8.2,1.6,0)
 box(comet,enamelMat(0x14325c,.38,.25),10.2,4.35,0,2.8,1.05,.32).rotation.z=-.38
 box(comet,enamelMat(0xe0b03b,.38,.35),10.2,3.72,0,2.9,.18,.33).rotation.z=-.38
 for(const sz of [-1,1]){
  const stab=makeSweptFin(comet,aluPlain,3.6,2.3,1.0,1.4,.18)
  stab.rotation.x=sz>0?pi/2:-pi/2;stab.position.set(9.1,.55,sz*1.15)
 }

 // 7 Deeply recessed TRUE 1:1 **SQUARE** Comet passenger windows along front (+Z) side (0.90 x 0.90!)
 const seatCol=new T.MeshStandardMaterial({color:0x6b4a36,roughness:.88})
 for(let i=0;i<7;i++){
  const wx=-6.8+i*2.15
  const wg=group(comet,wx,.32,2.86)
  // Outer riveted bezel surround
  box(wg,darkSteel,0,0,.02,1.06,1.06,.16)
  // Recessed dark interior wall reveal
  box(wg,new T.MeshStandardMaterial({color:0x0f1922,roughness:.9}),0,0,-.06,.86,.86,.18)
  // Subtle seat headrest silhouette visible inside cabin
  box(wg,seatCol,-.16,-.18,-.02,.28,.34,.04)
  box(wg,seatCol,.18,-.18,-.02,.28,.34,.04)
  // Specular tinted pane glass + sky glint
  box(wg,glassDark,0,0,.05,.82,.82,.04)
  box(wg,new T.MeshStandardMaterial({color:0x8ac2de,roughness:.12,metalness:.65,transparent:true,opacity:.32}),-.18,.18,.082,.26,.22,.01)
 }

 // --- COLOSSAL HERO SQUARE ADF CUTOUT (tear origin on +Z upper-front shoulder!) ---
 // World position when submerged: (2.55, 5.80, -2.62) — exact eye level with chief on catwalk!
 const tearAnchor=group(comet,2.55,1.45,2.58)
 tearAnchor.rotation.x=-.44
 // Deep interior structural bay showing riveted ribs & stringers when ripped open
 box(tearAnchor,new T.MeshStandardMaterial({color:0x0d141c,roughness:.92}),0,0,-.34,1.95,1.58,.48)
 for(const rx of [-.65,0,.65])box(tearAnchor,lightSteel,rx,0,-.22,.09,1.50,.18)
 for(const ry of [-.46,.46])box(tearAnchor,lightSteel,0,ry,-.22,1.88,.09,.18)
 // Sharp 90-degree riveted cutout frame & glass
 box(tearAnchor,darkSteel,0,0,.02,1.65,1.35,.09)
 box(tearAnchor,glassDark,0,0,.06,1.36,1.06,.05)
 // **Animated tearPanel aluminum skin flaps** hinging violently outward at 37.85s
 const tearPanel=group(tearAnchor,0,0,.09)
 tearPanel.name='tearPanel'
 const flapL=group(tearPanel,-.82,0,0)
 box(flapL,aluPlain,.42,0,0,.84,1.22,.055)
 const flapR=group(tearPanel,.82,0,0)
 box(flapR,aluPlain,-.42,0,0,.84,1.22,.055)

 // In-world glowing **purple -> magenta -> hot yellow-orange corner stress overlay** (B-detail.jpg style!)
 const stressOverlay=createCornerStressOverlay()
 const stressMat=new T.MeshBasicMaterial({
  map:stressOverlay.tex,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.NormalBlending
 })
 const stressPlane=mesh(tearAnchor,new T.PlaneGeometry(3.3,2.75),stressMat,0,0,.11)
 stressPlane.visible=false

 // Hoist chains & yellow lifting sling straps wrapping the 5.9-unit fuselage
 const slingL=group(cast,-6.2,0,TZ),slingR=group(cast,6.2,0,TZ)
 const chainL=cyl(slingL,darkSteel,0,9.5,0,.085,1,.085,10)
 const chainR=cyl(slingR,darkSteel,0,9.5,0,.085,1,.085,10)
 const strapL=ring(comet,hazardStripe(),-6.2,0,0,3.02,.13);strapL.rotation.set(0,pi/2,0)
 const strapR=ring(comet,hazardStripe(),6.2,0,0,3.02,.13);strapR.rotation.set(0,pi/2,0)

 // Rising bubble instanced particles (scaled across the colossal 28-unit tank!)
 const bubbleGeo=new T.SphereGeometry(.095,10,8)
 const bubbleMat=new T.MeshPhysicalMaterial({color:0xe6faff,transparent:true,opacity:.68,roughness:.08,depthWrite:false})
 const bubbleCount=90
 const bubbles=new T.InstancedMesh(bubbleGeo,bubbleMat,bubbleCount)
 const rng=random(7712)
 const bSeeds=Array.from({length:bubbleCount},()=>[(rng()-.5)*21.0,rng(),(rng()-.5)*4.2+1.2,.45+rng()*.95])
 root.add(bubbles)

 // Fine translucent high-pressure water-jet spray cone bursting out at tear origin (37.85–40.3s)
 const spray=group(tearAnchor,0,0,.18)
 const sprayMat=new T.MeshStandardMaterial({color:0xe2f9ff,transparent:true,opacity:.48,roughness:.08})
 for(let i=0;i<72;i++){
  const a=i*tau/72+(rng()-.5)*.22,rad=.10+rng()*.82,zOut=.12+rng()*2.1
  const drop=ball(spray,sprayMat,Math.cos(a)*rad,Math.sin(a)*rad*.82,zOut,.018+rng()*.020,.018+rng()*.016,.075+rng()*.09)
  drop.rotation.y=Math.cos(a)*.25
 }
 spray.visible=false

 // --- HUMAN-SCALE HYDRAULIC PUMP STATION (world x=-9.6, z=2.9) ---
 const pump=group(cast,-9.6,0,2.9)
 pump.name='pumpConsole'
 box(pump,darkSteel,0,.78,0,1.42,1.56,.92,.04)
 box(pump,tankMat,0,1.66,.02,1.48,.24,.98,.03)
 // Heavy flanged steel feed pipe + curving rubber hose running back into tank front wall (z=-0.6)
 cyl(pump,darkSteel,0,.62,-1.85,.24,3.4,.24,18).rotation.x=pi/2
 for(const z of [-.52,-1.9,-3.3])cyl(pump,brassMat,0,.62,z,.34,.09,.34,18).rotation.x=pi/2
 stroke(pump,new T.MeshStandardMaterial({color:0x1b2024,roughness:.85}),.085,[.54,1.15,-.32],[1.05,.72,-1.35],[.82,.38,-2.55],[.38,.55,-3.48])
 // Rotating red cast-iron **valveWheel** positioned comfortably for `tech`
 const valveWheel=group(pump,-.28,1.42,.52)
 valveWheel.name='valveWheel'
 const rim=ring(valveWheel,redPaint,0,0,0,.34,.045)
 rim.rotation.x=0
 for(let i=0;i<4;i++){
  const sp=cyl(valveWheel,redPaint,0,0,0,.026,.66,.026,8)
  sp.rotation.z=i*pi/4
 }
 cyl(valveWheel,brassMat,0,0,-.08,.065,.18,.065,14).rotation.x=pi/2
 // Brass PSI pressure gauge atop console (shifted cleanly left so visible beside operator!)
 const psiStand=group(pump,-.58,2.14,.18)
 cyl(psiStand,brassMat,0,-.22,0,.04,.38,.04,12)
 cyl(psiStand,brassMat,0,.04,0,.28,.10,.28,26).rotation.x=pi/2
 mesh(psiStand,new T.CircleGeometry(.24,26),new T.MeshStandardMaterial({map:gaugeDial('PSI','8.25 MAX',.75),roughness:.35}),0,.04,.052)
 const psiNeedle=group(psiStand,0,.04,.058)
 box(psiNeedle,redPaint,0,.09,0,.016,.18,.01)
 // Crisp 4-digit mechanical cycle counter (`0000` -> `3057`)
 const cycleDisplay=createCycleDisplay()
 box(pump,darkSteel,.30,2.08,.08,.76,.36,.16,.02)
 mesh(pump,new T.PlaneGeometry(.68,.29),new T.MeshBasicMaterial({map:cycleDisplay.tex}),.30,2.08,.165)

 const dummy=new T.Object3D()
 const tempColor=new T.Color()

 function drive(t){
  // Colossal Comet lowers from gantry (y = 9.4) into water tank (y = 4.35) during 0.25–3.85s
  const lower=ease(.25,3.85,t)
  const hullY=9.4-5.05*lower
  comet.position.y=hullY
  const pumpPhase=t>23.1&&t<37.9?Math.sin((t-23.1)*3.4)*.5+.5:0
  const bulge=1+pumpPhase*.022
  comet.scale.set(1,bulge,bulge)
  // Hoist chains adjust length dynamically from winch drums (y=13.5) to fuselage top
  const topY=13.45,hookY=hullY+2.98
  const len=Math.max(.3,topY-hookY)
  for(const c of [chainL,chainR]){c.position.y=hookY+len/2;c.scale.y=len}

  // Rising/draining colossal water volume (up to 7.45 units deep!)
  const drain=ease(40.1,42.8,t)
  const fill=(7.25+.35*pumpPhase)*(1-drain)+.35*drain
  waterVol.scale.y=Math.max(.12,fill)
  waterVol.position.y=.48+Math.max(.12,fill)/2
  waterSurf.position.y=.48+fill
  const pos=surfGeo.attributes.position
  for(let i=0;i<pos.count;i++){
   const x=surfBase[i*3],z=surfBase[i*3+2]
   pos.setY(i,Math.sin(x*.55+t*3.1)*Math.cos(z*.78-t*2.4)*(.09+.14*pumpPhase))
  }
  pos.needsUpdate=true;surfGeo.computeVertexNormals()
  waterSurf.visible=drain<.97
  waterVol.visible=drain<.97

  // Rising air bubbles
  const bubbleActive=(t>3.4&&t<6.5)||(t>23.1&&t<40.0)
  bubbles.visible=bubbleActive
  if(bubbleActive){
   const speed=t>37.8?1.45:.72
   for(let i=0;i<bubbleCount;i++){
    const [bx,phase,bz,sc]=bSeeds[i]
    const u=(phase+t*speed)%1
    dummy.position.set(bx,.8+u*Math.max(.5,fill-.6),bz+Math.sin(t*3.8+i)*.18)
    dummy.scale.setScalar(sc*(.55+u*.75))
    dummy.updateMatrix()
    bubbles.setMatrixAt(i,dummy.matrix)
   }
   bubbles.instanceMatrix.needsUpdate=true
  }

  // Glowing purple -> magenta -> orange corner stress wave + jagged cracks + violent rip!
  const stressBuild=ease(33.2,37.85,t)
  const rip=ease(37.85,38.45,t)
  flapL.rotation.y=-rip*1.42
  flapR.rotation.y=rip*1.52
  stressPlane.visible=t>33.0&&t<45.2
  if(stressPlane.visible)stressOverlay.update(stressBuild,t>37.85)
  spray.visible=t>37.85&&t<40.35
  if(spray.visible){
   const su=(t-37.85)/.85
   spray.scale.setScalar(.85+Math.min(1.65,su))
   spray.rotation.z=t*2.1
  }

  // Pump valve wheel rotation + mechanical cycle counter (`0000` -> `3057`)
  const valveTurn=ease(23.1,24.4,t)*4.0+ease(25.2,26.8,t)*2.8+ease(40.1,41.6,t)*-4.4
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
  tempColor.setHex(t>37.9?0x4298ae:0x217e9b)
  waterMat.color.copy(tempColor)
 }

 return {
  root,comet,waterSurf,valveWheel,tearPanel,flapL,tearAnchor,psiNeedle,frontGlass,rail,
  drive,
  bounds:{
   tankBack:[0,4.45,-9.8],
   tankLeft:[-14.35,4.45,-5.2],
   tankRight:[14.35,4.45,-5.2],
   console:[-9.6,.85,2.9]
  }
 }
}
