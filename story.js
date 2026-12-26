import {procession} from './haram.js'
import {T,V,group,box,ball,pi,ease,mix,clip} from './king/studio.js'
import {cameraPath,gesture} from './studio/direction.js'
import {set} from './courtyard.js'
import {team,world,eyewear,neighbours,H,track} from './crew.js'
import {audit} from './checks.js'
import {duration} from './timing.js'
export * from './timing.js'
export {preload} from './textures.js'
export const agoraAssets=true,staticSun=true
export const reviewTimes=[0,.8,1.8,2.68,4,5.7,7.2,8.7,10.61,11.54,12.61,13.72,14.62,15.56,16.56,17.22,18.4,19.9,20.9,22,23.55,24.15,25.4,26.78,27.38,27.78,28.53,29.46,30.4,31.25,33.03,34.12,35.6,37.48,38.99,40.5,42.2,43.54,44.9,45.63,46.16,46.56,47.39,48.55,49.13,49.57,50.1,51.3,52.64,54.16,55.72,56.82,58.2,60.5,62.4,63.83,65,66.6,67.6,68.64,69.33,69.87,70.17,70.62,71.6,72.52,73.46]
export const visualPlan={
 locations:[{name:'Tepi pelataran',at:7.7,detail:'Dua tukang membawa lempeng di area uji terpisah dari jemaah.'},{name:'Masjidil Haram',at:19.4,detail:'Ka’bah, jemaah, dua lapis galeri, menara dan Abraj Al Bait.'},{name:'Jalur uji',at:52,detail:'Dua lajur bersebelahan, meja, palet, kerucut dan sandal yang tertinggal.'}],
 actions:[
 {from:.1,to:2.79,actor:'putih',prop:'marmer',event:'Mengangkat sampel sampai berkilau',contact:'marmer'},
 {from:12.56,to:14.62,actor:'gelap',prop:'batu',event:'Memeriksa dan menaruh batu gelap',contact:'batu'},
 {from:15.42,to:17.49,actor:'putih',prop:'marmer',event:'Menaruh marmer putih',contact:'marmer'},
 {from:26.36,to:28.89,actor:'putih',prop:'kacamata',event:'Menarik kacamata dari helm',contact:'bingkai'},
 {from:69.41,to:70.95,actor:'gelap',prop:'kacamata',event:'Menerima kacamata temannya',contact:'pinjam'}],
 analogy:{from:48.5,to:51.88,actors:['gelap','putih'],objects:['kakiA','kakiB'],contacts:[],activity:'Berpijak di dua jalur yang terkena matahari',fixed:'Sudut datang sinar pada dua bidang sejajar',changed:'Warna dasar tiap sampel',outcome:'Tinggi loncatan tungkai kedua tukang',returnAt:66.41,returnTo:'kacamata',consequence:'Tukang pertama ikut berjalan di jalur putih.'}
}
export const cameraObstacles=[{name:'Ka’bah',center:[0,14.55,-111],size:[34,29.2,34],margin:.2,targetWindows:[[0,17.4],[22,73.51]]},...[-1,1].flatMap(d=>[{name:'Meja '+d,center:[2.9*d,.615,-.57],size:[1.72,1.23,.68],margin:.06},{name:'Palet '+d,center:[4.72*d,.8,.28],size:[2,1.6,1.8],margin:.15},{name:'Pembatas '+d,center:[4.74*d,.55,5.73],size:[.78,1.1,7.4],margin:.1}])]
const keys=[],beats=[]
function K(t,x,y,z,r,az=0,h=0,l=0){keys.push([t,x,y,z,r,az,h,l])}
function B(line,action,reaction,camera){beats.push({at:keys.at(-1)[0],line,action,reaction,camera})}
K(0,1.23,2.44,-4.15,4.31,.24,.22,-.023)
B('Dia justru memilih','Angkat lempeng','Tersenyum melihat kilau','Ikuti sampel')
K(1.55,1.23,2.66,-4.08,3.71,.09,.18)
K(2.85,1.26,2.55,-4.08,3.89,-.12,.09)
K(3.69,1.15,1.98,-4,6.2,-.24,1.2)
K(4.94,.49,.12,1.67,4.45,-.12,3.21)
B('Tanpa alas kaki','Bandingkan lantai','Pantulan melintas di permukaan','Mundur di batas dua jalur')
K(6.24,.04,.22,1.22,4.84,.11,3.75)
K(7.34,0,1.97,-3.7,9.92,.139,1.05)
B('Dua tukang','Berjalan ke meja','Mencari letak sampel','Tracking mundur')
K(8.69,-.12,1.99,-2.7,11.9,.016,.34)
K(10.7,0,2.51,-.97,14.27,-.04,.14)
K(11.76,-.54,2.83,-1.21,12.32,.07,-1.34)
K(12.55,-2.88,2.47,-1.02,4.99,.27,.29)
B('Batu gelap','Memeriksa permukaan','Menaruh batu dengan yakin','Mendekat ke sampel')
K(13.7,-2.9,2.28,-1,4.38,.13,.64)
K(14.54,-2.85,2.23,-.88,5.48,-.07,.75)
K(15.02,.03,2.26,-.89,9.6,0,.95)
K(15.47,2.9,2.39,-1,5.38,.09,.66)
B('Marmer putih','Angkat marmer','Letakkan di meja','Menyapu ke kanan')
K(16.7,2.88,2.38,-1.04,4.25,-.21,.5)
K(17.49,2.89,2.28,-.97,5.21,-.19,.78)
K(17.87,2.29,2.35,-1,7.76,-.105,.66)
B('Seperti yang digunakan di Masjidil Haram','Berangkat dari meja','Jemaah mengitari Ka’bah','Naik dari sampel melewati pelataran')
K(18.37,.81,4.85,-5.5,21,-.046,.47)
K(18.97,0,27.6,-111,131,-.016,-12.3)
K(19.84,0,26.1,-111,127.5,.006,-12.37)
B('Matahari terbit','Mendongak melihat langit','Keduanya melihat arah pantulan','Turun dari menara ke marmer')
K(20.69,.19,24.2,-111,123,.024,-11.93)
K(21.32,.63,3.4,-6.4,15.9,.072,.21)
K(21.9,1.15,.22,1.25,4.75,.16,3.73)
K(22.91,1.14,.64,.65,6.39,-.014,3.64)
K(23.63,0,2.09,-1.12,8.09,.05,.45)
B('Menyipit','Kedua tangan terangkat','Menyipit dan menghindar','Kejar kedua wajah')
K(24.8,0,2.76,-1.14,7.44,-.14,.13)
K(25.68,1.2,2.86,-1.14,4.39,-.13,.04)
K(26.62,1.19,2.96,-1.09,3.63,.11,.04)
B('Kacamata hitam','Raih bingkai di helm','Menurunkan dan merapikan','Dekat pada mata')
K(27.78,1.19,2.98,-1.04,3.5,.18,.18)
K(28.92,1.19,2.87,-1.09,3.42,-.12,-.09,-.027)
K(29.53,-.2,2.58,-1.14,8.13,-.04,.12)
B('Rekannya tertawa','Badan terguncang','Temannya melirik balik','Dorong ke tukang pertama')
K(30.55,-1.17,2.64,-1.12,4.11,.22,.17)
K(31.47,-1.08,2.34,-1.13,5.3,.27,.26)
K(32.81,0,2.15,-.82,8.46,.18,1.17)
K(34.41,0,2.64,-1.11,7.84,-.09,.04)
K(35.12,-.79,1.84,-.53,6.26,-.25,1.09)
B('Nggak menyilaukan','Menunjuk ke bawah','Tersenyum puas','Turun ke lantai gelap')
K(36.77,-1.53,.91,.67,5.42,-.26,3.78)
K(38.25,-1.17,1.34,-.44,6.9,.25,1.32)
K(39.57,-1.15,2.39,-1.18,4.76,.08,-.46)
K(40.43,-1.12,2.53,-1.14,4.48,-.13,-.49)
B('Suhu udara','Melihat matahari','Menyeka dahi','Lebarkan lalu ikuti tatapan ke kaki')
K(41.54,-.06,2.83,-1.15,8.91,.128,-.81)
K(43.99,0,2.79,-1.15,8.42,-.113,-.4)
K(44.75,-1.11,1.94,-1,6.29,-.23,1)
K(45.46,-1.15,.39,-1.02,2.54,-.34,.88)
B('Melepas sandal','Kaki ditarik keluar','Langkah pertama','Lacak pijakan')
K(46.25,-1.16,.29,-.66,2.4,-.29,1.06)
K(47.57,-1.16,.46,.45,2.56,.24,.68)
K(48.36,-1.04,1.89,.35,6.41,.21,.41)
K(48.64,.03,1.94,-.15,9.14,.03,.49)
B('Melompat kepanasan','Meloncat tiga kali','Rekannya berjalan tenang','Ikuti lengkung loncatan')
K(49.19,-.08,2.47,.03,9.23,-.082,.54,-.041)
K(50.4,.88,1.9,.32,8.94,.018,1.04)
K(51.94,1.23,1.94,1.41,9.01,.156,.82)
K(52.97,1.79,1.65,2.24,7.82,.085,.51)
K(53.87,1.69,1.94,2.91,7.9,.035,.13)
K(54.62,1.18,2.07,2.15,9.57,-.14,1.7)
B('Kok bisa','Menunjuk dua permukaan','Perhatikan sinar','Naik di atas jalur')
K(55.6,.58,1.42,5.54,6.63,-.035,7.01)
K(57.94,.59,1.27,5.67,6.83,-.01,7.19)
K(59.35,.59,1.34,5.51,6.97,.036,7.1)
K(61.48,.59,1.43,5.62,6.99,.032,6.99)
K(63.49,.59,1.31,5.36,7.07,.011,7.19)
K(64.56,1,1.7,2.4,9.83,-.21,2.09)
B('Mendekati rekannya','Menyusul sambil menunduk','Mengangkat tangan ragu','Ikuti dari depan')
K(66.46,1.54,2.24,2.96,7.28,-.18,.37)
K(67.46,.68,2.75,2.98,4.16,.18,.21)
K(68.61,1.55,2.66,3,6.67,.084,.22)
B('Pinjam','Mengulurkan tangan','Temannya menyerahkan kacamata','Lacak bingkai ke kiri')
K(69.47,1.64,2.81,3.12,6.41,-.05,.26)
K(70.49,1.51,2.61,3.43,6.91,-.07,.16)
K(71.36,1.5,1.87,4.46,8.14,-.14,.82)
B('Ikut berjalan','Langkah berdampingan','Saling pandang','Mundur di jalur putih')
K(72.36,1.53,1.82,5.81,8.22,.12,1.67)
K(duration,1.54,2.56,7.08,9.4,.018,-.78)
export const shots=beats.map((b,i)=>({...b,short:keys.filter(k=>k[0]>=b.at&&k[0]<=(beats[i+1]?.at??duration))}))
export const indexAt=t=>shots.findLastIndex(b=>b.at<=t)
const S=Math.sin,C=Math.cos,glare=gesture(23.17,{hold:56}),tease=gesture(30.89,{hold:91}),fear=gesture(48.28,{hold:49}),proud=gesture(38.53,{hold:35}),ask=gesture(66.48,{hold:49})
let view
export function build(){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(54,9/16,.23,3500)
 const {fields,lights}=set(room,cast),path=cameraPath(shots,false)
 const workers=fields.map((m,i)=>team(cast,i,m)),[a,b]=workers,pilgrims=procession(cast),crowd=neighbours(cast),g=eyewear(cast),anchors=[]
 function pose(t,index){
  path(camera,t,index);camera.focus=Math.max(2,camera.position.z-trackZ(t))
  const F=(p,q)=>ease(p,q,t),G=(...s)=>H(t,...s)
  const light=1-.55*G(6.65,9.82,20.24,22.28)
  lights[0].intensity=3.02*light;lights[1].intensity=2.51*light
  for(let lamp of lights)lamp.color.set(0xffebd3).lerp(new T.Color(0xffbb73),.79*G(17.86,18.69,20.93,22.17))
  crowd(t);pilgrims(t);anchors.length=0
  const squint=glare(t),laugh=tease(t),hot=fear(t),win=proud(t),shy=ask(t)
  const react=G(19.97,20.43,21.51,22.1),heat=G(40.61,41.25,43.98,44.67)
  const steps=workers.map((a,i)=>track(t,i,a))
  const poses=workers.map((a,i)=>{
   const {x,z,run,plants,jump,swing}=steps[i]
   const d=i?1:-1,rest=i?17.19:14.11
   const lower=F(rest-.62,rest),carry=1-F(rest+.12,rest+.58)
   const lift=i?G(.21,1.1,2.32,3.02)+G(15.32,15.99,16.38,16.65):G(12.51,13.12,13.32,13.56)
   const walkBack=G(i?17.75:17.99,18.31,19.57,20)
   const down=G(3,3.57,6.06,6.68)+G(rest-.8,rest-.41,rest+.26,rest+.65)+G(21.34,22,23.66,24.39)+(i?G(49.45,49.97,51.42,51.8):G(34.66,35.18,38.23,38.74)+G(44.39,44.97,48.12,48.47))+G(54.35,55.16,63.75,64.31)
   const regard=G(6.21,6.71,7.53,8.2)+G(29.05,29.56,34.45,35.05)+G(53.69,54.14,54.5,55)+G(64.11,64.82,68.43,68.94)+G(71.21,71.63,72.71,73.19)
   const flinch=squint.body,adjust=G(26.18,27.04,28.64,29.16),sweat=G(41.32,41.76,43.97,44.58)
   const fade=1-lower,angle=(.069*S(t*4)+.139*lift)*fade
   a.stone.position.set(mix(x,d*2.9,lower),1.64+fade*(.221+.428*lift+.07*run+.061*S(3.14*t)),mix(z+.835,-.57,lower))
   a.stone.rotation.set(-.11*fade-.17*lift,angle,.046*S(3.4*t)*fade)
   const A=t<6?'smirk':t<10?'doubt':t<12.82?'talk':t<19.2?'grin':t<23.32?'doubt':t<25.46?'shock':t<29.31?'smirk':t<30.92?'laugh':t<34.74?'talk':t<38.87?'smirk':t<40.5?'grin':t<42?'doubt':t<45.62?'smirk':t<48.32?'grin':t<48.88?'shock':t<50.87?'panic':t<53.89?'cry':t<54.58?'shock':t<65.24?'doubt':t<67.52?'shy':t<69.22?'talk':t<70.23?'shy':'grin'
   const B=t<.85?'doubt':t<3?'grin':t<7.24?'smirk':t<10.54?'talk':t<15.79?'doubt':t<16.98?'grin':t<20.17?'smirk':t<23.29?'doubt':t<26.99?'shock':t<28.26?'doubt':t<29.7?'grin':t<32.23?'doubt':t<48.62?'smirk':t<49.79?'shock':t<51.12?'smirk':t<53.91?'grin':t<55?'doubt':t<65.6?'smirk':t<68.81?'doubt':t<70.22?'grin':t<71?'smirk':'laugh'
   const state=i?B:A
   const pose={run,jump,plants,stance:.11,yaw:-d*(.37*regard+.018*walkBack)+.036*S(t*3.2+i),lean:.063*S(3.34*t+i*4)+d*.137*flinch+(i?-.08*adjust:.123*shy.body-.128*win.body+.197*hot.body*S(16*t)),pitch:.145*down-.122*flinch-.105*heat+(i?0:.158*shy.body-.112*win.body),
    turn:-d*(.32*regard+.25*walkBack)+.09*S(t*2.57+i)+(i?-.34*G(48.42,48.76,49.29,49.92):.26*G(50,50.52,53.69,54.04)),
    look:-d*regard+.51*S(2.17*t+i)+(i?-hot.eyes:shy.eyes),lookY:down+.33*carry-.99*(heat+react)-flinch,
    nod:.16*down+.088*C(t*4.6+i)+.085*carry-.23*react-.156*heat-.1*squint.head+(i?.12*adjust:-.115*hot.head+.111*shy.head+.11*win.head*S(13*t)),
    tilt:.081*S(t*3.44+i)+d*.188*squint.head+(i?-.118*adjust:.14*shy.head+.122*win.head+.183*hot.head*S(17*t)),
    hop:i?0:win.hat+.068*jump,flush:i?0:.44*G(48.5,48.92,50.94,53.98)+.17*shy.body,squint:t>=23.49&&t<(i?27.83:25.18)}
   const restHands=[-1,1].map(v=>{
    const cover=flinch+(v===d?sweat:0)
    const boast=i?0:win.hand
    const point=(!i&&v===1?laugh.hand:0)+G(34.96,35.61,37.93,38.43)*(!i&&v===-1?1:0)
    const flail=i?0:hot.hand,offer=!i&&v===1?shy.hand:0
    const out=(!i?G(50.53,51.12,53.5,54.06):G(52.2,52.67,53.26,53.71))
    const y=1.56+.135*S(t*4.38+i+v)+.12*v*swing+1.62*cover+1.49*boast+point*(v===1?1.12:-.18)+flail*(1.54+.27*S(t*17+v))+.83*offer+.89*out
    const z=.32-v*swing*.26*(1-walkBack)-.28*walkBack+.35*cover+.23*point*(v>0?1:.15)+.16*offer+.078*flail
    const h=[v*(.608+.197*cover+.23*boast+.48*point*(v>0?1:.21)+.33*flail+.226*offer+.185*out),y,z]
    return h
   })
   a(t,x,z,state,{...pose,L:restHands[0],R:restHands[1]})
   return {pose,state,carry,restHands}
  })
  // One pair of glasses, always present. Lift clear of the hardhat brim before lowering.
  const drop=F(27.14,28.29),pull=G(26.94,27.34,27.97,28.4)
  const swap=F(69.12,69.69)*.5+F(69.91,70.46)*.5
  const p=world(b.head,0,mix(.556,.042,drop),mix(.558,.53,drop)+pull*.232)
  const q=world(a.head,0,.042,.53)
  g.position.copy(p).lerp(q,swap)
  g.position.z+=.485*G(68.94,69.37,70.11,70.59)
  g.position.y-=.34*G(69.13,69.69,69.91,70.4)
  g.quaternion.copy(b.head.getWorldQuaternion(new T.Quaternion())).slerp(a.head.getWorldQuaternion(new T.Quaternion()),swap)
  for(let i of [0,1]){
   const a=workers[i],{x,z}=steps[i],{pose,state,carry,restHands}=poses[i]
   const hands=restHands.map((h,j)=>{
    const d=j*2-1,weight=i?G(26.13,26.98,28.41,29.11)+(j?G(68.49,68.95,69.91,70.26):0):j?G(69.04,69.68,70.63,71.23):0
    const goal=carry>0?world(a.stone,d*.665,0,.068):world(g,(t>68&&!i?mix(-.64,1,F(69.86,70.27)):d)*.511,t>68&&!i?mix(-.183,.041,F(70.15,70.34)):.041,0)
    const w=carry||weight
    if(w>.99999)anchors.push([a.palms[j],goal,carry?(i?'marmer':'batu'):(i?'bingkai':'pinjam')])
    const grip=a.body.worldToLocal(goal.clone()),end=V(...h).lerp(grip,w)
    end.z+=.47*Math.sin(pi*w)*(carry?.38:1)
    const guided=weight>0?V(d*.79,2.16,.91):carry>0?V(d*1.06,1.94,.25):null
    return [...end.toArray(),i||j===0||t<31||t>34.5?'grip':'point',0,0,0,guided,w]
   })
   a(t,x,z,state,{...pose,L:hands[0],R:hands[1]})
  }
  view={workers,g,camera,t}
 }
 function trackZ(t){return t<6?-4.48:t<11?-4.48+3.3*ease(6,11,t):t<45?-1:t<54?mix(-1,2.92,ease(45,54,t)):t<64?5.8:t<70?3:3+(t-70)*1.13}
 const contacts=audit(workers,crowd,camera,g,anchors,pilgrims)
 function compare(){
  return {fixed:lights.map(s=>s.position.clone().sub(s.target.position).normalize().y),changed:fields.map(m=>m[0].userData.tone),outcome:workers.map((a,i)=>track(49.16,i,a).jump)}
 }
 return {room,cast,camera,pose,contacts,compare,subjects:{putih:b,gelap:a,batu:a.stone,marmer:b.stone,kacamata:g,kakiA:a.feet[0],kakiB:b.feet[0]}}
}
export function overlay(g,t,{W,H:height}){
 const {camera,workers,g:shades}=view
 const pt=v=>{let q=v.clone().project(camera);return [(1+q.x)*W/2,(1-q.y)*height/2]}
 const fade=(...q)=>H(t,...q)
 const gold='#ffce3d',ink='#152130'
 function glow(p,r,c,a){
  if(a<=0)return
  g.save();g.translate(...p);g.globalAlpha*=a
  let l=g.createRadialGradient(0,0,0,0,0,r);l.addColorStop(0,c);l.addColorStop(1,c+'00');g.fillStyle=l;g.fillRect(-r,-r,2*r,2*r);g.restore()
 }
 function glint(p,r,w){
  if(w<=0)return
  glow(p,r*1.8,'#fff29b',.86*w)
  g.save();g.translate(...p);g.rotate(.32*t);g.scale(w,w);g.fillStyle='#fff';g.beginPath()
  for(let i=0;i<8;i++){const d=i%2?r*.082:r;g.lineTo(d*C(pi*i/4),d*S(pi*i/4))}
  g.closePath();g.fill();g.restore()
 }
 function badge([x,y],label,color,size){
  g.save();g.font='bold '+size+'px "DejaVu Sans"';g.textAlign='center';g.textBaseline='middle'
  const w=g.measureText(label).width+45;x=Math.max(w/2+25,Math.min(W-w/2-25,x))
  g.fillStyle='#102031e8';g.beginPath();g.roundRect(x-w/2,y-size*.84,w,size*1.65,23);g.fill()
  g.fillStyle=color;g.fillText(label,x,y);g.restore()
 }
 g.save()
 if(t>=18.31&&t<21.51){
  g.save();g.globalAlpha=fade(18.33,18.93,20.87,21.48)
  const sky=g.createLinearGradient(0,0,0,899)
  sky.addColorStop(0,'#4b698a53');sky.addColorStop(.56,'#ffbd9ba1');sky.addColorStop(1,'#ff9c5f00')
  g.fillStyle=sky;g.fillRect(0,0,W,899)
  const sun=pt(V(258,186,-1274))
  glow(sun,463,'#ffb564',.78);glow(sun,189,'#fff8c7',.93);glow(sun,51,'#ffffff',1)
  g.restore()
 }
 if(t<3||t>15&&t<17.8){
  const q=fade(.65,1.55,2.19,2.65)+fade(15.78,16.14,16.56,16.87)
  glint(pt(world(workers[1].stone,-.46+.91*((t<3?t-.63:t-15.76)/(t<3?2:1.2)),.16,.08)),165,q)
 }
 if(t>7&&t<10){g.globalAlpha=fade(7.16,7.4,9.26,9.76);badge([540,217],'Ilustrasi  •  Makkah','#fff1d1',42);g.globalAlpha=1}
 for(let [start,peak,end] of [[4.31,5.32,6.62],[21.35,22.55,23.87]]){
  if(t<start||t>end)continue
  let w=fade(start,peak,peak+.16,end)
  let q=pt(V(1.17,.02,1.38+.36*(t-peak)))
  glow(q,493,'#fffab8',.63*w);glint(q,178,w)
  glint(pt(V(.48,.03,.49)),86,w*w)
 }
 if(t>28&&t<30||t>70&&t<71.63)glint(pt(world(shades,.27,.06,.047)),87,fade(28.34,28.62,28.71,29.08)+fade(70.46,70.75,70.83,71.26))
 if(t>40.5&&t<44.68){
  g.globalAlpha=fade(40.64,41.25,44.01,44.55)
  badge([540,323],'SUHU UDARA','#ffe9b1',37)
  badge([540,450],t<42.86?'☀':'40 °C',t<42.86?gold:'#ff9961',92)
 }
 if(t>47.42&&t<50.98){
  for(let foot of workers[0].feet){
   let p=pt(world(foot,0,0,.08))
   glow(p,142,'#ff5c16',.78*fade(47.43,48.5,50.09,50.71))
  }
 }
 if(t>55&&t<64.25){
  g.globalAlpha=fade(55.08,55.61,63.37,64.08)
  const arrow=(a,b,c,w,phase)=>{
   g.save();g.translate(...a)
   const [dx,dy]=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(dx,dy)
   g.rotate(Math.atan2(dy,dx));g.fillStyle=c;g.lineWidth=6;g.strokeStyle=ink;g.lineJoin='round'
   g.beginPath();g.moveTo(0,-w);g.lineTo(l-w*4,-w);g.lineTo(l-4*w,-2.3*w);g.lineTo(l,0);g.lineTo(l-4*w,2.3*w);g.lineTo(l-4*w,w);g.lineTo(0,w);g.closePath();g.stroke();g.fill()
   g.fillStyle='#fff';g.beginPath();g.arc(((t*1.95+phase)%1)*(l-w*4),0,w*.67,0,2*pi);g.fill();g.restore()
  }
  for(let d of [-1,1]){
   if(d===1&&t<58.26)continue
   g.save()
   if(d>0)g.globalAlpha*=ease(58.26,58.9,t)
   let x=d*1.04
   const point=pt(V(x,0,6)),src=pt(V(x-.74,2.14,5.82)),returnPoint=pt(V(x+.74,2.14,6.18))
   glow(point,186,d<0?'#ff5015':'#acf7ff',.61+.19*S(10*t))
   arrow(src,point,gold,12,.1)
   if(d>0){
    if(t>59.48)arrow(point,returnPoint,'#8aeaff',11,0)
   }else{
    for(let i=0;i<3;i++){
     const u=(t*1.32+i/3)%1
     g.beginPath();g.ellipse(...point,10+125*u,6+55*u,0,0,2*pi);g.strokeStyle='rgba(255,114,34,'+(1-u)+')';g.lineWidth=8;g.stroke()
    }
   }
   badge([point[0],point[1]+113],d<0?'Diserap':t<62?'Dipantulkan':'Lebih sejuk',d<0?'#ffac64':'#92ffff',39)
   g.restore()
  }
 }
 g.restore()
}
