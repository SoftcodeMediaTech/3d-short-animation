import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,place} from './production.js'
import {imperial,human} from './cast.js'
export function saucer(p,x,y,z,s,hero=false){
 const a=group(p,x,y,z);a.scale.setScalar(s)
 ball(a,dark,0,0,0,1,.203,1)
 ball(a,alloy,0,.132,0,.55,.24,.55)
 for(let [r,b,c] of [[1,0,gold],[.99,-.02,blue],[.61,-.15,alloy],[.394,-.202,blue],[.22,-.243,hot]]){
  cyl(a,c,0,b,0,r,.031,r*.96,hero?80:24)
 }
 if(hero){
  for(let j=0;j<30;j++){const u=j*pi/15
   box(a,alloy,S(u)*.744,-.099,C(u)*.744,.102,.088,.37,.013).rotation.y=u
   ball(a,blue,S(u)*.84,-.146,C(u)*.84,.019)
  }
  aura(a,0x2acfff,0,-.184,0,.94,.21)
 }
 return a
}
function planet(p){
 let map=texture(1536,768,(c,w,h)=>{
 const r=seed(400)
 c.fillStyle='#114889';c.fillRect(0,0,w,h)
 const continents=[[[.045,.2],[.134,.115],[.29,.15],[.341,.223],[.231,.361],[.264,.477],[.17,.376],[.119,.23]],[[.232,.421],[.31,.428],[.381,.54],[.282,.888],[.244,.68],[.21,.56]],[[.412,.389],[.489,.312],[.585,.372],[.623,.524],[.548,.789],[.5,.674],[.464,.54],[.4,.475]],[[.427,.3],[.527,.185],[.751,.106],[.946,.199],[.774,.457],[.8,.561],[.681,.396],[.679,.55],[.562,.338]],[[.814,.635],[.908,.608],[.945,.746],[.797,.826]]]
 for(let v of continents){c.beginPath()
 for(let j=0;j<v.length;j++){let a=v[j],b=v[(j+1)%v.length];for(let i=0;i<35;i++)c.lineTo(w*(lerp(a[0],b[0],i/35)+r()*.017),h*(lerp(a[1],b[1],i/35)+r()*.027))}
 c.fillStyle='#41ac9d';c.fill();c.strokeStyle='#50d6df';c.lineWidth=4;c.stroke()}
 for(let j=0;j<9500;j++){let x=r()*w,y=r()*h;c.fillStyle='rgba(237,251,255,'+(r()**3*.59)+')';c.beginPath();c.ellipse(x,y,1+r()*29,1+r()*4,.3*S(y*.04)+.3*S(x*.03),0,7);c.fill()}
 })
 let a=mesh(p,new T.SphereGeometry(1,72,44),mat(0xffffff,.61,.05,{map,emissiveMap:map,emissive:0x6784af}),-.56,1.05,-12,8.4,8.4,8.4)
 let glow=mesh(p,new T.SphereGeometry(1,64,40),lit(0x68cfff),-.56,1.05,-12,8.51,8.51,8.51);glow.material.side=T.BackSide
 return a
}
export function jet(p){
 const a=group(p)
 ball(a,alloy,0,0,0,1.25,.198,.211);ball(a,ink,.451,.156,0,.467,.157,.14)
 for(let d of [-1,1]){
  box(a,alloy,-.237,0,d*.56,.5,.072,1.1,.035).rotation.y=-d*.59
  box(a,dark,-.845,.175,d*.184,.427,.462,.062).rotation.z=.34
  ball(a,sunny,-1.374,0,d*.12,.58,.082,.074)
  aura(a,0xff552c,-1.236,0,d*.12,1.359,.506)
 }
 return a
}
export function sky(room,cast){
 let p=group(room),r=seed(610),mother=saucer(p,0,8.9,1.3,7.75,true)
 const beam=mesh(p,new T.CylinderGeometry(1.3,2.96,7.33,36,1,true),mat(0x62edfa,.3,0,{transparent:true,opacity:.183,emissive:0x49ceee,depthWrite:false,side:T.DoubleSide}),0,3.38,6)
 const visitors=Array.from({length:21},(_,j)=>saucer(p,(r()-.5)*29,4+r()*4,-8+r()*13,.41+r()*.62))
 const jets=[jet(p),jet(p),jet(p)]
 const people=Array.from({length:8},(_,i)=>human(cast,'street',i))
 const guards=[imperial(cast),imperial(cast)]
 return t=>{
  p.visible=t<92||t>235&&t<254
  mother.visible=t<91.51;mother.rotation.y=t*.14;mother.position.set(1.32*S(.73*t),8.75+S(t)*.36+9.3*ease(89.51,91.4,t),1.85+3.96*ease(18.75,21.7,t))
  beam.visible=t<6.1||t>82.1&&t<92
  visitors.forEach((f,i)=>{f.visible=t<91;f.position.x=13*S(t*.36+2.37*i);f.rotation.z=.14*S(t+i)})
  jets.forEach((f,i)=>{f.visible=t>27&&t<30.51;f.position.set((t-28.36-.29*i)*12,3.63+.48*i,2.52-.811*i);f.rotation.z=-.099;f.rotation.x=.27})
  const kneel=ease(3.38,4.79,t)
  people.forEach((a,i)=>{
   if(on(a.root,t,0,6.58)||on(a.root,t,21.5,24.2)){
    const s=t>20?0:ease(3.23+.084*i,4.31+.086*i,t)
    a(t,((i%4)-1.5)*1.01,9.23-Math.floor(i/4)*1.22,i%3===0?'cry':'panic',{y:-.111,scale:.488,nod:-.14+.23*s,pitch:s*.31,turn:.296*S(t*4+i),jump:-s*.91,lean:.078*S(6*t+i),L:[-.64,2.41+.47*S(7*t+i),.3],R:[.57,2.69+.33*C(6*t+i),.32]})
   }})
  guards.forEach((a,i)=>{if(on(a.root,t,0,6.1)||on(a.root,t,21.42,24))a.pose(t,(i?1:-1)*2.4,-.11,9.01,{yaw:i?-.73:.73,anger:1,L:[-.48,.32,.46],s:1.04,turn:.33*S(t+i)})})
 }
}
export function orbital(room,cast){
 const p=group(room,0,12,6),q=group(p),r=seed(324),panel=group(p),steel=worn(0x354865,'steel',3,3),light=lit(0x68efff),navy=0x112441
 const cosmos=group(p)
 const backdrop=box(cosmos,lit(0x060d24),0,0,-23,195,92,.2)
 for(let j=0;j<870;j++)ball(cosmos,j%3?litStar:blue,r()*77-31,r()*32-12,-22+r()*6,.013+r()**3*.073, .02,.02,true)
 const earth=planet(cosmos),fleet=Array.from({length:20},(_,j)=>saucer(cosmos,(r()-.5)*23,2+r()*5,-3-r()*4,.24+r()*.62))
 
 for(let i=-8;i<=17;i++){
  box(q,steel,i*1.38,-.097,0,1.369,.193,9.32,.013)
  box(q,alloy,i*1.38,.006,-2.53,1.37,.012,1.162)
  box(q,light,i*1.38,.013,-2.14,.89,.018,.036)
  box(q,navy,i*1.38,.437,-3.35,1.38,.88,.35)
  box(q,light,i*1.38,.831,-3.15,1.22,.039,.05)
  box(q,alloy,i*1.38,4.57,-3.27,1.38,.49,.6)
  if(i%3===1||i===-2){const b=group(q,i*1.38,0,-3.18)
   box(b,dark,0,2.54,0,.318,5.6,.41);box(b,alloy,.015,2.4,.211,.138,4.83,.052)
   bar(b,gold,[0,2.91,.22],[.79,4.55,.22],.088);bar(b,gold,[0,2.91,.22],[-.79,4.55,.22],.088)
   box(b,light,.095,2.15,.24,.037,2.79,.042)}
 }
 for(let j=0;j<5;j++)ring(q,j%2?alloy:gold,0,.012,-.083,2.72+.075*j,.013).rotation.x=pi/2
 for(const d of [-1,1]){
  const o=group(q,3.79*d,.62,-1.68);o.rotation.y=-d*.44
  box(o,navy,0,0,0,1.87,1.23,.91,.106)
  for(let j=0;j<11;j++)box(o,j%4?light:sunny,-.73+j*.142,.36,.461,.066,.065+r()*.31,.024)
  for(let j=0;j<5;j++)box(o,gold,0,-.37+j*.081,.47,1.42,.023,.024)
  box(o,dark,0,.68,0,1.93,.13,1.031,.055)
  for(let j=0;j<6;j++)disc(o,j%2?sunny:hot,j*.197-.519,.67,.535,.034)
 }
 const readout=group(panel,-2.95,2.33,-1.081);readout.rotation.y=.24
 box(readout,dark,0,0,0,2.65,1.676,.139,.058)
 for(let d of [-1,1])box(readout,light,d*1.23,0,.086,.041,1.42,.026)
 const portrait=group(readout,0,0,.11)
 scr(portrait,0,.611,.034,2.29,.179,'TARGET   /   EARTH     01','#a72b30','#ffebcd')
 const feed=group(readout,0,0,.14)
 scr(feed,0,.583,0,2.29,.178,'LIVE    •    PLANET   418','#0b5557','#84ffff')
 const warning=group(p,-.603,2.842,-1.05)
 const ticker=scr(warning,0,0,0,3.11,.412,'FLEET   •   ARMED','#971d2b','#fff4e3')
 const timeBoard=group(warning,0,-.504,0)
 const times=['60','30','15','05','04','03','02','01'].map(n=>scr(timeBoard,0,0,0,1.17,.561,'00·'+n,'#47152b','#ffbd62'))
 const cancelled=scr(p,-.877,2.791,-.907,2.479,.45,'ATTACK  CANCELLED','#0c513b','#82ffbb')
 const counter=['12 FT','417  WORLDS','600 YRS  AWAKE','1,000,000   LINKED'].map(n=>scr(p,-1.27,2.19,-.941,1.82,.352,n,'#122d49','#ffd37a'))
 const signal=group(p),soldiers=Array.from({length:8},()=>imperial(cast))
 for(let d of [-1,1])for(let i=0;i<5;i++)ball(signal,light,d*(1.11+.22*i),1.137+.081*i,.161,.032)
 // Three observation bays, each with a real, animated street miniature.
 const gallery=group(p)
 for(let [cx,n] of [[5.4,'LONDON'],[10.1,'TOKYO'],[14.8,'NEW YORK']]){
  box(gallery,surface('cement',0x847e89,3,2),cx,.032,-.334,4.64,.055,3.65)
  box(gallery,navy,cx,1.56,-2.235,4.64,3.29,.16)
  for(let j=0;j<14;j++){let h=.87+r()*1.62
   box(gallery,0x395275,cx-2.21+.34*j,h/2,-2.032,.31,h,.287)
   for(let k=0;k<h*4;k++)box(gallery,j%3?sunny:blue,cx-2.21+.34*j,.141+k*.223,-1.88,.126,.064,.03)}
  scr(gallery,cx,2.72,-.494,2.42,.266,n)
 }
 const tower=group(gallery,4.16,0,-.92)
 box(tower,0x985938,0,1.18,0,.685,2.4,.62)
 for(let j=-2;j<=2;j++)box(tower,gold,j*.131,1.106,.329,.03,2.26,.04)
 for(const j of [.73,1.38,2.25])box(tower,cream,0,j,0,.752,.08,.73)
 disc(tower,cream,0,1.86,.378,.27);ring(tower,gold,0,1.86,.427,.27,.026)
 bar(tower,ink,[0,1.86,.435],[.16,1.94,.435],.018);bar(tower,ink,[0,1.86,.435],[0,2.067,.435],.021)
 cyl(tower,0x315453,0,2.666,0,.024,.692,.496,4)
 place(gallery,'bus-stop',{at:[10.1,.071,-.53]})
 box(gallery,0xaa4139,14.8,2.018,-1.381,4.36,.55,.32)
 scr(gallery,14.8,2.024,-1.201,3.866,.379,'MATTRESS   OUTLET','#a13229','#ffffd9')
 for(let i=0;i<3;i++){
  const x=13.568+1.24*i
  box(gallery,0x36415a,x,.194,.016,1.2,.282,2.21,.074)
  box(gallery,weaveBed,x,.431,.016,1.176,.232,2.168,.094)
  box(gallery,cream,x,.61,-.696,.913,.123,.476,.053)
 }
 const rifle=group(p);box(rifle,ink,.071,0,0,1.01,.121,.133,.034);box(rifle,gold,.11,-.094,0,.106,.174,.074);cyl(rifle,alloy,-.511,0,0,.042,.54).rotation.z=pi/2
 const stones=group(p,5.3,0,0)
 for(let i=0;i<50;i++)ball(stones,wornStone,(r()-.5)*4,r()*.123,r()*2-1,.19+r()*.254,.125+r()*.17,.27,true)
 batch(gallery);batch(q)
 return {portrait,feed,light,animate(t){
  p.visible=(t>88.94&&t<238.2)||t>252.7
  if(!p.visible){soldiers.forEach(a=>a.root.visible=false);return}
  earth.rotation.y=-1.51+.026*t
  fleet.forEach((o,i)=>{o.position.x=10.6*S(i*2.6+t*.118);o.rotation.z=.21*C(t+i)})
  panel.visible=t>=165&&t<174.91||t>253
  portrait.visible=t<200;feed.visible=t>250
  warning.visible=t>165.22&&t<221.3
  counter.forEach((o,j)=>o.visible=t>=[92,94.37,97,101.66][j]&&t<[93.36,97,101.66,105.39][j])
  cancelled.visible=t>=221.31&&t<225.49
  times.forEach((o,i)=>o.visible=t>=[173.67,197.3,204.73,215.98,217.07,218.15,219.26,220.23][i]&&t<[197.3,204.73,215.98,217.07,218.15,219.26,220.23,221.31][i])
  light.color.set(t>=165.22&&t<221.31?0xff4735:t>=221.31&&t<236?0x64ff8c:0x68efff)
  gallery.visible=t>135.45&&t<153
  on(stones,t,121,124.97)
  on(signal,t,101.43,111.6);signal.position.y=.104*S(5*t)
  const fall=ease(137.37,138.02,t)
  rifle.visible=t>135.64&&t<139;rifle.position.set(5.93,1.07-.911*fall+.11*Q(t,138,138.12,138.12,138.26),.44);rifle.rotation.z=.424*(1-fall)+2.99*fall
  soldiers.forEach((a,i)=>{
   let d=i%2?-1:1,phase=i*.785,b=1.9+.537*Math.floor(i/2),x=b*d,y=0,z=-.617-.21*i,s=.935
   let o={turn:-d*.27,yaw:-d*.39,phase}
   if(t>121.05&&t<125.22){
    x=4.26+i*1.08;y=.27;z=-.134;s=.946;o={rest:1,lean:.14,nod:.28,phase}
   }else if(t>135.59&&t<152){
    y=.069;s=.977
    if(i===0){x=5.85;z=.09;o={turn:.15,rest:fall,drop:fall,nod:.39*fall,L:[-.36,-.067-.32*fall,.36],R:[.36,.14-.52*fall,.36]}}
    else if(i<4){let u=ease(139.61+i*.161,140.81+i*.173,t);x=10.1+(i-2)*(1.483-u*.642);z=.59-u*.824;y+=.119*u;o={sit:u,drop:u,tilt:.12*(i-2),walk:1-u,rest:u*.74}}
    else{let u=ease(144.1+.26*(i-4),145.62+.178*(i-4),t);x=13.55+(i-4)*1.24;z=-1.23+u*1.39;y+=.51*u+.38*S(pi*u);s=.84;o={walk:1-u,rest:u,lean:-.994*u,nod:.382*u,sit:u*.82,phase}}
   }else{
    const cold=Q(t,105.5,106,106.86,107.4),hop=Q(t,108.39,108.8,111.25,111.6)
    const relax=Q(t,131.6+i*.21,132.86+i*.21,135.3,135.61)
    o.tilt=.11*cold*S(47*t)+hop*.172;o.jump=hop*.274*Math.abs(S(t*8));o.lift=hop*.611;o.drop=relax;o.rest=relax;o.sit=relax
    if(t>=213.61&&t<216){o.turn=d*.09;o.L=[-.39,.31,.31];o.R=[.39,.31,.31];o.nod=.21}
   }
   a.root.visible=(t<115||t>121&&t<125.2&&i<3||t>=131&&t<150&&i<7||t>171&&t<229)
   if(a.root.visible)a.pose(t,x,12+y,6+z,{...o,s})
  })
 }}
}
const litStar=lit(0xcadeff),weaveBed=worn(0xffead1,'rock'),wornStone=worn(0x6f5576)
