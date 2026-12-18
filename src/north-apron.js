import * as T from 'three'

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
 for(const [z,d,color] of [[-22,1.45,'#978e78'],[-20.55,2.35,'#ab917c'],[-18.2,1.3,'#9c9375'],[-16.9,.6,'#a66555'],[-16.3,1.6,'#9a916f'],[-14.7,.6,'#ae9b87']]){
  g.fillStyle=color;g.fillRect(-25,z,56,d)
 }
 for(let i=-44;i<39;i+=2){
  g.fillStyle='#6a655952';g.fillRect(i,-22,.035,3.8)
 }
 // 04:34–37. Brick approach on the east side of the stone table.
 g.fillStyle='#ad8971';g.fillRect(-24.1,-21.95,2.16,7.85)
 g.fillStyle='#765740'
 for(let j=0;j<49;j++){
  const z=-21.94+j*.16
  g.fillRect(-24.1,z,2.16,.018)
  for(let i=0;i<7;i++)g.fillRect(-24.1+i*.31+j%2*.155,z,.021,.16)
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
   limb(new T.Vector3(x===-44?-42.77:x,3.75,x===-44?-16.76:x===-31?-17.9:-22),end,.154)
   crown(end.x,end.y,end.z,1.87)
  }
 }
 // 140832 150–155. Curved planter in front of the descending stair.
 // Its top is level but the wall extends to the grade under each segment.
 // 100416 04:14. The planting bed flanks the stairs, clear of the treads.
 const cx=-31,cz=-17.03
 for(let i=0;i<24;i++){
  const t=(i+.5)*Math.PI/24,x=cx+2.48*Math.cos(t),v=cz+1.58*Math.sin(t)
  const h=.37-grade(x,v)
  const [m]=box(x,.37-h/2,v,.39,h,.21,0x89857b)
  m.makeRotationY(Math.atan2(-1.58*Math.cos(t),-2.48*Math.sin(t)))
   .scale(new T.Vector3(.39,h,.21)).setPosition(x,.37-h/2,v)
  block(x,v,.32,.26)
 }
 const soil=new T.Mesh(new T.CylinderGeometry(1,1,.78,40),new T.MeshStandardMaterial({color:0x554d37}))
 soil.scale.set(2.39,1,1.48);soil.position.set(cx,-.14,cz)
 soil.receiveShadow=true;scene.add(soil)
 for(let i=0;i<8;i++)crown(cx+1.55*Math.sin(i*2.4),.39,cz+.85*Math.cos(i*2.4),.56)
 block(cx,cz,4,2.43)
 // Provisional positions from the downward pan. Seat bases follow the grade.
 function rock(x,z,y,rx,h,rz,angle){
  const mesh=new T.Mesh(new T.DodecahedronGeometry(1,0),new T.MeshStandardMaterial({color:0x74877d,flatShading:true}))
  mesh.position.set(x,grade(x,z)+y,z)
  mesh.rotation.y=angle;mesh.scale.set(rx,h,rz)
  mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)
 }
 const sx=-25.47,sz=-17.93
 rock(sx,sz,.3,.28,.47,.27,0)
 rock(sx,sz,.727,.64,.115,.45,-.72)
 block(sx,sz,1,.78)
 for(let j=0;j<5;j++){
  const a=j*2*Math.PI/5-.26,x=sx+.93*Math.cos(a),z=sz+.85*Math.sin(a)
  rock(x,z,.19,.25,.32,.23,a)
  block(x,z,.4,.41)
 }
 const trunk=new T.Vector3(sx,1.04,-16.21)
 limb(new T.Vector3(sx,grade(sx,-16.21),-16.21),trunk,.34)
 block(sx,-16.21,.45,.46)
 for(const sign of [-1,1]){
  const tip=new T.Vector3(sx+sign*.95,5.76,-15.92)
  const fork=new T.Vector3(sx+sign*.48,2.73,-16.12+sign*.19)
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
 // Low blue sections and five yellow panels. No inferred text or function.
 const z=-18.8
 for(let i=0;i<9;i++){
  const x=-18.1+i*1.05
  const [m]=box(x,grade(x,z)+.125,z,1.035,.18,1.75,i%2?0x596982:0x657697)
  m.makeRotationX(Math.atan(-grade(x,-14.1)/7.9)).scale(new T.Vector3(1.035,.18,1.75)).setPosition(x,grade(x,z)+.125,z)
  if(i%2)continue
  const v=z+(i%4? .94:-.94),y=grade(x,v)
  for(const s of [-1,1])box(x+s*.47,y+.45,v,.04,.9,.04,0x978677)
  box(x,y+.78,v,.98,.53,.05,0xd4a35d)
  block(x,v,1,.08)
 }
 block(-13.9,z,9.46,1.75)
 // 04:35. The smaller shrub is beyond the seats near the running track.
 for(const [x,v,h,r] of [[-24.42,-15.58,1.47,.67]]){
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
  const fork=new T.Vector3(-25.47+sign*.48,2.73,-16.12+sign*.19)
  for(let i=0;i<5;i++){
   const mid=new T.Vector3(fork.x+sign*(.21+.17*i),3.13+.33*i,fork.z+.54*Math.sin(i*2.4))
   const tip=new T.Vector3(mid.x+sign*(i%2?.19:.54),mid.y+.38,mid.z+.6*Math.cos(i*2.4))
   limb(fork,mid,.113);limb(mid,tip,.079)
   crown(tip.x,tip.y,tip.z,1.21)
  }
 }
}
