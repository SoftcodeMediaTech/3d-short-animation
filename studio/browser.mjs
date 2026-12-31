// Shared by the preflight and the renderer. Do not start an external service.
import {chromium} from 'playwright-core'
import {existsSync} from 'node:fs'
import {delimiter,resolve} from 'node:path'

export function findBrowser(){
 const custom=process.env.CHROME
 const paths=(process.env.PATH||'').split(delimiter).filter(Boolean)
 const lookup=name=>paths.map(dir=>resolve(dir,name))
 if(custom){
  const path=[resolve(custom),...lookup(custom)].find(existsSync)
  if(!path)throw Error('CHROME tidak ditemukan. Periksa jalur atau hapus variabel CHROME.')
  return path
 }
 return ['/usr/bin/google-chrome','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/chromium','/usr/bin/chromium-browser',chromium.executablePath(),
  ...['chrome','chromium','google-chrome-stable'].flatMap(lookup)].find(existsSync)
}
export async function launchBrowser(){
 if(process.env.GITHUB_ACTIONS!=='true')throw Error('Pratinjau dan render hanya di GitHub Actions. Gunakan Review frames atau Rickclips Studio.')
 const mode=process.env.RICKCLIPS_GPU||'swiftshader'
 if(mode!=='swiftshader'&&!(mode==='metal'&&process.platform==='darwin'))
  throw Error('RICKCLIPS_GPU menerima swiftshader atau metal (macOS).')
 const flags=mode==='metal'?['--enable-gpu','--use-angle=metal','--ignore-gpu-blocklist']:
  ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-compositing']
 // If Playwright has only installed headless shell, let it resolve its default executable.
 return chromium.launch({executablePath:findBrowser(),headless:true,timeout:120000,
  args:['--use-gl=angle',...flags,'--disable-dev-shm-usage','--disable-background-timer-throttling']})
}
