import {CylinderGeometry,BufferGeometry,Float32BufferAttribute,Mesh,MeshBasicMaterial,DoubleSide,MeshStandardMaterial,PlaneGeometry} from 'three'

// 100416 08:27–46 & 100912 frames 20–55. Shared set-out from the
// west return to the first basin. Column spacing is estimated.
const left=3.5,right=19.82,edge=-25.51
const posts=[3.76,6.72,9.66,11.72,14.11,16.66,19.54]
const vertical=new CylinderGeometry(.5,.5,1,12)
const tube=vertical.clone().rotateZ(Math.PI/2)
const tile=0xe2dfd4,grout=0x777670,steel=0xbcc1c3,trim=0x555858
export function galleryBlocked(x,z){
 return z< -27.01&&z> -27.91&&(posts.some(p=>Math.abs(x-p)<.43)||Math.abs(x-6.22)<.33)
}
export function galleryRail(b,level,scene,left,right){
 // The campus-wide shadow texture cannot resolve a 32 mm rail.
 // Project the two horizontal pipes and their connectors along the sun.
 const verts=[]
 function shadow(x,y,u,h,t){
  const a=x-y*51/112,c=u-h*51/112,z=edge-y*72/112,v=edge-h*72/112
  const f=t*.5/Math.hypot(c-a,v-z),dx=(z-v)*f,dz=(c-a)*f
  const corners=[[a-dx,z-dz],[a+dx,z+dz],[c+dx,v+dz],[c-dx,v-dz]]
  for(const i of [0,1,2,0,2,3])verts.push(corners[i][0],level+.003,corners[i][1])
 }
 const width=right-left,mid=(left+right)/2
 b(mid,.377,edge,width,.754,.17,0xd8d2c2)
 b(mid,.763,edge,width,.026,.187,tile)
 for(let j=1;j<10;j++)b(mid,.075*j,edge-.088,width,.008,.008,grout)
 for(let x=left+.31;x<right;x+=.31){
  b(x,.377,edge-.088,.009,.75,.008,grout)
  b(x,.778,edge,.009,.005,.18,grout)
 }
 // Main uprights anchor to the coping, with shorter posts between rails.
 const n=Math.ceil((width-.12)/1.16)
 for(let i=0;i<=n;i++){
  const x=left+.06+i*(width-.12)/n
  if(i)shadow(x,.78,x,1.16,.032)
  if(i<n)shadow(x+(width-.12)/(2*n),.945,x+(width-.12)/(2*n),1.16,.026)
  b(x,.97,edge,.043,.39,.043,steel,vertical)
  b(x,.787,edge,.078,.027,.078,trim,vertical)
  if(i<n)b(x+(width-.12)/(2*n),1.055,edge,.032,.21,.032,steel,vertical)
 }
 for(const [h,t] of [[.945,.044],[1.16,.054]])b(mid,h,edge,width,t,t,steel,tube)
 for(const [h,t] of [[.945,.044],[1.16,.054]])shadow(left+.54,h,right,h,t)
 const projected=new BufferGeometry()
 projected.setAttribute('position',new Float32BufferAttribute(verts,3))
 scene.add(new Mesh(projected,new MeshBasicMaterial({color:0x22232a,opacity:.36,transparent:true,side:DoubleSide,depthWrite:false})))
}
export function studyGallery(box,level,scene){
 const b=(x,y,z,w,h,d,c,g)=>box(x,y+level,z,w,h,d,c,g)
 const width=right-left,mid=(left+right)/2
 galleryRail(b,level,scene,left,right)
 // The roof stops short of the parapet. Maintain headroom at the door.
 b(12.88,2.52,-27.64,2.24,.54,.14,tile)
 b(mid,2.87,-26.95,width,.16,1.46,tile)
 b(mid,2.68,-26.28,width,.255,.13,tile)
 for(const x of posts){
  b(x,1.38,-27.48,.39,2.76,.4,tile)
  b(x,.047,-27.48,.405,.094,.415,0x999589)
  b(x,2.62,-26.93,.34,.34,1.49,tile)
  for(let i=1;i<6;i++){
   b(x-.195+i*.065,1.38,-27.276,.007,2.6,.009,grout)
   for(const d of [-1,1])b(x+d*.198,1.38,-27.68+i*.066,.008,2.6,.007,grout)
  }
  for(let j=1;j<=12;j++){
   b(x,j*.202,-27.275,.39,.009,.009,grout)
   for(const d of [-1,1])b(x+d*.198,j*.202,-27.48,.008,.009,.4,grout)
  }
 }
 const glass=new MeshStandardMaterial({color:0x637d8b,roughness:.17,transparent:true,opacity:.38,side:DoubleSide,depthWrite:false})
 for(const [l,r] of [[3.95,6.53],[6.91,9.47],[9.85,11.53],[14.3,16.47],[16.85,19.35]]){
  const x=(l+r)/2,w=r-l
  b(x,.405,-27.646,w,.81,.076,tile)
  b(x,.835,-27.62,w,.05,.136,0xc7c4bb)
  b(x,2.495,-27.62,w,.59,.14,tile)
  for(let j=1;j<11;j++)b(x,.074*j,-27.603,w,.007,.008,grout)
  for(let a=l+.307;a<r;a+=.307)b(a,.405,-27.603,.008,.81,.008,grout)
  // Keep the glazed study window open to views from inside.
  if(l<6||l>14)b(x,1.53,-27.651,w,1.34,.046,0x445463)
  else{
   const pane=new Mesh(new PlaneGeometry(w,1.34),glass)
   pane.position.set(x,level+1.53,-27.65)
   scene.add(pane)
  }
  for(let j=0;j<=3;j++)b(l+w*j/3,1.53,-27.63,.032,1.34,.047,trim)
  b(x,1.94,-27.618,w,.038,.05,trim)
  b(x,2.68,-27.35,w,.06,.057,trim)
  b(x,2.746,-26.87,.97,.074,.17,0xfffae2)
 }
 b(6.22,.307,-27.47,.164,.51,.164,0xb72f33,vertical)
 b(6.22,.584,-27.47,.05,.081,.05,trim,vertical)
 b(6.2,.64,-27.47,.135,.036,.04,0xbe3531)
}
