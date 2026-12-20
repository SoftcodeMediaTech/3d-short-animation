import {T,V,group,ball,rod,box,pi,tau,ease,clip,bump,shadow,line} from './king/studio.js'
import {person} from './studio/actors.js'
import {lighting} from './studio/hall.js'
import {gesture,cameraPath} from './studio/direction.js'
import {brass,lacquer,satin} from './studio/surfaces.js'
import {blue,red,navy,cream,wheel,shop,counter,track,x0,height,tilt,finish} from './shop.js'
import {duration} from './timing.js'
export * from './timing.js'
// Each camera knot belongs to both adjacent beats. The ramp has its own moving origin.
const script=[
 [0,'Tess slid','Tess grips the wheel','Eyes follow the brass','Push down to hub',-2.19,2.595,0,3.34,-.22,.5],
 [1.46,'every brass weight','Move slugs inward in sequence','Six outer slots empty','Macro',-2.22,2.05,.3,2.28,-.14,.19],
 [3.42,'close to the center','Hand leaves hub','Tess smiles','Arc toward center',-2.22,2.11,.3,2.29,.108,.07],
 [4.7,'The owner','Owner presents kit','Tess looks up','Rise to owner',-.3,2.94,-.44,3.74,.096,.26],
 [6.52,'new racing set','Car rolls forward','Owner points to kit','Follow the car',0,1.81,.122,2.57,-.16,.57],
 [8.09,'won the race','Owner raises both arms','Max and Tess turn','Open to trio',0,2.49,0,4.92,-.044,.9],
 [9.87,'every box','Max reaches for his kit','Owner gestures right','Slide right',2.52,2.37,.12,3.5,.2,.61],
 [11.26,'Max locked','Weights slide outward','Rim glints','Detail',2.22,2.065,.28,2.25,.06,.14],
 [12.64,'at the rim','Last weight locks','Max looks left','Hold',2.22,2.07,.29,2.24,-.084,.126],
 [13.36,'Let’s see yours spin','Max challenges Tess','Chin rises','Snap up',2.13,3.02,-.68,2.26,-.18,.1],
 [14.22,'spin','He points left','Tess leans in','Open',1.98,2.92,-.46,2.59,-.2,.25],
 [15.38,'mounted','Wheels rise onto axles','Hands release','Pull out',0,2.41,0,4.67,.154,.81],
 [17.38,'on his test stand','Owner presses hubs','Racers wait','Level out',0,2.517,0,4.06,-.063,.323],
 [19.82,'same speed','Both stripes turn together','Both racers watch','Center wheels',0,2.166,.183,3.06,0,.15],
 [22.35,'two little felt pads','Pads touch tires','Wheels begin slowing','Both pads in view',0,2.243,.167,3.32,0,.21],
 [24.19,'equally hard','Both brakes hold','Stripes drift apart','Low frontal',0,2.21,.19,3.2,.028,.032],
 [25.37,'Tess watched','Tess leans over the wheel','Eyes widen','Two shot',-1.62,2.69,-.26,3.11,.13,.21],
 [27.76,'and stop','Blue wheel stops','Tess recoils','Hold on stripe',-1.01,2.27,.173,2.424,.082,.087],
 [29.07,'around again','Red wheel turns','Max grins','Pan right',.92,2.27,.173,2.39,-.095,.116],
 [31.07,'And again','Max leans forward','He eyes the box','Reveal Max',1.566,2.62,-.11,3.06,-.21,.322],
 [32.94,'opening a box','Lid rises','Max reaches in','Look down',2.743,2.26,.21,3.17,.27,.92],
 [34.41,'shopkeeper lifted','Owner grips rims','Max freezes','Back to stand',.06,2.47,0,4.59,.025,.71],
 [35.96,'off the stand','Wheels rise together','Owner looks right','Crane up',0,3.014,-.12,3.99,-.09,.24],
 [37.41,'race starts here','Owner calls out','Wheels held aloft','Close on face',0,3.19,-.479,3.08,-.1,.18],
 [38.2,'side by side','Reveal sloping track','Wheels descend','Match to ramp',0,3.14,-.31,3.46,0,.39],
 [40.58,'top of a ramp','Wheels settle on track','Owner steps back','See both lanes',0,.24,-.24,5.48,.799,2.17],
 [42.82,'Same weight','Both await release','Markers align','High three quarter',0,-.09,0,4.27,.775,1.94],
 [45.43,'straight up','White stripes aligned','Gate holds','Hold geometry',0,-.08,0,3.94,.74,1.71],
 [46.76,'gate lifted','Crossbar rises','Tires roll','Clear gate',.09,-.009,0,4.3,.89,1.92],
 [48.89,'quarter turn','Front stripe turns ninety degrees','Rear wheel lags','Follow pair',.25,-.081,.097,3.91,.875,1.45],
 [50.1,'pointed forward','Hold quarter turn','Rear mark points up','Float',.23,-.087,.082,3.82,.845,1.32],
 [52.65,'toward the ceiling','Compare marks','Max falls behind','Rise',.16,-.043,0,4.29,.71,2.34],
 [53.51,'Those brass weights','Crane above blue wheel','Red wheel fills frame','Clear foreground',-.31,.017,-.77,3.33,-.44,1.87],
 [54.32,'brass weights','Track alongside Max','Light on brass','Rear wheel insert',-.28,-.018,-1.08,2.55,-.477,.374],
 [56.31,'harder to slow down','Watch red hub','Front wheel pulls away','Track red rim',-.55,.04,-1.08,2.48,-.334,.37],
 [58.34,'harder to get spinning','Gap grows','Finish comes into view','Lead pair',.35,.046,0,5.54,-.41,2.23],
 [59.82,'Tess’s wheel','Blue tire nears paper','Red far behind','Approach tape',.69,-.069,.28,5.19,-.45,1.75],
 [60.62,'tore through','Paper rips','Confetti flies','Stay on burst',.61,-.029,.17,5.38,-.35,1.37],
 [62.22,'while Max’s','Reveal full lead','Tess cheers','Retreat',.14,.48,-.34,6.24,-.325,1.86],
 [duration,'down the hill','Max rolls toward broken tape','Tess celebrates','Hold finish',0,.58,-.31,6.68,-.32,1.39]]
const key=([at,l,a,r,c,...v])=>[at,...v,0]
export const shots=script.slice(0,-1).map(([at,line,action,reaction,camera],i)=>({
 at,line,action,reaction,camera,wide:[key(script[i]),key(script[i+1])],blur:at<38?3.3:2.38,...(at===38.2?{blendFrames:5}:{})
}))
// The incoming camera at the ramp is expressed relative to wheel height.
const cut=shots.findIndex(s=>s.at===38.2)
shots[cut].wide[0]=[38.2,1,-.7,0,6.31,.74,2.42,0]
export const indexAt=t=>shots.findLastIndex(s=>s.at<=t)
const greet=gesture(4.36,{hold:62}),sell=gesture(7.38,{hold:53}),dare=gesture(12.93,{hold:24}),win=gesture(29.97,{hold:36}),lost=gesture(27.47,{hold:52}),call=gesture(36.46,{hold:26}),jump=gesture(60.1,{hold:92})
const cs=Math.cos(tilt)
const cycle=(t,a,b,c,d)=>ease(a,b,t)-ease(c,d,t)
// Uniform acceleration followed by constant friction torque. Equal initial angular speed.
function spin(t,j){
 const start=17.45,speed=8.7,brake=22.2,stop=j?33.26:27.87
 const u=Math.max(0,Math.min(t-start,1.16)),dt=Math.max(0,Math.min(t,stop)-brake)
 return -speed*(u*u/2.32+Math.max(0,Math.min(t,brake)-start-1.16)+dt-.5*dt*dt/(stop-brake))
}
// Time dilation holds the first quarter turn for comparison. Position and rotation share arc length.
export function travelDistance(t){
 const quarter=.67*pi/2
 const end=(finish-.67-x0)/cs
 const a=clip((t-46.5)/2.31)
 const b=clip((t-51.95)/8.2)
 const after=Math.max(0,t-60.15)
 return quarter*a*a+((Math.sqrt(quarter)+(Math.sqrt(end)-Math.sqrt(quarter))*b)**2-quarter)+2.58*(1-Math.exp(-after*.65))
}
function touch(pos){return ({body})=>body.worldToLocal(V(...pos)).toArray()}
export function build(wide){
 const cast=new T.Scene(),room=new T.Scene(),camera=new T.PerspectiveCamera(46,16/9,.035,65)
 shop(room);lighting(room,cast)
 const desk=counter(cast),ramp=track(cast),wheels=[wheel(cast,blue),wheel(cast,red)]
 const tess=person(cast,'painter',0,{color:blue}),max=person(cast,'worker',1,{color:red}),owner=person(cast,'foreman',2)
 const bow=group(tess.hat,-.344,.57,.378)
 for(const s of [-1,1])line(ball(bow,satin(0xf44552),.097*s,0,0,.116,.081,.063)).rotation.z=.39*s
 ball(bow,brass,0,0,.066,.058)
 const badge=group(max.hat,0,.516,.435)
 ball(badge,lacquer(red),0,0,0,.087,.08,.032)
 ball(badge,brass,0,0,.029,.037,.037,.011)
 const shadows=[shadow(desk.a,-2.22,.24,1.2,.42),shadow(desk.a,2.22,.24,1.2,.42)]
 const fingertips=[0,1].map(()=>ball(cast,0x211923,0,0,0,.066))
 const forearms=[0,1].map(()=>rod(cast,0x211923,V(0,0,0),V(0,1,0),.03))
 const follow=cameraPath(shots,wide)
 function pose(t,i){
  const race=i>=cut
  desk.a.visible=!race;ramp.root.visible=race
  const dist=travelDistance(t),centers=[]
  const release=ease(40.39,40.85,t)
  const lift=ease(34.46,35.57,t)
  const weights=[]
  for(let j=0;j<2;j++){
   const d=j*2-1,wh=wheels[j],w=wh.root,stand=desk.stands[j]
   const m=ease(14.55+.56*j,15.82+.77*j,t)
   const fall=ease(38.62+j*.19,40.16+j*.21,t)
   const arc=dist*(j?.641:1)
   const x=x0+cs*arc
   const y=height(x)+.67/cs
   const pos=race?[x-.18*(1-fall),y+.55*(1-fall),-d*1.08]:[d*(2.22-1.299*m+.218*lift),2.1+.185*m+.36*Math.sin(pi*m)+.668*lift,.234+.277*Math.sin(pi*m)+.204*lift]
   centers.push(pos);w.position.set(...pos)
   const atRest=spin(34,j)
   const align=Math.round(atRest/tau)*tau-atRest
   w.rotation.z=race?-arc/.67-align*(1-fall):spin(t,j)
   stand.b.visible=t>13.51
   stand.b.position.y=1.43-.201*(1-ease(14.24,14.82,t))
   stand.brake.position.x=d*(.971-.248*cycle(t,21.35,22.2,33.42,34.02))
   shadows[j].position.y=1.431;shadows[j].visible=m<.28
   ramp.sh[j].position.x=arc-.67*Math.tan(tilt)
   ramp.sh[j].scale.setScalar(.5+.5*fall)
   wh.weights.forEach((o,k)=>{
    const end=j?11.02+k*.303:.77+k*.483
    const q=ease(end-(j?.29:.422),end,t)
    o.position.y=j?.253+.207*q:.461-.221*q
   })
   const step=j?.303:.483, origin=j?11.02:.77
   const k=Math.min(5,Math.max(0,Math.floor((t-origin-.116)/step)+1))
   const next=Math.min(5,k+1),v=ease(origin+k*step-.024,origin+k*step+.116,t)
   const ang=tau*(k+.5+v*(next-k))/6,r=wh.weights[k].position.y*(1-v)+wh.weights[next].position.y*v
   const hand=V(pos[0]-r*Math.sin(ang),pos[1]+r*Math.cos(ang),pos[2]+.303)
   const elbow=V(pos[0]-.73*d,pos[1]+.18*Math.cos(ang),pos[2]+.312)
   const arm=forearms[j]
   arm.visible=!race&&(j?(t>10.46&&t<12.84):t<3.65)
   fingertips[j].visible=arm.visible;fingertips[j].position.copy(hand)
   arm.position.copy(hand).lerp(elbow,.5)
   arm.scale.y=hand.distanceTo(elbow)
   arm.quaternion.setFromUnitVectors(V(0,1,0),hand.clone().sub(elbow).normalize())
   weights.push(arm.visible?elbow.toArray():hand.toArray())
  }
  desk.display.visible=t<12.94
  desk.toy.position.x=-.37+.87*ease(6,7.26,t)
  desk.lid.rotation.x=-1.58*ease(32.41,33.24,t)
  desk.prize.visible=t>30.8
  ramp.arm.position.y=.67+2.427*ease(46.06,46.53,t)
  ramp.gate.position.x=.81
  ramp.gate.children.slice(0,4).forEach(o=>{o.scale.y=1-ease(49.7,51.4,t);o.visible=t<51.4})
  ramp.gate.children.forEach((o,k)=>{if(k<4)o.position.y=(k%2?2.367:1.11)*(1-ease(49.7,51.4,t))})
  ramp.arm.position.y+=ease(49.48,50.29,t)*3
  ramp.paper.forEach((o,j)=>{const d=j*2-1,q=ease(60.14,60.6,t);o.rotation.y=-d*q*1.48;o.rotation.x=-d*q*(1.07+.18*Math.sin((t-60.15)*6));o.position.y=height(finish)+.736-.49*ease(60.51,61.57,t)})
  for(const [a,u,v,h,k] of ramp.confetti){
   const dt=t-60.15-k*.18
   a.visible=dt>=0&&dt<2.6
   a.position.set(finish+(u-.41)*dt*4,1.71+dt*(2.1+v*4)-3.34*dt*dt,1.01+(h-.6)*dt*3.6)
   a.rotation.set(dt*11,u*32+dt*5,dt*9)
   if(a.position.y<height(a.position.x))a.visible=false
  }
  if(!race){
   const g=greet(t),s=sell(t),a=dare(t),b=win(t),l=lost(t),c=call(t)
   const test=ease(14,15.8,t),boxLook=cycle(t,31.45,32,33.56,34.37)
   const watch=cycle(t,3.6,4.25,12.7,13.22)
   tess(t,-2.32+.22*test,-.799,t<3.38?'doubt':t<13?'grin':t<14.4?'doubt':t<24.8?'shy':t<27.54?'doubt':t<29.7?'shock':'cry',{
    turn:.16+.46*watch+.36*test,nod:.49-.46*watch-.26*test-.18*l.head,look:.22+.57*watch+.54*test,lookY:.81-.8*watch-.3*test,lean:-.07*watch-.12*test+.24*l.body,hop:l.hat,
    L:t<3.65?touch([-2.83,2.12,.314]):[-.57-.2*l.hand,1.63+.8*l.hand,.29],
    R:t<3.65?touch(weights[0]):[.55+.26*test,1.9+.4*l.hand,.51]})
   const reach=cycle(t,10.4,10.69,12.53,12.91)
   max(t,2.32-.18*test+.39*boxLook,-.78,t<10?'shy':t<13?'smirk':t<14.13?'talk':t<28?'smirk':t<31.48?'laugh':t<34.1?'grin':'shock',{
    turn:-.43+.34*reach-.27*a.head+.81*boxLook,look:-.8+.66*reach+1.51*boxLook,nod:.14+.34*reach-.22*a.head+.32*boxLook,lookY:.29+.61*reach+.54*boxLook,tilt:-.13*a.head+.12*b.head,
    lean:.103*a.body+.07*test-.17*boxLook,hop:b.hat,
    L:reach>.1?touch(weights[1]):[-.524-.592*a.hand,1.72+.72*a.hand+.84*b.hand,.4,a.hand>.12?'point':'relax',-.06],
    R:boxLook>.2?touch([2.94,2.075+.54*Math.sin(-desk.lid.rotation.x),.195+.556*Math.cos(desk.lid.rotation.x)]):[.53+.16*b.hand,1.66+1.22*b.hand,.39]})
   const grab=cycle(t,14.37,14.57,16.71,17.13)+cycle(t,17.2,17.5,17.71,18.12)+ease(34.12,34.46,t)
   const hands=centers.map(([x,y,z],j)=>{
    const d=2*j-1
    return ({body})=>{
     const hand=body.worldToLocal(V(x-.441*d,y+.461,z+.111))
     return V(d*(.65+.54*s.hand),1.79+.71*s.hand+.5*g.hand,.58+.26*g.hand).lerp(hand,grab).toArray()
    }
   })
   owner(t,0,-1.024,t<4.2?'shy':t<8.17?'talk':t<16.88?'grin':t<33.53?'doubt':t<36.57?'smirk':t<37.94?'talk':'grin',{
    scale:1.073,turn:-.31+.63*s.head+.37*test+.22*c.head,look:-.65+1.42*s.eyes+.59*test+.75*c.eyes,lookY:.68-.59*c.eyes,nod:.29-.21*g.head-.28*c.head+.093*grab,lean:-.06*s.body+.06*c.body,hop:c.hat,L:hands[0],R:hands[1]})
   follow(camera,t,i)
  }else{
   const j=jump(t)
   const move=ease(47.3,59.1,t),chase=cycle(t,47.3,48.6,57.8,59.1)
   const rx=-4.18+10.07*move
   tess(t,rx,-2.61,t>60.1?'laugh':t<46?'doubt':'grin',{run:chase*.78,yaw:.46*chase,look:.66-1.2*j.eyes,turn:.26-.69*j.head-.89*chase,nod:.32-.28*j.head,lean:-.123+.12*j.body,jump:.32*bump(t,60.31,.58)+.21*bump(t,61.34,.42),L:[-.61-.27*j.hand,1.91+1.21*j.hand,.4],R:[.73+.16*j.hand,2.12+1.23*j.hand,.32]})
   max(t,-2.17+5.89*move,-3.97,t<47?'grin':t<52?'doubt':'shock',{run:.57*chase,yaw:.57*chase,turn:-.27+.53*move-.65*chase,look:-.71+1.33*move,lookY:.68,nod:.37,lean:.143*j.body,L:[-.59,1.98+.46*j.hand,.35],R:[.58,1.96+.61*j.hand,.38]})
   const grip=centers.map(([x,y,z],n)=>({body})=>{
     const d=2*n-1
     return body.worldToLocal(V(x-.566,y+.196,z+.071)).lerp(V(.53*d,1.9,.33),release).toArray()
   })
   owner(t,-4.83-.31*release,0,'grin',{y:.034,scale:1.17,yaw:1.23,nod:.23,lookY:.61,turn:-.38+.18*release,L:grip[0],R:grip[1]})
   follow(camera,t,i)
   camera.position.add(V(x0+cs*dist*.8205,height(x0+cs*dist*.8205)+.67/cs,0))
   camera.updateMatrixWorld(true)
  }
 }
 return {cast,room,camera,pose}
}
