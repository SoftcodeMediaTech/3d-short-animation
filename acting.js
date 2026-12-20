import {V,pi,tau,clip,ease,bump} from './king/studio.js'
import {gesture} from './studio/direction.js'
const hold=(at,frames,body=7)=>gesture(at,{eyes:2,lead:1,head:5,body,hand:body+1,hold:frames,release:8})
const beat=[hold(3.075,24),hold(4.39,21),hold(5.56,44),hold(7.45,37),hold(8.334,34),
 hold(12.56,34),hold(13.001,25),hold(14.402,41),hold(16.96,12),hold(18.34,33),hold(20.216,43),
 hold(21.839,25),hold(24.401,63),hold(27.48,41),hold(28.646,36),hold(30.32,21),hold(31.477,41),
 hold(33.468,36),hold(34.223,37),hold(36.366,33),hold(40.896,22),hold(42.069,25),
 hold(43.335,37),hold(45.68,19),hold(47.722,35),hold(50.362,53),hold(53.02,31),
 hold(57.257,35),hold(59.89,105),hold(62.363,46)]
const pulse=(t,a,b,c,d)=>ease(a,b,t)-ease(c,d,t)
const pat=(t,a,n,step)=>Array.from({length:n},(_,i)=>bump(t,a+i*step,step*.74)).reduce((x,y)=>x+y,0)
function contact(world,local,w=1){
 return ({body})=>V(...local).lerp(body.worldToLocal(V(...world)),w).toArray()
}
// Reach around the near rim before sliding across a bolt. Withdraw along the same path.
function reachBolt(pos,rest,w,d){
 return ({body})=>{
  const start=V(...rest)
  const side=-d*1.415
  const ws=[[side,2.38,-.154],[side,2.35,.617],[pos[0],pos[1],.572]]
  const pts=[start,...ws.map(v=>body.worldToLocal(V(...v)))]
  const at=u=>{const s=Math.min(2,Math.floor(u));return pts[s].clone().lerp(pts[s+1],u-s)}
  const route=[]
  const shoulder=V(d*.321,2.345,.09)
  for(let j=1;j<=4;j++)route.push(shoulder.clone().lerp(pts[1],j/4).lerp(start,1-clip(w*3)))
  for(let j=1;j<=3;j++)route.push(at(Math.min(3*w,1+j/3)))
  for(let j=1;j<=3;j++)route.push(at(Math.min(3*w,2+j/3)))
  return [...at(w*3).toArray(),'relax',0,0,0,null,0,w>0?route:null]
 }
}
export function salesAct(t,{tess,max,owner},stage){
 const [notice,show,point,sweep]=beat.slice(1,5).map(f=>f(t))
 const rise=ease(5.526,6.28,t),down=ease(7.23,7.833,t),wind=pulse(t,4.55,5.34,5.6,6.03)
 const throwCar=ease(7.71,8.44,t)
 const land=ease(8.19,8.763,t)
 const x=-.54+.23*rise+throwCar*1.01-.29*land
 const y=1.51+rise*.883-.49*down+.161*bump(t,5.919,.563)-throwCar*.375-.449*land
 const z=1.288+.102*rise+.177*down-.071*throwCar
 stage.sample.position.set(x,y,z)
 stage.sample.rotation.set(.06-.23*show.body,.14-.41*show.head,.16*rise-.23*down+.083*show.settle+.07*land)
 // The tyre slips off its axle, bounces and rolls clear down the aisle.
 const drop=clip((t-5.246)/.535),bounce=bump(t,5.781,.324)
 const hub=stage.sample.localToWorld(V(.306,.116,.35))
 const roll=Math.max(0,t-5.246)
 stage.loose.position.set(hub.x+roll*1.381,hub.y+(.165-hub.y)*drop**2+.32*bounce,hub.z+ease(5,5.74,t)*.886)
 stage.loose.rotation.z=-roll*1.381/.165
 stage.cart.position.x=3.08-2.22*ease(7.42,8.742,t)+.057*bump(t,8.72,.29)
 stage.cart.position.z=1.23+.27*ease(8.1,9.67,t)
 stage.packs.forEach((o,j)=>{o.position.y=.536+(j===2?.156:0)*bump(t,9.014+.162*j,.43);o.rotation.z=(j===2?.046:0)*bump(t,9.014+.162*j,.43)})
 const hand=contact(stage.sample.localToWorld(V(-.394,.141,-.262)).toArray(),[-.556,1.74,.31],1-ease(8.39,8.71,t))
 const hand2=contact(stage.sample.localToWorld(V(.394,.141,-.262)).toArray(),[.54+.57*point.hand,1.933+.88*point.hand-.63*sweep.hand,.56],1-ease(7.53,7.78,t))
 owner(t,-.593,.278,t<4.71?'shy':t<5.27?'doubt':t<6.29?'shock':t<7.62?'grin':t<8.48?'talk':'laugh',{
  look:-.52+.72*notice.eyes+.63*point.eyes,lookY:.057+.809*notice.eyes+.51*show.eyes-.56*point.eyes,
  nod:.069+.361*notice.head+.12*show.head-.12*point.head,tilt:.159*notice.head-.11*show.head,
  lean:.257*wind-.185*point.body+.077*show.settle,pitch:.437*wind-.132*show.body+.087*sweep.body,
  turn:-.241+.272*notice.head+.71*point.head,hop:.193*bump(t,6.077,.39),hatOffset:[0,0,0,-.102*show.trail],
  jump:.108*bump(t,6.015,.42),L:hand,R:hand2})
 tess.root.visible=max.root.visible=false
}
export function benchAct(t,{tess,max,owner},centers,weights,lid){
 const [proud,,,,,check,dare,mount,wind,match,look,brake,lean,loss,count,cheer,open,freak,lift,speak]=beat.map(f=>f(t))
 const shove=pat(t,.409,6,.483),lock=pat(t,10.776,6,.303)
 const saw=pulse(t,3.487,3.923,10.32,11.17)
 const byTest=ease(14.41,16.69,t),bend=pulse(t,24.394,24.974,27.63,27.963)
 const blink=pat(t,25.214,3,.592),react=ease(27.53,27.918,t)
 const eye=t<3.47?.73*Math.sin(t*2.19+1.045):.77
 const pull=1-ease(3.426,3.672,t)
 const tl=[-.499-.23*proud.hand-.54*loss.hand,1.63+.82*proud.hand+1.42*loss.hand+.68*mount.hand,.32]
 const tr=[.495+.307*proud.hand+.369*look.hand,1.781+1.001*proud.hand+.741*look.hand+1.122*loss.hand,.41]
 const study=lean.hand
 const e=clip((t-25.22)/2.54)
 const a=2.94+e*4.64
 tess(t,-2.358+.207*byTest-.187*bend,-1.158,
  t<.281?'smirk':t<3.194?shove>.6?'rage':'doubt':t<4.346?'grin':t<13.008?'shy':t<15.5?'doubt':t<17.24?'grin':t<20.41?'smirk':t<22.22?'doubt':t<24.58?'shock':t<26.44?'doubt':t<27.56?'panic':t<29.61?'shock':t<36.57?'cry':'shock',{
  turn:.161+.136*shove+.485*saw+.271*byTest-.179*bend+.287*react,
  look:eye+.181*loss.eyes-.412*blink,lookY:.697-.73*proud.eyes-.57*saw-.423*byTest+.62*lean.eyes-.44*loss.eyes,
  nod:.34+.148*shove-.377*proud.head-.201*saw-.143*byTest-.083*bend-.239*loss.head,
  tilt:.071-.094*shove+.142*proud.head+.216*bend-.159*loss.head,
  lean:-.075-.169*shove+.19*proud.body-.114*mount.body-.137*match.body+.119*brake.body-.307*bend+.213*loss.body-.23*speak.body,
  pitch:.132*shove+.047*bend-.147*loss.body,hop:proud.hat+.204*bump(t,27.813,.52),
  hatOffset:[.065*loss.trail,0,0,.126*proud.trail-.18*loss.trail],jump:.091*bump(t,3.335,.38)+.175*bump(t,27.72,.45),
  L:contact([-2.961,2.197,.21],tl,pull),
  R:t<4.18?reachBolt(weights[0],tr,pull,1):contact([-2.05+.084*Math.sin(a),2.46+.211*Math.cos(a),-.387],tr,study*(1-react))})
 const box=pulse(t,31.475,32.21,33.656,34.16)
 const r=pulse(t,10.331,10.625,12.574,12.9)
 const cir=pulse(t,28.535,28.934,29.971,30.368),ang=tau*clip((t-28.742)/1.342)
 const startle=bump(t,33.811,.52),jump=bump(t,30.609,.521)
 const pop=bump(t,34.07,.646)
 const brag=pat(t,13.14,2,.461)
 const handL=[-.548-.519*dare.hand-.382*cheer.hand,1.771+1.093*dare.hand+1.527*cheer.hand+.731*freak.hand,.462]
 const spinPt=[1.841+.209*Math.sin(ang),2.882+.23*Math.cos(ang),-.354]
 max(t,2.353-.179*byTest+.52*box+.064*count.body,-1.16,
 t<10.42?'shy':t<12.589?lock>.65?'rage':'smirk':t<13.03?'smirk':t<14.133?'talk':t<16.6?'doubt':t<20.412?'grin':t<23.108?'doubt':t<27.73?'smirk':t<28.938?'shock':t<30.455?'grin':t<31.56?'laugh':t<33.491?'smirk':t<34.984?'shock':'doubt',{
  turn:-.414+.36*r-.307*dare.head+.431*count.head+.564*box-.267*freak.head,look:-.761+.693*r+1.32*open.eyes-.23*freak.eyes,
  lookY:.226+.662*r+.431*wind.eyes+.623*count.eyes+.703*open.eyes-.531*freak.eyes,
  nod:.186+.206*r+.156*lock-.28*dare.head+.156*brag+.084*count.head-.226*cheer.head+.267*box-.228*freak.head,
  tilt:-.159*check.head+.141*dare.head-.255*count.head+.19*cheer.head-.14*freak.head,
  lean:.093+.202*lock+.287*dare.body-.108*check.anticipate-.199*mount.body+.172*wind.body-.134*brake.body+.128*count.body-.202*cheer.body-.153*box-.219*freak.body,
  pitch:.143*r+.277*box-.224*freak.body,hop:.183*jump+.136*check.hat,
  hatOffset:[.158*pop,.571*pop,0,.46*pop-.13*freak.trail],jump:.183*jump+.114*startle,
  L:r>.024?reachBolt(weights[1],handL,r,-1):cir>.01?contact(spinPt,handL,cir):[...handL,dare.hand>.17?'point':'relax',-.161],
  R:contact([2.963,2.18+.627*Math.sin(-lid.rotation.x)+.413*Math.sin(box*pi),.193+.571*Math.cos(lid.rotation.x)-.127*Math.sin(-lid.rotation.x)],[.514+.212*check.hand+.231*cheer.hand+.187*freak.hand,1.89+.643*check.hand+1.526*cheer.hand+1.322*freak.hand+.477*match.hand,.367],box)})
 const pullback=pulse(t,16.651,17.26,17.461,17.989)
 const closing=pulse(t,21.027,21.651,22.447,22.888)
 const press=ease(21.365,22.191,t)
 const hands=centers.map(([x,y,z],j)=>{
  const d=j*2-1
  const grip=pulse(t,14.317+.57*j,14.571+.57*j,16.544,16.969)+pulse(t,16.979,17.242,17.822,18.13)+ease(34.084,34.47,t)
  const crank=(ease(17.421,17.896,t)-.5)*1.479
  const pt=closing>0?[d*(1.979-.249*press),2.551,.135]:pullback>.01?[x+.493*Math.sin(crank),y+.475*Math.cos(crank),z-.204]:[x-.39*d,y+.436,z-.204]
  return contact(pt,[d*(.61+.46*match.hand+.316*look.hand),2.103+.47*match.hand+.85*look.hand+.61*brake.hand+.34*Math.sin(grip*pi),.388],Math.max(clip(grip),closing))
 })
 const heave=pat(t,14.462,2,.69)
 owner(t,0,-1.242,t<14.44?'shy':t<16.63?'doubt':t<17.76?'rage':t<19.961?'grin':t<22.218?'doubt':t<23.358?'shock':t<31.75?'shy':t<34.671?'smirk':t<36.557?'doubt':t<37.89?'talk':'grin',{
  scale:1.073,turn:-.249+.492*byTest-.562*look.head+.29*brake.head+.286*open.head-.401*lift.head+.261*speak.head,
  look:-.47+.944*byTest-.934*look.eyes+.46*brake.eyes+.413*open.eyes-.895*lift.eyes+.783*speak.eyes,lookY:.643-.541*look.eyes-.429*open.eyes-.863*speak.eyes,
  nod:.258+.121*heave-.19*match.head-.251*look.head+.14*brake.head-.135*open.head-.312*speak.head+.202*pat(t,36.596,3,.393),
  lean:.175*mount.body-.315*heave+.104*wind.body+.228*look.body-.192*open.body+.159*lift.body-.156*speak.body,
  pitch:.246*heave-.221*pullback+.294*bump(t,17.495,.363)+.198*closing+.21*bump(t,34.389,.46)+.191*speak.body,
  jump:.089*bump(t,35.13,.464),hop:.208*bump(t,17.726,.44)+.144*bump(t,35.351,.349)+speak.hat,hatOffset:[0,0,0,.122*speak.trail],L:hands[0],R:hands[1]})
}
export function raceAct(t,{tess,max,owner},centers){
 const [size,mass,ready,go,first,late,gold,hurry,win,shock]=beat.slice(20).map(f=>f(t))
 const settle=ease(40.36,40.798,t)
 const step=pat(t,39.987,2,.22)
 const grip=centers.map(([x,y,z],n)=>{
  const d=2*n-1
  return contact([x-.691,y+.421,z+.015],[d*(.537+.5*size.hand+.199*ready.hand),1.813+.523*size.hand+.621*mass.hand+.933*ready.hand+1.362*go.hand,.381+.364*mass.hand],1-settle)
 })
 owner(t,-5.029-.16*settle,0,t<40.19?'doubt':t<41.07?'grin':t<43.05?'doubt':t<45.91?'smirk':t<46.569?'talk':'shock',{
  scale:1.203,yaw:1.169,nod:.231+.122*step+.191*mass.head-.341*go.head,lookY:.413+.42*size.eyes-.741*go.eyes,
  turn:-.392+.543*mass.head-.218*size.head+.19*ready.head,look:-.64+.958*mass.eyes+.439*ready.eyes,
  pitch:.281*step-.124*settle+.231*mass.body+.212*ready.body-.26*go.body,
  lean:.222*size.body-.196*mass.body,hop:.216*bump(t,46.042,.46),jump:.154*bump(t,45.943,.46),L:grip[0],R:grip[1]})
 const path=ease(46.516,59.988,t),run=pulse(t,46.56,47.641,58.96,60.186)
 const sprint=Math.sin(14*t+1.93)*run
 const jump=.424*bump(t,60.205,.666)+.249*bump(t,61.144,.52)+.291*bump(t,63.121,.585)
 const hit=bump(t,62.433,.52),hat=ease(62.543,63.31,t),up=bump(t,62.58,1.092)
 const last=ease(62.32,63.033,t)
 const stop=pat(t,59.217,2,.305)
 const arms=d=>[d*(.54+.147*run+.166*win.hand+.19*first.hand),1.713+.459*run+.313*d*sprint+.693*ready.hand+.991*first.hand+.46*hurry.hand+1.492*win.hand+.177*d*bump(t,61.5,.59),.336-.431*d*sprint]
 tess(t,-3.57+9.921*path,-3.71+.16*pulse(t,49.54,50.57,52.8,53.48),t<42.356?'doubt':t<46.384?'smirk':t<47.841?'shock':t<52.363?'grin':t<57.41?'doubt':t<60.15?'panic':'laugh',{
  run:.624*run,yaw:.486*run,turn:.449-.822*run-.28*ready.head-.673*win.head,look:.626-.621*first.eyes-1.12*win.eyes,
  lookY:.226+.579*first.eyes+.56*hurry.eyes-.405*win.eyes,nod:.18+.241*first.head+.282*hurry.head-.256*win.head+.155*stop,
  lean:-.173*ready.body-.34*go.body+.244*first.body-.201*hurry.body+.116*win.body,
  pitch:.181*run-.129*win.body,hop:.124*bump(t,60.414,.577)+.144*bump(t,63.334,.444),jump,L:arms(-1),R:arms(1)})
 const taking=pat(t,48.99,2,.455)
 const flail=d=>[d*(.527+.411*late.hand+.091*run+.376*last),1.782-.262*sprint*d+.58*go.hand+.822*late.hand+.54*gold.hand+1.49*last+.207*d*Math.sin(t*16)*last,.31+d*.361*sprint]
 max(t,-2.137+6.429*path,-5.38,t<45.72?'smirk':t<47.87?'grin':t<50.128?'doubt':t<53.347?'shock':t<59.89?'panic':t<62.344?'doubt':'shock',{
  run:.66*run,yaw:.426*run,turn:-.409+.742*path-.489*run+.113*shock.head,look:-.75+1.26*path+.36*late.eyes,
  lookY:.33+.55*late.eyes+.345*win.eyes-.966*shock.eyes,nod:.159+.16*taking+.24*late.head+.111*win.head-.269*shock.head,
  lean:.214*size.body-.175*mass.body+.223*go.body+.286*late.body+.23*win.body-.236*shock.body,
  pitch:.213*run+.178*late.body+.185*win.body-.216*last,tilt:-.143*late.head+.111*last,jump:.231*hit,
  hatOffset:[-.32*hat,.8*up-.037*hat,.024,.593*up-.329*hat],hop:.19*bump(t,50.676,.464),L:flail(-1),R:flail(1)})
}
