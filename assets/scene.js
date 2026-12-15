import {artworkUrl} from './artwork.js'
import {furniture} from './life.js'

// Both the live stage and photographs use these coordinates. No screen capture.
const cache=new Map()
function image(file){
  if(!cache.has(file))cache.set(file,new Promise((resolve,reject)=>{
    const img=new Image()
    img.onload=()=>resolve(img)
    img.onerror=()=>{cache.delete(file);reject(Error('房间图片暂时无法加载'))}
    img.src=artworkUrl(file)
  }))
  return cache.get(file)
}
export const filters=['none','brightness(.75) saturate(1.15) hue-rotate(-30deg)','sepia(.28) brightness(1.09)']
const labels=['✿','✧','♪','✦']

export function layers({room,people}){
  const results=[]
  room.pieces.forEach((piece,i)=>{
    if(!piece.show)return
    const {src,h,name}=furniture[i]
    const w=h*src[2]/src[3]*9/16
    results.push({...piece,i,w,h,src,file:'furniture.webp',name,depth:piece.y})
  })
  people.forEach(({file,name,stage},i)=>{
    const h=[17,35,56,56,65][stage]
    results.push({x:people.length===1?50:i?58:42,y:84,h,w:[18,17,21,21,22][stage],file,name,who:i,depth:83})
  })
  return results.sort((a,b)=>a.depth-b.depth)
}
function drawPart(ctx,part,img,room){
  const {x,y,h,w,src,i}=part
  const rect=[(x-w/2)*16,(y-h)*9,w*16,h*9]
  const [left,top,width,height]=rect
  ctx.save()
  ctx.fillStyle='rgba(77,32,52,.3)'
  ctx.beginPath();ctx.ellipse(x*16,y*9-4,width*.39,height*.036,0,0,Math.PI*2);ctx.fill()
  if(src){
    if(i===1 && room.lit){
      const light=ctx.createRadialGradient(x*16,top+70,8,x*16,top+70,260)
      light.addColorStop(0,'#fff7bce6');light.addColorStop(1,'#ffd39700')
      ctx.fillStyle=light;ctx.fillRect(x*16-260,top-190,520,520)
    }
    if(i===1 && !room.lit)ctx.filter='brightness(0.65)'
    ctx.drawImage(img,...src,...rect)
    if(i===0 && room.flowers){
      for(let k=0;k<room.flowers;k++){
        ctx.font='44px serif';ctx.fillStyle=['#ffe498','#ffbcdf','#fff3eb'][k]
        ctx.fillText('✿',left+width*(.21+k*.21),top+[69,32,81][k])
      }
    }
    if(i===2 && room.track){
      ctx.fillStyle='#fff4ca';ctx.font='bold 45px serif';ctx.fillText('♪ ♫',left+width*.75,top+4)
    }
  }else{
    const factor=Math.min(width/img.width,height/img.height)
    const pw=img.width*factor,ph=img.height*factor
    ctx.shadowColor='#54254766';ctx.shadowBlur=6;ctx.shadowOffsetY=4
    ctx.drawImage(img,x*16-pw/2,y*9-ph,pw,ph)
  }
  ctx.restore()
}
export async function paint(canvas,snapshot,thumb=false){
  const {room}=snapshot,parts=layers(snapshot)
  const [background,...imgs]=await Promise.all(['haven.webp',...parts.map(p=>p.file)].map(image))
  canvas.width=thumb?400:1600;canvas.height=thumb?225:900
  const ctx=canvas.getContext('2d')
  ctx.scale(canvas.width/1600,canvas.height/900)
  ctx.filter=filters[room.theme]
  ctx.drawImage(background,0,0,1600,900);ctx.filter='none'
  if(!room.lit){ctx.fillStyle='#101c4a4f';ctx.fillRect(0,0,1600,900)}
  parts.forEach((part,i)=>drawPart(ctx,part,imgs[i],room))
}
export async function downloadPhoto(snapshot){
  const canvas=document.createElement('canvas')
  await paint(canvas,snapshot)
  const blob=await new Promise(resolve=>canvas.toBlob(resolve))
  if(!blob)throw Error('导出照片失败')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob);a.download='次元之家-'+snapshot.day+'.png'
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
export function animateAt(stage,x,y,i){
  const mark=document.createElement('span')
  mark.className='hv-pop';mark.textContent=labels[i]||'♥'
  mark.style.left=x+'%';mark.style.top=y+'%'
  stage.append(mark)
  setTimeout(()=>mark.remove(),1300)
}

