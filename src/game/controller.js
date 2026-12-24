import {Pursuit,RULES,distance} from './pursuit.js'
import {ROOM,roomCenter,findEntrances,gameWorld} from './world.js'

export function chaseGame({scene,walker,roofs,X,Z,mood,getPlayer,setPlayer,spawn}){
 const el=document.createElement('section')
 el.id='chaseUI'
 el.innerHTML=`
 <button id="chaseStart">鬼抓人 · 開始</button>
 <div id="chaseHud" hidden>
  <div class="chaseTitle">血月校園 <span id="chaseTime"></span></div>
  <div id="chaseHealth" aria-label="生命值"></div>
  <div id="chaseStatus"></div>
  <div id="chaseGuide"></div>
  <button id="chasePause">暫停</button>
  <button id="chaseUse">互動 · E</button>
 </div>
 <div id="chaseShade" hidden></div>
 <div id="chaseDialog" hidden role="dialog" aria-modal="true">
  <article><h1 id="chaseHeading"></h1><p id="chaseMessage"></p>
   <button id="chaseAgain"></button><button id="chaseExit">回到漫遊</button>
  </article>
 </div>`
 document.body.append(el)
 const $=id=>el.querySelector('#chase'+id)
 let enabled=false,paused=false,ended=false,world,doors=[],pursuit,items=[],boards=[]
 let hp=3,time=0,boost=0,stun=0,immune=0,notice='',noticeTime=0,spawnClock=0
 let nearestAction=null
 const same=(a,b)=>a.deck===b.deck
 const planar=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
 function tell(text){notice=text;noticeTime=3}
 function prepare(){
  if(world)return
  doors=findEntrances(walker,roofs,X,Z)
  world=gameWorld(scene,doors)
  for(let i=0;i<9;i++){
   const p=world.pallet.clone();world.root.add(p);p.visible=false
   boards.push({mesh:p,door:doors[Math.floor(i*doors.length/9)],state:'up',timer:0})
  }
  world.root.updateMatrixWorld(true)
 }
 function newItem(){
  const d=doors[Math.floor(Math.random()*doors.length)]
  if(!d)return
  const spots=[[1.6,0],[-1.6,0],[0,1.7],[0,-1.7]]
  for(const [a,b] of spots.sort(()=>Math.random()-.5)){
   const x=d.x+a,z=d.z+b,r=walker.resolve(d.deck,null,x,z,x,z)
   if(!r||r.deck!==d.deck||r.active!==null)continue
   if(items.some(p=>p.live&&same(p,d)&&Math.hypot(p.x-x,p.z-z)<2))continue
   let item=items.find(p=>!p.live)
   if(!item){
    const mesh=world.pickup.clone();world.root.add(mesh)
    item={mesh};items.push(item)
   }
   const kind=Math.random()<.55?'boost':'stun'
   Object.assign(item,{x,z,y:walker.height(d.deck,null,x,z),deck:d.deck,kind,live:true})
   item.mesh.children[0].material=world.gem.material.clone()
   if(kind==='stun'){item.mesh.children[0].material.color.setHex(0x8f9dff);item.mesh.children[0].material.emissive.setHex(0x393d87)}
   item.mesh.visible=true
   return
  }
 }
 function start(){
  prepare()
  if(!doors.length)return
  enabled=true;paused=ended=false;hp=3;time=boost=stun=immune=spawnClock=0
  items.forEach(p=>{p.live=false;p.mesh.visible=false})
  boards.forEach(b=>{b.state='up';b.timer=0})
  setPlayer(spawn,0,0)
  const p=getPlayer()
  pursuit=new Pursuit({...p,z:p.z+3},p)
  for(let i=0;i<8;i++)newItem()
  mood(true);document.body.classList.add('chasing')
  $('Start').hidden=true;$('Hud').hidden=false;$('Dialog').hidden=true;$('Shade').hidden=false
  tell('撐過 3 分鐘。靠近門框、木板或道具後按 E。')
 }
 function stop(){
  enabled=paused=ended=false
  if(world)world.root.visible=false
  setPlayer(spawn,0,.27)
  mood(false);document.body.classList.remove('chasing')
  document.body.classList.remove('danger','hit')
  $('Start').hidden=false;$('Hud').hidden=true;$('Shade').hidden=true;$('Dialog').hidden=true
 }
 function dialog(title,message,label,action){
  $('Heading').textContent=title;$('Message').textContent=message
  $('Again').textContent=label;$('Again').onclick=action;$('Dialog').hidden=false
 }
 function pause(){
  if(!enabled||ended)return
  paused=!paused
  if(paused)dialog('遊戲暫停','追逐已暫停。','繼續',pause)
  else $('Dialog').hidden=true
 }
 function finish(win){
  ended=true
  dialog(win?'逃過血月':'追逐結束',win?'你撐過了三分鐘。':'三格生命已耗盡，再試一次。','重新開始',start)
 }
 function actionAt(p){
  const found=[]
  for(const d of doors)if(same(d,p)&&Math.abs(d.y-p.y)<.8&&planar(d,p)<1.9)found.push({type:'door',obj:d,dist:planar(d,p)})
  if(p.deck>=ROOM){const c=roomCenter(p.deck-ROOM),d={...c,z:c.z+3.1}
   if(planar(d,p)<1.5)found.push({type:'exit',obj:doors[p.deck-ROOM],dist:planar(d,p)})
  }
  for(const i of items)if(i.live&&same(i,p)&&Math.abs(i.y-p.y)<.8&&planar(i,p)<1.5)found.push({type:'item',obj:i,dist:planar(i,p)})
  for(const b of boards)if(b.state==='up'&&same(b.door,p)){
   const d=Math.hypot(b.door.x+1.5-p.x,b.door.z-p.z)
   if(d<1.5&&Math.abs(b.door.y-p.y)<.8)found.push({type:'board',obj:b,dist:d})
  }
  return found.sort((a,b)=>a.dist-b.dist)[0]||null
 }
 function interact(){
  if(!enabled||paused||ended)return
  const before=getPlayer(),a=actionAt(before)
  if(!a)return
  if(a.type==='door'||a.type==='exit'){
   const d=a.obj,c=roomCenter(d.id)
   if(a.type==='door')setPlayer({...c,z:c.z+2.6},0,0)
   else setPlayer({...d},Math.PI,0)
   pursuit.record(before);pursuit.record(getPlayer(),true)
   tell(a.type==='door'?'進入教室 · 往入口可返回':'已回到走廊')
  }else if(a.type==='item'){
   const i=a.obj;i.live=false;i.mesh.visible=false
   if(i.kind==='boost'){boost=6;tell('疾跑加成 · 6 秒')}
   else {stun=5;tell('怪物暈眩 · 5 秒')}
  }else{
   const b=a.obj;b.state='down';b.timer=0
   if(same(b.door,pursuit.position)&&planar(b.door,pursuit.position)<3){stun=3;tell('木板命中 · 怪物暈眩')}
   else tell('木板已放下 · 暫時阻擋怪物')
  }
 }
 function update(dt,p){
  if(!enabled)return
  if(!paused&&!ended){
   time+=dt;boost=Math.max(0,boost-dt);immune=Math.max(0,immune-dt)
   noticeTime=Math.max(0,noticeTime-dt);spawnClock+=dt
   if(spawnClock>12){spawnClock=0;newItem()}
   pursuit.record(p)
   if(stun>0)stun=Math.max(0,stun-dt)
   else pursuit.advance(dt,(a,b)=>{
    const board=boards.find(q=>q.state==='down'&&same(q.door,b)&&
     Math.abs(q.door.y-b.y)<1&&planar(q.door,b)<1.65)
    if(!board)return false
    board.timer+=dt
    if(board.timer>2.2){board.state='broken';return false}
    return true
   })
   if(same(p,pursuit.position)&&distance(p,pursuit.position)<1.05&&immune===0){
    hp--;immune=3;stun=3;tell('被抓到了 · 生命減一')
   }
   if(hp<=0||time>=RULES.duration)finish(hp>0)
  }
  const m=pursuit.position
  world.root.visible=true
  world.monster.position.set(m.x,m.y,m.z)
  const next=pursuit.queue[0]
  if(next&&!next.jump)world.monster.rotation.y=Math.atan2(m.x-next.x,m.z-next.z)
  world.monster.rotation.z=stun>0?.15*Math.sin(time*9):.035*Math.sin(time*8)
  world.monster.position.y+=stun>0?0:.05*Math.abs(Math.sin(time*9))
  world.monster.updateMatrixWorld(true)
  for(const b of boards){
   const d=b.door;if(!d)continue
   b.mesh.visible=b.state!=='broken'
   b.mesh.position.set(d.x+1.5,d.y,d.z)
   b.mesh.rotation.z=b.state==='down'?Math.PI/2:0
   b.mesh.updateMatrixWorld(true)
  }
  for(const i of items)if(i.live){
   i.mesh.position.set(i.x,i.y+1.18+.14*Math.sin(time*3),i.z)
   i.mesh.rotation.y=time*1.8;i.mesh.updateMatrixWorld(true)
  }
  world.lamp.position.set(p.x,p.y+2.6,p.z)
  world.lamp.intensity=p.deck>=ROOM?12:0;world.lamp.updateMatrixWorld(true)
  const left=Math.max(0,Math.ceil(RULES.duration-time))
  $('Time').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')
  $('Health').textContent='♥'.repeat(hp)+'♡'.repeat(3-hp)
  $('Status').textContent=noticeTime>0?notice:boost>0?'疾跑加成中':stun>0?'怪物暈眩中':'保持移動，尋找道具與木板'
  const dist=distance(p,m)
  const target=p.deck>=ROOM?{...roomCenter(p.deck-ROOM),z:roomCenter(p.deck-ROOM).z+3.1}:
   doors.filter(d=>same(d,p)).sort((a,b)=>planar(a,p)-planar(b,p))[0]
  let guide=''
  if(target){
   const angle=Math.atan2(target.x-p.x,p.z-target.z)+(p.yaw||0)
   const arrow=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(angle/(Math.PI/4))%8+8)%8]
   guide=(p.deck>=ROOM?'出口 ':'教室 ')+arrow+' '+Math.round(planar(target,p))+' m　·　'
  }
  $('Guide').textContent=guide+(same(p,m)?'怪物 '+Math.round(dist)+' m':'怪物在其他區域')
  nearestAction=actionAt(p)
  $('Use').hidden=!nearestAction
  const names={door:'進入教室',exit:'離開教室',item:nearestAction?.obj.kind==='boost'?'拾取疾跑道具':'拾取暈眩道具',board:'放下木板'}
  if(nearestAction)$('Use').textContent=names[nearestAction.type]+' · E'
  document.body.classList.toggle('danger',dist<5&&same(p,m))
  document.body.classList.toggle('hit',immune>0)
 }
 $('Start').onclick=start;$('Exit').onclick=stop;$('Pause').onclick=pause;$('Use').onclick=interact
 return {start,stop,pause,interact,update,get enabled(){return enabled},get frozen(){return enabled&&(paused||ended)},get boost(){return boost>0}}
}
