import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {actor} from './people.js'
import {gesture} from './studio/direction.js'

export const at=o=>o.getWorldPosition(V()),toward=(a,b,u)=>a.map((x,i)=>lerp(x,b[i],u))
const red=0xba3021,vanilla=0xffecc0
// Corrugated edge, folded tabs, grease print, raised crust and basil.
export function pizza(parent){
 const base=group(parent);base.name='Parcel'
 const card=worn(0xdca264,'stone',4,4)
 box(base,card,0,.017,0,.547,.034,.512,.01)
 for(const d of [-1,1]){
  box(base,card,0,.046,.244*d,.538,.062,.021,.003)
  box(base,card,.26*d,.046,0,.021,.063,.501,.003)
  for(let k=-7;k<=7;k++)box(base,red,.0348*k,.048,.255*d,.018,.032,.004)
 }
 const pie=group(base,0,.036,0)
 cyl(pie,0xfbb536,0,.009,0,.224,.023,.228,64)
 ring(pie,0xc36519,0,.018,0,.217,.014).rotation.x=pi/2
 for(let j=0;j<8;j++){
  const a=group(pie);a.rotation.y=j*pi*.25
  box(a,0xa04b1d,0,.021,.112,.003,.002,.224)
  for(let i=0;i<3;i++)cyl(a,red,i===0?.04:-.028,.024,i===2?.079:.159,.028,.005,.028,16)
  ball(a,0x429538,.023,.031,.107,.012,.003,.019).rotation.y=j
 }
 const lid=group(base,0,.08,-.254)
 box(lid,0xe9b476,0,0,.254,.554,.024,.527,.007)
 const top=sign(lid,0,.0125,.254,.534,.51,(c,w,h)=>{
  c.fillStyle='#ffdf9d';c.fillRect(0,0,w,h)
  for(let d of [0,1])for(let k=0;k<16;k++)if((k+d)%2===0){
   c.fillStyle='#ba361b';c.fillRect(w*k/16,h*.938*d,w/16,h*.062)
  }
  c.strokeStyle='#b52d19';c.lineWidth=14;c.beginPath();c.arc(.5*w,.5*h,.389*h,0,2*pi);c.stroke()
  text(c,'HOT • FRESH',.5*w,.315*h,.068*h,'#c33b1d')
  text(c,'PIZZA',.5*w,.491*h,.202*h,'#a32b17',.661*w)
  text(c,'★   ★   ★',.5*w,.688*h,.083*h,'#c33b1d')
 },0,512)
 top.rotation.x=-pi/2
 box(lid,0xb74c25,0,-.013,.517,.088,.032,.009,.005)
 batch(pie)
 return {base,lid,pie}
}
export function mobile(parent,show=false){
 const p=group(parent)
 box(p,dark,0,0,0,.197,.355,.026,.022)
 box(p,ink,0,0,.014,.181,.332,.008,.011)
 box(p,alloy,.097,.065,0,.007,.066,.013)
 disc(p,ink,-.056,.134,-.016,.022,.009)
 disc(p,alloy,-.056,.134,-.023,.014,.005)
 const screen=group(p,0,0,.019)
 if(show)screen.rotation.z=pi/2
 sign(screen,0,0,0,show?.313:.165,show?.164:.306,(c,w,h)=>{
  if(show){
   const g=c.createLinearGradient(0,0,w,h)
   g.addColorStop(0,'#14264c');g.addColorStop(1,'#da5839');c.fillStyle=g;c.fillRect(0,0,w,h)
   c.fillStyle='#ffda62';c.beginPath();c.arc(.63*w,.43*h,.329*h,0,2*pi);c.fill()
   for(let j=0;j<3;j++){
    c.fillStyle=['#b43359','#4a183f','#120938'][j];c.beginPath();c.moveTo(0,h)
    for(let k=0;k<=63;k++)c.lineTo(k*w/63,h*(.671+.119*j+.08*C(.5*k+j)+S(.25*k+j)*.077))
    c.lineTo(w,h);c.fill()
   }
   text(c,'ORBIT',w*.316,.423*h,.178*h,'#fff6d5')
   return
  }
  c.fillStyle='#fff6e3';c.fillRect(0,0,w,h);c.fillStyle='#19334a';c.fillRect(0,0,w,.203*h)
  text(c,'DELIVERY',w*.5,h*.104,w*.112,'#ffc04d')
  text(c,'317  •  NATE W.',w*.5,h*.29,w*.092,'#b1341e')
  for(const [i,line] of ["Door’s open.","Place pizza","directly in","my hand."].entries())
   text(c,line,w*.5,h*(.431+.091*i),w*.114,'#192642',w*.925)
  c.fillStyle='#ca492a';c.fillRect(.124*w,.807*h,w*.75,h*.121)
  text(c,'GOT IT',w*.5,h*.871,w*.088,'#fff1ce')
 },0,512)
 box(p,alloy,0,.166,.018,.049,.006,.003)
 const tick=box(screen,lit(0xff563b),-.131,-.068,.002,.028,.004,.002)
 tick.visible=show
 return {p,tick}
}
export function courier(parent){
 const driver=actor(parent,0),hat=group(driver.head,0,.14,0)
 driver.materials.arm.color.set(red)
 ball(hat,red,0,.024,-.018,.173,.107,.206)
 ball(hat,red,0,-.009,.177,.173,.019,.117)
 ball(hat,cream,0,.13,0,.022,.012,.022)
 scr(hat,0,.049,.182,.159,.052,'PIZZA','#f8d778','#a4311c')
 box(driver.body,vanilla,.116,.062,.131,.098,.056,.013,.006)
 scr(driver.body,.116,.063,.139,.084,.039,'JOE','#ffda84','#772619')
 const [r,l]=driver.body.children.filter(o=>o.name==='hand')
 return {driver,r,l}
}
const press=t=>Q(t,1.68,2.081,2.117,2.324)+Q(t,2.335,2.579,2.639,2.97)
export function doorstep(room,cast,view){
 const {driver,r,l}=courier(cast),order=pizza(cast),{p:phone}=mobile(cast)
 const b=group(room,.754,1.365,.306)
 box(b,dark,0,0,0,.134,.232,.068,.019)
 disc(b,gold,0,0,.044,.062,.032)
 const bell=disc(b,sunny,0,0,.069,.045,.028)
 const glow=aura(b,0xffbc51,0,0,.069,.356,.356)
 const wait=gesture(3.54,{head:9,body:12,hand:15,hold:124,release:13})
 const point=group(l,-.031,.166,.004)
 const shoe=shadow(cast,0,0,.744,.66,.023,.67)
 Object.assign(view,{driver,bell,note:phone,parcel:order.base,porchGrip:r,point})
 return t=>{
  const check=wait(t),ring=press(t),stand=ease(.07,1.59,t),go=ease(8.404,9.36,t)
  const stride=1-stand+go
  const z=lerp(2.36,.817,stand)-.191*go+.16*check.body
  const x=.528+.047*stand-.335*check.body-.269*go
  const angle=1.622+1.097*(1-stand)-1.59*check.body-.101*S(3*t)*check.body+2.954*go
  const left=toward([.199+.067*ring,1.223+.105*ring,.199],[.264,1.311,.342],check.hand)
  const hold=ease(.63,1.65,t)-ease(3.04,3.62,t)
  const target=toward([.201,.894,.167],left,Math.max(hold,check.hand))
  driver(t,x,z,t<2.9?'focus':t<4.1?'worry':t<4.99?'focus':t<7.87?'surprise':'worry',{
   heading:angle,walk:stride,tilt:.048*C(3.42*t)+.083*check.body,
   pitch:.053+.069*ring+.076*check.body,nod:.07+.243*check.head+.046*S(5*t),
   turn:-.122+.417*hold+.554*check.head+.096*S(3.54*t),hands:{
    R:{target:[-.237,1.025+.025*S(3*t),.363],rotation:[pi/2,0,0],kind:'open'},
    L:{target,rotation:[lerp(.072,.547,check.hand)+.045*S(3*t),0,lerp(-1.55,-.34,check.hand)],kind:hold>.1?'point':'grip'}
   }})
  shoe.position.set(x,.023,z)
  order.base.position.copy(at(r)).add(V(.018,.042,.087).applyQuaternion(driver.root.quaternion))
  order.base.rotation.set(.021*S(t*4),angle+.1,.022*C(4*t))
  phone.visible=t>3.8&&t<8.869
  phone.rotation.set(-.161-.22*(1-check.hand)+.043*S(t*2.7),-.176+.069*C(t*2.23),.014+.077*S(t*1.92))
  phone.position.copy(at(l)).sub(V(.087,-.126,-.068).applyQuaternion(phone.quaternion))
  bell.position.z=.075-.014*ring;glow.material.opacity=.12+.746*ring
  const sun=room.getObjectByName('Sunlight')
  sun.intensity=1.56;sun.color.set(0xffc594)
  cast.getObjectByName('Sunlight').intensity=2.18
 }
}
