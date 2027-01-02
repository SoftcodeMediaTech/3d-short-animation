import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {holdout} from './holdout.js'
import {orbit} from './orbit.js'
import {sofa} from './props.js'
import {tabby} from './tabby.js'
import {at} from './takeout.js'
export function cradle(p,x,y,z,r){
 const b=group(p,x,y,z)
 for(const [h,m,s] of [[0,dark,1],[.04,gold,.96],[.08,alloy,.92],[.12,blue,.81],[.132,dark,.73]])cyl(b,m,0,h*r,0,s*r,.045*r,s*r,56)
 const dial=group(b)
 for(let j=0;j<36;j++){
  const pin=group(dial);pin.rotation.y=j*pi/18
  box(pin,j%6?jade:sunny,0,.158*r,.85*r,.021*r,.014*r,r*(j%6?.047:.115))
 }
 const trace=ring(dial,blue,0,.186*r,0,.688*r,.009*r);trace.rotation.x=pi/2
 const halo=aura(b,0x4bdafa,0,.181*r,0,2.72*r,.791*r)
 halo.material.opacity=.3
 return {b,dial}
}
function treaty(cast,v){
 const cost=group(cast,-1.593,.909,5.132)
 const {b,dial}=cradle(cost,0,0,0,.555),a=sofa(b)
 a.p.scale.setScalar(.311);a.knob.position.set(-.072,.316,.678);a.handle(a.lever.position.toArray(),a.knob.position.toArray())
 scr(b,0,-.092,.558,.837,.208,'2,000,000','#123646','#98ffd9')
 const bid=group(cast,-.46,.911,5.335),cat={}
 const {dial:disc}=cradle(bid,0,0,0,.396),sleep=tabby(bid,cat,true)
 scr(bid,0,-.092,.398,.373,.202,'+ 1','#163749','#ffd574')
 const no=group(bid,0,.357,.343)
 const tick=group(b,.413,.469,.15)
 for(const d of [-1,1])box(no,hot,0,0,0,.059,.49,.024,.011).rotation.z=d*pi/4
 bar(tick,jade,[-.139,0,0],[-.039,-.103,0],.032)
 bar(tick,jade,[-.039,-.103,0],[.156,.162,0],.032)
 const light=new T.PointLight(0x47f6fe,0,2);light.position.set(-1.152,1.194,4.961);cast.add(light)
 Object.assign(v,{bid,cost})
 return t=>{
  const emit=ease(14.069,14.776,t),change=ease(18.806,19.467,t),plus=Q(t,16.65,17.171,18.583,19.068)
  cost.visible=t>14.07;bid.visible=plus>.002
  cost.scale.setScalar(.001+emit+.123*change);bid.scale.setScalar(.001+plus)
  cost.position.x=-1.594+.328*change
  light.intensity=.867*emit+.509*plus
  if(!cost.visible)return
  a.p.position.y=.129+.032*S(t*3.87)
  a.p.rotation.y=.364*S(t*2.53)
  dial.rotation.y=t*1.52;disc.rotation.y=-t*2
  sleep(t+41,0)
  cat.cat.position.set(0,.139+.02*C(7*t),0)
  cat.cat.rotation.y=.19+.26*S(5*t)
  no.visible=t>=18.234;tick.visible=t>=19.425
 }
}
export function accord(room,cast,v){
 const play=holdout(room,cast,v),peace=treaty(cast,v)
 const {rig:p,root,button,clock,E}=v,{rest,knob,lever}=p
 v.knob=knob
 const b=group(root,.12,1.392,-.354)
 box(b,dark,0,0,0,1.397,.332,.063,.03)
 scr(b,0,0,.036,1.351,.253,'STRIKE CANCELLED','#103832','#9affbf')
 const flash=aura(root,0x38ff79,0,1,0,2.59,1.747)
 const wash=new T.PointLight(0x49fb92,0,2.994);cast.add(wash)
 const waves=[1,2,3].map(()=>{const a=ring(root,jade,0,.889,0,.731,.006);a.rotation.x=pi/2;return a})
 for(let i=0;i<2;i++){
  const rail=group(room,.634,.016,4.829+.146*(2*i-1));rail.rotation.y=.374
  box(rail,alloy,0,0,0,1.73,.028,.076,.008)
  for(let j=0;j<23;j++)box(rail,blue,.071*j-.781,.017,0,.039,.006,.029)
 }
 const trim=box(rest,weave(0x184551),0,0,-.064,1.119,.268,.036,.014)
 for(const d of [-1,1]) {
  box(rest,gold,.484*d,0,.061,.013,.212,.015,.007)
  disc(rest,gold,.486*d,-.116,.061,.023,.031)
 }
 const struts=[-.37,.37].map(x=>({x,rod:tube(p.p,alloy,[0,0,0],[0,1,0],.031),ram:tube(p.p,gold,[0,0,0],[0,1,0],.043)}))
 const foot=E.limbs[1].foot,neutral=foot.position.clone(),shin=E.limbs[1].knee,neutralShin=shin.position.clone()
 const model=E.root.getObjectByName('Lime'),pos=model.geometry.attributes.position,vertices=[]
 for(let i=0;i<pos.count;i++)if(pos.getX(i)>.061&&pos.getY(i)<.17)vertices.push(i)
 function sole(){
  E.root.updateMatrixWorld(true)
  let min=Infinity,low=V()
  for(const i of vertices){
   const pt=model.getVertexPosition(i,V()).applyMatrix4(model.matrixWorld)
   const radius=Math.hypot(pt.x-root.position.x,pt.z-root.position.z)
   if(radius>.146)continue
   const high=button.position.y+.022+.039*Math.sqrt(Math.max(0,1-(radius/.146)**2))
   if(pt.y-high<min){min=pt.y-high;low.copy(pt)}
  }
  return min
 }
 return t=>{
  E.limbs.forEach(({foot,knee,d})=>{
   foot.position.copy(neutral).setX(d*.014);knee.position.copy(neutralShin).setX(d*.017)
   foot.rotation.set(0,0,0);knee.rotation.set(0,0,0)
  })
  play(t+55.2)
  const grab=Q(t,1.139,1.852,2.957,3.492),yank=ease(2.08,2.756,t)
  lever.position.set(-.18,.51,.595)
  const aim=p.p.worldToLocal(at(p.left))
  knob.position.set(-.181,.696+.283*yank,.622).lerp(aim,grab)
  p.handle(lever.position.toArray(),knob.position.toArray())
  const up=Q(t,2.81,3.83,7.99,9.2),next=Q(t,3.173,4.17,7.82,9.38)
  const roll=Q(t,3.481,4.887,7.716,8.92),press=Q(t,5.316,5.55,6.615,7.014)
  const land=Q(t,4.936,5.316,6.738,7.538)
  root.position.x=1.016-.89*roll;root.position.z=4.659+.369*roll
  button.position.y=.902-.045*press
  clock.position.x=.834*roll;clock.visible=t<5.557
  v.display(Math.max(0,Math.ceil(5.349-t)))
  v.gleam.material.opacity=.296+.127*S(11*t)+.244*press
  b.visible=t>=5.557;b.position.x=.514
  b.scale.setScalar(.21+.79*ease(5.55,5.95,t))
  wash.position.copy(at(button));wash.position.y+=.187
  wash.intensity=.115+Q(t,5.333,5.524,5.733,7.644)*2.74
  flash.material.opacity=Q(t,5.332,5.503,5.517,5.918)*.69
  waves.forEach((a,i)=>{const u=(t-5.393-.139*i)/.829;a.visible=u>0&&u<1;a.scale.setScalar(.14+Math.max(u,0)*.61)})
  rest.position.set(.616+.191*next,.326+.126*up-.099*S(up*pi),.547+.477*up+.202*next)
  rest.scale.set(1+.148*up,1+.287*up,1)
  rest.rotation.x=-pi/2*up
  for(const {x,rod,ram} of struts){
   const a=V(.617+x,.263,.52),b=rest.position.clone().add(V(x,-.063,0))
   rod(a.toArray(),b.toArray());ram(a.toArray(),a.lerp(b,.54).toArray())
  }
  E.limbs.forEach(({foot,knee},i)=>{
   const a=i?next:up
   if(!i)foot.position.copy(neutral).setX(-.014)
   knee.position.copy(neutralShin).setX(i?.017:-.017)
   const anchor=at(foot).add(V(i?.064:.068,.019,i?.523:.487))
   const pivot=at(knee)
   pivot.add(V(i?.221*a+.046:.03,i?.09*a:.019*a,.298-.089*up))
   knee.position.copy(knee.parent.worldToLocal(pivot))
   const dst=i?V(-.276+.266*next,.773+.469*next-.162*land,4.774+.152*next):V(-.884,.756,4.721+.104*next)
   const target=anchor.lerp(dst,up);target.z+=.101*S(pi*up)
   // Rotate the shin along its new axis before transforming the ankle into knee space.
   const axis=target.clone().sub(pivot).normalize()
   const old=knee.getWorldQuaternion(new T.Quaternion()),parent=knee.parent.getWorldQuaternion(new T.Quaternion())
   const align=new T.Quaternion().setFromUnitVectors(V(0,-1,0).applyQuaternion(old),axis)
   const shinWorld=align.multiply(old)
   knee.quaternion.copy(parent.invert().multiply(shinWorld))
   foot.position.copy(knee.worldToLocal(target))
   const solePitch=i?-.343*up-.199*next+.266*land:-.291*up
   foot.quaternion.copy(shinWorld.invert().multiply(new T.Quaternion().setFromEuler(new T.Euler(solePitch,.127*up-.081,0,'YXZ'))))
  })
  v.gap=Infinity
  if(t>4.912&&t<7.54){
   const g=sole()
   if(Number.isFinite(g)){
    const w=at(foot);w.y+=(.003-g)*(g<.003?1:land)
    foot.position.copy(shin.worldToLocal(w))
    v.gap=sole()
   }
  }
  peace(t)
 }
}
export function relief(room,cast,v){
 const play=orbit(room,cast,v)
 v.beacons.forEach(({p})=>p.traverse(o=>{if(o.material&&!o.isSprite)o.material=jade}))
 return t=>{
  const u=t-7.7333333
  play(16.935+u)
  for(const {p,a} of v.beacons){
   a.material.color.set(0x3fffb8);a.material.opacity=.592*(1-ease(.4,1.5,u))
   p.scale.multiplyScalar(1-.997*ease(.56,1.627,u))
  }
  for(const {gun,flash,ship,j,y} of v.fleet){
   const lift=ease(.03*j,.926+.031*j,u)
   gun.scale.y*=1-.984*lift;flash.material.opacity=0
   ship.position.y+=1.159*lift;ship.rotation.x+=lift*.38
  }
 }
}
