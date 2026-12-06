/* Reviewed A architecture; retains original page keys for existing return links. */
const productOriginalContent=content,productOriginalHeader=header,productOriginalRender=render,productOriginalOperatingBanner=operatingBanner,productOriginalGo=go;
const productFloatingEntry=document.querySelector('.activity-entry');
let productFrame=null,productStudioIntent=null,productPhotoDialog=null,productStudioOrigin="discover";
labels.discover='Home';labels.templates='Templates';labels.videos='Templates';labels.featured='Templates';labels.create='Studio';labels.tools='Tools';pageStates.tools='normal';labels.events='Tools';pageStates.events='normal';ids.events='GP-03';

function productExploreTabs(){return `<div class="product-explore-tabs" role="tablist" aria-label="Explore content">${[['templates','Photos'],['videos','Videos']].map(([key,name])=>`<button data-product-explore="${key}" role="tab" aria-selected="${tab===key}">${name}</button>`).join('')}</div>`;}
function productIcon(paths){return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;}
function productTask(title,paths,attrs){return `<button class="product-task" ${attrs}>${productIcon(paths)}<strong>${title}</strong></button>`;}
// Ordered available entry configuration. Add future approved tools here once only.
function productToolItems(){return [productTask('Profile photo','<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>','data-product-link="AI头像工作室_v0.1.html"'),
productTask('Headshots','<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="9" r="3"/><path d="M6 20a6 6 0 0 1 12 0"/>','data-product-link="创作功能预览_v0.1.html?feature=headshots"'),
productTask('Transform','<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/>','data-product-link="创作功能预览_v0.1.html?feature=transform"'),
productTask('Background','<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m3 17 6-6 5 5 3-3 4 4"/>','data-product-studio="background"'),
productTask('Hairstyle','<path d="M5 17V9a7 7 0 0 1 14 0v8M8 9c4 0 5-3 5-3s0 4 4 5M8 13v2a4 4 0 0 0 8 0v-2"/>','data-product-link="制作页面_并排配对_v0.1.html?flow=product&style=hair-bob&studioPick=hairstyle&sourceTab=discover"'),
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
function productHome(){return `<div class="product-home">
<section class="product-start" aria-label="Featured looks and photo tools"><div class="product-campaigns" role="region" aria-roledescription="carousel" aria-label="Featured collections"><div class="product-campaign-track">${[['weekend-edit','The weekend edit','warm-portrait.jpg','Outdoor portrait'],['portrait-edit','In your own light','studio-portrait.jpg','Studio portrait'],['motion','Beyond the still','city-film-still.jpg','City film portrait']].map(([id,title,file,alt],i)=>`<button class="product-feature" data-collection="${id}" data-title="${title}" aria-label="${title}, ${i+1} of 3"><img src="../assets/portraits-v3/${file}" alt="${alt}" draggable="false"><span><strong>${title}</strong><small>Explore the collection <span aria-hidden="true">↗</span></small></span></button>`).join('')}</div><div class="product-campaign-dots" aria-label="Choose featured collection">${['The weekend edit','In your own light','Beyond the still'].map((title,i)=>`<button type="button" data-campaign-index="${i}" aria-label="Show ${title}" aria-current="${i===0?'true':'false'}"><span></span></button>`).join('')}</div></div>${productTaskSection()}<div class="product-workspace-actions" aria-label="Create or edit"><button class="product-workspace-action" data-product-studio="create">${productIcon('<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/>')}<span>Create</span></button><button class="product-workspace-action" data-product-studio="edit">${productIcon('<path d="m15 3 6 6L9 21H3v-6Z M12 6l6 6"/>')}<span>AI Edit</span></button></div></section>
<section class="product-browse" aria-label="Featured photo and video collections"><div class="editorial home-v4">${catalogue('photo',true)}</div></section></div>`;}
function productEvents(){
 const icons={spark:'<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/>',face:'<circle cx="12" cy="10" r="7"/><path d="M5 21a7 7 0 0 1 14 0M9 10h.01M15 10h.01m-6 4q3 2 6 0"/>',shirt:'<path d="m8 3-5 3-2 5 4 2 2-3v11h10V10l2 3 4-2-2-5-5-3q-4 4-8 0Z"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',repair:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m3 17 6-6 4 4m2-8h5m-2.5-2.5v5"/>',pen:'<path d="m15 3 6 6L9 21H3v-6Z M12 6l6 6"/>',cube:'<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 10L3 7m9 5 9-5m-9 5v10"/>'};
 const existing=productToolItems().slice(0,6).map((item,i)=>{const key=['avatar','headshots','transform','background','hairstyle','filters'][i];return item.replace(/data-product-(?:link|studio)="[^"]*"/,`data-product-link="${key==='hairstyle'?'制作页面_并排配对_v0.1.html?flow=product&style=hair-bob&studioPick=hairstyle&sourceTab=events':'功能工作室_v0.1.html?tool='+key+'&entry=events'}"`);});
 const planned=(title,icon)=>['Beauty','Outfit swap','3D figurine','Photo repair'].includes(title)?productTask(title,icon,'data-product-link="制作页面_并排配对_v0.1.html?flow=product&style=hair-bob&studioPick='+({Beauty:'beauty','Outfit swap':'outfit','3D figurine':'figurine','Photo repair':'repair'})[title]+'&sourceTab=events"'):`<button class="product-task hub-planned" data-product-link="功能工作室_v0.1.html?tool=${({Beauty:'beauty','Outfit swap':'outfit','Photo effects':'effects',Lighting:'lighting','Photo repair':'repair',Sketch:'sketch','3D figurine':'figurine'})[title]}&entry=events" aria-label="${title}, preview">${productIcon(icon)}<strong>${title}</strong><small>Coming soon</small></button>`;
 const group=(title,items)=>`<section class="hub-group"><h2>${title}</h2><div class="hub-tool-grid">${items.join('')}</div></section>`;
 const groups=[
 group('AI Styling Studio',[existing[0],existing[1],existing[4],planned('Beauty',icons.face),planned('Outfit swap',icons.shirt),productTask('AI Image Analysis',icons.spark,'data-product-link="制作页面_并排配对_v0.1.html?flow=product&style=hair-bob&studioPick=analysis&sourceTab=events"')]),
 group('Photo editing',[existing[3],planned('Photo effects',icons.spark),planned('Lighting',icons.light),planned('Photo repair',icons.repair)]),
 group('Styles & effects',[existing[2],existing[5],planned('Sketch',icons.pen),planned('3D figurine',icons.cube)])
 ];
 const rows=[
 ['Create','Turn your ideas into images and videos.',icons.spark,'data-product-studio="create"'],
 ['AI Edit','Edit a photo with your own words.',icons.pen,'data-product-studio="edit"'],
 ['Photo templates','Pick a look. Make it yours.','<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1"/><path d="m3 17 6-6 5 5 3-3 4 4"/>','data-product-explore="templates"'],
 ['Video templates','Bring your photo to life.','<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m10 8 6 4-6 4Z"/>','data-product-explore="videos"'],
 ['Mood Explore','Find a style for how you feel.',icons.spark,'data-product-link="情绪盲盒页_v0.1.html?entry=events"']
 ];
 return `<div class="product-tools-hub">${groups.join('')}<section class="hub-create" aria-labelledby="hub-create-title"><h2 id="hub-create-title">Create & explore</h2><div class="hub-create-list">${rows.map(([name,copy,icon,attrs])=>`<button class="hub-create-row" ${attrs}><span class="hub-create-icon">${productIcon(icon)}</span><span class="hub-create-copy"><strong>${name}</strong><span>${copy}</span></span>${productIcon('<path d="m9 6 6 6-6 6"/>')}</button>`).join('')}</div></section></div>`;
}
content=function(){if(tab==='create')return '<div id="product-studio-slot"></div>';if(tab==='events')return productEvents();if(tab==='discover'&&pageStates[tab]==='normal')return productHome();return productOriginalContent();};
header=function(){if(['templates','videos'].includes(tab))return '<img class="brand-mark catalogue-brand" src="../assets/museme-app-icon.png" alt="museme">'+productExploreTabs();return productOriginalHeader();};
operatingBanner=function(){return ['templates','videos','events'].includes(tab)?'':productOriginalOperatingBanner();};
function productNav(){return [['discover','Home',navigationSvg('discover')],['templates','Templates',navigationSvg('templates')],['events','Tools',productIcon('<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>').replace('<svg ','<svg class="nav-art" ')],['me','Me',navigationSvg('me')]].map(([key,name,art])=>`<button data-tab="${key}" aria-label="${name}" ${((key==='templates'&&['templates','videos'].includes(tab))||key===tab)?'aria-current="page"':''}>${art}<span>${name}</span>${key==='me'?taskBadge():''}</button>`).join('');}
go=function(next,...args){if(next==='tools'){productOpenStudio();return;}return productOriginalGo(next==='featured'?'templates':next,...args);};
render=function(){productCloseTools(false);if(tab==='tools'){tab='create';const url=new URL(location.href);url.searchParams.set('tab','create');url.searchParams.delete('creationReturn');history.replaceState(history.state,'',url);}if(tab==='featured'){tab='templates';type='photo';const url=new URL(location.href);url.searchParams.set('tab','templates');url.searchParams.set('type','photo');url.searchParams.delete('creationReturn');history.replaceState(history.state,'',url);}productOriginalRender();document.querySelector('.phone').dataset.productPage=tab;const studioHost=document.querySelector('.product-studio-host');if(studioHost)studioHost.hidden=tab!=='create';$('#nav').innerHTML=productNav();$('#nav').hidden=false;const floating=productFloatingEntry;$('#nav').insertBefore(floating,$('#nav').querySelector('[data-tab=events]'));floating.hidden=false;if(tab==='create')floating.setAttribute('aria-current','page');else floating.removeAttribute('aria-current');if(tab==='create'){if(!productFrame){productFrame=document.createElement('iframe');productFrame.id='product-workspace';productFrame.title='Studio: Create and Edit';productFrame.src='../workspace/index.html?v=remove-photo-20261206';productFrame.onload=()=>{const doc=productFrame.contentDocument;new MutationObserver(productApplyStudio).observe(doc.documentElement,{attributes:true,attributeFilter:['data-ready']});productApplyStudio();};}let host=document.querySelector('.product-studio-host');if(!host){host=$('#product-studio-slot');host.classList.add('product-studio-host');document.querySelector('.phone').insertBefore(host,$('#nav'));host.append(productFrame);}else{view.querySelector('#product-studio-slot')?.remove();host.hidden=false;}productApplyStudio();}productMountCampaigns();if(tab==='discover')productRenderPhotos();};
async function productRenderPhotos(){try{const photos=await ProductPhotos.list(),list=$('#product-recent-list');if(!list)return;const section=list.closest('.product-recent');section?.classList.toggle('has-photos',Boolean(photos.length));if(!photos.length)return;list.replaceChildren();for(const p of photos){const b=document.createElement('button');b.dataset.productPhoto=p.id;b.setAttribute('aria-label','Use '+p.name);const img=document.createElement('img');img.src=ProductPhotos.url(p.blob);img.alt=p.name;b.append(img);list.append(b);}}catch{const list=$('#product-recent-list');if(list)list.innerHTML='<button class="product-photo-placeholder" data-product-add-photo>Add a photo for this session</button>';}}
function productOpenStudio(scene='',photoId=null,photo=null){if(tab!=='create')productStudioOrigin=tab==='tools'?'discover':tab;productStudioIntent={scene,photoId,photo};go('create');}
async function productApplyStudio(){if(!productStudioIntent||!productFrame?.contentWindow.ProductWorkspace||productFrame.contentDocument.documentElement.dataset.ready!=='true')return;const intent=productStudioIntent;productStudioIntent=null;const api=productFrame.contentWindow.ProductWorkspace;if(intent.scene)api.openEdit(intent.scene==='edit'?undefined:intent.scene);else api.openCreate();if(intent.photo){api.usePhoto({...intent.photo,url:productFrame.contentWindow.URL.createObjectURL(intent.photo.file)},true);}if(intent.photoId){try{const p=await ProductPhotos.get(intent.photoId);if(p)api.usePhoto({name:p.name,url:productFrame.contentWindow.URL.createObjectURL(p.blob),file:p.blob},Boolean(intent.scene));else notify('This photo is no longer available. Add it again.');}catch{notify('This photo couldn’t be opened. Add it again.');}}}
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
document.addEventListener('click',e=>{if(e.target.closest('.product-campaign-track')?.dataset.dragging==='true'){e.preventDefault();e.stopImmediatePropagation();return;}const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('productToolsOpen'in d){e.stopImmediatePropagation();productOpenTools();return;}if(productToolsPanel&&(d.productLink||'productStudio'in d))productCloseTools(false);if(b===productFloatingEntry){e.stopImmediatePropagation();if(tab!=='create')productOpenStudio();}else if('productBack'in d){e.stopImmediatePropagation();go(productStudioOrigin);}else if('productStudio'in d){e.stopImmediatePropagation();if(d.productStudio==='background'){productChooseBackgroundPhoto();}else productOpenStudio(d.productStudio==='create'?'':d.productStudio);}else if(d.productExplore){e.stopImmediatePropagation();go(d.productExplore);}else if(d.productLink){e.stopImmediatePropagation();savePosition();sessionStorage.setItem('camera-creation-origin',JSON.stringify({tab,type:'photo',category,position:mem[tab]}));location.href=d.productLink;}else if('productAddPhoto'in d){e.stopImmediatePropagation();productFile.click();}else if(d.productPhoto){e.stopImmediatePropagation();productShowPhoto(d.productPhoto);}},true);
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

if(new URLSearchParams(location.search).has('hubBackground'))window.addEventListener('load',()=>{const p=new URLSearchParams(location.search);productStudioOrigin=p.get('sourceTab')==='discover'?'discover':'events';productStudioIntent={scene:'background',photoId:p.get('hubBackground')};const u=new URL(location.href);u.searchParams.delete('hubBackground');history.replaceState(null,'',u);productApplyStudio();});
