import {westBay} from './west-bay.js'
// 2026-12-17 street photos. Dimensions and bay spacing are provisional.
export function southwest(box,block){
 const stone=0x928f87, trim=0xbdbab0, steel=0x525457
 // Continuous pedestrian path turning from Jiankang Rd onto Yongfu Rd.
 for(let i=0;i<48;i++)for(let j=0;j<80;j++){
  if(i>=10&&j>=10)continue
  const guide=i===4&&j>=4||j===4&&i>=4
  box(-84.8+i*.4,.019,61.8-j*.4,.391,.03,.391,guide?0xe2b449:
    [0xb57464,0xaba99e,0xb8b5a8,0x9d6255][(i%4<2?0:2)+(j%4<2?0:1)])
 }
 for(let i=0;i<8;i++)box(-86-i*1.55,.012,60.2,.8,.02,2.8,0xeee9d8)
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
 // Slotted walls and stepped bench back.
 for(const [x,z,w,d,n] of [[westBay.portal,55.53,.36,4.94,9],[-75.33,58,11.34,.36,19]]){
  box(x,.32,z,w,.64,d,stone)
  for(let i=0;i<n;i++){
   const t=(i+.5)/n-.5
   box(x+(w>d?w*t:0),1.28,z+(d>w?d*t:0),.29,1.5,.29,stone)
  }
 }
 for(let i=0;i<3;i++)box(-75.7+i*1.2,1+i*.14,58,1.2,2+i*.28,.42,stone)
 box(-74.5,.45,58.53,3.55,.14,.55,trim)
 for(const x of [-75.75,-73.25])box(x,.2,58.53,.4,.4,.48,stone)
 block(-74.5,58.53,3.55,.55)
}

// 121318 96–119: cream piers, red bands and horizontal window rows
// seen through the west landing. Street setback and storeys are estimates.
export function westOutlook(box){
 const cream=0xe7d9bb,red=0xad6354,glass=0x798a90
 const front=-99.2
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
