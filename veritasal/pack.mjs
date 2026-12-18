import {readFileSync as read,writeFileSync as write} from 'node:fs'
const html=f=>read('dist/'+f,'utf8')
const data={},pages={}
let head=html('index.html').split('<body>')[0]
for(const key of ['home','blog','explore','works','about','search']){
 const text=html((key==='home'?'':key+'/')+'index.html')
 let main=text.split('<body>')[1].split('<script src=')[0]
 main=main.replace(/(src|href)="(?:\.\.?\/)?([\w.-]+\.(jpg|png|svg|webp))"/g,(_,attr,file,ext)=>{
  data[file]??='data:image/'+({webp:'webp',jpg:'jpeg',png:'png',svg:'svg+xml'}[ext])+';base64,'+read('dist/'+file).toString('base64')
  return attr+'="@@'+file+'@@"'
 }).replace(/href="(?:\.\.?\/)?(?:(\w+)\/)?index.html(?:#([\w-]+))?"/g,(_,p,a)=>'href="#'+(p||'home')+(a?'/'+a:'')+'"')
 .replace(/href="#((?!home"|blog"|search"|about"|works"|explore")[a-z][a-z0-9-]*)"/g,'data-anchor="$1" href="#'+key+'/$1"')
 pages[key]=main
}
const js=html('site.js').replace(/start\(\)\s*$/,'')
write('Veritasal-V3.html',head+'<body><div id="app"></div><script>window.single=true;const pages='+JSON.stringify(pages)+',assets='+JSON.stringify(data)+';'+js+`
let current
function render(){
 const key=location.hash.slice(1).split('/')[0]||'home'
 if(!Object.hasOwn(pages,key)||key===current)return
 current=key
 document.getElementById('app').innerHTML=pages[key].replace(/@@(.*?)@@/g,(_,f)=>assets[f])
 document.title=(document.querySelector('nav [aria-current]')?.textContent||'搜索')+' · Veritasal'
 scrollTo({top:0,behavior:'instant'});start()
}
addEventListener('hashchange',render);render()
</script></body></html>`)
