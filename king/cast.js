import {arm,leg} from './anatomy.js'
import {T,V,group,box,cyl,ball,line,ring,mesh,rod,art,pi,tau,ink,navy,glint,gold,cream,red,stroke,diamond,shadow,flat,dot,path,bump,clip,ease,mix,felt} from './studio.js'
const black='#25182f',hair=0x542030,white=0xffedd0
const paint=[0xe7313c,0xffb827,0x34ba8a,0x447bd5,0x922ab8]
function expression(p,who){
 const map=art(512,512,()=>{}),g=map.image.getContext('2d')
 map.minFilter=T.LinearFilter;map.generateMipmaps=false
 const geo=new T.SphereGeometry(1,56,36),v=geo.attributes.position
 for(let i=0;i<v.count;i++){
  let x=v.getX(i),y=v.getY(i)
  geo.attributes.uv.setXY(i,v.getZ(i)<-.001?.008:.5+x*.5,.5+y*.5)
 }
 const head=mesh(p,geo,new T.MeshStandardMaterial({map,roughness:.83}))
 head.scale.set(.645,.596,.58);line(head,.032)
 return function(t,state,look,phase){
  const angry=state==='rage',shock=state==='shock'||state==='cry',laugh=state==='laugh',grin=state==='grin',scared=state==='panic',doubt=state==='doubt',talk=state==='talk',smirk=state==='smirk',shy=state==='shy'
  const blink=(shock||angry||scared)?0:bump((t+phase)%2.48,1.16,.135)
  g.fillStyle='#fff5df';g.fillRect(0,0,512,512)
  for(const d of [-1,1]){
   const x=256+d*82,y=230+4*Math.sin(t*3+phase)+(doubt?14*d:0)
   dot(g,x+d*48,291,30,13,scared||shy?'#ff9481':'#ffbd9a')
   const h=(shock?56:scared||talk?48:smirk?22:34)*(1-.96*blink)
   if(laugh||grin||blink>.79){
    path(g,black,12,[x-32,y+5],[x,y-34,x+32,y+5])
   }else{
    dot(g,x,y,shock?39:31,h+4,black);dot(g,x,y,shock?33:25,Math.max(2,h-3),'#fffefa')
    dot(g,x+look*12,y+(shy?8:0),shock||scared?10:13,Math.min(h,shock?13:18),black)
    dot(g,x+look*12+4,y-6,3.8,4,'white')
   }
   let tilt=angry?26:(shock||scared||shy||talk)?-17:doubt?d*14:smirk?12:3
   const by=y-(shock?80:angry?41:59)+(doubt||smirk?d*16:0)+(talk?Math.sin(18*t)*6:0)
   path(g,who==='king'?'#5d2635':black,who==='king'?18:12,[x-d*37,by+tilt],[x,by-8,x+d*36,by-tilt])
  }
  const y=who==='king'?345:326
  if(laugh||shock||angry||talk){
   const h=laugh?50+9*Math.sin(t*22+phase):talk?12+28*Math.abs(Math.sin(t*17)):angry?26:33
   const w=laugh?63:talk?39:angry?49:26
   dot(g,256,y,w,h,black);g.save();g.clip()
   dot(g,257,y+h,39,h*.57,'#ff6279')
   if(!shock)dot(g,256,y-h,63,h*.41,'#fff')
   g.restore()
  }else if(scared){
   g.beginPath();g.roundRect(210,y-13,92,26,12);g.fillStyle='white';g.fill();g.strokeStyle=black;g.lineWidth=6;g.stroke()
   path(g,black,3,[212,y],[300,y]);for(let i=-1;i<=1;i++)path(g,black,3,[256+i*21,y-12],[256+i*21,y+12])
  }else if(grin||smirk||shy)path(g,black,10,[217,y-5],[256,y+39,301,y-(smirk?22:6)])
  else if(doubt)path(g,black,9,[230,y+6],[247,y-13,278,y])
  else path(g,black,9,[223,y],[288,y+2])
  if(who==='painter'){
   dot(g,111,286,14,6,'#269f98',-.71);dot(g,125,297,21,6,'#16938c',-.71);dot(g,367,322,8,7,'#ef8442')
  }
  if(state==='cry'){
    for(let d of [-1,1]){
     const x=256+d*88
     path(g,'#1d75bf',26,[x,278],[x+8*d,322,x+42*d,348,x+38*d,424])
     path(g,'#70dafe',19,[x,278],[x+8*d,322,x+42*d,348,x+38*d,424])
     dot(g,x+d*23,310+((t*250+phase*11)%50),5,12,'white')
    }
  }else if(scared){
   const y=183+((t*115+phase*60)%108)
   g.beginPath();g.moveTo(405,y-31);g.quadraticCurveTo(369,y+24,405,y+23);g.quadraticCurveTo(432,y+22,405,y-31)
   g.fillStyle='#48c1f6';g.fill();g.strokeStyle='#234377';g.lineWidth=4;g.stroke();dot(g,400,y+4,4,8,'white')
  }
  map.needsUpdate=true
 }
}
export function crown(h){
 line(cyl(h,gold,0,.466,0,.512,.178,.486,48),.024)
 ball(h,felt(0xb91d46),0,.54,0,.453,.245,.455)
 for(let i=0;i<10;i++){
  const a=i*tau/10,k=group(h,Math.sin(a)*.466,.52,Math.cos(a)*.466)
  k.rotation.y=a
  const tip=cyl(k,gold,0,.112,.015,.016,i%2?.235:.36,.164,4)
  tip.rotation.y=pi/4;tip.scale.z=.47
  ball(k,glint,0,i%2?.253:.32,.014,.04)
  diamond(k,0,-.031,.045,.109,i%2?0x00758d:0xa70831)
  ball(k,glint,-.022,-.011,.069,.012)
 }
 for(let y of [.387,.554])ring(h,glint,0,y,0,.496,.021)
}
export function person(scene,who,index=0){
 const root=group(scene),body=group(root),head=group(body,0,1.94,0),hat=group(head)
 const king=who==='king',advisor=who==='advisor',hero=who==='painter',artist=hero||who==='old'
 const base=who==="jester"?0x009b9e:who==="prince"?0x6147b5:who==="priest"?0x252039:king?red:advisor?0x51408c:hero?0x147f87:[0x294873,0x9a2467,0x27855a,0xce6731,0x6254a1][index%5]
 const cloth=felt(base),draw=expression(head,who),puff=king?.49:.395
 const feet=[],arms=[]
 const ground=shadow(root,0,.06,1.92,1.09)
 if(king||advisor){
  for(const side of [-1,1]){
   ball(head,king?hair:0xa69698,.524*side,.015,-.146,.19,.326,.39)
   if(king){
    ball(head,hair,.108*side,-.124,.566,.15,.055,.056).rotation.z=side*.25
    stroke(head,hair,.035,[.15*side,-.122,.57],[.252*side,-.096,.533],[.302*side,-.046,.495])
   }else{
    const l=ring(head,gold,.208*side,.044,.607,.168,.012)
    l.rotation.set(0,.342*side,0)
   }
  }
  if(advisor)rod(head,gold,V(-.061,.046,.662),V(.061,.046,.662),.014)
 }
 if(who==='prince'||who==='jester'||who==='priest'){
  const c=who==='prince'?0x9b3e1e:who==='priest'?0xbeb1ac:hair
  for(let d of [-1,1])for(let j=0;j<3;j++)
   ball(head,c,d*(.573-.018*j),.3-.143*j,-.06,.126,.202,.26)
  if(who!=='priest')for(let j=-2;j<=2;j++)
   ball(head,c,.192*j,.479-.024*j*j,.17,.222,.175,.317).rotation.z=.21*j
  if(who==='prince'){
    crown(hat)
    for(let d of [-1,1])box(body,0x422075,.35*d,.93,-.18,.28,.92,.27,.09)
  }
  if(who==='priest'){
    for(let d of [-1,1])box(body,cream,.17*d,.92,.357,.117,.79,.06,.02)
    box(body,gold,0,.964,.404,.046,.32,.026)
    box(body,gold,0,1.02,.404,.19,.052,.026)
  }
  if(who==='jester'){
   for(let j=-2;j<=2;j++)diamond(body,.139*j,.957,.393-.027*j*j,.14,j%2?0xffb714:0xed2043)
   ball(head,0xf83437,0,-.038,.586,.091,.08,.077)
   line(cyl(hat,felt(0xe52346),0,.472,0,.55,.2,.565))
   for(let y of [.39,.558])ring(hat,gold,0,y,0,.55,.024)
   for(let d of [-1,0,1]){
    const horn=group(hat,.251*d,.5,0)
    const curve=new T.CatmullRomCurve3([V(),V(.16*d,.26,.011),V(.403*d,.35+(d?0:.18),.08),V(.595*d,d?.161:.47,d?.134:.327)])
    const tube=new T.TubeGeometry(curve,22,1,18,false),a=tube.attributes.position
    for(let i=0;i<a.count;i++){
     let u=Math.floor(i/19)/22,o=curve.getPointAt(u),v=V().fromBufferAttribute(a,i).sub(o).multiplyScalar(.229*(1-u)+.023).add(o)
     a.setXYZ(i,v.x,v.y,v.z)
    }
    tube.computeVertexNormals()
    line(mesh(horn,tube,felt(d===1?0xe92148:d?0x079e9e:0xffb50c)),.027)
    const bell=group(horn,...curve.getPoint(1).toArray());bell.name='bell'+d
    line(ball(bell,gold,0,-.08,0,.116));ring(bell,glint,0,-.106,0,.116,.013)
    ball(bell,navy,0,-.154,.079,.022);ball(bell,glint,-.03,-.035,.097,.024)
   }
  }
 }else if(king)crown(hat)
 else if(artist){
  line(cyl(hat,navy,0,.443,0,.517,.12,.52),.032)
  line(ball(hat,cloth,-.088,.55,0,.668,.164,.549),.027)
  ball(hat,navy,-.122,.727,0,.057,.076,.057)
  for(let i=0;i<3;i++)ball(hat,paint[i],.194+.054*i,.584-.016*i,.487-.019*i,.023+i*.007)
 }else if(advisor){
  line(cyl(hat,cloth,0,.519,0,.29,.408,.54),.03)
  for(let y of [.373,.429,.69])ring(hat,gold,0,y,0,y>.5?.303:.486,.022)
  diamond(hat,0,.487,.464,.138)
  const feather=group(hat,.323,.524,.009);feather.rotation.z=-.58
  line(ball(feather,0x69dad1,0,.231,0,.103,.337,.052))
  rod(feather,cream,V(0,-.013,.053),V(0,.475,.045),.011)
 }else{
  for(let i=-2;i<=2;i++)ball(hat,index%2?hair:0x774228,i*.214,.427-.041*i*i,.077,.219,.185,.37)
  line(ball(hat,cloth,0,.524,0,.568,.154,.51))
  ring(hat,gold,0,.469,0,.52,.027)
 }
 // The tunic narrows at the waist and widens over the hips.
 const contour=[[.01,.486],[1,.486],[1.012,.522],[.956,.68],[.854,.77],[.898,.966],[.94,1.155],[.898,1.244],[.693,1.32],[.02,1.32]]
 mesh(body,new T.LatheGeometry(contour.map(([r,y])=>new T.Vector2(r*puff,y)),40),cloth)
 ring(body,navy,0,.504,0,puff,.017)
 cyl(body,0xffbf87,0,1.363,0,.182,.197)

 if(artist){
  box(body,0xf9d497,0,.968,.311,.481,.7,.076,.032)
  for(let i=0;i<8;i++)ball(body,paint[i%5],.153*Math.sin(i*7.9),.72+.062*i,.357,.018+(i%3)*.011,.035,.012).rotation.z=i
  ring(body,hero?0xff9b28:red,0,1.351,0,.309,.079)
  ball(body,hero?0xff9b28:red,.239,1.214,.329,.071,.216,.05).rotation.z=.33
 }else{
  for(let j=0;j<3;j++)ball(body,gold,0,.838+.152*j,puff*(.945-.036*j),.042)
  ring(body,gold,0,.681,0,puff*.956,.032)
  for(let j=0;j<18;j++){
   let a=tau*j/18
   const x=.378*Math.sin(a),z=.356*Math.cos(a),y=1.34-.072*Math.cos(a)
   ball(body,cream,x,y,z,.117,.095,.102)
   if(king&&j%2===0)ball(body,navy,x*1.19,y-.021,z*1.226,.03,.048,.033)
  }
  diamond(body,0,1.246,.471,.153)
  diamond(body,0,1.246,.505,.103,0x138199)
 }
 for(let d of [-1,1]){
  if(king)line(ball(body,cloth,.35*d,.933,-.223,.269,.606,.248))
  feet.push(leg(body,d))
  arms.push(arm(body,d,cloth,puff,king))
 }
 const phase=index*.417+who.length*.119
 const act=function(t,x,z,state,opt={}){
  root.visible=true;root.position.set(x,opt.y||0,z);root.scale.setScalar(opt.scale??1)
  const run=opt.run||0,wave=Math.sin(t*14+phase)*run
  const laugh=state==='laugh'?Math.sin(t*17+phase):0
  const lift=(opt.jump||0)+.136*Math.abs(wave)+.058*laugh
  body.position.y=.016*Math.sin(t*5+phase)+lift
  ground.scale.setScalar(1-Math.min(.69,Math.abs(lift)*.51))
  body.rotation.set(opt.pitch||0,opt.yaw||0,(opt.lean||0)+.039*wave+.044*laugh,'YXZ')
  head.rotation.set((opt.nod||0)+.042*Math.sin(t*5.1+phase)-.093*laugh,opt.turn||0,(opt.tilt||0)+.037*Math.cos(4*t+phase)+.052*laugh,'YXZ')
  head.position.y=1.94+.018*Math.sin(t*6+phase)
  hat.rotation.z=(hero?.144:0)+.034*Math.cos(t*6.1+phase)+.078*wave
  hat.visible=!opt.dropHat
  hat.position.y=(opt.hop||0)+.059*Math.abs(laugh)
  hat.position.x=hat.position.z=0
  if(opt.hatOffset){
   const [x,y,z,roll]=opt.hatOffset
   hat.position.set(x,y+hat.position.y,z)
   hat.rotation.z+=roll
  }
  draw(t,state,opt.look||0,phase)
  for(let j=0;j<2;j++){
   const d=j*2-1
   feet[j].rotation.x=d*wave*.94
   feet[j].rotation.z=d*.021-body.rotation.z*.62
   const target=opt[j?'R':'L']||[d*(.565+.055*Math.sin(t*4+phase)),.785+.09*d*wave,.182+.23*d*wave,'relax',-d*1.29,-.28,d*.81]
   arms[j](typeof target==='function'?target({head,hat,body}):target)
  }
  return body
 }
 return Object.assign(act,{root,body,hat,head,ground,feet})
}
