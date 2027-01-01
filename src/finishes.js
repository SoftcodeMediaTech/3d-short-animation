import {T,pi,tau,V,art,random,ball,box,rod,mesh,ring,mat,basic} from './art.js'

const clothMaps=new Map()
export function cloth(color,repeat=4){
 if(clothMaps.has(color))return clothMaps.get(color)
 const rnd=random(198)
 const tile=art(256,256,g=>{
   g.fillStyle='#ebebeb';g.fillRect(0,0,256,256)
   for(let y=0;y<256;y+=4)for(let x=0;x<256;x+=4){
    let a=201+rnd()*49
    g.fillStyle='rgb('+a+','+a+','+a+')'
    g.fillRect(x,y,3,4)
    g.fillStyle='#ffffff80'
    g.fillRect(x+((y/4)%2),y,3,2)
   }
 })
 tile.wrapS=tile.wrapT=T.RepeatWrapping
 tile.repeat.set(repeat,repeat*.55)
 const fabric=new T.MeshStandardMaterial({color,map:tile,bumpMap:tile,bumpScale:.0008,roughness:.91})
 clothMaps.set(color,fabric);return fabric
}
export function wood(){
 const rand=random(418)
 const map=art(2048,512,(g,w,h)=>{
  const shades=['#be6a36','#df8f4a','#ce7b41','#e69252','#bf6e37']
  for(let i=0;i<5;i++){
   g.save()
   g.translate(0,i*h/5)
   g.beginPath();g.rect(0,0,w,h/5);g.clip()
   g.fillStyle=shades[i];g.fillRect(0,0,w,h/5)
   const cx=rand()*1580+260
   for(let j=0;j<190;j++){
    const y=rand()*160-24
    g.strokeStyle=j%4?'#7e29121b':'#fff2a93b'
    g.lineWidth=.4+rand()*2
    g.beginPath()
    for(let x=0;x<=w;x+=8){
     const bend=(y-48)*.71*Math.exp(-(((x-cx)/183)**2+((y-48)/47)**2))
     g.lineTo(x,y+bend+Math.sin(x/121+i+y*.05)*3.3+rand()*1.3)
    }
    g.stroke()
   }
   for(let j=0;j<6;j++){
    g.beginPath();g.ellipse(cx,48,8+9*j,1+1.3*j,.012,0,tau);g.strokeStyle='#6b220f59';g.stroke()
   }
   for(let j=0;j<4;j++){
    const x=rand()*w
    g.fillStyle='#56241885';g.fillRect(x,0,2,h/5)
    g.fillStyle='#fff7c977';g.fillRect(x+2,0,2,h/5)
   }
   g.fillStyle='#6f2b18b0';g.fillRect(0,0,w,2.7)
   g.fillStyle='#ffdc8f';g.fillRect(0,3,w,1.6)
   g.restore()
  }
 })
 return new T.MeshStandardMaterial({map,roughness:.39,bumpMap:map,bumpScale:.0028})
}
export const brass=new T.MeshStandardMaterial({color:0xffb547,roughness:.28,metalness:.38})
function seam(parent,points,r,color){
 const curve=new T.CatmullRomCurve3(points)
 return mesh(parent,new T.TubeGeometry(curve,30,r,7,false),color)
}
export function tailoring(body,hat){
 for(const phi of [-.62,.66,1.75,-1.75]){
  const points=Array.from({length:22},(_,i)=>{
   let a=(i/21)*1.38
   return V(.619*Math.cos(a)*Math.sin(phi),.026+.261*Math.sin(a),-.07+.54*Math.cos(a)*Math.cos(phi))
  })
  seam(hat,points,.006,0xab3522)
 }
 const stitch=mat(0xffcb83)
 for(let j=-8;j<=8;j++){
  const a=j*.134
  const point=t=>V(.623*Math.sin(t),-.026,.02+.535*Math.cos(t))
  rod(hat,stitch,point(a),point(a+.066),.004)
 }
 for(let j=0;j<6;j++){
  const a=tau*j/6
  let petal=ball(hat,0xffedaa,.156+.046*Math.sin(a),.084+.042*Math.cos(a),.546,.012,.023,.005)
  petal.rotation.z=-a
 }
 ball(hat,0xcf5a1b,.156,.084,.554,.024,.024,.009)
 for(const side of [-1,1]){
  ring(body,0x8e4921,side*.19,.711,.415,.038,.007).rotation.x=0
  ball(body,brass,side*.19,.711,.423,.029,.029,.013)
  box(body,0x164960,side*.202,.846,.342,.069,.041,.012,.005)
 }
 for(let j=0;j<8;j++){
  for(let a of [.405,.548])box(body,stitch,-.124+.035*j,a,.422,.018,.004,.004)
 }
 for(let a of [-.136,.136])for(let j=0;j<4;j++)box(body,stitch,a,.417+.033*j,.422,.004,.018,.004)
 box(body,0xe77625,.113,.51,.424,.056,.039,.009,.003)
}
export function lightSet(scene,kind){
 const interior=kind==='room',chart=kind==='lab'
 const fill=new T.HemisphereLight(0xe1edff,0xfeb798,interior?1.06:1.44)
 scene.add(fill)
 function sun(color,intensity,x,y,z,name){
  const l=new T.DirectionalLight(color,intensity)
  l.name=name;l.position.set(x,y+2.33,z)
  l.target.position.set(0,2.33,0);scene.add(l,l.target);return l
 }
 const key=sun(0xffe2b0,interior?2.05:2.62,-4.4,6.1,3.85,'Sunlight')
 sun(0xffda80,interior?1.4:3.25,-3.1,2.7,-4.52,'Warm rim')
 sun(0x99caff,interior?.59:.98,4.4,.72,2.15,'Cool bounce')
 if(chart)return
 key.castShadow=true
 const span=interior?5.95:3.53
 Object.assign(key.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:.5,far:20})
 key.shadow.camera.updateProjectionMatrix()
 key.shadow.mapSize.set(1536,1536)
 key.shadow.bias=-.00018
 key.shadow.normalBias=.006
 key.shadow.radius=2.2
 if(interior){key.shadow.autoUpdate=false;key.shadow.needsUpdate=true}
}
export function prepareShadows(scene){
 scene.traverse(o=>{
  if(!o.isMesh||o.material.side===T.BackSide||o.material.transparent)return
  const span=o.geometry.parameters
  if(span?.width>10&&span?.height<.12)return
  o.castShadow=true
  o.receiveShadow=!o.material.isMeshBasicMaterial
 })
}
export function kitchenDetail(p){
 // Planked trim and patterned ceramic backsplash.
 for(let j=0;j<3;j++)box(p,[0x693125,0xe99b48,0x7c4127][j],0,5+j*.061,-2.87,12,.058,.15,.009)
 const tile=art(192,192,g=>{
  g.fillStyle='#efd39d';g.fillRect(0,0,192,192)
  g.strokeStyle='#18515b';g.lineWidth=5;g.strokeRect(2,2,188,188)
  g.translate(96,96)
  for(let i=0;i<8;i++){
   g.rotate(pi/4);g.fillStyle=i%2?'#259c94':'#194958'
   g.beginPath();g.moveTo(0,13);g.quadraticCurveTo(32,34,0,78);g.quadraticCurveTo(-32,34,0,13);g.fill()
  }
  g.fillStyle='#d05f21';g.beginPath();g.arc(0,0,16,0,tau);g.fill()
 })
 tile.wrapS=T.RepeatWrapping;tile.repeat.x=34
 mesh(p,new T.PlaneGeometry(12,.351),new T.MeshStandardMaterial({map:tile,roughness:.31}),0,1.73,-2.932)
 for(let j=0;j<5;j++){
  const x=-.39+j*.26
  box(p,0xf6db9c,x,3.625,-2.349,.141,.118,.01,.004)
  box(p,0x9a4417,x,3.637,-2.342,.052,.052,.005).rotation.z=pi/4
  box(p,0x64332f,x,3.586,-2.342,.086,.009,.005)
 }
 for(let j=0;j<5;j++){
  let x=.94+j*.59,y=2.34+.11*(j%3)
  ring(p,0xcd8a44,x,y,-2.272,.176,.009).rotation.x=0
  ring(p,0x6c3b30,x,y,-2.277,.157,.006).rotation.x=0
  for(let sign of [-1,1])ball(p,brass,x+sign*.044,y+.162,-2.27,.021)
 }
 for(const side of [-1,1]){
  const x=side<0?-2.37:2.2
  ring(p,brass,x,4.21,-.88,.372,.015)
  ring(p,brass,x,4.46,-.88,.205,.016)
 }
}
