/* Reviewed A architecture; retains original page keys for existing return links. */
const productOriginalContent=content,productOriginalHeader=header,productOriginalRender=render,productOriginalOperatingBanner=operatingBanner,productOriginalGo=go;
const productFloatingEntry=document.querySelector('.activity-entry');
let productFrame=null,productStudioIntent=null,productPhotoDialog=null,productStudioOrigin="discover";
labels.discover='Home';labels.templates='Templates';labels.videos='Templates';labels.featured='Templates';labels.create='Studio';labels.tools='Tools';pageStates.tools='normal';labels.events='Events';pageStates.events='normal';

function productExploreTabs(){return `<div class="product-explore-tabs" role="tablist" aria-label="探索内容">${[['templates','带货'],['videos','灵感']].map(([key,name])=>`<button data-product-explore="${key}" role="tab" aria-selected="${tab===key}">${name}</button>`).join('')}</div>`;}
function productIcon(paths){return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;}
function productTask(title,paths,attrs){return `<button class="product-task" ${attrs}>${productIcon(paths)}<strong>${title}</strong></button>`;}
// Ordered available entry configuration. Add future approved tools here once only.
function productToolItems(){return [productTask('Profile photo','<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>','data-product-link="AI头像工作室_v0.1.html"'),
productTask('Headshots','<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="9" r="3"/><path d="M6 20a6 6 0 0 1 12 0"/>','data-product-link="创作功能预览_v0.1.html?feature=headshots"'),
productTask('Transform','<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/>','data-product-link="创作功能预览_v0.1.html?feature=transform"'),
productTask('Background','<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m3 17 6-6 5 5 3-3 4 4"/>','data-product-studio="background"'),
productTask('Hairstyle','<path d="M5 17V9a7 7 0 0 1 14 0v8M8 9c4 0 5-3 5-3s0 4 4 5M8 13v2a4 4 0 0 0 8 0v-2"/>','data-product-link="发型详情页_v0.1.html?v=me-tabs-full-74"'),
productTask('Filters','<circle cx="9" cy="10" r="6"/><circle cx="15" cy="14" r="6"/>','data-product-link="主题合集页_v0.1.html?collection=back-to-80s&filterCategory=all&v=me-tabs-full-74"'),
...(new URLSearchParams(location.search).get('toolsDemo')==='8'?[
productTask('Tool 7','<path d="M4 8V4h4m8 0h4v4M4 16v4h4m8 0h4v-4M8 12h8m-4-4v8"/>','disabled title="Layout placeholder"'),
productTask('Tool 8','<circle cx="12" cy="12" r="8"/><path d="m9 12 2 2 4-4"/>','disabled title="Layout placeholder"')]:[])];}
function productTaskSection(){const items=productToolItems();return `<div class="product-task-surface"><div class="product-task-grid">${items.slice(0,6).join('')}</div>${items.length>6?'<button class="product-tools-more" data-product-tools-open aria-haspopup="dialog" aria-expanded="false">All tools '+productIcon('<path d="m7 10 5 5 5-5"/>')+'</button>':''}</div>`;}
let productToolsPanel=null;
function productCloseTools(restore=true){if(!productToolsPanel)return;const {overlay,focus,blocked}=productToolsPanel;productToolsPanel=null;overlay.remove();blocked.forEach(([node,inert])=>node.inert=inert);document.querySelector('[data-product-tools-open]')?.setAttribute('aria-expanded','false');if(restore&&focus?.isConnected)focus.focus({preventScroll:true});}
function productOpenTools(){
 if(productToolsPanel||tab!=='discover')return;
 const phone=document.querySelector('.phone'),focus=document.activeElement;
 const overlay=document.createElement('div');overlay.className='product-tools-overlay';
 overlay.innerHTML=`<section class="product-tools-sheet" role="dialog" aria-modal="true" aria-labelledby="product-tools-title" tabindex="-1"><div class="product-tools-handle" aria-hidden="true"></div><header><h2 id="product-tools-title">All tools</h2><button data-product-tools-close aria-label="Close all tools">${productIcon('<path d="m6 6 12 12M18 6 6 18"/>')}</button></header><div class="product-tools-list">${productToolItems().join('')}</div></section>`;
 const blocked=[...phone.children].map(node=>[node,node.inert]);blocked.forEach(([node])=>node.inert=true);
 productToolsPanel={overlay,focus,blocked};phone.append(overlay);
 document.querySelector('[data-product-tools-open]')?.setAttribute('aria-expanded','true');
 overlay.addEventListener('click',e=>{if(e.target===overlay||e.target.closest('[data-product-tools-close]'))productCloseTools();});
 overlay.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();productCloseTools();}else if(e.key==='Tab'){const buttons=[...overlay.querySelectorAll('button:not([disabled])')],first=buttons[0],last=buttons.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
 overlay.querySelector('[data-product-tools-close]').focus({preventScroll:true});
}
function commerceCampaign(){return `<div class="product-campaigns" role="region" aria-roledescription="carousel" aria-label="精选带货模板"><div class="product-campaign-track">${[['weekend-edit','好商品，拍出好故事','skincare.jpg','护肤商品展示'],['portrait-edit','一张商品图，开启创作','perfume.jpg','香氛商品展示'],['motion','让卖点融入生活','chair.jpg','家居商品展示']].map(([id,title,file,alt],i)=>`<button class="product-feature" data-collection="${id}" data-title="${title}" aria-label="${title}, ${i+1} of 3"><img src="../assets/commerce/${file}" alt="${alt}" draggable="false"><span><strong>${title}</strong><small>看看模板 <span aria-hidden="true">↗</span></small></span></button>`).join('')}</div><div class="product-campaign-dots" aria-label="切换精选模板">${['好商品，拍出好故事','一张商品图，开启创作','让卖点融入生活'].map((title,i)=>`<button type="button" data-campaign-index="${i}" aria-label="查看${title}" aria-current="${i===0?'true':'false'}"><span></span></button>`).join('')}</div></div>`;}
function commerceSellingHero(){return `<section class="commerce-selling-hero" aria-label="带货精选与制作入口">${commerceCampaign()}<div class="product-workspace-actions" aria-label="带货制作"><button class="product-workspace-action commerce-entry commerce-entry-video" data-discovery-commerce="c-skin" aria-label="视频带货"><img class="commerce-entry-art" src="../assets/commerce/entry-product.svg" alt="" aria-hidden="true"><span class="commerce-entry-copy"><strong>视频带货</strong><small>让商品成为主角</small></span><span class="commerce-entry-arrow" aria-hidden="true">↗</span></button><button class="product-workspace-action commerce-entry commerce-entry-drama" data-discovery-commerce="c-coffee" aria-label="剧情带货"><img class="commerce-entry-art" src="../assets/commerce/entry-story.svg" alt="" aria-hidden="true"><span class="commerce-entry-copy"><strong>剧情带货</strong><small>把卖点写进故事</small></span><span class="commerce-entry-arrow" aria-hidden="true">↗</span></button></div></section>`;}
function productHome(){return `<div class="product-home">
<section class="product-start" aria-label="Featured looks and photo tools">${productTaskSection()}</section>
<section class="product-browse" aria-label="Featured photo and video collections"><div class="editorial home-v4">${catalogue('photo',true)}</div></section></div>`;}
let productEventCategory='all';
function productEvents(){return `<div class="product-events product-experiences">
<section class="experience-banner" aria-label="Featured event"><button class="experience-hero" data-product-link="创作功能预览_v0.1.html?feature=transform&entry=events" aria-label="Explore Meet another you"><span class="experience-hero-art"><img src="../assets/creation-tools/transform-cyan.jpg" alt="Cyanotype portrait style example"><img src="../assets/creation-tools/transform-rose.jpg" alt="Rose portrait style example"></span><span class="experience-hero-copy"><strong>Meet another you.</strong><span class="experience-action">Explore looks <span aria-hidden="true">↗</span></span></span></button></section>
<section class="experience-list" aria-label="Browse events"><div class="experience-categories" role="tablist" aria-label="Event categories">${[['all','All'],['hairstyles','Hairstyles'],['collections','Collections']].map(([key,label])=>`<button role="tab" data-event-category="${key}" aria-selected="${productEventCategory===key}" aria-controls="experience-event-list">${label}</button>`).join('')}</div><div class="experience-list-items" id="experience-event-list">
<button class="experience-list-card experience-hair" data-event-kind="hairstyles" ${productEventCategory!=='all'&&productEventCategory!=='hairstyles'?'hidden':''} data-product-link="发型详情页_v0.1.html?entry=events&v=events-banner-list-81"><span class="experience-list-art experience-hair-art"><img src="../workspace/assets/edit-bob.svg" alt="Illustrated bob hairstyle"><img src="../workspace/assets/edit-waves.svg" alt="Illustrated wavy hairstyle"></span><span class="experience-card-copy"><strong>Find your next look</strong><span>Try a new hairstyle.</span></span></button>
<button class="experience-list-card experience-story" data-event-kind="collections" ${productEventCategory!=='all'&&productEventCategory!=='collections'?'hidden':''} data-collection="printed" data-title="Little keepsakes"><span class="experience-list-art"><img src="../assets/portraits-v3/photo-strip.jpg" alt="Photo strip layout example" loading="lazy"></span><span class="experience-card-copy"><strong>Little keepsakes</strong><span>Your moments, in print.</span></span></button>
</div></section></div>`;}
content=function(){if(tab==='create')return '<div id="product-studio-slot"></div>';if(tab==='events')return productEvents();if(tab==='discover'&&pageStates[tab]==='normal')return productHome();return productOriginalContent();};
header=function(){if(['templates','videos'].includes(tab))return '<img class="brand-mark catalogue-brand" src="../assets/museme-app-icon.png" alt="museme">'+productExploreTabs();return productOriginalHeader();};
operatingBanner=function(){return ['templates','videos','events'].includes(tab)?'':productOriginalOperatingBanner();};
function productNav(){return [['discover','Home',navigationSvg('discover')],['templates','Templates',navigationSvg('templates')],['events','Events',productIcon('<path d="M5 5h14v16H5zM8 3v4m8-4v4M5 10h14m-10 4h6m-6 3h4"/>').replace('<svg ','<svg class="nav-art" ')],['me','Me',navigationSvg('me')]].map(([key,name,art])=>`<button data-tab="${key}" aria-label="${name}" ${((key==='templates'&&['templates','videos'].includes(tab))||key===tab)?'aria-current="page"':''}>${art}<span>${name}</span>${key==='me'?taskBadge():''}</button>`).join('');}
go=function(next,...args){if(next==='tools'){productOpenStudio();return;}return productOriginalGo(next==='featured'?'templates':next,...args);};
render=function(){productCloseTools(false);if(tab==='tools'){tab='create';const url=new URL(location.href);url.searchParams.set('tab','create');url.searchParams.delete('creationReturn');history.replaceState(history.state,'',url);}if(tab==='featured'){tab='templates';type='photo';const url=new URL(location.href);url.searchParams.set('tab','templates');url.searchParams.set('type','photo');url.searchParams.delete('creationReturn');history.replaceState(history.state,'',url);}productOriginalRender();document.querySelector('.phone').dataset.productPage=tab;const studioHost=document.querySelector('.product-studio-host');if(studioHost)studioHost.hidden=tab!=='create';$('#nav').innerHTML=productNav();$('#nav').hidden=false;const floating=productFloatingEntry;$('#nav').after(floating);floating.hidden=false;if(tab==='create')floating.setAttribute('aria-current','page');else floating.removeAttribute('aria-current');if(tab==='create'){if(!productFrame){productFrame=document.createElement('iframe');productFrame.id='product-workspace';productFrame.title='创作助手';productFrame.src=new URLSearchParams(location.search).get('creationVariant')==='original'?'带货创作助手_v0.1.html?v=space96':'创作助手_灵感卡片版.html?v=header178&creationPanel='+encodeURIComponent(new URLSearchParams(location.search).get('creationPanel')||'selling');productFrame.onload=()=>{const doc=productFrame.contentDocument;doc.documentElement.dataset.creationEmbedded="true";new MutationObserver(productApplyStudio).observe(doc.documentElement,{attributes:true,attributeFilter:['data-ready']});productApplyStudio();};}let host=document.querySelector('.product-studio-host');if(!host){host=$('#product-studio-slot');host.classList.add('product-studio-host');document.querySelector('.phone').insertBefore(host,$('#nav'));host.append(productFrame);}else{view.querySelector('#product-studio-slot')?.remove();host.hidden=false;}productApplyStudio();}productMountCampaigns();if(tab==='discover')productRenderPhotos();};
async function productRenderPhotos(){try{const photos=await ProductPhotos.list(),list=$('#product-recent-list');if(!list)return;const section=list.closest('.product-recent');section?.classList.toggle('has-photos',Boolean(photos.length));if(!photos.length)return;list.replaceChildren();for(const p of photos){const b=document.createElement('button');b.dataset.productPhoto=p.id;b.setAttribute('aria-label','Use '+p.name);const img=document.createElement('img');img.src=ProductPhotos.url(p.blob);img.alt=p.name;b.append(img);list.append(b);}}catch{const list=$('#product-recent-list');if(list)list.innerHTML='<button class="product-photo-placeholder" data-product-add-photo>Add a photo for this session</button>';}}
function productOpenStudio(scene='',photoId=null,photo=null){if(tab!=='create')productStudioOrigin=tab==='tools'?'discover':tab;productStudioIntent={scene,photoId,photo};go('create');}
function productApplyStudio(){const api=productFrame?.contentWindow.CommerceAgent;if(!api||!productStudioIntent)return;const intent=productStudioIntent;productStudioIntent=null;if(!intent.scene){api.openHome();return;}const mode={create:'selling',selling:'selling',edit:'drama',drama:'drama',portrait:'portrait',photoedit:'photoedit',background:'photoedit',hairstyle:'photoedit',filters:'photoedit'}[intent.scene];if(mode)api.setMode(mode);else api.openHome();}
window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==productFrame?.contentWindow)return;if(tab==='create'&&e.data?.type==='commerce-agent-session'&&/^[a-f0-9-]{36}$/.test(e.data.id)){const url=new URL(location.href);url.searchParams.set('chat',e.data.id);history.replaceState(history.state,'',url);return}if(e.data?.type!=='commerce-agent-navigate')return;try{const u=new URL(e.data.url);if(u.origin===location.origin&&['/带货模板与制作_v0.1.html','/创作助手_灵感卡片版.html'].some(path=>decodeURI(u.pathname).endsWith(path)))location.href=u.href}catch{}});
function productShowPhoto(id){if(productPhotoDialog)productPhotoDialog.remove();const d=document.createElement('dialog');productPhotoDialog=d;d.className='product-photo-dialog';d.innerHTML=`<h2>Use this photo</h2><p>Choose what you’d like to make.</p><button data-photo-action="background">Change background</button><button data-photo-action="hairstyle">Try a hairstyle</button><button data-photo-action="filters">Apply a filter</button><button data-photo-action="create">Create something new</button><button data-photo-remove>Remove from recent photos</button><button data-photo-close>Cancel</button>`;document.body.append(d);d.onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-photo-close'))d.close();if(b.hasAttribute('data-photo-remove')){try{await ProductPhotos.remove(id);d.close();render();}catch{notify('Couldn’t remove this photo. Try again.');}}if(b.dataset.photoAction){d.close();productOpenStudio(b.dataset.photoAction==='create'?'':b.dataset.photoAction,id);}};d.showModal();}
const productFile=document.createElement('input');productFile.type='file';productFile.accept='image/*';productFile.hidden=true;document.body.append(productFile);productFile.onchange=async()=>{const f=productFile.files[0];if(!f)return;const u=URL.createObjectURL(f),img=new Image();try{img.src=u;await img.decode();const id=await ProductPhotos.add(f,f.name);await productRenderPhotos();productShowPhoto(id);}catch{notify('This photo couldn’t be saved. Choose an image and try again.');}finally{URL.revokeObjectURL(u);productFile.value='';}};
let productBackgroundPicker=null;
function productChooseBackgroundPhoto(replaceToken=null){
  if(productBackgroundPicker)return;
  const frame=document.createElement('iframe');
  frame.className='product-photo-picker';frame.title='Choose your photo';
  const key='background-'+Date.now();
  frame.src='照片准备页_v0.3.html?style=golden-hour&permissionEntry=selection&editPick=background&moodPick='+encodeURIComponent(key)+'&v=direct-photo-32';
  productBackgroundPicker={frame,key,replaceToken};document.querySelector('.phone').append(frame);
}
window.addEventListener('message',event=>{
  const picker=productBackgroundPicker;
  if(!picker||event.origin!==location.origin||event.source!==picker.frame.contentWindow||event.data?.key!==picker.key)return;
  const {type,blob}=event.data;
  if(type!=='museme-photo-cancel'&&type!=='museme-photo-confirm')return;
  if(type==='museme-photo-confirm'&&(!blob||!blob.type?.startsWith('image/')||!blob.size))return;
  picker.frame.remove();productBackgroundPicker=null;
  if(picker.replaceToken){const api=productFrame?.contentWindow.ProductWorkspace;const photo=type==='museme-photo-confirm'?{name:event.data.name||'Your photo',file:blob,url:productFrame.contentWindow.URL.createObjectURL(blob)}:null;api?.finishPhotoReplacement(picker.replaceToken,photo);return;}
  if(type==='museme-photo-confirm'){const origin=tab;history.pushState({productEditReturn:origin},'',location.href);productOpenStudio('background',null,{name:event.data.name||'Selected photo',file:blob});productBackgroundReturn=origin;}
  else document.querySelector('[data-product-studio="background"]')?.focus();
});
document.addEventListener('click',e=>{if(e.target.closest('.product-campaign-track')?.dataset.dragging==='true'){e.preventDefault();e.stopImmediatePropagation();return;}const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('productToolsOpen'in d){e.stopImmediatePropagation();productOpenTools();return;}if(productToolsPanel&&(d.productLink||'productStudio'in d))productCloseTools(false);if('eventCategory'in d){e.stopImmediatePropagation();productEventCategory=d.eventCategory;const section=b.closest('.experience-list');section.querySelectorAll('[data-event-category]').forEach(t=>t.setAttribute('aria-selected',String(t===b)));section.querySelectorAll('[data-event-kind]').forEach(card=>card.hidden=productEventCategory!=='all'&&card.dataset.eventKind!==productEventCategory);return;}if(b===productFloatingEntry){e.stopImmediatePropagation();if(Date.now()<Number(b.dataset.dragUntil||0)){e.preventDefault();return;}if(typeof openCommerceFunctions==='function')openCommerceFunctions();}else if('productBack'in d){e.stopImmediatePropagation();go(productStudioOrigin);}else if('productStudio'in d){e.stopImmediatePropagation();if(['create','edit'].includes(d.productStudio)&&typeof commerceBrowseMode==='function'){commerceBrowseMode(d.productStudio);return;}if(d.productStudio==='background'){productChooseBackgroundPhoto();}else productOpenStudio(d.productStudio==='create'?'':d.productStudio);}else if(d.productExplore){e.stopImmediatePropagation();go(d.productExplore);}else if(d.productLink){e.stopImmediatePropagation();savePosition();sessionStorage.setItem('camera-creation-origin',JSON.stringify({tab,type:'photo',category,position:mem[tab]}));location.href=d.productLink;}else if('productAddPhoto'in d){e.stopImmediatePropagation();productFile.click();}else if(d.productPhoto){e.stopImmediatePropagation();productShowPhoto(d.productPhoto);}},true);
window.addEventListener('product-photos-change',()=>{productMountCampaigns();if(tab==='discover')productRenderPhotos();});

window.addEventListener('product-studio-back',()=>{if(tab==='create')go(productStudioOrigin);});

let productBackgroundReturn=null;
window.addEventListener('popstate',()=>{if(productBackgroundPicker){productBackgroundPicker.frame.remove();productBackgroundPicker=null;}if(productBackgroundReturn){const origin=productBackgroundReturn;productBackgroundReturn=null;productStudioIntent=null;go(origin);}});

window.addEventListener('message',event=>{if(event.origin===location.origin&&event.source===productFrame?.contentWindow&&event.data?.type==='product-edit-photo-request'&&tab==='create'&&typeof event.data.token==='string')productChooseBackgroundPhoto(event.data.token);});

/* One timer per mounted Home carousel; interactions postpone automatic advance. */
function productMountCampaigns(){
  clearInterval(window.productCampaignTimer);
  const root=document.querySelector('.product-campaigns');if(!root)return;
  const track=root.querySelector('.product-campaign-track'),slides=[...track.children],dots=[...root.querySelectorAll('[data-campaign-index]')];
  let active=0,pausedUntil=0,hover=false,drag=null,suppressClick=false;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const pause=()=>{pausedUntil=Date.now()+8000;};
  function select(index){track.scrollTo({left:index*track.clientWidth,behavior:reduced.matches?'instant':'smooth'});}
  function sync(){active=Math.max(0,Math.min(slides.length-1,Math.round(track.scrollLeft/track.clientWidth)));dots.forEach((dot,i)=>dot.setAttribute('aria-current',String(i===active)));slides.forEach((slide,i)=>slide.tabIndex=i===active?0:-1);}
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>{pause();select(i);}));
  track.addEventListener('scroll',sync,{passive:true});
  root.addEventListener('pointerdown',pause,{passive:true});root.addEventListener('keydown',event=>{pause();if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();select((active+(event.key==='ArrowRight'?1:-1)+slides.length)%slides.length);}});
  root.addEventListener('mouseenter',()=>{hover=true;});root.addEventListener('mouseleave',()=>{hover=false;pause();});
  track.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse'&&event.button===0)drag={x:event.clientX,left:track.scrollLeft,id:event.pointerId};});
  track.addEventListener('pointermove',event=>{if(!drag)return;const dx=event.clientX-drag.x;if(Math.abs(dx)>6){suppressClick=true;track.dataset.dragging='true';track.setPointerCapture(event.pointerId);track.style.scrollSnapType='none';track.scrollLeft=drag.left-dx;}});
  function finish(event){if(!drag)return;const dx=event.clientX-drag.x,origin=Math.round(drag.left/track.clientWidth);drag=null;track.style.scrollSnapType='';if(suppressClick)select(Math.max(0,Math.min(slides.length-1,origin+(dx < -35?1:dx > 35?-1:0))));setTimeout(()=>{suppressClick=false;delete track.dataset.dragging;},0);}
  track.addEventListener('pointerup',finish);track.addEventListener('pointercancel',()=>{drag=null;track.style.scrollSnapType='';suppressClick=false;select(active);});
  track.addEventListener('click',event=>{if(suppressClick){event.preventDefault();event.stopImmediatePropagation();}},true);
  root.addEventListener('focusin',pause);sync();
  window.productCampaignTimer=setInterval(()=>{if(!root.isConnected){clearInterval(window.productCampaignTimer);return;}if(document.hidden||hover||drag||root.contains(document.activeElement)||Date.now()<pausedUntil||reduced.matches)return;select((active+1)%slides.length);},5000);
}

// Review-only direct view; does not add unapproved editing functions.
if(new URLSearchParams(location.search).get("toolsPanel")==="1")window.addEventListener("load",()=>productOpenTools());

// 可拖动创作入口：跟手移动，松手吸附最近侧边，拖动不触发创作。
(function enableFloatingDrag(){
 // The creation entry now stays beside the bottom navigation.
 return;
 const button=productFloatingEntry,phone=button.closest('.phone');
 let drag=null,x=0,y=0,frame=0,last=0,vx=0,vy=0;
 const clamp=(v,a,b)=>Math.min(Math.max(v,a),Math.max(a,b));
 function paint(){button.style.transform=`translate3d(${x}px,${y}px,0)`;}
 function bounds(){
  const p=phone.getBoundingClientRect(),r=button.getBoundingClientRect(),scale=p.width/phone.offsetWidth;
  const header=phone.querySelector('#top').getBoundingClientRect(),nav=phone.querySelector('#nav').getBoundingClientRect();
  return {scale,left:(p.left+12*scale-r.left)/scale+x,right:(p.right-12*scale-r.right)/scale+x,
   top:(Math.max(header.bottom,p.top+72*scale)+12*scale-r.top)/scale+y,
   bottom:(nav.top-16*scale-r.bottom)/scale+y};
 }
 function settle(){
  cancelAnimationFrame(frame);const b=bounds(),targetX=Math.abs(x-b.left)<Math.abs(x-b.right)?b.left:b.right,targetY=clamp(y,b.top,b.bottom);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){x=targetX;y=targetY;paint();return;}
  last=performance.now();
  function tick(now){const dt=Math.min((now-last)/1000,.032);last=now;
   vx+=(420*(targetX-x)-38*vx)*dt;vy+=(420*(targetY-y)-38*vy)*dt;
   x+=vx*dt;y+=vy*dt;paint();
   if(Math.abs(targetX-x)+Math.abs(targetY-y)+Math.abs(vx)+Math.abs(vy)>.3)frame=requestAnimationFrame(tick);
   else{x=targetX;y=targetY;vx=vy=0;paint();}
  }frame=requestAnimationFrame(tick);
 }
 button.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;e.preventDefault();cancelAnimationFrame(frame);
  const b=bounds();drag={id:e.pointerId,startX:e.clientX,startY:e.clientY,x,y,b,moved:false,time:e.timeStamp,lastX:x,lastY:y};vx=vy=0;
  button.setPointerCapture(e.pointerId);
 });
 button.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=(e.clientX-drag.startX)/drag.b.scale,dy=(e.clientY-drag.startY)/drag.b.scale;
  if(!drag.moved&&Math.hypot(dx,dy)<6)return;
  drag.moved=true;button.dataset.dragging='true';
  const resist=(v,a,b)=>v<a?a+(v-a)*.15:v>b?b+(v-b)*.15:v;
  x=resist(drag.x+dx,drag.b.left,drag.b.right);y=resist(drag.y+dy,drag.b.top,drag.b.bottom);
  const dt=Math.max((e.timeStamp-drag.time)/1000,.008);vx=clamp((x-drag.lastX)/dt,-1000,1000);vy=clamp((y-drag.lastY)/dt,-1000,1000);
  drag.lastX=x;drag.lastY=y;drag.time=e.timeStamp;paint();
 });
 function finish(e){if(!drag||e.pointerId!==drag.id)return;const moved=drag.moved;drag=null;delete button.dataset.dragging;
  if(button.hasPointerCapture(e.pointerId))button.releasePointerCapture(e.pointerId);
  if(moved){button.dataset.dragUntil=String(Date.now()+450);settle();}
 }
 button.addEventListener('dragstart',e=>e.preventDefault());
 button.addEventListener('pointerup',finish);button.addEventListener('pointercancel',finish);button.addEventListener('lostpointercapture',finish);
 new ResizeObserver(()=>{if(!drag&&button.getClientRects().length)settle();}).observe(phone);
})();
