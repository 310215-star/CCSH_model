import {boxDetail} from './detail.js'
import {Frustum,Matrix4,InstancedBufferAttribute,DynamicDrawUsage} from 'three'

// Positive support point of an AABB for each plane. No centre-only culls.
export function intersects(planes,b,i){
 for(let j=0;j<6;j++){
  const p=planes[j],{x,y,z}=p.normal
  if(x*b[i+(x>0?3:0)]+y*b[i+(y>0?4:1)]+z*b[i+(z>0?5:2)]+p.constant<0)return false
 }
 return true
}
function scratch(source){
 return new InstancedBufferAttribute(new Float32Array(source.array.length),source.itemSize).setUsage(DynamicDrawUsage)
}
function update(attribute,length){
 attribute.clearUpdateRanges()
 attribute.addUpdateRange(0,length*attribute.itemSize)
 attribute.needsUpdate=true
}
function visibilityLayer({mesh,cells,bounds}){
 const detail=mesh.parent?.isScene?boxDetail(mesh,bounds):null,original=mesh.geometry
 const {instanceMatrix,instanceColor,count}=mesh
 const matrices=scratch(instanceMatrix),colors=scratch(instanceColor)
 const visible=new Uint8Array(count)
 // Keep the original ordering, including coincident trim and panes.
 mesh.computeBoundingSphere()
 return {
  prepare(planes,camera){
   if(!mesh.visible)return
   if(detail&&camera)mesh.geometry=detail(camera)
   visible.fill(0)
   for(const {region,indices} of cells){
    if(!region.visible)continue
    for(let k=0;k<indices.length;k++){
     const i=indices[k]
     if(intersects(planes,bounds,i*6))visible[i]=1
    }
   }
   const m=instanceMatrix.array,c=instanceColor.array,a=matrices.array,b=colors.array
   let n=0
   for(let i=0;i<count;i++){
    if(!visible[i])continue
    for(let j=0;j<16;j++)a[n*16+j]=m[i*16+j]
    for(let j=0;j<3;j++)b[n*3+j]=c[i*3+j]
    n++
   }
   if(n===count)return
   mesh.count=n
   if(n){
    update(matrices,n)
    update(colors,n)
    mesh.instanceMatrix=matrices
    mesh.instanceColor=colors
   }
  },
  restore(){
   mesh.geometry=original
   mesh.instanceMatrix=instanceMatrix
   mesh.instanceColor=instanceColor
   mesh.count=count
  }
 }
}
export function makeDraw(renderer,scene,regions,layers){
 const frustum=new Frustum(),vp=new Matrix4()
 const active=layers.filter(({mesh})=>mesh.count>=64).map(visibilityLayer)
 function prepare(camera,reflection){
  frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  for(const region of regions.values())region.visible=frustum.intersectsBox(region.box)
  for(const layer of active)layer.prepare(frustum.planes,reflection?null:camera)
 }
 function draw(camera){
  const before=scene.onBeforeRender
  scene.onBeforeRender=function(...args){
   before.apply(this,args)
   prepare(camera,false)
  }
  try{
   renderer.render(scene,camera)
  }finally{
   scene.onBeforeRender=before
   // Picking and later reflection captures must still see the complete model.
   for(const layer of active)layer.restore()
  }
 }

 // CubeCamera renders six children in succession. The first render builds
 // static shadows and must include casters outside the camera frustum.
 function capture(renderProbes){
  const before=scene.onBeforeRender
  const restore=()=>{for(const layer of active)layer.restore()}
  scene.onBeforeRender=function(r,world,camera,...args){
   restore()
   before.call(this,r,world,camera,...args)
   if(!r.shadowMap.needsUpdate&&!r.shadowMap.autoUpdate)prepare(camera,true)
  }
  try{renderProbes()}finally{
   scene.onBeforeRender=before
   restore()
  }
 }
 return {draw,capture}
}
