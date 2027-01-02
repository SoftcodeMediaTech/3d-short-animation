import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {throne} from './imperial.js'
import {family} from './morning.js'
import {cradle} from './accord.js'
import {place} from './environment/index.js'
import {at} from './takeout.js'
function destination(p,x,y,r,tint,i){
 const b=group(p,x,y,0),m=surface('stucco',tint,2,.32,.55,.26)
 ball(b,m,0,0,0,r)
 const halo=ring(b,blue,0,0,0,r*1.52,.005)
 halo.rotation.z=.44;halo.rotation.x=1.362
 for(let j=0;j<12;j++){
  const a=j*.934
  ball(b,i===1?0x7768b1:0xffd78b,C(a)*r*.869,.9*r*S(3*a)*.431,S(a)*r*.868,.127*r,.154*r,.242*r)
 }
 const moon=ball(b,cream,.866*r,r*.63,.71*r,.172*r)
 return b
}
export function observatory(room,cast,v){
 const {emperor,army,links,flare,jewel,regalia,planet,systems}=throne(room,cast)
 for(const {beam,bead,halo} of links){beam.visible=bead.visible=false;halo.material.opacity=.16}
 const desk=group(room,-.61,.811,3.611),console=cradle(desk,0,0,0,1.33)
 for(const [y,r,h,m,b] of [[-.756,1.198,.104,alloy,1.226],[-.676,.967,.059,gold,1.033],[-.391,.631,.54,dark,.902],[-.091,1.171,.137,alloy,.722]])cyl(desk,m,0,y,0,r,h,b,64)
 for(let j=0;j<28;j++){
  const g=group(desk);g.rotation.y=j*pi/14
  box(g,j%4?gold:blue,0,-.387,.77,.052,.584,.044,.013).rotation.x=-.434
  box(g,j%3?alloy:sunny,0,-.002,1.331,.136,.061,.024,.009)
 }
 const mini=group(cast,-.781,1.233,3.618),set=group(mini),a={},feed=family(set,a)
 box(set,0x7c4026,0,-.063,.418,4.333,.124,2.178,.032)
 for(let j=-5;j<=5;j++)box(set,surface('timber',j%2?0xca8762:0xd29663,.57,.52,.58),0,-.006,.432+j*.193,4.316,.044,.192)
 box(set,weave(0xc3683e),0,.022,.82,3.12,.014,1.224,.005)
 place(set,'hosta',{at:[-1.819,.018,.046],scale:.87,seed:3298,yaw:.51})
 cyl(set,gold,1.794,.549,.03,.03,1.09)
 cyl(set,cream,1.794,1.12,.03,.185,.345,.294,36)
 cyl(set,dark,1.794,.047,.03,.169,.061)
 const marks=group(cast,-.76,1.145,3.729)
 for(const d of [-1,1])for(const y of [0,1.161]){
  const g=group(marks,1.09*d,y,.722)
  box(g,blue,-.062*d,0,0,.136,.016,.023)
  box(g,blue,0,y?-.063:.063,0,.018,.139,.022)
 }
 const live=scr(marks,-.867,1.038,.722,.369,.137,'LIVE','#aa3731','#ffeddb')
 const rewind=scr(marks,-.833,1.038,.722,.438,.141,'<<  2x','#163546','#86fbff')
 const timeline=group(marks,0,-.058,.776)
 box(timeline,alloy,0,0,0,1.85,.024,.029,.01)
 const dot=ball(timeline,sunny,0,0,.026,.036)
 const halo=group(cast),crown=group(halo)
 cyl(crown,gold,0,0,0,.149,.054,.126)
 for(let j=0;j<7;j++){
  const g=group(crown);g.rotation.y=2*pi*j/7
  cyl(g,gold,0,.052,.113,.008,.111,.066,4);ball(g,sunny,0,.113,.116,.017)
  disc(g,j%2?hot:jade,0,.014,.149,.021,.008)
 }
 const focus=group(cast)
 const solo=cradle(focus,0,0,0,.619)
 const grid=group(focus)
 for(let i=0;i<8;i++) {
  const g=group(grid);g.rotation.y=pi*i/4
  const ray=bar(g,new T.MeshBasicMaterial({color:0x63fcff,transparent:true,opacity:.251,depthWrite:false}),[0,-.662,.29],[0,.038,.51],.004)
 }
 const l=new T.PointLight(0x73e3ff,1.151,3.197);l.position.set(-.558,1.013,3.449);cast.add(l)
 const decision=group(cast,-.881,1.627,3.939)
 const worlds=[destination(decision,-.687,.316,.238,0xe4613c,0),destination(decision,.031,.441,.194,0x9280da,1),destination(decision,.721,.248,.206,0x329f96,2)]
 const query=scr(decision,0,-.112,.273,.303,.346,'?','#123c59','#ffe099')
 Object.assign(v,{observer:emperor,mini,replica:a,desk,crown,worlds,watchArmy:army})
 return t=>{
  const rev=Q(t,41.196,41.385,42.158,42.382),zoom=Q(t,42.221,43.704,45.183,46.124)
  const recognize=ease(48.354,49.145,t),choice=ease(51.066,51.672,t)
  const shock=Q(t,44.203,44.462,45.193,45.551)+Q(t,47.795,48.159,48.486,49.02)
  systems(t,0);planet.rotation.y=.064*t;regalia.rotation.y=.061*S(t*3)
  flare.material.opacity=.086+.067*S(t*6)
  emperor.pose(t,1.433+.139*shock,.006,1.531,{s:2.068,yaw:-.414,turn:-.071+.151*S(3*t)+.527*recognize,
   nod:.269+.199*zoom-.37*recognize+.198*choice+.058*S(t*4),tilt:.037*C(4*t)+.186*rev-.211*shock,
   lean:.239+.151*zoom-.315*shock-.158*recognize,wave:.677*rev+.497*choice,rest:.044+.355*rev,stern:.799*Q(t,40.98,41.2,44.22,44.415),talk:shock})
  army.forEach(({a,x,z,d,j},i)=>{
   const awe=ease(48.92+j*.048,49.511+j*.069,t)
   a.pose(t,x*.899,.004,z,{s:1.054,yaw:-d*1.017,phase:i*1.38,turn:.07*C(5*t+i)+awe*.267*d,
    wave:.783*awe,mirrorWave:d>0,tilt:.088*C(3*t+i),lean:.18+.157*awe,nod:.129*S(4*t+i)+.371*awe})
  })
  const time=30.412+2.331*ease(37.633,41.172,t)-2.131*ease(41.277,42.331,t)+.34*ease(42.336,43.844,t)+1.063*ease(43.914,45.367,t)+.748*ease(47.221,48.79,t)
  feed(time)
  const portrait=Q(t,42.291,43.532,45.204,46.332)
  const soloing=ease(48.586,49.071,t)
  const mix=ease(48.395,49.186,t)
  const shrink=1-.999*choice
  mini.visible=choice<.998
  mini.scale.setScalar((.462+.314*portrait+.782*mix)*shrink)
  mini.position.set(-.741-.119*portrait-1.051*mix,1.167-.053*portrait-.054*mix,3.631+.031*portrait)
  mini.rotation.y=.102*S(2*t)*(1-portrait)*(1-mix)
  const envelope=1-.999*soloing
  if(!a.back){
    a.back=group(set)
    for(const o of [...set.children])if(o!==a.back&&o!==a.k.cat)a.back.add(o)
  }
  a.back.scale.setScalar(envelope)
  a.back.visible=soloing<.996
  if(mix>0) {
   const before=a.k.cat.position.clone(),face=a.k.cat.rotation.y
   a.k.play(t,.577,.597,.332,.271,0,0,-.568)
   a.k.cat.position.lerp(before,1-mix)
   a.k.cat.rotation.y=lerp(face,.271,mix)
   a.k.catHead.rotation.z+=.115*recognize
  }
  focus.position.copy(at(a.k.cat))
  focus.position.y-=.126*mix*shrink
  focus.scale.setScalar(.001+mix*shrink);focus.visible=mix>.004&&choice<.991
  grid.rotation.y=t;solo.dial.rotation.y=-1.47*t
  halo.position.copy(at(a.k.catHead));halo.position.y+=.397+.019*S(t*6)
  halo.scale.setScalar(.001+1.343*mix*shrink);halo.visible=t>48.59&&choice<.986
  halo.rotation.y=.497*t
  marks.visible=t<51.367;live.visible=t<41.265;rewind.visible=t>=41.265&&t<42.345
  dot.position.x=-.914+.727*(time-30.412)
  console.dial.rotation.y=.92*t-6.88*ease(41.18,42.376,t)
  decision.visible=t>51.066;decision.scale.setScalar(.001+choice)
  worlds.forEach((o,i)=>{o.rotation.y=t*(1.086+i*.326);o.rotation.z=.439*S(t*3+i)})
 }
}
