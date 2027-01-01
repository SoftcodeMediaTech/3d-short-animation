import * as T from 'three'
import {group,box,ball,mesh,mat,lit,ring,metal,cyl,bar,sign,label,text,worn,seed,shadow,batch,texture,V,pi,ease,lerp} from './environment/kit.js'
import {surface} from './environment/lookdev.js'
export {T,group,box,ball,mesh,mat,lit,ring,metal,cyl,bar,sign,label,text,worn,seed,shadow,batch,texture,V,pi,ease,lerp,surface}
export const ink=0x17223a, cream=0xffedc6, gold=metal(0xf2af45), alloy=metal(0x526587),dark=metal(0x192841),blue=lit(0x65faff),hot=lit(0xff4331),sunny=lit(0xffcd67),jade=lit(0x71ff8a)
export const S=Math.sin,C=Math.cos,Q=(t,a,b,c,d)=>ease(a,b,t)-ease(c,d,t), on=(o,t,a,b)=>o.visible=t>=a&&t<b
export const scr=(p,x,y,z,w,h,str,bg='#102b40',fg='#90ffff')=>label(p,x,y,z,w,h,str,bg,fg)
export function disc(p,m,x,y,z,r,d=.03){const o=cyl(p,m,x,y,z,r,d,r,36);o.rotation.x=pi/2;return o}
export function tube(p,m,a,b,r){let obj=bar(p,m,a,b,r);return (a,b)=>{let v=V(...b).sub(V(...a));obj.position.fromArray(a).addScaledVector(v,.5);obj.scale.y=v.length();obj.quaternion.setFromUnitVectors(V(0,1,0),v.normalize())}}
export function aura(p,color,x,y,z,w,h){
 let map=texture(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.23,'#ffffff76');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,128,128)})
 let o=new T.Sprite(new T.SpriteMaterial({color,map,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));p.add(o);o.position.set(x,y,z);o.scale.set(w,h,1);return o
}
export function weave(c,n=3){
 const m=worn(c,'rock',n,n);m.name='MAT_woven';m.normalScale.set(.15,.15);m.roughness=.91
 const tex=texture(256,256,g=>{const r=seed(378);g.fillStyle='#e4dfdb';g.fillRect(0,0,256,256);for(let i=0;i<256;i+=2)for(let j=0;j<256;j+=3){g.fillStyle='rgba(255,255,255,'+r()*.67+')';g.fillRect(i,j,1,2);g.fillStyle='rgba(30,10,50,'+r()*.16+')';g.fillRect(i+1,j,1,1)}});tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(n,n);m.map=tex;return m
}
export function tv(p,x,y,z,w,h){
 const a=group(p,x,y,z)
 box(a,dark,0,0,0,w+.12,h+.12,.11,.05)
 box(a,ink,0,0,.06,w,h,.03,.013)
 for(const s of [-1,1])box(a,gold,s*w*.38,-h*.5-.08,0,.04,.11,.24)
 const panel=sign(a,0,0,.081,w,h,(c,W,H)=>{
 const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#14264c');g.addColorStop(1,'#c85538');c.fillStyle=g;c.fillRect(0,0,W,H)
 c.fillStyle='#ffb853';c.beginPath();c.arc(W*.6,H*.55,H*.38,0,7);c.fill()
 for(let i=0;i<2;i++){c.fillStyle=i?'#11203c':'#703554';c.beginPath();c.moveTo(0,H);for(let j=0;j<41;j++)c.lineTo(j*W/40,H*(.62+i*.14+S(j*.7+i)*.09+S(j*2.3)*.04));c.lineTo(W,H);c.fill()}
 text(c,'ORBIT',W*.4,H*.37,H*.23,'#fff4cc');text(c,'03   /   17',W*.4,H*.56,H*.08,'#fff4cc')})
 const glare=aura(a,0xffeaa0,0,0,.135,w*1.45,h*1.5)
 return {a,glare}
}
