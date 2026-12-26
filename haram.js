// Architectural model in metres. One person in the foreground measures ~1.70 m.
// The picture is a reference for massing and light. All artwork and geometry are procedural.
import {T,V,group,box,cyl,ball,rod,ring,mesh,art,pi,tau,random,basic,shadow,ease} from './king/studio.js'
import {slab,surface} from './stone.js'
import {person} from './studio/actors.js'
const C=Math.cos,S=Math.sin,M=1/.45,datum=-111,stone=0xeadfcb,white=0xfff5e6,glass=0x39333b
const paint=(color,roughness=.62,metalness=0,opts={})=>new T.MeshStandardMaterial({color,roughness,metalness,...opts})
const gold=paint(0xf6ba55,.31,.68,{emissive:0x451b02}),lamp=basic(0xffeab0),bronze=paint(0xb58950,.54,.31)
function embroidery(door=false){
 const map=art(1024,door?1536:144,(g,w,h)=>{
  g.fillStyle=door?'#19161c':'#ad741f';g.fillRect(0,0,w,h)
  const star=(x,y,r,n=8)=>{
   g.beginPath()
   for(let i=0;i<n*2;i++){
    const d=i%2?.56*r:r,a=pi*i/n
    g.lineTo(x+d*C(a),y+d*S(a))
   }
   g.closePath();g.stroke()
  }
  g.strokeStyle='#fbcd66';g.fillStyle='#edd079';g.lineWidth=5
  for(let k=0;k<3;k++)g.strokeRect(k*11+4,k*11+4,w-8-k*22,h-8-k*22)
  if(door){
   for(let i=0;i<5;i++){
    g.strokeRect(51,i*289+41,922,266)
    for(let j=0;j<6;j++){star(128+154*j,173+289*i,68);star(128+154*j,173+289*i,34)}
   }
  }else{
   g.fillStyle='#39281b';g.fillRect(0,30,w,84)
   for(let i=0;i<36;i++){star(14+29*i,74,19,6);g.strokeRect(29*i,42,29,58)}
  }
 })
 return paint(0xfff6d9,.49,.29,{map,emissiveMap:map,emissive:0x945d2a})
}
function sanctuary(p){
 const q=group(p);q.rotation.y=-.405
 const weave=art(512,512,(g,w,h)=>{
  g.fillStyle='#17161e';g.fillRect(0,0,w,h)
  for(let i=0;i<54;i++)for(let j=0;j<20;j++){
   g.strokeStyle='#323038';g.lineWidth=1;g.beginPath()
   g.moveTo(j*26,i*10);g.lineTo(j*26+13,i*10+6);g.lineTo(j*26+26,i*10);g.stroke()
  }
 })
 const silk=paint(0x99959a,.895,.02,{map:weave,bumpMap:weave,bumpScale:.009,envMapIntensity:.11})
 const h=13.1,w=11.68,d=10.1
 box(q,silk,0,h/2,0,w,h,d,.038)
 box(q,stone,0,.115,0,w+.51,.23,d+.51,.04)
 const band=embroidery(),panel=embroidery(true)
 for(let k=0;k<4;k++){
  const width=k%2?d:w,z=(k%2?w:d)/2+.015
  const wall=group(q);wall.rotation.y=k*pi/2
  for(let i=-2;i<=2;i++){
   box(wall,band,width*i/5,9.58,z,width/5-.006,.944,.034)
   if(!k&&i===-1)continue
   if(i%2)box(wall,band,width*i/5,8.41,z,1.83,.489,.033)
   else cyl(wall,gold,width*i/5,8.41,z,.315,.069,.315,8).rotation.x=pi/2
  }
  for(let y of [9.048,10.13])box(wall,gold,0,y,z,width,.048,.033)
 }
 const door=group(q,-2.58,0,d/2+.07)
 box(door,panel,0,5.36,0,3.21,7.34,.078)
 box(door,gold,0,3.44,.06,1.96,3.44,.11)
 for(let a of [-1,1]){
  box(door,bronze,a*.463,3.43,.124,.846,3.26,.053)
  for(let i=0;i<4;i++){
   const y=2.27+i*.781
   box(door,gold,a*.463,y,.158,.758,.69,.033)
   cyl(door,bronze,a*.463,y,.197,.243,.03,.243,8).rotation.x=pi/2
  }
 }
 box(q,gold,w/2+.57,h-.44,.31,1.24,.31,.35)
 // Low semi-circular wall and two lamps at its openings.
 for(let j=0;j<36;j++){
  let a=(j+.5)/36*2.94-1.47
  const part=group(q,w/2+5.54*C(a),0,5.54*S(a));part.rotation.y=-a
  box(part,stone,0,.59,0,1.28,1.16,.5)
  box(part,white,0,1.18,0,1.31,.091,.51)
  box(part,bronze,0,.18,0,1.313,.083,.51)
 }
 for(let a of [-1.4,-.14,1.4]){
  const b=group(q,w/2+5.54*C(a),1.23,5.54*S(a))
  cyl(b,gold,0,.38,0,.082,.76);cyl(b,0x07635a,0,1,0,.22,.66,.22,8)
  for(let y of [.68,1.32])cyl(b,gold,0,y,0,.251,.111,.251,8)
  cyl(b,gold,0,1.54,0,.018,.37,.287,8)
 }
 shadow(q,0,.03,19,16).position.y=.014
 // A projected ground shadow, fixed to the southwest edge of the masonry.
 const geom=new T.Shape();geom.moveTo(-5.8,5);geom.lineTo(5.8,5);geom.lineTo(10.2,-2);geom.lineTo(10.2,-12);geom.lineTo(-1.2,-12);geom.lineTo(-5.8,-5)
 mesh(q,new T.ShapeGeometry(geom),basic(0x272341,{transparent:true,opacity:.3,depthWrite:false}),0,.009,0).rotation.x=-pi/2
}
function colonnade(p,outer){
 const R=outer?103:79,n=outer?52:128,w=2*R*Math.tan(pi/n),z=outer?0:0
 const h=outer?18.3:7.43,base=outer?10.9:4.88,a=w*.43,rise=h-base-.38
 const hole=new T.Shape()
 hole.moveTo(-w/2,h);hole.lineTo(-w/2,base);hole.lineTo(-a,base)
 hole.bezierCurveTo(-a,base+rise*.59,-a*.62,h-.9,0,h-.38)
 hole.bezierCurveTo(a*.62,h-.9,a,base+rise*.59,a,base)
 hole.lineTo(w/2,base);hole.lineTo(w/2,h)
 const geo=new T.ExtrudeGeometry(hole,{depth:outer?2.1:.69,bevelEnabled:false,curveSegments:12})
 const trim=outer?stone:bronze,back=paint(outer?0x352421:0x977349,.87,.08)
 const c=outer?0xdfd1bb:0xe1ad61
 const dome=new T.SphereGeometry(1.66,14,7,0,tau,0,pi/2)
 const arch=new T.TorusGeometry(a,.074,5,26,pi)
 // Enough return on each side for the widest camera arc.
 for(let j=-Math.ceil(n*.263);j<=Math.ceil(n*.263);j++){
  let b=2*pi*j/n
  const q=group(p,R*S(b),0,-R*C(b));q.rotation.y=-b
  if(outer){
   for(let b of [-1,1]){
    box(q,bronze,b*w*.34,10.5,-4,.363,18.4,.363)
    box(q,lamp,b*w*.34,14.9,-3.71,.117,.336,.177)
   }
   for(let y of [6.78,12.25])box(q,bronze,0,y,-3,w*1.03,.17,1.93)
   box(q,back,0,10.9,-9,w*1.13,21.8,.3)
   for(let y of [8,11.5,18.9,22.16,23.41]){
    box(q,white,0,y,-1,w,.283,4.31)
    box(q,bronze,0,y-.205,1.04,w,.083,.14)
   }
   box(q,glass,0,20.64,-2.46,w,3.18,.25)
   for(let j=-3;j<=3;j++){
    box(q,stone,w*j/7,20.67,.38,.281,3.42,.82)
    box(q,stone,w*j/7,22.81,.46,.135,1.12,.24)
    box(q,lamp,w*j/7,18.6,1.06,.372,.085,.1)
   }
   if(j%3===0){
    cyl(q,0x6a6a64,0,26,.2,.094,6)
    for(let d of [-1,0,1])box(q,lamp,d*.66,29.03,.21,.61,.49,.5)
   }
  }else{
   mesh(q,dome,white,0,h+.24,-1.26).scale.y=.49
   box(q,stone,0,h+.069,-1.16,w,.22,3.26)
   cyl(q,gold,0,h+1.14,-1.25,.043,.42,.065,8)
  }
  mesh(q,geo,c,0,0,outer?-1.78:-.44)
  mesh(q,arch,trim,0,base,outer?.37:.34).scale.y=rise/a
  for(let j=0;j<7;j++)box(q,lamp,w*(j-3)/7,h-.076,outer?.41:.36,.19,.077,.086)
  const x=w*.5
  if(outer)box(q,stone,x,base/2,-.96,w*.136,base,3.6)
  else {
   for(let b of [-.152,.152]){
    cyl(q,white,x+b,base/2,0,.128,base,.146,10)
    cyl(q,gold,x+b,base-.26,0,.214,.64,.13,8)
    cyl(q,stone,x+b,.32,0,.16,.64,.181,8)
   }
   box(q,gold,x,base,0,.719,.377,.68)
   box(q,bronze,x,h-.72,.272,.31,.329,.079).rotation.z=pi/4
  }
  cyl(q,bronze,0,h-1.25,0,.024,2.25,.024,6)
  cyl(q,lamp,0,h-2.32,0,outer?.39:.186,outer?.81:.481,outer?.26:.122,8)
 }
}
function spire(o,x,z,h){
 const q=group(o,x,0,z);q.scale.setScalar(h/90)
 for(let [a,b,r] of [[0,24,4.3],[24,55,3.28],[55,75,2.35],[75,82,1.74]]){
  cyl(q,0xe8e4de,0,(a+b)/2,0,r,b-a,r+.18,12)
  for(let k=0;k<12;k++){
   let a1=k*pi/6
   box(q,0x857c79,(r+.06)*S(a1),(a+b)/2,(r+.06)*C(a1),.36,(b-a)*.71,.36).rotation.y=a1
  }
  for(let j=0;j<3;j++)cyl(q,j===1?bronze:white,0,b+j*.35-1,0,r+1.87,.36,r+1+j*.15,12)
  for(let k=0;k<20;k++)cyl(q,bronze,(r+1.63)*C(tau*k/20),b+.55,(r+1.63)*S(tau*k/20),.082,1.38,.082,6)
  cyl(q,bronze,0,b+1.26,0,r+1.97,.254,r+1.97,12)
 }
 cyl(q,stone,0,84.1,0,.18,5,2.6,12);cyl(q,gold,0,87.4,0,.076,3,.13)
 ball(q,gold,0,88.64,0,.421);mesh(q,new T.TorusGeometry(.88,.153,6,20,pi*1.5),gold,0,89.6,0).rotation.z=.75*pi
}
function skyline(p){
 const rand=random(3081)
 const map=art(256,512,(g,w,h)=>{
  g.fillStyle='#a78a78';g.fillRect(0,0,w,h)
  for(let j=0;j<25;j++)for(let i=0;i<8;i++){
   g.fillStyle=['#49586a','#232839','#3b4657','#9d9593','#725c4b'][Math.floor(rand()*4.24)]
   g.fillRect(i*32+3,j*20+3,25,15)
   g.fillStyle='#d7b697';g.fillRect(i*32,j*20,2,20)
  }
 })
 const distant=(color,m=null)=>paint(color,.79,0,{map:m,fog:false,emissive:0x3d3d51,emissiveIntensity:.62})
 const facade=distant(0xcac1b8,map),frame=distant(0xb3927c),gilt=distant(0xc8944f),roof=distant(0x526874)
 const q=group(p,-124,0,-986);q.rotation.y=.155
 const tower=(o,x,z,w,h)=>{
  const n=group(o,x,0,z)
  box(n,facade,0,h/2,0,w,h,w)
  for(let j=0;j<4;j++){
   const wall=group(n);wall.rotation.y=j*pi/2
   for(let i=-4;i<=4;i++)box(wall,frame,w*i/9,h/2,w*.498,w*.022,h,w*.052)
  }
  for(let j=0;j<7;j++)box(n,j%2?roof:frame,0,h*(.04+j*.16),0,w*1.063,3,w*1.063)
  box(n,frame,0,h+2,0,w*1.07,6,w*1.07)
  box(n,roof,0,h+7,0,w*.88,5,w*.88)
  for(let d of [-1,1])cyl(n,frame,d*w*.404,h+9,w*.364,w*.044,19,w*.064,10)
 }
 for(let d of [-1,1])for(let k=0;k<3;k++)tower(q,d*(95+83*k),-29+40*k,76,[293,244,217][k])
 tower(q,0,0,91,367);tower(q,0,0,69,440)
 box(q,roof,0,480,0,73,72,73)
 for(let d of [-1,1])for(let k of [-1,1])cyl(q,frame,34*d,481,34*k,5,91,6,8)
 const clock=art(768,768,(g,w,h)=>{
  g.fillStyle='#efe9d5';g.fillRect(0,0,w,h);g.translate(384,384)
  g.fillStyle='#272531'
  for(let i=0;i<60;i++){
   g.fillRect(i%5?-3:-10,-350,i%5?6:20,i%5?15:62);g.rotate(pi/30)
  }
  g.rotate(-1.25);g.fillRect(-10,-278,20,317);g.rotate(1.78);g.fillRect(-14,-199,28,247)
 })
 for(let i=0;i<4;i++){
  let f=group(q,0,479,0);f.rotation.y=pi*i/2
  cyl(f,distant(0xffffee,clock),0,0,37,25,.98,25,64).rotation.x=pi/2
  ring(f,gilt,0,0,38,25,2).rotation.x=0
  for(let d of [-1,1])box(f,frame,d*30,0,37,4,71,4)
 }
 for(let j=0;j<7;j++)box(q,j%2?gilt:roof,0,517+j*4,0,78-9*j,4.1,78-9*j)
 cyl(q,gilt,0,559,0,1.6,39,9,12);ball(q,gilt,0,576,0,4)
 mesh(q,new T.TorusGeometry(10.7,1.92,8,44,pi*1.52),gilt,0,589,0).rotation.z=.74*pi
 for(let i=-12;i<=12;i++)if(Math.abs(i)>1)tower(p,35*i,-339-rand()*51,31,26+39*rand())
}
function marble(p){
 const mat=slab(true,91);mat.map.wrapS=mat.map.wrapT=T.RepeatWrapping
 mat.map.repeat.set(62,62);mat.color.set(0xd7deea);mat.roughness=.22
 const grid=art(512,512,(g,w,h)=>{
  g.fillStyle='white';g.fillRect(0,0,w,h);g.strokeStyle='#a5a7a5';g.lineWidth=3
  for(let i=0;i<4;i++)for(let j=0;j<5;j++)g.strokeRect(i*128,j*102.4,128,102.4)
 })
 grid.wrapS=grid.wrapT=T.RepeatWrapping;grid.repeat.set(62,62)
 mat.onBeforeCompile=s=>{
  s.uniforms.paving={value:grid}
  s.vertexShader='varying vec3 plaza;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nplaza=(modelMatrix*vec4(transformed,1.)).xyz;')
  s.fragmentShader='varying vec3 plaza;uniform sampler2D paving;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=texture2D(paving,vMapUv).rgb;')
   .replace('#include <opaque_fragment>',`
    vec3 ray=normalize(plaza-cameraPosition);
    float edge=smoothstep(-8.,-36.,plaza.z);
    float horizon=pow(1.-abs(ray.y),3.);
    vec2 k=vec2(plaza.x,plaza.z+111.);
    float f=clamp((-98.-plaza.z)/min(-.01,ray.z),0.,550.);
    vec2 uv=vec2(plaza.x+ray.x*f,abs(ray.y)*f);
    float blur=.9+.026*f;
    float panel=(1.-smoothstep(12.-blur,14.+blur,abs(uv.x)))*(1.-smoothstep(25.-blur,31.+blur,uv.y))*step(-98.,plaza.z);
    float jitter=.005*sin(plaza.z*4.7+plaza.x)*cos(plaza.x*6.);
    float glisten=exp(-abs(ray.x-.171+jitter)*26.)*pow(1.-abs(ray.y),1.55);
    float lamps=pow(.5+.5*sin(91.*ray.x+jitter*38.),17.);
    float sparkle=lamps*exp(-abs(ray.y+.105)*17.);
    outgoingLight*=1.-.48*panel*edge;
    outgoingLight+=edge*vec3(1.,.69,.34)*(glisten*.96+.24*sparkle);
    #include <opaque_fragment>
   `.replace('smoothstep(-8.,-36.,plaza.z)','(1.-smoothstep(-36.,-8.,plaza.z))'))
 }
 mesh(p,new T.PlaneGeometry(246,246),mat,0,-.002,0).rotation.x=-pi/2
}
export function haram(o){
 const p=group(o,0,0,datum);p.scale.setScalar(M)
 marble(p);sanctuary(p);colonnade(p,false);colonnade(p,true)
 for(let [x,z,h]of [[-45,-130,89],[45,-130,89],[-122,-43,82],[121,-43,82],[-14,-182,65],[93,-115,77]])spire(p,x,z,h)
 skyline(p)
}
// The distant figures share the same circular white faces and ink as the near rig.
// Batched geometry with a stable instance index and a constant arc per pilgrim.
export function procession(cast){
 const rand=random(11359),walkers=[]
 for(let i=0;i<10;i++){
  const radius=31+6.44*i,n=22+i*4,offset=rand()*tau
  for(let j=0;j<n;j++)walkers.push({radius,angle:offset+tau*(j+.27*rand())/n,v:(1.86+rand()*.03+i*.033)/radius,phase:rand()*tau,scale:.86+.16*rand(),dark:rand()<.235})
 }
 const parts=[],total=walkers.length,proxy=new T.Object3D(),point=new T.Vector3()
 const part=(geom,mat,name)=>{
  const m=new T.InstancedMesh(geom,mat,total);cast.add(m);m.frustumCulled=false;m.name=name
  parts.push(m);return m
 }
 const globe=new T.SphereGeometry(1,10,7),stick=new T.CylinderGeometry(1,1,1,6)
 const expression=art(256,128,(g,w,h)=>{
  g.fillStyle='#fffdf8';g.fillRect(0,0,w,h)
  g.fillStyle='#231c28'
  for(let d of [-1,1]){
   g.beginPath();g.ellipse(64+d*12,62,3.7,6,0,0,tau);g.fill()
   g.fillRect(58+d*12,49,12,3)
  }
  g.beginPath();g.arc(64,72,9,.38,2.76);g.lineWidth=3.4;g.strokeStyle='#352034';g.stroke()
 })
 const head=part(globe,paint(0xfff7e8,.69,0,{map:expression}),'kepala'),edge=part(globe,basic(0x241d26,{side:T.BackSide}),'tinta')
 const coat=part(new T.CylinderGeometry(.335,.546,1,10),paint(0xffffff),'busana'),wrap=part(globe,paint(0xffffff),'penutup kepala')
 const limbs=Array.from({length:4},()=>part(stick,basic(0x251d2b),'langkah'))
 const shade=part(new T.CircleGeometry(1,10),basic(0x291a33,{transparent:true,depthWrite:false,opacity:.26}),'bayangan')
 const reflection=part(new T.PlaneGeometry(1,1),basic(0xffffff,{transparent:true,depthWrite:false,opacity:.29}),'pantulan')
 for(let [j,p] of walkers.entries()){
  const color=new T.Color(p.dark?0x222331:rand()>.18?0xf8f4ea:0xc4c1b8)
  for(let part of [coat,wrap,reflection])part.setColorAt(j,color)
 }
 const shoulders=part(globe,paint(0xf7f2e9),'selendang')
 for(let [j,p] of walkers.entries())shoulders.setColorAt(j,new T.Color(p.dark?0x1f202a:0xfaffff))
 const centers=walkers.map(()=>V())
 function update(t){
  walkers.forEach(({radius,angle,v,scale,dark,phase},j)=>{
   const u=angle+v*t,x=radius*S(u),z=datum+radius*C(u),gait=S(6.85*t+phase),rise=.066*Math.abs(gait),yaw=pi/2+u
   centers[j].set(x,0,z)
   function put(m,a,b,c,sx,sy,sz,rx=0,ry=yaw){
    proxy.position.set(x+scale*(C(yaw)*a+S(yaw)*c),scale*b,z+scale*(-S(yaw)*a+C(yaw)*c))
    proxy.rotation.set(rx,ry,0,'YXZ');proxy.scale.set(sx*scale,sy*scale,sz*scale)
    proxy.updateMatrix();m.setMatrixAt(j,proxy.matrix)
   }
   put(coat,0,1.46+rise,0,1,2.01,1)
   put(shoulders,0,2.28+rise,-.034,.448,.242,.399)
   put(head,0,2.97+rise,0,.578,.545,.492)
   put(edge,0,2.97+rise,0,.617,.582,.525)
   put(wrap,0,3.34+rise,-.083,.568,.246,.473)
   for(let k=0;k<2;k++){
    const d=2*k-1
    put(limbs[k],.146*d,.31+rise,.158*d*gait,.045,.602,.045,-.45*d*gait)
    put(limbs[2+k],.414*d,1.804+rise,-.18*d*gait,.055,.86,.055,.43*d*gait)
   }
   put(shade,.12,.022,0,.85,1.46,1,-pi/2,.41)
   proxy.rotation.set(-pi/2,0,0);proxy.position.set(x,.017,z+1.48);proxy.scale.set(.82,3.03*scale,1);proxy.updateMatrix();reflection.setMatrixAt(j,proxy.matrix)
  })
  for(let m of parts)m.instanceMatrix.needsUpdate=true
 }
 update.centers=centers
 return update
}
