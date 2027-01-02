import {T,group,box,bar,ball,cyl,mat,lit,gold,dark,alloy,ink,cream,shadow,batch,pi,S,C,ease,lerp,aura,seed,V,surface,sign,text} from './production.js'
import {actor} from './people.js'
import {imperial} from './legion.js'
import {saucer} from './ships.js'
import {lamp} from './environment/street.js'
import {maple} from './environment/district.js'

// Component instancing keeps the crowd volumetric at every distance.
// The same shirt, hair and skin selection is shared by all parts of a person.
function parts(parent){
 const buckets=new Map(),sphere=new T.SphereGeometry(1,7,5),cube=new T.BoxGeometry(),oct=new T.IcosahedronGeometry(1,0)
 const reusable=new T.Object3D()
 function add(geo,color,x,y,z,sx,sy,sz,roll=0,tilt=0){
  reusable.position.set(x,y,z);reusable.rotation.set(tilt,0,roll);reusable.scale.set(sx,sy,sz);reusable.updateMatrix()
  if(!buckets.has(geo))buckets.set(geo,[])
  buckets.get(geo).push([reusable.matrix.clone(),new T.Color(color)])
 }
 return {
  blob:(...q)=>add(sphere,...q),small:(...q)=>add(oct,...q),block:(...q)=>add(cube,...q),
  finish(){
   for(const [geo,items] of buckets){
    const inst=new T.InstancedMesh(geo,mat(0xffffff,.71),items.length)
    for(const [i,[matrix,color]] of items.entries()){inst.setMatrixAt(i,matrix);inst.setColorAt(i,color)}
    inst.receiveShadow=true;inst.castShadow=true;inst.computeBoundingSphere();parent.add(inst)
   }
  }
 }
}
export function buildings(scene,interval,seedValue){
 const r=seed(seedValue),blocks=group(scene),kit=parts(blocks)
 for(const [x,z,w,h,d] of interval){
  const glass=[0x335875,0x50707d,0x53647b,0x735956,0x273754,0x4f5361][Math.floor(r()*6)]
  const trim=r()<.7?0xc2b6a4:0x697582
  kit.block(glass,x,h*.5,z,w,h,d)
  kit.block(trim,x,h+.085,z,w+.15,.19,d+.15)
  for(let y=1.8;y<h;y+=1.66)kit.block(trim,x,y,z,w+.085,.112,d+.085)
  for(let j=-3;j<=3;j++){
   kit.block(trim,x+j*w/7,h*.5,z,.095,h,d+.09)
   kit.block(trim,x,h*.5,z+j*d/7,w+.09,h,.091)
  }
  for(let j=0;j<4;j++){
   const q=x+w*(r()-.5)*.62,p=z+d*(r()-.5)*.62
   kit.block(0x485565,q,h+.4,p,.98,.64,1.21)
   kit.block(0xd9cfc0,q,h+.75,p,.99,.15,1.24)
   kit.block(0x5b6872,q,h+.84,p,.69,.075,.72)
  }
  if(r()<.26){cyl(blocks,0x495264,x,h+1.65,z,.064,3.3);ball(blocks,lit(0xff3611),x,h+3.33,z,.128)}
  for(let j=0;j<11;j++)kit.block(r()<.6?0xffcc7c:0x99aabc,x+w*(Math.floor(6*r())-2.5)/7,1+1.66*Math.floor(r()*(h-1)/1.66),z,w/9,.83,d+.019)
 }
 kit.finish()
}
function detachment(group,x,z,scale,dir,kit){
 // Turn from formation space into a street-facing coordinate system.
 const q=(key,color,u,y,v,a,b,c)=>{
  if(dir===1)kit[key](color,x+v*scale,y*scale-.1,z-u*scale,c*scale,b*scale,a*scale)
  else kit[key](color,x+u*scale,y*scale,z+v*scale,a*scale,b*scale,c*scale)
 }
 q('blob',0x6adfbe,0,1.398,0,.408,.395,.372)
 q('blob',0xf0eee1,0,1.654,-.035,.45,.152,.402)
 q('blob',ink,0,.735,0,.295,.342,.196)
 q('blob',0xe5e9e2,0,.834,.016,.3,.222,.187)
 q('small',0x3be9fd,0,.81,.214,.061,.066,.041)
 for(const d of [-1,1]){
  q('blob',0x0d172b,.155*d,1.398,.321,.121,.135,.048)
  q('small',0x76f5ed,.155*d,1.398,.368,.064,.078,.023)
  q('small',0x283047,d*.411,1.377,0,.096,.106,.087)
  q('block',0x20293d,d*.131,.331,d*.04,.192,.52,.182)
  q('blob',0xeef1e7,d*.131,.104,.067+d*.04,.13,.111,.172)
  q('blob',0xe1e3da,d*.324,.693,.047,.102,.202,.102)
  q('small',ink,d*.337,.503,.12,.084,.113,.087)
 }
}
export function invasion(room,cast){
 const r=seed(3301),skyline=[],deck=group(room)
 box(deck,0x5f656d,0,-.39,0,214,.1,194)
 for(let row=-6;row<=6;row++){
  if(row>=0&&row<=1)continue
  for(let j=-6;j<=5;j++){
   const x=j*12.8+2.64,z=row*13.1+2
   const h=4+Math.pow(r(),1.7)*20
   skyline.push([x,z,7+3*r(),h,7+3*r()])
  }
 }
 buildings(deck,skyline,580)
 const columns=[group(cast),group(cast),group(cast)]
 columns.forEach((g,k)=>{
  const kit=parts(g)
  for(let j=0;j<10;j++)for(let i=0;i<5;i++){
   if(k===1&&i===2&&j<2)continue
   detachment(g,-8.44-j*1.36-13.91*k,7.16+i*1.03+.073*r(),.89+.083*r(),1,kit)
  }
  kit.finish()
 })
 const waves=group(cast),ships=[]
 for(let j=0;j<17;j++){
  const x=-41+83*r(),z=r()<.5?-14-r()*36:24+r()*24
  const o=saucer(waves,x,14+r()*15,z,1.7+2.4*r())
  ships.push(o)
  const beam=cyl(waves,new T.MeshBasicMaterial({transparent:true,opacity:.142,color:0x7afaff,blending:T.AdditiveBlending,depthWrite:false}),x,o.position.y/2,z,.28,o.position.y,2.4)
  beam.castShadow=false
 }
 const fires=group(cast)
 for(const [x,y,z] of [[13,6,19],[-23,6,19],[-2,4,24],[5.2,1,12.8],[-5,1,12.7],[-25,5,-2],[-14,7,-8],[10,6,-4]]){
  aura(fires,0xff762b,x,y,z,7,8)
  aura(fires,0xffdd54,x,y,z,3.5,5)
 }
 return t=>{
  columns.forEach((g,k)=>{g.position.x=t*1.07;g.position.y=.018*S(9*t+k)})
  waves.position.z=.7*t;waves.position.x=1.42*t
  fires.scale.y=1+.024*S(19*t)
  room.fog.density=.012+.013*ease(.56,1.96,t)
  cast.fog.density=room.fog.density*.9
 }
}

export function plaza(room,cast,view){
 const r=seed(734),stat=group(room),flag=lit(0x6fffee)
 const tiles=surface('stucco',0xccbfa9,18,24,.95,1)
 box(stat,tiles,0,-.163,-23,124,.32,99)
 for(let j=-8;j<=8;j++)box(stat,0x786f68,j*5,.001,-24,.046,.006,67)
 for(let j=-11;j<=1;j++)box(stat,0x786f68,0,.001,j*5,94,.006,.046)
 for(const d of [-1,1]){
  for(let i=0;i<9;i++){
   lamp(stat,35*d,-5*i-4)
   maple(stat,37*d,-5*i-4,1.04,r)
  }
  for(let i=0;i<6;i++){
   const a=group(stat,32*d,0,-7.3*i-4)
   cyl(a,alloy,0,4.13,0,.058,8.26)
   box(a,0x7d2c32,0,6.57,0,1.43,3.18,.062)
   box(a,gold,0,5.13,.046,1.42,.069,.034)
   box(a,flag,0,6.9,.066,.711,.711,.052).rotation.z=pi/4
   box(a,dark,0,6.9,.097,.435,.435,.036).rotation.z=pi/4
  }
 }
 const hall=group(stat,0,0,-51)
 for(let j=0;j<8;j++)box(hall,tiles,0,j*.28,-.51,50-j*.5,.36,13.75-.69*j)
 box(hall,surface('brick',0xfbc08e,10,3),0,8.04,-1.33,43,11.8,6.7)
 for(let j=-9;j<=9;j++){
  const x=j*2.26
  box(hall,0x142c46,x,6.29,2.039,1.5,7.55,.15)
  cyl(hall,cream,x,7.665,3.3,.39,11.49,.54,12)
  cyl(hall,gold,x,12.59,3.3,.63,.41)
 }
 box(hall,0xe3c4a0,0,13.7,0,44.72,1.45,8.7)
 box(hall,0x384e53,0,14.67,0,45.33,.55,9.15)
 cyl(hall,0xe6cfa7,0,16.54,0,6.77,4.8,7.69,20)
 ball(hall,0x376464,0,18.47,0,6.919,5.22,6.919)
 cyl(hall,gold,0,24.313,0,.18,2.28,.79)
 const towers=[]
 for(let i=-7;i<=7;i++){
  if(Math.abs(i)>=2)towers.push([i*11.1,-71,9.9,11+33*r(),9.2])
  for(const d of [-1,1])towers.push([d*45,i*11.5-22,10.96,11+18*r(),10.4])
 }
 buildings(room,towers,29)
 batch(stat)
 const flotilla=group(cast)
 for(let j=0;j<28;j++)saucer(flotilla,86*r()-43,13+r()*17,-22-r()*43,.74+2*r())
 saucer(flotilla,-17.58,13.5,-25,7.44,true)
 batch(flotilla)
 const uniforms=[0x3b7392,0xbd483a,0x3f584d,0xf29748,0x9d657b,0x2c4765,0x6e3d40,0xceb387,0x577949,0x298c86,0xe8dac2,0x543650]
 const skin=[0x824526,0xd4996e,0xffbc84,0xffd4ab,0xe3a677,0x98553a],hair=[0x352123,0x171321,0x46282b,0x793823,0xbc8041,0x564441,0x221a1b]
 const pick=a=>a[Math.floor(r()*a.length)]
 const masses=group(cast),kit=parts(masses)
 let count=0
 for(let row=0;row<42;row++)for(let col=-27;col<=27;col++){
  if(row===0&&Math.abs(col)<=3)continue
  let x=col*1.031+Math.sign(col)*Math.floor(Math.abs(col)/9)*.827+(r()-.5)*.115,z=-1.054*row+(r()-.5)*.137
  const jacket=pick(uniforms),f=pick(skin),h=pick(hair),pants=pick([ink,0x26354d,0x473a30,0x545764]),s=.88+.182*r()
  count++
  const front=row<8&&Math.abs(x)<11
  const o=front?kit.blob:kit.small
  kit.blob(f,x,.954*s,z+.113,.273*s,.279*s,.26*s)
  kit.blob(h,x,1.083*s,z+.068,.296*s,.21*s,.282*s)
  if(r()<.4)o(h,x+.141,1.218*s,z+.076,.119,.107,.127)
  o(jacket,x,.543*s,z,.216*s,.304*s,.154*s,0,.241)
  for(const d of [-1,1]){
   if(front){o(ink,x+d*.103,.927*s,z+.351,.026,.036,.017);o(f,x+d*.271,.949*s,z+.14,.039,.068,.043)}
   o(pants,x+.103*d,.168*s,z+.011,.102,.133,.29)
   o(pants,x+.105*d,.31*s,z-.08,.106,.193,.108)
   const height=(.76+r()*.143)*s
   o(jacket,x+d*.251,.629*s,z+.106,.078,.206,.081,.615*d)
   o(jacket,x+d*.345,height-.071,z+.147,.071,.146,.074,-.108*d)
   o(f,x+d*.353,height+.087,z+.153,.074,.096,.069)
  }
 }
 kit.finish()
 const guards=group(cast),detail=parts(guards)
 for(const d of [-1,1]){
  for(let j=0;j<38;j++)detachment(guards,d*30.85,-j*1.16,1,0,detail)
  for(let j=0;j<4;j++)detachment(guards,d*(5+j*1.4),1.53,.96,0,detail)
 }
 detail.finish()
 const lead=Array.from({length:7},(_,i)=>{
  const x=(i-3)*1.031
  shadow(cast,x,.11,.94,.79,.012,.75)
  return actor(cast,[4,5,1,0,2,3,1][i])
 })
 const police=[-1,1].map(d=>imperial(cast))
 view.total=count+lead.length
 return t=>{
  room.fog.density=.0101;cast.fog.density=.009
  room.fog.color.set(0xe6af87);cast.fog.color.set(0xf6b377)
  flotilla.position.x=1.53*(t-3)
  for(let j=0;j<lead.length;j++){
   const x=(j-3)*1.031,y=.937+.025*S(t*4+j),hands={}
   for(const d of [-1,1])hands[d>0?'L':'R']={target:[d*(.336+.036*S(t*6+j)),y+.053*S(8*t+d+j),.139],rotation:[-2.46,d*.63,-d*.21],kind:'open'}
   lead[j](t,x,.054*S(j),j===3?'yikes':'worry',{scale:1+.047*S(6.94*j),pose:'rest',lift:-.316,pitch:.32,heading:-x*.04,turn:.19*S(2*t+j),nod:.067+.16*S(t*3+j),hands,feet:{L:[.123,.108,-.241],R:[-.125,.108,-.199]}})
  }
  police.forEach((a,i)=>a.pose(t,(i?1:-1)*3.85,0,.865,{anger:1,turn:(i?-.6:.6),s:.944,walk:.03}))
 }
}
