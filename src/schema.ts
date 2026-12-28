import {z} from 'zod'
import templates from './templates.json' with {type:'json'}
const line=z.string().trim().min(1)
const asset=z.string().regex(/^(?:[\w-]+\/)+[\w-]+\.(?:svg|webp|png|jpe?g|woff2|wav|mp3|m4a)$/)
export const content=z.object({
 id:z.string().regex(/^[a-z][a-z0-9-]+$/),title:line,campaign:line,platform:z.literal('Instagram'),
 format:z.enum(['feed','carousel','story','reels']),pillar:line,stage:z.enum(['awareness','consideration','conversion','retention']),
 audience:line,objective:line,hook:line,body:line,caption:line,cta:line,hashtags:z.array(z.string().regex(/^#[\p{L}\d_]+$/u)).min(1),
 visual:line,template:line,assets:z.array(asset).min(1),sources:z.array(z.url({protocol:/^https$/})).min(1),
 publishAt:z.iso.datetime({offset:true}).refine(x=>x.endsWith('+07:00')),approval:z.enum(['draft','approved','rejected']),
 renderStatus:z.enum(['pending','rendered','failed']),outputPath:z.string().regex(/^output\/[a-z-]+\/[a-z0-9-]+$/),
 metrics:z.record(z.string(),z.number().nonnegative()),square:z.boolean().optional(),
 safe:z.tuple([z.int().nonnegative(),z.int().nonnegative(),z.int().nonnegative(),z.int().nonnegative()]).optional(),
 slides:z.array(z.tuple([line,line])).min(1).optional(),duration:z.number().min(15).max(45).optional(),
 scenes:z.array(z.object({text:line,voice:line,subtitle:line,visual:z.enum(['type','lino','cta']),pose:z.enum(['halo','tunjuk','tanya','pesta','kerja','kedip','periksa','kaget','hati','depan']).optional(),animation:line,duration:z.number().positive()})).min(2).optional(),
 pose:z.enum(['halo','tunjuk','tanya','pesta','kerja','kedip','periksa','kaget','hati','depan']).optional(),emphasis:line.optional(),portfolioLabel:line.optional(),audio:asset.optional(),music:asset.optional(),image:asset.optional(),subtitles:z.boolean().optional()
}).superRefine((v,ctx)=>{
 const fail=(message:string)=>ctx.addIssue({code:'custom',message:v.id+' '+message})
 if(!templates[v.format].includes(v.template))fail('template tidak sesuai')
 if(v.outputPath!=='output/'+v.format+'/'+v.id)fail('jalur keluaran')
 if(v.format==='carousel'&&(v.slides?.length??0)<2)fail('slide kurang')
 if(v.image&&!/\.(png|webp|jpe?g)$/.test(v.image))fail('format gambar')
 for(const sound of [v.audio,v.music])if(sound&&!/\.(wav|mp3|m4a)$/.test(sound))fail('format audio')
 if(v.format==='reels'&&v.scenes?.some(s=>s.text.length>90||s.subtitle.length>155))fail('pecah teks panjang menjadi adegan lebih pendek')
 if(v.slides&&v.format!=='story'&&v.format!=='carousel')fail('format slide')
 if(v.format!=='reels'&&(v.scenes||v.audio||v.music||v.duration))fail('format video')
 if(v.safe&&(v.safe[1]+v.safe[3]>=1080||v.safe[0]+v.safe[2]>=(v.square?1080:['feed','carousel'].includes(v.format)?1350:1920)))fail('area aman')
 if(v.square&&v.format!=='feed')fail('persegi hanya feed')
 if(v.format==='reels'&&(!v.duration||!v.scenes||Math.round(v.duration*30)!==v.scenes.reduce((n,s)=>n+Math.round(s.duration*30),0)))fail('durasi adegan')
 if(v.scenes?.some(s=>Math.round(s.duration*30)<1))fail('adegan kosong')
 for(const path of [v.music,v.audio,v.image])if(path&&!v.assets.includes(path))fail('aset tidak terdaftar')
 if(v.template==='portfolio'&&!v.sources.length)fail('portofolio tanpa sumber')
})
export type Item=z.infer<typeof content>
