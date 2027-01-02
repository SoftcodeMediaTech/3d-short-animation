import {T,group,box,disc,mat,metal,pi,ink,gold,cream,S,C,ease,lerp} from './production.js'
import {form,plate,sweep,hinge,span,localPoint,boot} from './sculpt.js'
import {portrait} from './faces.js'
const civilian=[
 [0xbe7a54,0xb33432,0xf1d1a4,0x353447,0x27191e],
 [0xffcfa4,0x226594,0xe8d8bb,0x203951,0xa55526],
 [0xec9b77,0x735481,0xf6cc6c,0x493741,0x342333],
 [0xffcaa4,0x268576,0x234254,0x55383d,0xcd6234],
 [0xda997a,0x1c3358,0xf7f0d9,0x1c2943,0x97847b],
 [0x935f49,0xbf6632,0xe8d6bd,0x18343c,0x231c2b],
 [0xefaf83,0x435844,0xf3ebd3,0x353e3a,0x686364]
]
const sides=[-1,1],leather=mat(0x211e26,.48),buckle=metal(0xc6bca4)
function dress(body,h,uniform,guard){
 if(guard){
  form(h,0x475735,[[.014,.149,.16,-.012],[.062,.147,.161,-.016],[.154,.12,.133,-.022],[.192,.064,.082,-.016],[.195,.037,.051]],16,.7)
  form(h,0x293627,[[.013,.152,.173,-.005],[.036,.155,.174,-.006]],16,.66)
  box(h,0x64744e,0,.095,.147,.089,.041,.015,.003)
  box(body,0x393727,0,.006,-.151,.294,.347,.147,.03)
  box(body,0x585632,0,-.045,-.232,.257,.12,.055,.011)
  for(let d of sides)box(body,0x374531,d*.108,.086,.127,.046,.302,.033,.01).rotation.z=-d*.14
  return
 }
 const hat=group(h,0,.128,0);hat.rotation.x=-.047
 form(hat,uniform,[[-.03,.13,.142],[.012,.159,.18,.021],[.055,.167,.185,.026],[.071,.142,.169,.029]],24,.86)
 form(hat,leather,[[-.062,.13,.143],[-.012,.135,.15]],24)
 form(hat,0x15252b,[[-.068,.128,.081,.119],[-.06,.13,.087,.119],[-.052,.121,.084,.111]],20,.69)
 sweep(hat,gold,[[-.13,-.035,0,.0045],[-.099,-.043,.098,.005],[0,-.048,.148,.005],[.099,-.043,.098,.005],[.13,-.035,0,.0045]])
 disc(hat,gold,0,.01,.206,.03,.01);disc(hat,ink,0,.01,.213,.019,.006)
 for(const d of sides){
  const wing=group(hat);wing.scale.x=d
  plate(wing,gold,[[.018,.011],[.075,.024],[.063,.008],[.026,-.002]],.206)
  const ep=group(body,d*.17,.218,0);ep.rotation.z=-d*.17
  box(ep,0x304435,0,0,0,.112,.032,.141,.006)
  for(let j=-1;j<=1;j++)box(ep,gold,j*.026,.017,0,.013,.007,.132)
 }
 const colors=[0xdc4c32,0x4077ac,0x179d80,0x993e52]
 for(let i=0;i<16;i++){
  const d=i<8?-1:1,j=i%4,row=(i>>2)%2
  const badge=group(body,d*(.045+.035*j),.108-row*.086,.158-.0023*j*j)
  badge.rotation.y=d*(.087+j*.077)
  box(badge,colors[(i+row)%4],0,0,0,.031,.04,.01)
  box(badge,cream,0,0,.006,.004,.036,.003)
  disc(badge,i%3?gold:buckle,0,-.029,.009,.016,.009)
  disc(badge,leather,0,-.029,.014,.012,.002)
  const crest=Array.from({length:10},(_,k)=>{
   const a=k*pi/5,r=k%2?.005:.011
   return [S(a)*r,-.029+C(a)*r]
  })
  plate(badge,gold,crest,.016,.002,.0004)
  for(let d of sides)box(badge,gold,d*.013,0,.006,.0017,.036,.002)
 }
}
function jacket(body,m,lining,trim,id,guard){
 const service=id===6||guard
 const w=service?.233:id===2||id===3?.195:.213
 form(body,m,[[-.337,.2,.144],[-.308,.203,.147],[-.262,.196,.141],[-.175,w*.853,.13],[-.068,w*.899,.125],[.077,w,.14],[.163,w+.006,.127],[.201,w-.014,.108],[.238,.099,.084]],20,.72)
 form(body,trim,[[-.335,.204,.149],[-.303,.206,.15]],16,.73)
 const lapel=group(body,0,.01,.147)
 // A curved shirt placket follows the torso. Its high collar sits inside the jacket.
 form(body,lining,[[.172,.086,.112],[.207,.086,.104],[.236,.08,.091],[.247,.076,.082]],16)
 if(service)plate(lapel,lining,[[-.08,.197],[.08,.197],[0,.054]],-.015,.03,.0015)
 else {
  const insert=plate(lapel,lining,[[-.074,.193],[.074,.193],[.036,.042],[.022,-.224],[.025,-.319],[-.024,-.319],[-.022,-.224],[-.036,.042]],-.011,.026,.001)
  insert.rotation.x=-.024
 }
 if(id===4)disc(lapel,gold,.107,.134,.031,.017,.013)
 if(service||id===4)plate(lapel,id===4?0xa1212c:ink,[[-.027,.191],[.027,.191],[.011,.163],[.023,.065],[0,.031],[-.023,.065],[-.011,.163]],.002)
 for(const d of sides){
  const flap=group(lapel);flap.scale.x=d
  if(id===0||id===3||id===5){
   form(flap,m,[[.134,.043,.063,-.043,.097],[.213,.076,.129,-.125,.103],[.267,.064,.108,-.124,.094]],12,.72)
   sweep(flap,cream,[[.093,.175,.017,.004],[.078,.123,.021,.004],[.075,.041,.02,.004]])
   box(flap,trim,.075,.033,.019,.01,.029,.011,.003)
  }else{
   plate(flap,trim,[[.078,.226],[.138,.163],[.091,.158],[.115,.135],[.011,service?.014:-.057]],-.009,.032,.003).rotation.x=-.103
   plate(flap,m,[[.075,.226],[.13,.167],[.083,.158],[.108,.134],[.017,service?.023:-.046]],.011).rotation.x=-.103
  }
  if(!service){
   sweep(flap,trim,[[.085,.169,.011,.005],[.043,.037,.009,.005],[.031,-.074,.004,.006],[.031,-.317,.013,.006]])
   box(flap,trim,.112,-.226,-.013,.014,.126,.015,.002).rotation.z=-.534
   if(id===1||id===4)plate(flap,trim,[[.073,.06],[.154,.06],[.151,.031],[.107,.019],[.071,.033]],-.009)
  }else{
   box(flap,trim,.102,-.14,-.035,.108,.107,.014,.004)
   box(flap,m,.101,-.102,-.023,.111,.037,.016,.004)
   disc(flap,gold,.101,-.108,-.014,.007,.005)
  }
 }
 if(service){
  for(let j=0;j<4;j++)disc(body,gold,0,.04-.076*j,j<2?.147:.132,.011,.015)
  form(body,leather,[[-.275,.204,.147],[-.223,.199,.146]],16,.71)
  box(body,gold,0,-.249,.151,.071,.049,.012,.004)
 }
}
function palm(root,d,flesh){
 const hand=group(root);hand.name='hand';hand.scale.setScalar(1.1)
 form(hand,flesh,[[-.026,.031,.024],[.026,.045,.029],[.067,.047,.023],[.083,.038,.02]],12,.66)
 const digits=[]
 for(let i=0;i<4;i++){
  const f=group(hand,(i-1.5)*.021*d,.069,0),n=[.083,.093,.086,.064][i]
  form(f,flesh,[[0,.011,.014],[n*.44,.0105,.012,.001],[n*.81,.009,.01,.005],[n*.94,.008,.009,.007],[n,.004,.006,.009]],8)
  digits.push(f)
 }
 const thumb=group(hand,-.032*d,.018,.003)
 form(thumb,flesh,[[0,.019,.019],[.033,.015,.017,.006],[.059,.013,.014,.012],[.068,.007,.008,.013]],9)
 return (target,kind,raised,rotation)=>{
  hand.position.fromArray(target)
  hand.rotation.set(...(rotation??[raised?.14:2.73,raised?-.23*d:1.1*d,raised?-.16*d:0]))
  digits.forEach((f,j)=>{
   f.rotation.z=kind==='open'?(1.5-j)*.187*d:0
   f.rotation.x=kind==='open'?.076:kind==='point'&&!j?.013:2.155
   f.scale.y=kind==='open'||(kind==='point'&&!j)?1:.72
  })
  thumb.rotation.z=d*(kind==='open'?.894:.379);thumb.rotation.x=kind==='open'?.083:1.291
 }
}
function tailored(root,body,d,flesh,m,trim,pants,service){
 const arm=group(body),sleeve=group(body),thigh=group(root),leg=group(root)
 const shoe=boot(root,leather,service?leather:trim,service?0x2e2c2a:0xe9d8bd)
 if(!service)for(let i=0;i<3;i++)box(shoe,cream,0,.043-i*.006,.097+i*.012,.079,.008,.01,.002)
 form(arm,m,[[-.136,.049,.054],[.033,.068,.071],[.162,.071,.074],[.222,.065,.069],[.513,.081,.084],[.89,.082,.091],[1.071,.073,.077],[1.154,.044,.06],[1.183,.023,.033]],14)
 form(sleeve,m,[[-.017,.045,.049],[.162,.059,.06],[.189,.055,.056],[.27,.061,.062],[.608,.071,.072],[.802,.069,.068],[.906,.075,.076],[1.09,.057,.061],[1.16,.038,.044]],14)
 form(sleeve,trim,[[.002,.049,.051],[.113,.052,.056]],12,.89)
 if(service)for(let i=0;i<2;i++)form(sleeve,gold,[[.171+i*.055,.061,.062],[.191+i*.055,.061,.063]],12)
 form(thigh,pants,[[-.135,.048,.053],[0,.084,.091],[.119,.081,.09],[.205,.085,.097],[.681,.094,.118],[.944,.094,.104],[1.09,.077,.085]],16)
 form(leg,pants,[[.048,.078,.082],[.087,.081,.081],[.126,.072,.074],[.163,.075,.079],[.32,.07,.075],[.61,.085,.092],[.871,.078,.087],[.924,.085,.091],[1.052,.082,.086],[1.133,.054,.056]],14)
 return {d,arm,sleeve,thigh,leg,shoe,hand:palm(body,d,flesh)}
}
// Same performance interface as the story. The adults use a separate skeleton from Nate.
export function actor(p,id,{guard=false}={}){
 const [color,sleeves,lining,jeans,hair]=civilian[id],service=id===6||guard
 const root=group(p),body=group(root),head=group(body)
 root.name=guard?'Operator':id===6?'General Carter':'Resident '+(id+1)
 body.name='Spine';head.name='Head'
 const m=mat(guard?0x536244:sleeves,.84),denim=mat(guard?0x3c4a33:jeans,.87),trim=mat(m.color.clone().multiplyScalar(.52))
 m.name='Jacket';denim.name='Denim'
 const flesh=mat(color,.63);flesh.name='Skin'
 form(body,flesh,[[.179,.077,.072],[.274,.069,.067],[.361,.076,.077,.007]],16)
 const pelvisMesh=form(root,denim,[[-.083,.114,.087],[.013,.144,.105],[.082,.129,.09]],16,.74)
 pelvisMesh.name='Hips'
 jacket(body,m,lining,trim,id,guard)
 if(service)dress(body,head,m,guard)
 const face=portrait(head,color,hair,id,guard)
 const limbs=sides.map(d=>tailored(root,body,d,flesh,m,trim,denim,service))
 function pose(t,x,z,expression,o={}){
  const {scale=1,heading=0,lift=0,pitch=0,turn=0,tilt=0,nod=0}=o
  const kneel=o.kneel??Math.min(1,Math.max(0,-lift/.316)),breath=.006*S(t*4+id)
  const pelvis=.927-.49*kneel
  root.position.set(x,0,z);root.rotation.y=heading;root.scale.setScalar(scale)
  pelvisMesh.position.set(0,pelvis,-.059*kneel)
  body.position.set(0,pelvis+.275+breath,.226*pitch-.052*kneel)
  body.rotation.set(pitch,0,tilt)
  head.position.set(0,.437,.027);head.rotation.set(nod-pitch*.59,turn,-tilt*.51)
  face(t,expression,o)
  for(const {d,arm,sleeve,thigh,leg,shoe,hand} of limbs){
   const key=d>0?'L':'R'
   const hip=[d*.089,pelvis,-.056*kneel],ankle=[d*.123,.08+.037*kneel,-.262*kneel]
   const step=(o.walk??0),swing=(o.phase??t*11)+d*pi/2
   ankle[1]+=.099*step*Math.max(0,C(swing))
   ankle[2]+=.311*step*S(swing)
   const knee=hinge(hip,ankle,[d*.109,0,1],.434,.423)
   const planted=[d*.136,.089,.181]
   for(let j=0;j<3;j++)knee[j]=lerp(knee[j],planted[j],ease(.46,1,kneel))
   span(thigh,hip,knee);span(leg,knee,ankle)
   shoe.position.fromArray(ankle);shoe.rotation.set(-1.314*kneel-.24*step*C(swing),.14*d,0)
   const goal=o.hands?.[key]??{},world=goal.target??[.279*d,pelvis-.088,.121]
   const wrist=new T.Vector3(...world).sub(body.position).applyQuaternion(body.quaternion.clone().invert()).toArray()
   const raised=world[1]>pelvis+.315
   const shoulder=[(service?.225:.207)*d,.149,0]
   // Bend toward the ground in surrender, keeping each elbow inside its own row.
   const pole=raised&&!service?[d*.14,-.93,.79]:[d*.343,-1,-.62]
   const elbow=hinge(shoulder,wrist,pole,.302,.266)
   span(arm,shoulder,elbow);span(sleeve,elbow,wrist)
   hand(wrist,goal.kind??'grip',raised,goal.rotation)
  }
 }
 return Object.assign(pose,{root,body,head,materials:{arm:m,denim},limbs})
}
