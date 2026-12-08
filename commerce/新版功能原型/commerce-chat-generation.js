/* Conversation presentation over the shared local task records. No AI requests. */
window.CommerceChatGeneration=(()=>{
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function list(chat){return CommerceTasks.settle().tasks.filter(t=>t.sourceChat===chat.id||(chat.handoff?.slot&&t.draftSlot===chat.handoff.slot))}
 function create(chat,config,outcome){
  const tasks=CommerceTasks.settle().tasks,existing=tasks.find(t=>t.sourceChat===chat.id&&['running','unknown'].includes(t.state));if(existing)return existing;
  const photo=['portrait','photoedit'].includes(chat.mode),title={general:({store:'探店视频',talk:'数字人口播'}[chat.creationKind]||'自由创作'),selling:'视频卖货',drama:'剧情带货',portrait:'AI写真',photoedit:'照片编辑'}[chat.mode];
  const t={id:'ct-'+crypto.randomUUID(),sourceChat:chat.id,draftSlot:'chat-'+chat.id,template:chat.mode==='drama'?'c-coffee':'c-skin',templateTitle:title,functionId:chat.mode==='general'&&chat.creationKind==='store'?'store-video':chat.mode==='general'&&chat.creationKind==='talk'?'emotional-talk':photo?(chat.mode==='portrait'?'ai-portrait':'photo-edit'):null,functionTitle:photo||['store','talk'].includes(chat.creationKind)?title:null,name:chat.name||title,image:chat.image,selling:chat.messages.slice(chat.generationContextStart||0).filter(m=>m.role==='user').map(m=>m.text).join('；'),shots:[],...structuredClone(config),model:photo?'图片模型（演示）':config.model,mediaType:photo?'photo':'video',drama:chat.mode==='drama',started:Date.now(),outcome:['success','failed','input'].includes(outcome)?outcome:'success',state:'running',messageIndex:chat.messages.length-1};
  tasks.push(t);localStorage.setItem('commerce-tasks-v1',JSON.stringify(tasks));return t;
 }
 function source(t){return t.mediaType==='photo'?(t.resultImage||t.demoSource||t.image):(t.resultVideo||t.videoUrl||t.demoSource||'../assets/commerce/product-demo.mp4')}
 function html(t){
  const media=t.mediaType==='photo'?'图片':'视频',meta=t.mediaType==='photo'?`${t.resolution} · ${t.ratio}`:`${t.duration}秒 · ${t.resolution} · ${t.ratio}`;
  let body='';
  if(['running','unknown'].includes(t.state))body=`<div class="chat-task-wait" role="status"><img src="${esc(t.image)}" alt="本次参考图片"><div><strong><span class="preparing-indicator" aria-hidden="true"></span>${media}生成中…</strong><p>${esc(meta)}</p><small>可以离开，稍后回来查看</small></div></div>`;
  else if(t.state==='failed')body=`<div class="chat-task-failed" role="status"><strong>${media}生成失败</strong><p>${t.failureKind==='input'?'试试换张图片，或调整描述后重新生成。':'这次未能生成，请稍后重试。'}</p></div><div class="chat-task-actions"><button data-task-action="adjust" data-task-id="${esc(t.id)}">调整后重试</button></div>`;
  else{const src=esc(source(t));body=`<div class="chat-result-media">${t.mediaType==='photo'?`<button data-task-action="zoom" data-task-id="${esc(t.id)}" aria-label="查看完整图片"><img src="${src}" alt="图片结果"></button>`:`<video controls playsinline preload="metadata" poster="${esc(t.resultPoster||t.image)}" src="${src}" aria-label="生成的视频"></video>`}${t.demoResult?'<span class="chat-demo-label">示例素材</span>':''}</div><strong class="chat-result-title">${media}已生成</strong><div class="chat-task-actions"><button data-task-action="download" data-task-id="${esc(t.id)}">保存${media}</button><button data-task-action="new-task" data-task-id="${esc(t.id)}">开始新任务</button></div>`}
  return `<div class="assistant chat-generation" data-chat-task="${esc(t.id)}" data-state="${esc(t.state)}"><div class="assistant-name">✦ 创作助手</div><section class="chat-task-card">${body}</section>${t.state==='done'?'<p class="chat-next-task-guide">本次创作已完成。想做新作品？请重新上传照片，并描述新的创作想法。</p>':''}</div>`;
 }
 async function download(t){const response=await fetch(source(t));if(!response.ok)throw Error('下载失败');const blob=await response.blob(),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=(t.demoResult?'示例素材':'生成结果')+(t.mediaType==='photo'?'.jpg':'.mp4');a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 return {list,create,html,source,download};
})();
