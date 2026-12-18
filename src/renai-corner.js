// 100912 #114–123 and the reverse pan at #155–162. Coordinates in
// metres are estimates. Both runs meet a diagonal open metal guard.
import {Shape,ExtrudeGeometry,Matrix4} from 'three'
import {renaiWall,renaiPier} from './finishes.js'
const z0=-25.45,x1=46.04,span=3.5
export const cornerStart=x1-span,cornerEnd=z0+span
const edge=cornerStart-z0,door=73.72
export function cornerFree(x,z){
 if(x<cornerStart-.4||x>48.2||z< -27.68||z>cornerEnd+.4)return null
 if(x-z>door-.43)return false
 if(x>cornerStart-.32&&x<46.45&&z>z0-.32&&z<cornerEnd+.32)return x-z>edge+.47
 return null
}
export function renaiCorner(b){
 const tile=0xd8d2c2,steel=0xb1b6bb,white=0xe8e9e1
 const triangle=new Shape()
 triangle.moveTo(0,0);triangle.lineTo(span,0);triangle.lineTo(span,span);triangle.closePath()
 const slab=new ExtrudeGeometry(triangle,{depth:.22,bevelEnabled:false}).rotateX(Math.PI/2)
 b(cornerStart,0,z0,1,1,1,0x928e85,slab)
 // Extend the square paving only as far as the diagonal.
 for(let i=1;i<7;i++){
  const d=i*.5,r=span-d
  b(x1-r/2,.002,z0+d,r,.004,.008,0x6e6d69)
  b(cornerStart+d,.002,z0+d/2,.008,.004,d,0x6e6d69)
 }
 b(cornerStart,3.015,z0,1,1,1,tile,slab)
 // A local frame parallel to the bevel. Keep the same basis for
 // guard rails, pickets and the recessed opposite doorway.
 const basis=new Matrix4().makeRotationY(-Math.PI/4)
 function along(x,y,z,length,height,depth,color){
  const [m]=b(x,y,z,length,height,depth,color)
  const pos=m.elements.slice(12,15)
  m.copy(basis).scale({x:length,y:height,z:depth}).setPosition(...pos)
 }
 const cx=cornerStart+span/2,cz=z0+span/2,len=Math.SQRT2*span
 for(const h of [.065,.945,1.16])along(cx,h,cz,len,.048,.056,steel)
 for(let i=0;i<=36;i++){
  const u=i*span/36,post=i%9===0
  b(cornerStart+u,post?.58:.5,z0+u,post?.046:.023,post?1.16:.89,post?.046:.023,steel)
 }
 b(x1,1.39,cornerEnd,.19,2.78,.19,tile)
 // 114–119. Light aluminium door frame, purple wall sign and dark reveal.
 const x=47.06,z=x-door
 along(x,1.365,z,3.12,2.73,.1,0x343938)
 along(x-.41,1.23,z-.31,1.84,2.46,.053,0x405151)
 for(const t of [-1.46,-.68,.12,.55])along(x+t-.07,1.24,z+t+.07,.059,2.48,.08,white)
 for(const h of [.075,1.02,2.4])along(x-.49,h,z-.35,2.06,.063,.07,white)
 along(x+.68,1.36,z+.84,.86,2.72,.16,renaiPier)
 along(x+.59,1.52,z+.89,.28,.55,.039,0x75468e)
 along(x-.09,.04,z+.09,2.98,.077,.19,0x918c85)
 b(47.99,1.35,-25.36,.22,2.7,.39,renaiPier)
 b(47.99,.06,-25.36,.24,.12,.41,0x353535)
 b(48.07,1.23,-24.78,.09,2.46,.83,0x252424)
 b(48,1.24,-24.34,.15,2.48,.065,0x554841)
 b(48.04,2.59,-24.78,.15,.3,.95,renaiWall)
}
