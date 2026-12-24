import {execFileSync} from 'node:child_process'
import {binary} from './config.mjs'
import {launchBrowser,findBrowser} from './browser.mjs'
import assert from 'node:assert/strict'

assert(+process.versions.node.split('.')[0]>=20,'Gunakan Node.js 20 atau lebih baru')
const ff=binary('ffmpeg'),probe=binary('ffprobe')
const opts={timeout:30000,encoding:'utf8'}
const enc=execFileSync(ff,['-hide_banner','-encoders'],opts)
for(const codec of ['libx264','aac','mjpeg','pcm_s16le'])assert(enc.match(new RegExp('\\b'+codec+'\\b')),'Codec tidak tersedia '+codec)
console.log('Rickclips Studio 1.13.0',process.platform,process.arch,process.version)
for(const bin of [ff,probe])console.log(execFileSync(bin,['-version'],opts).split('\n')[0])
if(process.env.GITHUB_ACTIONS!=='true'){
 console.log('Codec OK. Pemeriksaan WebGL hanya di runner GitHub Actions.')
}else{
console.log('Browser',findBrowser()||'Playwright headless shell')
const browser=await launchBrowser()
try{
 const page=await browser.newPage()
 const result=await page.evaluate(()=>{
  const c=document.createElement('canvas')
  c.width=1080;c.height=1920
  const gl=c.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true})
  if(!gl)throw Error('WebGL 2 tidak tersedia. Periksa Chromium dan SwiftShader.')
  const data=new Uint8Array(4)
  gl.clearColor(.25,.5,.75,1);gl.clear(gl.COLOR_BUFFER_BIT)
  gl.readPixels(507,917,1,1,gl.RGBA,gl.UNSIGNED_BYTE,data)
  const debug=gl.getExtension('WEBGL_debug_renderer_info')
  return {renderer:debug?gl.getParameter(debug.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),
   width:gl.drawingBufferWidth,height:gl.drawingBufferHeight,pixel:[...data],error:gl.getError()}
 })
 assert(result.width===1080&&result.height===1920&&result.error===0&&
  result.pixel.every((v,i)=>Math.abs(v-[64,128,191,255][i])<=1),'Uji framebuffer WebGL 2 gagal')
 console.log('WebGL 2 OK',result)
}finally{await browser.close()}
}
