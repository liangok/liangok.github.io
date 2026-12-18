import {getCollection, render} from 'astro:content'
export const nav = {home:'首页',blog:'文章',explore:'兴趣空间',works:'作品',about:'关于',search:'搜索'}
export const hero='sample.svg'
export const fields=[
 {id:'woodworking',title:'木工',en:'Woodworking',summary:'从木材的纹理到榫肩的配合，记录一张工作台从尺寸推算到试配的过程。',topics:'选材 · 榫卯 · 家具设计'},
 {id:'photography',title:'摄影',en:'Photography',summary:'一张照片里，视线最先停在哪里？从取景、构图和自然光开始，学习怎样看一幅画面。',topics:'构图 · 光影 · 取景'},
 {id:'programming',title:'编程',en:'Programming',summary:'把书里的算法写成能运行的程序。这里也收录环境搭建、开发工具和个人网站的实践。',topics:'算法 · 软件 · 个人开发'}
]
const ids=new Set<string>()
async function read(name:'blog'|'explore'|'works'):Promise<any[]>{
 const rows=await getCollection(name)
 return Promise.all(rows.filter(e=>e.data.published).map(async e=>{
   const d=e.data
   if(ids.has(d.slugId))throw Error('Duplicate slugId '+d.slugId)
   ids.add(d.slugId)
   const body=e.body?.trim()||''
   if(!body&&(name==='explore'||(name==='blog'&&!('path' in d&&d.path))))throw Error('Missing body '+e.id)
   return {...d,body,Content:body?(await render(e)).Content:null}
 }))
}
export const posts=(await read('blog')).sort((a,b)=>b.date.localeCompare(a.date)).map(p=>({...p,slug:p.slugId,interests:['技术','编程','建站'].includes(p.tag)?['编程']:[],href:p.path?'https://liangok.github.io/'+p.path+'/':null}))
export const projects=(await read('works')).sort((a,b)=>a.order-b.order).map(p=>({...p,id:p.slugId}))
const entries=(await read('explore')).sort((a,b)=>a.order-b.order)
export const notes=fields.map(f=>entries.filter(n=>n.domain===f.id))
export const search=[
 ...fields.map((f,i)=>({...f,group:'兴趣空间',type:'领域',target:'explore#'+f.id,interests:[f.title],words:f.topics+f.en})),
 ...entries.map(n=>({...n,group:'兴趣空间',type:'笔记',interests:[fields.find(f=>f.id===n.domain)!.title],target:'explore#'+n.slugId,words:n.words+' '+n.body})),
 ...posts.map(p=>({...p,group:'文章',type:p.tag,target:'blog#'+p.slug,words:(p.path||'')+p.date+p.body})),
 ...projects.map(p=>({...p,group:'作品',type:p.kind,target:'works#'+p.id,words:p.status+' '+p.words})),
 {title:'关于 Aokai',summary:'个人介绍、兴趣与联系方式。',type:'个人介绍',target:'about',group:'关于',words:'Veritasal GitHub',interests:[]}
]
