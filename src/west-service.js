// 121318 frames 57–85, reversed in 140832 frames 127–145.
// Local u increases eastward. The pier separates the two basins.
export function westService(face,p,depth){
 const stone=0x9c9990,dark=0x55534e,metal=0xb1b6bb
 const b=(u,y,v,w,h,d,c=stone)=>face(p+u,y,depth-v,w,h,d,c)
 function tap(u,y,v){
  b(u,y,v+.08,.045,.045,.18,metal)
  b(u,y-.04,v+.16,.045,.11,.04,metal)
  b(u,y+.05,v+.06,.09,.023,.03,metal)
 }
 // 121318 48–68: three open racks continue across the floor band.
 // Work from the glazing face rather than the edge of the railing.
 const cabinet=0xcebfa1
 for(const u of [2.91,4.57,6.23]){
  b(u,.31,depth-.399,1.63,.55,.038,0x827968)
  for(const side of [-1,1])b(u+side*.81,.32,depth-.56,.04,.566,.36,cabinet)
  for(let k=0;k<=3;k++){
   b(u,.063+k*.18,depth-.56,1.65,.031,.36,cabinet)
   b(u,.063+k*.18,depth-.746,1.65,.026,.016,0xeee3cd)
   if(k<3)b(u,.084+k*.18,depth-.55,1.56,.009,.31,0x87785e)
  }
  for(const dx of [-.74,.74])b(u+dx,.051,depth-.54,.06,.073,.28,dark)
 }
 b(1.49,.91,depth-.337,.39,.16,.086,0xede8da)
 b(1.72,.91,depth-.36,.062,.17,.06,dark)
 // 121318 62–76. Continuous deep trough with an open pair of bays.
 b(1.89,1.03,.206,2.7,.93,.134)
 b(1.89,.591,.543,2.65,.076,.55)
 b(1.89,.636,.54,2.48,.018,.515,0x454440)
 b(1.89,.718,.836,2.7,.32,.087)
 b(1.89,.88,.836,2.7,.012,.091,0xbdbab0)
 b(1.89,.426,.278,2.42,.054,.053,metal)
 b(2.51,.351,.44,.065,.4,.065,metal)
 b(1.24,.351,.44,.065,.4,.065,metal)
 b(1.89,.085,.539,2.77,.092,.73)
 b(1.89,.142,.53,2.54,.025,.59,dark)
 b(1.89,.34,.23,2.59,.43,.075,0x48453d)
 for(const u of [.595,1.89,3.185]){
  const divider=u===1.89
  b(u,divider?.345:.498,.54,.11,divider?.46:.76,.66)
 }
 for(const u of [1.06,1.89,2.72])tap(u,1.018,.274)
 for(const [u,w,h,color] of [[1.54,.31,.19,0xd4d9d8],[1.87,.22,.27,0xb9bbae],[2.21,.38,.226,0xa5c5cb],[2.64,.4,.2,0x98bdca]]){
  b(u,1.33,.28,w,h,.015,color)
  for(const dy of [-.037,.031])b(u,1.33+dy,.29,w*.77,.017,.01,0x526e87)
 }
 for(const [u,v,h,color] of [[.6,.41,.22,0x323443],[.6,.565,.17,0xedeee4],[3.18,.46,.236,0xd8be53],[3.18,.61,.196,0xdd5928]]){
  b(u,.878+h/2,v,.084,h,.095,color)
  b(u+.043,.878+h*.47,v,.006,h*.51,.063,0xe5dfcf)
  b(u,.9+h,v,.039,.055,.04,0xdcd8d1)
  b(u,.931+h,v+.016,.039,.018,.088,0x49454a)
 }
 // Separate floor-level mop sink beyond the column.
 // 140832 136–146: recessed low basin on a plinth before the pier.
 b(-.79,.65,.17,1.24,1.3,.15)
 b(-.79,.056,.51,1.3,.112,.79,0xbdbab0)
 b(-.79,.13,.51,1.08,.04,.52,dark)
 b(-.79,.305,.784,1.21,.4,.09)
 for(const u of [-1.35,-.23])b(u,.305,.5,.09,.4,.55)
 tap(-.82,.805,.245)
 for(const [y,h,r] of [[1.63,3.19,.087],[.42,.06,.112],[1.73,.06,.112],[2.92,.06,.112]])
  b(-.232,y,.138,r,h,r,0xe4e1d7)
 for(const y of [.52,1.17,1.82,2.47])b(.16,y,.09,.686,.012,.696,0x726d66)
 b(.16,.095,.09,.699,.128,.704,0x807e79)
}

// 100912 #577–600. First wash bay encountered from the reading room.
// Origin at the pier carrying the broom clips. Positive v faces the windows.
export function readingWash(face,p,depth){
 const stone=0x9c9990,steel=0x969798,white=0xe4e3dc,ink=0x57575b
 const b=(u,y,v,w,h,d,c=stone)=>face(p+u,y,depth-v,w,h,d,c)
 // The handrail ends against the high stone return before the column.
 b(.89,.665,0,.99,1.33,.19)
 b(.89,1.345,0,1.01,.045,.205)
 for(const h of [.48,1.02,1.56,2.1,2.64])b(.16,h,.09,.687,.011,.698,0x767473)
 b(.51,.94,.19,.32,.09,.11,ink)
 for(let i=0;i<3;i++){
  const x=.426+i*.087
  b(x,.79,.246,.032,1.44-i*.134,.034,[0x82363b,0x794064,ink][i])
  b(x,.094,.25,.08,.126,.11,0x514740)
  b(x,.94,.26,.059,.046,.06,steel)
 }
 // Deep open-front basin with a central support, supply pipe and two taps.
 b(-.34,.665,0,.32,1.33,.19)
 b(-1.8,.069,.48,2.64,.074,.91)
 b(-1.8,.355,.159,2.56,.53,.092,0x464644)
 b(-1.8,.61,.51,2.62,.095,.78)
 b(-1.8,.66,.52,2.42,.018,.56,0x555755)
 b(-1.8,.759,.868,2.62,.272,.107)
 b(-1.8,.331,0,2.62,.662,.19)
 b(-1.8,1.074,.054,2.62,.824,.09)
 b(-1.8,1.046,.163,2.62,.88,.129)
 for(const x of [-3.06,-1.8,-.54]){
  const top=x===-1.8?.57:.89
  b(x,(top+.1)/2,.51,.103,top-.1,.79)
 }
 for(const x of [-2.37,-1.25]){
  b(x,.332,.365,.073,.46,.073,steel)
  b(x,1.054,.325,.042,.043,.23,steel)
  b(x,1.014,.43,.043,.106,.04,steel)
  b(x,1.108,.281,.106,.028,.04,steel)
  b(x+.13,1.322,.235,.31,.201,.012,white)
  b(x+.13,1.354,.244,.23,.033,.009,0x548297)
  b(x+.13,1.277,.244,.17,.021,.009,0xa26d50)
 }
 for(const [x,y,v,c] of [[-2.94,.668,.36,0xbac94e],[-2.74,.668,.39,white],[-.54,.89,.56,white],[-2.71,.108,.71,white],[-2.55,.108,.7,0xceae7c]]){
  b(x,y+.108,v,.09,.211,.099,c)
  b(x,y+.23,v,.048,.046,.049,steel)
  b(x,y+.261,v+.02,.034,.024,.085,0x4a596b)
 }
 // #582–591. White cubbies end immediately before the glazed door.
 for(let i=0;i<4;i++)b(-3.83+i*.86,.41,depth-.586,.036,.76,.425,white)
 for(let i=0;i<=3;i++)b(-2.54,.049+i*.245,depth-.586,2.61,.032,.425,white)
 b(-2.54,.42,depth-.393,2.6,.73,.03,0xb4b7b7)
 b(-2.54,.807,depth-.58,2.64,.027,.45,0xb8b4ab)
 for(let i=0;i<4;i++){
  const x=-4.21+i*.287
  b(x,.17,.32,.222,.308,.235,0x834d39)
  for(let j=0;j<6;j++)b(x+.087*Math.cos(j*2.4),.43+j*.028,.32+.07*Math.sin(j*2.4),.077,.29,.073,j%2?0x54703f:0x788c4b)
 }
}
