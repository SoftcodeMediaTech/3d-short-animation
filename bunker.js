import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {actor} from './people.js'
import {imperial} from './legion.js'
function radar(p,x,y,z,w,h,chart=false){
 const g=group(p,x,y,z)
 box(g,ink,0,0,0,w+.09,h+.09,.086,.039)
 sign(g,0,0,.046,w,h,(c,W,H)=>{
  const r=seed(407)
  c.fillStyle='#0c202c';c.fillRect(0,0,W,H)
  c.strokeStyle='#1a5961';c.lineWidth=2
  for(let j=0;j<30;j++){
   c.beginPath();c.moveTo(j*W/29,0);c.lineTo(j*W/29,H);c.moveTo(0,j*W/29);c.lineTo(W,j*W/29);c.stroke()
  }
  if(chart){
   for(let j=0;j<56;j++){c.fillStyle=j%3?'#439492':'#ff8b4e';c.fillRect(j*W/56,.81*H,.011*W,-H*(.12+r()*.523))}
  }else{
   c.strokeStyle='#5baa90'
   for(let j=0;j<5;j++){c.beginPath();c.arc(W*.426,H*.49,W*.051*(j+1),0,7);c.stroke()}
   for(let j=0;j<57;j++){
    const a=r()*6.28,d=r()*W*.276
    c.fillStyle='#f67938';c.fillRect(W*.426+C(a)*d,H*.5+S(a)*d,7,7)
   }
   c.fillStyle='#6fefaf44';c.beginPath();c.moveTo(W*.426,H*.49);c.arc(W*.426,H*.49,W*.257,-1,-.5);c.fill()
   for(let j=0;j<14;j++){c.fillStyle='#69a89d';c.fillRect(W*.767,H*(.14+j*.044),W*(.051+.134*r()),5)}
  }
  text(c,chart?'UPLINK    //    09':'SECTOR    07',.5*W,.916*H,.075*H,'#abf8da')
 },0,640)
 return g
}
export function build(room,cast,view){
 const a=group(room),steel=worn(0x334657,'steel',4,1), concrete=surface('cement',0xadb0aa,3,1.67,.92), stripe=0xdf8b2e,pipe=metal(0x5c6e6b),r=seed(712)
 box(a,concrete,0,3.38,0,9.74,.2,10)
 for(let j=0;j<8;j++)for(let k=0;k<8;k++)box(a,steel,(j-3.5)*1.09,-.061,(k-3.5)*1.07,1.083,.122,1.058,.016)
 for(let d of [-1,1]){
  box(a,concrete,d*4.18,1.52,0,.18,3.52,8.57)
  box(a,concrete,d*2.69,1.63,-2.356,3.22,3.41,.31)
  box(a,concrete,d*2.44,1.63,4.26,5.3,3.42,.24)
  box(a,steel,d*1.113,1.297,-2.063,.191,2.63,.319,.038)
  box(a,alloy,d*1.051,1.279,-1.919,.054,2.493,.049)
  for(let j=0;j<12;j++)box(a,j%2?stripe:ink,d*1.15,.17+j*.192,-1.896,.107,.167,.019).rotation.z=-d*.263
  for(let j=0;j<3;j++){
   bar(a,j===1?0x9a3320:pipe,[d*(1.52+.167*j),3.062,-2.32],[d*(1.52+.167*j),3.062,4.19],.074)
   for(let k=0;k<5;k++)cyl(a,alloy,d*(1.52+.167*j),3.062,k*1.2-1.78,.091,.065).rotation.x=pi/2
   bar(a,pipe,[d*(3.78-.149*j),.05,-2.026],[d*(3.78-.149*j),3.167,-2.026],.051)
  }
  for(let j=0;j<5;j++){
   const z=-1.82+j*1.36
   box(a,steel,d*3.94,1.53,z,.207,3.11,.155)
   box(a,steel,d*3.53,2.862,z,.237,1.23,.178).rotation.z=d*pi*.245
   box(a,steel,0,3.19,z,7,.196,.193)
   box(a,alloy,d*1.184,3.145,z,.401,.135,1.042,.036)
   box(a,lit(0xffefd0),d*1.184,3.063,z,.293,.047,.84)
  }
  const console=group(a,d*2.44,.01,-1.374)
  box(console,steel,0,.378,0,2.025,.752,.862,.072)
  box(console,alloy,0,.744,.05,2.121,.092,.95,.019)
  for(let j=0;j<2;j++){
   const rack=group(console,(j-.5)*1.016,.842,.209);rack.rotation.x=.26
   box(rack,ink,0,0,0,.897,.065,.385,.022)
   radar(console,(j-.5)*1.011,1.157,-.126,.898,.529,j).rotation.x=-.096
   for(let k=0;k<12;k++){
    for(let l=0;l<4;l++)box(rack,l?alloy:k%4===0?hot:jade,-.37+.065*k,.044,.073*l-.11,.046,.023,.041,.006)
   }
  }
  radar(a,d*2.49,2.176,-2.13,1.83,1.016,d>0)
  box(a,stripe,d*1.436,.005,.916,.041,.008,5.64)
  for(let j=0;j<8;j++)box(a,stripe,d*1.533,.006,j*.603-1.51,.141,.009,.054).rotation.y=-d*.68
  for(let k=0;k<2;k++){
   const b=group(a,d*2.718,0,1.071+k*1.13);b.rotation.y=-d*.29
   box(b,0x34453f,0,.374,0,.951,.735,.774,.045)
   for(let s of [-1,1])box(b,ink,.295*s,.367,0,.079,.777,.787,.018)
   scr(b,0,.407,.391,.335,.132,'US   06','#b9af81','#283330')
  }
 }
 box(a,concrete,0,2.953,-2.335,2.42,.816,.37)
 box(a,steel,0,2.557,-2.05,2.42,.186,.27)
 scr(a,0,2.811,-2.118,1.652,.212,'BUNKER   07','#2a4145','#f0cf73')
 const door=[-1,1].map(d=>{
  const part=group(room,d*.51,0,-2.099)
  box(part,steel,0,1.226,0,1.026,2.446,.144,.023)
  for(let j=0;j<3;j++){
   box(part,alloy,0,.422+.763*j,.082,.887,.678,.084,.031)
   box(part,steel,0,.422+.763*j,.125,.793,.561,.023)
   for(let k of [-1,1])for(let s of [-1,1])disc(part,ink,k*.398,.422+.763*j+.284*s,.132,.018)
  }
  box(part,stripe,-d*.424,1.17,.139,.061,2.19,.019)
  return part
 })
 box(a,ink,0,1.4,-4.035,2.51,3.15,.2)
 for(let d of [-1,1]){
  box(a,blue,d*.749,1.427,-3.781,.047,2.78,.087)
  box(a,concrete,d*1.17,1.46,-3.141,.12,3.237,1.898)
 }
 const warning=group(room,0,2.556,-1.847)
 const flash=box(warning,hot,0,0,0,.523,.073,.065,.021)
 const glow=aura(warning,0xff3124,0,0,.076,2.4,1.42)
 const lights=[]
 for(const scene of [room,cast]){
  const warn=new T.PointLight(0xff4626,0,5.9,1.55);lights.push(warn);warn.position.set(0,2.22,-.947);scene.add(warn)
  const reflect=new T.PointLight(0x3cd7ce,.67,3.6,1.69);reflect.position.set(-.476,.79,1.312);scene.add(reflect)
 }
 batch(a)
 const carter=actor(cast,6),guards=[actor(cast,3),actor(cast,4)],troops=[imperial(cast),imperial(cast)]
 for(const g of guards){
  g.materials.arm.color.set(0x566343);g.materials.denim.color.set(0x414b38)
  const hat=group(g.head,0,.099,0)
  ball(hat,0x445330,0,.059,-.029,.296,.194,.271)
  ball(hat,0x2e3a2e,0,.011,.004,.312,.039,.291)
  box(g.body,0x393727,0,-.197,-.145,.294,.307,.13,.039)
  box(g.body,0x585632,0,-.159,-.223,.257,.085,.029,.011)
 }
 const shade=shadow(cast,0,.28,1.111,.724,.009,.77)
 return t=>{
  const siren=ease(48.69,49.41,t),power=siren*(.5+.5*C(12*t))
  for(const [j,s] of [room,cast].entries()){
   let k=s.getObjectByName('Sunlight')
   k.color.set(j?0xffd9b0:0x9edaff);k.intensity=j?2.11:1.31
   s.getObjectByName('Warm rim').color.set(0x74ddff)
   s.getObjectByName('Warm rim').intensity=j?1.83:.43
   s.children.find(o=>o.isHemisphereLight).intensity=j?.613:.544
   lights[j].intensity=power*6
  }
  glow.material.opacity=power;flash.material=siren>.05?hot:jade
  const order=Q(t,41.16,41.79,43.27,43.81),wave=Q(t,43.51,43.85,45.18,45.62),open=ease(48.89,49.46,t),scare=ease(49.54,49.884,t)
  const x=-.16-.616*scare
  carter(t,x,.23,scare>.38?'doubletake':order>.5?'angry':'focus',{pose:'rest',scale:1.08,heading:-.16+.46*order+scare*.64,turn:.13*S(t*3)+.741*scare,nod:-.059+.037*S(t*5)+.045*wave,speak:order*(.42+.38*S(t*16)),pitch:.11*order-.086*scare,
   hands:{L:{target:[.271+.149*order,.69+.476*order+.337*scare,.142+.166*order],rotation:[-1.68*order,.24,.04],kind:order>.3?'point':'grip'},R:{target:[-.29-.052*wave,.709+.558*wave+.364*scare,.096+.133*wave],rotation:[-2.71*wave,0,-.82*wave],kind:wave>.16?'open':'grip'}}})
  shade.position.x=x
  for(let j=0;j<2;j++){
   let d=j?1:-1
   guards[j](t,d*2.224,-.259,'worry',{pose:'rest',scale:.964,heading:pi-d*(.146+scare*1.435),turn:.186*S(t*2),pitch:.09,hands:{R:{target:[-.233,.85,.283]},L:{target:[.233,.878,.317]}}})
   door[j].position.x=d*(.514+1.122*open)
   troops[j].root.visible=t>48.86
   if(t>48.86)troops[j].pose(t,d*.446,-.001,-2.74+2.32*ease(49+j*.218,50.69+j*.43,t),{s:.877,walk:Q(t,49,49.21,50.39,50.93),anger:.95,phase:j,turn:-.317*d-.232,nod:.067, R:[.35,-.046,.343]})
  }
  if(t<43.49){
   const u=(t-40.27)/3.22
   view([1.242-1.413*u,1.169+.11*u,3.715-u*1.224],[-.127,1.012+.261*u,.23],35-u*2)
  }else if(t<45.89){
   const u=t-43.49
   view([-.893+u*.319,1.477,1.822-u*.089],[-.172,1.476,.304],33,.024*S(u*2))
  }else if(t<47.07){
   const u=t-45.89
   view([-.24+.087*u,1.073,.864-u*.044],[-.178,1.006,.367],32)
  }else if(t<49.08){
   const u=t-47.07
   view([.87-u*.89,1.83+.148*u,3.08+u*.264],[0,1.299,-.672],48+u*3)
  }else{
   const u=ease(49.08,51.15,t)
   view([.79-.54*u,1.422-.128*u,2.966-.695*u],[-.163,1.193,-.541],37+u*5,.01*S(32*t)*(1-u))
  }
 }
}
