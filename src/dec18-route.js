// 20261218_100416. Floor connections are observed; coordinates and rises
// are provisional. Rectangles are world x,z. The same runs drive navigation
// and the visible tread/slab geometry.
import {Matrix4,TorusGeometry,Mesh,MeshStandardMaterial,Shape,Path,ExtrudeGeometry} from 'three'
const low=3.7-4*3.7/22
const north=2.79,high=3.68,study=[0,3.68,8.065,12.45]
const stone=0x9c9990,white=0xe7e6dc,tile=0xd8d2c2,blue=0x678795,
 metal=0xb1b6bb,wood=0x72503c,red=0x9f3533,glass=0x445463,grey=0x696355
export const cuts=[
 [-66,-45,.07,3.04,54.45,56.51],
 [-56.65,-51.99,3.37,5.45,43.02,45.27],[-56.65,-48.3,.32,3.38,42.93,45.86],
 [-56.65,-53.58,.36,5.46,40.74,43.06],
 [-54.16,-53.03,1.8,5.96,40.79,42.37],
 [-49.16,-46.25,2.84,6.36,17.9,31.47],
 [-50.02,-47.85,3.027,5.87,18.04,19.96],
 [-49.99,-46.35,3.68,6.38,31.02,32.14],
 [-51.92,-49.05,2.8,6.26,-14.5,11.42],
 [-49.35,-45.36,2.59,6.17,-23.15,-9.4],
 [-51.3,-47.78,2.59,6.18,-22.92,-18.6],
 [-45.36,-23.94,2.56,5.94,-23.2,-20.51],
 [-26.55,-23.35,2.56,5.94,-29.42,-22.95],
 [-46.8,-37.1,2.72,6.15,-24.37,-22.89],
 [-24.31,14.1,2.76,6.95,-29.45,-26.5],
 [-5.28,-.53,2.15,6.89,-34.65,-29.39],
 [-51.56,-49.5,3.68,6.7,36.45,37.54],
 [-53.63,-51.67,3.71,6.71,42.43,43.03],
 [3.65,5.78,3.55,6.95,-27,-24.33],
 [6.75,14.21,3.48,6.98,-38,-29.4],
 [6.75,14.21,7.87,11.31,-38,-29.4],
 [9.8,23.3,3.48,15.62,-46.6,-37.8],
 [14.1,18.2,3.51,12.36,-37.8,-32.4]
]
const areas=[]
const rect=(k,l,r,n,s,h)=>areas.push({k,l,r,n,s,h})
const inside=(x,z,l,r,n,s)=>x>=l&&x<=r&&z>=n&&z<=s
const material=[]
function flat(k,l,r,n,s,h,c=stone,walk=[l+.29,r-.29,n+.29,s-.29]){
 if(c)material.push([l,r,n,s,h,c])
 rect(k,...walk,h)
}
const runs=[]
function flight(k,x,z,dx,dz,w,a,b,count,c){
 const length=Math.hypot(dx,dz),ex=dx/length,ez=dz/length
 const at=(u,v)=>Math.min(1,Math.max(0,((u-x)*ex+(v-z)*ez)/length))
 const y=(u,v)=>a+(b-a)*(count?Math.min(count,1+Math.floor(at(u,v)*count))/count:at(u,v))
 const rx=Math.abs(ez)*(w/2-.27),rz=Math.abs(ex)*(w/2-.27)
 rect(k,Math.min(x,x+dx)-rx,Math.max(x,x+dx)+rx,Math.min(z,z+dz)-rz,Math.max(z,z+dz)+rz,y)
 runs.push({x,z,dx,dz,w,a,b,count,c,length,ex,ez})
}
// 00:37–01:48. Stair enters from the side of the ground link.
flat(0,-65.99,-45.9,54.46,56.49,.07,0xb97e69,[-66.1,-45.95,54.82,56.15])
flat(0,-47.34,-44.96,53.39,56.49,.07,0xb97e69,[-47.05,-45.28,53.32,56.15])
flat(0,-50.7,-48.3,42.97,45.79,.36,0xb97e69,[-50.7,-48.3,43.38,45.38])
flight(0,-50.7,44.22,-3.45,0,1.86,.36,2.364,12,stone)
flat(0,-56.53,-54.15,43.29,45.15,2.364,stone,[-56.19,-54.15,43.29,44.83])
flight(0,-55.34,43.29,0,-.98,2.36,2.364,3.032,4,stone)
flat(0,-56.53,-54.15,40.79,42.31,3.032,stone,[-56.19,-54.15,41.11,42.31])
flight(0,-54.15,41.55,1.12,0,1.52,3.032,3.7,4,stone)
rect(1,-53.03,-52.83,40.73,41.97,3.7)
// 02:14. Turn before the stone post. Stay behind the existing purple rail.
rect(1,-50.94,-50.12,31.46,33.3,3.7)
flat(1,-49.22,-46.44,30.14,32.14,3.7,wood,[-50.64,-46.8,30.14,31.86])
flight(1,-47.79,30.14,0,-10.18,2.05,3.7,low,0,wood)
flat(1,-49.34,-46.76,18.04,19.96,low,wood,[-50.7,-47.1,18.37,19.96])
// White corridor continues past the old artificial end wall.
flat(1,-51.89,-49.16,-14.4,11.42,low,0xfffdf9,[-51.1,-49.72,-13.94,11.84])
flat(1,-49.16,-45.66,-11.73,-9.56,low,wood,[-50.45,-46,-11.73,-9.94])
flight(1,-46.73,-11.73,0,-9,2.14,low,north,0,wood)
flat(1,-47.8,-45.66,-23,-20.73,north,wood,[-47.47,-45.66,-22.66,-20.73])
flight(1,-45.66,-21.86,8.66,0,2.26,north,north,0,wood)
flat(1,-37,-24.3,-23,-20.73,north,0xfffdf9,[-37,-24.64,-22.68,-21.1])
flat(1,-26.5,-24.3,-29.4,-23,north,0xfffdf9,[-26.15,-24.3,-29.05,-22.12])
// 04:54–05:43. Parallel paths. The eastern return is inferred.
rect(1,-24.32,3.68,-26.08,-24.99,(x)=>north+.89*(x+24.288)/27.968)
flight(1,-24.3,-27.95,1.8,0,2.47,north,high,6,stone)
flat(1,-22.5,14,-29.4,-26.51,high,0xfffdf9,[-22.5,13.58,-28.82,-27.02])
flat(1,3.68,5.68,-26.51,-24.64,high,wood,[3.68,5.36,-27.6,-25])
// 06:14–08:47. Two full storeys between the marked 2F and study exit.
for(const k of [1,2,3]){
 const h=study[k]
 if(k<3){
  flat(k,6.8,14.13,-37.8,-29.4,h,0xbdb7a4,[11.94,13.81,-38.2,k===1?-27.73:-29.76])
  rect(k,9.3,12.2,-34.9,-33.65,h)
 }
 flat(k,9.9,23.1,-41.2,-37.8,h,0xbdb7a4,[10.23,22.74,-41.2,-38.1])
 rect(k,12.05,13.61,-39.2,-37.5,h)
 if(k===3)continue
 const step=(study[k+1]-h)/26
 flight(k,20.37,-41.2,0,-1.8,1.94,h,h+6*step,6,blue)
 flat(k,19.4,21.34,-46.46,-43,h+6*step,blue,[19.4,21.03,-46.12,-43])
 flight(k,19.4,-45.33,-2.88,0,2.26,h+6*step,h+16*step,10,blue)
 flat(k,14.58,16.52,-46.46,-44.2,h+16*step,blue,[14.92,16.52,-46.12,-44.2])
 flight(k,15.55,-44.2,0,3,1.94,h+16*step,study[k+1],10,blue)
}
function surface(k,x,z){
 for(const p of areas)if(k===p.k&&inside(x,z,p.l-1e-6,p.r+1e-6,p.n-1e-6,p.s+1e-6))
  return typeof p.h==='function'?p.h(x,z):p.h
}
export function tourHeight(k,x,z){return surface(k,x,z)}
export function tourMove(k,x,z,u,v){
 if(k<0||k>3)return null
 if(inside(u,v,-56.65,-52.08,41.1,42)&&inside(x,z,-56.66,-52,41,42.1)){
  if(k===0&&x< -53.03&&u>=-53.03)return 1
  if(k===1&&x>=-53.03&&u< -53.03&&v>=41.11&&v<=41.99)return 0
 }
 // Do not enter the descending treads sideways at the old 2F elevation.
 if(k===1&&inside(u,v,-56.54,-53.03,40.83,42.36))return false
 if(k>0&&u>14.91&&u<16.23&&Math.abs(v+41.2)<.1){
  if(z< -41.2&&v>=-41.2&&k<3)return k+1
  if(z>=-41.2&&v< -41.2&&k>1)return k-1
  if(z>=-41.2&&v< -41.2)return false
 }
 const a=surface(k,x,z),b=surface(k,u,v)
 if(b!==undefined){
  if(k===1&&inside(u,v,10.53,11.84,-41.2,-40.32))return false
  if(k>0&&inside(u,v,16.53,17.45,-38.63,-37.81))return false
  if(k===1&&((Math.abs(u-1.98)<.51||Math.abs(u-8.69)<.51)&&v< -28.46))return false
  if(a!==undefined&&Math.abs(a-b)>.2)return false
  if(k===0&&a===undefined&&u< -49&&v<46)return false
  if(k===1&&u> -49.2&&u< -48.74&&v>30.12&&v<31.32)return false
  if(k===1&&u< -49.12&&u> -49.68&&v>30.12&&v<31.43)return false
  if(k===1&&u> -48.27&&u< -47.64&&v> -11.73&&v< -11.33)return false
  if(k===1&&a===undefined&&u> -49.94&&v>20&&v<31.88)return false
  return k
 }
 if(a===undefined)return null
 if(k===0&&(z>53||x> -48.4))return null
 if(k===1&&((x< -49.9&&z>32.7)||(x< -49.9&&z>18&&z<20)||(x< -49.7&&z>11.5&&z<12)||(x< -52&&z>40.65&&z<42)))return null
 if(k===3&&(z> -37.75||u>12.07&&u<13.68&&v<=-41.19))return null
 return false
}

export function buildTour(b,scene){
 function slab(l,r,n,s,y,c,t=.16){b((l+r)/2,y-t/2,(n+s)/2,r-l,t,s-n,c)}
 function wall(l,r,n,s,y,h,c=tile){b((l+r)/2,y+h/2,(n+s)/2,r-l,h,s-n,c)}
 function line(x,y,z,u,h,v,t,color){
  const dx=u-x,dz=v-z,len=Math.hypot(dx,dz)
  const [m]=b((x+u)/2,(y+h)/2,(z+v)/2,len,t,t,color)
  const transform=new Matrix4().makeRotationY(-Math.atan2(dz,dx))
   .multiply(new Matrix4().makeRotationZ(Math.atan2(h-y,len)))
  transform.scale({x:Math.hypot(len,h-y),y:t,z:t})
  m.copy(transform.setPosition((x+u)/2,(y+h)/2,(z+v)/2))
 }
 function rail(x,z,u,v,y,h=y,color=white,dense=false){
  const len=Math.hypot(u-x,v-z),n=Math.ceil(len/(dense?.16:1.22))
  for(const dy of [.1,.77,1.03])line(x,y+dy,z,u,h+dy,v,.047,dy>1&&color===white?metal:color)
  for(let j=0;j<=n;j++){
   const f=j/n,t=dense&&j%7?.021:.046
   b(x+(u-x)*f,y+(h-y)*f+.52,z+(v-z)*f,t,1.04,t,color)
  }
 }
 for(const [l,r,n,s,y,c] of material){
  slab(l,r,n,s,y,c)
  if(c===wood){
   const count=Math.ceil((s-n)/.105)
   for(let i=0;i<count;i++)b((l+r)/2,y+.002,n+(i+.5)*(s-n)/count,r-l,.004,.007,0x382d28)
  }
 }
 for(const {x,z,dx,dz,w,a,b:end,count,c,length,ex,ez} of runs){
  const n=count||Math.ceil(length/.105)
  for(let j=0;j<n;j++){
   const f=(j+.5)/n,h=a+(end-a)*(count?(j+1)/n:f)
   const t=count?.21:.135
   const [m]=b(x+dx*f,h-t/2,z+dz*f,dx?length/n:w,t,dx?w:length/n,count?c:[0x6b5146,0x805d4b,0x795747][j%3])
   if(count)b(x+dx*j/n+ex*.024,h+.002,z+dz*j/n+ez*.024,dx?.024:w-.06,.005,dx?w-.06:.024,grey)
   else m.multiply(new Matrix4().makeScale(dx?.967:1,1,dz?.967:1))
  }
  for(const sign of [-1,1]){
   const u=x+ez*sign*(w/2-.067),v=z-ex*sign*(w/2-.067)
   rail(u,v,u+dx,v+dz,a,end,count?metal:white,!count)
   line(u,a-.06,v,u+dx,end-.06,v+dz,.14,count?stone:grey)
  }
 }
 // Garage exit and the bend back to the covered ground link.
 for(let j=0;j<23;j++)b(-81.14,2.15+j*.019,47.8,.06,.016,2.57,0x848883)
 for(let j=0;j<17;j++)b(-80.64,1.12,49.78+j*.19,.19,1.84,.115,0x716e65)
 b(-81.01,1.09,46.05,.31,2.18,.86,0x354252)
 b(-60.82,-1.94,46.59,.68,1.26,.24,white)
 for(const dx of [-.14,.14])b(-60.82+dx,-1.54,46.72,.098,.09,.035,red)
 for(let i=0;i<5;i++){
  const x=-65+i*2.68
  b(x,.55,54.2,.37,1.09,.38,stone)
  b(x+1.31,.44,54.2,2.27,.87,.24,stone)
 }
 for(let j=0;j<16;j++){
  const a=j*Math.PI/32
  b(-49.4+1.96*Math.sin(a),.51,52.34+1.96*Math.cos(a),.24,1,.24,stone)
 }
 // 00:00–00:17. Parked cycles on the south side of the exit aisle.
 const tyre=new TorusGeometry(.305,.028,6,24),rubber=new MeshStandardMaterial({color:0x21262a})
 for(let i=0;i<3;i++){
  const x=-58.8+i*1.52,z=48.84
  for(const a of [-.49,.49]){
   const m=new Mesh(tyre,rubber)
   m.position.set(x+a,-2.775,z);scene.add(m)
   for(let j=0;j<4;j++){
    const dx=.29*Math.cos(j*Math.PI/4),dy=.29*Math.sin(j*Math.PI/4)
    line(x+a-dx,-2.775-dy,z,x+a+dx,-2.775+dy,z,.01,metal)
   }
  }
  for(const dx of [-.49,.49])line(x+dx,-2.77,z,x+dx*.54,-2.25,z,.04,grey)
  line(x-.28,-2.28,z,x+.28,-2.28,z,.04,metal)
  line(x-.49,-2.77,z,x,-2.72,z,.03,metal)
  line(x,-2.72,z,x+.28,-2.28,z,.045,metal)
  line(x,-2.72,z,x-.28,-2.28,z,.035,grey)
  b(x+.27,-2.24,z,.23,.063,.14,0x322f2c)
  b(x-.29,-2.24,z,.045,.05,.43,grey)
 }
 b(-60.81,-1.98,46.73,.61,.9,.024,0xcfcab9)
 b(-60.81,-1.56,46.75,.37,.07,.026,red)
 b(-61.43,-.55,47.8,.48,.48,2.72,stone)
 // Side door beside the open roller track. Keep both vehicles and walkers passable.
 b(-80.75,1.13,46.05,.07,2.26,.85,0x334356)
 b(-80.7,1.42,46.05,.02,.14,.36,white)
 for(let i=0;i<12;i++)b(-80.79,2.21+i*.021,47.8,.03,.018,2.51,0xc4c6bf)
 // Red tiled bay, folding table and utility tray over the stair entrance.
 for(let i=0;i<7;i++)b(-50.54+i*.31,.364,44.38,.009,.009,2.79,0xe4c4a3)
 for(let i=0;i<9;i++)b(-49.63,.364,43.08+i*.31,2.13,.009,.009,0xe4c4a3)
 b(-49.62,1.1,43.32,1.3,.062,.5,0x8e674c)
 for(const x of [-50.18,-49.06])for(const z of [43.14,43.5])b(x,.73,z,.038,.74,.038,metal)
 b(-49.1,.53,43.35,.44,.34,.38,0xcc929e)
 wall(-50.8,-48.46,42.92,43.02,.36,1.71,stone)
 b(-49.63,2.49,42.98,2.35,.82,.05,glass)
 for(let i=0;i<5;i++)b(-50.77+i*.57,2.5,43.03,.044,.9,.05,white)
 for(const z of [43.36,43.84])b(-49.56,3.04,z,2.58,.08,.064,metal)
 for(let i=0;i<11;i++)b(-50.76+i*.24,3.05,43.6,.045,.05,.52,metal)
 wall(-56.59,-50.69,45.16,45.32,.36,4.84,stone)
 wall(-54.15,-50.69,43.11,43.26,.38,2.94,stone)
 wall(-56.68,-56.53,40.75,45.19,.34,2.94,stone)
 for(let j=0;j<17;j++)b(-56.6,4.5,40.78+.27*j,.14,2.46,.073,tile)
 for(let j=0;j<10;j++)b(-56.6,3.28+.27*j,42.97,.14,.069,4.41,tile)
 b(-56.51,3.13,44.13,.04,.38,.31,white)
 for(const i of [-1,1])b(-56.48,3.13+i*.085,44.13,.024,.14,.21,i===1?0xe5ab40:red)
 wall(-53.63,-51.67,42.94,43.03,3.68,2.98,0xa8c4d2)
 slab(-53.63,-51.67,42.43,43.02,3.73,white)
 for(const x of [-53.42,-52.34,-51.78])b(x,4.97,42.45,.085,2.57,.11,white)
 b(-52.61,6.23,42.45,1.76,.12,.11,white)
 b(-52.07,5.02,42.46,.45,2.48,.11,0x8eaabf)
 // Open left leaf, high transom and a short tiled reveal, 01:57.
 slab(-51.56,-49.5,36.45,37.54,3.712,0xbdbab0)
 wall(-51.56,-49.5,37.43,37.54,3.7,2.94,0xd3d3c4)
 b(-50.54,6.37,36.52,1.91,.53,.095,glass)
 for(const x of [-51.48,-50.54,-49.6])b(x,5.18,36.49,.067,2.95,.115,white)
 for(const h of [6.07,6.66])b(-50.54,h,36.49,1.98,.055,.12,white)
 for(let i=0;i<15;i++)b(-50.46+.056*i,4.89,36.53,.053,2.31,.092,i%2?white:0xb5c7be)
 b(-51.42,4.9,36.95,.068,2.28,.91,0xbfc5ba)
 for(let i=0;i<14;i++)b(-52.88,4.51+i*.068,42.41,.88,.059,.069,0xb46a32)
 b(-52.14,5.31,42.39,.27,.27,.035,0x365997)
 // The 2F low opening faces the landing, not the upper flight.
 rail(-56.42,45.07,-54.15,45.07,2.364)
 rail(-56.43,45.07,-56.43,43.29,2.364)
 rail(-56.43,42.31,-56.43,40.88,3.032)
 rail(-56.43,40.88,-54.15,40.88,3.032)
 // Timber bypass and lower landing. Leave both rail mouths clear.
 rail(-49.15,30.16,-48.8,30.16,3.7)
 rail(-46.81,30.14,-46.81,32.04,3.7)
 rail(-46.81,32.04,-49.77,32.04,3.7)
 rail(-46.81,18.11,-46.81,19.96,low)
 rail(-49.14,18.11,-46.81,18.11,low)
 for(const d of [20,23.5,27,30])b(-46.91,1.54,d,.21,3.08,.21,stone)
 // Western wing and the elevator. Glazed door on the inside of the landing.
 function door(x,z,y,axis=false){
  const add=(u,h,w,t,c)=>b(x+(axis?u:0),y+h,z+(axis?0:u),axis?w:.1,t,axis?.1:w,c)
  add(0,1.15,1.49,2.3,glass)
  for(const d of [-.75,0,.75])add(d,1.16,.13,2.36,metal)
  for(const h of [.12,.96,2.32])b(x,y+h,z,axis?1.63:.14,.09,axis?.14:1.63,white)
 }
 door(-51.72,19,low)
 b(-51.14,low+.012,19,.68,.024,1.16,0x8b353a)
 wall(-51.99,-51.84,-14.4,11.2,low,3.04)
 slab(-52,-49.12,-14.4,11.2,low+3.17,tile)
 for(let j=0;j<=6;j++){
  const z=10.8-j*4
  b(-51.68,low+1.52,z,.48,3.04,.48,tile)
  b(-50.5,low+2.91,z,2.72,.28,.4,white)
  if(j<5)door(-51.8,z-1.4,low)
 }
 for(const [n,s] of [[-14.4,-11.73],[-9.56,11.21]]){
  wall(-49.32,-49.16,n,s,low,.87)
  rail(-49.22,n,-49.22,s,low+.24)
 }
 wall(-49.35,-49.14,-6.4,-3.16,low,3)
 wall(-51.92,-49.16,-14.45,-14.31,low,3.14)
 b(-51.73,low+1.15,-10.78,.19,2.3,1.62,metal)
 b(-51.62,low+1.15,-10.78,.024,2.3,.018,grey)
 b(-51.61,low+1.48,-9.84,.04,.21,.15,grey)
 rail(-49.19,-9.62,-45.72,-9.62,low)
 rail(-49.19,-11.65,-47.76,-11.65,low)
 for(const [x,n,s,y] of [[-45.72,-11.73,-9.6,low],[-47.74,-22.95,-20.73,north]])rail(x,n,x,s,y)
 rail(-47.76,-22.94,-45.66,-22.94,north)
 for(const z of [-11,-16,-21])b(-46.87,1.34,z,.19,2.68,.19,stone)
 // Pillars under the second timber route reach the edge beams.
 for(const x of [-45.55,-41.3,-37.14,-33,-27.84]){
  b(x,1.31,-20.94,.22,2.71,.22,stone)
  b(x,2.56,-21.86,.26,.18,2.23,stone)
 }
 // 03:35–03:48. The return beside the bridge exposes a stair
 // behind a metal grille, then a band of frosted burgundy frames.
 for(let i=0;i<9;i++){
  b(-48.15-i*.311,low+.13+i*.166,-20.52,.312,.19,1.71,stone)
 }
 wall(-51.3,-47.81,-21.54,-21.38,low,3,white)
 wall(-51.3,-47.81,-19.65,-19.5,low,3,white)
 for(let i=0;i<7;i++)b(-47.83,low+1.55,-21.44+i*.29,.054,2.92,.052,metal)
 for(const z of [-22.94,-19.24,-15.5,-11.91])b(-47.91,low+1.43,z,.27,2.97,.28,tile)
 for(let i=0;i<4;i++){
  const x=-46.81+i*2.31
  b(x,4.23,-23.44,2.33,2.16,.07,0xbccfcd)
  for(const h of [3.18,4.64,5.31])b(x,h,-23.36,2.37,.066,.071,0x68404a)
  b(x-1.14,4.23,-23.34,.055,2.23,.08,0x68404a)
 }
 // Siwei landing. The downward stair is visible but its exit isn't filmed.
 wall(-37.24,-26.54,-23.19,-23.01,north,3.22,white)
 door(-36,-22.94,north,true)
 for(const x of [-36.95,-33.95,-30.95,-27.95])b(x,north+1.61,-22.91,.35,3.22,.36,0xbc8864)
 slab(-37.14,-26.54,-23.15,-20.7,north+3.38,tile)
 rail(-37,-20.84,-36.1,-20.84,north,north,0x653c56)
 rail(-34.52,-20.84,-24.35,-20.84,north,north,0x653c56)
 b(-29.55,north+.51,-20.857,8.54,.83,.029,0x973f4c)
 for(let i=0;i<6;i++)b(-31.44+i*.8,north+.55,-20.88,.63,.16,.022,0xe6b64a)
 rail(-24.38,-20.85,-24.38,-24.68,north,north,0x653c56)
 rail(-26.44,-23,-26.44,-29.3,north,north,0x653c56)
 for(let j=0;j<11;j++){
  b(-35.31,north-.24-.18*j,-20.54+j*.28,1.7,.19,.28,stone)
  for(const x of [-36.1,-34.52])b(x,north+.25-.18*j,-20.54+j*.28,.086,.99,.085,0x653c56)
 }
 for(const x of [-36.1,-34.52])line(x,north+.78,-20.6,x,north-1.02,-17.7,.069,0x653c56)
 // Parallel north routes, retaining the existing inclined deck.
 for(let i=0;i<153;i++){
  const f=(i+.5)/153
  b(-24.288+27.968*f,north+.89*f+.008,-25.55,.179,.015,1.74,i%2?wood:0x795948)
 }
 rail(-24.26,-26.38,3.63,-26.38,north,high,white,true)
 rail(3.67,-24.69,5.61,-24.69,high)
 rail(5.61,-24.69,5.61,-26.53,high)
 wall(-26.51,-22.49,-29.48,-29.37,north,3.42)
 wall(-22.5,-5.28,-29.49,-29.38,high,3.2)
 wall(-.53,11.82,-29.49,-29.38,high,3.2)
 slab(-26.52,14,-29.48,-26.49,high+3.25,white)
 for(const [a,d] of [[-22.5,-1.48],[1.31,3.68],[5.68,14]]){
  wall(a,d,-26.67,-26.51,high,.8)
  rail(a,-26.57,d,-26.57,high+.33)
 }
 for(let i=0;i<9;i++){
  const x=-22.25+4*i
  b(x,high+1.52,-29.18,.42,3.04,.36,tile)
  b(x,high+2.95,-27.97,.44,.24,2.9,white)
  if(i>=8||i===4||i===5)continue
  if(i%3===0)door(x+1.14,-29.29,high,true)
  if(i===7)continue
  b(x+2.89,high+1.68,-29.32,1.78,1.33,.075,glass)
  b(x+2.89,high+.991,-29.21,1.89,.061,.23,white)
 }
 // Tile courses, window returns and recessed fluorescent fixtures.
 for(let i=0;i<9;i++){
  const x=-22.25+4*i
  b(x+1.45,high+3.034,-27.93,1.38,.055,.2,0xfffae9)
  if(i<6||i===7)for(let j=0;j<9;j++)b(x+1.86,high+.087*(j+1),-26.678,3.68,.006,.012,grey)
  if(i<7&&i!==4&&i!==5)b(x+2.89,high+1.68,-29.265,.047,1.33,.056,white)
 }
 // 05:25–05:40. Recessed paired flights and the deep round reveal.
 slab(-5.28,-.53,-30.45,-29.4,high,stone)
 for(const x of [-5.26,-.58])wall(x-.05,x+.05,-34.65,-29.4,2.15,4.73)
 for(let j=0;j<11;j++)for(const sign of [-1,1]){
  const y=high+sign*.161*(j+1),z=-30.61-j*.306
  b(-2.92+sign*1.07,y-.095,z,2.06,.19,.307,stone)
  b(-2.92+sign*.09,y+.41,z,.045,.82,.045,metal)
 }
 for(let j=0;j<10;j++)b(-5.06,high+.83+j*.042,-29.55,.14,.028,.079,metal)
 for(const sign of [-1,1])line(-2.92+sign*.09,high+.84,-30.46,-2.92+sign*.09,high+.84+sign*1.77,-33.84,.06,metal)
 b(-5.03,high+.5,-29.74,.29,1,.28,red)
 const panel=new Shape()
 panel.moveTo(-1.4,0);panel.lineTo(1.4,0);panel.lineTo(1.4,3.22);panel.lineTo(-1.4,3.22);panel.closePath()
 const o=new Path();o.absarc(0,1.48,.7,0,Math.PI*2,true);panel.holes.push(o)
 const round=new Mesh(new ExtrudeGeometry(panel,{depth:.26,bevelEnabled:false,curveSegments:32}),new MeshStandardMaterial({color:white}))
 round.position.set(-.085,high,-26.79);scene.add(round)
 for(const x of [-18,-12,-7,2.7,6.3,10.4]){
  b(x,high+1.51,-26.73,.33,3.02,.38,tile)
  b(x,high+2.94,-27.99,.34,.24,2.77,white)
 }
 for(const x of [1.98,8.69]){
  b(x,high+.68,-29.05,.56,1.36,.52,metal)
  b(x,high+.94,-28.78,.36,.42,.032,0x385556)
  b(x,high+.69,-28.69,.53,.06,.26,white)
 }
 // The corridor opens at the yellow return, opposite the study room.
 for(let k=1;k<=3;k++){
  const y=study[k]
  if(k!==3){
   slab(6.8,14.13,-37.8,-29.4,y+3.32,white)
   wall(6.73,6.84,-37.8,-29.4,y,3.17,white)
   wall(13.96,14.11,-37.8,-29.4,y,3.17,k===1?0xe5b326:0xb95941)
   wall(6.8,11.85,-29.49,-29.39,y,3.12,white)
   wall(6.8,11.89,-37.8,-37.7,y,3.11,white)
   b(6.91,y+1.48,-33.42,.07,2.11,6.15,0x343737)
   for(let j=0;j<7;j++)b(6.96,y+1.08+j*.188,-33.62,.015,.014,3.4-(j%3)*.5,0x918e7c)
   for(let i=0;i<6;i++)b(11.63,y+1.31,-30.01-i*.63,.42,2.62,.044,0xad8359)
   for(let j=0;j<6;j++)b(11.63,y+j*.51,-31.59,.43,.039,3.18,0xbe956c)
   for(let i=0;i<2;i++){
    const z=-31.8-4*i
    b(9.23,y+.757,z,2.86,.077,.88,white)
    for(const d of [-1.22,1.22])b(9.23+d,y+.37,z,.062,.74,.71,metal)
    for(const sign of [-1,1])for(let j=0;j<3;j++){
     const x=8.35+j*.88
     b(x,y+.45,z+sign*.78,.43,.05,.42,white)
     b(x,y+.68,z+sign*.972,.43,.49,.045,[0xe4ab47,0x96aba3,0xcd6f36][j])
     for(const dx of [-.17,.17])b(x+dx,y+.22,z+sign*.78,.03,.44,.33,metal)
    }
   }
   for(let j=0;j<3;j++)b(12.96,y+3.1,-30.5-2.69*j,.2,.064,1.47,white)
   b(13.67,y+.79,-36.3,.48,1.58,.76,metal)
   b(13.42,y+.98,-36.3,.05,.5,.52,0x394346)
   b(13.32,y+.76,-36.3,.25,.048,.55,white)
  }
  slab(9.87,23.2,-41.18,-37.81,y+3.34,white)
  wall(9.8,9.94,-41.2,-37.8,y,3.24)
  wall(23.07,23.21,-41.2,-37.8,y,3.24)
  wall(14.12,23.1,-37.92,-37.81,y,.96,stone)
  if(k!==3)wall(9.84,14.58,-41.31,-41.18,y,3.35,white)
  else{
   wall(9.84,11.75,-41.31,-41.18,y,3.35,white)
   wall(14,14.58,-41.31,-41.18,y,3.35,white)
   slab(11.74,14.02,-46.6,-41.2,y,0xbdb7a4)
   wall(11.66,11.76,-46.6,-41.2,y,2.91,white)
   wall(13.98,14.1,-46.6,-41.2,y,2.91,white)
   slab(11.74,14.02,-46.6,-41.2,y+2.91,white)
  }
  wall(16.52,19.4,-41.31,-41.18,y,3.35,white)
  wall(21.34,23.11,-41.31,-41.18,y,3.35,white)
  b(17.6,y+1.16,-41.12,1.41,2.32,.12,metal)
  b(17.6,y+1.16,-41.045,.021,2.32,.035,grey)
  b(18.83,y+1.49,-41.074,.68,.42,.043,white)
  b(18.83,y+1.65,-41.048,.65,.087,.02,0x2b4050)
  b(16.99,y+1.1,-38.17,.42,1.38,.46,red)
  b(16.99,y+1.48,-38.416,.3,.12,.045,white)
  for(let j=0;j<11;j++)b(17.6,y+1.06+j*.157,-37.84,1.39,.072,.21,grey)
  wall(9.92,11.89,-37.91,-37.79,y,3.13,white)
  b(17.6,y+1.22,-41.02,.028,2.42,.03,0x383b42)
  for(const sign of [-1,1]){
   b(17.6+sign*.74,y+1.19,-41.01,.091,2.38,.12,0xa3a5a8)
   b(18.83+sign*.142,y+1.46,-41.045,.24,.16,.022,sign===1?0xa6b09d:0xc9ad85)
  }
  b(17.6,y+2.34,-41.01,1.55,.12,.12,0x9da3ab)
  for(const d of [1.04,1.16])b(18.45,y+d,-40.99,.07,.07,.06,grey)
  for(const x of [11.3,15,19.9])b(x,y+3.135,-39.52,1.21,.062,.19,0xfff7d4)
  if(k===1){
   for(let i=0;i<4;i++)b(11.18,y+.065+.114*i,-40.74,.86,.091,.41,grey)
  }
  if(k===1)rail(14.6,-41.16,16.51,-41.16,y)
  if(k===3)rail(19.4,-41.16,21.33,-41.16,y)
 }
 wall(14.44,14.58,-46.46,-41.2,study[1],11.62,white)
 wall(21.34,21.46,-46.46,-41.2,study[1],11.62,white)
 wall(16.52,19.4,-44.2,-41.29,study[1],11.62,white)
 wall(14.44,21.46,-46.61,-46.46,study[1],11.62,white)
 for(let k=1;k<=2;k++){
  const y=study[k]
  b(20.29,y+2.78,-46.44,1.82,1.53,.032,0xc8dee3)
  for(let i=0;i<10;i++)b(19.43+i*.19,y+2.78,-46.41,.033,1.53,.038,metal)
  // Tie the flight rails around both turns, at the tread datum.
  const first=y+6*(study[k+1]-y)/26,second=y+16*(study[k+1]-y)/26
  rail(21.27,-43,21.27,-46.39,first)
  rail(21.27,-46.39,19.4,-46.39,first)
  rail(16.52,-46.39,14.65,-46.39,second)
  rail(14.65,-46.39,14.65,-44.2,second)
  b(15.54,y+4.09,-46.44,1.63,1.67,.034,0xd9e7e8)
  for(let i=0;i<8;i++)b(14.78+i*.21,y+4.09,-46.41,.03,1.67,.03,metal)
  b(16.92,y+3.8,-46.41,.87,.116,.09,white)
 }
 slab(14.4,21.5,-46.64,-41.18,15.58,white)
 wall(14.11,18.2,-32.52,-32.4,3.48,8.88)
 wall(18.09,18.2,-37.81,-32.46,3.48,8.88)
 for(const h of [3.7,8.08,12.45])for(let j=0;j<4;j++){
  const x=14.8+j*.91
  b(x,h-.49,-33.1,.78,.61,.58,white)
  b(x,h-.48,-33.41,.48,.44,.026,grey)
  for(let i=0;i<7;i++)b(x,h-.66+i*.059,-33.43,.45,.016,.019,metal)
  b(x,h-.83,-33.03,.81,.075,.93,metal)
 }
}
