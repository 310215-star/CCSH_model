import * as T from 'three'
import {portalX,ramps} from './vehicle-entry.js'

export function bikeShutter(scene){
 const {z:center,half}=ramps[0]
 const curtain=new T.Group()
 curtain.position.set(portalX,0,center)
 curtain.visible=false
 const box=new T.BoxGeometry()
 function part(y,h,depth,color){
  const mesh=new T.Mesh(box,new T.MeshStandardMaterial({color}))
  mesh.scale.set(depth,h,2.72)
  mesh.position.y=y
  curtain.add(mesh)
 }
 part(1.24,2.48,.046,0xaaaead)
 part(.04,.08,.085,0x53595b)
 const seams=new T.InstancedMesh(box,new T.MeshStandardMaterial({color:0x727a7a}),29)
 for(let i=0;i<29;i++)seams.setMatrixAt(i,new T.Matrix4().makeScale(.063,.012,2.72).setPosition(0,.12+i*.08,0))
 curtain.add(seams)
 scene.add(curtain)
 const button=document.createElement('button')
 button.hidden=true
 button.style.cssText='position:fixed;left:50%;top:28%;transform:translateX(-50%);background:#102d29dd;color:white;border-radius:1rem;padding:10px 14px'
 document.body.append(button)
 function toggle(){
  if(button.hidden)return
  curtain.visible=!curtain.visible
  button.textContent=curtain.visible?'開啟機車捲門':'關閉機車捲門'
  button.blur()
 }
 button.textContent='關閉機車捲門'
 button.onclick=toggle
 return {
  get closed(){return curtain.visible},
  update(deck,x,z,air){
   const dx=Math.abs(x-portalX)
   button.hidden=air||deck!==0||dx<.38||dx>2.5||Math.abs(z-center)>half
  },
  blocks(deck,x,z,u,v){
   if(!curtain.visible||deck!==0||Math.min(x,u)>portalX+.26||Math.max(x,u)<portalX-.26)return false
   const t=u===x?1:Math.min(1,Math.max(0,(portalX-x)/(u-x)))
   return Math.abs(z+(v-z)*t-center)<half+.24
  },toggle
 }
}
