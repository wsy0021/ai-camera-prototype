/* Interactive analysis prototype. Reports are fixed examples, not AI observations. */
(()=>{
const $=s=>document.querySelector(s),q=new URLSearchParams(location.search),templates=window.ImageAnalysisTemplates,mode=document.body.dataset.view,entry=q.get('entry')==='discover'?'discover':'events';
let selected=templates.find(x=>x.id===q.get('template'))||templates[0],photoId=q.get('photo'),photoURL=null,task=null,state='loading',sending=false,noticeTimer;
const preview=q.get('previewState');
function notify(text){$('.toast').textContent=text;$('.toast').hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('.toast').hidden=true,3500)}
function upload(){location.href='制作页面_并排配对_v0.1.html?flow=product&style=hair-bob&studioPick=analysis&sourceTab='+entry}
function selectionURL(){const p=new URLSearchParams({entry,template:selected.id});if(photoId)p.set('photo',photoId);return '形象分析_v0.1.html?'+p}
function backToSelection(){if(!photoURL){upload();return}location.href=selectionURL()}
function action(label,handler,secondary=false){const b=document.createElement('button');b.className=secondary?'secondary':'primary';b.textContent=label;b.onclick=handler;$('#footer').append(b);return b}
function sourceImage(){const img=$('[data-input]');if(img)img.src=photoURL||'../assets/portraits-v3/'+selected.image}
function renderSelection(){
 state='select';$('.top h1').textContent='Image analysis';
 $('#content').innerHTML='<div class="selection"><div class="hero"><img src="../assets/portraits-v3/'+selected.image+'" alt="'+selected.title+' template preview"><div class="hero-copy"><h2>'+selected.title+'</h2><p>'+selected.desc+'</p></div></div><div class="rail" role="group" aria-label="Analysis templates">'+templates.map(t=>'<button class="thumb" data-template="'+t.id+'" aria-pressed="'+(selected.id===t.id)+'"><img src="../assets/portraits-v3/'+t.image+'" alt=""><span>'+t.title+'</span></button>').join('')+'</div><div class="focus" aria-label="What this analysis covers">'+selected.focus.map(x=>'<span>'+x+'</span>').join('')+'</div></div>';
 $('#footer').replaceChildren();action('Analyze',start);$('#content').querySelectorAll('[data-template]').forEach(b=>b.onclick=()=>{const rail=$('.rail'),left=rail.scrollLeft;selected=templates.find(t=>t.id===b.dataset.template);const u=new URL(location.href);u.searchParams.set('template',selected.id);history.replaceState(null,'',u);renderSelection();$('.rail').scrollLeft=left;$('.thumb[aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'})});
}
function render(){
 if(state==='select'){renderSelection();return}
 $('.top h1').textContent=state==='success'?'Your analysis':'Image analysis';$('#footer').replaceChildren();
 if(state==='success'){
  $('#content').innerHTML='<article class="report"><div class="report-head"><img data-input alt="Your analysis photo"><small>DEMO REPORT</small><h2>'+selected.title+'</h2><p>This example shows the report format. It isn’t an analysis of your photo.</p></div>'+selected.report.map(([title,text],i)=>'<section class="report-card"><span class="num">0'+(i+1)+'</span><h3>'+title+'</h3><p>'+text+'</p></section>').join('')+'<p class="report-note">Explore what feels right for you. These are styling ideas, not rules.</p></article>';
  sourceImage();action('Save report',save);action('Try another',backToSelection,true);return;
 }
 const copy={loading:['Opening your photo…',''],submitting:['Starting your analysis…','Please wait a moment.'],generating:['A fresh perspective is on its way','We’re exploring your '+selected.title.toLowerCase()+'. You can leave and find your report in Me.'],failed:['Your next idea is worth another try','We couldn’t complete this analysis. Your photo and template are still here—ready when you are.'],unknown:['Waiting for confirmation','Check this request before starting another analysis.'],missing:['This report is unavailable','Choose your photo again to get started.']}[state];
 $('#content').innerHTML='<div class="state"><img data-input alt="Your analysis photo">'+(['generating','submitting','loading'].includes(state)?'<div class="track" role="progressbar" aria-label="Analysis in progress"></div>':'')+'<h2>'+copy[0]+'</h2><p>'+copy[1]+'</p></div>';sourceImage();
 if(['loading','submitting','generating'].includes(state)){const b=action(state==='generating'?'Analyzing…':'Please wait…',()=>{});b.disabled=true}
 else if(state==='failed')action('Try again',backToSelection);
 else if(state==='unknown')action('Check status',()=>{CameraPhotoCreation.tick();sync();if(state==='unknown')notify('Still waiting for confirmation. No new analysis was submitted.')});
 else action('Choose photo',upload);
}
function taskState(t){return {completed:'success',failed:'failed',timeout:'unknown',generating:'generating',queued:'generating'}[t.status]||'missing'}
function sync(){if(!task||task.previewOnly)return;const latest=CameraPhotoTasks.read().find(t=>t.id===task.id&&t.analysisFlow);if(!latest){state='missing';task=null;render();return}if(latest.status!==task.status){task=latest;state=taskState(task);render()}}
async function start(){
 if(sending)return;if(!photoURL||!photoId){upload();return}
 const pending=CameraPhotoTasks.visible().find(t=>['queued','generating','timeout'].includes(t.status));if(pending){notify('An unfinished request is waiting in Me. Check it before starting another.');return}
 sending=true;$('#footer button').disabled=true;
 const intent=crypto.randomUUID(),payload={photo:photoId,template:selected.id,outcome:$('#outcome').value,entry};
 try{sessionStorage.setItem('analysis-intent-'+intent,JSON.stringify(payload));location.href='形象分析报告_v0.1.html?'+new URLSearchParams({intent,entry,photo:photoId,template:selected.id})}catch{sending=false;renderSelection();notify('Couldn’t start. Your photo is still here. Please try again.')}
}
async function submit(intent){
 let data;try{data=JSON.parse(sessionStorage.getItem('analysis-intent-'+intent))}catch{}
 if(!data){state='missing';render();return}
 const pending=CameraPhotoTasks.visible().find(t=>['queued','generating','timeout'].includes(t.status));if(pending){state='failed';render();notify('An unfinished request is waiting in Me.');return}
 sessionStorage.removeItem('analysis-intent-'+intent); // Consume before creating to prevent duplicate submissions.
 state='submitting';render();let made=null;
 try{
  made=CameraPhotoTasks.create('analysis-'+selected.id);
  const recovered=await CameraEditorRecovery.save(made.id,[{src:photoURL,name:'Your analysis photo',zoom:1,x:0,y:0}],0);if(!recovered)throw Error('storage');
  task=CameraPhotoTasks.update(made.id,{photoFlow:true,analysisFlow:true,hubPhoto:photoId,analysisTemplate:selected.id,resultKind:'analysis-report',status:'generating',resultImage:'../assets/portraits-v3/'+selected.image,previewOutcome:data.outcome,previewFinishAt:Date.now()+7000,browseOrigin:{tab:entry,type:'photo'},sourceParams:{hubTool:'analysis',sourceTab:entry}});
  const u=new URL(location.href);u.searchParams.delete('intent');u.searchParams.set('task',task.id);history.replaceState(null,'',u);state='generating';render();
 }catch{if(made)CameraPhotoTasks.remove(made.id);task=null;state='failed';render();notify('Couldn’t start the analysis. Your photo and template are kept.')}
}
function save(){const content=['DEMO REPORT — '+selected.title,'This is example content, not an analysis of your photo.','',...selected.report.flatMap(([h,p])=>[h,p,''])].join('\n'),url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='demo-'+selected.id+'-report.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);notify('Report download started.')}
$('#back').onclick=()=>{if(mode==='select'){upload();return}if(task&&!task.previewOnly)location.href='首页功能探索_v0.1.html?tab=me';else backToSelection()};
$('[data-preview]')?.parentElement.querySelectorAll('[data-preview]').forEach(b=>b.onclick=()=>{const p=new URLSearchParams({entry,template:selected.id,previewState:b.dataset.preview});if(photoId)p.set('photo',photoId);location.href='形象分析报告_v0.1.html?'+p});
$('#confirm').onclick=()=>{if(task?.previewOnly){state='success';render();return}if(task&&['queued','generating','timeout'].includes(task.status))CameraPhotoTasks.update(task.id,{status:'completed',previewFinishAt:null})};
window.addEventListener('camera-task-change',sync);window.addEventListener('storage',sync);
(async()=>{
 render();
 try{if(photoId){const p=await ProductPhotos.get(photoId);if(p)photoURL=ProductPhotos.url(p.blob)}}catch{}
 if(mode==='select'){if(!photoURL){upload();return}renderSelection();return}
 if(['generating','failed','success'].includes(preview)){task={previewOnly:true};state=preview;render();return}
 const id=q.get('task');if(id){task=CameraPhotoTasks.read().find(t=>t.id===id&&t.analysisFlow);if(!task){state='missing';render();return}selected=templates.find(t=>t.id===task.analysisTemplate)||templates[0];photoId=task.hubPhoto;try{const snapshot=await CameraEditorRecovery.load(id);if(snapshot?.photos?.[0])photoURL=snapshot.photos[0].src}catch{}state=taskState(task);render();return}
 if(q.get('intent')&&photoURL){await submit(q.get('intent'));return}
 state='missing';render();
})();
})();
