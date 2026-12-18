import {defineCollection,z} from 'astro:content'
import {glob} from 'astro/loaders'
const text=z.string().trim().min(1)
const common={slugId:text.regex(/^[a-z][a-z0-9-]*$/),title:text,summary:text,published:z.boolean().default(false)}
const ordered={...common,order:z.number().int(),words:z.string().default('')}
const loader=(name:string)=>glob({pattern:'**/*.{md,mdx}',base:'./src/content/'+name})
export const collections={
 blog:defineCollection({loader:loader('blog'),schema:z.object({...common,date:text.regex(/^\d{4}\.\d{2}\.\d{2}$/),tag:text,path:text.regex(/^[^:/][^:]*$/).optional()})}),
 explore:defineCollection({loader:loader('explore'),schema:z.object({...ordered,domain:z.enum(['woodworking','photography','programming'])})}),
 works:defineCollection({loader:loader('works'),schema:z.object({...ordered,image:text.regex(/^[\w.-]+\.(webp|svg|png|jpg)$/),kind:text,status:text,interests:z.array(text).min(1)})})
}
