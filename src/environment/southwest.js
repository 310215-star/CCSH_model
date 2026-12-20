import {westBay,cornerArc} from './west-bay.js'
// 140308, 140322. The kerb, tactile paving and driveway follow the
// shutter line. Road width and panel pitch are estimates.
const pitch=.4,west=westBay.portal,kerb=west-13*pitch
export const yongfu={west,kerb,axis:kerb-7,far:kerb-14,guide:kerb+1.4}
export function southwest(box,block){
 const stone=0x928f87, trim=0xbdbab0
 const palette=[0xb57464,0xaba99e,0xb8b5a8,0x9d6255]
 // One L-shaped sidewalk. The corner fence already returns from
 // the garage jamb in entranceGeometry; do not add a second wall.
 for(let i=0;i<99;i++)for(let j=0;j<(i<13?80:20);j++){
  const x=kerb+(i+.5)*pitch,z=62-(j+.5)*pitch
  if(i>=13&&z<54.2&&x>cornerArc.x)continue
  const guide=i===3&&j>=5||j===5&&i>=3
  const throat=i>=10&&(z>37.6&&z<44||z>46.2&&z<49.4)
  box(x,.016,z,.394,.03,.394,guide?0xe2b449:throat?0xaba99e:
    palette[(i%4<2?0:2)+(j%4<2?0:1)])
 }
 box(kerb+2.6,.002,-14,5.2,.04,88,0xb8b2a6)
 box(yongfu.guide,.024,-14,.39,.006,88,0xe2b449)
 for(let i=0;i<8;i++)box(kerb-1-i*1.55,.012,60.2,.8,.02,2.8,0xeee9d8)
 // 140322: two barred bays above the car doors, open bay over scooters.
 // The lower jambs and moving shutters belong to entranceGeometry.
 const x=westBay.portal
 for(const z of [37.62,40.8,43.98,46.24,49.35])
  box(x,5.04,z,.45,3.7,z===40.8?.23:.32,stone)
 for(const y of [3.27,6.86])box(x,y,43.485,.51,.32,12.05,stone)
 for(const z of [39.22,42.38]){
  for(let i=-13;i<=13;i++)box(x,5.06,z+i*.108,.07,3.26,.035,trim)
  for(const y of [3.49,5.06,6.62])box(x-.06,y,z,.08,.052,3.02,trim)
 }
 box(x,5.06,45.11,.4,3.28,1.96,stone)
 // 140232, 140236. Two short seats on the south face of the fence.
 for(const x of [cornerArc.x+1.25,cornerArc.x+6.35]){
  box(x,.46,54.52,1.74,.14,.52,trim)
  for(const side of [-1,1])box(x+side*.55,.21,54.52,.32,.36,.47,stone)
  block(x,54.52,1.74,.52)
 }
}

// 121318 96–119: cream piers, red bands and horizontal window rows
// seen through the west landing. Street setback and storeys are estimates.
export function westOutlook(box){
 const cream=0xe7d9bb,red=0xad6354,glass=0x798a90
 const front=yongfu.far-.2
 box(front-4,6.2,33,8,12.4,12,cream)
 box(front-5,7.7,24,8,15.4,6,0xc8c9bf)
 for(let i=0;i<4;i++){
  const y=i*3.08
  box(front+.08,y+.52,33,.18,1.04,11.9,red)
  for(const z of [30.21,35.56]){
   box(front+.04,y+1.91,z,.14,1.66,4.88,glass)
   for(let j=0;j<=6;j++)box(front+.15,y+1.91,z+(j-3)*.81,.075,1.69,.055,cream)
   box(front+.16,y+2.29,z,.085,.055,4.89,cream)
   box(front+.16,y+1.09,z,.22,.1,4.9,cream)
  }
  box(front+.16,y+2.95,33,.28,.18,12,cream)
 }
 for(const z of [27.38,32.88,38.53])box(front+.26,6.24,z,.36,12.48,.42,cream)
 box(front+.12,12.87,33,.23,1.15,11.97,red)
 box(front+.2,13.46,33,.38,.13,12,cream)
}
