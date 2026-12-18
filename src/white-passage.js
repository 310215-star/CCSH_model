import {CylinderGeometry,Mesh,MeshStandardMaterial} from 'three'
import {basementRiser} from './finishes.js'
// 140832 frames 9–50 and 140600 frames 244–248.
// The short timber strip overlooks a separate, lower passage. Only the
// visible portion is traversable; no destination has been established.
const north=11.2,outer=-53.94,inner=-56.55,railZ=30.88
const pitch=3.92, bend=north+4*pitch, pierFace=inner+.54
export function passageCut(y){
 return [inner-.13,-49.28,y-.13,y+3.44,north,31.02]
}
export function passageMove(x,z){
 if(z>=31.06||x< -56.69||x> -53.3)return null
 if(z<north+.42||z>railZ-.34||x>outer-.33)return false
 // Include body clearance at the reveals and projecting parapet.
 if(z<bend+.48&&Math.abs(z-north-Math.round((z-north)/pitch)*pitch)<.48&&x<pierFace+.24)return false
 if(z>bend-.47&&z<bend+1.13&&x>outer-.68)return false
 if(z>21.66&&z<22.99&&x<inner+1.01)return false
 if(z>26.98)return x> -56.52||z>27.96
 return x>inner+.5&&x<outer-.54
}
export function whitePassage(b,y,scene){
 const tile=0xe6e1d6,steel=0xb4b7b2,dark=0x77746a
 const box=(x,h,z,w,t,d,c)=>b(x,y+h,z,w,t,d,c)
 const len=railZ-north,z=(railZ+north)/2
 // Join to the white stair landing without a second coplanar slab.
 box((outer+inner)/2,-.091,(north+26.99)/2,outer-inner,.182,26.99-north,basementRiser)
 box((outer-55.8)/2,-.091,(26.99+railZ)/2,outer+55.8,.182,railZ-26.99,basementRiser)
 box(inner-.04,1.7,19.1,.17,3.4,15.8,tile)
 box((inner+outer)/2,3.33,z,outer-inner,.22,len,tile)
 box(outer,.42,z,.2,.84,len,tile)
 box(outer,.86,z,.25,.055,len,0xf2eee4)
 // 140832 30–39. A recessed stone skirting follows the short
 // dogleg beyond the column, with horizontal courses on both faces.
 function courses(x,start,end){
  const d=end-start,c=(start+end)/2
  box(x,.065,c,.019,.13,d,0x928f87)
  for(let i=0;i<11;i++)box(x,.134+i*.066,c,.009,.008,d,dark)
  for(let i=.09;i<d;i+=.19)box(x,.49,start+i,.011,.71,.008,dark)
 }
 courses(outer-.104,north,railZ)
 const face=outer-.42
 box(outer-.24,.42,bend+.55,.36,.84,.66,tile)
 box(outer-.26,.856,bend+.56,.385,.055,.67,0xf2eee4)
 courses(face-.005,bend+.22,bend+.88)
 box(outer-.26,.065,bend+.884,.32,.13,.016,0x928f87)
 for(let j=0;j<11;j++)box(outer-.26,.134+j*.066,bend+.884,.32,.008,.008,dark)
 box(outer-.24,.49,bend+.884,.008,.71,.01,dark)
 // 100416 02:14–02:42: the full exterior deck and its two
 // sloping guards now belong to dec18-route, not this level parapet.
 for(let i=1;i<104;i++)box(outer,.889,north+i*len/104,.247,.004,.005,0x898879)
 // Short level return beyond the corner column.
 for(const h of [1.04,1.25])box(outer,h,(bend+railZ)/2,.045,.045,railZ-bend,steel)
 for(let i=0;i<=20;i++)box(outer,1.057,bend+i*(railZ-bend)/20,i%5?.019:.043,.395,.025,steel)
 for(let j=0;j<=5;j++){
  const d=north+j*pitch
  // 140832 39–45. Open span over the outer parapet at the two
  // nearest classroom bays. Keep the overhead cross beams.
  for(const x of (j===5?[outer]:j===2||j===3?[inner]:[inner,outer])){
   const projection=x===inner&&j<=4?pierFace-inner-.2:0
   box(x+projection/2,1.65,d,.4+projection,3.3,.44,tile)
   const side=x===inner?x+.2+projection:x-.2
   box(side,.068,d,.021,.136,.44,0x928f87)
   for(let i=-2;i<=2;i++)box(side,1.7,d+i*.085,.012,3.12,.007,dark)
   for(let i=1;i<13;i++)box(side,i*.25,d,.012,.007,.44,dark)
   // Both faces are seen while turning back to the stair.
   const width=.4+projection,center=x+projection/2,divisions=Math.round(width/.081)
   for(const sign of [-1,1]){
    for(let i=1;i<divisions;i++)box(x-.2+i*width/divisions,1.65,d+sign*.222,.005,3.3,.008,dark)
    for(let i=1;i<13;i++)box(center,i*.25,d+sign*.223,width,.006,.008,dark)
    box(center,.067,d+sign*.224,width,.134,.018,0x928f87)
   }
   if(j===4&&x===inner){
    box(center,1.76,d+.233,.335,.59,.018,0x305e49)
    for(let k=0;k<4;k++)box(center-.105+.07*k,1.76,d+.245,.009,.424,.007,0xaab584)
    box(side+.013,1.13,d,.026,.122,.162,0xcac2a8)
    for(const dz of [-.035,.035])box(side+.029,1.13,d+dz,.008,.061,.047,0xf3e9d3)
   }
  }
  box((inner+outer)/2,3.12,d,outer-inner,.32,.43,tile)
  if(j===3){
   // Continuous sill and dark sliding lights before the purple cabinet.
   const center=d+1.96
   box(inner+.06,1.72,center,.09,1.5,3.46,0x445463)
   for(let k=-2;k<=2;k++)box(inner+.117,1.72,center+k*.856,.055,1.55,.044,tile)
   for(const h of [.96,2.48])box(inner+.126,h,center,.13,.055,3.49,tile)
   box(inner+.055,.49,center,.019,.96,3.48,0xf0eee3)
   box(inner+.066,.06,center,.023,.12,3.48,0x928f87)
   for(let k=0;k<16;k++)box(inner+.066,.12+k*.052,center,.007,.005,3.48,dark)
   for(let k=-8;k<=8;k++)box(inner+.067,.54,center+k*.197,.009,.84,.005,dark)
  }else if(j<3){
   box(inner+.055,1.19,d+1.06,.06,2.38,1.05,0x586364)
   for(const h of [.18,1.01,2.21])box(inner+.1,h,d+1.06,.05,.035,1.08,steel)
   box(inner+.095,1.83,d+2.64,.08,1.34,1.78,0x708182)
   box(inner+.15,1.83,d+2.64,.06,1.35,.052,tile)
  }
 }
 // The previous outer posts were in world coordinates and shifted
 // twice, leaving them suspended over the bend. The six outer piers
 // above already meet the parapet at local x=outer.
 for(let j=0;j<4;j++){
  const d=north+1.97+j*3.92
  box(inner+.16,2.92,d,.63,.43,3.92,tile)
  box(inner+.16,2.68,d,.65,.05,3.92,0xb3b19e)
 }
 box(inner+.39,.59,22.34,.74,1.18,.77,0x9857aa)
 for(let j=0;j<3;j++){
  box(inner+.77,.59,22.085+j*.255,.024,1.15,.248,0xd068d6)
  box(inner+.785,.99,22.155+j*.255,.009,.068,.022,steel)
 }
 // 140600 245–249 / 140832 11–14. Full-depth tiled return to
 // the beam. The vertical grille ends at the two inner reveals.
 const left=-55.48,right=-54.14,postLeft=-56.36
 const postCenter=(postLeft+left)/2
 box(postCenter,1.788,30.93,left-postLeft,3.576,.38,tile)
 for(let i=1;i<11;i++)box(postLeft+i*.08,1.788,31.123,.006,3.576,.007,dark)
 for(let i=1;i<15;i++)box(postCenter,i*.244,31.123,left-postLeft,.006,.007,dark)
 box(postCenter,.064,31.128,left-postLeft,.128,.019,0x88847b)
 box(-54.97,3.292,31.005,2.026,.56,.34,tile)
 box(-54.97,3.015,31.004,2.028,.032,.355,0xc4bdaa)
 const span=right-left,mid=(left+right)/2
 for(let j=0;j<=10;j++)box(left+j*span/10,.65,railZ,.016,1.16,.022,0xe4e4dc)
 for(const h of [.08,1.22])box(mid,h,railZ,span,.042,.038,0xe4e4dc)
 const metal=new MeshStandardMaterial({color:0xb2b7b8,metalness:.44,roughness:.28})
 const from=-55.806,to=-53.969,tubeZ=31.206
 for(const h of [1.39,1.85]){
  const handrail=new Mesh(new CylinderGeometry(.022,.022,to-from,16),metal)
  handrail.rotation.z=Math.PI/2
  handrail.position.set((from+to)/2,y+h,tubeZ)
  scene.add(handrail)
  for(const [x,z] of [[from,31.12],[to,31.02]]){
   box(x,h,(tubeZ+z)/2,.035,.038,tubeZ-z,steel)
   box(x,h,z+.012,.081,.087,.024,steel)
  }
 }
 // North wall of the landing, visible at the foot of the short stairs.
 box(-57.66,1.61,26.87,2.11,3.22,.22,tile)
 // 140832 18–23 and 121318 181–186. A single upper pane, a
 // waist rail and a low kick plate. Keep both notices clear of the frame.
 const door=-57.39
 box(door,1.21,27.006,1.03,2.42,.048,0x494b48)
 box(door,1.714,27.043,.886,1.288,.034,0x627583)
 box(door,.588,27.043,.886,.884,.034,0x485454)
 for(const x of [door-.474,door+.474])box(x,1.223,27.067,.063,2.43,.076,steel)
 for(const h of [.114,1.05,2.39])box(door,h,27.067,.954,.059,.073,steel)
 box(door,1.598,27.076,.328,.451,.022,0xe2ddcf)
 for(let i=0;i<5;i++)box(door,1.707-i*.045,27.089,.21,.007,.006,0xbeb9ad)
 box(door-.406,1.027,27.105,.068,.262,.052,tile)
 box(door-.406,1.027,27.145,.037,.183,.041,dark)
 box(door,.044,27.128,1.032,.088,.184,0x928f87)
 box(-56.694,2.08,27.04,.33,.139,.04,tile)
 box(-56.694,2.08,27.064,.24,.033,.01,dark)
 box(door,.009,27.43,.64,.018,.39,0x38383a)
 box(-58.329,1.757,27.016,.50,.934,.051,0x57564c)
 box(-58.329,1.757,27.046,.436,.867,.017,0xe2ddcb)
 for(let j=0;j<7;j++)box(-58.49+j*.052,1.76,27.058,.01,.57,.007,0xbab4a4)
 box(-59.01,1.811,27.009,.676,.729,.048,0x564b82)
 for(let j=0;j<6;j++)box(-59.01,2.039-j*.088,27.037,j===0?.32:.542,.011,.009,0xb2adc9)
 box(-58.804,1.063,27.052,.302,.26,.035,0xddd3c1)
 for(const x of [-58.88,-58.73])box(x,1.06,27.073,.044,.073,.012,0x87312d)
 // Folding desk has two runners and a low shelf.
 box(-58.391,.76,27.35,.655,.06,.54,0x9d7658)
 for(const x of [-58.67,-58.112]){
  box(x,.38,27.34,.038,.76,.057,steel)
  box(x,.04,27.34,.062,.07,.52,steel)
 }
 box(-58.391,.229,27.32,.578,.039,.356,steel)
 box(-58.391,.706,27.618,.608,.061,.026,0x624632)
 // Folding chair between the table and the foot of the handrail.
 box(-58.92,.43,27.42,.35,.042,.39,0x918673)
 box(-58.92,.718,27.26,.35,.18,.04,0x918673)
 for(const x of [-59.07,-58.77]){
  box(x,.56,27.26,.025,.52,.026,steel)
  for(const sign of [-1,1]){
   const leg=new Mesh(new CylinderGeometry(.014,.014,Math.hypot(.42,.34),8),metal)
   leg.rotation.x=sign*Math.atan2(.34,.42)
   leg.position.set(x,y+.21,27.42)
   scene.add(leg)
  }
 }
 for(const [x,lift] of [[-59.29,0],[-56.705,.19]]){
  const bottle=new Mesh(new CylinderGeometry(.077,.082,.618,16),new MeshStandardMaterial({color:0xa61e28}))
  bottle.position.set(x,y+lift+.337,27.184)
  scene.add(bottle)
  box(x,lift+.04,27.184,.165,.044,.167,0x433933)
  box(x,lift+.67,27.184,.068,.095,.064,0x373638)
  if(lift)box(x,lift+.058,27.09,.136,.082,.195,steel)
  box(x,lift+.72,27.184,.19,.058,.083,0x373638)
  box(x,lift+.39,27.267,.109,.23,.014,0xe0dbcd)
 }
}
