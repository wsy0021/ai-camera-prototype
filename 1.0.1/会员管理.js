'use strict';
(() => {
  const phone=document.querySelector('.phone');
  let plan='weekly';
  const active=()=>['active','cancelled'].includes(window.MusemeCommerce.state());
  const stateLabel=()=>window.MusemeCommerce.state()==='cancelled'?'Valid until the end of this paid week':'Renews at $19.99/week';
  const originalMe=me;
  me=function(){const html=originalMe();if(!active())return html;return html.replace(/<div class="me-pro-promotion">[\s\S]*?<\/button><\/div>/,`<div class="me-pro-promotion"><button class="credits-membership credits-member-card" data-commerce="pro" aria-label="View PRO membership"><span class="member-card-top"><img class="member-card-logo" src="assets/museme-launch-symbol.png" alt="" aria-hidden="true"><strong>museme <b>PRO</b></strong><span class="member-card-plan">Weekly</span></span>${window.MusemeCommerce.state()==='cancelled'?'<small class="member-card-cancelled">Auto-renewal off</small>':''}</button></div>`);};
  function preview(title,copy){document.querySelector('#handoff-title').textContent=title;document.querySelector('#handoff-copy').textContent=copy;document.querySelector('#handoff-route').textContent='B4 · 1.0.1 购买流程评审';document.querySelector('#handoff').showModal();}
  function open(){if(!active())return;window.MusemeCommerce.openCredits();}
  function upgrade(){return;}

  window.MusemeMembership={open,upgrade,plan:()=>plan,statusLabel:stateLabel,isOpen:()=>false};
  const review=document.createElement('section');review.className='commerce-preview';review.innerHTML='<h2>B4 会员状态与管理</h2><p>有效周会员进入统一代币购买页；不展示年订阅与升级入口。积分包沿用已确认正式SKU，仅评审、不扣款。</p><button data-member-preview="active" data-member-plan="weekly">查看周会员</button><button data-member-preview="cancelled">查看已取消续费</button><button data-member-preview="expired">查看会员已到期</button><button data-member-preview="guest">查看非会员</button>';
  review.addEventListener('click',e=>{const b=e.target.closest('[data-member-preview]');if(!b)return;if(b.dataset.memberPlan){plan=b.dataset.memberPlan;sessionStorage.setItem('museme-preview-plan',plan);}window.MusemeCommerce.setState(b.dataset.memberPreview);go('me');review.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));});document.querySelector('.review').prepend(review);
})();
