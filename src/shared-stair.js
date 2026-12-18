// 123342 01:01–01:53. The levels and left turns are confirmed. Counts
// on 2F/3F are visual estimates, 4F retains the prior 8 + sill survey.
import {officeCut,officeLanding} from './east-office.js'
import {TorusGeometry} from 'three'
import {floorY} from './stairway.js'
const rises=[.42,.68,1.19,1.35], counts=[0,4,7,8]
import {lowerRenai,northLimit} from './lower-renai.js'
import {outsideLink,linkOpening} from './east-link.js'
export const outside=outsideLink(floorY(1),floorY(1)+rises[1])
const limit=k=>k===3?28.1:k===0?21:northLimit
const surfaces=[],pieces=[],soffits=[]
const stone=0x9c9990,tile=0xd8d2c2,iron=0xb1b6bb,ink=0x585b61,glass=0x445463
const inside=(x,z,a,b,c,d)=>x>=a&&x<=b&&z>=c&&z<=d
function flat(k,a,b,c,d,y,color=stone){
 surfaces.push({k,a,b,c,d,y})
 pieces.push([(a+b)/2,y-.1,(c+d)/2,b-a,.2,d-c,color])
}
function flight(k,x,z,dx,dz,w,start,end,n){
 soffits.push({x,z,dx,dz,w,start,end})
 const sx=dx/n,sz=dz/n,wx=dx?Math.abs(sx):w,wz=dz?Math.abs(sz):w
 for(let i=0;i<n;i++){
  const u=x+sx*(i+.5),v=z+sz*(i+.5),h=start+(end-start)*(i+1)/n
  flat(k,u-wx/2,u+wx/2,v-wz/2,v+wz/2,h,0xbeb5ab)
  pieces.push([u-sx*.39,h+.002,v-sz*.39,dx?.028:w-.06,.005,dz?.028:w-.06,0xcac6bb])
 }
}
for(let k=0;k<=4;k++){
 const y=floorY(k)
 if(k)flat(k,39,48.2,32.28,34.56,y,ink)
 if(k===4)break
 const high=y+rises[k],h=high-(k===3?.15:0)
 if(k){
  const start=29.88+counts[k]*.30
  if(start<32.28)flat(k,43.84,46.04,start,32.28,y,ink)
  flight(k,44.94,start,0,29.88-start,2.2,y,h,counts[k])
  if(k===2)flat(k,48.2,51.6,32.28,34.56,y,ink)
 }
 flat(k,43.84,46.04,28.1,29.88,h)
 flat(k,46.04,48.17,limit(k),30.04,high,k===1||k===2?0xbeb5ab:stone)
 const next=floorY(k+1),n=Math.round((next-h)/.166),split=Math.round(n*.55)
 const mid=h+(next-h)*split/n
 flight(k,43.84,28.99,-2.74,0,1.78,h,mid,split)
 flat(k,39.3,41.1,28.1,29.88,mid)
 flight(k,40.2,29.88,0,2.4,1.8,mid,next,n-split)
}
export function sharedY(k,x,z){
 if(k===1&&outside.y(x,z)!==undefined)return outside.y(x,z)
 if(x<39||x>51.6||z<northLimit||z>34.56)return
 return surfaces.find(s=>s.k===k&&inside(x,z,s.a-1e-7,s.b+1e-7,s.c-1e-7,s.d+1e-7))?.y
}
export function sharedMove(k,x,z,u,v){
 if(k===1){const cross=outside.move(x,z,u,v);if(cross!==null)return cross}
 if(k<0||Math.max(x,u)<38.9||Math.min(z,v)>34.7)return null
 const a=sharedY(k,x,z)
 let j=k
 if(u>39.3&&u<41.1){
  if(z<32.28&&v>=32.28&&k<4)j++
  if(z>=32.28&&v<32.28&&k>0)j--
 }
 const b=sharedY(j,u,v)
 if(b===undefined){
  if(a!==undefined&&!(k>0&&k<4&&u<39&&v>32.65&&v<34.17)&&!(k===3&&v<28.1&&u>46.36&&u<47.82))return false
  if(inside(u,v,39,48.16,28.1,34.56)||k!==3&&inside(u,v,46.04,48.17,21,28.1))return false
  return null
 }
 if(a===undefined&&!(k>0&&k<4&&x<39&&v>32.65&&v<34.17)&&!(k===3&&z<28.1&&u>46.36&&u<47.82))return false
 if(a!==undefined&&Math.abs(a-b)>.205)return false
 if(k===1&&(u>47.23&&v>27.94&&v<30.06||v>29.44&&v<30.06&&u>46.06))return false
 if(v<28.42&&u<46.35||u<39.6&&v<32.62||u>47.8&&v<31||v<28.42&&(u<46.38||k!==3&&v<limit(k)+.35))return false
 if(k===4&&u<39.34)return false
 if(v>34.21||v<32.65&&v>=32.28&&(u<39.64||u>40.81&&u<44.16||u>45.73))return false
 if(v>=29.58&&v<32.28&&(u>40.8&&u<44.15||u>45.73&&u<46.36))return false
 if(u>41.08&&u<43.12&&v>32&&v<33.05||u>44.15&&u<45.6&&v>33.95)return false
 if(k===2&&u>51.22||k!==2&&u>47.84)return false
 return j
}
export const sharedCuts=[officeCut,linkOpening,[45.95,48.18,4.17,11.64,northLimit,21],[39,48.2,.21,17.7,28.1,34.56],[46.04,48.17,.21,12.42,21,28.1],[48.2,53.2,7.18,10.45,32.28,34.56]]
export function sharedStair(b){
 for(const args of pieces)b(...args)
 // Tie the individual treads together with a continuous sloping slab.
 for(const {x,z,dx,dz,w,start,end} of soffits){
  const [matrix]=b(x+dx/2,(start+end)/2-.13,z+dz/2,Math.abs(dx)||w-.02,.2,Math.abs(dz)||w-.02,stone)
  matrix.elements[dx?1:9]=(end-start)*Math.sign(dx||dz)
 }
 // The parapet and handrail share the same slope as the tread run.
 function rail(x,z,u,v,h,end){
  const dx=u-x,dz=v-z,span=Math.hypot(dx,dz)
  function run(offset,t,w,color){
   const [matrix]=b((x+u)/2,(h+end)/2+offset,(z+v)/2,dx?span:w,t,dz?span:w,color)
   matrix.elements[dx?1:9]=(end-h)*Math.sign(dx||dz)
  }
  run(.14,.53,.15,stone)
  for(const dy of [.56,.74,.92])run(dy,.028,.032,0x525051)
  run(1.055,.046,.05,iron)
  const n=Math.ceil(span/1.18)
  for(let i=0;i<=n;i++){
   const t=i/n,base=.4
   b(x+dx*t,h+(end-h)*t+(base+1.05)/2,z+dz*t,.04,1.05-base,.04,0x525051)
  }
 }
 // 123342 01:26.6–30.2. The inside handrail returns around the
 // end of the wall. Its upper run is supported by wall brackets only.
 const turn=new TorusGeometry(.115,.023,8,16,Math.PI).rotateZ(Math.PI/2).rotateY(-Math.PI/2)
 const foot=turn.clone().rotateY(Math.PI)
 function hand(x,z,u,v,h,end,side){
  const dx=u-x,dz=v-z
  const [m]=b((x+u)/2,(h+end)/2+.88,(z+v)/2,Math.abs(dx)||.046,.046,Math.abs(dz)||.046,iron)
  m.elements[dx?1:9]=(end-h)*Math.sign(dx||dz)
  for(const t of [.12,.55,.91]){
   const a=x+dx*t,c=z+dz*t,y=h+(end-h)*t+.81
   b(a,y+.03,c,.028,.091,.028,iron)
   b(a+(dz?side*.068:0),y,c+(dx?side*.068:0),dz?.15:.032,.03,dx?.15:.032,iron)
  }
 }
 for(let k=0;k<4;k++){
  const y=floorY(k),r=y+rises[k],h=r-(k===3?.15:0),next=floorY(k+1)
  const n=Math.round((next-h)/.166),mid=h+(next-h)*Math.round(n*.55)/n
  rail(43.84,28.19,41.1,28.19,h,mid)
  rail(41.1,28.19,39.39,28.19,mid,mid)
  rail(39.39,28.19,39.39,29.88,mid,mid)
  rail(39.39,29.88,39.39,32.28,mid,next)
  b(41.2,y+1.85,31.1,.2,3.7,2.38,stone)
  hand(40.98,29.88,40.98,32.28,mid,next,1)
  b(40.98,mid+.765,29.88,1,1,1,iron,turn)
  b(40.98,mid+.65,30.04,.046,.046,.32,iron)
  b(41.04,mid+.65,30.2,.14,.046,.046,iron)
  // The inner parapet above the first flight opens up near the turn.
  const join=h+(mid-h)*.41
  rail(41.1,29.8,42.7166,29.8,mid,join)
  hand(42.7166,29.8,43.84,29.8,join,h,1)
  rail(43.84,28.19,46.05,28.19,h,h)
  // Ribbed threshold between the landing and Renai corridor.
  for(let i=0;i<6;i++)b(46.06+i*.036,r+.006,28.99,.017,.012,1.74,ink)
  if(k===3)b(46.047,h+.075,28.99,.022,.15,1.78,stone)
  // Inside corner at the intermediate landing.
  b(41.055,mid+.14,29.835,.18,.53,.18,stone)
  b(41.055,mid+.73,29.835,.05,.68,.05,iron)
  b(43.268,y+1.85,30.01,1.104,3.7,.19,stone)
  const [infill]=b(41.9083,(mid+join)/2-.18,30.01,1.6166,.36,.19,stone)
  infill.elements[1]=join-mid
  b(43.76,y+2.1,31.14,.16,4.2,2.28,stone)
  if(k===2){
   b(46.11,y+1.01,31.14,.14,2.02,2.28,0xe2dfd6)
   b(46.11,y+2.05,31.14,.196,.06,2.3,iron)
  }else b(46.11,y+2.1,31.14,.14,4.2,2.28,0xe2dfd6)
  b(47.16,y+1.71,32.18,2.13,3.42,.18,tile)
  if(k){
   const bottom=29.88+counts[k]*.30
   hand(43.96,29.88,43.96,bottom,h,y,-1)
   b(43.96,y+.765,bottom,1,1,1,iron,foot)
   b(43.96,y+.65,bottom-.09,.046,.046,.18,iron)
   b(43.9,y+.65,bottom-.18,.14,.046,.046,iron)
   b(43.84,y+1.47,32.13,.32,2.94,.3,stone)
  }
  if(k===3){
   b(47.12,r+1.36,29.97,2.12,2.72,.12,tile)
   b(48.1,r+1.36,29.03,.14,2.72,1.92,tile)
   b(47.11,r+2.8,29.06,2.12,.16,1.94,tile)
  }else if(k){
   lowerRenai(b,k,r)
  }else{
   b(47.1,r+2.94,25.53,2.14,.13,9.06,tile)
   b(47.1,r+1.45,21,2.14,2.9,.1,tile)
   rail(46.14,21,46.14,28.1,r,r)
   for(let i=0;i<3;i++){
    const z=22.52+i*3.01
    b(48.1,r+1.42,z,.13,2.84,2.99,tile)
    b(48,r+1.59,z,.07,1.4,2.45,glass)
    for(const d of [-1.21,0,1.21])b(47.95,r+1.59,z+d,.07,1.44,.044,iron)
    b(46.2,r+1.45,z-1.44,.3,2.9,.24,tile)
   }
  }

 }
 for(let k=1;k<=4;k++){
  const y=floorY(k)
  if(k===2)officeLanding(b,y)
  else b(43.6,y+1.6,34.63,9.2,3.2,.15,stone)
  b(43.6,y+3.07,33.42,9.2,.13,2.28,tile)
  for(let i=0;i<30;i++)b(39.1+i*.31,y+.003,33.42,.009,.006,2.27,0x66676a)
  for(let i=0;i<7;i++)b(43.6,y+.003,32.47+i*.31,9.2,.006,.008,0x66676a)
  b(40.9,y+1.61,34.49,3.58,1.46,.09,glass)
  for(let j=0;j<5;j++)b(39.13+j*.89,y+1.61,34.43,.046,1.5,.05,iron)
  b(40.9,y+.86,34.43,3.6,.08,.26,tile)
  // 01:29–32. Facing south, the extinguisher is left of centre on 3F.
  const fireX=k===2?40.85:39.45
  b(fireX,y+.37,34.37,.18,.65,.18,0xb42b28)
  b(fireX,y+.39,34.275,.12,.19,.014,0xeee8df)
  b(fireX,y+.73,34.37,.19,.065,.06,ink)
  b(fireX,y+.69,34.37,.058,.12,.058,iron)
  b(fireX+.11,y+.48,34.37,.032,.44,.032,ink)
  if(k!==2){
   b(45.26,y+1.53,34.42,.1,3.06,.1,0xa22e23)
   b(44.75,y+1.19,34.46,.75,1.07,.16,tile)
   for(const x of [44.55,44.98])b(x,y+1.53,34.36,.08,.08,.04,0xaa3030)
  }
  b(42.1,y+.85,32.32,.72,1.7,.52,iron)
  b(42.1,y+1.12,32.6,.57,.7,.05,ink)
  b(42.1,y+.85,32.68,.52,.05,.22,iron)
  // Openings stop at the respective terminal platforms.
  if(k===4){
   b(44.65,y+1.55,32.24,7.1,3.1,.15,tile)
   b(39,y+1.55,33.42,.12,3.1,2.28,tile)
  }
  if(k===1||k===2){
   for(const dx of [-1,0,1])b(40.82+dx,y+1.48,34.41,.59,.67,.025,dx===1?0xd3c8ae:0xcfcfcb)
   for(let i=0;i<6;i++)b(40.82,y+1.71-i*.072,34.39,.42,.015,.02,glass)
  }
  b(47.83,y+2.65,33.42,.96,.06,.18,0xf8eed3)
  if(k!==2)b(48.18,y+1.5,33.42,.12,3,2.28,tile)
 }
 for(const z of [32.31,34.53])b(50.7,8.92,z,5.02,3.04,.09,tile)
 b(50.7,10.43,33.42,5.02,.12,2.28,stone)
 b(50.67,7.33,33.42,5,.14,2.28,ink)
 b(50,8.91,32.39,3.35,1.4,.08,0x335245)
 // 02:01–02:02. Textured interior glass, not an exterior reflection.
 b(50,8.96,34.44,3.35,1.56,.08,0xb2b696)
 for(const h of [8.16,9.74])b(50,h,34.375,3.42,.054,.095,iron)
 for(const h of [8.16,9.64])b(50,h,32.45,3.43,.045,.062,iron)
 for(const x of [48.31,51.69])b(x,8.91,32.45,.053,1.5,.062,iron)
 for(let j=0;j<4;j++)b(48.4+j*1.04,8.96,34.37,.044,1.6,.08,iron)
 for(let i=0;i<6;i++){
  b(51.75+i*.26,7.47+i*.16,33.42,.26,.16,2.11,0x656264)
  b(51.64+i*.26,7.555+i*.16,33.42,.04,.01,2.09,0xc0bdb8)
 }
 b(53.11,9.35,33.42,.05,1.28,2.04,glass)
 b(53.17,8.9,33.42,.09,3,2.24,stone)
}
