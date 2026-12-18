import {renaiCorner,cornerStart,cornerEnd,cornerFree} from '../buildings/renai/renai-corner.js'
import {renaiFloor,basementStone} from '../materials/finishes.js'
import {renaiGallery,renaiObstacle} from '../buildings/renai/renai-gallery.js'
import {studyBay,studyCut,studyFree,passageEnd} from '../buildings/north/north-study.js'
import {Matrix4} from 'three'
import {galleryRail,westGalleryEnd} from '../buildings/north/study-gallery.js'
import {galleryFixtures,galleryRecess} from '../buildings/north/gallery-fixtures.js'
// The route order is observed. Widths, exact junctions and step count are estimates.
// Rectangles are [west,east,north,south]. Positive Z points toward Jiankang Rd.
// 164050 +00:54–01:10. North flight, landing, then a single raised
// sill on the east. The west flight now joins the shared stair.
const foot=32.28, count=8, run=.30, rise=.15
export const upperRise=(count+1)*rise
const upper=11.1+upperRise
const plan=[
 [11.74,14.02,-52,-25.45],
 [11.74,48.17,-27.68,-25.45],
 [46.04,48.17,-27.68,30.04],
 [43.84,46.04,28.10,32.60],
 [39.1,48.17,32.28,34.56]
]
// 100912 +01–09. Offsets along each bay remain estimates.
const northSink=20.8
const holders=[24.4,27.2,33.6,41.67]
export function eastFree(x,z){
 if(x>28.36&&x<33.14&&z> -28.06&&z<=-27.36)return true
 if(studyFree(x,z)||x>westGalleryEnd+.4&&x<12.22&&z> -27.14&&z< -25.9)return true
 if(x<12.22&&x>11.74&&z>=passageEnd&&z<-27.45)return false
 if(z>-26.2&&z<-25.4&&holders.some(a=>Math.abs(x-a)<1.02))return false
 if(Math.abs(x-northSink)<1.32&&z>-26.44&&z<-25.4)return false
 if(z> -26.04&&z< -25.4&&x>28.58&&x<33.02)return false
 if(z< -27.06&&z> -27.68&&x>20&&x<46&&Math.abs(x-16-5.9*Math.round((x-16)/5.9))<.46)return false
 if(renaiObstacle(x,z))return false
 const bend=cornerFree(x,z)
 if(bend!==null)return bend
 if(x>39.42&&x<47.8&&z>32.60&&z<34.18)return true
 if(x>44.18&&x<45.70&&z>28.45&&z<33.36)return true
 if(x>44.18&&x<47.82&&z>28.45&&z<29.59)return true
 return plan.slice(0,3).some(([a,b,c,d])=>x>a+.32&&x<b-.32&&z>c+.32&&z<d-.32)
}
export function eastRise(x,z){
 if(studyFree(x,z)||x>westGalleryEnd+.4&&x<12.22&&z> -27.14&&z< -25.9)return upperRise
 if(x<11.74||z>=foot)return 0
 if(z<=28.1||x>=46.04)return upperRise
 if(x<43.84)return 0
 return rise*Math.min(count,Math.ceil((foot-z)/run))
}

// Open the previously solid masses only in the fourth-floor passage.
// Keep the original volumes above, below and either side of each opening.
export function openings(batches,shapes,extra=[]){
 const cuts=plan.map(([a,b,c,d],i)=>[a,b,11.08,i===4?14.18:15.24,c,d])
 cuts.push([cornerStart,46.04,12.41,15.24,-25.45,cornerEnd],studyCut,[48.16,48.35,12.45,15.24,-25.45,28.1],...extra)
 cuts.push([43.9,46.05,13.17,14.92,-24.9,28.1],[48.16,53.2,11.08,14.18,32.28,34.56],[41.2,43.84,12.28,16.6,28.1,29.88],[46.04,48.17,12.42,15.18,30.04,32.28])
 cuts.push([39.81,45.29,12.45,15.1,-27.95,-27.68],[27.8,33.7,12.23,15.24,-28.58,-27.68])
 subtractBoxes(batches,shapes,cuts)
}

export function subtractBoxes(batches,shapes,cuts){
 const low=Math.min(...cuts.map(c=>c[2])), high=Math.max(...cuts.map(c=>c[3]))
 for(const shape of shapes){
  const group=batches.get(shape)
  if(!group)continue
  const result=[]
  for(const item of group){
   const [matrix,color]=item,m=matrix.elements
   if(m[1]||m[2]||m[4]||m[6]||m[8]||m[9]||m[13]+m[5]/2<=low||m[13]-m[5]/2>=high){result.push(item);continue}
   let parts=[[m[12]-m[0]/2,m[12]+m[0]/2,m[13]-m[5]/2,m[13]+m[5]/2,m[14]-m[10]/2,m[14]+m[10]/2]]
   const original=parts[0]
   for(const cut of cuts){
    const next=[]
    for(const p of parts){
     if([0,2,4].some(i=>p[i]>=cut[i+1]||p[i+1]<=cut[i])){next.push(p);continue}
     const core=p.slice()
     for(const i of [0,2,4]){
      if(core[i]<cut[i]){const q=core.slice();q[i+1]=core[i]=cut[i];next.push(q)}
      if(core[i+1]>cut[i+1]){const q=core.slice();q[i]=core[i+1]=cut[i+1];next.push(q)}
     }
    }
    parts=next
   }
   for(const p of parts){
    if(p===original){result.push(item);continue}
    const [a,b,c,d,e,f]=p
    if(Math.min(b-a,d-c,f-e)>.001)result.push([new Matrix4().makeScale(b-a,d-c,f-e).setPosition((a+b)/2,(c+d)/2,(e+f)/2),color])
   }
  }
  batches.set(shape,result)
 }
}
export function eastDeck(box,scene){
 const tile=0xd8d2c2
 function path(a,b,c,d,y,finish=0x928e85){
  box((a+b)/2,y-.11,(c+d)/2,b-a,.22,d-c,finish)
  box((a+b)/2,y+2.87,(c+d)/2,b-a,.15,d-c,tile)
 }
 path(11.74,14.02,-52,-27.68,upper)
 path(11.74,19.82,-27.68,-25.45,upper)
 box(30.88,upper-.11,-26.565,22.12,.22,2.23,basementStone)
 box(30.88,upper+2.87,-26.565,22.12,.15,2.23,tile)
 path(41.94,48.17,-27.68,-25.45,upper)
 path(46.04,48.17,-25.45,cornerEnd,upper)
 path(46.04,48.17,cornerEnd,28.1,upper,renaiFloor)

 studyBay(box,upper,scene)
 northGallery(box)

 const at=(x,y,z,w,h,d,c,g)=>box(x,upper+y,z,w,h,d,c,g)
 for(const [l,r] of [[21.78,28.9],[32.7,cornerStart]])galleryRail(at,upper,scene,l,r)
 galleryFixtures(at,northSink,holders)
 galleryRecess(at,basementStone)
 renaiCorner(at)
 renaiGallery(box,upper)
 for(let z=-50;z<-34.5;z+=3.45){
  box(12.88,upper+2.41,z,1.18,.06,.2,0xf5f4e7)
  for(const x of [11.76,14])box(x,upper+1.28,z,.055,2.56,.12,0xb1b6bb)
 }
}

function northGallery(box){
 const b=(x,y,z,w,h,d,c)=>box(x,upper+y,z,w,h,d,c)
 const tile=0xe3ddcc,stone=0x99968c,trim=0x454949
 // 08:40–43 and 100912 00:01.5. The outer support behind the
 // sink reaches the canopy, set back from the two taps.
 b(21.51,1.975,-25.59,.264,1.446,.246,0xb3aa99)
 b(21.51,2.627,-26.56,.3,.316,2.222,tile)
 // Transverse beams, tiled piers and a silver rail above the low wall.
 for(let x=21.9;x<46;x+=5.9){
  b(x,2.63,-26.56,.34,.35,2.24,tile)
  b(x,2.52,-27.63,5.9,.58,.16,tile)
  b(x,2.61,-25.5,5.9,.4,.18,tile)
  b(x,1.35,-27.53,.42,2.7,.26,tile)
  b(x,.075,-27.53,.44,.15,.29,trim)
  for(let j=1;j<14;j++)b(x,.193*j,-27.391,.42,.007,.013,stone)
  for(let j=-2;j<=2;j++)b(x+j*.07,1.37,-27.391,.008,2.51,.014,stone)
  for(const d of [-1,1]){
   for(let j=1;j<4;j++)b(x+d*.213,1.37,-27.66+.065*j,.008,2.51,.007,stone)
   for(let j=1;j<14;j++)b(x+d*.213,.193*j,-27.53,.008,.007,.26,stone)
  }
  b(x+2.9,2.76,-26.55,1.25,.08,.18,0xfffae2)
 }
}
