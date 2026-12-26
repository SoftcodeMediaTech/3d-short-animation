import {T,V,pi,group,box,cyl,rod,ball,ring,mesh,basic,art,flat,shadow,picture,random} from './king/studio.js'
import {label} from './village.js'
import {batch} from './outside.js'
const dark=0x141925,edge=0x2b3441
const steel=new T.MeshStandardMaterial({color:0xc9d8e5,metalness:.86,roughness:.214})
const red=basic(0xfa0928),led=basic(0xebf8ff)
function finish(color){
 return new T.MeshPhysicalMaterial({color,metalness:.49,roughness:.226,clearcoat:.94,clearcoatRoughness:.13,envMapIntensity:1.24})
}
const maroon=finish(0x970d39),school=finish(0xf8a81e)
const screen=new T.MeshPhysicalMaterial({color:0x37669b,transparent:true,opacity:.124,depthWrite:false,roughness:.09,side:T.DoubleSide,metalness:.35,envMapIntensity:1.6})
const tinted=screen.clone();tinted.opacity=.61
const rubber=new T.MeshStandardMaterial({color:0x1c2026,roughness:.76,bumpScale:.015,bumpMap:art(128,512,g=>{
 g.fillStyle='#aaa';g.fillRect(0,0,128,512);g.fillStyle='#000'
 for(let j=0;j<42;j++)g.fillRect(0,12*j,128,2)
 for(let j=0;j<4;j++)g.fillRect(13+j*30,0,5,512)
})})
function skin(p,c,rows){
 let pts=[],uv=[],idx=[],n=rows[0].length
 for(let j=0;j<rows.length;j++)for(let k=0;k<n;k++){
 pts.push(...rows[j][k]);uv.push(k/(n-1),j/(rows.length-1))
 if(k*j){const i=n*j+k;idx.push(i-n-1,i-n,i,i-n-1,i,i-1)}
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals()
 const m=c.isMaterial?c.clone():new T.MeshStandardMaterial({color:c})
 m.side=T.DoubleSide;return mesh(p,g,m)
}
function wheels(p,zFront,zRear,side,r,truck=false){
 const tires=[]
 for(let d of [-1,1])for(let z of [zFront,zRear]){
 const spindle=group(p,d*side,r,z),hub=group(spindle)
 const bore=(color,x,rad,len)=>cyl(hub,color,d*x,0,0,rad,len,rad,48).rotation.z=pi/2
 bore(rubber,0,r,.382);bore(dark,.193,.79*r,.017);bore(steel,.205,.645*r,.018);bore(edge,.219,.6*r,.019)
 const tire=ring(hub,rubber,d*.15,0,0,r*.817,.103)
 tire.rotation.set(0,pi/2,0)
 const rim=ring(hub,steel,d*.232,0,0,r*.63,.021)
 rim.rotation.set(0,pi/2,0)
 for(let k=0;k<10;k++){
 const a=k*pi*.2
 if(!truck)rod(hub,k%2?edge:steel,V(.245*d,0,0),V(.249*d,.589*r*Math.sin(a),.589*r*Math.cos(a)),.028)
 else boreMark(hub,d,a,r)
 }
 bore(steel,.255,.21*r,.063);bore(dark,.291,.12*r,.023)
 tires.push({hub,spindle,z})
 }
 return (path,turn)=>tires.forEach(({hub,spindle,z})=>{hub.rotation.x=path/r;spindle.rotation.y=z>0?turn:0})
}
function boreMark(p,d,a,r){
 cyl(p,steel,d*.242,.456*r*Math.sin(a),.456*r*Math.cos(a),.054,.043,.054,10).rotation.z=pi/2
}
function grille(p,x,y,z,w,h){
 const m=picture(512,160,(g,a,b)=>{
 g.fillStyle='#080f19';g.fillRect(0,0,a,b)
 for(let j=0;j<12;j++)for(let k=-1;k<41;k++){
 g.strokeStyle='#536071';g.lineWidth=1.9;g.beginPath()
 for(let n=0;n<=6;n++)g.lineTo(k*13+(j%2)*6.5+7.6*Math.cos(n*pi/3),j*13+7.6*Math.sin(n*pi/3))
 g.stroke()
 }
 })
 flat(p,m,x,y,z,w,h)
}
export function sedan(cast){
 const base=group(cast),shell=group(base),doors=[],roll=wheels(base,3.045,-2.84,1.701,.706)
 shadow(base,0,.079,6.5,12.2)
 box(shell,dark,0,.308,.05,3.438,.19,8.33,.092)
 const paint=maroon
 // Transverse rings, rolled shoulders, punched wheel wells and undertray.
 function panel(a,z,w,top,bottom){
 const gap=top-bottom
 return [[-w+.16,bottom,z],[-w,bottom+Math.min(.155,gap*.27),z],[-w,top-Math.min(.281,gap*.52),z],[-w+.072,top-Math.min(.079,gap*.18),z],[-w+.26,top,z],[-w*.57,top+.038,z],[0,top+.057,z],[w*.57,top+.038,z],[w-.26,top,z],[w-.072,top-Math.min(.079,gap*.18),z],[w,top-Math.min(.281,gap*.52),z],[w,bottom+Math.min(.155,gap*.27),z],[w-.16,bottom,z]]
 }
 for(let d of [-1,1]){
 const nose=d>0,z0=nose?3.045:2.84
 const rows=[[nose?1.64:1.93,1.92,1.78,.33],[z0-.88,1.955,1.759,.33],[z0-.85,1.96,1.757,.66]]
 for(let i=0;i<=16;i++){
 const a=pi*i/16
 rows.push([z0-.832*Math.cos(a),1.963,1.739-.052*i/16,.703+.838*Math.sin(a)])
 }
 rows.push([z0+.84,1.961,1.67,.61],[z0+.91,1.948,1.66,.352],[nose?4.55:4.178,1.87,1.542,.364],[nose?4.761:4.349,1.704,1.507,.401])
 const shellRows=rows.map(([z,w,h,b])=>panel(0,z*d,w,h,b))
 skin(shell,paint,shellRows);const last=shellRows.at(-1)
 skin(shell,paint,[last,last.map(([x,y,z])=>[x*.77,1.058,z+d*.066]),last.map(([x,y,z])=>[0,1.064,z+d*.07])])
 }
 box(shell,paint,0,1.072,-1.68,3.838,1.464,.709,.104)
 box(shell,navyTrim(),0,1.212,1.54,3.489,.81,.582,.11)
 box(shell,dark,0,1.54,1.56,3.481,.169,.615,.064)
 for(let d of [-1,1]){
 const seat=group(shell,d*.82,.39,-.041)
 box(seat,0x283442,0,.103,0,1.237,.244,1.165,.113)
 box(seat,0x293542,0,.59,-.588,1.242,1.39,.276,.123).rotation.x=-.117
 box(seat,0x35404e,0,1.61,-.756,.773,.647,.221,.095)
 for(let k of [-1,1])rod(seat,steel,V(.199*k,1.131,-.661),V(.199*k,1.497,-.751),.027)
 const door=group(shell,d*1.829,0,1.583)
 box(door,paint,0,1.032,-1.212,.182,1.407,2.424,.071)
 box(door,steel,d*.012,1.728,-1.212,.184,.048,2.411,.023)
 box(door,steel,d*.104,1.394,-2.107,.05,.074,.426,.031)
 doors.push([door,d])
 box(shell,paint,d*1.829,1.032,-1.456,.182,1.407,1.203,.071)
 box(shell,steel,d*1.937,1.394,-1.579,.06,.072,.36,.027)
 box(shell,edge,d*1.846,.339,-.157,.139,.126,3.901,.052)
 rod(shell,paint,V(d*1.84,1.73,1.868),V(d*1.526,3.292,.506),.091)
 rod(shell,paint,V(d*1.84,1.73,-2.98),V(d*1.491,3.254,-1.496),.139)
 rod(shell,dark,V(d*1.848,1.72,-.833),V(d*1.573,3.25,-.832),.075)
 rod(shell,steel,V(d*1.544,3.263,.506),V(d*1.544,3.263,-1.58),.036)
 skin(shell,tinted,[[[d*1.849,1.754,-2.96],[d*1.849,1.754,-.841]],[[d*1.505,3.258,-1.537],[d*1.534,3.258,-.841]]])
 const spiegel=group(shell,d*2.094,1.943,1.391)
 rod(spiegel,dark,V(-d*.321,-.19,.027),V(),.055)
 ball(spiegel,paint,0,0,0,.297,.122,.168);ball(spiegel,steel,0,0,-.084,.254,.096,.099)
 box(shell,dark,d*1.27,1.209,4.812,.86,.217,.074,.036)
 for(let i=0;i<3;i++)cyl(shell,led,d*(1.098+i*.18),1.198,4.857,.044,.028).rotation.x=pi/2
 box(shell,led,d*1.283,1.344,4.81,.89,.049,.06,.021)
 rod(shell,led,V(d*1.707,1.344,4.8),V(d*1.894,1.41,4.42),.027)
 box(shell,red,d*1.194,1.213,-4.399,.996,.159,.081,.04)
 }
 const roof=[[-1.675,3.19,1.465],[-1.46,3.29,1.541],[-.77,3.335,1.561],[-.04,3.33,1.578],[.36,3.296,1.568],[.58,3.242,1.51]]
 skin(shell,paint,roof.map(([z,h,w])=>[-1,-.96,-.77,0,.77,.96,1].map(v=>[w*v,h+.054-.138*v**6,z])))
 for(let d of [-1,1]){
 const rows=[]
 for(let k=0;k<9;k++){
 let u=k/8
 rows.push([-1,-.83,-.5,0,.5,.83,1].map(a=>[a*(1.84-.33*u),1.74+1.539*u,(d>0?1.92-1.387*u:-3.02+1.373*u)+d*(1-a*a)*.121]))
 }
 skin(shell,d>0?screen:tinted,rows)
 }
 for(let d of [-1,1])rod(shell,edge,V(d*1.283,1.757,1.976),V(d*.177,1.803,2.043),.019)
 box(shell,dark,0,1.232,4.813,1.766,.281,.082,.027)
 box(shell,led,0,1.344,4.861,1.743,.035,.026)
 box(shell,dark,0,.738,4.821,2.49,.562,.112,.055)
 grille(shell,0,.735,4.88,2.396,.481)
 label(shell,'VLG  047',0,.711,4.899,.91,.25,'#eaeef3','#263548')
 box(shell,edge,0,.38,4.602,3.366,.09,.498,.043)
 const wheel=group(shell,.82,1.514,.864)
 rod(shell,steel,V(.82,1.24,1.38),wheel.position,.068)
 ring(wheel,dark,0,0,0,.432,.046).rotation.x=0
 for(let i=0;i<3;i++)rod(wheel,edge,V(),V(.429*Math.cos(i*2.094+.49),.429*Math.sin(i*2.094+.49),0),.061)
 ball(wheel,dark,0,0,0,.144,.144,.071)
 return {base,shell,doors,roll,wheel}
}
const navyTrim=()=>0x202a3a
export function schoolBus(cast){
 const p=group(cast),roll=wheels(p,3.76,-3.259,1.861,.834,true)
 shadow(p,0,0,7.38,14.22)
 box(p,dark,0,.627,0,3.25,.438,10.11,.151)
 box(p,school,0,1.876,-.145,3.492,2.633,10.67,.213)
 box(p,school,0,2.646,-.13,3.977,.911,10.611,.14)
 box(p,edge,0,3.793,-1.313,3.849,2.067,7.946,.175)
 box(p,edge,0,3.799,2.737,3.787,1.894,.13)
 box(p,dark,0,3.128,4.823,3.539,.127,.337,.05)
 for(let d of [-1,1]){
 box(p,dark,.894*d,3.53,2.978,1.047,1.067,.197,.076)
 box(p,dark,.894*d,4.12,2.914,.627,.351,.232,.077)
 }
 const busRim=group(p,.894,3.33,4.271)
 ring(busRim,dark,0,0,0,.345,.047).rotation.x=-.28
 rod(p,steel,V(.894,3.098,4.57),busRim.position,.054)
 for(let j=-1;j<2;j++)rod(busRim,dark,V(),V(.333*Math.sin(j*2.094),-.322*Math.cos(j*2.094),.095*Math.cos(j*2.094)),.034)
 box(p,school,0,4.976,-.237,3.949,.568,10.493,.211)
 box(p,0xffeed2,0,5.268,-.237,3.944,.184,10.39,.085)
 for(let d of [-1,1]){
 for(let j=0;j<7;j++){
 let z=-4.512+j*1.42
 box(p,school,d*1.947,3.848,z-.677,.081,1.901,.139)
 box(p,0x233c50,d*1.936,3.861,z,.075,1.689,1.228,.03)
 box(p,0x587591,d*1.98,4.292,z,.039,.587,1.148)
 box(p,0x384f60,d*1.984,3.516,z,.029,.727,1.135)
 box(p,steel,d*1.999,3.947,z,.024,.038,1.131)
 }
 for(let y of [2.286,2.502,2.833])box(p,dark,d*1.992,y,-.113,.053,.087,10.27)
 for(let z of [-1.601,1.175])box(p,school,d*1.838,1.433,z,.28,1.582,1.89,.071)
 box(p,school,d*1.838,1.433,.011,.28,1.582,1.563,.062)
 for(let z of [-3.259,3.76]){
 for(let i=0;i<14;i++){
 const f=n=>V(d*1.99,.825+1.09*Math.sin(n*pi/14),z+1.09*Math.cos(n*pi/14))
 rod(p,dark,f(i),f(i+1),.084)
 }
 }
 for(let z of [-5.216,4.831]){
 box(p,school,d*1.858,3.86,z,.196,1.85,.222)
 for(let y of [4.865,5.079])cyl(p,red,d*1.524,y,z+(z<0?-.267:.217),.084,.108).rotation.x=pi/2
 }
 rod(p,dark,V(d*1.75,4.52,4.941),V(d*2.323,4.39,5.462),.061)
 box(p,dark,d*2.311,4.104,5.47,.292,.635,.152,.073)
 box(p,dark,d*1.39,1.888,5.246,.648,.437,.101,.045)
 for(let k=0;k<2;k++)cyl(p,led,d*(1.28+k*.226),1.907,5.323,.095,.07).rotation.x=pi/2
 box(p,dark,0,.92,5.277*d-.118,3.974,.34,.316,.097)
 label(p,'SCHOOL BUS',0,4.989,d*5.27-.236,2.562,.456,'#ffb128','#101b27').rotation.y=d<0?pi:0
 }
 const glass=screen.clone();glass.opacity=.285
 flat(p,glass,0,3.878,4.958,3.601,1.64)
 for(let d of [-1,1]){
 box(p,dark,1.805*d,3.851,4.94,.096,1.789,.133)
 box(p,steel,d*.911,4.65,4.971,1.734,.039,.038)
 }
 box(p,edge,0,3.7,5.015,.118,1.997,.076)
 for(let d of [-1,1])rod(p,dark,V(d*1.593,2.921,5.021),V(d*.21,3.13,5.04),.031)
 grille(p,0,1.973,5.206,1.876,1.096)
 for(let i=0;i<5;i++)box(p,steel,0,1.582+.176*i,5.215,1.879,.036,.027)
 label(p,'BUS  12',0,.965,5.328,.973,.267,'#fff4cb','#1a2540')
 for(let z of [-2.67,.172,2.76]){
 box(p,0xdbd6c3,0,5.425,z,1.854,.185,1.517,.08)
 for(let j=-5;j<=5;j++)box(p,edge,0,5.531,z+.113*j,1.376,.026,.054)
 }
 return {p,roll,busRim}
}
