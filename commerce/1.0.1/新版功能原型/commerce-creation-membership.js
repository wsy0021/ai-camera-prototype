/* Shared prototype membership access and creation eligibility. */
window.CommerceCreationMembership=(()=>{
 const script=new URL(document.currentScript.src),base=new URL('.',script);
 function state(){try{const value=sessionStorage.getItem('commerce101-demo-member');return value==='active'?'active':['expired','returning'].includes(value)?'returning':'guest'}catch{return 'guest'}}
 function destination(kind){const current=new URL(location.href),s=state(),target=new URL('../版本1.0.1/订阅/'+(kind==='credits'?'member.html':'index.html'),base);target.searchParams.set('source','creation');target.searchParams.set('return',current.href);if(kind==='credits')target.searchParams.set('mode',s);else{target.searchParams.set('page','full');if(s==='active')target.searchParams.set('mode','active');if(s==='returning')target.searchParams.set('offer','regular')}if(current.searchParams.get('embed')==='1')target.searchParams.set('embed','1');return target.href}
 function navigate(url){try{if(parent!==window&&parent.document.querySelector('#product-workspace')?.contentWindow===window){parent.location.href=url;return}}catch{}location.href=url}
 function requireMember(){if(state()==='active')return true;navigate(destination('member'));return false}
 const crown='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 6 5 4 4-6 4 6 5-4-2 13H5L3 6Z"/><path d="M6 16h12"/></svg>',coin='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 8 4.6v9.2l-8 4.6-8-4.6V7.4z"/><path d="M8 15.5v-7l4 4 4-4v7"/></svg>';
 function mount(){const host=document.querySelector('body>header .header-actions');if(!host)return;const s=state();let extra=0;try{const value=Number(sessionStorage.getItem('commerce101-demo-credit-extra-'+(s==='active'?'active':'guest')));if(Number.isSafeInteger(value)&&value>=0)extra=value}catch{}const balance=(s==='active'?160:100)+extra;let nav=host.querySelector('.creation-membership');if(!nav){nav=document.createElement('nav');nav.className='creation-membership';nav.setAttribute('aria-label','会员与积分');host.prepend(nav)}const signature=s+':'+balance+':'+location.href;if(nav.dataset.signature===signature)return;nav.dataset.signature=signature;nav.innerHTML='<a class="creation-member-link" aria-label="'+(s==='active'?'帧妙Pro，查看会员订阅页':'开通会员')+'" href="'+destination('member')+'">'+crown+'<span>'+(s==='active'?'帧妙Pro':'开通会员')+'</span></a><a class="creation-credit-link" aria-label="当前'+balance+'积分，点击充值" href="'+destination('credits')+'">'+coin+'<span>'+new Intl.NumberFormat('zh-CN').format(balance)+'</span></a>'}
 function beforeGenerate(required=200){
  required=Number.isFinite(required)&&required>0?Math.ceil(required):200;
  if(!requireMember())return false;
  if(window.CommerceBinding?.beforeGenerate()===false)return false;
  let extra=0;try{extra=Number(sessionStorage.getItem('commerce101-demo-credit-extra-active'))||0}catch{}
  if(160+extra>=required)return true;
  if(document.querySelector('#creation-recharge'))return false;
  const trigger=document.activeElement,layer=document.createElement('dialog');layer.id='creation-recharge';layer.setAttribute('aria-label','积分不足充值');layer.style.cssText='padding:0;border:0;margin:auto;width:min(100vw,440px);height:100dvh;max-height:956px;max-width:100vw;background:transparent;overflow:hidden';
  const frame=document.createElement('iframe'),url=new URL('../版本1.0.1/订阅/recharge.html',base);url.searchParams.set('v','recharge145');url.searchParams.set('wallet','1');url.searchParams.set('required',String(required));url.searchParams.set('embed','1');url.searchParams.set('open','1');frame.src=url.href;frame.title='积分不足充值';frame.style.cssText='width:100%;height:100%;border:0';layer.append(frame);document.body.append(layer);
  const close=()=>{window.removeEventListener('message',receive);layer.close();layer.remove();trigger?.isConnected&&trigger.focus({preventScroll:true});mount();window.dispatchEvent(new Event('focus'))};
  const receive=e=>{if(e.origin===location.origin&&e.source===frame.contentWindow&&['commerce-recharge-close','commerce-recharge-done'].includes(e.data?.type)){const done=e.data.type==='commerce-recharge-done';close();if(done)window.dispatchEvent(new Event('commerce101:recharged'))}};
  window.addEventListener('message',receive);layer.addEventListener('cancel',e=>{e.preventDefault();close()});layer.showModal();return false;
 }
 window.addEventListener('focus',mount);window.addEventListener('pageshow',mount);return {state,requireMember,beforeGenerate,mount};
})();
