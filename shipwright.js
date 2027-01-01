import {T,V,mesh,group as G,box as B,cyl as C,ball as S,ring as O,pi,tau,basic,art,random,stroke,flat,ease,clip,bump} from './king/studio.js'
import {iron,ivory,marine,yellow,oxide,wood,rock,metal,black,red,hot,gold,blue,rim,disk,bar,label,bolts,ao,glow} from './yard.js'
import {relief} from './studio/environment.js'
import {edgeLight} from './studio/surfaces.js'
// Loft panels between station curves. Normals and metric UVs are baked once.
function skin(g,m,n,h,point,rx=1,ry=1){
 const p=[],uv=[],idx=[],geo=new T.BufferGeometry()
 for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
  const u=i/n,v=j/h
  p.push(...point(u,v));uv.push(u*rx,v*ry)
  if(i<n&&j<h){const a=j*(n+1)+i,b=a+n+1;idx.push(a,a+1,b,b,a+1,b+1)}
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(idx);geo.computeVertexNormals()
 const material=m.isMaterial?m.clone():new T.MeshStandardMaterial({color:m})
 material.side=T.DoubleSide
 return mesh(g,geo,material)
}
function outline(g,m,z,points,d=.05,r=.02,hole=null){
 let s=new T.Shape()
 s.moveTo(...points[0])
 for(let p of points.slice(1))s.lineTo(...p)
 s.closePath()
 if(hole){const h=new T.Path();h.absarc(...hole,0,tau,true);s.holes.push(h)}
 return mesh(g,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:3,curveSegments:48}),m,0,0,z)
}
function finish(g,m,x,y,z,r){
 const n=disk(g,m,x,y,z,r,.029);rim(g,metal,x,y,z+.021,r*.96,.013);return n
}
function conduit(g,m,r,...points){return stroke(g,m,r,...points)}
function viewport(g,x,y,z,w,h,slant=0){
 const frame=G(g,x,y,z)
 for(const [pad,c,o] of [[.12,metal,0],[.061,black,.067],[0,0x102c45,.122]]){
  let a=w/2+pad,b=h/2+pad
  outline(frame,c,o,[[-a+.09,-b],[a-.09,-b],[a,-b+.09],[a+slant,b-.09],[a+slant-.09,b],[-a+slant+.09,b],[-a+slant,b-.09],[-a,-b+.09]])
 }
 for(let i=0;i<2;i++){
  let a=-w*.39+i*w*.21,b=a+w*(i?.04:.16)
  outline(frame,0x42648d,.204,[[a,-h*.455],[b,-h*.455],[b+slant+.28,h*.46],[a+slant+.28,h*.46]],.004,0)
 }
 for(let d of [-1,1])for(let e of [-1,1])disk(frame,ivory,(w*.5+.047)*d+(e===1?slant:0),(h*.5+.04)*e,.094,.027,.027)
 return frame
}
export function capsule(g){
 const enamel=edgeLight(new T.MeshStandardMaterial({color:0xff5606,metalness:.235,roughness:.34,...relief('steel',3,1)}),.55)
 // Moulded composite double shell. Keel, hard chine, sheer and recessed glasshouse.
 const stations=[[-1.01,3.67,.33,-.48],[-.87,4.42,.94,-.45],[-.46,5.53,1.67,-.26],[.06,6.11,2.11,-.23],[.36,6.26,2.25,-.22],[.62,6.26,2.26,-.22],[.81,6.13,2.16,-.21],[1.17,5.92,2.09,-.2],[1.61,5.64,2.02,-.2],[3.68,4.45,1.99,-.2],[4.15,4.06,1.94,-.2],[4.42,3.83,1.85,-.2],[4.65,3.54,1.47,-.2],[4.79,3.21,.77,-.2],[4.81,2.94,.01,-.2]]
 function loft(u,v,side){
  const [y,w,b,z]=stations[Math.round(v*(stations.length-1))],a=u*pi/2
  return [side*(1.57+(w-1.57)*Math.sin(a)),y+.14*u*u,z+b*Math.pow(Math.max(0,Math.cos(a)),.58)]
 }
 for(let d of [-1,1]){
  skin(g,enamel,36,14,(u,v)=>loft(d>0?u:1-u,v,d),2,2)
  skin(g,enamel,36,14,(u,v)=>{let [x,y,z]=loft(d<0?u:1-u,v,d);return [x,y,-.4-z]},2,2)
 }
 skin(g,enamel,14,14,(u,v)=>{const [y,w,b,z]=stations[Math.round(v*14)];return [3.14*u-1.57,y,z-b]},1,2)
 for(let [start,end] of [[0,7],[11,14]])skin(g,enamel,6,end-start,(u,v)=>{let [y,w,b,z]=stations[Math.round(start+(end-start)*v)];return [3.14*u-1.57,y,z+b]})
 outline(g,enamel,1.583,[[-1.57,1.15],[1.57,1.15],[1.57,4.44],[-1.57,4.44]],.248,.018,[0,2.773,1.23])
 disk(g,0x103145,0,2.76,-1.52,1.86,.07)
 rim(g,iron,0,2.773,1.88,1.376,.195)
 rim(g,metal,0,2.773,2.012,1.372,.109)
 rim(g,black,0,2.773,2.061,1.216,.054)
 bolts(g,0,2.773,2.127,1.387,28)
 for(let i=0;i<16;i++){const a=i*pi/8;disk(g,ivory,1.531*Math.cos(a),2.773+1.531*Math.sin(a),1.877,.023,.025)}
 const lens=new T.MeshPhysicalMaterial({color:0x8ac5f0,opacity:.092,transparent:true,roughness:.07,metalness:.54,depthWrite:false})
 disk(g,lens,0,2.773,2.038,1.18,.012)
 for(let i=0;i<3;i++)rim(g,iron,0,2.773,1.44-.36*i,1.292,.041)
 for(let d of [-1,1]){
  const galley=viewport(g,d*3.15,2.989,1.685,1.617,1.125,-d*.39)
  galley.rotation.y=d*.136
  conduit(g,metal,.057,[d*1.71,4.45,1.36],[d*1.86,4.84,1.36],[d*3.35,4.81,1.11],[d*3.73,4.23,.94])
  for(let j=0;j<5;j++)B(g,black,d*(2.43+.245*j),1.875,1.802-j*.033,.134,.41,.074,.033).rotation.z=-d*.32
  B(g,ivory,d*1.891,2.83,1.814,.249,1.79,.046,.019)
  for(let j=0;j<3;j++)B(g,red,d*1.893,2.19+j*.61,1.845,.24,.223,.016)
  finish(g,hot,d*4.63,2.01,1.49,.163)
  for(let j=0;j<3;j++){
   let x=d*(1.39+1.42*j),z=2.135-.123*j
   bar(g,metal,[x,.85,z],[x,1.08,z],.078)
   conduit(g,ivory,.034,[x,.949,z+.074],[x+d*.72,.528,z+.071],[x+d*1.42,.949,z-.049])
  }
  for(let j=0;j<2;j++)O(g,iron,d*2.61,4.896,.27-j*.42,.223,.055).rotation.x=0
  C(g,metal,d*2.71,5.41,-.15,.034,1.38,.067)
  C(g,red,d*2.71,6.13,-.15,.085,.173)
 }
 for(let [y,r,m] of [[.46,.14,black],[.675,.043,metal],[.19,.038,ivory]]){
   const pts=Array.from({length:33},(_,i)=>{let u=i/16-1;return [6.24*u,y+.12*u*u,2.071-1.98*Math.pow(Math.max(0,(Math.abs(u)-.247)/.753),3.1)]})
   stroke(g,m,r,...pts)
 }
 label(g,0,.983,1.976,2.43,.5,'RESCUE  02','#fff2c9','#1a2634')
 label(g,3.11,1.287,1.871,1.83,.28,'HYPERBARIC','#df4205','#ffffff')
 label(g,-3.11,1.287,1.871,1.83,.28,'DSV  MARLIN','#df4205','#ffffff')
 C(g,black,.2,4.89,-.3,.48,.18);C(g,ivory,.2,5.151,-.3,.303,.38,.423)
 for(let d of [-1,1])C(g,d>0?red:0x00ba83,d*3.32,4.788,.083,.104,.229)
}
export function bellShell(bell){
 const paint=new T.MeshStandardMaterial({color:0xe6ad26,metalness:.48,roughness:.355,...relief('steel',3,2)})
 skin(bell,marine,64,12,(u,v)=>[2.02*Math.cos(pi*u),4.825*v,-.41-1.41*Math.sin(pi*u)],4,3)
 const roof=new T.LatheGeometry([[.001,5.64],[.62,5.59],[1.38,5.34],[1.86,5.07],[2.074,4.85],[2.089,4.72],[2,4.676],[.001,4.676]].map(q=>new T.Vector2(...q)),64)
 roof.computeVertexNormals();let top=mesh(bell,roof,paint,0,0,-.127);top.scale.z=.82
 for(let y of [.16,4.76]){
  const rim=O(bell,paint,0,y,-.1,2.03,.119);rim.scale.y=.832
  const seal=O(bell,black,0,y+.11,-.1,2.016,.043);seal.scale.y=.836
  for(let i=0;i<23;i++){let a=i*tau/23;C(bell,metal,2.01*Math.cos(a),y+.13,1.69*Math.sin(a)-.1,.043,.064,.043,6)}
 }
 let base=C(bell,iron,0,-.123,-.101,2.09,.238);base.scale.z=.829
 for(let d of [-1,1]){
  for(let j=0;j<3;j++)conduit(bell,j===0?red:j===1?metal:yellow,.039,[d*(1.34+j*.09),3.44,-.88],[d*(1.49+j*.11),3.74,-.88],[d*1.19,4.29+j*.11,-1.02],[0,4.57,-1.25])
  for(let j=0;j<4;j++)C(bell,black,d*1.89,.42+j*1.32,d>0?-.487:1.419,.105,.132)
  conduit(bell,iron,.094,[d*1.89,.23,1.419],[d*1.71,-.17,1.16],[d*.83,-.319,.92],[0,-.311,.92])
  rim(bell,metal,d*1.49,5.38,0,.194,.059)
  finish(bell,hot,d*1.187,5.05,1.021,.156)
 }
 for(let j=0;j<10;j++)bar(bell,metal,[-1.24,.006,-.53+.136*j],[1.24,.006,-.53+.136*j],.014)
}
// Coastline with an exposed tidal shelf, cliff strata, wooded ridges and beacon.
let atlas
export async function preload(){
 atlas=await new T.TextureLoader().loadAsync('/atmosphere.jpg')
 atlas.wrapS=T.RepeatWrapping;atlas.colorSpace=T.NoColorSpace
}
export function atmosphere(room){
 const sky=mesh(room,new T.SphereGeometry(396,48,32),new T.ShaderMaterial({
 uniforms:{atlas:{value:atlas},wind:{value:0}},side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D atlas;uniform float wind;varying vec3 ray;
 void main(){vec3 v=normalize(ray);float u=.5+atan(v.x,-v.z)*.15915494;
 vec3 col=texture2D(atlas,vec2(u+wind,asin(clamp(v.y,0.,1.))*.63661977)).rgb;
 gl_FragColor=vec4(col,1.);}`
 }))
 sky.frustumCulled=false;sky.renderOrder=2000
 return sky
}
export function coast(g){
 const r=random(17841)
 function f(x,z){
  return .56*Math.sin(x*.29+Math.cos(.23*z))+.31*Math.sin(x*.63+.54*z)+.13*Math.sin(x*1.51+z*.83)+.07*Math.cos(3.9*x+1.9*z)
 }
 for(let layer=0;layer<3;layer++){
  let elev=(x,v)=>-6.31+(6.6+layer*5.26+4.6*Math.cos(x*.088+3*layer)+4*f(x*.43,v*14))*Math.sin(pi*v)**.57+f(x,12*v)*1.47
  let xyz=(u,v)=>{
   const x=286*u-143
   const inlet=4*f(x*.25,v*3+layer)+2.6*f(x*.67,v*8+layer)
   return [x,elev(x,v)-.45*layer+layer*.62*f(x*.86,v*21),-63-23*layer-31*v+inlet]
  }
  const ridge=skin(g,0xffffff,370,36,xyz,21,5)
  const cols=[],pt=ridge.geometry.attributes.position
  for(let i=0;i<pt.count;i++){
   const y=pt.getY(i),x=pt.getX(i),z=pt.getZ(i)
   const c=new T.Color(y< -4?0x735d42:y<-1+2*f(x*.54,z)||y>12?0x5f5a48:layer?0x183743:0x355a25)
   c.multiplyScalar(.77+.24*f(x,z)+.41*r());cols.push(c.r,c.g,c.b)
  }
  ridge.geometry.setAttribute('color',new T.Float32BufferAttribute(cols,3))
  Object.assign(ridge.material,relief('rock'),{vertexColors:true,roughness:.93})
  if(layer)continue
  const trees=[],tint=[]
  for(let j=0;j<1550;j++){
   const [x,y,z]=xyz(.18+.64*r(),.114+r()*.35)
   if(y< -2.5)continue
   const h=(.57+1.96*r())*(.88+.2*f(x,z)),c=new T.Color(j%2?0x143622:0x244a1f)
   c.multiplyScalar(.61+.8*r())
   const dx=.13*(r()-.5)*h
   for(let k=0;k<8;k++)for(let a=0;a<5;a++){
    const v=k/8,az=(a+r()*.32)*tau/5+k,rad=h*(.122+.143*r())*(1-.8*v)
    const base=y-.196+h*v,top=y+h*(.44+.612*v)
    trees.push(x+dx*v+rad*Math.sin(az),base+.116*r(),z+rad*Math.cos(az),x+dx*v+rad*Math.sin(az+1.43),base-.116*r(),z+rad*Math.cos(az+1.43),x+dx,top,z)
    for(let l of [.29+r()*.29,.57+r()*.42,1.17+r()*.52])tint.push(c.r*l,c.g*l,c.b*l)
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(trees,3));geo.setAttribute('color',new T.Float32BufferAttribute(tint,3));geo.computeVertexNormals()
  mesh(g,geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}))
 }
 // Stratified breakwater supporting the light and scattered skerries.
 const granite=new T.MeshStandardMaterial({color:0x534d43,...relief('rock',3,2),roughness:.91})
 function outcrop(x,y,z,w,h,d){
  const phase=r()*tau
  skin(g,granite,21,9,(u,v)=>{
    const a=tau*u, l=Math.cos(a), k=Math.sin(a)
    const ripple=1+.12*Math.cos(3*a+phase)+.094*Math.sin(7*a+phase)+.044*Math.cos(15*a+2*phase+v*7)
    const f=(1-.43*v-.57*v**6)*ripple
    return [x+w*(l*f+.1*v),y+h*v*(1+.12*Math.sin(a+phase)*(1-v)),z+d*k*f]
  })
 }
 outcrop(6,-6.7,-55,5.1,2.33,8.2)
 for(let j=0;j<36;j++){
  const a=tau*r(),radius=3.1+3.04*r()
  outcrop(6+radius*Math.sin(a),-6.55,-54+radius*Math.cos(a),.36+1.64*r(),.82+r()*1.48,.82+r()*1.12)
 }
 for(let j=0;j<54;j++)outcrop(-65+r()*128,-6.47,-59-r()*6,1.12+3.25*r(),.77+r()*1.65,1.32+2*r())
 const tower=G(g,6,-4.49,-54)
 C(tower,iron,0,.11,0,2.19,.41,2.42)
 for(let i=0;i<14;i++){
  const a=tau*i/14
  C(tower,black,1.78*Math.cos(a),11.72,1.78*Math.sin(a),.034,.81)
 }
 C(tower,metal,0,14.11,0,.043,.94)
 S(tower,red,0,14.62,0,.104)

 for(let i=0;i<4;i++)C(tower,i%2?ivory:oxide,0,1.395+2.79*i,0,1.876-i*.21,2.79,2.086-i*.21,48)
 C(tower,black,0,11.24,0,1.97,.26,1.65)
 C(tower,hot,0,12.14,0,.927,1.55)
 for(let i=0;i<10;i++){const a=tau*i/10;C(tower,iron,.95*Math.cos(a),12.19,.95*Math.sin(a),.061,1.67)}
 C(tower,oxide,0,13.34,0,.108,.97,1.38);O(tower,black,0,12.08,0,1.78,.055)
 for(let i=0;i<7;i++)disk(tower,black,0,1.26+i*1.49,1.999-.112*i,.162,.068)
}
// Rolled pressure vessel, ring stiffeners, cable tray, wet head and berth textiles.
export function habitat(g){
 const cavity=(t,r)=>[2.59-r*Math.cos(t),.095-r*Math.sin(t)]
 const wall=ivory.clone();wall.color.set(0xbac7c3)
 for(let x=-18.95;x<-5.81;x+=2.19){
  skin(g,wall,16,32,(u,v)=>[x+2.197*u,...cavity(.245+v*2.69,2.703)],1,3)
  for(let r of [2.65,2.608]){
   const p=Array.from({length:33},(_,i)=>[x,...cavity(.267+2.63*i/32,r)])
   stroke(g,r>2.62?iron:metal,r>2.62?.103:.062,...p)
  }
  for(let i=0;i<13;i++){
   let [y,z]=cavity(.412+i*.194,2.54)
   disk(g,metal,x,y,z,.039,.063)
  }
  for(let k=0;k<3;k++){
   const a=.52+k*.081,b=2.64-k*.081
   for(let t of [a,b]){
    let [y,z]=cavity(t,2.527)
    bar(g,[black,oxide,metal][k],[x,y,z],[x+2.19,y,z],.039)
   }
  }
  for(let y of [1.9,3.6])B(g,metal,x+1.085,y,-2.257,2.087,.039,.091,.015)
 }
 // Upholstery folds and pinched binding at the bunk ladder
 const quilt=new T.MeshStandardMaterial({color:0x146773,...relief('linen',6,1),roughness:.96})
 for(let y of [.58,2.14]){
  skin(g,quilt,60,19,(u,v)=>[-14.074+u*2.72,y+.569-.45*Math.pow(v,4)+.021*Math.sin(u*63+v)+.038*Math.cos(15*u-3*v),-2.061+1.257*(1-(1-v)**2)+.024*Math.cos(u*57)],2,1)
  for(let i=0;i<3;i++){
   const p=Array.from({length:28},(_,k)=>[-14.077+k*.1,y+.162+i*.037+.021*Math.sin(k*2.33+1)+.038*Math.cos(k*.556-3),-.779+.024*Math.cos(k*2.11)])
   stroke(g,i===1?oxide:ivory,.015,...p)
  }
  for(let k=0;k<6;k++)disk(g,metal,-14.07+k*.668,y,-.922,.033,.044)
  for(let d of [-1,1])bar(g,metal,[-13.012+d*.943,y+.4,-.69],[-13.012+d*.943,y+.934,-.69],.042)
  bar(g,metal,[-13.96,y+.922,-.69],[-12.069,y+.922,-.69],.041)
  B(g,wood,-11.17,y-.061,-.877,1.74,.17,.053,.024)
  label(g,-10.965,y,-.828,.682,.185,y<1?'BUNK  04':'BUNK  03')
 }
 for(let x of [-14.256,-13.704])bar(g,metal,[x,.019,-.53],[x,3.32,-.53],.046)
 for(let j=0;j<7;j++)bar(g,metal,[-14.26,.311+j*.47,-.531],[-13.704,.311+j*.47,-.531],.045)
 for(let x of [-15.83,-15.03]){
  label(g,x,2.56,-1.29,.467,.204,x<-15.5?'J.   LIN':'D.   LEE','#e2b335','#152d38')
  for(let i=0;i<4;i++)B(g,metal,x-.28,.38+i*.796,-1.319,.063,.105,.069,.025)
 }
 for(let d of [-1,1]){
  conduit(g,d<0?oxide:marine,.061,[-9+d*.36,.17,-1.51],[-9+d*.36,1.98,-1.78],[-9+d*.319,2.1,-1.694],[-9,2.14,-1.488])
  finish(g,d<0?red:blue,-9+d*.31,1.82,-1.68,.136)
  bar(g,metal,[-9+d*.31,1.81,-1.62],[-9+d*.31,1.81,-1.37],.061)
  rim(g,d<0?red:marine,-9+d*.31,1.81,-1.366,.155,.032)
 }
 conduit(g,metal,.031,[-9,2.11,-1.461],[-8.76,1.48,-1.222],[-8.311,1.17,-1.57],[-8.28,3.38,-1.63])
 for(let i=0;i<3;i++){
  C(g,metal,-9,4.151+i*.061,.26,.422-i*.079,.062,.443-i*.079)
  C(g,i===1?oxide:marine,-9.665+i*.199,2.754,-1.514,.085,.351,.096)
  C(g,ivory,-9.665+i*.199,2.95,-1.514,.052,.06)
 }
 B(g,metal,-9.476,2.514,-1.564,.898,.058,.39,.015)
 // Inspection / food lock in section, opposing clamps and air bleed
 for(let d of [-1,1]){
  for(let j=0;j<2;j++){
   let x=-5.6+d*(.435+j*.093)
   const p=Array.from({length:19},(_,i)=>[x,1.988+1.073*Math.cos(i*pi/18),.224-1.077*Math.sin(i*pi/18)])
   stroke(g,j?metal:iron,.077,...p)
  }
  for(let y of [1.17,2.94]){B(g,metal,-5.6+d*.382,y,1.461,.145,.437,.136,.036);disk(g,iron,-5.6+d*.382,y,1.554,.058,.07)}
  for(let i=0;i<4;i++)disk(g,metal,-5.6+d*.402,3.38+i*.48,1.463,.053,.053)
 }
 for(let j=0;j<7;j++)B(g,iron,-5.6,3.24+.067*j,1.453,.563,.033,.044,.014)
 finish(g,metal,-5.6,4.22,1.478,.331)
 disk(g,ivory,-5.6,4.22,1.518,.27,.039)
 bar(g,red,[-5.6,4.22,1.55],[-5.47,4.392,1.55],.021)
 for(let k=0;k<3;k++)finish(g,[0x3dd69d,red,gold][k],-5.88+k*.28,.52,1.47,.081)
 for(let k=0;k<6;k++)B(g,k%2?yellow:black,-6.012+k*.164,2.734,1.468,.159,.175,.034).rotation.z=.15
}
export function workDeck(g){
 // Rub rails, caged vents and navigational equipment on the aft-facing bridge.
 const stern=G(g,-20.014,-2.42,-3.29)
 stern.rotation.y=-pi/2
 for(const side of [-1,1]){
  const bridge=G(g,5+side*6.52,10.89,-7)
  bridge.rotation.y=side*pi/2
  for(const x of [-1.53,0,1.53])viewport(bridge,x,0,.007,1.16,1.36,.06)
  bar(bridge,iron,[-2.38,-1.14,.04],[2.38,-1.14,.04],.064)
  bar(bridge,metal,[-2.37,1.03,.16],[2.37,1.03,.16],.052)
  for(let j=0;j<2;j++){
   const x=5+side*(j?2.77:6.15)
   bar(g,iron,[5,17.2,-6],[x,12.63,-6.46],.031)
  }
  for(const x of [-10,12]){
   bar(g,iron,[x+.53*side,11.78,-6.922],[x+.53*side,12.57,-7.33],.202)
   C(g,black,x+.53*side,12.59,-7.33,.22,.107)
  }
  const x=3.87*side
  B(stern,iron,x,-.07,.033,.7,3.5,.095,.044)
  B(stern,black,x,-.065,.184,.53,3.27,.29,.127)
  for(let j=0;j<7;j++)B(stern,iron,x,-1.39+.44*j,.306,.52,.093,.066,.018)
  for(let j=0;j<3;j++)B(stern,j===1?black:yellow,x-1.129*side,1.359+.19*j,.112,.98,.161,.051).rotation.z=-.26*side
 }
 C(g,metal,5,17.4,-6,.146,.67)
 B(g,ivory,5,17.86,-6,4.42,.38,.34,.098).rotation.y=.32
 C(g,black,3.11,12.84,-7.54,.61,.42)
 S(g,ivory,3.11,13.74,-7.54,1.02,1.07,1.02)
 C(g,metal,3.11,13.68,-7.54,1.025,.063)
 for(let j=0;j<2;j++){
   const x=5.4+j*1.23
   B(g,iron,x,12.95,-8.22,1.05,.59,1.06,.062)
   for(let i=0;i<5;i++)B(g,black,x,12.75+.087*i,-7.673,.84,.046,.036)
 }
 for(let y of [-1.5,1.668])B(stern,ivory,0,y,.032,9.1,.126,.081)
 label(stern,0,.554,.069,4.67,1.05,'MARLIN','#075a72','#fff8e3')
 label(stern,0,-.574,.068,2.83,.469,'DIVE SUPPORT','#075a72','#fff8e3')
 for(const x of [-19,5,13]){
   for(const d of [-1,1])B(g,iron,x+.299*d,-2.71,1.97,.073,4.48,.091)
   for(let j=0;j<11;j++)bar(g,j===0||j===10?yellow:metal,[x-.288,-.523-.429*j,1.969],[x+.288,-.523-.429*j,1.969],.04)
 }
 // Scuppers and tide-stained plating below the continuous sheer stripe.
 const tide=art(1024,140,(c,w,h)=>{
   const rng=random(230871)
   for(let i=0;i<800;i++){
    const x=w*rng(),y=h*(.7+rng()*.46),l=8+125*rng()
    c.fillStyle=i%4?'#31231911':'#eea77216';c.fillRect(x,y-l,rng()*2,l)
   }
 })
 const stains=new T.MeshStandardMaterial({map:tide,transparent:true,depthWrite:false,roughness:.89})
 flat(g,stains,-2,-4.28,1.818,34.95,.64)
 for(let j=0;j<7;j++){
  const x=-17+5*j
  B(g,iron,x,-.994,1.834,.78,.223,.113,.056)
  B(g,black,x,-.994,1.903,.635,.147,.037,.052)
 }

 // Coamings, dog fasteners, stencilling, wire runs and a galley draining bench.
 for(let x of [-2.88,6.27,11.7]){
  for(let d of [-1,1]){
   const pts=[[x+d*1.117,.184,-2.669],[x+d*1.121,2.87,-2.669],[x+d*.99,3.734,-2.669],[x,3.915,-2.669]]
   stroke(g,metal,.057,...pts)
   for(let j=0;j<4;j++){
    let y=.519+j*.931
    disk(g,iron,x+d*.972,y,-2.617,.094,.162)
    bar(g,metal,[x+d*.991,y,-2.509],[x+d*.728,y+.105,-2.509],.042)
   }
   bar(g,black,[x+d*.792,.284,-2.572],[x+d*.792,3.691,-2.572],.019)
  }
  disk(g,metal,x,1.61,-2.366,.116,.145)
  disk(g,red,x,1.61,-2.227,.053,.167)
  finish(g,gold,x+.866,3.601,-2.484,.087)
 }
 for(let x of [-4.46,.887,4.992,7.59,12.99]){
  for(let i=0;i<3;i++){
   const u=x+.114*i
   conduit(g,[metal,oxide,black][i],.041,[u,.127,-2.55],[u,3.428,-2.592],[u+.169,3.722,-2.651],[u+.31,4.319,-2.733])
  }
  for(let i=0;i<4;i++)B(g,iron,x+.107,.714+i*.813,-2.538,.447,.064,.074,.021)
 }
 for(let i=0;i<3;i++){
  let y=.286+i*.443
  B(g,wood,-.41,y,-1.264,1.888,.375,.064,.023)
  bar(g,metal,[-.732,y+.03,-1.184],[-.088,y+.03,-1.184],.041)
 }
 B(g,wood,-.29,3.19,-2.39,2.142,.125,.566,.022)
 for(let i=0;i<6;i++){
   const x=-1.137+i*.324
   C(g,i%3?ivory:marine,x,3.435,-2.269,.112,.329)
   rim(g,metal,x+.098,3.46,-2.262,.078,.017)
   C(g,wood,x,3.611,-2.269,.114,.044)
 }
 for(let j=0;j<6;j++){
  let x=-1.22+j*.214
  bar(g,metal,[x,3.056,-2.317],[x,2.69,-2.317],.018)
  S(g,j%2?metal:wood,x,2.611,-2.317,.079,.126,.029)
 }
 for(let x of [8,9,10,13.6,14.6]){
  C(g,ivory,x,2.011,-2,.392,.189)
  label(g,x,1.241,-1.597,.496,.224,'FOAM','#faf0bc','#a03424')
  conduit(g,black,.04,[x,2.765,-2],[x-.415,2.571,-1.813],[x-.39,1.89,-1.836],[x-.349,.699,-2])
 }
 for(let k=0;k<8;k++){
   let x=-4.8+k*2.39
   const pts=[[x,4.885,-.65],[x+.81,4.674,-.64],[x+1.98,4.717,-.62],[x+2.389,4.884,-.65]]
   stroke(g,black,.047,...pts)
   for(let d of [-1,1])bar(g,metal,[x,5.122,-.61],[x+d*.341,4.91,-.61],.039)
 }
 for(let x of [1.711,4.576]){
  for(let j=0;j<7;j++)disk(g,metal,x,1.989+.314*j,-1.194,.033,.049)
  for(let j=0;j<3;j++)bar(g,metal,[x+.108*j,4.001,-1.891],[x+.108*j,4.705,-1.891],.039)
 }
 for(let j=0;j<10;j++){
   const x=1.86+.279*j
   rim(g,metal,x,.37,-1.173,.094,.017)
   B(g,ivory,x,.225,-1.259,.142,.034,.02)
 }
 for(let j=0;j<11;j++){
   const x=2.69+.818*Math.sin(j*tau/11),y=2.89+.818*Math.cos(j*tau/11)
   disk(g,iron,x,y,-.88,.031,.031)
   B(g,metal,x,y,-.859,.037,.006,.013).rotation.z=j
 }
 for(let x of [1.28,5.04])conduit(g,metal,.057,[x,.216,-1.69],[x,.491,-1.202],[x,3.52,-1.211],[x,3.96,-1.71])
 for(let j=0;j<3;j++){
  const x=2.24+j*.32
  finish(g,j===0?red:0x00b983,x,1.971,-1.167,.056)
 }
}
// Non-repeating rippled seabed, plate coral and fine tapered blades.
export function benthos(g){
 const r=random(2181)
 const surface=skin(g,rock,310,188,(u,v)=>{
  let x=u*142-64,z=v*94-51
  const y=.058*Math.sin(x*4+z*5)+.113*Math.cos(x+Math.sin(z*3))+.017*Math.sin(z*27+4*Math.sin(x))+r()*.017
  return [x,-.019+y*ease(.24,2.8,Math.abs(z-.1)),z]
 },48,31)
 surface.material.color.set(0xaa966c)
 const grass=[],tint=[]
 for(let j=0;j<143;j++){
  const x=r()*26-13,z=-3.26-r()*6.73
  if(x>-6&&x<-.67)continue
  for(let i=0;i<11;i++){
   let x0=x+r()*.48,z0=z+r()*.48,w=.022+r()*.059,h=r()*1.7+.46,dx=r()*.75-.375
   for(let k=0;k<5;k++){
    const vertex=(t,d)=>[x0+t*dx+.119*Math.sin(6*t+i)+w*d*(1-t),-.12+h*t,z0+t*t*.27]
    const t=.2*k
    grass.push(...vertex(t,-1),...vertex(t,1),...vertex(t+.2,1),...vertex(t,-1),...vertex(t+.2,1),...vertex(t+.2,-1))
    for(let m=0;m<6;m++)tint.push(.016+.064*t,.09+.365*t,.063+.107*t)
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(grass,3));geo.setAttribute('color',new T.Float32BufferAttribute(tint,3));geo.computeVertexNormals()
 mesh(g,geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}))
 for(let j=0;j<82;j++){
  const x=r()*15-7,z=r()*5-2.8
  if((x>-6&&x<.02&&z<1.69)||(x<1.55&&z>1))continue
  const a=new T.IcosahedronGeometry(.051+r()*.237,1),p=a.attributes.position
  for(let i=0;i<p.count;i++){let k=1+.236*Math.cos(p.getX(i)*18+p.getZ(i)*15);p.setXYZ(i,p.getX(i)*k,p.getY(i)*.629,p.getZ(i)*k)}
  a.computeVertexNormals();mesh(g,a,rock,x,.016,z)
 }
 for(let x of [-1,2.36]){
  for(let d of [-1,1]){
   const t=x+.169*d
   bar(g,iron,[t,1.068,-1.62],[t+.083,1.068,-1.62],1.03)
   for(let j=0;j<12;j++){
    const y=1.068+.973*Math.sin(j*pi/6),z=-1.62+.973*Math.cos(j*pi/6)
    bar(g,metal,[t-.061,y,z],[t+.187,y,z],.066)
   }
  }
 }
}
export function fishBody(g,i){
 const scales=new T.MeshPhysicalMaterial({color:i%3?0xfcaa26:0x39bdcf,roughness:.394,metalness:.257,clearcoat:.34})
 skin(g,scales,25,13,(u,v)=>{
  const a=tau*v,w=Math.pow(Math.sin(u*pi),.71)*(.64+.62*u)
  return [u*.713-.381,.158*Math.cos(a)*w,.097*Math.sin(a)*w]
 })
 outline(g,oxide,-.006,[[-.327,0],[-.555,.138],[-.518,0],[-.56,-.137]],.01,.004)
 outline(g,i%3?yellow:marine,-.008,[[-.15,.076],[-.12,.219],[.117,.119]],.009,.003)
 outline(g,oxide,.09,[[-.026,0],[-.167,-.113],[.078,-.036]],.008,.003)
 disk(g,ivory,.198,.041,.079,.035,.015);disk(g,black,.208,.042,.09,.021,.013)
 stroke(g,ivory,.012,[.11,.105,.059],[.086,0,.099],[.107,-.09,.074])
}
export function deckplate(){
 const m=art(1024,1024,(g,w,h)=>{
 const r=random(8422)
 g.fillStyle='#96aaac';g.fillRect(0,0,w,h)
 for(let k=0;k<58000;k++){g.fillStyle=k%2?'#06252e12':'#efcea614';g.fillRect(r()*w,r()*h,2+r()*5,r()*3)}
 for(let i=0;i<18;i++)for(let j=0;j<73;j++){
  g.save();g.translate(29+57*i,7+j*14)
  g.rotate((i+j)%2?.157:-.157)
  g.beginPath();g.ellipse(0,0,14,1.4,0,0,tau);g.fillStyle='#39555577';g.fill();g.translate(0,-1.05);g.beginPath();g.ellipse(0,0,13,.82,0,0,tau);g.fillStyle='#dce7e5ae';g.fill();g.restore()
 }
 for(let i=0;i<40;i++){
  let x=r()*1024,y=r()*1024,b=g.createRadialGradient(x,y,0,x,y,60+r()*120)
  b.addColorStop(0,i%2?'#1d384330':'#75452223');b.addColorStop(1,'#39454500')
  g.fillStyle=b;g.fillRect(x-200,y-200,400,400)
 }
 })
 return new T.MeshStandardMaterial({color:0x90b2b6,map:m,metalness:.34,roughness:.53,bumpMap:m,bumpScale:.109,...relief('steel',2,3)})
}
