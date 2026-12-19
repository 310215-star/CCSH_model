import {removeExactCopies} from "../core/geometry-audit.js"

export function buildFinalize({crown,apronBeds,batches,finish,walls}){
 for(const u of [16,29])for(let i=-2;i<=2;i++)crown(u+i*.46,1.53,-24.8,.47)
 for(const x of apronBeds)for(const [z,h] of [[-23.03,1.015],[-25.01,1.56]]){
  for(let j=-1;j<=1;j++)crown(x,h+.302,z+j*.49,.51)
 }
 removeExactCopies(batches,finish.mats)
 finish.bakeContacts(walls)
}
