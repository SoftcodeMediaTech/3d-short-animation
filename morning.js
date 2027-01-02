import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {mountNateWalker} from './NateWalker.js'
import {actor} from './people.js'
import {tabby} from './tabby.js'
import {sofa,remote} from './props.js'
import {interior} from './interior.js'
import {mobile,at,toward} from './takeout.js'

export function kitten(parent){
 const k={},move=tabby(parent,k,true)
 const jaw=group(k.catHead,0,-.061,.147)
 ball(jaw,ink,0,0,0,.026,.024,.009)
 ball(jaw,0xff757b,0,-.011,.004,.019,.011,.007)
 k.play=(t,x,y,z,face,cry=0,run=0,look=0)=>{
  move(48.71+.051*S(t*11),0)
  k.cat.position.set(x,y+.009+.006*run*Math.abs(S(19*t)),z)
  k.cat.rotation.set(.023*S(t*6),face,.049*run*S(17*t))
  k.catHead.position.set(.163,.207+.018*cry+.006*C(8*t),.04)
  k.catHead.rotation.set(-.187-.381*cry+.055*S(7*t),.21+.104*C(t*4)+look,.099*S(t*6)+.22*cry)
  k.chest.scale.y=1+.039*S(5*t)
  for(const {pupil,closed} of k.gaze){pupil.visible=C(t*3.3)<.994;closed.visible=!pupil.visible}
  for(const [i,p] of k.paws.entries()){
   const phase=t*21+(i===0||i===3?0:pi)
   p.rotation.z=.662*C(phase)*run;p.position.y=.086+Math.max(0,S(phase))*.048*run
  }
  k.ears.forEach((o,i)=>o.rotation.z=(-.13+.087*S(11*t+i)+.24*cry)*(i?1:-1))
  k.tail.forEach((p,i)=>{
   const u=i/24
   p.position.set(-.193-.284*u+.085*Math.pow(u,4),.123+.326*u+.083*S(t*6-3*u)*u,.047*S(7*t-3*u))
  })
  jaw.scale.y=.07+.93*cry;jaw.visible=cry>.025
 }
 return k
}
export function family(cast,v){
 const sofaSet=sofa(cast),{p,knob,handle,lever,cushions}=sofaSet
 knob.position.set(-.078,.312,.658);handle(lever.position.toArray(),knob.position.toArray())
 const pillow=box(p,weave(0xed9347),-1.015,.846,.007,.349,.534,.279,.111);pillow.rotation.z=.268
 const bolster=box(p,weave(0xf3ce82),1.057,.808,.003,.32,.46,.248,.101);bolster.rotation.z=-.23
 const r=remote(p);r.position.set(-1.338,.933,.216);r.rotation.set(-pi/2,0,-.13)
 const walker=mountNateWalker(cast,{worldScale:1}),k=kitten(cast)
 const {p:phone}=mobile(cast)
 const mail=group(phone,0,0,.027)
 box(mail,0x153358,0,0,0,.174,.317,.003,.001)
 box(mail,cream,0,.024,.004,.141,.096,.004,.002)
 for(const d of [-1,1])bar(mail,0xd55332,[0,.009,.008],[.07*d,.066,.008],.007)
 scr(mail,0,-.087,.006,.132,.041,'EMAIL','#134162','#abfffb')
 const left=walker.arms.find(o=>o.side==='L').marker
 const seat=shadow(p,-.47,.294,1.431,.837,.583,.64)
 const ground=shadow(cast,0,0,1.218,.697,.032,.614)
 Object.assign(v,{walker,k,phone,left,sofa:p,ground})
 return t=>{
  const offer=Q(t,21.103,22.511,25.733,26.944),email=Q(t,24.142,24.907,25.941,26.661)
  const ask=Q(t,25.928,26.887,30.116,30.902),look=ease(30.688,31.334,t)
  const cry=Q(t,31.216,31.407,31.702,31.982),eyes=ease(31.269,31.539,t)
  const spring=ease(32.071,32.664,t),pre=Q(t,31.928,32.19,32.209,32.481)
  const flight=ease(32.43,33.004,t),dash=Math.max(0,t-32.681)
  const run=dash>0,spin=ease(32.455,32.992,t),idle=S(3.983*t)
  const x=-.47+.106*email+.034*idle+.113*spring+dash*3.341
  const z=.241+.557*spring+.678*flight+.008*idle
  const exp=run?'happy':eyes?'doubletake':look>.38?'doubt':ask>.51?'deadpan':email>.58?'smug':offer>.26?'bored':'sideeye'
  walker(t,x,z,exp,{pose:run?'run':'rest',phase:14.072*dash+.48,heading:.13+.124*offer-.278*ask+1.419*spin,
   y:.018+.083*S(pi*spring)+.012*spring,breath:idle,pitch:-.146+.096*offer+.206*email+.46*pre+.156*spring+.028*S(3*t),
   lean:.083*S(2.56*t)+.127*email-.101*ask,turn:.59*offer-.633*ask+.671*look-.637*spin+.07*C(4*t),
   nod:-.077-.193*offer+.269*email+.298*look+.089*S(6*t)-.193*eyes,tilt:.074*idle+.152*ask-.228*eyes+.209*email,
   look:.67*offer-.87*ask+.793*look,lookY:.317*look-.286*ask,speak:email*.77*Math.abs(S(t*14)),
   hands:run?undefined:{L:{target:toward([.286,.791,.284],[.388,1.144,.329],email),kind:'grip',rotation:[-1.53-.48*email,0,.14]},
   R:{target:[-.331,.76+.066*ask+.162*pre,.311+.071*ask],kind:'relax',rotation:[-.614,0,-.09]}},
   feet:run?undefined:{L:toward([.158,.417,.452],[.113,.108,.018],spring),R:toward([-.149,.399,.432],[-.111,.108,.006],spring)}})
  walker.head.userData.expression=exp
  const drop=ease(31.81,32.249,t)
  phone.rotation.set(-.67+.526*email-.9*drop,-.129-.087*email,.104+.09*S(t*5))
  phone.position.copy(at(left)).add(V(.018,.056+.033*email,.041)).lerp(V(.112,.612,.396),drop)
  phone.position.y+=.112*S(drop*pi)
  seat.material.opacity=.552*(1-spring)
  cushions[0].scale.y=.903+.097*spring;cushions[0].position.y=.464+.01*spring
  ground.position.set(x,.032,z);ground.visible=spring>.18
  const jump=ease(31.975,32.612,t),sprint=Math.max(0,t-32.559)
  k.play(t,.574+.69*jump+3.078*sprint,.59*(1-jump)+.217*S(pi*jump)+.031,.332+.795*jump,-.534+.734*look-.2*jump,cry,jump,-.637*look+.574*jump)
  k.shade.material.opacity=.48-.442*S(jump*pi)
 }
}
export function morning(room,cast,v){
 const {curtains,glass,screen}=interior(room,cast,true)
 glass.visible=false;screen.glare.visible=false
 const play=family(cast,v)
 const president=actor(cast,4),general=actor(cast,6)
 president.root.name='President Ellis'
 const medal=group(cast)
 disc(medal,gold,0,0,0,.106,.021)
 ring(medal,sunny,0,0,.013,.086,.005)
 disc(medal,0x864b21,0,0,.014,.071,.009)
 for(let j=0;j<5;j++){
  const g=group(medal);g.rotation.z=2*pi*j/5
  box(g,gold,0,.028,.022,.026,.056,.007,.003)
 }
 for(const d of [-1,1]){
  const g=group(medal,d*.032,.186,0);g.rotation.z=-.253*d
  box(g,0x223878,0,0,0,.067,.211,.012,.004)
  box(g,0xdd3739,.019*d,0,.008,.019,.211,.004)
  box(g,cream,.004*d,0,.008,.01,.211,.004)
 }
 ring(medal,gold,0,.097,0,.019,.006)
 const palm=president.body.children.filter(o=>o.name==='hand')[1]
 const hook=group(medal,0,.284,0),finger=group(palm,0,.093,.012)
 const a=shadow(cast,0,0,1.22,.69,.033,.5),b=shadow(cast,0,0,1.262,.727,.033,.56)
 Object.assign(v,{president,general,medal,hook,finger})
 return t=>{
  play(t)
  curtains.forEach((o,j)=>o.rotation.set(.011*S(t*4),.054*S(1.86*t+j),.014*C(t*3)))
  const enter=ease(20.588,22.814,t),present=Q(t,22.396,23.304,25.638,26.377),back=ease(26.346,29.033,t)
  const walk=S(pi*enter)+S(pi*back),x=3.328-2.479*enter+4.808*back,z=1.586-.262*enter+.236*back
  const surprise=Q(t,24.94,25.331,25.884,26.391)
  president(t,x,z,surprise>.37?'surprise':'focus',{heading:-1.529-.633*enter-2.54*ease(26.186,27.103,t),walk,phase:10*t,
   turn:-.193+.223*S(3*t)+.287*surprise,pitch:.114*present-.135*surprise,tilt:.026*C(6*t),nod:.156+.121*S(t*4),
   hands:{L:{target:[.161+.033*walk,1.038+.406*present+.102*surprise,.243+.255*present],kind:'grip',rotation:[1.204,0,.027]},
   R:{target:[-.279,.869+.24*surprise,.081+.24*surprise+.19*walk*C(t*10)],kind:'open'}}})
  president.root.position.y=.026
  a.position.set(x,.033,z)
  medal.rotation.set(.117*C(t*7)+walk*.46,.19*C(6*t)-.251,-.252*S(7*t)*walk+.087*S(6*t))
  medal.position.copy(at(finger)).sub(hook.position.clone().applyQuaternion(medal.quaternion))
  const question=Q(t,26.156,27.028,30.139,30.974),step=ease(26.146,27.612,t),reaction=ease(32.207,32.722,t)
  general(t,-1.882+.317*step,1.162-.145*step,reaction>.38?'surprise':question>.41?'yikes':'focus',{
   heading:2.022,walk:.387*S(pi*step),turn:.192*C(4.6*t)-.556*reaction,nod:.228+.104*question*S(7*t)-.23*reaction,
   pitch:.195*question-.224*reaction+.031*S(3*t),tilt:.057*C(5*t),speak:question,
   hands:{L:{target:[.247+.211*question,1.009+.217*question+.093*C(t*5),.194+.241*question],kind:'open',rotation:[1.617,0,-.184]},
   R:{target:[-.218,.894+.53*question+.132*S(7*t)*question,.14+.343*question],kind:'open',rotation:[.702,0,.224]}}})
  general.root.position.y=.028;b.position.set(general.root.position.x,.032,general.root.position.z)
 }
}
