import {launchBrowser} from './browser.mjs'
import {spawn,execFileSync} from 'node:child_process'
import {once} from 'node:events'
import {existsSync,mkdirSync,writeFileSync,readFileSync,realpathSync} from 'node:fs'
import {createServer} from 'node:http'
import {resolve,extname,sep} from 'node:path'
import {frames,fps,formats,starts,bounds,potato,binary,story,directionFrames} from './config.mjs'
const [cmd,arg]=process.argv.slice(2),preview=cmd==='preview'
if(!preview&&cmd!=='chunk'&&cmd!=='render')throw Error('preview detik,detik | chunk 1..8 | render')
const parts=cmd==='render'?Array.from({length:8},(_,i)=>i+1):preview?[]:[Number(arg)]
for(const part of parts)bounds(part)
// The extended cloth proof starts before the gust, including the fall and the tug.
const motion=preview&&arg==='sprout'
const models=preview&&(arg==='models'||motion)
if(motion)execFileSync(process.execPath,['studio/export-cast.mjs','renders/demo','Sprout'])
const samples=motion?Array.from({length:120},(_,i)=>i):models?Array.from({length:24},(_,i)=>i):preview&&arg==='cloth'?Array.from({length:1208-879},(_,i)=>879+i):preview&&arg==='tug'?Array.from({length:1208-972},(_,i)=>972+i):preview?[...new Set((arg?arg.split(',').map(Number):story.reviewTimes??starts).map(t=>Math.round(t*fps)))]:[]
if(preview&&!arg){
 for(const f of directionFrames)if(!samples.includes(f))samples.push(f)
 samples.sort((a,b)=>a-b)
}
if(preview && process.env.REVIEW_LANE){
 const lane=Number(process.env.REVIEW_LANE)
 if(!(lane>=1&&lane<=8))throw Error('Invalid preview lane')
 const start=Math.floor(samples.length*(lane-1)/8),stop=Math.floor(samples.length*lane/8)
 samples.splice(stop);samples.splice(0,start)
}
if(samples.some(n=>!Number.isInteger(n)||n<0||n>=frames))throw Error('Waktu pratinjau di luar video')
const server=createServer((req,res)=>{
 try{
  const file=realpathSync(resolve('.'+req.url.split('?')[0]))
  if(!file.startsWith(process.cwd()+sep))throw Error()
  const mime={'.html':'text/html','.js':'text/javascript','.json':'application/json','.glb':'model/gltf-binary','.hdr':'application/octet-stream','.jpg':'image/jpeg','.png':'image/png','.i16':'application/octet-stream'}[extname(file)]
  if(!mime)throw Error()
  res.writeHead(200,{'Content-Type':mime});res.end(readFileSync(file))
 }catch{res.writeHead(404);res.end()}
})
if(process.env.GITHUB_ACTIONS==='true'&&story.parkAssets&&existsSync('studio/park-assets.mjs'))await import('./park-assets.mjs')
if(process.env.GITHUB_ACTIONS==='true'&&story.agoraAssets)await import('./agora-assets.mjs')
const browser=await launchBrowser()
try{
 server.listen(0,'127.0.0.1');await once(server,'listening')
 for(const tag of formats){
  const page=await browser.newPage()
  let pageError
  page.on('pageerror',e=>{pageError=e;console.error(e)})
  await page.goto('http://127.0.0.1:'+server.address().port+(potato?'/king':'')+'/index.html'+(motion?'?wide&models&sprout':models?'?wide&models':tag==='wide'?'?wide':''),{timeout:90000})
  await page.waitForFunction(()=>window.paint!==undefined,null,{timeout:90000})
  await page.evaluate(()=>document.fonts.ready)
  const dir=preview?'renders/check/'+tag:'out/'+tag
  mkdirSync(dir,{recursive:true})
  const draw=async n=>{
   const b=Buffer.from(await page.evaluate(f=>window.paint(f),n),'base64')
   if(pageError)throw pageError
   if(b.length<6000)throw Error('Frame kosong '+n)
   return b
  }
  if(preview){
   for(const n of samples)writeFileSync(dir+'/'+String(n).padStart(6,'0')+'.jpg',await draw(n))
  }else for(const part of parts){
   const [start,end]=bounds(part)
   const proc=spawn(binary('ffmpeg'),['-v','error','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','-','-an','-c:v','libx264','-threads','2','-crf','15','-preset','fast','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709','-video_track_timescale','30000','-y',dir+'/'+part+'.mp4'],{stdio:['pipe','inherit','inherit']})
   const done=once(proc,'close')
   try{
    for(let n=start;n<end;n++){
     if(!proc.stdin.write(await draw(n)))await once(proc.stdin,'drain')
     if((n-start)%50===0)console.log(tag,n,end)
    }
   }finally{proc.stdin.end()}
   if((await done)[0]!==0)throw Error('Encode gagal')
   writeFileSync(dir+'/'+part+'.txt',start+' '+end)
  }
  if(tag!==formats.at(-1))await page.close()
 }
}finally{
 // Stop accepting requests as soon as all outputs have been written. A
 // stalled Chromium shutdown must never keep the local HTTP server alive.
 server.close()
 server.closeAllConnections()
 const shutdown=setTimeout(()=>{
  console.error('Waktu penutupan browser habis. Periksa hasil render.')
  process.exit(1)
 },60000)
 shutdown.unref()
 try{await browser.close()}finally{clearTimeout(shutdown)}
}
