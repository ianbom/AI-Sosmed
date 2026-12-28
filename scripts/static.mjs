import {browser} from './browser.mjs'
import {build} from 'esbuild'
import {readFileSync,writeFileSync,existsSync,mkdirSync,renameSync} from 'node:fs'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
export function dimensions(item){return item.square?1080:['feed','carousel'].includes(item.format)?1350:1920}
export function fileName(item,i){return item.id+(item.slides?'-'+String(i+1).padStart(2,'0'):item.format==='reels'?'-cover':'')+'.png'}
export function verifyImage(data,height){
 assert.equal(data.subarray(0,8).toString('hex'),'89504e470d0a1a0a')
 assert.deepEqual([data.readUInt32BE(16),data.readUInt32BE(20)],[1080,height])
 assert.equal(data.subarray(-8,-4).toString(),'IEND')
}
export function save(file,data){
 if(existsSync(file)){
  if(readFileSync(file).equals(Buffer.from(data)))return
  renameSync(file,file+'.'+Date.now()+'.bak')
 }
 writeFileSync(file,data)
}
export async function posters(jobs,checkOnly=false){
 const bundle=await build({stdin:{contents:`import React from 'react'
 import {createRoot} from 'react-dom/client'
 import {flushSync} from 'react-dom'
 import {Poster} from './src/Poster'
 const root=createRoot(document.body.appendChild(document.createElement('div')))
 window.paint=({item,i,base,height})=>flushSync(()=>root.render(<div style={{height,width:1080}}><Poster item={item} i={i} src={p=>base+p}/></div>))`,loader:'tsx',resolveDir:process.cwd()},define:{'process.env.NODE_ENV':'"production"'},bundle:true,write:false})
 const b=await browser()
 try{
  const p=await b.newPage()
  const base='http://asset.local/'
  await p.route('**/*',route=>{
   const url=route.request().url()
   if(url===base)return route.fulfill({contentType:'text/html',body:'<!doctype html><html><body></body></html>'})
   if(!url.startsWith(base)||!/^([\w-]+\/)+[\w.-]+$/.test(url.slice(base.length)))return route.abort()
   return route.fulfill({path:resolve('brand/assets',url.slice(base.length))})
  })
  await p.goto(base)
  await p.addScriptTag({content:bundle.outputFiles[0].text})
  const errors=[]
  for(const [item,dir] of jobs){
   const height=dimensions(item)
   await p.setViewportSize({width:1080,height})
   for(let i=0;i<(item.slides?.length||1);i++){
    const file=fileName(item,i)
    const issues=await p.evaluate(async args=>{
     window.paint(args)
     await Promise.all([...document.images].map(img=>img.decode()))
     await document.fonts.ready
     const bad=[]
     if([...document.fonts].filter(f=>f.status==='loaded').length<2)bad.push('font')
     const rect=e=>e.getBoundingClientRect(),safe=rect(document.querySelector('section'))
     let bottom=safe.top-15
     for(const el of document.querySelectorAll('[data-check]')){
      const r=rect(el)
      if(r.top<bottom+11||r.bottom>safe.bottom+1||r.left<safe.left-1||r.right>safe.right+1||el.scrollWidth>r.width+2)bad.push('batas '+el.tagName+' '+Math.round(r.top)+'/'+Math.round(bottom))
      bottom=r.bottom
     }
     for(const el of document.querySelectorAll('p,h1,header,footer'))if(el.scrollWidth>el.clientWidth+1)bad.push('teks '+el.tagName)
     return bad
    },{item,i,base,height})
    if(issues.length){errors.push([file,...issues].join(' '));continue}
    if(checkOnly)continue
    const data=await p.screenshot()
    verifyImage(data,height)
    save(dir+'/'+file,data)
    if(i===0){
     mkdirSync('output/previews',{recursive:true})
     const h=Math.min(1440,height),w=h*.75
     save('output/previews/'+item.id+'.png',await p.screenshot({clip:{x:(1080-w)/2,y:(height-h)/2,width:w,height:h}}))
    }
   }
   if(!checkOnly)save(dir+'/'+item.id+'.txt',item.caption+'\n\n'+item.hashtags.join(' ')+'\n')
  }
  if(errors.length)throw Error(errors.join('\n'))
 }finally{await b.close()}
}
