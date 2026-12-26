import {T,V,group,box,ball,rod,ring,cyl,basic,mesh,pi,tau,random,flat,shadow,ease,mix,line,clip} from './king/studio.js'
import {person} from './studio/actors.js'
import {satin} from './studio/surfaces.js'
import {wood,gilt,navy,black,metal} from './courtyard.js'
export const world=(o,...q)=>o.localToWorld(V(...q))
export const H=(t,a,b,c,d)=>ease(a,b,t)-ease(c,d,t)
const S=Math.sin,C=Math.cos
function uniform(a,i){
 const h=a.hat;h.clear()
 const m=satin(i?0xffba0e:0xff5d13),edge=i?navy:black
 const profile=[[.01,.318],[.58,.318],[.568,.435],[.545,.512],[.501,.585],[.448,.643],[.36,.703],[.26,.741],[.14,.768],[.01,.778]]
 const cap=line(mesh(h,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),48),m),.03);cap.scale.z=.91
 line(cyl(h,m,0,.348,.045,.665,.065,.667,54),.027).scale.z=.89
 for(let d of [-1,0,1])ball(h,m,d*.18,.536,-.012,.042,.261-Math.abs(d)*.033,.423)
 if(!i){box(h,edge,0,.466,.52,.271,.134,.032,.012)
 for(let j of [-1,0,1])box(h,0xfff5ac,j*.071,.466,.54,.027,.084,.009)}
 const jacket=a.body.getObjectByName('jacket')
 for(const child of jacket.children)if(child.isGroup)child.visible=false
 const strip=satin(0xfff8db)
 for(let d of [-1,1]){
  const geom=new T.PlaneGeometry(.087,.57,6,15),p=geom.attributes.position
  for(let j=0;j<p.count;j++){
   let r=p.getY(j)+.285,x=p.getX(j)+d*(.226-.081*r)
   p.setXYZ(j,x,.805+r,.84*Math.sqrt(Math.max(.0001,(.442-.035*r-.305*r*r)**2-x*x))+.026)
  }
  geom.computeVertexNormals();strip.side=T.DoubleSide;mesh(jacket,geom,strip)
 }
 cyl(jacket,strip,0,.815,0,.45,.074,.45).scale.z=.85
 box(jacket,edge,.174,1.018,.352,.223,.138,.027,.009).rotation.y=.36
 for(let d of [-1,1])box(jacket,d>0?0xff4522:0xffedcf,.157+d*.039,1.134,.36,.022,.099,.025)
}
export function team(cast,i,mats){
 const a=person(cast,'guest',i,{color:i?0x008a91:0xec4817})
 uniform(a,i)
 a.palms=a.body.children.filter(p=>p.name==='hand')
 a.stone=group(cast)
 box(a.stone,mats[1],0,0,0,1.22,.82,.145,.025)
 a.shoes=[-1,1].map(d=>{
  const shoe=group(cast)
  box(shoe,black,0,.027,.086,.246,.054,.439,.024)
  box(shoe,i?navy:0x994323,0,.06,.086,.236,.018,.424,.008)
  for(let j=0;j<2;j++){
   const strap=mesh(shoe,new T.TorusGeometry(.104,.026,8,28,pi),i?0x263c54:0x873c1f,0,.071,.114+j*.052)
   strap.scale.y=.886
  }
  shoe.rotation.y=d*.22
  return shoe
 })
 return a
}
export function eyewear(cast){
 const g=group(cast),lens=metal(0x081528,.17,.15),frame=0x161220
 for(let d of [-1,1]){
  const p=group(g,d*.218,0,0)
  box(p,frame,0,0,0,.408,.288,.055,.027)
  box(p,lens,0,0,.032,.345,.229,.031,.015)
  for(let j=0;j<2;j++)box(p,basic(0xb8edff),-.063+j*.054,.013,.05,.021-j*.011,.172,.004).rotation.z=-.61
  ball(p,gilt,d*.193,.064,.022,.023)
  box(p,frame,d*.223,.04,-.012,.051,.088,.062,.017)
 }
 box(g,frame,0,.042,0,.11,.052,.047,.016)
 return g
}
export function neighbours(cast){
 const people=[0xeeeeea,0x2e5274,0x9c4929,0x165755,0xf2d8a8,0x4d3842].map((color,i)=>{
  const a=person(cast,'guest',i+4,{color,robe:i%3!==2}),h=a.hat
  h.clear()
  if(i%3!==2){
   line(ball(h,satin(i%2?0xfff6df:0xffffff),0,.453,-.022,.53,.206,.442),.04)
   ring(h,i%2?0x942914:0x261c29,0,.417,0,.48,.044).scale.y=.885
   for(let d of [-1,1])ball(h,0xfff5e3,d*.491,.036,-.203,.154,.518,.205)
  }else line(ball(h,satin(0xfbca70),0,.454,0,.533,.192,.451))
  if(i%3===2){
   const cargo=group(a.body,0,1.87,.711)
   box(cargo,wood,0,0,0,.96,.505,.527)
   for(let d of [-1,1])box(cargo,0xfdd793,.284*d,0,0,.071,.519,.543)
  }
  return a
 })
 function walk(t){
  people.forEach((a,i)=>{
   const u=.29*t+2*pi*i/6+.51
   const z=-8.69+1.81*C(u),busy=i%3===2
   const speed=C(u)
   a(t,10.4*S(u),z,Math.cos(t*2.4+i)>.38?'talk':'smirk',{scale:.81+(i%3)*.036,y:-.018,run:.16+.586*Math.abs(speed),yaw:Math.atan2(10.4*speed,-1.81*S(u)),lean:.049*S(t*4+i),nod:.112*S(t*3+i),turn:.21*S(t*1.83+i),look:C(t*2+i),L:busy?[-.535,1.94,.704]:[-.63,1.49+.28*S(7*t+i),.32+.24*C(7*t+i)],R:busy?[.535,1.94,.704]:[.66,1.59+.44*S(t*3+i),.27-.22*C(t*7+i)]})
  })
 }
 walk.people=people;return walk
}
// Every segment is specified by time, initial and final floor position and steps.
// The planted foot holds its world transform during the other foot's swing.
export const routes=[
 [[6.38,10.64,-1.23,-4.62,-2.9,-1.405,12],[18.02,19.86,-2.9,-1.405,-1.16,-1.14,6],[45.58,47.68,-1.16,-1.14,-1.16,.56,4],[64.16,66.49,.34,1.32,.64,2.96,7],[70.27,73.74,.64,2.96,.64,7.36,11]],
 [[6.56,10.74,1.23,-4.62,2.9,-1.405,12],[17.81,19.94,2.9,-1.405,1.19,-1.14,6],[49.91,53.84,1.19,-1.14,2.62,2.96,11],[70.12,73.59,2.62,2.96,2.62,7.36,11]]
]
export function track(t,i,a){
 const [start,end,x0,z0,x1,z1,n]=routes[i].findLast(r=>r[0]<=t)||routes[i][0]
 const f=clip((t-start)/(end-start))*n,u=Math.min(Math.floor(f),n-1),s=f-u
 const dir=x1-x0<0?-1:1,foot=(u%2? -1:1)*dir,run=S(pi*s)*Math.min(1,f*4,(n-f)*4)
 const plants=[],wear=[],remove=i?49.91:45.58
 const jumping=(p,d)=>{const v=clip((t-p)/d);return 4*v*(1-v)}
 const jump=i?0:1.14*jumping(48.79,.74)+.46*jumping(49.54,.38)+.26*jumping(49.94,.31)
 const glide=(p,d)=>clip((t-p)/d)
 const dx=i?0:.74*glide(48.79,.74)+.39*glide(49.54,.38)+.37*glide(49.94,.31)
 const dz=i?0:.4*glide(48.79,.74)+.17*glide(49.54,.38)+.19*glide(49.94,.31)
 for(let j=0;j<2;j++){
  const d=j*2-1
  let v=clip((u-.5+(d===foot?2*ease(.05,.97,s):1))/(n))
  if(d===foot&&u===0)v=1.5*ease(.05,.97,s)/n
  if(d!==foot&&u===0)v=0
  if(d===foot&&u===1)v=2.5*ease(.05,.97,s)/n
  if(d===foot&&u===n-1)v=1-1.5*(1-ease(.05,.97,s))/n
  if(d!==foot&&u===n-1)v=1-.5/n+ease(.62,1,s)*.5/n
  const departure=1,at=remove+(d===departure?0:i?3.93/11:2.10/4)
  const off=ease(at+.146,at+.26,t)
  const x=mix(x0,x1,v)+(.235+.084*H(t,17.55,17.8,19.96,20.32))*d+(start>=64?0:dx),z=mix(z0,z1,v)+(start>=64?0:dz)
  const shoe=a.shoes[j];shoe.position.set(t>=at?(i?1.19:-1.16)+.235*d:x,t>=at?0:run*.225*(d===foot),t>=at?-1.14:z)
  const back=H(t,at,at+.102,at+.132,at+.248)
  const lead=1-ease(at+.099,at+.233,t)
  const stepOut=(i?1.19:-1.16)+d*.235
  plants.push(V(mix(x,stepOut,lead*(t>=at)),.1-.069*off+jump+run*.225*(d===foot)*(1-lead*(t>=at))+.194*H(t,at+.077,at+.159,at+.198,at+.283)+jump*(j?.32:.074),mix(z,-1.14,lead*(t>=at))-.225*back))
  wear.push(t<at)
 }
 const v=clip(f/n)
 return {x:mix(x0,x1,v)+(start>=64?0:dx),z:mix(z0,z1,v)+(start>=64?0:dz),jump,run:run*.56,plants,wear,swing:run*foot}
}
