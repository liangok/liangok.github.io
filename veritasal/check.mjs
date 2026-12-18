import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
const html=file=>fs.readFileSync(file,'utf8')
for(const folder of ['','about','explore','blog','search','works']){
 const file=path.join('dist',folder,'index.html')
 const page=html(file)
 assert(page.includes('data-page="'+(folder||'home')+'"'))
 for(const [,ref] of page.matchAll(/(?:src|href)="([^"]+)"/g)){
  if(/^(https?:|mailto:|data:)/.test(ref))continue
  const [route,id]=ref.split('#')
  const dest=route?path.join(path.dirname(file),route):file
  assert(fs.existsSync(dest),dest)
  if(id)assert(html(dest).includes('id="'+id+'"'),dest+'#'+id)
 }
}
const portable=html('Veritasal-V3.html')
assert(portable.includes('window.single=true'))
console.log('6 pages, assets, internal links and portable shell checked')
