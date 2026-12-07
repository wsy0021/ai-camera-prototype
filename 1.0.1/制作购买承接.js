'use strict';
(() => {
  const params=new URLSearchParams(location.search);
  if(params.get('creationPurchase')!=='1'||window.parent===window){
    const review=document.createElement('section');review.className='commerce-preview';review.innerHTML='<h2>B5 积分不足制作路径</h2><p>已准备演示照片，进入后点击生成；右侧可切换身份、余额和模拟购买成功。数值仅供演示。</p><button data-b5-state="guest">体验非会员积分不足</button><button data-b5-state="active">体验会员积分不足</button>';
    review.addEventListener('click',e=>{const b=e.target.closest('[data-b5-state]');if(!b)return;sessionStorage.setItem('museme-preview-member',b.dataset.b5State);const dest=new URL('照片准备页_v0.3.html',location.href);dest.searchParams.set('style','golden-hour');dest.searchParams.set('requirementsDemo','credits');dest.searchParams.set('previewMember',b.dataset.b5State);location.href=dest.href;});document.querySelector('.review').prepend(review);
    const state=sessionStorage.getItem('museme-preview-member');if(['guest','active','cancelled','expired'].includes(state))window.MusemeCommerce.setState(state);
    return;
  }
  const cost=Number(params.get('cost')),balance=Number(params.get('balance'));
  if(!Number.isFinite(cost)||!Number.isFinite(balance))return;
  const css=document.createElement('style');css.textContent='body{margin:0}.workspace{padding:0!important;gap:0!important}body main{padding:0!important}.review{display:none!important}.phone{width:100%!important;max-width:100%!important;height:100dvh!important;min-height:0!important;border:0!important;border-radius:0!important;margin:0!important}.creation-shortfall{display:flex;align-items:center;gap:7px;font-size:12px;line-height:1.5;color:#d7c7e9;margin:0 24px 12px;text-align:left}.creation-shortfall svg{width:15px;height:15px;flex:none;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round}.creation-pack-link{display:block;width:100%;font-size:12px;color:#ddd0ed;min-height:34px}.credits-shortfall{display:none}';document.head.append(css);
  const layout=document.createElement('style');layout.textContent=`
  .creation-credit-purchase .credits-scroll{padding:6px 24px 24px}
  .creation-credit-purchase .creation-shortfall{display:grid;grid-template-columns:18px 1fr;column-gap:8px;row-gap:5px;margin:2px 0 16px;padding:14px 0 17px;border-bottom:1px solid #ffffff12;color:#eee9f4}
  .creation-credit-purchase .creation-shortfall svg{width:16px;height:16px;margin-top:2px;color:#c9aae8}
  .creation-credit-purchase .creation-shortfall>span{font-size:16px;line-height:1.3;font-weight:600;letter-spacing:-.2px}
  .creation-credit-purchase .creation-shortfall>small{grid-column:2;font-size:12px;line-height:1.4;color:#a9a4b0;font-weight:400}
  .creation-credit-purchase .credits-membership:not(.credits-pro-offer){min-height:0;background:none;border-radius:0;margin:0 0 26px;padding:0;gap:9px;align-items:center}
  .creation-credit-purchase .credits-membership:not(.credits-pro-offer) .member-symbol{font-size:17px;color:#aaa0b7}
  .creation-credit-purchase .credits-membership:not(.credits-pro-offer) strong{font-size:12px;font-weight:400;color:#b6afbf;display:inline}
  .creation-credit-purchase .credits-membership:not(.credits-pro-offer)>span:last-child{display:flex;align-items:center;justify-content:space-between;gap:12px;flex:1}.creation-credit-purchase .credits-membership:not(.credits-pro-offer) small{font-size:12px;margin:0;color:#b6afbf}
  .creation-credit-purchase .credits-packs h3{font-size:15px;margin:0 0 12px;font-weight:600}
  .creation-credit-purchase .credits-pack{margin:10px 0;min-height:72px;border-color:#ffffff20;border-radius:13px}
  .creation-credit-purchase .credits-pack[aria-pressed=true]{border-color:#c9aae8;background:#c9aae80c}
  .creation-credit-purchase .credits-footer{border-top:0;padding-top:16px}
  .creation-credit-purchase .credits-feedback:empty{display:none}
  `;document.head.append(layout);
  window.MusemeCommerce.setState(params.get('member')==='active'?'active':'guest');
  let switching=false;
  const text=`This creation needs ${cost} credits · ${Math.max(0,cost-balance)} more needed`;
  function notice(target){if(target.querySelector('.creation-shortfall'))return;const p=document.createElement('p');p.className='creation-shortfall';p.setAttribute('role','status');p.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.3"/><path d="M10 5.8v4.8M10 13.7v.1"/></svg>';const copy=document.createElement('span');copy.textContent=text;p.append(copy);target.prepend(p)}
  function packs(){window.MusemeCommerce.openCredits();const panel=document.querySelector('.credits-panel');panel.classList.add('creation-credit-purchase');notice(document.querySelector('.credits-scroll'));const info=panel.querySelector('.creation-shortfall');info.querySelector('span').textContent=`${Math.max(0,cost-balance)} more credits needed`;const detail=document.createElement('small');detail.textContent=`This creation requires ${cost} credits`;info.append(detail);const refresh=panel.querySelector('.credits-membership:not(.credits-pro-offer)');if(refresh){refresh.querySelector('strong').textContent='Next credit refresh';refresh.querySelector('small').textContent='In 2 days';}const badge=document.querySelector('.credits-header-balance');badge.setAttribute('aria-label',`${balance} credits available`);badge.querySelector('span').textContent=balance;}
  if(params.get('member')==='active')packs();else{window.MusemeSubscription.open();notice(document.querySelector('.subscription-content'));}
  // Review confirmation only; production must wait for verified channel/server receipt.
  const reply=type=>window.parent.postMessage({type},location.origin);
  document.addEventListener('museme-subscription-success',()=>reply('museme-creation-paid'));
  window.addEventListener('message',e=>{
    if(e.origin!==location.origin||e.source!==window.parent||e.data?.type!=='museme-preview-payment-confirm')return;
    if(!document.querySelector('.subscription-screen').hidden){document.querySelector('#subscription-preview-success').click();return;}
    const panel=document.querySelector('.credits-panel');
    if(panel.hidden)return;
    if(!panel.querySelector('[data-pack][aria-pressed="true"]')){reply('museme-creation-payment-note');return;}
    reply('museme-creation-paid');
  });
  const observer=new MutationObserver(()=>{const sub=document.querySelector('.subscription-screen'),credits=document.querySelector('.credits-panel');if(sub.hidden&&credits.hidden&&!switching){window.parent.postMessage({type:'museme-creation-return'},location.origin);return;}if(!sub.hidden)notice(document.querySelector('.subscription-content'));});observer.observe(document.querySelector('.subscription-screen'),{attributes:true,attributeFilter:['hidden']});observer.observe(document.querySelector('.credits-panel'),{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('creation-pack-link')){switching=true;return;}if((b.matches('[data-sub-action="close"]')||b.matches('.credits-back'))&&!switching)window.parent.postMessage({type:'museme-creation-return'},location.origin);},true);
})();


