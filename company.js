import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,place,weave,tube,V} from './production.js'
import {human,imperial} from './cast.js'
import {jet} from './orbit.js'
export function company(room,cast,lounge){
 const carter=human(cast,'carter'),driver=human(cast,'driver'),pres=human(cast,'chief')
 const troops=Array.from({length:12},(_,i)=>imperial(cast))
 const bunker=group(room,-8.22,0,1.24),stone=surface('cement',0x91a2a0,3,1),k=seed(64)
 box(bunker,stone,0,1.83,-1.54,7.55,3.66,.29)
 box(bunker,worn(0x415b65,'steel'),0,.057,0,7.59,.116,4.36)
 for(let d of [-1,1]){
  box(bunker,alloy,d*2.041,1.73,-1.35,.27,3.33,.3)
  for(let i=0;i<5;i++){let x=d*2.041
   box(bunker,gold,x,.436+i*.531,-1.174,.284,.12,.08).rotation.z=.297}
  for(let i=0;i<8;i++)box(bunker,ink,2.72*d,1.08+.11*i,-1.114,.821,.052,.112)
  for(let j=0;j<3;j++)box(bunker,0x465943,d*1.631,.39+j*.491,-.286,1.066,.473,.762,.054)
  bar(bunker,alloy,[d*3.42,2.91,-1.16],[0,2.91,-1.16],.078)
  box(bunker,sunny,1.46*d,2.78,-1.141,1.64,.044,.067)
 }
 box(bunker,ink,0,1.741,-1.247,3.52,1.408,.139,.058)
 sign(bunker,0,1.741,-1.17,3.46,1.32,(c,w,h)=>{
 c.fillStyle='#0c2e37';c.fillRect(0,0,w,h)
 c.fillStyle='#194851';for(let j=0;j<w;j+=31)for(let z=0;z<h;z+=31)c.fillRect(j,z,29,29)
 for(let j=0;j<20;j++){c.fillStyle=j%3?'#fd6a37':'#53f6bd';c.fillRect(k()*w,k()*h,13,12)}
 c.strokeStyle='#57e394';c.lineWidth=3;for(let j=0;j<3;j++){c.beginPath();c.arc(w*.53,h*.5,41+j*44,0,7);c.stroke()}})
 scr(bunker,0,2.579,-1.143,2.66,.241,'STRATEGIC   COMMAND    •    B7')
 const medal=scr(bunker,-1.022,1.854,.359,1.14,.245,'16  MEDALS','#392720','#ffe6ad')
 const found=scr(bunker,0,2.417,-.246,2.584,.359,'LOCATED    /   00·08','#a22b31','#fff8de')
 batch(bunker)
 const fighter=jet(cast)
 const order=group(cast);box(order,ink,0,0,0,.428,.561,.045,.02)
 for(let [i,n] of ['317','DOOR OPEN','HAND TO ME'].entries())scr(order,0,.161-.154*i,.024,.393,.103,n,'#ffedc5','#322338')
 const ringBell=ring(cast,sunny,-1.74,1.254,-1.111,.161,.012)
 const medalGift=group(cast)
 for(let d of [-1,1])bar(medalGift,d<0?0x314678:0xcb302e,[d*.112,.277,0],[0,0,0],.039)
 disc(medalGift,gold,0,0,0,.128);ring(medalGift,sunny,0,0,.022,.096,.009)
 const cargo=group(cast)
 scr(cargo,0,0,0,1.402,.251,'12   /   IMPERIAL','#103643','#fcdf92')
 const screen=group(cast)
 const glow=ball(screen,hot,0,0,0,.11)
 return t=>{
  const e=(a,b)=>ease(a,b,t),q=(a,b,c,d)=>Q(t,a,b,c,d)
  const raid=e(49.22,50.66),escape=e(148.51,151.3),blast=e(151.23,153.76),dive=e(183.09,185.39),bounce=e(185.45,186.59),shove=q(201.61,202.53,203.44,204.22)
  bunker.visible=t>38.86&&t<52.53||t>147&&t<154.35
  medal.visible=t>45.31&&t<47.2;found.visible=t>49.58&&t<51.32
  const delivery=e(62.29,64.23),read=q(57.83,58.58,62.4,63.08),chime=q(55.88,56.18,56.29,56.44)+q(56.43,56.64,56.78,56.99)
  if(on(driver.root,t,53.58,68.74)){
   driver(t,-2.39+.691*delivery,.28+.15*delivery,t<57?'smirk':t<63.41?'doubt':t<65.34?'talk':t<67.36?'shock':'grin',
   {scale:.469,run:.672*S(delivery*pi),nod:.31*read-.079,turn:-.24+.541*S(t*2.3),lean:-.08*chime,L:[-.4,1.89+.217*read,.43],R:[.55+.124*chime,1.99+.588*chime,.36],jump:.06*chime})
  }
  ringBell.visible=chime>.11;ringBell.scale.setScalar(.61+chime*.942)
  order.visible=read>.16;order.position.set(-2.746,1.047+.11*read,.719);order.rotation.y=.4
  const march=e(63.38,66.78),arms=q(77.53,78.54,80.61,81.04),legs=q(79.05,79.92,80.62,81.12),take=q(82.12,83.07,86.33,87.41)
  troops.forEach((a,i)=>{
   const d=i%2?1:-1,j=Math.floor(i/2)
   if(t>48.58&&t<51.82&&i<2||t>147.7&&t<153.36&&i<2){
    a.root.visible=true
    const asleep=t>140?1:0
    a.pose(t,-8.22+d*(2.86-raid*1.82+.08*asleep),.127,1.42,{s:1.03,yaw:-d*.632,walk:1-raid,turn:-.319*d,anger:1-asleep,rest:asleep,sit:asleep,drop:asleep,L:[-.421,.148-.39*asleep,.488],phase:i});return
   }
   if(!on(a.root,t,63.38+.077*i,i<4?87.66:82.67))return
   const m=e(63.38+.079*i,66.11+.085*i),g=j===0?arms:j===1?legs:0
   const lo=d*(1.816+j*.484)+.08*S(t*3+i)
   let x=lerp(-2.71,lo,m),z=lerp(-1.027,.249+.292*j,m),y=.03
   if(i===1)x-=q(67.01,67.83,77.61,77.89)*.353
   if(t>77.5&&i<4){
    x=lerp(x,-.615+.794*d,g);z=lerp(z,j===0?.459:1.014,g)
    x=lerp(x,d*1.679,take);z=lerp(z,lounge.p.position.z+(j===0?-.166:.597),take)
   }
   let strike=q(68.34,68.78,69.18,69.49)+q(70.56,71.31,72.01,72.63)
   let command=(i===1?strike:0)
   a.pose(t,x,y,z,{s:i===1?1.067:.947,yaw:-d*(.83+.31*g),phase:i,walk:1-m+.576*take,lean:.46*g+.211*take+.14*command,anger:.88,turn:.189*S(i+t*2),nod:.188+.167*command,talk:command*(.614+.346*S(24*t)),
   L:[-.287,-.233+.578*command-.094*g,.264+.371*g+.427*command+.242*take],R:[.289,-.23+.689*command-.081*g,.279+.312*g+.292*take]})
  })
  cargo.visible=t>65.44&&t<67.01;cargo.position.set(1.353,2.182,.143)
  fighter.visible=t>=148.38&&t<154.23;fighter.position.set(-6.485+blast*7,.88+blast*10,1.756+blast*4);fighter.rotation.z=.06+.91*blast
  if(t>39.59&&t<51.8||t>=147.7&&t<154.17){
   carter(t,-8.22+1.777*escape+blast*7,1.296+.495*escape+blast*4,escape?'smirk':raid>.34?'panic':t>44?'grin':'talk',{scale:.515,y:.121+.818*escape+blast*10,pitch:-.091,lean:.08*S(t*4),nod:.139*S(t*4.5),turn:.423*S(t*2.09),run:.81*S(escape*pi),jump:raid*.061*S(t*11),L:[-.62,1.934+.711*raid,.38],R:[.67,2.079+.307*S(6*t),.372]})
  }else if(t>=182.28&&t<209.52){
   const scream=q(191.38,192.31,193.67,194.1)
   carter(t,-3.71+3.94*dive-2.206*bounce,7.8-.305*dive-1.242*bounce,t<185.42?'rage':t<187?'shock':t<191.28?'doubt':t<194?'rage':'panic',
   {scale:.507,y:12.024,yaw:.444,run:1-dive+.431*shove,jump:.614*S(dive*pi)+.311*S(bounce*pi),turn:-.293+.199*S(t*3),lean:-.752*dive+.791*bounce-.19*shove,
   pitch:.32*shove,nod:-.204+.17*S(t*4),flush:scream,L:[-.533,2.04+.8*scream,.378],R:[.611,2.174+.665*scream,.547+.25*shove]})
  }else if(t>238.16&&t<248.66){
   let ask=q(241.63,242.44,246.02,247.1)
   carter(t,-1.99,.514,t<242?'doubt':t<246.67?'talk':'shock',{scale:.486,y:.031,turn:.461,nod:-.138+.091*S(t*6),lean:-.26*ask,R:[.683,1.861+.302*ask,.33]})
  }else carter.root.visible=false
  if(on(pres.root,t,237.41,248.99)){
   const u=e(237.46,239.03)
   pres(t,2.64-1.078*u,.408,t<240.61?'grin':'shock',{scale:.498,y:.023,turn:-.542,run:1-u,lean:.086*u,L:[-.866,2.08,.45],R:[.597,1.88,.259]})
   medalGift.visible=true;medalGift.position.set(2.137-u,.869,.723)
  }else medalGift.visible=false
  screen.visible=t>49.12&&t<51.46;screen.position.set(-8.22,2.28-.841*raid,1.683);glow.scale.setScalar(.038+.012*S(t*22))
 }
}
