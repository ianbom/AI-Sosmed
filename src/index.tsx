import React,{useEffect,useState} from 'react'
import {registerRoot,Composition,Sequence,Audio,staticFile,useCurrentFrame,interpolate,Easing,delayRender,continueRender,cancelRender} from 'remotion'
import {BrandBackground,BrandIntro,Lino,c,isLight,type Tone} from './Brand'
import {Poster} from './Poster'
import t from '../brand/design-tokens.json'
import type {Item} from './schema'
import calendar from '../content/calendar/30-day-calendar.json'
import sampleIds from '../content/campaigns/sample.json'
const samples=[...sampleIds.map(id=>calendar.find(x=>x.id===id)!),...calendar.filter(item=>!sampleIds.includes(item.id))]
const src=(file:string)=>staticFile('assets/'+file)
const ease=Easing.bezier(...t.social.easing as [number,number,number,number])
const progress=(f:number,end:number)=>interpolate(f,[0,end],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:ease})
function KineticTypography({text,frame}:{text:string,frame:number}){
 return <h1 style={{fontSize:text.length>52?68:text.length>34?84:t.social.headline}}>{text.split(' ').map((word,i)=>{
  const p=progress(frame-i*2,14)
  return <React.Fragment key={i}><span style={{display:'inline-block',opacity:.18+.82*p,transform:'translateY('+((1-p)*58)+'px)'}}>{word}</span>{' '}</React.Fragment>
 })}</h1>
}
const AnimatedHeadline=KineticTypography
const TextReveal=({f,children}:{f:number,children:React.ReactNode})=><div style={{opacity:progress(f,14),transform:'translateY('+((1-progress(f,19))*80)+'px)'}}>{children}</div>
const FeatureHighlight=({index,f}:{index:number,f:number})=><div style={{marginLeft:'auto',width:'fit-content',transform:'scale('+(0.82+progress(f,30)*.18)+')'}}><BrandPattern index={index} src={src} size={468} angle={f*.26+index*15}/></div>
const AnimatedCTA=({f,text}:{f:number,text:string})=><TextReveal f={f-7}><BrandCTA text={text}/></TextReveal>
const BrandOutro=({f,text}:{f:number,text:string})=><><FeatureHighlight f={f} index={2}/><AnimatedCTA f={f} text={text}/></>
const Subtitle=({text}:{text:string})=><p style={{fontSize:39,background:c.ink,color:c.white,borderRadius:22,padding:'20px 25px'}}>{text}</p>
const BrowserAnimation=({item,f}:{item:Item,f:number})=><div style={{transform:'scale('+(.92+.08*progress(f,28)+.04*f/150)+')'}}><BrowserMockup url={src(item.image||'images/liniweb.jpg')} height={410}/></div>
const MobileScrollAnimation=({item,p}:{item:Item,p:number})=><MobileMockup url={src(item.image||'images/liniweb.jpg')} height={620} offset={p*165}/>
const WebsiteReveal=({item,f,p}:{item:Item,f:number,p:number})=>item.template==='scroll'?<MobileScrollAnimation item={item} p={p}/>:<BrowserAnimation item={item} f={f}/>
function PortfolioTransition({item,index,p}:{item:Item,index:number,p:number}){
 return <PortfolioPreview item={item} src={src} height={590} offset={Math.min(1150,([0,40,90,120,520][index]??920)+p*([40,50,30,400,400][index]??35))}/>
}
function Steps({item,index,f,dark}:{item:Item,index:number,f:number,dark:boolean}){
 const pair=item.template==='transformation'
 return <div style={{display:'grid',gap:16}}>{item.scenes!.slice(2,pair?4:5).map((s,i)=>{
  const active=i+2===index
  return <div key={i} style={{borderRadius:t.social.radius,background:active?c.brand:dark?c.white+'20':c.white,color:active?c.ink:'inherit',padding:'24px 28px',fontWeight:700,fontSize:40,transform:'translateX('+((1-progress(f-i*3,21))*65)+'px)'}}>
   {pair?(i?'Sesudah':'Sebelum'):'0'+(i+1)}　{s.text}
  </div>
 })}</div>
}
function Scene({item,index}:{item:Item,index:number}){
 const f=useCurrentFrame(),scene=item.scenes![index],frames=Math.round(scene.duration*30)
 const p=f/frames,kind=scene.visual
 const variant={
  portfolio:['Portofolio','Koleksi'],transformation:['Sebelum','Sesudah'],solution:['Kendala','Solusi'],education:['@liniweb.id','@liniweb.id'],tips:['Tips','Langkah'],demo:['Demo','Fitur'],problem:['Kendala','Coba ini'],promotion:['Layanan','Konsultasi'],scroll:['Jelajah','Pratinjau'],kinetic:['Tanya jawab','LiniWeb']
 }[item.template]!
 const dark=kind==='cta'||kind==='portfolio'||index%2===0
 const shift=progress(f,15),out=progress(f-frames+10,10)
 const steps=['demo','solution','problem','promotion','transformation','tips'].includes(item.template)&&index>=2&&index<=4&&kind!=='cta'
 return <BrandBackground src={src} padding={item.safe||t.social.safe.reels} dark={dark} tone={index===1?c.sky:c.violet}>
 <BrandIntro src={src} label={variant[index<2?0:1]}/>
 <div style={{display:'grid',gap:48,transform:'translateY('+(-out*35)+'px)'}}>
 
 <AnimatedHeadline text={steps&&index<5&&item.scenes!.length===6?(item.template==='transformation'?'Contoh judul jasa':item.scenes![0].text):scene.text} frame={f+8}/>
 {steps?<Steps item={item} index={index} f={f} dark={dark}/>:kind==='portfolio'?<PortfolioTransition item={item} index={index} p={p}/>:kind==='cta'?<BrandOutro f={f} text={scene.text===item.cta?'@liniweb.id':'WhatsApp di bio'}/>:kind==='site'?<TextReveal f={f}><WebsiteReveal item={item} f={f} p={p}/></TextReveal>:kind==='type'||item.template==='kinetic'?<div style={{height:125,display:'flex',alignItems:'center'}}><div style={{height:20,background:c.brand,width:progress(f,35)*82+'%'}}/></div>:<FeatureHighlight index={index} f={f}/>}
 </div>
 {item.subtitles!==false?<Subtitle text={scene.subtitle}/>:<span/>}
 {index<item.scenes!.length-1&&<div style={{position:'absolute',inset:'-400px -200px',background:c.brand,transform:'translateX('+((1-out)*104)+'%)'}}/>}
 {index>0&&<div style={{position:'absolute',inset:'-400px -200px',background:c.brand,transform:'translateX('+(-shift*104)+'%)'}}/>}
 <div style={{position:'absolute',left:0,right:0,bottom:-22,height:7,background:c.muted+'55'}}><div style={{height:'100%',background:c.brand,width:100*(index+p)/item.scenes!.length+'%'}}/></div>
 </BrandBackground>
}
function Movie({item}:{item:Item}){
 const [handle]=useState(()=>delayRender('Aset lokal'))
 useEffect(()=>{
  Promise.all([document.fonts.load('400 110px Anton'),document.fonts.load('700 90px "Plus Jakarta Sans"'),...item.assets.filter(a=>/webp|jpg|svg|png/.test(a)).map(a=>{const img=new Image();img.src=src(a);return img.decode()})]).then(()=>continueRender(handle)).catch(cancelRender)
 },[handle,item])
 let start=0
 return <>{item.scenes!.map((s,index)=>{
  const from=start,durationInFrames=Math.round(s.duration*30)
  start+=durationInFrames
  return <Sequence key={index} from={from} durationInFrames={durationInFrames} name={s.text}><Scene item={item} index={index}/></Sequence>
 })}{item.audio&&<Audio src={src(item.audio)} volume={.8}/>}{item.music&&<Audio src={src(item.music)} volume={.15}/>}</>
}
const Root=()=> <>{(samples as unknown as Item[]).map(item=>item.scenes?
 <Composition key={item.id} id={item.id} component={Movie} defaultProps={{item}} calculateMetadata={({props})=>({durationInFrames:Math.round(props.item.duration!*30)})} fps={30} durationInFrames={item.duration!*30} width={1080} height={1920}/>:
 <Composition key={item.id} id={item.id} component={()=> <Poster item={item} src={src} i={Math.floor(useCurrentFrame()/60)}/>} durationInFrames={60*(item.slides?.length||1)} width={1080} height={item.square?1080:item.format==='story'?1920:1350} fps={30}/>)}</>
registerRoot(Root)
