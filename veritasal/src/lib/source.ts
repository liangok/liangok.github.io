import type {Kind} from '../plugins/registry'
export interface Entry {
 slug:string; title:string; summary:string; type:Kind
 status:'Review'|'Published'|'Draft'|'Archived'
 visibility:'Public'|'Private'|'Unlisted'
 interests:string[]; related:string[]; template?:string; image?:string
}
export interface Source { list():Promise<Entry[]> }
// Build-time allowlist. Private drafts must never be written to public/.
export async function publicIndex(source:Source){
 const rows=(await source.list()).filter(r=>r.status==='Published'&&r.visibility==='Public')
 const ids=new Set(rows.map(r=>r.slug))
 return rows.map(({slug,title,summary,type,interests,related})=>({slug,title,summary,type,interests,related:related.filter(x=>ids.has(x))}))
}
export const futureRoutes={interest:'/explore/[interest]/',post:'/blog/[slug]/',work:'/works/[slug]/'} as const
