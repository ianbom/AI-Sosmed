import {bundle} from '@remotion/bundler'
import {renderMedia,selectComposition} from '@remotion/renderer'
import {writeFileSync,rmSync,renameSync,existsSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {resolve,sep} from 'node:path'
import assert from 'node:assert/strict'
const clock=seconds=>new Date(seconds*1000).toISOString().slice(11,23).replace('.',',')
export function verifyMovie(path,item){
 const info=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',path]))
 const s=info.streams.find(s=>s.codec_type==='video')
 assert.deepEqual([s.width,s.height,s.codec_name,s.pix_fmt,s.r_frame_rate,+s.nb_frames],[1080,1920,'h264','yuv420p','30/1',Math.round(item.duration*30)])
 assert(Math.abs(Number(s.duration)-item.duration)<.04)
 assert.equal(info.streams.some(s=>s.codec_type==='audio'),!!(item.audio||item.music))
 return s.nb_frames
}
export function material(item,dir){
 let elapsed=0
 const subs=[],script=[],board=[]
 item.scenes.forEach((s,i)=>{
  const start=elapsed;elapsed+=s.duration
  subs.push([i+1,clock(start)+' --> '+clock(elapsed),s.subtitle].join('\n'))
  script.push(s.voice)
  board.push('## '+(i+1)+' · '+start+'–'+elapsed+' detik\n\n'+s.text+'\n\n'+s.visual+' — '+s.animation+'\n\nNarasi — '+s.voice+'\n\nTakarir — '+s.subtitle)
 })
 for(const [ext,parts] of Object.entries({srt:subs,'voice.txt':script,'storyboard.md':['# '+item.title,item.visual,...board]}))
  writeFileSync(dir+'/'+item.id+'.'+ext,parts.join('\n\n')+'\n')
}
export async function movies(jobs){
 const serveUrl=await bundle({entryPoint:resolve('src/index.tsx'),publicDir:resolve('brand'),enableCaching:false})
 try{
  for(const [item,dir] of jobs){
   const inputProps={item}
   const composition=await selectComposition({serveUrl,id:'reels-001',inputProps})
   const temp=dir+'/'+item.id+'.partial.mp4'
   let step=-1
   await renderMedia({serveUrl,composition,inputProps,outputLocation:temp,codec:'h264',pixelFormat:'yuv420p',concurrency:2,x264Preset:'veryfast',crf:17,
    onProgress:({progress})=>{if(Math.floor(progress*10)>step){step=Math.floor(progress*10);console.log(item.id,step*10+'%')}}})
   finish(item,dir)
  }
 }finally{if(resolve(serveUrl).startsWith(resolve(process.env.TEMP)+sep))rmSync(serveUrl,{force:true,recursive:true})}
}
export function finish(item,dir){
   const path=dir+'/'+item.id+'.mp4',temp=dir+'/'+item.id+'.partial.mp4'
   const pix=execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=pix_fmt','-of','csv=p=0',temp]).toString().split(',')[0].trim()
   if(pix==='yuvj420p'){
    const converted=temp+'.limited.mp4'
    execFileSync('ffmpeg',['-v','error','-y','-i',temp,'-vf','scale=in_range=full:out_range=limited,format=yuv420p','-color_range','tv','-c:v','libx264','-threads','3','-crf','16','-preset','veryfast','-c:a','copy','-movflags','+faststart',converted])
    verifyMovie(converted,item)
    renameSync(converted,temp)
   }
   console.log(item.id,verifyMovie(temp,item),'frame')
   if(existsSync(path))renameSync(path,path+'.'+Date.now()+'.bak')
   renameSync(temp,path)
   material(item,dir)
}

