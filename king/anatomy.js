// Body-space targets refer to the palm center. A mirrored hand keeps its radial
// side (thumb) and ulnar side (little finger) distinct in every pose.
import {T,V,group,ball,ring,cyl,box,line,mesh,cream,gold,navy,clip,ease,pi,tau,felt} from './studio.js'
const skin=0xffbc8b, tip=0xffc397, up=V(0,1,0)
const softEdge=new T.MeshBasicMaterial({color:0x6e3239,side:T.BackSide})
const edge=(o,k=.027)=>{const b=new T.Mesh(o.geometry,softEdge);b.scale.setScalar(1+k);o.add(b);return o}

// Loft a continuous skin through the knuckles. Sections have round caps,
// a small flare at each joint, and a narrower distal phalanx.
const digitCache=new Map()
function digit(parent,key,points,width){
 if(!digitCache.has(key)){
  const curve=new T.CatmullRomCurve3(points.map(x=>V(...x)))
  const n=16,m=12,geo=new T.BufferGeometry(),xyz=[],indices=[]
  const {normals,binormals}=curve.computeFrenetFrames(n,false)
  const slices=[]
  for(let k=3;k>0;k--)slices.push([0,-Math.sin(k*pi/6),Math.cos(k*pi/6)])
  for(let k=0;k<=n;k++)slices.push([k,0,1])
  for(let k=1;k<=4;k++)slices.push([n,Math.sin(k*pi/8),Math.cos(k*pi/8)])
  slices.forEach(([i,offset,r],j)=>{
   const t=i/n,rad=width*(1-.17*t+.042*Math.cos(4*pi*t))
   const c=curve.getPointAt(t).addScaledVector(curve.getTangentAt(t),offset*rad)
   for(let l=0;l<m;l++){
    const a=tau*l/m
    const v=c.clone().addScaledVector(normals[i],r*rad*Math.cos(a)).addScaledVector(binormals[i],r*rad*Math.sin(a))
    xyz.push(...v.toArray())
    if(j){
     const u=(j-1)*m+l,b=(j-1)*m+(l+1)%m
     indices.push(u,b,u+m,b,b+m,u+m)
    }
   }
  })
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(indices);geo.computeVertexNormals()
  digitCache.set(key,geo)
 }
 const finger=edge(mesh(parent,digitCache.get(key),tip),.018);finger.name='digit-'+key;return finger
}
function buildHand(p,pose){
 const flat=pose==='spread',relax=pose==='relax',point=pose==='point',cup=pose==='cup',grip=pose==='grip'
 const closed=!flat&&!relax&&!cup
 const root=group(p);root.name='palm'
 edge(ball(root,skin,0,-.004,0,.111,.111,.062))
 ball(root,skin,-.049,-.022,.029,.058,.069,.044).rotation.z=.35
 ball(root,skin,.052,-.014,.019,.054,.081,.041).rotation.z=-.14
 for(let i=0;i<4;i++){
  const x=[-.073,-.023,.029,.076][i], y=[.055,.069,.061,.042][i]
  const length=[.146,.161,.147,.121][i],r=[.0268,.027,.0254,.0227][i]
  const extended=point&&i===0
  const fan=extended?-.045:(flat?1:relax?.38:cup?.28:.055)*[-.245,-.068,.097,.31][i]
  const bend=extended?[.025,.062,.08]:flat?[.03,.105,.188]:relax?[.18,.44,.69]:cup?[.53,1.07,1.52]:grip?[.61,1.99,3.22]:[1.03,2.49,3.76]
  let a=V(x,y,.003),path=[a.toArray()]
  for(let j=0;j<3;j++){
   const theta=bend[j]+(extended?0:i*(flat?.041:.047))
   const step=length*[.44,.315,.245][j]
   a=a.clone().addScaledVector(V(Math.sin(fan),Math.cos(fan)*Math.cos(theta),Math.cos(fan)*Math.sin(theta)),step)
   path.push(a.toArray())
  }
  digit(root,pose+i,path,r)
 }
 // The thumb has two phalanges and opposes the finger pad instead of
 // growing from the row of knuckles.
 const thumb=closed?
  [[-.075,-.043,.025],[-.105,-.006,.068],[-.077,.025,.128],[-.014,.021,.147]]:
  cup?[[-.066,-.043,.021],[-.102,-.001,.063],[-.122,.046,.092],[-.113,.09,.114]]:
  [[-.066,-.046,.021],[-.104,-.014,.042],[-.143,.022,.061],[relax?-.146:-.17,relax?.075:.063,.079]]
 digit(root,pose+'thumb',thumb,.034)
 return root
}
function palm(parent,d){
 const root=group(parent),mirror=group(root)
 mirror.scale.x=d
 const models=new Map()
 // Preserve the pilot's local tool attachment and world-space brush tip.
 const tools=group(parent),brush=group(tools,.086*d,0,.076),palette=group(tools,0,0,.132)
 cyl(brush,0x873819,0,.057,0,.028,.623,.015)
 cyl(brush,gold,0,.356,0,.039,.127,.029)
 line(ball(brush,0x643335,0,.472,0,.052,.11,.05))
 ball(brush,0xe13446,0,.522,0,.047,.081,.046)
 line(ball(palette,0xba6c36,0,0,0,.321,.231,.033),.045)
 for(const [i,c] of [0xe7313c,0xffb827,0x34ba8a,0x447bd5,0x922ab8].entries()){
  const a=.2+i*.72
  ball(palette,c,Math.cos(a)*.222,.142*Math.sin(a),.041,.054,.043,.02)
 }
 ball(palette,0x70302b,-.103,-.068,.033,.061,.042,.018)
 return (pos,kind,angle,tilt,twist)=>{
  tools.position.copy(pos);tools.rotation.z=angle+d*pi/2
  brush.visible=kind==='brush';palette.visible=kind==='palette'
  tools.visible=brush.visible||palette.visible
  if(tools.visible)kind='grip'
  if(!models.has(kind))models.set(kind,buildHand(mirror,kind))
  models.forEach((m,name)=>m.visible=name===kind)
  root.position.copy(pos)
  root.rotation.set(tilt,twist,angle,'ZXY')
  return V(0,-.086,0).applyQuaternion(root.quaternion).add(pos)
 }
}
function align(o,start,end){
 const delta=end.clone().sub(start)
 o.position.copy(start).lerp(end,.5)
 o.quaternion.setFromUnitVectors(up,delta.normalize())
}
function segment(parent,cloth,r1,r2){
 const part=group(parent)
 line(cyl(part,cloth,0,0,0,r2,1,r1,24),.018)
 return (a,b)=>{
  align(part,a,b);part.scale.y=Math.max(.001,a.distanceTo(b)+.006)
 }
}
export function arm(body,d,cloth,puff,king){
 const shoulder=group(body),hand=palm(body,d)
 line(ball(shoulder,cloth,0,0,0,.163,.164,.166),.034)
 if(king)ball(shoulder,gold,.056*d,.09,.013,.204,.077,.17)
 const upper=segment(body,cloth,.138,.105)
 const joint=ball(body,cloth,0,0,0,.108)
 const fore=segment(body,cloth,.106,.082)
 const cuff=group(body)
 line(cyl(cuff,cream,0,0,0,.106,.097,.117),.024)
 ring(cuff,gold,0,-.044,0,.116,.013)
 ring(cuff,gold,0,.044,0,.104,.009)
 const wristSkin=ball(body,skin,0,0,0,.079,.081,.077)
 return function([x,y,z,kind='relax',rot=0,tilt=0,twist=0]){
  const center=V(x,y,z)
  const wrist=hand(center,kind,rot-d*pi/2,tilt,twist)
  const reach=ease(1.4,2.48,y)
  const shoulderPos=V(d*(puff+.047*reach),1.178+.193*reach,.018+.075*reach)
  shoulder.position.copy(shoulderPos)
  const axis=wrist.clone().sub(shoulderPos),dist=axis.length()
  axis.normalize()
  // Two-bone elbow solve. The elbow travels out and down as the hand
  // crosses the torso. A lifted arm clears the oversized head.
  const pole=V(d*(.59+.88*reach),-.97,-.38)
  pole.addScaledVector(axis,-axis.dot(pole)).normalize()
  const length=Math.max(.437,dist*.507)
  const height=Math.sqrt(Math.max(0,length*length-dist*dist*.25))
  const elbow=shoulderPos.clone().lerp(wrist,.51).addScaledVector(pole,height)
  if(reach>0)elbow.x=d*Math.max(d*elbow.x,.78*reach)
  upper(shoulderPos,elbow);joint.position.copy(elbow);fore(elbow,wrist)
  const lower=wrist.clone().sub(elbow).normalize()
  align(cuff,wrist.clone().addScaledVector(lower,-.127),wrist.clone().addScaledVector(lower,-.03))
  wristSkin.position.copy(wrist)
 }
}

export function leg(body,d){
 const pants=felt(0x343050),boot=0x432338
 const root=group(body,.207*d,.545,0)
 const thigh=segment(root,pants,.132,.107)
 const knee=V(.035*d,-.206,.034)
 thigh(V(),knee)
 ball(root,pants,...knee.toArray(),.107)
 const shin=group(root,.039*d,-.293,.017)
 cyl(shin,boot,0,0,0,.115,.234,.094)
 ring(shin,navy,0,.078,0,.113,.022)
 ring(shin,gold,0,.057,0,.117,.007)
 const shoe=group(root,.044*d,-.432,.078);shoe.rotation.y=.117*d
 line(ball(shoe,boot,0,.003,.011,.145,.096,.218),.035)
 ball(shoe,navy,0,-.062,.012,.151,.043,.221)
 box(shoe,gold,0,.051,.166,.092,.049,.029,.009)
 box(shoe,navy,0,.051,.184,.054,.024,.007)
 return root
}
