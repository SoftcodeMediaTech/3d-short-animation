import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {sprout} from './sprout.js'
import {hosta,flowerBox} from './environment/garden.js'
import {fireEscape,utilityPole,routeMap} from './environment/district.js'
import {reach} from './passenger.js'
import {at} from './takeout.js'
const amber=lit(0xffc976),optic=lit(0xffefaf),glass=mat(0x2a4c6a,.183,.481),zinc=metal(0x637b82)
export function lights(room,cast,spots){
 for(const s of [room,cast])for(const [x,y,z,c,p,d] of spots){
  const l=new T.PointLight(c,p,d,1.67);l.position.set(x,y,z);s.add(l)
 }
}
export function sky(room,planet=false){
 const r=seed(614)
 const map=texture(2048,1024,(c,w,h)=>{
  const grad=c.createLinearGradient(0,0,0,h)
  for(const [v,col] of [[0,'#080e2f'],[.225,planet?'#352064':'#2161a1'],[.431,planet?'#df665b':'#ffbeb2'],[.5,'#fff0b9'],[1,'#56414f']])grad.addColorStop(v,col)
  c.fillStyle=grad;c.fillRect(0,0,w,h)
  for(let i=0;i<174;i++){
   const x=w*r(),y=h*(.239+.245*r())
   for(let k=0;k<12;k++){c.beginPath();c.ellipse(x+r()*116,y+9*r(),9+51*r(),2+6*r(),0,0,pi*2);c.fillStyle='#ffe2c30c';c.fill()}
  }
  if(planet)for(let i=0;i<3100;i++){c.fillStyle='#fff0d8a8';c.fillRect(r()*w,r()*h*.49,1.5,1.5)}
 })
 const dome=mesh(room,new T.SphereGeometry(152,56,32),new T.MeshBasicMaterial({map,fog:false,side:T.BackSide}),0,0,0)
 dome.scale.x=-1
}
export function homeworld(room,cast,v){
 sky(room,true)
 const a=group(room),r=seed(467),ruby=worn(0x772d44,'rock'),ochre=worn(0xf58f4d,'rock'),plum=worn(0x4c3c67,'rock')
 for(const m of [ruby,ochre,plum])m.name='MAT_mesa'
 const stone=(x,y,z,w,h,d,j,mat)=>{
  const g=new T.DodecahedronGeometry(1,j)
  const p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i)
    const m=.942+.063*S(X*5.9+2*Y)*C(Z*6)+.056*S(16*Y)
    p.setXYZ(i,X*m,Math.min(.734,Y+.053*C(X*11)),Z*m)
  }
  g.computeVertexNormals()
  const o=mesh(a,g,mat,x,y,z,w,h,d);o.rotation.y=r()*pi;return o
 }
 box(a,ruby,0,-.71,-4,64,1.19,41)
 for(let i=0;i<36;i++){
  const x=r()*44-22,z=-7-17*r(),h=.716+r()*5.8
  const width=.52+r()*1.91
  for(let k=0;k<6;k++)stone(x+k*.058,h*k/6-.06,z,width*(1.32-.083*k),h*.192,width,0,[plum,ruby,ruby,ochre,ruby,plum][k])
 }
 const moon=group(a,6.96,7.45,-15.7);moon.rotation.z=.47
 ball(moon,mat(0xffc18d,.54,.207,{emissive:0xc75434,emissiveIntensity:.88}),0,0,0,3.478)
 for(let k=0;k<13;k++)ring(moon,k%3?ochre:optic,0,0,0,4.22+.102*k,.042).rotation.x=1.277
 aura(room,0xff8953,-7,5.23,-10,12,12).material.opacity=.821
 ball(a,optic,-7,5.23,-10,1.608)
 for(let i=0;i<156;i++){
  const x=r()*18-9,z=r()*10-6
  if(Math.abs(z)<.84&&Math.abs(x)<2.5)continue
  if(i%3===0){
   for(let k=0;k<4;k++){
    const h=.115+r()*.507
    cyl(a,k%2?mat(0x43c5d6,.23,.41):blue,x+.11*k,h/2-.08,z,.016,h,.102,5).rotation.z=.371*k
   }
  }else stone(x,-.11,z,.035+.24*r(),.076+r()*.266,.211,0,ruby)
 }
 const guards=[]
 for(let j=0;j<3;j++)for(let k=-2;k<=2;k++){
  const x=k*1.906+(j%2)*.85,z=-j*2.236,h=.526+.126*C(k*3+j)
  stone(x,.013,z,.788,h,.668,1,plum)
  for(let m=0;m<10;m++)cyl(a,m%3?ruby:ochre,x+.45*C(m*.628),h*.544,z+.383*S(m*.628),.023,.412,.113,5)
  guards.push({a:sprout(cast),x,z,y:h*.734+.011})
 }
 batch(a);lights(room,cast,[[-2.6,2,1,0xff7137,7,6],[2,1.25,-1,0x38ecff,6,4]])
 v.rocks=guards
 return t=>guards.forEach(({a,x,y,z},j)=>a.pose(t,x,y,z,{s:j===2?1.09:.889,rest:1,phase:j*2.4,yaw:-.36+.32*S(j*5),tilt:.147*S(3*t+j),lean:.213+.131*C(3*t+j),nod:.183+.153*C(3*t+j)}))
}
function buildings(a,colour,night=false){
 const r=seed(894)
 for(let i=-5;i<=5;i++){
  const x=i*4.43,z=-11.26-r()*3.5,n=3+Math.floor(6*r())
  const m=surface(i%2?'brick':'cement',colour[(i+5)%colour.length],3,n)
  box(a,m,x,n*1.116,z,4.396,n*2.234,4.041)
  for(let j=0;j<n;j++){
   for(let k=-1;k<2;k++){
    const u=x+k*1.223,y=1.113+2.232*j
    box(a,night&&r()<.36?amber:glass,u,y,z+2.049,.873,1.332,.094)
    box(a,zinc,u,y,z+2.112,.048,1.315,.044)
    box(a,zinc,u,y+.121,z+2.113,.889,.061,.045)
    box(a,cream,u,y-.72,z+2.128,1.026,.124,.261)
   }
   box(a,zinc,x,.091+2.232*j,z+2.013,4.429,.111,.242)
  }
  box(a,ink,x,n*2.232,z,4.451,.317,4.231)
  box(a,alloy,x-.62,n*2.232+.434,z,1.383,.643,1.512)
  bar(a,zinc,[x,n*2.232,z],[x,n*2.232+1.781,z],.034)
 }
}
function paving(a){
 const m=surface('cement',0x95a8bb,1,1,.588)
 const grating=worn(0x3d5361,'steel',3,1);grating.name='MAT_drain'
 for(let d of [-1,1])for(let j=-3;j<=3;j++){
  box(a,grating,d*2.256,.004,1.181+j*.423,.181,.009,.408)
  for(let i=0;i<5;i++)box(a,ink,d*2.256,.011,1.023+j*.423+.079*i,.119,.008,.029)
 }
 for(let x=-11;x<=11;x++)for(let z=-4;z<=6;z++)
  box(a,m,x*1.24,-.084,z*1.056,1.235,.168,1.051,.014)
 for(let i=-17;i<=17;i++)box(a,cream,.779*i,-.131,-4.81,.774,.242,.204,.016)
 box(a,surface('road',0x727b83,6,2,.546),0,-.306,-8,53,.342,6.6)
 for(let i=-12;i<=12;i++)box(a,cream,i*1.9,-.129,-7.2,1.09,.009,.089)
}
function ben(a){
 const tower=group(a,-3.935,0,-7.861),sand=surface('cement',0xffc574,2,4),tile=metal(0x32666b)
 box(tower,sand,0,4.932,0,2.351,9.936,2.351)
 for(let j=0;j<4;j++){
  const p=group(tower);p.rotation.y=pi*j/2
  for(let i=-3;i<=3;i++){
   box(p,i%2?sand:brass,i*.308,4.54,1.19,.114,9.23,.102)
   for(let k=0;k<5;k++)box(p,glass,i*.308,1.59+k*1.49,1.209,.119,1.225,.059)
  }
  box(p,ink,0,10.55,1.071,2.436,2.576,.273)
  disc(p,optic,0,10.55,1.221,1.078)
  ring(p,gold,0,10.55,1.258,1.113,.054)
  for(let i=0;i<12;i++){
   const q=group(p,0,10.55,1.251);q.rotation.z=i*pi/6
   box(q,ink,0,.906,.005,.053,.188,.021)
  }
  bar(p,ink,[0,10.55,1.289],[-.43,10.878,1.289],.046)
  bar(p,ink,[0,10.55,1.294],[.73,10.71,1.294],.031)
 }
 for(let h of [2.28,4.01,6.28,9.137,9.329,11.826,12.08])box(tower,h>9?brass:sand,0,h,0,2.745,.147,2.745)
 cyl(tower,tile,0,13.141,0,.769,2.11,1.95,4).rotation.y=pi*.25
 for(let d of [-1,1])for(let e of [-1,1]){
  box(tower,sand,d*1.173,6.154,e*1.173,.214,12.514,.214)
  cyl(tower,brass,d*1.173,13.124,e*1.173,.028,1.882,.245,6)
 }
 cyl(tower,sand,0,14.496,0,.658,.91,.658,8)
 cyl(tower,tile,0,16.013,0,.012,2.441,.836,8)
 cyl(tower,sunny,0,17.375,0,.034,.661)
}
const brass=metal(0xca8a40)
function blaster(cast){
 const p=group(cast)
 box(p,alloy,0,0,0,.454,.151,.127,.033)
 box(p,dark,.083,.026,0,.426,.083,.138,.025)
 box(p,brass,-.258,-.057,0,.173,.136,.105,.038).rotation.z=.158
 box(p,ink,-.094,-.121,0,.091,.141,.096,.02).rotation.z=-.328
 for(let j=0;j<6;j++)bar(p,j%2?zinc:blue,[.204+j*.051,0,0],[.258+j*.051,0,0],.063)
 bar(p,dark,[.495,0,0],[.629,0,0],.079)
 for(let d of [-1,1])box(p,blue,.017,0,d*.071,.197,.037,.009)
 bar(p,brass,[-.096,.119,0],[.143,.119,0],.052)
 batch(p);return p
}
export function london(room,cast,v){
 sky(room)
 const a=group(room);buildings(a,[0xd5a670,0x956651,0xffce89]);paving(a);ben(a)
 // Keep the bridge, embankment and skyline continuous in the high wide.
 box(a,surface('cement',0x978c81,22,9,.617),0,-.273,1.133,122,.208,47)
 box(a,surface('road',0x737888,8,3),-26,-.12,2.5,23,.142,20)
 for(let k=-5;k<=7;k++){
  const x=-16.7+k*5.811,y=6.3+2.44*C(5.616*k)
  box(a,surface('brick',k%2?0xb89e92:0x887573,3,4),x,y,-23,5.77,y*2,6.4)
  for(let j=1;j<2*y;j+=1.37)box(a,glass,x,j,-19.75,5.29,.768,.161)
 }
 for(let i=-6;i<=1;i++){
  const x=-17.7+i*4.25
  box(a,0x255952,x,.353,-3.764,4.25,.71,.267)
  box(a,brass,x,.72,-3.76,4.25,.094,.347)
  if(x<-11){
   box(a,cream,x,-.06,2.1,.15,.072,12.4)
   box(a,cream,x,-.057,-4.84,4.26,.099,.281)
   cyl(a,0x217271,x,1.907,-3.721,.067,3.833,.086)
   ball(a,optic,x,3.853,-3.721,.194,.304,.194)
  }
 }
 for(let i=-12;i<=12;i++){
  const x=i*.802
  box(a,0x217271,x,.347,-3.761,.779,.672,.251)
  box(a,brass,x,.724,-3.76,.799,.093,.356)
  for(let k=-1;k<=1;k++)disc(a,gold,x+k*.219,.434,-3.623,.074)
  if(i%5===0){
   cyl(a,0x216863,x,1.911,-3.711,.049,3.81,.083)
   for(const d of [-1,0,1]){
    bar(a,brass,[x,3.172,-3.711],[x+d*.401,3.521,-3.711],.045)
    ball(a,optic,x+d*.401,3.706,-3.711,.175,.263,.175)
   }
  }
 }
 // A double-deck city bus behind the bridge railing.
 const bus=group(room,0,-.142,-5.986),red=mat(0xe02426,.318,.241)
 box(bus,red,0,1.916,0,7.481,3.06,1.964,.183)
 box(bus,dark,0,.476,0,7.32,.312,1.923,.091)
 for(let i=-3;i<=3;i++)for(let y of [1.487,2.794]){
  box(bus,glass,i*1.014,y,.991,.923,.84,.056,.032)
  box(bus,alloy,i*1.014,y+.262,1.021,.933,.024,.016)
  box(bus,i%3===0?amber:cream,i*1.014,y+.381,1.027,.787,.017,.018)
 }
 scr(bus,.55,2.135,1.029,4.649,.353,'LONDON    •    WESTMINSTER','#982621','#fffce4')
 for(const d of [-1,1]){
  disc(bus,ink,d*2.31,.525,.971,.514,.168);disc(bus,zinc,d*2.31,.525,1.064,.296,.081)
  box(bus,glass,d*3.745,1.51,0,.04,1.138,1.772)
  box(bus,glass,d*3.745,2.775,0,.04,.933,1.772)
  box(bus,optic,d*3.775,.756,.54,.073,.207,.351)
 }
 batch(bus)
 const phone=group(a,-2.645,0,-.682)
 box(phone,worn(0xe6332b,'steel'),0,1.166,0,1.184,2.396,1.132,.09)
 for(let j=-1;j<=1;j++)for(let k=0;k<6;k++)box(phone,glass,j*.29,.414+.269*k,.577,.24,.224,.037)
 box(phone,red,0,2.387,0,1.26,.196,1.205,.067)
 scr(phone,0,2.142,.583,.972,.196,'TELEPHONE','#ffefc1','#17273a')
 scr(a,-.32,1.04,-3.686,1.889,.37,'WESTMINSTER','#245e54','#ffefcf')
 const team=[]
 for(let i=-4;i<=4;i++)for(let j=0;j<3;j++){
   const x=i*1.222,z=-.833-j*1.021
   if(i===-2||i===0&&j<2)continue
   const q=sprout(cast)
   const lamp=disc(q.body,blue,0,.167,.185,.074)
   team.push({q,lamp,x,z})
 }
 const guard=sprout(cast),gun=blaster(cast),h1=group(gun,-.168,-.044,0),h2=group(gun,.21,0,0)
 const beacon=disc(guard.body,blue,0,.183,.17,.076)
 const hit=aura(guard.body,0x4ffcff,0,.157,.235,.88,.822)
 batch(a);lights(room,cast,[[-2,2,-.3,0xffa553,5.44,5],[1,2.14,1.7,0x6cd7ff,3.42,4]])
 Object.assign(v,{guard,gun,h1,h2,team})
 return t=>{
  bus.position.x=7.06-(t-24)*1.223
  const relax=ease(27.286,28.447,t),release=ease(29.793,29.972,t),fall=Math.min(.427,Math.max(0,t-29.946)),dt=Math.max(0,t-30.373)
  guard.pose(t,0,.004,.855,{s:1.096,lean:-.477*relax,tilt:.063*S(t*2.31)+.22*relax,nod:-.263*relax,rest:relax*.93,turn:-.265+.091*S(2*t),phase:.41})
  guard.mouth.scale.y*=1-.781*relax
  hit.material.opacity=.11+Q(t,26.008,26.772,27.168,28.104)*.733
  const bounce=.12*Math.abs(S(21*dt))*Math.exp(-7.3*dt)
  gun.position.set(-.034+.003*S(6*t)+fall*.262,.763+.024*S(5*t)*(1-release)-.095*relax-.525*(fall/.427)**2+bounce,1.193+1.273*fall)
  gun.rotation.set(.086+fall*2.72+dt*.473,.113+.51*fall,-.214-.429*fall+.468*ease(30.337,30.448,t)+.156*S(dt*18)*Math.exp(-dt*6))
  reach(guard,0,h1,1-release);reach(guard,1,h2,1-release)
  for(const [i,{q,lamp,x,z}] of team.entries()){
   const sync=Q(t,24.379+.134*i,25.027+.134*i,27.365+.031*i,28.222+.021*i)
   const rest=ease(26.214+.055*i,27.09+.051*i,t)
   lamp.scale.x=lamp.scale.z=.064+.039*sync
   q.pose(t,x,.006,z,{s:.904,rest:.94*rest,yaw:-x*.073,phase:i*.823,nod:.132*S(t*2.05+i)-.176*rest,lean:-.613*rest,turn:.12*C(t*2.11+i),wave:sync*.492,tilt:.159*S(i+t*2.1)})
  }
 }
}

export function tokyo(room,cast,v){
 sky(room)
 const a=group(room),r=seed(872),teal=metal(0x217581),pink=lit(0xff6092)
 buildings(a,[0x6f849d,0xc09aab,0x686693],true);paving(a)
 for(let j=-4;j<=4;j++){
  const x=j*3.304+.817
  const light=[pink,blue,amber][(j+6)%3]
  box(a,alloy,x,3.517,-3.92,3.269,7.172,1.06)
  box(a,glass,x,1.356,-3.367,2.959,2.498,.079)
  for(let i=-2;i<=2;i++)box(a,ink,x+.573*i,1.367,-3.304,.059,2.58,.056)
  for(let k=0;k<6;k++)box(a,light,x+.447*k-1.067,4.932,-3.298,.313,1.784,.054)
  const title=['RAMEN','TOKYO','SUSHI','UDON'][(j+4)%4]
  scr(a,x,3.37,-3.332,3.07,.619,title,j%2?'#23568a':'#ad2a40','#ffe3ae')
  box(a,teal,x,2.867,-3.237,3.21,.133,.898).rotation.x=.218
  for(let k=0;k<5;k++){
   const u=x-1.107+k*.538
   cyl(a,light,u,2.422,-2.87,.127,.351,.147,14)
   for(let d of [-1,1])cyl(a,ink,u,2.422+.159*d,-2.87,.112,.048)
  }
 }
 for(let d of [-1,1]){
  utilityPole(a,d*3.251,.019)
  const pot=group(room,d*2.379,0,-.089);pot.scale.setScalar(1.287);hosta(pot,161+d,d)
  for(let k=0;k<4;k++)bar(a,ink,[-5,4.21+k*.32,-1.66],[5,3.827+k*.319,-1.37],.017)
 }
 const signPost=group(a,-1.682,0,.461)
 cyl(signPost,ink,0,1.022,0,.047,2.028)
 disc(signPost,lit(0xef4253),0,1.972,0,.342)
 disc(signPost,optic,0,1.973,.036,.262)
 box(signPost,dark,0,1.976,.065,.459,.112,.048,.022)
 for(let d of [-1,1])disc(signPost,ink,d*.139,1.904,.094,.043)
 const bench=group(a,0,0,.047)
 const wood=surface('timber',0xc37742,2,.8)
 for(let i=-2;i<=2;i++){
  box(bench,wood,0,.48,i*.113,2.218,.063,.106,.021)
  box(bench,wood,0,.874+.133*i,-.246,2.246,.122,.059,.018)
 }
 for(const d of [-1,1]){
  const x=1.34*d
  box(bench,teal,d*.804,.216,0,.132,.426,.478,.034)
  box(bench,teal,x,1.226,-.54,.122,2.497,.13,.024)
  box(bench,zinc,x,2.319,-.077,.099,.138,1.221)
  bar(bench,zinc,[x,1.689,-.54],[x,2.271,.301],.032)
  for(let k=0;k<4;k++)cyl(bench,gold,.821*d,.521,.109*k-.19,.015,.017,.015,6)
 }
 box(bench,mat(0x58e9ff,.196,.19,{transparent:true,opacity:.17,depthWrite:false}),0,1.267,-.618,2.878,2.223,.064)
 box(bench,teal,0,2.498,-.155,3.095,.176,1.611,.065)
 box(bench,optic,0,2.394,.212,2.232,.058,.172)
 scr(bench,0,2.266,.627,2.934,.412,'TOKYO    •    SHIBUYA','#085e70','#fff5de')
 scr(bench,1.163,1.756,-.468,.56,.221,'BUS  08','#bf304c','#fff1cc')
 const agents=[sprout(cast),sprout(cast),sprout(cast)]
 const rain=new T.BufferGeometry(),arr=[]
 for(let k=0;k<680;k++){
  const x=r()*11-5.5,y=r()*8,z=r()*5.6-2.891
  if(Math.abs(x)<1.688&&z>-.771&&z<1.3)continue
  arr.push(x,y,z,x+.009,y-.076,z)
 }
 rain.setAttribute('position',new T.Float32BufferAttribute(arr,3))
 const drops=new T.LineSegments(rain,new T.LineBasicMaterial({color:0x8ccfff,transparent:true,opacity:.341,depthWrite:false}));room.add(drops)
 batch(a);lights(room,cast,[[2,2.562,-1.117,0xff3879,9,6],[-1,2.33,.42,0x5fcaff,3,4]])
 v.bench=agents
 return t=>{
  drops.position.y=-((t*4.49)%2.92)
  agents.forEach((q,i)=>{
   const d=i-1,arrive=ease(31.07+.283*i,32.581+.298*i,t),sit=ease(32.189+i*.421,32.774+.419*i,t)
   const push=Q(t,33.366,33.659,33.752,34.264)
   q.pose(t,d*(2.127-1.289*arrive-.045*push),.003+.456*sit,1.044-.833*arrive+.026*i,{
    s:.884,sit,walk:.762*(1-arrive),rest:.87*ease(33.079+.387*i,33.667+.414*i,t),
    phase:i*1.869,yaw:-d*1.197*(1-arrive),lean:.51*arrive-.78*sit,nod:.089*C(t*4+i),
    tilt:-d*(.071*sit+.114*push)+.044*S(4*t+i),turn:.26*d*push,wave:push*.482})
   q.root.children.find(o=>o.material?.transparent).visible=sit<.4
  })
 }
}
function bed(a,x,z,style){
 const sheet=weave([0xfde9bf,0xfff0d3,0xbadcde][style%3]),base=weave(0x374264),edge=weave(0xc39362)
 const p=group(a,x,0,z)
 for(let d of [-1,1])for(let q of [-1,1])cyl(p,brass,d*1.061,.16,q*.753,.081,.287,.057)
 box(p,base,0,.272,0,2.441,.316,1.863,.089)
 box(p,base,0,.912,-.867,2.437,1.374,.184,.091)
 for(let j=-3;j<=3;j++){
  box(p,base,j*.333,.968,-.748,.311,1.156,.147,.069)
  for(let k=0;k<2;k++)disc(p,brass,j*.333,.846+k*.439,-.669,.029)
 }
 const soft=group(p,0,.563,0)
 box(soft,sheet,0,0,0,2.372,.349,1.778,.159)
 for(let y of [-.111,.111])box(soft,edge,0,y,.879,2.146,.014,.028,.007)
 for(let i=-4;i<=4;i++)for(let j=-3;j<=3;j++)
   cyl(soft,edge,i*.236,.174,j*.215,.019,.006,.019,8)
 for(let d of [-1,1])box(soft,sheet,d*.527,.298,-.482,.961,.264,.476,.129).rotation.z=.071*d
 box(soft,weave([0xe87b40,0x258a92,0xc94634][style%3]),0,.171,.599,2.398,.102,.416,.048)
 scr(p,.52,.281,.945,.778,.287,'$ 499','#e7703a','#fffcef')
 shadow(p,0,.21,3.62,2.561,.009,.73)
 return soft
}
export function emporium(room,cast,v){
 sky(room);const a=group(room),wood=surface('timber',0xb06a43,3,4,.452),trim=metal(0x34696a),wall=surface('brick',0xde8a62,6,3)
 for(let x=-7;x<=7;x++)for(let z=-4;z<3;z++){
   box(a,wood,x*1.389,-.057,z*2.463-1.197,1.386,.114,2.457)
 }
 for(let i=-2;i<=2;i++){
  const x=i*3.928
  box(a,wall,x,5.681,4.188,3.921,4.938,.691)
  for(let j of [-1,1]){
   box(a,glass,x+.874*j,5.462,4.554,1.235,2.381,.124)
   for(let k of [-1,0,1])box(a,cream,x+.874*j,5.437+k*1.187,4.627,1.374,.109,.196)
   box(a,ink,x+.874*j,5.452,4.661,.05,2.367,.066)
   if(i)box(a,mat(0x79bfce,.188,.372,{transparent:true,opacity:.199,depthWrite:false}),x+.891*j,1.568,4.18,1.832,3.21,.054)
  }
  box(a,trim,x+1.89,1.6,4.24,.238,3.201,.289)
  box(a,alloy,x,3.221,4.692,3.949,.217,1.27)
  for(let k=0;k<5;k++)box(a,optic,x-1.464+.722*k,3.098,5.154,.079,.05,.081)
 }
 for(let d of [-1,1]){
  box(a,wall,d*9.21,2,0,.327,4.201,11)
  box(a,trim,d*1.869,1.653,4.188,.211,3.332,.291)
  const f=group(a,d*2.731,0,4.922);f.scale.setScalar(1.52);hosta(f,d+882,d)
  fireEscape(a,d*6.321,4.559,4.698)
 }
 box(a,wall,0,2.79,-4.762,19.72,5.9,.355)
 box(a,trim,0,3.818,4.627,9.263,1.005,.153,.057)
 scr(a,0,3.827,4.713,8.964,.839,'NEW YORK    /    FURNITURE','#1b5555','#fff7ce')
 scr(a,0,2.32,-4.544,4.914,.746,'TRY A MATTRESS','#294a48','#ffcc79')
 box(a,cream,0,4.231,-.169,18.24,.276,8.821).castShadow=false
 for(let k=-3;k<=3;k++)for(let j=-1;j<=1;j++){
   const x=k*2.414,z=j*2.821
   bar(a,ink,[x,4.11,z],[x,3.429,z],.017)
   cyl(a,trim,x,3.408,z,.129,.304,.338,20);cyl(a,optic,x,3.247,z,.31,.027)
   aura(room,0xffc275,x,3.132,z,1.238,.774).material.opacity=.26
 }
 for(let j=0;j<7;j++){
  const x=(j-3)*2.705
  box(a,surface('cement',0xb5b2a6,2,1),x,-.08,8.54,2.692,.158,7.509)
  if(j!==3)bed(a,x,-2.998,Math.abs(j-3))
  if(Math.abs(j-3)>1)bed(a,x,1.749,Math.abs(j-3)+1)
  const shelf=group(a,x,0,-4.122)
  box(shelf,wood,0,1.01,0,2.491,1.862,.452)
  for(let k=0;k<3;k++){
   box(shelf,ink,0,.46+.553*k,.248,2.288,.419,.36)
   for(let l=0;l<3;l++)box(shelf,weave([0xf89468,0xffdca5,0x728f96][(k+l)%3]),-.749+l*.766,.479+.546*k,.443,.652,.295,.236,.09)
  }
 }
 for(let d of [-1,1])for(let k=0;k<3;k++){
  const p=group(a,d*(1.671+k*.763),0,-.252)
  box(p,wood,0,.402,0,.671,.804,.698,.048)
  cyl(p,brass,0,1.156,0,.044,.732)
  cyl(p,optic,0,1.545,0,.233,.44,.338,24)
  ring(p,brass,0,1.323,0,.336,.017).rotation.x=pi/2
  const pot=group(room,d*(2.582+k*1.78),0,-1.421);pot.scale.setScalar(1.166);hosta(pot,372+k,d)
 }
 const mattress=bed(room,0,-.178,0)
 const team=Array.from({length:18},(_,i)=>sprout(cast))
 const panes=[-1,1].map(d=>{
  const q=group(room)
  box(q,mat(0x8acbe5,.161,.371,{transparent:true,opacity:.132,depthWrite:false}),0,1.541,0,1.821,3.082,.053)
  box(q,brass,-d*.872,1.538,0,.052,3.071,.065)
  box(q,trim,0,1.426,0,1.834,.05,.069)
  return q
 })
 batch(a)
 lights(room,cast,[[-1.94,2.902,.928,0xffaf65,8,6],[1.988,2.883,-.044,0xffebbb,7,6],[0,2.776,4.997,0x76bdff,4,4]])
 v.mat=mattress;v.shoppers=team
 return t=>{
  panes.forEach((p,i)=>p.position.set((i?1:-1)*(.904+1.774*ease(35.082,35.958,t)),0,4.299))
  const compress=Q(t,39.226,39.407,39.472,39.779)+.89*Q(t,39.923,40.074,40.187,40.392)+.62*ease(40.414,40.848,t)
  mattress.scale.y=1-.283*compress;mattress.position.y=.563-.051*compress
  team.forEach((q,i)=>{
   const lane=i%3-1,row=Math.floor(i/3),lead=row===0
   const launch=38.02+.072*lane
   const run=ease(34.883+.258*row,lead?launch+.128:38.68+.338*row,t)
   const entry=lane*(.863+.458*(1-run)),spread=ease(36.91+.197*row,38.62+.269*row,t)
   const side=lane||((row%2)?1:-1)
   const x=lead?entry-.097*spread*lane:lerp(entry,side*(lane?3.478:2.304),spread)
   // Clear the front rail before crossing its footprint. The three paths
   // have different launch times, then settle to the same mattress height.
   const flight=lead?Math.max(0,Math.min(1,(t-launch)/.729)):0
   const leap=ease(0,1,flight)
   const z=lerp(6.112+1.014*row,lead?1.321:1.308+(row-1)*.928,run)-1.054*leap
   const bounce=(a,b,h)=>{const u=(t-a)/(b-a);return u<0||u>=1?0:4*h*u*(1-u)}
   const hop=lead?bounce(launch+.729,39.398,.368)+bounce(39.452,40.104,.401)+bounce(40.153,40.656,.226):0
   const cushion=flight*(.816-.128*compress)+2.54*flight*(1-flight)
   const turn=lead?leap:spread*.38*side
   const rest=lead?ease(40.343,40.848,t):0
   q.pose(t,x,cushion+.004+.014*rest,z,{yaw:pi*(1-turn),s:.804,phase:i*1.63,walk:lead?.911*(1-ease(launch-.244,launch+.039,t)):.915*(1-run),rest,lean:.174-.567*rest,
    jump:hop/.804,sit:rest,wave:.764*leap*(1-rest),nod:.092*S(t*4+i),tilt:.078*C(i+t*4)})
   q.root.children.find(o=>o.material?.transparent).visible=flight<.178
  })
 }
}

