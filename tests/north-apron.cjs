// Exercise the same ground controller and grade used by the walkthrough.
const fs=require('node:fs'),{chromium}=require('playwright-core')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const p=await b.newPage({viewport:{width:480,height:270}})
  const js=require('esbuild').buildSync({stdin:{contents:fs.readFileSync('src/main.js','utf8')+`
  window.checkApron=()=>{
   active=null;deck=0;x=-32;z=-14.6
   if(free(-25.47,-17.93)||!free(-23.42,-17.93))throw Error('stone table and brick path')
   let count=0
   for(const v of [-14.6,-16.6]){
    for(let i=0;i<=160;i++){
     x=-23+i*.1;z=v
     if(!free(x,z)||Math.abs(elevation(x,z)-grade(x,z))>.01)throw Error('apron '+[x,z])
     count++
    }
   }
   for(let i=0;i<9;i++)if(free(-18.1+1.05*i,-18.8))throw Error('panel '+i)
   if(free(-31,-20.42)||free(-31,-17.03)||free(-43.83,-15.68))throw Error('tree collision '+[free(-31,-20.42),free(-31,-17.03),free(-43.83,-15.68)])
   for(const mesh of scene.children){
    if(mesh.geometry?.type==='CylinderGeometry'&&Math.abs(mesh.position.x+31)<.1&&mesh.scale.z>1){
     if(mesh.position.z-mesh.scale.z< -18.73)throw Error('planter crosses stair')
    }
   }
   for(const [v,y] of [[-22.12,.14],[-22.4,.28],[-22.8,.42]]){
    if(!free(-38.55,v)||Math.abs(elevation(-38.55,v)-y)>.001)throw Error('Siwei '+v)
   }
   return count
  }`,resolveDir:process.cwd()+'/src'},bundle:true,write:false}).outputFiles[0].text
  await p.route('**/campus.js',q=>q.fulfill({body:js,contentType:'application/javascript'}))
  await p.addInitScript(()=>window.requestAnimationFrame=()=>{})
  await p.goto('file://'+process.cwd()+'/index.html',{timeout:90000})
  console.log('clear apron samples',await p.evaluate(()=>window.checkApron()))
 }finally{await b.close()}
})()
