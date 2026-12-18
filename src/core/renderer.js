import {makeDraw} from "./visibility.js"
import {InstancedMesh,MeshStandardMaterial} from 'three'
import {campusRegions} from './regions.js'

export function buildCampusScene(scene,batches,finish,westShift,renderer,roofs,X,Z){
 const {register,regions}=campusRegions(roofs,X,Z)
 const layers=[]
 let windows
 for(const [geometry,items] of batches){
  if(!items.length)continue
  const mesh=new InstancedMesh(geometry,finish.mats.get(geometry)||new MeshStandardMaterial(),items.length)
  if(geometry===finish.pane)windows=mesh
  items.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
  mesh.castShadow=mesh.receiveShadow=true
  scene.add(mesh)
  layers.push(register(mesh))
 }
 // Reflections and static shadows always see the complete campus.
 finish.capture(renderer,scene,windows,westShift)
 return {regions,layers,draw:makeDraw(renderer,scene,regions,layers)}
}
