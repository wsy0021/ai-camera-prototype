/* 推荐页：顶部功能分发，下层内容浏览。 */
(()=>{
let toolsExpanded=false;

const previousHeader=header;
header=function(){return tab==='discover'?'':previousHeader.apply(this,arguments)};
const materialLabels={'c-skin':'好物高光','c-coffee':'咖啡日常','c-perfume':'香氛大片','c-shoe':'穿搭反转','c-chair':'家居质感','c-beauty':'美妆种草'};
const materialIds=['c-skin','c-coffee','c-perfume','c-shoe','c-chair','c-beauty'];
function materialShelf(){return `<section class="material-shelf" aria-labelledby="material-hot-title"><div class="material-heading"><h2 id="material-hot-title">营销玩法</h2><p>一句话生成爆款视频</p></div><div class="discovery-theme-rail" tabindex="0" aria-label="营销玩法素材">${materialIds.map(id=>{const item=commerceItems.find(x=>x.id===id);return `<button class="discovery-theme-card" data-commerce-template="${id}" aria-label="查看${item.title}素材详情"><img src="${item.img}" alt="${item.title}素材封面" loading="lazy"><strong>${item.title}</strong></button>`}).join('')}</div></section>`}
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

  const mainEntries=home.querySelector('.discovery-primary-grid');
  const promoted=['服装商拍','数字人口播','AI形象改造'].map(name=>secondary.querySelector('[data-discovery-skill="'+name+'"]'));
  if(mainEntries&&promoted.every(Boolean)){
   const former=[...mainEntries.children];mainEntries.replaceChildren(...promoted);secondary.prepend(...former);
  }
  const entryMarkup=[
   `<span class="discovery-action-copy"><strong>服装商拍</strong><small>上传服装图，生成模特大片</small></span><div class="discovery-fashion-art" aria-hidden="true"><svg viewBox="0 0 80 80"><path d="M35 23c0-11 16-11 16 0 0 6-10 8-10 15L9 58q-5 6 3 7h56q8-1 3-7L41 38"/></svg><img src="../assets/portraits-v3/soft-portrait.jpg" alt=""><span>模特大片</span></div><span class="discovery-start-pill">开始商拍 ↗</span>`,
   `<span class="discovery-action-copy"><strong>数字人口播</strong><small>让照片开口，替你表达</small></span><img class="discovery-talk-person" src="../assets/portraits-v3/warm-portrait.jpg" alt="口播人物示例"><div class="discovery-voice" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><span>▶</span></div>`,
   `<span class="discovery-action-copy"><strong>形象改造</strong><small>找到适合你的发型与穿搭</small></span><img class="discovery-makeover-person" src="../assets/portraits-v3/studio-portrait.jpg" alt="形象风格示例"><div class="discovery-palette" aria-hidden="true"><i></i><i></i><i></i><span>✦</span></div>`
  ];
  mainEntries?.querySelectorAll('[data-discovery-skill]').forEach((button,index)=>{button.hidden=false;button.innerHTML=entryMarkup[index]});
  secondary.className='discovery-small-tools discovery-tool-rail';secondary.setAttribute('aria-label','热门工具，左右滑动浏览');
  const covers={'视频复刻':'commerce/perfume.jpg','剧情带货':'portraits-v3/warm.jpg','视频带货':'commerce/skincare.jpg','AI形象改造':'portraits-v3/studio-portrait.jpg','服装商拍':'portraits-v3/city-portrait.jpg','数字人口播':'portraits-v3/warm.jpg','探店视频':'commerce/cafe-interior.jpg','图生视频':'commerce/perfume.jpg','创意海报':'commerce/cosmetics.jpg','电商详情页':'commerce/skincare.jpg','文生视频':'commerce/tea.jpg','AI漫剧':'commerce/story.svg','小说推文':'commerce/novel.svg','唱歌跳舞':'commerce/dance.svg','AI写真':'portraits-v3/soft-portrait.jpg','照片编辑':'portraits-v3/selfie.jpg'};
  const toolDescriptions={'视频复刻':'看中好创意，换成你的商品','剧情带货':'让商品走进好故事','视频带货':'一张图，轻松出片','AI形象改造':'发现更适合你的风格','服装商拍':'好衣服，拍出好质感','数字人口播':'让表达更有感染力','探店视频':'让好店被更多人看见'};
  secondary.querySelectorAll('.discovery-skill').forEach(button=>{
   button.hidden=false;const title=button.querySelector('strong').textContent;
   const image=document.createElement('img');image.className='discovery-tool-cover';image.src='../assets/'+(covers[title]||'commerce/coffee.jpg');image.alt=title+'效果预览';image.loading='lazy';
   const label=document.createElement('span');label.className='small-tool-label';label.textContent=title;
   const description=document.createElement('small');description.className='discovery-tool-description';description.textContent=toolDescriptions[title]||'把想法变成好作品';
   button.replaceChildren(label,description,image);
  });
  ['数字人口播','服装商拍','AI形象改造'].forEach(name=>{const button=secondary.querySelector('[data-discovery-skill="'+name+'"]');if(button)secondary.prepend(button)});
  const section=document.createElement('section');section.className='discovery-popular-tools';
  section.innerHTML='<div class="discovery-tool-heading"><h2>热门工具</h2><button type="button" data-discovery-all aria-label="查看全部热门工具">全部 <span aria-hidden="true">›</span></button></div>';
  section.append(secondary);surface.append(section);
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
