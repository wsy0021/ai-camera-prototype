/* Page / feature / state directory for the review shell only. */
'use strict';
(() => {
 const nav=document.querySelector('nav'),frame=document.querySelector('#prototype');
 const pages=window.CameraReviewPages,search=document.querySelector('#directory-search');
 let selected=null,pending=null,sequence=0,applying=false;
 document.querySelector('#open-stage').textContent='重新打开';
 document.querySelector('#standalone').textContent='独立打开';
 const context=document.createElement('p');context.className='review-state-context';context.setAttribute('role','status');
 document.querySelector('.notes-tabs').after(context);
 const entries=new Map();
 for(const page of pages)page.groups.forEach((group,g)=>group.states.forEach((state,s)=>{
  const id=page.id+'-'+g+'-'+s;entries.set(id,{id,page,group,state});
 }));
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
 function draw(){
  nav.onclick=null;
  nav.innerHTML=pages.map(page=>`<details class="directory-page" data-page="${page.id}"><summary>${esc(page.name)}</summary>${page.groups.map((group,g)=>`<details class="directory-feature" data-feature="${page.id}-${g}"><summary>${esc(group.name)}</summary>${group.states.map((state,s)=>`<button type="button" data-review-state="${page.id}-${g}-${s}" aria-current="false">${esc(state.name)}</button>`).join('')}</details>`).join('')}</details>`).join('');
  for(const details of nav.querySelectorAll('details'))details.addEventListener('toggle',()=>{if(!search.value)details.dataset.expanded=String(details.open)});
  nav.onclick=e=>{const button=e.target.closest('[data-review-state]');if(button)open(entries.get(button.dataset.reviewState))};
  mark();filter();
 }
 function mark(){
  if(selected){
   const number=pages.indexOf(selected.page);document.querySelector('#position').textContent=`${number+1} / ${pages.length} · ${selected.page.name}`;
   document.querySelector('#prev').textContent='上一页面';document.querySelector('#next').textContent='下一页面';
   document.querySelector('#prev').disabled=number===0;document.querySelector('#next').disabled=number===pages.length-1;
  }
  for(const button of nav.querySelectorAll('[data-review-state]'))button.setAttribute('aria-current',String(button.dataset.reviewState===selected?.id));
  if(selected){
   const button=nav.querySelector(`[data-review-state="${selected.id}"]`);
   let parent=button?.parentElement;while(parent&&parent!==nav){if(parent.tagName==='DETAILS'){parent.open=true;parent.dataset.expanded='true'}parent=parent.parentElement}
  }
 }
 function filter(){
  const query=search.value.trim().toLowerCase();let found=0;
  for(const pageNode of nav.querySelectorAll('.directory-page')){
   const page=pages.find(p=>p.id===pageNode.dataset.page);let pageFound=0;
   for(const featureNode of pageNode.querySelectorAll('.directory-feature')){
    let featureFound=0;
    for(const button of featureNode.querySelectorAll('button')){
     const item=entries.get(button.dataset.reviewState);
     button.hidden=!!query&&!`${page.name} ${item.group.name} ${item.state.name}`.toLowerCase().includes(query);
     if(!button.hidden)featureFound++;
    }
    featureNode.hidden=!featureFound;
    featureNode.open=query?featureFound>0:featureNode.dataset.expanded==='true';pageFound+=featureFound;
   }
   pageNode.hidden=!pageFound;pageNode.open=query?pageFound>0:pageNode.dataset.expanded==='true';found+=pageFound;
  }
  document.querySelector('#directory-empty').hidden=found>0;
 }
 function showRequirement(item,message=''){
  index=item.group.chapter??item.page.chapter;actualPrototype=null;render();setView(false);setContent('speech');
  context.textContent=[item.page.name,item.group.name,item.state.name].join(' / ')+(message?' · '+message:'');
  const pane=document.querySelector('.notes-pane');pane.scrollTop=0;
  for(const heading of document.querySelectorAll('#speech h3,#speech h4')){
   heading.classList.remove('review-section-active');
   if(item.group.heading&&heading.textContent.includes(item.group.heading)){
    heading.classList.add('review-section-active');
    // Keep the selected state visible above the matching requirement section.
    const top=heading.offsetTop-document.querySelector('#speech').offsetTop;
    pane.scrollTop=Math.max(0,top-130);break;
   }
  }
 }
 async function steps(item,token){
  const win=frame.contentWindow,doc=frame.contentDocument;
  for(const step of item.state.steps||[]){
   if(sequence!==token)return;
   if(step.moodSubmit){
    for(let count=0;count<40&&doc.querySelector('#open').disabled;count++)await new Promise(resolve=>setTimeout(resolve,50));
    if(doc.querySelector('#open').disabled)throw Error('请先准备心情和照片');
    await doc.querySelector('#open').onclick();
   }else if(step.fill){
    const element=doc.querySelector(step.fill);if(!element)throw Error('当前页面没有此输入项');
    element.value=step.value;element.dispatchEvent(new win.Event('input',{bubbles:true}));element.dispatchEvent(new win.Event('change',{bubbles:true}));
   }else if(step.submit){
    const form=doc.querySelector(step.submit);await form.onsubmit(new win.Event('submit',{cancelable:true}));
   }else if(step.review){
    const button=doc.querySelector('#generate');if(button.textContent.trim()==='Continue')await button.onclick();
   }else if(step.sample){
    if(typeof win.addPhoto!=='function')throw Error('此页面没有照片准备功能');
    await win.addPhoto('assets/portraits-v3/selfie-portrait.jpg','Review sample');
   }else if(step.generate){
    // Use the real prototype preparation flow, including the duo Continue step.
    for(let i=0;i<3;i++){
     const button=doc.querySelector('#generate');
     if(!button||button.disabled)throw Error('请先完成照片准备');
     const label=button.textContent.trim();
     await button.onclick.call(button,new win.Event('click'));
     if(!/Continue|Review/.test(label))break;
    }
   }else{
    const selector=step.select||step.click||step.check;const element=doc.querySelector(selector);
    if(!element)throw Error('该功能尚未在当前原型中提供');
    if(element.disabled)throw Error('请先在原型中完成此功能的前置操作');
    if(step.select){element.value=step.value;element.dispatchEvent(new win.Event('input',{bubbles:true}));element.dispatchEvent(new win.Event('change',{bubbles:true}));}
    else if(step.check){element.checked=true;element.dispatchEvent(new win.Event('change',{bubbles:true}));}
    else element.click();
   }
  }
 }
 async function seed(item){
  for(const record of [item.page.seed,...(item.state.seeds||[])].filter(Boolean)){
   const task={...record,createdAt:Date.now()};
   CameraPhotoTasks.addPreviewTask(task);CameraPhotoTasks.update(task.id,task);
  }
  if(item.state.recover)await CameraEditorRecovery.save(item.state.recover,[{src:'assets/portraits-v3/selfie-portrait.jpg',name:'Review sample',zoom:1,x:0,y:0}],0);
 }
 async function open(item){
  if(!item)return;
  selected=item;const token=++sequence;mark();await seed(item);if(token!==sequence)return;
  showRequirement(item,'正在打开');
  const url=new URL(item.state.url||item.page.url,location.href);
  pending={item,token,url:url.href};frame.src=url.href;
  document.querySelector('#standalone').href=url.href;
  const link=new URL(location.href);link.searchParams.set('reviewState',item.id);history.replaceState(null,'',link);
 }
 frame.addEventListener('load',async()=>{
  const action=pending;if(!action)return;
  pending=null;applying=true;
  try{
   if(frame.contentWindow.location.href!==action.url)return;
   await steps(action.item,action.token);
   if(sequence===action.token&&frame.contentWindow.location.href===action.url){showRequirement(action.item);mark();}
  }catch(error){if(sequence===action.token){showRequirement(action.item,error.message);mark();}}finally{applying=false;}
 });
 window.CameraReviewDirectory={
  sync(){if(!nav.querySelector('.directory-page'))draw();mark()},
  follow(ctx){
   if(pending||applying)return;
   // Product navigation may move to a different page; retain precise state selections on the same page.
   const url=new URL(ctx.href),path=decodeURIComponent(url.pathname).split('/').pop();
   const doc=frame.contentDocument;
   let id=null;
   if(path==='1.0.0一级页面框架_v0.4.html'){
    if(doc.querySelector('#saved-templates:not([hidden])'))id='saved';
    else if(doc.querySelector('#settings-panel:not([hidden])'))id='settings';
    else{
     const tab=doc.querySelector('#nav [aria-current="page"]')?.dataset.tab||url.searchParams.get('tab');
     id={discover:'discover',templates:'photo',videos:'video',me:'me',creations:'me'}[tab];
    }
   }else if(path==='照片准备页_v0.3.html'){
    id=ctx.stage===5?'waiting':url.searchParams.get('style')==='duo-portrait'?'selection-duo':'selection-single';
   }else if(path==='生成成功页_v0.1.html')id=doc.querySelector('#result-video:not([hidden])')?'result-video':'result-photo';
   const page=id?pages.find(p=>p.id===id):pages.find(p=>decodeURIComponent(new URL(p.url,location.href).pathname).split('/').pop()===path);
   if(page&&page!==selected?.page){
    selected=[...entries.values()].find(x=>x.page===page);mark();context.textContent=page.name;
    document.querySelector('#standalone').href=ctx.href;
   }
  }
 };
 document.querySelector('#open-stage').onclick=()=>open(selected);
 for(const [id,delta] of [['#prev',-1],['#next',1]])document.querySelector(id).onclick=()=>{
  const page=pages[pages.indexOf(selected.page)+delta];if(page)open([...entries.values()].find(x=>x.page===page));
 };
 search.addEventListener('input',filter);draw();
 const initial=new URLSearchParams(location.search).get('reviewState');
 if(entries.has(initial))open(entries.get(initial));
 else{selected=entries.values().next().value;mark();context.textContent='启动页';}
})();
