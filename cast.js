import {T,V,group,ball,box,disc,cyl,bar,tube,ring,ink,blue,gold,alloy,hot,shadow,mat,lit,cream,dark,seed,batch,pi,S,C,on,Q,ease,lerp,mesh,aura} from './production.js'
import {person} from './studio/actors.js'
const porcelain=mat(0xf3ebd3,.32,.24),eye=mat(0x111126,.22),skin=mat(0x6cddba),plum=mat(0xc28bdb),shine=lit(0xfffbed)
skin.name=plum.name='Skin'
export function imperial(p,king=false){
 const root=group(p),body=group(root),head=group(body),suit=king?gold:porcelain,face=king?plum:skin,iris=king?0xffbe41:0x53f3ed
 const cape=group(body)
 if(king){cyl(cape,0x892d4b,0,-.215,-.287,.251,.806,.429,30).scale.z=.28;ball(body,0xa22238,0,.134,-.091,.38,.176,.236)}
 ball(body,dark,0,-.074,0,.262,.371,.185)
 ball(body,suit,0,.047,.035,.297,.207,.182)
 cyl(body,dark,0,-.217,0,.262,.104,.242).scale.z=.739
 box(body,gold,0,-.215,.195,.139,.073,.032,.011)
 box(body,king?0x8c1646:ink,0,.036,.213,.122,.122,.042,.018).rotation.z=.785
 ball(body,king?sun():blue,0,.036,.24,.038)
 ring(body,suit,0,.219,0,.257,.043).rotation.x=pi/2
 ball(head,face,0,0,0,.43,.394,.378)
 const eyes=[]
 for(const d of [-1,1]){
  const ear=group(head,d*.409,.012,0);ear.rotation.z=-d*.46
  ball(ear,face,0,.018,0,.078,.143,.071)
  ball(ear,king?0x924987:0x309293,0,.03,.041,.049,.083,.036)
  ball(head,king?gold:dark,d*.419,-.055,.03,.085,.103,.089)
  ball(head,blue,d*.429,-.055,.102,.038)
  for(let k=0;k<(king?2:1);k++){
   const a=group(head,d*.157,k?.163:king?-.047:.032,k?.281:.333);a.rotation.y=d*.304;a.rotation.x=k?-.43:0
   const b=group(a)
   const size=king?.104:.13
   ball(b,eye,0,0,0,size,size*1.13,.053)
   const pupil=group(b)
   ball(pupil,iris,0,0,.042,size*.72,size*.763,.024)
   ball(pupil,eye,0,.003,.059,size*.48,size*.582,.021)
   ball(pupil,shine,-.019,.026,.076,.016)
   const lid=ball(a,ink,0,0,.01,size,.012,.016)
   const brow=ball(a,ink,0,size+.01,.026,size*.99,.019,.024)
   eyes.push([b,pupil,lid,brow,d])
  }
 }
 const mouth=ball(head,eye,0,-.174,.341,.071,.015,.016)
 if(!king){
  ball(head,dark,0,.192,-.111,.46,.269,.37)
  ball(head,porcelain,0,.275,-.054,.431,.18,.34)
  box(head,blue,0,.344,.237,.124,.034,.043,.008)
 }else{
  cyl(head,gold,0,.342,0,.31,.107,.316,42)
  for(let j=-3;j<=3;j++){
   const o=group(head,.284*S(j*.73),.397,.284*C(j*.73))
   const h=j===0?.282:.14+.067*C(j*3.1);cyl(o,gold,0,h*.49,0,.009,h,.079,5)
   ball(o,j===0?hot:blue,0,h,0,.029)
  }
  disc(head,0xac2848,0,.37,.316,.066);ring(head,gold,0,.37,.342,.064,.013)
 }
 const limbs=[-1,1].map(d=>{
  const shell=ball(body,suit,d*.308,.104,0,.117,.106,.141)
  const hand=group(body);hand.name='hand';ball(hand,dark,0,0,0,.088,.094,.091);ball(hand,suit,d*.017,0,.053,.075,.074,.046)
  const foot=group(root)
  box(foot,dark,0,0,0,.199,.145,.327,.065);box(foot,suit,0,.03,.044,.204,.117,.253,.051)
  box(foot,king?gold:blue,0,-.04,.153,.142,.028,.021)
  return {d,shell,hand,foot,arm:tube(body,ink,[0,0,0],[0,1,0],.068),bracer:tube(body,suit,[0,0,0],[0,1,0],.085),
   thigh:tube(root,dark,[0,0,0],[0,1,0],.094),shin:tube(root,suit,[0,0,0],[0,1,0],.098),knee:ball(root,dark,0,0,0,.102)}
 })
 const floor=shadow(root,0,.012,1.15,.66,.007)
 function pose(t,x,y,z,o={}){
  let {s=1,yaw=0,tilt=0,nod=0,turn=0,lean=0,look=0,talk=0,sit=0,lift=0,rest=0,walk=0,anger=0,jump=0,drop=0}=o
  const phase=(o.phase??0)+t*3.2,breath=.012*S(phase),step=walk*S(phase*4)
  root.position.set(x,y,z);root.scale.setScalar(s);root.rotation.y=yaw
  const height=1.024-.33*sit-.1*rest+.05*Math.abs(step)+breath+jump
  body.position.set(0,height,.02+lean*.22);body.rotation.set(lean,0,tilt)
  cape.visible=king&&sit<.8
  head.position.set(0,.55+breath-.076*drop,.008);head.rotation.set(nod+.028*S(phase+.3),turn,-tilt*.35+.026*S(phase*.747))
  head.userData.expression=rest>.7?'sleep':talk>.18?'speak':anger>.45?'frustrated':'alert'
  const blink=Math.max(rest,ease(.989,.999,S(phase* .51)))
  for(const [b,pupil,lid,brow,d] of eyes){
   b.scale.y=Math.max(1-blink,.001);lid.visible=blink>.59;brow.rotation.z=d*(.07+.24*anger-.22*rest)
   pupil.position.x=.021*look;pupil.position.y=-.012*drop
  }
  mouth.scale.y=.011+.056*talk+.016*rest
  for(const h of limbs){
   const {d,foot,hand,shell,knee}=h
   const high=d>0?lift:lift*.92
   const sole=o[d<0?'leftFoot':'rightFoot']??[d*(.149+.055*sit),.081+.17*Math.max(0,-d*step)+.43*high+jump,.047+.26*d*step+.489*sit+.277*high]
   foot.position.fromArray(sole);foot.rotation.x=-.46*high
   const a=V(d*.137,-.28,0).applyQuaternion(body.quaternion).add(body.position).toArray()
   const k=[d*(.16+.05*sit),(height-.28+sole[1])*.5+.19*sit+high*.057,.085+sole[2]*.52+.177*sit]
   knee.position.fromArray(k);h.thigh(a,k);h.shin(k,sole)
   shell.position.y=.119-.08*drop
   const grip=o[d<0?'L':'R']??[d*(.364+.065*anger),-.318+.087*S(phase+d)-step*d*.074+.27*sit,.194+.12*sit-.17*d*step]
   const elbow=[d*(.398+.09*anger),(.11+grip[1])*.51-.136,grip[2]*.4-.055]
   hand.position.fromArray(grip);h.arm(shell.position.toArray(),elbow);h.bracer(elbow,grip)
  }
  floor.material.opacity=.48*(1-jump)
 }
 return {root,body,head,pose,limbs}
}
const sun=()=>lit(0xffd051)
export function human(p,role,index=0){
 const general=role==='carter',driver=role==='driver',exec=role==='chief'
 const a=person(p,driver?'worker':'guest',index,{color:general?0x445135:driver?0xd74126:exec?0x234781:[0x356688,0xc04537,0x774a84,0x38736a][index%4]})
 if(general||driver||exec){
  a.hat.clear()
  if(exec){for(let j=-4;j<5;j++)ball(a.hat,0xaaaebf,j*.114,.461+.034*C(j),.108,.157,.19,.306)}
  else{
   const color=general?0x384532:0xe93820
   cyl(a.hat,color,0,.507,0,.596,.256,.514,40);ball(a.hat,ink,0,.374,.399,.549,.061,.336)
   cyl(a.hat,general?gold:cream,0,.432,0,.567,.057)
   disc(a.hat,general?gold:cream,0,.535,.59,.099)
  }
  if(general){
   for(const d of [-1,1])box(a.body,gold,d*.36,2.317,0,.29,.062,.44,.023)
   for(let i=0;i<16;i++){const x=.018+(i%4)*.071,y=2.219-Math.floor(i/4)*.092
    box(a.body,[0xb63a38,0x286490,cream][i%3],x,y,.348,.068,.077,.024)
    disc(a.body,gold,x,y-.033,.371,.031)}
  }
  if(exec)box(a.body,0xc42c32,0,2.04,.331,.091,.506,.042)
 }
 return a
}
export function feline(p){
 const root=group(p),fur=mat(0xe17b2f),white=mat(0xffe4b8),stripe=mat(0x913921)
 const body=group(root,0,.169,0),head=group(body,-.167,.134,.041),tail=group(body,.191,.018,0)
 ball(body,fur,.06,0,0,.249,.153,.154)
 for(let j=0;j<4;j++)ball(body,stripe,.016+j*.054,.11,0,.019,.049,.105)
 const eyes=[]
 for(let d of [-1,1]){
  const ear=mesh(head,new T.ConeGeometry(.082,.177,5),fur,d*.094,.127,0);ear.rotation.z=-d*.3
  mesh(head,new T.ConeGeometry(.049,.127,5),0xffb296,d*.101,.137,.037).rotation.z=-d*.3
 }
 ball(head,fur,0,0,0,.176,.157,.151)
 for(let d of [-1,1]){
  eyes.push(ball(head,eye,d*.069,.019,.14,.025,.039,.014))
  ball(head,white,d*.03,-.044,.139,.046,.039,.025)
  for(let j=-1;j<=1;j++)bar(head,cream,[d*.064,-.043,.149],[d*.203,-.046+.032*j,.159],.0027)
  for(let j=0;j<2;j++)ball(body,white,d*.149,-.123,.098-.182*j,.069,.058,.055)
 }
 const mouth=ball(head,ink,0,-.081,.142,.026,.018,.019)
 ball(head,stripe,0,-.027,.166,.023,.014,.015)
 for(let j=-1;j<=1;j++)ball(head,stripe,j*.038,.118,.084,.012,.055,.019)
 for(let j=0;j<9;j++)ball(tail,j>6?white:j%2?stripe:fur,.053*j-.004*j*j,-.024*j+.006*j*j,.019*j,.051)
 function pose(t,sleep,call){
  body.scale.y=1-.146*sleep+.028*S(4*t)+.009*sleep*S(49*t);head.position.y=.143-.097*sleep+.029*call;head.rotation.set(-.26*call,-.26+.19*S(3*t),-.16*sleep+.11*S(3*t))
  mouth.scale.y=.008+.036*call;for(let e of eyes)e.scale.y=.036-.031*sleep
  tail.rotation.y=-.72+.6*S(t*2.7)-1.42*sleep
 }
 return {root,body,head,pose}
}
