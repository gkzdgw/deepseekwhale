import {stateKey,previewKey,normalizeHaven,person,guest,pat,recall,habits,choosePartner,companions,liveDay,invite,residents} from './life.js'
import {localDay} from './academy.js'

const css = `
:host{all:initial;position:fixed;inset:0;pointer-events:none;z-index:220;contain:layout style;font:13px/1.5 system-ui,"Microsoft YaHei",sans-serif;color:#f2f6ff}
*{box-sizing:border-box} [hidden]{display:none!important}
#pet{position:absolute;isolation:isolate;user-select:none;pointer-events:none;transition:opacity .25s;filter:drop-shadow(0 4px 5px #12162c45)}
#pet.covered{opacity:.15}#pet.covered button{pointer-events:none}
button{cursor:pointer;font:inherit;color:inherit;border:0;background:none;padding:0;pointer-events:auto}
button:focus-visible{outline:2px solid #80dcec}
#friend{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;outline-offset:4px}
#friend:active{cursor:grabbing}
img{width:100%;height:100%;object-fit:contain;pointer-events:none;object-position:50% 100%;transform-origin:center bottom;animation:breathe 5s ease-in-out infinite}
#friend:after{content:"";position:absolute;left:15%;bottom:-2%;border-radius:50%;background:#20164b50;width:70%;height:6%;filter:blur(3px);z-index:-1}
#visitor{position:absolute;bottom:0;width:72%;height:80%;pointer-events:auto;touch-action:manipulation}
#menu{position:absolute;right:-4px;bottom:4px;width:25px;height:25px;border:1px solid #ddeafe72;background:#243755eb;border-radius:50%;font:bold 13px/1 system-ui;opacity:.7}
#menu:hover,#menu:focus-visible{opacity:1}
#speech,#actions{position:absolute;background:linear-gradient(125deg,#1e344a,#212139);border:1px solid #7791a8;border-radius:13px;box-shadow:0 6px 25px #05162835;max-width:calc(100vw - 12px);overflow-wrap:anywhere}
#speech{padding:7px 11px;width:max-content;max-width:min(205px,85vw);font-size:12px}
#actions{width:195px;pointer-events:auto;padding:7px;max-height:calc(100vh - 14px);overflow:auto}
#actions b{display:block;font-size:12px;color:#9dddda;padding:6px 8px;overflow-wrap:anywhere}
#actions button{display:block;text-align:left;padding:6px 9px;border-radius:7px;width:100%}
#actions button:hover{background:#3c5473}
#heart{position:absolute;top:0;left:40%;color:#ff92b7;text-shadow:0 0 5px white;font-size:25px;animation:rise 1s both}
@keyframes rise{to{opacity:0;transform:translate(10px,-34px) scale(1.45)}}
@keyframes breathe{50%{transform:translateY(-2px) scale(1.012)}}
@keyframes sway{25%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}
@keyframes lean{45%,65%{transform:translateX(-8%) rotate(-8deg)}}
@keyframes nuzzle{45%{transform:scale(1.08) rotate(4deg)}}
@keyframes hop{30%,70%{transform:translateY(-9%) rotate(3deg)}55%{transform:translateY(0)}}
@keyframes nap{35%,80%{transform:scale(.96) rotate(7deg);filter:brightness(.8)}}
.quiet img{animation:none}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`

// Before the first dashboard visit the companion owns only a small staging
// record. Never create a partial v2 game or mask an existing v1 archive.
export function mountCompanion(signal,openHome){
  const host=document.createElement('div')
  host.id='dim-womb-companion'
  const root=host.attachShadow({mode:'open'})
  root.innerHTML='<style>'+css+'</style><div id="pet" hidden><button id="friend" title="点击摸头，拖动换位置，右键打开菜单"><img draggable="false" alt=""></button><button id="visitor" hidden><img draggable="false" alt=""></button><span id="heart" hidden>♥</span><button id="menu" aria-label="桌宠菜单" aria-expanded="false">···</button></div><div id="speech" hidden></div><div id="actions" hidden></div>'
  const el=id=>root.getElementById(id)
  const pet=el('pet'),friend=el('friend'),visitor=el('visitor'),menu=el('menu'),actions=el('actions'),speech=el('speech')
  let state,drag,hideTimer,idleTimer,heartTimer,moveTimer,signature='',lastGuest='',memory,failed=false
  const bound=(v,max)=>Math.min(Math.max(0,max),Math.max(0,v))
  function position(){
    if(!state || pet.hidden)return
    const h=state.haven
    const height=Math.min([94,144,194][h.size],innerHeight*.36,innerWidth*.36)
    pet.style.height=height+'px';pet.style.width=Math.round(height*.57)+'px'
    pet.style.left=Math.round(h.x*Math.max(0,innerWidth-pet.offsetWidth-16)+8)+'px'
    pet.style.top=Math.round(h.y*Math.max(0,innerHeight-pet.offsetHeight-16)+8)+'px'
    visitor.style.left=h.x>.5?'-70%':'98%'
    for(const node of [actions,speech]){
      if(node.hidden)continue
      const x=pet.offsetLeft+pet.offsetWidth/2-node.offsetWidth/2
      const above=pet.offsetTop-node.offsetHeight-6
      node.style.left=(6+bound(x-6,innerWidth-node.offsetWidth-12))+'px'
      node.style.top=(6+bound(above>5?above-6:pet.offsetTop+pet.offsetHeight,innerHeight-node.offsetHeight-12))+'px'
    }
    dodge()
  }
  function dodge(){
    const focused=document.activeElement
    const typing=focused?.matches('textarea,input,[contenteditable="true"],[role=textbox]')
    const field=typing && focused.getBoundingClientRect()
    const rect=pet.getBoundingClientRect()
    pet.classList.toggle('covered',!!field && rect.bottom>=field.top && rect.top<=field.bottom &&
      rect.right+pet.offsetWidth>=field.left && rect.left-pet.offsetWidth<=field.right)
  }
  function say(line){
    if(pet.hidden || !actions.hidden)return
    clearTimeout(hideTimer)
    speech.textContent=line;speech.hidden=false;position()
    hideTimer=setTimeout(()=>speech.hidden=true,4200)
  }
  function motion(image,name){
    if(state.haven.mode!=='on')return
    image.style.animation=name+' 1.55s ease-in-out'
    image.onanimationend=()=>image.style.removeProperty('animation')
  }
  function idle(){
    clearTimeout(idleTimer)
    if(state.haven.mode!=='on')return
    const p=person(state),[action,seconds]=habits[p.trait]
    idleTimer=setTimeout(()=>{
      if(!document.hidden && !drag && actions.hidden && !pet.classList.contains('covered')){
        motion(friend.firstChild,action)
        if(Math.random()<.38)say(recall(state))
      }
      idle()
    },1000*(seconds+Math.random()*22))
  }
  function close(){
    menu.setAttribute('aria-expanded','false');actions.hidden=true
  }
  function render(){
    const h=state.haven,p=person(state),g=guest(state)
    const key=JSON.stringify([h.mode,h.size,h.x,h.y,p,g])
    if(signature===key)return
    signature=key;lastGuest=g?.id||''
    close()
    pet.hidden=h.mode==='off'
    pet.classList.toggle('quiet',h.mode==='quiet')
    if(pet.hidden)speech.hidden=true
    if(!pet.hidden){
      friend.setAttribute('aria-label','摸摸'+p.name)
      friend.firstChild.src=p.src;visitor.hidden=!g
      if(g){visitor.firstChild.src=g.src;visitor.setAttribute('aria-label','摸摸来串门的'+g.name)}
    }
    position();idle()
  }
  function transact(action){
    if(signal.aborted)return
    let data,raw
    try{
      raw=localStorage.getItem(stateKey)
      if(raw)data=JSON.parse(raw)
      else data={whales:[],haven:JSON.parse(localStorage.getItem(previewKey)),events:[]}
    }catch{data=memory||{whales:[],events:[]};failed=true}
    if(!data || !Array.isArray(data.whales))return
    data.haven=normalizeHaven(data.haven,data.whales)
    const changed=liveDay(data)
    if(action)action(data)
    if(changed || action){
      try{
        if(!failed){
          if(raw)localStorage.setItem(stateKey,JSON.stringify(data))
          else localStorage.setItem(previewKey,JSON.stringify(data.haven))
        }
      }catch{failed=true}
      memory=data
    }
    state=data;render()
    if(failed && action)say('本机存储不可用，当前操作无法保存。')
  }
  function touch(id){
    let line
    transact(s=>{line=pat(s,id)})
    if(!line)return
    say(line)
    motion(id===state.haven.partner?friend.firstChild:visitor.firstChild,'nuzzle')
    const heart=el('heart');heart.hidden=true;void heart.offsetWidth;heart.hidden=false
    clearTimeout(heartTimer);heartTimer=setTimeout(()=>heart.hidden=true,1100)
  }
  function showMenu(){
    if(!actions.hidden){close();return}
    speech.hidden=true
    const h=state.haven,p=person(state),all=companions(state)
    const title=document.createElement('b')
    title.textContent=p.name+' · '+p.trait
    actions.replaceChildren(title)
    function item(text,fn){
      const button=document.createElement('button')
      button.textContent=text
      button.onclick=()=>{close();fn()}
      actions.append(button)
    }
    item('回家园',openHome)
    if(all.length>1)item('换一位陪伴',()=>transact(s=>choosePartner(s,all[(all.indexOf(h.partner)+1)%all.length])))
    const others=residents(state).filter(id=>id!==h.partner)
    if(others.length)item(guest(state)?'送客回家':'请家人串门',()=>transact(s=>invite(s,guest(s)?'':others[Math.floor(Math.random()*others.length)])))
    item('调整大小 · '+['小','中','大'][h.size],()=>transact(s=>s.haven.size=(h.size+1)%3))
    item(h.mode==='quiet'?'恢复待机动作':'安静陪伴',()=>transact(s=>s.haven.mode=h.mode==='quiet'?'on':'quiet'))
    item('隐藏 · 在家园恢复',()=>transact(s=>s.haven.mode='off'))
    actions.hidden=false;menu.setAttribute('aria-expanded','true');position()
  }
  menu.onclick=showMenu
  pet.oncontextmenu=e=>{e.preventDefault();showMenu()}
  window.addEventListener('pointerdown',e=>{if(!actions.hidden && !e.composedPath().includes(host))close()},{signal,capture:true})
  window.addEventListener('keydown',e=>{if(e.key==='Escape' && !actions.hidden){close();menu.focus()}},{signal})
  friend.onpointerdown=e=>{
    if(e.button!==0 || !e.isPrimary)return
    close();speech.hidden=true
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,l:pet.offsetLeft,t:pet.offsetTop,moved:false}
    friend.setPointerCapture(e.pointerId)
  }
  friend.onpointermove=e=>{
    if(drag?.id!==e.pointerId)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(!drag.moved && Math.hypot(dx,dy)<5)return
    drag.moved=true
    state.haven.x=bound((drag.l+dx-8)/Math.max(1,innerWidth-pet.offsetWidth-16),1)
    state.haven.y=bound((drag.t+dy-8)/Math.max(1,innerHeight-pet.offsetHeight-16),1)
    position()
  }
  friend.onpointerup=e=>{
    if(drag?.id!==e.pointerId)return
    const moved=drag.moved;drag=null
    if(moved){
      const {x,y}=state.haven
      transact(s=>Object.assign(s.haven,{x,y}))
    }else touch(state.haven.partner)
  }
  friend.onlostpointercapture=()=>{if(drag){drag=null;signature='';transact()}}
  friend.onclick=e=>{if(e.detail===0)touch(state.haven.partner)}
  visitor.onclick=()=>touch(lastGuest)
  window.addEventListener('resize',position,{signal})
  for(const type of ['focusin','focusout'])document.addEventListener(type,()=>{clearTimeout(moveTimer);moveTimer=setTimeout(dodge,40)},{signal})
  window.addEventListener('storage',e=>{if(!drag && [stateKey,previewKey,null].includes(e.key))transact()},{signal})
  const update=()=>{
    if(!drag && state && (state.haven.last!==localDay() || (lastGuest && !guest(state))))transact()
  }
  document.addEventListener('visibilitychange',update,{signal})
  const clock=setInterval(update,20000)
  signal.addEventListener('abort',()=>{
    clearInterval(clock)
    for(const t of [hideTimer,heartTimer,idleTimer,moveTimer])clearTimeout(t)
    host.remove()
  },{once:true})
  document.body.append(host)
  transact()
}

