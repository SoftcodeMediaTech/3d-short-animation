// CPU-only library checks. No browser, renderer, user recording or network.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js'
import {catalog,models,place,effects,mapleAvenue,environmentPass,preload,surface} from './index.js'
import {prepareEnvironment} from './runtime.js'
const read=file=>fs.readFileSync(new URL(file,import.meta.url))
for(const [name,url] of Object.entries(models)){
 const bytes=read(url)
 assert.equal(bytes.toString('ascii',0,4),'glTF',name)
 assert.equal(bytes.readUInt32LE(4),2)
 assert.equal(bytes.readUInt32LE(8),bytes.length)
 const asset=JSON.parse(bytes.toString('utf8',20,20+bytes.readUInt32LE(12)))
 assert(asset.meshes.length>0&&asset.images.every(image=>image.bufferView!=null))
 assert(asset.materials.some(m=>m.normalTexture&&m.pbrMetallicRoughness.baseColorTexture))
}
const hdr=read('pbr/sky.hdr')
const sky=new RGBELoader().parse(hdr.buffer.slice(hdr.byteOffset,hdr.byteOffset+hdr.byteLength))
assert(sky.width>=1024&&sky.height>=512)
for(const file of fs.readdirSync(new URL('./pbr/',import.meta.url)).filter(s=>s.endsWith('.jpg'))){
 const bytes=read('pbr/'+file)
 assert(bytes.length>1000&&bytes[0]===255&&bytes[1]===216,file)
}
// Exercise the actual URL resolver and texture assignments using local bytes.
const previous=T.TextureLoader.prototype.loadAsync,prevHDR=RGBELoader.prototype.loadAsync
const inputs=new Set()
try{
 globalThis.window={}
 T.TextureLoader.prototype.loadAsync=RGBELoader.prototype.loadAsync=async url=>{
  const file=new URL(url)
  assert(file.protocol==='file:'&&read(file).length>1000)
  inputs.add(url)
  return new T.Texture()
 }
 await Promise.all([prepareEnvironment(),preload()])
 assert.equal(inputs.size,19)
 for(const kind of ['road','brick','cement','timber','tiles','stucco']){
  const material=surface(kind,0xffffff)
  assert(material.map&&material.normalMap&&material.roughnessMap&&material.aoMap,kind)
 }
}finally{
 delete globalThis.window
 T.TextureLoader.prototype.loadAsync=previous
 RGBELoader.prototype.loadAsync=prevHDR
}
function verify(obj,id){
 obj.updateMatrixWorld(true)
 const bounds=new T.Box3().setFromObject(obj)
 assert(!bounds.isEmpty()&&bounds.min.toArray().concat(bounds.max.toArray()).every(Number.isFinite),id)
 let count=0
 obj.traverse(child=>{
  assert(child.matrixWorld.elements.every(Number.isFinite),id)
  if(child.isMesh)count++
 })
 assert(count>0,id)
}
const plain=new T.Scene()
assert.equal(environmentPass(null,plain),undefined)
for(const id of Object.keys(catalog)){
 const item=place(plain,id,{at:[1.25,.125,-4],yaw:.3,scale:.95})
 if(id==='hosta'){
  const leaf=item.getObjectByName('Variegated hosta · 26 curled blades')
  assert(leaf.castShadow&&leaf.receiveShadow)
  const shader={...T.ShaderLib.standard,uniforms:{}}
  leaf.material.onBeforeCompile(shader)
  assert(shader.uniforms.uSolar&&shader.uniforms.uNoise)
  assert(shader.fragmentShader.includes('pathLength')&&shader.fragmentShader.includes('fresnel'))
 }
 assert.deepEqual(item.position.toArray(),[1.25,.125,-4])
 item.move?.(4,6)
 verify(item,id)
 item.removeFromParent()
}
assert.throws(()=>place(plain,'constructor'),RangeError)
assert.throws(()=>place(plain,'maple',{scale:0}),RangeError)
verify(place(plain,'bus',{crowded:true}),'bus with passengers')
const parent=new T.Scene(),actors=new T.Scene()
verify(mapleAvenue(parent,actors),'maple-avenue')
assert.equal(parent.children.filter(o=>o.name==='Sunlight').length,1)
assert.throws(()=>mapleAvenue(parent,actors))
const update=effects(actors)
for(const t of [0,9.6,11,2]){update(t);verify(actors,'fire')}
for(const [width,height] of [[1080,1920],[1920,1080]]){
 const camera=new T.PerspectiveCamera(45,width/height,.02,150)
 camera.position.set(1.421,.179,2.575)
 camera.lookAt(1.125,.194,.658)
 camera.updateMatrixWorld(true)
 const passes=[]
 const renderer={
  shadowMap:{autoUpdate:true},
  setRenderTarget(o){if(o)passes.push([o.width,o.height])},
  render(scene,cam){assert(cam.projectionMatrix.elements.every(Number.isFinite))}
 }
 const paint=environmentPass(renderer,parent,actors,camera,width,height)
 assert.equal(renderer.toneMapping,T.ACESFilmicToneMapping)
 paint(0)
 assert.deepEqual(passes[0],[width,height])
 assert(passes.some(([w,h])=>w===width/2&&h===height/2))
 const first=passes.splice(0)
 paint(16)
 assert.deepEqual(passes,first)
 passes.length=0
 camera.position.set(0,1.5,2)
 camera.lookAt(0,0,10)
 camera.updateMatrixWorld(true)
 paint(1)
 assert(passes.some(([w,h])=>w===width/3&&h===height/3))
 assert(renderer.shadowMap.autoUpdate)
 paint.dispose()
}
console.log(Object.keys(catalog).length+' assets, Maple Avenue, 3 GLBs, 18 PBR maps, HDR, camera sizes and effects OK')
