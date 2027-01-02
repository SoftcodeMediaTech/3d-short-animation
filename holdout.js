import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {support} from './support.js'
import {station,target,curd} from './alarm.js'
import {tabby} from './tabby.js'
import {rescue} from './rescue.js'
import {reach} from './passenger.js'
import {at,toward} from './takeout.js'
const P=(a,b,t)=>a.clone().lerp(b,t)
function rod(cast,v){
 const p=group(cast),brass=metal(0xffbd4f)
 const start=group(p),end=group(p,0,.731,0),grip=group(p,0,.192,0),hand=group(p,0,.024,0)
 ball(p,0x6e331e,0,0,0,.03)
 for(const [a,b,m,r] of [[0,.16,0x63301e,.024],[.16,.193,brass,.026],[.193,.441,0xb57132,.018],[.441,.467,brass,.02],[.467,.731,0xb5cdd2,.013]]){
  cyl(p,m,0,.5*(a+b),0,r,b-a)
 }
 for(let i=0;i<6;i++)cyl(p,i%2?alloy:gold,0,.023+.022*i,0,.0245,.004)
 ball(p,brass,0,.731,0,.019)
 const bull=group(v.button,-.146,.011,0)
 Object.assign(v,{stick:p,grip,hand,start,end,bull})
 return (t,mark)=>{
  const palm=at(v.rig.left)
  const lift=ease(34.768,34.99,t),flip=ease(35.086,36.101,t)
  const give=ease(36.084,37.981,t),take=ease(38.372,39.411,t),strain=ease(39.406,40.291,t)
  const relax=ease(41.396,42.116,t),lower=ease(45.431,47.741,t)
  const dir=V(.843,-.016,-.538).lerp(V(.112,.98,-.096),flip).lerp(V(.924,.375,.056),give).lerp(V(.997,-.173,.056),take).lerp(V(1,0,0),strain).normalize()
  // Roll the tip out of the space under the cushion before lifting.
  dir.z+=.985*Q(t,34.836,35.29,35.719,36.153)
  dir.normalize()
  const origin=V(-1.85,.037,4.265).lerp(palm.clone().addScaledVector(dir,-.024),lift)
  const forward=at(bull).add(V(-.7818,0,0))
  origin.lerp(V(-.562,1.069,4.634),ease(38.034,38.339,t)).lerp(V(-.248,1.029,4.692),take).lerp(forward,strain)
  origin.lerp(V(-.238,1.004,4.627),relax).lerp(V(.074,1.341,4.696),lower)
  dir.lerp(V(.93,-.111,.231),relax).lerp(V(.644,.73,.214),lower).normalize()
  origin.lerp(V(.29,1.236,4.002),ease(.25,2.8,t-55.2))
  dir.lerp(V(.941,.324,-.072),ease(.25,2.8,t-55.2)).normalize()
  p.position.copy(origin);p.quaternion.setFromUnitVectors(V(0,1,0),dir)
  p.visible=t>=33.229
  mark.position.copy(at(grip))
 }
}
export function holdout(room,cast,v){
 const original=support(room,cast,v),alarm=station(room,cast,v),kitten=tabby(cast,v),carter=rescue(cast,v)
 const {E,nate,rig:p,army,systems,links,tray,wedge,parcel}=v
 const {hinge,cushions,cell,pillow,lumbar,lever,knob,handle}=p
 // Keep the support cushions in the corner. Reserve the armrest for the phone.
 pillow.position.set(-1.006,.908,.035);pillow.scale.set(.65,1.33,.423);pillow.rotation.z=-.148
 lumbar.position.set(-1.039,.659,.043);lumbar.scale.set(.48,.76,.46)
 lever.position.x=-.072;knob.position.set(-.069,.306,.661)
 handle(lever.position.toArray(),knob.position.toArray())
 const wand=rod(cast,v),goal=group(cast),other=group(cast)
 // Drive the surface of the alien's palm, rather than the wrist pivot.
 const pad=group(E.limbs[1].hand,.066,-.061,.094)
 const turnPalm=new T.Quaternion().setFromAxisAngle(V(0,0,1),-.81)
 const palmOffset=pad.position.clone().applyQuaternion(turnPalm).multiplyScalar(1.952)
 Object.assign(v,{pad})
 const melted=curd(nate.head),bite=group(nate.head,0,-.16,.246)
 const feel=group(p.p,-1.512,.816,.189)
 const spark=group(cast),lines=[]
 for(let k=0;k<7;k++){
  const f=group(spark);f.rotation.z=k*pi*2/7
  lines.push(box(f,k%2?sunny:cream,0,.076,0,.009,.051,.008,.003))
 }
 const trayHome=tray.position.clone(),seat=cushions[1]
 Object.assign(v,{bite,goal,other,feel})
 return t=>{
  const prev=53.2+t,f=t-55.2,deal=Q(f,12.19,13.28,20.46,21.32),nod=Q(f,19.15,19.68,20.34,20.72)
  const refuse=Q(f,17.918,18.52,19.12,19.74),pullUp=Q(f,1.122,1.977,2.824,3.486),yank=ease(2.067,2.776,f),brake=Q(f,2.521,3.365,6.27,7.72)
  const lookDown=Q(f,.72,1.592,2.23,3.142)
  reach(E,0,goal,0);reach(E,1,other,0)
  original(prev)
  cell.position.set(-1.355,.929,.091);cell.rotation.set(-pi/2,0,.039)
  systems(prev+53.266,Q(t,21.718,22.173,22.841,23.738))
  const give=ease(.736,1.531,t),biteTime=ease(1.731,2.73,t)
  const wake=ease(.159,.776,t),offer=Q(t,.11,.627,1.386,2.359)
  const red=Q(t,4.35,4.69,18.484,19.53),surprise=Q(t,4.386,4.644,5.18,5.828)
  const scan=Q(t,6.131,7,16.81,18.944),watch=Q(t,17.843,19.051,32.839,34.068)
  const grab=Q(t,33.47,34.828,35.034,36.086),lift=ease(34.874,36.193,t)
  const pass=Q(t,36.102,37.946,38.257,39.124),hold=Q(t,35.062,35.986,38.094,39.238)
  const pull=Q(t,39.041,40.28,41.572,42.378),worry=Q(t,29.226,29.876,33.335,34.003)
  const rise=Q(t,45.721,47.919,49.31,50.518),pet=ease(48.117,50.493,t)
  const alarmed=ease(4.414,4.668,t),recoil=Q(t,24.25,24.456,24.494,25.187)
  const sleep=1-wake+.483*pet
  const yaw=-.081-.388*offer+.398*watch+.364*pull-.221*hold
  const look=Q(t,.581,1.419,4.449,5.49)
  const pose=.371+.192*rise
  E.pose(prev,-.705+.193*pull-.079*offer+.069*rise,pose,3.799+.178*offer+.215*pull+.241*rise,{
   s:1.952,yaw,sit:1-.751*rise,phase:2.763,rest:.48*sleep,sleepy:sleep,
   nod:-.204+.721*offer+.356*look+.142*wake+.219*watch+.221*pull+.134*hold+.46*pet-.142*surprise+.058*C(3.2*prev)+.18*brake-.29*deal+.186*nod*S(12*f),
   lean:-.562+.61*wake+.821*offer+.63*pull+.549*rise-.328*surprise+.176*pet,
   turn:-.102-.458*look+.841*red+.44*watch+.271*worry-.312*pet-.367*hold+.108*C(2*prev)+.687*brake+.283*deal-.477*nod,
   tilt:.042*S(3*prev)+.069*sleep+.196*worry*S(6*t)-.214*pull-.096*pet,
   talk:deal*(.33+.19*C(19*t)),wave:surprise+.262*recoil,stern:.84*Q(t,20.407,21.219,25.833,26.448)+.536*pull})
  E.body.position.y-=.058*sleep
  E.mouth.scale.y*=.4+.601*wake+.435*surprise+.341*recoil-.319*pet
  E.mouth.scale.x*=1-.597*sleep-.59*worry-.38*surprise
  E.head.userData.expression=t<.369?'sleep':worry>.32?'worried':pet>.31?'relieved':look>.43?'happy':'awake'
  seat.position.y=.407+.061*rise;seat.scale.y=.21+.662*rise
  const breathe=S(prev*2.44)+.21*S(prev*4.3)
  const up=Q(t,1.118,1.829,3.16,4.414)
  const attention=Q(t,4.34,4.789,32.981,33.921)
  cushions[0].scale.y=1-.795*grab
  cushions[0].position.y=.474-.127*grab
  const shift=-.643+.091*pullUp+.053*refuse+.113*up+.27*pass+.092*hold+.101*grab
  hinge.position.set(shift,.671+.009*breathe-.233*grab,.213+.319*grab+.227*pass)
  hinge.rotation.set(0,.092+.147*attention+.123*up,.258-.359*pullUp-.239*refuse-.311*up-.401*pass-.331*grab,'ZYX')
  const reachFood=Q(t,.594,1.531,2.996,3.737)
  let L=toward([.246,.773,.271],[.247,1.022,.403],reachFood)
  L=toward(L,[.128,1.277,.283],Q(t,1.726,2.622,2.782,3.148))
  L=toward(L,[.252,.166,.233],grab)
  L=toward(L,[.327,.999,.329],hold)
  L=toward(L,[.517,.965,.549],pass)
  L=toward(L,[.363-.093*yank,.642+.344*yank,.26+.073*yank],pullUp)
  L=toward(L,[.404+.06*S(15*f),1.127,.346],refuse)
  const strain=Q(t,33.448,34.319,35.476,36.287)
  const expression=refuse>.21?'angry':brake>.006?'happy':lookDown>.22?'sideeye':brake>.1?'happy':t<.52?'bored':t<1.609?'doubt':t<2.808?'happy':t<4.506?'smug':t<5.318?'doubletake':t<12.857?'bored':t<24.221?'sideeye':t<25.236?'doubt':t<33.63?'deadpan':t<35.612?'angry':t<37.619?'smug':t<40.878?'happy':t<45.942?'doubt':'smug'
  nate(prev,0,0,expression,{y:-.654,pose:'rest',breath:breathe,lean:.025*S(3*prev)-.194*pass,
   pitch:-.143+.235*lookDown+.19*refuse+.178*up+2.038*grab+.249*pass,turn:-.025+.071*S(1.87*prev)+.486*up+.532*attention+.417*hold+.327*pet+.289*brake+.365*deal+.345*refuse*S(f*13),
   look:.256+.098*C(3*prev)+.466*attention+.394*up+.46*hold+.217*pet,lookY:.486-.87*up-.829*attention+.335*grab,
   nod:.16+.38*lookDown-.354*deal+.041*C(prev*2.5)-.449*up-.313*attention-.884*grab-.114*pass,tilt:.087*S(prev*2.1)+.15*up,
   speak:up*.55*Math.abs(C(t*16)),hands:{L:{target:L,kind:refuse>.15?'point':pullUp>.32||reachFood>.25||t>=34.789&&t<38.49?'grip':'relax',rotation:[-.123-1.269*pullUp-2.1*refuse+.127*grab-.466*hold,.123,.599-.698*grab]},
   R:{target:[-.31,.708+.124*grab,.264+.09*grab],kind:'grip',rotation:[-.464,-.294,-.086]}},
   feet:{L:[.159-.197*grab,.421-.073*grab,.449-.21*grab],R:[-.138-.167*grab,.399-.064*grab,.408-.165*grab]}})
  nate.head.userData.expression=expression
  const stow=ease(31.19,32.944,t)
  tray.position.copy(trayHome).add(V(-2.92*stow,0,2.04*stow))
  parcel.position.set(-.151-2.92*stow,.639,1.118+2.04*stow)
  const crust=parcel.localToWorld(V(.018,.042,0))
  const pinch=new T.Quaternion().setFromEuler(new T.Euler(-1.05,0,.434))
  const fingertip=V(-.151,-.169,.016).applyQuaternion(pinch).multiplyScalar(1.952)
  const dest=at(p.left).add(V(.064,.069,.03))
  const slice=P(crust,dest,give)
  slice.y+=.218*S(give*pi)
  slice.lerp(at(bite).add(V(.014,-.012,.116*(1-ease(2.405,2.92,t)))),biteTime)
  wedge.position.copy(parcel.worldToLocal(slice.clone()))
  wedge.rotation.set(-.213*give+.29*biteTime,pi/2+1.182*give,-.198*give)
  wedge.scale.setScalar(1-.995*ease(2.432,2.992,t));wedge.visible=t<2.986
  melted.visible=t>2.429;melted.scale.setScalar(.002+.998*ease(2.429,2.874,t))
  goal.position.copy(wedge.localToWorld(V(0,.062,.11))).sub(fingertip)
  goal.position.y+=.303*(1-Q(t,.284,.604,1.521,1.694))
  const release=ease(1.531,1.864,t)
  goal.position.x+=.446*release
  goal.position.y-=.285*release
  goal.position.z-=.082*release
  goal.position.lerp(V(-1.209,1.009,3.906),ease(1.916,2.131,t))
  const wave=Q(t,.069,.605,2.132,2.511)
  const avoid=Q(t,35.091,35.424,53.198,54.347)+Q(f,.24,1.238,4.171,6.219)
  goal.position.lerp(V(-1.157+.043*pet,1.117+.347*rise,3.746+.191*pet),avoid)
  reach(E,0,goal,Math.max(wave,avoid))
  const arm=E.limbs[0]
  arm.hand.quaternion.slerp(arm.elbow.getWorldQuaternion(new T.Quaternion()).invert().multiply(pinch),Q(t,.096,.376,1.701,2.07))
  const down=new T.Quaternion().setFromEuler(new T.Euler(-.219,0,.643))
  arm.hand.quaternion.slerp(arm.elbow.getWorldQuaternion(new T.Quaternion()).invert().multiply(down),avoid)
  wand(t,other)
  const grabStaff=ease(37.303,37.978,t)
  const almost=Q(t,18.484,19.688,21.728,22.796)
  other.position.sub(palmOffset)
  other.position.z-=.086*Q(t,37.244,37.711,37.87,38.032)
  other.position.lerp(V(.218+.034*S(7*t),1.133,4.487),almost)
  reach(E,1,other,Math.max(grabStaff,almost))
  const gripArm=E.limbs[1]
  gripArm.hand.quaternion.slerp(gripArm.elbow.getWorldQuaternion(new T.Quaternion()).invert().multiply(turnPalm),grabStaff)
  spark.visible=t>40.217&&t<41.544
  spark.position.copy(at(v.end));spark.position.z+=.038
  spark.scale.setScalar(.41+.46*Math.abs(S(t*13)))
  carter(t);kitten(t,rise);alarm(t)
  army.forEach(({a,x,z,d,j},i)=>{
   const pause=ease(53.071+j*.027,53.372+j*.027,t)*(1-ease(55.5+j*.04,56.46+j*.04,t))
   const now=lerp(t,53.317+.019*j,pause)
   const salute=Q(f,6.2,6.6,7.3,8)+Q(f,19.51,19.99,20.6,21.5)+Q(now,4.393+j*.051,4.877+j*.089,5.37,6.491)+.581*Q(now,22.3,22.933,24.615,25.492)
   const nudge=Q(now,51.123+j*.046,53.385,53.699,54.542)
   const shift=d===1?Q(now,20.314,21.851,35.418,36.393):ease(34.387,36.034,now)
   a.pose(now+53.2,x+d*(.136*salute+(j%2?.497:.709)*shift),.004,z-.332*shift,{s:.926,phase:i*1.273,
    yaw:-d*(.416+.21*C((now+53.2)*2.12+j)+.358*alarmed),turn:-.27*d+.113*S(now*2.75+i),
    nod:.128*S(3*now+i)-.128*salute,tilt:.065*S(2*now+i)+.164*salute*d,rest:.88*(1-alarmed),
    wave:salute*.843+nudge*.68,lean:.21*(1-alarmed)+.161*nudge,jump:salute*.137*Math.abs(C(now*8+j)),mirrorWave:d===1})
   links[i].halo.material.opacity=.063+.277*alarmed+.463*nudge
  })
 }
}
