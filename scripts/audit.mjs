import {browser} from './browser.mjs'
import {mkdirSync,writeFileSync} from 'node:fs'
const dest='brand/references/website/'+new Date().toISOString().replace(/[:.]/g,'-')
mkdirSync(dest,{recursive:true})
const site='https://www.liniweb.site'
const b=await browser()
const p=await b.newPage({locale:'id-ID'})
p.setDefaultTimeout(12000)
const snap=(name,options={})=>p.screenshot({path:dest+'/'+name+'.jpg',quality:82,animations:'disabled',...options})
async function visit(url){
 const r=await p.goto(url,{waitUntil:'domcontentloaded',timeout:45000})
 if(!r.ok())throw Error(url+' '+r.status())
 await p.evaluate(()=>document.fonts.ready)
 await p.waitForTimeout(1250)
}
try{
 for(const width of [1440,390,768,1920]){
  await p.setViewportSize({width,height:width===390?844:1080})
  await visit(site+(width===1440?'/':'/id'))
  const data=await p.evaluate(()=>{
   const styles=[...document.querySelectorAll('body,nav,nav a,h1,h2,h3,p,section,footer,a[href^="https://wa.me"],[class*="font-"]')].map(el=>{
    const css=getComputedStyle(el)
    return {tag:el.tagName,label:el.innerText?.slice(0,55),...Object.fromEntries('fontFamily fontSize fontWeight lineHeight letterSpacing color backgroundColor backgroundImage borderRadius padding gap maxWidth boxShadow textAlign textTransform transitionDuration animationName'.split(' ').map(k=>[k,css[k]]))}
   })
   return {url:location.href,styles,text:document.body.innerText,logo:document.querySelector('nav a svg')?.outerHTML,links:[...new Set([...document.links].map(a=>a.href))],fonts:performance.getEntriesByType('resource').filter(r=>r.name.includes('.woff')).map(r=>r.name)}
  })
  writeFileSync(dest+'/'+width+'.json',JSON.stringify(data,null,2))
  console.log(width,data.url,data.styles[0].fontFamily,data.fonts)
  const parts=p.locator('nav,main section,footer')
  for(let i=0;i<await parts.count();i++){
   const el=parts.nth(i)
   await el.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}))
   await p.waitForTimeout(750)
   if(width===1440||width===390) await el.screenshot({path:dest+'/'+width+'-'+i+'.jpg',quality:86,animations:'disabled'})
  }
  await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
  await p.waitForTimeout(700)
  await snap(width+'-home',{fullPage:true})
 }
 await p.setViewportSize({width:1440,height:950})
 for(const slug of ['cases','contact','about','article']){
  await visit(site+'/id/'+slug)
  await snap(slug)
  writeFileSync(dest+'/'+slug+'.txt',await p.locator('body').innerText())
 }
 try{
  await visit('https://www.instagram.com/liniweb.id/')
  await p.waitForTimeout(2000)
  await p.keyboard.press('Escape')
  await p.waitForTimeout(1300)
  await snap('instagram',{fullPage:true})
  writeFileSync(dest+'/instagram.json',JSON.stringify(await p.evaluate(()=>({bio:document.querySelector('meta[name=description]')?.content,text:document.body.innerText}))))
 }catch(e){console.warn('Instagram tidak terverifikasi',e.message)}
 console.log(dest)
}finally{await b.close()}
