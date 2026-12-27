import {T,box,cyl,group,art,flat,random,pi,ring} from './king/studio.js'
import {enamel,lumber} from './outside.js'

// Limestone veneer with staggered bed joints, weathered returns and drip stains.
export function ashlar(){
 const r=random(518),map=art(1024,512,(g,w,h)=>{
  g.fillStyle='#85786b';g.fillRect(0,0,w,h)
  for(let j=0;j<8;j++)for(let i=-1;i<8;i++){
   const x=i*128+j%2*64,y=j*64
   g.fillStyle=['#d4c4aa','#cbbcaa','#d7c7b0','#e0cdb3'][~~(r()*4)]
   g.fillRect(x+1,y+1,126,62)
   g.fillStyle='#fff6e090';g.fillRect(x+2,y+2,124,2)
   g.fillStyle='#47372436';g.fillRect(x+1,y+60,126,3)
   for(let n=0;n<16;n++){
    g.fillStyle='#71553e0b';g.fillRect(x+118*r(),y+3,2+6*r(),48*r())
   }
  }
  for(let i=0;i<54000;i++){
   g.fillStyle=i%2?'#664f3f1f':'#fff8d834';g.fillRect(r()*w,r()*h,3*r(),2*r())
  }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(1.76,1.48)
 return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.044,roughness:.85})
}
export function pane(){
 const r=random(247),map=art(512,512,(g,w,h)=>{
  const grad=g.createLinearGradient(0,0,0,h)
  grad.addColorStop(0,'#87b2d5');grad.addColorStop(.65,'#eef7fc');grad.addColorStop(1,'#b9cda6')
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  for(let i=0;i<42;i++){
   const x=r()*w,y=286+r()*153
   for(let j=0;j<65;j++){
    g.fillStyle=['#5575564f','#94ad615e','#5769474a','#d4da9358'][~~(r()*4)]
    g.beginPath();g.arc(x+78*r(),y+78*r(),4+13*r(),0,pi*2);g.fill()
   }
  }
  const rim=g.createRadialGradient(256,265,78,256,265,342)
  rim.addColorStop(0,'#ffffff19');rim.addColorStop(.75,'#2d303618');rim.addColorStop(1,'#282c4199')
  g.fillStyle=rim;g.fillRect(0,0,w,h)
 })
 return new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0x969aa3,metalness:.12,roughness:.23})
}
export function blinds(w,d){
 const rail=0x69594a
 for(let j=0;j<(d>0?10:7);j++)box(w,0xe0d8c3,0,.982-.102*j,.248,2.07,.018,.139).rotation.x=-.52
 for(const a of [-1,1])cyl(w,rail,a*.665,.5,.282,.008,1.067,.008,6)
 box(w,rail,0,1.087,.237,2.29,.125,.19)
 box(w,0xebdfc4,0,-1.15,.259,2.31,.102,.394)
}
export function municipal(p){
 const brass=enamel(0xbe995b,.42,.68),glass=pane()
 // Cap flashings, string courses, dentils and rain water leaders.
 for(const [y,z,d] of [[6.43,.434,.51],[8.99,.435,.53],[9.489,.49,.82],[9.671,.61,.86]])box(p,0xb8a78e,0,y,z,24.3,.147,d)
 for(let k=-33;k<=33;k++)box(p,0xeee1ca,k*.355,9.464,.738,.187,.239,.355)
 for(const d of [-1,1]){
  cyl(p,0x5b6260,d*12.139,4.787,-.061,.091,9.517)
  for(let j=0;j<5;j++)cyl(p,0x3a4043,d*12.139,1+j*1.92,-.061,.119,.102)
  for(let i=0;i<6;i++)box(p,0xe6d5bd,d*11.461,.513+i*.944,.289,1.12,.858,.145)
  for(let y of [.59,5.86])box(p,0xdfd0b8,d*10.293,y,.427,2.71,.175,.42)
  for(let z of [-2.3,-6.79,-11.32,-15.33]){
   box(p,glass,d*11.489,4.91,z,.078,5.39,3.07)
   for(let j=0;j<9;j++)box(p,0xd6d1bf,d*11.333,7.38-.173*j,z,.19,.041,3.11).rotation.z=d*.56
  }
 }
 // Sun through transom and muntins, contact falloff under the cabinetry.
 const occlusion=art(1024,768,(g,w,h)=>{
  for(const [x,y,tx,ty] of [[0,0,163,0],[w,0,w-163,0],[0,0,0,161],[0,h,0,h-91]]){
   const a=g.createLinearGradient(x,y,tx,ty);a.addColorStop(0,'#251708d9');a.addColorStop(1,'#32180500')
   g.fillStyle=a;g.fillRect(0,0,w,h)
  }
  for(let i=0;i<2;i++){
   g.save();g.transform(1,-.14,.21,1,631,241+i*203)
   g.shadowBlur=18;g.shadowColor='#fff8da61';g.fillStyle='#ffebbb46'
   for(let k=0;k<3;k++)for(let j=0;j<4;j++)g.fillRect(k*85,j*33,79,29)
   g.restore()
  }
 })
 const shade=new T.MeshBasicMaterial({map:occlusion,transparent:true,depthWrite:false})
 flat(p,shade,0,.025,-8.4,23.8,16.8).rotation.x=-pi/2
 for(const d of [-1,1]){
  const frame=group(p,d*5.075,3.29,-16.584)
  box(frame,lumber(),0,0,0,.992,1.361,.132)
  box(frame,brass,0,0,.081,.893,1.27,.046)
  const decree=art(256,320,g=>{
   g.fillStyle='#f7ebd7';g.fillRect(0,0,256,320);g.fillStyle='#322a1e'
   g.font='bold 21px DejaVu Serif';g.fillText('CHARTER',64,57)
   for(let k=0;k<17;k++)g.fillRect(27,84+k*9,195-k%6*4,2)
   g.fillStyle='#a43423';g.beginPath();g.arc(67,262,18,0,2*pi);g.fill()
  })
  flat(frame,new T.MeshStandardMaterial({map:decree}),0,0,.108,.792,1.159)
 }
}
export function archive(rack){
 const spine=art(256,512,(g,w,h)=>{
  const a=g.createLinearGradient(0,0,w,0)
  for(const [x,c] of [[0,'#17110d99'],[.14,'#feeee03d'],[.81,'#ffffff00'],[1,'#17100ba9']])a.addColorStop(x,c)
  g.fillStyle=a;g.fillRect(0,0,w,h)
  for(let y of [22,34,419,431]){g.fillStyle='#cbac71';g.fillRect(8,y,241,4)}
  g.fillStyle='#e1d8c7';g.fillRect(31,79,194,133)
  g.fillStyle='#483627';g.font='bold 34px DejaVu Serif';g.fillText('RECORD',39,126)
  for(let j=0;j<3;j++)g.fillRect(59,148+j*16,136,4)
  for(let [radius,col] of [[26,'#d0c6a5'],[20,'#241916']]){
   g.fillStyle=col;g.beginPath();g.arc(128,331,radius,0,2*pi);g.fill()
  }
 })
 const label=new T.MeshStandardMaterial({map:spine,transparent:true,depthWrite:false})
 const geo=new T.PlaneGeometry(.213,1),bindings=new T.InstancedMesh(geo,label,126)
 let n=0
 for(let d of [-1,1])box(rack,lumber(),d*2.591,3.183,.605,.143,6.35,.442)
 for(let y of [.244,6.127,6.283])box(rack,lumber(),0,y,.484,5.47,.175,.831)
 rack.add(bindings)
 return (x,y,h)=>bindings.setMatrixAt(n++,new T.Matrix4().makeScale(1,h,1).setPosition(x,y,.763))
}
