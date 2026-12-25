import {T,V,group,box,ball,cyl,rod,ring,mesh,stroke,pi,tau,ease,random} from './king/studio.js'
import {pbrMat,enamelMat,aluminumSkin,corrugatedSteel,hazardStripe,blueprintSheet,gaugeDial,createStressSheet,createDiamondPlateTexture,apronTexture,softCloudTexture,blackSmokeTexture,fireballTexture,leafCanopyTexture,applyHdr} from './textures.js'
import {relief} from './studio/environment.js'

const S=Math.sin,C=Math.cos
const darkSteel=enamelMat(0x232d37,.44,.76)
const lightSteel=enamelMat(0x52616e,.48,.68)
const brassMat=applyHdr(new T.MeshStandardMaterial({color:0xdeb04a,roughness:.24,metalness:.88}),1.38)
const redMat=enamelMat(0xc92b28,.32,.25)
const glassDark=applyHdr(new T.MeshStandardMaterial({color:0x10283d,roughness:.09,metalness:.78}),1.45)

function makeSweptFin(parent,mat,span,rootChord,tipChord,sweep,thick=.18){
 const sh=new T.Shape()
 sh.moveTo(-rootChord*.45,0)
 sh.lineTo(rootChord*.55,0)
 sh.lineTo(sweep+tipChord*.45,span)
 sh.lineTo(sweep-tipChord*.55,span)
 sh.closePath()
 const geo=new T.ExtrudeGeometry(sh,{depth:thick,bevelEnabled:true,bevelThickness:.032,bevelSize:.026,bevelSegments:2})
 geo.translate(0,0,-thick/2)
 return mesh(parent,geo,mat)
}

function buildTreeGrove(parent,rnd){
 const leafTex=leafCanopyTexture()
 const leaves=new T.MeshStandardMaterial({map:leafTex,roughness:.96,alphaTest:.46,side:T.DoubleSide})
 const bark=new T.MeshStandardMaterial({color:0x4e392a,roughness:.96})
 const crowns=[],trunks=[],tmp=new T.Object3D()
 const stem=(a,b,r)=>{
  const d=b.clone().sub(a)
  tmp.position.lerpVectors(a,b,.5)
  tmp.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize())
  tmp.scale.set(r,d.length(),r);tmp.updateMatrix();trunks.push(tmp.matrix.clone())
 }
 const palette=[0x4d7928,0x5f8532,0x3c692e,0x355c2f,0x729832,0x49712c]
 function tree(x,y,z,h){
  const tint=new T.Color(palette[Math.floor(rnd()*palette.length)])
  const root=V(x,y-.15,z),joint=V(x+.08,y+.36*h,z)
  stem(root,joint,h*.034)
  for(let k=0;k<7;k++){
   const a=k*2.4+x,r=(.12+rnd()*.16)*h*(1-k*.075)
   const tip=V(x+C(a)*r,y+h*(.46+k*.07),z+S(a)*r)
   stem(joint,tip,h*.016)
   for(let j=0;j<3;j++){
    tmp.position.copy(tip)
    tmp.rotation.set((rnd()-.5)*1.25,j*pi/3+rnd()*.5,rnd()*2)
    const s=h*(.36+rnd()*.24)
    tmp.scale.set(s,s*.90,1);tmp.updateMatrix()
    crowns.push([tmp.matrix.clone(),tint.clone().multiplyScalar(.58+.14*k+.36*rnd())])
   }
  }
 }
 // Wide perimeter tree line flanking the towering hangar & distant hills
 for(let i=0;i<30;i++){
  const tx=-86+6.2*i
  if(tx>-32&&tx<34)continue
  tree(tx,0,-38-rnd()*14,8+rnd()*10)
 }
 for(const [tx,tz,h] of [[-32,-12,11.5],[-36,-2,9.8],[-28,12,8.8],[34,-12,11.2],[38,-2,9.5],[32,10,9.2]])tree(tx,0,tz,h)
 const canopy=new T.InstancedMesh(new T.PlaneGeometry(),leaves,crowns.length)
 crowns.forEach(([mat,tint],i)=>{canopy.setMatrixAt(i,mat);canopy.setColorAt(i,tint)})
 canopy.receiveShadow=true
 const wood=new T.InstancedMesh(new T.CylinderGeometry(.32,1,1,7),bark,trunks.length)
 trunks.forEach((m,i)=>wood.setMatrixAt(i,m))
 parent.add(wood,canopy)
}

// Dense macro gravel pebbles & grass tufts along concrete apron edges (B439.jpg realism!)
function buildGroundClutter(parent,rnd){
 const stone=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.93}),2400)
 const blade=new T.InstancedMesh(new T.ConeGeometry(1,1,3),new T.MeshStandardMaterial({roughness:.95}),1800)
 const q=new T.Object3D()
 const stonePalette=[0x8c7f72,0x766e68,0x9e9082,0x635d5c,0xa8a096,0x7d6558]
 for(let i=0;i<stone.count;i++){
  const band=i%3
  const x=(rnd()-.5)*66+2
  const z=band===0?11.5+rnd()*4.2:band===1?4.0+rnd()*2.2:-12.8+rnd()*2.5
  const h=.028+.082*rnd()
  q.position.set(x,.010,z)
  q.scale.set(h*1.5,h*.62,h*1.12)
  q.rotation.set(rnd()*.5,rnd()*tau,rnd()-.5)
  q.updateMatrix();stone.setMatrixAt(i,q.matrix)
  stone.setColorAt(i,new T.Color(stonePalette[Math.floor(rnd()*stonePalette.length)]).multiplyScalar(.55+rnd()*.75))
 }
 for(let i=0;i<blade.count;i++){
  const side=i%2?1:-1
  const x=(rnd()-.5)*72+2
  const z=side>0?13.2+rnd()*6.2:-14.5-rnd()*5.2
  const h=.12+.32*rnd()
  q.position.set(x,h*.42,z)
  q.scale.set(.032,h,.042)
  q.rotation.set((rnd()-.5)*.28,rnd()*tau,(rnd()-.5)*.28)
  q.updateMatrix();blade.setMatrixAt(i,q.matrix)
  blade.setColorAt(i,new T.Color(0x6c9632).multiplyScalar(.48+rnd()*.95))
 }
 stone.receiveShadow=true;blade.receiveShadow=true
 parent.add(stone,blade)
}

export function buildAirfield(room,cast){
 const rng=random(1954)
 const concrete=new T.MeshStandardMaterial({map:apronTexture(),...relief('stone',12,8),roughness:.84})
 const asphalt=pbrMat('asphalt_02',0x898e94,20,10,{reliefType:'stone',bump:.035,roughness:.88})
 const plaster=pbrMat('plastered_wall_02',0xd8d0c2,6,3,{reliefType:'stone',bump:.028,roughness:.84})
 const wood=pbrMat('wood_table_worn',0xb88c5e,2,1,{reliefType:'oak',bump:.024,roughness:.72})
 const rusty=pbrMat('rusty_metal',0xc4a28a,2,2,{reliefType:'steel',bump:.032,roughness:.66,metalness:.52})
 const hangarWall=corrugatedSteel('#647480')
 const roofSteel=corrugatedSteel('#43505a')
 const deckMat=createDiamondPlateTexture()

 // --- SUN-DRENCHED DISPLACED BRITISH LANDSCAPE (420 x 420) ---
 const meadow=new T.MeshStandardMaterial({color:0x86ba5c,roughness:.97,vertexColors:true})
 const terrainGeo=new T.PlaneGeometry(420,420,130,130);terrainGeo.rotateX(-pi/2)
 const tv=terrainGeo.attributes.position,tcols=[]
 for(let i=0;i<tv.count;i++){
  const x=tv.getX(i),z=tv.getZ(i),r=Math.hypot(x*.76,z)
  const h=Math.max(0,Math.min(1,(r-52)/58))
  const w=.78+.12*C(x*.13+z*.09)+.10*S(z*.28+x*.2)+.08*rng()
  tcols.push(w,w,w)
  tv.setY(i,-.20+h*(18+11*S(x*.052+z*.038)+6.5*C(z*.10)+3.5*C(x*.09)))
 }
 terrainGeo.setAttribute('color',new T.Float32BufferAttribute(tcols,3));terrainGeo.computeVertexNormals()
 const terrain=mesh(room,terrainGeo,meadow);terrain.receiveShadow=true

 // Wide weathered concrete apron & distant asphalt runway
 const apron=box(room,concrete,2,-.12,-4,68,.24,38);apron.receiveShadow=true
 box(room,asphalt,0,-.15,-36,160,.24,22).receiveShadow=true

 // Crisp yellow taxiway stripes & painted bay markings (diagonal leading lines!)
 const yellowLine=new T.MeshStandardMaterial({color:0xebb42a,roughness:.74})
 box(room,yellowLine,2,.008,8.5,62,.012,.22)
 box(room,yellowLine,2,.008,11.2,62,.012,.12)
 box(room,yellowLine,18,.008,-12.5,14,.012,.20)
 for(const bx of [-16.5,12.2,23.2])box(room,yellowLine,bx,.008,6.1,4.8,.012,.10)

 // Reflective wet concrete puddle near tank drain (high-contrast sky reflection!)
 const puddle=mesh(room,new T.CircleGeometry(3.2,32),new T.MeshPhysicalMaterial({
  color:0x223646,roughness:.05,metalness:.28,clearcoat:.96,clearcoatRoughness:.04,transparent:true,opacity:.52
 }),1.8,.010,2.8)
 puddle.rotation.x=-pi/2;puddle.scale.set(1.85,.72,1)

 // Realistic alpha-tested tree grove + 4,200 gravel pebbles & grass tufts
 buildTreeGrove(room,rng)
 buildGroundClutter(room,rng)

 // Distant 1954 Farnborough Control Tower + rotating radar dish
 const tower=group(room,-34,0,-34)
 box(tower,plaster,0,7.5,0,5.8,15.0,5.4)
 box(tower,darkSteel,0,15.8,0,6.8,2.0,6.4)
 box(tower,glassDark,0,15.9,3.26,6.0,1.4,.12)
 box(tower,darkSteel,0,17.0,0,7.4,.55,7.0)
 const radarDish=group(tower,0,18.4,0)
 cyl(radarDish,darkSteel,0,-.6,0,.22,1.2,.26,12)
 box(radarDish,enamelMat(0xdce2e6,.3,.7),0,.25,0,3.6,1.0,.18,.06)

 // Windsock mast (far left background)
 const mast=group(room,-24,0,6)
 cyl(mast,darkSteel,0,4.8,0,.09,9.6,.12,10)
 const sock=group(mast,0,9.4,0)
 for(let s=0;s<4;s++)cyl(sock,s%2?0xffffff:0xd63626,.38+s*.54,0,0,.26-s*.04,.54,.22-s*.04,14).rotation.z=pi/2

 // Lived-in airfield clutter: 55-gallon drums, crates & wheel chocks
 for(const [dx,dz,c] of [[-12.8,-.6,0xb8362a],[-13.7,.4,0x2b6288],[27.6,-4.2,0xd49a2a],[28.5,-3.2,0xb8362a]]){
  cyl(room,enamelMat(c,.46,.52),dx,.52,dz,.36,1.04,.36,18)
  for(const ry of [.20,.52,.84])ring(room,darkSteel,dx,ry,dz,.37,.02)
 }
 for(const [cx,cz,w,h,d] of [[-20.5,-2.4,1.6,1.2,1.2],[27.8,-6.8,1.8,1.3,1.3]]){
  box(room,wood,cx,h/2,cz,w,h,d,.03)
  box(room,wood,cx,h/2,cz+d/2+.025,w,.12,.05)
 }

 // --- TOWERING 1954 RAE STRUCTURAL TEST HANGAR (z = -22.5, height 18.5!) ---
 const hangar=group(room,0,0,-22.5)
 // Left wing wall & center pier framing wide open Bay 5 (x in [10, 26])
 box(hangar,plaster,-11.0,3.2,0,42.0,6.4,.75)
 box(hangar,hangarWall,-11.0,12.2,0,42.0,11.6,.65)
 // Right flank wall past Bay 5
 box(hangar,plaster,30.5,3.2,0,9.0,6.4,.75)
 box(hangar,hangarWall,30.5,12.2,0,9.0,11.6,.65)
 // Structural concrete buttress pilasters
 for(const px of [-28,-20,-12,-4,4,9.8,26.2,33.5])box(hangar,plaster,px,9.0,.48,.78,18.0,.72)
 // Upper lintel above Bay 5 opening & deep interior shell (16 units deep!)
 box(hangar,hangarWall,18.0,15.6,0,17.2,5.6,.68)
 box(hangar,plaster,18.0,9.0,-13.5,20.0,18.0,.62)
 box(hangar,roofSteel,18.0,18.2,-6.8,20.4,.55,14.8)
 for(const sx of [8.2,27.8])box(hangar,plaster,sx,9.0,-6.8,.55,18.0,14.2)
 // Diagonal steel Warren roof trusses spanning Bay 5
 for(const tz of [-1.8,-5.8,-9.8]){
  rod(hangar,darkSteel,V(8.6,14.8,tz),V(27.4,14.8,tz),.14)
  rod(hangar,darkSteel,V(8.6,17.2,tz),V(27.4,17.2,tz),.14)
  for(let bx=9.0;bx<26.8;bx+=2.2){
   rod(hangar,darkSteel,V(bx,14.8,tz),V(bx+1.1,17.2,tz),.075)
   rod(hangar,darkSteel,V(bx+1.1,17.2,tz),V(bx+2.2,14.8,tz),.075)
  }
 }
 // Hangar cornice roof fascia
 box(hangar,roofSteel,2.0,18.4,-.2,68.0,.75,1.6)
 // Warm glowing industrial pendant lamps inside Bay 5 (warm vs cool shadow contrast!)
 const lampGlow=new T.MeshBasicMaterial({color:0xfff1c4})
 for(const lx of [13.5,18.0,22.5]){
  rod(hangar,darkSteel,V(lx,17.0,-4.5),V(lx,12.2,-4.5),.055)
  cyl(hangar,darkSteel,lx,11.95,-4.5,.28,.52,.88,18)
  ball(hangar,lampGlow,lx,11.6,-4.5,.32,.24,.32)
  const pt=new T.PointLight(0xffd088,42,32);pt.position.set(lx,11.2,-4.5);hangar.add(pt)
 }
 // Tall multi-pane industrial clerestory windows across hangar facade
 const winPane=new T.MeshStandardMaterial({color:0x3f647e,emissive:0xffdfa6,emissiveIntensity:.16,roughness:.18,metalness:.62})
 for(const wx of [-24,-16,-8,0,6.6,30.5]){
  box(hangar,winPane,wx,11.8,.38,4.6,5.2,.10)
  for(const dx of [-1.5,0,1.5])box(hangar,darkSteel,wx+dx,11.8,.46,.14,5.3,.14)
  for(const dy of [-1.7,0,1.7])box(hangar,darkSteel,wx,11.8+dy,.46,4.7,.14,.14)
 }
 // Crisp RAE Farnborough 1954 banner over Bay 5
 const signTex=document.createElement('canvas');signTex.width=768;signTex.height=128
 const sg=signTex.getContext('2d')
 sg.fillStyle='#1d3146';sg.fillRect(0,0,768,128)
 sg.strokeStyle='#e0b03b';sg.lineWidth=8;sg.strokeRect(6,6,756,116)
 sg.fillStyle='#f4f0e2';sg.font='bold 40px "DejaVu Sans",sans-serif';sg.textAlign='center'
 sg.fillText('R.A.E. FARNBOROUGH · 1954',384,78)
 const signMat=new T.MeshStandardMaterial({map:new T.CanvasTexture(signTex),roughness:.5})
 signMat.map.colorSpace=T.SRGBColorSpace
 box(hangar,signMat,18.0,13.6,.48,11.2,1.86,.14)
 // Sliding corrugated hangar doors parked open flanking Bay 5
 for(const dx of [10.4,25.6])box(hangar,corrugatedSteel('#4f5c66'),dx,6.4,.44,2.1,12.8,.28)

 // --- ZONE 2: HIGH-ALTITUDE STRATOSPHERE & DISTANT TWIN COMET 1 EXPLOSIONS (y = 64, z = -54) ---
 const skyZone=group(cast,-1.0,64.0,-54.0)
 const cloudTex=softCloudTexture()
 const smokeTex=blackSmokeTexture()
 const fireTex=fireballTexture()
 // Vast sunlit cumulus cloud blanket FAR BELOW the jets in `room` (zero hangar/ground visible + environmentAudit green!)
 const roomCloudMat=new T.MeshStandardMaterial({
  map:cloudTex,transparent:true,opacity:.90,roughness:.98,depthWrite:false,side:T.DoubleSide,
  emissive:0xdbe8f5,emissiveIntensity:.38
 })
 const roomClouds=group(room,-1.0,50.0,-64.0)
 for(let c=0;c<24;c++){
  const cl=group(roomClouds,(rng()-.5)*128,(rng()-.5)*9.0-2.0,(rng()-.5)*46)
  for(let p=0;p<3;p++){
   const bill=mesh(cl,new T.PlaneGeometry(24+rng()*14,9+rng()*5),roomCloudMat,(p-1)*9.5,rng()*1.4,p*.6)
   bill.receiveShadow=true
   bill.rotation.x=-pi*.14
   bill.rotation.z=(rng()-.5)*.08
  }
 }
 // Distant wispy high-altitude cirrus streaks in `cast` for parallax speed
 const cloudMat=new T.MeshBasicMaterial({map:cloudTex,transparent:true,depthWrite:false,side:T.DoubleSide,opacity:.55})
 for(let c=0;c<8;c++){
  mesh(skyZone,new T.PlaneGeometry(18+rng()*10,4.5+rng()*2.5),cloudMat,(rng()-.5)*64,(rng()-.5)*9-6.5,-16-rng()*18)
 }

 function makeFlyingComet(scale=1){
  const jet=group(skyZone);jet.scale.setScalar(scale)
  const alu=aluminumSkin(false,false),aluP=aluminumSkin(false,false)
  const prof=[[0.01,-7.4],[0.62,-6.7],[1.32,-5.3],[1.65,-3.6],[1.65,3.6],[1.38,5.5],[0.56,6.9],[0.01,7.4]]
  const g=new T.LatheGeometry(prof.map(([r,y])=>new T.Vector2(r,y)),40)
  g.rotateZ(-pi/2)
  mesh(jet,g,alu)
  box(jet,enamelMat(0x14325c,.38,.25),0.2,.24,1.61,9.4,.26,.08)
  box(jet,enamelMat(0xe0b03b,.35,.38),0.2,.40,1.60,9.4,.06,.08)
  for(const sz of [-1,1]){
   const w=makeSweptFin(jet,aluP,8.6,4.5,1.55,3.4,.26)
   w.rotation.x=sz>0?pi/2:-pi/2;w.position.set(-.3,-.30,sz*1.12)
   cyl(jet,darkSteel,-1.85,-.32,sz*2.18,.36,1.45,.32,18).rotation.z=pi/2
   const tp=makeSweptFin(jet,aluP,3.4,2.0,.82,1.3,.16)
   tp.rotation.x=sz>0?pi/2:-pi/2;tp.position.set(5.1,.42,sz*.55)
  }
  const fin=makeSweptFin(jet,aluP,3.6,2.9,1.05,1.55,.22)
  fin.position.set(4.8,1.05,0)
  box(jet,enamelMat(0x14325c,.4,.25),6.0,2.72,0,1.9,.72,.28).rotation.z=-.38
  box(jet,glassDark,-5.5,.88,0,1.15,.55,1.35,.06)
  for(let i=0;i<6;i++)box(jet,glassDark,-3.2+i*1.28,.24,1.62,.56,.56,.08)
  const trailMat=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.32,depthWrite:false})
  for(const sz of [-1,1])rod(jet,trailMat,V(3.8,-.32,sz*2.18),V(28,-.32,sz*2.18),.28)
  return jet
 }

 // Extreme multi-layer explosion & billowing black-smoke plume rig (attached directly inside skyZone!)
 function makeExplosionRig(seed){
  const er=random(seed)
  const root=group(skyZone)
  root.visible=false
  // 1. Blinding incandescent fireball core (billboards + emissive glowing sphere)
  const coreMat=new T.MeshBasicMaterial({color:0xfff2c2,transparent:true,opacity:.95,depthWrite:false})
  const core=ball(root,coreMat,0,0,0,1.0,1.0,1.0)
  const fireMat=new T.MeshBasicMaterial({map:fireTex,transparent:true,opacity:.96,depthWrite:false,side:T.DoubleSide})
  const fireGroup=group(root)
  for(let i=0;i<6;i++){
   const p=mesh(fireGroup,new T.PlaneGeometry(3.2+er()*2.0,3.2+er()*2.0),fireMat,(er()-.5)*1.1,(er()-.5)*.9,(er()-.5)*.9)
   p.rotation.set((er()-.5)*.5,(er()-.5)*pi*.6,er()*tau)
  }
  // 2. Expanding fiery shockwave blast ring
  const shockMat=new T.MeshBasicMaterial({color:0xffd890,transparent:true,opacity:.85,depthWrite:false,side:T.DoubleSide})
  const shock=ring(root,shockMat,0,0,0,.9,.12)
  // 3. 24 billowing thick soot-BLACK & charcoal smoke clouds (sized crisp against blue stratosphere!)
  const smokeMat=new T.MeshBasicMaterial({map:smokeTex,transparent:true,opacity:.94,depthWrite:false,side:T.DoubleSide})
  const smokeGroup=group(root)
  const smokeData=[]
  for(let i=0;i<24;i++){
   const sm=mesh(smokeGroup,new T.PlaneGeometry(2.8+er()*2.2,2.5+er()*2.0),smokeMat,0,0,0)
   sm.rotation.z=er()*tau
   const ang=er()*tau,rad=.4+er()*2.0
   smokeData.push({
    m:sm,
    vx:Math.cos(ang)*rad+2.2+er()*3.2,
    vy:Math.sin(ang)*rad*.65+1.2+er()*2.2,
    vz:(er()-.5)*1.6,
    rot:(er()-.5)*2.0,
    sc:.45+er()*.62,
    delay:er()*.22
   })
  }
  // 4. 8 jagged aluminum hull/wing shards + fiery spark streaks blasting radially
  const shardMat=aluminumSkin(false,false)
  const sparkMat=new T.MeshBasicMaterial({color:0xffa032})
  const debris=[]
  for(let i=0;i<8;i++){
   const a=i*tau/8+er()*.4,spd=5.5+er()*6.0
   const sh=box(root,shardMat,0,0,0,1.1+er()*.9,.7+er()*.6,.12)
   const sp=box(root,sparkMat,0,0,0,.9,.12,.12)
   debris.push({
    sh,sp,
    vx:Math.cos(a)*spd,
    vy:Math.sin(a)*spd*.85+2.0,
    vz:(er()-.5)*spd*.6,
    rx:3+er()*5,ry:2+er()*4,rz:3+er()*5
   })
  }
  function update(dt,origin){
   if(dt<=0){root.visible=false;return}
   root.visible=true
   root.position.copy(origin)
   // Rapid blinding flash -> expanding orange fireball -> dark thick smoke takeover
   const flash=ease(0,.16,dt)
   const fireFade=1-ease(.32,1.65,dt)
   core.scale.setScalar(.5+flash*1.85)
   coreMat.opacity=Math.max(0,1-ease(.08,.55,dt))
   fireGroup.visible=fireFade>.01
   fireGroup.scale.setScalar(.45+ease(0,.50,dt)*1.05+dt*.22)
   fireMat.opacity=fireFade*.98
   // Shockwave ring expands aggressively then fades
   const sw=ease(0,.68,dt)
   shock.scale.setScalar(.7+sw*4.4)
   shock.rotation.set(pi*.42,.15,0)
   shockMat.opacity=Math.max(0,(1-sw)*.88)
   // Billowing black smoke erupts fast and keeps growing as crisp dark soot trail
   for(const d of smokeData){
    const u=Math.max(0,dt-d.delay)
    d.m.visible=u>0
    if(!d.m.visible)continue
    const grow=d.sc*(.40+ease(0,.58,u)*1.15+u*.32)
    d.m.scale.setScalar(grow)
    d.m.position.set(d.vx*u,d.vy*u-.45*u*u,d.vz*u)
    d.m.rotation.z=d.rot*u
   }
   smokeMat.opacity=Math.min(.96,ease(0,.22,dt)*1.05)
   // Shards & hot orange sparks fly wildly outward
   for(const b of debris){
    b.sh.position.set(b.vx*dt,b.vy*dt-2.8*dt*dt,b.vz*dt)
    b.sh.rotation.set(b.rx*dt,b.ry*dt,b.rz*dt)
    b.sp.position.set(b.vx*dt*1.35,b.vy*dt*1.35-1.9*dt*dt,b.vz*dt*1.35)
    b.sp.rotation.set(0,0,Math.atan2(b.vy-3.8*dt,b.vx))
    b.sp.visible=dt<1.3
   }
  }
  return {root,update}
 }

 const jetA=makeFlyingComet(.48),jetB=makeFlyingComet(.38)
 jetB.position.set(6.4,4.0,-13.5)
 const expA=makeExplosionRig(9101)
 const expB=makeExplosionRig(9202)
 const expOriginA=V(),expOriginB=V()

 // --- ZONE 3: FACTORY STATIC PROOF BENCH (x=-16.5, z=4.6) ---
 const factoryBench=group(cast,-16.5,0,4.6)
 factoryBench.name='factoryBench'
 for(const lx of [-1.35,1.35])for(const lz of [-.52,.52])box(factoryBench,darkSteel,lx,.53,lz,.12,1.06,.12)
 box(factoryBench,wood,0,1.12,0,3.0,.14,1.30,.025)
 const bpMat=new T.MeshStandardMaterial({map:blueprintSheet(),roughness:.82})
 box(factoryBench,bpMat,-.48,1.20,.12,1.28,.02,.90)
 const ringMount=group(factoryBench,.72,1.56,-.28)
 ring(ringMount,aluminumSkin(false,false),0,0,0,.46,.078).rotation.x=0
 for(const sx of [-1,1])rod(ringMount,brassMat,V(sx*.68,0,0),V(sx*.46,0,0),.048)
 // Brass **factoryGauge** dial stand facing camera (+Z)
 const factoryGauge=group(factoryBench,.72,1.68,.24)
 factoryGauge.name='factoryGauge'
 cyl(factoryGauge,brassMat,0,-.28,0,.042,.48,.042,14)
 cyl(factoryGauge,brassMat,0,.04,0,.29,.09,.29,28).rotation.x=pi/2
 mesh(factoryGauge,new T.CircleGeometry(.25,28),new T.MeshStandardMaterial({map:gaugeDial('STATIC','16,000 OK',.85),roughness:.35}),0,.04,.048)
 const factoryNeedle=group(factoryGauge,0,.04,.054)
 box(factoryNeedle,redMat,0,.09,0,.018,.18,.012)
 // Red toolbox & warm brass desk lamp
 box(factoryBench,redMat,-1.12,1.33,-.32,.48,.30,.30,.02)
 cyl(factoryBench,brassMat,-1.12,1.32,.10,.085,.25,.095,12)
 ball(factoryBench,lampGlow,-1.12,1.48,.10,.095)
 const fLight=new T.PointLight(0xffd28c,8,8);fLight.position.set(-1.12,1.68,.25);factoryBench.add(fLight)
 // Pegboard wall behind bench
 box(room,rusty,-16.5,2.4,1.2,3.4,1.8,.10)
 for(let wi=0;wi<5;wi++)box(room,darkSteel,-17.5+wi*.5,2.4,1.28,.07,.58,.04)

 // --- FORENSIC SEABED WRECKAGE TABLE (x=12.2, z=4.5) ---
 const wreckTable=group(cast,12.2,0,4.5)
 wreckTable.name='wreckTable'
 for(const lx of [-1.15,1.15])for(const lz of [-.48,.48])box(wreckTable,darkSteel,lx,.52,lz,.12,1.04,.12)
 box(wreckTable,wood,0,1.10,0,2.6,.14,1.25,.025)
 const shard=group(wreckTable,-.08,1.34,.02)
 shard.rotation.set(-.34,.18,.08)
 box(shard,aluminumSkin(true,true),0,0,0,1.52,.06,.88,.015)
 box(shard,glassDark,-.16,.038,0,.46,.03,.38)
 box(shard,redMat,.12,.044,.16,.24,.025,.05).rotation.y=.72
 for(let r=0;r<3;r++)ring(wreckTable,new T.MeshStandardMaterial({color:0xb59b6d,roughness:.92}),.88,1.19+r*.04,.24,.18,.025)

 // --- ZONE 4A: 3D PRESSURIZED COMET CABIN CUTAWAY (elevated cleanly on steel cradles, zero floor/bench overlap!) ---
 const cabinGroup=group(cast,19.2,2.60,-0.5)
 cabinGroup.name='cabinCutaway'
 // Grounded dark-steel display cradles (from y = 0 up to barrel floor)
 for(const cx of [-1.05,1.05])for(const cz of [-1.05,1.05])box(cabinGroup,darkSteel,cx,-2.02,cz,.16,1.16,.16)
 // Curved half-barrel riveted fuselage shell open toward +Z camera (radius 2.42, length 2.8)
 const cabGeo=new T.CylinderGeometry(2.42,2.42,2.8,40,1,true,pi*.35,pi*1.3)
 cabGeo.rotateZ(pi/2)
 const cabShell=mesh(cabinGroup,cabGeo,aluminumSkin(false,false))
 cabShell.material.side=T.DoubleSide
 // Structural curved ribs inside cabin (front/rear arches only — clear sightline to pax face!)
 for(const rx of [-1.25,1.25]){
  const rib=ring(cabinGroup,darkSteel,rx,0,0,2.36,.07)
  rib.rotation.y=pi/2
 }
 // Warm tan carpeted cabin floor + vintage passenger seat facing slightly camera-right
 box(cabinGroup,new T.MeshStandardMaterial({color:0x7e6448,roughness:.92}),0,-1.40,0,2.8,.16,2.8)
 const seat=group(cabinGroup,.15,-.95,-.32)
 box(seat,enamelMat(0x6e4a38,.86,.05),0,-.05,.18,.88,.22,.78,.04)
 box(seat,enamelMat(0x6e4a38,.86,.05),0,.55,-.24,.88,1.12,.22,.05)
 box(seat,new T.MeshStandardMaterial({color:0xebe2d0,roughness:.85}),0,.98,-.11,.68,.24,.04)
 // Square cabin window carved on back wall revealing crisp bright blue sky!
 box(cabinGroup,darkSteel,-.78,.35,-2.02,1.10,1.10,.14)
 box(cabinGroup,new T.MeshBasicMaterial({color:0x66c4f5}),-.78,.35,-1.92,.86,.86,.06)
 // Glowing outward pressure expansion ring placed cleanly at rear rib (zero obstruction across passenger face!)
 const cabinPulseMat=new T.MeshStandardMaterial({color:0x32d6f5,emissive:0xff5533,emissiveIntensity:.2,transparent:true,opacity:.78,roughness:.25})
 const cabinPulse=ring(cabinGroup,cabinPulseMat,-1.22,0,0,2.44,.065)
 cabinPulse.rotation.set(0,pi/2,0)

 // Balloon pump stand in foreground (x=16.8, z=4.9)
 const balloonStand=group(cast,16.8,0,4.9)
 balloonStand.name='balloonStand'
 for(const lx of [-.68,.68])for(const lz of [-.38,.38])box(balloonStand,darkSteel,lx,.45,lz,.10,.90,.10)
 box(balloonStand,wood,0,.96,0,1.6,.14,1.0,.025)
 const balloonBase=group(balloonStand,.28,1.04,.02)
 cyl(balloonBase,brassMat,0,.10,0,.095,.20,.12,16)
 const balloon=ball(balloonBase,new T.MeshPhysicalMaterial({color:0xe02826,roughness:.12,clearcoat:.92,clearcoatRoughness:.08}),0,.74,0,.40,.48,.40)
 balloon.name='balloon'
 cyl(balloonBase,redMat,0,.24,0,.06,.09,.04,12)
 stroke(balloonStand,darkSteel,.032,[-.34,1.04,.10],[-.12,1.12,.22],[.12,1.10,.12],[.28,1.10,.02])
 const handPump=group(balloonStand,-.34,1.02,.10)
 cyl(handPump,brassMat,0,.42,0,.068,.84,.068,16)
 box(handPump,darkSteel,0,.02,0,.28,.05,.20)
 const pumpPlunger=group(handPump,0,.92,0)
 cyl(pumpPlunger,darkSteel,0,-.16,0,.025,.42,.025,10)
 cyl(pumpPlunger,wood,0,.05,0,.048,.46,.048,12).rotation.z=pi/2

 // --- ZONE 4B: SIDE-BY-SIDE SQUARE vs OVAL TENSION FRAMES (x=24.0, z=4.6 — wide corridor from cabinCutaway!) ---
 const analogyBench=group(cast,24.0,0,4.6)
 analogyBench.name='analogyBench'
 for(const lx of [-2.12,2.12])for(const lz of [-.50,.50])box(analogyBench,darkSteel,lx,.44,lz,.12,.88,.12)
 box(analogyBench,wood,0,.94,0,4.6,.14,1.25,.025)
 const sheetSqTex=createStressSheet(true)
 const sheetOvTex=createStressSheet(false)
 function makeTensionFrame(localX,tex,isSquare){
  const fr=group(analogyBench,localX,1.68,-.02)
  box(fr,wood,0,-.64,0,1.38,.09,.13)
  box(fr,wood,0,.64,0,1.38,.09,.13)
  for(const sx of [-1,1])box(fr,wood,sx*.66,0,0,.09,1.34,.13)
  const sheet=mesh(fr,new T.PlaneGeometry(1.22,1.22),new T.MeshStandardMaterial({map:tex,roughness:.74,side:T.DoubleSide}),0,0,.025)
  sheet.name=isSquare?'sheetSquare':'sheetOval'
  const side=isSquare?-1:1
  const clamp=group(fr,side*.64,.54,0)
  clamp.name=isSquare?'clampSq':'clampOval'
  box(clamp,brassMat,0,.04,0,.20,.13,.18,.02)
  cyl(clamp,redMat,0,.24,0,.05,.32,.05,12)
  ball(clamp,brassMat,0,.42,0,.08)
  return {fr,sheet,clamp}
 }
 const sqObj=makeTensionFrame(-.82,sheetSqTex.tex,true)
 const ovObj=makeTensionFrame(.82,sheetOvTex.tex,false)
 box(analogyBench,darkSteel,0,1.02,.36,3.2,.04,.07)

 // --- ZONE 5: TRUE 1:1 MODERN OVAL-WINDOW JETLINER INSIDE TOWERING BAY 5 ---
 const modernBay=group(cast,18.0,0,-19.5)
 modernBay.name='modernBay'
 for(const cx of [-5.2,5.2]){
  box(modernBay,darkSteel,cx,.95,0,.85,1.9,5.8)
  ring(modernBay,hazardStripe(),cx,4.15,0,3.06,.16).rotation.set(0,pi/2,0)
 }
 // Rolling steel aircraft inspection platform (deck y = 1.45) putting `chief` at TRUE oval-window eye level!
 const platform=group(room,16.85,0,-15.25)
 platform.name='inspectionPlatform'
 const pDeck=box(platform,deckMat,0,1.38,0,2.8,.14,1.9);pDeck.receiveShadow=true
 for(const px of [-1.25,1.25])for(const pz of [-.82,.82])cyl(platform,darkSteel,px,.69,pz,.06,1.38,.06,10)
 for(const px of [-1.25,1.25])for(const pz of [-.82,.82])cyl(platform,darkSteel,px,.08,pz,.14,.16,.14,12)
 rod(platform,hazardStripe(),V(-1.32,2.45,-.86),V(1.32,2.45,-.86),.045)
 for(const px of [-1.25,0,1.25])cyl(platform,lightSteel,px,1.92,-.86,.038,1.06,.038,8)
 // Access steps on left flank of platform
 for(let st=0;st<4;st++)box(platform,deckMat,-1.65-.32*st,1.15-st*.28,0,.34,.06,1.1)

 // True 1:1 gleaming riveted aluminum modern fuselage section (radius = 2.95, length = 16.0!)
 const modHullGeo=new T.CylinderGeometry(2.95,2.95,16.0,56)
 modHullGeo.rotateZ(-pi/2)
 const modHull=mesh(modernBay,modHullGeo,aluminumSkin(false,false),0,4.15,0)
 modHull.castShadow=true;modHull.receiveShadow=true
 // Sleek horizontal nose-to-tail BOAC cheatline stripe along oval window line
 box(modernBay,enamelMat(0x14325c,.38,.25),0,4.42,2.92,15.8,.62,.08)
 box(modernBay,enamelMat(0xe0b03b,.35,.38),0,4.78,2.91,15.8,.12,.08)
 box(modernBay,enamelMat(0xe0b03b,.35,.38),0,4.06,2.91,15.8,.12,.08)

 // 5 Giant deeply recessed rounded OVAL windows (0.88 x 1.18 units!) + smooth cyan stress flow rings
 const ovalFlowRings=[]
 const flowMat=new T.MeshStandardMaterial({color:0x32d6f5,emissive:0x1cbbe0,emissiveIntensity:.95,roughness:.20})
 for(let i=0;i<5;i++){
  const wx=-4.4+i*2.2
  const wg=group(modernBay,wx,4.42,2.92)
  const bezel=ring(wg,darkSteel,0,0,.04,.46,.072);bezel.rotation.x=0;bezel.scale.set(.86,1.18,1)
  const pane=mesh(wg,new T.CircleGeometry(.44,32),new T.MeshStandardMaterial({color:0x163044,emissive:0xffdfa6,emissiveIntensity:.32,roughness:.09,metalness:.62}),0,0,.02)
  pane.scale.set(.84,1.16,1)
  box(wg,new T.MeshStandardMaterial({color:0x7a543e,roughness:.85}),0,-.14,.032,.32,.28,.02)
  const fl=ring(wg,flowMat,0,0,.08,.62,.032);fl.rotation.x=0;fl.scale.set(.90,1.22,1)
  ovalFlowRings.push(fl)
 }
 // Movable brass inspection caliper (`ovalWindow` hero prop!)
 const caliper=group(modernBay,-.35,4.42,3.08)
 caliper.name='ovalWindow'
 box(caliper,brassMat,0,.44,0,.58,.075,.075)
 box(caliper,brassMat,-.26,.12,0,.065,.64,.075)
 box(caliper,brassMat,.26,.12,0,.065,.64,.075)
 ball(caliper,redMat,0,.62,.04,.10)

 let lastPullSq=0,lastPullOv=0,lastTearSq=0,lastTearOv=0

 function drive(t){
  radarDish.rotation.y=t*.88
  // 1.25x re-synced timeline (duration = 55.667s)
  const fly=Math.max(0,t-6.4)
  const dtA=t-11.28
  const dtB=t-11.78
  const diveA=Math.max(0,dtA)
  const diveB=Math.max(0,dtB)
  const baseAX=-3.8+Math.sin(t*.40)*1.2+fly*.45
  const baseBX=6.4-fly*.30
  jetA.position.set(baseAX,-1.85*diveA*diveA,-1.5)
  jetA.rotation.z=Math.sin(t*1.05)*.055+ease(0,.95,diveA)*.68
  jetA.rotation.x=ease(0,.95,diveA)*.24
  jetB.position.set(baseBX,4.0-1.60*diveB*diveB,-13.5)
  jetB.rotation.z=Math.cos(t*.96)*.048-ease(0,.95,diveB)*.62
  jetB.rotation.x=ease(0,.95,diveB)*.20
  expOriginA.set(-3.8+Math.sin(11.28*.40)*1.2+(11.28-6.4)*.45,0,-1.5)
  expOriginB.set(6.4-(11.78-6.4)*.30,4.0,-13.5)
  expA.update(dtA,expOriginA)
  expB.update(dtB,expOriginB)

  // Factory proof gauge needle hits 16,000 OK during 14.9–17.2s
  const facDial=ease(14.88,17.2,t)
  factoryNeedle.rotation.z=.75*pi-facDial*(1.28*pi)

  // Cabin pressure & red balloon inflation pulsing together (39.2–41.9s)
  const puff=(Math.sin((t-39.2)*6.5)*.5+.5)*ease(39.0,39.5,t)*(1-ease(41.9,42.5,t))
  const baseB=1+.58*ease(39.2,41.5,t)*(1-ease(42.2,42.8,t))
  balloon.scale.set(.40*(baseB+puff*.12),.48*(baseB+puff*.12),.40*(baseB+puff*.12))
  balloon.position.y=.72+(baseB-1)*.28
  pumpPlunger.position.y=.92-.30*puff
  const cabInfl=1+((baseB-1)*.08+puff*.025)
  cabinPulse.scale.setScalar(cabInfl)
  cabinPulseMat.emissiveIntensity=ease(39.2,41.4,t)*(.45+.55*puff)

  // Measurable side-by-side **square vs oval tension sheets** (42.4–47.9s)
  const pull=ease(42.4,46.08,t)
  const tear=ease(46.04,46.92,t)
  lastPullSq=pull*.26
  lastPullOv=pull*.26
  lastTearSq=tear*.92
  lastTearOv=0
  sqObj.clamp.position.x=-.64-lastPullSq
  ovObj.clamp.position.x=.64+lastPullOv
  sqObj.sheet.rotation.z=-tear*.085
  sheetSqTex.update(pull,t>45.96)
  sheetOvTex.update(pull,false)

  // Modern oval-window inspection caliper & smooth cyan flow ring pulse (48.4–55.66s)
  const calSlide=ease(49.2,54.24,t)
  caliper.position.x=-.35+Math.sin(calSlide*pi*2)*.42
  caliper.position.y=4.42+Math.cos(calSlide*pi*2)*.24
  const glowPulse=ease(48.4,50.8,t)*(.68+.32*Math.sin(t*5.6))
  flowMat.emissiveIntensity=glowPulse*1.35
  ovalFlowRings.forEach((r,idx)=>{
   r.scale.set(.90+.065*Math.sin(t*4.4+idx*.6),1.22+.065*Math.sin(t*4.4+idx*.6),1)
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
  root:{hangar,skyZone,factoryBench,wreckTable,cabinGroup,balloonStand,analogyBench,modernBay},
  factoryGauge,factoryNeedle,balloon,pumpPlunger,cabinGroup,cabinPulse,
  sheetSquare:sqObj.sheet,
  sheetOval:ovObj.sheet,
  clampSq:sqObj.clamp,
  clampOval:ovObj.clamp,
  ovalWindow:caliper,
  drive,compare,
  obstacles:[
   {name:'factoryBench',node:factoryBench,size:[3.0,.16,1.30],offset:[0,1.12,0]},
   {name:'wreckTable',node:wreckTable,size:[2.6,.16,1.25],offset:[0,1.10,0]},
   {name:'balloonStand',node:balloonStand,size:[1.6,.14,1.0],offset:[0,.96,0]},
   {name:'cabinCutaway',node:cabinGroup,size:[2.8,2.8,4.0],offset:[0,-1.0,0]},
   {name:'analogyBench',node:analogyBench,size:[4.6,.16,1.25],offset:[0,.94,0]}
  ]
 }
}
