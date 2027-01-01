import {T,V,group,ball,box,rod,cyl,flat,ring,cream,red,gold,glint,art,random,pi,tau,clip,mix,ease,bump,basic,shadow,palace} from './studio.js'
import {lightSet} from '../src/finishes.js'
import {person} from './cast.js'
import {easel} from './paint.js'
import {lens} from './lenses.js'
import {shots} from './beats.js'
const point=(x,y,w=.36,turn=0)=>[x,y,w,'point',turn]
const open=(x,y,w=.37,turn=0)=>[x,y,w,'spread',turn]
const brush=(x,y,turn,w=.432)=>[x,y,w,'brush',turn]
const tray=(x,y,roll=-.19)=>[x,y,.5,'palette',roll]
export function build(wide=false){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(46,wide?16/9:9/16,.04,40)
 room.background=new T.Color(0x705776)
 room.fog=new T.FogExp2(0xffd396,.034)
 const throne=palace(room)
 lightSet(room,'room');lightSet(cast,'stage')
 const people=[]
 function make(role,i=0){
  const mount=group(cast),act=person(mount,role,i)
  people.push(mount)
  return (...args)=>{mount.visible=true;return act(...args)}
 }
 const king=make('king'),hero=make('painter'),minister=make('advisor')
 const artists=[0,1,2].map(j=>make('old',j))
 const court=[0,1,2,3,4,5,6,7,8].map(j=>make('guest',j))
 const frame=easel(cast),e=frame.root
 const medal=group(cast)
 for(const s of [-1,1])box(medal,red,s*.056,-.123,-.021,.088,.21,.034).rotation.z=s*.35
 ball(medal,gold,0,0,0,.159,.159,.039)
 ball(medal,0xa04218,0,0,.022,.128,.128,.033)
 for(let i=0;i<5;i++){
  const a=i*tau/5
  box(medal,glint,.044*Math.sin(a),.044*Math.cos(a),.067,.042,.107,.017).rotation.z=-a
 }
 const lost=group(cast)
 ball(lost,0x254475,0,0,0,.45,.094,.38)
 ball(lost,0x1a1732,0,.111,0,.064)
 const orphan=group(cast)
 cyl(orphan,0xa65221,0,0,0,.023,.68)
 cyl(orphan,gold,0,.31,0,.038,.13)
 ball(orphan,0x643335,0,.413,0,.047,.102,.049)
 const specks=group(cast),rand=random(662)
 const sparks=Array.from({length:80},(_,i)=>[ball(specks,basic(i%3?0xffdc77:0x85f9e2),0,0,0,.012+rand()*.029),rand(),rand(),rand()])
 const lamps=cast.children.filter(c=>c.isLight)
 function direct(t,index){
  const keys=lens(t,shots[index],wide)
  let j=keys.findIndex(v=>v[0]>=t)
  if(j<0)j=keys.length-1
  j=Math.max(1,j)
  const a=keys[j-1],b=keys[j],q=clip((t-a[0])/(b[0]-a[0])),v=a.map((x,i)=>mix(x,b[i],mix(q,ease(0,1,q),.71)))
  const [,x,y,z,d,orbit,dy,roll]=v
  const shake=bump(t,.76,.235)+bump(t,9.93,.235)+bump(t,24.71,.35)+bump(t,29.49,.81)*.63
  camera.position.set(x+d*Math.sin(orbit),y+dy,z+d*Math.cos(orbit))
  camera.lookAt(x+.023*shake*Math.cos(t*99),y+.028*shake*Math.sin(t*114),z)
  camera.rotateZ(roll+.011*shake*Math.sin(t*133))
  camera.updateMatrixWorld()
 }
 function pose(t,index){
  const shot=shots[index][1]
  direct(t,index)
  for(const mount of people)mount.visible=false
  medal.visible=e.visible=lost.visible=orphan.visible=specks.visible=false
  const haunted=shot==='haunted'||shot==='ominous'||shot==='vanish'
  throne.visible=['banish','hire','alarm','appoint','laugh'].includes(shot)
  room.fog.color.set(haunted?0x584071:0xffd396)
  lamps[1].color.set(haunted?0x9de9fc:0xffe2b0)
  lamps[2].color.set(haunted?0x83ffd9:0xffda80)
  function painting(x,style,k=1,yaw=0){
   e.visible=true;e.position.set(x,0,0);e.rotation.set(0,yaw,0)
   frame.board.rotation.z=0;frame.inked(style,k)
  }
  switch(shot){
   case 'banish':{
    const aim=ease(.48,.84,t),down=ease(1.41,2.26,t),snap=bump(t,.56,.45)
    king(t,.34*aim,0,t<.57?'doubt':t<1.55?'rage':'smirk',{
     look:-1,turn:-.23*aim,tilt:-.14+.27*aim,lean:.105*aim-.137*snap,hop:.168*snap,
     L:point(-.38-.73*aim,1.001+.48*aim+.188*snap-.29*down,.5,-.34+.29*aim),
     R:open(.48+.176*snap,1.16+.31*snap,.372,.55)
    })
    for(let j=0;j<3;j++){
     const u=ease(1.36-.065*j,2.51-.09*j,t)
     const x=-1.07-j*1.21-4.57*u+.12*bump(t,.81+.12*j,.32)
     artists[j](t,x,.09-j*.29,t<1?'doubt':'cry',{run:u>0?1:0,yaw:-.41,turn:.81,look:1,scale:.82,lean:.21,hop:.131*bump(t,1.03+j*.095,.32),jump:.113*bump(t,.88+j*.083,.34),L:tray(-.53,.89),R:brush(.61,1.44+.193*Math.sin(t*15+j),-.21+.43*Math.cos(12*t))})
    }
    break
   }
   case 'hire':
   case 'appoint':{
    const appoint=shot==='appoint',a=appoint?11.2:2.63
    const q=ease(a+.08,a+.62,t),jump=bump(t,a+.47,.42),acc=bump(t,a+.65,.66)
    const award=appoint?ease(11.65,12.15,t):0,retract=ease(12.24,12.74,t)
    if(appoint){
     medal.visible=true
     medal.position.set(-.18+.91*award,1.09+.19*award+.46*bump(t,11.65,.51),.634)
     medal.rotation.set(0,-.19*award,-.43*(1-award)+.19*bump(t,12.14,.38))
     const gasp=ease(11.83,12.18,t)
     minister(t,2.21,-.59,gasp>.35?'cry':'doubt',{scale:.9,look:-1,yaw:-.44,turn:-.18,lean:-.11*gasp,hop:.18*bump(t,12.03,.61),L:open(-.56,1+.51*gasp,.36,-.64),R:open(.55,1+.63*gasp,.28,1.11)})
    }
    king(t,-.84,.023,appoint?'smirk':'grin',{yaw:.31,look:1,lean:-.102*q,tilt:-.147*q,nod:.26*acc,R:appoint?open(.52+.69*(award-retract),1.09+.19*award+.46*bump(t,11.65,.51)-.43*retract,.59+.39*(award-retract),.04):point(.49+.29*q,1.005+.49*q+.12*jump,.409,.12),L:open(-.537,1.078,.175,-.53)})
    const recipient=hero(t,.835+.59*(1-q),.16,t<a+.58?'shock':appoint?'grin':'shy',{yaw:-.246,turn:.072,look:-1+award,hop:jump*.19,lean:.148*acc,jump:.135*jump,nod:.27*acc+.29*bump(t,12.16,.53),L:tray(-.397,.94),R:brush(.473,1.09+.35*q+.086*Math.cos(t*8),-.82+.62*q)})
    if(appoint){
     medal.position.lerp(recipient.localToWorld(V(-.11,1.108,.45)),award)
     medal.quaternion.slerp(recipient.getWorldQuaternion(new T.Quaternion()),award)
    }
    break
   }
   case 'doodle':{
    const q=ease(3.97,5.099,t)
    painting(.23,'circle',q)
    const a=q*5.96,r=221+27*Math.sin(4*a)+17*Math.sin(9*a)+9*Math.sin(15*a)
    const x=.23+(Math.cos(a)*r)*1.84/768,y=1.981+(48-Math.sin(a)*r)*2.239/928
    // Keep the red tip over the end of the wet stroke.
    const u=ease(5.11,5.42,t)
    const rot=-.81-.31*u,tipX=.086*Math.cos(rot)-.566*Math.sin(rot),tipY=.086*Math.sin(rot)+.566*Math.cos(rot)
    hero(t,-1.169,.363,q<.92?'doubt':'panic',{turn:.61,look:1,forward:.18,L:tray(-.435,1.031),R:brush(x+1.169-tipX-.24*u,y-tipY-.04*u,rot,-.27+.42*u)})
    break
   }
   case 'alarm':{
    const q=ease(6.08,6.57,t),fling=bump(t,6.224,.66),talk=ease(7.36,7.649,t)
    minister(t,0,.037,t<6.19?'doubt':t<7.5?'cry':'talk',{look:-1+1.95*ease(6.12,6.31,t)-1.9*ease(7.24,7.42,t)+1.94*ease(8.34,8.56,t),turn:-.16+.36*q-.49*talk+.86*ease(8.34,8.6,t),lean:.06-.18*fling+.109*talk,nod:-.174*fling+.1*Math.sin(17*t)*talk,tilt:.154-.21*q,hop:.299*fling,jump:.116*fling,
     L:open(-.55-.095*q,1.04+.621*q-.4*talk,.4,-.994*q),
     R:open(.51+.236*talk,1.036+.621*q-.24*talk+.103*Math.cos(18*t)*talk,.346,1.1*q-.75*talk)})
    break
   }
   case 'horse':{
    const q=ease(8.75,9.38,t),yell=bump(t,9.86,.58)
    painting(.49,'horse',ease(9.91,10.18,t))
    minister(t,-1.15,.316,'talk',{look:1,turn:.394,forward:.144,lean:-.127*q,hop:.186*yell,L:open(-.541,1.433,.275,-.53),R:point(.49+.43*q,1.38+.154*q+.184*yell,.364,.32)})
    break
   }
   case 'vanish':{
    const q=ease(16.21,17.574,t),wave=Math.sin(17*t),terror=ease(15.83,16.36,t)
    painting(.728,'old',.19*ease(17.26,17.59,t))
    frame.board.rotation.z=.025*terror*Math.sin(55*t)*(1-ease(17.4,17.67,t))
    const size=1-.999*ease(16.71,17.51,t)
    if(size>.01)artists[0](t,-.951+1.69*q,.21+.39*Math.sin(pi*q),terror>.54?'cry':'smirk',{yaw:.186,turn:.29+.21*terror-.86*ease(16.36,16.73,t),look:1-2*ease(16.29,16.46,t),dropHat:t>=16.86,scale:size,
     y:1.85*(1-size)+.31*Math.sin(pi*q),lean:.084+q*2.34,nod:-.13*terror,hop:.158*terror,
     L:open(-.59,.963+.44*terror+.28*wave*terror,.34,-1.12*terror),R:q<.49?brush(.61,1.482+.173*Math.sin(9*t),-.466):open(.79,1.32+.27*wave,.41,.76)})
    if(t>=16.86){
     const f=ease(16.86,17.82,t),fall=(1-f*f)
     lost.visible=orphan.visible=true
     lost.position.set(-.516+.134*f,.103+2.47*fall+.15*bump(t,17.82,.268),.64)
     lost.rotation.z=fall*(t-16.86)*4
     orphan.position.set(-.066-.872*f,.051+1.426*fall,.822)
     orphan.rotation.z=-.44-4.278*f+.13*bump(t,17.82,.207)
    }
    specks.visible=terror>.01
    for(const [o,r,a,b] of sparks){
     const f=clip((t-16.136-r*.342)/1.332),radius=(1-f)*(.62+.64*b),theta=t*10+a*tau
     o.position.set(-.96+1.67*f+Math.cos(theta)*radius,1.422+.604*f+Math.sin(theta)*radius,.432+b*.44)
     o.scale.setScalar((.008+.023*b)*Math.sin(pi*f))
    }
    break
   }
   case 'haunted':case 'ominous':{
    const end=shot==='ominous'
    painting(0,'old',end?1:.19+.81*ease(19.28,21.137,t))
    if(end)frame.board.rotation.z=.042*ease(29.49,30,t)*Math.sin(64*t)
    break
   }
   case 'finish':{
    const turn=ease(24.06,24.824,t),gasp=bump(t,24.581,.465)
    painting(.444,'potato',turn)
    const realize=ease(24.76,25.46,t),compare=ease(25.64,26.17,t)
    king(t,2.29,.46,t<24.69?'grin':t<25.17?'shock':t<25.81?'doubt':'panic',{
     yaw:-.24,turn:-.34+.51*compare,look:-1+1.28*compare,lean:-.091*realize+.12*compare,tilt:.16*realize-.49*compare,
     hop:.174*bump(t,24.79,.43)+.076*bump(t,26.1,.28),nod:.12*realize-.25*compare,
     L:open(-.57-.16*realize,.94+.38*realize,.34,-.49),R:open(.58+.17*compare,1.02+1.45*compare,.3,1.47*compare)
    })
    const artist=hero(t,-.764-.268*turn,.44,t<23.58?'doubt':t<24.48?'grin':'panic',{yaw:.19,turn:.23-.68*turn,lean:.102*turn,tilt:-.153+.267*turn,look:1-2*turn,hop:.183*gasp,
     L:tray(-.43,.951),R:brush(.507+.133*Math.sin(8*t)*(1-turn),1.42+.27*Math.sin(9*t)*(1-turn)-.372*turn,-.65+.584*turn)})
    medal.visible=true
    medal.position.copy(artist.localToWorld(V(-.11,1.108,.45)))
    artist.getWorldQuaternion(medal.quaternion)
    break
   }
   case 'laugh':{
    if(t>=28.98){
     const whip=ease(29.04,29.29,t)
     king(t,0,0,t<29.17?'rage':'shock',{turn:-.3+.79*whip,look:-1+2*ease(28.99,29.1,t),lean:.07-.17*whip,hop:.18*bump(t,29.08,.31),nod:.13-.25*whip,L:point(-.87,1.44,.38,-.17),R:open(.54,1.19+.42*whip,.29,.53)})
     break
    }
    for(let j=0;j<(wide?9:5);j++){
     const x=[0,-1.29,1.29,-.69,.69,-2.56,2.56,-1.99,1.99][j],z=[.78,.24,.24,-.97,-.97,-.18,-.18,-1.53,-1.53][j]
     const start=27.82+.073*j,laugh=ease(start,start+.225,t),reaction=bump(t,start,.41),freeze=ease(29.038,29.399,t)
     const d=j%2?-1:1,f=laugh*(1-freeze)
     court[j](t,x,z,freeze>.69?'shock':f>.26?'laugh':t<27?'doubt':'shock',{scale:j<3?.91:.924,yaw:-.201*x,lean:d*(.12+.053*(j%3))*f,nod:(j%2?-.34:.18)*f,tilt:.182*d*f,hop:.179*reaction,jump:.18*reaction,look:-1,
      L:point(-.482-.271*f,1.033+.316*f+.109*f*Math.sin(t*19+j),.329,-.29),R:open(.443-.172*f,1.072+.094*f,.478,.8+f*1.741)})
    }
    break
   }
  }
 }
 return {room,cast,camera,pose}
}
