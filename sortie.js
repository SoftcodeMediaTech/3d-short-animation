import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {actor} from './people.js'
import {lights,sky} from './landscapes.js'
import {saucer} from './ships.js'
function airframe(cast){
 const body=group(cast),frame=group(body),silver=worn(0x8392a8,'steel'),stripe=metal(0xd55c2a),rim=metal(0xbccacf)
 silver.name='MAT_fuselage';silver.roughness=.341;silver.metalness=.53
 function plate(p,m,poly,depth,y){
  const path=new T.Shape(poly.map(([x,z])=>new T.Vector2(x,-z)))
  const g=new T.ExtrudeGeometry(path,{depth,bevelThickness:.021,bevelSize:.022,bevelSegments:2})
  mesh(p,g,m,0,y,0).rotation.x=-pi/2
 }
 const lines=[[-4.116,.41,.348],[-3.55,.686,.55],[-2.316,.855,.612],[-.179,1.026,.644],[.87,.814,.602],[2.36,.609,.513],[3.161,.491,.428],[4.454,.243,.249],[5.298,.013,.017]]
 const pts=[],tri=[],uv=[]
 for(let j=0;j<lines.length;j++)for(let i=0;i<=28;i++){
  const [x,w,h]=lines[j],a=2*pi*i/28,k=j*29+i
  pts.push(x,h*C(a),w*S(a));uv.push((x+4.116)/9.414,i/28)
  if(i<28&&j+1<lines.length)tri.push(k,k+1,k+29,k+1,k+30,k+29)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(tri);g.computeVertexNormals()
 mesh(frame,g,silver,0,0,0)
 const plumes=[]
 for(let d of [-1,1]){
  const half=group(frame);half.scale.z=d
  plate(half,silver,[[1.36,.57],[-1.709,3.787],[-2.621,3.69],[-2.26,.39]],.098,-.097)
  plate(half,alloy,[[-2.19,.667],[-2.49,3.58],[-2.237,3.466],[-1.919,.869]],.023,.021)
  plate(half,stripe,[[-1.448,3.404],[-1.719,3.72],[-2.51,3.651],[-2.454,3.322]],.023,.019)
  plate(half,alloy,[[-2.598,.376],[-3.881,2.219],[-4.308,2.144],[-3.918,.372]],.073,-.094)
  const fin=group(half,-2.487,.286,.519);fin.rotation.x=-1.323
  plate(fin,silver,[[.519,0],[-.645,1.449],[-1.37,1.548],[-1.227,0]],.087,0)
  plate(fin,stripe,[[-.549,1.231],[-.664,1.441],[-1.307,1.511],[-1.299,1.31]],.014,.095)
  box(half,dark,.023,-.161,.863,2.322,.627,.534,.087)
  box(half,ink,1.193,-.136,.851,.073,.449,.386,.032)
  for(let j=0;j<6;j++)box(half,alloy,1.237,-.31+.067*j,.846,.04,.019,.377)
  for(let j=0;j<13;j++)disc(half,dark,-1.924+.21*j,.154,.789,.023)
  for(let j=0;j<5;j++)bar(half,j===4?ink:j%2?alloy:rim,[-3.47-.19*j,.008,.341],[-3.68-.19*j,.008,.341],.336)
  bar(half,hot,[-4.456,.008,.341],[-4.49,.008,.341],.258)
  const trail=group(body,-4.443,.008,.341*d)
  ball(trail,sunny,-.621,0,0,.993,.186,.184)
  ball(trail,lit(0xfff9c9),-.231,0,0,.584,.134,.137)
  aura(trail,0xff5921,-.697,0,0,3.853,1.531)
  plumes.push(trail)
  ball(half,d===1?jade:hot,-2.128,.021,3.709,.051)
  const flag=scr(half,-.622,-.061,1.143,.897,.236,'AF  07','#394b63','#fff3ce')
 }
 box(frame,ink,1.444,.497,0,1.917,.207,1.113,.092)
 box(frame,alloy,.886,.716,0,.274,.821,.825,.115)
 // Recessed instrument binnacle, throttles, armoured seat rails and HUD.
 const panel=group(frame,1.986,.667,0)
 box(panel,alloy,0,.062,0,.37,.236,.894,.065)
 box(panel,dark,-.053,.171,0,.317,.157,.723,.053)
 const hud=mat(0x6cffe7,.149,.315,{transparent:true,opacity:.42,depthWrite:false})
 box(panel,hud,-.085,.326,0,.013,.208,.31,.006).rotation.z=-.267
 for(let d of [-1,1]){
  box(frame,zinc,1.376,.634,d*.461,1.25,.123,.084,.034)
  box(frame,dark,1.08,.748,d*.326,.147,.328,.081,.028)
  box(frame,alloy,1.509,.689,d*.348,.571,.119,.125,.017)
  bar(frame,ink,[1.393,.729,d*.301],[1.637,.78,d*.156],.029)
  bar(frame,dark,[1.719,.599,d*.127],[1.734,.764,d*.122],.039)
  ball(frame,hot,1.724,.764,d*.111,.038)
  box(frame,ink,1.504,.582,d*.558,1.498,.079,.031,.014)
  for(let j=-3;j<=3;j++){
   box(frame,j===2?hot:j===-2?jade:rim,1.558+j*.057,.754,d*.346,.026,.014,.051,.003)
   disc(frame,rim,1.545+j*.187,.579,d*.578,.014,.009)
  }
  for(let k=0;k<3;k++){
   const y=.131+.013*C(k)
   bar(panel,rim,[-.218,y,d*(.068+k*.113)],[-.23,y,d*(.068+k*.113)],.048)
   bar(panel,k===1?blue:jade,[-.231,y,d*(.068+k*.113)],[-.235,y,d*(.068+k*.113)],.039)
  }
 }
 box(frame,dark,.948,1.157,0,.149,.341,.439,.056)
 box(frame,alloy,.885,1.174,0,.167,.373,.473,.051)
 box(frame,lit(0xffaf48),.861,1.342,0,.068,.033,.311)
 const pilot=actor(body,6)
 const canopy=group(body,.53,.58,0)
 const bubble=mat(0x69c3fa,.092,.251,{transparent:true,opacity:.219,depthWrite:false})
 ball(canopy,bubble,1.018,.016,0,1.345,.961,.63)
 for(let x of [.347,1.938]){
  const q=ring(canopy,alloy,x,-.002,0,.526,.029);q.rotation.y=pi/2;q.scale.y*=x<1?1.58:1.218
 }
 const wheels=[[-1.47,.919],[-1.47,-.919],[2.598,0]].map(([x,z])=>{
   const leg=group(body,x,-.316,z)
   bar(leg,rim,[0,0,0],[0,-.843,0],.072)
   bar(leg,alloy,[-.476,0,0],[0,-.591,0],.056)
   disc(leg,ink,0,-.834,0,.251,.204);disc(leg,rim,0,-.834,.108,.126,.029)
   return leg
 })
 batch(frame)
 return {body,pilot,run(t,up){
  pilot(t,1.442,0,'focus',{heading:1.57,scale:.772,turn:.452*ease(43.99,44.724,t)-.597,nod:.137*S(t*5),pitch:.11,hands:{L:{target:[.154,1.25,.382]},R:{target:[-.158,1.273,.42]}}})
  pilot.root.position.y=-.272
  canopy.rotation.z=.656*(1-ease(43.803,44.506,t))
  for(const p of plumes)p.scale.x=.21+1.841*ease(44.473,45.277,t)+.141*C(51*t)
  for(const leg of wheels){leg.rotation.z=-1.354*up;leg.visible=up<.927}
 }}
}
export function sortie(room,cast,v){
 sky(room)
 const a=group(room),runway=surface('road',0x838892,18,4,.618),steel=worn(0x426175,'steel',3,2)
 box(a,runway,12,-.198,0,113,.396,32)
 for(let k=-12;k<21;k++){
  box(a,cream,k*3,.005,.023,1.646,.01,.166)
  for(const d of [-1,1]){
   box(a,cream,k*3,.006,6.543*d,2.994,.011,.131)
   cyl(a,dark,k*3,.04,7.116*d,.137,.094)
   ball(a,blue,k*3,.123,7.116*d,.09)
  }
 }
 for(let j=-2;j<5;j++){
  const bay=group(a,j*10.551,0,-14)
  box(bay,steel,0,3.02,0,10.315,6.09,7.021)
  box(bay,dark,0,2.43,3.563,8.831,4.791,.218)
  for(let h=0;h<19;h++)box(bay,alloy,0,.143+h*.247,3.677,8.5,.203,.024)
  for(let d of [-1,1]){
   box(bay,hot,d*4.411,2.422,3.689,.052,4.65,.059)
   for(let k=0;k<5;k++)box(bay,alloy,d*(4.539+k*.113),2.96,3.541,.078,5.913,.074)
   box(bay,zinc,d*2.116,6.831,0,5.729,.143,7.614).rotation.z=-.293*d
  }
  scr(bay,0,5.416,3.567,3.611,.659,'HANGAR   0'+(j+3),'#1f343c','#f8ce74')
  for(let i=-3;i<=3;i++)box(bay,sunny,i*1.315,4.871,3.836,.636,.105,.16)
 }
 for(const i of [-1,1]){
  const tower=group(a,i*13.327,0,-8.941)
  cyl(tower,steel,0,4.071,0,.951,8.171,1.341,8)
  cyl(tower,alloy,0,8.367,0,2.392,.822,1.082,8)
  cyl(tower,mat(0x427089,.213,.629),0,9.458,0,2.791,1.423,2.346,8)
  cyl(tower,dark,0,10.237,0,2.843,.259,2.873,8)
  cyl(tower,ink,0,11.821,0,.046,3.149)
  ball(tower,hot,0,13.441,0,.117)
 }
 for(let i=0;i<23;i++)mesh(a,new T.IcosahedronGeometry(1,1),worn(i%2?0x403b5e:0x634f63,'rock'),(i-7)*6,0,-34+6*S(i),7,9+3*C(i),6)
 batch(a)
 const plane=airframe(cast),ship=saucer(room,48,21,-6,17,true)
 const shade=shadow(cast,0,.009,11.16,8.4,.022,.667)
 lights(room,cast,[[0,3,2.7,0xffbc86,9,7]])
 v.fighter=plane;v.ship=ship
 return t=>{
  const dt=Math.max(0,t-43.871),x=3.6*dt*dt,up=Math.max(0,dt-1.238)
  plane.run(t,ease(45.426,46.207,t))
  const pitch=.382*ease(44.982,46.033,t)
  const ground=1.401*C(pitch)+1.47*S(pitch)
  plane.body.position.set(x,ground+.003+2.71*up*up,0)
  plane.body.rotation.z=pitch
  plane.body.rotation.x=-.234*ease(45.638,46.781,t)
  shade.position.x=x;shade.material.opacity=.684*(1-ease(45.256,46.175,t))
  ship.rotation.y=.233*t
 }
}
const zinc=metal(0x8e9dae)
