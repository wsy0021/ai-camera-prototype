/* Shared membership and recharge access on discovery and selling. */
(()=>{
 const baseHeader=header,baseRender=render;
 const crown='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 6 5 4 4-6 4 6 5-4-2 13H5L3 6Z"/><path d="M6 16h12"/></svg>';
 const coin='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2.8 8 4.6v9.2l-8 4.6-8-4.6V7.4z"/><path d="M8 15.5v-7l4 4 4-4v7"/></svg>';
 function accessMarkup(){
  let state='guest';try{const stored=sessionStorage.getItem('commerce101-demo-member');if(['active','returning','expired'].includes(stored))state=stored==='expired'?'returning':stored}catch{}
  let extra=0;try{const stored=Number(sessionStorage.getItem('commerce101-demo-credit-extra-'+state));if(Number.isSafeInteger(stored)&&stored>=0)extra=stored}catch{}
  const balance=(state==='active'?160:100)+extra,creditCount=new Intl.NumberFormat('zh-CN').format(balance);
  const active=state==='active',current=new URL(location.href);current.searchParams.set('tab',tab);
  const recharge=new URL('../版本1.0.1/订阅/member.html',location.href);recharge.searchParams.set('mode',state);recharge.searchParams.set('source',tab);recharge.searchParams.set('return',current.href);
  const member=new URL('../版本1.0.1/订阅/index.html',location.href);
  member.searchParams.set('page','full');member.searchParams.set('source',tab);member.searchParams.set('return',current.href);if(active)member.searchParams.set('mode','active');if(state==='returning')member.searchParams.set('offer','regular');
  if(current.searchParams.get('embed')==='1'){recharge.searchParams.set('embed','1');member.searchParams.set('embed','1')}
  return `<nav class="cm-membership-access${tab==='templates'?' cm-selling-access':''}${active?' cm-active-wallet':''}" aria-label="会员与充值"><a class="cm-access-member" href="${member.href.replace(/&/g,'&amp;')}" aria-label="${active?'帧妙Pro，查看会员订阅页':'开通会员'}">${crown}<span>${active?'帧妙Pro':'开通会员'}</span></a><a class="cm-access-recharge" href="${recharge.href.replace(/&/g,'&amp;')}" aria-label="当前${creditCount}积分，点击充值">${coin}<span class="cm-credit-count">${creditCount}</span></a></nav>`;
 }
 header=function(){if(tab==='templates')return '';if(tab==='discover')return '<h1 class="cm-access-title">发现</h1>'+accessMarkup();return baseHeader.apply(this,arguments)};
 function mountSellingAccess(){if(tab!=='templates')return;const banner=document.querySelector('.commerce-selling-hero .product-campaigns');if(!banner)return;const markup=accessMarkup(),test=document.createElement('div');test.innerHTML=markup;const previous=banner.querySelector('.cm-selling-access');if(previous&&previous.querySelector('.cm-access-member').href===test.querySelector('.cm-access-member').href&&previous.querySelector('.cm-access-recharge').textContent===test.querySelector('.cm-access-recharge').textContent)return;previous?.remove();banner.insertAdjacentHTML('beforeend',markup)}
 render=function(){const result=baseRender.apply(this,arguments);mountSellingAccess();return result};
 window.addEventListener('focus',()=>{if(tab==='discover'){const markup=header(),test=document.createElement('div');test.innerHTML=markup;const previous=document.querySelector('.cm-membership-access');if(!previous||previous.querySelector('.cm-access-member').href!==test.querySelector('.cm-access-member').href||previous.querySelector('.cm-access-recharge').textContent!==test.querySelector('.cm-access-recharge').textContent)document.getElementById('top').innerHTML=markup}else mountSellingAccess()});
 if(['discover','templates'].includes(tab))document.getElementById('top').innerHTML=header();mountSellingAccess();
 // Report after the destination has loaded, rather than from the page being unloaded.
 if(parent!==window&&new URLSearchParams(location.search).get('channel')==='paid')requestAnimationFrame(()=>{let active=false;try{active=sessionStorage.getItem('commerce101-demo-member')==='active'}catch{}const id=tab==='templates'?'membership-selling-entry':tab==='me'?(active?'membership-my-active':'membership-my-guest'):'membership-discover-entry';parent.postMessage({type:'review-state',id,url:location.href},location.origin)});
})();
