/* 视频复刻本地交互演示；不分析视频或调用生成模型。 */
(()=>{
if(feature?.id!=='video-remake')return;
let videoURL='',videoBusy=false,uploadSerial=0,previewURL='',restoring=false;
const demoURL='../assets/commerce/product-demo.mp4';
const videoExamples=[['商品展示','skincare.jpg'],['香氛氛围','perfume.jpg'],['居家好物','chair.jpg'],['咖啡日常','coffee.jpg']];
let selectedExample=0,extraExpanded=false;
// Remove only unchanged legacy template copy; keep custom requirements intact.
const legacyTemplateDescriptions=['参考视频的镜头节奏，先展示商品全貌，再切换细节，保持商品外观一致。','参考视频的光影和运镜，呈现商品质感，以完整商品画面收尾。','参考视频的空间构图与镜头变化，突出商品外形、材质及居家场景。','参考视频的生活化镜头节奏，突出商品细节与日常使用场景。'];
const legacyIndex=videoExamples.findIndex(([title])=>draft.referenceVideo?.example&&draft.referenceVideo.name===title+'示例');
if(!draft.remakeCustomRequirements&&legacyIndex>=0&&draft.selling===legacyTemplateDescriptions[legacyIndex]){
 const old=structuredClone(draft);draft.selling='';draft.shots=[];draft.remakeCustomRequirements=true;
 if(!save()){draft=old;drafts[draftSlot]=old}
}

function useVideoExample(index){
 const sample=videoExamples[index];if(!sample)return;
 const old=structuredClone(draft);
 Object.assign(draft,{remakeCustomRequirements:true,referenceVideo:{example:true,name:sample[0]+'示例',duration:5,poster:'../assets/commerce/'+sample[1]},model:'Seedance 2.0',duration:5,resolution:'720P',ratio:'9:16',voice:'不配音',subtitle:false,shots:[]});
 if(!save()){draft=old;drafts[draftSlot]=old;return}
 promptSuggestion=null;clearedDescription=null;error='';disposeURL();render();toast(draft.image?'已套用模板配置，已上传的商品图已保留':'已套用模板配置，请上传自己的商品图');return true;
}
registerExampleDetail('remake', index=>{const s=videoExamples[index];return s?{title:s[0],cover:'../assets/commerce/'+s[1],description:'参考视频的镜头与节奏，换成你的商品',config:{model:'Seedance 2.0',duration:5,resolution:'720P',ratio:'9:16',voice:'不配音',subtitle:false}}:null},useVideoExample,()=>videoBusy||restoring);
function videoDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open('commerce-remake-media',1);r.onupgradeneeded=()=>r.result.createObjectStore('videos');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
async function videoStore(method,id,value){const db=await videoDB();try{return await new Promise((resolve,reject)=>{const tx=db.transaction('videos',method==='get'?'readonly':'readwrite'),store=tx.objectStore('videos'),r=method==='get'?store.get(id):store.put(value,id);let result;r.onsuccess=()=>result=r.result;tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}finally{db.close()}}
const baseProduct=product;
product=function(){
 const box=document.createElement('div');box.innerHTML=baseProduct();box.querySelector('.hot-examples')?.remove();
 const field=box.querySelector('.product-selling-field');if(field){field.querySelector('.description-label').textContent='补充要求（选填）';const detail=document.createElement('details');detail.className='remake-extra';detail.open=extraExpanded||Boolean(draft.selling);field.before(detail);detail.innerHTML='<summary>添加补充要求 <span aria-hidden="true">⌄</span></summary>';detail.append(field)}
 const ref=draft.referenceVideo;box.insertAdjacentHTML('afterbegin',`<section class="remake-examples hot-examples"><h3>热门示例</h3><div class="hot-examples-rail remake-examples-rail" tabindex="0" aria-label="左右滑动浏览热门视频">${videoExamples.map(([title,file],i)=>`<button type="button" class="hot-example remake-video-example" data-remake-action="example" data-remake-example="${i}" aria-label="选用${title}模板"><span class="remake-example-cover"><img src="../assets/commerce/${file}" alt="${title}示例封面"><i aria-hidden="true">▷</i></span><span>${title}</span></button>`).join('')}</div></section><section class="reference-field"><div class="reference-heading"><label>参考视频 <small>必填</small></label></div>${videoBusy||restoring?'<div class="reference-upload" role="status">正在读取参考视频…</div>':ref?`<div class="product-image-frame reference-selected"><button type="button" class="product-upload has-image" data-remake-action="upload" aria-label="替换参考视频"><span class="product-image-preview"><img src="${esc(ref.poster||'../assets/commerce/skincare.jpg')}" alt="已选参考视频封面"><span class="product-replace">点击替换</span></span></button><button type="button" class="reference-play" data-remake-action="preview" aria-label="播放参考视频">▷</button><button type="button" class="product-image-delete" data-remake-action="remove" aria-label="删除参考视频" title="删除参考视频"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/></svg></button></div>${ref.unavailable?'<p class="reference-error" role="alert">视频已无法读取，请重新上传</p>':''}`:'<button type="button" class="reference-upload" data-remake-action="upload"><span class="upload-plus">＋</span><strong>上传想复刻的视频</strong><small>参考它的镜头与节奏，换成你的商品</small><small>MP4 / MOV · 3–15 秒 · ≤ 50MB</small></button>'}<input type="file" id="reference-video-file" hidden accept="video/mp4,video/quicktime,.mp4,.mov"></section>`);
 box.querySelector('.upload-heading label').innerHTML='商品图片 <small class="remake-required">必填</small>';
 return box.innerHTML;
};
const baseUpdate=updateGenerateButton;
updateGenerateButton=function(){baseUpdate();const button=$('[data-action=submit]');if(button&&(videoBusy||restoring))button.disabled=true};
function disposeURL(){if(videoURL.startsWith('blob:'))URL.revokeObjectURL(videoURL);videoURL=''}
async function restoreVideo(){const ref=draft.referenceVideo;if(!ref||ref.example)return;if(videoURL)return;restoring=true;render();try{const file=await videoStore('get',ref.id);if(!file)throw Error('missing');videoURL=URL.createObjectURL(file);delete ref.unavailable}catch{ref.unavailable=true;save()}finally{restoring=false;render()}}
function readVideo(file){return new Promise((resolve,reject)=>{const url=URL.createObjectURL(file),v=document.createElement('video');v.muted=true;v.preload='auto';v.playsInline=true;let finished=false;const done=(err,result)=>{if(finished)return;finished=true;clearTimeout(timer);v.pause();v.removeAttribute('src');v.load();URL.revokeObjectURL(url);err?reject(err):resolve(result)};const timer=setTimeout(()=>done(Error('视频读取超时，请换一个视频')),12000);v.onerror=()=>done(Error('视频无法播放，请换一个 MP4 或 MOV 文件'));v.onloadedmetadata=()=>{if(!Number.isFinite(v.duration)||v.duration<3||v.duration>15){done(Error('请选择时长为 3–15 秒的视频'));return}v.currentTime=Math.min(.1,v.duration/2)};v.onseeked=()=>{try{const canvas=document.createElement('canvas'),scale=Math.min(1,480/Math.max(v.videoWidth,v.videoHeight));canvas.width=Math.max(1,Math.round(v.videoWidth*scale));canvas.height=Math.max(1,Math.round(v.videoHeight*scale));canvas.getContext('2d').drawImage(v,0,0,canvas.width,canvas.height);done(null,{duration:v.duration,poster:canvas.toDataURL('image/jpeg',.75)})}catch{done(Error('无法读取视频画面，请换一个视频'))}};v.src=url})}
async function uploadVideo(file){
 if(!(/\.(mp4|mov)$/i.test(file.name)&&['video/mp4','video/quicktime',''].includes(file.type))){toast('请选择 MP4 或 MOV 格式的视频');return}if(file.size>50*1024*1024){toast('请选择 50MB 以内的视频');return}
 const serial=++uploadSerial;videoBusy=true;uploading=true;render();
 try{const info=await readVideo(file);if(serial!==uploadSerial)return;const id='rv-'+crypto.randomUUID();await videoStore('put',id,file);const old=structuredClone(draft);draft.referenceVideo={id,name:file.name,...info};draft.shots=[];if(!save()){draft=old;drafts[draftSlot]=old;return}disposeURL();videoURL=URL.createObjectURL(file);toast(draft.image?'参考视频已添加，可以生成了':'参考视频已添加，再上传你的商品图即可生成')}
 catch(e){toast(e.message||'视频保存失败，请重试，原素材已保留')}
 finally{videoBusy=false;uploading=false;render()}
}
function closePreview(){document.querySelector('.remake-preview-layer')?.remove();for(const id of ['header','screen','footer'])$('#'+id).inert=false;previewURL='';$('[data-remake-action="preview"]')?.focus({preventScroll:true})}
function previewVideo(example=false){const source=example?demoURL:videoURL||(draft.referenceVideo?.example?demoURL:'');if(!source){toast('参考视频已无法读取，请重新上传');return}closePreview();previewURL=source;const layer=document.createElement('div');layer.className='remake-preview-layer';layer.innerHTML=`<section role="dialog" aria-modal="true" aria-label="${example?'示例视频':'参考视频'}"><header><strong>${example?'示例视频':'参考视频'}</strong><button data-remake-action="close-preview" aria-label="关闭预览">×</button></header><video controls playsinline preload="metadata" src="${esc(source)}"></video>${example?'<p>示例素材，用于体验视频复刻流程；各玩法暂共用演示视频</p><button class="primary" data-remake-action="use-example">用这个视频</button>':''}</section>`;document.querySelector('.phone').append(layer);for(const id of ['header','screen','footer'])$('#'+id).inert=true;layer.querySelector('button').focus();}
document.addEventListener('toggle',event=>{if(event.target.matches('.remake-extra'))extraExpanded=event.target.open},true);
document.addEventListener('change',event=>{if(event.target.id==='reference-video-file'&&event.target.files[0]){const file=event.target.files[0];event.target.value='';uploadVideo(file)}});
document.addEventListener('click',async event=>{const button=event.target.closest('[data-remake-action]');if(!button)return;const action=button.dataset.remakeAction;if(videoBusy||uploading||submitting){toast('请等待素材读取完成');return}switch(action){case 'upload':$('#reference-video-file').click();break;case 'remove':{const old=structuredClone(draft);delete draft.referenceVideo;draft.shots=[];if(!save()){draft=old;drafts[draftSlot]=old;return}disposeURL();render();break}case 'preview':previewVideo();break;case 'example':openExampleDetail('remake',Number(button.dataset.remakeExample)||0);break;case 'close-preview':closePreview();break;case 'use-example':{const v=document.querySelector('.remake-preview-layer video');if(!Number.isFinite(v.duration)){toast('视频还未加载完成，请稍后再试');return}const old=structuredClone(draft);draft.referenceVideo={example:true,name:videoExamples[selectedExample][0]+'示例',duration:v.duration,poster:'../assets/commerce/'+videoExamples[selectedExample][1]};draft.shots=[];if(!save()){draft=old;drafts[draftSlot]=old;return}closePreview();disposeURL();render();toast(draft.image?'已选用参考视频，商品图与设置已保留':'已选用参考视频，请上传自己的商品图');break}}});
document.addEventListener('keydown',event=>{const layer=document.querySelector('.remake-preview-layer');if(!layer)return;if(event.key==='Escape'){event.preventDefault();closePreview()}if(event.key==='Tab'){const controls=[...layer.querySelectorAll('button,video')],first=controls[0],last=controls.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}}});
window.addEventListener('pagehide',()=>{uploadSerial++;disposeURL()});
window.addEventListener('pageshow',event=>{if(event.persisted)restoreVideo()});
render();restoreVideo();
})();
