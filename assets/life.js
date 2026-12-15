import {localDay,validPrice} from './academy.js'
import {archipelago,defaultReplay,book,storyOf} from './voyage.js'
import {careDay} from './care.js'
import {artworkUrl} from './artwork.js'
import {paths,ensureTrait,routeName,routeIndex} from './growth-paths.js'
import {visit} from './idle.js'

export const stateKey='dsh-dim-womb.state.v2'
export const previewKey='dsh-dim-womb.before-first-home'
export const mother='@home'
export const furniture=[
  {name:'鲸尾花盆',action:'浇花',x:12,y:88,h:28,src:[63,6,483,570]},
  {name:'海星落地灯',action:'开关灯',x:85,y:81,h:49,src:[785,0,290,583]},
  {name:'潮声留声机',action:'听唱片',x:24,y:78,h:31,src:[123,588,386,661]},
  {name:'帆船书柜',action:'一起读书',x:72,y:87,h:29,src:[668,589,520,651]}
]
export const themes=['落日港湾','月色如水','蜜桃晨光']
export const clothes=[
  ['casual','航海时光'],['maid','午后茶会'],['classic','星夜长裙','pet','第一次摸头'],
  ['school','海风学园','read','一起读书'],['lolita','云朵假日','photo','拍一张合照'],
  ['flash','灯火庆典','story','完成生活事件']
]
export const tasks=[
  ['风送来一封没有署名的信，里面夹着一片蓝色花瓣。','写封回信','把回信塞进玻璃瓶，留在码头。','做成书签','花瓣夹在了最喜欢的那一页。'],
  ['电台在征集港口的声音，我们录哪一种？','收集浪声','录下的第七朵浪花，像一句悄悄话。','录风铃','窗边的风铃上了今晚的电台。'],
  ['灯塔边的旧货铺，只剩最后两件小东西。','选星星纽扣','给旧围巾缝上了星星。','挑旧海图','大家在海图上标出了秘密的小岛。'],
  ['下了一场太阳雨，阳台上落着一只迷路的小海鸟。','搭个雨棚','小鸟在屋檐下打了个盹。','带它找家','沿着彩虹找到了小鸟的家。'],
  ['邻居送来一篮新鲜柠檬，厨房里好香。','烤小饼干','烤盘里留下了一个鲸尾形的小饼干。','泡柠檬茶','一人一杯茶，等夕阳落进海里。'],
  ['港口的灯会开始了，今晚想去哪里？','乘小船','纸灯照亮了船尾的浪花。','去山顶','从山上看，整座城像倒过来的星空。'],
  ['一颗星星划过了阁楼的窗。','悄悄许愿','两个人闭上眼睛，许了相同的愿望。','画下来','在日历的今天画了一颗小星星。'],
  ['听说今天退潮后能走到对面的小岛。','去捡贝壳','拾到一对色泽很像的粉色贝壳。','留在家里','拉开窗帘，看见沙滩上出现了鲸鱼的轮廓。']
]
// Motion, silence between actions, touch response, idle line, favourite activity.
export const habits={
  温柔:['sway',54,'嗯，我在这里。','替你温了一杯茶。',1],
  安静:['breathe',85,'我听见啦。','翻到昨天没读完的那一页了。',3],
  好奇:['lean',34,'你也发现那颗星星了吗？','灯罩上有一只小鲸鱼！',1],
  黏人:['nuzzle',37,'再陪我一小会儿吧。','靠近一点，就这样。',1],
  贪吃:['hop',49,'头发上有饼干屑吗？','烤饼干的香气飘到窗边了。',0],
  爱睡:['nap',96,'唔……早安？','小睡五分钟……',1],
  爱闹:['hop',32,'抓到你了！','要不要一起跟着拍子摇摆？',2],
  怕生:['lean',91,'嗯……谢谢你。','悄悄放了一朵花在桌角。',0],
  慢热:['breathe',74,'已经习惯你的手心啦。','我把书签留在这里，明天再读。',3],
  爱干净:['sway',58,'今天也梳得很整齐。','顺手把唱片按颜色排好了。',2]
}
const str=(v,n=60)=>typeof v==='string'?v.slice(0,n):''
const list=(v,n)=>Array.isArray(v)?v.filter(x=>x && typeof x==='object').slice(0,n):[]
const within=(v,lo,hi,d)=>Number.isFinite(v)?Math.min(hi,Math.max(lo,v)):d
const int=(v,lo,hi,d=lo)=>Number.isInteger(v) && v>=lo && v<=hi?v:d
const count=v=>int(v,0,1e9)
export const validDate=v=>typeof v==='string' && /^\d{4}-\d\d-\d\d$/.test(v) && v.slice(0,4)>='1000' && Number.isFinite(Date.parse(v)) && new Date(v).toISOString().slice(0,10)===v
const date=(v,d='')=>validDate(v)?v:d
export const dayDiff=(a,b)=>Math.round((Date.parse(a)-Date.parse(b))/86400000)
const moments={pet:'第一次摸头',read:'窗边共读',story:'第一段奇遇',photo:'第一张合照',visit:'第一位访客',flower:'第一次开花',music:'第一首舞曲',care:'第一堂托管课',wear:'第一次换装'}
export const outfits=(h)=>clothes.map(([, ,key])=>!key || !!h.firsts[key])

function roomData(v){
  return {
    theme:int(v?.theme,0,themes.length-1), lit:v?.lit!==false,
    flowers:int(v?.flowers,0,3),watered:date(v?.watered),track:int(v?.track,0,3),page:count(v?.page),
    pieces:furniture.map(({x,y},i)=>{
      const p=v?.pieces?.[i]
      return {x:within(p?.x,10,90,x),y:within(p?.y,67,98,y),show:p?.show!==false}
    })
  }
}
const looks=new Set(['mother-maid-v2-calm.png','whale-calf.png','chibi-cutout.png',...clothes.map(([id])=>'adult-'+id+'.png'),
  ...paths.flatMap((_,i)=>['resident-0-'+i+'.png','resident-1-'+i+'.png'])])
function readPhoto(p){
  return {room:roomData(p.room),day:date(p.day),label:str(p.label,42),
    people:list(p.people,2).map(w=>({file:looks.has(w.file)?w.file:'adult-casual.png',name:str(w.name,30),stage:int(w.stage,0,4,4)}))}
}

// Keep only game fields. A shared save can never provide an image URL, CSS or a callback.
export function normalizeHaven(raw,whales=[],now=Date.now()){
  const v=raw||{},today=localDay(now),plan=v.plan||{}
  const partner=whales.some(w=>w.stage===4 && w.id===v.partner)?v.partner:mother
  const days=list(v.dates,24).filter(d=>validDate(d.day) && str(d.name)).map(d=>({day:d.day,name:str(d.name,24)}))
  const firsts={}
  for(const key of Object.keys(moments))if(validDate(v.firsts?.[key]))firsts[key]=v.firsts[key]
  const h={
    voyages:archipelago(v.voyages,whales),replayPrice:validPrice(v.replayPrice)?v.replayPrice:defaultReplay,
    start:date(v.start,today),last:date(v.last),days:count(v.days),partner,firsts,dates:days,
    mode:['quiet','off'].includes(v.mode)?v.mode:'on',size:int(v.size,0,2,1),
    x:within(v.x,0,1,.98),y:within(v.y,0,1,.57),visits:v.visits!==false,
    guest:v.guest!==partner && (v.guest===mother || whales.some(w=>w.id===v.guest))?v.guest:'',
    guestUntil:within(v.guestUntil,0,now+3600000,0),lastVisit:date(v.lastVisit),
    history:list(v.history,120).filter(e=>validDate(e.day)).map(e=>({day:e.day,tag:str(e.tag,12),text:str(e.text,160)})),
    bonds:list(v.bonds,512).map(b=>({id:str(b.id,120),since:date(b.since,today),pets:count(b.pets),lastPet:date(b.lastPet),
      meetings:count(b.meetings),lastSeen:date(b.lastSeen),outfit:int(b.outfit,-1,clothes.length-1),favorites:furniture.map((_,i)=>count(b.favorites?.[i]))})),
    room:roomData(v.room),album:list(v.album,36).map(readPhoto),
    task:int(v.task,-1,tasks.length-1),choice:int(v.choice,-1,1),lastStory:str(v.lastStory,80),
    plan:{enabled:plan.enabled===true,feed:plan.feed===true,keep:int(plan.keep,0,999),count:int(plan.count,1,3),
      focus:int(plan.focus,-1,8),tier:int(plan.tier,1,9),target:str(plan.target,120),last:date(plan.last),summary:str(plan.summary,160)}
  }
  if(h.plan.target && !whales.some(w=>w.id===h.plan.target))h.plan.enabled=false
  for(const b of h.bonds)if(!outfits(h)[b.outfit])b.outfit=-1
  return h
}
export function journal(h,tag,text,day=h.last||localDay(),first=''){
  if(first && !h.firsts[first])h.firsts[first]=day
  const last=h.history[0]
  if(last?.text===text && last.day===day)return
  h.history.unshift({day,tag,text:text.slice(0,160)})
  if(h.history.length>120)h.history.length=120
}
export function bond(h,id=h.partner){
  let b=h.bonds.find(b=>b.id===id)
  if(!b){
    b={id,since:h.last||localDay(),pets:0,lastPet:'',meetings:0,lastSeen:'',outfit:-1,favorites:[0,0,0,0]}
    h.bonds.unshift(b)
    if(h.bonds.length>512)h.bonds.pop()
  }
  return b
}
export function person(state,id=state.haven.partner){
  const w=id===mother?null:state.whales.find(w=>w.id===id)
  const trait=w?ensureTrait(w):'温柔',stage=w?w.stage:4
  const suit=state.haven.bonds.find(b=>b.id===id)?.outfit
  const file=stage===4 && suit>=0?'adult-'+clothes[suit][0]+'.png':!w?'mother-maid-v2-calm.png':
    !stage?'whale-calf.png':stage===1?'chibi-cutout.png':'resident-'+Number(stage===4)+'-'+routeIndex(w)+'.png'
  return {id:w?w.id:mother,name:w?w.name:'鲸妈妈',stage,trait,file,src:artworkUrl(file),
    role:!w?'阁楼主人':!stage?'幼鲸':stage===1?'小人':routeName(w)}
}
export const companions=s=>[mother,...s.whales.filter(w=>w.stage===4).map(w=>w.id)]
export const residents=s=>[mother,...s.whales.map(w=>w.id)]
export function choosePartner(s,id){
  if(!companions(s).includes(id))return
  const h=s.haven
  if(h.guest===id)h.guest=''
  h.partner=id
  meet(h)
  journal(h,'陪伴',person(s).name+' 今天来陪你工作。')
}
function meet(h){
  const b=bond(h)
  if(b.lastSeen!==h.last){b.lastSeen=h.last;b.meetings++}
}
export function guest(s,now=Date.now()){
  const h=s.haven
  return h.guest && h.guest!==h.partner && h.guestUntil>now?person(s,h.guest):null
}
export function invite(s,id,now=Date.now()){
  const h=s.haven
  if(!id || id===h.partner || !residents(s).includes(id)){h.guest='';h.guestUntil=0;return}
  h.guest=id;h.guestUntil=now+15*60000;h.lastVisit=localDay(now)
  journal(h,'串门',person(s,id).name+' 来阁楼找 '+person(s).name+'，带来了一段港口见闻。',h.last,'visit')
}
export function pat(s,id=s.haven.partner){
  const h=s.haven,b=bond(h,id),p=person(s,id)
  b.pets++
  if(b.lastPet!==h.last){
    b.lastPet=h.last
    journal(h,'陪伴','轻轻摸了摸 '+p.name+' 的头。'+habits[p.trait][2],h.last,'pet')
  }
  return b.pets%10===0?'这是我们的第 '+b.pets+' 次摸头。':habits[p.trait][2]
}
export function recall(s,now=Date.now()){
  const h=s.haven,p=person(s),b=bond(h),fav=b.favorites.indexOf(Math.max(...b.favorites))
  const today=calendar(s,localDay(now)).find(item=>!item.left)
  const lines=[habits[p.trait][3]]
  if(today)lines.push('今天是'+today.name+'，一起拍张照吧！')
  const pin=book(h,p.id)?.pin
  if(pin)lines.push('有时还会梦见那段人生，「'+storyOf(s.whales.find(w=>w.id===p.id),pin).ending[0]+'」。')
  if(b.meetings>1)lines.push('一起度过 '+b.meetings+' 天啦。')
  if(b.pets>=3)lines.push('你摸过我的头 '+b.pets+' 次，我都记得。')
  if(b.favorites[fav]>1)lines.push('还记得吗？我们一起'+furniture[fav].action+'了 '+b.favorites[fav]+' 次。')
  if(h.lastStory)lines.push('还记得那天吗？'+h.lastStory)
  if(h.album.length)lines.push('相册里的「'+h.album[0].label+'」真好看。')
  return lines[Math.floor(Math.random()*lines.length)]
}
export function finishStory(s,choice){
  const h=s.haven,t=tasks[h.task]
  if(!t || h.choice!==-1 || ![0,1].includes(choice))return
  h.choice=choice;h.lastStory=t[2+choice*2]
  journal(h,'奇遇',person(s).name+' 选了「'+t[1+choice*2]+'」。'+h.lastStory,h.last,'story')
}
export function liveDay(s,now=Date.now(),available=s.riceStock){
  const h=s.haven,day=localDay(now)
  let changed=false
  if(h.last<day){
    if(h.last && h.choice===-1 && h.task>=0)finishStory(s,habits[person(s).trait][4]%2)
    const old=h.task
    h.task=old<0?Math.floor(Math.random()*tasks.length):(old+1+Math.floor(Math.random()*(tasks.length-1)))%tasks.length
    h.choice=-1;h.last=day;h.days++;meet(h)
    if(h.days===1)journal(h,'入住','搬进海港阁楼，在窗边为家人留了一盏灯。')
    for(const d of calendar(s,day).filter(v=>v.left===0 && v.day!==day))journal(h,'纪念',d.name+' · 一起走过了 '+dayDiff(day,d.day)+' 天。')
    if(h.visits && h.lastVisit!==day && !guest(s,now)){
      const all=s.whales.filter(w=>w.id!==h.partner)
      const familiar=all.find(w=>w.stage===4 && visit(w,now).visiting)
      if(familiar || (all.length && (h.days===1 || Math.random()<.45))){
        invite(s,(familiar||all[Math.floor(Math.random()*all.length)]).id,now)
      }
    }
    changed=true
  }
  if(h.guest && h.guestUntil<=now){h.guest='';changed=true}
  const result=careDay(s,now,available)
  if(result){journal(h,'托管',result.text,day,result.books?'care':'');changed=true}
  return changed
}

export function interact(s,i){
  const h=s.haven,r=h.room,p=person(s),b=bond(h)
  b.favorites[i]++
  let text,first=''
  if(i===0){
    if(r.watered!==h.last){r.watered=h.last;r.flowers=Math.min(3,r.flowers+1)}
    text=['','花苞探出了头。','明天就能看到花开了。','窗边的小花开了！'][r.flowers]
    if(r.flowers===3)first='flower'
  }else if(i===1){r.lit=!r.lit;text=r.lit?'点亮了一盏暖灯。':'关了灯，等星星出来。'}
  else if(i===2){r.track=r.track%3+1;text='放起了《'+['潮汐圆舞曲','小小灯塔','鲸鱼的晚安曲'][r.track-1]+'》。';first='music'}
  else {r.page++;text='翻到第 '+r.page+' 页。'+['鲸群越过月亮，落入海里。','海的尽头，住着一盏会唱歌的灯。','一封信乘着浪花出发了。','浪把星星留在了沙滩上。'][r.page%4];first='read'}
  if(i===habits[p.trait][4])text+=' 这是我最喜欢的。'
  journal(h,'家居',p.name+' '+text,h.last,first)
  return text
}
export function photograph(s,label='',now=Date.now()){
  const h=s.haven
  if(h.album.length>=36)return false
  const people=[person(s),guest(s,now)].filter(Boolean)
  const photo=readPhoto({room:h.room,people,day:localDay(now),label:label.trim() || people.map(p=>p.name).join(' 和 ')+' · '+themes[h.room.theme]})
  h.album.unshift(photo)
  journal(h,'相册','收藏了「'+photo.label+'」。',h.last,'photo')
  return true
}
export function anniversary(day,today){
  let year=Math.max(+day.slice(0,4),+today.slice(0,4))
  // A leap-day celebration falls on the last day of February in shorter years.
  const inYear=y=>validDate(y+day.slice(4))?y+day.slice(4):y+'-02-28'
  if(inYear(year)<today)year++
  return dayDiff(inYear(year),today)
}
export function calendar(s,today=localDay()){
  const h=s.haven,items=[{name:'阁楼入住日',day:h.start},...h.dates.map((v,index)=>({...v,index}))]
  for(const w of s.whales){
    if(w.bornAt>0)items.push({name:w.name+' 的生日',day:localDay(w.bornAt)})
    if(w.departedAt>0)items.push({name:w.name+' 的毕业日',day:localDay(w.departedAt)})
  }
  return items.filter(e=>validDate(e.day)).map(e=>({...e,left:anniversary(e.day,today)})).sort((a,b)=>a.left-b.left)
}
export function memories(h){
  return Object.entries(h.firsts).map(([k,day])=>({day,name:moments[k]})).sort((a,b)=>b.day.localeCompare(a.day))
}

