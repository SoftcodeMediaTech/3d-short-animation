import {clearing} from './valley.js'
import {drum,detailRoller,finisher} from './plant.js'
import {T,V,pi,random,group,box,cyl,rod,ball,ring,mesh,art,basic,picture,flat,shadow,ease} from './king/studio.js'
import {lumber,enamel,batch} from './outside.js'
const ink=0x112035,stone=0xfce3bf,red=0xdf391b,blue=0x045889,yellow=0xffb614
export function yard(parent,x,z){
 const p=group(parent,x,0,z);p.rotation.y=.43
 const yellow=enamel(0xffb319,.365,.37),blue=enamel(0x07527b,.33,.42)
 detailRoller(p)
 for(const a of [-1,1]){
 const w=group(p,0,.897,a*1.385)
 cyl(w,drum,0,0,0,.897,2.29,.897,64).rotation.z=pi/2
 for(let s of [-1,1]){
 cyl(w,blue,1.167*s,0,0,.656,.075).rotation.z=pi/2
 cyl(w,yellow,1.209*s,0,0,.301,.081).rotation.z=pi/2
 box(p,yellow,s*1.281,1.212,a*1.11,.135,.72,1.35,.06)
 }
 }
 box(p,blue,0,1.167,0,2.2,.46,1.02,.103)
 box(p,yellow,0,2.045,1.136,2.42,.874,2.069,.136)
 box(p,ink,0,2.073,2.18,1.822,.57,.061,.043)
 for(let j=-6;j<=6;j++)box(p,0x475065,.115*j,2.067,2.218,.046,.45,.041)
 box(p,yellow,0,1.822,-1.056,2.42,.352,2.32,.08)
 box(p,ink,0,2.18,-1.312,.974,.306,.771,.13)
 box(p,ink,0,2.605,-1.661,.974,.941,.174,.063)
 rod(p,ink,V(0,2.001,-.21),V(0,2.596,-.51),.06)
 ring(p,ink,0,2.596,-.51,.414,.056).rotation.x=1.05
 for(let d of [-1,1])for(let e of [-1,1])cyl(p,ink,d*1.048,3,-1.09+e*.935,.052,2.236)
 box(p,yellow,0,4.166,-1.11,2.824,.223,2.394,.09)
 cyl(p,ink,-.82,2.958,1.263,.093,1.357);cyl(p,ink,-.82,3.66,1.263,.16,.053)
 if(!x)return p
 for(let j=0;j<3;j++){
 const a=group(parent,x+2.47,0,z+2.3-j*2.33)
 box(a,ink,0,.043,0,.656,.086,.656,.04)
 cyl(a,0xfc4f0c,0,.504,0,.069,.85,.291)
 cyl(a,0xfff8ed,0,.537,0,.151,.18,.203)
 }
 const trip=group(parent,x+3.69,0,z-2.1)
 for(let j=0;j<3;j++)rod(trip,yellow,V(0,2.38,0),V(.779*Math.cos(2.094*j),.019,.779*Math.sin(2.094*j)),.066)
 cyl(trip,ink,0,2.39,0,.288,.16)
 box(trip,yellow,0,2.67,0,.51,.451,.464,.061)
 cyl(trip,ink,.256,2.723,0,.161,.468).rotation.z=pi/2
}
export function fields(room){
 const rnd=random(78911),p=group(room),early=group(room)
 const leaf=art(256,256,(g,w,h)=>{
 for(let i=0;i<59;i++){
 const x=rnd()*w,y=14+64*rnd(),a=(rnd()-.5)*48
 g.strokeStyle=['#e2ae35','#ffe297','#f7ca34','#b87813','#f8c039'][i%5]
 g.lineWidth=2.5;g.beginPath();g.moveTo(x,260);g.quadraticCurveTo(x,121,x+a,y);g.stroke()
 for(let j=0;j<7;j++){
 g.fillStyle=j%2?'#ffd449':'#f2ac29';g.beginPath();g.ellipse(x+a+(j%2-.5)*5,y+j*3.56,2.1,6,(j%2-.5)*1.3,0,6.29);g.fill()
 }
 }
 })
 const card=new T.PlaneGeometry(1.64,1.074),wheat=new T.MeshStandardMaterial({map:leaf,alphaTest:.39,side:T.DoubleSide,roughness:1,emissive:0x4a2b01})
 const grain=art(384,384,(g,w,h)=>{
 g.fillStyle='#ffbe3d';g.fillRect(0,0,w,h)
 for(let k=0;k<23000;k++){g.fillStyle=['#fff4a2aa','#ff78238c','#a7731a55'][k%3];g.fillRect(rnd()*w,rnd()*h,1+rnd()*3,rnd()*7)}
 })
 grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(5,6)
 const straw=new T.MeshStandardMaterial({map:grain,roughness:1}),maize=new T.MeshStandardMaterial({color:0x99be27})
 for(let d of [-1,1]){
 for(let [x,z,w,h,c] of [[35,87,22,30,1],[54,104,11,21,0],[49,64,19,21,1],[25,61,14,13,0],[29,168,19,32,1],[42,133,21,11,0]]){
 const a=group(p,x*d,0,z)
 box(a,c?straw:maize,0,.245,0,w,.545,h)
 if(c){
 for(let i=0;i<Math.ceil(h/1.08);i++)for(let j=0;j<3;j++){
 let plane=mesh(a,card,wheat,(-w/2+.12+.382*j)*d,.542,-h/2+.54+i*1.08)
 plane.rotation.y=1.57+rnd()*.38-.19
 }
 for(let i=0;i<w/1.45;i++)for(let s of [-1,1])mesh(a,card,wheat,-w/2+.66+1.45*i,.52,s*h/2)
 }else for(let i=0;i<15;i++)box(a,0x7ba521,(i-7)*w/15,.523,0,.31,.074,h)
 }
 }
 const map=art(1536,2048,(g,w,h)=>{
 g.fillStyle='#a7a04d';g.fillRect(0,0,w,h)
 for(let i=0;i<560;i++){
 const x=rnd()*w,y=rnd()*h,r=64+rnd()*211
 let grad=g.createRadialGradient(x,y,0,x,y,r)
 grad.addColorStop(0,['#8a9e23b4','#ca834ab0','#577c29b3','#dfb5598c','#749631a8'][i%5]);grad.addColorStop(1,'#79753400');g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r)
 }
 for(let j=0;j<166000;j++){g.fillStyle=['#34460c40','#f4da8084','#31310f3a','#fff09155'][j%4];g.fillRect(rnd()*w,rnd()*h,2+rnd()*3,1+rnd()*4)}
 })
 const field=new T.MeshStandardMaterial({map,roughness:1,bumpMap:map,bumpScale:.041})
 flat(early,field,0,-.011,123,20.6,233.88).rotation.x=-pi/2
 const blades=[],colors=[]
 for(let i=0;i<14300;i++){
 const x=(rnd()-.5)*20.1,z=6.1+232*rnd()
 if(z>72&&z<110||z>110&&x>5||z>200&&x<-7||z<17.62&&x<-8)continue
 const c=new T.Color([0x618222,0x8cac16,0x516d20,0xbca137,0xa69829,0x99ab21][i%6])
 const tall=.062+rnd()*.162
 for(let j=0;j<5;j++){
 let a=rnd()*6.28,u=Math.cos(a),v=Math.sin(a),r=.087*rnd(),X=x+u*r,Z=z+v*r
 blades.push(X-v*.016,-.017,Z+u*.016,X+v*.016,-.017,Z-u*.016,X+u*.086,tall*(.6+.55*rnd()),Z+v*.086)
 for(let k=0;k<3;k++)colors.push(...c.clone().multiplyScalar(k===2?1.45:.61).toArray())
 }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(blades,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
 mesh(early,geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1}))
 const stoneGeo=new T.DodecahedronGeometry(1,0)
 for(let j=0;j<480;j++){
 let a=mesh(early,stoneGeo,[0x937137,0xd1aa6b,0xb29265][j%3],rnd()*39-19.5,-.016,7+rnd()*67)
 a.scale.setScalar(.021+.069*rnd());a.scale.y*=.48
 }
 for(let d of [-1,1])for(let j=0;j<21;j++){
 if(d<0&&j<3)continue
 const x=d*22.52,z=8+j*3.11
 box(p,lumber(),x,.551,z,.126,1.134,.14)
 if(j<20)for(let h of [.31,.89])box(p,lumber(),x,h,z+1.557,.136,.072,3.126)
 }
 clearing(early);yard(early,-11.71,87.6);finisher(early)
 const glass=picture(256,512,(g,w,h)=>{
 g.fillStyle='#dbedf5';g.fillRect(0,0,w,h)
 for(let y=0;y<16;y++)for(let x=0;x<6;x++){
 g.fillStyle=['#5489ae','#6ca5cb','#9ec1d6'][Math.floor(rnd()*3)]
 g.fillRect(43*x+3,32*y+5,35,19)
 }
 })
 for(let j=0;j<43;j++){
 let x=j<21?-154+rnd()*25:-57+(j-21)*5.4,z=j<21?-35+j*5.52:293+rnd()*23
 let h=17+27*rnd()+10*Math.cos(j*.47)
 box(p,glass,x,h/2,z,4.9,h,4.81);box(p,0xfff8ed,x,h,z,5.1,.34,5.03)
 if(j%2)cyl(p,0xca5747,x,h+1.44,z,.099,3)
 }
 batch(early);batch(p)
 return early
}
