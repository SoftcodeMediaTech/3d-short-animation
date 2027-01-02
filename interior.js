import {place} from './environment/index.js'
import {maple} from './environment/district.js'
import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V,tv} from './production.js'
const white=0xffead1,oak=0x854a2e,deep=0x472632,bronze=metal(0xb96b36)
function picture(p,x,y,w,h,index){
 const a=group(p,x,y,-1.13)
 box(a,deep,0,0,0,w+.09,h+.09,.061,.01)
 box(a,white,0,0,.032,w,h,.013)
 sign(a,0,0,.041,w*.88,h*.9,(c,W,H)=>{
  const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,index?'#35547c':'#fe925e');sky.addColorStop(1,index?'#ffc713':'#fff1cc');c.fillStyle=sky;c.fillRect(0,0,W,H)
  c.fillStyle='#ffe9a2';c.beginPath();c.arc(W*.61,H*.37,W*.184,0,2*pi);c.fill()
  for(let k=0;k<4;k++){c.fillStyle=['#b25839','#76424a','#224155','#162638'][k];c.beginPath();c.moveTo(0,H)
   for(let j=0;j<=50;j++)c.lineTo(j*W/50,H*(.45+.132*k+.129*C(.176*j+k*.86)+S(j*1.7)*.022));c.lineTo(W,H);c.fill()}
  for(let j=0;j<7;j++){c.fillStyle='#102438';c.beginPath();const x=(j*.173+.03)*W;c.moveTo(x,H*.55+H*.151*S(j*20));c.lineTo(x-W*.087,H);c.lineTo(x+W*.087,H);c.fill()}
  if(index)text(c,'YOSEMITE',W*.5,H*.896,H*.084,'#ffe4af')
 })
}
// A record collection, with brass spacers and sleeves, fills the side wall
// revealed by the pan to the TV. Keep it clear of the route to the window.
function collection(p,wood){
 const wall=group(p,-3.332,1.715,1.53);wall.rotation.y=pi/2
 for(let j=-1;j<=1;j++){
  const mount=group(wall,j*.948,j===0?.19:0,0)
  box(mount,deep,0,0,0,.85,.85,.061,.014)
  box(mount,white,0,0,.033,.792,.792,.016)
  box(mount,[0x224551,0xba5e31,0x47657b][j+1],0,0,.045,.707,.707,.01)
  disc(mount,ink,0,0,.056,.296,.012)
  for(let k=0;k<6;k++)ring(mount,dark,0,0,.065,.147+.025*k,.0035)
  disc(mount,[0xee8e39,0x48b7ba,0xffc55e][j+1],0,0,.069,.12,.009)
  disc(mount,cream,0,0,.076,.015,.008)
 }
 box(wall,wood,0,-.582,.086,3.02,.06,.231,.012)
 for(let i=0;i<7;i++){
  const book=group(wall,.73+i*.065,-.555,.09)
  if(i===6)book.rotation.z=-.27
  const h=.21+.046*C(i*4)
  box(book,[deep,oak,0x446366,0xdfa755][i%4],0,h/2,0,.057,h,.168,.006)
  for(const y of [.031,.056,h-.026])box(book,cream,0,y,.085,.051,.006,.002)
 }
}
function timepiece(p){
 const dial=group(p,1.575,1.66,-1.135)
 disc(dial,deep,0,0,0,.239,.061)
 disc(dial,white,0,0,.034,.22,.016)
 ring(dial,bronze,0,0,.043,.224,.011)
 for(let j=0;j<12;j++){
  const tick=group(dial);tick.rotation.z=j*pi/6
  box(tick,deep,0,.185,.046,.012,j%3?.022:.042,.006)
 }
 for(const [angle,size,m] of [[1.08,.109,deep],[-1.44,.157,deep],[2.37,.17,0xb93421]]){
  const hand=group(dial);hand.rotation.z=angle
  box(hand,m,0,size*.417,.056,size>.16?.006:.017,size,.007)
 }
 disc(dial,bronze,0,0,.066,.018,.012)
}
export function lamp(p,x,y,z){
 const b=group(p,x,y,z)
 cyl(b,bronze,0,.021,0,.15,.042,.155,40);ball(b,mat(0x266465,.32),0,.124,0,.114,.123,.114)
 cyl(b,bronze,0,.253,0,.018,.37)
 const shade=mat(0xffbc76,.87,0,{emissive:0xffac4e,emissiveIntensity:.64})
 cyl(b,shade,0,.444,0,.173,.316,.257,64)
 for(let j=0;j<44;j++)bar(b,0xffdb90,[.255*C(j*pi/22),.288,.255*S(j*pi/22)],[.173*C(j*pi/22),.598,.173*S(j*pi/22)],.002)
 for(let v of [0,1])ring(b,bronze,0,.286+v*.317,0,v?.174:.257,.006).rotation.x=pi/2
 aura(b,0xff9941,0,.395,0,.99,.86).material.opacity=.35
}
export function interior(room,cast,morning=false){
 const stat=group(room),r=seed(5381),walnut=surface('timber',0xca8d6d,1,.23,.59),pine=surface('timber',0xffe8cb,1,.26,.54),cedar=surface('timber',0xb68564,.8,.12,.63),sand=surface('stucco',0xffd9ac,2,1.6,.83,.32)
 for(let i=0;i<27;i++)for(let j=-2;j<=2;j++){
  box(stat,i%3?walnut:pine,j*2.19+(i%3)*.52,-.053,-1.14+.209*i,2.185,.105,.208,.004)
 }
 for(let d of [-1,1]){
  if(d===1){
   // A short tiled entrance hall opens to the right of the bookcase.
   for(const [z,depth] of [[-.371,2.28],[3.244,1.899]]){
    box(stat,sand,3.45,1.7,z,.14,3.42,depth).castShadow=false
    box(stat,oak,3.354,.103,z,.086,.21,depth)
    box(stat,cedar,3.31,.789,z,.12,.1,depth)
   }
   box(stat,sand,3.45,2.94,1.532,.14,.951,1.542).castShadow=false
   for(const j of [-1,1]){
    box(stat,pine,3.342,1.232,1.532+j*.793,.23,2.489,.12,.017)
    box(stat,sand,5.38,1.384,1.532+j*.989,3.834,2.8,.164)
   }
   box(stat,pine,3.342,2.461,1.532,.238,.143,1.771,.012)
   box(stat,0x4a6075,7.14,1.41,1.533,.088,2.84,2.49)
   box(stat,cedar,5.246,-.058,1.533,3.804,.105,1.943)
   box(stat,0x882c23,3.11,1.179,.721,1.424,2.351,.084,.023)
   ball(stat,bronze,2.558,1.015,.795,.052)
   continue
  }
  box(stat,sand,d*3.45,1.7,1.34,.14,3.42,5.7).castShadow=false
  box(stat,0x6b4233,d*3.35,.104,1.34,.087,.21,5.59)
  for(let i=0;i<14;i++)box(stat,oak,d*3.34,.468,-1.16+i*.43,.081,.65,.035)
  box(stat,cedar,d*3.31,.789,1.36,.12,.099,5.49)
 }
 box(stat,sand,0,1.72,4.25,6.91,3.46,.196)
 box(stat,white,0,3.47,1.52,7,.13,5.67).castShadow=false
 // A real opening in the wall. The neighboring terraces extend beyond it.
 const wall=(x,y,w,h)=>box(stat,sand,x,y,-1.273,w,h,.163)
 wall(1.47,1.7,3.94,3.4);wall(-3.146,1.7,.616,3.4);wall(-1.67,.382,2.34,.764);wall(-1.67,3.057,2.34,.686)
 for(let k=0;k<18;k++)box(stat,cedar,k*.39-3.32,.355,-1.166,.382,.703,.057)
 for(const y of [.069,.652,.708,3.25,3.332])box(stat,y<.72?oak:white,0,y,-1.127,6.83,.086,.103,.013)
 const windowFrame=group(stat,-1.67,1.743,-1.17)
 for(const d of [-1,1]){
  box(windowFrame,white,d*1.16,0,0,.104,2.02,.19,.012)
  box(windowFrame,white,0,d*.966,0,2.38,.098,.19,.012)
  box(windowFrame,white,d*.386,0,.022,.047,1.89,.056)
 }
 for(let i of [-1,1]){
  for(const d of [-1,1])box(windowFrame,white,d*.77,i*.314,.012,.779,.041,.058)
 }
 box(windowFrame,white,0,-.314,.012,.788,.041,.058)
 box(windowFrame,pine,0,-1.01,.067,2.7,.085,.363,.018)
 const glass=group(room,-1.67,1.74,-1.207)
 const pane=mat(0xbee8fc,.063,.3,{opacity:.17,transparent:true,depthWrite:false})
 for(let i of [-1,1])box(glass,pane,i*.765,0,0,.734,1.89,.009)
 box(glass,pane,0,-.637,0,.73,.581,.009)
 for(let j=0;j<4;j++){
  const x=-8.64+j*4.56,z=-8-.42*r()
  box(stat,j%2?surface('brick',0xffdac4,1.8,2):surface('stucco',0xffb776,2,2),x,2.77,z,4.51,5.56,3.16)
  for(let d of [-1,1])for(let y of [1.7,4.2]){
   const a=group(stat,x+d*1.071,y,z+1.6)
   box(a,white,0,0,0,1.268,1.62,.12);box(a,0x375269,0,0,.08,1.12,1.49,.067)
   box(a,white,0,0,.123,.052,1.5,.049);box(a,white,0,.122,.123,1.24,.056,.04)
   box(a,white,0,-.8,.072,1.53,.086,.29)
  }
 }
 maple(stat,-3.07,-4.81,.69,seed(533));maple(stat,.68,-4.95,.805,seed(168))
 const rail=bar(stat,bronze,[-3.16,2.808,-.984],[-.21,2.808,-.984],.023)
 const curtains=[]
 for(let d of [-1,1]){
  const panel=group(room,-1.67+d*1.095,2.788,-.969)
  const geo=new T.PlaneGeometry(.664,2.62,48,24),pos=geo.attributes.position
  for(let i=0;i<pos.count;i++){
   const u=geo.attributes.uv.getX(i),v=1-geo.attributes.uv.getY(i)
   pos.setXYZ(i,(u-.5)*(.662-.318*S(pi*v))+.156*d*S(pi*v),-2.61*v,.076*S(u*10*pi)+.088*v)
  }
  geo.computeVertexNormals()
  const fabric=weave(0xb8492f,5);fabric.side=T.DoubleSide
  mesh(panel,geo,fabric,0,0,0);curtains.push(panel)
  for(let j=0;j<6;j++)ring(panel,bronze,(j-2.5)*.117,0,0,.047,.005).rotation.y=pi*.5
  box(panel,0xe8a653,d*.151,-1.344,.152,.377,.069,.068,.012)
 }
 picture(stat,.508,2.107,1.03,1.389,1);picture(stat,1.569,2.33,.719,.633,0)
 // Built-in shelving and a collection of books, stoneware and records.
 collection(stat,cedar);timepiece(stat)
 const shelf=group(stat,2.701,0,-.859)
 box(shelf,deep,0,1.41,-.244,1.27,2.808,.048)
 for(const d of [-1,1])box(shelf,walnut,d*.619,1.4,0,.084,2.81,.522)
 const colors=[0x923231,0x284b4c,0x53426b,0xecd7ab,0x3d5b76,0xd28834]
 for(let j=0;j<7;j++){
  const y=.112+j*.45
  box(shelf,pine,0,y,0,1.33,.046,.55,.008)
  if(j===2||j===4||j===6){place(room,'hosta',{at:[2.952,y+.023,-.787],seed:3031+j,scale:j===6?.532:.369,yaw:j,variant:j/2})
   for(let n=0;n<4;n++)box(shelf,colors[(n+j)%6],-.271,y+.048+n*.057,.035,.389,.055,.273,.009).rotation.y=.107*S(n*2)
   continue}
  for(let n=0;n<13;n++){
   let h=.221+r()*.148,x=-.515+n*.083
   const book=group(shelf,x,y+.025,.113+r()*.04)
   box(book,colors[Math.floor(r()*6)],0,h*.5,0,.077,h,.22,.008)
   for(let z of [.04,h-.041])box(book,0xe6b864,0,z,.112,.068,.009,.006)
   box(book,cream,0,h*.605,.111,.031,h*.281,.006)
  }
 }
 // Fringe, woven borders and a repeating diamond motif.
 const rug=weave(0xffffff,5)
 rug.map=texture(1536,1024,(c,w,h)=>{
  c.fillStyle='#ae452e';c.fillRect(0,0,w,h)
  for(let i=0;i<8;i++){c.strokeStyle=['#f4bd70','#532a37','#f7dcb5','#752733'][i%4];c.lineWidth=i===2?14:6;c.strokeRect(9+i*11,9+i*11,w-18-i*22,h-18-i*22)}
  for(let j=-1;j<8;j++)for(let k=0;k<11;k++){
   let x=139+k*125+(j%2)*62.5,y=140+j*125
   if(x<105||y<111||x>w-90||y>h-85)continue
   c.save();c.translate(x,y);c.rotate(pi/4)
   for(let a=0;a<4;a++){c.fillStyle=['#672e37','#df9859','#29525c','#edbc6d'][a];let s=[34,29,21,7][a];c.fillRect(-s,-s,s*2,s*2)}
   c.restore()
  }
  for(let j=0;j<1400;j++){c.fillStyle='rgba(42,24,31,'+r()*.146+')';c.fillRect(0,r()*h,w,1)}
 })
 box(stat,rug,0,.014,1.5,4.26,.027,2.63,.012)
 for(let i=0;i<88;i++)for(let d of [-1,1])box(stat,0xe5cfa6,d*2.154,.012,.215+i*.029,.067+r()*.087,.009,.013)
 function table(x,z,w,h,d){
  const a=group(stat,x,h,z)
  box(a,pine,0,0,0,w,.064,d,.028);box(a,cedar,0,-.061,0,w-.08,.074,d-.08,.013)
  for(const i of [-1,1])for(const k of [-1,1])cyl(a,walnut,i*(w*.5-.076),-h*.5,k*(d*.5-.075),.047,h,.032)
  shadow(stat,x,z,w*1.52,d*1.69,.033,.59)
  return a
 }
 const right=table(1.896,.01,.68,.662,.702)
 lamp(right,0,.036,-.057)
 const left=table(-1.993,-.033,.731,.605,.698)
 // The same wheel-thrown terracotta, leaf veins, soil and dew as the porch.
 place(room,'hosta',{at:[-1.962,.637,-.107],scale:.852,seed:3298,yaw:.51})
 const journal=group(left,-.093,.035,.227);journal.rotation.y=-.067
 box(journal,0x294541,0,.014,0,.293,.027,.174,.007)
 box(journal,cream,0,.015,.004,.285,.016,.174)
 box(journal,bronze,-.091,.029,0,.011,.002,.17)
 bar(journal,deep,[-.114,.04,.065],[.088,.04,-.011],.008)
 // A low planter on the sill is on the fixed pane, away from the moving camera.
 place(room,'hosta',{at:[-.874,.7755,-1.06],scale:.418,seed:1123,variant:1})
 shadow(room,-1.97,-.045,.68,.517,.639,.46)
 const top=table(.058,2.923,2.09,.414,.719)
 for(let d of [-1,1]){
  let a=group(top,-.17,.061+(d+1)*.051,.023);a.rotation.y=d*.155
  box(a,0xd29760,0,0,0,.597,.084,.514,.012);box(a,0xffdaa1,0,.043,0,.605,.019,.524,.009)
  for(let i=0;i<9;i++)box(a,0xad392b,-.255+i*.064,0,.261,.034,.052,.005)
 }
 // A hot foil pizza stamp and die-cut lid seam hold up in the remote close-up.
 const stamp=group(top,-.17,.216,.023);stamp.rotation.y=.155
 const mark=sign(stamp,0,0,0,.362,.362,(c,W,H)=>{
  c.translate(W/2,H/2);c.strokeStyle='#972f1f';c.lineWidth=13
  for(const n of [.445,.477]){c.beginPath();c.arc(0,0,W*n,0,2*pi);c.stroke()}
  text(c,'PIZZA',0,.062*H,H*.218,'#972f1f',.776*W)
  text(c,'HOT  •  FRESH',0,H*.221,H*.069,'#972f1f')
  c.beginPath();c.moveTo(-W*.18,-H*.28);c.lineTo(W*.18,-H*.28);c.lineTo(0,-H*.081);c.closePath();c.stroke()
 },0,384);mark.rotation.x=-pi/2
 shadow(top,.469,-.036,.433,.574,.033,.43)
 const mug=group(top,-.757,.034,-.031);cyl(mug,cream,0,.108,0,.094,.211,.082,48);cyl(mug,deep,0,.213,0,.087,.004)
 ring(mug,cream,.102,.117,0,.059,.017)
 for(let j=0;j<4;j++){
  if(morning&&j!==1)continue
  const a=group(stat,j===0?1.263:j===1?-.824:-1.52+r()*.56,j===1?.452:.034,j===0?1.24:j===1?2.772:1.45+r()*.36)
  if(j===2){a.rotation.z=pi/2;a.position.y=.11}
  cyl(a,j%2?0xb93421:0x3b8178,0,.117,0,.068,.212,.068,36)
  cyl(a,alloy,0,.224,0,.059,.009)
  for(const y of [.017,.211])ring(a,alloy,0,y,0,.063,.006).rotation.x=pi/2
  box(a,cream,0,.126,.068,.085,.037,.005).rotation.z=.45
 }
 if(!morning)for(let i=0;i<21;i++)ball(stat,i%3?0xffebd0:0xd9954b,-1.59+r()*.786,.045+r()*.015,.844+r()*.99,.02+r()*.025,.019+r()*.013,.028,true)
 const credenza=table(.15,3.832,2.85,.53,.547)
 for(let d of [-1,1]){
  box(credenza,walnut,d*.69,-.26,0,1.351,.374,.48,.035)
  box(credenza,gold,d*.69,-.217,-.248,.199,.031,.022,.01)
 }
 const screen=tv(room,.15,1.31,3.774,2.09,1.181);screen.a.rotation.y=pi
 for(let s of [room,cast]){
  const bounce=new T.PointLight(0xffe7ba,1.87,3.8,1.48)
  bounce.position.set(-1.476,2.22,-.791);s.add(bounce)
  const bulb=new T.PointLight(0xff9239,1.42,3.3,1.74);bulb.position.set(1.87,1.16,.103);s.add(bulb)
  const radiant=new T.PointLight(0x96d8ff,.76,3.8,1.75);radiant.position.set(.2,1.05,1.54);s.add(radiant)
 }
 batch(stat)
 return {curtains,glass,screen}
}
