import {T,art,random} from './king/studio.js'
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js'
import {relief} from './studio/environment.js'

export const maps={}
const cached=new Map()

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
   const u=data[k+ch]*[1.06,1.08,1.14][ch]
   rgb[k+ch]=255*Math.pow(u/([1.55,.85,.35][ch]+u),.52)
   if(!(j%4||i%4)){
    const a=(j/4*w/4+i/4)*4
    env[a+ch]=T.DataUtils.toHalfFloat(j<h/2?Math.min(14,u):[.13,.14,.11][ch]);env[a+3]=15360
   }
  }
  rgb[k+3]=255
 }
 const sky=new T.DataTexture(rgb,w,h),hdr=new T.DataTexture(env,w/4,h/4,T.RGBAFormat,T.HalfFloatType)
 for(const t of [sky,hdr]){
  t.flipY=true;t.mapping=T.EquirectangularReflectionMapping;t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true
 }
 sky.colorSpace=T.SRGBColorSpace;maps.sky=sky;maps.hdr=hdr
}

export function tile(key,x=1,y=x){
 if(!maps[key])return null
 const t=maps[key].clone();t.repeat.set(x,y);t.needsUpdate=true;return t
}

export function pbrMat(key,color=0xffffff,rx=1,ry=rx,opts={}){
 const map=tile(key,rx,ry)
 const base=opts.reliefType?relief(opts.reliefType,rx,ry):{}
 return new T.MeshStandardMaterial({
  color,
  ...(map?{map,bumpMap:opts.bump?map:undefined,bumpScale:opts.bump??0}:{}),
  ...base,
  roughness:opts.roughness??.78,
  metalness:opts.metalness??0,
  ...(opts.side?{side:opts.side}:{})
 })
}

// Brushed riveted aluminum skin with panel seams, subtle weathering and airline stripe.
export function aluminumSkin(withStripe=false,weathered=false){
 const id='alu-'+withStripe+'-'+weathered
 if(cached.has(id))return cached.get(id)
 const rnd=random(weathered?8821:4419)
 const tex=art(1024,512,(g,w,h)=>{
  const grad=g.createLinearGradient(0,0,0,h)
  grad.addColorStop(0,weathered?'#9ea5a6':'#eef2f6')
  grad.addColorStop(.45,weathered?'#899394':'#cfd7df')
  grad.addColorStop(.78,weathered?'#7c8682':'#b4c0ca')
  grad.addColorStop(1,weathered?'#6b736e':'#99a5b0')
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  // Subtle brushed streaks
  for(let i=0;i<600;i++){
   g.fillStyle=i%2?'rgba(255,255,255,0.08)':'rgba(40,55,70,0.05)'
   g.fillRect(rnd()*w,rnd()*h,40+rnd()*140,1+rnd()*1.5)
  }
  // Panel grid seams
  g.strokeStyle=weathered?'#3e4644':'#5e6c79'
  g.lineWidth=2
  for(let x=0;x<w;x+=128){
   g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()
   for(let y=12;y<h;y+=22){
    g.fillStyle='#46525c';g.fillRect(x+6,y,2.5,2.5);g.fillRect(x-9,y,2.5,2.5)
   }
  }
  for(let y=0;y<h;y+=128){
   g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()
   for(let x=10;x<w;x+=20){
    g.fillStyle='#4d5964';g.fillRect(x,y+6,2.5,2.5);g.fillRect(x,y-8,2.5,2.5)
   }
  }
  // Panel tone variation
  for(let i=0;i<24;i++){
   g.fillStyle=rnd()>.5?'rgba(255,255,255,0.045)':'rgba(25,38,50,0.045)'
   g.fillRect(Math.floor(rnd()*8)*128,Math.floor(rnd()*4)*128,128,128)
  }
  if(withStripe){
   g.fillStyle='#16345d';g.fillRect(0,224,w,36)
   g.fillStyle='#d4a63a';g.fillRect(0,217,w,7);g.fillRect(0,260,w,6)
   g.fillStyle='#b82a2c';g.fillRect(0,266,w,10)
  }
  if(weathered){
   for(let i=0;i<80;i++){
    g.fillStyle=i%3?'rgba(95,78,52,0.18)':'rgba(182,190,174,0.22)'
    g.beginPath();g.arc(rnd()*w,rnd()*h,4+rnd()*18,0,Math.PI*2);g.fill()
   }
  }
 })
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true
 const mat=new T.MeshStandardMaterial({
  map:tex,
  ...relief('steel',2,1),
  roughness:weathered?.64:.32,
  metalness:weathered?.52:.78,
  envMapIntensity:1.15
 })
 cached.set(id,mat);return mat
}

// Corrugated galvanized industrial hangar wall cladding
export function corrugatedSteel(tint='#6c7a82'){
 const id='corr-'+tint
 if(cached.has(id))return cached.get(id)
 const rnd=random(733)
 const tex=art(512,512,(g,w,h)=>{
  g.fillStyle=tint;g.fillRect(0,0,w,h)
  for(let x=0;x<w;x+=16){
   const grad=g.createLinearGradient(x,0,x+16,0)
   grad.addColorStop(0,'rgba(0,0,0,0.22)')
   grad.addColorStop(.35,'rgba(255,255,255,0.16)')
   grad.addColorStop(.7,'rgba(0,0,0,0.10)')
   grad.addColorStop(1,'rgba(0,0,0,0.24)')
   g.fillStyle=grad;g.fillRect(x,0,16,h)
  }
  for(let y=0;y<h;y+=128){
   g.fillStyle='rgba(20,25,30,0.28)';g.fillRect(0,y,w,3)
   for(let x=8;x<w;x+=32){g.fillStyle='rgba(30,30,30,0.5)';g.fillRect(x,y+6,3,3)}
  }
  for(let i=0;i<180;i++){
   g.fillStyle=i%3?'rgba(60,44,30,0.08)':'rgba(255,255,255,0.06)'
   g.fillRect(rnd()*w,rnd()*h,4+rnd()*14,8+rnd()*40)
  }
 })
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(3,2)
 const mat=new T.MeshStandardMaterial({
  map:tex,bumpMap:tex,bumpScale:.035,roughness:.58,metalness:.55
 })
 cached.set(id,mat);return mat
}

// Painted yellow-black industrial hazard stripe for gantry crane & safety edges
export function hazardStripe(){
 if(cached.has('hazard'))return cached.get('hazard')
 const tex=art(256,64,(g,w,h)=>{
  g.fillStyle='#e5ad22';g.fillRect(0,0,w,h)
  g.fillStyle='#1f2226'
  for(let x=-64;x<w+64;x+=48){
   g.beginPath();g.moveTo(x,h);g.lineTo(x+24,h);g.lineTo(x+54,0);g.lineTo(x+30,0);g.closePath();g.fill()
  }
  g.fillStyle='rgba(40,32,20,0.12)';g.fillRect(0,0,w,h)
 })
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(4,1)
 const mat=new T.MeshStandardMaterial({map:tex,roughness:.56,metalness:.18})
 cached.set('hazard',mat);return mat
}

// Industrial slate-blue riveted steel tank plates with realistic waterline staining
export function tankSteel(){
 if(cached.has('tankSteel'))return cached.get('tankSteel')
 const rnd=random(1954)
 const tex=art(512,512,(g,w,h)=>{
  g.fillStyle='#3d5364';g.fillRect(0,0,w,h)
  const stain=g.createLinearGradient(0,0,0,h)
  stain.addColorStop(0,'rgba(22,30,38,0.15)')
  stain.addColorStop(.65,'rgba(36,64,74,0.08)')
  stain.addColorStop(1,'rgba(18,28,32,0.42)')
  g.fillStyle=stain;g.fillRect(0,0,w,h)
  g.strokeStyle='#22303c';g.lineWidth=3
  for(let x=0;x<w;x+=128)g.strokeRect(x,0,128,h)
  for(let y=0;y<h;y+=128){
   g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()
   for(let x=10;x<w;x+=18){
    g.fillStyle='#556f82';g.beginPath();g.arc(x,y+7,2.4,0,Math.PI*2);g.fill()
    g.fillStyle='#1f2c36';g.beginPath();g.arc(x,y+8,1.5,0,Math.PI*2);g.fill()
   }
  }
  for(let i=0;i<90;i++){
   g.fillStyle=i%2?'rgba(128,74,40,0.14)':'rgba(210,224,232,0.06)'
   g.fillRect(rnd()*w,rnd()*h,3+rnd()*10,8+rnd()*44)
  }
 })
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(3,1)
 const mat=new T.MeshStandardMaterial({
  map:tex,...relief('steel',3,1),roughness:.54,metalness:.58
 })
 cached.set('tankSteel',mat);return mat
}

// Technical 1954 de Havilland Comet engineering blueprint sheet
export function blueprintSheet(){
 if(cached.has('blueprint'))return cached.get('blueprint')
 const tex=art(512,384,(g,w,h)=>{
  g.fillStyle='#184573';g.fillRect(0,0,w,h)
  g.strokeStyle='rgba(205,232,255,0.18)';g.lineWidth=1
  for(let x=0;x<w;x+=24){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}
  for(let y=0;y<h;y+=24){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
  g.strokeStyle='#eef7ff';g.lineWidth=3;g.strokeRect(12,12,w-24,h-24)
  // Fuselage cross-section
  g.beginPath();g.arc(140,175,78,0,Math.PI*2);g.stroke()
  g.lineWidth=1.5;g.beginPath();g.arc(140,175,68,0,Math.PI*2);g.stroke()
  // Square window detail callout
  g.lineWidth=2.5;g.strokeRect(275,95,120,105)
  g.strokeStyle='#ffde7b';g.setLineDash([6,4]);g.strokeRect(285,105,100,85);g.setLineDash([])
  // Side jet profile sketch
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

// Industrial mechanical gauge dial (reusable for factory & tank gauges)
export function gaugeDial(label,maxLabel,redStart=.72){
 return art(256,256,(g,w,h)=>{
  const c=w/2
  g.fillStyle='#f4efe0';g.beginPath();g.arc(c,c,118,0,Math.PI*2);g.fill()
  g.strokeStyle='#2a2c30';g.lineWidth=8;g.stroke()
  // Red danger arc
  g.strokeStyle='#c92d26';g.lineWidth=14
  g.beginPath();g.arc(c,c,94,Math.PI*.75+Math.PI*1.5*redStart,Math.PI*2.25);g.stroke()
  // Tick marks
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

// Everyday tension-sheet canvas showing force lines flowing around square vs oval cutout
export function createStressSheet(isSquare){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=512
 const ctx=canvas.getContext('2d')
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 let lastStep=-1
 function update(stress,torn=false){
  const step=Math.round(stress*20)*2+(torn?1:0)
  if(step===lastStep)return
  lastStep=step
  const w=512,h=512,cx=256,cy=256,hw=92,hh=92
  ctx.fillStyle='#d5ccb9';ctx.fillRect(0,0,w,h)
  // Subtle canvas weave
  ctx.fillStyle='rgba(80,70,56,0.06)'
  for(let y=0;y<h;y+=8)ctx.fillRect(0,y,w,2)
  for(let x=0;x<w;x+=8)ctx.fillRect(x,0,2,h)
  // Stress heat glow at corners (square) or mild even rim (oval)
  if(isSquare&&stress>.08){
   for(const sx of [-1,1])for(const sy of [-1,1]){
    const gx=cx+sx*hw,gy=cy+sy*hh
    const grad=ctx.createRadialGradient(gx,gy,4,gx,gy,58+56*stress)
    grad.addColorStop(0,`rgba(235,34,26,${Math.min(.95,stress*1.15)})`)
    grad.addColorStop(.5,`rgba(255,126,34,${Math.min(.55,stress*.68)})`)
    grad.addColorStop(1,'rgba(255,180,50,0)')
    ctx.fillStyle=grad;ctx.fillRect(gx-130,gy-130,260,260)
   }
  }else if(!isSquare&&stress>.08){
   const grad=ctx.createRadialGradient(cx,cy,75,cx,cy,138)
   grad.addColorStop(0,`rgba(28,175,205,${stress*.32})`)
   grad.addColorStop(1,'rgba(28,175,205,0)')
   ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
  }
  // Flow lines bending around the cutout
  for(let i=-7;i<=7;i++){
   if(Math.abs(i)===0)continue
   const yBase=cy+i*30
   ctx.strokeStyle=isSquare
    ?(Math.abs(i)<=3&&stress>.35?`rgb(${Math.round(50+200*stress)},${Math.round(130*(1-stress*.7))},35)`:'#21597a')
    :'#1b7b95'
   ctx.lineWidth=isSquare&&Math.abs(i)<=3?5+3*stress:4.5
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
  // Cutout window hole
  ctx.fillStyle='#1f252b'
  ctx.strokeStyle=isSquare?'#332524':'#1c4e5e'
  ctx.lineWidth=10
  ctx.beginPath()
  if(isSquare)ctx.roundRect(cx-hw,cy-hh,hw*2,hh*2,6)
  else ctx.ellipse(cx,cy,hw+4,hh+12,0,0,Math.PI*2)
  ctx.fill();ctx.stroke()
  // Crack lines spreading from sharp square corners when torn
  if(isSquare&&torn){
   ctx.strokeStyle='#151216';ctx.lineWidth=7
   for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
    ctx.beginPath()
    ctx.moveTo(cx+sx*hw,cy+sy*hh)
    ctx.lineTo(cx+sx*(hw+38),cy+sy*(hh+26))
    ctx.lineTo(cx+sx*(hw+78),cy+sy*(hh+70))
    ctx.stroke()
   }
  }
  // Label at bottom
  ctx.fillStyle=isSquare?'#9e1f1c':'#14667d'
  ctx.font='bold 34px "DejaVu Sans",sans-serif';ctx.textAlign='center'
  ctx.fillText(isSquare?'SQUARE · 90°':'OVAL · ROUNDED',cx,472)
  tex.needsUpdate=true
 }
 update(.12,false)
 return {tex,update}
}

// Airfield concrete apron markings texture (taxiway yellow line, subtle oil stains)
export function apronTexture(){
 if(cached.has('apron'))return cached.get('apron')
 const rnd=random(2217)
 const tex=art(1024,1024,(g,w,h)=>{
  g.fillStyle='#b3b5b2';g.fillRect(0,0,w,h)
  // Concrete slab expansion joints
  g.strokeStyle='rgba(54,58,60,0.45)';g.lineWidth=4
  for(let x=0;x<w;x+=256)for(let y=0;y<h;y+=256){
   g.fillStyle=rnd()>.5?'rgba(255,255,255,0.035)':'rgba(40,44,48,0.04)'
   g.fillRect(x,y,256,256)
   g.strokeRect(x,y,256,256)
  }
  // Subtle weathered speckles & oil drips
  for(let i=0;i<600;i++){
   g.fillStyle=i%4?'rgba(62,64,60,0.07)':'rgba(235,235,228,0.06)'
   g.fillRect(rnd()*w,rnd()*h,2+rnd()*6,2+rnd()*6)
  }
  for(let i=0;i<18;i++){
   g.fillStyle='rgba(44,40,34,0.12)'
   g.beginPath();g.ellipse(rnd()*w,rnd()*h,14+rnd()*28,10+rnd()*22,rnd()*3,0,Math.PI*2);g.fill()
  }
 })
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(6,5)
 return tex
}
