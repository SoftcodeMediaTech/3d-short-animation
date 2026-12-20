import {relief} from './environment.js'
import {brass as gold,finishLighting,grain,satin} from './surfaces.js'
import {T,box,flat,group,cyl,ball,ring,random,pi,tau,diamond,picture,shadow,stroke,path,dot,basic} from '../king/studio.js'
import {lightSet} from '../src/finishes.js'
export function lighting(room,cast){
 room.background=new T.Color(0x746684)
 room.fog=new T.FogExp2(0x766c98,.017)
 lightSet(room,'room');lightSet(cast,'stage')
 finishLighting(room,cast)
}
// Thick masonry joints and hand-painted edge highlights hold up at camera distance.
function masonry(floor){
 const rnd=random(floor?319:721)
 const m=picture(1024,1024,(g,w,h)=>{
  g.fillStyle='#302938';g.fillRect(0,0,w,h)
  const height=floor?256:128
  for(let j=0;j<1024/height;j++)for(let i=-1;i<4;i++){
   const x=i*256+(floor?0:128*(j%2)),y=j*height
   const l=(floor?43:37)+rnd()*13
   const grad=g.createLinearGradient(x,y,x+92,y+height)
   grad.addColorStop(0,'hsl(26,11%,'+(l+13)+'%)')
   grad.addColorStop(1,'hsl(247,8%,'+(l-3)+'%)')
   g.fillStyle=grad;g.beginPath();g.roundRect(x+3,y+3,250,height-6,7);g.fill()
   path(g,'#ffe7b846',3,[x+4,y+height-6],[x+4,y+5],[x+251,y+5])
   path(g,'#27182d69',4,[x+6,y+height-5],[x+250,y+height-5],[x+250,y+6])
   for(let n=0;n<7;n++){
    const px=x+34+rnd()*118,py=y+14+rnd()*(height-35)
    path(g,n%2?'#30203229':'#fff7c821',1.4,[px,py],[px+9,py+3],[px+22,py-1],[px+42,py+6],[px+73,py+8])
   }
   for(let n=0;n<420;n++){
    const px=x+6+rnd()*245,py=y+8+rnd()*(height-16)
    dot(g,px,py,1+rnd()*7,1+rnd()*3,n%2?'#2c20301f':'#ffecd014',rnd())
   }
  }
 })
 m.name=floor?'honed floor':'limestone wall'
 m.roughness=floor?.345:.84
 Object.assign(m,relief('stone',floor?12:9,floor?12:4))
 m.normalScale.setScalar(floor?.35:.93)
 m.map.wrapS=m.map.wrapT=T.RepeatWrapping
 m.map.repeat.set(floor?6:7,floor?6:3)
 return m
}
function carpet(){
 const m=picture(768,768,(g,w,h)=>{
  g.fillStyle='#162950';g.fillRect(0,0,w,h)
  for(let d of [-1,1]){
   g.save();g.translate(d<0?w:0,0);g.scale(d,1)
   g.fillStyle='#842438';g.fillRect(0,0,89,h)
   for(let j of [5,14,77,88,103])path(g,'#f3c268',j===88?6:2,[j,0],[j,h])
   for(let j=0;j<6;j++){
    const y=j*128+64
    path(g,'#edb25a',6,[46,y-51],[72,y],[46,y+51],[20,y],[46,y-51])
    dot(g,46,y,10,18,'#183055')
   }
   g.restore()
  }
  for(let y=0;y<8;y++)for(let x=0;x<5;x++)dot(g,155+114*x+34*(y%2),48+y*96,3,3,'#cca45d')
  for(const [r,c] of [[240,'#e8ae56'],[230,'#892435'],[197,'#f4cb7b'],[190,'#132446'],[66,'#d49448'],[53,'#932a40']]){
   g.save();g.translate(384,384);g.rotate(pi/4)
   g.fillStyle=c;g.fillRect(-r*.707,-r*.707,1.414*r,1.414*r);g.restore()
  }
  const rnd=random(123)
  for(let i=0;i<19000;i++){g.fillStyle=i%2?'#fae4b519':'#100d301f';g.fillRect(w*rnd(),h*rnd(),1,3)}
 })
 m.map.wrapT=T.RepeatWrapping;m.map.repeat.y=4;m.map.anisotropy=8
 return m
}
function glass(){
 const glass=picture(360,720,(g,w,h)=>{
  const a=g.createLinearGradient(0,0,0,h)
  a.addColorStop(0,'#514b70');a.addColorStop(.48,'#c99976');a.addColorStop(1,'#fff3ac')
  g.fillStyle=a;g.fillRect(0,0,w,h)
  for(let d of [-1,1])for(let y=-480;y<1200;y+=60)path(g,'#714c53bc',4,[0,y],[w,y+d*450])
  for(let x of [7,180,353])path(g,'#3b3448',13,[x,0],[x,h])
  for(let y of [188,477,702])path(g,'#403342',11,[0,y],[w,y])
  g.beginPath();g.moveTo(0,181);g.arc(180,181,180,pi,tau)
  g.lineTo(w,0);g.lineTo(0,0);g.closePath();g.fillStyle='#4a3f4b';g.fill()
  g.beginPath();g.arc(180,181,173,pi,tau);g.strokeStyle='#423747';g.lineWidth=17;g.stroke()
 })
 glass.emissiveMap=glass.map;glass.emissive.set(0xffe4b2);glass.emissiveIntensity=.43
 glass.roughness=.24
 return glass
}
function velvet(){
 return picture(512,768,(g,w,h)=>{
  const a=g.createLinearGradient(0,0,0,h)
  a.addColorStop(0,'#571d32');a.addColorStop(.43,'#b82d46');a.addColorStop(1,'#651c31')
  g.fillStyle=a;g.fillRect(0,0,w,h)
  for(let i=-10;i<20;i++)for(let d of [-1,1]){
   path(g,'#ffdfa32e',2,[0,i*106],[w,i*106+d*530])
  }
  for(let j=0;j<15;j++)for(let i=0;i<5;i++){
   const x=51+j%2*51+102*i,y=53*j
   dot(g,x,y,4,10,'#e4a755')
   for(let d of [-1,1])dot(g,x+d*7,y,3.5,7,'#e4a755',d*.79)
  }
  for(let x of [4,17,495,508])path(g,'#efb455',5,[x,0],[x,h])
 })
}
function arch(p,x,y,z,r,stone){
 for(let i=0;i<15;i++){
  const a=pi*(i+.5)/15
  const o=box(p,i===7?0xd4b78c:stone,x+r*Math.cos(a),y+r*Math.sin(a),z,(r+.08)*.205,i===7?.399:.293,.34,.023)
  o.rotation.z=a-pi/2
 }
}
function crest(p,x,y,z,k){
 const o=group(p,x,y,z);o.scale.setScalar(k)
 diamond(o,0,0,0,.588,gold);diamond(o,0,0,.031,.521,0x13325c)
 for(let i=0;i<8;i++){
  const a=i*pi/4
  ball(o,gold,.126*Math.sin(a),.126*Math.cos(a),.067,.033,i%2?.085:.127,.019).rotation.z=-a
 }
 ball(o,0xffe6a3,0,0,.077,.059)
}
function seat(p,cloth){
 const o=group(p,0,.244,-3.73)
 const timber=new T.MeshStandardMaterial({color:0x672e22,bumpMap:grain('steel'),bumpScale:.005,roughness:.34})
 const drapes=[satin(0xb92b38),satin(0x7a1726)]
 box(o,0x77646a,0,-.174,.12,5.25,.14,2.33,.034)
 box(o,0xb2987b,0,-.062,0,4.96,.136,2.03,.026)
 flat(o,cloth,0,2.357,-1,3.65,4.69)
 for(let d of [-1,1]){
  for(let j=0;j<4;j++){
   const x=d*(1.87-.122*j)
   stroke(o,drapes[j%2],.134,[x,.04,-.711],[d*(1.72-.052*j),1.73,-.716],[x*.93,3.18,-.753],[x*.81,4.508,-.8])
  }
  cyl(o,gold,1.66*d,1.76,-.72,.25,.102)
  for(let j=0;j<4;j++){
   const pts=Array.from({length:12},(_,n)=>[d*(.01+1.88*n/11),4.56-(.48-.089*j)*Math.sin(n*pi/11),-.542])
   stroke(o,j?drapes[j%2]:gold,j?.072:.021,...pts)
  }
 }
 box(o,gold,0,4.64,-.732,4,.121,.201,.026)
 for(let j=-9;j<=9;j++){
  const x=.206*j
  box(o,0x4a2023,x,4.64,-.619,.182,.114,.034,.013)
  ball(o,gold,x,4.64,-.59,.032)
 }
 const cushion=picture(512,768,(g,w,h)=>{
  g.fillStyle='#6a1529';g.fillRect(0,0,w,h)
  for(let j=-1;j<18;j++)for(let i=-1;i<8;i++){
   const x=i*80+(j%2)*40,y=j*48
   const a=g.createRadialGradient(x-7,y-8,0,x,y,48)
   a.addColorStop(0,'#f37065');a.addColorStop(.66,'#aa253e');a.addColorStop(1,'#571628')
   g.fillStyle=a;g.beginPath();g.moveTo(x,y-48);g.lineTo(x+40,y);g.lineTo(x,y+48);g.lineTo(x-40,y);g.fill()
   dot(g,x+40,y,5,5,'#ffc260')
  }
 })
 cushion.bumpMap=cushion.map;cushion.bumpScale=.071;cushion.roughness=.46
 for(let [m,w,z] of [[timber,2.12,-.404],[gold,1.93,-.318],[cushion,1.83,-.254]]){
  box(o,m,0,1.61,z,w,2.61,.13,.046)
  ball(o,m,0,2.85,z,w/2,.672,.067)
 }
 for(let d of [-1,1]){
  box(o,timber,d*1.012,1.857,-.161,.115,3.648,.165,.034)
  cyl(o,gold,d*1.012,3.773,-.161,.013,.401,.111,8)
  box(o,gold,d*.965,1.077,.27,.123,.091,1.042,.036)
  cyl(o,timber,d*.965,.54,.762,.083,1.08)
  ball(o,gold,d*.965,1.19,.762,.117)
  stroke(o,gold,.032,[0,3.8,-.09],[d*.612,3.39,-.09],[d*.954,3.08,-.09])
 }
 box(o,timber,0,.384,.267,2,.428,1.122,.054)
 box(o,0xc43944,0,.681,.267,1.88,.208,1.044,.084)
 box(o,gold,0,.519,.838,1.987,.051,.039)
 for(let i=-5;i<=5;i++){
  ball(o,gold,.17*i,.485,.865,.028)
  const pendant=box(o,gold,.17*i,.426,.839,.119,.119,.035,.01)
  pendant.rotation.z=pi/4
 }
 for(const d of [-1,1]){
  for(let j=0;j<3;j++)ball(o,gold,d*1.015,3.55-j*.104,-.034,.034)
  for(let j=0;j<17;j++)ball(o,gold,d*.887,.8+.127*j,-.136,.021)
 }
 crest(o,0,3.123,-.065,1.09)
 shadow(p,0,-3.25,5.85,3.21)
 return o
}
function rose(room){
 const pane=group(room,0,5.762,-5.48)
 const glass=c=>new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.32,roughness:.24})
 const panes=[glass(0x647eaa),glass(0xd39743)]
 cyl(pane,0x362833,0,0,0,.804,.065).rotation.x=pi/2
 for(const r of [.219,.692,.81])ring(pane,r===.81?0x998d85:gold,0,0,.05,r,r===.81?.067:.017).rotation.x=0
 for(let i=0;i<8;i++){
  const a=pi*i/4,x=.447*Math.sin(a),y=.447*Math.cos(a)
  ball(pane,panes[i%2],x,y,.048,.157,.157,.039)
  ring(pane,gold,x,y,.076,.162,.014).rotation.x=0
 }
 ball(pane,glass(0xb54520),0,0,.06,.16,.16,.047)
}
function sconce(room,x,glow,lit){
 const lamp=group(room,x,1.61,-4.31)
 box(lamp,0x463747,0,-.21,-.157,.112,.386,.111,.026)
 stroke(lamp,gold,.027,[0,-.27,-.13],[0,-.31,.19],[0,.075,.21])
 for(let k=-1;k<=1;k++){
  const y=k?.024:.182
  if(k)stroke(lamp,gold,.017,[0,-.18,.21],[k*.225,-.161,.21],[k*.265,y,.21])
  cyl(lamp,gold,k*.265,y,.21,.067,.093,.027)
  cyl(lamp,0xffecbb,k*.265,y+.11,.21,.024,.155)
  ball(lamp,basic(0xfff9be),k*.265,y+.252,.21,.027,.079,.029)
  flat(lamp,glow,k*.265,y+.252,.27,.61,.79)
 }
 if(lit){
  const point=new T.PointLight(0xffdf86,3.06,4.72)
  point.position.set(0,.34,.584);lamp.add(point)
  const wash=new T.PointLight(0xffdf8c,5.46,5.62)
  wash.position.set(Math.sign(x)*1.36,-.28,-.13);lamp.add(wash)
 }
}
export function hall(room){
 const window=glass(),cloth=velvet()
 const stone=new T.MeshStandardMaterial({color:0x857c78,roughness:.73,...relief('stone')})
 const pillar=new T.MeshStandardMaterial({color:0xb1a696,roughness:.52,...relief('stone',3,1)})
 cloth.bumpMap=grain('silk');cloth.bumpScale=.002;cloth.roughness=.59
 flat(room,masonry(true),0,0,0,28,28).rotation.x=-pi/2
 flat(room,carpet(),0,.013,3.79,3.26,13.04).rotation.x=-pi/2
 flat(room,masonry(false),0,4,-6,24,9)
 rose(room)
 const glow=picture(128,128,g=>{
  const a=g.createRadialGradient(64,64,0,64,64,64)
  a.addColorStop(0,'#ffed9cea');a.addColorStop(.19,'#ffca506e');a.addColorStop(.57,'#ffa34018');a.addColorStop(1,'#ff953100')
  g.fillStyle=a;g.fillRect(0,0,128,128)
 },false)
 glow.transparent=true;glow.depthWrite=false;glow.blending=T.AdditiveBlending
 for(const y of [.137,.29,1.23,5.4])box(room,stone,0,y,-5.855,24,.122,.28,.027)
 for(let i=-3;i<=3;i++){
  const x=3.8*i
  flat(room,window,x,3.254,-5.942,1.79,3.79)
  arch(room,x,4.233,-5.797,1.012,stone)
  for(let d of [-1,1])box(room,stone,x+d*1.004,2.805,-5.798,.265,2.91,.33,.025)
  box(room,0xbba999,x,1.34,-5.718,2.441,.146,.523,.029)
 }
 for(let i=-2;i<=2;i++){
  arch(room,i*5.04,4.37,-4.876,2.516,stone)
  const trim=new T.Mesh(new T.TorusGeometry(2.677,.039,8,72,pi),stone)
  trim.position.set(i*5.04,4.37,-4.734);room.add(trim)
 }
 for(let d of [-1,1]){
  for(let i=0;i<2;i++){
   const x=d*(2.52+5.04*i)
   for(let j=0;j<7;j++){
    const r=.426-.008*j
    const drum=cyl(room,pillar,x,.685+.508*j,-4.87,r-.008,.497,r,40)
    drum.rotation.y=j*1.59
    if(j)cyl(room,0x4b4146,x,.431+.508*j,-4.87,r-.009,.016)
   }
   for(let y of [.201,.369,3.95,4.32]){
    cyl(room,stone,x,y,-4.87,.496,.147,.479,36)
    ring(room,0xbba086,x,y+.064,-4.87,.491,.018)
   }
   cyl(room,stone,x,4.153,-4.87,.534,.237,.442,32)
   for(let k=-4;k<=4;k++){
    const a=k*.369
    const leaf=group(room,x+.489*Math.sin(a),4.14,-4.87+.489*Math.cos(a))
    leaf.rotation.y=a
    ball(leaf,pillar,0,0,0,.073,.128,.052).rotation.x=.33
    ball(leaf,stone,0,.078,.048,.04)
   }
   box(room,stone,x,.11,-4.87,.984,.22,.984,.045)
   shadow(room,x,-4.74,2.421,1.612)
   sconce(room,x,glow,!i)
   flat(room,cloth,x+d*2.79,3.043,-5.526,1.35,3.92)
   crest(room,x+d*2.79,3.113,-5.428,1.02)
  }
 }
 return seat(room,cloth)
}
