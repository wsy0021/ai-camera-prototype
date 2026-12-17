/* Subscription capability tour: one selection owns image, tab and position. */
(()=>{
const features=[['视频带货','commerce/perfume.jpg'],['剧情带货','portraits-v3/city-portrait.jpg'],['爆款视频复刻','commerce/cosmetics.jpg'],['数字人口播','portraits-v3/studio-portrait.jpg'],['服装商拍','portraits-v3/selfie.jpg'],['探店视频','commerce/cafe-interior.jpg'],['电商详情页','commerce/skincare.jpg'],['创意海报','commerce/cosmetics.jpg'],['AI形象改造','portraits-v3/studio-portrait.jpg'],['AI写真','portraits-v3/selfie.jpg'],['唱歌跳舞','portraits-v3/city-portrait.jpg'],['文生视频','commerce/coffee.jpg'],['图生视频','commerce/perfume.jpg'],['小说推文','portraits-v3/city-portrait.jpg'],['AI漫剧','portraits-v3/studio-portrait.jpg']];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.feature-hero').forEach((hero,number)=>{
 const tabs=hero.querySelector('.function-tabs'),image=hero.querySelector(':scope>img'),label=hero.querySelector('.feature-name'),original=[...tabs.querySelectorAll('svg')].map(x=>x.outerHTML);let active=0,paused=false,visible=false,holdUntil=0,timer,loaded=0;
 image.id='feature-art-'+number;image.setAttribute('role','tabpanel');
 tabs.innerHTML=features.map(([name],index)=>`<button type="button" role="tab" id="feature-tab-${number}-${index}" aria-controls="${image.id}" data-feature="${index}" aria-selected="${index===0}" tabindex="${index===0?0:-1}" class="${index===0?'selected':''}">${original[index%original.length]}<span>${name}</span></button>`).join('');
 const buttons=[...tabs.querySelectorAll('button')],toggle=document.createElement('button');toggle.type='button';toggle.className='feature-playback';hero.append(toggle);
 function syncToggle(){const stopped=paused||reduced.matches;toggle.textContent=stopped?'播放轮播':'暂停轮播';toggle.setAttribute('aria-label',toggle.textContent);toggle.setAttribute('aria-pressed',String(stopped));toggle.disabled=reduced.matches}
 function choose(index,{manual=false,keyboard=false}={}){active=(index+features.length)%features.length;const [name,file]=features[active];label.textContent=name;image.alt=name+'素材构图示意，非实际生成结果';image.setAttribute('aria-labelledby',buttons[active].id);buttons.forEach((b,i)=>{b.classList.toggle('selected',i===active);b.setAttribute('aria-selected',String(i===active));b.tabIndex=i===active?0:-1});const ticket=++loaded,preload=new Image();preload.onload=()=>{if(ticket===loaded)image.src=preload.src};preload.src='../../assets/'+file;const button=buttons[active],target=button.offsetLeft-(tabs.clientWidth-button.offsetWidth)/2;tabs.scrollTo({left:Math.max(0,target),behavior:keyboard||reduced.matches?'instant':'smooth'});if(manual)holdUntil=Date.now()+8000;if(keyboard)button.focus({preventScroll:true})}
 buttons.forEach((button,i)=>{button.onclick=()=>choose(i,{manual:true});button.onkeydown=e=>{let next;if(e.key==='ArrowRight')next=active+1;if(e.key==='ArrowLeft')next=active-1;if(e.key==='Home')next=0;if(e.key==='End')next=features.length-1;if(next!==undefined){e.preventDefault();choose(next,{manual:true,keyboard:true})}}});
 toggle.onclick=()=>{paused=!paused;syncToggle()};tabs.addEventListener('pointerdown',()=>holdUntil=Date.now()+8000,{passive:true});tabs.addEventListener('wheel',()=>holdUntil=Date.now()+8000,{passive:true});
 let hovering=false;hero.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hovering=true});hero.addEventListener('pointerleave',()=>hovering=false);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting},{threshold:.5}).observe(hero);
 function start(){clearInterval(timer);syncToggle();if(reduced.matches)return;timer=setInterval(()=>{if(!paused&&visible&&!hovering&&!document.hidden&&!hero.contains(document.activeElement)&&Date.now()>holdUntil)choose(active+1)},3500)}
 reduced.addEventListener('change',start);choose(0);start();
});
})();
