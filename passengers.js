import {enamel} from './outdoors.js'
import {line,T,V,group,box,rod,cyl,ball,ring,mesh,pi,tau,basic,ease,mix,clip,bump,stroke} from './king/studio.js'
import {person} from './studio/actors.js'
import {gesture} from './studio/direction.js'
import {satin,lacquer,brass} from './studio/surfaces.js'
import {steel,red,teal,cream,light,yellow,navy,badge} from './park.js'
import {rail,progress,shape,first,fast,repeat,proof,finalRide} from './rails.js'
const racingRed=enamel(0xb52013,.238,.49),pacific=enamel(0x006975,.23,.54)
const rubber=satin(0x222741),seat=satin(0x00527c),grip=lacquer(0xff9110),coat=0x99283b
const C=Math.cos,S=Math.sin
const pop=(t,a,b,l=.23)=>ease(a,a+l,t)*(1-ease(b,b+l,t))
export function staff(cast,who,i){
 const a=person(cast,who,i,{color:who==='foreman'?coat:0x00888b})
 if(who==='foreman'){
  box(a.body,navy,0,2.206,.428,.106,.46,.028,.012)
  box(a.body,brass,0,2.17,.452,.128,.033,.015)
  box(a.body,cream,.265,2.126,.348,.174,.085,.037,.01).rotation.y=.36
  ring(a.hat,red,0,.514,0,.49,.029).scale.y=.91
 }else{
  a.hat.clear()
  const helmet=satin(0xffaa15,{roughness:.61,clearcoat:.085})
  line(ball(a.hat,helmet,0,.439,0,.551,.302,.498),.043)
  line(cyl(a.hat,helmet,0,.396,.051,.602,.052,.603,52),.033).scale.z=.935
  box(a.hat,helmet,0,.701,0,.147,.105,.42,.047)
  box(a.hat,navy,0,.534,.493,.235,.157,.036,.029)
  for(let j=-1;j<=1;j++)box(a.hat,cream,.052*j,.534,.517,.022,.09,.015).rotation.z=-.25
  for(let d of [-1,1]){
   box(a.body,yellow,d*.247,2.033,.28,.1,.735,.063,.018).rotation.z=d*.08
   box(a.body,cream,d*.239,1.905,.324,.103,.074,.02)
  }
 }
 return a
}
export function guest(cast,id,col){
 const a=person(cast,'worker',id,{color:col});a.hat.clear()
 const hair=satin(id%2?0x512b28:0x201933)
 for(let j=0;j<6;j++){
  let x=(j-2.5)*.147
  ball(a.hat,hair,x,.52-x*x*.81,.05,.181,.149+.067*C(j),.34)
 }
 if(id%2){
  ball(a.hat,hair,.31,.6,-.19,.219)
  ring(a.hat,red,.31,.519,-.18,.143,.035)
 }else ball(a.hat,hair,-.22,.554,.242,.26,.119,.202).rotation.z=.26
 const rib=satin(id%2?0xef3e46:0x11679a)
 cyl(a.body,rib,0,2.367,0,.334,.119,.359).scale.z=.93
 return a
}
function mount(p,a){p.add(a.root);a.ground.visible=false}
function fixHand(body,world){
 return world.clone().sub(body.position).applyQuaternion(body.quaternion.clone().invert()).toArray()
}
const brace=gesture(53.84,{hold:68,release:14}),delight=gesture(58.98,{stay:true}),flinch=gesture(19.47,{hold:25}),wave=gesture(15.34,{hold:46,release:11})
function chair(parent,side){
 const p=group(parent,side*.59,0,0)
 box(p,rubber,0,1.42,-.516,1.034,1.94,.276,.167)
 box(p,seat,0,1.5,-.452,.93,1.81,.148,.101)
 box(p,seat,0,1.012,.085,.922,.19,.824,.084)
 for(let d of [-1,1]){
  box(p,navy,d*.455,1.36,-.23,.122,1.22,.43,.058)
  const path=[[d*.388,1.29,-.283],[d*.403,1.796,-.161],[d*.381,1.782,.232],[d*.295,1.631,.387],[d*.286,1.239,.392],[d*.197,1.166,.35]]
  stroke(p,rubber,.095,...path)
  stroke(p,grip,.059,...path.slice(1).map(([x,y,z])=>[x,y+.028,z+.043]))
  rod(p,steel,V(d*.285,1.245,.51),V(d*.296,1.57,.51),.033)
  rod(p,navy,V(d*.285,1.31,.51),V(d*.296,1.485,.51),.044)
  ball(p,steel,d*.384,1.76,-.19,.103)
 }
 box(p,rubber,0,1.17,.369,.55,.148,.213,.053)
 box(p,steel,0,1.187,.489,.21,.116,.04,.014)
 box(p,red,0,1.189,.511,.117,.061,.023,.006)
 return p
}
function car(cast,idx,keys,from,to){
 const base=group(cast),frame=group(base),wheels=[]
 const paint=idx===3?pacific:racingRed
 box(frame,navy,0,.356,0,2.65,.285,2.15,.116)
 box(frame,paint,0,.573,0,2.72,.287,2.18,.13)
 box(frame,cream,0,.695,0,2.706,.068,2.166,.034)
 box(frame,paint,0,.818,.938,2.69,.414,.36,.16)
 box(frame,steel,0,.72,1.111,2.45,.063,.035,.012)
 for(let d of [-1,1]){
  for(let k=0;k<4;k++){
   const x=d*(.58+k*.083)
   box(frame,rubber,x,.882,1.122,.04,.149,.025,.008).rotation.z=.21*d
   box(frame,steel,x+.016,.882,1.136,.009,.149,.01).rotation.z=.21*d
  }
  ring(frame,steel,d*.99,.888,1.125,.116,.014).rotation.x=0
  for(let j=0;j<7;j++){
   cyl(frame,steel,1.346*d,.552,(j-3)*.279,.032,.047,.032,6).rotation.z=pi/2
   cyl(frame,steel,(j-3)*.36,.566,1.079,.025,.042,.025,6).rotation.x=pi/2
  }
  box(frame,rubber,1.361*d,.766,0,.041,.034,1.933)
  for(let z of [-.757,.757])box(frame,steel,1.361*d,.879,z,.039,.273,.053,.012)
 }
 badge(frame,'COMET',0,.879,1.126,.91,.199)
 for(let d of [-1,1]){
  box(frame,paint,d*1.285,.858,0,.176,.53,2.067,.084)
  for(let k=-1;k<=1;k++)box(frame,cream,d*1.38,.861,k*.195,.019,.314,.079).rotation.x=-.47
  ball(frame,light,d*.99,.888,1.104,.122,.094,.04)
  rod(frame,navy,V(d*1.18,.6,-.69),V(d*1.18,1.5,-.69),.093)
  for(let j of [-1,1]){
   const wheel=group(base)
   const tire=cyl(wheel,rubber,0,0,0,.186,.148,.186,28);tire.rotation.z=pi/2
   cyl(wheel,brass,d*.081,0,0,.137,.031,.137,24).rotation.z=pi/2
   cyl(wheel,steel,d*.104,0,0,.067,.034,.067,18).rotation.z=pi/2
   for(let k=0;k<5;k++)ball(wheel,navy,d*.099,.095*C(k*tau/5),.095*S(k*tau/5),.015)
   wheels.push({wheel,d,j})
  }
 }
 const pair=[-1,1].map((d,i)=>{
  const p=chair(frame,d),a=idx===4&&!i?staff(cast,'foreman',6):guest(cast,1+i,i?0x136fc8:0xfba714)
  mount(p,a)
  return {p,a,d,i}
 })
 const top=group(frame,-.5,1.805,.08),nose=group(frame,0,.754,1.09)
 const back=group(frame,0,1.9,-.573)
 box(back,pacific,0,0,-.13,2.298,1.24,.144,.07)
 let curr,gaps=[]
 function update(t){
  base.visible=t>=from&&t<to
  let a=progress(keys,t),u=shape(t)
  const f=rail(a,u)
  curr={...f,a}
  base.position.copy(f.p);base.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(f.side,f.up,f.dir))
  if(!base.visible)return
  let compression=(idx===1?pop(t,20.12,23.51,.32):idx===2?pop(t,26.04,27.7,.22):0)
  let hang=(idx===0?pop(t,8.62,11.94,.53):idx===2?pop(t,23.25,25,.25):0)
  let press=(idx===4?ease(56.71,57.64,t):idx===3?pop(t,44.35,47.45,.39):0)
  gaps=[]
  for(const {wheel,d,j} of wheels){
   const w=rail(a+j*.726/rail(a,u).p.distanceTo(rail(a+.001,u).p)*.001,u)
   const axle=w.at(d*1.02,.285)
   wheel.position.copy(axle).sub(f.p).applyQuaternion(base.quaternion.clone().invert())
   wheel.rotation.x=a*59
   gaps.push(axle.distanceTo(w.at(d*1.02))-.285)
  }
  for(let {p,a:actor,d,i} of pair){
   let rear=i===1,chief=idx===4&&!rear
   const joy=wave(t-.16*i),panic=flinch(t-.11*i),nerv=brace(t),release=delight(t)
   let state=hang>.24?'panic':compression>.25?'cry':idx===1&&t>19.42?'shock':idx===0?'doubt':rear?'grin':'smirk'
   if(chief)state=t<51.21?'doubt':t<53.83?'grin':t<54.52?'shock':t<56.78?'panic':t<58.4?'shock':t<59.55?'doubt':'laugh'
   if(idx===1&&t<19.41)state=t<16.25?'shock':rear?'laugh':'grin'
   if(idx===3)state=t<41?'laugh':t<44?'doubt':t<47.6?'shock':'grin'
   const offset=hang*.105-compression*.059-press*.033
   const scale=.592,baseY=1.111-actor.fit.hem*scale+offset
   const reach=(idx===1?joy.hand:idx===4?release.hand:0)
   const hand=j=>({body})=>{
    const h=fixHand(body,V(j*.29,1.412,.54).sub(V(0,baseY,0)).multiplyScalar(1/scale))
    if((j===-1&&!rear)||(j===1&&rear)){
     h[0]=mix(h[0],j*.986,reach);h[1]=mix(h[1],2.988+.08*S(19*t),reach);h[2]=mix(h[2],.4,reach)
    }
    return h
   }
   actor(t,0,0,state,{seated:true,scale,y:baseY,dropHat:chief,hop:.051*hang+.043*panic.hat,
    turn:rear?-.24:-.53+.09*S(t*3)+.19*compression-.15*hang+.17*press,
    tilt:d*.065*S(5*t)+d*.155*compression+.05*nerv.head,
    nod:.074+.16*hang+.22*compression+.16*press-.16*panic.head+.08*S(6*t+i),
    pitch:.029+.055*hang+.06*compression,lean:.054*d*S(3*t+.5*i)+.031*joy.body,
    look:rear?-.89:.21+.69*S(2*t),lookY:hang?.78:press?1:-.56+panic.eyes,flush:compression*(.29+.24*bump(t,22.48,.6)),
    L:hand(-1),R:hand(1),kick:.53*hang+.14*joy.body})
  }
 }
 function contacts(report,t){
  if(!base.visible)return
  gaps.forEach((gap,i)=>report('car'+idx+' wheel'+i,'running rail',gap))
  const inv=frame.matrixWorld.clone().invert()
  frame.updateWorldMatrix(true,true);inv.copy(frame.matrixWorld).invert()
  const centers=pair.map(({a,p,i})=>{
   const pt=a.head.getWorldPosition(V()).applyMatrix4(inv)
   report('car'+idx+' head'+i,'backrest',pt.z+.378-.371)
   report('car'+idx+' head'+i,'nose',.764-pt.z-.371)
   const hands=a.body.children.filter(o=>o.name==='hand')
   for(const h of hands)report('car'+idx+' hand'+i,'face',pt.distanceTo(h.getWorldPosition(V()).applyMatrix4(inv))-.392)
   return pt
  })
  report('car'+idx+' front rider','companion',centers[0].distanceTo(centers[1])-.745)
 }
 return {base,top,nose,update,contacts,get current(){return curr}}
}
export function fleet(cast){
 return [[first,3,15.65],[fast,13,24.73],[repeat,21.3,29.65],[proof,36,51.52],[finalRide,48,62]].map(([list,a,b],i)=>car(cast,i,list,a,b))
}
