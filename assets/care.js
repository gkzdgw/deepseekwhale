import {catalog} from './catalog.js'
import {schedule,grade,localDay,lessonBlocked,applyLesson} from './academy.js'
import {lessonFeeling,affinity} from './wellbeing.js'
import {routeIndex,routeName} from './growth-paths.js'
import {origin,DAY,completeNursery,idleGrowth,waitingForRice} from './idle.js'
import {extraDays} from './drop-home.js'

export const adultNames = { casual:'日常装', school:'校服', lolita:'洛丽塔', maid:'女仆装', classic:'经典女仆装', flash:'Flash 女仆装' }
export const stageNames = ['小鲸鱼','Q 版小人','少女','少女','成女']
export function evolve(whale,state,now,active,onGrowth,onIdle){
  if(waitingForRice(whale))return ''
  if(whale.stage===0)completeNursery(whale,now,state.growth[0].days,extraDays(whale))
  if(idleGrowth(whale,state,now,extraDays(whale))) onIdle?.()
  let event = ''
  while (whale.stage < 4) {
    const rule = state.growth[whale.stage]
    if (now - origin(whale) + extraDays(whale)*DAY < rule.days * DAY) break
    whale.stage++
    if(whale.stage===3)continue
    whale.milestones ||= {}
    whale.milestones[whale.stage]=active ? now : Math.min(now,Math.max(whale.nurseryReadyAt||whale.firstRiceAt||whale.bornAt,origin(whale)+(rule.days-extraDays(whale))*DAY))
    if (whale.stage === 4) {
      whale.departedAt=whale.milestones[4]
      whale.adultRoute=routeIndex(whale)
      whale.form = Object.keys(adultNames)[Math.floor(Math.random()*Object.keys(adultNames).length)]
      whale.diploma = grade(whale)
    }
    event = whale.name + (whale.form ? '成年了 · ' + routeName(whale) : '进入' + stageNames[whale.stage] + '期')
    onGrowth(event)
  }
  return event
}

// Resolve one local calendar day. No purchases, catch-up, gifts or clocks.
// Limit both daily actions per resident and the maximum tier of each lesson.
export function selectBook(state,w,plan,today){
  if(today.closed || today.moodRest)return -1
  let best=-1,score=-Infinity
  catalog.forEach((item,i)=>{
    if(item.kind || item.tier>plan.tier || !(state.schoolBag[i]>plan.keep))return
    const subject=item.effects[0][0]
    if(plan.focus>=0 && plan.focus!==subject)return
    if(lessonBlocked(w,item,today) || lessonFeeling(w,item)<0)return
    const value=affinity(w,subject)*10-item.tier
    if(value>score){score=value;best=i}
  })
  return best
}

export function careDay(state,now,available=state.riceStock){
  const plan=state.haven.plan, day=localDay(now)
  if(!plan.enabled || plan.last>=day)return
  const roster=state.whales.filter(w=>w.stage<4 && (!plan.target || w.id===plan.target))
  let rice=0, books=0,studied=0
  const report=[]
  for(const w of roster){
    const update=()=>evolve(w,state,now,false,text=>{
      state.events.unshift({at:now,text,tag:'成长'})
      state.events.length=Math.min(40,state.events.length)
    })
    update()
    if(w.stage===4)continue
    if(!w.stage){
      if(plan.feed && waitingForRice(w) && available>plan.keep && state.riceStock>plan.keep){
        state.riceStock--;available--;rice++;w.meals=(w.meals||0)+1
        w.satiety=Math.min(100,(w.satiety||0)+22)
        update()
        report.push(w.name+' 吃了白饭')
      }
      continue
    }
    const names=[]
    for(let n=0;n<plan.count;n++){
      const today=schedule(w,day)
      const i=selectBook(state,w,plan,today)
      if(i<0)break
      applyLesson(w,catalog[i],today)
      state.schoolBag[i]--;books++;names.push(catalog[i].name)
    }
    if(names.length){studied++;report.push(w.name+' · '+names.join('、'))}
  }
  plan.last=day
  plan.summary=rice || books ? '白饭 '+rice+' 份，'+studied+' 位住民上了 '+books+' 节课。' :
    !roster.length?'今天没有需要培养的住民。':'今天没有消耗。可检查库存、保留量、课程偏好与体力。'
  return {rice,books,text:plan.summary+report.slice(0,3).join(' / ')+(report.length>3?' 等':'')}
}

