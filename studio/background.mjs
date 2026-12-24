import {spawn} from 'node:child_process'
import {once} from 'node:events'
import assert from 'node:assert/strict'

// Match the Comet review at 90 x 160. Stream one frame at a time, even for long films.
export async function backgroundAudit(ff,file,wide,frames){
 const input=spawn(ff,['-v','error','-xerror','-i',file,'-an','-vf','scale='+(wide?'160:90':'90:160')+':flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],{stdio:['ignore','pipe','inherit']})
 const exited=once(input,'close')
 const pixels=90*160,bytes=pixels*3
 let prev=null,buf=Buffer.allocUnsafe(bytes),used=0
 const r={frames:0,maxBrightNeutralArea:0,brightestFrame:0,maxNeutralArea:0,mostNeutralFrame:0,highestChange:0,largestChangeAt:0,lumaRange:[255,0]}
 for await(const chunk of input.stdout){
  let pos=0
  while(pos<chunk.length){
   const n=chunk.copy(buf,used,pos,pos+Math.min(bytes-used,chunk.length-pos))
   pos+=n;used+=n
   if(used!==bytes)continue
   let bright=0,flat=0,energy=0,jump=0
   for(let i=0;i<bytes;i+=3){
    const a=buf[i],b=buf[i+1],c=buf[i+2],min=Math.min(a,b,c)
    if(min>224)bright++
    if(Math.max(a,b,c)-min<10)flat++
    energy+=a+b+c
    if(prev)jump+=Math.abs(a-prev[i])+Math.abs(b-prev[i+1])+Math.abs(c-prev[i+2])
   }
   if(bright/pixels>r.maxBrightNeutralArea){r.maxBrightNeutralArea=bright/pixels;r.brightestFrame=r.frames}
   if(flat/pixels>r.maxNeutralArea){r.maxNeutralArea=flat/pixels;r.mostNeutralFrame=r.frames}
   if(jump/bytes>r.highestChange){r.highestChange=jump/bytes;r.largestChangeAt=r.frames}
   r.lumaRange=[Math.min(r.lumaRange[0],energy/bytes),Math.max(r.lumaRange[1],energy/bytes)]
   r.frames++;used=0
   const swap=prev;prev=buf;buf=swap??Buffer.allocUnsafe(bytes)
  }
 }
 assert.equal((await exited)[0],0,'Background analysis failed')
 assert.equal(used,0);assert.equal(r.frames,frames)
 return r
}
