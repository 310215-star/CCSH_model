const assert=require('node:assert/strict')
const api={}
const {outputFiles}=require('esbuild').buildSync({stdin:{resolveDir:process.cwd(),contents:`
 export {applyWestGrade,streetDrop} from './src/environment/west-grade.js'
 export {entranceGeometry,ramps} from './src/buildings/parking/vehicle-entry.js'
 export {navigation} from './src/core/navigation.js'
 export {Scene,Raycaster,Vector3,Matrix4} from 'three'
`},platform:'node',bundle:true,write:false,format:'cjs'})
new Function('module','document',outputFiles[0].text)(api,{createElement:()=>({getContext:()=>({fillText(){},fillRect(){}})})})
const {applyWestGrade,streetDrop,entranceGeometry,ramps,navigation,Scene,Raycaster,Vector3,Matrix4}=api.exports
const scene=new Scene(),walker=navigation({westShift:0,elevation:()=>0})
entranceGeometry(scene,()=>[new Matrix4()],()=>{})
const sidewalk=[[new Matrix4().makeScale(20.75,.16,2.03).setPosition(-56.275,-.01,52.855)]]
applyWestGrade(new Map([[null,sidewalk]]),scene)
scene.updateMatrixWorld(true)
const slabs=scene.children.filter(m=>m.userData.driveSurface&&m.geometry.parameters.height===.16)
let samples=0,maxError=0
for(const r of ramps){
 let last=-streetDrop
 for(let i=0;i<400;i++){
  const x=r.start+(r.end-r.start)*(i+.5)/400
  const y=walker.height(r.level,null,x,r.z)
  const ray=new Raycaster(new Vector3(x,3,r.z),new Vector3(0,-1,0))
  const hit=ray.intersectObjects(slabs,false)[0]
  assert.ok(hit,'missing road at '+x)
  maxError=Math.max(maxError,Math.abs(y-hit.point.y))
  assert.ok(y<last&&last-y<.02)
  last=y
  samples++
 }
 assert.ok(Math.abs(last+r.drop)<.02)
}
assert.ok(maxError<.00001,maxError)
for(const [m] of sidewalk){
 for(const u of [-.49,0,.49]){
  const p=new Vector3(u,.5,0).applyMatrix4(m)
  assert.ok(Math.abs(p.y-walker.height(0,null,p.x,p.z))<.001)
 }
}
const eye=walker.height(-1,null,-46.5,47.8)+1.65
const sight=eye+(-streetDrop+3.04-eye)*(55.05-46.5)/(69.30-46.5)
assert.ok(sight< -3.10+2.66)
console.log('West ramp samples',samples,'max error (mm)',maxError*1000,'lintel margin (m)',-3.1+2.66-sight)
