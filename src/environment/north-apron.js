import * as T from 'three'

const seats={x:-25.86,z:-16.53}
const treeX=seats.x-.14,treeZ=-15.19
const treeFork=sign=>new T.Vector3(treeX+sign*.48,2.73,treeZ+.09+sign*.19)

// 140832 149–153,174 and 121318 5–10. Map onto the existing sloping
// triangles so the finish and the walking grade share the same surface.
export function northApron(scene,grade,box,block,limb,crown){
 const c=document.createElement('canvas')
 c.width=2048;c.height=256
 const g=c.getContext('2d')
 g.scale(c.width/86.5,c.height/7.9)
 g.translate(47.5,22)
 g.fillStyle='#afa18a';g.fillRect(-47.5,-22,86.5,7.9)
 const approach=g.createLinearGradient(-37,0,-27,0)
 approach.addColorStop(0,'#888377');approach.addColorStop(1,'#afa18a')
 g.fillStyle=approach;g.fillRect(-47.5,-22,20.5,7.9)
 // 04:38–45. Soil between the steps and a narrow brick walk.
 g.fillStyle='#ae967f';g.fillRect(-24.1,-18.47,30.8,1.54)
 g.fillStyle='#816856'
 for(let j=0;j<9;j++){
  const z=-18.47+j*.171
  g.fillRect(-24.1,z,30.8,.014)
  for(let i=0;i<90;i++)g.fillRect(-24.1+i*.34+j%2*.17,z,.014,.17)
 }
 for(const x of [-17.68,-9.7,-1.38]){
  g.fillStyle='#b99278';g.fillRect(x,-22,2.1,3.54)
  g.fillStyle='#96715d'
  for(let i=0;i<19;i++)g.fillRect(x,-22+i*.184,2.1,.015)
 }
 // 04:34–37. Concrete ends before the stools. The brick strip
 // continues past it between the bare soil and the covered pit.
 const west=-23.58,width=1.64
 g.fillStyle='#999486';g.fillRect(-28.85,-22,west+28.85,3.68)
 g.fillStyle='#b29a78';g.fillRect(-28.66,-18.32,west+28.66,4.22)
 g.fillStyle='#ad8971';g.fillRect(west,-22,width,7.9)
 g.fillStyle='#765740'
 for(let j=0;j<49;j++){
  const z=-22+j*.16
  g.fillRect(west,z,width,.018)
  for(let i=0;i<5;i++)g.fillRect(west+(i+j%2*.5)*width/5,z,.021,.16)
 }
 // Two flush drain lids and paired lifting slots. Follow the existing
 // slope so there is no step in the route or floating metal edge.
 function insert(x,z,w,d,h,color){
  const [m]=box(x,grade(x,z)+h-.009,z,w,.018,d,color)
  m.elements[9]=grade(x,z+d/2)-grade(x,z-d/2)
 }
 for(const z of [-18.81,-19.62]){
  const x=west-.55
  insert(x,z,.39,.81,.008,0x585550)
  insert(x,z,.365,.786,.011,0x848078)
  for(const dz of [-.29,.19,.29])insert(x,z+dz,.155,.027,.015,0x332e27)
 }
 let n=651
 const random=()=>((n=n*16807%2147483647)/2147483647)
 for(let i=0;i<32000;i++){
  g.fillStyle=i%2?'#52494125':'#ebe4c827'
  g.fillRect(random()*86.5-47.5,-22+random()*7.9,.04+random()*.13,.07)
 }
 for(const x of [-44,-31,-26,-20,-12,0,9,18,26,32]){
  const shade=g.createRadialGradient(x,-22,0,x,-22,4)
  shade.addColorStop(0,'#322c20a1');shade.addColorStop(1,'#322c2000')
  g.fillStyle=shade;g.fillRect(x-4,-22,8,4)
 }
 const tex=new T.CanvasTexture(c)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 const plane=new T.PlaneGeometry(86.5,7.9).rotateX(-Math.PI/2)
 const pos=plane.attributes.position
 for(let i=0;i<pos.count;i++)pos.setY(i,grade(-3,pos.getZ(i)-18.05))
 plane.computeVertexNormals()
 const surface=new T.Mesh(plane,new T.MeshStandardMaterial({map:tex}))
 surface.position.set(-4.25,.003,-18.05);surface.receiveShadow=true
 scene.add(surface)

 // Carry the finish around the west wing on the sloping apron.
 const strip=new T.PlaneGeometry(2.1,21.3).rotateX(-Math.PI/2)
 const vertices=strip.attributes.position
 for(let i=0;i<vertices.count;i++)vertices.setY(i,grade(-48.55+vertices.getX(i),-5))
 strip.computeVertexNormals()
 const edge=new T.Mesh(strip,new T.MeshStandardMaterial({color:0x888377}))
 edge.position.set(-48.55,.003,-3.45);edge.receiveShadow=true;scene.add(edge)

 // Lower forks partly obscure the first-floor gallery in both views.
 for(const x of [-44,-31,-20,-12,0,9,18,26]){
  for(const s of [-1,1]){
   const end=new T.Vector3(x+s*1.58,6.55+Math.sin(x+s),(x<=-31?-17.6:-21.6)+s*.61)
   limb(new T.Vector3(x===-44?-42.77:x,3.75,x===-44?-14.91:x===-31?-16.21:x<=0?-20.19:-22),end,.154)
   crown(end.x,end.y,end.z,1.87)
  }
 }
 // 140832 frames 150–151 and 100416 04:14. East-facing curve.
 const cx=-32.04,cz=-16.86,rx=3.34,rz=1.54
 function bed(inset,height,color){
  const outline=new T.Shape()
  outline.absellipse(cx+inset,-cz,rx-2*inset,rz-inset,-Math.PI/2,Math.PI/2)
  outline.closePath()
  const geo=new T.ExtrudeGeometry(outline,{depth:height+.06,bevelEnabled:false,curveSegments:24})
  geo.rotateX(-Math.PI/2)
  const p=geo.attributes.position
  for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+grade(p.getX(i),p.getZ(i))-.06)
  geo.computeVertexNormals()
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color}))
  mesh.receiveShadow=true;mesh.castShadow=true;scene.add(mesh)
 }
 bed(0,.42,0x99968c)
 bed(.16,.43,0x554d37)
 for(let i=0;i<16;i++){
  const dz=rz*((i+.5)/8-1),w=rx*Math.sqrt(1-(dz/rz)**2)
  block(cx+w/2,cz+dz,w,rz/8)
 }
 for(let i=0;i<8;i++){
  const x=-30.84+.73*Math.sin(i*2.4),z=-16.4+.66*Math.cos(i*2.4)
  crown(x,grade(x,z)+.53,z,.43)
 }
 // 04:35–37. Broad uneven tabletop and four visible stools.
 // Keep the tops flat and extend the bases into the sloping grade.
 function rock(x,z,rx,rz,base,top,angle,scale){
  const points=[]
  for(let i=0;i<9;i++){
   const a=i*Math.PI*2/9,r=1+.12*Math.sin(3*a+.8)+.07*Math.cos(2*a)
   points.push(new T.Vector2(Math.cos(a)*rx*r,Math.sin(a)*rz*r))
  }
  const shape=new T.Shape(points)
  const geom=new T.ExtrudeGeometry(shape,{depth:top-base,bevelSize:.018,bevelThickness:.012,bevelSegments:2})
  geom.rotateX(-Math.PI/2)
  const mesh=new T.Mesh(geom,new T.MeshStandardMaterial({color:scale,roughness:.84}))
  mesh.position.set(x,grade(x,z)+base,z)
  mesh.rotation.y=angle
  mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)
 }
 const {x:sx,z:sz}=seats
 rock(sx,sz,.24,.23,-.06,.64,0,0x51635d)
 rock(sx,sz,.61,.425,.61,.75,.72,0x779288)
 block(sx,sz,1,.78)
 for(const [dx,dz] of [[.88,-.14],[.59,.69],[-.82,.04],[.04,-.86]]){
  rock(sx+dx,sz+dz,.203,.187,-.05,.385,dx*2,0x849488)
  block(sx+dx,sz+dz,.4,.41)
 }
 const trunk=new T.Vector3(treeX,grade(treeX,treeZ)+.44,treeZ)
 limb(new T.Vector3(treeX,grade(treeX,treeZ),treeZ),trunk,.34)
 block(treeX,treeZ,.45,.46)
 for(const sign of [-1,1]){
  const tip=new T.Vector3(treeX+sign*.95,5.76,treeZ+.29)
  const fork=treeFork(sign)
  limb(trunk,fork,.236);limb(fork,tip,.176)
  crown(tip.x,tip.y,tip.z,1.73)
 }
 // Tall tree beside the west wing, distinct from the tree by the plaque.
 const tx=-43.83,tz=-15.68,base=grade(tx,tz)
 block(tx,tz,1.33,1.33)
 box(tx,base+.09,tz,1.32,.34,1.32,0x716b5e)
 const fork=new T.Vector3(tx,2.87,tz)
 limb(new T.Vector3(tx,base,tz),fork,.58)
 for(let j=0;j<14;j++){
  const end=new T.Vector3(tx+Math.sin(j*2.4)*1.66,5.84+Math.sin(j*1.17)*1.95,tz+Math.cos(j*2.4)*1.62)
  limb(fork,end,.184);crown(end.x,end.y,end.z,1.8,-45.39)
 }
 // 04:38. Low wrinkled covering with freestanding perimeter signs.
 const sheet=new T.PlaneGeometry(7.32,2.06,64,22).rotateX(-Math.PI/2)
 const points=sheet.attributes.position
 for(let i=0;i<points.count;i++){
  const x=points.getX(i)-18.07,z=points.getZ(i)-15.57
  const fold=.026*Math.abs(Math.sin(4*x+7*z))+.018*random()
  points.setXYZ(i,x,grade(x,z)+.018+fold,z)
 }
 sheet.computeVertexNormals()
 const cover=new T.Mesh(sheet,new T.MeshStandardMaterial({color:0x8498ae,roughness:.72,flatShading:true}))
 cover.castShadow=cover.receiveShadow=true;scene.add(cover)
 block(-18.07,-15.57,7.32,2.06)
 for(const [x,z] of [[-19.6,-15.3],[-18.12,-15.89],[-16.23,-15.42]]){
  box(x,grade(x,z)+.091,z,.42,.086,.32,0x504c49)
 }
 for(const [x,z,turn] of [[-21.85,-15.58,true],[-20.4,-16.69],[-17.88,-16.69],[-15.55,-16.69],[-21,-14.43],[-17.43,-14.43],[-14.3,-15.31,true]]){
  const y=grade(x,z)
  const part=(u,h,v,w,t,d,c)=>box(x+(turn?v:u),y+h,z+(turn?u:v),turn?d:w,t,turn?w:d,c)
  for(const u of [-.391,.391]){
   part(u,.356,0,.032,.85,.032,0x6c6454)
   part(u,.019,0,.04,.04,.48,0x514e45)
  }
  part(0,.58,0,.804,.38,.027,0xd49a48)
  part(0,.8,0,.825,.026,.035,0x9e6f36)
  block(x,z,turn?.46:.8,turn?.8:.46)
 }
 // 04:35. The smaller shrub is beyond the seats near the running track.
 for(const [x,v,h,r] of [[-24.91,-14.69,1.83,.84]]){
  const y=grade(x,v)
  block(x,v,.34,.34)
  for(const s of [-1,1]){
   const p=new T.Vector3(x+s*.34*r,y+h,v+s*.23)
   limb(new T.Vector3(x,y,v),p,h*.042)
   crown(p.x,p.y,p.z,r)
  }
 }
}

// 100416 04:33–35. The lower branches fill the eye-level view from 2F
// while the paving and stone table remain visible below them.
export function apronBranches(limb,crown){
 for(const sign of [-1,1]){
  const fork=treeFork(sign)
  for(let i=0;i<5;i++){
   const mid=new T.Vector3(fork.x+sign*(.21+.17*i),3.13+.33*i,fork.z+.54*Math.sin(i*2.4))
   const tip=new T.Vector3(mid.x+sign*(i%2?.19:.54),mid.y+.38,mid.z+.6*Math.cos(i*2.4))
   limb(fork,mid,.113);limb(mid,tip,.079)
   crown(tip.x,tip.y,tip.z,1.21)
  }
 }
}
