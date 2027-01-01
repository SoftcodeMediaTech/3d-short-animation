// Loaded by the native film entry point in every project. The texture loader
// is registered only if the story imports the environment library.
let prepare
const passes=new WeakMap()
export function registerLoader(load){ prepare=load }
export function prepareEnvironment(){ return prepare?.() }
export function registerPass(room,factory){ passes.set(room,factory) }
export function environmentPass(renderer,room,cast,camera,width,height,live=false){
 return passes.get(room)?.(renderer,room,cast,camera,width,height,live)
}
