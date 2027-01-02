import {ensemble} from './ensembles.js'
import {T,group,box,bar,ball,cyl,mat,lit,gold,dark,alloy,ink,cream,shadow,batch,pi,S,C,ease,lerp,aura,seed,V,surface,sign,text} from './production.js'
import {profile} from './sculpt.js'
import {actor} from './people.js'
import {imperial} from './legion.js'
import {lime,indigo} from './sprout.js'
import {saucer} from './ships.js'
import {lamp} from './environment/street.js'
import {maple} from './environment/district.js'

// Component instancing keeps the crowd volumetric at every distance.
// The same shirt, hair and skin selection is shared by all parts of a person.
function parts(parent,rig=null){
 let joint=null
 const buckets=new Map(),cube=new T.BoxGeometry()
 const head=profile([[-.5,.21,.21,.16],[-.28,.404,.443,.021],[.12,.5,.5],[.412,.45,.47,-.045],[.5,.26,.32,-.07]],8,.69)
 const wedge=profile([[-.5,.334,.384],[.116,.5,.5],[.432,.451,.435],[.5,.3,.289]],8,.58,true)
 const tube=profile([[-.5,.37,.37],[.28,.5,.5],[.5,.43,.43]],6,.61)
 const cap=profile([[-.5,.489,.46],[.136,.5,.5],[.418,.425,.412,-.04],[.5,.28,.31,-.096]],8,.59)
 const melon=profile(Array.from({length:11},(_,i)=>{
  const v=S((i/10-.5)*(pi-.055)),k=.5*Math.sqrt(1-v*v)
  return [v*.5,k*(1+.122*v),k*(1+.077*v)]
 }),16,1)
 const oval=new T.SphereGeometry(.5,10,7)
 const reusable=new T.Object3D()
 function add(geo,color,x,y,z,sx,sy,sz,roll=0,tilt=0,yaw=0){
  reusable.position.set(x,y,z);reusable.rotation.set(tilt,yaw,roll,"YXZ");reusable.scale.set(sx,sy,sz);reusable.updateMatrix()
  if(!buckets.has(geo))buckets.set(geo,[])
  buckets.get(geo).push([reusable.matrix.clone(),new T.Color(color),joint])
 }
 return {
  rig, setJoint(m){joint=m},
  head:(...q)=>add(head,...q),chest:(...q)=>add(wedge,...q),block:(...q)=>add(cube,...q),
  limb:(...q)=>add(tube,...q),hair:(...q)=>add(cap,...q),melon:(...q)=>add(melon,...q),oval:(...q)=>add(oval,...q),
  finish(){
   for(const [geo,items] of buckets){
    const inst=new T.InstancedMesh(geo,mat(0xffffff,.71),items.length)
    for(const [i,[matrix,color]] of items.entries()){inst.setMatrixAt(i,matrix);inst.setColorAt(i,color)}
    inst.receiveShadow=true;inst.castShadow=true;inst.computeBoundingSphere();parent.add(inst)
    if(rig){inst.instanceMatrix.setUsage(T.DynamicDrawUsage);inst.boundingSphere.radius+=.7;rig.sets.push([inst,items])}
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
 const [trunk,skull,left,right,legL,legR]=kit.rig.add(x,z,scale,dir)
 // Turn from formation space into a street-facing coordinate system.
 const q=(key,color,u,y,v,a,b,c,roll=0,tilt=0,pan=0)=>{
  const [X,Z]=dir?[v,-u]:[u,v]
  kit.setJoint(y>.91?skull:Math.abs(u)>.232?(u<0?left:right):y<.3?(u<0?legL:legR):trunk)
  kit[key](color,x+X*scale,y*scale-.103*dir,z+Z*scale,a*scale,b*scale,c*scale,roll,tilt,dir*pi/2+pan)
 }
 // Same head-to-body ratio and colouring as the close-up model.
 q('melon',lime,0,1.304,.012,.898,.914,.798)
 q('oval',lime,0,.583,0,.436,.672,.427)
 q('oval',lime,0,.429,.006,.461,.304,.412)
 q('oval',indigo,0,1.034,.329,.234,.108,.091,0,.648)
 q('oval',0xff7492,0,1,.347,.138,.041,.028,0,.692)
 const step=dir*.104*S(x*4+z)
 for(const d of [-1,1]){
  q('oval',indigo,.212*d,1.27,.352,.274,.362,.127,-.59*d,0,.46*d)
  q('oval',0xfffafd,.155*d,1.317,.419,.029,.176,.018,-.43*d)
  q('limb',lime,.313*d,1.737,.11,.059,.301,.058,-.61*d)
  q('oval',lime,.385*d,1.842,.12,.139,.139,.139)
  q('limb',lime,.153*d,.235,step*d*.5,.189,.398,.186,.09*d,-step*d*3)
  q('oval',lime,.199*d,.068,.068+step*d,.234,.14,.29,0,0,.502*d)
  q('oval',lime,.27*d,.605,.027-step*d*.61,.129,.469,.138,d*.571,step*d*3.29)
  q('oval',lime,.371*d,.459,.069-step*d,.166,.181,.132,d*.71)
  for(let i=0;i<3;i++)q('oval',lime,(.385+.037*i)*d,.389+.026*i,.084-step*d,.051,.148,.061,d*(.366+i*.379))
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
 const march=ensemble()
 const columns=[group(cast),group(cast),group(cast)]
 columns.forEach((g,k)=>{
  const kit=parts(g,march)
  for(let j=0;j<10;j++)for(let i=0;i<5;i++){
   if(k===1&&i===2&&j<2)continue
   detachment(g,-11.187-j*1.36-13.91*k,7.16+i*1.03+.073*r(),.89+.083*r(),1,kit)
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
  march.play(t)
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
 const ranks=ensemble(),masses=group(cast),kit=parts(masses,ranks)
 let count=0
 for(let row=0;row<42;row++)for(let col=-27;col<=27;col++){
  if(row===0&&Math.abs(col)<=3)continue
  let x=col*1.031+Math.sign(col)*Math.floor(Math.abs(col)/9)*.827+(r()-.5)*.115,z=-1.054*row+(r()-.5)*.137
  const jacket=pick(uniforms),f=pick(skin),h=pick(hair),pants=pick([ink,0x26354d,0x473a30,0x545764]),s=.88+.182*r()
  count++
  const front=row<8&&Math.abs(x)<11
  const [trunk,skull,left,right]=ranks.add(x,z,s)
  const part=(kind,color,dx,dy,dz,w,b,depth,roll=0,pitch=0)=>{
   kit.setJoint(dy<.39?null:Math.abs(dx)>.202?(dx<0?left:right):dy>.99?skull:trunk)
   kit[kind](color,x+dx*s,dy*s,z+dz*s,w*s,b*s,depth*s,roll,pitch)
  }
  const tilt=r()*.22+.083,bend=.06+.12*r(),fx=(r()-.5)*.066,fy=1.135+(.5-r())*.066
  const coat=new T.Color(jacket).multiplyScalar(.47)
  part('chest',jacket,0,.706,bend*.31,.448,.584,.269,0,tilt)
  part('limb',f,0,.981,bend,.144,.178,.156)
  part('head',f,fx,fy,bend+.043,.245,.304,.263,0,tilt)
  part('hair',h,fx,fy+.111,bend+.025,.266,.142+r()*.058,.282,fx*3,tilt)
  const long=r()<.33
  part('hair',h,fx,fy+(long?-.05:.047),bend-.052,.264,long?.396:.201,.148,0,tilt)
  if(front){
   part('block',coat,0,.714,bend*.31+.13,.028,.523,.016,0,tilt)
   part('block',0x512422,fx,fy-.102,bend+.144,.069,.015,.012)
  }
  for(const d of [-1,1]){
   if(front){
    part('block',ink,fx+d*.05,fy-.02,bend+.173,.042,.014,.014,d*.081)
    part('block',h,fx+d*.05,fy+.018,bend+.174,.068,.012,.017,-d*.253)
    part('limb',f,fx+d*.119,fy-.021,bend+.041,.038,.072,.047)
    part('block',coat,d*.077,.864,bend*.57+.119,.048,.148,.039,-d*.52)
   }
   part('limb',pants,d*.121,.098,-.047,.183,.572,.191,.007,pi*.5)
   part('limb',pants,d*.115,.294,.064,.211,.519,.215,d*.05,-.572)
   part('block',ink,d*.123,.082,-.323,.156,.149,.219)
   const up=.987+.16*r(),spread=.312+.046*r()
   part('limb',jacket,d*.248,.754,bend*.39+.063,.16,.35,.161,d*.396,-.51)
   part('limb',jacket,d*(.307+spread)*.5,(.626+up)/2,bend+.097,.131,up-.551,.139,-.089*d,.227)
   part('chest',f,d*spread,up+.051,bend+.137,.091,.138,.059,-.167*d)
   if(front){
    for(let k=-1;k<3;k++)part('limb',f,d*(spread+k*.024),up+.139-.013*Math.abs(k),bend+.137,.021,.101,.024,-.176*d*k)
    part('limb',f,d*(spread-.05),up+.064,bend+.143,.031,.074,.031,.81*d)
   }
  }
 }
 kit.finish()
 const watch=ensemble(),guards=group(cast),detail=parts(guards,watch)
 for(const d of [-1,1]){
  for(let j=0;j<38;j++)detachment(guards,d*30.85,-j*1.16,1,0,detail)
  for(let j=0;j<4;j++)detachment(guards,d*(5+j*1.4),1.53,.96,0,detail)
 }
 detail.finish()
 const lead=Array.from({length:7},(_,i)=>{
  const x=(i-3)*1.031
  shadow(cast,x,.034,.89,.88,.009,.79)
  for(const d of [-1,1])shadow(cast,x+.136*d,.176+.054*S(i),.365,.362,.008,.92)
  return actor(cast,[4,5,1,0,2,3,1][i])
 })
 const police=[-1,1].map(d=>imperial(cast))
 view.total=count+lead.length
 return t=>{
  room.fog.density=.0101;cast.fog.density=.009
  room.fog.color.set(0xe6af87);cast.fog.color.set(0xf6b377)
  ranks.play(t);watch.play(t)
  flotilla.position.x=1.53*(t-3)
  for(let j=0;j<lead.length;j++){
   const k=4.296+.17*C(j*2.1),flinch=ease(k,k+.145,t)-ease(k+.34,k+.95,t)
   const x=(j-3)*1.031,y=1.064+.048*S(t*4+j)+.077*flinch,hands={}
   for(const d of [-1,1])hands[d>0?'L':'R']={target:[d*(.346+.026*S(t*6+j)),y+.068*S(8*t+d+j),.237+.064*flinch+.049*S(5*t+d+j)],rotation:[-.147,-d*.33,-d*.21],kind:'open'}
   lead[j](t,x,.054*S(j),j===3?'yikes':'worry',{scale:1+.047*S(6.94*j),pose:'rest',speak:.21+.19*C(11*t+j)+.31*flinch,tilt:.07*S(4.1*t+j),lift:-.316,pitch:.197+.071*S(t*2+j)+.14*flinch,heading:-x*.04,turn:.19*S(2*t+j),nod:.073+.15*S(t*3+j)-.217*flinch+.265*ease(5.12,5.84,t),hands,feet:{L:[.123,.108,-.241],R:[-.125,.108,-.199]}})
  }
  police.forEach((a,i)=>a.pose(t,(i?1:-1)*3.85,0,.865,{anger:1,turn:(i?-.6:.6)+.205*S(t*2.78+i),phase:i*3,nod:.113*S(t*4+i),s:.944,walk:0}))
 }
}
