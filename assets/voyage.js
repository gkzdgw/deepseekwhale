import {routeIndex,routeName,ensureTrait} from './growth-paths.js'
import {talents} from './talents.js'
import {validPrice} from './academy.js'
import {destinations} from './destinations.js'

export const defaultReplay=1000000
export const facets=['匠心','牵挂','远行','自在']
// Saved runs store a numeric world index. Keep the original six in place.
const originalWorlds=[
  ['鲸落群岛','海上邮局','一封寄给七十年后的信','潮水每年会把一座小岛送去新的地方。','在最后一座移动的小岛上，她收到了年轻时寄给自己的信。','map-lagoon.jpg'],
  ['云梯港','浮空码头','一张只有半截的云梯图','这里的船没有锚，靠人们对家的记忆停泊。','那架断在半空的云梯，终于通到了她小时候的窗口。','map-city.jpg'],
  ['深蓝回廊','珊瑚剧场','一枚能收藏歌声的贝壳','海底的剧场里，每个人都能听见珊瑚的梦。','贝壳在耳边响起来，年轻的她唱错了最后一个音。','map-coral.jpg'],
  ['纸灯小镇','山坡书屋','一本每天消失一行字的日记','天黑前写下的故事会变成街上的灯。','日记的最后一页空了，窗外却亮起了整条街的灯。','map-dorm.jpg'],
  ['逆流车站','环海列车','一张没有终点的车票','黄昏的列车能开回昨日，但只能停留一首歌的时间。','检票员第一次在车票上写下终点，那是她家的门牌号。','map-city.jpg'],
  ['星砂浅湾','灯塔工坊','一小瓶会发光的沙','灯塔熄灭时，海面便会浮现另一片星空。','她打开瓶塞，细沙飞回夜空，拼成了一只小鲸鱼。','map-lagoon.jpg']
]
export const worlds=originalWorlds.concat(destinations.map(d=>[d.name,d.place,d.token,d.rule,d.finale,'voyage-worlds.webp']))
export const setting=id=>destinations[id-originalWorlds.length]
export const genre=id=>setting(id)?.genre||['海洋奇幻','天空幻想','深海奇幻','治愈童话','时间穿越','星空幻想'][id]
export const worldLabel=id=>genre(id)+' · '+worlds[id][0]
// A career-specific project for every adult route, indexed like growth-paths.
const projects=['整理失散的航海档案','给老街设计一套新路牌','排演一场潮水退去才开幕的戏','画一本会随季节变色的书',
  '为鲸群谱写一段返航曲','用旧船帆做一场时装展','开间只接待独行旅人的茶室','带领队伍走完环海步道',
  '为赶不上末班车的人留一桌晚饭','主持群岛的第一场花节','修复传说中的夜色城堡','为两座岛争取到一条夜航线',
  '测绘从未有人记录的洋流','开一档失眠时能听的深夜广播','培育能在海水里开花的蔷薇','让全城的钟为庆典同时响起',
  '调制一杯让人想起故乡的咖啡','组建一支跨岛接力队','写完一本没有反派的冒险小说']
// The same nineteen graduates take their existing skills into the new worlds.
const crafts=['梳理旧档案','为陌生街巷画路标','把难懂的事排成戏','用绘本讲故事','把心事谱成曲子',
  '让旧衣服重新发光','听人说完心事','把陌生人组织起来','让远客有家的感觉','筹办庆典','修复荒废的城堡',
  '让意见不合的人坐到一起','从记录中发现规律','把远方的声音带到身边','培育稀有的种子','让每个人都有开口的机会',
  '从一杯咖啡里认出老朋友','带着伙伴突破极限','为小人物写传记']
const inclinations={安静:0,好奇:2,黏人:1,贪吃:3,爱睡:3,爱闹:2,怕生:0,慢热:1,爱干净:0}
const friends=['修钟的秋禾','守灯人小澄','风筝师阿羽','面包店的星野','爱唱歌的拾贝人','画地图的白露']
const seasons=['落雪的早晨','涨潮的午后','大雾散去的黄昏','夏季的第一个清晨','有流星的晚上','灯会结束后的夜里']
const surprises=[
 ['一次停电，她借着月光缝好了一面旧帆。后来那面帆成了工坊的招牌。',0],
 ['暴雨冲走了门前的小桥。等她找来木板，邻居们已经搭好了半座。',1],
 ['她搭错了一班船，意外发现一座沙滩上全是蓝色石子的小岛。',2],
 ['忙了很久的计划没有入选。她给自己放了一个长假，第一次学会了潜水。',3],
 ['她把失败的草稿订成小册子，成了学徒们借阅最多的一本书。',0],
 ['一次长途旅行结束后，她发现每周都有一封信等在信箱里。',1],
 ['一条跟着船尾游了整晚的小鲸鱼，带她找到了古老的航道。',2],
 ['她把每个星期三的下午留给自己。在窗边，什么都不用赶。',3]
]
const questions=[
  ['第一笔薪水，想把它花在哪儿？',['租下临海的工作间','请老朋友吃一顿大餐','买一张单程船票','给自己留一个夏天']],
  ['原来的计划遇到瓶颈，一位老朋友带来了新的邀请。',['留下重做最难的部分','和朋友开一间小店','加入跨海考察队','暂时歇业，去山里住一年']],
  ['年轻人想接过她的工作。她打算怎么过接下来的日子？',['带出最后一届学徒','回家照看街坊的小孩','带上一只背包再出发','搬到能看见日落的地方']]
]
const echoes=[
 ['工作间不大，墙上贴满了从第一次尝试到今天的草图。','那顿饭每年都有续集，桌子也换得越来越长。','她看过了很多陌生港口，从此行李箱上贴满船票。','她记住了那年夏天的风，最忙的时候也会给自己放假。'],
 ['第十七次尝试终于成功了。那张沾着泪水的手稿一直留在墙上。','小店很快成了大家交换故事的地方，陌生人也有自己的固定座位。','考察队从海雾里带回了新航线，她的名字印在了航海图上。','山风吹散了心头的雾。下山时，她已经想好了新的活法。'],
 ['最后一届学徒各自远行，把老师的笔记抄成了好几种文字。','每到周末，小院就变成了孩子们的露天课堂。','远方寄来的明信片，拼成了一整张世界地图。','每天傍晚，她都端着一杯热茶，等海面慢慢变成金色。']
]
export const endings=[
 ['灯火传人','她留下的一门手艺，在很多双年轻的手里继续发光。'],
 ['总有一盏灯','每年团圆的那张长桌，总有人特意为她留一把椅子。'],
 ['潮汐以外','在那些没有名字的远方，后来的人总能找到她刻下的小鲸鱼。'],
 ['慢慢长夏','她把喜欢的日子过了很多遍，一直过到很老很老。'],
 ['四季来信','书桌上有作品、家书、船票和一朵干花。她喜欢每一个选择过的自己。']
]
const validIndex=(n,len)=>Number.isInteger(n) && n>=0 && n<len
function normalizeRun(r){
  if(!r || !validIndex(r.world,worlds.length) || !validIndex(r.seed,4294967296) ||
    !Array.isArray(r.choices) || r.choices.length>3 || !r.choices.every(i=>validIndex(i,4)))return null
  return {world:r.world,seed:r.seed,choices:r.choices.slice()}
}
export function archipelago(raw,whales){
  const residents=new Set(whales.filter(w=>w.stage===4).map(w=>w.id)),out=[]
  if(!Array.isArray(raw))return out
  for(const entry of raw){
    if(!residents.delete(entry?.id))continue
    const run=normalizeRun(entry.run),pin=normalizeRun(entry.pin)
    if(!run)continue
    out.push({id:entry.id,total:Number.isSafeInteger(entry.total)&&entry.total>0?entry.total:1,
      visited:worlds.map((_,i)=>!!entry.visited?.[i]),run,pin:pin?.choices.length===3?pin:null})
  }
  return out
}
export function book(h,id){return h.voyages.find(v=>v.id===id)}
export function quote(h,id){return book(h,id)?(validPrice(h.replayPrice)?h.replayPrice:defaultReplay):0}
const pick=(arr,seed)=>arr[seed%arr.length]
function rng(seed){
  return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>6}
}
export function startVoyage(s,id,world,agreed,prior,seed=crypto.getRandomValues(new Uint32Array(1))[0]){
  const h=s.haven,v=book(h,id),w=s.whales.find(w=>w.id===id)
  if(!w || w.stage!==4)return '成年后才能开始人生模拟。'
  if(v && v.run.choices.length!==3)return '请先完成这段人生。'
  if((v?.total||0)!==prior || agreed!==quote(h,id))return '记录或价格已更新，请重新确认。'
  if(!Number.isSafeInteger(s.tokenPool) || s.tokenPool<agreed)return '游戏 Token 不足，原结局已保留。'
  if(world===-1){
    const ids=worlds.map((_,i)=>i).filter(i=>i!==v?.run.world)
    const fresh=ids.filter(i=>!v?.visited[i])
    world=pick(fresh.length?fresh:ids,seed)
  }
  if(!validIndex(world,worlds.length) || !validIndex(seed,4294967296))return '请选择有效的世界。'
  const next=v||{id,visited:worlds.map(()=>false),total:0,pin:null}
  if(!v)h.voyages.push(next)
  s.tokenPool-=agreed
  next.run={world,seed,choices:[]};next.total++
  return ''
}

// Version-one runs store a seed and at most three decisions. Reopening a
// chapter, exporting a save or inspecting a favourite never rolls new events.
export function storyOf(w,run){
  const resident={...w},rngNext=rng(run.seed)
  const target=setting(run.world)
  const [world,place,token,rule,finale]=worlds[run.world],friend=pick(target?.friends||friends,rngNext())
  const [mind,art,body]=w.study||[0,0,0],strengths=talents(w)
  const base=[mind+art,2*strengths[5]+strengths[2],body+strengths[4],art+strengths[0]]
  const scores=base.map(x=>1+Math.min(5,Math.floor((Number(x)||0)/36)))
  const favorite=inclinations[ensureTrait(resident)]
  scores[favorite]+=3
  const choices=run.choices,career=routeIndex(resident),project=projects[career]
  const chapters=target?.chapters||questions
  const option=(step,k)=>target?chapters[step][1][k][0]:chapters[step][1][k]
  const events=[],remaining=(target?.chance||surprises).slice()
  function happen(age,text){events.push({age,text})}
  function surprise(age){
    const [text,k]=remaining.splice(rngNext()%remaining.length,1)[0]
    scores[k]+=2;happen(age,text)
  }
  const arrival=target?target.arrival:'在'+pick(seasons,rngNext())
  happen(18,arrival+'，'+w.name+' 抵达'+world+'。'+rule)
  happen(20,'以「'+routeName(resident)+'」的身份在'+place+'落脚，认识了'+friend+'，收到'+token+'。')
  const ages=[22,35,57]
  for(let i=0;i<choices.length;i++){
    const c=choices[i]
    scores[c]+=6
    const echo=target?chapters[i][1][c][1]:echoes[i][c]
    happen(ages[i],option(i,c)+'。'+echo)
    surprise([26,43,64][i])
    if(target){
      if(i===0)happen(31,'她擅长'+crafts[career]+'。'+target.project+friend+'成了她的第一个帮手。')
      // How she investigated at 35 determines how she finds what she chose at 22.
      if(i===1)happen(51,target.turning[c]+chapters[0][1][choices[0]][2]+target.payoff)
      if(i===2)happen(76,finale)
      continue
    }
    if(i===0)happen(31,'她想'+project+'。'+(c===0?'推开工作间的门，第一张计划图已经铺好。':friend+'答应帮忙。'))
    if(i===1)happen(51,'当年那个愿望终于有了回音。'+(scores[0]>=10?'她独立完成了这件事。':scores[1]>=10?'大半个镇子都来帮忙。':'她把一路的见闻也写进了这份作品。'))
    if(i===2)happen(76,finale)
  }
  const winner=Math.max(...scores)-Math.min(...scores)<=6?4:scores.indexOf(Math.max(...scores))
  const ending=choices.length===3?(target?.endings||endings)[winner]:null
  if(ending)happen(80,'她将这段人生写成一封信，寄回了海港阁楼。'+ending[1])
  const step=choices.length
  const options=step===3?[]:[0,1,2,3].map(k=>({k,label:option(step,k),weight:scores[k]+rngNext()%12}))
  return {world,events,scores,age:ages[step],ask:chapters[step]?.[0],options,ending}
}
export function travel(s,id,option,expected){
  const w=s.whales.find(w=>w.id===id && w.stage===4),v=book(s.haven,id)
  if(!w || !v || v.run.choices.length===3 || expected!==v.run.choices.length)return
  if(option==='auto'){
    while(v.run.choices.length<3){
      const best=storyOf(w,v.run).options.sort((a,b)=>b.weight-a.weight)[0]
      v.run.choices.push(best.k)
    }
  }else if(validIndex(option,4))v.run.choices.push(option)
  else return
  const story=storyOf(w,v.run)
  if(story.ending)v.visited[v.run.world]=true
  return story
}
