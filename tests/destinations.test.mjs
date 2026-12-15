import test from 'node:test'
import assert from 'node:assert/strict'
import {archipelago,book,genre,setting,startVoyage,storyOf,travel,worldLabel,worlds} from '../assets/voyage.js'
import {normalizeHaven} from '../assets/life.js'

const guest={stage:4,id:'sky',name:'青霜',trait:'好奇',study:[79,68,75],adultRoute:12}
const routes=[6,7,8,9]
const legacy={id:'sky',total:6,visited:Array(6).fill(true),
  run:{world:4,seed:102,choices:[1,3,0]},pin:{world:0,seed:125,choices:[3,3,2]}}
function fixture(){
  const whales=[structuredClone(guest)]
  return {whales,haven:normalizeHaven({voyages:[structuredClone(legacy)]},whales),tokenPool:4000000}
}
test('six-world passport keeps original IDs, current run and pin, remaining four start unexplored',()=>{
  assert.deepEqual(worlds.slice(0,6).map(w=>w[0]),['鲸落群岛','云梯港','深蓝回廊','纸灯小镇','逆流车站','星砂浅湾'])
  assert.deepEqual(routes.map(genre),['科幻','修仙','魔幻','二次元'])
  assert.equal(worlds.length,10)
  const s=fixture(),v=book(s.haven,'sky')
  assert.deepEqual(v.visited,[...legacy.visited,false,false,false,false])
  assert.deepEqual(v.pin,legacy.pin);assert.deepEqual(v.run,legacy.run)
  const original=storyOf(guest,legacy.pin)
  for(let j=0;j<4;j++){
    assert.equal(startVoyage(s,'sky',-1,1000000,6+j,j*268435456),'')
    assert.ok(routes.includes(v.run.world));assert.equal(v.visited[v.run.world],false)
    assert.ok(travel(s,'sky','auto',0).ending)
    assert.equal(v.visited.filter(Boolean).length,7+j)
    assert.deepEqual(storyOf(guest,v.pin),original)
  }
  assert.equal(s.tokenPool,0)
  const before=structuredClone(s)
  assert.ok(startVoyage(s,'sky',10,1000000,10,10))
  assert.deepEqual(s,before)
  assert.equal(archipelago([{...legacy,run:{...legacy.run,world:10}}],s.whales).length,0)
})
test('each new setting has three distinct decisions, four responses per decision, six encounters and five reachable endings',()=>{
  const questions=new Set(),allEndings=new Set()
  for(const world of routes){
    const d=setting(world),found=new Set(),encounters=new Set()
    assert.ok(worldLabel(world).includes(d.genre))
    for(const [q,answers] of d.chapters){
      questions.add(q)
      assert.equal(new Set(answers.map(a=>a[0])).size,4)
    }
    for(let seed=0;seed<8;seed++)for(let n=0;n<64;n++){
      const choices=[n>>4,(n>>2)&3,n&3]
      const result=storyOf(guest,{world,seed,choices})
      const get=age=>result.events.find(e=>e.age===age).text
      assert.ok(get(18).includes(d.rule));assert.ok(get(20).includes(d.token))
      assert.ok(get(51).includes(d.chapters[0][1][choices[0]][2]))
      assert.ok(get(51).startsWith(d.turning[choices[1]]))
      assert.equal(get(76),d.finale)
      assert.ok(get(80).includes(result.ending[1]))
      assert.ok(result.events.every(e=>!e.text.includes('undefined')))
      const events=[get(26),get(43),get(64)]
      assert.equal(new Set(events).size,3)
      events.forEach(e=>encounters.add(e))
      found.add(result.ending[0]);allEndings.add(result.ending[0])
    }
    assert.equal(encounters.size,6)
    assert.equal(found.size,5)
  }
  assert.equal(questions.size,12);assert.equal(allEndings.size,20)
})
test('resume manual or automatic simulation with identical choices, scores and events after round trip',()=>{
  for(const world of routes){
    const s=fixture()
    assert.equal(startVoyage(s,'sky',world,1000000,6,42),'')
    const a=travel(s,'sky',0,0)
    assert.equal(a.ask,setting(world).chapters[1][0])
    const restored=JSON.parse(JSON.stringify(s))
    restored.haven=normalizeHaven(restored.haven,restored.whales)
    assert.deepEqual(storyOf(guest,book(restored.haven,'sky').run),a)
    assert.deepEqual(travel(s,'sky','auto',1),travel(restored,'sky','auto',1))
    assert.deepEqual(book(restored.haven,'sky').pin,legacy.pin)
    assert.equal(restored.tokenPool,3000000)
  }
})

