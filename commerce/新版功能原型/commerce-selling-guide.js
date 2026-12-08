/* Persistent preparation steps above the scrolling form. */
(()=>{
 const phone=document.querySelector('.phone'),screen=document.querySelector('#screen');
 let panel;
 function flow(){return [...screen.querySelectorAll('.selling-card[data-flow-kind]')].map(el=>({kind:el.dataset.flowKind,title:el.dataset.flowTitle}))}
 function progress(){if(!panel)return;const steps=flow();const missing=steps.findIndex(s=>s.kind==='image'&&!draft.image||s.kind==='reference'&&(!draft.referenceVideo||draft.referenceVideo.unavailable)||s.kind==='description'&&!draft.selling.trim());const current=missing>=0?missing:Math.max(0,steps.findIndex(s=>['settings','analysis'].includes(s.kind)));panel.querySelectorAll('[data-guide-step]').forEach((el,i)=>{el.classList.toggle('complete',i<current);el.classList.toggle('current',i===current);el.querySelector('b').textContent=i<current?'✓':String(i+1);if(i===current)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});}
 function mount(){panel?.remove();panel=null;screen.style.transform='';phone.classList.remove('selling-guide-visible');if(!screen.querySelector('.selling-card-layout'))return;panel=document.createElement('section');panel.className='selling-process-guide selling-process-pinned';panel.setAttribute('aria-label','制作步骤');const steps=flow(),output=feature?.id==='ai-makeover'?'开始分析':feature?.media==='photo'?'生成图片':'生成视频';panel.innerHTML='<ol>'+[...steps.map(s=>s.title),output].map((name,i)=>`<li data-guide-step="${i}"><b>${i+1}</b><span>${esc(name)}</span></li>`).join('')+'</ol>';phone.insertBefore(panel,screen);progress();}
 screen.addEventListener('input',()=>requestAnimationFrame(progress));
 const before=render;render=function(){before();mount()};mount();
})();
