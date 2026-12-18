const assert=require('node:assert/strict')
const code=require('esbuild').buildSync({entryPoints:['src/buildings/parking/garage.js'],bundle:true,format:'cjs',platform:'node',write:false}).outputFiles[0].text
const m={exports:{}}
new Function('module','exports',code)(m,m.exports)
const {garageFree}=m.exports
// Approach the rail and return along the centre of the aisle.
for(let u=-55;u<=24.35;u+=.05)assert.ok(garageFree(-1,u,13))
for(let south=11.9;south<14.26;south+=.05){
 assert.ok(!garageFree(-1,24.45,south))
 assert.ok(!garageFree(-1,24.79,south))
}
for(let u=10;u<14;u+=.1){
 assert.ok(!garageFree(-1,u,10.6))
 assert.ok(!garageFree(-1,u,15.5))
}
for(let south=13;south>1;south-=.05)assert.ok(garageFree(-1,0,south))
// Approach the east face of the hydrant and pass the opposite cycle recess.
assert.equal(garageFree(-1,-52.34,11.65),false)
assert.equal(garageFree(-1,-52.34,13),true)
assert.equal(garageFree(-1,-51.92,11.65),true)
assert.equal(garageFree(-1,-51.92,14.35),false)
assert.equal(garageFree(-1,-53.25,13.76),false)
// Step out of the aisle at 02:01, stopping before the guard.
for(let south=13;south>9.5;south-=.05)assert.ok(garageFree(-1,-29.5,south))
for(const [u,south] of [[-29.5,9.47],[-26.52,10],[-32.13,10],[-36.8,10]])
 assert.equal(garageFree(-1,u,south),false)
for(const z of [5,12,19,26,33,40])assert.equal(garageFree(-1,-z,13.95),false)
for(const z of [8.5,15.5,22.5,29.5,36.5])assert.ok(garageFree(-1,-z,13.95))
// The first open railing is accessible from the B1 aisle only.
for(const u of [-43,-50]){
 for(let south=13;south>11.18;south-=.05)assert.ok(garageFree(-1,u,south))
 assert.equal(garageFree(-1,u,11.16),false)
}
for(const u of [-53,-46.5,-40]){
 assert.equal(garageFree(-1,u,11.6),false)
 assert.equal(garageFree(-1,u,13.9),false)
 assert.equal(garageFree(-1,u,13),true)
}
for(const [u,south] of [[-43,9.3],[-45,10],[-50,11],[-39,11]])assert.ok(!garageFree(-1,u,south))
// Regression: the B2 wall formerly filled the entire B1 opening.
const entry=require('esbuild').buildSync({stdin:{contents:"export * from './src/buildings/parking/vehicle-entry.js'; export {Matrix4} from 'three'",resolveDir:process.cwd()},bundle:true,format:'cjs',platform:'node',write:false}).outputFiles[0].text
const r={exports:{}},boxes=[]
new Function('module','exports','document',entry)(r,r.exports,{createElement:()=>({getContext:()=>({fillText(){},fillRect(){}})})})
const pipes=[],surfaces=[]
r.exports.entranceGeometry({add(m){if(m.isMesh)surfaces.push(m)}},(...box)=>{
 boxes.push(box)
 const matrix=new r.exports.Matrix4()
 if(box[6]===0xb73928)pipes.push(matrix)
 return [matrix]
},()=>{})
// First opening has no pipe. Its successor contains a sloping run and an elbow.
assert.equal(pipes.length,2)
const line=pipes[0].elements
for(const t of [-.5,.5]){
 const x=line[12]+t*line[4],y=line[13]+t*line[5]
 assert.ok(x>r.exports.ramps[0].start+3)
 assert.ok(Math.abs(y-r.exports.rampY(r.exports.ramps[0],x)-1.02)<1e-6)
}
assert.ok(Math.abs(pipes[1].elements[6])>.15)
const filled=(u,h)=>boxes.some(([x,y,z,w,t,d])=>Math.abs(x-u)<w/2&&Math.abs(h-y)<t/2&&Math.abs(z-43.89)<d/2)
// The ramp surface, controller and exposed side must agree on the grade.
const carRamp=r.exports.ramps[1]
const slabs=surfaces.filter(m=>m.geometry.parameters?.depth===6&&m.geometry.parameters.height===.16)
assert.equal(slabs.length,2)
assert.ok(Math.abs(carRamp.end+49.8)<.8)
assert.ok(Math.abs(carRamp.lowerGrade-.15)<.01)
for(const m of slabs){
 m.updateMatrix()
 const pos=m.geometry.attributes.position
 for(let i=0;i<pos.count;i++){
  if(pos.getY(i)<0)continue
  const x=pos.getX(i),h=pos.getY(i),mat=m.matrix.elements
  const u=mat[0]*x+mat[4]*h+mat[12]
  assert.ok(Math.abs(r.exports.rampY(carRamp,u)-(mat[1]*x+mat[5]*h+mat[13]))<1e-5)
 }
}
for(const u of [-59.1,-56,-53.2,-46.56]){
 assert.ok(!filled(u,-1.45))
 assert.ok(!filled(u,-4))
 assert.ok(u<carRamp.end?r.exports.rampAt(u,40.8)===carRamp:garageFree(-2,u+3.56,6))
}
assert.ok(filled(-65,-1.45))
assert.ok(r.exports.rampY(carRamp,-53.2)>-6.2)
assert.equal(r.exports.rampY(carRamp,-46.56),-6.2)
for(const box of boxes){
 const pos=box[7]?.attributes?.position
 if(pos)assert.ok(pos.array.every(Number.isFinite))
}
// B2: pass the former wall at u=15.8. The extent after the last
// visible columns is provisional and ends before the back wall.
for(let u=-40;u<34.8;u+=.05)assert.ok(garageFree(-2,u,6))
assert.ok(!garageFree(-2,35.5,6))
assert.ok(!garageFree(-2,-3,1.82))
assert.ok(garageFree(-2,2.72,.48))
assert.ok(garageFree(-2,0,1.5))
const beams=boxes.filter(([, ,z,w,h,d])=>z===40.8&&w===.28&&h===.29&&d===5.96)
assert.ok(beams.length>=6)
for(const [x,y] of beams){
 const {ramps,rampY}=r.exports
 assert.ok(Math.abs(y+.145-(x<ramps[0].end?3.12:-.285))<1e-6)
 assert.ok(y-.203-rampY(ramps[1],x)>2.2)
}
// Pedestrian return beside the ramp. The portal override must not
// allow walking through the two parallel parapets or their end caps.
for(const [x,z] of [[-71,51.9],[-71,53.93],[-66.16,52.98],[-80.41,51]])assert.equal(r.exports.entryFree(0,x,z),false)
for(const [x,z] of [[-71,52.93],[-79.36,52.93],[-79.36,51],[-79.36,47.8]])assert.equal(r.exports.entryFree(0,x,z),true)

for(const [x,z] of [[-80.39,49.44],[-80.26,46.59]])assert.equal(r.exports.entryFree(0,x,z),false)
for(const z of [49.44,47.8])assert.equal(r.exports.entryFree(0,-79.41,z),true)
// Ground passage over the garage, including the setback by the planters.
const passage={exports:{}}
new Function('module','exports',require('esbuild').buildSync({
 entryPoints:['src/routes/west-link.js'],bundle:true,platform:'node',format:'cjs',write:false
}).outputFiles[0].text)(passage,passage.exports)
const {linkX,half,linkFree,linkHeight}=passage.exports
for(let z=31.5;z<50;z+=.05){
 assert.equal(linkFree(linkX,z),true)
 assert.ok(Math.abs(linkHeight(linkX,z)-linkHeight(linkX,z+.05))<.005)
}
for(let z=42;z<45.3;z+=.1){
 assert.equal(linkFree(linkX-half-.75,z),true)
 assert.equal(linkHeight(linkX-half-.75,z),linkHeight(linkX,z))
}
assert.equal(linkFree(linkX-half-.75,46.11),false)
assert.equal(linkFree(linkX+half,44),false)

// 162848 01:15. From the diagonal threshold take the lower path west.
// The raised tile platform should be level, with both exposed edges solid.
const street={exports:{}}
new Function('module','exports',require('esbuild').buildSync({
 stdin:{contents:"export {streetWalk,pavingHeight} from './src/environment/walk-details.js'; export {Matrix4} from 'three'",resolveDir:process.cwd()},bundle:true,platform:'node',format:'cjs',write:false
}).outputFiles[0].text)(street,street.exports)
const kerbs=[],streetParts=[]
street.exports.streetWalk((...args)=>{streetParts.push(args);return [new street.exports.Matrix4()]},(...args)=>kerbs.push(args))
const obstructed=(x,z)=>kerbs.some(([cx,cz,w,d])=>Math.abs(cx-x)<w/2+.34&&Math.abs(cz-z)<d/2+.34)
const {pavingHeight}=street.exports
// 162848 00:50–59. Raised condensers flank the bicycle pier.
const units=streetParts.filter(([x,,,w,h])=>x< -31&&w===1.16&&h===.88)
assert.equal(units.length,4)
assert.equal(units.filter(([x])=>x< -37.15).length,2)
for(const [x,y] of units)assert.ok(Math.abs(y-.44-pavingHeight(x)-.26)<1e-6)
for(const x of [-37.93,-38.57])assert.ok(obstructed(x,47.4))
assert.equal(pavingHeight(-38.27),pavingHeight(-34.85))
assert.ok(Math.abs(pavingHeight(-30.7)-.076)<1e-6)
assert.equal(pavingHeight(-50),pavingHeight(-59))
assert.ok(pavingHeight(-50)-pavingHeight(-48)>.25)
assert.ok(obstructed(-49,48.58))
for(let x=-49.2;x>-65;x-=.1){
 assert.ok(obstructed(x,50.46))
 assert.ok(!obstructed(x,51.5))
}

// A clear line above the low portal curb, with the hedge out of bounds.
const head=boxes.filter(([x,y,z,w,h,d])=>Math.abs(x+61.56)<w/2&&Math.abs(z-47.8)<d/2)
assert.ok(head.some(([,y,, ,h])=>y-h/2<.3&&y+h/2>.3))
assert.ok(!head.some(([,y,, ,h])=>y-h/2<1.7&&y+h/2>.8))
for(let x=-78;x< -62;x+=.25){
 assert.equal(r.exports.entryFree(0,x,49.8),false)
 assert.equal(r.exports.entryFree(-1,x,47.8),true)
}
// Walk into the vacant stalls between the extinguisher and blue scooter.
for(let south=13;south>9.5;south-=.05)assert.ok(garageFree(-1,17,south))
for(const u of [10,14,15,19.12,20,22])assert.ok(!garageFree(-1,u,10.5))
assert.ok(!garageFree(-1,17,9.45))
// Extinguishers, pallet, terminal pier and small bicycle.
for(const [u,s] of [[5,11.94],[24,13.65],[24.3,11.85],[22.49,14.15]])assert.equal(garageFree(-1,u,s),false)
for(const [u,s] of [[5,12.25],[24,13],[24.3,12.34],[22.49,13]])assert.equal(garageFree(-1,u,s),true)
// 162848 03:19–03:25. Lift cheeks, storage, cone, trolley, stair.
for(const [u,s] of [[-1.42,.45],[.87,.39],[-2.46,2.13],[-3.25,2.4],[-3.12,3.1]])assert.equal(garageFree(-2,u,s),false)
for(let s=.05;s<6;s+=.05)assert.ok(garageFree(-2,2.72,s))
for(let u=-7;u<3;u+=.05)assert.ok(garageFree(-2,u,5.65))
for(const [u,s] of [[-2.46,2.87],[-1.4,1],[0,.93]])assert.ok(garageFree(-2,u,s))

// The opening below the west stair exposes the same graded car ramp.
// Check the north extension and the transverse strips against the driving surface.
const aperture=r.exports.carOpening
const width=carRamp.z-carRamp.half-aperture.north
const exposed=surfaces.filter(m=>m.geometry.parameters?.depth===width&&m.geometry.parameters.height===.16)
assert.equal(exposed.length,1)
const stripes=surfaces.filter(m=>m.geometry.parameters?.height===.01&&m.geometry.parameters.depth>5.68)
assert.ok(stripes.length>=6)
for(const [i,m] of stripes.entries()){
 const width=m.geometry.parameters.width*Math.cos(m.rotation.z)
 assert.ok(Math.abs(width-.147)<1e-5)
 if(i)assert.ok(Math.abs(stripes[i-1].position.x-m.position.x-.42)<1e-5)
}
for(const mesh of [...exposed,...stripes]){
 mesh.updateMatrix()
 const pos=mesh.geometry.attributes.position
 for(let i=0;i<pos.count;i++){
  if(pos.getY(i)<0)continue
  const pt=mesh.localToWorld(new mesh.position.constructor().fromBufferAttribute(pos,i))
  const offset=mesh===exposed[0]?0:.007
  assert.ok(Math.abs(pt.y-r.exports.rampY(carRamp,pt.x)-offset)<1e-5)
  assert.ok(pt.x>=aperture.west-.001&&pt.x<=aperture.east+.001)
 }
}

// 162848 01:25–32. Mirror base stays inside the planter. No cross
// screen between the approaching viewer and the pole.
assert.equal(r.exports.entryFree(0,-77.62,51.85),false)
assert.equal(r.exports.entryFree(0,-77.62,52.44),true)
assert.ok(!boxes.some(([x,y,z,w,h,d])=>Math.abs(x+77.38)<w/2&&Math.abs(z-51.55)<d/2&&Math.abs(y-1.5)<h/2))
// Looking down the lane, no solid screen on the hedge side.
assert.ok(!boxes.some(([x,y,z,w,h])=>z>49.2&&z<49.9&&x> -78&&x< -69&&w>1.5&&h>1.6&&y>1))
assert.ok(boxes.some(([x,y,z,w,h])=>z<46.45&&x< -74&&w>4&&h===.57))
assert.ok(boxes.some(([x,y,z])=>x===-80.425&&z===50.75))
