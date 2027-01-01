(() => {
 const dialog=document.querySelector('#reader'), $=s=>dialog.querySelector(s)
 const stage=$('.stage'), img=$('img'), range=$('input'), status=$('[role=status]')
 let folder,page,zoom=1,start
 function size(factor=zoom){
   zoom=Math.max(1,Math.min(5,factor))
   if(!img.naturalWidth)return
   const x=(stage.scrollLeft+stage.clientWidth/2)/stage.scrollWidth
   const y=(stage.scrollTop+stage.clientHeight/2)/stage.scrollHeight
   img.style.width=Math.min(stage.clientWidth,stage.clientHeight*img.naturalWidth/img.naturalHeight)*zoom+'px'
   stage.scrollLeft=x*stage.scrollWidth-stage.clientWidth/2
   stage.scrollTop=y*stage.scrollHeight-stage.clientHeight/2
   $('#minus').disabled=zoom===1
   $('#plus').disabled=zoom===5
 }
 function show(n){
   page=Math.max(1,Math.min(+range.max,n))
   range.value=page
   $('output').textContent=page+' / '+range.max
   $('#prev').disabled=page===1
   $('#next').disabled=page===+range.max
   status.textContent='加载中…'
   img.hidden=true
   img.alt='第 '+page+' 页'
   img.src=folder+'/'+page+'.webp'
 }
 img.onload=()=>{status.textContent='';img.hidden=false;size()}
 img.onerror=()=>status.textContent='页面加载失败，请检查网络后重试'
 document.querySelectorAll('[data-folder]').forEach(button=>button.onclick=()=>{
   folder=button.dataset.folder
   zoom=1
   range.max=button.dataset.pages
   $('strong').textContent=button.closest('article').querySelector('.card-title').textContent
   dialog.showModal()
   show(1)
 })
 $('#prev').onclick=()=>show(page-1)
 $('#next').onclick=()=>show(page+1)
 range.oninput=()=>show(+range.value)
 $('#minus').onclick=()=>size(zoom-.5)
 $('#plus').onclick=()=>size(zoom+.5)
 $('#fit').onclick=()=>size(1)
 $('#close-plan').onclick=()=>dialog.close()
 $('#full').hidden=!document.fullscreenEnabled
 $('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
 document.addEventListener('fullscreenchange',()=>$('#full').textContent=document.fullscreenElement?'退出全屏':'全屏')
 dialog.onclose=()=>{if(document.fullscreenElement===document.documentElement)document.exitFullscreen()}
 dialog.onkeydown=e=>{
   if(e.target===range)return
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(page+(e.key==='ArrowLeft'?-1:1))}
 }
 stage.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null
 stage.ontouchend=e=>{
   if(!start||zoom>1)return
   const end=e.changedTouches[0],dx=end.clientX-start.clientX
   if(Math.abs(dx)>Math.max(45,Math.abs(end.clientY-start.clientY)))show(page+(dx<0?1:-1))
   start=null
 }
 new ResizeObserver(()=>{if(dialog.open)size()}).observe(stage)
})()

