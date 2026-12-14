/* Creative directory: a first-level destination, independent of the creation workspace. */
labels.ideas='创意馆';ids.ideas='创意馆';pageStates.ideas='normal';
labels.functions='热门工具';ids.functions='热门工具';pageStates.functions='normal';
const ideasIcon='<path d="M12 3 3 8l9 5 9-5-9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>';
productNav=function(){return [['create','AI创作',navigationSvg('create')],['discover','发现',navigationSvg('discover')],['templates','带货',productIcon('<path d="M5 7h14l1 14H4L5 7ZM9 8V6a3 3 0 0 1 6 0v2"/>')],['me','我的',navigationSvg('me')]].map(([key,name,art])=>`<button data-tab="${key}" aria-label="${name}" ${((name==='发现'&&['discover','videos'].includes(tab))||key===tab)?'aria-current="page"':''}>${art}${key==='functions'?'':`<span>${name}</span>`}</button>`).join('');};
const ideasBaseHeader=header;
let toolOrigin=new URLSearchParams(location.search).get('toolOrigin')||'discover';
if(!['create','discover','templates','me'].includes(toolOrigin))toolOrigin='discover';
header=function(){if(tab==='functions')return `<button class="topic-back" data-tools-back aria-label="返回">‹</button><h1 class="topic-title">热门工具</h1><span class="topic-header-spacer" aria-hidden="true"></span>`;return ['ideas'].includes(tab)?`<div class="brand-heading"><h1>${labels[tab]}</h1></div>`:ideasBaseHeader();};
const ideasCards={
 '视频复刻':['commerce/skincare.jpg','一键复刻爆款视频','sand'],
 'AI形象改造':['portraits-v3/warm.jpg','发现不一样的自己','rose'],
 '服装商拍':['commerce/shoes.jpg','为服装拍出上身质感','sand'],
 '数字人口播':['portraits-v3/studio-portrait.jpg','让照片说出心里话','blue'],
 '视频带货':['commerce/skincare.jpg','一张商品图，生成带货视频','sand','c-skin'],
 '剧情带货':['commerce/coffee.jpg','用好故事，让商品更好卖','blue','c-coffee'],
 '探店视频':['commerce/cafe-interior.jpg','记录店里的好时光','sage'],
 '电商详情页':['commerce/cosmetics.jpg','展示商品与卖点','blue'],
 '创意海报':['commerce/perfume.jpg','让好物更出彩','rose'],
 '文生视频':['creation-tools/fantasy.png','让想象成为画面','blue'],
 '图生视频':['portraits-v3/city-portrait.jpg','让静态画面动起来','sage'],
 'AI漫剧':['creation-tools/art.png','把故事画成剧','rose'],
 '小说推文':['creation-tools/fantasy.png','让文字变成故事','slate'],
 '唱歌跳舞':['portraits-v3/studio-portrait.jpg','让照片登上舞台','blue'],
 'AI写真':['creation-tools/headshot.png','拍出另一面的你','sand'],
 '照片编辑':['portraits-v3/soft-portrait.jpg','换个风格看自己','sage']
};
function ideasTool(name){
 const [image,description,tone,template]=ideasCards[name];
 const feature=commerceFunctions.find(f=>f.title===name);
 return `<button class="ideas-promo ideas-promo-${tone}" ${template?`data-ideas-template="${template}"`:`data-ideas-function="${feature.id}"`} aria-label="${name}"><img src="../assets/${image}" alt="" loading="lazy"><span class="ideas-promo-copy"><strong>${name}</strong><small>${description}</small></span><span class="ideas-promo-action" aria-hidden="true">去创作 <i>↗</i></span></button>`;
}
function ideasPage(){return `<div class="ideas-directory">${[
 ['商品营销',['视频复刻','视频带货','剧情带货','服装商拍','探店视频','电商详情页','创意海报']],
 ['视频创作',['文生视频','图生视频','数字人口播','AI漫剧','小说推文','唱歌跳舞']],
 ['图片创作',['AI形象改造','AI写真','照片编辑']]
 ].map(([title,names])=>`<section class="ideas-group"><h2>${title}</h2><div class="ideas-promo-grid">${names.map(ideasTool).join('')}</div></section>`).join('')}</div>`;}
// Full tools open above the current page, preserving its position.
let toolsPanel=null;
function closeCommerceFunctions(){if(!toolsPanel)return;try{sessionStorage.setItem('commerce-tools-sheet-top',toolsPanel.querySelector('.tools-sheet-scroll').scrollTop);}catch{}toolsPanel.remove();toolsPanel=null;const phone=document.querySelector('.phone');[...phone.children].forEach(e=>{if(e.dataset.toolsInert==='1'){e.inert=false;delete e.dataset.toolsInert;}});const u=new URL(location.href);u.searchParams.delete('toolsSheet');history.replaceState(history.state,'',u);productFloatingEntry.focus({preventScroll:true});}
function openCommerceFunctions(){if(toolsPanel)return;if(['create','discover','templates','me'].includes(tab))toolOrigin=tab;const u=new URL(location.href);u.searchParams.set('toolOrigin',toolOrigin);u.searchParams.set('toolsSheet','1');history.replaceState(history.state,'',u);const phone=document.querySelector('.phone');toolsPanel=document.createElement('div');toolsPanel.className='tools-sheet-layer';toolsPanel.innerHTML=`<button class="tools-sheet-mask" aria-label="关闭工具面板" data-tools-close tabindex="-1"></button><section class="tools-sheet" role="dialog" aria-modal="true" aria-labelledby="tools-sheet-title"><div class="tools-sheet-handle" aria-hidden="true"></div><header class="tools-sheet-heading"><h2 id="tools-sheet-title">热门工具</h2></header><div class="tools-sheet-scroll">${pageStates.functions==='loading'?'<div class="state">正在加载功能</div>':pageStates.functions==='error'?'<div class="state">功能加载失败<button data-tools-retry>重试</button></div>':ideasPage()}</div><footer class="tools-sheet-footer"><button data-tools-close aria-label="关闭工具面板">×</button></footer></section>`;[...phone.children].forEach(e=>{if(!e.inert){e.inert=true;e.dataset.toolsInert='1';}});phone.append(toolsPanel);try{toolsPanel.querySelector('.tools-sheet-scroll').scrollTop=Number(sessionStorage.getItem('commerce-tools-sheet-top'))||0;}catch{}toolsPanel.querySelector('.tools-sheet-footer button').focus({preventScroll:true});}
document.addEventListener('click',e=>{if(e.target.closest('[data-tools-close]')){e.stopImmediatePropagation();closeCommerceFunctions();}if(e.target.closest('[data-tools-retry]')){e.stopImmediatePropagation();closeCommerceFunctions();pageStates.functions='normal';openCommerceFunctions();}},true);
document.addEventListener('keydown',e=>{if(!toolsPanel)return;if(e.key==='Escape'){e.preventDefault();closeCommerceFunctions();}if(e.key==='Tab'){const buttons=[...toolsPanel.querySelectorAll('button')].filter(x=>x.tabIndex>=0);const first=buttons[0],last=buttons.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
const directoryBaseContent=content;
content=function(){if(tab!=='functions')return directoryBaseContent();if(pageStates.functions==='loading')return '<div class="state" role="status"><span class="spinner"></span><p>正在加载功能</p></div>';if(pageStates.functions==='error')return emptyView('功能加载失败','请稍后重试','重试','retry');return ideasPage();};
document.addEventListener('click',e=>{
 const b=e.target.closest('.tools-sheet .ideas-directory button');if(!b)return;
 const featureId=b.dataset.ideasFunction,templateId=b.dataset.ideasTemplate;if(!featureId&&!templateId)return;
 e.stopImmediatePropagation();savePosition();try{sessionStorage.setItem('commerce-tools-sheet-top',toolsPanel.querySelector('.tools-sheet-scroll').scrollTop);}catch{}

 const origin=new URL(location.href);origin.searchParams.set('tab',tab);origin.searchParams.set('toolsSheet','1');origin.searchParams.delete('functions');origin.searchParams.set('type',type);
 const u=new URL('带货模板与制作_v0.1.html',location.href);
 u.searchParams.set(featureId?'function':'id',featureId||templateId);u.searchParams.set('v','85');u.searchParams.set('stage','product');u.searchParams.set('entry','all-functions');u.searchParams.set('return',origin.href);location.href=u.href;
},true);
const functionsBaseRender=render;
render=function(){const q=new URLSearchParams(location.search);const shouldOpen=tab==='functions'||q.get('functions')==='all'||q.get('toolsSheet')==='1';if(toolsPanel)closeCommerceFunctions();if(tab==='functions'||q.get('functions')==='all'){tab=toolOrigin;const u=new URL(location.href);u.searchParams.delete('functions');u.searchParams.set('tab',tab);u.searchParams.set('toolsSheet','1');history.replaceState(history.state,'',u);}functionsBaseRender();productFloatingEntry.hidden=false;productFloatingEntry.removeAttribute('aria-current');productFloatingEntry.setAttribute('aria-label','热门工具');productFloatingEntry.querySelector('span').textContent='工具';if(shouldOpen)openCommerceFunctions();};
