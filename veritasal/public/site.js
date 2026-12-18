function start(){
 const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
 const page=$('#site').dataset.page,menu=$('#menu'),nav=$('nav')
 if(!window.single&&location.protocol.startsWith("http")&&$("#site").dataset.count==="on"&&navigator.doNotTrack!=="1")navigator.sendBeacon?.("/views/"+page)
 function toggle(v){nav.classList.toggle('open',v);menu.setAttribute('aria-expanded',String(v))}
 menu.onclick=()=>toggle(!nav.classList.contains('open'))
 document.onclick=e=>{if(!e.target.closest('header'))toggle(false)}
 document.onkeydown=e=>{if($('dialog[open]'))return;if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(page==='search')$('input').focus();else $('#find').click()}}
 window.onscroll=()=>{$('header').classList.toggle('glass',page==='home'&&scrollY<25)}
 window.onscroll()
 function setTheme(value){document.documentElement.dataset.theme=value;$('#theme').setAttribute('aria-pressed',String(value==='dark'))}
 setTheme(document.documentElement.dataset.theme||'light')
 $('#theme').onclick=()=>{setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');try{localStorage.setItem('veritasal-theme',document.documentElement.dataset.theme)}catch{}}
 $('#up').onclick=()=>scrollTo(0,0)
 $('#share').onclick=async()=>{
 if(location.protocol==='file:'){prompt('本机路径仅供本机使用。分享给他人请发送文件。',location.href);return}
 try{if(navigator.share)return await navigator.share({title:document.title,url:location.href})
 await navigator.clipboard.writeText(location.href);let msg=$('#msg');msg.textContent='已复制链接';setTimeout(()=>msg.textContent='',2000)}
 catch(e){if(e.name!=='AbortError')prompt('复制页面地址',location.href)}}
 const list=$('#list'),items=all('.item'),q=$('input'),filters=all('select'),more=$('#more')
 const saved=history.state?.page===page?history.state:null
 let size=saved?.size||6,reverse=saved?.reverse||false
 function remember(){
 history.replaceState({page,size,reverse,y:scrollY,q:q?.value,filters:filters.map(f=>f.value),opened:all('details').map(d=>d.open),ratio:$('[data-ratio][aria-pressed=true]')?.dataset.ratio},'')
 }
 document.onpointerdown=remember
 window.onpagehide=remember
 document.onkeydown=((old)=>e=>{
 if(e.key==='Enter')remember()
 if(nav.classList.contains('open')&&e.key==='Tab'){
 e.preventDefault();const seq=[...all('nav a'),menu];seq[(seq.indexOf(document.activeElement)+(e.shiftKey?-1:1)+seq.length)%seq.length].focus();return
 }
 old(e)
 })(document.onkeydown)
 menu.onclick=()=>{toggle(!nav.classList.contains('open'));if(nav.classList.contains('open'))$('nav a').focus()}
 function display(){
 const found=items.filter(x=>filters.every(f=>!f.value||x.dataset.filter.split(' ').includes(f.value))&&q.value.trim().toLowerCase().split(/\s+/).every(k=>(x.textContent+x.dataset.text).toLowerCase().includes(k)))
 if(page==='works')found.sort((a,b)=>a.textContent.localeCompare(b.textContent,'zh'))
 if(reverse)found.reverse()
 items.forEach(x=>x.hidden=true)
 found.forEach((x,i)=>{x.hidden=!!more&&i>=size;list.append(x)})
 if(more)more.hidden=found.length<=size
 $('#count').textContent=found.length?'共 '+found.length+' 条':'没有匹配结果，请更换关键词或清除筛选。'
 }
 if(list){
 q.oninput=()=>{size=6;display()};filters.forEach(f=>f.onchange=q.oninput)
 if(more)more.onclick=()=>{size+=6;display()}
 if($('#order'))$('#order').onclick=e=>{reverse=!reverse;e.currentTarget.textContent=page==='works'?(reverse?'标题降序 ↓':'标题升序 ↑'):(reverse?'最早在前 ↑':'最新在前 ↓');display()}
 if(page==='search'){q.value=new URLSearchParams(location.search).get('q')||'';q.focus({preventScroll:true})}
 if(saved){
 q.value=saved.q||'';filters.forEach((f,i)=>f.value=saved.filters[i]||'')
 if(reverse){reverse=false;$('#order').click()}
 }
 const clear=document.createElement('button');clear.textContent='清空';$('.controls').append(clear)
 clear.onclick=()=>{q.value='';filters.forEach(f=>f.selectedIndex=0);q.oninput();q.focus()}
 display()
 }
 all('details').forEach((d,i)=>{if(saved)d.open=saved.opened[i]})
 all('[data-ratio]').forEach(btn=>{
 btn.onclick=()=>{all('[data-ratio]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));$('#sample').style.aspectRatio=btn.dataset.ratio}
 if(saved?.ratio===btn.dataset.ratio)btn.click()
 })
 const dialog=$('dialog')
 if(dialog){
 const imgs=all('.zoom img'),canvas=$('.canvas'),pic=$('.canvas img')
 let index
 function show(i){
 index=(i+imgs.length)%imgs.length
 const img=imgs[index];pic.src=img.src;pic.alt=img.alt
 $('dialog p').textContent=(index+1)+' / '+imgs.length+'　'+img.alt
 canvas.classList.remove('big');$('#enlarge').textContent='放大'
 if(!dialog.open)dialog.showModal()
 }
 imgs.forEach((x,i)=>x.parentNode.onclick=()=>show(i))
 $('#close').onclick=()=>dialog.close()
 $('#next').onclick=()=>show(index+1);$('#prev').onclick=()=>show(index-1)
 pic.onclick=$('#enlarge').onclick=()=>{$('#enlarge').textContent=canvas.classList.toggle('big')?'适应窗口':'放大'}
 dialog.onkeydown=e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)}
 }
 function anchor(){
 const id=location.hash.slice(1).split('/')[window.single?1:0]
 const target=document.getElementById(id)
 if(!target)return
 if(target.matches('details'))target.open=true
 if(target.matches('.item')&&target.hidden){q.value='';filters.forEach(f=>f.selectedIndex=0);size=items.length;display()}
 target.scrollIntoView({block:target.matches('.item')?'center':'start',behavior:'instant'})
 }
 if(saved)scrollTo({top:saved.y,behavior:'instant'});else anchor()
 window.onhashchange=()=>{if(history.state?.page!==page)anchor()}
}
start()
