/* Paid-channel prototype only; never creates a real order or charge. */
(()=>{const params=new URLSearchParams(location.search),$=s=>document.querySelector(s);if(params.get('embed')==='1')document.body.classList.add('embedded');
const origin=new URL('../../新版功能原型/首页功能探索_v0.1.html?tab=discover',location.href);origin.searchParams.set('v','101-paid-flow-70');if(params.get('embed')==='1')origin.searchParams.set('embed','1');
function home(){let next=new URL(origin.href);try{const target=new URL(params.get('return'));if(target.origin===location.origin&&target.pathname===origin.pathname&&['discover','templates','me'].includes(target.searchParams.get('tab')))next=target}catch{}next.searchParams.set('channel','paid');return next.href}
if(params.get('memberPreview')==='guest'){try{sessionStorage.setItem('commerce101-demo-member','guest')}catch{}const clean=new URL(location.href);clean.searchParams.delete('memberPreview');history.replaceState(history.state,'',clean)}
let member='guest';
function memberGuard(){
 try{member=sessionStorage.getItem('commerce101-demo-member')||'guest'}catch{}
 if(member!=='active')return false;
 const active=new URL('index.html',location.href);active.searchParams.set('page','full');active.searchParams.set('mode','active');active.searchParams.set('channel','paid');active.searchParams.set('source',params.get('source')||'new');active.searchParams.set('return',home());for(const key of ['embed','bound'])if(params.has(key))active.searchParams.set(key,params.get(key));location.replace(active.href);return true;
}
if(memberGuard())return;
if(parent!==window)parent.postMessage({type:'review-state',id:'subscription-paid-channel',url:location.href},location.origin);
function regular(){if(params.get('offer')==='regular'||['returning','expired'].includes(member))return true;try{const deadline=Number(sessionStorage.getItem('commerce101-offer-demo-deadline-v1'));return deadline>0&&Date.now()>=deadline}catch{return false}}
function showQuote(){const value=regular();$('#price-note').textContent=value?'周会员 ¥68/周自动续费，可随时取消续订。':'周会员首周 ¥9.9，之后 ¥68/周自动续费，可随时取消续订。';return value}
function notice(title,copy){$('#notice-title').textContent=title;$('#notice-copy').textContent=copy;$('#notice').showModal()}
$('#notice-close').onclick=()=>$('#notice').close();document.querySelectorAll('[data-policy]').forEach(b=>b.onclick=()=>notice(b.dataset.policy,'正式协议正文待接入，当前仅展示协议入口，不发起真实订单或扣款。'));
$('#restore').onclick=()=>notice('恢复购买','正式版本将核验购买凭证并恢复已有会员。当前尚未接入购买服务，不会要求你重新付款。');
$('#close').onclick=()=>location.href=home();let entering=false;
$('#continue').onclick=()=>{if(entering||memberGuard())return;const isRegular=showQuote();if(!$('#agree').checked){$('#feedback').textContent='请先阅读并同意会员服务和自动续费协议';$('#feedback').hidden=false;$('#agree').focus();return}entering=true;$('#continue').disabled=true;const next=new URL('payment.html',location.href);next.searchParams.set('state','paying');next.searchParams.set('source',params.get('source')||'new');next.searchParams.set('channel','paid');next.searchParams.set('paywall','paid');next.searchParams.set('return',home());if(params.get('embed')==='1')next.searchParams.set('embed','1');if(params.get('bound')==='1')next.searchParams.set('bound','1');if(isRegular)next.searchParams.set('offer','regular');location.href=next.href};
$('#agree').onchange=()=>{$('#feedback').hidden=true};window.addEventListener('pageshow',()=>{entering=false;$('#continue').disabled=false;if(!memberGuard())showQuote()});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!memberGuard())showQuote()});showQuote();})();
