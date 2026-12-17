/* Local prototype task lifecycle. No background service or system push. */
(() => {
 const key='commerce101-data-commerce-tasks-v1';
 function read(){const raw=localStorage.getItem(key),tasks=raw===null?[]:JSON.parse(raw);if(!Array.isArray(tasks))throw Error('Invalid task records');return tasks}
 function makeoverImage(t){const name=t.templateTitle||'',mode=t.analysisTemplate||(['hair','makeup','outfit'][['发型','妆容','穿搭'].findIndex(label=>name.includes(label))])||'overall';return '../assets/commerce/makeover-'+(['overall','hair','makeup','outfit'].includes(mode)?mode:'overall')+'-demo.png'}
 function time(t){return Number(t.finishedAt)||Number(t.started)||0}
 function settle(now=Date.now()){
  const tasks=read();let changed=false;
  for(const t of tasks){
   if(t?.functionId==='ai-makeover'&&t.state==='done'&&!t.resultImage){const image=makeoverImage(t);if(t.demoSource!==image||t.resultThumbnail!==image){t.mediaType='photo';t.demoResult=true;t.demoSource=image;t.resultThumbnail=image;changed=true}}
   if(t?.state==='unknown'){t.state='running';changed=true}
   const due=Number(t?.resumeAt||t?.started)+8000;
   if(t?.state!=='running'||!Number.isFinite(due)||now<due||!['success','input','failed'].includes(t.outcome))continue;
   t.state=t.outcome==='success'?'done':'failed';t.finishedAt=due;
   if(t.outcome==='input')t.failureKind='input';
   // Demo resources remain explicitly separate from actual generated output.
   if(t.state==='done'&&!t.resultImage&&!t.resultVideo&&!t.videoUrl){t.demoResult=true;t.demoSource=(t.mediaType||t.type)==='photo'?(t.image||t.referenceImage):'../assets/commerce/product-demo.mp4'}
   if(t.state==='done'&&t.functionId==='ai-makeover'&&!t.resultImage){t.mediaType='photo';t.demoSource=makeoverImage(t);t.resultThumbnail=t.demoSource}
   changed=true;
  }
  if(changed)localStorage.setItem(key,JSON.stringify(tasks));
  return {tasks,changed};
 }
 function acknowledge(t){try{const raw=JSON.parse(localStorage.getItem('commerce-task-notices-v1')||'{}'),seen=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};seen[t.id]=t.finishedAt;localStorage.setItem('commerce-task-notices-v1',JSON.stringify(seen));return true}catch{return false}}
 window.CommerceTasks={read,settle,time,acknowledge,makeoverImage};
 function mount(){
  const host=document.querySelector('.phone');if(!host)return;
  let notice=null,notified=null,hideTimer=null;
  const viewed=new Set();
  function acknowledged(){try{const v=JSON.parse(localStorage.getItem('commerce-task-notices-v1')||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}}
  function close(){if(hideTimer)clearTimeout(hideTimer);hideTimer=null;if(notified){viewed.add(`${notified.id}:${notified.finishedAt}`);acknowledge(notified)}notice?.remove();notice=null;notified=null;return true}
  function check(){
   if(document.visibilityState==='hidden')return;
   let result;try{result=settle()}catch{return}
   if(result.changed)window.dispatchEvent(new Event('commerce-tasks-updated'));
   // The current detail already presents the outcome; notices belong to browsing pages.
   if(!document.querySelector('#view'))return;
   const seen=acknowledged(),t=result.tasks.filter(t=>t?.finishedAt&&['done','failed'].includes(t.state)&&seen[t.id]!==t.finishedAt&&!viewed.has(`${t.id}:${t.finishedAt}`)).sort((a,b)=>time(b)-time(a))[0];
   if(!t){close();return}
   if(notified?.id===t.id)return;
   if(notified)close();notified=t;notice=document.createElement('section');notice.className='commerce-task-notice';notice.setAttribute('role','status');notice.dataset.taskId=t.id;
   const copy=document.createElement('div'),title=document.createElement('strong');title.textContent=t.state==='done'?'生成完成':'生成失败';copy.append(title);
   const templateName=t.templateTitle||(typeof commerceItems!=='undefined'?commerceItems.find(i=>i.id===t.template)?.title:null);
   if(templateName){const name=document.createElement('p');name.textContent=templateName.replace(/^提醒演示\s*·\s*/, '');copy.append(name)}
   const preview=document.createElement('img');preview.className='notice-preview';preview.alt='';
   const reference=t.image||t.referenceImage||(typeof commerceItems!=='undefined'?commerceItems.find(i=>i.id===t.template)?.img:null);
   preview.src=(t.state==='done'&&(t.resultThumbnail||t.resultImage||t.resultPoster))||reference||'';
   preview.onerror=()=>{preview.onerror=null;if(reference&&preview.getAttribute('src')!==reference)preview.src=reference;else preview.style.visibility='hidden'};
   const open=document.createElement('button');open.className='notice-open';open.textContent=t.state==='done'?'查看作品':'去调整';
   open.onclick=()=>{const current=notified;const url=new URL('带货模板与制作_v0.1.html',location.href);url.searchParams.set('id',current.template);url.searchParams.set('task',current.id);url.searchParams.set('stage','task');url.searchParams.set('entry','notice');if(current.functionId)url.searchParams.set('function',current.functionId);if(current.draftSlot)url.searchParams.set('draft',current.draftSlot);if(current.state==='failed')url.searchParams.set('failureLanding','1');url.searchParams.set('return',location.href);if(close())location.href=url.href};
   notice.append(preview,copy,open);host.append(notice);
   hideTimer=setTimeout(close,3000);
  }
  check();setInterval(check,1000);window.addEventListener('focus',check);window.addEventListener('storage',check);document.addEventListener('visibilitychange',check);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
