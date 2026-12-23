import {T,V,group,ball,box,cyl,stroke,art,line,flat,basic,ease,bump,pi} from './king/studio.js'
import {edge,rubber,inox,metal,paint,print,white} from './alloy.js'
import {glow,disc,hoop} from './optics.js'
import {person} from './studio/actors.js'
import {gesture} from './studio/direction.js'
import {actorProbes,solid,checkClearance} from './studio/clearance.js'

const navy=metal(0x102037,.07,.6),reflective=metal(0xe8efdd,.22,.34,{emissive:0x474b44})
function outfit(a,r){
 const shell=metal(r?0xe23d25:0xffb817,.18,.32,{emissive:r?0x360400:0x472100})
 const tape=metal(r?0xff6429:0xffad09,.08,.62,{emissive:r?0x651100:0x522d01})
 const hat=a.hat;hat.clear()
 line(ball(hat,shell,0,.374,-.01,.625,.353,.537),.024)
 line(ball(hat,shell,0,.389,.089,.674,.053,.588),.024)
 ball(hat,navy,0,.423,0,.625,.079,.538)
 for(const d of [-1,1]){
  ball(hat,shell,.189*d,.613,0,.046,.126,.331)
  const phones=group(a.head,d*.607,-.035,0)
  box(phones,navy,0,.19,0,.056,.43,.092,.018)
  ball(phones,navy,0,0,0,.117,.209,.148)
  ball(phones,shell,d*.044,0,.039,.105,.167,.116)
  box(phones,rubber,d*.062,0,.151,.06,.092,.017,.008)
 }
 const badge=group(hat,0,.54,.502)
 line(box(badge,navy,0,0,0,.273,.168,.044,.038),.031)
 print(badge,0,0,.024,.224,.158,r?'08':'12')
 stroke(a.head,navy,.021,[.635,-.082,.099],[.627,-.23,.26],[.508,-.275,.44],[.352,-.27,.478])
 ball(a.head,navy,.318,-.268,.478,.079,.044,.048)
 // Contrasting safety gloves keep the hand arcs readable against dark instruments.
 for(const part of a.body.children){
  if(part.name==='arm')for(const seg of part.children){seg.scale.x=1.19;seg.scale.z=1.19}
  if(part.name!=='hand')continue
  const palm=part.children[0],finger=part.children[1]
  palm.scale.setScalar(.069);palm.material=reflective
  finger.material=reflective;finger.children[0].material=reflective
  finger.scale.set(1.27,1.26,1.27);finger.position.y=.109
 }
 const vest=a.body.getObjectByName('jacket')
 for(const part of vest.children)if(part.name!=='coat')part.visible=false
 for(const d of [-1,1]){
  const pad=group(vest,.234*d,1.027,.327)
  pad.rotation.z=-.14*d;pad.rotation.y=.26*d
  line(box(pad,tape,0,0,0,.229,.642,.149,.072),.034)
  for(const y of [.094,.174])box(pad,reflective,0,y,.076,.196,.049,.016,.006)
  box(pad,navy,0,-.124,.077,.235,.079,.021,.005)
  box(pad,inox,0,-.124,.091,.103,.086,.02,.007)
  box(pad,rubber,0,-.124,.105,.068,.049,.01)
 }
 box(vest,navy,0,.91,.393,.289,.071,.046,.011)
 box(vest,inox,0,.91,.421,.084,.077,.022,.009)
}
const drill=gesture(0,{hold:38}),greet=gesture(2.48,{hold:28}),mount=gesture(9.94,{hold:49}),
 notice=gesture(12.97,{hold:52}),laugh=gesture(15.04,{hold:21}),taunt=gesture(16.09,{hold:41}),
 dive=gesture(18.03,{hold:75}),stop=gesture(24.45,{hold:28}),worry=gesture(27.69,{hold:131}),
 calm=gesture(35.22,{hold:42}),vent=gesture(41.22,{hold:30}),trim=gesture(50.12,{hold:65}),
 win=gesture(58.6,{hold:32}),seal=gesture(61.03,{hold:33}),wave=gesture(69.26,{hold:36})
const scale=.342,deck=.508,seatZ=-.04
export function cockpit(g,r){
 const c=group(g,.42,0,0)
 // Recess the two operators behind watertight frames. The hull stays intact below.
 const dark=metal(0x112338,.18,.48,{emissive:0x102133})
 box(c,edge,0,1.32,-.305,1.404,1.324,.33,.114)
 box(c,dark,0,1.361,-.244,1.212,1.096,.048,.019)
 box(c,rubber,0,1.394,-.188,.484,.802,.12,.055)
 for(const d of [-1,1]){
  box(c,edge,d*.625,1.31,-.012,.17,1.296,.839,.078)
  box(c,rubber,d*.568,1.355,.382,.067,1.055,.047,.019)
  for(let j=0;j<6;j++)disc(c,inox,d*.638,.915+j*.18,.404,.017,.012)
  for(let j=0;j<5;j++){
   box(c,edge,d*.472,1.245+j*.117,-.13,.122,.084,.033,.01)
   disc(c,basic(j===3?0xffaa44:0x6bdaff),d*.472,1.245+j*.117,-.105,.017,.01)
  }
 }
 box(c,edge,0,.808,0,1.398,.337,.812,.067)
 box(c,paint[r],0,1.921,-.009,1.39,.143,.839,.056)
 box(c,rubber,0,2,-.019,1.273,.081,.752,.04)
 box(c,rubber,0,1.852,.382,1.15,.046,.05,.012)
 box(c,white,0,1.918,.416,.48,.096,.013,.006)
 print(c,0,1.918,.425,.401,.087,r?'R–08':'S–12','#122234')
 const window=flat(c,basic(0x84cdff,{transparent:true,opacity:.055,depthWrite:false}),0,1.412,.399,1.11,.894)
 const shine=art(256,256,(ctx,W,H)=>{
  const h=ctx.createLinearGradient(0,0,W,H*.4)
  for(const [u,alpha] of [[0,.3],[.16,.015],[.3,.04],[.31,.12],[.38,.01],[.9,.01],[1,.14]])h.addColorStop(u,'rgba(170,220,255,'+alpha+')')
  ctx.fillStyle=h;ctx.fillRect(0,0,W,H)
 })
 flat(c,basic(0xffffff,{map:shine,transparent:true,depthWrite:false}),0,1.412,.4,1.11,.894)
 const driver=person(c,r?'foreman':'worker',r,{color:r?0xb92218:0x1563ae})
 driver.ground.visible=false;outfit(driver,r)
 const panel=group(c,0,.95,.276)
 box(panel,navy,0,0,0,1.108,.184,.215,.028)
 const key=group(panel,.277,.107,-.076)
 cyl(key,inox,0,0,0,.058,.024)
 const button=cyl(key,basic(0xff6017),0,.025,0,.046,.039)
 const pulse=glow(key,0,.035,.049,.206,0x58ffc7)
 const meter=[]
 for(let j=0;j<13;j++){
  meter.push(box(panel,basic(j>9?0xffad28:0x36ecd1),-.42+j*.049,.031,.119,.03,.047,.008))
 }
 for(let j=0;j<3;j++){
  hoop(panel,inox,.281+j*.091,.026,.121,.031,.005)
  disc(panel,basic(j===0?0xff743a:0xc4f5ff),.281+j*.091,.026,.119,.025,.009)
 }
 const probes=actorProbes('pilot'+r,driver)
 const walls=[solid('console'+r,panel,[1.108,.184,.215]),solid('glass'+r,window,[1.11,.894,.008])]
 function pose(t){
  const cue=r?(t<12.93?mount:t<15?notice:t<16.09?laugh:t<18.02?taunt:t<24.44?dive:t<27.69?stop:worry):
   (t<2.45?drill:t<13?greet:t<20?notice:t<41.18?calm:t<49.9?vent:t<55?trim:t<61?win:t<68.9?seal:wave)
  const v=cue(t),h=v.hand
  const press=[mount,drill,dive,stop,vent,seal,trim].includes(cue)
  const reach=press?h:0,panic=cue===worry?h:0,point=cue===taunt||cue===notice||cue===greet?h:0
  const joy=cue===wave||cue===win?h:0
  const talking=r&&t>=16.29&&t<=18.49
  const beat=(start,len)=>bump(t,start,len)
  const count1=beat(29.38,.6),count2=beat(30.29,.49),count3=beat(30.91,.62)
  const bounce=count1+count2+count3
  const stress=beat(16.31,.37)+beat(16.87,.43)+beat(17.4,.41)+beat(17.99,.45)
  const glance=ease(29.61,29.87,t)-ease(30.61,30.83,t)
  const proud=beat(59.16,.61)+beat(69.79,.5)
  const inspect=beat(2.71,.51)+beat(35.91,.68)
  const scan=beat(10.16,.36)+beat(24.43,.48)+beat(41.28,.66)+beat(50.39,.45)+beat(61.31,.43)
  const gasp=beat(28.67,.69)+beat(30.32,.33)
  const wiggle=Math.sin(22*t)*panic
  const swing=Math.sin(16*t)*joy
  const state=r?(t>=15.07&&t<16.28?'laugh':talking?(stress<.09?'smirk':'talk'):t>=27.88?(t<29.31||gasp>.45?'shock':t<33?'panic':'doubt'):scan>.42||cue===notice?'doubt':t>24.8?'smirk':'grin'):
    (inspect>.48||scan>.31?'doubt':joy>.4||cue===greet?'grin':t<19.4||cue===calm?'smirk':press&&v.eyes>.23?'doubt':'grin')
  const nod=press?.25:cue===notice?.24:cue===laugh?-.2:cue===calm?.16:-.076
  const look=press?.4:r?-.65:.52
  driver(t,0,seatZ,state,{scale,y:deck,seated:true,seatMix:.45,look:look*v.eyes+1.52*glance-.57*inspect,lookY:(press||cue===notice?.74:-.18)*v.eyes+.86*inspect+.51*scan-panic*.53+bounce*.53,
   turn:v.head*(press?.136:r?-.263:.17)+.52*glance-.34*inspect-.076*stress+.049*Math.sin(4.35*t),
   nod:nod*v.head+.142*stress+.21*inspect+.114*proud+.103*scan-.176*bounce+.074*panic,
   lean:(press?-.106:r?.069:-.059)*v.body+.109*(count1-count2+count3)+.032*wiggle-.082*stress+.038*inspect-.04*proud,
   tilt:talking?.123*Math.cos(6*t):-.062*v.head+.057*wiggle+.058*swing+.088*glance,hop:.42*v.hat+.056*bounce+.041*proud,
   L:[-.703-.36*point-.194*stress-.26*panic-.083*wiggle-.12*joy,
     2.114+.48*point+.158*stress-.499*inspect+panic*(.96+.272*Math.sin(t*14))+.27*bounce+.54*(cue===laugh?h:0)+.19*proud,
     .47,point>.62?'point':'relax',.13+.68*inspect+.22*stress],
   R:({body})=>{
    const target=V(.277,1.123-.017*reach-deck,.20-seatZ).divideScalar(scale).sub(body.position).applyQuaternion(body.quaternion.clone().invert())
    const hand=V(.784+.089*joy+.177*swing+.186*panic-.077*wiggle+.094*stress,2.16+1.08*joy+.101*joy*Math.cos(t*16)+panic*(1.086-.25*Math.sin(t*14))-.26*bounce+.152*stress+.18*proud,.461).lerp(target,reach)
    hand.y+=.287*Math.sin(pi*reach);return hand.toArray()
   }})
  button.position.y=.025-.017*reach;button.material.color.set(reach>.91?0x36ffaf:0xff6121)
  pulse.material.opacity=.03+.39*reach
  meter.forEach((o,i)=>{o.scale.y=.35+.58*(1+Math.sin(8*t+i*.68));o.visible=i<8+3*Math.cos(t*3)+2*reach})
 }
 return {pose,check(report){checkClearance(report,[probes],walls)}}
}
