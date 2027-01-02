import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {saucer} from './ships.js'
// Earth at night. Longitudes and latitudes project to the same unit sphere
// as the target beacons, the cloud deck and orbital weapons.
const land=[
[[-17,35],[1,36],[10,37],[14,32],[20,32],[23,33],[32,31],[34,24],[44,11],[51,12],[47,3],[42,-1],[39,-12],[35,-17],[35,-22],[27,-33],[19,-35],[14,-27],[12,-14],[10,-4],[8,4],[-3,5],[-10,5],[-16,15],[-17,25],[-10,30]],
[[-9,36],[-9,44],[-2,44],[-5,49],[4,52],[8,57],[11,54],[15,55],[16,58],[10,56],[5,59],[6,62],[16,69],[30,71],[40,65],[51,68],[60,73],[72,69],[79,72],[97,77],[103,75],[117,73],[135,73],[150,71],[162,67],[179,65],[170,58],[161,55],[158,50],[147,60],[135,53],[142,43],[131,42],[126,34],[119,39],[123,30],[116,23],[108,21],[106,15],[109,11],[103,9],[99,17],[99,8],[104,1],[98,6],[95,17],[90,23],[80,14],[78,7],[72,17],[68,23],[60,26],[56,27],[50,30],[56,24],[59,22],[54,16],[44,13],[38,22],[35,30],[35,36],[27,36],[29,41],[37,41],[38,46],[32,45],[27,42],[24,36],[20,39],[18,43],[12,46],[17,39],[14,37],[10,44],[2,43],[0,39]],
[[-7,50],[1,52],[-3,57],[-6,59],[-4,54]],[[-11,51],[-8,55],[-6,53],[-6,51]],[[45,-13],[50,-12],[48,-22],[44,-25]],
[[130,31],[142,41],[145,44],[144,40],[136,34]],[[95,6],[105,-5],[102,-6]],[[108,1],[118,7],[119,-3],[112,-4]],[[104,-6],[113,-9],[118,-8]],
[[-168,68],[-155,71],[-138,69],[-127,72],[-114,69],[-87,73],[-78,62],[-60,55],[-66,47],[-74,41],[-81,31],[-80,25],[-90,30],[-97,27],[-97,19],[-87,22],[-83,13],[-78,8],[-90,13],[-103,19],[-117,31],[-124,44],[-124,52],[-153,60],[-165,65]],
[[-81,8],[-68,12],[-52,4],[-49,-2],[-35,-6],[-40,-19],[-48,-25],[-57,-36],[-65,-44],[-68,-55],[-74,-48],[-72,-23],[-80,-6]],
[[-52,60],[-44,59],[-21,70],[-19,82],[-46,84],[-69,77]],[[112,-23],[116,-18],[131,-12],[138,-17],[143,-11],[153,-24],[148,-37],[135,-34],[127,-31],[116,-35]]]
const cities=[[-.1,51.5],[2.3,48.85],[31.2,30],[77.2,28.6],[121,31.2],[139.7,35.7],[37.6,55.8],[55,25],[18.4,-34],[3.4,6.5],[72.8,19.1],[106.8,-6.2],[-74,40.7],[-46.6,-23.6],[-99.1,19.4],[103.82,1.35],[13.4,52.5],[28.9,41],[29,-26],[116,40],[100.5,13.76],[90.4,23.8]]
const axis=([x,y])=>V(C(x*pi/180)*C(y*pi/180),S(y*pi/180),-S(x*pi/180)*C(y*pi/180))
function albedo(night){
 const r=seed(137)
 return texture(3072,1536,(c,w,h)=>{
  const x=l=>(l+180)*w/360,y=a=>(90-a)*h/180
  c.fillStyle=night?'#010414':'#033677';c.fillRect(0,0,w,h)
  c.beginPath()
  for(const edge of land){
   c.moveTo(x(edge[0][0]),y(edge[0][1]))
   for(let k=1;k<=edge.length;k++){
    const a=edge[k-1],b=edge[k%edge.length]
    for(let i=1;i<=19;i++)c.lineTo(x(lerp(a[0],b[0],i/19))+(r()-.5)*5,y(lerp(a[1],b[1],i/19))+(r()-.5)*5)
   }
   c.closePath()
  }
  c.strokeStyle=night?'#176fa3':'#1599ac';c.lineWidth=5;c.stroke()
  c.fillStyle=night?'#051027':'#2aa89d';c.fill()
  c.clip()
  for(let k=0;k<44000;k++){
   const u=r()*w,v=r()*h
   c.fillStyle=night?'#24478732':v>h*.34&&v<h*.416?'#e8c98c62':v<h*.17?'#dcf2f977':'#0b485940'
   c.beginPath();c.ellipse(u,v,3+r()*18,1+r()*8,.53*S(v*.031)+.27*C(u*.04),0,2*pi);c.fill()
  }
  if(night)for(let [l,a] of cities){
   const u=x(l),v=y(a)
   const halo=c.createRadialGradient(u,v,0,u,v,74)
   halo.addColorStop(0,'#ffb954be');halo.addColorStop(1,'#fc952700');c.fillStyle=halo;c.fillRect(u-74,v-74,148,148)
   for(let j=0;j<650;j++){
    const q=r()*pi*2,d=122*r()**2
    c.fillStyle=r()<.5?'#ffcd67':'#fffbe1'
    c.fillRect(u+d*C(q),v+.614*d*S(q),1.7,1.7)
   }
  }
 })
}
export function orbit(room,cast,v){
 const r=seed(871),star=texture(3072,1536,(c,w,h)=>{
  c.fillStyle='#030813';c.fillRect(0,0,w,h)
  for(let j=0;j<41;j++){
   const x=r()*w,y=r()*480+510,rad=130+r()*355,g=c.createRadialGradient(x,y,0,x,y,rad)
   g.addColorStop(0,j%2?'#2362b926':'#780e6825');g.addColorStop(1,'#10245100');c.fillStyle=g;c.fillRect(x-rad,y-rad,2*rad,2*rad)
  }
  for(let j=0;j<7400;j++){
   const h1=.4+2.16*r()**6;c.fillStyle=j%3?'#dceaff':'#ffc388';c.fillRect(w*r(),h*r(),h1,h1)
  }
 })
 mesh(room,new T.SphereGeometry(140,64,32),new T.MeshBasicMaterial({map:star,side:T.BackSide,fog:false}),0,0,0)
 const earth=group(room,0,-3.9,-1.81),surface=mat(0xffffff,.683,.117,{map:albedo(false),emissive:0xffe2ab,emissiveMap:albedo(true),emissiveIntensity:.894})
 mesh(earth,new T.SphereGeometry(5.72,144,90),surface,0,0,0)
 const map=texture(2048,1024,(c,w,h)=>{
  for(let i=0;i<150;i++){
   const x=r()*w,y=r()*h
   for(let k=0;k<143;k++){
    const a=k*.044,d=k*.774
    c.save();c.translate(x+d*C(a)+r()*12,y+d*.49*S(a)+r()*13);c.rotate(.25*C(a))
    c.fillStyle='#deeeff1a';c.beginPath();c.ellipse(0,0,1+r()*22,1+r()*3,0,0,2*pi);c.fill();c.restore()
   }
  }
 })
 const cloud=mesh(earth,new T.SphereGeometry(5.747,130,72),mat(0xeaf8ff,.73,0,{transparent:true,map,opacity:.59,depthWrite:false}),0,0,0)
 mesh(earth,new T.SphereGeometry(5.832,104,64),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying float f; void main(){vec4 p=modelViewMatrix*vec4(position,1.);f=pow(1.-abs(dot(normalize(normalMatrix*normal),normalize(p.xyz))),3.);gl_Position=projectionMatrix*p;}',fragmentShader:'varying float f;void main(){gl_FragColor=vec4(.16,.69,1.,1.)*f*1.52;}'}),0,0,0)
 const beacons=cities.map((ll,j)=>{
  const normal=axis(ll),p=group(earth,...normal.clone().multiplyScalar(5.795).toArray())
  p.quaternion.setFromUnitVectors(V(0,0,1),normal)
  const outer=ring(p,hot,0,0,0,.149,.009)
  disc(p,hot,0,0,0,.04)
  for(let d=0;d<4;d++){const b=group(p);b.rotation.z=d*pi/2;box(b,sunny,0,.145,0,.018,.087,.014)}
  bar(p,hot,[0,0,0],[0,0,.433],.008)
  const a=aura(p,0xff2314,0,0,.024,.77,.77)
  return {p,outer,a}
 })
 const fleet=[]
 for(let j=0;j<17;j++){
  const i=j-8,x=1.409*i,y=2.57+.33*C(3*i)-.028*i*i,z=.55+1.33*S(3.21*i+.44)
  const ship=saucer(room,x,y,z,.411+.31*r(),true)
  for(let k=0;k<16;k++){
   const a=group(ship);a.rotation.y=k*pi/8
   box(a,gold,0,.144,.684,.039,.051,.297,.013)
   box(a,blue,0,.11,.881,.148,.029,.055)
  }
  const gun=cyl(ship,hot,0,-.361,0,.04,.244,.069)
  const flash=aura(ship,0xff2713,0,-.473,0,.92,.92)
  fleet.push({ship,gun,flash,j,x,y,z})
 }
 const sun=aura(room,0xffcb69,-7.31,2.19,-7,11,11)
 ball(room,lit(0xfffbe7),-7.31,2.19,-7,.713)
 v.beacons=beacons;v.fleet=fleet;v.earth=earth
 return t=>{
  const u=t-14.67
  earth.rotation.set(-.23,-2.204+.11*u,-.127,'YXZ');cloud.rotation.y=.033*u
  sun.material.opacity=.66+.035*S(5*t)
  beacons.forEach(({p,outer,a},j)=>{
   const f=ease(14.73+j*.068,15.28+j*.068,t);p.visible=f>.007
   p.scale.setScalar(.01+f);outer.scale.setScalar(.149*(1+.153*S(u*8+j)))
   a.material.opacity=.766+.156*S(t*7+j)
  })
  for(const {ship,gun,flash,j,x,y,z} of fleet){
   ship.position.set(x+.114*u,y+.12*S(j+t*2),z-.24*u)
   ship.rotation.set(.071*S(j+t),t*.25+j,-.067*(j-8))
   const aim=ease(14.91+j*.047,15.967+j*.038,t)
   gun.scale.y=.244+.19*aim;flash.material.opacity=aim*(.772+.221*S(16*t+j))
  }
 }
}
