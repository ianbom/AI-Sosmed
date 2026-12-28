import '../scripts/temp.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {brand,load,parse,read} from '../scripts/data.mjs'
import {posters,verifyImage,dimensions} from '../scripts/static.mjs'
import {verifyMovie} from '../scripts/video.mjs'
const {calendar,samples}=load()
const templates=read('src/templates.json')
test('konteks merek dan 30 hari WIB',()=>{
 brand()
 assert.equal(calendar.length,58)
 assert.equal(new Set(calendar.map(i=>i.hook)).size,58)
 for(let day=1;day<=30;day++){
  const today=calendar.filter(i=>i.publishAt.startsWith('2027-01-'+String(day).padStart(2,'0')))
  assert.equal(today.filter(i=>i.format==='story').length,1)
  assert(today.length<=2)
 }
 for(const [fmt,n] of Object.entries({feed:8,carousel:8,story:30,reels:12}))assert.equal(calendar.filter(i=>i.format===fmt).length,n)
})
test('tolak data cacat dan klaim tanpa dasar',()=>{
 for(const patch of [{id:'../bad'},{assets:['../../x.png']},{assets:['images/missing.jpg']},{safe:[800,0,900,0]},{caption:'Rp1.000.000'},{caption:'mulai dari Rp50'},{outputPath:'output/feed/x'},{template:'unknown'},{publishAt:'2027-01-01'},{hook:''}])assert.throws(()=>parse({...samples[0],...patch}))
 assert.throws(()=>parse({...samples[3],duration:20}))
 assert.throws(()=>parse({...samples[1],slides:[]}))
 assert.throws(()=>verifyImage(Buffer.alloc(20),1350))
})
test('40 template termasuk sampul, persegi, dan teks terlalu panjang',async()=>{
 const all=[]
 for(const [format,names] of Object.entries(templates)){
  assert.equal(new Set(names).size,10)
  for(const template of names){
   const item=calendar.find(i=>i.format===format&&i.template===template)||calendar.find(i=>i.format===format)
   const config=template==='portfolio'?{assets:samples[4].assets,portfolioLabel:'Karya'}:{}
   all.push([parse({...item,template,...config})])
  }
 }
 all.push([parse({...samples[0],square:true})])
 assert.equal(dimensions(all.at(-1)[0]),1080)
 await posters(all,true)
 await assert.rejects(()=>posters([[{...samples[0],hook:'Kata '.repeat(160)}]],true),/batas|teks/)
})
test('berkas keluaran sampel setelah render',{skip:!existsSync('output/sample-campaign/reels-002.json')},()=>{
 for(const item of samples){
  const dir='output/sample-campaign/'
  const report=read(dir+item.id+'.json')
  assert.equal(report.renderStatus,'rendered')
  for(const f of report.files)if(f.endsWith('.png'))verifyImage(readFileSync(dir+f),dimensions(item))
  else verifyMovie(dir+f,item)
 }
})
