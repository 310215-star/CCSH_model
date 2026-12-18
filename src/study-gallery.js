import {CylinderGeometry,BufferGeometry,Float32BufferAttribute,Mesh,MeshBasicMaterial,DoubleSide,MeshStandardMaterial,PlaneGeometry} from 'three'

// 100416 08:27–46 & 100912 frames 20–55. Shared set-out from the
// west return to the first basin. Column spacing is estimated.
export const westGalleryEnd=-7.9
const left=westGalleryEnd,right=19.82,edge=-25.51
const posts=[-7.64,-4.79,-1.94,.91,3.76,6.72,9.66,11.72,14.11,16.66,19.54]
const vertical=new CylinderGeometry(.5,.5,1,12)
const tube=vertical.clone().rotateZ(Math.PI/2)
const tile=0xe2dfd4,grout=0x777670,steel=0xbcc1c3,trim=0x555858
export function galleryBlocked(x,z){
 if(x>3.52&&x<4.51&&z> -26.46&&z< -25.39)return true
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
 b(mid,.377,edge,width,.754,.17,0xe0dac8)
 b(mid,.763,edge,width,.026,.187,tile)
 for(let j=1;j<15;j++)b(mid,.05*j,edge-.088,width,.004,.006,grout)
 for(let x=left+.205;x<right;x+=.205){
  b(x,.377,edge-.088,.005,.75,.006,grout)
  b(x,.778,edge,.005,.005,.18,grout)
 }
 // Main uprights anchor to the coping, with shorter posts between rails.
 // 08:28 and 100912 00:01. Two short ties between full uprights.
 const n=Math.ceil((width-.12)/1.78),pitch=(width-.12)/n
 for(let i=0;i<=n;i++){
  const x=left+.06+i*pitch
  shadow(x,.78,x,1.16,.035)
  b(x,.97,edge,.04,.39,.04,steel,vertical)
  b(x,.787,edge,.074,.027,.074,trim,vertical)
  if(i<n)for(const f of [1/3,2/3]){
   shadow(x+pitch*f,.961,x+pitch*f,1.16,.026)
   b(x+pitch*f,1.06,edge,.031,.202,.031,steel,vertical)
  }
 }
 for(const [h,t] of [[.961,.043],[1.16,.055]]){
  b(mid,h,edge,width,t,t,steel,tube)
  b(mid,h+t*.24,edge-t*.426,width,.006,.006,0xf9f8ed,tube)
  shadow(left+.54,h,right,h,t)
 }
 const projected=new BufferGeometry()
 projected.setAttribute('position',new Float32BufferAttribute(verts,3))
 scene.add(new Mesh(projected,new MeshBasicMaterial({color:0x22232a,opacity:.36,transparent:true,side:DoubleSide,depthWrite:false})))
}
export function studyGallery(box,level,scene){
 const b=(x,y,z,w,h,d,c,g)=>box(x,y+level,z,w,h,d,c,g)
 const width=right-left,mid=(left+right)/2
 galleryRail(b,level,scene,left,right)
 // 08:31.2. The rail continues beyond the return. The distant pale
 // backdrop is a provisional limit, not a confirmed dead end.
 b(left+.07,1.4,-26.56,.14,2.8,2.24,0xdcd8bd)
 for(let z=-27.57;z< -25.49;z+=.092)b(left+.147,1.4,z,.017,2.8,.027,0xbcbba7)
 b(left+.167,1.63,-26.14,.026,.31,.49,0xa23d31)
 // The roof stops short of the parapet. Maintain headroom at the door.
 // The opening already has a head beam in studyBay.
 // A square support interrupts the low wall on the west return.
 b(3.94,1.73,-25.67,.286,1.96,.285,tile)
 b(3.94,.414,-25.746,.326,.828,.159,0x9c9990)
 // The low stone return comes farther into the walkway than the post.
 b(4.123,.542,-25.86,.147,1.084,.605,0x9c9990)
 b(4.123,1.092,-25.86,.163,.025,.631,0xb3aa99)
 b(3.94,2.627,-26.57,.344,.32,2.06,tile)
 for(let j=1;j<13;j++)b(3.94,.202*j,-25.815,.286,.006,.008,grout)
 // Services run above the window transoms, carried by narrow hangers.
 for(const z of [-27.205,-27.09])b(mid,2.487,z,width,.044,.046,0x636462)
 for(let x=left+.25;x<right;x+=1.24){
  b(x,2.448,-27.146,.026,.025,.252,trim)
  for(const dz of [-.111,.111])b(x,2.613,-27.146+dz,.016,.333,.016,trim)
 }
 b(mid,2.87,-26.95,width,.16,1.46,tile)
 b(mid,2.68,-26.28,width,.255,.13,tile)
 for(const x of posts){
  b(x,1.38,-27.48,.39,2.76,.4,tile)
  b(x,.061,-27.48,.43,.122,.437,0xb3aa99)
  b(x,.135,-27.48,.407,.026,.42,0xcec9bd)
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
 for(const [l,r] of [[-7.45,-4.98],[-4.6,-2.13],[-1.75,.72],[1.1,3.57],[3.95,6.53],[6.91,9.47],[9.85,11.53],[14.3,16.47],[16.85,19.35]]){
  const x=(l+r)/2,w=r-l
  b(x,.405,-27.646,w,.81,.076,tile)
  b(x,.835,-27.62,w,.05,.136,0xc7c4bb)
  b(x,2.495,-27.62,w,.59,.14,tile)
  for(let j=1;j<16;j++)b(x,.05*j,-27.603,w,.004,.007,grout)
  for(let a=l+.205;a<r;a+=.205)b(a,.405,-27.603,.005,.81,.008,grout)
  // Keep the glazed study window open to views from inside.
  if(l>14||l<3.5)b(x,1.53,-27.651,w,1.34,.046,0x445463)
  else{
   const pane=new Mesh(new PlaneGeometry(w,1.34),glass)
   pane.position.set(x,level+1.53,-27.65)
   scene.add(pane)
  }
  for(let j=0;j<=3;j++)b(l+w*j/3,1.53,-27.63,.032,1.34,.047,trim)
  b(x,1.94,-27.618,w,.038,.05,trim)
  for(const h of [.881,2.173])b(x,h,-27.617,w,.044,.065,trim)
  for(const u of [l+w/3,r-w/3]){
   b(u+.034,1.405,-27.597,.024,1.043,.052,0xb2aea2)
   b(u+.053,1.376,-27.555,.018,.148,.03,trim)
   b(u+.066,1.437,-27.55,.026,.031,.047,steel)
  }
  b(x,2.68,-27.35,w,.06,.057,trim)
  b(x,2.746,-26.87,.97,.074,.17,0xfffae2)
 }
 // 08:41–43. A narrow sash projects out of the first bay east of
 // the door. The gathered curtain is behind the opening.
 const tilt=.195
 for(const h of [.926,1.905]){
  const [m]=b(14.68,h,-27.521,.676,.03,.032,trim)
  m.makeRotationY(-tilt).scale({x:.676,y:.03,z:.032}).setPosition(14.68,level+h,-27.521)
 }
 for(const sign of [-1,1]){
  b(14.68+sign*.331,1.416,-27.521+sign*.065,.033,1.006,.032,trim)
 }
 for(let i=0;i<7;i++){
  const height=.97/7,u=14.823+.081*Math.cos(i*.85)
  b(u,.93+(i+.5)*height,-27.594,.132,height+.004,.018,0xcecbbe)
  b(u-.046,.93+(i+.5)*height,-27.58,.03,height+.004,.019,0xe7e4d7)
 }
 // Poster facing the entrance on the second pier towards the basin.
 b(16.458,1.516,-27.473,.012,.51,.331,0xf6ede1)
 b(16.448,1.501,-27.473,.01,.094,.226,0xd88856)
 b(16.448,1.699,-27.473,.01,.049,.25,0xae5751)
 b(6.22,.307,-27.47,.164,.51,.164,0xb72f33,vertical)
 b(6.22,.584,-27.47,.05,.081,.05,trim,vertical)
 b(6.2,.64,-27.47,.135,.036,.04,0xbe3531)
}
