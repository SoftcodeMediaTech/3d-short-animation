import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,place,weave,tube,V} from './production.js'
import {imperial,feline} from './cast.js'
import {mountNateWalker} from './NateWalker.js'
import {gesture} from './studio/direction.js'
export function sofa(stage){
 const p=group(stage),base=group(p),fabric=weave(0x237777),edge=weave(0x429e93),cushions=[],low=weave(0x184551)
 shadow(base,0,.144,4.55,1.92,.031,.67)
 box(base,low,0,.292,0,2.94,.284,1.119,.11)
 box(base,fabric,0,.77,-.461,2.852,.94,.283,.138)
 for(const d of [-1,1]){
  const x=d*.613
  const seat=group(p,x,.474,.124)
  box(seat,fabric,0,0,0,1.235,.228,.947,.109)
  box(seat,edge,0,0,.467,1.091,.012,.017,.005)
  cushions.push(seat)
  const back=group(base,x,.908,-.287)
  back.rotation.x=-.11
  box(back,edge,0,0,0,1.238,.719,.327,.144)
  for(let j=-1;j<2;j++)disc(back,low,.294*j,.064,.161,.027,.014)
  box(base,fabric,d*1.354,.554,0,.298,.623,1.156,.135)
  box(base,edge,d*1.354,.816,.008,.327,.166,1.187,.082)
  for(let j of [-1,1])cyl(base,0x5a2c26,d*1.31,.123,j*.391,.061,.187,.045)
  for(let j=0;j<4;j++)disc(base,gold,d*1.354,.407+j*.088,.581,.012)
 }
 const throwP=box(base,weave(0xe69934),-1.066,.838,.056,.429,.513,.209,.094);throwP.rotation.z=.286
 const rest=group(p,.619,.326,.547)
 box(rest,fabric,0,0,0,1.149,.303,.103,.041);box(rest,edge,0,0,.052,.991,.03,.011)
 const lever=group(p,-.078,.514,.592)
 disc(lever,dark,0,0,0,.052,.082);const handle=tube(p,gold,[0,0,0],[0,1,0],.021)
 const knob=ball(p,0xcc4327,0,.26,0,.061)
 batch(base)
 return {p,cushions,rest,lever,knob,handle}
}
function pie(p){
 const a=group(p),crust=0xce7336
 const slice=group(a)
 const geo=new T.CylinderGeometry(.225,.225,.027,22,1,false,-.41,.82)
 mesh(slice,geo,0xffc141,0,0,0)
 for(let j=-3;j<=3;j++)ball(slice,crust,.024*j,.006,.212-.0014*j*j,.024,.023,.022)
 for(let [x,z] of [[.025,.174],[-.031,.15],[0,.097]])cyl(slice,0xbd2f23,x,.016,z,.021,.008)
 slice.position.z=-.138
 return a
}
function phone(p){
 const a=group(p)
 box(a,ink,0,0,0,.189,.317,.032,.014)
 box(a,0x5489a9,0,0,.016,.166,.291,.009,.004)
 disc(a,ink,-.054,.11,.025,.02,.01)
 disc(a,cream,0,-.013,.026,.032,.012);return a
}
function remote(p){
 const a=group(p)
 box(a,ink,0,0,0,.093,.242,.048,.018)
 disc(a,hot,-.021,.096,.024,.011)
 disc(a,alloy,0,.041,.026,.032)
 for(let j=0;j<3;j++)for(let k=-1;k<=1;k++)disc(a,cream,k*.022,-.019-j*.029,.023,.006)
 return a
}
function quilt(p){
 const geom=new T.PlaneGeometry(1,1,44,24)
 const map=texture(512,512,(c,w,h)=>{let r=seed(55);c.fillStyle='#dfa35b';c.fillRect(0,0,w,h)
 for(let i=0;i<2;i++){c.translate(w,0);c.rotate(pi/2);for(let j=0;j<4;j++){
 c.fillStyle='#9a392f97';c.fillRect(128*j,0,38,h);c.fillStyle='#462f3875';c.fillRect(128*j+9,0,14,h);c.fillStyle='#fff5d3';c.fillRect(128*j+51,0,4,h)}
 for(let j=0;j<512;j++){c.fillStyle='rgba(30,14,49,'+r()*.093+')';c.fillRect(j,0,1,h)}}})
 const blanket=mesh(p,geom,mat(0xffffff,.92,0,{map,side:T.DoubleSide}),0,0,0)
 blanket.frustumCulled=false
 const pos=geom.attributes.position,uv=geom.attributes.uv
 return t=>{
  const drop=Q(t,30.88,32.11,34.99,36.52)+Q(t,63.47,64.71,86.7,87.97),tug=Q(t,36.55,37.57,39.76,41),stow=ease(54.37,56.2,t),peek=Q(t,16.26,17.83,19.1,20.45)
  blanket.visible=t<78.1
  if(!blanket.visible)return
  for(let j=0;j<pos.count;j++){
   const u=uv.getX(j),v=uv.getY(j),theta=v*pi,fold=.021*S(u*39+v*3+t*.46)+.01*S(v*33-u*14)
   let x=-1.201+u*1.101-.24*stow,z=.031+v*.911+.035*S(u*12),y=.707+.253*S(theta+.59)+fold-.371*ease(.65,1,v)-.17*(2*u-1)**2
   y=lerp(y,.058+fold+.043*S(theta)+.074*ease(0,.2,1-v),drop);z=lerp(z,.715+v*.824,drop)
   x-=.563*peek*u;z-=.12*peek;z-=.253*(1-drop)*(1-stow)*v
   const pull=tug*Math.pow(u,3)
   pos.setXYZ(j,x+.123*pull,Math.max(.051,y-.705*pull-.24*stow),z-.317*pull)
  }
  pos.needsUpdate=true;geom.computeVertexNormals()
 }
}
const invite=gesture(117.16,{hand:10,hold:20}),snack=gesture(157.79,{hand:18,hold:24}),pull=gesture(216.93,{hand:11,hold:33,release:13}),wake=gesture(246.66,{head:9,hand:8,hold:31})
const moods=[[0,'sleepy'],[7.86,'smug'],[10.3,'yawn'],[11.38,'sleepy'],[13,'sideeye'],[14.25,'focus'],[15.53,'smug'],[16.89,'deadpan'],[19.2,'doze'],[24.18,'wink'],[25.62,'happy'],[27.45,'sleepy'],[30,'sideeye'],[31.48,'doubt'],[32.8,'angry'],[34.41,'focus'],[36.37,'doubt'],[37.66,'doubletake'],[39.2,'calm'],[50,'smug'],[54.71,'sleepy'],[58.51,'doze'],[63.34,'wink'],[65.12,'sideeye'],[67,'happy'],[68.43,'deadpan'],[71.2,'doubt'],[72.8,'bored'],[74.3,'sideeye'],[76,'deadpan'],[78.1,'yikes'],[80.93,'iknow'],[82.61,'calm'],[86.26,'bored'],[88.5,'happy'],[92.06,'sleepy'],[106.1,'sideeye'],[108.3,'wink'],[112,'doubt'],[114.65,'iknow'],[117.69,'happy'],[120.5,'calm'],[127.63,'smug'],[154,'sideeye'],[158.01,'focus'],[158.84,'angry'],[159.72,'bored'],[161.21,'surprise'],[161.98,'happy'],[163,'smug'],[165.26,'doubletake'],[167.44,'doubt'],[171.08,'deadpan'],[183,'sideeye'],[185.56,'yikes'],[187.41,'smug'],[191.3,'doubt'],[193.85,'focus'],[196.69,'iknow'],[199.97,'worry'],[203.18,'angry'],[207.07,'surprise'],[210.7,'sleepy'],[214.44,'sideeye'],[216.33,'iknow'],[217.48,'focus'],[218.37,'smug'],[221.12,'doubletake'],[222.14,'happy'],[224.73,'sleepy'],[231.58,'smug'],[233.14,'angry'],[235.4,'calm'],[238.82,'deadpan'],[240.15,'talk'],[241.67,'sleepy'],[246.86,'surprise'],[247.82,'focus'],[252.23,'happy']]
export function lounge(cast,ship){
 const {p,cushions,rest,lever,knob,handle}=sofa(cast),nate=mountNateWalker(p,{worldScale:1}),cat=feline(p),king=imperial(p,true)
 const first=remote(p),second=remote(p),cell=phone(p),cover=quilt(p),boxPie=group(p),slice=pie(p)
 box(boxPie,0xc78141,0,0,0,.545,.079,.539,.017);box(boxPie,cream,0,.044,0,.56,.017,.554,.006)
 scr(boxPie,0,.003,.272,.384,.068,'P I Z Z A','#bd3827','#fff6cb')
 const lid=group(boxPie,0,.048,-.254)
 box(lid,cream,0,.256,0,.546,.521,.014,.006);scr(lid,0,.28,.013,.507,.206,'PIZZA','#ab2f24','#fff6c2')
 const tip=group(p);scr(tip,0,0,0,.246,.123,'$ 5','#387450','#e7ffc8')
 const cheese=group(nate.head,0,-.161,.218);ball(cheese,0xffc534,.038,0,0,.033,.032,.017);ball(cheese,0xffbf24,.025,-.026,0,.014,.04,.014)
 const stick=group(p);const shaft=tube(stick,0xa55b30,[0,0,0],[1,0,0],.024),end=ball(stick,cream,0,0,0,.037)
 const switcher=group(p,.938,.724,1.45),button=group(switcher),shield=mesh(p,new T.SphereGeometry(.414,32,20),mat(0x2fbefa,.18,.16,{transparent:true,opacity:.32,wireframe:true}),.938,.724,1.48)
 cyl(switcher,dark,0,-.394,0,.062,.727,.106)
 cyl(switcher,alloy,0,-.687,0,.214,.064,.233)
 disc(switcher,dark,0,0,0,.229,.088);ring(switcher,gold,0,0,.04,.204,.022)
 disc(button,jade,0,0,0,.171,.152);const halo=aura(button,0x57ff65,0,0,.085,.69,.69)
 scr(button,0,0,.082,.233,.082,'STOP','#15ae4b','#f4fff1')
 const denied=scr(p,.946,1.334,1.52,1.56,.248,'IMPERIAL   ONLY','#9c2035','#fff8e1')
 const bowl=group(p);cyl(bowl,0x378aa3,0,0,0,.154,.122,.111);cyl(bowl,cream,0,.054,0,.159,.024)
 const food=group(bowl)
 for(let i=0;i<34;i++)ball(food,i%2?0x8c492c:0xa85f22,.112*S(i*5)*S(i*.35),.079+.024*C(i*2),.088*C(i*5),.023,.019,.024,true)
 const doggy=group(p)
 for(let d of [-1,1]){ball(doggy,0xd47d3a,.13+d*.067,.117,.499,.047,.052,.104);ball(doggy,cream,.13+d*.067,.098,.61,.058,.046,.062)}
 const prop=group(p)
 scr(prop,0,0,0,.824,.219,'DAY  03','#93442a','#fff5d3')
 const mail=scr(p,-.511,1.92,0,1.57,.238,'SEND BY EMAIL?','#222741','#ffdeb2')
 const peace=group(p,-.748,2.707,-.323)
 scr(peace,0,.29,0,2.37,.334,'PEACE   ACCORD','#184258','#ffdb79')
 scr(peace,-.379,-.07,0,1.61,.313,'2,000,000   SOFAS','#184258','#fffbe9')
 const ask=scr(peace,.828,-.07,0,.703,.313,'+ CAT','#184258','#fffbe9')
 const no=bar(peace,hot,[.48,-.223,.034],[1.17,.073,.034],.02)
 // Live feed is linked to the actual rig, with a separate replay camera pose.
 const mug=mountNateWalker(ship.portrait,{worldScale:1.96});ball(mug.head,0xf8b937,.036,-.164,.224,.019,.032,.019)
 const replay=feline(ship.feed)
 const portal=group(ship.feed)
 box(portal,0x2d8c89,0,-.34,0,2.29,.611,.21,.1)
 const runner=mountNateWalker(ship.feed,{worldScale:.61})
 const rev=scr(ship.feed,0,.436,.382,1.3,.115,'◀◀    REPLAY','#0b3849','#fff4ba')
 const go=scr(ship.feed,0,.436,.382,1.3,.115,'CAT   /   8x','#0b3849','#ffcf6f')
 const point=(obj)=>p.worldToLocal(obj.getWorldPosition(V()))
 const anchor=(o,who,offset=[0,0,0])=>o.position.copy(point(who)).add(V(...offset))
 const palm=nate.arms[1].marker;let lastHand,arm, reachTip
 function pose(t){
  let e=(a,b)=>ease(a,b,t),q=(a,b,c,d)=>Q(t,a,b,c,d),h=(a,b,c,d)=>S(pi*e(a,b)),stime=S(t*3.51)
  const flight=q(89.62,92.47,235.92,238.28),away=q(82.54,86.36,236.24,238.16)
  p.position.set(0,12*flight+.335*q(82.54,83.39,91.49,92.47),6*away)
  if(t>252.9)p.position.set(0,0,0)
  const sit=e(125.04,125.91),land=q(125.41,126.32,207.06,208.61)+e(210.27,211.73),sink=.066*land+.048*S(pi*e(125.77,126.63))
  cushions[1].position.y=.474-sink
  const up=e(218.59,219.47),press=e(220.44,221.11)
  rest.rotation.x=-1.45*up;rest.position.set(.619,.326+.135*up,.547+.332*up)
  lever.rotation.z=.963*e(217.66,218.36)
  const tap=invite(t),stretch=snack(t),yank=pull(t),alert=wake(t)
  const order=q(13.07,13.95,15.08,16.19),wave=q(66.52,67.32,68.04,68.58),mobile=q(87.2,88.14,91.35,92.44)
  const grab=q(33.86,34.83,36.04,37.26)+q(193.94,195.02,195.28,196.93),pass=q(195.09,196.82,198.83,199.59),annoy=q(32.09,32.86,33.94,34.81),knee=q(72.6,73.34,74,74.71)
  const rec=q(5.23,6.32,12.67,13.63)+q(18.96,19.46,23.86,24.56)
  const ahead=q(56.49,57.26,68.52,69.03)+q(73.91,74.62,77.23,78.09)+q(91.6,92.15,115,116.21)+q(117.02,118.1,120,121)+q(154,155.32,164.66,165.39)+q(178,179,191.5,192.2)+q(198.25,199.62,215.86,216.57)+q(238,239,246,246.65)
  const stand=e(247.62,248.21),run=q(248.11,248.39,249.52,249.97),pointing=q(80.86,81.49,82.1,82.65),tap2=q(115.15,115.96,116.52,117.18),eats=q(161.21,161.9,162.54,163.22)
  const take=mobile+order+q(239.97,240.43,241.52,242.09),squint=q(16.04,16.9,18.56,19.27)
  const lean=rec*.919+.065*S(t*1.73)-.37*tap.body-.344*stretch.body-.38*grab-.296*yank.body-.211*tap2
  const x=-.615+.217*stretch.body+.052*yank.body+4.211*e(247.95,249.96)
  const feet={L:[.122,.537-.43*stand+.127*squint,.527*(1-stand)],R:[-.137,.468-.36*stand,.498*(1-stand)]}
  let L=[.315,.729,.232],R=[-.311,.739,.193],kind='relax'
  const move=(v,a,k='open')=>{L=L.map((x,i)=>lerp(x,v[i],a));if(a>.25)kind=k}
  move([.047,.807,.104],rec)
  move([.318,1.04,.31],take,'grip')
  move([.27,.798,.388],squint+knee,'point')
  move([.551,.575,.282],grab,'grip')
  move([.508,1.15,.262],pass,'grip')
  move([.496,1.052,.16],wave)
  move([.477,.776,.22],pointing,'point')
  move([.627,.76,.28],tap2)
  move([.57,.759+.085*S(13*t),.086],tap.hand)
  move([.681,.99,.23],stretch.hand)
  move([.079,1.189,.252],eats,'grip')
  move([.484-.102*e(217.66,218.36),.852,.413],yank.hand,'grip')
  move([.282,1.29,.241],alert.hand)
  move([-.14,1.335,.24],q(249.71,250.31,250.59,251.36),'grip')
  move([-.02,.829,.37],q(251.04,251.37,252.3,253.17),'open')
  const mood=moods.findLast(v=>v[0]<=t)[1]
  nate(t,x,.091+.633*stand-.646*e(249.53,250.2),mood,{
   pose:run>.17?'run':'rest',y:.049*(1-stand)+.126*S(pi*stand)-.333*q(251.26,251.97,252.51,253.33),
   heading:1.463*run-.642*q(249.68,250.12,252.64,253.31),
   feet:stand>.99?undefined:feet,hands:run>.17?undefined:{L:{target:L,kind,rotation:[-.92,0,0]},R:{target:R}},
   pitch:-.281*(1-stand)+.52*grab+.262*tap.body+.212*stretch.body+.26*yank.body+.17*knee+.408*q(251.28,251.91,252.63,253.34),
   turn:.43*ahead+.141*S(t*1.29)+.51*S(t*16)*q(69.34,69.59,70.25,70.54)+.32*stretch.head+.18*alert.head,
   nod:.283+.033*stime+.416*knee+.176*squint-.41*ahead+.216*annoy-.186*alert.head+.107*grab,
   tilt:-lean*.46+.076*C(t*2.12),lean,look:.62*ahead+.08*stime+.33*stretch.eyes+.12*tap.eyes+.34*alert.eyes,
   lookY:.74*knee+.47*grab-.39*ahead+.19*annoy,speak:q(240,240.15,241.18,241.54)*(.59+.39*S(29*t))})
  
  const attached=Q(t,217.27,217.47,218.36,218.61)
  knob.position.set(-.085-.127*e(217.66,218.36),.87-.041*e(217.66,218.36),.551)
  knob.position.lerp(point(palm).add(V(0,-.028,.033)),attached)
  handle(lever.position.toArray(),knob.position.toArray())
  first.visible=t<77.84;first.position.set(-.378,.549,.627);first.rotation.set(-.38,.38,-1.242)
  second.visible=t>14.18&&t<77.84;second.position.set(-1.303,.942,.193);second.rotation.set(-1.16,.25,-.286)
  cell.visible=take>.05;anchor(cell,palm,[0,.118,.025]);cell.rotation.set(-.44,-.42,.12)
  on(prop,t,10.59,12.76);prop.position.set(.564,1.078,.107)
  on(mail,t,240.29,241.86)
  cover(t);doggy.visible=t>36.66&&t<41.02;doggy.position.z=-.208+.211*e(36.7,37.68)+.045*S(12*t)
  const open=e(68.3,69.3)*(1-e(115.19,116.28))
  boxPie.visible=t>54.26&&t<236.47
  const delivery=e(63.73,64.59),slide=e(115.27,116.66)
  boxPie.position.set(lerp(-2.356+.63*e(61.95,63.84),.306,delivery)+slide*.945,.925-.276*delivery+.279*slide,.208+.206*delivery-.255*slide)
  lid.rotation.x=-.37*open+1.571*(1-open)
  tip.visible=t>66.98&&t<68.29;anchor(tip,palm,[0,.07,.064])
  slice.visible=t>68.67&&t<162.33
  slice.position.copy(boxPie.position).add(V(0,.082,.041))
  cheese.visible=t>=162.13&&t<235
  const chill=q(105.24,105.82,106.88,107.36),stub=q(107.39,108.12,108.56,109.27),bow=q(111.44,112.98,114.62,115.95),tired=q(96.93,97.9,101.7,102.19)
  const leanIn=q(199.12,200.87,201.72,202.51),rise=q(206.61,208.71,210.61,211.67),sleep=q(129.29,130.51,151.8,154.46)
  const handoff=q(159.77,160.48,161.61,162.27),handing=e(160.68,161.73),hold=q(197.95,198.94,201.93,202.85)
  const kingX=lerp(1.516,.644,sit),kingZ=.918-.855*sit
  const imperialHand=[-.38-.166*handing*handoff,-.28+.23*land+.218*hold+.155*handoff,.22+.296*hold+.177*handoff]
  const talk=q(113.25,113.38,114.53,114.82)+q(228.73,229.04,233.45,234.13)
  on(king.root,t,90.64,236.39)
  if(king.root.visible)king.pose(t,kingX,0,kingZ,{s:1.476,sit:sit-.69*rise,drop:.761*q(127.33,128.52,165.2,165.97)+tired,rest:sleep+.5*tired,
   yaw:-.336*(1-sit),nod:.245+.299*stub+.157*sleep+.177*bow+.232*rise-.241*e(222,223),turn:-.229-.317*q(154,155,164.71,165.3)+.209*S(t*1.62),look:-.61,
   anger:1-sit+q(166.2,167,191.6,192),lean:.384*bow+.316*leanIn-.13*sleep+.146*rise,tilt:.054*S(t*2.6)+.094*S(t*42)*chill-.194*stub,
   jump:.134*stub+.034*S(t*1.94)*sleep,L:imperialHand,R:[.351+.042*stime,-.287+.21*land+.544*chill+.627*talk,.237+.193*land+.257*stub],lift:up,talk:talk*(.554+.42*S(t*24)),
   rightFoot:[.201,.083+.381*stub+.408*up,.074+.414*sit+.218*up+.019*e(219.83,220.44)+.05352*press]})
  // The pilot sees the Emperor through the transmission monitor until the lift docks.
  if(t<92.08)king.root.visible=false
  const kingGrip=king.limbs[0].hand
  if(t>159.72&&t<162.33){
   const mid=point(kingGrip);slice.position.lerp(mid,e(159.83,160.52)).lerp(point(palm),e(161.03,161.97))
   slice.rotation.z=-.51*e(161.17,162.06)
  }else slice.rotation.z=0
  on(switcher,t,177.88,226.92)
  button.position.z=.079*press;halo.material.opacity=.16+.176*press
  on(shield,t,185.29,189.41);shield.rotation.set(t,t*1.5,0);shield.material.opacity=.28+.153*C(t*23.1)
  on(denied,t,187.06,189.81)
  stick.visible=t>=34.28&&t<38.21||t>=195.53&&t<203.71
  if(stick.visible){
   let a=point(palm),b
   if(t<44){b=V(-.081,.106+.704*e(34.9,36.21)-.65*e(36.34,37.9),.944-.293*e(34.9,36.21))}
   else{
    a.lerp(point(kingGrip),e(198.07,198.75));const v=e(196.04,197.21),aim=e(199.19,200.93)
    b=V(.218+v*.39,.165+v*1.54,.789).lerp(V(.938,.724,1.3232),aim)
   }
   end.position.copy(b);shaft(a.toArray(),b.toArray());lastHand=a;reachTip=b
  }
  peace.visible=t>=228.47&&t<236.41;ask.visible=t>=232.72&&t<235.99;no.visible=t>234.22&&t<235.99
  const appear=e(208.63,210.95),curl=e(210.71,212.31),down=e(236.11,238.46),cry=q(246.89,247.11,247.41,247.6)
  cat.root.visible=t>208.63
  cat.root.position.set(.09+.588*appear-.317*down+2.693*e(248.52,251.87),.111+.814*appear-.304*down-.581*e(247.78,248.29)+.122*Math.abs(S(t*14))*run,.598-.164*appear-.201*down+.316*run+.44*e(247.78,248.52))
  cat.root.rotation.y=-.104+1.508*run+.244*curl;cat.pose(t,curl-e(245.53,246.77),cry)
  bowl.visible=t>250.28;bowl.position.set(3.522,.108+1.333*(1-e(250.34,252.31)),.54-1.154*(1-e(250.56,252.21)))
  food.scale.y=.01+.99*e(252.19,252.71)
  if(t>=165&&t<175)mug(t,0,.005,'deadpan',{y:-2.681,turn:.139*S(t*3),nod:.043*S(t*4),look:.84*S(4*t)})
  if(t>252.58){
   const zoom=q(257.88,259.07,261.25,262.16)
   replay.root.position.set(.45-.07*zoom,-.151-.559*zoom,.26);replay.root.scale.setScalar(1.274+1.13*zoom);replay.pose(t,0,q(259.68,259.96,260.52,260.91))
   rev.visible=t>=256.85&&t<258.23;go.visible=zoom>.55
   runner(t,-.724+.583*q(255,256.8,257.06,257.78)+1.252*e(262.58,263.82),.278,'surprise',{y:-.619,pose:'run',heading:.76})
   king.root.visible=true;king.pose(t,-1.187,12,5.16,{s:1.183,yaw:-.36,turn:-.33+.66*e(263.88,265.47),nod:.18-.28*e(264.33,265.58),rest:.504*e(264.47,266.3),L:[-.726,.237,.24],R:[.413,.281,.319],talk:.401*e(264,265)})
  }
 }
 const gap=(a,b)=>a.getWorldPosition(V()).distanceTo(b.getWorldPosition(V()))
 return {p,nate,cat,king,first,cell,boxPie,slice,pose,button,subjects:{nate,king,cell,lever:knob,slice,button},
 contacts(report,t){
   report('sofa','floor',p.position.y+.029)
   report('head','seat',point(nate.head).y-.236-(t<248?.584:0))
   if(cell.visible)report('hand','phone',Math.abs(gap(palm,cell)-Math.hypot(.118,.025)))
   if(stick.visible&&t>=200.95&&t<201.97)report('stick','green button',1.374-reachTip.z)
   if(t>=217.5&&t<=218.35)report('hand','recliner',.063-gap(palm,knob))
   if(t>161.4&&t<162.3)report('hand','pizza slice',gap(palm,slice))
   if(t>219.67&&t<221.83)report('emperor boot','switch',button.position.z+1.45-.076-point(king.limbs[1].foot).z-.2405)
 }}
}
