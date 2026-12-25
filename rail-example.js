export const classicEffects=true
// One connected move. The rail on the left carries attention from the hand to the ground.
import {T} from './king/studio.js'
import {person} from './studio/actors.js'
import {canyon} from './studio/canyon.js'
import {gesture,cameraPath} from './studio/direction.js'
export const duration=3
export const captions=[[0,'']],accentTimes=[],flashTimes=[]
const point=gesture(.1,{hand:6,hold:37})
const inspect=gesture(.6,{eyes:2,lead:1,head:5,body:7,hand:6,hold:26,release:9,lag:3})
export const sfx=[
 {at:.21,type:'puff',level:.52,pan:-.22,to:-.67},
 {at:.66,type:'whoosh',duration:.27,pan:.42,to:-.11,level:.7},
 {at:inspect.land,type:'clack',duration:.1,pitch:1.65,level:.28},
 {at:1.22,type:'rumble',duration:.98,level:.46,pan:-.64,to:-.2},
 {at:inspect.relax+.04,type:'whoosh',duration:.29,pitch:1.18,pan:-.25,to:.4,level:.62}
]
const wide=[
 [0,-.19,1.66,0,5.23,.02,.42,0],[.7,-.33,1.56,-.1,4.86,.01,.37,0],
 [1.1,-.48,1.39,-.29,4.1,-.05,.64,-.017],[1.61,-1.48,.23,-.95,1.86,-.13,1.13,-.03],
 [1.93,-.69,1.36,-.32,3.93,-.07,.67,-.01],[2.39,.44,2.26,-.07,3.39,.02,.16,0],[3,.73,2.49,0,2.62,.07,.09,0]]
const short=[
 [0,-.05,1.77,0,8.25,.03,.69,0],[.7,.03,1.62,-.1,8.22,.01,.56,0],
 [1.1,-.22,1.48,-.26,7.35,-.08,.8,-.017],[1.61,-1.52,.38,-.95,2.84,-.23,1.29,-.03],
 [1.93,-.06,1.51,-.29,7.53,-.08,.74,-.01],[2.1,.15,1.72,-.18,7.31,-.022,.41,-.004],[2.39,.73,2.14,-.07,5.61,.04,.16,0],[3,1.19,2.45,0,3.76,.025,.1,0]]
export const shots=[
 {music:'playful',line:'Lihat itu!',action:'Petugas menunjuk ke bawah',reaction:'Mata mandor melirik ke kiri',camera:'Ikuti telunjuk'},
 {music:'chase',line:'Relnya bergetar.',action:'Mandor membungkuk',reaction:'Mandor bertahan, mendengar gemuruh',camera:'Susuri arah tatapan sampai ke baja'},
 {music:'end',line:'Kereta?',action:'Mandor menegakkan tubuh',reaction:'Petugas menarik tangan',camera:'Kembali ke wajah mengikuti gerak kepala'}
].map((s,i)=>({...s,at:wide[2*i][0],blur:.22,wide:wide.slice(2*i,2*i+3),short:short.slice(2*i,i===2?undefined:2*i+3)}))
export const indexAt=t=>shots.findLastIndex(s=>t>=s.at)
export function build(wide){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(46,wide?16/9:9/16,.04,80)
 canyon(room,cast)
 const boss=person(cast,'foreman'),worker=person(cast,'worker',1),travel=cameraPath(shots,wide)
 function pose(t,i){
  const p=point(t),d=inspect(t)
  worker(t,-.71,-2.17,t<.32?'doubt':t<.8?'talk':'smirk',{
   scale:.88,turn:.3-.82*p.head,look:1-2*p.eyes,lookY:.71*p.eyes,nod:.31*p.head,
   lean:.15*p.body,hop:p.hat,L:[-.42-.84*p.hand,1.47-.58*p.hand,.32,'point',1.19-2.04*p.hand]})
  boss(t,1.146,0,t<.66?'smirk':t<1.84?'shock':'doubt',{
   scale:.88,look:.18-1.18*d.eyes,lookY:.68*d.eyes,turn:.09-.71*d.head,nod:.47*d.head,
   lean:.56*d.body-.062*d.anticipate-.052*d.settle,pitch:.17*d.body,tilt:-.18*d.head,
   hop:d.hat,hatOffset:[0,0,0,.12*d.trail],
   R:[.43+.37*d.hand,1.89-.29*d.hand,.415],L:[-.6-.18*d.hand,1.53+.54*d.hand,.34]})
  travel(camera,t,i)
 }
 return {room,cast,camera,pose}
}
