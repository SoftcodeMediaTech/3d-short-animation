import {catalog,models} from './index.js'
console.log('Maple Avenue · '+Object.keys(catalog).length+' aset · environment/README.md')
for(const [id,label] of Object.entries(catalog))console.log(id.padEnd(19),label,models[id]?'· GLB':'')
