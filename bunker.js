import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {actor} from './people.js'
import {imperial} from './legion.js'
// Transparent sweep is rendered over the scope without regenerating its texture.
function liveScopes(room){
 const scope=group(room,-2.49-.074*1.83,2.176+.01*1.016,-2.075)
 const dial=sign(scope,0,0,.004,.873,.873,(c,W,H)=>{
  c.translate(.5*W,.5*H)
  for(let j=0;j<49;j++){
   c.fillStyle='rgba(64,255,188,'+(.012+j*.009)+')'
   c.beginPath();c.moveTo(0,0);c.arc(0,0,W*.498,(j-49)*.019,(j-47.95)*.019);c.fill()
  }
  c.fillStyle='#b5ffed';c.fillRect(0,-2,W*.492,4)
 },0,384)
 dial.material.depthWrite=false;dial.renderOrder=2
 const targets=[]
 for(const [x,y] of [[-.201,.117],[.14,.267],[.26,-.056],[-.066,-.148]]){
  const halo=aura(scope,0xff4726,x,y,.011,.21,.21)
  disc(scope,hot,x,y,.013,.016,.005)
  targets.push(halo)
 }
 const bars=[]
 for(let j=0;j<26;j++){
  const dot=box(room,j%4?blue:sunny,1.629+j*.069,2.45,-2.074,.046,.018,.008)
  bars.push(dot)
 }
 return t=>{
  dial.rotation.z=-2.67*t
  targets.forEach((o,i)=>o.material.opacity=.31+.61*Math.pow(.5+.5*S(6*t+i*2),2))
  bars.forEach((o,i)=>o.position.y=2.22+.178*S(i*6.76+t*3.8)+.094*C(t*4.6+i*1.71))
 }
}
function rackTrim(a,d){
 const frame=group(a,d*2.44,0,-1.374)
 for(let j=-1;j<=1;j++){
  const panel=group(frame,j*.643,.378,.436)
  box(panel,dark,0,0,0,.598,.573,.031,.016)
  box(panel,alloy,0,.187,.021,.52,.107,.026,.014)
  for(let k=0;k<9;k++)box(panel,ink,0,-.199+.034*k,.026,.467,.018,.022)
  for(let k=-2;k<=2;k++)disc(panel,k===2?hot:k?jade:sunny,k*.073,.186,.04,.014,.014)
  for(const side of [-1,1])bar(panel,alloy,[side*.261,.107,.063],[side*.261,-.172,.063],.012)
 }
 for(let i=0;i<4;i++){
  const k=d*(1.36+.045*i)
  const route=[V(k,3.06,-2.089),V(k,2.752,-2.076),V(k-.072*d,2.62,-2.072),
   V(k-.072*d,1.72,-2.072),V(k+d*.135,1.473,-1.965),V(k+d*.231,1.28,-1.534)]
  mesh(a,new T.TubeGeometry(new T.CatmullRomCurve3(route),24,.016,6,false),i===2?0xa8481b:dark,0,0,0)
 }
 for(const y of [1.86,2.21,2.48])box(a,alloy,d*1.355,y,-2.041,.217,.042,.039)
 box(a,dark,d*2.49,1.588,-2.084,1.88,.087,.109)
 box(a,blue,d*2.49,1.595,-2.025,1.673,.018,.023)
 for(let i=0;i<4;i++)box(a,ink,d*(1.755+.461*i),1.59,-2.008,.019,.067,.016)
 for(const side of [-1,1]){
  const x=d*2.49+side*.955
  for(let i=0;i<7;i++)disc(a,alloy,x,1.735+i*.147,-2.038,.017,.024)
 }
 // Caged work lights on the sloping vault.
 for(let i=0;i<4;i++){
  const light=group(a,d*3.604,2.667,-1.82+i*1.36)
  light.rotation.z=d*.769
  box(light,ink,0,0,0,.132,.98,.248,.025)
  box(light,sunny,0,0,.136,.086,.839,.036)
  for(let j=0;j<8;j++)box(light,dark,0,-.38+j*.109,.157,.144,.018,.029)
 }
}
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
   if(w<1){c.fillStyle='#6fefaf44';c.beginPath();c.moveTo(W*.426,H*.49);c.arc(W*.426,H*.49,W*.257,-1,-.5);c.fill()}
   for(let j=0;j<14;j++){c.fillStyle='#69a89d';c.fillRect(W*.767,H*(.14+j*.044),W*(.051+.134*r()),5)}
  }
  text(c,chart?'UPLINK    //    09':'SECTOR    07',.5*W,.916*H,.075*H,'#abf8da')
 },0,640)
 return g
}
export function build(room,cast,view){
 const a=group(room),steel=worn(0x334657,'steel',4,1), concrete=surface('cement',0xadb0aa,3,1.67,.92), stripe=0xdf8b2e,pipe=metal(0x5c6e6b),r=seed(712)
 const scopes=liveScopes(room)
 steel.metalness=.46;steel.roughness=.49;steel.name='MAT_brushedPlate'
 box(a,concrete,0,3.38,0,9.74,.2,10).castShadow=false
 for(let lane of [-1,1]){
  rackTrim(a,lane)
  for(let j=0;j<6;j++){
   const cover=group(a,lane*1.253,.0025,j*1.07-1.605)
   box(cover,dark,0,0,0,.154,.005,1.047)
   for(let k=0;k<17;k++)box(cover,alloy,0,.004,k*.059-.476,.146,.005,.019)
   for(const d of [-1,1])cyl(cover,alloy,d*.225,.002,.451,.016,.005,.016,6)
  }
  shadow(room,lane*2.44,-.948,2.96,1.23,.007,.79)
  shadow(cast,lane*2.224,-.25,1.131,.862,.009,.84)
 }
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
  // All hardware is attached to the sliding leaf, behind its guide rail.
  for(let j=0;j<3;j++){
   const y=.422+.763*j
   for(const s of [-1,1]){
    bar(part,pipe,[d*.33,y+s*.216,.149],[-d*.28,y,.149],.028)
    box(part,dark,d*.327,y+.202*s,.15,.096,.097,.029,.012)
    disc(part,alloy,d*.327,y+.202*s,.172,.029,.019)
   }
   box(part,ink,-.225*d,y,.151,.279,.118,.019,.011)
   box(part,alloy,-.252*d,y,.166,.191,.069,.019)
   for(let i=0;i<5;i++)box(part,stripe,d*(.04+.043*i),y,.146,.023,.089,.014).rotation.z=-d*.45
  }
  box(part,dark,d*.408,1.201,.151,.073,2.217,.048)
  for(let j=0;j<10;j++)disc(part,alloy,d*.408,.203+j*.223,.182,.018,.018)
  batch(part)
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
  for(let dir of [-1,1]){
   const led=new T.PointLight(dir>0?0x55cdff:0x50ffcf,2.35,3.07,1.63)
   led.position.set(dir*2.49,1.718,-1.18);scene.add(led)
  }
  const kicker=new T.PointLight(0xffc172,2.36,4.66,1.56)
  kicker.position.set(.376,2.714,-1.133);scene.add(kicker)
  const warn=new T.PointLight(0xff4626,0,5.9,1.55);lights.push(warn);warn.position.set(0,2.22,-.947);scene.add(warn)
  const reflect=new T.PointLight(0x3cd7ce,.67,3.6,1.69);reflect.position.set(-.476,.79,1.312);scene.add(reflect)
 }
 batch(a)
 const carter=actor(cast,6),guards=[actor(cast,3,{guard:true}),actor(cast,4,{guard:true})],troops=[imperial(cast),imperial(cast)]
 view.carter=carter;view.hatch=door[0]
 const alarm=group(room,0,2.16,-1.86)
 const scan=box(alarm,lit(0xff3724),0,0,0,1.941,.014,.022)
 const halo=aura(alarm,0xff3514,0,0,.03,2.31,.18)
 const shade=shadow(cast,0,.28,1.111,.724,.009,.77)
 return t=>{
  scopes(t)
  const siren=ease(48.69,49.41,t),power=siren*(.5+.5*C(12*t))
  for(const [j,s] of [room,cast].entries()){
   let k=s.getObjectByName('Sunlight')
   k.color.set(j?0xffd9b0:0x9edaff);k.intensity=j?2.26:1.83
   s.getObjectByName('Warm rim').color.set(0x74ddff)
   s.getObjectByName('Warm rim').intensity=j?1.83:.43
   s.children.find(o=>o.isHemisphereLight).intensity=j?.613:.544
   lights[j].intensity=power*6
  }
  glow.material.opacity=power;flash.material=siren>.05?hot:jade
  const order=Q(t,41.16,41.79,43.27,43.81),wave=Q(t,43.51,43.85,45.18,45.62),open=ease(48.89,49.46,t),scare=ease(49.54,49.884,t)
  alarm.visible=t>=47.27&&t<49.35
  alarm.position.y=2.28-2.07*ease(47.27,48.989,t)
  halo.material.opacity=.41+.18*C(t*15)
  const count=Q(t,41.57,41.77,41.91,42.36)+.87*Q(t,42.51,42.65,42.72,43.13)
  const glance=Q(t,40.33,40.83,41.21,41.9)-Q(t,43.35,43.6,44.34,44.97)
  const listen=Q(t,47.16,47.58,48.73,49.49)
  const recoil=Q(t,49.42,49.68,49.91,50.47)
  const x=-.16-.616*scare
  carter(t,x,.23,scare>.38?'doubletake':order>.5?'angry':'focus',{pose:'rest',scale:1.026,heading:-.16+.46*order+scare*1.19,tilt:.042*S(t*3.33)+.072*recoil,turn:.239*glance-.277*listen+.13*S(t*3)+.741*scare,nod:-.059+.068*count-.138*listen-.107*recoil+.043*S(t*5)+.045*wave,speak:.39*recoil+order*(.42+.38*S(t*16)),pitch:.11*order+.032*count-.086*scare-.054*recoil+.029*S(3.22*t),
   hands:{L:{target:[.298+.148*order+.021*S(4*t),.79+.557*order+.346*scare+.065*count+.144*recoil+.072*listen,.137+.216*order+.037*count+.035*C(t*4.1)],rotation:[2.67-1.17*order-1.28*scare,.21+.65*scare,-.66*order],kind:order>.3?'point':'grip'},R:{target:[-.3-.062*wave-.026*S(t*3.4),.811+.601*wave+.388*scare+.081*recoil+.041*wave*S(t*8),.096+.133*wave+.118*listen+.022*S(4.56*t)],rotation:[2.69-2.58*wave-1.31*scare,-.53*scare,.27*wave],kind:wave>.16?'open':'grip'}}})
  shade.position.x=x
  for(let j=0;j<2;j++){
   let d=j?1:-1
   const react=Q(t,48.79+.155*j,49.18+.19*j,49.76,50.4)
   const consoleBeat=Q(t,40.31+j*.39,40.82+j*.35,43.5+j,45.44+j)
   guards[j](t,d*2.224,-.259,'worry',{pose:'rest',scale:.964,heading:pi-d*(.146+scare*1.435),turn:.236*S(t*2+2*j)+.36*react*d,tilt:.048*C(3*t+j),nod:.051*S(t*3+j)-.205*react,pitch:.088+.046*S(4*t+j)-.13*react,hands:{R:{target:[-.233,.85+.054*S(5*t+j)+.254*react,.283+.064*consoleBeat]},L:{target:[.233,.878+.047*C(4*t+j)+.162*react,.317+.027*C(2*t+j)]}}})
   door[j].position.x=d*(.514+1.122*open)
   troops[j].root.visible=t>48.86
   if(t>48.86)troops[j].pose(t,d*.478,-.001,-2.74+2.32*ease(49+j*.218,50.69+j*.43,t),{s:.914,walk:Q(t,49,49.21,50.39,50.93),phase:j,turn:-.219*d-.113+.13*S(4.43*t+j),nod:-.097+.079*S(t*6.05+j),talk:.37+.31*S(9*t),mirrorWave:true,wave:j*.86*ease(50.02,50.76,t)})
  }
 }
}
