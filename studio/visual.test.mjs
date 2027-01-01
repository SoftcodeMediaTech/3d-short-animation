import assert from 'node:assert/strict'
import {PerspectiveCamera,Group,Scene,Mesh,MeshStandardMaterial,BoxGeometry,DirectionalLight,Texture} from 'three'
import {environmentAudit,directionAudit,reviewFrames} from './visual.js'
const plan={
 locations:[{name:'Kafe',at:0,detail:'Papan meja kayu dan cahaya jendela'}],
 actions:[{from:0,to:.5,event:'Meraih cangkir',actor:'a',prop:'cup',contact:'handle'}],
 analogy:{from:.6,to:1.1,actors:['a'],objects:['cup','plate'],contacts:['handle'],activity:'Membawa baki',
  fixed:'Baki',changed:'Letak cangkir',outcome:'Gerak cangkir',returnAt:1.3,returnTo:'cup',consequence:'Memindahkan cangkir'}
}
assert.throws(()=>reviewFrames(null,30,60),/visualPlan/)
assert.throws(()=>reviewFrames({...plan,analogy:null},30,60),/analogi/)
assert.throws(()=>reviewFrames({...plan,locations:[{...plan.locations[0],at:2}]},30,60),/durasi/)
assert(reviewFrames(plan,30,60).includes(39))
function trial(fault){
 const body=new Group(),head=new Group(),hand=new Group(),cup=new Group(),plate=new Group()
 body.add(head,hand);hand.name='hand'
 const camera=new PerspectiveCamera(52,9/16,.05,100)
 camera.position.z=5
 const stage={camera,subjects:{a:{body,head},cup,plate},
  compare:()=>({fixed:[1,fault==='unfair'?2:1],changed:[1,2],outcome:[.5,1]})}
 const audit=directionAudit(stage,plan,30,60)
 for(let f=0;f<60;f++){
  const u=Math.sin(f*.2)
  camera.position.x=.22*u
  body.rotation.z=.12*u
  head.rotation.x=fault==='rigid'?0:.19*u
  hand.position.y=.31*u
  head.position.x=fault==='cropped'?9:0
  head.userData.expression=fault==='frozen'||u>0?'grin':'shock'
  cup.rotation.z=fault==='still'?0:.27*u
  audit.sample(f)
  if(fault!=='missing')audit.contact('hand','handle',0)
 }
 return audit.finish()
}
assert.equal(trial().result.length,2)
for(const [fault,error] of [['frozen',/ekspresi/],['rigid',/gerak/],['cropped',/framing/],['still',/benda tidak berubah/],['missing',/kontak/],['unfair',/perbandingan/]])
 assert.throws(()=>trial(fault),error)
const room=new Scene()
assert.throws(()=>environmentAudit(room,'Kafe'),/material/)
const table=new Mesh(new BoxGeometry(),new MeshStandardMaterial())
const wall=new Mesh(new BoxGeometry(),new MeshStandardMaterial())
wall.position.z=-3;table.receiveShadow=true
room.add(table,wall,new DirectionalLight())
assert.throws(()=>environmentAudit(room,'Kafe'),/material/)
table.material.map=new Texture({width:8,height:8})
environmentAudit(room,'Kafe')
const lens=new PerspectiveCamera(50,9/16,.05,200)
lens.position.z=5
environmentAudit(room,'Kafe',lens)
table.position.x=100
assert.throws(()=>environmentAudit(room,'Kafe',lens),/material/)
console.log('Visual plan · performance, camera, comparison, surfaces and contact checks OK')
