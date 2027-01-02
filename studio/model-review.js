// Independent asset turntable. The story always uses the full cinema pass.
import {T,group,box,mat,pi,shadow} from '../production.js'
import {actor} from '../people.js'
import {imperial} from '../legion.js'
export function review(renderer){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-2,2,1.125,-1.125,.1,40)
 scene.background=new T.Color(0x8193a5)
 scene.add(new T.HemisphereLight(0xe5f3ff,0xffd6be,1.5))
 for(const [x,y,z,c,p] of [[3,4,-3,0xafddff,3.65],[-3,5,5,0xffead5,2.7],[4,1,3,0xc2e5ff,.61]]){
  const key=new T.DirectionalLight(c,p)
  key.position.set(x,y,z);scene.add(key)
  if(x<0){
   key.castShadow=true;key.shadow.normalBias=.003;key.shadow.bias=-.00012
   Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.1,far:18})
   key.shadow.camera.updateProjectionMatrix();key.shadow.mapSize.setScalar(2048)
  }
 }
 box(scene,mat(0x8497a6),0,-.056,0,120,.1,120)
 const aliens=imperial(scene),cast=[0,1,2,3,4,5,6,4].map((id,i)=>actor(scene,id,{guard:i===7}))
 const shadows=cast.map(()=>shadow(scene,0,0,.89,.48,.003,.73))
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06
 return f=>{
  const close=f>=16,extra=f>=12&&f<16
  const angle=f<12?f*pi/6:extra?(f-12)*pi/2:f%4*pi/6
  const order=extra?[2,4,5,7]:f<16?[0,3,1,6]:f<20?[0,6]:[3,1,2]
  const invader=!extra&&f<20
  const count=order.length+Number(invader),spacing=close?.837:.905,center=(count-1)*spacing/2
  const offset=close?1.656:1.064
  camera.position.set(0,offset+1.5,12);camera.lookAt(0,offset,0)
  camera.zoom=close?1.493:.816;camera.updateProjectionMatrix()
  aliens.root.visible=invader
  if(invader)aliens.pose(.52,-center,0,0,{yaw:angle,anger:.77})
  for(const [i,a] of cast.entries()){
   a.root.visible=shadows[i].visible=order.includes(i)
   if(!a.root.visible)continue
   const x=(order.indexOf(i)+Number(invader))*spacing-center
   a(.23,x,0,i===6?'angry':i===0?'worry':'focus',{heading:angle,turn:0})
   shadows[i].position.x=x
  }
  renderer.render(scene,camera)
  return renderer.domElement.toDataURL('image/jpeg',.972).split(',')[1]
 }
}
