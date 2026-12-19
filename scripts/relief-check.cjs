const fs=require('fs')
const assert=require('node:assert/strict')
const path='references/west306/'
const js=require('esbuild').buildSync({stdin:{contents:"export * from './src/core/oblique.js';export {westBay} from './src/environment/west-bay.js';export {buildLayout} from './src/core/layout.js'",resolveDir:process.cwd()},bundle:true,format:'cjs',platform:'node',write:false}).outputFiles[0].text
const m={exports:{}}
new Function('module','exports',js)(m,m.exports)
const {yanxiangRoof,westBay,relief,groundEstimate,buildLayout,correction}=m.exports
const {roofs,scale,X,Z}=buildLayout()
const {east,south,referenceHeight}=relief
const angle=Math.atan2(Math.hypot(east,south)*scale,referenceHeight)*180/Math.PI
const fmt=values=>values.map(v=>v.toFixed(2)).join(' / ')
assert.deepEqual(correction(0),[0,0])
let md=`# 校園高度偏移試算

假設衛星影像的雁翔樓白色帶為 13 像素、忠孝樓南立面為 16 像素，兩者皆以 18.5 公尺樓高試算。每像素 ${scale} 公尺，得到離垂直約 ${angle.toFixed(1)}°。屋頂向地面回推的東、南分量分別為樓高乘 ${(east*scale/referenceHeight).toFixed(3)}、${(south*scale/referenceHeight).toFixed(3)}。若兩個分量各差 3 像素，角度情境約 ${[ -3,3 ].map(i=>(Math.atan2(Math.hypot(east+i,south+i)*scale,referenceHeight)*180/Math.PI).toFixed(1)).join('° 至 ')}°。這是敏感度試算，沒有相機姿態或實測柱腳可校準。

以下皆以公尺計，東及南為正，原點為影像 (430,218)。範圍次序為西、北、東、南。雁翔樓已先扣除白色帶。其餘以原有屋頂框推算，可能含屋簷或立面。模型欄為配置框，個別樓梯、外廊與附屬量體可超出配置框。

|建物|假設樓高|東移 / 南移|推估落地範圍|推估寬 / 深|目前模型配置框|
|---|---:|---|---|---|---|
`
for(const record of require('../data/buildings/roofs.json')){
 const {name,height,dx,dy,ground:[l,t,r,b]}=groundEstimate(record)
 const [,a,c,f,g]=roofs.find(q=>q[0]===name)
 assert.ok(l<r&&t<b&&a<f&&c<g)
 md+='|'+[name,height.toFixed(2),fmt([dx*scale,dy*scale]),fmt([X(l),Z(t),X(r),Z(b)]),fmt([(r-l)*scale,(b-t)*scale]),fmt([X(a),Z(c),X(f),Z(g)])].join('|')+'|\n'
}
const [,l,t,r,b,n]=roofs.find(row=>row[0]==='雁翔樓')
const {panels,head}=yanxiangRoof(n*3.7,[l,t,r,b])
for(const [x1,y1,x2,y2] of [panels,head]){
 assert.ok(x1>=l&&x2<=r&&y1>=t&&y2<=b&&x1<x2&&y1<y2)
}
assert.ok(head[3]<panels[1])
md+='\n西棟保留橋頭及走廊，僅西端與雁翔樓共同收回約一個柱距。屋頂平移本身不能縮短建物，西棟調整是額外的銜接假設。B1、B2 不套用樓高投影。B1 排水溝試放在 x = '+westBay.drain.toFixed(2)+'，距既有地下室西端 '+(westBay.drain-1.06).toFixed(2)+' 約 1.06 公尺。這是測試方案，尚無法確定地下室西端。\n'
fs.mkdirSync(path,{recursive:true})
fs.writeFileSync(path+'survey.md',md)
md+='\n## 雁翔樓屋頂與交界\n\n以板頂高 19.785 公尺、樓梯間頂高 21.48 公尺分別回推，限於既有女兒牆內。原始影像第 242 至 273 欄的深色板列約落在第 175 至 289 列。第 305 批斜投影為 156 至 271，第 306 批為 175 至 284。南緣仍差約 1.84 公尺。這些邊緣同時用於定位，不能視為獨立測量。\n\n140832 第 149 至 160 格可檢視操場側立面和轉角，但屋頂邊線沒有完整入鏡。雁翔樓與忠孝樓西棟的南北座標仍與估算差約 5.89 公尺，尚未調整整棟、連廊和地下室。若只移動雁翔樓，現有南端會與西棟走廊重疊。\n'
fs.writeFileSync('docs/校園高度偏移試算.md',md)
