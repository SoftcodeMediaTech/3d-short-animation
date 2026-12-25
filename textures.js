import {T,art,random} from './king/studio.js'
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js'
import {relief} from './studio/environment.js'

export const maps={}
const cached=new Map()
const reflectiveMats=new Set()

export function applyHdr(mat,intensity=1.25){
 reflectiveMats.add(mat)
 mat.envMapIntensity=intensity
 if(maps.hdr){
  mat.envMap=maps.hdr
  mat.envMapRotation.y=1.6
  mat.needsUpdate=true
 }
 return mat
}

export function bindHdrToMetals(){
 if(!maps.hdr)return
 for(const mat of reflectiveMats){
  mat.envMap=maps.hdr
  mat.envMapRotation.y=1.6
  mat.needsUpdate=true
 }
}

export function enamelMat(color,roughness=.26,metalness=.72){
 const m=new T.MeshStandardMaterial({
  color,metalness,roughness,...relief('steel',2,2)
 })
 m.normalScale.setScalar(.28)
 return applyHdr(m,1.2)
}

export async function preload(){
 const load=new T.TextureLoader()
 const names=['asphalt_02','leafy_grass','rusty_metal','wood_table_worn','plastered_wall_02']
 await Promise.all(names.map(async key=>{
  const tex=await load.loadAsync('/media/'+key+'.jpg')
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;maps[key]=tex
 }))
 const {data,width:w,height:h}=new RGBELoader().setDataType(T.FloatType).parse(await (await fetch('/media/sky.hdr')).arrayBuffer())
 const rgb=new Uint8Array(w*h*4),env=new Uint16Array(w*h/4)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const k=(j*w+i)*4
  for(let ch=0;ch<3;ch++){
   const u=data[k+ch]*[1.12,1.13,1.16][ch]
   rgb[k+ch]=255*Math.pow(u/([1.78,.89,.30][ch]+u),.50)
   if(!(j%4||i%4)){
    const a=(j/4*w/4+i/4)*4
    env[a+ch]=T.DataUtils.toHalfFloat(j<h/2?Math.min(16,u):[.11,.132,.075][ch]);env[a+3]=15360
   }
  }
  rgb[k+3]=255
 }
 const sky=new T.DataTexture(rgb,w,h),hdr=new T.DataTexture(env,w/4,h/4,T.RGBAFormat,T.HalfFloatType)
 for(const t of [sky,hdr]){
  t.flipY=true;t.mapping=T.EquirectangularReflectionMapping;t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true
 }
 sky.colorSpace=T.SRGBColorSpace;maps.sky=sky;maps.hdr=hdr
 bindHdrToMetals()
}

export function tile(key,x=1,y=x){
 if(!maps[key])return null
 const t=maps[key].clone();t.repeat.set(x,y);t.needsUpdate=true;return t
}

export function pbrMat(key,color=0xffffff,rx=1,ry=rx,opts={}){
 const map=tile(key,rx,ry)
 const base=opts.reliefType?relief(opts.reliefType,rx,ry):{}
 const m=new T.MeshStandardMaterial({
  color,
  ...(map?{map,bumpMap:opts.bump?map:undefined,bumpScale:opts.bump??0}:{}),
  ...base,
  roughness:opts.roughness??.78,
  metalness:opts.metalness??0,
  ...(opts.side?{side:opts.side}:{})
 })
 if((opts.metalness??0)>=.35)applyHdr(m,opts.envIntensity??1.15)
 return m
}

// High-resolution soft radial cumulus cloud puff texture (feathered edges, warm top, cool underside).
export function softCloudTexture(){
 if(cached.has('softCloud'))return cached.get('softCloud')
 const rnd=random(9021)
 const tex=art(256,256,(g,w,h)=>{
  g.clearRect(0,0,w,h)
  for(let i=0;i<26;i++){
   const a=rnd()*Math.PI*2,r=rnd()*54
   const x=128+Math.cos(a)*r*1.15,y=130+Math.sin(a)*r*.68
   const rad=34+rnd()*48
   const top=y<132
   const grad=g.createRadialGradient(x,y-rad*.16,rad*.06,x,y,rad)
   if(top){
    grad.addColorStop(0,'rgba(255,253,246,0.62)')
    grad.addColorStop(.52,'rgba(232,240,248,0.34)')
   }else{
    grad.addColorStop(0,'rgba(202,216,232,0.52)')
    grad.addColorStop(.55,'rgba(176,198,222,0.25)')
   }
   grad.addColorStop(1,'rgba(210,224,240,0)')
   g.fillStyle=grad;g.beginPath();g.arc(x,y,rad,0,Math.PI*2);g.fill()
  }
 })
 cached.set('softCloud',tex);return tex
}

// Thick billowing soot-black & charcoal explosion smoke texture for extreme mid-air Comet breakup.
export function blackSmokeTexture(){
 if(cached.has('blackSmoke'))return cached.get('blackSmoke')
 const rnd=random(6619)
 const tex=art(256,256,g=>{
  g.clearRect(0,0,256,256)
  for(let i=0;i<30;i++){
   const a=rnd()*Math.PI*2,r=rnd()*52
   const x=128+Math.cos(a)*r,y=128+Math.sin(a)*r
   const rad=34+rnd()*52
   const grad=g.createRadialGradient(x,y+rad*.10,rad*.06,x,y,rad)
   if(i<8){
    grad.addColorStop(0,'rgba(17,19,22,0.92)')
    grad.addColorStop(.45,'rgba(35,38,43,0.72)')
    grad.addColorStop(.78,'rgba(60,64,70,0.32)')
   }else if(i<22){
    grad.addColorStop(0,'rgba(28,30,35,0.82)')
    grad.addColorStop(.55,'rgba(52,56,62,0.44)')
   }else{
    // Subtle warm-ember underside glow reflecting the fireball core
    grad.addColorStop(0,'rgba(78,42,24,0.46)')
    grad.addColorStop(.5,'rgba(44,38,38,0.24)')
   }
   grad.addColorStop(1,'rgba(22,24,28,0)')
   g.fillStyle=grad;g.beginPath();g.arc(x,y,rad,0,Math.PI*2);g.fill()
  }
 })
 cached.set('blackSmoke',tex);return tex
}

// Blinding incandescent orange-white fireball burst texture for high-altitude jetliner explosions.
export function fireballTexture(){
 if(cached.has('fireball'))return cached.get('fireball')
 const rnd=random(8411)
 const tex=art(256,256,g=>{
  g.clearRect(0,0,256,256)
  const core=g.createRadialGradient(128,128,6,128,128,124)
  core.addColorStop(0,'rgba(255,255,235,1)')
  core.addColorStop(.22,'rgba(255,220,90,0.96)')
  core.addColorStop(.48,'rgba(255,108,22,0.88)')
  core.addColorStop(.76,'rgba(204,28,18,0.52)')
  core.addColorStop(1,'rgba(90,14,10,0)')
  g.fillStyle=core;g.beginPath();g.arc(128,128,124,0,Math.PI*2);g.fill()
  for(let i=0;i<18;i++){
   const a=rnd()*Math.PI*2,r=22+rnd()*48
   const x=128+Math.cos(a)*r,y=128+Math.sin(a)*r
   const rad=18+rnd()*30
   const g2=g.createRadialGradient(x,y,2,x,y,rad)
   g2.addColorStop(0,'rgba(255,238,140,0.78)')
   g2.addColorStop(.55,'rgba(255,90,18,0.46)')
   g2.addColorStop(1,'rgba(160,20,10,0)')
   g.fillStyle=g2;g.beginPath();g.arc(x,y,rad,0,Math.PI*2);g.fill()
  }
 })
 cached.set('fireball',tex);return tex
}

// Alpha-tested overlapping irregular leaf-cluster canopy texture (modeled after assets/comet/outdoors.js grove()).
export function leafCanopyTexture(){
 if(cached.has('leafCanopy'))return cached.get('leafCanopy')
 const rnd=random(4471)
 const tex=art(384,384,g=>{
  g.clearRect(0,0,384,384)
  for(let q=0;q<165;q++){
   const a=rnd()*Math.PI*2,r=158*Math.sqrt(rnd()),x=192+Math.cos(a)*r,y=192+Math.sin(a)*r
   const l=Math.min(248,Math.floor(108+84*rnd()+52*(1-y/380)))
   for(let j=0;j<32;j++){
    const z=rnd()*Math.PI*2,s=30*rnd(),v=l-42*rnd()
    g.fillStyle=`rgb(${v},${v},${v})`
    g.beginPath();g.ellipse(x+Math.cos(z)*s,y+Math.sin(z)*s,2.2+rnd()*5,1.8+rnd()*2.8,z,0,Math.PI*2);g.fill()
   }
  }
 })
 cached.set('leafCanopy',tex);return tex
}

// Brushed riveted aluminum skin with crisp panel seams, denser rivet rows, subtle weathering & airline cheatline.
export function aluminumSkin(withStripe=false,weathered=false){
 const id='alu-v3-'+withStripe+'-'+weathered
 if(cached.has(id))return cached.get(id)
 const rnd=random(weathered?8821:4419)
 const tex=art(1024,512,(g,w,h)=>{
  const grad=g.createLinearGradient(0,0,0,h)
  grad.addColorStop(0,weathered?'#a0a6a5':'#f6f9fc')
  grad.addColorStop(.38,weathered?'#899394':'#dce4ec')
  grad.addColorStop(.70,weathered?'#7a8480':'#bcc8d4')
  grad.addColorStop(1,weathered?'#606864':'#94a3b2')
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  // Fine anisotropic brushed alloy grain
  for(let i=0;i<1400;i++){
   g.fillStyle=i%2?'rgba(255,255,255,0.12)':'rgba(26,40,56,0.07)'
   g.fillRect(rnd()*w,rnd()*h,40+rnd()*210,.8+rnd()*1.3)
  }
  // Varied sheet panel sheen
  for(let x=0;x<w;x+=64)for(let y=0;y<h;y+=64){
   g.fillStyle=rnd()>.5?'rgba(255,255,255,0.06)':'rgba(22,34,46,0.065)'
   g.fillRect(x,y,64,64)
  }
  // Panel grid seams + crisp double rivet rows for macro 1:1 close-ups
  g.strokeStyle=weathered?'#333c3a':'#485664'
  g.lineWidth=2.2
  for(let x=0;x<w;x+=128){
   g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()
   for(let y=8;y<h;y+=12){
    g.fillStyle=weathered?'#9aa4a2':'#fafdff';g.fillRect(x+5,y,2,2)
    g.fillStyle='#2e3944';g.fillRect(x+6,y+1,2,2);g.fillRect(x-7,y+1,2,2)
   }
  }
  for(let y=0;y<h;y+=64){
   g.strokeStyle=y%128===0?(weathered?'#333c3a':'#485664'):(weathered?'rgba(52,60,58,0.55)':'rgba(72,86,100,0.48)')
   g.lineWidth=y%128===0?2.2:1.2
   g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()
   for(let x=8;x<w;x+=12){
    g.fillStyle='#2e3944';g.fillRect(x,y+5,2,2);g.fillRect(x,y-6,2,2)
    if(y%128===0){g.fillStyle='#f8fbff';g.fillRect(x-1,y+4,1.6,1.6)}
   }
  }
  if(withStripe){
   g.fillStyle='#14325c';g.fillRect(0,224,w,38)
   g.fillStyle='#e0b03b';g.fillRect(0,216,w,8);g.fillRect(0,262,w,6)
   g.fillStyle='#c4282b';g.fillRect(0,268,w,10)
  }
  if(weathered){
   for(let i=0;i<140;i++){
    g.fillStyle=i%3?'rgba(95,72,42,0.25)':'rgba(182,190,174,0.28)'
    g.beginPath();g.arc(rnd()*w,rnd()*h,4+rnd()*20,0,Math.PI*2);g.fill()
   }
  }
 })
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true
 const mat=new T.MeshStandardMaterial({
  map:tex,
  ...relief('steel',3,2),
  roughness:weathered?.64:.22,
  metalness:weathered?.52:.86
 })
 mat.normalScale.setScalar(.34)
 return applyHdr(mat,weathered?.9:1.42)
}

// Corrugated galvanized industrial hangar wall cladding
export function corrugatedSteel(tint='#6c7a82'){
 const id='corr-v2-'+tint
 if(cached.has(id))return cached.get(id)
 const rnd=random(733)
 const tex=art(512,512,(g,w,h)=>{
  g.fillStyle=tint;g.fillRect(0,0,w,h)
  for(let x=0;x<w;x+=16){
   const grad=g.createLinearGradient(x,0,x+16,0)
   grad.addColorStop(0,'rgba(0,0,0,0.26)')
   grad.addColorStop(.32,'rgba(255,255,255,0.20)')
   grad.addColorStop(.68,'rgba(0,0,0,0.12)')
   grad.addColorStop(1,'rgba(0,0,0,0.28)')
   g.fillStyle=grad;g.fillRect(x,0,16,h)
  }
  for(let y=0;y<h;y+=128){
   g.fillStyle='rgba(20,25,30,0.34)';g.fillRect(0,y,w,4)
   for(let x=8;x<w;x+=32){g.fillStyle='rgba(25,25,28,0.58)';g.fillRect(x,y+6,3.5,3.5)}
  }
  // Rust streaks near bottom and seams
  for(let i=0;i<240;i++){
   g.fillStyle=i%3?'rgba(92,58,34,0.14)':'rgba(255,255,255,0.06)'
   g.fillRect(rnd()*w,rnd()*h,4+rnd()*14,10+rnd()*52)
  }
 })
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(3,2)
 const mat=new T.MeshStandardMaterial({
  map:tex,bumpMap:tex,bumpScale:.042,roughness:.52,metalness:.62
 })
 return applyHdr(mat,.95)
}

// Painted yellow-black industrial hazard stripe for gantry crane & safety edges
export function hazardStripe(){
 if(cached.has('hazard'))return cached.get('hazard')
 const tex=art(256,64,(g,w,h)=>{
  g.fillStyle='#ebb224';g.fillRect(0,0,w,h)
  g.fillStyle='#1f2226'
  for(let x=-64;x<w+64;x+=48){
   g.beginPath();g.moveTo(x,h);g.lineTo(x+24,h);g.lineTo(x+54,0);g.lineTo(x+30,0);g.closePath();g.fill()
  }
  g.fillStyle='rgba(40,32,20,0.14)';g.fillRect(0,0,w,h)
 })
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(4,1)
 const mat=new T.MeshStandardMaterial({map:tex,roughness:.52,metalness:.22})
 cached.set('hazard',mat);return mat
}

// Industrial slate-blue riveted steel tank plates with realistic rust & waterline staining
export function tankSteel(){
 if(cached.has('tankSteel'))return cached.get('tankSteel')
 const rnd=random(1954)
 const tex=art(512,512,(g,w,h)=>{
  g.fillStyle='#3c5568';g.fillRect(0,0,w,h)
  const stain=g.createLinearGradient(0,0,0,h)
  stain.addColorStop(0,'rgba(20,28,36,0.14)')
  stain.addColorStop(.55,'rgba(36,64,74,0.06)')
  stain.addColorStop(1,'rgba(16,26,30,0.48)')
  g.fillStyle=stain;g.fillRect(0,0,w,h)
  g.strokeStyle='#1f2c36';g.lineWidth=3.5
  for(let x=0;x<w;x+=128)g.strokeRect(x,0,128,h)
  for(let y=0;y<h;y+=128){
   g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()
   for(let x=10;x<w;x+=18){
    g.fillStyle='#627e92';g.beginPath();g.arc(x,y+7,2.6,0,Math.PI*2);g.fill()
    g.fillStyle='#1b2730';g.beginPath();g.arc(x,y+8,1.6,0,Math.PI*2);g.fill()
   }
  }
  for(let i=0;i<140;i++){
   g.fillStyle=i%2?'rgba(136,72,34,0.20)':'rgba(210,224,232,0.07)'
   g.fillRect(rnd()*w,rnd()*h,3+rnd()*10,12+rnd()*56)
  }
 })
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(3,1)
 const mat=new T.MeshStandardMaterial({
  map:tex,...relief('steel',3,1),roughness:.44,metalness:.66
 })
 return applyHdr(mat,1.1)
}

// Technical 1954 de Havilland Comet engineering blueprint sheet
export function blueprintSheet(){
 if(cached.has('blueprint'))return cached.get('blueprint')
 const tex=art(512,384,(g,w,h)=>{
  g.fillStyle='#164473';g.fillRect(0,0,w,h)
  g.strokeStyle='rgba(205,232,255,0.20)';g.lineWidth=1
  for(let x=0;x<w;x+=24){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}
  for(let y=0;y<h;y+=24){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
  g.strokeStyle='#eef7ff';g.lineWidth=3;g.strokeRect(12,12,w-24,h-24)
  g.beginPath();g.arc(140,175,78,0,Math.PI*2);g.stroke()
  g.lineWidth=1.5;g.beginPath();g.arc(140,175,68,0,Math.PI*2);g.stroke()
  g.lineWidth=2.5;g.strokeRect(275,95,120,105)
  g.strokeStyle='#ffde7b';g.setLineDash([6,4]);g.strokeRect(285,105,100,85);g.setLineDash([])
  g.strokeStyle='#eef7ff';g.lineWidth=2
  g.beginPath();g.moveTo(45,305);g.lineTo(310,305);g.lineTo(365,288);g.lineTo(310,275);g.lineTo(45,275);g.closePath();g.stroke()
  for(let x=90;x<280;x+=32)g.strokeRect(x,283,16,13)
  g.fillStyle='#eef7ff';g.font='bold 20px "DejaVu Sans",sans-serif'
  g.fillText('DH-106 COMET · TEST LOG',28,44)
  g.fillStyle='#ffdf7a';g.font='bold 26px "DejaVu Sans",sans-serif'
  g.fillText('16,000 CYCLES OK',235,250)
  g.fillStyle='#cce6ff';g.font='14px "DejaVu Sans",sans-serif'
  g.fillText('STATIC PROOF 8.25 PSI',255,332)
 })
 return tex
}

// Industrial mechanical gauge dial
export function gaugeDial(label,maxLabel,redStart=.72){
 return art(256,256,(g,w,h)=>{
  const c=w/2
  g.fillStyle='#f4efe0';g.beginPath();g.arc(c,c,118,0,Math.PI*2);g.fill()
  g.strokeStyle='#2a2c30';g.lineWidth=8;g.stroke()
  g.strokeStyle='#c92d26';g.lineWidth=14
  g.beginPath();g.arc(c,c,94,Math.PI*.75+Math.PI*1.5*redStart,Math.PI*2.25);g.stroke()
  for(let i=0;i<=12;i++){
   const a=Math.PI*.75+i/12*Math.PI*1.5
   const inner=i%3===0?74:84
   g.strokeStyle=i/12>=redStart?'#a91f1a':'#222'
   g.lineWidth=i%3===0?5:2.5
   g.beginPath();g.moveTo(c+Math.cos(a)*inner,c+Math.sin(a)*inner)
   g.lineTo(c+Math.cos(a)*102,c+Math.sin(a)*102);g.stroke()
  }
  g.fillStyle='#1f262e';g.font='bold 24px "DejaVu Sans",sans-serif';g.textAlign='center'
  g.fillText(label,c,168)
  g.fillStyle='#b22720';g.font='bold 20px "DejaVu Sans",sans-serif'
  g.fillText(maxLabel,c,196)
 })
}

// Dynamic digital/drum cycle counter canvas for the RAE tank console
export function createCycleDisplay(){
 const canvas=document.createElement('canvas');canvas.width=384;canvas.height=160
 const ctx=canvas.getContext('2d')
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 let last=-1
 function update(cycles,label='PRESSURE CYCLES'){
  const n=Math.round(cycles)
  if(n===last)return
  last=n
  ctx.fillStyle='#1a242c';ctx.fillRect(0,0,384,160)
  ctx.strokeStyle='#8898a6';ctx.lineWidth=6;ctx.strokeRect(6,6,372,148)
  ctx.fillStyle='#e5c16c';ctx.font='bold 22px "DejaVu Sans",sans-serif';ctx.textAlign='center'
  ctx.fillText(label,192,38)
  const digits=String(Math.max(0,n)).padStart(4,'0')
  for(let i=0;i<4;i++){
   const x=42+i*76
   ctx.fillStyle='#0d1115';ctx.fillRect(x,54,66,82)
   ctx.strokeStyle='#5a6875';ctx.lineWidth=2;ctx.strokeRect(x,54,66,82)
   ctx.fillStyle=n>=3000?'#ff5245':'#f6f1dc'
   ctx.font='bold 56px "DejaVu Sans",sans-serif'
   ctx.fillText(digits[i],x+33,115)
  }
  tex.needsUpdate=true
 }
 update(0)
 return {tex,update}
}

// Industrial diamond-plate steel deck texture for elevated inspection catwalks
export function createDiamondPlateTexture(){
 if(cached.has('diamondPlate'))return cached.get('diamondPlate')
 const tex=art(256,256,(g,w,h)=>{
  g.fillStyle='#4a545d';g.fillRect(0,0,w,h)
  for(let y=0;y<h;y+=32)for(let x=0;x<w;x+=32){
   const flip=((x+y)/32)%2===0
   g.save();g.translate(x+16,y+16);g.rotate(flip?Math.PI/4:-Math.PI/4)
   g.fillStyle='rgba(255,255,255,0.20)';g.beginPath();g.ellipse(0,-1,9,2.8,0,0,Math.PI*2);g.fill()
   g.fillStyle='rgba(15,20,24,0.34)';g.beginPath();g.ellipse(1,2,9,2.8,0,0,Math.PI*2);g.fill()
   g.restore()
  }
 })
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(8,2)
 const mat=new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.038,roughness:.46,metalness:.72})
 return applyHdr(mat,1.05)
}

// Dynamic in-world corner stress concentration overlay (B-detail.jpg purple -> magenta -> hot yellow-orange waves!)
export function createCornerStressOverlay(){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=512
 const ctx=canvas.getContext('2d')
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 let lastKey=-1
 function update(intensity,ripped=false){
  const k=Math.round(Math.max(0,Math.min(1,intensity))*30)*2+(ripped?1:0)
  if(k===lastKey)return
  lastKey=k
  const w=512,h=512,cx=256,cy=256,hx=148,hy=122
  ctx.clearRect(0,0,w,h)
  if(intensity<=0.02&&!ripped){tex.needsUpdate=true;return}
  // Radiant stress heat lobes concentrated strictly at the 4 sharp 90-degree corners
  for(const sx of [-1,1])for(const sy of [-1,1]){
   const gx=cx+sx*hx,gy=cy+sy*hy
   const r=(58+125*intensity)*(ripped?1.15:1)
   const grad=ctx.createRadialGradient(gx,gy,4,gx,gy,r)
   grad.addColorStop(0,`rgba(255,220,90,${Math.min(.96,intensity*1.25)})`)
   grad.addColorStop(.26,`rgba(255,82,42,${Math.min(.88,intensity*1.05)})`)
   grad.addColorStop(.54,`rgba(210,40,185,${Math.min(.68,intensity*.82)})`)
   grad.addColorStop(.80,`rgba(110,42,210,${Math.min(.36,intensity*.45)})`)
   grad.addColorStop(1,'rgba(72,22,150,0)')
   ctx.fillStyle=grad;ctx.beginPath();ctx.arc(gx,gy,r,0,Math.PI*2);ctx.fill()
   // Subtle concentric wave rings radiating outward
   for(let ringI=0;ringI<2;ringI++){
    const rr=(32+ringI*28+intensity*46)
    ctx.strokeStyle=`rgba(255,190,235,${Math.max(0,intensity*.55-ringI*.18)})`
    ctx.lineWidth=3
    ctx.beginPath();ctx.arc(gx,gy,rr,0,Math.PI*2);ctx.stroke()
   }
  }
  // Crisp jagged dark fatigue cracks propagating outward diagonally from sharp corners
  if(intensity>0.28||ripped){
   const len=ripped?128:20+92*Math.max(0,(intensity-.28)/.72)
   ctx.lineCap='round';ctx.lineJoin='round'
   for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
    ctx.strokeStyle='rgba(255,210,120,0.90)';ctx.lineWidth=ripped?9:6
    ctx.beginPath()
    ctx.moveTo(cx+sx*hx,cy+sy*hy)
    ctx.lineTo(cx+sx*(hx+len*.44),cy+sy*(hy+len*.31))
    ctx.lineTo(cx+sx*(hx+len*.74),cy+sy*(hy+len*.68))
    ctx.lineTo(cx+sx*(hx+len),cy+sy*(hy+len*.86))
    ctx.stroke()
    ctx.strokeStyle='#140d12';ctx.lineWidth=ripped?6.5:4
    ctx.stroke()
   }
  }
  // Soft radial edge feather so the stress field blends organically into curved aluminum (zero hard box edge!)
  ctx.globalCompositeOperation='destination-in'
  const mask=ctx.createRadialGradient(cx,cy,140,cx,cy,252)
  mask.addColorStop(0,'rgba(255,255,255,1)')
  mask.addColorStop(.78,'rgba(255,255,255,.92)')
  mask.addColorStop(1,'rgba(255,255,255,0)')
  ctx.fillStyle=mask;ctx.fillRect(0,0,w,h)
  ctx.globalCompositeOperation='source-over'
  tex.needsUpdate=true
 }
 update(0,false)
 return {tex,update}
}

// Everyday tension-sheet canvas showing force lines flowing around square vs oval cutout
export function createStressSheet(isSquare){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=512
 const ctx=canvas.getContext('2d')
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 let lastStep=-1
 function update(stress,torn=false){
  const step=Math.round(stress*24)*2+(torn?1:0)
  if(step===lastStep)return
  lastStep=step
  const w=512,h=512,cx=256,cy=256,hw=92,hh=92
  ctx.fillStyle='#e2d8c4';ctx.fillRect(0,0,w,h)
  ctx.fillStyle='rgba(80,70,56,0.09)'
  for(let y=0;y<h;y+=8)ctx.fillRect(0,y,w,2)
  for(let x=0;x<w;x+=8)ctx.fillRect(x,0,2,h)
  if(isSquare&&stress>.08){
   for(const sx of [-1,1])for(const sy of [-1,1]){
    const gx=cx+sx*hw,gy=cy+sy*hh
    const grad=ctx.createRadialGradient(gx,gy,4,gx,gy,68+72*stress)
    grad.addColorStop(0,`rgba(255,210,70,${Math.min(.95,stress*1.2)})`)
    grad.addColorStop(.28,`rgba(235,38,32,${Math.min(.92,stress*1.12)})`)
    grad.addColorStop(.60,`rgba(192,38,175,${Math.min(.62,stress*.76)})`)
    grad.addColorStop(1,'rgba(110,30,180,0)')
    ctx.fillStyle=grad;ctx.fillRect(gx-145,gy-145,290,290)
   }
  }else if(!isSquare&&stress>.08){
   const grad=ctx.createRadialGradient(cx,cy,78,cx,cy,148)
   grad.addColorStop(0,`rgba(26,188,220,${stress*.42})`)
   grad.addColorStop(1,'rgba(26,188,220,0)')
   ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
  }
  for(let i=-7;i<=7;i++){
   if(Math.abs(i)===0)continue
   const yBase=cy+i*30
   ctx.strokeStyle=isSquare
    ?(Math.abs(i)<=3&&stress>.28?`rgb(${Math.round(90+165*stress)},${Math.round(125*(1-stress*.78))},${Math.round(165*(1-stress*.5))})`:'#21597a')
    :'#128aa8'
   ctx.lineWidth=isSquare&&Math.abs(i)<=3?5.5+3.5*stress:4.8
   ctx.lineCap='round'
   ctx.beginPath()
   for(let x=0;x<=w;x+=8){
    const dx=x-cx,absX=Math.abs(dx)
    let dy=0
    if(Math.abs(i)<=3){
     if(isSquare){
      const inside=Math.max(0,1-Math.abs(absX/(hw+26))**2.6)
      const sign=i>0?1:-1
      dy=sign*(hh+14-Math.abs(i)*12)*inside
     }else{
      const rx=hw+22,ry=hh+18
      const d=Math.hypot(dx/rx,(yBase-cy)/ry)
      const push=Math.exp(-d*d*.75)*(ry*.9)
      dy=(i>0?1:-1)*push*Math.max(0,1-Math.abs(dx)/190)
     }
    }
    const y=yBase+dy
    if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)
   }
   ctx.stroke()
  }
  ctx.fillStyle='#1b2228'
  ctx.strokeStyle=isSquare?'#332024':'#185a6c'
  ctx.lineWidth=11
  ctx.beginPath()
  if(isSquare)ctx.roundRect(cx-hw,cy-hh,hw*2,hh*2,6)
  else ctx.ellipse(cx,cy,hw+4,hh+12,0,0,Math.PI*2)
  ctx.fill();ctx.stroke()
  if(isSquare&&torn){
   ctx.strokeStyle='#151216';ctx.lineWidth=9
   for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
    ctx.beginPath()
    ctx.moveTo(cx+sx*hw,cy+sy*hh)
    ctx.lineTo(cx+sx*(hw+44),cy+sy*(hh+30))
    ctx.lineTo(cx+sx*(hw+90),cy+sy*(hh+82))
    ctx.stroke()
   }
  }
  ctx.fillStyle=isSquare?'#9e1f1c':'#0e6c86'
  ctx.font='bold 36px "DejaVu Sans",sans-serif';ctx.textAlign='center'
  ctx.fillText(isSquare?'SQUARE · 90°':'OVAL · ROUNDED',cx,472)
  tex.needsUpdate=true
 }
 update(.12,false)
 return {tex,update}
}

// Weathered British concrete/tarmac apron texture with tar seams, aggregate speckles & oil stains.
export function apronTexture(){
 if(cached.has('apron'))return cached.get('apron')
 const rnd=random(2217)
 const tex=art(1024,1024,(g,w,h)=>{
  g.fillStyle='#9ea29f';g.fillRect(0,0,w,h)
  // Slab tone variation
  for(let x=0;x<w;x+=256)for(let y=0;y<h;y+=256){
   const v=142+Math.floor(rnd()*28)
   g.fillStyle=`rgb(${v+2},${v+2},${v-2})`
   g.fillRect(x,y,256,256)
   // Dark tar expansion seams
   g.strokeStyle='rgba(36,38,40,0.68)';g.lineWidth=5
   g.strokeRect(x+2,y+2,252,252)
   g.strokeStyle='rgba(235,232,222,0.16)';g.lineWidth=2
   g.strokeRect(x+6,y+6,244,244)
  }
  // Fine aggregate grit
  for(let i=0;i<2200;i++){
   g.fillStyle=i%3?'rgba(42,44,42,0.11)':'rgba(238,236,228,0.09)'
   g.fillRect(rnd()*w,rnd()*h,1.5+rnd()*4.5,1.5+rnd()*4.5)
  }
  // Subtle oil stains & tire scuffs
  for(let i=0;i<28;i++){
   g.fillStyle=i%2?'rgba(34,30,24,0.14)':'rgba(54,48,38,0.10)'
   g.beginPath();g.ellipse(rnd()*w,rnd()*h,12+rnd()*36,8+rnd()*26,rnd()*3,0,Math.PI*2);g.fill()
  }
 })
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(7,5)
 return tex
}
