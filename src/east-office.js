// 123342 01:56.5–02:02.5. Looking south from the stairs, the red
// riser is to the right (west). Room interiors are shallow sightlines.
export const officeCut=[42.72,48.17,7.395,10.6,34.55,38.45]
export function officeLanding(box,y){
 const stone=0x9c9990,frame=0xb1b6bb,red=0xb42430,white=0xe3e1d9
 const b=(x,h,z,w,t,d,c)=>box(x,y+h,z,w,t,d,c)
 const wall=(l,r)=>b((l+r)/2,1.52,34.64,r-l,3.04,.16,stone)
 wall(39,42.72);wall(43.86,45.66);wall(47.75,48.2)
 for(let j=1;j<=6;j++)b(44.76,.43*j,34.555,1.8,.009,.012,0x77736d)
 for(const [l,r] of [[42.72,43.86],[45.66,47.75]]){
  b((l+r)/2,2.83,34.64,r-l,.42,.16,stone)
  b((l+r)/2,2.415,34.635,r-l,.395,.052,0xc1c7b0)
  for(const h of [2.19,2.61])b((l+r)/2,h,34.63,r-l,.052,.095,frame)
  for(const x of [l,r])b(x,1.31,34.63,.06,2.62,.11,frame)
  b((l+r)/2,.012,34.62,r-l,.024,.19,frame)
 }
 // Fixed frosted panel and an inward-open leaf on the east jamb.
 for(const open of [false,true]){
  function panel(d,h,w,t,c){
   if(open)b(47.68,h,34.68+d,.056,t,w,c)
   else b(45.69+d,h,34.64,w,t,.056,c)
  }
  panel(.482,1.09,.936,2.12,0xbec2a6)
  for(const d of [.021,.943])panel(d,1.09,.055,2.18,frame)
  for(const h of [.044,.6,.94,2.15]){
   if(open)b(47.68,h,35.162,.092,.066,.96,frame)
   else b(46.172,h,34.64,.96,.066,.092,frame)
  }
 }
 b(46.54,1.08,34.577,.13,.035,.081,frame)
 b(47.614,1.05,35.45,.105,.05,.128,frame)
 b(42.91,1.22,34.59,.32,1.91,.055,white)
 for(let j=0;j<9;j++)b(42.91,1.93-j*.134,34.556,.242,.018,.012,j<2?red:0x737476)
 b(44.35,1.51,34.424,.093,3.02,.093,red)
 for(const h of [.47,1.49,2.56])b(44.35,h,34.44,.122,.06,.17,0x8b2431)
 b(44.84,.922,34.422,.76,1.39,.247,0xe6e8e6)
 b(44.84,1.355,34.294,.738,.015,.013,0x747877)
 for(const x of [44.64,45.04])b(x,1.49,34.28,x<44.8?.132:.076,x<44.8?.132:.076,.042,red)
 b(44.85,1.11,34.285,.341,.085,.033,red)
 b(44.84,1.91,34.54,.43,.28,.055,white)
 for(const x of [44.74,44.94])b(x,1.93,34.509,.055,.125,.014,x<44.8?red:0x49576a)
 // Visible depth only. No assumption of a through route behind the doors.
 b(45.445,-.034,36.51,5.45,.068,3.88,0x917c62)
 b(45.445,3.06,36.51,5.45,.12,3.88,white)
 b(45.445,1.5,38.4,5.45,3,.1,0xbeb8a5)
 for(const x of [42.76,48.12])b(x,1.5,36.52,.08,3,3.86,white)
 // Near desk is visible diagonally through the west opening.
 b(43.15,.38,35.89,.61,.73,1.47,0xb6ab91)
 b(43.15,.77,35.89,.68,.055,1.52,0xd5d3bc)
 for(let j=0;j<4;j++)b(43.15,.18+j*.14,35.146,.56,.012,.019,0x625746)
 b(43.14,1.01,35.62,.052,.47,.057,0x3c3e3d)
 b(43.14,1.21,35.62,.51,.32,.054,0x3c3e3d)
 for(const x of [43.84,45.56,47.16]){
  b(x,.38,36.97,1.24,.73,.63,0xb29e79)
  b(x,.77,36.97,1.33,.054,.73,0xdad3bf)
  b(x,.99,36.94,.062,.4,.07,0x393839)
  b(x,1.18,36.94,.584,.32,.048,0x373839)
  for(let i=0;i<4;i++)b(x+.28,.16+i*.154,36.636,.38,.012,.024,0x635948)
  for(let j=0;j<5;j++)b(x-.51+j*.061,1.02,36.96,.055,.44,.27,j%2?0x59776a:0x888b86)
 }
}
