// Independent asset turntable. The story always uses the full cinema pass.
import {T,group,box,mat,pi,shadow} from '../production.js'
import {actor} from '../people.js'
import {imperial} from '../legion.js'
export async function review(renderer){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-2,2,1.125,-1.125,.1,40)
 scene.background=new T.Color(0xe8e2d9)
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
 box(scene,mat(0xdce6ef),0,-.056,0,120,.1,120)
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.988
 if(new URLSearchParams(location.search).has('sprout')){
  const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js')
  const asset=await new GLTFLoader().loadAsync('/renders/demo/Sprout.glb')
  const player=new T.AnimationMixer(asset.scene)
  const actions=['Wave','Advance'].map(name=>player.clipAction(T.AnimationClip.findByName(asset.animations,name)).play())
  const pivot=group(scene);pivot.add(asset.scene)
  shadow(pivot,0,.028,.95,.49,.007,.57)
  camera.position.set(0,1.64,12);camera.lookAt(0,.964,0)
  camera.zoom=.994;camera.updateProjectionMatrix()
  return f=>{
   const t=f/30,k=T.MathUtils.smoothstep(t,1.8,2.22),u=T.MathUtils.smoothstep(t,1.56,2.59)
   actions[0].setEffectiveWeight(1-k);actions[1].setEffectiveWeight(k)
   player.setTime(t)
   pivot.rotation.y=-.074+.88*u
   pivot.position.set(-.472+Math.max(0,t-2)*.445,0,-.44+Math.max(0,t-2)*.424)
   renderer.render(scene,camera)
   return renderer.domElement.toDataURL('image/jpeg',.96).split(',')[1]
  }
 }
 const aliens=imperial(scene),cast=[0,1,2,3,4,5,6,4].map((id,i)=>actor(scene,id,{guard:i===7}))
 const shadows=cast.map(()=>shadow(scene,0,0,.89,.48,.003,.73))
 return f=>{
  const close=f>=16&&f<20,ensemble=f>=20,greeting=f>=12&&f<16
  const angle=f<12?f*pi/6:ensemble?(f-20)*pi/2:([0,.48,-.52,1.57][f%4])
  const order=ensemble?[0,6]:[]
  const spacing=1.045,center=ensemble?spacing:0
  const offset=close?1.348:.951
  camera.position.set(0,offset+(ensemble?1.27:.24),12);camera.lookAt(0,offset,0)
  camera.zoom=close?1.658:ensemble?.914:1.02;camera.updateProjectionMatrix()
  aliens.pose(.18,-center,0,0,{yaw:angle,wave:greeting?1:0,nod:greeting?.013:0})
  for(const [i,a] of cast.entries()){
   a.root.visible=shadows[i].visible=order.includes(i)
   if(!a.root.visible)continue
   const x=(order.indexOf(i)+1)*spacing-center
   a(.23,x,0,i===6?'angry':i===0?'worry':'focus',{heading:angle,turn:0})
   shadows[i].position.x=x
  }
  renderer.render(scene,camera)
  return renderer.domElement.toDataURL('image/jpeg',.972).split(',')[1]
 }
}
