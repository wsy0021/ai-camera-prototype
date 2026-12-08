/* Optional speaking portraits share the photo input; no extra selection requirement. */
(()=>{
 if(feature?.id!=='emotional-talk')return;
 const people=[['warm','亲切讲述','warm.jpg'],['studio','知性分享','studio-portrait.jpg'],['city','日常表达','city-portrait.jpg'],['soft','温柔陪伴','soft-portrait.jpg']];
 const source=p=>'../assets/portraits-v3/'+p[2];
 const previous=product;
 product=function(){const box=document.createElement('div');box.innerHTML=previous();const card=box.querySelector('[data-flow-kind=image]');if(!card)return box.innerHTML;
 card.dataset.flowTitle='选择人物或上传照片';const label=card.querySelector('.upload-heading label');label.innerHTML='<span class="selling-step" aria-hidden="true">1</span>准备口播人物';
 card.insertAdjacentHTML('beforeend','<div class="talk-person-picker"><div class="talk-person-heading"><strong>口播人物<span>选填</span></strong><small>也可直接上传自己的照片</small></div><div class="talk-person-rail" role="group" aria-label="可选口播人物">'+people.map(p=>`<button type="button" class="talk-person" data-talk-person="${p[0]}" aria-pressed="${draft.image===source(p)}" aria-label="选择${p[1]}人物"><span class="talk-person-image"><img src="${source(p)}" alt="${p[1]}人物示意"><i aria-hidden="true">✓</i></span><span>${p[1]}</span></button>`).join('')+'</div></div>');
 const examples=box.querySelector('.hot-examples');if(examples){examples.setAttribute('aria-label','热门口播模板');examples.querySelector('h3').textContent='热门口播模板';examples.classList.add('talk-global-templates');box.querySelector('.selling-card-layout').prepend(examples);}
 return box.innerHTML;};
 document.addEventListener('click',event=>{const button=event.target.closest('[data-talk-person]');if(!button||uploading||submitting)return;const person=people.find(p=>p[0]===button.dataset.talkPerson);if(!person)return;const previous=structuredClone(draft);draft.image=draft.image===source(person)?'':source(person);draft.talkPerson=draft.image?person[0]:null;draft.shots=[];if(!save()){draft=previous;drafts[draftSlot]=previous;return}const scroll=$('#screen').scrollTop;render();$('#screen').scrollTop=scroll;document.querySelector(`[data-talk-person="${person[0]}"]`)?.focus({preventScroll:true});});
 render();
})();
