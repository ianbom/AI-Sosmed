import {content} from '../src/schema.ts'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync,statSync,writeFileSync,existsSync,renameSync} from 'node:fs'
import {createHash} from 'node:crypto'
export const read=p=>JSON.parse(readFileSync(p,'utf8').replace(/^\uFEFF/,''))
const base='content/calendar/30-day-calendar'
const facts=read('brand/business-facts.json')
export const digest=buf=>createHash('sha256').update(buf).digest('hex')
export function brand(){
 const sources=read('brand/assets/sources.json'),tokens=read('brand/design-tokens.json'),css=readFileSync('brand/brand.css','utf8')
 for(const [path,ref] of Object.entries(sources))assert.equal(digest(readFileSync('brand/assets/'+path)),ref.sha256,path)
 for(const [name,hex] of Object.entries(tokens.colors))assert(css.includes('--'+name+': '+hex+';'),name)
 assert(css.includes('--font: '+tokens.font))
 assert.equal(new URL(facts.whatsapp).hostname,'wa.me')
 for(const path of ['.agents/brand.md','.agents/design.md','.agents/product-marketing.md','brand/BRAND-VOICE.md'])assert(statSync(path).size>100,path)
 for(const dir of readdirSync('.agents/skills')){
  const text=readFileSync('.agents/skills/'+dir+'/SKILL.md','utf8')
  assert(text.startsWith('---')&&text.includes('name: '+dir)&&text.includes('description:'),dir)
 }
}
export function parse(raw){
 const item=content.parse(raw)
 for(const asset of item.assets)assert(statSync('brand/assets/'+asset).size,asset)
 const words=[item.hook,item.body,item.caption,item.cta,item.slides?.flat().join(' '),item.scenes?.flatMap(s=>[s.text,s.voice,s.subtitle]).join(' ')].join(' ')
 for(const match of words.matchAll(/Rp\s*[\d.,]*\d/gi)){
  const price='mulai dari '+match[0].toLowerCase()
  const offer=Object.entries(facts.pricing).find(([,p])=>p.toLowerCase()===price)
  assert(offer&&words.slice(0,match.index).toLowerCase().endsWith('mulai dari '),item.id+' harga')
  assert(words.toLowerCase().includes(offer[0].toLowerCase()),item.id+' paket tidak sesuai')
 }
 assert(!/David Johnson|dijamin (laris|naik)|pasti (laku|untung)/i.test(words),item.id+' klaim')
 return item
}
export function load(){
 const calendar=read(base+'.json').map(parse)
 const ids=read('content/campaigns/sample.json')
 const other=readdirSync('content/campaigns').filter(f=>f.endsWith('.json')&&f!=='sample.json').flatMap(f=>read('content/campaigns/'+f)).map(parse)
 const items=[...calendar,...other]
 assert.equal(new Set(items.map(i=>i.id)).size,items.length,'ID ganda')
 const samples=ids.map(id=>calendar.find(i=>i.id===id))
 assert(samples.every(Boolean),'ID sampel hilang')
 return {calendar,items,samples}
}
export function exportCalendar(calendar){
 const cols=[...new Set(calendar.flatMap(Object.keys))]
 const cell=v=>{const text=typeof v==='object'?JSON.stringify(v):String(v??'');return '"'+(/^[=+@\-\t\r]/.test(text)?"'":'')+text.replaceAll('"','""')+'"'}
 const csv=[cols.join(','),...calendar.map(i=>cols.map(k=>cell(i[k])).join(','))].join('\r\n')
 const md=calendar.map(i=>[
  '## '+i.publishAt.slice(0,16).replace('T',' · ')+' WIB — '+i.id,
  [i.format,i.template,i.pillar,i.stage,i.audience].join(' · '),i.objective,
  i.caption,i.hashtags.join(' '),'Visual — '+i.visual,
  'Aset — '+i.assets.join(', '),'Sumber — '+i.sources.join(', '),
  ...(i.slides||[]).map(([h,b],n)=>(n+1)+'. **'+h+'** '+b),
  ...(i.scenes||[]).map((s,n)=>'**Adegan '+(n+1)+' · '+s.duration+' detik** '+s.text+'\n\n'+s.visual+' · '+s.animation+'\n\nNarasi — '+s.voice+'\n\nTakarir — '+s.subtitle)
 ].join('\n\n')).join('\n\n')
 for(const [ext,data] of Object.entries({csv:'\uFEFF'+csv,md:'# Kalender 30 hari · Asia/Jakarta\n\nJam usulan untuk percobaan. Draf tanpa publikasi otomatis.\n\n'+md+'\n'})){
  const path=base+'.'+ext
  if(existsSync(path)&&readFileSync(path,'utf8')===data)continue
  writeFileSync(path+'.tmp',data)
  renameSync(path+'.tmp',path)
 }
}
