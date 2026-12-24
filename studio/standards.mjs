import assert from 'node:assert/strict'
import {config} from './config.mjs'
import {T} from '../king/studio.js'
import {person} from '../king/cast.js'
import {plan,render,rate} from './score.mjs'
const actor=person(new T.Scene(),'jester',1)
for(const kind of ['fist','spread','point','grip','cup','relax','brush','palette']){
 const hand=d=>[d*.57,1.31,.51,kind,d*.6]
 actor(.5,0,0,'grin',{L:hand(-1),R:hand(1)})
 actor.root.updateMatrixWorld(true)
 const hands=[]
 actor.root.traverseVisible(o=>{
  if(o.name==='palm')hands.push(o)
 })
 assert.equal(hands.length,2)
 for(const palm of hands){
  const digits=palm.children.filter(o=>o.name.startsWith('digit-'))
  assert.equal(digits.length,5)
  assert.equal(new Set(digits.map(o=>o.name)).size,5)
  assert(digits.every(o=>o.matrixWorld.elements.every(Number.isFinite)))
 }
}
if(config.music){
const test=plan(1,[{at:0,music:'playful'},{at:.4,music:'rest'}],{})
const wave=render(1,test)
assert(wave.length===2*rate&&wave.every(Number.isFinite)&&wave.some(x=>Math.abs(x)>.001))
assert(wave.subarray(Math.round(1.2*rate)).every(x=>x===0))
assert.throws(()=>plan(1,[],{cues:[[0,'unknown']]}))
}
console.log('V2 hands OK')

// New projects use ink limbs. Legacy V2 coverage above belongs to the pilot.
const {person:illustrated}=await import('./actors.js')
for(const role of ['king','advisor','worker','foreman','painter','guest']){
 const actor=illustrated(new T.Scene(),role)
 const headMesh=actor.head.getObjectByName('face')
 assert.deepEqual(actor.head.children.filter(o=>o.isMesh).map(o=>o.name),['face'])
 assert.equal(headMesh.children.length,1)
 assert(headMesh.children[0].material.side===T.BackSide&&headMesh.children[0].scale.x<=1.025)
 const {uv,position}=headMesh.geometry.attributes
 for(let n=0;n<position.count;n++)if(position.getZ(n)<-.001)assert.equal(uv.getX(n),1)
 for(const state of ['smirk','shock','panic','laugh','talk','rage','cry','doubt']){
  actor(.5,0,0,state,{lean:.21,pitch:.07,yaw:.23,turn:-.33,L:[-.87,1.72,.44,'point',-.32]})
  actor.root.updateMatrixWorld(true)
  const names=[]
  actor.root.traverseVisible(o=>{
   if(o.name)names.push(o.name)
   assert(o.matrixWorld.elements.every(Number.isFinite))
  })
  for(const limb of ['arm','leg','foot','hand'])assert.equal(names.filter(n=>n===limb).length,2)
  assert(!names.some(n=>n.startsWith('digit-')))
  const face=actor.root.getObjectByName('face').material
  assert(face.isMeshStandardMaterial&&face.map===face.emissiveMap)
  const coat=actor.root.getObjectByName('coat').material
  assert(coat.bumpMap&&coat.roughnessMap&&coat.clearcoat>0&&coat.clearcoat<=.05)
  if(role==='foreman')assert(actor.root.getObjectByName('bowler').material.clearcoat>.2)
  assert(actor.body.getObjectByName('hand').position.distanceTo(new T.Vector3(-.87,1.72,.44))<1e-6)
  for(const foot of actor.feet)assert(Math.abs(foot.getWorldPosition(new T.Vector3()).y-.035)<1e-6)
 }
}
console.log('Guci and rail character silhouettes, hand targets and foot contacts OK')

const {reflections,brass}=await import('./surfaces.js')
assert(brass.metalness>.65&&brass.roughness<.3)
for(const exterior of [false,true]){
 const env=reflections(exterior)
 assert(env.mapping===T.EquirectangularReflectionMapping)
 assert(env.image.data.some(v=>v>T.DataUtils.toHalfFloat(5)))
}
console.log('Lit faces, satin, lacquer, brass and HDR reflections OK')

const {radiance,relief,sunDirection}=await import('./environment.js')
const {finishLighting}=await import('./surfaces.js')
const {lightSet}=await import('../src/finishes.js')
for(const outside of [false,true]){
 const room=new T.Scene(),cast=new T.Scene()
 lightSet(room,'room');lightSet(cast,'stage')
 finishLighting(room,cast,outside)
 assert.equal(cast.environment,reflections(outside))
 assert.equal(cast.environmentIntensity,.72)
 assert.equal(cast.getObjectByName('Sunlight').intensity,2.51)
 assert.equal(room.environment,radiance(outside))
 assert.notEqual(room.environment,cast.environment)
 if(outside){
  assert.equal(room.background,room.environment)
  for(const scene of [room,cast]){
   const sun=scene.getObjectByName('Sunlight')
   const direction=sun.position.clone().sub(sun.target.position).normalize()
   assert(direction.dot(sunDirection)>.9999)
  }
  const {width,height,data}=room.environment.image
  let peak=0
  for(let i=4;i<data.length;i+=4)if(data[i]>data[peak])peak=i
  const azimuth=((peak/4%width+.5)/width-.5)*2*Math.PI
  const elevation=((Math.floor(peak/(4*width))+.5)/height-.5)*Math.PI
  const vector=new T.Vector3(Math.cos(azimuth)*Math.cos(elevation),Math.sin(elevation),Math.sin(azimuth)*Math.cos(elevation))
  assert(vector.dot(sunDirection)>.999)
 }
}
for(const type of ['stone','oak','rock','steel']){
 const maps=relief(type)
 assert.equal(maps,relief(type))
 assert.equal(maps.roughnessMap,maps.aoMap)
 assert(maps.normalMap.image.data.some((v,i)=>i%4===0&&Math.abs(v-128)>2))
 assert(maps.roughnessMap.image.data.some((v,i)=>i%4===1&&v<202))
}
console.log('Environment maps, sun alignment and independent 1.3.1 cast lighting OK')

// Reference dimensions are measured in head widths, without the hat.
// Compare actual mesh bounds so a shifted hem or detached sole fails the test.
for(const [role,w,below,total,robe] of [
 ['foreman',.91,1.22,2.11,false],['worker',.62,1.18,2.04,false],
 ['king',.70,1.34,2.08,true],['advisor',.68,1.01,1.90,true]
]){
 const actor=illustrated(new T.Scene(),role)
 actor(0,0,0,'smirk',{nod:0,tilt:0})
 actor.head.rotation.set(0,0,0)
 actor.root.updateMatrixWorld(true)
 const bounds=obj=>new T.Box3().setFromObject(obj,true)
 const head=bounds(actor.head.getObjectByName('face'))
 const coat=bounds(actor.body.getObjectByName('coat'))
 const jacket=bounds(actor.body.getObjectByName('jacket'))
 const D=head.max.x-head.min.x
 const near=(actual,ratio,eps=.035)=>assert(Math.abs(actual/D-ratio)<eps,role+' got '+actual/D+' expected '+ratio)
 assert(Math.abs(D-1.243)<.002)
 near(coat.max.x-coat.min.x,w)
 near(head.min.y,total)
 near(jacket.min.y,below)
 assert.equal(!!actor.root.getObjectByName('robe'),robe)
 assert(coat.max.y>head.min.y&&coat.max.y-head.min.y<.1)
 for(const arm of actor.body.children.filter(o=>o.name==='arm')){
  near(arm.children[0].geometry.parameters.radiusTop*2,.05,.005)
 }
 for(const hand of actor.body.children.filter(o=>o.name==='hand'))near(hand.children[0].scale.x*2,.1,.006)
 for(const t of [0,.12,.34,.73,1,1.7]){
  actor(t,.4,1,'laugh',{lean:.21,pitch:.14,yaw:.33,turn:-.4})
  actor.root.updateMatrixWorld(true)
  for(const foot of actor.feet){
   const b=bounds(foot)
   assert(Math.abs(b.min.y-.006)<.002&&b.max.y<.066)
   assert(b.getSize(new T.Vector3()).length()>.24)
  }
  if(robe){
   const skirt=bounds(actor.root.getObjectByName('robe'))
   assert(skirt.min.y>0&&skirt.min.y<.1)
   assert(skirt.max.y>bounds(actor.body.getObjectByName('jacket')).min.y)
  }
  actor(t,.4,1,'talk',{run:1,jump:.15,scale:.8})
  actor.root.updateMatrixWorld(true)
  const lowest=Math.min(...actor.feet.map(foot=>bounds(foot).min.y))
  assert(Math.abs(lowest-.156*.8)<.002)
 }
}
assert(!illustrated(new T.Scene(),'king',0,{robe:false}).root.getObjectByName('robe'))
assert(illustrated(new T.Scene(),'guest',0,{robe:true}).root.getObjectByName('robe'))
console.log('Rail and Guci body ratios, soles, robe clearance and jump contacts OK')

// Compare the local contour at equal poses across a seek, with a reversed
// key, and with the night grade. Do not rely on the order of rendered frames.
{
 const {setInkLighting}=await import('./ink.js')
 const cast=new T.Scene(),room=new T.Scene()
 lightSet(room,'room');lightSet(cast,'stage')
 finishLighting(room,cast)
 const actor=illustrated(cast,'king')
 const face=actor.head.getObjectByName('face')
 const rim=face.getObjectByName('ink contour')
 const key=room.getObjectByName('Sunlight')
 const px=face.geometry.attributes.position
 const nx=face.geometry.attributes.normal
 const sides=[-1,1].map(d=>Array.from({length:px.count},(_,i)=>i).find(i=>nx.getX(i)*d>.99999))
 const sample=()=>{
  actor(.36,0,0,'shock')
  return {white:px.array.slice(),tint:rim.geometry.attributes.color.array.slice(),
   width:sides.map(i=>1.022-Math.abs(px.getX(i)))}
 }
 const start=sample()
 assert(start.width[1]>start.width[0]+.01)
 assert(start.width.every(w=>w>.035&&w<.09))
 assert(start.tint.every(n=>n>0&&n<.31))
 for(let i=0;i<8;i++)actor(i*.17,.1,0,'talk',{turn:Math.sin(i)*.95,tilt:.13})
 assert.deepEqual(start,sample())
 key.position.x*=-1
 const reversed=sample()
 assert(reversed.width[0]>reversed.width[1])
 assert.notDeepEqual(start.tint,reversed.tint)
 key.position.x*=-1
 setInkLighting(cast,room,true)
 assert.notDeepEqual(start.tint,sample().tint)
 setInkLighting(cast,room)
 assert.deepEqual(sample(),start)
}
console.log('Contour direction, colour, night grade and repeatability OK')
