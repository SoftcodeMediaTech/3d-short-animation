import {quay,drawChain} from './regu.js'
import {T,V,group,box,cyl,ball,rod,ring,mesh,pi,tau,shadow,clip,ease,basic,line} from './king/studio.js'
import {person} from './studio/actors.js'
import {satin} from './studio/surfaces.js'
import {gesture} from './studio/direction.js'
import {M,pack,painted,C,S,cable,tether,barrel} from './bahan.js'
export const pos=o=>o.getWorldPosition(V())
export const aim=(pt,d=1,w=1,rest=[.55*d,1.38,.21])=>({body})=>V(...rest).lerp(body.worldToLocal(pt.clone()),w).toArray()
export function sailor(scene,m,i,guard=false){
 const a=person(scene,'guest',i,{color:guard?0x25448c:[0x117674,0xae3121,0x177987,0xc98621,0x8e283d][i%5]})
 const hat=a.hat;hat.clear()
 const coat=a.body.getObjectByName('jacket')
 for(let o of coat.children.slice())if(o.name!=='coat')coat.remove(o)
 const cloth=satin(i%2?0xffe6b9:0xfff1cd),red=satin(guard?0x8f1637:0xb73621)
 const belt=cyl(coat,guard?m.timber:red,0,.812,0,.46,.139,.46,32);belt.scale.z=.848
 box(coat,m.bronze,0,.813,.399,.136,.102,.03,.01)
 cyl(coat,guard?red:cloth,0,1.339,0,.247,.081,.347).scale.z=.865
 if(guard){
  const steel=M(0x9cacc4,{metalness:.72,roughness:.35})
  line(ball(hat,steel,0,.435,-.012,.573,.364,.502),.033)
  line(cyl(hat,steel,0,.71,0,.042,.414,.442),.032).scale.z=.91
  cyl(hat,m.bronze,0,.421,0,.571,.063,.595,42).scale.z=.89
  cyl(hat,m.bronze,0,.861,0,.046,.115,.086)
  for(let j=0;j<13;j++)ball(hat,m.bronze,.554*S(j*.481),.507,.482*C(j*.481),.021)
  for(let d of [-1,1]){
   ball(coat,steel,d*.355,1.235,0,.159,.115,.287)
   box(hat,steel,.516*d,.301,-.107,.069,.334,.278,.027)
  }
  for(let j=0;j<4;j++)cyl(coat,steel,0,1.175-.077*j,0,.398+.014*j,.065,.414+.013*j,32).scale.z=.884
  for(let d of [-1,1])box(coat,m.timber,.215*d,1.156,.31,.073,.388,.053).rotation.z=d*-.21
  box(coat,m.bronze,0,1.093,.396,.138,.138,.029).rotation.z=pi/4
 }else{
  line(ball(hat,i%2?red:m.dark,0,.493,0,.435,.301,.397),.042)
  for(let j=0;j<4;j++){
   const t=ring(hat,cloth,0,.417+j*.054,0,.499-.023*j,.083)
   t.rotation.y=.08;t.rotation.z=j%2?.17:-.093;t.scale.y=.91
  }
  for(let j=0;j<3;j++)box(coat,cloth,0,1.214-j*.102,.331+.02*j,.146,.028,.025)
  box(coat,red,.278,.702,.339,.1,.246,.037).rotation.z=.253
 }
 painted(hat)
 const hands=a.body.children.filter(o=>o.name==='hand')
 a.left=hands[0];a.right=hands[1];return a
}
export function blockade(cast,m){
 const raft=group(cast),pier=group(raft)
 for(let i=-8;i<=8;i++){
  box(pier,i%2?m.pale:m.wood,i*.201,.373,-.925,.196,.115,1.975)
  for(let z of [-1.74,-.18])cyl(pier,m.metal,i*.201,.434,z,.014,.01,.014,7)
 }
 for(let z of [-1.48,-.35])rod(pier,m.timber,V(-1.71,.185,z),V(1.71,.185,z),.198)
 for(let x of [-1.52,1.51])for(let z of [-1.71,-.166]){
  cyl(pier,m.timber,x,.46,z,.099,.956)
  for(let j=0;j<4;j++)ring(pier,m.rope,x,.736+j*.036,z,.101,.022)
 }
 barrel(pier,m,-1.26,.439,-1.32,.86);barrel(pier,m,1.144,.436,-1.29,.63)
 const cap=group(raft,.438,1.054,-.213),pivot=group(cap)
 for(let x of [.023,.851])box(pier,m.timber,x,.765,-.477,.109,.717,.14)
 cyl(cap,m.wood,0,0,-.24,.141,.91).rotation.y=0
 cap.children.at(-1).rotation.z=pi/2
 for(let i=-6;i<=6;i++)ring(cap,m.rope,.041*i,0,-.24,.147,.023).rotation.z=pi/2
 const wheel=ring(pivot,m.timber,0,0,0,.361,.047);wheel.rotation.x=0
 ring(pivot,m.bronze,0,0,.022,.352,.017).rotation.x=0
 for(let i=0;i<6;i++){
  const a=tau*i/6
  rod(pivot,m.wood,V(0,0,0),V(.44*C(a),.44*S(a),0),.026)
  ball(pivot,m.bronze,.36*C(a),.36*S(a),.048,.024)
 }
 rod(pivot,m.metal,V(0,0,-.29),V(0,0,.069),.083)
 const grip=group(pivot,-.345,0,-.13)
 rod(grip,m.bronze,V(0,0,-.06),V(0,0,.138),.031)
 cable(pier,m.rope,[V(.51,1.12,-.47),V(.78,.71,.14),V(.84,.331,.651)],.029)
 pack(pier);painted(raft)
 const guard=sailor(raft,m,1,true)
 const brace=group(raft,-.73,.836,-.147)
 cyl(brace,m.timber,0,-.167,0,.063,.533)
 for(let j=0;j<4;j++)ring(brace,m.rope,0,.039-j*.035,0,.062,.017)
 const chain=group(cast,0,0,.674),logs=[],links=[]
 const linkShape=new T.CatmullRomCurve3(Array.from({length:20},(_,j)=>{const u=tau*j/20;return V(.208*C(u),.103*S(u),0)}),true)
 const linkGeo=new T.TubeGeometry(linkShape,24,.042,7,true)
 for(let i=-69;i<=43;i++){
  let o=mesh(chain,linkGeo,m.metal,i*.331,0,0)
  o.rotation.x=i%2?.24:1.71;links.push(o);o.castShadow=true;o.receiveShadow=true
 }
 for(let j=-3;j<=4;j++){
  const q=group(chain,j*3.25,0,0),part=group(q)
  for(let d=-1;d<=1;d++){
   const wood=d?m.wood:m.cherry
   rod(part,wood,V(.257*d,0,-.604),V(.257*d,0,.604),.13)
   cyl(part,m.pale,.257*d,0,.607,.113,.014,.113,20).rotation.x=pi/2
   for(let z of [-.407,.409])for(let k=-1;k<=1;k++)ring(part,m.rope,.257*d,0,z+.035*k,.132,.018).rotation.x=0
  }
  for(let z of [-.234,.226])box(part,m.timber,0,.129,z,.869,.061,.109)
  for(let x of [-.29,.279])for(let z of [-.226,.226])cyl(part,m.metal,x,.168,z,.022,.037,.022,8)
  const waterMark=shadow(q,0,0,1.66,2.04)
  pack(part);painted(part);logs.push({q,waterMark})
 }
 const crew=quay(cast,m,links)
 const surprise=gesture(1.32,{hold:47}),tug=gesture(11.82,{hold:78}),inspect=gesture(17.05,{hold:51}),realise=gesture(43.13,{hold:55})
 function act(t,contact){
  const e=(a,b)=>ease(a,b,t),h=surprise(t),p=tug(t),q=inspect(t),l=realise(t)
  const wave=x=>.042*S(1.59*t+x*.74)+.024*C(2.53*t-x*.53)
  raft.position.y=wave(0);raft.rotation.z=.008*S(t*1.53)
  const lift=e(12.35,14.88),down=e(16.13,17.59)-e(17.72,19.41)
  pivot.rotation.z=-.17+1.36*lift-.78*down-.21*S(t*2.83)+.65*l.hand
  const dist=drawChain(t)
  for(const [i,link] of links.entries()){
   const x=link.position.x=(i-69)*.331-dist
   link.visible=x>=-22.28&&x<13.64
   link.position.y=.383+wave(x)-(.21-lift*.195+.238*down)*S(x*pi/3.25)**2
   const run=ease(-11.42,-14.61,x)
   link.position.y+=(1.167+ease(-14.53,-15.73,x)*(.112+.058*S(t*5.37))+.024*S(t*5.37+i*.09)-link.position.y)*run
   link.rotation.z=.065*C(x*.95+t*1.45)-.343*Math.sin(pi*run)
  }
  crew.move(t,contact)
  for(const {q,waterMark} of logs){
   q.position.y=.064+wave(q.position.x);q.rotation.x=.05*C(t*1.42+q.position.x)
   waterMark.position.y=.005
  }
  const state=t<1.62?'doubt':t<4.43?'shock':t<7.73?'panic':t<12.64?'doubt':t<14.39?'rage':t<17.34?'smirk':t<19.14?'shock':t<22.6?'talk':t<42.93?'grin':t<43.65?'doubt':t<45.86?'shock':'panic'
  const weight=1-h.hand
  guard(t,-.218,-.827,state,{scale:.497,look:.58+.43*p.eyes-1.47*h.eyes-1.45*l.eyes,lookY:.64+.33*q.eyes-1.31*h.eyes,
   yaw:.21-.28*h.body-.19*l.body,turn:.15+.142*S(2.71*t)-.64*h.head-.43*l.head+.21*p.head,tilt:-.092*C(2.65*t)+.23*h.head+.12*q.head,
   lean:.118*S(2.91*t)-.23*p.body+.14*h.body+.18*l.body,pitch:.14+.17*p.body+.26*q.body-.245*h.body,
   nod:.154+.17*sinus(t)+.27*q.head-.35*h.head-.23*l.head,hop:h.hat+q.hat+l.hat,
   L:aim(pos(brace),-1,weight,[-1.02,2.75,.47]),R:aim(pos(grip),1,weight,[.98,2.91,.42])})
  if(weight>.999){contact(guard.right,grip,'engkol');contact(guard.left,brace,'tambatan')}
 }
 return {raft,guard,act,pivot,grip,...crew,firstLog:logs[3].q,span:links[72]}
}
function sinus(t){return S(3.87*t)}
