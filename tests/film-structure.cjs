// Local landmarks from 162700 00:40/47 and 100912 00:01–09.
const assert=require('node:assert/strict')
const {buildSync}=require('esbuild')
function read(entry){
 const lib={exports:{}}
 Function('exports','module',buildSync({entryPoints:[entry],bundle:true,write:false,platform:'node'}).outputFiles[0].text)(lib.exports,lib)
 return lib.exports
}
const {tread,stairStep,levels,floorY,span}=read('src/stairway.js')
const {eastFree}=read('src/east-route.js')
assert.equal(tread(-1,-span,.8),0)
assert.ok(tread(-1,-span,1.01)<0)
assert.equal(tread(0,span,.29),0)
assert.ok(tread(0,span,.45)>0)
for(const k of levels){
 let y=floorY(k)
 const check=(u,d)=>{
  assert.ok(stairStep(k,k,u,d))
  const h=tread(k,u,d)
  assert.ok(h>=y-1e-6&&h-y<.19)
  y=h
 }
 for(let i=0;i<=380;i++)check(span,i/100)
 for(let i=272;i>=-272;i--)check(i/100,3.8)
 for(let i=380;i>=0;i--)check(-span,i/100)
 assert.ok(Math.abs(y-floorY(k+1))<1e-6)
 assert.equal(stairStep(k,k,0,2.5),false)
}
assert.equal(eastFree(20.8,-26.2),false)
assert.equal(eastFree(20.8,-26.58),true)
assert.equal(eastFree(47.65,-5.6),false)
assert.equal(eastFree(47.12,-5.6),true)
console.log('Six stair routes, two approach slabs and two corridor obstacles OK')
// 100912. Enter the seating bay through its north opening and return;
// a direct shortcut through the shelving must stay blocked.
const {eastRise,upperRise}=read('src/east-route.js')
for(let i=0;i<=410;i++){
 const x=12.88-i*.01
 assert.ok(eastFree(x,-33.15))
 assert.equal(eastRise(x,-33.15),upperRise)
}
assert.equal(eastFree(11.9,-31),false)
assert.equal(eastFree(9,-29.2),false)
assert.equal(eastFree(12.88,-25.46),false)
for(const x of [24.4,27.2,33.6,41.67]){
 assert.equal(eastFree(x,-26.06),false)
 assert.equal(eastFree(x,-26.58),true)
}
for(const z of [-5.6,22.65]){
 assert.equal(eastFree(46.49,z),false)
 assert.equal(eastFree(47.12,z),true)
 assert.equal(eastFree(47.64,z),false)
}
const {galleryLean}=read('src/renai-gallery.js')
assert.equal(galleryLean(3,46.41,26.7,2.1,-1.03),.44)
for(const args of [[2,46.41,26.7,2.1,-1],[3,46.41,26.7,2.1,0],[3,46.41,25.84,2.1,-1],[3,46.41,26.7,-2,-1],[3,47.12,26.7,2.1,-1]])
 assert.equal(galleryLean(...args),0)
// #253–284. Pass the chair and table, then move across after the sink.
for(const z of [14.2,22.65,24.43,25.27]){
 assert.equal(eastFree(47.6,z),false)
 assert.equal(eastFree(47.12,z),true)
}
assert.equal(eastFree(46.65,23.5),false)
assert.equal(eastFree(46.65,24.1),true)
for(let j=0;j<550;j++)assert.equal(eastFree(47.12,-26+j*.1),true)

// 100912 #114–162. Former rack is now in the diagonal landing.
assert.equal(eastFree(44.65,-26.06),true)
assert.equal(eastFree(47.12,-26.62),false)
for(let i=0;i<35;i++){
 const x=42.54+i*.1
 assert.equal(eastFree(x,-25.45+i*.1),false)
 assert.equal(eastFree(x+.8,-25.45+i*.1),true)
}
for(const z of [-21.89,-14.64,-8.65])assert.equal(eastFree(47.53,z),false)

// 100912 #344–399. Rails, piers, both long troughs and low basins.
const {washFree}=read('src/east-wash.js')
for(const x of [37.61,35.44,32,27,25.23,23.56,21.02,19.87]){
 assert.equal(washFree(x,32.65),false)
 assert.equal(washFree(x,33.45),true)
}
assert.equal(washFree(33.24,32.55),true)
assert.equal(washFree(33.24,32.36),false)
assert.equal(washFree(35.38,34.14),false)

// Aisle by the wash station. Keep the lens inside near the stone wall.
const {railLean}=read('src/dec18-route.js')
assert.ok(railLean(2,-22.52,32.08,0,-.36)>.43)
for(const args of [[2,-22.52,32.08,0,0],[2,-22.52,32.08,1.57,-.36],
 [2,-23.48,32.08,0,-.36],[2,-22.52,33.26,0,-.36],[3,-22.52,32.08,0,-.36]])
 assert.equal(railLean(...args),0)

// 100912 #554–576. Projecting edge, stepped return, pillars, camera limits.
const {overlook,readingBay}=read('src/walk-details.js')
const bayBoxes=[]
readingBay((...v)=>bayBoxes.push(v))
const {front,back,east,west}=overlook
assert.ok(back-front>1)
for(const [x,z] of [[east,front],[east,back],[west,front]])
 assert.ok(bayBoxes.some(([u,y,v,w,h,d])=>u===x&&v===z&&h>3&&w>.35&&d>.35))
assert.ok(bayBoxes.some(([x,y,z,w,h,d])=>z===front&&y>1&&w>=east-west))
assert.ok(bayBoxes.some(([x,y,z,w,h,d])=>x===east&&y>1&&d===back-front))
for(const yaw of [-.471,.012])assert.ok(Math.abs(railLean(2,-13.36,29.12,yaw,-.35)-.48)<.001)
for(const args of [[2,-13.36,29.12,0,0],[2,-13.36,29.12,1.57,-.35],[2,east,29.12,0,-.35],[3,-13.36,29.12,0,-.35]])
 assert.equal(railLean(...args),0)
