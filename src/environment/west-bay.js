// Local layout fitted to 170957 01:51–02:04, 100416 00:20–40 and
// 162848 01:10–28. Tile pitch and walking speed are estimates.
const tile=.35, wall=-53.35, pier=.52
const west=wall-pier/2, east=-49.28
// Street threshold, B1 landing and stair wall are independent survey anchors.
// Trial run from 162848 01:34–42 and 100416 00:10–17. Keep the stair pier independent.
// 170957 01:59. Fit the longer end of the observed hedge interval
// to retain clearance between the slots, turn and drain. The road stays fixed.
const portal=-69.3, drain=-59.76, mirror=portal+3.58
// 162848 01:35 and 100416 00:14: the mirror plinth meets the post.
const rampPier=mirror+.91+pier/2
const planterEnd=west-8*tile, end=drain
// 170957 01:49.5–51. Grey edge about 1.7 pitches, clear path about six.
const courses=22,tileEnd=43.37+courses*tile,edge=tileEnd+1.7*tile
// 100416 00:17–21: tangent points on the two straight plinths.
export const cornerArc={x:portal+1.62,z:52.70,r:1.29}
export const westBay={courses,tileEnd,postZ:49.1,beamZ:49.25,rampPier,drain,edge,end,tile,wall,pier,west,east,outer:2*west-east,planterEnd,mirror,portal}
export function streetBay(b,block){
 const concrete=0x99978e,cap=0xb3afa5, soil=0x584838
 const span=(a,c,y,z,h,d,color)=>b((a+c)/2,y,z,c-a,h,d,color)
 const next=westBay.outer
 const postZ=x=>x<=next?49.42:westBay.postZ
 // The ramp module supplies the shared end column down to the coping.
 for(const x of [east,west,next]){
  const z=postZ(x)
  b(x,1.85,z,pier,3.7,pier,concrete)
  // The high landing turns through this bay. Stop the transverse beam at its cheek.
  const rear=x===next?45.58:43.64
  b(x,3.15,(rear+48.84)/2,pier,.50,48.84-rear,concrete)
  b(x,3.86,48.23,pier,.46,2.26,concrete)
  for(let i=1;i<6;i++)b(x,.54*i,z,pier+.006,.013,pier+.006,0x77736c)
  block(x,z,pier,pier)
 }
 for(const [a,c] of [[end,next],[next,west],[west,east]]){
  b((a+c)/2,3.31,46.83,1.22,.085,.23,0xe2ddd0)
  for(const z of [48.59,48.75])span(a,c,3.1,z,.085,.085,0x4f5253)
 }
 // The underside over the flight is the sloping stair soffit, not a flat canopy.
 span(end-pier/2,-59.36,3.55,46.50,.30,5.72,concrete)
 span(-59.36,wall,3.55,47.47,.30,3.78,concrete)
 span(wall,east+pier/2,3.55,46.50,.30,5.72,concrete)
 span(end-pier/2,east+pier/2,3.30,westBay.beamZ,.80,.84,0x827f77)
 span(end-pier/2,east+pier/2,3.10,49.675,.024,.016,0x514f49)
 // A single return behind the first column, then the recessed square grille.
 // Step back only after the drain, where the ramp no longer runs below the bay.
 const a=next+1.41,c=west-pier/2
 span(next+pier/2,a,1.55,49.29,3.1,.19,concrete)
 for(const x of [a,c])b(x,1.66,48.77,.17,2.62,1.15,concrete)
 span(a,c,1.67,48.10,2.64,.10,0x332f2d)
 span(a,c,.58,48.29,.34,.2,concrete)
 for(let i=0;i<=17;i++)b(a+i*(c-a)/17,1.86,48.26,.063,2.25,.12,0x635e54)
 for(let i=0;i<=14;i++)span(a,c,.75+i*.159,48.26,.057,.12,0x635e54)
 // 100416 00:22–26. A slotted sill and a second perforated bay
 // above the low planting. The ramp clear width ends at z=49.15.
 const l=end+pier/2,r=next-pier/2
 span(l,r,.32,49.29,.64,.19,concrete)
 span(l,r,1.06,49.29,.41,.19,concrete)
 for(const x of [l+.08,r-.08])b(x,.75,49.29,.16,.22,.19,concrete)
 for(let i=0;i<=24;i++)b(l+(r-l)*i/24,2.09,49.29,.073,1.66,.15,0x777268)
 for(let j=0;j<=10;j++)span(l,r,1.26+.166*j,49.29,.064,.15,0x777268)
 // Raised planter and lower bed terminate at the mirror plinth.
 for(const [l,r,top,front] of [[planterEnd,wall,1.06,edge],[mirror+.91,planterEnd,.28,51.64]]){
  const rear=top<.5?49.49:49.38,depth=front-rear
  if(top>.5){
   span(l,r,.24,front-.16,.48,.27,0x787670)
   const w=(r-l)/4
   for(let i=0;i<4;i++)span(l+i*w+.009,l+(i+1)*w-.009,.25,front-.028,.42,.056,0x898680)
   span(l,r,.756,front-.1,.57,.2,concrete)
  }else span(l,r,top/2,front-.1,top,.2,concrete)
  span(l,r,top,front-.1,.045,.2,cap)
  // Step the soil back at the ramp so it cannot protrude over the lower bed.
  const soilStart=top<.5?drain:l+.16
  span(soilStart,r-.16,top-.11,(rear+front-.2)/2,.16,depth-.2,soil)
  if(top<.5)span(l+.16,drain,top-.11,(50.21+front-.2)/2,.16,front-.2-50.21,soil)
  for(const x of [l+.08,r-.08])b(x,top/2,(front+rear)/2,.16,top,depth,concrete)
  block((l+r)/2,(front+rear)/2,r-l,depth)
  for(let i=0;i<(r-l-.48)/.22;i++){
   const x=l+.26+i*.22
   if(top>.5)for(let j=0;j<5;j++){
    const [m]=b(x,top+.22+.11*Math.sin(i),rear+.54,.048,.56,.055,i%3?0x58713f:0x805743)
    m.elements[4]=.37*Math.cos(j*2.4)
    m.elements[6]=.34*Math.sin(j*2.4)
   }
   for(let j=0;j<4;j++){
    // The sunken ramp bed owns the rear edge beyond its south post.
    if(x<drain&&j<2)continue
    const z=rear+.13+(depth-.5)*j/3
    b(x,top+.07+.045*Math.sin(i*3+j),z,.248,.26,.34,[0x506e39,0x638440,0x465e38][(j+i)%3])
    if(j===1)b(x,top+.24,z,.12,.16,.13,i%4?0x799352:0x9e615a)
   }
  }
 }
}
