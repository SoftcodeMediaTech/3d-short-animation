import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {bridgeFittings} from './bridge.js'
import {sprout} from './sprout.js'
import {passenger} from './passenger.js'
import {saucer} from './ships.js'
import {sweep} from './sculpt.js'
const bronze=metal(0xa26831),glass=mat(0x183959,.37,.49),aqua=lit(0x65dcf0),red=lit(0xff5642),ivory=0xffdd94

function chamber(room){
 const root=group(room),r=seed(24671),slab=worn(0x495572,'steel',3,2)
 slab.metalness=.38;slab.roughness=.431;slab.name='MAT_titanium'
 for(let i=-6;i<=6;i++)for(let j=-3;j<6;j++){
  const x=i*1.61,z=j*1.773
  box(root,slab,x,-.09,z,1.603,.18,1.763,.02)
  for(const d of [-1,1])box(root,bronze,x+d*.717,.001,z-.788,.134,.003,.038)
 }
 for(let d of [-1,1]){
  const x=d*7.232
  box(root,glass,x,2.97,.7,.17,8.42,13)
  for(let i=0;i<11;i++){
   const z=i*1.261-5.38
   const pillar=group(root,x,0,z)
   box(pillar,dark,0,2.847,0,.468,5.9,.51,.078)
   box(pillar,alloy,-d*.32,2.725,0,.237,5.46,.335)
   box(pillar,aqua,-d*.449,2.738,0,.043,4.797,.137)
   for(let k=0;k<6;k++)box(pillar,bronze,-d*.288,.385+.891*k,0,.521,.082,.544)
   const beam=group(root,x-d*1.38,5.766,z)
   beam.rotation.z=d*.919
   box(beam,slab,0,0,0,.556,4.106,.478)
   box(beam,gold,0,0,.245,.132,4.152,.018)
   const way=group(root,d*3.252,0,z)
   box(way,glass,0,.071,0,.277,.144,1.224,.051)
   box(way,aqua,0,.149,0,.07,.017,1.084)
  }
  for(let k=0;k<2;k++)box(root,bronze,d*(2.986-.163*k),.003,.215,.049,.006,10.813)
  for(let i=0;i<4;i++){
   const console=group(root,5.716*d,0,-3.612+2.56*i);console.rotation.y=-d*1.11
   box(console,dark,0,.485,0,2.245,1.005,.843,.125)
   const desk=group(console,0,.996,.019);desk.rotation.x=-.344
   box(desk,alloy,0,0,0,2.279,.144,.956,.057)
   for(let k=0;k<12;k++)for(let n=0;n<3;n++)box(desk,[aqua,glass,glass,alloy,sunny,red][Math.floor(r()*6)],-.908+k*.164,.084,n*.162-.217,.115,.037,.088)
  }
 }
 // The bridge is backed by a panoramic window. The hull extends past the lens.
 box(root,dark,0,7.129,1.37,18,.422,16)
 box(root,glass,0,.614,-5.234,15,1.326,.49)
 for(let j=-3;j<=3;j++){
  const x=j*2.284
  box(root,dark,x,4.13,-5.87,.201,6.22,.358).rotation.x=-.257
  box(root,bronze,x,4.13,-5.68,.114,6.22,.067).rotation.x=-.257
 }
 for(const y of [1.211,1.344,6.322])box(root,y<1.3?bronze:aqua,0,y,-4.974,14.61,.043,.04)
 for(let i=0;i<3;i++){
  const R=1.81-i*.107
  cyl(root,i===1?bronze:glass,0,.044+i*.101,0,R,.092,R,64)
  ring(root,i===2?aqua:gold,0,.081+.101*i,0,R,.022).rotation.x=pi/2
 }
 for(let i=0;i<36;i++){
  const arm=group(root);arm.rotation.y=i*pi/18
  box(arm,i%3?gold:aqua,0,.296,1.406,.021,.009,i%3?.105:.209)
 }
 // A gold segmented orrery echoes the commander's antennae.
 for(const d of [-1,1]){
  box(root,slab,d*1.917,1.6,-1.919,.26,3.18,.378,.051)
  box(root,gold,d*1.917,1.64,-1.677,.089,3.07,.126)
  for(let k=0;k<6;k++)box(root,bronze,d*1.917,.422+.495*k,-1.872,.426,.112,.531)
 }
 for(const R of [1.809,1.929,2.016])ring(root,R<1.89?gold:bronze,0,2.924,-1.953,R,.044)
 for(let i=-10;i<=10;i++){
  const a=i*pi/17
  box(root,i%3?bronze:sunny,2.143*S(a),2.924+2.143*C(a),-1.941,.134,i%3?.26:.641,.12).rotation.z=-a
 }
 const night=group(room)
 const space=texture(1536,1024,(c,w,h)=>{
  const gradient=c.createLinearGradient(0,0,w,h)
  gradient.addColorStop(0,'#081334');gradient.addColorStop(.37,'#482c5c');gradient.addColorStop(.64,'#103967');gradient.addColorStop(1,'#060e29')
  c.fillStyle=gradient;c.fillRect(0,0,w,h)
  for(let i=0;i<3200;i++){const k=r()**5*2.04+.56;c.fillStyle=r()>.62?'#ffe0bb':'#acf1ff';c.fillRect(r()*w,r()*h,k,k)}
 })
 mesh(night,new T.PlaneGeometry(58,36),new T.MeshBasicMaterial({map:space,fog:false}),0,3.14,-15)
 const globe=group(night,-5.881,2.146,-9.544);globe.rotation.z=-.353
 const clouds=texture(1024,512,(c,w,h)=>{
  const r=seed(7063)
  for(let i=0;i<h;i++){
   const x=i/h,f=.44+.17*S(i*.062)+.066*S(i*.596)+.091*r()
   c.fillStyle='rgb('+[32+59*f,99+147*f,144+99*f].map(Math.floor).join()+')';c.fillRect(0,i,w,1)
  }
  for(let i=0;i<520;i++){c.fillStyle='#d6eeef4f';c.beginPath();c.ellipse(r()*w,r()*h,56*r(),5*r(),0,0,pi*2);c.fill()}
 })
 ball(globe,mat(0xeaf6ff,.78,0,{map:clouds,emissive:0x093248}),0,0,0,3.63)
 for(let i=0;i<9;i++)ring(globe,i%3?alloy:gold,0,0,0,4.178+i*.119,.042).rotation.x=1.255
 batch(root)
 return globe
}
function chart(room){
 const panel=group(room,-2.916,2.353,-.427)
 const shadowPanel=mat(0x081c39,.4,.45,{transparent:true,opacity:.94})
 box(panel,shadowPanel,0,0,0,2.42,2.23,.073,.038)
 for(const d of [-1,1]){
  box(panel,bronze,d*1.214,0,.028,.037,2.234,.05)
  box(panel,aqua,0,d*1.108,.038,2.439,.019,.044)
 }
 const orbit=group(panel,0,-.188,.141),celestial=group(orbit)
 for(let j=1;j<=5;j++)ring(orbit,lit(0x286885),0,0,0,.153*j,.005)
 for(let j=0;j<417;j++){
  const a=j*2.39996,d=Math.sqrt((j+18)/435)*.773
  ball(celestial,j%7?blue:sunny,d*C(a),d*S(a),.03,.014,.014,.014,true)
 }
 batch(celestial)
 ball(orbit,hot,0,0,.052,.133)
 aura(orbit,0xff7525,0,0,.041,.715,.715).material.opacity=.681
 sign(panel,0,.748,.059,2.17,.592,(c,w,h)=>{
  text(c,'417',.258*w,.539*h,.914*h,'#ffca63')
  text(c,'WORLDS',.72*w,.409*h,.345*h,'#cef9ff')
  text(c,'CONQUERED',.72*w,.738*h,.211*h,'#b0dbeb')
 })
 const counter=group(room,2.776,2.51,-.461)
 box(counter,glass,0,0,0,1.586,1.093,.053,.053)
 sign(counter,0,0,.034,1.461,1.017,(c,w,h)=>{
  c.fillStyle='#141e33';c.fillRect(0,0,w,h)
  text(c,'LAST SLEEP',.5*w,.173*h,.189*h,'#afeaff')
  text(c,'600',.5*w,.534*h,.529*h,'#ff9957')
  text(c,'YEARS AGO',.5*w,.865*h,.173*h,'#fff1cd')
 })
 return t=>{
  panel.scale.setScalar(.001+.999*Q(t,39.682,40.359,42.756,43.51));panel.rotation.y=.088+.074*S(t*2)
  panel.visible=t>39.682&&t<43.51;celestial.rotation.z=t*.497
  counter.visible=t>43.678&&t<47.29;counter.scale.setScalar(.003+.997*Q(t,43.678,44.23,46.634,47.29))
  counter.rotation.y=-.152
 }
}
export function court(room,cast,view){
 const planet=chamber(room),pulse=chart(room),systems=bridgeFittings(room)
 const emperor=sprout(cast,true),head=emperor.head
 const regalia=group(head,0,.435,-.02)
 for(const h of [.009,.083])ring(regalia,gold,0,h,0,.219,.018).rotation.x=pi/2
 cyl(regalia,bronze,0,.046,0,.216,.074,.213,48)
 for(let j=0;j<9;j++){
  const mount=group(regalia);mount.rotation.y=2*pi*j/9
  cyl(mount,gold,0,.137,.204,.007,j%3?.142:.213,.076,4)
  ball(mount,j%3?red:aqua,0,.123,.238,.027)
 }
 const gem=group(emperor.body,0,.182,.176)
 disc(gem,gold,0,0,0,.095,.048);disc(gem,glass,0,0,.032,.071,.029)
 const jewel=disc(gem,blue,0,0,.061,.047,.019)
 const flare=aura(gem,0x9df8ff,0,0,.091,1.182,1.182)
 const army=[],links=[]
 for(let d of [-1,1])for(let j=0;j<6;j++){
  const a=sprout(cast),x=d*(3.763+(j%2)*.903),z=2.791-Math.floor(j/2)*1.96
  army.push({a,x,z,d,j})
  const band=group(a.body,0,.187,.16)
  disc(band,gold,0,0,0,.073,.041)
  const lamp=disc(band,blue,0,0,.029,.056,.031)
  const halo=aura(band,0x6eeaff,0,0,.067,1,1)
  const from=V(0,1.628,.497),to=V(x,1.058,z+.191)
  const guide=new T.QuadraticBezierCurve3(from,V(.644*x,2.747,z*.46),to)
  const beam=mesh(cast,new T.TubeGeometry(guide,30,.009,6,false),new T.MeshBasicMaterial({color:0x7dffff,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),0,0,0)
  const bead=ball(cast,aqua,0,0,0,.051)
  links.push({lamp,halo,guide,bead,beam})
 }
 const rig=passenger(cast)
 const panel=group(room,.071,4.964,-.954)
 box(panel,glass,0,0,0,3.523,.591,.051,.044)
 scr(panel,0,0,.031,3.303,.456,'1,000,000   LINKED','#14314b','#8affff')
 const cold=group(cast)
 const mist=Array.from({length:31},(_,i)=>{
  const flake=group(cold)
  for(let n=0;n<3;n++)box(flake,aqua,0,0,0,.162,.022,.022).rotation.z=n*pi/3
  return flake
 })
 const glow=new T.PointLight(0x5ccaff,2.548,9.4,1.68);glow.position.set(-1.032,3.64,2.271);cast.add(glow)
 for(let s of [room,cast]){
  for(let d of [-1,1]){
   const l=new T.PointLight(d===1?0x6ae1ff:0xff9237,6.19,9.47,1.487);l.position.set(d*3.243,3.694,-1.317);s.add(l)
  }
 }
 Object.assign(view,{emperor,army,visitor:rig,crystal:jewel})
 return t=>{
  planet.rotation.y=t*.067;pulse(t);systems(t,Q(t,37.575,38.074,38.63,39.344))
  const relay=Q(t,47.909,48.638,50.968,51.717),chill=ease(51.119,51.678,t),freeze=ease(52.049,52.451,t)
  const yawn=Q(t,42.966,43.796,44.704,45.451)
  const land=1-ease(37.88,39.049,t)
  rig.p.position.set(-1.374,.035+2.093*land,3.581)
  rig.p.rotation.set(.017*land,-.196,.051*land);rig.act(t)
  panel.visible=t>47.96&&t<51.546;panel.scale.setScalar(.016+.984*relay)
  emperor.pose(t,.051*chill*S(45*t),.298,0,{
   s:1.952,turn:-.268+.282*ease(38.137,39.029,t)-.206*Q(t,40.117,40.863,41.81,42.55)+.026*chill*S(28*t),
   lean:.104+.28*yawn,tilt:.051*S(3*t)+.086*chill*S(43*t),
   nod:.081-.264*yawn+.043*S(3*t),talk:.42*C(t*3),sleepy:.13+.569*yawn+.14*Q(t,45.14,45.67,46.7,47.8),
   rest:.31*yawn,wave:Q(t,40.086,40.55,41.887,42.867)*.765,jump:.016*chill*Math.abs(S(38*t))})
  emperor.mouth.scale.y*=1+.61*yawn;emperor.mouth.scale.x=.897-.316*yawn
  regalia.rotation.y=.075*C(t)
  flare.material.opacity=.187+relay*(.448+.285*S(17*t))+.466*chill
  army.forEach(({a,x,z,d,j},i)=>{
   const tired=Q(t,46.062+.077*j,46.748+.083*j,47.616,48.57)
   const phase=t*44.7+1.78*i,shake=freeze*(.796+.186*S(6*t+j))
   a.pose(t,x+.048*shake*S(phase),.002,z,{s:.926,phase:i*1.273,yaw:-d*(.416+.21*C(t*2.12+j)),turn:.086*S(t*3+i),
    lean:.279*tired,rest:.642*tired,nod:.167*tired+.077*shake*S(phase),jump:.041*shake*Math.abs(C(phase)),
    tilt:.098*shake*C(phase),wave:.316*shake*(.74+.26*C(phase))})
   const {halo,beam,bead,guide}=links[i]
   const flow=(t*1.097+j*.058)%1
   halo.material.opacity=.061+relay*(.191+.521*flow**3)+freeze*.624
   beam.visible=bead.visible=relay>.02;beam.material.opacity=relay*.43
   bead.position.copy(guide.getPoint(flow))
  })
  cold.visible=chill>.01
  mist.forEach((f,i)=>{
   const u=(.37*t+.2071*i)%1
   f.position.set((i%2?1:-1)*(.896+.417*S(14*i)+3.23*freeze),3.87-u*3.547,.991+1.474*freeze+.389*S(i*4))
   f.rotation.z=t*2.9+i;f.scale.setScalar(.966*S(pi*u)*chill)
  })
  glow.intensity=2.548+2.77*relay+chill*9.7
 }
}
