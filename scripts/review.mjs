import {execFileSync} from 'node:child_process'
import {browser} from './browser.mjs'
import {readFileSync,mkdirSync} from 'node:fs'
import {verifyMovie} from './video.mjs'
import {fileName,dimensions,verifyImage} from './static.mjs'
import assert from 'node:assert/strict'
export async function review(items,dir){
 const rows=[]
 mkdirSync(dir+'/frames',{recursive:true})
 const image=(file,label)=>({src:'data:image/'+(file.endsWith('.png')?'png':'jpeg')+';base64,'+readFileSync(dir+'/'+file).toString('base64'),label})
 for(const item of items){
  const list=Array.from({length:item.slides?.length||1},(_,i)=>{
   const f=fileName(item,i)
   verifyImage(readFileSync(dir+'/'+f),dimensions(item))
   return image(f,f)
  })
  if(item.scenes){
   const path=dir+'/'+item.id+'.mp4'
   verifyMovie(path,item)
   const black=execFileSync('ffmpeg',['-hide_banner','-i',path,'-vf','blackdetect=d=0.10:pix_th=0.02,metadata=mode=print:file=-','-an','-f','null','-'],{stdio:['ignore','pipe','ignore']}).toString()
   assert(!black.includes('black_start'),item.id+' frame hitam')
   let start=0
   for(const [i,s] of item.scenes.entries()){
    const time=start+s.duration/2,file='frames/'+item.id+'-'+(i+1)+'.jpg'
    execFileSync('ffmpeg',['-loglevel','error','-y','-ss',String(time),'-i',path,'-frames:v','1','-q:v','2',dir+'/'+file])
    list.push(image(file,item.id+' · '+time+' s'))
    start+=s.duration
   }
  }
  rows.push(list)
 }
 const b=await browser()
 try{
  const p=await b.newPage({viewport:{width:1820,height:900}})
  await p.setContent('<style>body{margin:30px;background:#eee;font:20px Arial}section{display:flex;gap:14px;margin:22px auto}img{display:block;width:235px;margin-bottom:6px}figure{margin:0}h1{font-size:32px}</style><h1>LiniWeb · Kampanye contoh · Januari 2027</h1>')
  await p.evaluate(async rows=>{
   for(const row of rows){
    const section=document.body.appendChild(document.createElement('section'))
    for(const {label,src} of row){
     const fig=section.appendChild(document.createElement('figure'))
     const img=fig.appendChild(new Image());img.src=src;fig.append(label)
    }
   }
   await Promise.all([...document.images].map(i=>i.decode()))
  },[[...rows[0],...rows[4],...rows[2]],rows[1],rows[3],rows[5]])
  await p.screenshot({path:dir+'/contact-sheet.jpg',quality:95,fullPage:true})
 }finally{await b.close()}
}
