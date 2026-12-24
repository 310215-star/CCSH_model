export const RULES={duration:180,monsterSpeed:7.1,walkSpeed:4.8,runSpeed:5.8,boostSpeed:8.6}
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z,a.y-b.y)
const copy=p=>({x:p.x,z:p.z,y:p.y,deck:p.deck})

// Follow the player's recorded route through the same corridors and portals.
export class Pursuit{
 constructor(spawn,player){this.position=copy(spawn);this.queue=[copy(player)];this.last=copy(player)}
 record(p,jump=false){
  if(jump||distance(p,this.last)>.38){
   this.queue.push({...copy(p),jump})
   this.last=copy(p)
  }
 }
 advance(dt,blocked){
  let remaining=RULES.monsterSpeed*dt
  while(this.queue.length&&remaining>0){
   const next=this.queue[0],p=this.position
   if(blocked(p,next))break
   if(next.jump){this.position=copy(next);this.queue.shift();continue}
   const d=distance(p,next)
   if(d<=remaining){this.position=copy(next);this.queue.shift();remaining-=d}
   else{
    const t=remaining/d
    for(const k of ['x','z','y'])p[k]+=(next[k]-p[k])*t
    remaining=0
   }
  }
 }
}
