import {T,V,group,box,ball,cyl,rod,ring,mesh,stroke,pi,tau,ease,random} from './king/studio.js'
import {pbrMat,enamelMat,aluminumSkin,corrugatedSteel,hazardStripe,blueprintSheet,gaugeDial,createStressSheet,apronTexture,softCloudTexture,leafCanopyTexture,applyHdr} from './textures.js'
import {relief} from './studio/environment.js'

const S=Math.sin,C=Math.cos
const darkSteel=enamelMat(0x28323c,.42,.74)
const brassMat=applyHdr(new T.MeshStandardMaterial({color:0xdeb04a,roughness:.24,metalness:.88}),1.35)
const redMat=enamelMat(0xc92b28,.32,.25)
const glassDark=applyHdr(new T.MeshStandardMaterial({color:0x142b3f,roughness:.10,metalness:.72}),1.4)

// Helper: Extruded tapered swept airfoil wing or vertical tailfin (replaces blocky slabs!)
function makeSweptFin(parent,mat,span,rootChord,tipChord,sweep,thick=.08){
 const sh=new T.Shape()
 sh.moveTo(-rootChord*.45,0)
 sh.lineTo(rootChord*.55,0)
 sh.lineTo(sweep+tipChord*.45,span)
 sh.lineTo(sweep-tipChord*.55,span)
 sh.closePath()
 const geo=new T.ExtrudeGeometry(sh,{depth:thick,bevelEnabled:true,bevelThickness:.016,bevelSize:.014,bevelSegments:2})
 geo.translate(0,0,-thick/2)
 return mesh(parent,geo,mat)
}

// Helper: Instanced grove of realistic irregular alpha-tested trees (from assets/comet/outdoors.js)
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
 // Background tree line along airfield perimeter & hills (avoiding open sky flight window center)
 for(let i=0;i<26;i++)tree(-62+5*i,0,-26-rnd()*10,5+rnd()*8)
 for(const [tx,tz,h] of [[-15,-6,6.8],[-18,-1,5.6],[16,-5,7.2],[17.5,-1,6.0],[-22,5,6.5],[20,4,6.4]])tree(tx,0,tz,h)
 const canopy=new T.InstancedMesh(new T.PlaneGeometry(),leaves,crowns.length)
 crowns.forEach(([mat,tint],i)=>{canopy.setMatrixAt(i,mat);canopy.setColorAt(i,tint)})
 canopy.receiveShadow=true
 const wood=new T.InstancedMesh(new T.CylinderGeometry(.32,1,1,7),bark,trunks.length)
 trunks.forEach((m,i)=>wood.setMatrixAt(i,m))
 parent.add(wood,canopy)
}

// Helper: Instanced gravel pebbles & grass tuft blades along apron edges (B439.jpg / outdoors.js standard!)
function buildGroundClutter(parent,rnd){
 const stone=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.93}),1600)
 const blade=new T.InstancedMesh(new T.ConeGeometry(1,1,3),new T.MeshStandardMaterial({roughness:.95}),1400)
 const q=new T.Object3D()
 const stonePalette=[0x8c7f72,0x766e68,0x9e9082,0x635d5c,0xa8a096,0x7d6558]
 for(let i=0;i<stone.count;i++){
  const edge=i%2?1:-1
  const x=(rnd()-.5)*34
  const z=edge*(4.6+rnd()*2.2)+(edge<0?-4.2:0)
  const h=.024+.068*rnd()
  q.position.set(x,.008,z)
  q.scale.set(h*1.45,h*.62,h*1.08)
  q.rotation.set(rnd()*.5,rnd()*tau,rnd()-.5)
  q.updateMatrix();stone.setMatrixAt(i,q.matrix)
  stone.setColorAt(i,new T.Color(stonePalette[Math.floor(rnd()*stonePalette.length)]).multiplyScalar(.55+rnd()*.75))
 }
 for(let i=0;i<blade.count;i++){
  const side=i%2?1:-1
  const x=(rnd()-.5)*38
  const z=side*(5.8+rnd()*3.4)+(side<0?-3.2:0)
  const h=.09+.24*rnd()
  q.position.set(x,h*.42,z)
  q.scale.set(.026,h,.034)
  q.rotation.set((rnd()-.5)*.28,rnd()*tau,(rnd()-.5)*.28)
  q.updateMatrix();blade.setMatrixAt(i,q.matrix)
  blade.setColorAt(i,new T.Color(0x6c9632).multiplyScalar(.48+rnd()*.95))
 }
 stone.receiveShadow=true;blade.receiveShadow=true
 parent.add(stone,blade)
}

export function buildAirfield(room,cast){
 const rng=random(1954)
 const concrete=new T.MeshStandardMaterial({map:apronTexture(),...relief('stone',7,5),roughness:.85})
 const asphalt=pbrMat('asphalt_02',0x8d9196,14,9,{reliefType:'stone',bump:.032,roughness:.88})
 const plaster=pbrMat('plastered_wall_02',0xd8d2c6,4,2,{reliefType:'stone',bump:.025,roughness:.84})
 const wood=pbrMat('wood_table_worn',0xb88e62,2,1,{reliefType:'oak',bump:.022,roughness:.72})
 const rusty=pbrMat('rusty_metal',0xc4a28a,2,2,{reliefType:'steel',bump:.032,roughness:.66,metalness:.52})
 const hangarWall=corrugatedSteel('#667580')
 const roofSteel=corrugatedSteel('#46525c')

 // --- SUN-DRENCHED DISPLACED BRITISH LANDSCAPE ---
 const meadow=new T.MeshStandardMaterial({color:0x88bc5e,roughness:.97,vertexColors:true})
 const terrainGeo=new T.PlaneGeometry(340,340,120,120);terrainGeo.rotateX(-pi/2)
 const tv=terrainGeo.attributes.position,tcols=[]
 for(let i=0;i<tv.count;i++){
  const x=tv.getX(i),z=tv.getZ(i),r=Math.hypot(x*.82,z)
  const h=Math.max(0,Math.min(1,(r-36)/42))
  const w=.78+.12*C(x*.15+z*.1)+.10*S(z*.32+x*.22)+.08*rng()
  tcols.push(w,w,w)
  tv.setY(i,-.16+h*(11+7.5*S(x*.065+z*.045)+4.5*C(z*.12)+2.5*C(x*.11)))
 }
 terrainGeo.setAttribute('color',new T.Float32BufferAttribute(tcols,3));terrainGeo.computeVertexNormals()
 const terrain=mesh(room,terrainGeo,meadow);terrain.receiveShadow=true

 // Main weathered concrete apron & distant runway strip
 box(room,concrete,0,-.12,0,34,.24,20)
 box(room,asphalt,0,-.15,-17,96,.24,18)
 // Realistic yellow taxiway stripes & painted bay markings
 const yellowLine=new T.MeshStandardMaterial({color:0xebb42a,roughness:.74})
 box(room,yellowLine,0,.006,4.2,30,.01,.16)
 box(room,yellowLine,0,.006,5.8,30,.01,.08)
 box(room,yellowLine,7.8,.006,-2.6,6.4,.01,.14)
 // Reflective wet concrete puddle near tank drain (adds cinematic realism!)
 const puddle=mesh(room,new T.CircleGeometry(1.85,28),new T.MeshPhysicalMaterial({
  color:0x2b3e4c,roughness:.06,metalness:.25,clearcoat:.95,clearcoatRoughness:.05,transparent:true,opacity:.48
 }),.4,.008,1.35)
 puddle.rotation.x=-pi/2;puddle.scale.set(1.65,.62,1)

 // Instanced alpha-tested tree groves + 3,000 gravel pebbles & grass blades
 buildTreeGrove(room,rng)
 buildGroundClutter(room,rng)

 // Distant 1954 Farnborough Control Tower + rotating radar dish (left horizon silhouette)
 const tower=group(room,-22,0,-19)
 box(tower,plaster,0,4.5,0,3.8,9.0,3.6)
 box(tower,darkSteel,0,9.4,0,4.6,1.2,4.4)
 box(tower,glassDark,0,9.5,2.24,4.0,.9,.08)
 box(tower,darkSteel,0,10.2,0,5.0,.35,4.8)
 const radarDish=group(tower,0,11.2,0)
 cyl(radarDish,darkSteel,0,-.4,0,.14,.8,.18,10)
 box(radarDish,enamelMat(0xdce2e6,.3,.7),0,.15,0,2.2,.65,.12,.04)

 // Windsock mast (far left background)
 const mast=group(room,-13.5,0,2.8)
 cyl(mast,darkSteel,0,3.4,0,.06,6.8,.08,10)
 const sock=group(mast,0,6.6,0)
 for(let s=0;s<4;s++)cyl(sock,s%2?0xffffff:0xd63626,.25+s*.36,0,0,.18-s*.025,.36,.15-s*.025,14).rotation.z=pi/2

 // Parked wooden shipping crates, 55-gallon oil drums & wheel chocks (lived-in airfield!)
 for(const [dx,dz,c] of [[-5.1,-1.8,0xb8362a],[-5.65,-1.2,0x2b6288],[11.9,-1.8,0xd49a2a]]){
  cyl(room,enamelMat(c,.46,.52),dx,.46,dz,.32,.92,.32,18)
  for(const ry of [.18,.46,.74])ring(room,darkSteel,dx,ry,dz,.33,.016)
 }
 for(const [cx,cz,w,h,d] of [[-10.6,-1.6,1.1,.85,.9],[12.4,-3.1,1.3,1.0,1.0]]){
  box(room,wood,cx,h/2,cz,w,h,d,.02)
  box(room,wood,cx,h/2,cz+d/2+.02,w,.10,.04)
 }

 // --- 1954 RAE STRUCTURAL TEST HANGAR (RICH ARCHITECTURAL TRUSSES & LAMPS) ---
 const hangar=group(room,0,0,-8.6)
 box(hangar,plaster,-8.5,1.6,0,15,3.2,.45)
 box(hangar,hangarWall,-8.5,5.3,0,15,4.2,.38)
 box(hangar,plaster,2.4,1.6,0,4.8,3.2,.45)
 box(hangar,hangarWall,2.4,5.3,0,4.8,4.2,.38)
 box(hangar,plaster,13.8,1.6,0,5.2,3.2,.45)
 box(hangar,hangarWall,13.8,5.3,0,5.2,4.2,.38)
 // Structural concrete buttress pilasters along hangar facade
 for(const px of [-15.2,-10.8,-7.2,-3.6,.2,4.6,11.4,15.6])box(hangar,plaster,px,3.6,.28,.48,7.2,.42)
 // Lintels & back interior bay wall behind modern oval fuselage
 box(hangar,hangarWall,8.1,6.2,0,6.6,2.4,.42)
 box(hangar,plaster,8.1,3.6,-6.2,9.2,7.2,.35)
 box(hangar,roofSteel,8.1,7.25,-3.1,9.2,.28,6.6)
 // Open diagonal steel roof trusses inside Bay 5 (real industrial hangar look!)
 for(const tz of [-1.2,-3.4,-5.4]){
  rod(hangar,darkSteel,V(4.2,6.4,tz),V(12.0,6.4,tz),.055)
  rod(hangar,darkSteel,V(4.2,7.0,tz),V(12.0,7.0,tz),.055)
  for(let bx=4.6;bx<11.6;bx+=1.4){
   rod(hangar,darkSteel,V(bx,6.4,tz),V(bx+.7,7.0,tz),.032)
   rod(hangar,darkSteel,V(bx+.7,7.0,tz),V(bx+1.4,6.4,tz),.032)
  }
 }
 // Hangar side walls & roof fascia
 for(const sx of [-16,16])box(hangar,hangarWall,sx,3.6,-3.2,.4,7.2,6.8)
 box(hangar,roofSteel,0,7.6,0,32.8,.38,7.6)
 // Glowing warm industrial pendant lamps hanging inside Bay 5
 const lampGlow=new T.MeshBasicMaterial({color:0xfff1c4})
 for(const lx of [6.4,9.2]){
  rod(hangar,darkSteel,V(lx,7.0,-2.6),V(lx,5.3,-2.6),.024)
  cyl(hangar,darkSteel,lx,5.22,-2.6,.12,.22,.40,16)
  ball(hangar,lampGlow,lx,5.08,-2.6,.14,.11,.14)
  const pt=new T.PointLight(0xffd088,12,14);pt.position.set(lx,4.85,-2.6);hangar.add(pt)
 }
 // Tall multi-pane industrial factory windows across hangar facade
 const winPane=new T.MeshStandardMaterial({color:0x4b6e86,emissive:0xffdfa6,emissiveIntensity:.18,roughness:.18,metalness:.62})
 for(const wx of [-12.5,-9.0,-5.5,-2.0,12.8]){
  box(hangar,winPane,wx,4.8,.22,2.2,2.1,.06)
  for(const dx of [-.73,0,.73])box(hangar,darkSteel,wx+dx,4.8,.26,.07,2.18,.08)
  for(const dy of [-.7,0,.7])box(hangar,darkSteel,wx,4.8+dy,.26,2.28,.07,.08)
 }
 // Crisp RAE Farnborough 1954 sign board over Bay 5
 const signTex=document.createElement('canvas');signTex.width=512;signTex.height=96
 const sg=signTex.getContext('2d')
 sg.fillStyle='#1f3348';sg.fillRect(0,0,512,96)
 sg.strokeStyle='#e0b03b';sg.lineWidth=6;sg.strokeRect(5,5,502,86)
 sg.fillStyle='#f4f0e2';sg.font='bold 27px "DejaVu Sans",sans-serif';sg.textAlign='center'
 sg.fillText('R.A.E. FARNBOROUGH · 1954',256,57)
 const signMat=new T.MeshStandardMaterial({map:new T.CanvasTexture(signTex),roughness:.52})
 signMat.map.colorSpace=T.SRGBColorSpace
 box(hangar,signMat,8.0,5.65,.28,5.2,.92,.08)
 // Sliding corrugated hangar doors parked open flanking Bay 5
 for(const dx of [4.65,11.55])box(hangar,corrugatedSteel('#4f5c66'),dx,2.55,.28,1.0,5.1,.16)

 // --- ZONE 2: HIGH-ALTITUDE COMET 1 FLIGHT SKY (SOFT ALPHA CLOUDS & SWEPT AIRFOILS!) ---
 const skyZone=group(cast,-2.2,10.8,-17.5)
 const cloudTex=softCloudTexture()
 const cloudMat=new T.MeshBasicMaterial({map:cloudTex,transparent:true,depthWrite:false,side:T.DoubleSide,opacity:.88})
 for(let c=0;c<14;c++){
  const cl=group(skyZone,(rng()-.5)*28,(rng()-.5)*3.4-1.6,-3.5-rng()*6)
  for(let p=0;p<3;p++){
   const bill=mesh(cl,new T.PlaneGeometry(5.6+rng()*3.2,2.4+rng()*1.2),cloudMat,(p-1)*2.4,rng()*.45,p*.12)
   bill.rotation.z=(rng()-.5)*.08
  }
 }
 function makeFlyingComet(scale=1){
  const jet=group(skyZone);jet.scale.setScalar(scale)
  const alu=aluminumSkin(true,false)
  const prof=[[0.01,-2.25],[0.20,-2.05],[0.43,-1.65],[0.52,-1.1],[0.52,1.1],[0.44,1.68],[0.18,2.1],[0.01,2.24]]
  const g=new T.LatheGeometry(prof.map(([r,y])=>new T.Vector2(r,y)),32)
  g.rotateZ(-pi/2)
  mesh(jet,g,alu)
  // True swept tapered airfoil wings + horizontal stabilizers + vertical tailfin!
  for(const sz of [-1,1]){
   const w=makeSweptFin(jet,aluminumSkin(false,false),2.8,1.45,.52,1.15,.085)
   w.rotation.x=sz>0?pi/2:-pi/2;w.position.set(-.1,-.10,sz*.36)
   // Twin wing-root Ghost turbojet intake pods
   cyl(jet,darkSteel,-.58,-.12,sz*.70,.12,.48,.10,16).rotation.z=pi/2
   const tp=makeSweptFin(jet,aluminumSkin(false,false),1.15,.64,.26,.44,.055)
   tp.rotation.x=sz>0?pi/2:-pi/2;tp.position.set(1.62,.14,sz*.18)
  }
  const fin=makeSweptFin(jet,aluminumSkin(false,false),1.18,.95,.36,.52,.075)
  fin.position.set(1.52,.36,0)
  // BOAC navy cheatline patch on tailfin
  const finStripe=box(jet,enamelMat(0x14325c,.4,.25),1.92,.88,0,.64,.24,.098)
  finStripe.rotation.z=-.38
  // Recessed cockpit glass
  box(jet,glassDark,-1.72,.28,0,.38,.18,.44,.03)
  // Square passenger windows along side
  for(let i=0;i<5;i++)box(jet,glassDark,-.85+i*.42,.08,.50,.18,.18,.04)
  // White high-altitude contrails streaming behind engines
  const trailMat=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.26,depthWrite:false})
  for(const sz of [-1,1])rod(jet,trailMat,V(1.2,-.12,sz*.7),V(6.8,-.12,sz*.7),.09)
  return jet
 }
 const jetA=makeFlyingComet(1.10),jetB=makeFlyingComet(.86)
 jetB.position.set(4.6,1.25,-3.9)
 // Detaching roof fragment + soft alpha wispy vapor decompression plume (14.42s)
 const breakupShard=box(jetA,aluminumSkin(false,false),.18,.48,.22,.46,.32,.04)
 const breakupPlume=group(jetA,.15,.44,.32)
 const puffMat=new T.MeshBasicMaterial({map:cloudTex,transparent:true,opacity:.74,depthWrite:false,side:T.DoubleSide})
 for(let i=0;i<10;i++){
  const pm=mesh(breakupPlume,new T.PlaneGeometry(.95+rng()*.7,.65+rng()*.45),puffMat,(rng()-.5)*.9,rng()*.85,.15+rng()*.45)
  pm.rotation.z=rng()*tau
 }
 breakupPlume.visible=false

 // --- ZONE 3: FACTORY STATIC TEST BENCH (x=-7.4, z=1.2) ---
 const factoryBench=group(cast,-7.4,0,1.2)
 factoryBench.name='factoryBench'
 for(const lx of [-1.25,1.25])for(const lz of [-.48,.48])box(factoryBench,darkSteel,lx,.52,lz,.11,1.04,.11)
 box(factoryBench,wood,0,1.08,0,2.8,.12,1.22,.02)
 // Pinned engineering blueprint reading "16,000 CYCLES OK"
 const bpMat=new T.MeshStandardMaterial({map:blueprintSheet(),roughness:.82})
 box(factoryBench,bpMat,-.45,1.155,.18,1.18,.018,.84)
 // Bolted miniature Comet fuselage test ring with hydraulic jacks
 const ringMount=group(factoryBench,.68,1.52,-.08)
 ring(ringMount,aluminumSkin(false,false),0,0,0,.44,.075).rotation.x=0
 for(const sx of [-1,1])rod(ringMount,brassMat,V(sx*.65,0,0),V(sx*.44,0,0),.045)
 // Brass **factoryGauge** dial stand
 const factoryGauge=group(factoryBench,.68,1.62,.35)
 factoryGauge.name='factoryGauge'
 cyl(factoryGauge,brassMat,0,-.26,0,.04,.46,.04,14)
 cyl(factoryGauge,brassMat,0,.04,0,.28,.09,.28,28).rotation.x=pi/2
 mesh(factoryGauge,new T.CircleGeometry(.24,28),new T.MeshStandardMaterial({map:gaugeDial('STATIC','16,000 OK',.85),roughness:.35}),0,.04,.048)
 const factoryNeedle=group(factoryGauge,0,.04,.054)
 box(factoryNeedle,redMat,0,.085,0,.016,.17,.01)
 // Red toolbox + warm brass workshop desk lamp + stacked technical manuals
 box(factoryBench,redMat,-1.05,1.28,-.32,.46,.28,.28,.02)
 cyl(factoryBench,brassMat,-1.05,1.28,.08,.08,.24,.09,12)
 ball(factoryBench,lampGlow,-1.05,1.42,.08,.09)
 const fLight=new T.PointLight(0xffd28c,6,6);fLight.position.set(-1.05,1.55,.2);factoryBench.add(fLight)
 // Wall pegboard behind Zone 3 with hanging workshop wrenches
 box(room,rusty,-7.4,2.4,-2.6,3.2,1.6,.08)
 for(let wi=0;wi<5;wi++)box(room,darkSteel,-8.4+wi*.5,2.4,-2.52,.06,.55,.03)

 // --- FORENSIC SEABED WRECKAGE TABLE (x=3.35, z=1.65) ---
 const wreckTable=group(cast,3.35,0,1.65)
 wreckTable.name='wreckTable'
 for(const lx of [-.95,.95])for(const lz of [-.42,.42])box(wreckTable,darkSteel,lx,.52,lz,.1,1.04,.1)
 box(wreckTable,wood,0,1.08,0,2.2,.12,1.1,.02)
 // Recovered weathered riveted fuselage fragment showing matching sharp square corner tear
 const shard=group(wreckTable,0,1.28,0)
 shard.rotation.set(-.32,.18,.08)
 box(shard,aluminumSkin(true,true),0,0,0,1.25,.05,.72,.01)
 box(shard,glassDark,-.12,.032,0,.38,.025,.32)
 box(shard,redMat,.09,.038,.14,.18,.02,.04).rotation.y=.72
 // Salvage rope coil next to wreckage
 for(let r=0;r<3;r++)ring(wreckTable,new T.MeshStandardMaterial({color:0xb59b6d,roughness:.92}),.76,1.16+r*.035,.22,.16,.022)

 // --- ZONE 4: EVERYDAY LIFE ANALOGY WORKBENCH (x=8.4, z=1.3) ---
 const analogyBench=group(cast,8.4,0,1.3)
 analogyBench.name='analogyBench'
 for(const lx of [-2.05,2.05])for(const lz of [-.48,.48])box(analogyBench,darkSteel,lx,.44,lz,.12,.88,.12)
 box(analogyBench,wood,0,.92,0,4.5,.12,1.22,.02)
 // Left side (x = 6.88 world): everyday glossy red latex balloon + tall brass hand air pump
 const balloonBase=group(analogyBench,-1.52,1.02,.05)
 cyl(balloonBase,brassMat,0,.10,0,.09,.20,.12,16)
 const balloon=ball(balloonBase,new T.MeshPhysicalMaterial({color:0xe02826,roughness:.14,clearcoat:.9,clearcoatRoughness:.10}),0,.66,0,.34,.42,.34)
 balloon.name='balloon'
 cyl(balloonBase,redMat,0,.22,0,.06,.08,.04,12)
 // Curved rubber air hose connecting pump base to balloon valve!
 stroke(analogyBench,darkSteel,.028,[-2.02,1.02,.18],[-1.84,1.06,.24],[-1.62,1.05,.12],[-1.52,1.08,.05])
 const handPump=group(analogyBench,-2.02,.98,.18)
 cyl(handPump,brassMat,0,.38,0,.06,.76,.06,16)
 box(handPump,darkSteel,0,.02,0,.26,.04,.18)
 const pumpPlunger=group(handPump,0,.86,0)
 cyl(pumpPlunger,darkSteel,0,-.15,0,.022,.38,.022,10)
 cyl(pumpPlunger,wood,0,.04,0,.042,.42,.042,12).rotation.z=pi/2

 // Center-Right: Side-by-side measurable **Square vs Oval Tension Sheet Comparison**
 const sheetSqTex=createStressSheet(true)
 const sheetOvTex=createStressSheet(false)
 function makeTensionFrame(localX,tex,isSquare){
  const fr=group(analogyBench,localX,1.52,-.02)
  box(fr,wood,0,-.54,0,1.18,.08,.12)
  box(fr,wood,0,.54,0,1.18,.08,.12)
  for(const sx of [-1,1])box(fr,wood,sx*.56,0,0,.08,1.14,.12)
  const sheet=mesh(fr,new T.PlaneGeometry(1.02,1.02),new T.MeshStandardMaterial({map:tex,roughness:.74,side:T.DoubleSide}),0,0,.02)
  sheet.name=isSquare?'sheetSquare':'sheetOval'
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
 box(analogyBench,darkSteel,.65,.995,.36,2.7,.035,.06)

 // --- ZONE 5: MODERN OVAL-WINDOW FUSELAGE BAY (x=7.8, z=-5.9, completely clear!) ---
 const modernBay=group(cast,7.8,0,-5.9)
 modernBay.name='modernBay'
 for(const cx of [-1.8,1.8]){
  box(modernBay,darkSteel,cx,.45,0,.36,.9,2.2)
  ring(modernBay,hazardStripe(),cx,1.65,0,1.15,.08).rotation.set(0,pi/2,0)
 }
 // Rolling steel aircraft inspection stairs on right flank for hangar realism
 const stairs=group(modernBay,3.1,0,.9)
 for(let st=0;st<5;st++)box(stairs,darkSteel,0,.28+st*.26,st*-.32,.95,.07,.28)
 for(const sx of [-.46,.46])rod(stairs,hazardStripe(),V(sx,.32,0),V(sx,1.65,-1.28),.036)
 // High-gloss riveted aluminum modern fuselage section
 const modHullGeo=new T.CylinderGeometry(1.08,1.08,5.6,44)
 modHullGeo.rotateZ(-pi/2)
 const modHull=mesh(modernBay,modHullGeo,aluminumSkin(true,false),0,1.95,0)
 modHull.castShadow=true;modHull.receiveShadow=true
 // Crisp rounded OVAL windows with reinforced doubler frames, warm cabin glow & headrests!
 const ovalFlowRings=[]
 const flowMat=new T.MeshStandardMaterial({color:0x32d6f5,emissive:0x1cbbe0,emissiveIntensity:.85,roughness:.22})
 for(let i=0;i<5;i++){
  const wx=-1.6+i*.8
  const wg=group(modernBay,wx,2.08,1.04)
  const bezel=ring(wg,darkSteel,0,0,.02,.20,.032);bezel.rotation.x=0;bezel.scale.set(.86,1.18,1)
  const pane=mesh(wg,new T.CircleGeometry(.19,28),new T.MeshStandardMaterial({color:0x1a3448,emissive:0xffdfa6,emissiveIntensity:.28,roughness:.10,metalness:.55}),0,0,.01)
  pane.scale.set(.84,1.16,1)
  // Subtle seat headrest silhouette inside sunlit window
  box(wg,new T.MeshStandardMaterial({color:0x7a543e,roughness:.85}),0,-.06,.014,.14,.12,.01)
  const fl=ring(wg,flowMat,0,0,.04,.27,.014);fl.rotation.x=0;fl.scale.set(.90,1.22,1)
  ovalFlowRings.push(fl)
 }
 // Movable brass inspection caliper (`ovalWindow` hero prop!)
 const caliper=group(modernBay,0,2.08,1.12)
 caliper.name='ovalWindow'
 box(caliper,brassMat,0,.22,0,.28,.04,.04)
 box(caliper,brassMat,-.12,.06,0,.03,.32,.04)
 box(caliper,brassMat,.12,.06,0,.03,.32,.04)
 ball(caliper,redMat,0,.32,.02,.055)

 let lastPullSq=0,lastPullOv=0,lastTearSq=0,lastTearOv=0

 function drive(t){
  // Rotate Farnborough control tower radar dish
  radarDish.rotation.y=t*.75
  // Flying Comets cruising high above soft alpha clouds (Zone 2)
  const fly=t-8.0
  jetA.position.set(-2.5+Math.sin(t*.18)*1.8+Math.max(0,fly)*.12,0,0)
  jetA.rotation.z=Math.sin(t*.7)*.045
  jetB.position.set(3.8-Math.max(0,fly)*.08,1.2,-3.8)
  const breakT=ease(14.42,15.6,t)
  breakupShard.position.set(.18+breakT*.9,.48+breakT*1.4,.22+breakT*1.1)
  breakupShard.rotation.set(breakT*4,breakT*2.5,breakT*3)
  breakupPlume.visible=t>14.38&&t<16.8
  if(breakupPlume.visible)breakupPlume.scale.setScalar(.75+breakT*1.6)

  // Factory proof gauge needle smoothly hits 16,000 OK during 18.5–22.7s
  const facDial=ease(18.6,21.5,t)
  factoryNeedle.rotation.z=.75*pi-facDial*(1.28*pi)

  // Everyday balloon inflating rhythmically with pump plunger (49.0–52.3s)
  const puff=(Math.sin((t-49.0)*5.2)*.5+.5)*ease(48.8,49.4,t)*(1-ease(52.4,53.2,t))
  const baseB=1+.52*ease(49.0,51.9,t)*(1-ease(52.8,53.5,t))
  balloon.scale.set(.34*(baseB+puff*.10),.42*(baseB+puff*.10),.34*(baseB+puff*.10))
  balloon.position.y=.62+(baseB-1)*.24
  pumpPlunger.position.y=.86-.26*puff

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
  factoryGauge,factoryNeedle,balloon,pumpPlunger,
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
