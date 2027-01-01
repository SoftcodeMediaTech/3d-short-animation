import {flowerBox} from './garden.js'
import * as T from 'three'
import {pi,seed,ball,group,bar,box,cyl,ring,sign,label,metal,mat,paint,lit,shadow,texture,text,mesh,batch} from './kit.js'
import {surface} from './lookdev.js'
const ivory=0xd8d1bf,slate=0x435059,bronze=metal(0x916035),steel=metal(0x606772),black=metal(0x233039)
const crimson=paint(0xa32518),zinc=metal(0x86908b),windowGlass=mat(0x364653,.169,.48,{envMapIntensity:1.18})
function pipe(g,c,path,r){
 const pts=path.map(p=>new T.Vector3(...p))
 return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts),18,r,8,false),c,0,0,0)
}
const slateDark=mat(0x2c343c,.72)
export function architectural(g,n,far){
 const edge=far?0xccc2b3:ivory
 // Lower courses, receding mortar joints, dentils, cornice and copper coping.
 const plinth=surface('cement',0xb4a999,3,.19,.94)
 box(g,plinth,0,.212,.055,6.85,.41,.162)
 for(const [y,h,d] of [[.432,.09,.193],[2.745,.057,.143],[2.802,.099,.204],[2.89,.056,.26],[5.285,.085,.164],[5.405,.113,.247],[5.59,.17,.37]])box(g,edge,0,y,.084,6.96,h,d)
 for(let k=-15;k<=15;k++)box(g,edge,.216*k,5.48,.213,.098,.142,.126)
 if(n%2){
  for(let s of [-1,1]){
   for(let j=0;j<13;j++)box(g,0xb8a389,3.338*s,.642+j*.378,.074,j%2?.339:.465,.344,.158)
   for(let j=0;j<17;j++)box(g,edge,.775*s,.582+j*.102,.247,.126,.094,.087)
  }
 }
 for(const d of [-1,1]){
  const x=d*3.123
  cyl(g,zinc,x,2.692,.12,.043,5.31,.043,12)
  for(const y of [.57,2.45,3.25,5.05])cyl(g,slateDark,x,y,.119,.055,.048)
  bar(g,zinc,[x,5.321,.124],[x,5.53,.631],.043)
  bar(g,zinc,[x,.17,.131],[x,.104,.34],.046)
  box(g,slateDark,x,.18,.196,.14,.023,.159)
 }
 box(g,zinc,0,5.474,.795,7.52,.108,.095)
 const rim=surface('cement',0xffedd4,1,.154,.97)
 for(const [y,w] of [[1.56,1.49],[4.22,1.13]]){
  for(const center of y<2?[-2.2,2.2]:[-2.09,0,2.09]){
   const x=center,h=y<2?1.39:1.45
   box(g,rim,x,y-h*.5-.139,.184,w+.4,.113,.262)
   box(g,0x595049,x,y-h*.5-.215,.084,w+.29,.047,.116)
   box(g,rim,x,y+h*.5+.113,.126,w+.342,.136,.209)
   for(const d of [-1,1]){
    box(g,slate,x+d*w*.449,y,.173,.03,h,.037)
    box(g,edge,x+d*w*.235,y,.173,.017,h,.039)
    box(g,edge,x,y+d*.353,.173,w,.022,.041)
   }
   if(y>4&&n%3===0){
    box(g,slateDark,x,y-.718,.355,w+.33,.088,.49)
    box(g,black,x,y-.218,.573,w+.33,.041,.047)
    for(let i=-6;i<=6;i++)cyl(g,black,x+i*.117,y-.46,.57,.012,.53,.012,6)
    for(const d of [-1,1])box(g,black,x+d*.71,y-.217,.339,.031,.043,.49)
   }
   if(y<2&&n===0&&!far)flowerBox(g,x)
   else if(y<2&&n%2===0){
    const planter=group(g,x,y-.74,.335)
    box(planter,0x465650,0,.065,0,w+.08,.173,.25,.016)
    box(planter,0x76827a,0,.143,0,w+.114,.041,.282)
    for(let j=-8;j<=8;j++){
     const u=j*.085
     ball(planter,j%2?0x52662a:0x35481d,u,.193,.012,.105,.109+.052*Math.sin(j*4),.116,true)
     for(let k=0;k<2;k++)ball(planter,j%3?0xd75f3d:0xffdf88,u+.054*k,.288+.035*Math.cos(j*3+k),.083+.032*k,.042,.033,.038,true)
    }
   }
  }
 }
 for(const d of [-1,1]){
  const x=.718*d
  box(g,edge,x,1.26,.218,.159,2.51,.183)
  for(const [y,h,w] of [[.134,.247,.273],[.309,.086,.218],[2.265,.065,.211],[2.381,.153,.247],[2.49,.077,.31]])box(g,edge,x,y,.231,w,h,.242)
  for(let j=-1;j<=1;j++)box(g,0xa7a296,x+j*.046,1.308,.313,.011,1.858,.013)
 }
 box(g,edge,0,2.548,.247,1.946,.092,.385)
}
export function frontDoor(door,g){
 const varnish=surface('timber',0xffaa7c,1.28,2.03,.64,.43)
 box(g,varnish,0,1.168,.232,1.203,2.32,.046)
 box(g,0x291d1e,0,1.167,.26,1.081,2.214,.02)
 // A real interior behind the open door, including a transom and amber-lit hall.
 for(const side of [-1,1]){
  for(let i of [.325,.895])for(let y of [.52,1.65]){
   for(let d of [-1,1]){
    box(door,0x862b23,i+d*.221,y,side*.068,.025,.811,.032)
    box(door,0xe46239,i,y+d*.387,side*.068,.46,.019,.036)
   }
  }
  box(door,bronze,1.092,1.04,side*.064,.102,.272,.038,.012)
  ball(door,bronze,1.092,1.078,side*.117,.058)
  box(door,bronze,.61,1.146,side*.064,.376,.102,.029,.015)
  box(door,0x211f27,.61,1.146,side*.08,.298,.041,.017)
 }
 for(let y of [.19,1.148,2.063])cyl(door,bronze,.028,y,-.004,.032,.154)
 for(let x of [-.49,-.244,0,.244,.49])box(g,bronze,x,2.176,.272,.019,.166,.022)
 for(let i of [-1,1])box(g,bronze,0,2.171+i*.084,.27,1.023,.021,.026)
 box(g,0x343a43,1.131,1.078,.177,.524,.417,.213,.043)
 box(g,0x4a5a62,1.131,1.292,.213,.568,.092,.287,.018).rotation.x=.2
 box(g,bronze,1.13,1.159,.286,.358,.066,.021)
 box(g,0xecdfcd,1.125,1.224,.31,.271,.125,.009).rotation.z=.12
 box(g,0x252934,-1.04,1.854,.31,.236,.421,.092)
 box(g,lit(0xffd58e),-1.04,1.854,.363,.187,.314,.094)
 for(let d of [-1,1])box(g,black,-1.04+.097*d,1.855,.414,.017,.357,.027)
 for(const y of [1.687,1.86,2.024])box(g,black,-1.04,y,.417,.226,.017,.03)
 box(g,black,-1.04,2.078,.31,.298,.048,.27)
 const doormat=surface('timber',0xf1ac83,.67,.49,.8)
 box(g,doormat,0,.022,.364,1.477,.044,.229)
}
export function sidewalks(c,r){
 const pave=surface('cement',0xdbd3c3,1,1,.85,.54)
 const walk=group(c)
 box(walk,0x756c63,0,-.118,1.13,81,.184,6.238)
 for(let i=-25;i<25;i++){
  const x=i*1.62+.076
  for(let j=0;j<4;j++){
   const z=3.291-1.519*j
   box(walk,pave,x,-.046,z,1.609,.091,1.509,.012)
  }
  box(walk,surface('cement',0xe5ddd0,1,.2,.85),x,-.079,4.135,1.608,.155,.21,.013)
  if(i%6===1)box(walk,0xb3964a,x,-.002,4.137,1.605,.012,.195)
  // expansion joints, drain mouths and steel locking pins
  if(i%5===-1||i%5===3){
   const drain=group(walk,x,-.11,4.427)
   box(drain,0x282833,0,0,0,.756,.021,.317)
   for(let j=-7;j<=7;j++)box(drain,steel,j*.047,.015,0,.021,.016,.289)
   for(const d of [-1,1])box(drain,steel,0,.016,.147*d,.756,.02,.026)
  }
 }
 for(const x of [-8.568,-1.568,4.817,12.03,22.06]){
  const cover=group(walk,x,-.114,5.91)
  cyl(cover,slateDark,0,0,0,.319,.032,.319,40)
  for(let i=0;i<5;i++)ring(cover,steel,0,.019,0,.075+i*.055,.006).rotation.x=pi/2
  for(let j=0;j<10;j++)box(cover,steel,0,.018,0,.53,.012,.009).rotation.y=j*pi/10
 }
 // Road paint with depth and distance markers
 for(let i=-3;i<=3;i++){
  const stripe=group(walk,14.7+i*.47,-.104,8.76)
  box(stripe,0xded7bd,0,0,0,.294,.009,6.8)
 }
 for(let k=-4;k<5;k++){
  const p=group(walk,6.09*k+1.7,-.104,4.817)
  for(const d of [-1,1])ring(p,ivory,d*.301,0,0,.151,.019).rotation.x=pi/2
  for(const [x,z,x2,z2] of [[-.3,0,-.09,.137],[-.09,.137,.06,-.018],[.06,-.018,-.3,0],[-.09,.137,.228,.152],[.06,-.018,.228,.152],[.3,0,.18,.215],[-.09,.137,-.118,.22]])bar(p,ivory,[x,0,z],[x2,0,z2],.018)
 }
 // Dried leaves, lost mail, hairline concrete cracks.
 for(let k=0;k<29;k++){
  const x=r()*28-13,z=r()*4
  let a=x,b=z
  for(let i=0;i<8;i++){
   const u=a+(r()-.36)*.169,v=b+r()*.098
   bar(walk,0x716859,[a,.0005,b],[u,.0005,v],.0028);a=u;b=v
  }
 }
 for(const [x,z] of [[-2.86,3.58],[.913,3.913],[3.67,2.14],[7.49,2.218],[9.93,3.63]]){
  const g=group(walk,x,.006,z);g.rotation.y=x
  box(g,0xd5c3a1,0,0,0,.218,.009,.291)
  for(let i=0;i<10;i++)box(g,i===0?0x9d3322:0x6c6256,0,.006,-.1+.021*i,.149+r()*.04,.001,i?.006:.026)
 }
}
export function streetscape(g){
 for(const [x,z] of [[-3.319,4.011],[11.93,3.912],[2.247,14.478],[-8.33,14.614]]){
  hydrant(g,x,z)
 }
 for(let j=-3;j<=3;j++){
  const x=j*12.37-4.85,z=j%2?15.6:15.28
  utilityPole(g,x,z,j%2?15.28:15.6)
 }
 fireEscape(g,8.53,3.479,-.072)
 routeMap(g,5.23,1.445,1.134)
}
export function hydrant(g,x=0,z=0){
  const f=group(g,x,0,z)
  cyl(f,crimson,0,.35,0,.133,.69,.133);ball(f,crimson,0,.692,0,.142,.117,.142)
  for(let y of [.043,.152,.633])cyl(f,crimson,0,y,0,.169,.059)
  cyl(f,black,0,.819,0,.043,.071,.051,6)
  for(const d of [-1,1]){
   cyl(f,crimson,d*.143,.451,0,.095,.189).rotation.z=pi/2
   cyl(f,steel,d*.238,.451,0,.083,.067,.083,8).rotation.z=pi/2
   cyl(f,black,d*.285,.451,0,.041,.04,.041,6).rotation.z=pi/2
  }
  shadow(f,0,0,.81,.65)
}
export function utilityPole(g,x=0,z=0,endZ=z){
  cyl(g,0x51362c,x,3.912,z,.077,7.824,.139,12)
  for(const y of [6.59,7.422])box(g,0x704d39,x,y,z,.158,.142,1.922)
  for(let i=-1;i<=1;i++){
   cyl(g,0x343d43,x,7.56,z+i*.734,.06,.25)
   pipe(g,0x231c22,[[x,7.668,z+i*.734],[x+6.185,6.745-i*.105,(z+endZ)*.5+i*.734],[x+12.37,7.668,endZ+i*.734]],.014)
  }
  cyl(g,steel,x+.19,5.882,z,.201,.647,.201)
  for(const y of [5.573,6.178])cyl(g,zinc,x+.19,y,z,.216,.046)
}
export function fireEscape(g,x=0,yBase=0,z=0){
 const fireEsc=group(g,x,yBase,z)
 for(let j=0;j<2;j++){
  const y=j*2.47
  box(fireEsc,black,0,y,.442,3.31,.086,.9)
  for(let i=-9;i<=9;i++)cyl(fireEsc,black,i*.179,y+.437,.867,.017,.898,.017,8)
  box(fireEsc,black,0,y+.87,.867,3.308,.045,.056)
  for(let d of [-1,1])bar(fireEsc,black,[d*1.485,y-.628,.11],[d*1.485,y,.782],.037)
  if(!j)for(let i=-6;i<=6;i++)box(fireEsc,steel,i*.161,1.221+i*.179,.553,.174,.061,.554)
 }
}
export function routeMap(g,x=0,y=0,z=0){
 const stop=group(g,x,y,z)
 box(stop,black,0,0,0,.796,1.347,.064)
 sign(stop,0,0,.036,.722,1.272,(ctx,w,h)=>{
  ctx.fillStyle='#f4efd9';ctx.fillRect(0,0,w,h)
  ctx.fillStyle='#213d4c';ctx.fillRect(0,0,w,201)
  text(ctx,'WESTSIDE',w/2,113,105,'#ffdc87')
  text(ctx,'ROUTE  08',w/2,297,89,'#173441')
  ctx.lineWidth=13;ctx.strokeStyle='#cf5533'
  for(let i=0;i<8;i++){
   ctx.beginPath();ctx.moveTo(128,379);ctx.lineTo(128,379+110*i);ctx.stroke()
   ctx.fillStyle='#233743';ctx.beginPath();ctx.arc(128,379+110*i,19,0,6.284);ctx.fill()
   ctx.textAlign='left';ctx.font='bold 43px Arial';ctx.fillText(['Northside','Pine Hill','Oak Road','Maple Avenue','West Market','Central Park','Hill Street','Downtown'][i],188,379+110*i)
  }
  text(ctx,'7:00  •  7:30  •  8:00  •  8:30',w/2,h-88,42,'#36374b')
 })
}
let leafMaterial
export function maple(p,x,z,r,rand){
 const g=group(p,x,0,z);g.scale.setScalar(r)
 const bark=surface('timber',0xa6a79b,.62,2.4,.93,.83)
 cyl(g,bark,0,1.251,0,.096,2.51,.191,11)
 for(let j=0;j<6;j++){
  const a=j*pi/3
  bar(g,bark,[.33*Math.sin(a),.028,.323*Math.cos(a)],[0,.401,0],.077)
 }
 const hero=Math.abs(x)<16
 const verts=[],uv=[],norm=[],colors=[],faces=[]
 if(!leafMaterial){
  const map=texture(128,128,c=>{
   c.clearRect(0,0,128,128);c.fillStyle='white'
   c.beginPath();c.moveTo(64,0);c.bezierCurveTo(103,37,123,92,64,127);c.bezierCurveTo(4,104,17,63,64,0);c.fill()
   c.strokeStyle='#c9c9c9';c.lineWidth=3;c.beginPath();c.moveTo(64,128);c.lineTo(64,11);c.stroke()
  })
  leafMaterial=mat(0xe9eda8,.76,0,{map,side:T.DoubleSide,alphaTest:.45,vertexColors:true,name:'foliage'})
 }
 const palette=[0x536b2c,0x4f7525,0x7b9b42,0x758d34,0x8ba341].map(x=>new T.Color(x))
 for(let i=0;i<19;i++){
  const a=i*2.4,l=.382+rand()*1.235,h=4.524-l*.78+rand()*.6
  const bx=l*Math.sin(a),bz=l*Math.cos(a)
  bar(g,bark,[0,1.412+rand()*.85,0],[bx*.72,h-.39,bz*.72],.049)
  bar(g,bark,[bx*.72,h-.39,bz*.72],[bx,h+.13,bz],.028)
  const b=ball(g,[0x344824,0x3c5824,0x63702e][i%3],bx,h,bz,.674,.598,.628,true);b.rotation.z=a
  for(let j=0;j<(hero?146:36);j++){
   const v=rand()*2-1,aa=rand()*pi*2,s=Math.sqrt(1-v*v),rad=.544+.46*rand()
   const n=new T.Vector3(Math.sin(aa)*s,v,Math.cos(aa)*s)
   const pt=new T.Vector3(bx,h,bz).addScaledVector(n,rad)
   const edge=new T.Vector3().crossVectors(n,new T.Vector3(rand()-.5,rand()-.5,rand()-.5)).normalize().multiplyScalar(.049+.048*rand())
   const axis=new T.Vector3().crossVectors(edge,n).multiplyScalar(1.41)
   const k=verts.length/3,co=palette[j%5],f=.93+.27*v
   for(const [u,w] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
    verts.push(...pt.clone().addScaledVector(edge,u).addScaledVector(axis,w).toArray())
    norm.push(...n.toArray());uv.push(.5+.5*u,.5+.5*w);colors.push(co.r*f,co.g*f,co.b*f)
   }
   faces.push(k,k+1,k+2,k,k+2,k+3)
  }
 }
 const geometry=new T.BufferGeometry()
 for(const [k,v,s] of [['position',verts,3],['normal',norm,3],['uv',uv,2],['color',colors,3]])geometry.setAttribute(k,new T.Float32BufferAttribute(v,s))
 geometry.setIndex(faces)
 const canopy=mesh(g,geometry,leafMaterial,0,0,0);canopy.castShadow=hero
 shadow(g,0,0,2.4,1.77)
}
