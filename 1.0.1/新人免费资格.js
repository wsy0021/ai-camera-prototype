/* Local review state only; free opportunity is intentionally local-only; payment balances use a server ledger. */
(() => {
  if(window.MusemeFreeTrial)return;
  const key='museme-free-trial-preview-v1', ids=['golden-hour','dark-studio','city-film'];
  const params=new URLSearchParams(location.search);
  let deferHome=decodeURIComponent(location.pathname).includes('1.0.1一级页面框架')&&(params.get('creationPurchase')==='1'||params.get('newcomerPreview')==='subscription'||params.get('intro')==='1'||(!params.has('tab')&&localStorage.getItem('museme-onboarding-101')!=='done'));
  const duration=3*24*60*60*1000;
  function fresh(){const startedAt=Date.now();return {status:'available',startedAt,expiresAt:startedAt+duration};}
  function read(){let state;try{state=JSON.parse(localStorage.getItem(key)||'null');}catch{}
    if(!state){if(deferHome)return {status:'unavailable'};if(!decodeURIComponent(location.pathname).includes('1.0.1一级页面框架'))return {status:'unavailable'};state=fresh();localStorage.setItem(key,JSON.stringify(state));}
    if(!state.expiresAt){state={...fresh(),...state};localStorage.setItem(key,JSON.stringify(state));}
    if(state.status==='available'&&Date.now()>=state.expiresAt){state={...state,status:'expired'};localStorage.setItem(key,JSON.stringify(state));}
    return state;
  }
  function save(value){localStorage.setItem(key,JSON.stringify(value));window.dispatchEvent(new Event('museme-free-change'));}
  function eligible(id){return ids.includes(id)&&read().status==='available';}
  function claim(id,taskId){if(!eligible(id))return false;save({...read(),status:'locked',taskId});return true;}
  function settle(taskId,status){const state=read();if(state.status!=='locked'||state.taskId!==taskId)return;
    if(status==='completed')save({...state,status:'used',taskId});else if(status==='failed')save({...state,status:Date.now()>=state.expiresAt?'expired':'available'});
  }
  window.MusemeFreeTrial={eligible,claim,settle,read,ids,beginHome(){deferHome=false;read();window.dispatchEvent(new Event('museme-free-change'));},reset(){save(fresh());}};
  let scheduled=false;
  function refresh(){scheduled=false;
    document.querySelectorAll('[data-template]').forEach(el=>{
      const free=eligible(el.dataset.template)&&!!el.querySelector('img'),old=el.querySelector('[data-free-label]');
      if(free&&!old){const badge=document.createElement('span');badge.dataset.freeLabel='';badge.textContent='FREE';badge.style.cssText='position:absolute;top:9px;right:9px;padding:4px 7px;border-radius:5px;background:#f4f1eb;color:#242125;font-size:10px;font-weight:650;line-height:1.2;z-index:3';el.style.position='relative';el.append(badge);}else if(!free&&old)old.remove();
    });
    if(window.CameraTemplateBrowse&&document.querySelector('.rail .style')){
      const styles=window.CameraTemplateBrowse.resolve(location.search);
      document.querySelectorAll('.rail .style').forEach((el,index)=>{
        const i=el.dataset.templateIndex===undefined?index:Number(el.dataset.templateIndex),id=styles[i]?.id,cost=el.querySelector('.template-credit-inline');
        if(!cost)return;if(!cost.dataset.original)cost.dataset.original=cost.innerHTML;
        const free=eligible(id),html=free?'<span>FREE</span>':cost.dataset.original;
        if(cost.innerHTML!==html)cost.innerHTML=html;
        cost.setAttribute('aria-label',free?'One free creation':'Credit cost to be configured');
      });
    }
    document.querySelectorAll('[data-newcomer-free]').forEach(el=>el.hidden=read().status!=='available');
  }
  function schedule(){if(!scheduled){scheduled=true;queueMicrotask(refresh);}}
  function init(){const style=document.createElement('style');style.textContent='[data-newcomer-free][hidden]{display:none!important}';document.head.append(style);refresh();new MutationObserver(schedule).observe(document.querySelector('main')||document.body,{childList:true,subtree:true});}
  setInterval(schedule,1000);document.addEventListener('visibilitychange',schedule);
  window.addEventListener('museme-free-change',schedule);window.addEventListener('storage',schedule);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
