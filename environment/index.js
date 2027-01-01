// Distances are metres. The film engine calls the loader before synchronous build().
import * as T from 'three'
import {seed} from './kit.js'
import {hosta,porchPots,flowerBox,hedge} from './garden.js'
import {hydrant,maple,utilityPole,fireEscape,routeMap,sidewalks,streetscape} from './district.js'
import {house,shop,street,road,lamp,wasteBin,skyline,shelter,stopSign} from './street.js'
import {bus,car,truck} from './vehicles.js'
import {preload,look,applyMaterials} from './lookdev.js'
import {cinema} from './cinema.js'
import {registerLoader,registerPass} from './runtime.js'
export {preload,surface,weather} from './lookdev.js'
export {environmentPass} from './runtime.js'
export {effects} from './effects.js'
export {architectural,frontDoor,sidewalks,streetscape} from './district.js'
export {bus,car,truck} from './vehicles.js'

registerLoader(preload)
export const models=Object.freeze(Object.fromEntries(
 [['hosta','Hosta'],['window-flowers','Window-Flowers'],['boxwood','Boxwood']]
 .map(([id,file])=>[id,new URL('./models/'+file+'.glb',import.meta.url).href])
))
const entries={
 'maple':['Pohon maple',(p,o)=>maple(p,0,0,1,seed(o.seed??378))],
 'hosta':['Pot terakota dengan hosta',(p,o)=>hosta(p,o.seed??3298,o.variant%2?-1:1)],
 'porch-pots':['Dua pot di sisi pintu',p=>porchPots(p)],
 'window-flowers':['Kotak bunga dengan sulur',(p,o)=>flowerBox(p,0,o.seed??351).position.set(0,.066,0)],
 'boxwood':['Semak pendek dan pembatas beton',(p,o)=>hedge(p,0,o.seed??1211).position.set(0,0,0)],
 'house-317':['Rumah utama dengan teras dan tanaman',p=>house(p,0,0,0,false,true)],
 'townhouse':['Rumah deret',(p,o)=>house(p,0,0,1+o.variant%7,false,false)],
 'shop':['Toko, kedai kopi atau pusat kebugaran',(p,o)=>shop(p,0,o.variant%3)],
 'skyline':['Gedung latar',(p,o)=>skyline(p,seed(o.seed??865))],
 'fire-escape':['Tangga darurat',p=>fireEscape(p)],
 'road':['Aspal, lajur sepeda dan marka',p=>road(p)],
 'sidewalks':['Trotoar, drainase, penutup saluran dan marka sepeda',(p,o)=>sidewalks(p,seed(o.seed??378))],
 'streetscape':['Hidran, jaringan kabel, tangga darurat dan peta rute',p=>streetscape(p)],
 'hydrant':['Hidran merah',p=>hydrant(p)],
 'streetlight':['Lampu jalan',p=>lamp(p)],
 'utility-pole':['Tiang dan kabel listrik',p=>utilityPole(p)],
 'bin':['Tempat sampah hijau atau biru',(p,o)=>wasteBin(p,0,o.variant%2)],
 'bus-stop':['Halte kaca, bangku dan peta rute',p=>{shelter(p);routeMap(p,.98,1.445,.074)}],
 'bus-sign':['Rambu bus 08',p=>stopSign(p)],
 'route-map':['Papan peta rute',p=>routeMap(p)],
 'car':['Mobil, taksi atau van',(p,o)=>vehicle(car(p,o.variant,0))],
 'bus':['Bus kota',(p,o)=>vehicle(bus(p,o.crowded===true))],
 'truck':['Truk pengangkut sampah',(p,o)=>vehicle(truck(p,o.brand))]
}
export const catalog=Object.freeze(Object.fromEntries(Object.entries(entries).map(([id,[label]])=>[id,label])))
function vehicle(rig){
 rig.p.position.set(0,0,0)
 return (seconds,distance)=>rig.move?rig.move(seconds,distance):rig.drive(distance)
}
export function place(parent,id,{at=[0,0,0],yaw=0,scale=1,variant=0,seed,brand,crowded}={}){
 if(!parent?.isObject3D)throw TypeError('Induk aset harus berupa Object3D')
 if(!Object.hasOwn(entries,id))throw RangeError('Aset lingkungan tidak ditemukan: '+id)
 if(!Array.isArray(at)||at.length!==3||!at.every(Number.isFinite)||!Number.isFinite(yaw)||
  !Number.isFinite(scale)||scale<=0||!Number.isSafeInteger(variant)||variant<0||
  (seed!==undefined&&!Number.isSafeInteger(seed)))throw RangeError('Periksa posisi, rotasi, skala, varian dan seed')
 const root=new T.Group()
 root.name=id
 root.position.fromArray(at)
 root.rotation.y=yaw
 root.scale.setScalar(scale)
 const move=entries[id][1](root,{variant,seed,brand,crowded})
 if(typeof move==='function')root.move=move
 applyMaterials(root)
 parent.add(root)
 return root
}
// Build only the setting. The episode controls actors, traffic, fire, timing,
// narration and the camera. No shot or animation data is injected here.
export function mapleAvenue(room,cast){
 if(!room?.isScene||!cast?.isScene||room===cast)throw TypeError('Gunakan dua Scene untuk room dan cast')
 if(room.getObjectByName('Sunlight')||cast.getObjectByName('Sunlight'))
  throw Error('Bangun Maple Avenue sebelum menambahkan lampu lain')
 const city=street(room,cast)
 city.name='Maple Avenue'
 room.userData.exterior=true
 look(room,cast)
 registerPass(room,(renderer,r,c,camera,width,height,live)=>{
  // Apply the material hooks to actors and props added after the district.
  applyMaterials(r)
  applyMaterials(c,undefined,true)
  return cinema(renderer,r,c,camera,width,height,live)
 })
 return city
}
