import * as T from 'three'

export const ROOM=20
export const roomCenter=i=>({x:140+(i%6)*18,z:100+Math.floor(i/6)*18,y:0,deck:ROOM+i})
export function roomFree(i,x,z){
 const c=roomCenter(i),u=x-c.x,v=z-c.z
 if(Math.abs(u)>4.65||Math.abs(v)>3.65)return false
 // Desks leave a central aisle and the entrance clear.
 for(const side of [-1,1])for(const row of [-2,0,2])
  for(const col of [2,3.45])
   if(Math.abs(u-side*col)<.58&&Math.abs(v-row)<.72)return false
 return true
}

function seeded(seed){
 return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}
export function findEntrances(walker,roofs,X,Z){
 const random=seeded(84621),out=[]
 const centers=roofs.map(([name,l,t,b,e])=>({name,x:(X(l)+X(b))/2,z:(Z(t)+Z(e))/2}))
 for(let deck=0;deck<=4;deck++){
  const candidates=[]
  const valid=(x,z)=>{
   const r=walker.resolve(deck,null,x,z,x,z)
   return r&&r.deck===deck&&r.active===null
  }
  for(let x=-84;x<=84;x+=2)for(let z=-66;z<=72;z+=2){
   if(!valid(x,z))continue
   if(![[.75,0],[-.75,0],[0,.75],[0,-.75]].every(([a,b])=>valid(x+a,z+b)))continue
   const y=walker.height(deck,null,x,z)
   if(![[.75,0],[0,.75]].every(([a,b])=>Math.abs(walker.height(deck,null,x+a,z+b)-y)<.3))continue
   candidates.push({x,z,y,deck,order:random()})
  }
  if(deck===0){
   const x=X(435),z=71
   if([[0,0],[.75,0],[-.75,0],[0,.75],[0,-.75]].every(([a,b])=>valid(x+a,z+b)))
    candidates.push({x,z,y:walker.height(0,null,x,z),deck,order:-1})
  }
  candidates.sort((a,b)=>a.order-b.order)
  let count=0
  for(const p of candidates){
   if(out.some(q=>q.deck===deck&&Math.hypot(p.x-q.x,p.z-q.z)<5.5))continue
   const nearest=centers.reduce((a,b)=>Math.hypot(p.x-a.x,p.z-a.z)<Math.hypot(p.x-b.x,p.z-b.z)?a:b)
   out.push({...p,id:out.length,name:nearest.name})
   if(++count===6||out.length===36)break
  }
  if(out.length===36)break
 }
 return out
}

export function gameWorld(scene,doors){
 const root=new T.Group();scene.add(root)
 const boxes=[],box=(x,y,z,a,b,c,color)=>boxes.push([x,y,z,a,b,c,color])
 const wood=0x59362c,trim=0x34262a,wall=0x78605b
 for(const p of doors){
  // A luminous threshold marks each playable classroom entrance.
  for(const dx of [-.83,.83])box(p.x+dx,p.y+1.13,p.z,.12,2.26,.18,wood)
  box(p.x,p.y+2.26,p.z,1.8,.18,.2,wood)
  box(p.x,p.y+.025,p.z,1.8,.05,.32,0xc26738)
  box(p.x,p.y+2.48,p.z,.45,.16,.19,0xe9a04e)
  const c=roomCenter(p.id),x=c.x,z=c.z
  box(x,-.15,z,9.6,.3,7.6,0x594743)
  box(x,1.5,z-3.9,9.6,3,.22,wall)
  box(x-4.9,1.5,z,.22,3,8,wall)
  box(x+4.9,1.5,z,.22,3,8,wall)
  for(const dx of [-2.95,2.95])box(x+dx,1.5,z+3.9,3.9,3,.22,wall)
  box(x,2.7,z+3.9,2,.6,.22,trim)
  box(x,3.12,z,10,.22,8,trim)
  box(x,1.65,z-3.76,5.5,1.6,.08,0x203e36)
  box(x,.78,z-2.95,1.6,.12,.66,wood)
  for(const side of [-1,1])for(const row of [-2,0,2])for(const col of [2,3.45]){
   const u=x+side*col,v=z+row
   box(u,.77,v,.98,.1,.64,0x88604a)
   box(u,.36,v,.12,.72,.44,trim)
   box(u,.44,v+.51,.53,.09,.48,wood)
   box(u,.68,v+.72,.52,.48,.08,wood)
  }
  box(x,2.93,z,1.7,.08,.3,0xe4a16a)
  box(x,.03,z+3.45,1.5,.06,.42,0xc26738)
 }
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.87}),boxes.length)
 const m=new T.Matrix4(),color=new T.Color()
 boxes.forEach(([x,y,z,a,b,c,k],i)=>{
  m.makeScale(a,b,c).setPosition(x,y,z);mesh.setMatrixAt(i,m);mesh.setColorAt(i,color.setHex(k))
 })
 mesh.receiveShadow=true;root.add(mesh)
 const monster=new T.Group(),body=new T.MeshStandardMaterial({color:0x21151b,roughness:.78})
 const bone=new T.MeshStandardMaterial({color:0x8e7970,roughness:.9})
 const glow=new T.MeshBasicMaterial({color:0xff3d26})
 function part(g,mat,x,y,z,sx,sy,sz){
  const o=new T.Mesh(g,mat);o.position.set(x,y,z);o.scale.set(sx,sy,sz);monster.add(o);return o
 }
 const sphere=new T.SphereGeometry(1,10,8),cone=new T.ConeGeometry(1,1,8)
 part(sphere,body,0,1.52,0,.47,.82,.36)
 part(sphere,bone,0,2.32,-.08,.37,.43,.34)
 for(const s of [-1,1]){
  part(sphere,glow,s*.15,2.36,-.37,.085,.07,.055)
  const horn=part(cone,bone,s*.25,2.72,0,.12,.48,.12);horn.rotation.z=-s*.38
  const arm=part(sphere,body,s*.57,1.43,0,.16,.7,.16);arm.rotation.z=s*.18
  part(sphere,bone,s*.68,.82,-.02,.14,.2,.13)
  part(sphere,body,s*.23,.55,0,.19,.6,.22)
 }
 root.add(monster)
 const pallet=new T.Group(),plankMat=new T.MeshStandardMaterial({color:0x916044})
 for(let i=0;i<5;i++){
  const b=new T.Mesh(new T.BoxGeometry(.29,1.55,.11),plankMat)
  b.position.x=(i-2)*.34;b.position.y=.78;pallet.add(b)
 }
 root.add(pallet)
 const pickup=new T.Group()
 const gem=new T.Mesh(new T.OctahedronGeometry(.27),new T.MeshStandardMaterial({color:0x77efc0,emissive:0x226c51}))
 pickup.add(gem);root.add(pickup)
 // A separate light makes the room readable under the red sky.
 const lamp=new T.PointLight(0xffa66a,12,12);root.add(lamp)
 root.updateMatrixWorld(true)
 return {root,monster,pallet,pickup,gem,lamp}
}
