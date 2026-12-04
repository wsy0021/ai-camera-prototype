/* Editorial collections for Inspiration; templates retain their shared identities. */
(()=>{
const topics=[
{id:'launch',title:'让新品，亮相得漂亮',subtitle:'从第一眼的质感，到让人记住的细节',tag:'新品出场计划',cover:'skincare.jpg',color:'sand',ids:['c-skin','c-perfume','c-beauty','c-bag']},
{id:'local',title:'把小店的好，拍给大家',subtitle:'一杯热饮、一处街角，都是开拍的理由',tag:'小店烟火气',cover:'tea.jpg',color:'sage',ids:['c-tea','c-coffee','c-chair']},
{id:'daily',title:'好物，自有它的故事',subtitle:'让商品走进生活，让故事带出卖点',tag:'日常好物故事',cover:'chair.jpg',color:'rose',ids:['c-coffee','c-shoe','c-chair','c-bag']}
];
let active=new URLSearchParams(location.search).get('campaign')||'',filter=new URLSearchParams(location.search).get('campaignFilter')||'all';
let listTop=0;try{listTop=Number(sessionStorage.getItem('commerce-inspiration-top'))||0;}catch{}
const baseContent=content;
const collectionRender=render;
const collectionHeader=header;
header=function(){const t=tab==='ideas'&&topics.find(x=>x.id===active);return t?`<button class="topic-back" data-inspiration-back aria-label="返回创意馆">‹</button><h1 class="topic-title">${t.tag}</h1><span class="topic-header-spacer" aria-hidden="true"></span>`:collectionHeader();};
render=function(){if(tab==='videos'){tab='ideas';const u=new URL(location.href);u.searchParams.set('tab','ideas');history.replaceState(history.state,'',u);}collectionRender();document.querySelector('.phone').classList.toggle('topic-detail-page',tab==='ideas'&&topics.some(x=>x.id===active));};
const groupName=id=>commerceCategories.find(c=>c[0]===id)?.[1]||'';
function collectionList(){return `<section class="inspiration-events" aria-label="创意馆主题合集">${topics.map(t=>`<button class="inspiration-event ${t.color}" data-inspiration-open="${t.id}"><div class="event-cover"><img src="../assets/commerce/${t.cover}" alt="${t.tag}主题封面"><div class="event-shade"></div><span class="event-tag">${t.tag}</span><div class="event-copy"><h2>${t.title}</h2><p>${t.subtitle}</p></div></div><div class="event-foot"><strong>探索合集 <i aria-hidden="true">→</i></strong></div></button>`).join('')}</section>`;}
function detail(t){const items=t.ids.map(id=>commerceItems.find(x=>x.id===id)),groups=[...new Set(items.map(x=>x.group))];return `<section class="inspiration-detail"><div class="event-filters" role="tablist" aria-label="合集素材分类">${[['all','全部'],...groups.map(id=>[id,groupName(id)])].map(([id,name])=>`<button role="tab" aria-selected="${filter===id}" data-inspiration-filter="${id}">${name}</button>`).join('')}</div><div class="event-materials">${items.filter(x=>filter==='all'||x.group===filter).map(x=>`<button class="event-material" data-inspiration-material="${x.id}"><div><img src="${x.img}" alt="${x.title}"><span aria-hidden="true">▷</span></div><strong>${x.title}</strong><small>${groupName(x.group)} · 查看效果</small></button>`).join('')}</div></section>`;}
content=function(){if(tab!=='ideas')return baseContent();if(pageStates[tab]==='loading')return '<div class="state" role="status"><span class="spinner"></span><p>正在加载合集</p></div>';if(pageStates[tab]==='error')return emptyView('合集加载失败','请稍后重试','重试','retry');if(pageStates[tab]==='empty')return emptyView('新的创意合集正在准备中','','刷新','refresh');const t=topics.find(x=>x.id===active);return t?detail(t):collectionList();};
function updateUrl(){const u=new URL(location.href);active?u.searchParams.set('campaign',active):u.searchParams.delete('campaign');active&&filter!=='all'?u.searchParams.set('campaignFilter',filter):u.searchParams.delete('campaignFilter');history.replaceState(history.state,'',u);}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.inspirationOpen){e.stopImmediatePropagation();listTop=view.scrollTop;try{sessionStorage.setItem('commerce-inspiration-top',listTop);}catch{}active=b.dataset.inspirationOpen;filter='all';updateUrl();mem.ideas={top:0,rails:[]};render();return;}
if(b.hasAttribute('data-inspiration-back')){e.stopImmediatePropagation();active='';filter='all';updateUrl();mem.ideas={top:listTop,rails:[]};render();return;}
if(b.dataset.inspirationFilter){e.stopImmediatePropagation();savePosition();filter=b.dataset.inspirationFilter;updateUrl();render();view.querySelector(`[data-inspiration-filter="${filter}"]`)?.focus({preventScroll:true});return;}
if(b.dataset.inspirationMaterial){e.stopImmediatePropagation();const x=commerceItems.find(x=>x.id===b.dataset.inspirationMaterial);if(x){try{sessionStorage.setItem('commerce-inspiration-detail-top',view.scrollTop);}catch{}commercePreview(x);}return;}
},true);
const priorGuide=mountCreationGuide;
mountCreationGuide=function(){priorGuide();if(tab==='ideas')document.querySelector('.catalogue-sticky-tools')?.remove();};
if(active){try{mem.ideas={top:Number(sessionStorage.getItem('commerce-inspiration-detail-top'))||0,rails:[]};}catch{}}
})();
