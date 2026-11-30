/* Domestic commerce content placeholders; no generation service is implied. */
// Shared data replaces camera examples on the landing page, while preserving its layout.
const commerceLegacy=['golden-hour','dark-studio','city-film','soft-light','demo-profile','demo-instant','demo-studio-print','demo-photo-strip','duo-portrait','motion-portrait','city-moment','studio-glow','city-closeup'];
commerceLegacy.forEach((id,i)=>{const t=templates.find(t=>t.id===id),c=commerceItems[i%8];if(t){Object.assign(t,{title:c.title,img:c.img,sub:c.sub,commerceId:c.id});delete t.preview;}});
Object.values(previewBadges).forEach(b=>b.label=b.kind==='new'?'上新':'精选');
Object.assign(labels,{discover:'推荐',templates:'带货',videos:'灵感',create:'创作',featured:'探索',tools:'功能',events:'活动',me:'我的'});
templateTopics.photo=commerceCategories;templateTopics.video=commerceCategories;
catalogueCategories.templates='recommend';catalogueCategories.videos='recommend';
const commerceBaseCatalogue=catalogue;
function commerceTile(t){return `<article class="topic-tile commerce-tile"><button data-commerce-template="${t.id}" aria-label="查看${t.title}"><img src="${t.img}" alt="${t.sub}封面占位" loading="lazy"><span>${t.title}</span></button><small class="commerce-card-type">${t.sub}</small></article>`;}
function commerceFeed(){const key=selectedTopic(),items=commerceItems.filter(t=>key==='recommend'||t.group===key);return `<div class="theme-catalogue commerce-explore">${tab==='templates'?commerceSellingHero():''}${templateNavigation()}<div class="topic-content"><div class="topic-template-groups"><div class="topic-dual">${items.map(commerceTile).join('')}</div></div></div></div>`;}
themedCatalogue=commerceFeed;aiVideos=commerceFeed;
// The home feed keeps its existing section shapes, with commerce images and titles.
catalogue=function(media=type,homepage=false){if(!homepage)return commerceFeed();return commerceBaseCatalogue(media,true).replaceAll('The weekend edit','精选带货').replaceAll('In your own light','商品展示').replaceAll('A wider perspective','生活场景').replaceAll('Little keepsakes','细节与卖点').replaceAll('Find a new favorite','发现更多好物').replaceAll('A fresh first impression','日常好物').replaceAll('Beyond the still','剧情灵感').replaceAll('Try it','做同款').replaceAll('▷ Video','▷ 视频');};
// Bottom navigation: discovery, commerce, creation, and personal library.
let commerceDiscoveryTab='discover';
productExploreTabs=function(){return `<div class="product-explore-tabs" role="tablist" aria-label="发现内容">${[['discover','推荐'],['videos','灵感']].map(([key,name])=>`<button data-product-explore="${key}" role="tab" aria-selected="${tab===key}">${name}</button>`).join('')}</div>`;};
productNav=function(){return [[commerceDiscoveryTab,'发现',navigationSvg('discover')],['templates','带货',productIcon('<path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>').replace('<svg ','<svg class="nav-art" ')],['me','我的',navigationSvg('me')]].map(([key,name,art])=>`<button data-tab="${key}" aria-label="${name}" ${((name==='发现'&&['discover','videos'].includes(tab))||key===tab)?'aria-current="page"':''}>${art}<span>${name}</span></button>`).join('');};
productFloatingEntry.querySelector('span').textContent='创作';productFloatingEntry.setAttribute('aria-label','创作');
const commerceHeader=header;
header=function(){if(tab==='templates')return '';if(['discover','videos'].includes(tab))return productExploreTabs();if(tab==='me')return '<div class="brand-heading"><h1>我的</h1></div><div class="actions"><button class="saved-entry" data-action="saved" aria-label="我的收藏">'+svg('heart')+'</button><button class="icon" data-route="settings" aria-label="设置">'+svg('settings')+'</button></div>';return commerceHeader();};
// Confirmed function scope; additional tools remain prototype placeholders.
const discoveryVideoIcon='<rect x="3" y="5" width="14" height="14" rx="3"/><path d="m17 9 4-2v10l-4-2M8 9l5 3-5 3Z"/>';
const discoveryFunctionItems=[
 ['探店视频','<path d="M3 10h18L19 4H5l-2 6ZM5 10v11h14V10M9 21v-7h6v7M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>'],
 ['文生视频','<path d="M3 5h12M9 5v14M5 19h8"/><path d="m17 11 5 4-5 4Z"/>'],
 ['电商详情页','<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h3M8 18h8"/>'],
 ['创意海报','<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="14" cy="8" r="2"/><path d="m5 16 5-5 6 7M8 18h8"/>'],
 ['小说推文','<path d="M12 5C9 3 5 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-2-1-6-1-9 1ZM12 5v15M6 8h3M6 12h3M15 8h3M15 12h3"/>'],
 ['图生视频','<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m4 16 5-5 4 4m1-8 5 3-5 3Z"/>'],
 ['AI漫剧','<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M13 4v9H3m10-3 8 6M7 8h2m8 0h1M7 16h2"/>'],
 ['唱歌跳舞','<path d="M14 17V4l7-1v12M14 7l7-1"/><ellipse cx="11" cy="18" rx="3" ry="2"/><ellipse cx="18" cy="16" rx="3" ry="2"/><path d="M3 5v6M1 8h4"/>']
];
const discoveryAllIcon='<rect x="4" y="4" width="6" height="6" rx="2"/><rect x="14" y="4" width="6" height="6" rx="2"/><rect x="4" y="14" width="6" height="6" rx="2"/><rect x="14" y="14" width="6" height="6" rx="2"/>';
function discoveryTask(title,paths,attrs){return `<button class="product-task" ${attrs}><span class="discovery-icon-tile">${productIcon(paths)}</span><strong>${title}</strong></button>`;}
productToolItems=function(){return [...discoveryFunctionItems.slice(0,4).map(([title,paths],i)=>discoveryTask(title,paths,`data-commerce-tool="${i}"`)),discoveryTask('全部',discoveryAllIcon,'data-discovery-all aria-expanded="false" aria-controls="discovery-all-panel"')];};
function discoveryAllPanel(){return `<section id="discovery-all-panel" class="discovery-all-panel" aria-label="更多功能" hidden><div class="discovery-all-grid">${discoveryFunctionItems.slice(4).map(([title,paths],i)=>discoveryTask(title,paths,`data-commerce-tool="all-${i+4}"`)).join('')}</div></section>`;}
function discoveryToggleAll(open){const panel=document.querySelector('#discovery-all-panel'),trigger=document.querySelector('[data-discovery-all]');if(!panel||!trigger)return;panel.hidden=!open;trigger.setAttribute('aria-expanded',String(open));trigger.querySelector('strong').textContent=open?'折叠':'全部';trigger.querySelector('.discovery-icon-tile').innerHTML=productIcon(open?'<path d="m6 15 6-6 6 6"/>':discoveryAllIcon);if(!open&&panel.contains(document.activeElement))trigger.focus({preventScroll:true});}
productTaskSection=function(){return `<div class="discovery-entry-block"><div class="discovery-featured">${[
 ['剧情带货','把卖点写进故事','../assets/commerce/coffee.jpg','story'],
 ['视频带货','让商品成为主角','../assets/commerce/skincare.jpg','star']
].map(([title,sub,img,style],i)=>`<button class="discovery-featured-card discovery-${style}" data-discovery-commerce="${i===0?'c-coffee':'c-skin'}"><span class="discovery-featured-copy"><strong>${title}</strong><small>${sub}</small></span><img src="${img}" alt=""/><span class="discovery-featured-play" aria-hidden="true">▷</span></button>`).join('')}</div><div class="discovery-quick" aria-label="快捷功能">${productToolItems().join('')}</div>${discoveryAllPanel()}</div>`;};
const commerceMe=()=>`<div class="me-modules"><div class="media-tabs" role="tablist"><button role="tab" aria-selected="true">我的作品</button><button data-commerce-tasks role="tab" aria-selected="false">我的任务</button></div><div class="creation-empty compact-empty"><h2>还没有带货作品</h2><p>从一个模板开始，制作你的第一条视频</p><button class="primary" data-tab="templates">去选模板</button></div></div>`;
const commerceBaseContent=content;
content=function(){if(tab==='me')return commerceMe();const state=pageStates[tab];if(state==='loading')return '<div class="state" role="status"><span class="spinner"></span><p>正在加载</p></div>';if(state==='error')return emptyView('加载失败','请检查网络后重试','重试','retry');if(state==='empty')return emptyView('暂无内容','换个分类看看','查看推荐','browse');return commerceBaseContent();};
const commerceBaseRender=render;
render=function(){if(['discover','videos'].includes(tab))commerceDiscoveryTab=tab;commerceBaseRender();document.documentElement.lang='zh-CN';document.title='AI带货｜产品原型';document.querySelector('.phone').setAttribute('aria-label','带货创作原型');};
function commercePreview(item){savePosition();const origin=new URL(location.href);origin.searchParams.set('tab',tab);origin.searchParams.set('type',type);origin.searchParams.set('category',category);location.href='带货模板与制作_v0.1.html?id='+encodeURIComponent(item.id)+'&return='+encodeURIComponent(origin.href);}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-discovery-commerce')){e.stopImmediatePropagation();const u=new URL('带货模板与制作_v0.1.html',location.href);u.searchParams.set('id',b.dataset.discoveryCommerce);u.searchParams.set('stage','product');u.searchParams.set('return',location.href);location.href=u.href;return;}if(b.hasAttribute('data-discovery-all')){e.stopImmediatePropagation();discoveryToggleAll(b.getAttribute('aria-expanded')!=='true');return;}if(b.hasAttribute('data-discovery-collapse')){e.stopImmediatePropagation();discoveryToggleAll(false);return;}if(b.hasAttribute('data-commerce-tool')){e.stopImmediatePropagation();const title=b.textContent.trim(),feature=commerceFunctions.find(f=>f.title===title);if(feature?.id==='sing-dance'){type='video';catalogueCategories.videos='dance';mem.videos={top:0,rails:[]};go('videos');return;}if(feature){const u=new URL('带货模板与制作_v0.1.html',location.href);u.searchParams.set('function',feature.id);u.searchParams.set('stage','product');u.searchParams.set('return',location.href);location.href=u.href;}return;}if(b.hasAttribute('data-commerce-tasks')){e.stopImmediatePropagation();location.href='带货模板与制作_v0.1.html?stage=tasks&return='+encodeURIComponent(location.href);return;}const d=b.dataset;if(d.productStudio==='create'||d.productStudio==='edit'){e.stopImmediatePropagation();type='photo';category=d.productStudio==='edit'?'drama':'selling';go('templates');category=d.productStudio==='edit'?'drama':'selling';render();return;}let item;if(d.commerceTemplate)item=commerceItems.find(t=>t.id===d.commerceTemplate);else if(d.template||d.use){const t=templates.find(t=>t.id===(d.template||d.use));item=commerceItems.find(c=>c.id===t?.commerceId);}if(item){e.stopImmediatePropagation();commercePreview(item);return;}if(d.collection){e.stopImmediatePropagation();category='recommend';go('templates');return;}},true);

// Categories stay in one horizontal rail; the complete list is available on demand.
const commerceCategoryOffsets={};
const commerceBaseGuide=mountCreationGuide;
mountCreationGuide=function(){
 commerceBaseGuide();
 const dock=document.querySelector('.catalogue-sticky-tools');
 const hero=document.querySelector('.commerce-selling-hero');if(hero&&dock)hero.after(dock);
 const rail=dock?.querySelector('.topic-navigation');if(!rail)return;
 const wrapper=document.createElement('div');wrapper.className='commerce-category-bar';
 rail.before(wrapper);wrapper.append(rail);
 const all=document.createElement('button');all.type='button';all.className='commerce-all-categories';all.dataset.commerceAllCategories='';all.textContent='全部分类';const heading=document.createElement('span');heading.className='commerce-category-heading';heading.textContent='全部分类';wrapper.append(heading);all.setAttribute('aria-controls','commerce-categories');all.setAttribute('aria-expanded','false');wrapper.append(all);
 const railTab=tab;rail.scrollLeft=commerceCategoryOffsets[railTab]||0;
 const active=rail.querySelector('[aria-selected=true]');
 if(active){const a=active.getBoundingClientRect(),r=rail.getBoundingClientRect();if(a.left<r.left||a.right>r.right)rail.scrollLeft+=a.left-r.left-8;}
 rail.addEventListener('scroll',()=>{commerceCategoryOffsets[railTab]=rail.scrollLeft;},{passive:true});
};
function commerceCloseCategories(restoreFocus=false){
 const panel=document.querySelector('#commerce-categories');if(!panel)return;
 panel.remove();const trigger=document.querySelector('[data-commerce-all-categories]');
 trigger?.setAttribute('aria-expanded','false');if(trigger)trigger.textContent='全部分类';if(restoreFocus)trigger?.focus({preventScroll:true});
}
function commerceOpenCategories(){
 if(document.querySelector('#commerce-categories')){commerceCloseCategories(true);return;}
 const trigger=document.querySelector('[data-commerce-all-categories]');
 const d=document.createElement('div');d.id='commerce-categories';d.className='commerce-categories';d.setAttribute('role','region');d.setAttribute('aria-label','全部分类');
 d.innerHTML=`<div class="commerce-category-grid">${commerceCategories.map(([id,name])=>`<button type="button" data-commerce-category="${id}" aria-pressed="${selectedTopic()===id}">${name}</button>`).join('')}</div>`;
 trigger.closest('.commerce-category-bar').append(d);trigger.setAttribute('aria-expanded','true');trigger.textContent='收起';
 d.addEventListener('click',e=>{const b=e.target.closest('[data-commerce-category]');if(b){const next=b.dataset.commerceCategory;commerceCloseCategories(true);if(selectedTopic()!==next){savePosition();category=next;mem[tab]=topicMemory[type+':'+category]||{top:0,rails:[]};render();document.querySelector('[data-commerce-all-categories]')?.focus({preventScroll:true});}}});
}
document.addEventListener('click',e=>{if(e.target.closest('[data-commerce-all-categories]')){e.stopImmediatePropagation();commerceOpenCategories();}else if(!e.target.closest('#commerce-categories'))commerceCloseCategories();},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')commerceCloseCategories(true);});

function commerceBrowseMode(mode){type='photo';go('templates');category=mode==='edit'?'drama':'selling';render();}


document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('[data-discovery-all][aria-expanded="true"]'))discoveryToggleAll(false);});
