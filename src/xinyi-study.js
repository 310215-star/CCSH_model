// 100416, 06:04–06:32. Only the second floor has been traced here.
import {Mesh,PlaneGeometry,CanvasTexture,MeshStandardMaterial,SRGBColorSpace,CylinderGeometry} from 'three'
const wood=0xc49b77,edge=0xe3bd94,steel=0x989996,ivory=0xe4e1d7,dark=0x353433
const shelf={x:11.60,from:-36.16,to:-30.94,height:2.61}
const colors=[0xeec851,0xe9e7db,0xd87539,0x94b0c6]
export function studyBlocked(x,z){
 if(x<6.75||x>14.13||z< -38.16||z> -29.04)return false
 if(z> -29.75&&x<12.1&&(x<7.064||x>7.47))return true
 if(z< -37.48&&x<12.14&&(x<10.26||x>11.14))return true
 if(x>11.12&&x<12.09&&z>shelf.from-.26&&z<shelf.to+.26)return true
 if(x>7.95&&x<11.15&&z> -30.22)return true
 if((x<7.17&&z< -30.45)||(x<7.76&&z< -31.04))return true
 if(x>7.69&&x<10.83&&z< -31.13&&z> -33.47)return true
 if(x>7.97&&x<10.57&&z< -32.32&&z> -36.25)return true
 return x>13.03&&z< -35.6&&z> -36.98
}

export function xinyiStudy(b,scene,y){
 const box=(x,h,z,w,t,d,c)=>b(x,y+h,z,w,t,d,c)
 // The open door swings inward alongside the west wall.
 box(7.26,.003,-29.418,.964,.006,.11,steel)
 box(7.26,2.735,-29.42,1.02,.84,.14,0x454744)
 for(const x of [6.78,7.75])box(x,1.56,-29.43,.065,3.12,.16,steel)
 box(7.26,2.32,-29.43,1.01,.068,.16,steel)
 box(6.904,1.14,-29.97,.065,2.28,.99,0x76675c)
 for(const z of [-30.39,-29.55])box(6.947,1.14,z,.022,2.04,.022,edge)
 for(const h of [.12,2.16])box(6.947,h,-29.97,.022,.022,.86,edge)
 box(6.996,1.03,-30.3,.102,.058,.058,steel)
 box(9.67,.223,-29.78,2.44,.446,.521,wood)
 box(9.67,.457,-29.78,2.44,.034,.54,edge)
 for(const x of [9.05,10.28])box(x,.476,-29.78,.008,.004,.54,dark)
 for(let j=0;j<=4;j++)box(7.79+j*.877,1.86,-29.36,.049,1.63,.09,steel)
 for(const h of [1.04,2.24,2.662])box(9.55,h,-29.356,3.58,.046,.09,steel)
 // Full-height chalk wall. Procedural chalk marks, no source pixels.
 const c=document.createElement('canvas');c.width=1024;c.height=432
 const g=c.getContext('2d')
 g.fillStyle='#302f2d';g.fillRect(0,0,c.width,c.height)
 let seed=190
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<3200;i++){
  g.strokeStyle=i%5?'#deddd23b':'#ffdf883a'
  const x=rnd()*1024,v=rnd()*432
  g.beginPath();g.moveTo(x,v);g.lineTo(x+rnd()*20-7,v+rnd()*22-11);g.stroke()
 }
 g.fillStyle='#eee4bcad';g.font='38px sans-serif'
 for(const [s,x,v] of [['TOMORROW',38,112],['44  16',425,172],['EVENT',536,242]])g.fillText(s,x,v)
 const map=new CanvasTexture(c);map.colorSpace=SRGBColorSpace
 const board=new Mesh(new PlaneGeometry(6.69,2.94),new MeshStandardMaterial({map}))
 board.rotation.y=Math.PI/2;board.position.set(6.855,y+1.55,-34.14);board.receiveShadow=true;scene.add(board)
 box(6.89,1.65,-32.42,.09,.34,1.66,0xd8af34)
 box(7.06,.435,-34.13,.404,.065,5.91,dark)
 for(const z of [-31.46,-33.85,-36.82])box(7.06,.214,z,.35,.427,.05,steel)
 box(7.37,.357,-31.58,.044,.71,.044,ivory)
 box(7.37,.03,-31.58,.36,.06,.36,ivory)
 for(const [r,h,color] of [[.25,.081,steel],[.205,.09,ivory],[.066,.104,steel]]){
  const fan=new Mesh(new CylinderGeometry(r,r,h,32),new MeshStandardMaterial({color}))
  fan.rotation.z=Math.PI/2;fan.position.set(7.37,y+.77,-31.58);scene.add(fan)
 }
 // T-shaped work surface and seats, leaving the east aisle clear.
 for(const [x,z,w,d] of [[9.26,-32.29,2.56,1.02],[9.26,-34.4,1.09,3.2]]){
  box(x,.751,z,w,.061,d,0xd4c9aa)
  for(const side of [-1,1])for(const end of [-1,1])box(x+side*(w/2-.12),.363,z+end*(d/2-.12),.05,.726,.05,ivory)
  box(x,.786,z,.14,.011,.22,steel)
 }
 function chair(x,z,dx,dz,n){
  const color=colors[n%4]
  box(x,.444,z,.418,.044,.42,color)
  box(x+dx*.204,.666,z+dz*.204,dx?.044:.42,.381,dz?.044:.42,color)
  for(const i of [-1,1])for(const j of [-1,1])box(x+i*.17,.221,z+j*.17,.023,.442,.023,steel)
 }
 for(let j=0;j<3;j++){
  chair(8.41+j*.836,-31.52,0,1,j+1)
  for(const s of [-1,1])chair(9.26+s*.805,-33.38-j*.987,s,0,j+(s>0?2:1))
 }
 // Clip the two families of diagonals to a common rectangular frame.
 const {from,to,height,x}=shelf,pitch=height/4
 box(x,height/2,(from+to)/2,.024,height,to-from,0x855c41)
 for(const z of [from,to]){
  box(x,height/2,z,.435,height,.048,ivory)
  box(x,height/2,z,.4,height-.14,.052,0xa8aaa3)
 }
 for(const side of [-1,1]){
  const face=x+side*.218
  for(const z of [from,to])box(face,height/2,z,.036,height,.065,edge)
  for(const h of [.03,height])box(face,h,(from+to)/2,.035,.061,to-from,edge)
 }
 for(const h of [.027,height])box(x,h,(from+to)/2,.43,.054,to-from,wood)
 for(const s of [-1,1])for(let i=-8;i<=12;i++){
  const a=Math.max(0,Math.min(-i/s,(4-i)/s)),d=Math.min(8,Math.max(-i/s,(4-i)/s))
  if(d<=a)continue
  const h=(i+s*(a+d)/2)*pitch,z=from+(a+d)/2*pitch,len=(d-a)*pitch*Math.SQRT2
  const [m]=box(x,h,z,.42,.034,len,wood)
  m.makeRotationX(-s*Math.PI/4).scale({x:.42,y:.034,z:len}).setPosition(x,y+h,z)
  for(const side of [-1,1]){
   const [rim]=box(x,h,z,.021,.039,len,0xf1cb9a)
   rim.makeRotationX(-s*Math.PI/4).scale({x:.021,y:.039,z:len}).setPosition(x+side*.215,y+h,z)
  }
 }
 for(const [i,j,color] of [[1,2,0x84c4cb],[3,2,0xe4c453],[4,1,0x96baba],[6,3,0x83c9cd],[7,2,0xc6cc79]]){
  const [m]=box(x,0,0,.047,.88,.88,color)
  m.makeRotationX(Math.PI/4).scale({x:.047,y:.88,z:.88}).setPosition(x,y+j*pitch,from+i*pitch)
 }
 // North partition with a passage to the cross-corridor.
 for(const x of [7.02,8.24,9.58,11.62])box(x,1.56,-37.78,.072,3.12,.126,steel)
 for(const [x,w] of [[7.64,1.17],[8.91,1.27],[11.63,.438]])box(x,1.45,-37.78,w,2.88,.066,0x596165)
 for(const x of [11.39,11.88])box(x,1.49,-37.69,.046,2.98,.051,edge)
 for(const h of [.055,2.94])box(11.635,h,-37.69,.5,.065,.05,edge)
 box(11.63,1.49,-37.68,.413,2.78,.04,0xa4aca5)
 for(const z of [-37.67,-37.89])for(const u of [7.65,8.91]){
  box(u,1.94,z,1.18,1.54,.04,0x414d52)
  box(u,1.16,z,1.18,.043,.06,steel)
 }
 box(9.32,2.963,-37.78,5.04,.298,.14,ivory)
 for(const z of [-30.24,-33.59,-36.97])box(10.39,2.941,z,7.18,.39,.225,ivory)
 for(const x of [8.04,10.46]){
  for(const z of [-31.12,-34.72]){
   box(x,3.114,z,1.62,.088,.29,steel)
   box(x,3.064,z,1.53,.018,.23,0xfff9db)
  }
 }
 for(const x of [12.49,13.42]){
  box(x,3.034,-33.61,.039,.041,7.92,steel)
  for(let i=0;i<7;i++)box(x,2.946,-30.53-i,.092,.145,.092,0xfff3cc)
 }
 box(13.94,.075,-33.6,.068,.15,8.4,dark)
}
