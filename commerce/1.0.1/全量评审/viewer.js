(()=>{const $=s=>document.querySelector(s),all=REVIEW_CATALOG.modules.flatMap(m=>m.states.map(s=>({...s,module:m}))),state=all.find(s=>s.id===new URL(location.href).searchParams.get('state'))||all[0],base=new URL('../新版功能原型/',location.href);let serial=0;
$('#state-picker').innerHTML=state.module.states.map(s=>`<option value="${s.id}">${s.title}</option>`).join('');$('#state-picker').value=state.id;$('#state-picker').onchange=e=>{const u=new URL(location.href);u.searchParams.set('state',e.target.value);location.href=u.href};
$('#outcome').onchange=()=>{const control=$('#surface').contentDocument?.querySelector('#outcome');if(control)control.value=$('#outcome').value};
$('#title').textContent=state.module.title+' · '+state.title;$('#note').textContent=(state.steps||state.display)+' 本评审使用独立示例数据，不改动日常草稿。'+(state.gap?' 差异：'+state.gap:'');
const modeData={general:['参考图片','让这张图片动起来，镜头缓慢推进。','video','perfume.jpg'],selling:['晨间咖啡','展示咖啡冲泡过程与杯中细节。','video','coffee.jpg'],drama:['日常故事','下班回家，用一杯咖啡带出放松的生活故事。','video','coffee.jpg'],portrait:['参考人像','保留五官与神态，自然光写真。','photo','../portraits-v3/selfie.jpg'],photoedit:['参考照片','保留人物，背景换成明亮咖啡店。','photo','../portraits-v3/selfie.jpg']};
function fixture(){const q={...state.query},surface=q.surface;delete q.surface;const prefix='commerce-full-review-r113:'+state.id+':',seed={},chat=crypto.randomUUID(),image=new URL('../assets/commerce/skincare.jpg',base).href;
const setup={file:surface==='home'?'首页功能探索_v0.1.html':surface==='agent'?'带货创作助手_v0.1.html':surface==='login'?'手机号登录_v0.1.html':'带货模板与制作_v0.1.html',prefix,seed,surface,revision:'member-panel141',query:q,action:state.setup,stateId:state.id};
if(surface==='agent'||q.creationState){
 if(surface==='agent'&&(state.setup==='gallery'||q.mode==='general'))setup.file='创作助手_灵感卡片版.html';
 const mode=q.mode||'general',cs=q.creationState||q.chatState||'empty',[name,request,media,file]=modeData[mode],img=new URL('../assets/commerce/'+file,base).href;setup.mode=mode;setup.chatState=cs;setup.image=img;
 const c={id:chat,mode,name,selling:'',image:['empty','text','missing','upload'].includes(cs)?'':img,input:['text','ready','busy','config'].includes(cs)?request:'',messages:['empty','image','text','ready','busy','config'].includes(cs)?[]:[{role:'user',text:request,image:img}],plan:null,version:1,updated:Date.now(),inlineGeneration:true,parameterDrafts:{video:{model:'Seedance 2.0',duration:5,resolution:'720P',ratio:'9:16',voice:'温柔女声',subtitle:false},photo:{resolution:'1K',ratio:'1:1',count:1}}};
 c.creationPanel=q.creationPanel||'selling';c.creationKind=q.creationKind||'selling';if(c.creationKind==='talk'){c.image=cs==='empty'?'':new URL('../assets/portraits-v3/warm.jpg',base).href;}
 if(cs==='missing'){delete c.messages[0].image;c.messages.push({role:'assistant',text:media==='photo'?'上传参考照片，就可以继续制作图片。':'上传商品图，就可以继续制作视频。',needProduct:true})}
 if(cs==='consent')c.prepared=true;
 seed['commerce-chats-v1']=[c];seed['commerce-chat-active-v1']=chat;
 if(['running','done','failed'].includes(cs)){const t={id:'review-'+chat,sourceChat:chat,draftSlot:'chat-'+chat,template:mode==='drama'?'c-coffee':'c-skin',templateTitle:name,name,image:img,selling:request,shots:[],model:media==='photo'?'图片模型（演示）':'Seedance 2.0',duration:5,resolution:media==='photo'?'1K':'720P',ratio:'9:16',voice:'温柔女声',subtitle:false,mediaType:media,state:cs,started:Date.now(),messageIndex:0};if(cs!=='running'){t.finishedAt=Date.now();if(cs==='done'){t.demoResult=true;t.demoSource=media==='photo'?img:new URL('../assets/commerce/product-demo.mp4',base).href}}seed['commerce101-data-commerce-tasks-v1']=[t];}
 q.chat=chat;delete q.mode;delete q.chatState;delete q.creationState;
}else if(surface==='flow'){
 if(state.setup){q.draft='upload-00000000-0000-4000-8000-000000000113';const ready=!['missing-task','read-error','ai-missing'].includes(state.setup);seed['commerce-flow-v1']={'upload-00000000-0000-4000-8000-000000000113':{name:'示例商品',image:ready?image:'',selling:ready?'柔和晨光，镜头缓慢推进，展示商品全貌、包装与使用场景。':'',shots:[],model:'Seedance 2.0',duration:5,resolution:'720P',ratio:'9:16',voice:'温柔女声',subtitle:true}};if(state.setup==='missing-task'){q.stage='task';q.task='not-found';}}
if(q.draft){const f=seed['commerce-flow-v1'][q.draft],fid=q.function;if(['ai-makeover','fashion-shoot','emotional-talk'].includes(fid))f.image=new URL('../assets/portraits-v3/selfie.jpg',base).href;if(fid==='ai-makeover'){f.analysisTemplate=state.setup.startsWith('makeover-')?state.setup.slice(9):'overall';f.selling='';}if(fid==='fashion-shoot'&&state.setup==='fashion-model')f.fashionModel={id:'model-02',name:'模特 02',image:'../assets/portraits-v3/city-portrait.jpg'};if(fid==='video-remake'){f.referenceVideo={example:true,name:'商品展示示例',duration:5,poster:image};f.selling=state.setup==='remake-extra'?'突出包装细节，使用明亮背景。':'';if(state.setup==='remake-unavailable')f.referenceVideo={id:'review-unavailable',name:'参考视频.mp4',unavailable:true};}}
 if(q.draft){const f=seed['commerce-flow-v1'][q.draft];if(['remake-reference-only','fashion-model-only','fashion-applied'].includes(state.setup))f.image='';if(state.setup==='remake-product-only')delete f.referenceVideo;if(state.setup==='fashion-model-only')f.fashionModel={id:'model-02',name:'模特 02',image:'../assets/portraits-v3/city-portrait.jpg'};if(state.setup==='fashion-applied')f.sampleTitle='热门商拍模板';}
}else if(surface==='home'){
 if(state.setup?.startsWith('settings:'))seed['commerce101-data-commerce-preview-cache-v1']='x'.repeat(256*1024);
 if(state.setup==='favorites')seed['commerce101-data-commerce-favorites-v1']=['c-skin','c-coffee','c-perfume'];
 if(['settings:logout','settings:account'].includes(state.setup))setup.signed=true;
}

if(surface==='agent'){const u=new URL(location.href);u.searchParams.set('chat',chat);history.replaceState(null,'',u);}
return setup;}
window.reviewBootstrap=function(setup){
 const actual=new URL(setup.file,document.baseURI);for(const [k,v] of Object.entries(setup.query))actual.searchParams.set(k,v);history.replaceState(null,'',actual.href);
 window.name='commerce-review-r113|'+setup.prefix;window._commerceReviewStorage=true;const native=window.localStorage,sess=window.sessionStorage,namespace=setup.prefix;
 // All writes in this review surface remain separate from the normal prototype.
 const wrapper=(storage,prefix)=>({getItem:k=>storage.getItem(storage===sess&&(k.startsWith('commerce101-demo-')||k==='commerce101-data-commerce-login-demo')?k:prefix+k),setItem:(k,v)=>storage.setItem(storage===sess&&(k.startsWith('commerce101-demo-')||k==='commerce101-data-commerce-login-demo')?k:prefix+k,v),removeItem:k=>{if(setup.action==='settings:cache-error'&&k==='commerce101-data-commerce-preview-cache-v1')throw Error('review cache failure');storage.removeItem(storage===sess&&(k.startsWith('commerce101-demo-')||k==='commerce101-data-commerce-login-demo')?k:prefix+k)},clear:()=>{throw Error('请使用重置示例')},key:()=>null,length:0});
 Object.defineProperty(window,'localStorage',{value:wrapper(native,namespace)});Object.defineProperty(window,'sessionStorage',{value:wrapper(sess,namespace)});
 for(const [key,value] of Object.entries(setup.seed))localStorage.setItem(key,JSON.stringify(value));
 if(setup.signed)sessionStorage.setItem('commerce101-data-commerce-login-demo','signed');

 if(setup.action==='read-error')localStorage.setItem('commerce101-data-commerce-tasks-v1','{invalid');
 if(setup.action!=='consent'&&setup.chatState!=='consent')localStorage.setItem('commerce-ai-consent-v1','ai-generation-scope-v1');else localStorage.removeItem('commerce-ai-consent-v1');
 const css=document.createElement('style');css.textContent='html,body{margin:0!important;padding:0!important;min-width:0!important;background:#fff!important}body>main.stage,body>.stage{display:block!important;margin:0!important;padding:0!important;min-height:0!important}.phone{width:100%!important;max-width:none!important;height:100dvh!important;min-height:0!important;border-radius:0!important;margin:0!important;box-shadow:none!important}aside.review,body>.review,body>.notes{display:none!important}';document.head.append(css);
 window.addEventListener('click',event=>{if(event.isTrusted)setTimeout(()=>parent.reviewFollow(window),80)},true);
 window.CommerceAgentDemoOutcome=()=>parent.document.querySelector('#outcome').value;
 const timeout=window.setTimeout.bind(window);window.setTimeout=(fn,ms,...args)=>timeout(fn,setup.action==='submit-hold'&&ms===650?15000:ms===1100?4000:ms,...args);
 window.addEventListener('error',e=>{if(e.message)parent.document.querySelector('#error').textContent=e.message});
};
window.surfaceReady=async function(w){try{const d=w.document;const outcome=d.querySelector('#outcome');if(outcome)outcome.value=$('#outcome').value;const click=s=>d.querySelector(s)?.click(),input=(s,value)=>{const el=d.querySelector(s);if(el){el.value=value;el.dispatchEvent(new w.Event('input',{bubbles:true}))}},setup=window.reviewSetup,a=setup.action;
 if(setup.surface==='home'){
 if(a?.startsWith('entry-')){const kind=a.slice(6);w.CommerceSellingEntryReview?.({mode:kind==='drama'?'drama':'selling',text:['text','ready','settings'].includes(kind)?'突出包装细节，拍一条自然光商品展示视频。':'',image:['image','ready','settings','image-error'].includes(kind)?new URL('../assets/commerce/skincare.jpg',base).href:'',settings:kind==='settings',error:kind==='image-error'});}
if(['settings:cache-cleared','settings:cache-error'].includes(a)){click('[data-cs=data]');click('[data-cs=confirm-cache]');}
if(a==='skills')click('[data-tools-expand]');if(a==='categories')click('[data-commerce-all-categories]');if(a?.startsWith('settings:')&&!['settings:home','settings:cache-cleared','settings:cache-error'].includes(a))click('[data-cs="'+a.split(':')[1]+'"]');}
 if(a==='discover-sticky'){const hero=d.querySelector('.discovery-primary-grid'),view=d.querySelector('.phone>.view');if(hero&&view)view.scrollTop+=hero.getBoundingClientRect().bottom-view.getBoundingClientRect().top+12;}
 if(setup.surface==='flow'){

 if(state.id==='input-clear'||a==='undo')click('[data-action="clear-description"]');if(a==='undo')click('[data-action="undo-clear-description"]');if(a==='image-removed')click('[data-action="remove-image"]');if(state.id==='detail-favorite')click('[data-action="favorite"]');if(a==='remake-preview')click('[data-remake-action="preview"]');if(a==='remake-extra-empty'){const extra=d.querySelector('.remake-extra');if(extra)extra.open=true;}
 if(a==='ai-missing')click('[data-action="assist-prompt"]');
 if(a==='info'){const details=d.querySelector('.template-info');if(details)details.open=true;}
 if(a==='setting')click('[data-setting="ratio"]');if(a==='sample')click('[data-action="hot-example"]');if(a==='ai')click('[data-action="assist-prompt"]');if(a==='consent')click('[data-action="submit"]');
 if(a==='submit-hold')click('[data-action="submit"]');
 if(a==='submit-failed'){const select=d.querySelector('#submit-response');if(select)select.value='failed';click('[data-action="submit"]');}
 if(a==='zoom')click('[data-action="zoom-result"]');if(a==='recover')click('[data-action="recover-failed"]');
 if(a==='save-error'){const select=d.querySelector('#download-response');if(select)select.value='failed';click('[data-action="save-result"]');}
 if(a==='media-error'){const video=d.querySelector('video');if(video){video.src='review-missing-video.mp4';video.load();}}
 }
 if(setup.surface==='home'&&setup.chatState){const nested=d.querySelector('#product-workspace');if(!nested?.contentDocument?.querySelector('#composer')){if(nested)nested.addEventListener('load',()=>applyAgentOverlay(nested.contentWindow),{once:true});}else applyAgentOverlay(nested.contentWindow);}
 if(setup.surface==='agent'){
 const cs=setup.chatState;if(cs==='busy')d.querySelector('#composer').requestSubmit();if(cs==='consent')click('[data-action="continue"]');if(cs==='config')click('[data-video-settings]');if(cs==='library'||a==='history')click('#feature-history');if(a==='examples')click('[data-action="templates"]');if(a==='editor'){const response=await fetch(setup.image);const blob=await response.blob();w.CommerceImageEditor.open(new w.File([blob],'示例.jpg',{type:blob.type}),{host:d.querySelector('#layer'),onSave:()=>true});}
 }
 if(setup.surface==='login'){
 if(['filled','code-error','policy'].includes(a))click('#fill');if(a==='phone-error'){input('#mobile','123');click('#send');}if(a==='sent'){input('#mobile','13800000000');click('#send');}if(a==='code-error'){input('#code','000000');const agree=d.querySelector('#agree');agree.checked=true;agree.dispatchEvent(new w.Event('change'));d.querySelector('#login').requestSubmit();}if(a==='policy')click('[data-policy]');
 }
 // Observe actual page transitions; send requirement focus without reloading the running prototype.


}catch(e){$('#error').textContent='状态复现失败：'+e.message}};
function applyAgentOverlay(w){const d=w.document,cs=window.reviewSetup.chatState;setTimeout(()=>{if(cs==='config')d.querySelector('[data-video-settings]')?.click()},100);}
function follow(w){try{const d=w.document,u=new URL(w.location.href),q=u.searchParams;let target=null;
const st=d.querySelector('.muse-result')?'done':d.querySelector('.muse-failure')?'failed':d.querySelector('.muse-wait,.makeover-analysis-state')?'running':d.querySelector('#ai-consent-layer')?'consent':null;
if(st){let module=all.find(s=>s.module.id==='make-'+(q.get('function')||(q.get('id')==='c-coffee'?'drama':'selling')))?.module.id;target=all.find(s=>s.module.id===(state.module.id.startsWith('make-')?state.module.id:module)&&s.id.endsWith('-'+st));}
if(!target&&decodeURI(u.pathname).includes('手机号登录'))target=all.find(s=>s.id==='login-empty');
if(!target&&q.get('stage')==='detail'){const kind=q.get('exampleKind');target=all.find(s=>s.id===(kind?'input-example-'+kind:'detail-'+(q.get('id')||'c-skin')))}
if(!target&&q.get('stage')==='product'){const mid='make-'+(q.get('function')||(q.get('id')==='c-coffee'?'drama':'selling'));target=all.find(s=>s.id===mid+'-ready')}
if(!target&&decodeURI(u.pathname).includes('首页功能探索')&&q.get('tab')==='templates'){
 const entry=d.querySelector('.agent-entry'),focus=d.activeElement;if(d.querySelector('.agent-settings-layer'))target=all.find(s=>s.id==='catalog-entry-settings');
 else if(entry?.contains(focus)){const text=entry.querySelector('textarea')?.value.trim(),image=entry.querySelector('.agent-attachment img'),mode=entry.querySelector('[aria-selected=true]')?.dataset.agentMode;const kind=text?(image?'ready':'text'):image?'image':mode==='drama'?'drama':'selling';target=all.find(s=>s.id==='catalog-entry-'+kind);}
}
if(!target&&decodeURI(u.pathname).includes('首页功能探索')){const tab=q.get('toolsSheet')==='1'?'functions':(q.get('tab')||'discover');target=all.find(s=>s.id===({discover:'discover-collapsed',templates:'catalog-categories',functions:'tools-directory',ideas:'discover-collapsed',me:'me-mixed',create:'nav-create'}[tab]));}
if(target)parent.postMessage({type:'review-state',id:target.id,url:u.href},location.origin);
}catch{}}
window.reviewFollow=follow;
window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==$('#surface').contentWindow)return;if(e.data?.type==='review-state'){parent.postMessage(e.data,location.origin);return}if(e.data?.type!=='review-navigated')return;const w=$('#surface').contentWindow;w.addEventListener('click',event=>{if(event.isTrusted)setTimeout(()=>follow(w),80)},true);follow(w);});
function start(){if(!sessionStorage.getItem('commerce101-demo-member')){sessionStorage.setItem('commerce101-demo-member','active');sessionStorage.setItem('commerce101-demo-binding','bound');sessionStorage.setItem('commerce101-data-commerce-login-demo','signed');sessionStorage.setItem('commerce101-demo-credit-extra-active','600')}const setup=fixture();for(const key of Object.keys(localStorage))if(key.startsWith(setup.prefix))localStorage.removeItem(key);window.reviewSetup=setup;window.name='commerce-review-r113|'+setup.prefix;$('#surface').name='commerce-review-r113|'+setup.prefix;const u=new URL('surface.html',location.href);for(const [k,v] of Object.entries(setup.query))u.searchParams.set(k,v);u.searchParams.set('load',++serial);u.searchParams.set('v',setup.revision);$('#error').textContent='';$('#surface').src=u.href;}
$('#restart').onclick=start;$('#size').onchange=e=>{const [width,height]=e.target.value.split(' × ').map(Number);$('#canvas').style.width=width+'px';$('#canvas').style.height=height+'px';fitCanvas()};
const embedded=new URL(location.href).searchParams.get('embed')==='1';
if(embedded){document.body.classList.add('embedded');const stage=document.createElement('div');stage.className='canvas-stage';$('#canvas').before(stage);stage.append($('#canvas'));}
function fitCanvas(){if(!embedded)return;const canvas=$('#canvas'),stage=document.querySelector('.canvas-stage'),width=parseFloat(canvas.style.width)||402,height=parseFloat(canvas.style.height)||874;const scale=Math.max(.01,Math.min(1.1,stage.clientWidth/width,Math.max(.9,stage.clientHeight/height)));canvas.style.transform=`translateX(-50%) scale(${scale})`;}
if(embedded)new ResizeObserver(fitCanvas).observe(document.querySelector('.canvas-stage'));
window.addEventListener('resize',fitCanvas);fitCanvas();
start();
})();
