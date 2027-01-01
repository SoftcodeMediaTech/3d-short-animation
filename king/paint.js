import {T,V,art,group,line,box,rod,ball,shadow,felt,gold,glint,navy,random,dot,flat,path,diamond,pi,tau,clip,ease} from './studio.js'
const brown='#522537',honey='#efaa3a',ruby='#ae1634',light='#ffedb0'
function coronet(g,x,y,angle){
 g.save();g.translate(x,y);g.rotate(angle)
 const pts=[[-160,-118],[-82,-36],[0,-152],[82,-36],[160,-118],[133,33],[-133,33],[-160,-118]]
 path(g,brown,16,...pts);g.fillStyle=honey;g.fill()
 for(let i of [-1,0,1]){
  dot(g,i*160,i===0?-152:-118,19,19,brown);dot(g,i*160,i===0?-152:-118,13,13,light)
  dot(g,i*97,1,15,18,brown);dot(g,i*97,1,11,15,i===0?ruby:'#148593')
 }
 path(g,light,6,[-132,22],[132,22])
 g.restore()
}
function potato(g){
 g.save();g.translate(391,488);g.rotate(-.15)
 const b=[[-122,-198],[-5,-255,193,-174,181,-64],[171,42,261,104,184,201],[135,267,-55,254,-152,212],[-238,149,-211,36,-183,-17],[-154,-72,-192,-158,-122,-198]]
 path(g,brown,23,...b)
 let a=g.createLinearGradient(-140,-140,199,191)
 a.addColorStop(0,'#fbce70');a.addColorStop(.5,'#d99546');a.addColorStop(1,'#ab622a')
 g.fillStyle=a;g.fill()
 const rand=random(555)
 for(let i=0;i<46;i++){
  const x=(rand()-.5)*339,y=(rand()-.5)*373
  if(Math.abs(x)<118&&y<112&&y>-121)continue
  let r=3+rand()*9
  dot(g,x,y+5,r,r*.7,'#ffce77',.48)
  dot(g,x,y,r,r*.75,'#9d552f',.48)
 }
 for(let d of [-1,1]){
  const x=d*77,y=d*19-32
  dot(g,x,y,52,64+d*11,brown,.24*d)
  dot(g,x,y,44,56+d*11,'#fff8dd',.24*d)
  dot(g,x-d*12,y+17*d,14,21,brown);dot(g,x-d*12+4,y+17*d-6,5,6,'#fff')
  path(g,brown,14,[x-34,y-82-d*11],[x-4,y-95,x+35,y-78+d*17])
  dot(g,x*1.42,y+75,34,15,'#bf482b99')
 }
 path(g,brown,13,[-63,91],[-16,52,4,125,58,78])
 path(g,light,7,[-43,187],[53,201,110,169])
 g.restore()
 coronet(g,354,277,-.32)
}
function oldKing(g,amount){
 const bg=g.createRadialGradient(309,284,12,382,478,540)
 bg.addColorStop(0,'#557087');bg.addColorStop(1,'#101226');g.fillStyle=bg;g.fillRect(0,0,768,928)
 const spots=[[125,278,.68],[625,252,.71],[95,524,.73],[641,537,.79],[192,141,.42]]
 for(let j=0;j<spots.length;j++){
  const [x,y,r]=spots[j],q=ease(j*.125,j*.125+.38,amount)
  g.save();g.globalAlpha=q*.89;g.translate(x,y-28*(1-q));g.rotate(.27*Math.sin(3*j+1));g.scale(r,r)
  const halo=g.createRadialGradient(0,0,16,0,0,175)
  halo.addColorStop(0,'#67fce4ae');halo.addColorStop(1,'#319eaa00')
  dot(g,0,0,175,175,halo)
  dot(g,0,0,111,122,'#77c7c7')
  dot(g,0,2,102,114,'#336578')
  dot(g,0,-94,123,38,['#59639b','#aa5557','#3c9b94','#a1684d','#5b6386'][j],-.09)
  for(let d of [-1,1]){
   dot(g,d*44,-15,22,31,'#152336')
   dot(g,d*44,-14,9,17,'#aaffec')
   path(g,'#152336',10,[d*22,-61],[d*67,-44])
  }
  dot(g,0,54,24,36,'#112135')
  g.restore()
 }
 dot(g,382,880,323,263,'#570d2f')
 dot(g,365,848,288,222,'#962041')
 for(let d of [-1,1]){
  path(g,'#eab659',21,[378,797],[392+d*143,826,387+d*202,693])
  for(let j=0;j<5;j++)dot(g,382+d*(40+j*37),692-j*j*4,48,55,'#e6cc9a')
 }
 dot(g,388,448,206,216,'#451b2c')
 dot(g,376,439,177,201,'#f3c485')
 dot(g,352,430,142,181,'#ffe2a4')
 for(let d of [-1,1]){
  const x=379+d*75
  dot(g,x,423,26,36,brown);dot(g,x-6,415,7,9,light)
  path(g,brown,25,[x-d*38,389],[x+d*32,341])
  dot(g,383+d*63,517,79,25,brown,-d*.25)
 }
 path(g,brown,11,[340,575],[402,544,428,577])
 dot(g,379,788,41,49,honey);dot(g,379,787,26,34,'#078a90')
 coronet(g,374,285,.121)
}
function horse(g,q){
 const color='#3b2735'
 g.save();g.translate(0,-16)
 for(let j=0;j<5;j++){
  const x=192+j*86
  const leg=j===4?q:0
  path(g,leg>0?'#de3436':color,17,[x,494],[x-18,573+j%2*24],[x+4,700],[x+42,702])
 }
 path(g,color,19,[127,420],[52,311,37,519,92,550])
 dot(g,323,431,227,114,color)
 dot(g,323,427,214,100,'#d89850')
 path(g,color,17,[425,406],[479,220],[487,148],[535,216],[579,163],[594,251],[690,321,670,360],[632,401,544,361],[534,461])
 g.fillStyle='#d89850';g.fill()
 for(let j=0;j<5;j++)path(g,color,11,[469-j*7,234+j*29],[419-6*j,217+j*30])
 dot(g,543,274,24,27,'white');dot(g,539,268,11,12,color);dot(g,638,336,10,8,color)
 path(g,color,9,[602,346],[617,371,651,366])
 if(q>0){
  g.globalAlpha=q
  g.beginPath();g.ellipse(544,636,58,101,-.18,0,2*pi);g.lineWidth=11;g.strokeStyle='#d6222b';g.stroke()
  path(g,'#d6222b',10,[709,568],[612,605],[635,569],[612,605],[656,614])
 }
 g.restore()
}
export function easel(scene){
 const root=group(scene)
 for(let d of [-1,1])rod(root,0x84402c,V(.78*d,0,-.19),V(.208*d,3.25,-.17),.064)
 rod(root,0x62263a,V(0,.01,-.95),V(0,3.51,-.192),.082)
 shadow(root,0,-.12,2.64,1.12)
 box(root,0x753326,0,.696,.006,2.32,.122,.443,.038)
 const board=group(root,0,1.981,0)
 for(let [w,h,z,c] of [[2.16,2.56,-.052,0x562435],[2.103,2.503,.018,gold],[1.96,2.36,.071,0x8b4827],[1.921,2.321,.106,glint]]){
  box(board,c,0,0,z,w,h,.081,.038)
 }
 for(let d of [-1,1])for(let e of [-1,1]){
  diamond(board,.985*d,1.187*e,.094,.122,glint)
  diamond(board,.985*d,1.187*e,.137,.068,0x18747a)
 }
 // Velvet travels with the easel. Sliding it sideways keeps the sitter
 // hidden until the reveal, without sweeping the easel through the artist.
 const curtains=[-1,1].map(d=>{
  const panel=group(board,0,0,.235)
  box(panel,felt(0x921332),0,0,0,.994,2.34,.056)
  for(let i=-2;i<=2;i++){
   const x=i*.199
   const fold=ball(panel,felt(i%2?0xae1638:0xc32646),x,0,.024,.115,1.57,.068)
   fold.scale.y=1.18
   rod(panel,0xbe2142,V(x,-1.14,.046),V(x,1.14,.046),.072)
  }
  for(const y of [-1.08,-1.035,1.11])box(panel,gold,0,y,.12,1.004,.027,.021)
  box(panel,gold,-d*.479,0,.124,.031,2.335,.021)
  for(let j=-2;j<=2;j++)diamond(panel,j*.189,-.952,.121,.074,glint)
  return {d,panel}
 })
 const map=art(768,928,()=>{}),g=map.image.getContext('2d')
 flat(board,new T.MeshStandardMaterial({map}),0,0,.153,1.84,2.239)
 const grain=art(768,928,(c,w,h)=>{
  const rand=random(824)
  for(let j=0;j<38000;j++)dot(c,rand()*w,rand()*h,rand()*5,.3+rand(),rand()<.5?'#ffefd71f':'#38182e21',-.49)
  c.lineWidth=5;c.strokeStyle='#cf8d5188';c.strokeRect(27,27,w-54,h-54)
 })
 let last=''
 function inked(style,q=1){
  for(const {d,panel} of curtains){
   panel.visible=style==='potato'&&q<.999
   panel.scale.x=1-q
   panel.position.x=d*(.491+q*.529)
   panel.position.z=.235+.087*Math.sin(pi*q)
   panel.rotation.z=.036*d*Math.sin(pi*q)
  }
  if(style==='potato')q=1
  const key=style+q
  if(key===last)return
  last=key
  g.fillStyle='#ffedc6';g.fillRect(0,0,768,928)
  g.save()
  if(style==='circle'){
   g.beginPath()
   for(let i=0;i<=Math.ceil(q*110);i++){
    const a=i/110*5.96,r=221+27*Math.sin(4*a)+17*Math.sin(9*a)+9*Math.sin(15*a)
    g.lineTo(384+Math.cos(a)*r,416+Math.sin(a)*r)
   }
   g.lineWidth=22;g.strokeStyle='#ca2639';g.lineCap=g.lineJoin='round';g.stroke()
   if(q>.92)dot(g,598,328,14,32,'#ca2639')
  }
  if(style==='horse')horse(g,q)
  if(style==='potato')potato(g)
  if(style==='old')oldKing(g,q)
  g.restore()
  g.drawImage(grain.image,0,0)
  map.needsUpdate=true
 }
 return {root,board,inked}
}
