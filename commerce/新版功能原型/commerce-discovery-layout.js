/* 推荐页：顶部功能分发，下层内容浏览。 */
(()=>{
let toolsExpanded=false;

const previousHeader=header;
header=function(){return tab==='discover'?'':previousHeader.apply(this,arguments)};
const materialLabels={'c-skin':'好物高光','c-coffee':'咖啡日常','c-perfume':'香氛大片','c-shoe':'穿搭反转','c-chair':'家居质感','c-beauty':'美妆种草'};
const materialIds=['c-skin','c-coffee','c-perfume','c-shoe','c-chair','c-beauty'];
function materialShelf(){return `<section class="material-shelf" aria-labelledby="material-hot-title"><div class="material-heading"><h2 id="material-hot-title">热门营销玩法</h2><p>一句话生成爆款视频</p></div><div class="discovery-theme-rail" tabindex="0" aria-label="热门营销玩法素材">${materialIds.map(id=>{const item=commerceItems.find(x=>x.id===id);return `<button class="discovery-theme-card" data-commerce-template="${id}" aria-label="查看${item.title}素材详情"><img src="${item.img}" alt="${item.title}素材封面" loading="lazy"><strong>${item.title}</strong></button>`}).join('')}</div></section>`}
const previousHome=productHome;
productHome=function(){
 const shell=document.createElement('div');shell.innerHTML=previousHome.apply(this,arguments);
 const home=shell.querySelector('.product-home');if(!home)return shell.innerHTML;
 const surface=document.createElement('div');surface.className='discovery-content-surface';
 const cases=home.querySelector('.discovery-case-section'),browse=home.querySelector('.product-browse');
 const secondary=home.querySelector('.discovery-secondary-grid');
 if(secondary){
  const store=secondary.querySelector('[data-discovery-skill="探店视频"]');
  const primary=home.querySelector('.discovery-primary-grid');
  const selling=primary?.querySelector('[data-discovery-skill="视频带货"]');
  if(store&&selling){
   const videoEntry=selling.cloneNode(true);primary.append(videoEntry);
   selling.dataset.discoverySkill='视频复刻';selling.querySelector('strong').textContent='视频复刻';selling.querySelector('small').textContent='一键复刻爆款视频';
   secondary.prepend(store);store.hidden=false;
  }

  secondary.className='discovery-small-tools';secondary.setAttribute('aria-label','更多创作功能');
  const paths=[
   '<path d="m3 10 9-6 9 6M5 9v11h14V9M9 20v-6h6v6"/>',
   '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 8 9 4-9 4Z"/>',
   '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m7 15 4-5 6 7M15 7h2"/>',
   '<path d="M5 3h14v18H5zM8 7h8M8 11h8M8 15h5M8 18h7"/>',
   '<path d="M4 6h10M4 10h7M4 14h6m5-5 6 4-6 4Z"/>',
   '<path d="M4 4h16v13H9l-5 4ZM8 8h2m4 0h2M8 12h8"/>',
   '<path d="M4 4h6c2 0 2 2 2 2s0-2 2-2h6v15h-6c-2 0-2 2-2 2s0-2-2-2H4ZM12 6v15"/>',
   '<path d="M10 17V5l10-2v12M10 7l10-2"/><ellipse cx="7" cy="17" rx="3" ry="3"/><ellipse cx="17" cy="15" rx="3" ry="3"/>',
   '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="9" r="3"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/>',
   '<path d="m14 4 6 6-10 10H4v-6ZM11 7l6 6M3 5h5M5.5 2.5v5"/>'
  ];
  secondary.querySelectorAll('.discovery-skill').forEach((button,i)=>{
   button.hidden=false;const title=button.querySelector('strong').textContent;
   button.replaceChildren();const icon=document.createElement('span');icon.className='small-tool-icon';
   icon.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect class="small-tool-tint" x="6" y="3" width="14" height="15" rx="4"/>'+(paths[i]||({'AI形象改造':'<circle cx="12" cy="8" r="4"/><path d="M5 21v-3a7 7 0 0 1 14 0v3M19 3v4M17 5h4"/>','服装商拍':'<path d="m8 3-6 4 3 5 3-2v11h8V10l3 2 3-5-6-4a4 4 0 0 1-8 0Z"/>','情感口播':'<rect x="8" y="3" width="8" height="12" rx="4"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/>'}[button.dataset.discoverySkill]))+'</svg>';
   const label=document.createElement('span');label.className='small-tool-label';label.textContent=title;
   button.append(icon,label);
  });
  // Reorder after building icons so each tool retains its original symbol.
  ['情感口播','服装商拍','AI形象改造'].forEach(name=>{const button=secondary.querySelector('[data-discovery-skill="'+name+'"]');if(button)secondary.prepend(button)});
  secondary.id='discovery-tools-grid';
  const toggle=document.createElement('button');toggle.type='button';toggle.className='discovery-skill discovery-tools-toggle';toggle.dataset.toolsExpand='';
  secondary.append(toggle);
  function updateTools(){
   secondary.querySelectorAll('[data-discovery-skill]').forEach((button,i)=>button.hidden=!toolsExpanded&&i>=9);
   toggle.setAttribute('aria-expanded',String(toolsExpanded));toggle.setAttribute('aria-controls','discovery-tools-grid');toggle.setAttribute('aria-label',toolsExpanded?'折叠功能入口':'展开全部功能');
   toggle.innerHTML='<span class="small-tool-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(toolsExpanded?'m7 14 5-5 5 5':'m7 10 5 5 5-5')+'"/></svg></span><span class="small-tool-label">'+(toolsExpanded?'折叠':'全部功能')+'</span>';
  }
  updateTools();surface.append(secondary);
 }
 home.querySelector('[data-skills-toggle]')?.remove();
 if(cases)cases.remove();surface.insertAdjacentHTML('beforeend',materialShelf());
 if(browse){
  browse.querySelectorAll('.template-theme').forEach(section=>{
   const ids=[...new Set([...section.querySelectorAll('[data-template],[data-use]')].map(node=>{const t=templates.find(t=>t.id===(node.dataset.template||node.dataset.use));return t?.commerceId}).filter(Boolean))];
   const heading=section.querySelector('.theme-heading');if(!heading||!ids.length)return;
   if(heading.querySelector('h2')?.textContent==='生活场景'){ids.splice(0,ids.length,'c-coffee','c-chair','c-tea');}
   const rail=document.createElement('div');rail.className='discovery-theme-rail';rail.dataset.rail='';rail.setAttribute('aria-label',heading.textContent.trim()+'素材');rail.tabIndex=0;
   rail.innerHTML=ids.map(id=>{const item=commerceItems.find(x=>x.id===id);const t=templates.find(x=>x.commerceId===id&&previewBadges[x.id]);const badge=t?previewBadges[t.id]?.label:'';return `<button class="discovery-theme-card" data-commerce-template="${id}" aria-label="查看${item.title}素材详情"><img src="${item.img}" alt="${item.title}素材封面" loading="lazy">${badge?`<span class="discovery-theme-badge">${badge}</span>`:''}<strong>${item.title}</strong></button>`}).join('');
   section.replaceChildren(heading,rail);
  });surface.append(browse);
 }
 home.append(surface);
 return shell.innerHTML;
};
document.addEventListener('click',event=>{const button=event.target.closest('[data-tools-expand]');if(!button)return;toolsExpanded=!toolsExpanded;const screen=document.querySelector('#screen')||document.querySelector('.screen');const top=screen?.scrollTop||0;render();if(screen)screen.scrollTop=top;document.querySelector('[data-tools-expand]')?.focus({preventScroll:true})});
// Retired first-level destination: old links return to Discover.
const beforeRetiringIdeas=render;
render=function(){if(tab==='ideas'){tab='discover';const u=new URL(location.href);u.searchParams.set('tab','discover');u.searchParams.delete('campaign');u.searchParams.delete('campaignFilter');history.replaceState(history.state,'',u)}return beforeRetiringIdeas.apply(this,arguments)};
if(['discover','ideas'].includes(tab))render();
})();
