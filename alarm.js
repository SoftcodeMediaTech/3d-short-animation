import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {mountNateWalker} from './NateWalker.js'
import {at} from './takeout.js'
const caution=lit(0xff4931),mint=lit(0x53ff77),shell=worn(0x30405c,'steel',3,2)
shell.metalness=.54;shell.roughness=.31
function timer(parent,x,y,z,s){
 const panel=group(parent,x,y,z)
 panel.scale.setScalar(s)
 box(panel,alloy,0,0,0,1.22,.612,.14,.061)
 box(panel,ink,0,0,.065,1.134,.531,.031,.03)
 const digits=[-1,1].map(d=>Array.from({length:10},(_,i)=>scr(panel,d*.143,0,.087,.285,.507,String(i),'#2a0b16','#ffcc81')))
 for(const d of [-1,1])for(const k of [-1,1])disc(panel,gold,.55*d,.26*k,.078,.019,.01)
 return n=>digits.forEach((g,j)=>g.forEach((o,k)=>o.visible=k===(j?n%10:Math.floor(n/10))))
}
export function curd(head){
 const cheese=group(head,.049,-.174,.176)
 const butter=mat(0xffb504,.37,.017,{emissive:0xc86800,emissiveIntensity:.31})
 ball(cheese,butter,0,0,0,.042,.016,.012)
 ball(cheese,butter,-.009,-.017,-.005,.012,.032,.012)
 ball(cheese,butter,-.01,-.041,-.005,.013,.012,.014)
 ball(cheese,cream,.013,.004,.011,.012,.003,.003)
 ball(cheese,0xaf4627,-.029,.006,.008,.009,.006,.006)
 return cheese
}
function scanner(room,cast,v){
 const frame=group(room,1.808,2.828,1.082),metalwork=group(frame)
 const portrait=group(cast),n=mountNateWalker(portrait,{worldScale:2.709})
 // This is a relief portrait. Trim the cloth in the bind pose where
 // it enters the bezel, so no animated limbs extend below the display.
 for(const leg of n.legs)leg.a.visible=false
 for(const arm of n.arms)arm.b.visible=false
 n.hip.getObjectByName('Waist').visible=false
 for(const m of n.root.children.filter(o=>o.isSkinnedMesh)){
  if(m.name==='Trouser'){m.visible=false;continue}
  const g=m.geometry,v=g.attributes.position,index=g.index?.array,keep=[]
  for(let j=0;j<(index?.length??v.count);j+=3){
   const face=[0,1,2].map(k=>index?index[j+k]:j+k)
   if(face.some(k=>v.getY(k)>.87))keep.push(...face)
  }
  g.setIndex(keep)
 }
 const cheese=curd(n.head)
 box(metalwork,shell,0,0,0,4.027,2.84,.216,.107)
 box(metalwork,dark,0,0,.129,3.821,2.637,.089,.057)
 box(metalwork,0x1e3954,0,0,.19,3.642,2.444,.058)
 for(const d of [-1,1]){
  box(metalwork,alloy,d*1.421,2.01,-.12,.239,2.019,.201,.036)
  box(metalwork,gold,d*1.422,2.021,.008,.066,1.967,.043)
  for(let k=0;k<9;k++)box(metalwork,alloy,d*1.951,-1.175+.294*k,.107,.206,.137,.17,.026)
  box(metalwork,caution,d*1.748,0,.231,.039,2.201,.033)
  for(let k=0;k<5;k++){
   box(metalwork,k%3?blue:hot,d*1.48,-.326-.094*k,.24,.291-.041*k,.051,.02)
   disc(metalwork,gold,d*1.849,-1.191+.583*k,.189,.038)
  }
  const g=group(metalwork,d*1.311,.29,.263)
  for(let j=0;j<4;j++)ring(g,j%2?alloy:blue,0,0,0,.081+j*.053,.012)
  bar(g,blue,[-.29,0,.02],[.29,0,.02],.012)
  bar(g,blue,[0,-.29,.02],[0,.29,.02],.012)
 }
 box(metalwork,ink,0,-1.044,.791,3.673,.518,1.106,.053)
 box(metalwork,gold,0,-.777,.816,3.743,.037,1.06)
 scr(metalwork,0,-1.058,1.351,3.414,.411,'NATE WALKER    /    01','#251d30','#fff2cf')
 scr(metalwork,0,1.102,.568,2.687,.261,'LAST HOLDOUT','#9f1528','#fff0d4')
 const sweep=box(frame,blue,0,0,1.331,3.488,.026,.021)
 const barGlow=aura(frame,0x66eeff,0,0,1.336,4.189,.286)
 const warning=timer(frame,0,.06,1.42,1.87)
 const flag=scr(frame,0,-.96,1.391,3.313,.448,'ORBITAL STRIKE','#9f1528','#fff0d4')
 const grid=sign(frame,0,0,.232,3.472,1.993,(c,w,h)=>{
  c.strokeStyle='#60b8cd6f';c.lineWidth=2
  for(let i=0;i<w;i+=31)c.strokeRect(i,0,1,h)
  for(let i=0;i<h;i+=31)c.strokeRect(0,i,w,1)
 })
 const badge=frame.children[frame.children.length-3]
 batch(metalwork)
 v.monitor=frame;v.scanned=n;v.cheese=cheese
 return t=>{
  const enter=Q(t,4.976,6.488,16.91,17.87),scan=ease(6.618,8.78,t),threat=ease(12.652,13.219,t)
  frame.visible=enter>.002;frame.position.y=2.828+4.68*(1-enter)
  portrait.position.copy(frame.position);portrait.visible=frame.visible&&threat<.974
  if(portrait.visible){
   n(t,0,.706,t<7.389?'smug':t<8.532?'sideeye':t<10.733?'bored':t<11.423?'doubt':'smug',{y:-3.383-.144*threat,pose:'rest',turn:.299*(1-scan)+.057*S(3*t),pitch:-.021,nod:.058*C(t*3.478),tilt:.067*C(2.462*t),look:.592*S(2.217*t),lookY:.141+.623*ease(11.13,11.71,t)})
   cheese.rotation.z=.076*S(t*11)
  }
  sweep.position.y=barGlow.position.y=.974-1.787*scan
  barGlow.material.opacity=.53+.091*S(t*29);sweep.visible=barGlow.visible=scan<1
  badge.visible=flag.visible=threat>.229
  if(threat>.229)warning(60)
 }
}
export const target=V(1.016,.902,4.659)
export function station(room,cast,v){
 const root=group(room,target.x,0,target.z),frame=group(root)
 const bulb=mat(0x33fa45,.231,.079,{emissive:0x0aff34,emissiveIntensity:1.521})
 for(const [y,r,h,m,r2] of [[.049,.436,.089,alloy,.468],[.119,.361,.057,gold,.39],[.302,.189,.419,shell,.249],[.497,.272,.105,alloy,.184],[.617,.393,.193,shell,.231],[.742,.427,.087,gold,.426],[.793,.385,.036,dark,.392],[.835,.19,.06,alloy,.209]]){
  cyl(frame,m,0,y,0,r,h,r2,48)
 }
 for(let j=0;j<24;j++){
  const g=group(frame);g.rotation.y=j*pi/12
  box(g,j%3===0?mint:alloy,0,.822,.297,.022,.014,.069)
  if(j%2===0){
   cyl(g,gold,0,.348,.237,.016,.394)
   cyl(g,alloy,0,.098,.402,.029,.031,.026,6)
   box(g,j%4?blue:sunny,0,.663,.372,.085,.044,.057)
  }
 }
 const button=group(root,0,.902,0)
 cyl(button,bulb,0,-.023,0,.146,.101,.155,52)
 ball(button,bulb,0,.022,0,.146,.039,.146)
 ring(button,mint,0,.031,0,.144,.008).rotation.x=pi*.5
 const gleam=aura(button,0x12ff43,0,.073,0,.845,.57)
 const clock=group(root,0,1.36,-.373)
 const display=timer(clock,0,0,0,.623)
 const label=scr(clock,0,.279,.076,.858,.155,'STRIKE IN','#562231','#ffdeab')
 const panel=group(root,0,1.295,.086)
 box(panel,shell,0,0,0,1.643,.581,.12,.057)
 for(let d of [-1,1])box(panel,caution,d*.773,0,.074,.043,.407,.029)
 scr(panel,0,.094,.071,1.437,.234,'IMPERIAL ACCESS','#260f1b','#fff1df')
 scr(panel,0,-.138,.071,.908,.194,'ONLY','#b6262c','#ffefa5')
 const reject=group(root),field=new T.MeshBasicMaterial({color:0x56ecff,transparent:true,opacity:.384,depthWrite:false,side:T.DoubleSide})
 const dome=mesh(reject,new T.SphereGeometry(.69,48,26,0,pi*2,0,pi*.56),field,0,.745,0)
 const net=new T.LineSegments(new T.WireframeGeometry(new T.IcosahedronGeometry(.694,3)),new T.LineBasicMaterial({transparent:true,color:0xabf6ff,opacity:.64,depthWrite:false}))
 net.position.y=.745;reject.add(net)
 const waves=Array.from({length:4},(_,j)=>{
  const w=ring(root,j%2?blue:cream,.392,1.117,-.354,.1,.003)
  w.quaternion.setFromUnitVectors(V(0,0,1),V(.65,.503,-.72).normalize());return w
 })
 const beam=group(root)
 for(let j=0;j<11;j++)box(beam,j%3?caution:sunny,-.337+.067*j,.04,0,.028,.18,.011)
 const flare=aura(root,0xff3316,0,1,.461,1.981,1.484)
 const scan= scanner(room,cast,v)
 const glow= new T.PointLight(0x13ff49,2,1.84,1.76);glow.position.set(0,1.001,0);root.add(glow)
 const sconces=[]
 for(const g of [room,cast]){
  const l=new T.PointLight(0xff1514,0,10.5,1.59)
  l.position.set(-2.87,3.284,5.034);g.add(l);sconces.push(l)
  const b=new T.PointLight(0xfe3118,0,11.1,1.48)
  b.position.set(2.773,3.49,2.114);g.add(b);sconces.push(b)
 }
 const alarms=[]
 for(const d of [-1,1])for(let j=0;j<4;j++){
  const g=group(room,d*5.14,3.517,-3.509+j*2.378)
  cyl(g,gold,0,-.147,0,.212,.094)
  cyl(g,shell,0,.157,0,.22,.081)
  const glass=mat(0x7f1113,.28,.225,{emissive:0xff1909})
  cyl(g,glass,0,0,0,.171,.25)
  const q=aura(g,0xff2812,0,0,.07,2.864,2.261);alarms.push({glass,q})
 }
 batch(frame)
 const pad=shadow(root,0,0,1.632,1.63,.006,.691)
 Object.assign(v,{button,display,gleam,field:reject,panel,clock,root})
 return t=>{
  scan(t)
  const alarm=ease(4.359,4.617,t)*(1-ease(60.59,61.36,t))
  const intensity=(.529+.471*C((t-4.614)*5.924))*alarm
  const hold=Q(t,4.45,4.558,6.159,7.42)
  for(const {glass,q} of alarms){
   glass.emissiveIntensity=alarm+intensity*3.4
   q.material.opacity=alarm*.29+intensity*.69
  }
  for(const [j,l] of sconces.entries())l.intensity=alarm*(j%2?5.826:3.853)+intensity*(j%2?12.28:9.42)+hold*13.97
  for(const [i,g] of [room,cast].entries()){
   const key=g.getObjectByName('Sunlight'),rim=g.getObjectByName('Warm rim')
   key.color.set(i?0xffe0bd:0xabc7ec).lerp(new T.Color(0xff3e31),.279*alarm+.191*intensity+.411*hold)
   rim.color.set(0x9bd9ff).lerp(new T.Color(0xff4344),.594*alarm+.26*intensity)
   g.fog.color.set(0x354869).lerp(new T.Color(0x922436),alarm*.457+.26*hold)
  }
  root.visible=t>=4.389;root.position.y=-1.572*(1-ease(5,6.249,t))
  const impact=Q(t,24.04,24.25,24.513,25.51),search=Q(t,26.09,26.324,27.091,27.435),denied=Q(t,27.26,27.621,29.077,29.56)
  reject.visible=impact>.001||search>.005
  net.material.opacity=.33*impact+.293*search
  field.opacity=.107*impact+.058*search
  for(const [j,q] of waves.entries()){
   const u=(t-24.174-.109*j)/.563
   q.visible=u>=0&&u<1;q.scale.setScalar(.046+.801*ease(0,1,u))
  }
  beam.visible=search>.02;beam.position.set(0,.944+.609*ease(26.094,27.302,t),.27)
  panel.visible=denied>.005;panel.scale.set(1,.021+denied*.979,1)
  flare.material.opacity=search*(.69+.229*S(48*t))+.231*denied
  glow.intensity=1.258+.353*C(9*t)
  gleam.material.opacity=.517+.158*S(t*7.1)
  const countdown=Math.ceil(t<36.79?60-30*ease(13.084,36.79,t):t<44.24?30-15*ease(36.79,44.24,t):15-8*ease(44.24,55.24,t))
  display(countdown)
  clock.visible=t>=17.56&&denied<.12
  const shield=Q(t,21.929,22.319,25.9,26.211)
  clock.scale.setScalar(1-.999*shield)
  clock.visible&&=shield<.997
  clock.position.y=1.389+.041*S(4*t)
  clock.rotation.y=-.149
 }
}
