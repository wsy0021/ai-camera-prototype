/* Sing/dance starts with an album selection and a focused preview. */
(()=>{
 if(!['sing-dance','ai-portrait','id-photo'].includes(feature?.id))return;
 if(stage==='product'&&!draft.image){const entry=new URL('首页功能探索_v0.1.html',location.href);entry.searchParams.set('tab','templates');entry.searchParams.set('photoEntry',feature.id);if(params.get('danceTemplate'))entry.searchParams.set('photoMaterial',params.get('danceTemplate'));location.replace(entry.href);return;}
 const before=render;
 render=function(){
  before();
  const phone=document.querySelector('.phone');
  phone.classList.toggle('dance-preparation',stage==='product');
  if(stage!=='product')return;
  document.querySelector('.selling-process-guide')?.remove();
  const material=commerceItems.find(x=>x.id===params.get('danceTemplate'));
  const title=material?.title||draft.sampleTitle||draft.name||feature.title;
  draft.sampleTitle=title;
  if(!draft.selling.trim())draft.selling=feature.id==='sing-dance'?'保持人物外貌和服装一致，人物跟随节奏自然表演。':feature.id==='id-photo'?'保留人物五官特征，正面清晰人像，纯色背景，规范证件照构图。':'保留人物五官特征，采用所选素材的写真风格与光影。';
  document.title=title;
  $('#header').innerHTML=`<button class="back" data-action="back" aria-label="返回">‹</button><h1>${esc(title)}</h1><span></span>`;
  $('#screen').innerHTML=`<figure class="dance-photo-preview">${draft.image?`<img src="${esc(draft.image)}" alt="已选人物照片">`:'<p>请返回选择人物照片</p>'}</figure>${error?`<p class="error-text" role="alert">${esc(error)}</p>`:''}`;
  $('#footer').innerHTML='<button class="primary" data-action="submit">生成</button>';
  updateGenerateButton();
  if(!submitting)$('#footer button').textContent='生成';
 };
 render();
})();
