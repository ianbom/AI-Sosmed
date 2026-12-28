import './temp.mjs'
import {execFileSync} from 'node:child_process'
import {mkdirSync,existsSync,statfsSync,readFileSync,writeFileSync} from 'node:fs'
import {parseArgs} from 'node:util'
import assert from 'node:assert/strict'
const [cmd,...args]=process.argv.slice(2)
const {values:{id,force}}=parseArgs({args,options:{id:{type:'string'},force:{type:'boolean'}}})
if(cmd==='setup'){
 if(!existsSync('node_modules/@remotion/renderer'))execFileSync(process.execPath,[process.env.npm_execpath,'ci','--no-fund','--no-audit'],{stdio:'inherit'})
 for(const exe of ['ffmpeg','ffprobe'])execFileSync(exe,['-version'])
 const {browser}=await import('./browser.mjs')
 const b=await browser()
 console.log('Chromium',b.version());await b.close()
 await (await import('@remotion/renderer')).ensureBrowser()
}
if(cmd==='brand:audit')await import('./audit.mjs')
else{
 const {brand,load,exportCalendar,read,digest}=await import('./data.mjs')
 brand()
 if(cmd==='brand:validate')console.log('Aset, token, konteks dan metadata skill lulus.')
 else{
  const {items,samples,calendar}=load()
  const {posters,verifyImage,fileName,dimensions}=await import('./static.mjs')
  const {movies,verifyMovie,material}=await import('./video.mjs')
  const dir='output/sample-campaign'
  if(cmd==='validate'||cmd==='setup'){
   exportCalendar(calendar)
   if(cmd==='validate'){
    await posters(items.map(i=>[i]),true)
    await (await import('./review.mjs')).review(samples,dir)
   }
   console.log(calendar.length+' entri kalender, '+samples.length+' contoh, '+items.length+' ID.')
  }else{
   const format=cmd.split(':')[1]
   const selected=(id?items.filter(i=>i.id===id):samples).filter(i=>format==='all'||i.format===format)
   assert(selected.length,'ID atau format tidak ditemukan')
   const jobs=selected.map(item=>{
    assert.notEqual(item.approval,'rejected')
    const path=samples.includes(item)?dir:item.outputPath
    mkdirSync(path,{recursive:true})
    return [item,path]
   })
   const images=[],videos=[],state=[]
   const staticSources=['src/Brand.tsx','src/Poster.tsx','brand/design-tokens.json','brand/business-facts.json','brand/assets/sources.json','scripts/static.mjs'].map(p=>digest(readFileSync(p))).join('')
   for(const job of jobs){
    const [item,path]=job
    const stamp=path+'/'+item.id+'.images.sha256'
    const key=digest(staticSources+JSON.stringify(item)+item.assets.map(a=>digest(readFileSync('brand/assets/'+a))).join(''))
    const files=[path+'/'+item.id+'.txt','output/previews/'+item.id+'.png',...Array.from({length:item.slides?.length||1},(_,i)=>path+'/'+fileName(item,i))]
    if(force||!existsSync(stamp)||readFileSync(stamp,'utf8')!==key||!files.every(existsSync)){
     images.push(job);state.push([stamp,key])
    }
   }
   if(images.length)await posters(images)
   for(const [item,path] of jobs){
    if(item.format!=='reels')continue
    const key=digest(JSON.stringify(item)+['src/Brand.tsx','src/index.tsx','brand/design-tokens.json','brand/assets/sources.json','scripts/video.mjs',...item.assets.map(a=>'brand/assets/'+a)].map(p=>digest(readFileSync(p))).join(''))
    const file=path+'/'+item.id+'.mp4',stamp=file+'.sha256'
    if(!force&&existsSync(file)&&existsSync(stamp)&&readFileSync(stamp,'utf8')===key){verifyMovie(file,item);material(item,path)}
    else{
     const disk=statfsSync('.')
     assert(disk.bavail*disk.bsize>450e6,'Ruang render kurang dari 450 MB')
     videos.push([item,path]);state.push([stamp,key])
    }
   }
   if(videos.length)await movies(videos)
   for(const [stamp,key] of state)writeFileSync(stamp,key)
   for(const [item,path] of jobs){
    for(let i=0;i<(item.slides?.length||1);i++)verifyImage(readFileSync(path+'/'+fileName(item,i)),dimensions(item))
    const files=Array.from({length:item.slides?.length||1},(_,n)=>fileName(item,n))
    if(item.scenes)files.push(item.id+'.mp4')
    writeFileSync(path+'/'+item.id+'.json',JSON.stringify({id:item.id,renderStatus:'rendered',approval:item.approval,outputPath:path,files},null,2))
   }
   if(format==='all'&&!id)await (await import('./review.mjs')).review(samples,dir)
   console.log('Lulus:',selected.map(i=>i.id).join(', '))
  }
 }
}
