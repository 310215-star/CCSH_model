import * as T from 'three'

// World metres. 162848 01:27–01:46 shows the narrow ramp, drain and
// railing. 03:20 and 140322 constrain the car lane, not its gradient.
export const ramps=[
 {level:-1,z:47.8,half:1.35,start:-78.5,end:-61.56,drop:3.1},
 {level:-2,z:40.8,half:3,start:-79,end:-50.06,drop:6.2,lowerRun:7,lowerGrade:.15}
]
// Shared opening below the west stair. Only the exposed shoulder is
// wider here. Keep the existing through lane and its driving limits.
export const carOpening={west:-56.8,east:-53.48,north:36.03,south:38.74}
export function rampY(r,x){
 if(r.lowerRun){
  const split=r.end-r.lowerRun,rise=r.lowerRun*r.lowerGrade
  if(x>=split)return -r.drop+Math.max(0,r.end-x)*r.lowerGrade
  return -(r.drop-rise)*Math.max(0,x-r.start)/(split-r.start)
 }
 return -r.drop*Math.max(0,Math.min(1,(x-r.start)/(r.end-r.start)))
}
export function rampAt(x,z){
 return ramps.find(r=>x>=r.start&&x<=r.end&&Math.abs(z-r.z)<r.half-.24)
}
export function entryFree(level,x,z){
 // Test the open leaves before the wide vehicle approach overrides the walls.
 if(level===0&&(Math.abs(x+80.39)<.36&&Math.abs(z-49.44)<.74||
   Math.abs(x+80.26)<.78&&Math.abs(z-46.59)<.35))return false
 for(const r of ramps){
  if(level===r.level&&x<r.end+.15){
   return x>=r.start-.16&&Math.abs(z-r.z)<r.half-.24
  }
  if(level!==0)continue
  if(x> -84.9&&x<r.start&&Math.abs(z-r.z)<r.half-.24){
   return !(r.level===-2&&Math.abs(x+81)<.48&&Math.abs(z-r.z)<.37)
  }
  if(x>=r.start&&x<r.end&&Math.abs(z-r.z)<r.half+.2)return false
 }
 // Keep the lower planter and its piers out of the raised walkway.
 if(level===0&&x>=ramps[0].start-.3&&x<=ramps[0].end+.3&&z>49.11&&z<50.43)return false
 // Test new parapets before overriding the original corner building footprint.
 if(level===0){
  if(x> -78.69&&x< -76.26&&z>49.48&&z<51.93)return false
  if(x> -76.96&&x< -65.92&&Math.abs(z-51.59)<.45)return false
  if(x> -78.89&&x< -65.51&&Math.abs(z-54.24)<.45)return false
  if(Math.abs(x+65.89)<.44&&z>52.76&&z<54.65)return false
  if(z>49.48&&z<53.93&&x< -80.16&&x> -80.96)return false
 }
 // The filmed approach follows the wall, turns north and doubles back.
 if(level===0&&x> -80.56&&x< -78.83&&z>47.4&&z<54.02)return true
 if(level===0&&x> -80.56&&x< -66&&z>51.78&&z<54.02)return true
 return null
}
export function entranceGeometry(scene,b,block){
 const grey=0x9c9990,steel=0x777363,ivory=0xe6e2db,violet=0x65578b
 // Use the same world-scale aggregate across both slabs and the grip strips.
 const pixels=new Uint8Array(256*256*4)
 let seed=173
 function noise(){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  return seed/4294967296
 }
 const coarse=Array.from({length:256},noise)
 for(let i=0;i<256*256;i++){
  const u=i%256/16,v=Math.floor(i/256)/16,x=Math.floor(u),y=Math.floor(v)
  const at=(a,b)=>coarse[(a%16)+16*(b%16)]
  const row=b=>at(x,b)*(1-u+x)+at(x+1,b)*(u-x)
  const stain=row(y)*(1-v+y)+row(y+1)*(v-y)
  const value=Math.min(255,100+95*noise()+90*stain-(noise()<.025?90:0))
  pixels.fill(value,i*4,i*4+3)
  pixels[i*4+3]=255
 }
 const grit=new T.DataTexture(pixels,256,256)
 grit.wrapS=grit.wrapT=T.RepeatWrapping
 grit.magFilter=T.LinearFilter
 grit.minFilter=T.LinearMipmapLinearFilter
 grit.generateMipmaps=grit.needsUpdate=true
 // Continuous sloping slab. Its top centre line shares the walking plane.
 function slope(r,x1,x2,z,width,offset,height,color){
  const split=r.end-r.lowerRun
  if(r.lowerRun&&x1<split&&split<x2){
   slope(r,x1,split,z,width,offset,height,color)
   slope(r,split,x2,z,width,offset,height,color)
   return
  }
  const dy=rampY(r,x2)-rampY(r,x1),angle=Math.atan2(dy,x2-x1)
  const mesh=new T.Mesh(new T.BoxGeometry(Math.hypot(x2-x1,dy),height,width),
    new T.MeshStandardMaterial({color,roughness:.87}))
  mesh.rotation.z=angle
  mesh.position.set((x1+x2)/2+Math.sin(angle)*height/2,(rampY(r,x1)+rampY(r,x2))/2+offset-Math.cos(angle)*height/2,z)
  if(r.level===-2&&(color===0x908b82||color===0x534e51)){
   // 170957 00:42.75. Local daylight fades under the lip, without
   // lightening the entire underground lane or moving the driving plane.
   mesh.material.customProgramCacheKey=()=> 'rampOpening'
   mesh.material.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 rampPoint;\n'+s.vertexShader.replace('#include <worldpos_vertex>',`
     #include <worldpos_vertex>
     rampPoint=(modelMatrix*vec4(position,1.)).xyz;`)
    s.fragmentShader='varying vec3 rampPoint;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     vec2 p=rampPoint.xz;
     float spill=smoothstep(-56.85,-55.85,p.x)*(1.-smoothstep(-54.26,-53.37,p.x))
       *smoothstep(36.03,36.83,p.y)*(1.-smoothstep(38.43,40.1,p.y));
     outgoingLight+=spill*(diffuseColor.rgb*.46+vec3(.023,.021,.018));
     #include <opaque_fragment>`)
   }
  }
  if(color===0xaaa59b||color===0x908b82||color===0x534e51){
   const {position,uv}=mesh.geometry.attributes
   for(let i=0;i<uv.count;i++){
    const u=(x1+x2)/2+position.getX(i)*Math.cos(angle)
    uv.setXY(i,u/3,(z+position.getZ(i))/3)
   }
   mesh.material.map=grit
  }
  mesh.receiveShadow=mesh.castShadow=true
  scene.add(mesh)
 }
 for(const r of ramps){
  const {start:a,end:e,half:w,z,drop}=r,mid=(a+e)/2,len=e-a,car=r.level===-2
  slope(r,a,e,z,w*2,0,.16,car?0x908b82:0xaaa59b)
  b((-82+a)/2,-.07,z,a+82,.14,2*w,grey)
  const {west,east,north:openNorth}=carOpening
  const edge=z-w
  if(car){
   slope(r,west,east,(openNorth+edge)/2,edge-openNorth,0,.16,0x908b82)
   slope(r,west,east,openNorth+.08,.16,.09,.1,0xc1b9aa)
   b((west+east)/2,-drop/2,openNorth-.09,east-west,drop,.18,ivory)
   for(const x of [west-.09,east+.09])b(x,-drop/2,(openNorth+edge)/2,.18,drop,edge-openNorth,ivory)
  }
  for(const s of [-1,1]){
   const side=z+s*(w+.09)
   if(car&&s===-1){
    for(const [l,h] of [[a,west],[east,e]]){
     b((l+h)/2,1.52-drop/2,side,h-l,drop+3.08,.18,grey)
     slope(r,l,h,z-w+.08,.16,.09,.1,0xc1b9aa)
    }
    continue
   }
   if(car){
    // The last run is open to the B1 guard. Only the low curb below
    // follows the slope here (162848 01:43 and 01:48).
    const end=ramps[0].end
    b((a+end)/2,-drop/2-.01,side,end-a,drop+.07,.18,grey)
    // Close the underside only. Keep the B1 sightline over the curb.
    const points=new T.Shape()
    points.moveTo(end,-drop-.1)
    for(const u of [end,e-r.lowerRun,e])points.lineTo(u,rampY(r,u))
    points.lineTo(e,-drop-.1)
    points.closePath()
    b(0,0,side-.09,1,1,1,grey,new T.ExtrudeGeometry(points,{depth:.18,bevelEnabled:false}))
   }
   slope(r,a,e,z+s*(w-.08),.16,.09,.1,0xc1b9aa)
   if(car)b(mid,1.52,side,len,3.08,.18,grey)
  }
  // Threshold drain across each lane.
  b(e-.1,-drop+.026,z,.24,.036,2*w,0x373839)
  for(let i=-w+.06;i<w;i+=.047)b(e-.1,-drop+.05,z+i,.24,.017,.014,steel)
  if(car){
   // 01:43: dark transverse strips end immediately before the drain.
   // The visible bands cover approximately 35% of the pitch.
   const pitch=.42,grip=pitch*.35
   for(let x=e-.51;x>a+.12;x-=pitch){
    const extra=x>=west&&x+grip<=east?edge-openNorth:0
    slope(r,x,x+grip,z-extra/2,5.68+extra,.007,.01,0x534e51)
   }
   for(let x=a+.5;x<ramps[0].end-1.2;x+=2.4)slope(r,x,x+1.2,z,.09,.014,.012,0xebe1ad)
   for(const s of [-1,1])slope(r,a,ramps[0].end,z+s*2.64,.08,.017,.012,ivory)
   for(let x=a+3;x< -44.56;x+=5){
    // The beam grid continues over the flat aisle beyond the drain.
    // The covered approach meets the garage soffit at the B1 landing.
    const underside=x<ramps[0].end?3.12:-.285
    const h=underside-.145
    const trim=x>=west&&x<=east?carOpening.south-edge:0
    b(x,h,z+trim/2,.28,.29,5.96-trim,grey)
    b(x,h-.17,z,.12,.065,1.24,0xfffce7)
   }
   // Daylight spilling through the street opening along the upper ramp.
   const daylight=new T.PointLight(0xffeedc,46,18,1.7)
   daylight.position.set(a+10,rampY(r,a+10)+2.24,z)
   scene.add(daylight)
   // Close the underground ceiling beyond the entrance building.
   b(-70,3.23,z,20,.22,6.02,grey)
   continue
  }
  // 162848 01:29–01:36. A deep horizontal reveal with a perforated
  // back ends at a solid web. Only the second reveal contains a pipe.
  const north=z-w,gate=-80.78,web=a+4.58,screenEnd=web+.19
  const span=(l,h,y,depth,height,thickness,color=grey)=>
   b((l+h)/2,y,north-depth,h-l,height,thickness,color)
  function holes(l,h,bottom,top,depth){
   const cols=Math.round((h-l)/.162),rows=Math.round((top-bottom)/.162)
   for(let i=0;i<=cols;i++)b(l+i*(h-l)/cols,(top+bottom)/2,north-depth,.062,top-bottom,.148,grey)
   for(let i=0;i<=rows;i++)span(l,h,bottom+i*(top-bottom)/rows,depth,.063,.15)
  }
  span(gate,a,.166,.18,.34,.36)
  span(gate,screenEnd,.945,.18,.57,.36)
  holes(gate,screenEnd,.34,.66,.41)
  holes(gate,screenEnd,1.23,3.21,.15)
  span(gate,screenEnd,3.31,.23,.2,.5)
  span(gate,screenEnd,1.65,.61,3.35,.08,0x252421)
  // Recess the perforations behind the solid sill. The long pipe slot
  // starts only after the solid end return.
  span(gate,web-.18,.65,.215,.035,.43,0x534e47)
  span(gate,web-.18,.356,.215,.04,.43,0x726e65)
  for(let j=0;j<3;j++)span(web-2.3,screenEnd+.19,1.26+j*.043,.04,.035,.041,steel)
  b(web+.012,2.24,north-.085,.47,2.05,.24,grey)
  span(web-.18,screenEnd,.33,.18,.88,.36)
  span(screenEnd,e,1.95,.295,2.82,.33)
  // The rear of the slot is set back from the face of the coping.
  // Build the retaining wall in the same plane as the slot backing.
  span(a,screenEnd,-1.49,.39,3.32,.16)
  // Deep reveal under the long coping, with a return at the first post.
  const pipeEnd=e-1.14
  // A continuous four-sided section avoids visible steps at grazing angles.
  function wall(l,h,centerZ,thick,lower,upper){
   const shape=new T.BoxGeometry()
   const pos=shape.attributes.position
   for(let i=0;i<pos.count;i++){
    const x=pos.getX(i)<0?l:h
    pos.setY(i,pos.getY(i)<0?lower(x):upper(x))
   }
   shape.computeVertexNormals()
   b((l+h)/2,0,centerZ,h-l,1,thick,grey,shape)
  }
  const floor=x=>rampY(r,x)-.16
  wall(a,screenEnd,north-.12,.24,floor,()=>.335)
  // Vertical reveal at the foot of the first opening.
  wall(web-.18,screenEnd,north-.15,.3,floor,()=>.66)
  wall(screenEnd,e,north-.079,.158,floor,x=>rampY(r,x)+.84)
  wall(screenEnd,e,north-.14,.28,x=>rampY(r,x)+1.42,()=>.64)
  wall(screenEnd,e,north-.33,.08,floor,()=>.64)
  // Reveal and jambs cast a shadow above the red main.
  for(const x of [screenEnd+.08,e-.12])
   b(x,rampY(r,x)+1.13,north-.14,.15,.62,.28,grey)
  for(let j=0;j<5;j++){
   const u=screenEnd+.78+2.22*j
   b(u,rampY(r,u)+1.02,north-.192,.046,.166,.16,steel)
  }
  const pipe=new T.CylinderGeometry(.068,.068,1,12)
  const joint=new T.Vector3(pipeEnd,rampY(r,pipeEnd)+1.02,north-.19)
  function tube(p,q){
   const v=q.clone().sub(p),c=p.clone().lerp(q,.5)
   const m=b(c.x,c.y,c.z,1,v.length(),1,0xb73928,pipe)[0]
   m.makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())).scale(new T.Vector3(1,p.distanceTo(q),1)).setPosition(c)
  }
  tube(new T.Vector3(screenEnd,rampY(r,screenEnd)+1.02,north-.19),joint)
  tube(joint,joint.clone().setZ(north-.39))
  b(pipeEnd,joint.y,north-.28,.186,.186,.046,steel,new T.CylinderGeometry(.5,.5,1,16).rotateX(Math.PI/2))
  b(e-.6,rampY(r,e-.6)+1.24,north-.27,.18,.15,.09,ivory)
  b(gate+.11,.77,north+.05,.24,1.54,.12,steel)
  // 01:36.35: the portal has a low upstand, with an open arcade behind.
  // The warning sign belongs on the left pier, clear of the opening.
  const pier=north+.015
  b(e-.05,.17,z,.46,.56,2.94,grey)
  b(e+.12,.461,z,.17,.046,2.95,steel)
  block(e-.05,z,.46,2.94)
  const columns=[screenEnd+.15,e-.18]
  for(const x of columns){
   b(x,1.68,z+w+.27,.52,3.36,.52,grey)
   for(let j=1;j<6;j++)b(x,j*.565,z+w+.27,.526,.012,.526,steel)
   block(x,z+w+.27,.52,.52)
  }
  for(const x of [e,e+5.8,e+11.6]){
   b(x,1.72,pier,.55,3.44,.56,grey)
   block(x,pier,.55,.56)
   b(x,3.14,z,.54,.43,3.68,grey)
   for(let j=1;j<6;j++)b(x,j*.565,pier,.556,.012,.566,steel)
  }
  b(e+5.8,3.44,z,12.14,.22,3.81,grey)
  b(e+5.8,3.19,z+w+.22,12.14,.34,.47,grey)
  for(const dz of [-.29,.29])b(e+5.8,2.87,z+dz,12,.077,.045,steel)
  for(let i=0;i<47;i++)b(e+i*.255,2.85,z,.035,.048,.6,steel)
  for(let i=0;i<4;i++)b(e+5.8,2.94,z-.19+i*.12,12,.058,.073,0x494641)
  for(let i=0;i<3;i++)b(e-3.45,.618+i*.052,north+.017,6.3,.04,.04,steel)
  b(e-.37,1.98,north-.038,.043,2.81,.043,steel)
  const notice=document.createElement('canvas')
  notice.width=192;notice.height=512
  const pen=notice.getContext('2d')
  pen.fillStyle='#efce52';pen.fillRect(0,0,192,512)
  pen.fillStyle='#953737';pen.font='bold 50px sans-serif';pen.textAlign='center'
  for(const [i,words] of ['學習生活秩序','重視交通安全'].entries()){
   Array.from(words).forEach((ch,j)=>pen.fillText(ch,137-i*82,62+j*57))
  }
  pen.fillStyle='#373239'
  for(const x of [52,137])pen.fillRect(x-16,445,32,30)
  pen.fillRect(48,417,94,22);pen.fillRect(43,385,21,45)
  const texture=new T.CanvasTexture(notice);texture.colorSpace=T.SRGBColorSpace
  const panel=new T.Mesh(new T.PlaneGeometry(.43,1.15),new T.MeshBasicMaterial({map:texture}))
  panel.position.set(e-.283,1.34,pier);panel.rotation.y=-Math.PI/2;scene.add(panel)
  const warning=panel.clone()
  warning.rotation.y=0
  warning.position.set(screenEnd+1.65,1.37,north-.117)
  scene.add(warning)
  // The coping ends near the midpoint of the opening at 01:38.95.
  const coping=x=>.31-1.66*(x-a)/len
  wall(a,e,z+w+.085,.17,floor,coping)
  wall(a,e,z+w+.195,.39,x=>coping(x)-.085,x=>coping(x)+.02)
  wall(a,e,z+w+.56,.76,x=>coping(x)-.48,coping)
  wall(a,e,z+w+.97,.15,x=>coping(x)-.48,()=>.42)
  for(const x of columns)b(x,coping(x)/2,z+w+.27,.52,.6-coping(x),.52,grey)
  const clump=new T.IcosahedronGeometry(1,0)
  for(let i=0;i<54;i++){
   const x=a+.31+i*.302
   if(columns.some(p=>Math.abs(p-x)<.52))continue
   b(x,coping(x)+.24,z+w+.56,.36,.48,.52,0x475f35)
   for(let j=0;j<7;j++){
    const phase=i*7+j
    b(x+.15*Math.cos(phase*3.12),coping(x)+.42+.14*Math.sin(phase*3.7),z+w+.52+.22*Math.cos(phase*2.4),.205,.218,.222,[0x425d38,0x567a41,0x58703e,0x63804b][phase%4],clump)
   }
  }
  for(const s of [-1,1])b(e,-1.44,z+s*1.31,.46,3.4,.22,grey)
  b(e,-.39,z,.52,.44,2.75,0xb3aba0)
  b(e-.28,-.39,z,.07,.39,2.73,steel)
  for(const side of [-1,1]){
   b(e-.29,-1.84,z+side*1.302,.063,2.51,.055,steel)
   b(e-.296,-.59,z+side*.73,.07,.043,1.1,ivory)
  }
  b(e-.32,-.394,z,.019,.37,.216,0xd4cbb9)
  // Crossbars and outer frame of the threshold drain.
  for(const dx of [-.214,-.10,.014])b(e+dx,-drop+.059,z,.017,.012,2*w,steel)
  for(const dz of [-.68,0,.68])b(e-.10,-drop+.059,z+dz,.24,.012,.019,steel)
  for(const s of [-1,1])b(e-.322,-.39,z+s*1.356,.026,.39,.043,ivory)
  b(e-.34,-.39,z,.026,.24,.33,ivory)

  // 170957 02:22–02:30. A bright first bay beyond the drain.
  const lamp=new T.PointLight(0xfff3da,16,8,2)
  lamp.position.set(e+1.5,-.95,z)
  scene.add(lamp)
  b(e+1.4,-.32,z,.22,.08,1.65,0xfffae5)
  // Slab and portal past the low lintel.
  b(e+1,-.14,z,2,.26,2.75,grey)
  b(e+1,-1.56,z+1.36,2,3,.18,0xbec5b8)
 }
 // Shutters are raised for exploration. Retain fascia, jambs, upper bars.
 for(const z of [37.62,40.8,43.98,46.24,49.35]){
  b(-81,1.59,z,.45,3.22,z===40.8?.23:.32,grey)
  block(-81,z,.45,.26)
 }
 for(const [z,w] of [[39.22,2.93],[42.38,2.93],[47.8,2.72]]){
  b(-81,2.69,z,.37,.48,w,0xb7b9b5)
  b(-81.22,2.85,z,.07,.21,.36,0x332e34)
  b(-81.27,2.85,z,.036,.09,.07,0xdd4947)
  for(let j=0;j<4;j++)b(-81.22,2.45+j*.057,z,.04,.013,w,steel)
 }
 b(-81,1.5,45.12,.41,3,2.04,grey)
 b(-81.23,1.64,45.16,.05,.65,1.16,ivory)
 const sign=document.createElement('canvas');sign.width=512;sign.height=288
 const ctx=sign.getContext('2d')
 ctx.fillStyle='#eeeae5';ctx.fillRect(0,0,512,288)
 ctx.textAlign='center';ctx.fillStyle='#253e65';ctx.font='bold 83px sans-serif'
 ctx.fillText('車輛出入口',256,108);ctx.fillText('請勿停車',256,210)
 ctx.font='41px sans-serif';ctx.fillText('家齊高中',394,267)
 const tex=new T.CanvasTexture(sign);tex.colorSpace=T.SRGBColorSpace
 const board=new T.Mesh(new T.PlaneGeometry(1.16,.65),new T.MeshBasicMaterial({map:tex}))
 board.position.set(-81.265,1.64,45.16);board.rotation.y=-Math.PI/2;scene.add(board)
 b(-81.25,1.02,45.15,.08,.33,.16,steel)
 b(-81.27,2.27,46.19,.1,.2,.14,0xbe3933)
 // Build after the overhead clearance cut so the walking surface,
 // drainage bars and the low fence plinth stay above the original paving.
 b(-72.43,.039,52.89,12.86,.062,2.21,grey)
 b(-79.57,.039,51.6,1.92,.062,4.79,grey)
 b(-79.48,.073,49.56,1.94,.015,.31,0x443f38)
 for(let j=0;j<44;j++)b(-80.41+j*.043,.088,49.56,.018,.019,.3,steel)
 for(let i=0;i<33;i++)b(-80.43+i*.445,1.14,54.32,.22,1.54,.23,grey)
 b(-79.55,.215,54.24,2.16,.43,.24,grey)
 b(-80.62,.225,52.78,.23,.45,2.86,grey)
 b(-80.62,1.04,51.68,.24,2.08,2.9,grey)
 b(-80.62,2.38,49.78,.24,.254,1.45,grey)
 for(let j=0;j<5;j++)b(-79.58,.072,50.02+j*.81,1.89,.004,.009,0x827e77)
 for(let i=0;i<3;i++)b(-80.62,1.14,52.99+i*.44,.24,1.54,.226,grey)
 for(const y of [.18,.257]){
  b(-80.47,y,52.68,.034,.034,2.62,steel)
  b(-73.28,y,53.99,14.4,.034,.034,steel)
 }
 block(-77.48,50.71,1.74,1.76)
 // Slotted corner fence follows the bend toward the open side gate.
 b(-77.48,.18,50.71,1.74,.36,1.76,grey)
 // Raised mirror base, with a grating on the paving below the turn.
 const round=new T.CylinderGeometry(1,1,1,24)
 for(let i=0;i<10;i++){
  const x=-76.79+.24*Math.sin(i*2.4),z=51.26-i*.15
  b(x,.53,z,.34,.34,.34,0x3c653c)
  for(let j=0;j<6;j++)b(x+.17*Math.sin(j*2.4),.704+.11*Math.sin(i+j),z+.17*Math.cos(j*2.4),.149,.171,.163,j%2?0x537948:0x69804a)
 }
 b(-78.28,.081,51.67,.42,.025,.288,steel)
 for(let j=0;j<10;j++)b(-78.46+j*.04,.097,51.67,.017,.008,.281,grey)
 b(-77.62,.404,50.7,.56,.105,.56,0x90acbc,round)
 b(-77.62,1.69,50.7,.087,2.51,.087,0x93a9b0,round)
 b(-77.62,.74,50.7,.092,.64,.092,0x80a6bf,round)
 const disk=round.clone().rotateZ(Math.PI/2)
 b(-77.62,2.96,50.7,.14,.5,.5,grey,disk)
 b(-77.54,2.96,50.7,.022,.445,.445,0x91a3a5,disk)
 // 170957 02:12–18. Looking downhill the screen is on the left.
 // The mirror stands beside the open hedge, without a second screen.
 // The dark leaf faces the planter. The open shutter remains passable.
 b(-80.425,1.17,50.75,.09,2.2,1.03,0x303c49)
 b(-80.369,1.51,50.7,.028,.158,.34,ivory)
 b(-80.36,1.14,51.34,.075,2.18,.072,steel)
 b(-80.36,1.85,51.34,.12,.21,.19,0x635c54)
 b(-80.4,1.15,51.52,.26,2.3,.22,grey)
 b(-80.35,.385,51.46,.07,.45,.067,steel)
 b(-80.35,.21,51.69,.07,.056,.48,steel)
}
