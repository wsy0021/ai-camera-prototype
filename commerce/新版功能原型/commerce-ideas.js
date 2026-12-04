/* Creative directory: a first-level destination, independent of the creation workspace. */
labels.ideas='创意馆';ids.ideas='创意馆';pageStates.ideas='normal';
labels.functions='热门工具';ids.functions='热门工具';pageStates.functions='normal';
const ideasIcon='<path d="M12 3 3 8l9 5 9-5-9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>';
productNav=function(){return [['discover','发现',navigationSvg('discover')],['templates','带货',productIcon('<path d="M5 7h14l1 14H4L5 7ZM9 8V6a3 3 0 0 1 6 0v2"/>')],['ideas','创意馆',productIcon(ideasIcon)],['me','我的',navigationSvg('me')]].map(([key,name,art])=>`<button data-tab="${key}" aria-label="${name}" ${((name==='发现'&&['discover','videos'].includes(tab))||key===tab)?'aria-current="page"':''}>${art}${key==='functions'?'':`<span>${name}</span>`}</button>`).join('');};
const ideasBaseHeader=header;
let toolOrigin=new URLSearchParams(location.search).get('toolOrigin')||'discover';
if(!['discover','templates','ideas','me'].includes(toolOrigin))toolOrigin='discover';
header=function(){if(tab==='functions')return `<button class="topic-back" data-tools-back aria-label="返回">‹</button><h1 class="topic-title">热门工具</h1><span class="topic-header-spacer" aria-hidden="true"></span>`;return ['ideas'].includes(tab)?`<div class="brand-heading"><h1>${labels[tab]}</h1></div>`:ideasBaseHeader();};
const ideasCards={
 '视频带货':['commerce/skincare.jpg','让商品动起来','sand','c-skin'],
 '剧情带货':['commerce/coffee.jpg','把卖点写进故事','blue','c-coffee'],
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
 ['商品营销',['视频带货','剧情带货','探店视频','电商详情页','创意海报']],
 ['视频创作',['文生视频','图生视频','AI漫剧','小说推文','唱歌跳舞']],
 ['图片创作',['AI写真','照片编辑']]
 ].map(([title,names])=>`<section class="ideas-group"><h2>${title}</h2><div class="ideas-promo-grid">${names.map(ideasTool).join('')}</div></section>`).join('')}</div>`;}
// All functions is a primary destination; retain the public entry for existing shortcuts.
function closeCommerceFunctions(){}
function openCommerceFunctions(){if(['discover','templates','ideas','me'].includes(tab))toolOrigin=tab;const u=new URL(location.href);u.searchParams.set('toolOrigin',toolOrigin);history.replaceState(history.state,'',u);go('functions');}
document.addEventListener('click',e=>{if(e.target.closest('[data-tools-back]')){e.stopImmediatePropagation();go(toolOrigin);}},true);
const directoryBaseContent=content;
content=function(){if(tab!=='functions')return directoryBaseContent();if(pageStates.functions==='loading')return '<div class="state" role="status"><span class="spinner"></span><p>正在加载功能</p></div>';if(pageStates.functions==='error')return emptyView('功能加载失败','请稍后重试','重试','retry');return ideasPage();};
document.addEventListener('click',e=>{
 const b=e.target.closest('.phone[data-product-page=functions] .ideas-directory button');if(!b)return;
 const featureId=b.dataset.ideasFunction,templateId=b.dataset.ideasTemplate;if(!featureId&&!templateId)return;
 e.stopImmediatePropagation();savePosition();

 const origin=new URL(location.href);origin.searchParams.set('tab','functions');origin.searchParams.delete('functions');origin.searchParams.set('type',type);origin.searchParams.delete('chat');
 const u=new URL('带货模板与制作_v0.1.html',location.href);
 u.searchParams.set(featureId?'function':'id',featureId||templateId);u.searchParams.set('v','85');u.searchParams.set('stage','product');u.searchParams.set('entry','all-functions');u.searchParams.set('return',origin.href);location.href=u.href;
},true);
const functionsBaseRender=render;
render=function(){if(new URLSearchParams(location.search).get('functions')==='all'){tab='functions';const u=new URL(location.href);u.searchParams.delete('functions');u.searchParams.set('tab','functions');history.replaceState(history.state,'',u);}functionsBaseRender();document.querySelector('.phone').classList.toggle('tools-secondary-page',tab==='functions');productFloatingEntry.hidden=['create','functions'].includes(tab);productFloatingEntry.setAttribute('aria-label','创作');productFloatingEntry.querySelector('span').textContent='创作';};
