import {T,V,group,box,ball,rod,ring,cyl,basic,mesh,art,pi,tau,random,flat,shadow,ease} from './king/studio.js'
import {gilt,navy,black,burnt,metal,wood} from './observatory.js'
const ivory=metal(0xffebbc,.25,.15),blue=metal(0x00bdc1,.2,.33),ruby=metal(0xd82724,.23,.33)
const disc=(parent,m,x,y,z,r,h)=>{let o=cyl(parent,m,x,y,z,r,h,r,80);o.rotation.x=pi/2;return o}
const rim=(p,m,z,r,s)=>{let o=ring(p,m,0,0,z,r,s);o.rotation.x=0;return o}
function gear(p,m,x,y,z,r,n,slot=false){
 let b=group(p,x,y,z),shape=new T.Shape()
 for(let i=0;i<n;i++)for(let [f,d] of [[0,.922],[.2,.922],[.32,1],[.68,1],[.8,.922]]){
 const a=(i+f)*tau/n;shape[i+f?'lineTo':'moveTo'](r*d*Math.cos(a),r*d*Math.sin(a))}
 shape.closePath()
 if(slot){
 let h=new T.Path();h.moveTo(.075,-.041);h.lineTo(.343,-.041);h.lineTo(.343,.041);h.lineTo(.075,.041);h.closePath();shape.holes.push(h)
 for(let i=1;i<6;i++){let a=i*tau/6,o=new T.Path();o.absarc(.238*Math.cos(a),.238*Math.sin(a),.078,0,tau);shape.holes.push(o)}
 }
 mesh(b,new T.ExtrudeGeometry(shape,{depth:.037,bevelSize:.003,bevelThickness:.003,bevelSegments:1,curveSegments:10}),m)
 rim(b,slot?burnt:gilt,.04,r*.843,.005)
 disc(b,burnt,0,0,.048,r*.136,.032);disc(b,gilt,0,0,.067,r*.083,.02)
 if(r>.16)box(b,black,0,0,.078,r*.11,.009,.004)
 return b
}
function enamel(){
 let map=art(1200,1200,g=>{
 g.translate(600,600);g.fillStyle='#032337';g.fillRect(-600,-600,1200,1200)
 let rng=random(421)
 for(let i=0;i<12000;i++){g.fillStyle='#85cdf32b';g.fillRect(rng()*1200-600,rng()*1200-600,rng()*2,2)}
 for(let i=0;i<360;i++){
 g.fillStyle=i%5?'#cf9145':'#ffe1a1';g.fillRect(-1.3,-553,i%5?2.6:4,i%5?11:25)
 if(!(i%30)){g.fillStyle='#ffe3a7';g.font='bold 42px serif';g.textAlign='center';g.fillText('ΑΒΓΔΕΖΗΘΙΚΛΜ'[i/30],0,-478)}
 if(i%30===15){g.fillStyle='#44dacf';g.fillRect(-4,-510,8,26)}
 g.rotate(tau/360)}
 for(let r of [555,522,465,460]){g.strokeStyle='#dda552';g.lineWidth=3;g.beginPath();g.arc(0,0,r,0,tau);g.stroke()}
 })
 return basic(0xffffff,{map,transparent:true})
}
export function mechanism(cast){
 const p=group(cast,0,1.75,.83);p.scale.setScalar(.84)
 box(p,wood,0,0,-.126,1.56,1.37,.28,.038)
 box(p,navy,0,0,.02,1.476,1.34,.034,.017)
 for(let d of [-1,1]){
 box(p,gilt,.75*d,0,.049,.047,1.368,.045,.006)
 box(p,gilt,0,.657*d,.051,1.5,.04,.045,.005)
 for(let e of [-1,1]){disc(p,burnt,d*.67,e*.572,.069,.061,.022);disc(p,gilt,d*.67,e*.572,.084,.038,.02);box(p,black,d*.67,e*.572,.096,.049,.007,.003).rotation.z=e*.6}
 }
 disc(p,black,0,0,.069,.651,.066)
 mesh(p,new T.CircleGeometry(.647,100),enamel(),0,0,.104)
 rim(p,gilt,.098,.644,.018);rim(p,gilt,.118,.488,.009)
 const low=gear(p,burnt,0,0,.124,.476,40)
 const carrier=group(p)
 const upper=gear(carrier,gilt,0,0,.187,.426,36,true)
 const pin=group(low,.208,0,.172)
 disc(pin,black,0,0,-.063,.034,.14);disc(pin,ruby,0,0,.014,.043,.02);disc(pin,ivory,0,0,.029,.017,.011)
 for(let d of [-1,1])box(upper,burnt,.208,.046*d,.041,.28,.009,.009)
 const hand=group(p,0,0,.354)
 box(hand,black,0,.232,0,.06,.55,.015,.007)
 box(hand,blue,0,.246,.012,.036,.52,.016,.006)
 box(hand,gilt,0,.52,.02,.074,.074,.02,.007).rotation.z=.785
 ball(hand,basic(0xbaffff),0,.522,.036,.026)
 disc(hand,burnt,0,0,.003,.084,.063);disc(hand,gilt,0,0,.041,.063,.023);ball(hand,blue,0,0,.05,.043,.043,.022)
 // The indicator hinges out for a clear view of the eccentric coupling.
 const cover=group(p,0,-.68,.427)
 box(cover,wood,0,.685,0,1.54,1.363,.075,.022)
 for(let i=-2;i<=2;i++)box(cover,wood,.291*i,.685,.041,.285,1.33,.032,.008)
 for(let d of [-1,1]){box(cover,burnt,.603*d,.68,.07,.081,1.35,.026)
 for(let j=0;j<6;j++)ball(cover,gilt,.603*d,.13+.22*j,.091,.022)}
 box(cover,gilt,0,1.31,.085,.3,.063,.03,.007)
 const sigil=group(cover,0,.68,.091)
 disc(sigil,navy,0,0,0,.312,.026);rim(sigil,gilt,.023,.31,.017)
 for(let j=0;j<16;j++){let o=group(sigil);o.rotation.z=tau*j/16;box(o,gilt,0,.168,.026,.042,j%2?.134:.2,.014).rotation.z=.08}
 disc(sigil,gilt,0,0,.039,.085,.023)
 // Crank, eccentric bearing adjustment and brass registry marks.
 const crank=group(p,-.811,.028,.107)
 disc(crank,burnt,0,0,0,.144,.095);disc(crank,gilt,0,0,.061,.112,.034)
 rod(crank,gilt,V(0,0,.1),V(-.207,0,.1),.036)
 const knob=group(crank,-.207,0,.236)
 disc(knob,wood,0,0,0,.046,.24);disc(knob,gilt,0,0,.126,.053,.02)
 const trigger=group(p,-.498,.766,-.083);cyl(trigger,gilt,0,-.037,0,.045,.17);cyl(trigger,blue,0,.04,0,.083,.066);
 const guide=group(p,0,.718,.031)
 box(guide,burnt,0,0,0,.61,.075,.091,.016)
 for(let i=-6;i<=6;i++)box(guide,ivory,.038*i,0,.049,.005,i%2?.021:.048,.004)
 for(let j of [0,1]){
 box(guide,basic(j?0xffd32c:0x35ffff),.091*j,0,.052,.014,.07,.006)
}
let adjust=group(carrier,0,.777,.062)
 box(adjust,black,0,0,0,.038,.098,.056)
 ball(adjust,ruby,0,.062,0,.07,.066,.07);ring(adjust,gilt,0,.058,0,.067,.008)
 // Mechanical offset exaggerated in the close-up, in drawing units.
 function drive(t){
 let open=ease(2.64,4.16,t)-ease(6.2,7.8,t)+ease(10.3,11.75,t)-ease(56.4,57.64,t)+ease(60,61.47,t)
 cover.rotation.x=1.487*open
 let offset=.091*(1-ease(4.97,5.52,t)+ease(9.1,10.12,t)-ease(27.65,28.16,t)+ease(46.09,47.3,t)-ease(58.72,59.63,t)+ease(64.77,65.68,t))
 carrier.position.x=offset
 const spin=(s,e,n)=>tau*n*Math.max(0,Math.min(1,(t-s)/(e-s)))
 let a=1.15+spin(12.85,21.95,3.2)+spin(28.67,31.84,1.08)
 // Clockwork demonstration, viewed in close-up. Align near/far positions to VO.
 a+=(3.4-a)*ease(42.5,45.6,t)
 if(t>46.9)a=3.4+(t-46.9)*(4*tau-3.4)/8.81
 if(t>55.71)a=4*tau+pi*Math.min(1,(t-55.71)/2.48)
 low.rotation.z=a
 const b=Math.atan2(.208*Math.sin(a),.208*Math.cos(a)-offset)
 upper.rotation.z=b
 crank.rotation.z=a+1
 hand.rotation.z=b; hand.position.x=offset
 return {offset,a,b,open}
 }
 return {trigger,p,drive,knob,adjust,cover,pin,upper,carrier}
}
