// 100912 #344–399. Westbound along Zhongxiao East. The order of the
// openings is observed, 5 m bay spacing is an estimate.
import {CylinderGeometry} from 'three'
const piers=[17,22,27,32,37],troughs=[35.44,23.56]
const stone=0x9c9990,metal=0xb1b6bb,paint=0x65578b,black=0x38373a
const pipe=new CylinderGeometry(.5,.5,1,12),spout=pipe.clone().rotateX(Math.PI/2)
export const washCut=[16.8,39,11.101,13.93,31.8,35.08]
export function washFree(x,z){
 if(x<16.8||x>=39)return null
 const sink=troughs.some(p=>Math.abs(x-p)<1.59)||x>18.35&&x<22||x>37.18&&x<38.26||x>24.78&&x<25.68
 const outer=sink?33.09:piers.some(p=>Math.abs(x-p)<.58)?32.82:32.49
 const inner=(x>34.28&&x<36.56||x>16.8&&x<19.1||x>24.57&&x<27.86)?33.89:34.26
 return z>outer&&z<inner
}
export function eastWash(box){
 const b=(x,y,z,w,h,d,c,g)=>box(x,11.1+y,z,w,h,d,c,g)
 // One slab per dark field. No stacked joint grid over the band.
 let left=16.8
 for(const x of [...piers,39.2]){
  if(x-.2>left)b((left+x-.2)/2,.017,33.49,x-.2-left,.034,3.14,0x65666a)
  if(x<39)b(x,.017,33.49,.4,.034,3.14,stone)
  left=x+.2
 }
 for(const x of piers){
  b(x,1.43,32.19,.54,2.8,.57,stone)
  for(const h of [.53,1.08,1.63,2.18,2.73])b(x,h,32.478,.54,.009,.009,0x625e58)
 }
 function guard(l,r){
  const x=(l+r)/2,w=r-l,n=Math.ceil(w/1.2)
  b(x,.299,32.035,w,.53,.19,stone)
  b(x,.579,32.035,w,.03,.22,0xbdbab0)
  for(const h of [.72,.88,1.04,1.23])b(x,h,32.035,w,h===1.23?.058:.027,.044,paint)
  for(let i=0;i<=n;i++){
   b(l+w*i/n,.91,32.035,.043,.66,.048,paint)
   if(i<n)b(l+w*(i+.5)/n,1.134,32.035,.028,.18,.027,paint)
  }
 }
 guard(17.27,19.16);guard(21.36,21.73);guard(24.85,26.73)
 guard(27.27,31.73);guard(32.27,34.15)
 b(37.345,.65,32.036,.15,1.24,.19,stone)
 // Deep basins interrupted by drain openings and three taps per bay.
 function tap(x,h){
  b(x,h,32.265,.052,.052,.25,metal,spout)
  b(x,h-.04,32.38,.049,.105,.049,metal,pipe)
  b(x,h+.05,32.22,.028,.09,.028,metal,pipe)
  b(x,h+.102,32.22,.132,.026,.03,metal)
 }
 for(const x of troughs){
  b(x,.681,32.075,2.58,1.3,.155,stone)
  b(x,.649,32.442,2.58,.104,.593,stone)
  b(x,.706,32.394,2.39,.008,.458,0x605d59)
  b(x,.775,32.697,2.58,.26,.094,stone)
  for(const dx of [-1.237,0,1.237]){
   b(x+dx,.461,32.43,.106,.86,.62,stone)
   const u=x+dx*.72
   tap(u,1.073)
   b(u,.715,32.435,.081,.009,.081,metal,pipe)
   b(u,.72,32.435,.062,.006,.062,black,pipe)
  }
  for(const dx of [-.18,.18])b(x+dx,1.234,32.162,.327,.154,.018,dx<0?0xc5ccc8:0x6695a6)
 }
 // #388–396. Storage and table only at the second trough.
 for(const x of [33.75,33.9,25.12,25.31]){
  b(x,.643,32.247,.027,1.14,.027,metal,pipe)
  b(x,1.198,32.247,.045,.137,.045,0xb55c36,pipe)
 }
 b(25.23,.215,32.41,.55,.36,.53,0xb35332)
 b(25.23,.405,32.41,.49,.027,.47,0xe3ded1)
 for(const x of [23,24.1])b(x,.25,32.47,.69,.413,.41,x===23?0xadac9d:0x91472c)
 b(22.77,.889,32.41,.313,.36,.313,metal,pipe)
 b(22.77,1.08,32.41,.335,.044,.335,black,pipe)
 b(21.02,.72,32.43,.93,.055,.58,metal)
 for(const x of [20.6,21.44])for(const z of [32.2,32.66])b(x,.38,z,.034,.69,.034,metal)
 for(let i=0;i<4;i++){
  const x=20.75+i*.18
  b(x,.885,32.47,.13,.29,.129,0xe4e1d3,pipe)
  b(x,1.044,32.47,.061,.054,.061,i%2?0x376d69:0x992c2b,pipe)
 }
 b(20.26,.67,32.075,2.2,1.27,.15,stone)
 b(19.87,.154,32.42,1.42,.245,.628,stone)
 b(19.87,.28,32.42,1.27,.017,.49,black)
 for(const sign of [-1,1]){
  b(19.87+sign*.67,.373,32.42,.082,.202,.628,stone)
  b(19.87,.373,32.42+sign*.274,1.26,.202,.08,stone)
 }
 b(19.5,.454,32.42,.69,.048,.57,stone)
 tap(20.19,.88)
 b(19.5,.703,32.42,.694,.47,.54,0xe4e5df)
 for(const side of [-1,1]){
  b(19.5+side*.35,.817,32.42,.026,.034,.21,black)
  for(const dz of [-.093,.093])b(19.5+side*.35,.855,32.42+dz,.026,.084,.026,black)
 }
 b(18.86,.167,32.52,.32,.29,.32,0xdcd4b9,pipe)
 b(18.86,.317,32.52,.334,.023,.334,0xefe6cb,pipe)
 b(18.86,.331,32.52,.28,.009,.28,0x968974,pipe)
 // Classroom side. Low windows and two pale doors, without shoe racks.
 b(27.9,1.43,34.95,22.2,2.8,.24,0xd8d2c2)
 for(const [l,r] of [[17.2,18.55],[20.15,23.58],[25.15,26.86],[27.27,29.6],[32.36,36.81],[37.21,38.99]]){
  const w=r-l,x=(l+r)/2,n=Math.ceil(w/.83)
  b(x,1.805,34.804,w,1.46,.066,0x586262)
  b(x,1.065,34.754,w+.09,.061,.168,0xe6e5df)
  for(let i=0;i<=n;i++)b(l+w*i/n,1.805,34.753,.046,1.49,.053,metal)
  for(const h of [2.17,2.54])b(x,h,34.75,w,.043,.056,metal)
 }
 for(const x of [19.34,24.38]){
  b(x,1.315,34.76,1.28,2.57,.11,metal)
  b(x,1.29,34.691,1.15,2.42,.044,0x97b5c4)
  b(x,1.17,34.65,1.15,.051,.051,metal)
  b(x+.43,1.08,34.6,.144,.031,.092,black)
 }
 for(const x of [35.38,25.65,18.02]){
  b(x,.17,34.45,1.47,.27,.315,0xac5447)
  for(let i=0;i<21;i++)b(x+.66*Math.cos(i*2.4),.355+.059*(i%4),34.45+.085*Math.sin(i*2.4),.165,.205,.146,i%2?0x40653a:0x567d46,pipe)
 }
 for(const x of [30.25,31.21]){
  b(x,1.595,34.802,.79,1.05,.064,0xeae5d3)
  for(let j=0;j<6;j++)b(x,1.91-j*.107,34.766,.52,.022,.009,j?0x989794:0xb45744)
 }
 b(27.53,.361,34.49,.184,.657,.184,0xaf332c,pipe)
 b(27.53,.72,34.49,.186,.054,.055,black)
}
