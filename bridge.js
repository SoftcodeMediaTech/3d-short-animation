// Additive fittings for the imperial bridge. Dimensions in metres.
// The moving doors, scopes and dust update from absolute time on each worker.
import {T,box,group,ring,cyl,lit,mat,worn,metal,bar,mesh,texture,seed,sign,blue,sunny,dark,alloy,pi,S,C,aura,batch,V} from './production.js'

const copper=metal(0xb7773c),seal=mat(0x101d2a,.77,.05),titanium=metal(0x879eb6)
const cold=lit(0xabf4ff),dull=lit(0x3b9aaf),brass=metal(0xc49961)
function brushed(){
 const m=worn(0x405370,'steel',2,2)
 m.name='MAT_bridge';m.metalness=.56;m.roughness=.33
 const wear=texture(512,512,(g,w,h)=>{
  const rnd=seed(320)
  g.fillStyle='#d8d9df';g.fillRect(0,0,w,h)
  for(let j=0;j<2400;j++){
   const x=rnd()*w,y=rnd()*h,L=1+rnd()**6*118
   g.strokeStyle=rnd()>.62?'#ffffff46':'#171f3314'
   g.beginPath();g.moveTo(x,y);g.lineTo(x+L,y-L*(.018+(j%8===0?.31:0)));g.stroke()
  }
  for(let j=0;j<4;j++){
   g.fillStyle='#ffffff44'
   for(let k=0;k<90;k++)g.fillRect(rnd()*512,0,1+14*rnd(),5*rnd())
   g.translate(512,0);g.rotate(pi/2)
  }
 })
 wear.wrapS=wear.wrapT=T.RepeatWrapping;m.map=wear
 return m
}
function quadrant(root,all,d,skin){
 const update=[]
 // Ceiling baffles and recessed aisle lighting
 for(let i=0;i<9;i++){
  const z=-4.74+i*1.261
  box(root,skin,d*2.74,6.79,z,4.88,.32,1.166,.055)
  box(root,seal,d*3.51,6.592,z,.614,.102,.97)
  box(root,cold,d*3.51,6.53,z,.424,.034,.863)
  for(let k=0;k<5;k++)box(root,alloy,d*(4.014+.126*k),6.611,z,.058,.076,.82)
  // Each service bay repeats the same cast frame but varies the perforations.
  const panel=group(root,6.907*d,0,z)
  box(panel,skin,0,2.887,0,.21,5.524,1.01,.063)
  box(panel,seal,-.118*d,1.64,0,.04,1.044,.721)
  for(let k=0;k<7;k++)box(panel,alloy,-.158*d,1.22+.134*k,0,.06,.048,.653).rotation.z=.34*d
  for(const y of [.44,2.653,4.822])for(const z0 of [-.315,.315])
   bar(panel,titanium,[-.1*d,y,z0],[-.139*d,y,z0],.044)
  for(const y of [3.88,4.28])box(panel,i%4===0&&y>4?sunny:dull,-.126*d,y,0,.04,.059,.569)
  const base=group(root,d*2.84,.009,z)
  box(base,seal,0,0,0,.127,.013,1.18)
  for(let j=0;j<7;j++)box(base,alloy,0,.009,-.48+j*.16,.12,.013,.048).rotation.y=.17*d
  for(const k of [-1,1])cyl(root,brass,d*2.469,.007,z+k*.527,.047,.014,.047,6)
 }
 for(let k=0;k<3;k++){
  const y=4.43+.219*k,x=d*(6.28-.102*k)
  bar(root,[alloy,copper,titanium][k],[x,y,-5.251],[x,y,6.768],k===1?.064:.091)
  for(let i=0;i<10;i++)bar(root,seal,[x,y,-5.32+i*1.261],[x,y,-5.166+i*1.261],.119)
 }
 // Flexible cable runs hung under the conduits
 for(let k=0;k<2;k++){
  const pts=Array.from({length:19},(_,i)=>V((6.163+.083*k)*d,4.26-.123*k-(i%2)*(.37+.184*S(i+k)),-5.32+.6305*i))
  mesh(root,new T.TubeGeometry(new T.CatmullRomCurve3(pts),86,.029,7,false),k?seal:copper,0,0,0)
 }
 for(let i=0;i<4;i++){
  const z=-3.612+2.56*i
  const console=group(root,5.716*d,0,z)
  console.rotation.y=-d*1.11
  // Recessed animated instruments facing the aisle
  const y=1.742
  box(console,alloy,0,y,-.334,1.773,1.117,.134,.063)
  box(console,seal,0,y,-.25,1.657,.974,.054,.046)
  const scope=sign(console,0,y,-.217,1.582,.91,(g,w,h)=>{
   const r=seed(1314+i)
   g.fillStyle='#082c43';g.fillRect(0,0,w,h)
   g.lineWidth=4;g.strokeStyle='#226581'
   for(let j=1;j<12;j++)g.fillStyle='#236784',g.fillRect(j*w/12,0,2,h)
   for(let j=1;j<7;j++)g.fillRect(0,j*h/7,w,2)
   for(let j=0;j<3;j++){
    g.strokeStyle=j===1?'#64ffec':'#3099aa';g.beginPath()
    g.arc(.31*w,h/2,(.153+j*.108)*h,0,pi*2);g.stroke()
   }
   for(let j=0;j<8;j++){
    g.fillStyle=j===1||j===6?'#ffbf67':'#87eae6'
    g.fillRect(w*.607,h*(.125+.098*j),w*(.08+.257*r()),h*.036)
   }
   for(let j=0;j<12;j++){
    g.fillStyle='#fff9a3';g.fillRect(w*(.133+r()*.348),h*(.271+.413*r()),11,11)
   }
  },0,384)
  scope.material.transparent=false
  const rotor=group(all,5.716*d,y,z);rotor.rotation.y=console.rotation.y
  const sweep=group(rotor,-.301,0,-.206)
  box(sweep,blue,0,.155,0,.022,.32,.007)
  const meter=box(rotor,sunny,.39,-.29,-.201,.39,.028,.011)
  update.push(t=>{sweep.rotation.z=-1.85*t-i;meter.scale.x=.22+.26*(1+S(6.21*t+.934*i))})
  for(let k=0;k<3;k++)box(console,k===2?sunny:blue,.601+.092*k,1.153,-.207,.056,.039,.051)
 }
 // Illuminated threshold edging
 for(let i=0;i<8;i++){
  const z=-4.448+i*1.255
  box(root,copper,d*2.16,.01,z,.047,.017,1.19)
  box(root,i%3===0?sunny:dull,d*2.274,.01,z,.039,.013,.211)
 }
 return t=>update.forEach(fn=>fn(t))
}
function airlock(root,all,skin){
 const x=4.755,z=-4.286,frame=group(root,x,0,z)
 box(frame,seal,0,2.162,-.428,4.15,4.322,.52,.109)
 box(frame,skin,0,4.066,-.019,4.338,.618,.838,.118)
 box(frame,dark,0,2.044,-.155,3.306,3.891,.091)
 box(frame,blue,0,3.746,-.093,2.32,.107,.023)
 const slides=[]
 for(const d of [-1,1]){
  const leaf=group(all,x,0,z)
  box(leaf,skin,0,1.702,0,1.341,3.382,.224,.057)
  box(leaf,alloy,-.39*d,1.707,.122,.27,3.092,.055)
  box(leaf,dull,-.578*d,1.699,.123,.038,2.854,.019)
  for(let k=0;k<3;k++)box(leaf,brass,d*.145,.411+.167*k,.119,.562,.054,.028).rotation.z=.226*d
  box(frame,alloy,d*1.691,1.842,.23,.625,3.67,.581,.09)
  box(frame,copper,d*1.398,1.86,.502,.11,3.46,.1)
  for(const y of [.676,1.941,3.146]){
   box(frame,seal,d*1.731,y,.532,.492,.719,.046,.021)
   box(frame,y>3?sunny:cold,d*1.731,y,.561,.107,.513,.026)
  }
  bar(frame,seal,[.842*d,3.659,.486],[1.913*d,3.659,.486],.131)
  bar(frame,brass,[.801*d,3.659,.486],[.936*d,3.659,.486],.149)
  const shaft=bar(all,titanium,[x,3.659,z+.486],[x+d*.82,3.659,z+.486],.068)
  box(leaf,alloy,-d*.54,3.484,.244,.13,.513,.559)
  slides.push(t=>{
   const move=.627*t
   leaf.position.x=x+d*(.671+move)
   const inner=.131+move,outer=.923
   shaft.position.x=x+d*(inner+outer)/2;shaft.scale.y=outer-inner
  })
 }
 const lamp=box(all,sunny,x,4.047,z+.404,1.67,.083,.04)
 return state=>{slides.forEach(f=>f(state));lamp.material=state<.026?sunny:blue}
}


function motes(room){
 const r=seed(61642),pos=[]
 for(let i=0;i<310;i++)pos.push((i%2?-1:1)*(2.27+3.07*r()),.52+5.24*r(),-4.24+7.1*r())
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 const cloud=new T.Points(g,new T.PointsMaterial({size:.019,color:0xbff7fc,opacity:.52,blending:T.AdditiveBlending,transparent:true,depthWrite:false}))
 room.add(cloud)
 return t=>{cloud.position.set(.103*S(1.414*t),.158*C(.813*t),.16*S(.655*t))}
}
export function bridgeFittings(room){
 const root=group(room),dynamic=group(room),skin=brushed()
 root.name='Imperial service deck';dynamic.name='Instruments'
 const port=quadrant(root,dynamic,-1,skin),starboard=quadrant(root,dynamic,1,skin)
 const door=airlock(root,dynamic,skin),dust=motes(room)
 for(const d of [-1,1]){
  // Navigation backlights are recessed in the existing window frame.
  for(let k=0;k<3;k++){
   const x=d*(1.142+k*2.284)
   box(root,skin,x,.626,-4.874,2.193,.963,.176,.085)
   box(root,seal,x,.61,-4.751,1.941,.574,.118)
   for(let j=0;j<9;j++)box(root,j%4===1?dull:alloy,x-.804+.201*j,.627,-4.675,.09,.423,.079).rotation.z=-.329
   box(root,copper,x,1.255,-4.797,2.204,.139,.359)
   box(root,cold,x,1.192,-4.609,1.781,.04,.026)
   box(root,alloy,x,5.526,-5.252,2.31,.534,.864,.094)
   box(root,copper,x,5.322,-4.773,2.281,.076,.068)
   box(root,cold,x,5.244,-4.911,1.722,.101,.193)
  }
  // Paired holographic navigation globes at the aft corners
  const x=d*2.875,z=-3.578
  cyl(root,seal,x,.426,z,.328,.837,.42)
  cyl(root,skin,x,1.119,z,.627,.595,.334)
  for(const [y,r,m] of [[.308,.427,copper],[1.446,.648,brass],[1.497,.518,dull]])cyl(root,m,x,y,z,r,.074)
  const model=group(dynamic,x,2.243,z)
  const light=new T.MeshBasicMaterial({color:d>0?0xffb357:0x5adefd,transparent:true,opacity:.53,depthWrite:false,blending:T.AdditiveBlending})
  for(let j=0;j<4;j++)ring(model,light,0,0,0,.399,.009).rotation.y=j*pi/4
  for(let j=-1;j<=1;j++)ring(model,light,0,.186*j,0,j?.342:.399,.009).rotation.x=pi/2
  ring(model,light,0,0,0,.58,.014).rotation.set(1.29,-.084,d*.39)
  aura(model,d>0?0xff9435:0x56dcff,0,0,0,1.762,1.762).material.opacity=.318
  model.name=d>0?'alpha':'beta'
  for(let j=0;j<4;j++){
   const z=-4.32+j*2.52
   box(root,seal,d*4.719,5.624,z,.698,.431,.669,.112)
   cyl(root,copper,d*4.719,5.397,z,.283,.109)
   cyl(root,cold,d*4.719,5.331,z,.223,.047)
   aura(dynamic,0x77fcff,d*4.719,5.242,z,1.542,1.022).material.opacity=.444
  }
 }
 // Bolted treads and clipped edges on the throne's existing three steps
 for(let j=0;j<32;j++){
  const p=group(root);p.rotation.y=j*pi/16
  box(p,skin,0,.132,1.713,.304,.073,.041)
  box(p,j%4===0?sunny:dull,0,.131,1.739,.111,.031,.018)
  cyl(p,titanium,0,.297,1.533,.029,.01,.029,6)
 }
 // Central recessed ceiling vent
 for(const radius of [1.843,2.103,2.701,2.879])ring(root,radius===2.701?dull:alloy,0,6.36,.274,radius,.069).rotation.x=pi/2
 for(let j=0;j<36;j++){
  const p=group(root,0,6.328,.274);p.rotation.y=j*pi/18
  box(p,j%3===0?cold:skin,0,0,2.416,.117,.081,.482)
 }
 const left=dynamic.getObjectByName('beta'),right=dynamic.getObjectByName('alpha')
 batch(root)
 return (t,open=0)=>{
  port(t);starboard(t);door(open);dust(t)
  for(const [u,m] of [[-1,left],[1,right]]){
   m.rotation.y=u*t*.795
   m.rotation.z=u*.471
   m.position.y=2.178+.081*S(t*2.18+u)
  }
 }
}
