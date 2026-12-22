import {T,V,pi,art,tau,basic,flat,random,ease,clip,group} from './king/studio.js'
import {cameraPath} from './studio/direction.js'
import {lighting} from './studio/hall.js'
import {solid,actorProbes,checkClearance} from './studio/clearance.js'
import {diver,height} from './divers.js'
import {wreck,glow} from './lake.js'
export const duration=1955/30,accentTimes=[1.97,37.82],flashTimes=[58.76]
export const captionY=t=>1410+85*ease(14,16,t)
export const captions=[
 [0,'He shut off'],[.82,'his sub’s'],[1.22,'propellers'],[1.8,'and let it'],[2.32,'SINK.',1],
 [3.2,'See, two teams'],[4.18,'of wreck hunters'],[5.04,'just found'],[5.55,'an old ship'],[6.24,'at the bottom'],[6.91,'of a lake.'],
 [7.53,'The museum’s'],[8.2,'offering a reward',1],[9.12,'for the first'],[9.68,'clear photo'],[10.38,'of its name.'],
 [11.46,'The other team'],[12.17,'zips down'],[12.65,'the right side'],[13.22,'of the bow.'],
 [13.98,'His mini sub’s'],[14.74,'moving so'],[15.27,'slowly,',1],[16.1,'his buddy'],[16.76,'taps the screen.'],[17.97,'“Is the video'],[18.66,'frozen?”',1],
 [19.63,'The other team’s'],[20.41,'already close'],[21.11,'enough to'],[21.48,'make out'],[21.94,'the first three'],[22.57,'letters painted'],[23.22,'across the bow.'],
 [24.08,'U',1],[24.72,'U N',1],[25.3,'U N S',1],
 [26.1,'They’re still'],[26.75,'coming down'],[27.29,'a little too fast,'],[28.03,'so they fire up'],[28.87,'the thrusters',1],[29.49,'underneath'],[30.14,'to stop.'],
 [31.06,'And the blast'],[31.92,'of water'],[32.37,'hits a patch'],[33.17,'of mud',1],[33.68,'right below'],[34.41,'the camera.'],
 [35.4,'At first,'],[36.13,'it’s just a'],[36.67,'little puff.'],[37.54,'Then the S'],[38.25,'disappears.'],[39.35,'Then the N.',1],[40.16,'And before'],[40.53,'they can snap'],[41.19,'a single picture,'],[41.99,'the whole screen'],[42.91,'goes brown.',1],
 [43.94,'Now, over'],[44.52,'on the left,'],[45.05,'his buddy’s still'],[45.96,'waiting for those'],[46.51,'propellers'],[47.06,'to start.'],
 [47.82,'But he’s pumping'],[48.48,'water out',1],[49.04,'of the very same'],[49.89,'ballast tank',1],[50.54,'he filled to make'],[51.19,'his sub sink'],[51.91,'in the first place.'],
 [53.05,'The lighter'],[53.7,'it gets,'],[54.22,'the slower'],[54.78,'it sinks,'],[55.32,'till it’s hovering'],[56.02,'inches above'],[56.62,'the mud.'],
 [57.22,'The propellers'],[58.03,'never move.'],[58.83,'Click.',1],[59.4,'And there,'],[60.05,'on a ship'],[60.68,'that’s spent'],[61.17,'decades'],[61.69,'at the bottom'],[62.22,'of a lake,'],[62.74,'in big'],[63.21,'bold letters…'],[64.08,'Unsinkable.',1]]
const keys=[]
const H=(t,dx,dy,z,dist,az=0,h=0,roll=0)=>keys.push([t,-6+dx,height(t,0)+dy,z,dist,az,h,roll])
const R=(t,dx,dy,z,dist,az=0,h=0,roll=0)=>keys.push([t,6+dx,height(t,1)+dy,z,dist,az,h,roll])
const K=(...v)=>keys.push(v)
H(0,-.48,.27,.48,3.35,-.16,.12,-.03);H(.95,-1.12,-.14,.31,5,.12,.33,.035)
H(1.83,-2.01,-1,0,3.42,-.46,-1.62,.12);H(2.7,-1.57,-.75,0,5.4,-.63,-.74,.05)
H(3.32,0,-.2,0,9,-.37,1.24);K(5.1,-.6,15,-2,24,-.14,8,.042);K(6.8,0,12,-5,32,.095,10,0)
K(8.2,0,10,-6,32,.34,8,-.035);K(9.68,1,13,-4,29,.22,2,0);R(11.48,0,0,0,10,.32,.33,.02);R(12.56,0,.26,.58,4.48,-.21,0,-.056)
K(13.46,.8,16.35,0,16,0,1,0);H(14.39,0,0,0,9,.33,.98,.04);H(15.85,.14,0,.54,5.65,.18,.32)
H(16.84,.47,-.153,.63,3.34,.08,.44,-.025);H(17.94,.48,.29,.52,2.7,-.17,.12);H(19.25,.44,.32,.55,2.45,-.08,0)
H(19.81,.48,.2,.32,6.8,.14,.6);K(20.8,1.95,8.6,-2.8,15,-.56,5.7,.12)
R(21.76,-1.36,-1.27,-2,9,-.81,1.7,.039)
K(22.95,4.26,2.5,-7.2,6.1,-.19,.4,0);K(24,3.95,2.22,-7.2,3.86,0,.02,0)
K(25.55,4.02,2.2,-7.2,3.99,.022,0,0)
K(26.32,4.7,2.73,-5.4,4.7,-.8,.4,-.05)
R(27.5,-1.95,-.96,0,4.6,-1.14,-.43,.05)
R(28.96,-2.04,-1,0,3.44,-.5,-1.44,.09);R(30.4,-2.02,-1,0,4.03,.12,-1.21,.03)
K(31.97,3.97,.62,0,4.61,-.54,.4,.06);K(33.1,4,.29,-.4,4.4,-.92,.51,.03)
K(34.3,4.12,.73,-2.38,6.8,-.51,1.36,0);K(35.77,4.35,1.23,-4.77,6.6,-.4,1.3,.03)
K(37.44,4.18,2.12,-7.2,4.69,-.13,.08,0);K(39.89,4,2.2,-7.2,4.1,0,0,.015)
K(42.65,3.81,2.23,-7.2,4.03,0,0,0);K(43.4,3.48,2.36,-6,5.15,-.36,0,0)
K(44.21,-.21,3.03,-2.85,11,.24,1.5,-.07);H(45.12,.48,.31,.51,3.27,.26,0,-.027);H(46.2,.5,.31,.5,3.1,-.09,.11)
H(47.18,1.96,-.93,.1,3.57,.29,-.74,.023);H(48.4,.1,-1.2,1.17,5.4,.27,0)
H(50,0,-1.25,1.22,4.36,0,-.16,0);H(51.9,0,-1.13,.99,5.28,-.17,.31,-.031)
H(53.11,0,-.44,.27,8,-.47,.36);H(54.9,0,-.46,0,11.9,-.35,.25,.042)
H(56,-.68,-1.23,.26,6.88,-.45,-.21);H(57.46,-2,-1,.1,3.74,-.31,-.77,.04)
H(58.16,-1.23,-.48,0,6.7,-.22,.23);H(58.83,-.42,.11,.54,4.11,-.051,.11,0)
H(59.44,0,0,0,6.4,.28,.39);K(60.52,-4.5,2.74,-1.23,9.6,.75,1.85,.056)
K(61.66,-4.78,3.2,-5.35,10.69,.7,1,.02);K(62.8,-5.92,2.71,-7.18,13.65,.62,.39,.015)
K(64.1,-5.63,2.34,-7.18,12.44,.61,.25,0);K(duration,-5.61,2.26,-7.18,11.6,.655,.1,0)
const beats=[
[0,'shut off','Pilot drops both hands to the controls','The gold rotor stops','Face to port rotor'],
[3.32,'two teams','Two craft descend','Funnel silhouettes divide the lanes','Rise over both craft'],
[9.68,'clear photo','Red races ahead','Pilot grins','Track the right approach'],
[13.46,'so slowly','The yellow crew check their display','Second pilot taps and leans in','Slide left to the cabin'],
[19.25,'already close','Red reaches the lettering','Three letters catch light','Dive to the starboard plaque'],
[25.55,'too fast','Pilot brakes','Fans push water down','Swing to the thruster'],
[30.4,'blast of water','The jet hits mud','Silt begins to roll','Follow the plume'],
[35.77,'little puff','Mud floats upward','Letters vanish from right to left','Dolly into the cloud'],
[42.65,'on the left','The other crew waits','The idle rotor stays still','Pass the anchor to port'],
[47.18,'pumping water','Pilot pumps the tank','Level drops behind tick marks','Follow the level gauge'],
[51.9,'lighter','Hull slows','The skids clear the bed','Descend to mud level'],
[57.46,'never move','Camera triggers','The blades stay still','Rotor to the photographer'],
[59.44,'big bold letters','Light reaches the metal hull','The ship name emerges','Glide round the starboard pod']]
export const shots=beats.map(([at,line,action,reaction,camera],i)=>({at,line,action,reaction,camera,blur:.38,short:keys.filter(k=>k[0]>=at&&k[0]<=(beats[i+1]?.[0]??duration))}))
export const indexAt=t=>shots.findLastIndex(s=>s.at<=t)
export const sfx=[[.63,'clack',.55],[1.3,'rattle',.4,.28],[3.4,'splash',.28,.6],[5,'whoosh',.33,1.14],[10.8,'whoosh',.42,.89],[12,'rumble',.28,1.3],[13.45,'whoosh',.36,.66],[16.65,'tick',.77],[17.02,'tick',.56],[20.45,'whoosh',.53,1],[24.11,'tick',.31],[24.77,'tick',.33],[25.37,'tick',.38],[28.1,'rattle',.55,.85],[29,'rumble',.6,4],[31.2,'splash',.48,1.57],[35.35,'puff',.55],[37.88,'puff',.47],[39.42,'puff',.57],[42.04,'rumble',.44,1.1],[44.03,'whoosh',.42,.87],[48.63,'splash',.21,1.44],[52.35,'puff',.23],[58.83,'clack',.8,.09],[58.93,'tick',.7],[64.13,'clang',.3,.78]].map(([at,type,level,duration])=>({at,type,level,duration}))
function sediment(cast){
 const rand=random(891)
 const tex=art(256,256,g=>{
  for(let i=0;i<128;i++){let a=rand()*tau,r=rand()*77,x=128+r*Math.cos(a),y=128+r*Math.sin(a),s=18+rand()*33
   let grad=g.createRadialGradient(x,y,0,x,y,s);grad.addColorStop(0,'#ffffffb0');grad.addColorStop(.52,'#ffffff49');grad.addColorStop(1,'#ffffff00');g.fillStyle=grad;g.fillRect(x-s,y-s,2*s,2*s)}
 })
 const clouds=Array.from({length:57},(_,i)=>{
  const b=new T.Sprite(new T.SpriteMaterial({color:[0x78452f,0x9a6037,0x583a31,0xb4895d][i%4],map:tex,depthWrite:false}));cast.add(b)
  const j=i%3
  return {b,i,lag:rand()*2.1,x:rand()-.5,y:rand(),p:rand()*tau}
 })
 return t=>{for(let {b,i,lag,x,y,p} of clouds){
  const f=clip((t-31-lag)/5.9),u=clip((t-36.57-lag-3.36*Math.max(-x,0))/5)
  b.visible=t>31&&t<46&&f>0
  const size=(.5+y*.77)*f*(1.15+3.44*u)
  b.position.set(4.82+x*(.88+2.45*u)+.11*Math.sin(t+p),.13+f*(.4+.45*y)+u*(1.35+2.12*y),-.27-f*5.4+Math.sin(p)*(.23+1.24*u))
  b.scale.setScalar(size);b.material.opacity=.77*f;b.material.rotation=p+.29*t
 }}
}
export function build(){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(51,9/16,.04,170)
 lighting(room,cast);room.userData.exterior=true;room.fog=new T.FogExp2(0x086082,.027);cast.fog=new T.FogExp2(0x086082,.021)
 const env=wreck(room,cast),subs=[diver(cast,0),diver(cast,1)],mud=sediment(cast),path=cameraPath(shots,false)
 const sun=cast.getObjectByName('Sunlight');sun.shadow.mapSize.set(1024,1024)
 room.getObjectByName('Sunlight').color.set(0xb0ebff)
 cast.getObjectByName('Warm rim').color.set(0x68e6ff)
 const tests=subs.map(({sub,drivers},i)=>({crew:drivers.map((a,j)=>actorProbes('crew'+i+j,a)),panel:solid('dashboard',sub,[2.33,.67,.234],[0,-.69,.78]),body:solid('hull',sub,[4.13,3.33,2.85],[0,0,-.43],'disc')}))
 function pose(t,i){
  path(camera,t,i);env(t);subs.forEach(s=>s.pose(t));mud(t)
  sun.target.position.copy(subs[t>10&&t<13.7||t>20&&t<43?1:0].sub.position);sun.position.copy(sun.target.position).add(V(-4.4,6.1,3.85))
 }
 function contacts(report,t){
  report('lens','silt',camera.position.y-.055);report('lens','wreck',camera.position.z+6.75)
  tests.forEach(({crew,panel,body},i)=>{
   const {sub,drivers}=subs[i]
   body.refresh();report('lens','sub'+i,body.gap(camera.position)-.07)
   report('sub'+i,'bottom',sub.position.y-1.78)
   for(const d of [-1,1])report("lens","engine"+i+d,camera.position.distanceTo(sub.position.clone().add(V(d*2.035,-.25,0)))-1.09)
   if(!sub.visible)return
   checkClearance(report,crew,[panel])
   if(i===0)report('pilots','heads',drivers[0].head.getWorldPosition(V()).distanceTo(drivers[1].head.getWorldPosition(V()))-.59)
  })
 }
 return {pose,room,cast,camera,contacts}
}
