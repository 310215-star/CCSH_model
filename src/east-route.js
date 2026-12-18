import {renaiGallery,renaiObstacle} from './renai-gallery.js'
import {studyBay,studyCut,studyFree} from './north-study.js'
import {Matrix4} from 'three'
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
const holders=[24.4,27.2,33.6,44.65]
export function eastFree(x,z){
 if(studyFree(x,z)||x>3.95&&x<12.22&&z> -27.14&&z< -25.9)return true
 if(x<12.19&&x>11.74&&z>-32.38&&z<-27.45)return false
 if(z>-26.2&&z<-25.4&&holders.some(a=>Math.abs(x-a)<1.02))return false
 if(Math.abs(x-northSink)<1.32&&z>-26.44&&z<-25.4)return false
 if(renaiObstacle(x,z))return false
 if(x>39.42&&x<47.8&&z>32.60&&z<34.18)return true
 if(x>44.18&&x<45.70&&z>28.45&&z<33.36)return true
 if(x>44.18&&x<47.82&&z>28.45&&z<29.59)return true
 return plan.slice(0,3).some(([a,b,c,d])=>x>a+.32&&x<b-.32&&z>c+.32&&z<d-.32)
}
export function eastRise(x,z){
 if(studyFree(x,z)||x>3.95&&x<12.22&&z> -27.14&&z< -25.9)return upperRise
 if(x<11.74||z>=foot)return 0
 if(z<=28.1||x>=46.04)return upperRise
 if(x<43.84)return 0
 return rise*Math.min(count,Math.ceil((foot-z)/run))
}

// Open the previously solid masses only in the fourth-floor passage.
// Keep the original volumes above, below and either side of each opening.
export function openings(batches,shapes,extra=[]){
 const cuts=plan.map(([a,b,c,d],i)=>[a,b,11.08,i===4?14.18:15.24,c,d])
 cuts.push(studyCut,[48.16,48.35,12.45,15.24,-25.45,28.1],...extra)
 cuts.push([43.9,46.05,13.17,14.92,-24.9,27.8],[48.16,53.2,11.08,14.18,32.28,34.56],[41.2,43.84,12.28,16.6,28.1,29.88],[46.04,48.17,12.42,15.18,30.04,32.28])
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
export function eastDeck(box){
 const tile=0xd8d2c2,rail=0xb1b6bb
 function path(a,b,c,d,y){
  box((a+b)/2,y-.11,(c+d)/2,b-a,.22,d-c,0x928e85)
  box((a+b)/2,y+2.87,(c+d)/2,b-a,.15,d-c,tile)
 }
 path(11.74,14.02,-52,-27.68,upper)
 path(11.74,48.17,-27.68,-25.45,upper)
 path(46.04,48.17,-25.45,28.1,upper)

 studyBay(box,upper)
 northGallery(box)

 // 100912 frames 42–119. No rail through the basin or the solid bay.
 for(const [left,right] of [[14,19.82],[21.78,28.9],[32.7,46.05]]){
  const length=right-left,n=Math.ceil(length/1.14),x=(left+right)/2
  for(let i=0;i<=n;i++)box(left+i*length/n,upper+.965,-25.5,.044,.45,.044,rail)
  for(const y of [.86,1.18])box(x,upper+y,-25.5,length,.052,.062,rail)
 }
 box(30.025,upper+.37,-25.49,32.05,.74,.17,tile)
 box(30.025,upper+.754,-25.49,32.05,.028,.194,0xe8e0cb)
 box(46.05,upper+.36,-25.2,.16,.72,.55,tile)
 for(const h of [.88,1.19])box(46.05,upper+h,-25.21,.068,.054,.62,rail)
 renaiGallery(box,upper)
 for(let z=-50;z<-34.5;z+=3.45){
  box(12.88,upper+2.41,z,1.18,.06,.2,0xf5f4e7)
  for(const x of [11.76,14])box(x,upper+1.28,z,.055,2.56,.12,0xb1b6bb)
 }
}

function northGallery(box){
 const b=(x,y,z,w,h,d,c)=>box(x,upper+y,z,w,h,d,c)
 const tile=0xe3ddcc,steel=0xafb6b6,stone=0x99968c,trim=0x454949
 // Transverse beams, tiled piers and a silver rail above the low wall.
 for(let x=16;x<46;x+=5.9){
  b(x,2.63,-26.56,.34,.35,2.24,tile)
  b(x,2.52,-27.63,5.9,.58,.16,tile)
  b(x,2.61,-25.5,5.9,.4,.18,tile)
  b(x,1.35,-27.53,.42,2.7,.26,tile)
  b(x,.075,-27.53,.44,.15,.29,trim)
  for(let j=1;j<22;j++)b(x,.12*j,-27.391,.42,.007,.013,stone)
  b(x+2.9,2.76,-26.55,1.25,.08,.18,0xfffae2)
 }
 for(let j=1;j<10;j++)b(30.025,.077*j,-25.582,32.05,.009,.012,stone)
 for(let j=0;j<90;j++)b(14+.355*j,.37,-25.582,.009,.74,.012,stone)
 // Solid parapet bay with rounded internal corners between the racks.
 for(const h of [.90,2.39])b(30.8,h,-25.52,3.8,.29,.23,tile)
 for(const s of [-1,1]){
  b(30.8+s*1.67,1.65,-25.52,.46,1.24,.23,tile)
  for(let j=0;j<16;j++){
   const r=.32,dx=r*(j+.5)/16,t=r-Math.sqrt(r*r-dx*dx)
   for(const edge of [-1,1])b(30.8+s*(1.44-r+dx),1.645+edge*(.6-t/2),-25.52,r/16,t,.23,tile)
  }
 }
 const x=northSink
 b(x,.78,-25.86,1.96,.12,.64,stone)
 b(x,.85,-25.86,1.73,.035,.48,trim)
 b(x,1.03,-25.56,1.96,.53,.13,stone)
 for(const s of [-1,1]){
  b(x+s*.94,.65,-25.85,.11,1.3,.66,stone)
  b(x+s*.43,1.12,-25.75,.047,.05,.26,steel)
  b(x+s*.43,1.08,-25.88,.05,.11,.045,steel)
 }
 // The hanging baskets project into the corridor. Leave a clear centre lane.
 for(const x of holders){
  for(const y of [.37,.54,.72])b(x,y,-25.9,1.39,.024,.026,steel)
  for(const dz of [0,.14,.28])b(x,.37,-25.9+dz,1.39,.022,.026,steel)
  for(const offset of [-.68,0,.68]){
   b(x+offset,.55,-25.9,.028,.38,.027,steel)
   for(const h of [.37,.72])b(x+offset,h,-25.74,.025,.028,.34,steel)
  }
  if(x===33.6)for(let i=-2;i<=2;i++){
   b(x+i*.26,.54,-25.74,.235,.3,.23,0x964c32)
   b(x+i*.26,.73,-25.74,.24,.16,.21,0x506534)
  }
 }
 // Paired glazed leaves straight ahead before turning south.
 b(48,1.27,-26.55,.12,2.54,2.12,0x374c52)
 for(const z of [-27.54,-26.58,-26.49,-25.54])b(47.91,1.25,z,.07,2.5,.064,steel)
 for(const y of [.1,1.01,2.46])b(47.91,y,-26.54,.07,.08,2.05,steel)
 for(const z of [-26.69,-26.39])b(47.85,1.13,z,.06,.34,.035,trim)

}
