import {chromium} from 'playwright-core'
import {createServer} from 'node:http'
import {createReadStream,existsSync,writeFileSync,mkdirSync} from 'node:fs'
import {extname,resolve} from 'node:path'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
const mac=process.platform==='darwin',args=process.argv.slice(2),mode=args[0]||'0'
const index=Number(process.env.LANE||0),movie=mode==='part1',width=Number(process.env.WIDTH)||(movie?1920:768)
// Street shots require wet-road and porch reflection passes. Give them shorter ranges.
const ranges=[0,112,333,583,717,905,1148,1386,1620]
const jobs=movie?Array.from({length:1620},(_,n)=>n).slice(ranges[index],ranges[index+1]):
 mode.split(',').map(n=>Math.round(30*Number(n))).filter((n,i)=>!process.env.LANE||i%8===index)
if(!jobs.length||!jobs.every(n=>n>=0&&n<1620))throw Error('Invalid range')
const server=createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html'
 const mime={'.js':'text/javascript','.html':'text/html','.jpg':'image/jpeg','.hdr':'application/octet-stream'}[extname(path)]
 if(!mime||!existsSync(path)||/^(media|renders|work|local|out)\//.test(path)){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':mime});createReadStream(path).pipe(res)
})
server.listen(0,'127.0.0.1');await once(server,'listening')
const folder=process.env.OUT||'out';mkdirSync(folder,{recursive:true})
const options=['--disable-dev-shm-usage','--use-gl=angle','--ignore-gpu-blocklist','--enable-gpu',...(mac&&!process.env.SW?['--use-angle=metal']:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-compositing'])]
const path=mac?'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome':'/usr/bin/google-chrome'
let browser,encoder,done
const base='http://127.0.0.1:'+server.address().port+'/?run=1&w='+width
const label=String(index).padStart(2,'0')
try{
 browser=await chromium.launch({executablePath:path,headless:true,args:options,timeout:90000})
 async function pageFor(){
  const page=await browser.newPage({viewport:{width,height:width*9/16}})
  page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('404'))console.error(m.text().slice(0,1900))})
  page.on('pageerror',e=>console.error(e.stack||e))
  await page.goto(base,{timeout:90000})
  await page.evaluate(async()=>{if(!window.ready)throw Error('Director failed to initialise');await window.ready})
  return page
 }
 let page=await pageFor()
 if(movie){
  encoder=spawn(resolve('node_modules/@ffmpeg-installer/'+process.platform+'-'+process.arch+'/ffmpeg'),['-nostdin','-loglevel','error','-y','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','-','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-video_track_timescale','30000','-movflags','+faststart',folder+'/p1-'+label+'.mp4'],{stdio:['pipe','ignore','inherit']})
  done=once(encoder,'close')
 }
 const start=Date.now()
 for(const [i,n] of jobs.entries()){
  let data
  for(let k=0;k<2;k++){
   let timer
   try{
    data=Buffer.from(await Promise.race([page.evaluate(n=>window.paint(n),n),new Promise((_,bad)=>timer=setTimeout(()=>bad(Error('frame timeout')),180000))]),'base64')
    if(data.length<width*2)throw Error('empty image')
    break
   }catch(e){
    if(k||!movie)throw e
    console.warn('Retry frame',n,e.message);await page.close().catch(()=>{});page=await pageFor()
   }finally{clearTimeout(timer)}
  }
  if(!movie||i%50===0||i===jobs.length-1){
   writeFileSync(folder+'/f'+String(n).padStart(4,'0')+'.jpg',data)
  }
  if(movie&&!encoder.stdin.write(data))await once(encoder.stdin,'drain')
  if(!movie||i%10===0||i===jobs.length-1)console.log('Frame',n,'  ',i+1,'/',jobs.length,((Date.now()-start)*.001).toFixed(1)+'s')
 }
 if(encoder){encoder.stdin.end();if((await done)[0]!==0)throw Error('ffmpeg failed')}
} finally {if(encoder&&!encoder.stdin.writableEnded)encoder.stdin.destroy();await browser?.close();server.closeAllConnections();server.close()}
