import {build,formats,frames,indexAt,shots,fps,potato,story,config,verifyDirection} from './config.mjs'
import {continuity} from './continuity.js'
import {routeAudit} from './route-audit.js'
import {mkdirSync,writeFileSync} from 'node:fs'
import {directionAudit} from './visual.js'
const results=[],motion=[],direction=[]
let failed=false
for(const format of formats){
 const stage=build(format==='wide')
 if(!stage.contacts){
  if(verifyDirection||config.requireContacts||process.argv.includes('--required'))throw Error('build() must expose contacts(report,t,i)')
  console.log('No contacts registered for '+format+'. No collision coverage claimed.')
 }
 if(potato)continue
 const acting=verifyDirection&&directionAudit(stage,story.visualPlan,fps,frames)
 const audit=continuity(shots),route=routeAudit(stage,story,fps)
 const issues=new Map(),pairs=new Set()
 let count=0,samples=0,f=0
 function report(a,b,gap){
  if(!Number.isFinite(gap))throw Error('Non-finite clearance at frame '+f+' '+a+' vs '+b)
  if(acting&&a==='hand')acting.contact(a,b,gap)
  count++
  const key=a+' / '+b
  pairs.add(key)
  if(gap>=-1e-5)return
  const hit=issues.get(key)??{pair:key,first:f,last:f,depth:0,worst:f}
  hit.last=f
  if(-gap>hit.depth){hit.depth=-gap;hit.worst=f}
  issues.set(key,hit)
 }
 for(f=0;f<frames;f++){
  const t=f/fps
  const i=indexAt(t)
  stage.pose(t,i)
  if(acting)acting.sample(f)
  audit.sample(f,stage.camera)
  route.sample(f)
  if(stage.contacts){
   const before=count
   stage.contacts(report,t,i)
   if(count===before)throw Error('Empty contacts at '+f+' view '+i)
   samples++
  }
 }
 if(acting)direction.push({format,...acting.finish()})
 motion.push({format,...audit.finish(frames),...route.finish()})
 if(!stage.contacts)continue
 const hits=[...issues.values()]
 results.push({format,frames,samples,count,pairs:[...pairs],hits})
 console.log(format,frames,'frames',samples,'views',count,'tests',pairs.size,'pairs',hits.length,'conflicts')
 for(const h of hits)console.log(h.pair,h.first,h.last,'worst',h.worst,h.depth.toFixed(4))
 failed ||= hits.length>0
}
mkdirSync('renders',{recursive:true})
if(direction.length)writeFileSync('renders/direction.json',JSON.stringify(direction,null,2))
writeFileSync('renders/contacts.json',JSON.stringify(results,null,2))
writeFileSync('renders/continuity.json',JSON.stringify(motion,null,2))
if(failed)process.exitCode=1
