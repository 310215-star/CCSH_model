const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const page=await browser.newPage({viewport:{width:900,height:650}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error'&&/shader|WebGLProgram|feedback loop/i.test(m.text()))errors.push(m.text())})
  await require('./movement-page.cjs')(page,`
   import {findEntrances,roomCenter} from './game/world.js'
   const sampledDoors=findEntrances(walker,roofs,X,Z)
   window.chaseProbe={
    door:()=>sampledDoors[0],
    count:()=>sampledDoors.length+' / '+[0,1,2,3,4].map(f=>sampledDoors.filter(d=>d.deck===f).length).join(','),
    place:p=>{x=p.x;z=p.z;deck=p.deck;active=null;lookout=0},
    room:i=>({...roomCenter(i),z:roomCenter(i).z+3.1}),
    state:()=>({x,z,deck}),
    tick:()=>game.update(.016,{x,z,deck,y:walkHeight(),yaw})
   }
  `)
  await page.goto('file://'+process.cwd()+'/index.html',{timeout:90000})
  await page.locator('#chaseStart').click({timeout:90000})
  await page.waitForSelector('#chaseHud')
  assert.equal(await page.locator('#chaseHealth').textContent(),'♥♥♥')
  const door=await page.evaluate(()=>chaseProbe.door())
  assert.ok(door)
  const doorCount=await page.evaluate(()=>chaseProbe.count())
  console.log('可進入的遊戲教室數量及樓層',doorCount)
  assert.ok(parseInt(doorCount)>=20,'可進入的遊戲教室數量 '+doorCount)
  await page.evaluate(d=>{chaseProbe.place(d);chaseProbe.tick()},door)
  await page.keyboard.press('e')
  assert.ok((await page.evaluate(()=>chaseProbe.state())).deck>=20)
  await page.evaluate(()=>{const d=chaseProbe.state().deck;chaseProbe.place(chaseProbe.room(d-20));chaseProbe.tick()})
  await page.keyboard.press('e')
  assert.equal((await page.evaluate(()=>chaseProbe.state())).deck,door.deck)
  await page.keyboard.press('Escape')
  assert.ok(await page.locator('#chaseDialog').isVisible())
  await page.locator('#chaseExit').click()
  assert.ok(await page.locator('#chaseStart').isVisible())
  assert.deepEqual(errors,[])
  console.log('鬼抓人啟動、教室進出、暫停與返回測試通過')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
