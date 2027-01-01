// A small sample-based chamber ensemble. All timestamps refer to the picture clock.
import fs from 'node:fs'
import assert from 'node:assert/strict'
export const rate=48000
const library={bass:[43,50],plucks:[62,69,76],reed:[45,52],clarinet:[62,70],
 harp:[45,55,62],bow:[50],bell:[79],horn:[57,60],drum:[49]}
const pan={bass:.1,plucks:-.4,reed:.22,clarinet:-.16,harp:.39,bow:.04,bell:-.28,horn:.24,drum:0}
const bank=new Map()
function take(name,note){
 const pitch=library[name].reduce((a,b)=>Math.abs(note-a)<=Math.abs(note-b)?a:b)
 const key=name+'-'+pitch
 if(!bank.has(key)){
  const b=fs.readFileSync(new URL('./samples/'+key+'.wav',import.meta.url))
  assert(b.toString('ascii',36,40)==='data'&&b.readUInt32LE(24)===24000&&b.readUInt16LE(22)===1)
  const x=new Int16Array(b.buffer,b.byteOffset+44,(b.length-44)/2)
  let peak=0
  for(let i=0;i<x.length;i+=1200){
   let energy=0
   for(let j=i;j<Math.min(i+1200,x.length);j++)energy+=x[j]*x[j]
   peak=Math.max(peak,Math.sqrt(energy/1200))
  }
  bank.set(key,Float32Array.from(x,v=>v/Math.max(peak,3400)))
 }
 return [bank.get(key),.5*2**((note-pitch)/12)]
}
// A phrase is expressed as beat, instrument, interval, dynamics, and duration in beats.
const patterns={
 playful:[.25,8,[[0,'bass',-12,.76,3],[1,'plucks',3,.72],[2,'plucks',7,.58],[3.5,'clarinet',5,.47],[4,'reed',-5,.56],[5,'plucks',3,.61],[6,'plucks',0,.78]]],
 chase:[.17,8,[[0,'bass',-12,.69],[1,'plucks',0,.61],[2,'clarinet',3,.5],[3,'plucks',7,.55],[4,'bass',-5,.68],[4.5,'plucks',10,.46],[5,'plucks',7,.63],[6,'clarinet',5,.57],[7,'plucks',3,.54]]],
 regal:[.34,6,[[0,'bass',-12,.7,2],[0,'horn',0,.5],[1,'plucks',4,.5],[1.5,'plucks',7,.5],[2,'harp',12,.61,3],[3,'bass',-5,.66],[4,'horn',4,.46],[5,'plucks',7,.58]]],
 mystery:[.42,8,[[0,'bow',-12,.37,8],[0,'harp',0,.54,4],[2,'plucks',7,.5],[3.5,'harp',3,.52,3],[5,'plucks',1,.42],[6,'bass',-5,.58,2],[7.5,'plucks',7,.33]]],
 tender:[.51,8,[[0,'bow',-12,.26,7.9],[0,'harp',-5,.62,5],[1,'harp',0,.49,4],[2,'harp',3,.48,5],[3,'harp',7,.58,4],[4,'harp',10,.52,4],[6,'harp',7,.5,3]]],
 reveal:[.21,8,[[0,'drum',-12,.6,5],[0,'horn',0,.71,2],[0,'horn',7,.47,2],[1,'plucks',4,.57],[2,'horn',7,.64],[3,'harp',12,.48,4],[4,'bell',16,.29,4],[4,'bass',-12,.61,3],[6,'plucks',12,.41]]],
 end:[.24,8,[[0,'bass',-12,.71],[1,'plucks',4,.66],[2,'plucks',7,.66],[3,'clarinet',9,.51],[4,'reed',-5,.61],[5,'plucks',7,.57],[6,'harp',12,.74,2],[6,'bell',12,.35,2],[6,'bass',-12,.78,2]]],
 rest:[1,1,[]]
}
export function plan(seconds,shots,{cues=[],accents=[],musicGain=1}){
 assert(Array.isArray(cues)&&Array.isArray(accents)&&Number.isFinite(musicGain)&&musicGain>=0&&musicGain<=3)
 const pilot={banish:'regal',hire:'playful',doodle:'chase',alarm:'mystery',horse:'playful',
  appoint:'regal',vanish:'mystery',haunted:'tender',finish:'reveal',laugh:'chase',ominous:'rest'}
 const rows=cues.length?cues.map(r=>r.slice()):[]
 if(!rows.length){
  for(const shot of shots){
   const mood=Array.isArray(shot)?(pilot[shot[1]]??'playful'):(shot.music??(shot.dark?'mystery':'playful'))
   if(rows.at(-1)?.[1]!==mood)rows.push([Array.isArray(shot)?shot[0]:shot.at,mood,62,.78])
  }
 }
 const notes=[]
 function add(t,instrument,pitch,amp,span){
  assert(Object.hasOwn(library,instrument)&&[t,pitch,amp,span].every(Number.isFinite)&&t>=0&&t<seconds&&span>0&&pitch>=24&&pitch<=96&&amp>=0&&amp<=3,'Invalid music note '+[t,instrument,pitch,amp,span])
  notes.push([t,instrument,pitch,amp*musicGain,Math.min(span,seconds-t)])
 }
 for(const [i,[start,mood,root=62,gain=1]] of rows.entries()){
  const end=rows[i+1]?.[0]??seconds
  assert(Number.isFinite(start)&&start>=0&&start<end&&end<=seconds&&Object.hasOwn(patterns,mood)&&Number.isInteger(root)&&root>=48&&root<=72&&Number.isFinite(gain)&&gain>=0&&gain<=2,'Invalid cue at '+start)
  const [beat,count,phrase]=patterns[mood]
  for(let bar=0;start+beat*bar*count<end;bar++){
   const shift=[0,-5,-2,0][bar%4]
   for(const [b,instr,offset,level,length=1.85] of phrase){
    const t=start+(bar*count+b)*beat+(b%1===0&&b%2?.012:0)
    if(end-t>.069)add(t,instr,root+offset+shift,level*gain,Math.min(length*beat,end-t))
   }
  }
 }
 for(const note of accents)add(...note)
 return {cues:rows,notes:notes.sort((a,b)=>a[0]-b[0])}
}
export function render(seconds,score){
 const count=Math.round(seconds*rate),samples=new Float32Array(count*2)
 for(const [t,name,pitch,amp,span] of score.notes){
  const [wav,step]=take(name,pitch),start=Math.round(t*rate)
  const n=Math.min(Math.round(span*rate),Math.floor((wav.length-1)/step),count-start)
  const fade=Math.min(n*.56,rate*(name==='bow'?.45:.12)),gain=amp*.071
  for(let i=0;i<n;i++){
   const p=i*step,j=Math.floor(p)
   const v=(wav[j]+(p-j)*(wav[j+1]-wav[j]))*gain*Math.min(1,i/130,(n-1-i)/fade)
   samples[(start+i)*2]+=v*(1-pan[name]);samples[(start+i)*2+1]+=v*(1+pan[name])
  }
 }
 // Low-level, cross-fed early reflections keep rests short and preserve the punchline.
 for(let i=count-1;i>=0;i--){
  for(const [delay,k] of [[1423,.105],[2321,.074],[3571,.052],[5273,.036]]){
   if(i<delay)continue
   samples[2*i]+=samples[2*(i-delay)+1]*k
   samples[2*i+1]+=samples[2*(i-delay)]*k
  }
  const fade=Math.min(1,(count-i-1)/(.14*rate))
  samples[2*i]*=fade;samples[2*i+1]*=fade
 }
 return samples
}
