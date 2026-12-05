/* Hairstyle interaction prototype. Uses shared demo tasks, never a real AI edit. */
if(window.StylingFlowConfig[tool]){
const phone=$('.phone'),baseRender=render,baseGenerate=$('#generate').onclick;
let flow='pick',task=null,snapshot=null,checkTimer=null,minimized=false,inputError='',operation=0,submitting=false;
const layer=document.createElement('section');layer.className='hair-flow-layer';layer.hidden=true;$('.photo').append(layer);
const css=document.createElement('style');css.textContent=`.phone>.toast{z-index:10}.hair-success-footer{display:grid;grid-template-columns:1fr 1.1fr;gap:10px}.hair-success-footer #hint{grid-column:1/-1}.hair-success-footer #generate{font-size:14px}.hair-footer-secondary{border:1px solid #ffffff30;border-radius:28px;min-height:50px;font-size:13px;font-weight:600}.hair-flow-layer{position:absolute;inset:0;z-index:2;background:#161616e8;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;text-align:center;border-radius:17px;overflow:hidden}.hair-flow-layer h2{font-size:16px;line-height:1.35;margin:8px 0}.hair-flow-layer p{font-size:11px;color:#aaa5a1;line-height:1.5;margin:0 0 12px}.hair-flow-layer button{min-height:44px;font-size:12px;border-radius:22px;padding:8px 12px}.hair-flow-layer .generate{font-size:13px}.hair-flow-track{width:120px;height:3px;overflow:hidden;background:#ffffff18;margin:18px auto}.hair-flow-track:after{content:'';display:block;width:45%;height:100%;background:#f2b181;animation:hair-progress 1.7s ease-in-out infinite alternate}@keyframes hair-progress{to{transform:translateX(125%)}}@media(prefers-reduced-motion:reduce){.hair-flow-track:after{animation:none}}.hair-secondary{border:1px solid #ffffff25;width:100%}.hair-error{color:#efaaa4!important}.photo.has-error{border:1px solid #efaaa4}.hair-flow-layer.success{padding:0;background:#171717}.hair-result-button{position:absolute;inset:0;width:100%;height:100%;padding:0!important;border-radius:0!important}.hair-result-button img{width:100%;height:100%;object-fit:contain}.hair-result-caption{position:absolute;top:8px;left:8px;right:8px;pointer-events:none;font-size:10px;color:white;text-shadow:0 1px 4px #000;background:#1119;padding:5px;border-radius:8px}.hair-result-actions{position:absolute;bottom:8px;left:8px;right:8px;display:flex;gap:6px}.hair-result-actions button{flex:1;background:#151515e8;border:1px solid #ffffff30}.hair-full-preview{position:absolute;inset:0;z-index:8;background:#111;display:flex;flex-direction:column;padding:16px}.hair-full-preview img{width:100%;flex:1;min-height:0;object-fit:contain}.hair-full-preview button{min-height:44px;align-self:flex-end}`;document.head.append(css);
const review=document.createElement('div');review.innerHTML='<h2>专项生成流程演示</h2><label>照片检查<select id="hair-check"><option value="pass">通过</option><option value="fail">照片不合格</option><option value="error">检查服务异常</option></select></label><br><label>生成结果<select id="hair-outcome"><option value="success">成功</option><option value="failed">明确失败</option><option value="unknown">结果未知</option></select></label><p>以上为演示开关。发型使用插画样片，其余专项使用通用占位样片，不代表真实处理上传照片。真实AI、身份保持与保存权限尚未接入。</p>';document.querySelector('aside').append(review);const finish=document.createElement('button');finish.textContent='模拟服务确认成功';review.append(finish);finish.onclick=()=>{if(task&&['generating','timeout','queued'].includes(task.status))CameraPhotoTasks.update(task.id,{status:'completed',previewFinishAt:null});};
let previewTimer=null;
const statePicker=document.createElement('div');
statePicker.innerHTML='<p>直接查看页面状态（不新增Me任务）</p><div style="display:grid;gap:8px"><button data-state="generating">生成中</button><button data-state="failed">生成失败</button><button data-state="success">生成成功</button><button data-state="pick">返回编辑</button></div>';
review.prepend(statePicker);
function showState(state){
 operation++;clearTimeout(checkTimer);clearTimeout(previewTimer);submitting=false;minimized=false;inputError='';
 if(state==='pick'){edit();return}
 const styleId=c.items[selected][1];
 snapshot={photoId:photo?.id,src:photoURL||portraits+'warm-portrait.jpg',styleId,outcome:'success'};
 photo={id:snapshot.photoId};photoURL=snapshot.src;
 task={id:'state-preview',previewOnly:true,styleId,resultImage:CameraPhotoTasks.styles[styleId].image,status:{generating:'generating',failed:'failed',success:'completed'}[state]};
 flow=state;
 const u=new URL(location.href);u.searchParams.delete('task');u.searchParams.set('previewState',state);history.replaceState(null,'',u);
 paint();
}
statePicker.onclick=e=>{const b=e.target.closest('[data-state]');if(b)showState(b.dataset.state)};
finish.onclick=()=>{if(task?.previewOnly){showState('success');return}if(task&&['generating','timeout','queued'].includes(task.status))CameraPhotoTasks.update(task.id,{status:'completed',previewFinishAt:null})};
function setURL(){const u=new URL(location.href);u.searchParams.delete('previewState');if(task)u.searchParams.set('task',task.id);else u.searchParams.delete('task');history.replaceState(null,'',u)}
function current(){return task&&!task.previewOnly&&CameraPhotoTasks.read().find(t=>t.id===task.id)}
function unresolved(){return CameraPhotoTasks.visible().find(t=>['queued','generating','timeout'].includes(t.status))}
function sync(){const t=current();if(!t)return;if(t.status===task.status)return;task=t;flow={completed:'success',failed:'failed',timeout:'unknown',queued:'generating',generating:'generating'}[t.status];minimized=false;if(flow==='success')CameraTaskNotices.markViewed(t.id);paint()}
function paint(){
 document.querySelector('#hair-try-another')?.remove();$('.foot').classList.remove('hair-success-footer');baseRender();phone.dataset.state=flow;
 const busy=['checking','submitting','generating','unknown'].includes(flow);
 $('.top').inert=false;$('.preview').inert=false;$('.foot').inert=false;$('.options').inert=false;$('#tabs').inert=busy;$('#presets').inert=busy;
 $('#library').disabled=busy;$('#upload').disabled=busy;$('#remove').hidden=flow!=='pick'||!photo;
 const action=$('#generate');
 action.disabled=['checking','submitting','generating'].includes(flow)||loading;
 action.textContent=({checking:'Checking photo…',submitting:'Submitting…',generating:'Generating…',failed:'Try again',success:'Try another style',unknown:'Check status',missing:'Start again'})[flow]||(loading?'Loading photo…':photo?'Generate':'Upload photo');
 if(tool==='repair'&&flow==='ready')action.textContent='Restore photo';
 if(tool==='repair'&&flow==='generating')action.textContent='Restoring…';
 action.setAttribute('aria-busy',String(['checking','submitting','generating'].includes(flow)||loading));
 if(flow==='success'){
 action.textContent='Save photo';$('.foot').classList.add('hair-success-footer');
 const another=document.createElement('button');another.id='hair-try-another';another.className='hair-footer-secondary';another.textContent=tool==='repair'?'Try another photo':'Try another style';another.dataset.hair='edit';$('.foot').append(another);
 }
 $('.photo').classList.toggle('has-error',!!inputError);
 if(inputError){$('#hint').textContent=inputError;$('#hint').hidden=false;$('#hint').classList.add('hair-error')}else $('#hint').classList.remove('hair-error');
 layer.hidden=flow==='pick'||flow==='ready';layer.className='hair-flow-layer'+(flow==='success'?' success':'');
 if(flow==='pick'||flow==='ready')return;
 if(['checking','submitting','generating'].includes(flow)){
 layer.innerHTML='<div role="status" aria-live="polite"><div class="hair-flow-track" role="progressbar" aria-label="In progress"></div><h2>'+({checking:'Checking photo…',submitting:'Submitting…',generating:'Creating your look…'})[flow]+'</h2><p>'+(flow==='generating'?'You can leave and find your result in Me.':'Please wait a moment.')+'</p></div>';
 if(tool==='repair'&&flow==='generating')layer.innerHTML='<div class="repair-example" role="status" aria-live="polite"><div class="repair-comparison"><figure><img src="../assets/restoration-demo/before.jpg" alt="Restoration example with fading and scratches"><figcaption>Before</figcaption></figure><figure><img src="../assets/restoration-demo/after.jpg" alt="Clearer black-and-white restoration example"><figcaption>After</figcaption></figure></div><p class="example-label">Restoration example · Not your photo</p><div class="hair-flow-track" role="progressbar" aria-label="Restoring photo"></div><h2>Bringing your memories back</h2><p>Your photo is being restored.<br>You can find your result in Me when it’s ready.</p></div>';
 }else if(flow==='success'){
 layer.innerHTML='<button class="hair-result-button" data-hair="preview" aria-label="Preview result"><img src="'+task.resultImage+'" alt="Illustrative demo sample"></button>'+(tool==='repair'?'':'<span class="hair-result-caption">Ready · Demo sample</span>');
 }else if(flow==='failed'){
 layer.innerHTML='<div role="status"><h2>Your new look is worth another try</h2><p>We couldn’t create it this time.<br>Your photo and style are still here—ready when you are.</p></div>';
 if(tool==='repair')layer.innerHTML='<div role="status"><h2>Your memories deserve another try</h2><p>We couldn’t restore it this time.<br>Your photo is still here. Let’s try again when you’re ready.</p></div>';
 }else if(flow==='unknown'){
 layer.innerHTML='<h2>Waiting for confirmation</h2><p>Check this request before trying again.</p>';
 }else{
 layer.innerHTML='<h2>Request unavailable</h2><button data-hair="edit">Start again</button>';
 }
}
// Completed states yield to a deliberate photo or style change; in-flight snapshots stay locked.
phone.addEventListener('click',e=>{
 if(['success','failed'].includes(flow)&&e.target.closest('#tabs,#presets,#library,#remove')&&!e.target.closest('[data-tool=hairstyle]'))edit();
},true);
render=function(){if(flow==='pick')inputError='';paint()};
function goTools(){location.href='首页功能探索_v0.1.html?tab='+origin}
async function begin(retry=false){if(submitting||flow==='checking'||flow==='submitting')return;const other=unresolved();if(other){notify('A request is still in progress. Open Me to check it.');return}if(!photo||!photoURL)return;submitting=true;const token=++operation;const old=retry?task:null;
if(!retry)snapshot={photoId:photo.id,src:photoURL,styleId:c.items[selected][1],outcome:$('#hair-outcome').value};
if(tool==='repair'&&!retry)snapshot.styleId='repair-old';
flow='checking';minimized=false;paint();checkTimer=setTimeout(async()=>{if(token!==operation)return;const check=$('#hair-check').value;if(check!=='pass'){flow='failed';inputError=check==='fail'?'Photo check failed. Choose a clearer photo.':'Couldn’t check your photo. Please try again.';submitting=false;paint();return}
flow='submitting';paint();let made=null;try{made=CameraPhotoTasks.create(snapshot.styleId,old?.id);const recovery=await CameraEditorRecovery.save(made.id,[{src:snapshot.src,name:'Your photo',zoom:1,x:0,y:0}],0);if(!recovery)throw Error('storage');const browse=new URL('首页功能探索_v0.1.html',location.href);browse.searchParams.set('tab',origin);task=CameraPhotoTasks.update(made.id,{status:'generating',photoFlow:true,toolStudio:true,inputCount:1,resultImage:CameraPhotoTasks.styles[snapshot.styleId].image,inputRecovery:true,sourceParams:{hubTool:tool,sourceTab:origin},backgroundReturn:browse.href,browseOrigin:{tab:origin,type:'photo'},previewOutcome:snapshot.outcome,previewFinishAt:Date.now()+6500,hubPhoto:snapshot.photoId});flow='generating';setURL();paint();}catch{if(made)CameraPhotoTasks.remove(made.id);flow='failed';notify('Couldn’t submit. Your photo and style are kept. Please try again.');paint()}finally{submitting=false}},1200);}
$('#generate').onclick=()=>{if($('#generate').disabled)return;if(flow==='success'){save();return}if(flow==='missing'){edit();return}if(flow==='unknown'){CameraPhotoCreation.tick();sync();if(flow==='unknown')notify('Still waiting for confirmation. No new request was submitted.');return}if(flow==='failed'){edit();return}if(!photo){$('#file').click();return}begin()};
function retry(){if(task?.previewOnly){showState('generating');previewTimer=setTimeout(()=>showState($('#hair-outcome').value==='failed'?'failed':'success'),6500);return}if(!snapshot){notify('Choose your photo again to retry.');edit();return}snapshot.outcome=$('#hair-outcome').value;begin(true)}
async function save(){if(flow!=='success')return;const buttons=[...layer.querySelectorAll('[data-hair=save]'),$('#generate')];buttons.forEach(b=>b.disabled=true);try{const r=await fetch(task.resultImage);if(!r.ok)throw Error();const blob=await r.blob(),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=task.styleId+'-demo.'+(blob.type.includes('svg')?'svg':'jpg');a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);notify('Download started.')}catch{notify('Couldn’t save this photo. Try saving again.')}finally{buttons.forEach(b=>b.disabled=false)}}
async function edit(){
 if(tool==='repair'&&(flow==='success'||flow==='missing')){location.href='制作页面_并排配对_v0.1.html?flow=product&style=hair-bob&studioPick=repair&sourceTab='+origin;return}
 clearTimeout(previewTimer);operation++;clearTimeout(checkTimer);
 try{let id=snapshot?.photoId||photo?.id;const src=snapshot?.src||photoURL;if(!id&&src){const r=await fetch(src);if(!r.ok)throw Error();id=await ProductPhotos.add(await r.blob(),'Your photo')}
 const params=new URLSearchParams({tool,entry:origin,preset:snapshot?.styleId||c.items[selected][1]});if(id){params.set('photo',id);sessionStorage.setItem('tool-studio-photo',id)}
 location.href=(tool==='repair'?'造型室生成页_v0.1.html?ready=1&':'功能工作室_v0.1.html?')+params;
 }catch{notify('Couldn’t restore your photo. Try again.')}
}
phone.addEventListener('click',async e=>{const b=e.target.closest('[data-hair]');if(!b||b.disabled)return;const a=b.dataset.hair;if(a==='explore')goTools();if(a==='minimize'){minimized=true;paint()}if(a==='reopen'){minimized=false;paint()}if(a==='save')save();if(a==='edit')edit();if(a==='retry')retry();if(a==='query'){CameraPhotoCreation.tick();sync();if(flow==='unknown')notify('Still waiting for confirmation. No new request was submitted.')}if(a==='preview'){const p=document.createElement('div');p.className='hair-full-preview';p.innerHTML='<button aria-label="Close preview">×</button><img src="'+task.resultImage+'" alt="Illustrative demo sample">';phone.append(p);p.querySelector('button').onclick=()=>{p.remove();layer.focus()};p.querySelector('button').focus();p.onkeydown=e=>{if(e.key==='Escape')p.querySelector('button').click()}}});
window.addEventListener('camera-task-change',sync);window.addEventListener('storage',e=>{if(e.key==='camera-photo-tasks-preview-v1')sync()});
(async()=>{await generationReady;const preview=q.get('previewState');if(['generating','failed','success'].includes(preview)){showState(preview);return}const id=q.get('task');if(!id){
 if(tool==='repair'&&q.get('ready')==='1'&&photo&&photoURL){flow='ready';paint();return}
 const intent=q.get('intent');
 if(intent&&photo&&photoURL&&!sessionStorage.getItem('styling-intent-'+intent)){
 const pending=unresolved();if(pending){location.replace(CameraPhotoCreation.url(pending));return}
 sessionStorage.setItem('styling-intent-'+intent,'started');begin();return
 }
 flow='missing';paint();return
 }task=CameraPhotoTasks.read().find(t=>t.id===id&&t.toolStudio&&t.sourceParams?.hubTool===tool);if(!task){flow='missing';paint();return}const recovered=await CameraEditorRecovery.load(id),p=recovered?.photos?.[0];if(p){photo={id:task.hubPhoto};photoURL=p.src;snapshot={photoId:photo.id,src:p.src,styleId:task.styleId,outcome:'success'};selected=Math.max(0,c.items.findIndex(i=>i[1]===task.styleId))}flow={completed:'success',failed:'failed',timeout:'unknown',generating:'generating',queued:'generating'}[task.status];paint()})();
}
