import {T,V,group,box,cyl,ball,rod,pi,random,mesh,basic,shadow,ease,mix,bump,clip,art} from './king/studio.js'
import {lumber,enamel} from './outside.js'
import {road} from './village.js'
const S=Math.sin,C=Math.cos,ink=0x182331,orange=0xff4610
const grab=(target,offset,amt,sign)=>({body})=>V(sign*.54,1.64,.29).lerp(body.worldToLocal(target.localToWorld(V(...offset))),amt).toArray()
export const rows=[81,92,103]
export function vest(person){
 const coat=person.body.getObjectByName('jacket')
 const tape=new T.MeshStandardMaterial({color:0xffeb54,emissive:0xee9d08,emissiveIntensity:.18})
 for(let y of [.841,.978]){
 const r=y<.9?.459:.454
 cyl(coat,tape,0,y,0,r,.091,r+.006).scale.z=.859
 cyl(coat,0xe2e6de,0,y,0,r+.008,.037,r+.011).scale.z=.859
 }
 for(let d of [-1,1]){
 const b=box(coat,tape,d*.234,1.182,.318,.095,.398,.041,.012);b.rotation.set(-.38,0,-d*.06)
 box(b,0xf8f9da,0,0,.024,.041,.385,.01)
 }
}
function stake(root){
 const peg=group(root)
 box(peg,lumber(),0,-.907,0,.131,1.814,.131,.011)
 cyl(peg,0xa9753b,0,-1.919,0,.094,.221,0,4).rotation.y=pi/4
 for(let k=0;k<5;k++)box(peg,k%2?0xfffbeb:orange,0,-.07-.14*k,0,.152,.14,.152)
 const flag=group(peg,0,-.221,.069)
 const cloth=box(flag,orange,0,0,.272,.022,.214,.55)
 box(cloth,0xfff0c7,0,0,.094,.029,.211,.051)
 return {peg,flag}
}
function mallet(root){
 const h=group(root)
 cyl(h,lumber(),0,.27,0,.05,.928)
 cyl(h,0x254054,0,-.008,0,.059,.391)
 for(let i=0;i<4;i++)cyl(h,orange,0,-.161+i*.097,0,.061,.021)
 box(h,enamel(0x182032,.41,.48),0,.745,0,.254,.266,.54,.044)
 for(let d of [-1,1])box(h,enamel(0x98a7b1,.46,.3),0,.745,.288*d,.272,.28,.086,.024)
 cyl(h,orange,0,.878,0,.064,.021)
 return h
}
function grit(parent,seed){
 const rng=random(seed),geo=new T.DodecahedronGeometry(1,0)
 const chips=Array.from({length:19},(_,i)=>{
 const c=mesh(parent,geo,[0x76411b,0xb46a34,0xd39e64,0x7f5d31][i%4])
 return {c,a:rng()*6.28,f:.34+rng()*.53,r:.015+.046*rng(),v:.43+rng()*.63}
 })
 return (x,z,u)=>{
 for(const {c,a,f,r,v} of chips){
 const k=clip(u/f)
 c.position.set(x+C(a)*(.09+v*k),.047+v*k*(1-k)*2,z+S(a)*(.09+v*k))
 c.scale.setScalar(r*(1-k*k));c.rotation.set(k*9,a,k*4)
 }
 }
}
export function survey(cast,crew){
 const lot=group(cast),staff=rows.map((z,i)=>{
 const {peg,flag}=stake(lot),hammer=mallet(lot),dirt=grit(lot,1569+i)
 const pit=cyl(lot,0x412613,0,.002,z,.139,.01,.139,10)
 const shadowPeg=shadow(lot,0,z,.81,.61)
 return {peg,flag,hammer,dirt,z,pit,shadowPeg}
 })
 for(let z of [9,19,29,39,49,59,69]){
 const {peg}=stake(lot);peg.position.set(road(z),1.52,z)
 }
 const pins=[74.54,111.7,119.6,128,139,150,161,172,183,194,205,216,227,239,251,263,275,288,301,314,327,340,353,366,379,392,405,418,431,444,457,470,483,496,509,522,535,548,561,574,587,600].map(z=>{let s=stake(lot);s.peg.position.set(road(z),1.52,z);return s})
 // A chalk snap line is stretched only after the final hammer blow.
 const seq=[pins[0],...staff,...pins.slice(1)]
 const tape=seq.slice(1).map(()=>box(lot,basic(0xfff3ae),0,0,0,.092,.032,1))
 function pose(t){
 lot.visible=t<14.65
 const e=(a,b)=>ease(a,b,t)
 pins.forEach(({flag},i)=>flag.rotation.x=.18*S(11*t+i))
 for(let i=0;i<staff.length;i++){
 const {peg,flag,hammer,z,dirt,pit,shadowPeg}=staff[i]
 let u=t-[0,.18,.32][i]
 const E=(a,b)=>ease(a,b,u),W=(a,b,c,d)=>E(a,b)-E(c,d),B=(a,d)=>bump(u,a,d)
 const pull=E(.415,.83),carry=E(.91,2.19),drop=E(1.98,2.31)
 const hits=[2.61,3.11,3.61],phase=hits.reduce((f,s)=>f+W(s-.255,s,s+.035,s+.245),0)
 const settle=hits.reduce((f,s)=>f+.139*E(s,s+.049),0)
 const advance=road(z)*carry
 const top=1.59+pull*.903-drop*.54-settle
 peg.position.set(advance,top,z);peg.rotation.z=.155*W(.59,.95,1.69,2.16)*S(5*u)
 flag.rotation.x=.19*S(12*t+i)+.32*phase
 pit.scale.setScalar(E(.451,.676));shadowPeg.position.x=advance
 const impact=hits.filter(s=>s<=u).at(-1)??.54
 dirt(advance,z,u<.54?1:u-impact)
 const recoil=B(.68,.5),strike=hits.reduce((v,k)=>v+B(k-.128,.33),0)
 const rest=E(3.79,4.22)
 hammer.rotation.set(mix(.09+.21*pull+1.271*phase-.49*B(2.05,.24),pi/2,rest),pi/2,0,'YXZ')
 const aim=V(advance-.745,top+.332,z)
 hammer.position.set(advance-.49,2.06+.23*recoil+.72*S(phase*pi),z-1.24)
 hammer.position.lerp(aim,phase).lerp(V(advance-.43,.332,z-1.07),rest)
 const strain=W(0,.34,.48,.81),down=W(1.91,2.29,2.4,2.55),move=W(.89,1.16,1.95,2.24)
 const turnback=E(4.27,4.8),hike=i?W(4.78,5.09,8.81,9.38):W(4.8,5.09,6.52,6.94)
 let ax=advance-.968,az=z-.302
 if(!i){
 ax-=5.55*E(4.75,6.35)
 ax-=.53*E(6.35,6.91)
 az-=.43*E(5.87,6.91)
 }else{
 ax=mix(ax,i===1?-8.82:6.68,E(4.85,9.35))
 az+=2.45*E(5,8.67)
 }
 const yaw=i===0?1.57-3.14*turnback-1.57*E(5.79,6.51)+1.57*E(9.15,9.74)+1.57*E(9.74,10.46):1.57-(i===1?3.14:0)*turnback+(i===1?.66:-.66)*E(8.97,9.64)
 let face=u<.19?'doubt':u<.57?'rage':u<.94?'shock':u<1.6?'grin':u<2.33?'doubt':u<3.82?(phase>.58?'rage':'smirk'):u<4.23?'laugh':u<4.85?'smirk':hike>.3?'talk':'grin'
 const opts={yaw,run:move*.76*(i===1?-1:1)+hike*1.18,stance:.12+.11*strain,
 pitch:.52*strain-.279*recoil+.24*down+.285*strike+.16*hike,
 lean:.161*strain-.22*recoil-.18*phase+.124*S(11*u)*move+.18*B(4.09,.47),
 nod:.29*strain-.21*recoil+.33*phase+.17*B(3.87,.29),look:W(.71,.94,1.98,2.31)-.88*E(4.02,4.28),
 turn:.25*strain+.29*B(1,.63)-.392*W(4.02,4.29,4.7,5.11)+.24*S(4*t)*hike,
 hop:.22*B(.57,.37)+.12*strike+.1*B(3.91,.33),
 jump:.153*recoil,crouch:.291*strain+.11*down+.113*strike,
 flush:.37*strain+.196*strike}
 if(u<4.27){
 opts.L=grab(peg,[0,-.185,.057],1-E(2.27,2.48),-1)
 opts.R=grab(hammer,[0,0,0],1-E(3.72,3.96),1)
 }
 if(i===2){
  ax+=14.5*E(21,27.3)
  opts.run+=W(21,21.41,26.91,27.3)
  opts.yaw+=.66*E(20.91,21.38)-2.74*E(27,27.69)
 }
 if(i||t<7.23)crew[i](t,ax,az,face,opts)
 }
 tape.forEach((m,k)=>{
 const a=seq[k].peg.position,b=seq[k+1].peg.position
 const u=e(3.52+.072*k,3.71+.072*k)
 m.position.copy(a).lerp(b,.5*u);m.position.y=.32;m.rotation.y=Math.atan2(b.x-a.x,b.z-a.z)
 m.scale.z=Math.hypot(b.x-a.x,b.z-a.z)*u
 })
 }
 function check(report,t){
 staff.forEach(({peg,hammer},i)=>{
 const u=t-[0,.18,.32][i],name=['pull','survey B','survey C'][i]
 const position=(o,...xyz)=>o.localToWorld(V(...xyz))
 const hands=crew[i].body.children.filter(o=>o.name==='hand')
 if(u<2.27)report('hand',name,.012-position(hands[0]).distanceTo(position(peg,0,-.185,.057)))
 if(u<3.72)report('hand',i?'hammer '+i:'mallet',.012-position(hands[1]).distanceTo(position(hammer)))
 const tip=position(hammer,0,.745,.331)
 report('hammer '+i,'soil',tip.y)
 if(u<3.82){
 const d=tip.clone().sub(peg.position)
 report('hammer '+i,'stake',Math.max(Math.abs(d.x)-.211,Math.abs(d.z)-.208,d.y))
 }
 if(u>.88&&u<1.98)report('stake '+i,'in transit',position(peg,0,-2.03,0).y-.05)
 })
 }
 return {pose,check,staff}
}
