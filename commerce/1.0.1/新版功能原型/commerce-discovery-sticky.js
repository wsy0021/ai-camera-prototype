/* Compact Discover shortcuts appear after the original hero leaves view. */
(()=>{
const phone=document.querySelector('.phone'),view=document.querySelector('.phone>.view');if(!phone||!view)return;
const bar=document.createElement('nav');bar.className='discovery-sticky-shortcuts';bar.setAttribute('aria-label','带货快捷创作');bar.hidden=true;phone.append(bar);
let pending=false,hero=null;
function update(){pending=false;const next=view.querySelector('.discovery-primary-grid');if(next!==hero){hero=next;bar.replaceChildren();if(hero)for(const source of hero.querySelectorAll('[data-discovery-skill]')){const button=document.createElement('button');button.type='button';button.dataset.discoverySkill=source.dataset.discoverySkill;button.textContent=source.querySelector('strong')?.textContent||source.dataset.discoverySkill;bar.append(button)}}
const active=phone.dataset.productPage==='discover'&&hero&&hero.getBoundingClientRect().bottom<=view.getBoundingClientRect().top+1;
bar.hidden=!active;phone.classList.toggle('has-discovery-shortcuts',Boolean(active));if(active)bar.style.top=(view.getBoundingClientRect().top-phone.getBoundingClientRect().top)+'px';}
function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
view.addEventListener('scroll',schedule,{passive:true});new MutationObserver(schedule).observe(view,{childList:true,subtree:true});new MutationObserver(schedule).observe(phone,{attributes:true,attributeFilter:['data-product-page']});new ResizeObserver(schedule).observe(phone);schedule();
})();
