const fs=require('fs')
const assert=require('node:assert/strict')
const path='references/west297/'
const js=require('esbuild').buildSync({stdin:{contents:"export * from './src/core/oblique.js';export {buildLayout} from './src/core/layout.js'",resolveDir:process.cwd()},bundle:true,format:'cjs',platform:'node',write:false}).outputFiles[0].text
const m={exports:{}}
new Function('module','exports',js)(m,m.exports)
const {relief,groundEstimate,buildLayout,correction}=m.exports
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
md+='\n西棟保留橋頭及走廊，僅西端與雁翔樓共同收回約一個柱距。屋頂平移本身不能縮短建物，西棟調整是額外的銜接假設。B1、B2 不套用樓高投影。B1 排水溝試放在 x = −60.50，距既有地下室西端 −61.56 約 1.06 公尺。這是測試方案，尚無法確定地下室西端。\n'
fs.mkdirSync(path,{recursive:true})
fs.writeFileSync(path+'survey.md',md)
