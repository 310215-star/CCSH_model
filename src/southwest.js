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
 // Concrete corner frame, recessed ventilation blocks and parapet.
 for(const y of [3.45,7.15]){
  box(-76,y,45.76,7.2,.45,8.52,stone)
  for(let k=0;k<3;k++)box(-79.5,y+.55+k*.24,45.76,.05,.045,8.52,steel)
  for(let k=0;k<6;k++)box(-79.5,y+.6,42+k*1.5,.06,1.12,.06,steel)
 }
 for(const x of [-79.3,-73])for(const z of [42,49.52])box(x,3.6,z,.56,7.2,.56,stone)
 block(-76,45.76,7.2,8.52)
 // Ground-level screen and mirror are built together after the car lane cut.
 {
  const y=5.47
  box(-76,y,49.48,6.1,3.3,.2,0x393936)
  for(let i=0;i<=23;i++)box(-79+i*.26,y,49.68,.095,3.3,.18,trim)
  for(let i=-6;i<=6;i++)box(-76,y+i*.25,49.7,6.12,.092,.15,trim)
 }
 // Street shutters, narrow side door and grille above.
 block(-80.15,41,1.7,11)
 box(-80,3.55,41,1.8,7.1,11,stone)
 for(const [z,w] of [[37.5,3.35],[41.45,3.35],[44.85,1.95]]){
  box(-81,1.44,z,.22,2.88,w,0xd4d5ce)
  for(let i=0;i<25;i++)box(-81.12,.08+i*.11,z,.03,.018,w,0x929692)
  box(-81.04,3,z,.22,.28,w,trim)
  box(-80.94,4.53,z,.13,2.44,w,0x333538)
  for(let i=.08;i<w;i+=.115)box(-81.04,4.53,z-w/2+i,.055,2.44,.033,trim)
  for(const y of [3.5,4.54,5.62])box(-81.05,y,z,.06,.052,w,trim)
 }
 // Slotted walls and stepped bench back.
 for(const [x,z,w,d,n] of [[-81,54.69,.36,6.62,11],[-75.33,58,11.34,.36,19]]){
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
