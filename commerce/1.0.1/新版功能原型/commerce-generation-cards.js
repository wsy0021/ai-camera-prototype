/* Shared preparation styling; feature-specific controls and events are retained. */
(()=>{
 function globalExamples(box){const layout=box.querySelector('.selling-card-layout');if(!layout)return;const examples=[...layout.querySelectorAll('.hot-examples')];examples.forEach(e=>{e.classList.add('generation-global-examples');e.querySelector('h3').textContent=feature?.id==='fashion-shoot'?'热门商拍模板':'热门示例';});examples.reverse().forEach(e=>layout.prepend(e));}
 const previous=product;
 product=function(){
  const box=document.createElement('div');box.innerHTML=previous();
  if(box.querySelector('.selling-card-layout')){
   const cards=box.querySelectorAll('.selling-card');['image','description','settings'].forEach((kind,i)=>{cards[i].dataset.flowKind=kind;cards[i].dataset.flowTitle=['上传商品图','描述视频画面','视频设置'][i]});globalExamples(box);return box.innerHTML;
  }
  const layout=document.createElement('div');layout.className='selling-card-layout generation-card-layout';
  const add=(title,kind,nodes)=>{const card=document.createElement('section');card.className='selling-card generation-section';card.dataset.flowTitle=title;card.dataset.flowKind=kind;nodes.filter(Boolean).forEach(n=>card.append(n));layout.append(card);return card};
  const title=(el,text)=>{if(el)el.textContent=text;return el};
  const recovery=box.querySelector('.recreation-notice');if(recovery)layout.append(recovery);
  const examples=[...box.querySelectorAll('.hot-examples')];
  if(feature?.id==='ai-makeover'){
   const photo=box.querySelector('.makeover-photo');const photoCard=add('上传人物照片','image',[photo,box.querySelector('#file')]);photoCard.insertAdjacentHTML('afterbegin','<h3 class="generation-section-heading">上传人物照片</h3>');
   add('选择分析模板','analysis',[box.querySelector('.makeover-section-title'),box.querySelector('.makeover-modes')]);
  }else{
   const reference=box.querySelector('.reference-field');if(reference){const referenceCard=add('选择参考视频','reference',[reference]);examples.splice(0).forEach(e=>referenceCard.append(e));}
   const frame=box.querySelector('.product-image-frame');const heading=box.querySelector('.upload-heading');if(frame){title(heading?.querySelector('label'),feature?.upload||'上传商品图');add(feature?.upload||'上传商品图','image',[heading,frame,box.querySelector('#file')]);}
   const models=box.querySelector('.fashion-models');if(models)add('选择商拍模特','model',[models]);
   const description=box.querySelector('.product-selling-field');const extra=box.querySelector('.remake-extra');
   if(description){let card;if(extra){card=add('补充要求（选填）','optional',[extra]);}else{card=add(feature?.description||'描述剧情画面','description',[description]);title(description.querySelector('.description-label'),feature?.description||'描述剧情画面');}examples.forEach(e=>card.append(e));}
   else if(examples.length)add('从示例找灵感','examples',examples);
   const settings=box.querySelector('.creation-settings');if(settings){const t=settings.querySelector('summary strong')?.textContent||'生成设置';const card=add(t,'settings',[settings]);card.classList.add('selling-settings-card');}
  }
  let step=0;layout.querySelectorAll('.generation-section').forEach(card=>{step++;const heading=card.querySelector('.upload-heading label,.generation-section-heading,.reference-heading label,.fashion-model-heading h3,.description-label,.makeover-section-title h3,.remake-extra>summary,.creation-settings>summary strong');if(heading)heading.insertAdjacentHTML('afterbegin',`<span class="selling-step" aria-hidden="true">${step}</span>`);});
  // Hidden inputs and inline errors outside groups must survive the presentation change.
  [...box.children].filter(e=>e.matches('input[type=file],.error-text')).forEach(e=>layout.append(e));
  const result=document.createElement('div');result.append(layout);globalExamples(result);return result.innerHTML;
 };
 render();
})();
