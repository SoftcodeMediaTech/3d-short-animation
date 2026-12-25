// Shared by the offline SRT writer and browser renderer. Keep hand-aligned
// cues verbatim. The subdivision of longer phrases is an estimate only.
export function captionTrack(input,duration){
 return input.flatMap((cue,i)=>{
  const [start,text,...flags]=cue
  const end=input[i+1]?.[0]??duration
  if(!Number.isFinite(start)||start<0||end>duration||typeof text!=='string'||end<start||end===start&&text)
   throw Error('Invalid caption '+i)
  const words=text.trim().split(/\s+/u)
  if(words.length<=2)return [cue]
  const pieces=[]
  for(let j=0;j<words.length;j+=2)pieces.push(words.slice(j,j+2).join(' '))
  const weight=pieces.map(s=>Math.max(5,Array.from(s).length))
  const total=weight.reduce((x,y)=>x+y,0)
  let n=0
  return pieces.map((s,j)=>{
   const at=start+(end-start)*n/total
   n+=weight[j]
   return [at,s,...flags]
  })
 })
}
export function drawCaption(ctx,track,t,wide,captionY){
 const text=track.findLast(c=>t>=c[0])?.[1]
 if(!text)return
 const y=captionY?.(t,wide)??(wide?850:1340)
 ctx.save()
 ctx.translate(wide?960:540,y)
 if(wide)ctx.scale(.78,.78)
 ctx.textBaseline='middle';ctx.textAlign='center';ctx.lineJoin='round'
 ctx.font='bold 88px "DejaVu Sans",sans-serif'
 ctx.shadowColor='#0c0a13a0';ctx.shadowBlur=4;ctx.shadowOffsetY=6
 ctx.lineWidth=19;ctx.strokeStyle='#0a0810';ctx.strokeText(text,0,0,873)
 ctx.shadowColor='transparent';ctx.lineWidth=3;ctx.strokeStyle='#ffffff';ctx.strokeText(text,0,0,873)
 ctx.fillStyle='#ffffff';ctx.fillText(text,0,0,873)
 ctx.restore()
}
