import React from 'react'
import {BrandBackground,BrandFooter,BrandIntro,Lino,c,isLight,type Source,type Tone} from './Brand'
import t from '../brand/design-tokens.json'
import type {Item} from './schema'

const layouts:Record<string,[string,Tone,string]>={
 education:['Belajar bareng LINO','ink','tanya'], promotion:['Layanan','blue','tunjuk'], showcase:['Sorotan','ice','periksa'],
 solution:['Solusi','paper','kedip'],tips:['Tips LINO','ice','tunjuk'],faq:['Tanya LINO','blue','tanya'],
 comparison:['Bandingkan','paper','periksa'],portfolio:['Portofolio','paper','kerja'],pricing:['Paket website','ink','kaget'],
 announcement:['Kabar','blue','pesta'],guide:['Langkah','ice','halo'],audit:['Audit website','paper','periksa'],
 mistakes:['Kekeliruan','ink','kaget'],checklist:['Daftar periksa','ice','kedip'],narrative:['Cerita','blue','hati'],
 conversion:['Konsultasi','ink','halo'],poll:['Pilih satu','ice','tanya'],question:['Tanya kami','paper','halo'],
 backstage:['Di balik layar','ink','kerja'],preview:['Kiat LINO','blue','periksa'],consultation:['Konsultasi','ink','hati'],
 interactive:['Cerita LINO','blue','tanya'],transformation:['Perubahan','blue','kedip'],demo:['Demo','paper','kerja'],
 problem:['Kendala','ice','kaget'],scroll:['Jelajah','ink','periksa'],kinetic:['Sekilas','blue','pesta']
}
export function Poster({item,src,i=0}:{item:Item,src:Source,i?:number}){
 const {format,square,template,slides}=item
 const cover=format==='reels',vertical=cover||format==='story',total=slides?.length||1,last=total>1&&i===total-1
 const [label,base,defaultPose]=layouts[template]
 const [title,body]=slides?.[i]||[item.hook,item.body]
 const inner=i>0&&!last&&format==='carousel'
 const tone:Tone=last?'ink':i?(['ice','paper','blue','paper','ice'] as const)[(i-1)%5]:format==='carousel'&&template==='education'?'blue':base
 const light=isLight(tone)
 const pose=last?'hati':inner?['tanya','kaget','periksa','kerja','tunjuk'][(i-1)%5]:i?'kedip':item.pose||defaultPose
 const accent=light?c.blue:tone==='blue'?c.paper:c.brand
 const size=square?300:vertical?cover?660:504:inner?340:445
 const largeTitle=title.length<16&&!square
 const emphasis=item.emphasis&&title.endsWith(item.emphasis)?item.emphasis:''
 const titleSize=largeTitle?156:square?78:inner?90:cover?130:vertical?111:title.length>46?98:t.social.headline
 const split=!vertical&&!inner
 const heading=<h1 style={{fontSize:titleSize}}>
 {emphasis?<>{title.slice(0,-emphasis.length)}<br/><span style={{color:accent}}>{emphasis}</span></>:title}</h1>
 const copy=<p style={{fontSize:square?32:split?36:t.social.body}}>{body}</p>
 const art=<Lino src={src} size={size} light={light} pose={pose}/>
 const badge=template==='portfolio'?item.portfolioLabel||label:last?'Langkah berikutnya':label
 return <BrandBackground src={src} tone={tone} padding={item.safe||t.social.safe[square?'square':format==='carousel'?'feed':format]}>
 <BrandIntro src={src} light={light} label={badge}/>
 {inner&&<div data-check style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
 <span style={{fontFamily:t.display,fontSize:300,lineHeight:1,color:accent,letterSpacing:'-.04em'}}>{String(i).padStart(2,'0')}</span>{art}</div>}
 <div data-check style={{display:'grid',gap:32}}>{heading}{!split&&!cover&&copy}</div>
 {!inner&&<div data-check style={{display:'flex',justifyContent:template==='poll'||template==='question'?'flex-start':'center',alignItems:'center',gap:30,flexDirection:template==='portfolio'?'row-reverse':'row'}}>
 {split&&<div style={{flex:1}}>{copy}</div>}{art}
 </div>}
 <BrandFooter light={light} text={total>1&&!last?(vertical?'Lanjut':'Geser untuk cek'):cover?'Tonton Reels':item.cta} i={i} total={total}/>
 </BrandBackground>
}
