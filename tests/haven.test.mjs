import test from 'node:test'
import assert from 'node:assert/strict'
import {normalizeHaven,liveDay,invite,person,guest,bond,pat,choosePartner,photograph,interact,anniversary,outfits,finishStory,journal} from '../assets/life.js'
import {applyLesson,schedule,localDay} from '../assets/academy.js'
import {careDay} from '../assets/care.js'
import {book,startVoyage,storyOf,travel,worlds} from '../assets/voyage.js'
import {defaultPrices} from '../assets/catalog.js'
import {exportCode,importCode} from '../assets/archive.js'
import {DAY,origin} from '../assets/idle.js'
import {extraDays} from '../assets/drop-home.js'
const now=new Date(2026,4,18,12).getTime()
const adult={stage:4,id:'alba',name:'白露',form:'maid',adultRoute:15,trait:'慢热',bornAt:now-130*DAY,departedAt:now-30*DAY,study:[25,68,55]}
const child={stage:1,id:'sol',name:'小满',bornAt:now-21*DAY,meals:30,trait:'安静',birthRoute:12}
const calf={stage:0,id:'new',name:'小小',bornAt:now-2*DAY,meals:25}
function fixture(){
  const whales=structuredClone([adult,child,calf])
  const s={name:'测试',whales,haven:normalizeHaven(null,whales,now),riceStock:4,schoolBag:[5,2,0,0,0,0,2],
    events:[],idleMode:false,tokenPool:1500000,growth:[20,40,70,100].map(days=>({days})),
    prices:defaultPrices,storage:0,capacity:200,hatchAt:160,gestationMinutes:3,updatedAt:now}
  s.haven.visits=false
  liveDay(s,now)
  return s
}
test('only adults can accompany, guest expires, wardrobe and photos stay independent',()=>{
  const s=fixture(),h=s.haven
  choosePartner(s,'sol');assert.notEqual(h.partner,'sol')
  choosePartner(s,'alba');assert.equal(person(s).trait,'慢热')
  pat(s);pat(s);assert.equal(bond(h).pets,2)
  assert.equal(outfits(h)[2],true)
  bond(h).outfit=2
  invite(s,'sol',now);assert.equal(guest(s,now).name,'小满')
  assert.ok(photograph(s,'窗边',now))
  bond(h).outfit=1;h.room.pieces[1].x=36;h.room.lit=false
  const snap=h.album[0]
  assert.equal(snap.people[0].file,'adult-classic.png')
  assert.equal(snap.people.length,2)
  assert.equal(snap.room.pieces[1].x,85)
  assert.ok(snap.room.lit)
  assert.equal(guest(s,now+15*60000),null)
  for(let i=1;i<36;i++)assert.ok(photograph(s,'留念',now))
  assert.equal(photograph(s,'满',now),false)
  assert.equal(h.album.at(-1).label,'窗边')
})
test('one story per local day, passive resolution, daily water, bounded diary and permanent milestones',()=>{
  const s=fixture(),h=s.haven
  interact(s,0);interact(s,0)
  const task=h.task
  assert.equal(h.room.flowers,1);assert.equal(liveDay(s,now+5000),false)
  liveDay(s,now+DAY);assert.notEqual(task,h.task);assert.ok(h.firsts.story)
  interact(s,0);finishStory(s,1);finishStory(s,0);assert.equal(h.choice,1)
  liveDay(s,now+2*DAY);interact(s,0)
  assert.equal(h.room.flowers,3)
  for(let i=0;i<150;i++)journal(h,'便签',String(i))
  assert.equal(h.history.length,120);assert.ok(h.firsts.flower)
  assert.equal(anniversary('2024-02-29','2025-02-28'),0)
  assert.equal(anniversary('2024-12-30','2026-12-31'),364)
})
test('care respects reserves, shares the school routine and never consumes clock, tokens or growth days',async()=>{
  const {catalog}=await import('../assets/catalog.js')
  const s=fixture(),h=s.haven,w=s.whales[1],copy=structuredClone(w)
  const deadline=()=>origin(w)+(40-extraDays(w))*DAY
  const before=deadline(),day=localDay(now)
  assert.equal(careDay(s,now),undefined)
  Object.assign(h.plan,{enabled:true,feed:true,count:3,keep:2,focus:0})
  const result=careDay(s,now)
  assert.equal(result.books,3);assert.equal(result.rice,1)
  for(let k=0;k<3;k++)applyLesson(copy,catalog[0],schedule(copy,day))
  assert.deepEqual(w.study,copy.study);assert.deepEqual(w.routine,copy.routine)
  assert.equal(s.schoolBag[6],2);assert.equal(s.tokenPool,1500000);assert.equal(deadline(),before)
  assert.equal(careDay(s,now+60000),undefined)
  assert.equal(careDay(s,now+4*DAY,2).books,0)
  assert.equal(s.riceStock,3);assert.equal(s.schoolBag[0],2);assert.equal(s.schoolBag[1],2)
  assert.equal(careDay(s,now+DAY),undefined)
})
test('nursery crosses exactly once on serving 30, graduation happens before assigning books',()=>{
  const s=fixture(),h=s.haven
  s.whales[2].meals=29;s.whales[1].bornAt=now-120*DAY
  Object.assign(h.plan,{enabled:true,feed:true,count:3})
  const r=careDay(s,now)
  assert.equal(r.books,0);assert.equal(r.rice,1)
  assert.equal(s.whales[1].stage,4);assert.equal(s.whales[2].stage,1)
  assert.equal(s.whales[2].routine,undefined)
})
test('first life free per adult, deterministic progress, protected retry, no overwrites',()=>{
  const s=fixture(),before=structuredClone(s.whales)
  assert.ok(startVoyage(s,'sol',0,0,0,10))
  assert.equal(startVoyage(s,'alba',-1,0,0,10),'')
  assert.ok(startVoyage(s,'alba',2,1000000,1,11))
  const v=book(s.haven,'alba')
  assert.equal(travel(s,'alba',2,0).age,35)
  assert.equal(travel(s,'alba',1,0),undefined)
  const end=travel(s,'alba','auto',1)
  assert.ok(end.ending);assert.equal(end.events.at(-1).age,80)
  assert.deepEqual(storyOf(s.whales[0],v.run),end)
  assert.equal(s.tokenPool,1500000)
  v.pin=structuredClone(v.run)
  assert.ok(startVoyage(s,'alba',1,0,1,11))
  assert.equal(startVoyage(s,'alba',-1,1000000,1,11),'')
  assert.notEqual(v.run.world,v.pin.world)
  assert.equal(s.tokenPool,500000)
  travel(s,'alba','auto',0)
  assert.ok(startVoyage(s,'alba',0,1000000,1,12))
  const saved=JSON.stringify(s)
  assert.ok(startVoyage(s,'alba',0,1000000,2,12))
  assert.equal(JSON.stringify(s),saved)
  assert.deepEqual(s.whales,before)
  s.haven.replayPrice=100
  for(let i=2;i<worlds.length;i++){
    assert.equal(startVoyage(s,'alba',-1,100,i,99),'')
    travel(s,'alba','auto',0)
  }
  assert.equal(v.visited.filter(Boolean).length,worlds.length)
})
test('round-trip life and game-only images; distrust imported URLs, dates and pricing',async()=>{
  const s=fixture()
  startVoyage(s,'alba',2,0,0,8);travel(s,'alba',3,0)
  photograph(s,'只在本地',now)
  const out=await importCode(await exportCode(s))
  out.haven.album[0].people[0].file='https://invalid.example/track'
  out.haven.room.pieces[0].x=-40
  out.haven.replayPrice=-1;out.haven.dates=[{day:'2026-02-30',name:'x'}]
  const safe=normalizeHaven(out.haven,out.whales,now)
  assert.deepEqual(safe.voyages,s.haven.voyages)
  assert.equal(safe.album[0].people[0].file,'adult-casual.png')
  assert.equal(safe.room.pieces[0].x,10)
  assert.equal(safe.replayPrice,1000000);assert.deepEqual(safe.dates,[])
})

