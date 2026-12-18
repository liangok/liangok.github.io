import type {ComponentType} from 'react'
export type Kind='Article'|'Project'|'Research'|'Note'|'Topic'|'Experiment'|'Custom Page'
export interface Plugin {
 id:string; version:string; description:string; schema:Record<string,unknown>
 validate:(value:unknown)=>boolean; source:string; allowed:Kind[]; fallback:string
 component:ComponentType<any>
}
// Only add explicitly imported components here. Never evaluate content as code.
const plugins=new Map<string,Plugin>()
export function register(p:Plugin){
 if(plugins.has(p.id))throw Error('Duplicate plugin '+p.id)
 plugins.set(p.id,p)
}
export function resolve(id:string,kind:Kind,value:unknown){
 const p=plugins.get(id)
 return p?.allowed.includes(kind)&&p.validate(value)?p:undefined
}
export const customRoutes=new Map<string,`/tools/${string}/`|`/lab/${string}/`>()
