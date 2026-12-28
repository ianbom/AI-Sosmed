import React from 'react'
import t from '../brand/design-tokens.json'
import facts from '../brand/business-facts.json'
export const c=t.colors
export type Source=(file:string)=>string
export type Tone='ink'|'blue'|'paper'|'ice'
export const isLight=(tone:Tone)=>tone==='paper'||tone==='ice'
export const mascot=(pose:string)=>pose==='depan'?'mascot/LINO-3-Tampak/LINO-01-Depan.png':'mascot/poses/'+pose+'.png'
export function BrandTypography({src}:{src:Source}){
 return <style>{`
 @font-face{font-family:"${t.font}";font-weight:200 800;src:url("${src('fonts/plusjakartasans.ttf')}")}
 @font-face{font-family:${t.display};font-weight:400;src:url("${src('fonts/anton.ttf')}")}
 *{box-sizing:border-box}body,h1,p{margin:0}
 h1{font-family:${t.display};font-weight:400;line-height:1.08;text-transform:uppercase;letter-spacing:-.012em;text-wrap:balance}
 p{font-size:${t.social.body}px;line-height:1.32;letter-spacing:-.027em;font-weight:650;text-wrap:pretty}
 `}</style>
}
export function BrandLogo({src,light}:{src:Source,light:boolean}){
 return <div style={{display:'flex',alignItems:'center',gap:18,fontSize:38,fontWeight:800,letterSpacing:'-.055em'}}>
 <div style={{display:'grid',placeItems:'center',width:126,height:88,borderRadius:23,background:light?c.ink:'transparent'}}>
 <img alt="LW" src={src(t.logo)} style={{width:light?94:124,height:'auto'}}/></div>LiniWeb</div>
}
export function BrandIntro({src,label,light}:{src:Source,label:string,light:boolean}){
 return <header data-check style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:18}}>
 <BrandLogo src={src} light={light}/>
 <span style={{fontSize:24,fontWeight:800,letterSpacing:2.6,textTransform:'uppercase',textAlign:'right'}}>{label}</span></header>
}
export function BrandBackground({src,tone,children,padding}:{src:Source,tone:Tone,children:React.ReactNode,padding:number[]}){
 const light=isLight(tone)
 return <main style={{width:'100%',height:'100%',position:'relative',overflow:'hidden',background:c[tone],color:light?c.ink:c.white,fontFamily:t.font}}>
 <BrandTypography src={src}/>
 <div aria-hidden style={{position:'absolute',inset:0,background:'radial-gradient('+(light?c.blue:c.white)+'47 2.2px,transparent 2.8px) 0 0/19px 19px',maskImage:'radial-gradient(ellipse at 98% 69%,black, transparent 37%),radial-gradient(ellipse at 4% 23%,#0006, transparent 26%)'}}/>
 <section style={{position:'absolute',inset:padding.map(n=>n+'px').join(' '),display:'flex',flexDirection:'column',justifyContent:'space-between',gap:18}}>{children}</section>
 </main>
}
export function Lino({src,pose,size,light,frame=0}:{src:Source,pose:string,size:number,light:boolean,frame?:number}){
 const accent=light?c.blue:c.cyan
 return <div style={{position:'relative',width:size,height:size,flexShrink:0}}>
 <svg aria-hidden viewBox="0 0 500 500" style={{position:'absolute',inset:0,width:'100%',height:'100%',overflow:'visible'}}>
 <circle cx="250" cy="250" r="198" fill={light?c.white:c.navy}/>
 <g transform={'rotate('+(-24+7*Math.sin(frame/40))+' 250 250)'}>
 <ellipse cx="250" cy="250" rx="269" ry="105" stroke={accent} strokeWidth="4" fill="none"/>
 <circle cx="519" cy="250" r="14" fill={c.brand}/></g>
 {[[55,129,1],[427,75,.7],[447,387,.55]].map(([x,y,k],i)=><path key={i} d="M0 -41 Q5 -5 38 0 Q5 5 0 41 Q-5 5 -38 0 Q-5 -5 0 -41" transform={'translate('+x+' '+y+') scale('+k*(1+.16*Math.sin(frame/8+i))+')'} fill={i===1?c.brand:accent}/>)}
 </svg>
 <img alt={'LINO · '+pose} src={src(mascot(pose))} style={{position:'absolute',inset:'4%',height:'92%',width:'92%',objectFit:'contain',transform:'translateY('+Math.sin(frame/17)*9+'px)'}}/>
 </div>
}
export function BrandFooter({text,i,total,light}:{text:string,i:number,total:number,light:boolean}){
 return <footer data-check style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:28,fontWeight:800,fontSize:32,letterSpacing:'-.025em'}}>
 <div style={{display:'flex',alignItems:'center',gap:16}}>
 <svg viewBox="0 0 72 72" width="68" height="68" style={{flexShrink:0}}><circle cx="36" cy="36" r="35" fill={light?c.blue:c.brand}/><path d="M16 36H53M37 19L54 36 37 53" fill="none" stroke={light?c.white:c.ink} strokeWidth="5"/></svg>{text}</div>
 {total>1?<b style={{whiteSpace:'nowrap'}}>{String(i+1).padStart(2,'0')} / {String(total).padStart(2,'0')}</b>:<span style={{fontSize:28}}>{facts.instagram}</span>}
 </footer>
}
