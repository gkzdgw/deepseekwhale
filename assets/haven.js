import {artworkUrl} from './artwork.js'
import {localDay,validPrice} from './academy.js'
import {attributes,priceText} from './catalog.js'

import {worlds,setting,worldLabel,genre,facets,quote,book,startVoyage,travel,storyOf} from './voyage.js'
import {furniture,themes,clothes,tasks,habits,person,companions,residents,guest,choosePartner,invite,
  pat,bond,recall,liveDay,interact,finishStory,outfits,journal,calendar,validDate,memories,photograph} from './life.js'
import {layers,paint,animateAt,downloadPhoto} from './scene.js'

const tabs=['客厅','装修','衣橱','陪伴','自动培养','家庭日记','纪念日','家庭相册','人生模拟']
const symbols=[
  'M3 11 12 3l9 8v10h-6v-7H9v7H3z',
  'M3 15v-4a3 3 0 0 1 4 0v3h10v-3a3 3 0 0 1 4 0v7H3z M6 8V5h12v3M6 18v2m12-2v2',
  'M8 3q4 6 8 0l6 4-3 5-3-2v11H8V10l-3 2-3-5z',
  'M12 21 3 12C-2 5 7 1 12 7c5-6 14-2 9 5Z',
  'M12 21V10Q1 13 2 3q10-1 10 7m0 6q0-10 10-9-1 10-10 9',
  'M3 4q4-1 9 2 5-3 9-2v15q-4-1-9 2-5-3-9-2zM12 6v15',
  'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-12 4h2m4 0h2',
  'M3 4h18v16H3zM3 17l7-7 6 6 2-2 3 3M16 8h1v1h-1z',
  'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  'M12 2l2.8 7.2L22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8z'
]
symbols.push('M12 3a9 9 0 1 1-9 9 9 9 0 0 1 9-9z M16 8l-2 6-6 2 2-6z')
const icon=i=>'<span class="hv-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="'+symbols[i]+'"/></svg></span>'
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pressed=v=>v==null?'':' aria-pressed="'+v+'"'
const button=(act,label,on,cls='',disabled=false)=>'<button type="button" data-do="'+act+'" class="'+cls+'"'+pressed(on)+(disabled?' disabled':'')+'>'+label+'</button>'
const tab=(i,label)=>button('tab-'+i,label)
const box=(title,body)=>'<section class="hv-box">'+(title?'<h3>'+title+'</h3>':'')+body+'</section>'
const row=body=>'<div class="hv-row">'+body+'</div>'
const pair=body=>'<div class="hv-row hv-between">'+body+'</div>'
const stack=body=>'<div class="hv-stack">'+body+'</div>'
const pill=t=>'<span class="hv-pill">'+esc(t)+'</span>'
const note=t=>'<p class="hv-note">'+esc(t)+'</p>'
const options=(items,current)=>items.map(([value,title])=>'<option value="'+esc(value)+'"'+(value===current?' selected':'')+'>'+esc(title)+'</option>').join('')
const select=(name,title,items,current)=>'<label>'+esc(title)+'<select id="hv-'+name+'">'+options(items,current)+'</select></label>'
const choices=items=>items.map((v,i)=>[i,v])
const groups=body=>'<div class="hv-group">'+body+'</div>'
const aside=body=>'<div class="hv-stack hv-aside">'+body+'</div>'
const names=(s,ids)=>ids.map(id=>{const p=person(s,id);return [id,p.name+' · '+p.role]})
const title=(i,label=tabs[i])=>icon(i===8 && label!=='拍照'?10:i)+label
const profile=p=>'<div class="hv-profile"><img class="hv-portrait" alt="" src="'+p.src+'"><div><strong>'+esc(p.name)+'</strong><br><small>'+esc(p.role)+' · '+p.trait+'</small></div></div>'

// One illustration sheet shared by all preview cards and chapter headers.
// A small inset keeps adjacent paintings out of the frame at any aspect ratio.
const newWorlds=worlds.map((_,i)=>i).filter(i=>setting(i))
function scenery(id){
  const index=newWorlds.indexOf(id)
  if(index<0)return '<span aria-hidden="true" class="hv-land" style="background-image:url('+artworkUrl(worlds[id]?.[5]||'map-city.jpg')+')"></span>'
  const x=index%2?840:4,y=index>1?474:4
  return '<svg aria-hidden="true" class="hv-land" viewBox="'+x+' '+y+' 828 462" preserveAspectRatio="xMidYMid slice"><image href="'+artworkUrl(worlds[id][5])+'" width="1672" height="941"></image></svg>'
}
function itinerary(id){
  return worlds[id]?'<p class="hv-premise"><b>'+esc(worlds[id][1])+'</b>　'+esc(worlds[id][3])+'</p>':''
}
function postcards(selected){
  return '<div class="hv-postcards">'+newWorlds.map(i=>button('world-'+i,scenery(i)+
    '<span><small>'+genre(i)+'</small><b>'+worlds[i][0]+'</b></span>',i===selected,'hv-postcard')).join('')+'</div>'
}
function simulator(s,ui){
  const h=s.haven,adults=s.whales.filter(w=>w.stage===4)
  const w=adults.find(w=>w.id===ui.id)||adults[0]
  if(!w)return box(title(8,'人生模拟'),'<p>等第一位鲸鱼娘成年，就可以带着她的性格、职业与学堂成绩开启另一段人生。每人第一次免费。</p>'+
    postcards(ui.world)+itinerary(ui.world)+row(worlds.map(([world])=>pill(world)).join(''))+button('school','去成长学堂'))
  ui.id=w.id
  const v=book(h,w.id),run=ui.pin?v?.pin:v?.run
  const data=run?storyOf(w,run):null,price=quote(h,w.id)
  ui.stage=run?.choices.length
  ui.seed=run?.seed
  ui.prior=v?.total||0
  const cover=run?.world??ui.world
  const subject=worlds[cover]
  const hero='<div class="hv-journey">'+scenery(cover)+'<div>'+
    '<small>'+(run?(ui.pin?'珍藏人生':'第 '+v.total+' 次人生'):'成年篇 · 人生模拟')+(subject?'　/　'+genre(cover):'')+'</small>'+
    '<h2>'+esc(data?.ending?.[0]||subject?.[0]||'寄往未来的信')+'</h2><p>'+esc(w.name)+' · '+
    esc(subject?(data?.ending?subject[0]:subject[1]):worlds.length+' 个世界，三次选择')+'</p></div><img alt="" src="'+person(s,w.id).src+'"></div>'
  const setup=(!run || data?.ending) && !ui.pin
  const pickWorld=select('world','选择世界',[[-1,'随机 · 优先未探索'],...worlds.map((_,i)=>[i,worldLabel(i)])],ui.world)
  const controls=setup?box(v?'再走一次':'从 18 岁启程',
    (ui.agree?'':postcards(ui.world))+'<div class="hv-fields">'+pickWorld+'</div>'+itinerary(ui.world)+
    (ui.agree?note('将扣 '+priceText(ui.agree.cost)+' 游戏 Token，替换当前人生。珍藏的结局不受影响。')+
      row(button('sim-go','确认重开',null,'hv-primary')+button('sim-cancel','取消')):
      row(button('sim-start',v?'重新模拟 · '+priceText(price)+' Token':'开始人生 · 免费',null,'hv-primary')+
        (!v?button('sim-fast','一键走完 · 免费'):'')+(v?button('sim-fast','一键重开 · '+priceText(price)+' Token'):'')))+
    '<small>每位成年鲸鱼娘第一次免费。模拟只消耗游戏 Token，不会改动毕业成绩或家庭时间。</small>'):''
  const decision=data && !data.ending?box(data.age+' 岁 · '+data.ask,
    '<div class="hv-grid hv-decisions">'+data.options.map(o=>button('sim-'+o.k,esc(o.label)+' · '+facets[o.k])).join('')+'</div>'+
    button('sim-auto','让她自己决定，走完余生',null,'hv-primary')):''
  const story=data?box(data.ending?'一生回望':'走过的路',
    row(data.scores.map((n,k)=>pill(facets[k]+' '+n)).join(''))+
    (data.ending&&!ui.pin?row(button('sim-pin',v.pin?(JSON.stringify(v.pin)===JSON.stringify(run)?'已珍藏':ui.replace?'确认替换珍藏':'替换珍藏'):'珍藏这个结局',null,'hv-primary')+
      (ui.replace?button('sim-cancel','取消'):'')):'')+
    '<div class="hv-timeline">'+(data.ending?data.events:data.events.slice().reverse()).map(({age,text})=>'<div><b>'+age+' 岁</b><span>'+esc(text)+'</span></div>').join('')+'</div>'):''
  const casting=box('成年家人','<div class="hv-fields">'+select('voyager','选择一位鲸鱼娘',names(s,adults.map(w=>w.id)),w.id)+'</div>'+
    profile(person(s,w.id))+
    (v?.pin?button('sim-view',ui.pin?'返回当前人生':'重温珍藏结局'):'')+
    '<small>成绩和性格影响初始倾向与自主选择。每人可保留当前人生和一段珍藏。</small>')
  const atlas=box('探索图鉴　'+(v?.visited.filter(Boolean).length||0)+' / '+worlds.length,
    '<div class="hv-atlas">'+worlds.map(([name],i)=>'<span title="'+esc(worldLabel(i))+'" class="'+(v?.visited[i]?'charted':'')+'">'+(v?.visited[i]?'✓ ':'◇ ')+esc(name)+'</span>').join('')+'</div>'+
    '<p>游戏余额　'+priceText(s.tokenPool)+' Token</p>'+
    '<details><summary>重开价格 · '+priceText(h.replayPrice)+' Token</summary><div class="hv-fields"><label>游戏 Token<input type="number" id="hv-price" min="1" max="10000000000000" value="'+h.replayPrice+'"></label></div>'+button('sim-price','保存重开价格')+'</details>')
  return groups(stack(hero+decision+controls+story)+aside(casting+atlas))
}

function story(h){
  const t=tasks[h.task]
  if(!t)return ''
  return box(title(9,'今天的小事'),'<p>'+t[0]+'</p>'+(h.choice<0?
    '<div class="hv-cta">'+button('story-0',t[1])+button('story-1',t[3])+'</div><small>没空选也没关系，家人会自己决定。</small>':
    note(h.lastStory)))
}
function visits(s){
  const g=guest(s),others=residents(s).filter(id=>id!==s.haven.partner)
  if(!others.length)return '<p>等第一位小家人出生，就可以邀请来串门了。</p>'
  return (g?pair(pill(g.name+' 来串门了')+button('leave','送客',null,'hv-tiny')):'')+
    '<div class="hv-fields">'+select('guest','邀请家人来坐 15 分钟',names(s,others),g?.id)+'</div>'+button('invite','邀请串门')
}
function living(s,tabIndex,line){
  const h=s.haven,r=h.room,p=person(s),g=guest(s),b=bond(h),editing=tabIndex===1
  const stage='<div class="hv-room"><canvas aria-label="海港阁楼里的家人和家具"></canvas></div>'
  const speech='<div class="hv-line" role="status"><b>'+esc(p.name)+'</b><span>'+esc(line || (editing?'拖动家具换个位置，也可以选中后按方向键。':recall(s)))+'</span></div>'
  const status=profile(p)+pair(pill('相伴 '+b.meetings+' 天')+pill('摸头 '+b.pets+' 次'))
  const actions='<div class="hv-cta">'+button('pat','摸摸头')+button('recall','聊一聊')+tab(3,'换人陪伴')+(s.whales.some(w=>w.stage===4)?tab(8,'人生模拟'):'')+'</div>'
  if(!editing){
    const details='<div class="hv-cta">'+furniture.map(({action},i)=>r.pieces[i].show?button('use-'+i,action):'').join('')+'</div>'
    return groups(stack(stage+speech+details)+aside(box('',status+actions)+story(h)+box('家人来访',visits(s))))
  }
  const setting=box('窗外时光',row(themes.map((name,i)=>button('theme-'+i,name,r.theme===i)).join('')))
  const pieces=furniture.map(({name},i)=>pair('<b>'+name+'</b>'+button('show-'+i,r.pieces[i].show?'收起':'摆放',r.pieces[i].show,'hv-tiny'))).join('')
  return groups(stack(stage+speech+setting)+aside(box('布置房间',pieces+button('default','恢复初始位置')+tab(0,'完成装修'))+
    box('生活痕迹','<p>花盆浇水 '+r.flowers+' / 3 天 · 共读 '+r.page+' 页</p><p>在客厅点家具就能互动。浇水每天生效一次，第三天开花。</p>')))
}
function wardrobe(s){
  const h=s.haven,p=person(s),b=bond(h),earned=outfits(h)
  const cards=clothes.map(([id,name,,task],i)=>button('wear-'+i,
    '<img alt="" src="'+artworkUrl('adult-'+id+'.png')+'">'+name+'<small>'+(earned[i]?i===b.outfit?'穿着中':'已收藏':task+'解锁')+'</small>',i===b.outfit,'',!earned[i])).join('')
  return groups(box('衣橱　'+earned.filter(Boolean).length+' / '+clothes.length,'<div class="hv-suits">'+cards+'</div>')+
    aside(box('',profile(p)+'<img alt="当前服装" style="height:220px;object-fit:contain" src="'+p.src+'">'+button('wear-base','恢复原造型',b.outfit===-1)+tab(0,'去客厅拍照')+'<small>每位成年家人单独记住穿搭，工作桌宠也会一起换装。</small>')))
}
function company(s){
  const h=s.haven,p=person(s),b=bond(h),ids=companions(s)
  return '<div class="hv-calendar">'+stack(box('陪你工作的人',profile(p)+
    '<div class="hv-fields">'+select('partner','选择成年家人',names(s,ids),h.partner)+'</div>'+button('choose','设为陪伴',null,'hv-primary')+
    '<p>'+esc(p.name)+' 最喜欢'+furniture[habits[p.trait][4]].action+'，'+habits[p.trait][3]+'</p>'+
    '<small>已毕业的家人随时可以回来陪伴，不会改变毕业成绩和生活路线。</small>')+box('家庭串门',
    button('visits',h.visits?'主动来访已开启':'主动来访已关闭',h.visits)+visits(s)))+
    stack(box('工作界面桌宠',row(['灵动','安静','隐藏'].map((t,i)=>button('mode-'+i,t,['on','quiet','off'][i]===h.mode)).join(''))+
    row(['小','中','大'].map((t,i)=>button('size-'+i,t,h.size===i)).join(''))+
    button('resetpos','归位到屏幕右侧')+'<p>切回「工作」就能看见。拖动换位置，点一下摸头，右键或点 ··· 打开菜单。安静模式会关闭待机动作和主动气泡。</p>')+
    box('记得你的事',note('从 '+b.since+' 开始，已相伴 '+b.meetings+' 天。')+
    '<p>摸头 '+b.pets+' 次 · '+furniture.map((f,i)=>f.action+' '+b.favorites[i]+' 次').join(' · ')+'</p>'+tab(6,'看看纪念日')))+'</div>'
}
function care(s){
  const h=s.haven,p=h.plan
  const targets=[['','所有未成年住民'],...s.whales.filter(w=>w.stage<4 || w.id===p.target).map(w=>[w.id,w.name+(w.stage===4?' · 已毕业':'')])]
  const fields=select('target','培养对象',targets,p.target)+
    select('focus','优先课程',[[-1,'按每个人的天赋'],...choices(attributes)],p.focus)+
    select('tier','最高教材档位',Array.from({length:9},(_,i)=>[i+1,'第 '+(i+1)+' 档及以下']),p.tier)+
    select('count','每人每天最多',[[1,'1 节课'],[2,'2 节课'],[3,'3 节课']],p.count)+
    select('feed','幼鲸白饭',[[0,'手动喂饭'],[1,'每天每只 1 份']],Number(p.feed))+
    '<label>每种物品至少保留<input id="hv-keep" type="number" min="0" max="999" value="'+p.keep+'"></label>'
  return groups(stack(box(title(4,'每日培养计划'),'<div class="hv-grid hv-fields">'+fields+'</div>'+
    '<p>只用库存里符合档位、不降低心情的教材。与手动上课共用体力和每日次数。白饭默认不自动投喂，余量不足时跳过。</p>'+
    note('首次开启会立即执行。每天最多一次，改计划不会重复扣库存。')+
    row(button('plan',p.enabled?'保存计划':'保存并开启',null,'hv-primary')+(p.enabled?button('stop','暂停培养'):'')+button('school','去成长学堂'))))+
    aside(box('托管记录',row(pill(p.enabled?'已开启':'已暂停')+pill('白饭库存 '+s.riceStock))+'<p>'+esc(p.last || '还没有执行过')+'</p><p>'+esc(p.summary)+'</p>')+
    box('每天只安排一次','<p>按本地日期，在打开 DSH 工作页或次元之家时执行。离线不补扣。不会自动购买、使用料理或时光沙漏，也不会提前长大。</p>')))
}

function diary(s){
  const h=s.haven
  return groups(box(title(5,'家庭日记 · 最近 120 条'),'<div class="hv-book">'+h.history.map(e=>
    '<div class="hv-entry"><time>'+esc(e.day)+'</time><b>'+esc(e.tag)+'</b><span>'+esc(e.text)+'</span></div>').join('')+'</div>')+
    aside(story(h)+box('留个便签','<input id="hv-note" aria-label="家庭便签" maxlength="100" placeholder="写下一件值得记住的小事">'+button('write','写进日记')+
      '<small>只存在游戏存档中，分享存档码也会包含这些便签。</small>')))
}
function dates(s){
  const h=s.haven,all=calendar(s)
  const days=all.map(d=>pair('<span><b>'+esc(d.name)+'</b><br><small>'+d.day+'</small></span>'+
    row(pill(!d.left?'就是今天':d.left+' 天后')+(d.index!=null?button('forget-'+d.index,'移除',null,'hv-tiny'):'')))).join('')
  const firsts=memories(h).map(m=>pair('<b>'+m.name+'</b><small>'+m.day+'</small>')).join('')
  return '<div class="hv-calendar">'+stack(box('家人的日历',days)+box('添加纪念日',
    '<input id="hv-title" aria-label="纪念日名称" maxlength="24" placeholder="给这一天起个名字"><input id="hv-day" aria-label="日期" type="date" value="'+localDay()+'">'+button('date','保存纪念日',null,'',h.dates.length>=24)+'<small>每年在当天提醒，可自定义 24 个纪念日。</small>'))+
    stack(box('一起走过的日子',note('在阁楼见面 '+h.days+' 天')+firsts+'<small>第一次相遇和重要时刻会一直保留，即使旧日记已经翻篇。</small>'))+'</div>'
}
function album(s,index,confirming){
  const photos=s.haven.album,p=photos[index]
  if(p)return box(esc(p.label),pair('<small>'+p.day+'　'+p.people.map(v=>esc(v.name)).join(' · ')+'</small>'+button('list','返回相册'))+
    '<canvas data-photo="'+index+'" aria-label="照片预览"></canvas>'+
    row(button('download','保存 PNG',null,'hv-primary')+button('delete',confirming?'确认删除这张照片':'删除照片')+(confirming?button('cancel','取消'):'')))
  return box(title(7,'家庭相册　'+photos.length+' / 36'),pair('<p>照片只保留当时的游戏场景，不会截取工作画面。</p>'+tab(0,'去拍照'))+
    (!photos.length?note('第一张照片，留给窗边的家人吧。'):'<div class="hv-grid">'+photos.map((p,i)=>button('photo-'+i,
      '<canvas data-photo="'+i+'"></canvas><b>'+esc(p.label)+'</b><small>'+p.day+'</small>',null,'hv-shot')).join('')+'</div>'))
}

// A brief original four-note phrase, played only on an explicit gramophone click.
function melody(n,signal){
  if(!window.AudioContext)return
  try{
    const ctx=new AudioContext()
    const stop=()=>{if(ctx.state!=='closed')ctx.close().catch(()=>{})}
    signal.addEventListener('abort',stop,{once:true})
    const notes=[[392,494,587,784],[440,523,659,587],[523,494,392,330]][n-1]
    notes.forEach((frequency,i)=>{
      const t=ctx.currentTime+.24*i,g=ctx.createGain(),o=ctx.createOscillator()
      o.frequency.value=frequency
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.04,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.63)
      o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.64)
    })
    setTimeout(()=>{signal.removeEventListener('abort',stop);stop()},1650)
    return stop
  }catch{}
}

export function mountHaven(view,{get,sync,save,signal,rice,openView}){
  const css=document.createElement('link')
  css.rel='stylesheet';css.href='/__dim-womb/haven.css'
  const body=document.createElement('div')
  view.append(css,body)
  let current=0,photo=-1,selectedPhoto,confirming=false,stopAudio,dirty=true,signature='',line='',dragging=false
  const field=k=>body.querySelector('#hv-'+k)
  const status=text=>{const n=body.querySelector('.hv-toast');if(n)n.textContent=text}
  const failure=()=>status('场景加载失败，请刷新 DSH 再试一次。')
  const visible=()=>!view.classList.contains('hidden')
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
  function snapshot(s){
    return {room:structuredClone(s.haven.room),people:[person(s),guest(s)].filter(Boolean)}
  }
  function room(s){
    const stage=body.querySelector('.hv-room')
    if(!stage)return
    const canvas=stage.querySelector('canvas'),snap=snapshot(s)
    paint(canvas,snap).catch(failure)
    for(const part of layers(snap)){
      const {i,x,y,w,h,who,name}=part,editing=current===1
      if(editing && who!=null)continue
      const btn=document.createElement('button')
      btn.type='button';btn.className='hv-hit'+(editing?' moving':'')
      btn.title=who!=null?'摸摸'+name:name+' · '+(editing?'拖动摆放':furniture[i].action)
      btn.setAttribute('aria-label',btn.title)
      btn.style.cssText='left:'+(x-w/2)+'%;top:'+(y-h)+'%;width:'+w+'%;height:'+h+'%'
      stage.append(btn)
      if(!editing){btn.dataset.do=who!=null?(who?'guestpat':'pat'):'use-'+i;continue}
      const piece=snap.room.pieces[i]
      let down,frame
      function point(px,py){
        piece.x=clamp(px,10,90);piece.y=clamp(py,67,98)
        btn.style.left=(piece.x-w/2)+'%';btn.style.top=(piece.y-h)+'%'
        cancelAnimationFrame(frame)
        frame=requestAnimationFrame(()=>paint(canvas,snap).catch(failure))
      }
      function place(){
        dragging=false;down=null
        sync()
        Object.assign(get().haven.room.pieces[i],{x:piece.x,y:piece.y})
        save();draw('已摆好'+name)
        body.querySelectorAll('.hv-hit')[layers(snapshot(get())).filter(p=>p.i!=null).findIndex(p=>p.i===i)]?.focus({preventScroll:true})
      }
      btn.onkeydown=e=>{
        const offset={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowDown:[0,2],ArrowUp:[0,-2]}[e.key]
        if(!offset)return
        e.preventDefault();point(piece.x+offset[0],piece.y+offset[1]);place()
      }
      btn.onpointerdown=e=>{
        if(!e.isPrimary || e.button!==0)return
        down={id:e.pointerId,x:e.clientX,y:e.clientY};dragging=true;btn.setPointerCapture(e.pointerId)
      }
      btn.onpointermove=e=>{
        if(down?.id!==e.pointerId)return
        point(x+(e.clientX-down.x)*100/stage.clientWidth,y+(e.clientY-down.y)*100/stage.clientHeight)
      }
      btn.onpointerup=e=>{if(down?.id===e.pointerId)place()}
      btn.onlostpointercapture=()=>{if(down){dragging=false;down=null;draw()}}
    }
  }
  const ui={world:-1,id:'',pin:false}
  function resetSim(id){
    Object.assign(ui,{id,world:-1,pin:false,agree:null,replace:false})
  }
  body.addEventListener('change',e=>{
    if(e.target.id==='hv-voyager'){resetSim(e.target.value);draw()}
    if(e.target.id==='hv-world'){ui.world=+e.target.value;ui.agree=null;draw()}
  },{signal})
  function simulation(cmd){
    const expected={...ui}
    function run(){
      if(signal.aborted || current!==8 || expected.id!==ui.id)return
      sync()
      const s=get(),h=s.haven,id=expected.id,v=book(h,id)
      const w=s.whales.find(w=>w.id===id && w.stage===4)
      if(!w || expected.prior!==(v?.total||0) || expected.seed!==(expected.pin?v?.pin:v?.run)?.seed){
        resetSim(id);draw('这段人生已更新，请重新选择。');return
      }
      const before=structuredClone(h),pool=s.tokenPool
      let result,message=''
      if(cmd==='price'){
        const n=field('price').valueAsNumber
        if(!validPrice(n))return status('请填写 1 到 10 兆之间的整数。')
        h.replayPrice=n;message='重开价格已保存。'
      }else if(cmd==='start' || cmd==='fast' || cmd==='go'){
        const cost=quote(h,id)
        if(cmd!=='go' && cost){
          if(s.tokenPool<cost)return status('游戏 Token 不足，原结局已保留。')
          ui.agree={cost,fast:cmd==='fast',world:expected.world,total:expected.prior}
          draw();return
        }
        const ask=expected.agree
        if(cmd==='go' && (!ask || ask.cost!==cost || ask.world!==expected.world || ask.total!==expected.prior)){
          ui.agree=null;draw('重开信息已变化，请重新确认。');return
        }
        const error=startVoyage(s,id,expected.world,cost,expected.prior)
        if(error){ui.agree=null;draw(error);return}
        if(cmd==='fast' || ask?.fast)result=travel(s,id,'auto',0)
        message=cost?'已扣 '+priceText(cost)+' 游戏 Token。':'首局免费。'
      }else if(cmd==='view'){
        ui.pin=!ui.pin;ui.agree=null;ui.replace=false;draw();return
      }else if(cmd==='pin'){
        if(!v || v.run.choices.length!==3)return
        if(v.pin && JSON.stringify(v.pin)!==JSON.stringify(v.run) && !expected.replace){ui.replace=true;draw();return}
        v.pin=structuredClone(v.run);message='已珍藏，工作时她偶尔会提起这段回忆。'
      }else if(cmd==='cancel'){ui.agree=null;ui.replace=false;draw();return}
      else{
        if(expected.pin)return
        result=travel(s,id,cmd==='auto'?cmd:+cmd,expected.stage)
        if(!result){draw('进度已更新。');return}
      }
      if(result?.ending)journal(h,'人生',w.name+' 在'+result.world+'写完了「'+result.ending[0]+'」。')
      if(save()===false){s.haven=before;s.tokenPool=pool;message='存储空间不足，未扣费，未更改人生。'}
      ui.agree=null;ui.replace=false;draw(message)
    }
    if(navigator.locks)navigator.locks.request('dsh-whale-school-purchase',run).catch(()=>status('保存失败，请刷新重试。'))
    else run()
  }
  function draw(message=''){
    if(!visible() || signal.aborted)return
    const s=get(),h=s.haven
    if(current!==7){photo=-1;confirming=false;selectedPhoto=null}
    if(photo>=0 && selectedPhoto!==JSON.stringify(h.album[photo])){photo=-1;confirming=false}
    const head=pair(icon(9)+'<div><h2>海港阁楼</h2><small>'+h.last+'　·　相伴第 '+h.days+' 天</small></div>')
    const camera=current<3?button('snap',title(8,'拍照'),null,'hv-primary'):''
    const header='<div class="hv-row hv-between hv-head">'+head+row(pill(h.plan.enabled?'自动培养中':'手动培养')+camera)+'</div>'
    const nav='<div class="hv-tabs">'+tabs.map((name,i)=>button('tab-'+i,title(i),current===i)).join('')+'</div>'
    const content=current<2?living(s,current,line):current===2?wardrobe(s):current===3?company(s):current===4?care(s):
      current===5?diary(s):current===6?dates(s):current===7?album(s,photo,confirming):simulator(s,ui)
    body.innerHTML=header+nav+'<div class="hv-toast" role="status"></div>'+content
    status(message);room(s)
    for(const el of body.querySelectorAll('[data-photo]'))paint(el,h.album[+el.dataset.photo],photo===-1).catch(failure)

    dirty=false;signature=key(s)
  }

  function key(s){
    const h=s.haven
    return JSON.stringify([h.last,h.partner,h.guest,h.guestUntil,h.history[0],h.mode,h.size,h.room,h.plan,h.choice,
      h.album.length,h.dates,h.voyages,h.replayPrice,s.whales.map(w=>[w.id,w.stage]),h.bonds.find(b=>b.id===h.partner)])
  }
  function tick(){
    const s=get(),h=s.haven,now=Date.now(),today=localDay(now)
    if(h.last<today || (h.plan.enabled && h.plan.last<today) || (h.guest && h.guestUntil<=now)){
      sync()
      if(liveDay(get(),now,rice())){save();dirty=true;line=''}
    }
    if(visible() && !dragging && (dirty || key(get())!==signature))draw()
  }
  function open(){sync();dirty=true;line='';tick()}
  function act(action){
    sync()
    const s=get(),h=s.haven,r=h.room,now=Date.now()
    const [op,what]=action.split('-'),i=Number(what)
    if(liveDay(s,now,rice()))save()
    if(op==='tab'){
      if(i===8 && current===0 && companions(s).slice(1).includes(h.partner))resetSim(h.partner)
      current=i;line='';ui.agree=null;ui.replace=false;draw();return
    }
    if(op==='world'){
      ui.world=ui.world===i?-1:i;ui.agree=null;draw()
      body.querySelector('[data-do="world-'+i+'"]')?.focus({preventScroll:true})
      return
    }
    if(op==='sim'){simulation(what);return}
    if(op==='school'){openView('academy');return}
    const b=bond(h),who=person(s)
    let message='',effect
    const before=outfits(h)
    line=''
    switch(op){
      case 'pat':case 'guestpat':{
        const g=op==='guestpat' && guest(s)
        line=pat(s,g?g.id:h.partner)
        effect=[g?58:guest(s)?42:50,g?36:20,-1];break
      }
      case 'recall':line=recall(s);break
      case 'story':finishStory(s,i);line=h.lastStory;break
      case 'invite':invite(s,field('guest').value);message='家人已到，15 分钟后回家。';break
      case 'leave':invite(s,'');message='家人已经回去了。';break
      case 'choose':choosePartner(s,field('partner').value);message=person(s).name+' 会在工作界面陪伴你。';break
      case 'visits':h.visits=!h.visits;break
      case 'mode':h.mode=['on','quiet','off'][i];break
      case 'size':h.size=i;break
      case 'resetpos':h.x=.98;h.y=.57;message='桌宠位置已恢复。';break
      case 'theme':r.theme=i;break
      case 'show':r.pieces[i].show=!r.pieces[i].show;break
      case 'default':r.pieces.forEach((piece,k)=>Object.assign(piece,{x:furniture[k].x,y:furniture[k].y}));break
      case 'wear':
        if(what!=='base' && !before[i])return
        b.outfit=what==='base'?-1:i
        journal(h,'衣橱',who.name+(b.outfit===-1?' 换回了原来的造型。':' 换上了「'+clothes[i][1]+'」。'),h.last,'wear')
        break
      case 'use':{
        if(!r.pieces[i].show)return
        line=interact(s,i)
        if(i===2){stopAudio?.();stopAudio=melody(r.track,signal)}
        effect=[r.pieces[i].x,r.pieces[i].y-furniture[i].h*.8,i];break
      }
      case 'snap':
        message=photograph(s)?'已放进家庭相册。':'相册已满，请先移除一张照片。'
        break
      case 'write':{
        const text=field('note').value.trim()
        if(!text)return status('请先写点什么。')
        journal(h,'便签',text);break
      }
      case 'date':{
        const name=field('title').value.trim(),day=field('day').value
        if(!name || !validDate(day) || h.dates.length>=24)return status('请填写名称和有效日期。')
        if(h.dates.some(d=>d.name===name && d.day===day))return status('已经记下这一天了。')
        h.dates.push({day,name});message='已记住「'+name+'」。';break
      }
      case 'forget':h.dates.splice(i,1);break
      case 'photo':photo=i;selectedPhoto=JSON.stringify(h.album[i]);draw();return
      case 'list':photo=-1;confirming=false;draw();return
      case 'cancel':confirming=false;draw();return
      case 'download':case 'delete':
        if(photo<0 || selectedPhoto!==JSON.stringify(h.album[photo])){draw('相册已变更，请重新选择。');return}
        if(op==='download'){downloadPhoto(h.album[photo]).catch(()=>status('图片导出失败，请刷新重试。'));return}
        if(!confirming){confirming=true;draw();return}
        h.album.splice(photo,1);photo=-1;confirming=false;message='已删除这张照片。';break
      case 'plan':{
        const keep=field('keep').valueAsNumber
        if(!Number.isInteger(keep) || keep<0 || keep>999)return status('保留量需要填 0 至 999 的整数。')
        Object.assign(h.plan,{enabled:true,target:field('target').value,feed:!!Number(field('feed').value),keep,
          focus:+field('focus').value,tier:+field('tier').value,count:+field('count').value})
        liveDay(s,now,rice());message='已开启，今天的执行结果见托管记录。';break
      }
      case 'stop':h.plan.enabled=false;message='已暂停，库存不再自动消耗。';break
      default:return
    }
    const unlock=outfits(h).findIndex((v,k)=>v && !before[k])
    if(unlock>=0)message+=' 新衣入柜 · '+clothes[unlock][1]
    const ok=save()
    draw(ok===false?'保存失败，请检查浏览器可用空间。':message)
    if(effect && current===0)animateAt(body.querySelector('.hv-room'),...effect)
  }
  body.addEventListener('click',event=>{
    const action=event.target.closest('button[data-do]')?.dataset.do
    if(action)act(action)
  },{signal})
  return {tick,open}
}

