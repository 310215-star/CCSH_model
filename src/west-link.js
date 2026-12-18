// 162848 01:11.65 looks directly past the east edge of Yanxiang at
// the bend. The offset is a fit to the tree/Siwei sightline, not a survey.
export const linkX=-46.1,half=2.46
export const linkCut=[linkX-half,linkX+half,.004,3.19,30,53.39]
export const recessCut=[linkX-half-1.57,linkX-half+.04,.004,3.19,41.26,46.31]
export function linkHeight(x,z){
 const inBay=z>=41.26&&z<=46.31&&x>=linkX-half-1.57&&x<linkX-half
 if((!inBay&&Math.abs(x-linkX)>half)||z<31.46||z>53.39)return null
 if(z>49.4)return .07+.32*(53.39-z)/3.99
 return .39*Math.min(1,(z-31.46)/13.34)
}
export function linkFree(x,z){
 if(z>=41.26&&z<=46.31&&x>=linkX-half-1.57&&x<linkX-half+.48)
  return z>41.64&&z<45.39&&x>linkX-half-1.19
 if(z<30||z>50.05||Math.abs(x-linkX)>half+.14)return null
 return Math.abs(x-linkX)<half-.48
}
// Only replace the ground-level screen. The upper white passage stays.
export const arcadeCut=[-49.29,-47.08,-1.08,2.69,11.15,30.02]
export function westLink(b,grade){
 const stone=0x9c9990,trim=0xbdbab0,metal=0xb1b6bb
 // 01:11.65, left of the tree. Shutters sit behind the padded pier.
 const z0=11.2,bay=3.92
 for(let j=0;j<5;j++){
  const z=z0+bay*j,mid=z+bay/2
  const base=grade(-48.32,z)
  b(-48.32,(base+2.79)/2,z,.31,2.79-base,.34,stone)
  if(j>=3)b(-48.32,base+.97,z,.43,1.94,.45,0x26583d)
  b(-48.82,2.67,z,1.49,.32,.37,trim)
  b(-49.2,1.03,mid,.15,3.31,bay-.15,0x79796d)
  for(let k=0;k<25;k++)b(-49.11,-.4+k*.117,mid,.046,.039,bay-.24,0xabaa95)
  b(-48.9,-.46,mid,.81,.63,bay-.16,trim)
  b(-48.78,2.63,mid,1.12,.19,bay,trim)
 }
 b(-48.13,2.8,21,.22,.22,19.6,0x645a51)
 const step=(53.39-31.46)/110
 for(let j=0;j<110;j++){
  const z=31.46+(j+.5)*step,h=linkHeight(linkX,z)
  b(linkX,h-.034,z,2*half,.068,step+.0002,z<33?0xb97e69:trim)
 }
 for(const sign of [-1,1]){
  const x=linkX+sign*(half-.082)
  if(sign>0)b(x,1.65,38.5,.164,3.24,15.6,stone)
  else{
   b(x,1.65,35.98,.164,3.24,10.56,stone)
   b(x-1.57,1.65,43.78,.164,3.24,5.04,stone)
   b(x-.77,1.65,41.26,1.57,3.24,.16,stone)
   b(x-.77,3.31,43.78,1.57,.24,5.04,trim)
   for(let i=0;i<26;i++){
    const mid=41.26+(i+.5)*5.05/26
    b(x-.77,linkHeight(x-.77,mid)-.17,mid,1.57,.34,5.05/26+.0002,trim)
   }
   b(x-.89,.57,46.11,1.28,1.13,.42,stone)
   for(const dx of [-1.28,-.85,-.46]){
    b(x+dx,1.27,46.11,.29,.27,.29,0x98543f)
    for(let j=0;j<7;j++)b(x+dx+.09*Math.sin(j*2.4),1.49+(j%3)*.06,46.11+.09*Math.cos(j*2.4),.115,.16,.104,j%2?0x496237:0x739c42)
   }
  }
  if(sign>0){
   b(x,.59,47.97,.164,1.15,3.92,stone)
   b(x,1.19,47.97,.22,.065,3.92,trim)
  }
  for(const z of [31,35.98,40.96,46.03])b(x,1.74,z,.39,3.48,.55,stone)
 }
 for(const z of [31,35.98,40.96,46.03]){
  b(linkX,3.11,z,4.92,.4,.55,stone)
  if(z<45)for(const side of [-1,1])b(linkX+side*.94,3.15,z+2.48,1.27,.076,.21,0xfff7de)
 }
 // 170957 01:14–26: high awning windows and a glazed door beside the rail.
 const east=linkX+half-.18
 for(const z of [38.25,41.41,44.13]){
  b(east,2.52,z,.085,.75,1.06,trim)
  b(east-.05,2.52,z,.052,.61,.9,0x34464a)
  b(east-.086,2.56,z,.045,.038,.9,metal)
 }
 for(const z of [34.58,35.42]){
  b(east,1.42,z,.078,2.62,.82,0x445463)
  for(const dz of [-.4,.4])b(east-.056,1.42,z+dz,.078,2.69,.058,metal)
  for(const y of [.25,1.03,2.21,2.7])b(east-.056,y,z,.058,.058,.86,metal)
 }
 b(linkX,3.31,38.6,4.92,.24,15.4,0xbab6af)
 // The cable tray is below the lintel and must survive the passage cut.
 for(const z of [45.62,46.17]){
  b(linkX,2.69,z,4.77,.065,.05,0x565655)
  for(const dx of [-2.29,0,2.29])b(linkX+dx,2.9,z,.043,.39,.04,stone)
 }
 for(let j=-10;j<=10;j++)b(linkX+j*.235,2.74,45.895,.035,.056,.64,0x757371)
 for(let j=0;j<4;j++)b(linkX,2.81,45.72+j*.11,4.76,.072,.074,0x454349)
 // 170957 01:30–32. Sliding entrance and stacked mats by the start.
 for(const z of [25.3,26.68]){
  b(-48.03,.25,z,.09,2.55,1.33,0x344c50)
  for(const d of [-.66,.66])b(-47.96,.25,z+d,.055,2.57,.055,0xc6c3bc)
  for(const h of [.04,.12,1.51])b(-47.96,h,z,.05,.053,1.34,0x7eaa9d)
 }
 for(const z of [18.9,20.56,22.25])for(let i=0;i<9;i++)
  b(-47.81,-.91+i*.091,z,.65,.085,1.48,0x317760+i%2*0x081009)
 // Fire cabinet and riser on the left, horizontal joints on both walls.
 const left=linkX-half
 b(left+.25,1.57,34.92,.114,3.14,.114,0x95362b)
 b(left+.28,1.19,34.27,.25,1.41,.87,0xd6d2c4)
 for(const z of [34.05,34.43])b(left+.42,1.72,z,.04,.12,.13,0xab2e24)
 for(const side of [-1,1])for(let i=1;i<=4;i++)
  b(linkX+side*(half-.164),i*.64,side<0?35.98:38.5,.016,.014,side<0?10.56:15.52,0x766f68)
 // Right-hand rail follows the ramp, then levels at the column.
 for(let j=0;j<103;j++){
  const z=31.95+j*.175,h=linkHeight(linkX,z)+.87
  b(linkX+half-.4,h,z,.058,.058,.18,0x777363)
  if(j%5===0)b(linkX+half-.27,h-.044,z,.28,.05,.05,0x777363)
 }
 for(const z of [39.66]){
  b(left+.206,2.18,z,.072,.74,1.59,0x637480)
  for(const y of [1.79,2.57])b(left+.273,y,z,.143,.058,1.7,trim)
 }
 for(const z of [37.8,35.8]){
  b(linkX-half+.21,1.54,z,.06,2.47,1.52,0x615d55)
  b(linkX-half+.26,2.14,z,.045,.71,1.32,0x637480)
 }
 b(linkX-half+.32,.67,36.92,.22,.65,.22,0xb43726)
 b(linkX-half+.32,1.04,36.92,.13,.1,.11,0x4f5253)
}

// 170957 01:36. The return at the far end isn't filmed. Keep the rail
// closed there until the next landing is verified.
const start=-44.4,end=-29.4,north=28.64,south=30.34
export const trackRampY=x=>-1.035+(x-start)/(end-start)*1.12
export function trackRampMove(x,z,u,v){
 const inside=(a,b)=>a>=start&&a<end&&b>=north&&b<=south
 if(!inside(x,z)&&!inside(u,v))return null
 if(u<start)return v>north+.25&&v<south-.25
 if(u>end-.24||v<north+.25||v>south-.25)return false
 return inside(x,z)||x<start
}
export function trackRampHeight(x,z){
 if(x>=start&&x<=end&&z>=north&&z<=south)return trackRampY(x)
 // Transition from the tunnel apron to the track and ramp mouth.
 if(x>=-47.5&&x<start&&z>=north&&z<=31.46){
  const t=(x+47.5)/(start+47.5),v=(z-north)/(31.46-north)
  return -1.055+1.055*((1-t)*v+t*Math.max(0,(z-south)/(31.46-south)))
 }
}
export function trackRamp(b){
 const rail=0xb1b6bb
 const sloped=(z,w,h,t,color)=>{
  const [m]=b((start+end)/2,trackRampY((start+end)/2)+h,z,end-start,t,w,color)
  m.elements[1]=1.12
 }
 sloped(29.49,1.7,-.09,.18,0x9c9990)
 for(const z of [north+.05,south-.05]){
  for(const h of [.68,.96])sloped(z,.046,h,.048,rail)
  for(let i=0;i<=14;i++){
   const x=start+i*(end-start)/14
   b(x,trackRampY(x)+.49,z,.05,.98,.05,rail)
  }
 }
 for(const h of [.68,.96])b(end,h+.085,29.49,.05,.05,1.65,rail)
 // Recessed panels below the tiled platform, visible at the ramp mouth.
 b(-36.9,-.56,30.44,15,1.31,.18,0x9c9990)
 for(let i=0;i<12;i++){
  const x=start+.63+i*1.25
  b(x,-.52,30.33,1.22,1.17,.04,0x777363)
  for(let j=0;j<15;j++)b(x,-1.04+j*.073,30.302,1.16,.052,.019,0xb1b6bb)
  b(x-.61,-.52,30.31,.044,1.17,.046,0x464449)
 }
 for(let i=0;i<9;i++)b(start+.6+i*1.65,trackRampY(start+.6+i*1.65)+.002,29.49,.012,.006,1.58,0x696355)
 b(-36.9,-.04,30.96,15,.18,1.24,0xd4cbb9)
 sloped(28.69,.08,-.64,1.25,0x85837d)
}
