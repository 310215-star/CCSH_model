import {BoxGeometry} from 'three'

// 100912 frames 0–41. The threshold's plan position is provisional.
// Face south. The study bay is on the right, before the diamond shelving.
export const studyCut=[6.8,11.75,12.4,15.24,-34.3,-27.68]
export const threshold=-34.14
export function studyFree(x,z){
 // Opening between threshold and the near shelf jamb.
 if(z>-33.9&&z<-32.38&&x>7.18&&x<12.22)return true
 return x>7.18&&x<10.44&&z>=-32.38&&z<-30.21
}
export function studyBay(box,y){
 const b=(x,h,z,w,t,d,c,g)=>box(x,h+y,z,w,t,d,c,g)
 const wood=0x815c3e,white=0xeae5d8,tile=0xd1caaf,steel=0xa5aaa8,dark=0x393c3e
 b(9.27,-.11,-30.99,4.94,.22,6.62,0xbdb7a4)
 b(9.27,2.87,-30.99,4.94,.15,6.62,white)
 b(12.88,.015,threshold,2.28,.03,.14,steel)
 b(12.88,2.55,threshold,2.28,.44,.18,white)
 b(12.88,.004,-30.875,2.28,.008,6.39,0xbdb7a4)
 for(const x of [11.79,13.96])b(x,1.24,threshold,.1,2.48,.16,dark)
 // Seal the mismatch between the roof cut and the gallery soffit.
 b(14.01,2.46,-31.01,.12,.72,6.72,white)
 b(11.76,2.46,-35.47,.14,.72,2.65,white)
 b(14.01,2.46,-35.47,.14,.72,2.65,white)
 b(12.88,2.53,-27.69,2.3,.54,.18,tile)
 b(13.97,1.36,-27.82,.16,2.72,.26,tile)
 b(12.88,.012,threshold-.58,2.28,.024,1.01,0x535354)
 b(12.88,.032,threshold,2.26,.035,.115,steel)
 // Window facing the court, with a sill, transoms, and a low table.
 b(9.21,.36,-27.77,4.82,.72,.16,tile)
 b(9.21,.74,-27.8,4.82,.05,.27,white)
 for(let j=0;j<=6;j++)b(6.83+j*.79,1.73,-27.77,.055,2.08,.1,steel)
 for(const h of [1.92,2.66])b(9.21,h,-27.77,4.82,.055,.1,steel)
 b(8.95,.76,-28.55,3.36,.075,.76,wood)
 for(const x of [7.46,10.44])b(x,.36,-28.55,.065,.72,.59,dark)
 for(const x of [7.88,8.95,10.02]){
  b(x,.45,-29.28,.47,.06,.43,0xcda34b)
  b(x,.72,-29.49,.47,.45,.055,0xcda34b)
  for(const s of [-1,1])for(const t of [-1,1])b(x+s*.18,.22,-29.28+t*.17,.032,.44,.032,dark)
 }
 b(9.15,2.74,-31.15,1.36,.08,.21,0xfff7dc)
 b(11.03,.24,-31.04,.86,.48,1.94,wood)
 b(11.03,.49,-31.04,.9,.04,1.97,white)
 // Open diagonal cells. Rotate unit geometries before scaling so their ends
 // land on the frame and stay out of the walk lane.
 const z0=-32.05,len=4.32,p=len/5
 for(const z of [z0,z0+len])b(11.65,1.36,z,.57,2.72,.11,tile)
 for(const h of [.055,2.65])b(11.65,h,z0+len/2,.54,.11,len,wood)
 for(const sign of [-1,1]){
  const g=new BoxGeometry(1,.046,Math.SQRT2).rotateX(sign*Math.PI/4)
  for(let j=0;j<5;j++)for(let i=0;i<3;i++){
   if((i+j)%2!==(sign>0?0:1))continue
   const h=.06+(i+.5)*p,z=z0+(j+.5)*p
   b(11.64,h,z,.51,p+.03,p+.03,wood,g)
   b(11.91,h,z,.032,p+.03,p+.03,white,g)
  }
 }
 // The fourth-floor gallery continues west past the jamb.
 b(11.94,2.54,-26.56,.48,.51,2.22,tile)
 b(12.88,.007,-27.63,2.26,.014,.09,0xaca697)
 // The old parapet began east of the opening and left a gap in front.
 b(12.71,.375,-25.51,2.8,.75,.18,tile)
 for(let i=1;i<9;i++)b(12.71,i*.077,-25.606,2.8,.008,.014,0x68665b)
 for(let i=0;i<8;i++)b(11.38+i*.36,.35,-25.606,.009,.7,.014,0x68665b)
 for(const x of [11.4,12.78,14.03])b(x,.95,-25.51,.042,.5,.045,steel)
 for(const h of [.85,1.19])b(12.66,h,-25.49,2.7,.052,.071,steel)
}
