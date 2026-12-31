// A bright graphic face, sculpted clothes and dark articulated lines.
import {facialInk} from './ink.js'
import {T,V,group,ball,box,cyl,ring,mesh,art,pi,tau,ink,line,basic,shadow,dot,path,clip} from '../king/studio.js'
import {satin,brass as gold,lacquer,edgeLight} from './surfaces.js'
const pen=new T.MeshStandardMaterial({color:0x211923,roughness:.58})
const hatFinish=edgeLight(satin(0x25212f,{roughness:.66,clearcoat:.22,clearcoatRoughness:.6}),.31)
const coatColors={king:0x332358,prince:0x603991,advisor:0x235ab0,painter:0x158987,old:0x77543e,priest:0x2d3046,jester:0xbf2646,foreman:0xd6a236,worker:0x15977d}
const tones=[0x226c82,0x994575,0x426d49,0xe17d32,0x4c4983]
function expression(head,cast){
 const map=art(640,640,()=>{}),g=map.image.getContext('2d')
 const geo=new T.SphereGeometry(1,64,40),p=geo.attributes.position
 // Use the blank outer edge of the texture for the back of the head.
 // SphereGeometry duplicates the left seam at u=0 and u=1.
 const uv=geo.attributes.uv
 for(let i=0;i<p.count;i++){
  const front=uv.getX(i)<=.5
  uv.setXY(i,front ? .5+.5*p.getX(i) : 1,.5+.5*p.getY(i))
 }
 const porcelain=new T.MeshStandardMaterial({map,color:0x93929b,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.681,roughness:.71})
 const face=mesh(head,geo,edgeLight(porcelain,.32))
 face.scale.set(.608,.554,.486);face.name='face'
 const draw=facialInk(cast,head,face,g)
 const light=g.createRadialGradient(216,152,97,282,222,379)
 light.addColorStop(0,'#fffefd');light.addColorStop(.71,'#fffafa');light.addColorStop(1,'#ded7e7')
 return (t,state,phase,opt)=>{
  g.save();g.scale(1.25,1.25);g.fillStyle=light;g.fillRect(0,0,512,512)
  if(opt.flush>0){g.save();g.globalAlpha=clip(opt.flush);g.fillStyle='#a553d1';g.fillRect(0,0,512,512);g.restore()}
  g.save();g.translate(256,247);g.scale(1.17,1.17);g.translate(-256,-247)
  if(typeof window!=="undefined"||!opt.skipInk)draw(t,state,phase,opt);g.restore()
  g.restore();map.needsUpdate=true
 }
}
// Width ratios are measured against the outer 1.243-unit head. The underlying
// porcelain and clothing retain the 1.3.1 material definitions.
// Scale the clothing and its details together, leaving hand targets in body space.
export function proportions(who,style={}){
 const royal=who==='king'||who==='prince'
 const robe=style.robe??(royal||who==='advisor'||who==='priest')
 const boss=who==='foreman',worker=who==='worker'
 const width=boss?1.21:worker?.84:robe?.92:.96
 const depth=boss?1.14:worker?.9:.97
 const chin=robe?(royal?2.58:2.37):boss?2.61:2.53
 const hem=robe?(royal?1.66:1.25):boss?1.51:1.47
 const scaleY=(chin+.043-hem)/(1.42-((boss||worker) ? .578 : .598))
 const shoulder=chin+.043-(1.42-1.241)*scaleY
 return {width,depth,scaleY,chin,hem,shoulder,robe,headY:chin+.55}
}
function jacket(body,who,color){
 const royal=who==='king'||who==='prince',suit=who==='foreman'||who==='worker'
 const map=art(768,512,(g,w,h)=>{
  g.fillStyle='#fff';g.fillRect(0,0,w,h)
  const border=(y,height,c)=>{g.fillStyle=c;g.fillRect(0,y,w,height)}
  // The front of LatheGeometry is the UV seam, moved to the back below.
  if(suit){
   for(let d of [-1,1])path(g,'#655579',6,[384,188],[384+52*d,50])
   border(386,7,'#625464')
   for(let j=0;j<4;j++)dot(g,384,200+j*61,8,10,'#433349')
  }else{
   border(357,7,'#85697d');border(465,7,'#77617c')
   for(const d of [-1,1])path(g,'#705477',32,[384-57*d,0],[384+27*d,321])
  }
 })
 const coat=edgeLight(satin(color,{map,roughness:.66,clearcoat:.035,clearcoatRoughness:.31}),.52)
 const shape=[[.001,.62],[.34,.62],[.418,.67],[.44,.83],[.415,1.09],[.35,1.28],[.23,1.4],[.001,1.42]]
 const torso=mesh(body,new T.LatheGeometry(shape.map(([x,y])=>new T.Vector2(x,y)),48),coat,0,0,0)
 torso.rotation.y=pi;torso.scale.z=.84;torso.name='coat'
 // Expand around the local waist, not the world origin.
 const shell=new T.Mesh(torso.geometry,basic(ink,{side:T.BackSide}));shell.scale.set(1.076,1.064,1.076);shell.position.y=-.065;torso.add(shell)
 if(['diver','cook','deck'].includes(who)){
  const chef=who==='cook'
  const tape=satin(chef?0xe02d23:0xffba13)
  for(const d of [-1,1]){
   if(!chef){
    const band=box(body,tape,d*.211,1.067,.301,.098,.485,.039,.014)
    band.rotation.z=-d*.095;band.rotation.y=d*.48
    box(body,0xfff6cc,d*.211,1.054,.327,.1,.073,.028,.006).rotation.y=d*.48
    line(box(body,pen,d*.213,.92,.342,.124,.085,.022,.01))
   }else for(let i=0;i<4;i++) ball(body,pen,d*.09,1.19-i*.117,.36,.026)
  }
  cyl(body,chef?tape:pen,0,1.314,0,.333,.108,.36).scale.z=.9
  cyl(body,chef?0xe42f2a:pen,0,.774,0,.45,.095,.45).scale.z=.85
  box(body,chef?0xfbf1dc:gold,0,.775,.387,.114,.075,.03,.009)
  if(chef)line(ball(body,tape,0,1.26,.342,.084,.124,.052))
 }else if(!suit){
  const trim=satin(royal?0xeb3343:0xfff2ce)
  for(const d of [-1,1]){
   const ribbon=group(body,0,1.161,.35+(d+1)*.013)
   ribbon.rotation.z=d*.48
   box(ribbon,trim,0,0,0,.102,.503,.018,.006)
   if(royal)box(ribbon,gold,0,0,.014,.047,.495,.018,.006)
  }
  for(const [y,h,r,c] of [[.757,.115,.441,royal?trim:gold],[.818,.014,.444,gold],[.697,.014,.438,gold]]){
   cyl(body,c,0,y,0,r,h,r,48).scale.z=.85
  }
 }else{
  const collar=satin(0xfff5dc)
  for(const d of [-1,1])line(box(body,collar,d*.058,1.253,.321,.123,.214,.017,.007),.07).rotation.z=-.46*d
  line(cyl(body,pen,0,.636,0,.412,.115,.367,48),.03).scale.z=.84
  if(who==='worker'){
   for(const d of [-1,1]){
    const strap=group(body,.211*d,1.004,.309)
    strap.rotation.z=-.062*d
    box(strap,pen,0,0,0,.062,.586,.032,.009)
    box(strap,gold,0,-.075,.021,.061,.057,.016,.008)
   }
  }else for(const d of [-1,1]){
   const pocket=group(body,d*.248,.923,.297)
   pocket.rotation.y=d*.53
   line(box(pocket,satin(0xa0652a),0,0,0,.175,.029,.029,.008),.1)
  }
  for(let d of [-1,1])line(ball(body,who==='worker'?satin(0xa42031):pen,.054*d,1.282,.355,.064,.048,.021))
  ball(body,pen,0,1.281,.373,.028)
  for(let j=0;j<4;j++)line(ball(body,gold,0,1.12-.115*j,.374,.027),.2)
  if(who==='foreman')for(let i=0;i<15;i++){
   const u=i/14
   const link=ring(body,gold,.021*i,.938-.079*Math.sin(u*pi),.394-.088*u*u,.018,.007)
   link.rotation.set(.237,i%2?.31:-.31,.41)
  }
 }
 return coat
}
// Keep the robe plumb during upper-body turns. Its top overlaps the coat
// and follows the hip pivot. The existing satin and trim stay on the cloth.
function skirt(root,coat,who,hem){
 const skirt=group(root);skirt.name='robe'
 const royal=who==='king'||who==='prince'
 const bottom=.083,top=hem+.13,r=royal?.542:.602
 const cloth=line(cyl(skirt,coat,0,(top+bottom)*.5,0,.354,top-bottom,r,48),.035)
 cloth.scale.z=.83
 cyl(skirt,royal?0xe43944:gold,0,bottom+.027,0,r+.005,.032,r+.005,48).scale.z=.83
 return skirt
}
function headwear(hat,who,color){
 const dark=hatFinish,felt=satin(color)
 if(who==='cook'){
  const white=satin(0xfff5dd)
  line(cyl(hat,white,0,.585,0,.44,.35,.49),.034)
  for(let n=0;n<5;n++)line(ball(hat,white,(n-2)*.189,.81-.043*Math.abs(n-2),0,.232,.24,.424),.046)
  line(cyl(hat,pen,0,.435,0,.508,.05),.02)
 }else if(who==='diver'||who==='deck'){
  const yellow=satin(who==='diver'?0xffae08:0xef4a1e)
  line(ball(hat,yellow,0,.437,0,.524,.323,.49),.045)
  line(cyl(hat,yellow,0,.433,.034,.589,.069),.03)
  line(ball(hat,pen,0,.57,.46,.173,.16,.075))
  line(ball(hat,0xc98d4b,0,.57,.525,.133,.132,.05))
  ball(hat,basic(0xfff8c2),0,.57,.567,.094,.09,.029)
 }else if(who==='king'||who==='prince'){
  line(cyl(hat,dark,0,.498,0,.44,.17,.47),.06)
  line(box(hat,dark,0,.602,0,1.23,.085,.91,.035),.054)
  box(hat,gold,0,.628,0,1.228,.018,.909,.008)
  for(const y of [.43,.547])ring(hat,gold,0,y,0,.469,.018)
  for(const d of [-1,1])for(let j=0;j<3;j++){
   const x=d*(.528-.016*j),y=.535-j*.074
   if(!j)cyl(hat,pen,x,.49,.399,.011,.199)
   line(ball(hat,lacquer([0x2ac594,0xe6586b,0xffcb59][j]),x,y,.4,.032),.17)
  }
  box(hat,gold,0,.51,.475,.092,.092,.018).rotation.z=pi/4
 }else if(who==='foreman'){
  const shape=[[.002,.419],[.472,.419],[.493,.456],[.49,.534],[.473,.605],[.437,.661],[.383,.71],[.296,.746],[.163,.77],[.001,.774]]
  const bowler=mesh(hat,new T.LatheGeometry(shape.map(([r,h])=>new T.Vector2(r,h)),64),dark)
  bowler.scale.z=.91;bowler.name='bowler'
  const outline=new T.Mesh(bowler.geometry,basic(ink,{side:T.BackSide}))
  outline.scale.set(1.032,1.044,1.032);outline.position.y=-.018;bowler.add(outline)
  const brim=line(cyl(hat,dark,0,.435,0,.648,.039,.632,64),.019)
  brim.scale.z=.89
  ring(hat,pen,0,.472,0,.491,.031).scale.y=.91
  ring(hat,dark,0,.445,0,.636,.017).scale.y=.89
 }else if(who==='worker'){
  const stripes=art(512,128,(g,w,h)=>{
   g.fillStyle='#1c324a';g.fillRect(0,0,w,h)
   g.fillStyle='#f3f2dc';for(let i=0;i<32;i++)g.fillRect(16*i,0,7,h)
  })
  const cap=satin(0xffffff,{map:stripes})
  line(ball(hat,cap,0,.477,0,.543,.186,.46),.04)
  line(ball(hat,dark,0,.423,.205,.526,.037,.409),.036)
  line(cyl(hat,pen,0,.427,0,.52,.065,.518),.018).scale.z=.9
  ball(hat,gold,0,.659,0,.033)
 }else if(who==='advisor'||who==='priest'){
  line(ball(hat,dark,0,.488,0,.247,.235,.204))
  box(hat,gold,0,.525,.203,.764,.031,.039)
  ball(hat,basic(0x38af98),.384,.525,.203,.047)
 }else{
  const cap=line(ball(hat,felt,-.037,.453,0,.526,.19,.463))
  cap.rotation.z=.098
  line(ball(hat,dark,0,.409,.238,.501,.044,.351))
  if(who==='painter')ball(hat,dark,0,.645,0,.047)
 }
}
// Smooth tubular limbs, with fixed vertex counts and no frame-dependent state.
function limb(body,name,radius){
 const lineGroup=group(body);lineGroup.name=name
 const count=10,segments=[]
 for(let i=0;i<count;i++)segments.push(cyl(lineGroup,pen,0,0,0,radius,1,radius,8))
 const up=V(0,1,0)
 return (a,knee,b,route)=>{
  let p=a
  segments.forEach((part,i)=>{
   const u=(i+1)/count
   const q=route?.[i]??a.clone().multiplyScalar((1-u)**2).addScaledVector(knee,2*u*(1-u)).addScaledVector(b,u*u)
   part.position.lerpVectors(p,q,.5);part.scale.y=q.distanceTo(p)+.009
   part.quaternion.setFromUnitVectors(up,q.clone().sub(p).normalize())
   p=q
  })
 }
}
function arm(body,d,fit){
 const set=limb(body,'arm',.03),hand=group(body)
 hand.name='hand'
 ball(hand,pen,0,0,0,.061)
 const pointer=cyl(hand,pen,0,.073,0,.023,.136)
 ball(pointer,pen,0,.068,0,.023)
 const brush=group(hand),palette=group(hand)
 cyl(brush,0x90421e,0,.087,0,.021,.563)
 ball(brush,0xde373b,0,.424,0,.045,.099,.046)
 line(ball(palette,0xaf6237,0,0,.061,.246,.165,.025))
 for(const [i,c] of [0xd82c45,0xffbf29,0x39bc8e,0x4163ce].entries())
  ball(palette,c,-.132+.088*i,.07,.089,.034,.031,.01)
 return ([x,y,z,kind='relax',angle=0,tilt=0,twist=0,guide=null,weight=0,route=null])=>{
  const a=V(d*.354*fit.width,fit.shoulder,.096*fit.depth),b=V(x,y,z)
  const bend=clip(1-a.distanceTo(b)/1.16)
  const elbow=a.clone().lerp(b,.48).add(V(d*(.12+.47*bend),-.05-.34*bend,.13*bend))
  if(y>fit.chin+.13)elbow.x=d*Math.max(.91,d*elbow.x)
  if(guide)elbow.lerp(guide,weight)
  set(a,elbow,b,route)
  hand.position.copy(b);hand.rotation.set(tilt,twist,angle-d*pi/2,'ZXY')
  pointer.visible=kind==='point';brush.visible=kind==='brush';palette.visible=kind==='palette'
  brush.rotation.z=d*pi
 }
}
export function person(scene,who='guest',index=0,style={}){
 const fit=proportions(who,style)
 const root=group(scene),body=group(root),head=group(body,0,fit.headY,0),hat=group(head)
 const phase=index*.613+who.length*.193
 const color=style.color??coatColors[who]??tones[index%tones.length]
 const pivot=fit.hem+.09
 const ground=shadow(root,0,.038,1.53,.723)
 const draw=expression(head,scene)
 const clothes=group(body,0,fit.chin+.043-1.42*fit.scaleY,0)
 clothes.name='jacket'
 clothes.scale.set(fit.width,fit.scaleY,fit.depth)
 const coat=jacket(clothes,who,color)
 const robe=fit.robe?skirt(root,coat,who,fit.hem):null
 headwear(hat,who,color)
 const arms=[-1,1].map(d=>arm(body,d,fit))
 const feet=[-1,1].map(()=>{
  const foot=group(body);foot.name='foot'
  // Short rounded line from the ankle to an outward-facing toe.
  const sole=cyl(foot,pen,0,0,.095,.029,.19,.029,12)
  sole.rotation.x=pi/2
  for(const z of [0,.19])ball(foot,pen,0,0,z,.029)

  return foot
 })
 const legs=feet.map(()=>limb(body,'leg',.027))
 root.traverse(o=>{
  if(o.isMesh&&!o.material.transparent&&o.material.side!==T.BackSide)o.castShadow=true
 })
 function act(t,x,z,state,opt={}){
  root.visible=true;root.position.set(x,opt.y??0,z);root.scale.setScalar(opt.scale??1)
  const wave=(opt.run||0)*Math.sin(opt.stride??(14*t+phase)),laugh=state==='laugh'?Math.sin(17*t+phase):0
  const lift=(opt.jump||0)+.08*Math.abs(wave)
  const lean=(opt.lean||0)+.04*wave+.07*laugh
  body.rotation.set(opt.pitch||0,opt.yaw||0,lean,'YXZ')
  const rise=lift+.023*laugh+.009*Math.sin(5*t+phase)
  body.position.copy(V(0,pivot,0).applyQuaternion(body.quaternion).negate()).y+=pivot+rise
  if(robe){robe.position.y=rise;robe.rotation.y=opt.yaw||0}
  ground.scale.setScalar(1-.51*clip(Math.abs(lift)))
  head.rotation.set((opt.nod||0)+.02*Math.sin(5*t+phase)-.093*laugh,opt.turn||0,(opt.tilt||0)+.02*Math.cos(4*t+phase),'YXZ')
  const [hx,hy,hz,roll]=opt.hatOffset??[0,0,0,0]
  hat.position.set(hx,hy+(opt.hop||0)+.04*Math.abs(laugh),hz)
  hat.visible=!opt.dropHat;hat.rotation.z=roll+.02*Math.cos(6*t+phase)+.06*wave
  head.userData.expression=state
  if(typeof window!=="undefined"||!opt.skipInk)draw(t,state,phase,opt)
  const crawl=opt.crawl||0
  body.position.y-=.92*crawl
  const inverse=body.quaternion.clone().invert()
  for(let j=0;j<2;j++){
   const d=2*j-1
   const ankle=V(d*(.122+(opt.stance||0)),0,d*.46*wave).applyAxisAngle(V(0,1,0),opt.yaw||0)
   ankle.y=.035+(opt.jump||0)+.225*Math.max(0,d*wave)
   if(opt.seated){
    const s=opt.seatMix??1,impulse=opt.kick??0
    ankle.set(d*(.193+.113*impulse),.041+.438*s+.235*impulse,.91*s+impulse*(.141+.119*d))
   }
   if(crawl){
    const stride=13.27*t
    ankle.x-=crawl*(.957+.315*d*Math.sin(stride));ankle.z=d*.293*crawl
    ankle.y=.043+crawl*(.086+.168*Math.max(0,-d*Math.cos(stride)))
   }
   ankle.sub(body.position).applyQuaternion(inverse)
   feet[j].position.copy(ankle)
   const direction=(opt.yaw||0)+d*.93
   feet[j].quaternion.setFromAxisAngle(V(0,1,0),direction).premultiply(inverse)
   const hip=V(d*.109,fit.hem+.06,0)
   const knee=hip.clone().lerp(ankle,.5)
   knee.x+=d*.025
   knee.z+=.067+.49*Math.max(0,d*wave)
   if(crawl){
    const phase=13.27*t
    const planted=V(-.25-.319*d*Math.sin(phase),.052+.191*Math.max(0,-d*Math.cos(phase)),d*.304)
    planted.sub(body.position).applyQuaternion(inverse)
    const joint=knee.clone().lerp(planted,crawl)
    const route=Array.from({length:10},(_,i)=>i<5?hip.clone().lerp(joint,(i+1)/5):joint.clone().lerp(ankle,(i-4)/5))
    legs[j](hip,joint,ankle,route)
   }else if(opt.seated){
    const joint=V(d*.191,fit.hem+.09,.825*(opt.seatMix??1)).sub(body.position).applyQuaternion(inverse)
    const route=Array.from({length:10},(_,i)=>i<5?hip.clone().lerp(joint,(i+1)/5):joint.clone().lerp(ankle,(i-4)/5))
    legs[j](hip,joint,ankle,route)
   }else legs[j](hip,knee,ankle)
   const target=opt[j?'R':'L']??[d*(.445*fit.width+.028*Math.sin(t*4+phase)),fit.hem-.035+.11*d*wave,.21-.34*d*wave]
   arms[j](typeof target==='function'?target({head,hat,body}):target)
  }
  return body
 }
 return Object.assign(act,{root,body,head,hat,ground,feet,fit})
}
