import {sky} from './airspace.js'
import {columns as W,rows as H,solver,posePins,effort} from './tension.js'
import {gesture} from './studio/direction.js'
import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {interior} from './interior.js'
import {mountNateWalker} from './NateWalker.js'
import {sofa,remote} from './props.js'

function handset(p){
 const cell=group(p)
 box(cell,ink,0,0,0,.181,.326,.027,.013)
 const cards=[false,true].map(success=>sign(cell,0,0,.014,.163,.303,(c,w,h)=>{
  c.fillStyle='#fff6df';c.fillRect(0,0,w,h);c.fillStyle='#192a40';c.fillRect(0,0,w,h*.138)
  text(c,'QuickCart',w*.5,h*.079,h*.061,'#ffcc58')
  text(c,'TV Remote',w*.5,h*.214,h*.057,'#172235')
  c.fillStyle='#1f2942';c.beginPath();c.roundRect(w*.355,h*.288,w*.29,h*.332,w*.056);c.fill()
  c.fillStyle='#f84935';c.beginPath();c.arc(w*.43,h*.326,w*.029,0,7);c.fill()
  c.fillStyle='#a6b4cc';c.beginPath();c.arc(w*.5,h*.403,w*.081,0,7);c.fill()
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){c.fillStyle='#fff';c.fillRect(w*(.4+j*.081),h*(.48+i*.04),w*.042,h*.016)}
  text(c,'$12.99',w*.5,h*.715,h*.055,'#222942')
  c.fillStyle=success?'#137953':'#ffbf42';c.beginPath();c.roundRect(w*.075,h*.787,w*.85,h*.143,40);c.fill()
  text(c,success?'Ordered!':'Buy now',w*.5,h*.86,h*.062,success?'#ffffff':'#241830')
 },0,512))
 return {cell,cards}
}
function brokenGlass(cast){
 const r=seed(4852),p=group(cast)
 const pieces=Array.from({length:94},(_,i)=>{
  const g=new T.BufferGeometry(),u=.032+.136*r(),v=.054+.214*r()
  g.setAttribute('position',new T.Float32BufferAttribute([u*.5,0,0,-u*.6,-v*.44,0,0,v*.73,0],3))
  g.computeVertexNormals()
  const m=mat(i%5?0xaceeff:0xffffff,.075,.44,{side:T.DoubleSide,transparent:true,depthWrite:false,opacity:.61})
  const o=mesh(p,g,m,0,0,0)
  return {o,x:-2.73+2.17*r(),y:.89+r()*1.69,vx:r()*3.25-.5,vy:r()*4,vz:1.65+3*r(),delay:r()*.17}
 })
 return t=>{
  p.visible=t>29.53&&t<30.88
  for(const {o,x,y,vx,vy,vz,delay} of pieces){
   const d=t-29.53-delay,y2=y+vy*d-6*d*d
   o.visible=d>0&&y2>.038&&!(y2<1.15&&Math.abs(x+vx*d)<1.48&&Math.abs(-1.11+vz*d)<.6)
   o.position.set(x+vx*d,y2,-1.11+vz*d);o.rotation.set(d*vy*2,vx*d*3,d*vz*2);o.material.opacity=.77*(1-ease(30.36,30.81,t))
  }
 }
}
// A continuous rolled hem follows both faces and wraps all four corners.
function binding(cast,cloth){
 const order=[],D=W+1
 for(let i=0;i<W;i++)order.push(i)
 for(let i=0;i<H;i++)order.push(W+i*D)
 for(let i=W;i>0;i--)order.push(i+H*D)
 for(let j=H;j>0;j--)order.push(j*D)
 const count=order.length,sides=8,hem=new T.BufferGeometry(),indices=[]
 const pos=new T.BufferAttribute(new Float32Array(count*sides*3),3)
 const nrm=new T.BufferAttribute(new Float32Array(count*sides*3),3)
 for(let i=0;i<count;i++)for(let j=0;j<sides;j++){
  const a=i*sides+j,b=i*sides+(j+1)%sides,c=(a+sides)%(count*sides),d=(b+sides)%(count*sides)
  indices.push(a,b,c,c,b,d)
 }
 hem.setAttribute('position',pos);hem.setAttribute('normal',nrm);hem.setIndex(indices)
 const edge=mesh(cast,hem,mat(0xba5431,.82,.013,{side:T.DoubleSide}),0,0,0)
 edge.frustumCulled=false
 const p=cloth.attributes.position,n=cloth.attributes.normal
 const a=V(),b=V(),normal=V(),tangent=V(),right=V()
 return ()=>{
  for(let i=0;i<count;i++){
   const k=order[i]
   a.fromBufferAttribute(p,k);normal.fromBufferAttribute(n,k)
   tangent.fromBufferAttribute(p,order[(i+1)%count]).sub(b.fromBufferAttribute(p,order[(i+count-1)%count])).normalize()
   right.crossVectors(tangent,normal).normalize()
   for(let j=0;j<sides;j++){
    const l=i*sides+j,theta=j*pi*2/sides
    b.copy(normal).multiplyScalar(C(theta)).addScaledVector(right,S(theta))
    nrm.setXYZ(l,b.x,b.y,b.z);b.multiplyScalar(.0057).add(a)
    pos.setXYZ(l,b.x,b.y,b.z)
   }
  }
  pos.needsUpdate=nrm.needsUpdate=true
 }
}
export function plaid(cast,view,adjust){
 const map=texture(512,512,(c,w,h)=>{
  const r=seed(311);c.fillStyle='#f5b052';c.fillRect(0,0,w,h)
  for(let i=0;i<2;i++){
   c.translate(w,0);c.rotate(pi/2)
   for(let j=0;j<4;j++){
    for(const [dx,width,color] of [[0,46,'#b64338aa'],[12,21,'#63293795'],[48,6,'#fff5cd'],[86,3,'#732837']]){
     c.fillStyle=color;c.fillRect(128*j+dx,0,width,h)
    }
   }
   for(let j=0;j<512;j++){c.fillStyle='rgba(48,10,26,'+r()*.14+')';c.fillRect(j,0,1,h)}
  }
 })
 const geo=new T.PlaneGeometry(1,1,W,H),m=weave(0xffffff,4)
 m.side=T.DoubleSide;m.map=map;map.anisotropy=8
 const blanket=mesh(cast,geo,m,0,0,0)
 blanket.frustumCulled=false
 const p=geo.attributes.position,finish=binding(cast,geo)
 view.fabric=p
 return t=>{
  const handles=solver(t,p)
  if(adjust)adjust(p)
  view.anchors=handles
  p.needsUpdate=true
  geo.computeVertexNormals()
  finish()
  return handles[0]
 }
}
export function build(room,cast,view){
 const {curtains,glass,screen}=interior(room,cast)
 const flight=sky(room,cast)
 const {p,lever,knob,handle}=sofa(cast);handle.mesh=p.children.find(o=>o.isMesh&&o.geometry.type==='CylinderGeometry')
 lever.position.x=-.269;knob.position.set(-.288,.302,.662);handle(lever.position.toArray(),knob.position.toArray())
 box(p,weave(0xd27e3d),-.895,.673,.187,.75,.173,.555,.083).rotation.z=-.12
 box(p,weave(0xfac26d),-.967,.777,.218,.593,.29,.585,.126).rotation.z=-.29
 const barb=group(p)
 const hookMetal=metal(0xc0d8d4)
 bar(barb,hookMetal,[0,0,0],[.032,.021,.006],.009)
 bar(barb,hookMetal,[.032,.021,.006],[.064,.016,.009],.009)
 bar(barb,hookMetal,[.064,.016,.009],[.068,-.004,.004],.009)
 ball(barb,hookMetal,.068,-.004,.004,.01)
 box(p,weave(0xa74c35),1.019,.837,.031,.347,.479,.231,.097).rotation.z=-.36
 shadow(p,-.147,.24,2.59,.84,.591,.56)
 const cradle=group(p,-.075,.724,.209),hero=mountNateWalker(cradle,{worldScale:1})
 const {cell,cards}=handset(p)
 const first=remote(p);first.rotation.set(-pi/2,0,.36);first.position.set(.521,.479,2.861);first.scale.setScalar(1.44)
 
 const drape=plaid(p,view),breakWindow=brokenGlass(cast)
 const wand=group(p)
 const sections=[[0x63301e,.024],[gold,.026],[0xb57132,.018],[gold,.02],[0xb5cdd2,.013]].map(([material,r])=>tube(wand,material,[0,0,0],[1,0,0],r))
 const tip=ball(wand,gold,0,0,0,.019),pommel=ball(wand,0x6e331e,0,0,0,.03)
 const paws=[-1,1].map(d=>{
  const foot=group(p)
  ball(foot,0xd37432,0,.001,-.204,.048,.045,.213)
  for(let j=0;j<3;j++)ball(foot,0xa14722,0,.003,-.104-j*.059,.05,.044,.017)
  ball(foot,0xffdfb1,0,.004,-.008,.054,.042,.066)
  const clawMat=mat(0xd8bc92,.64)
  for(let j=-1;j<=1;j++){
   const u=j*.029,v=Math.abs(j)*.006
   const toe=group(foot,u,-.006+v*.39,.022-v)
   toe.rotation.y=j*.118
   ball(toe,0xffe8bf,0,0,0,.022,.032,.04)
   ball(toe,0xe48c76,0,-.022,.022,.012,.009,.012)
   const curve=new T.CubicBezierCurve3(V(0,-.009,.032),V(0,-.009,.048),V(0,-.03,.045),V(0,-.037,.02))
   const geo=new T.TubeGeometry(curve,11,.0053,8,false)
   const verts=geo.attributes.position
   for(let k=0;k<verts.count;k++){
    const t=Math.floor(k/9)/11
    const center=curve.getPointAt(t)
    const pos=V().fromBufferAttribute(verts,k).lerp(center,t*t*.99)
    verts.setXYZ(k,pos.x,pos.y,pos.z)
   }
   geo.computeVertexNormals()
   mesh(toe,geo,clawMat,0,0,0)
  }
  return foot
 })
 const pulse=group(room,-1.67,1.736,-1.108)
 const glint=aura(pulse,0xc8f1ff,0,0,0,4.936,3.81)
 const mark=group(wand),hem=group(p)
 const answer=gesture(12.53,{eyes:3,head:8,body:11,hand:16,hold:72,release:15})
 const snag=gesture(34.005,{eyes:3,head:7,body:11,hand:17,hold:169,release:11})
 const shock=gesture(29.495,{eyes:2,head:4,body:6,hand:7,hold:6,release:12})
 const flecks=new T.BufferGeometry()
 const dust=Float32Array.from({length:510},seed(582))
 for(let j=0;j<dust.length;j+=3){dust[j]=dust[j]*2.45-2.65;dust[j+1]=.3+dust[j+1]*2.3;dust[j+2]=dust[j+2]*1.55-1.14}
 flecks.setAttribute('position',new T.BufferAttribute(dust,3))
 const particles=new T.Points(flecks,new T.PointsMaterial({size:.006,color:0xffe2a1,transparent:true,opacity:.5,depthWrite:false}))
 room.add(particles)
 Object.assign(view,{pommel,nate:hero,phone:cell,remote:first,staff:mark,hem,tip,paws,sofa:p,window:glass,screen:screen.a})
 const sceneLights=[room,cast].map(scene=>[scene.getObjectByName('Sunlight'),scene.getObjectByName('Warm rim'),scene.children.find(o=>o.isHemisphereLight)])
 return t=>{
  flight(t)
  for(const [i,[sun,rim,fill]] of sceneLights.entries()){
   const dim=t>20.84
   sun.intensity=i?(dim?1.64:2.58):dim?1.04:2.41
   sun.color.set(dim?0xb0ccff:0xffe1b2);rim.intensity=i?(dim?1.52:1.09):.36
   fill.intensity=i?(dim?.67:.93):dim?.49:.69
   fill.color.set(dim?0xa2c6fa:0xd1e4ff)
  }
  glint.material.opacity=.55*Q(t,29.46,29.57,29.58,29.78);const gust=Q(t,29.5,29.84,30,31.84)
  curtains.forEach((o,i)=>o.rotation.set(-gust*(.34+.087*S(21*t)),.034*S(t*1.6+i),gust*.117*S(t*17+i)))
  glass.visible=t<29.55;breakWindow(t)
  screen.glare.material.opacity=Q(t,25.9,26.14,26.41,27.01)*.84
  particles.position.set(.083*S(t*.83)+.12*gust,.054*S(t*.71),.047*C(t)+.72*gust)
  particles.material.opacity=t>20?.18+.47*gust:.51
  const {cat,nate,load,force,draw}=effort(t<41?t:0)
  const active=answer(t),jerk=shock(t),hook=snag(t)
  const phone=active.hand,tap=Q(t,14.1,14.45,14.52,14.88)
  const reach=Q(t,15.953,16.81,17.17,17.93),fish=hook.hand,tug=Q(t,36.71,37.63,40,41),lift=draw
  const yawn=Q(t,10.22,10.72,11.29,11.95)
  const blink=Q(t,7.76,7.84,7.88,7.97)+Q(t,12,12.07,12.18,12.4)+Q(t,17,17.12,17.22,17.36)+Q(t,21.2,22.2,24.125,24.49)+Q(t,30,30.08,30.26,30.57)+Q(t,33.21,33.31,33.47,33.58)+Q(t,52.7,52.82,54,55)
  const mood=[[0,'doze'],[7.47,'sleepy'],[8.8,'smug'],[10.43,'yawn'],[11.42,'sleepy'],[12.97,'focus'],[14.52,'happy'],[15.52,'bored'],[16.4,'doubt'],[17.55,'deadpan'],[20,'wink'],[25.61,'smug'],[27,'sleepy'],[29.81,'sideeye'],[31.28,'doubt'],[32.76,'angry'],[34.41,'focus'],[35.31,'angry'],[36.505,'doubletake'],[36.74,'grit'],[37.2,'angry'],[37.41,'grit'],[38.03,'angry'],[38.22,'grit'],[38.78,'angry'],[39.12,'grit'],[50,'smug']].filter(k=>k[0]<=t).at(-1)[1]
  // The eyes commit first. His free hand and shoulders follow, even while
  // the phone hand, hook, and fabric are constrained to their own targets.
  const stretch=Q(t,9.92,10.78,11.07,11.94)
  const flinch=Q(t,29.51,29.67,29.75,30.39)
  const follow=Q(t,30.98,31.69,32.81,33.82)
  const glance=Q(t,8.11,8.27,8.71,9.32)-.93*Q(t,12.29,12.6,13.57,14.09)
     +.87*Q(t,15.61,15.79,16.88,17.19)-.66*Q(t,24.36,24.64,25.27,25.72)
     -.68*Q(t,28.22,28.41,28.96,29.14)+.88*Q(t,32.47,32.65,33.48,33.97)
     +.66*Q(t,36.31,36.55,37.72,38.11)-.79*Q(t,51.56,51.71,52.34,52.6)
  const breathe=S(t*2.21+.43*S(t*1.18))+.26*S(t*4.43-.71)
  const weight=(1-.76*fish)*(1-.84*phone)
  const shrug=Q(t,17.077,17.37,17.58,18.16)+.72*Q(t,24.32,24.76,25.04,25.51)
  const settle=.022*S(t*2.1)+.046*force+.011*weight*breathe
  const squeeze=Q(t,9.54,9.61,9.65,9.74)+Q(t,15.36,15.43,15.47,15.58)+Q(t,28.84,28.92,28.96,29.12)
  const toe=Q(t,6.32,6.57,6.77,7.34)+Q(t,10.19,10.84,11.2,11.94)+Q(t,31.7,31.99,32.12,32.42)
  cradle.position.set(-.075-.058*force,.724-.006*cat+.016*nate,.209+.024*cat)
  cradle.rotation.set(0,1.132-.387*hook.body-.138*active.body,1.259+settle+.054*jerk.body-.062*hook.body-.055*load+.024*cat,'ZYX')
  const posL=[.201-.28*phone,.828+.173*phone,.155+.246*phone-.094*load],posR=[-.281-.194*fish+.035*reach+.047*force,.83+.203*phone-.176*reach+.049*fish+.093*force,.185+.203*phone-.024*fish+.112*lift*fish-.063*force+.128*reach]
  posL[1]+=.044*stretch+.024*shrug-.052*flinch+.029*force+.011*breathe
  posL[2]+=.065*stretch+.038*shrug+.043*flinch+.016*S(2.8*t)
  posR[1]+=weight*(.015*breathe-.028*flinch-.011*follow)
  posR[2]+=.019*weight*flinch
  hero(t,0,0,mood,{y:-.654,pose:'rest',breath:breathe,lean:weight*(.018*breathe+.017*shrug),pitch:-.044-.025*stretch+.036*flinch-.02*yawn+.074*active.body+.052*jerk.body+.055*cat-.054*nate,turn:-.79+.072*glance+.096*follow-.077*flinch-.16*hook.head+.17*load+.48*active.head-.22*Q(t,8.44,8.94,10.16,10.41),look:.292*glance+.53*hook.eyes+.57*reach-.24*active.eyes-.68*jerk.eyes+.08*S(2*t),lookY:.35*fish+.24*reach+.47*follow-.21*flinch+.055*S(3.41*t),blink:Math.max(blink,squeeze),nod:.082+.031*breathe+.109*follow-.064*flinch-.049*shrug+.24*fish-.145*load-.092*force+.132*phone-.104*yawn,tilt:-.2+.249*load+.06*cat+.073*C(2.36*t),hands:{
   L:{target:posL,kind:phone?'point':'relax',pole:[1,-.61,.01],rotation:[-.4+.28*stretch+.13*shrug,.067*S(3.1*t),.57+.33*stretch+.25*flinch+.15*force]},
   R:{target:posR,kind:fish||phone?'grip':reach?'point':'relax',pole:[-1,-.51,.13],rotation:[-.42,-.29,-.079]}
  },feet:{L:[.089,.184,.102+.033*toe+.019*S(2*t)],R:[-.113,.124,.18+.172*hook.body+.015*S(t*2.1)]}})
  hero.head.userData.expression=mood;p.updateWorldMatrix(true,true)
  const point=hero.arms[0].marker.getWorldPosition(V())
  // Fold up out of the hoodie at the wrist. Keep the grip fixed through the turn.
  const show=Q(t,12.44,13.28,15.45,16.24)
  cell.visible=t<20.1
  cell.rotation.set(lerp(1.52,-.31,show),-.302,lerp(-1.58,-.073,show)-.105*tap)
  cell.position.copy(point).sub(V(.04,-.087,-.012).applyQuaternion(cell.quaternion))
  // Keep the cuff behind the display as the screen turns towards the viewer.
  cell.position.lerp(point.clone().add(V(-.04,.087,.029)),show)

  cards[0].visible=t<14.47;cards[1].visible=!cards[0].visible
  const corner=drape(t);hem.position.copy(corner);mark.position.copy(point).lerp(corner,.204)
  wand.visible=t>=33.967&&t<40.27
  const end=corner.clone().addScaledVector(V(-.013,.083,-.063),1-ease(34.72,34.98,t))
  const extend=ease(33.967,34.87,t)
  end.lerp(point.clone().add(V(.035,-.01,.047)),1-extend);end.z-=0
  end.y+=.154*Math.sin(extend*pi)
  const dir=end.clone().sub(point).normalize(),reachOut=end.distanceTo(point)
  tip.position.copy(end);const butt=lerp(-.103,reachOut-.731,ease(35.53,35.73,t))
  pommel.position.copy(point).addScaledVector(dir,butt)
  barb.visible=wand.visible;barb.position.copy(end)
  const a=Math.min(.171,reachOut*.39),b=a+(reachOut-a)*.51
  const knots=[butt,a-.014,a,b-.012,b,reachOut].map(d=>point.clone().addScaledVector(dir,d).toArray())
  sections.forEach((seg,i)=>seg(knots[i],knots[i+1]))
  paws.forEach((foot,i)=>{
   foot.visible=t>=36.07&&t<40.27
   if(!foot.visible)return
   const touch=ease(36.18+.084*i,36.41+.084*i,t)
   const grip=posePins(t)[i+1].lerp(view.anchors[i+1],touch)
   foot.position.copy(grip).add(V(0,.038+.061*S(pi*touch),-.043))
   foot.rotation.x=.094*(1-touch);foot.rotation.y=(i-.5)*.04
  })
  lever.visible=knob.visible=handle.mesh.visible=t<52.01
 }
}
