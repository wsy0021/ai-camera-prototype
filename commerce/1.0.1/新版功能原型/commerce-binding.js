/* 原型会话状态：不发送短信、不接真实账号，不在浏览时自动展示。 */
window.CommerceBinding=(()=>{
 const script=new URL(document.currentScript.src),root=new URL('../',script),key='commerce101-demo-binding';
 const read=k=>{try{return sessionStorage.getItem(k)}catch{return null}};
 const write=(k,v)=>{try{sessionStorage.setItem(k,v);return true}catch{return false}};
 function isBound(){return read(key)==='bound'&&read('commerce101-data-commerce-login-demo')==='signed'}
 function purchased(bound=false){const linked=isBound()||(bound&&read('commerce101-data-commerce-login-demo')==='signed');write('commerce101-demo-member','active');write(key,linked?'bound':'pending')}
 function complete(){return write('commerce101-data-commerce-login-demo','signed')&&write(key,'bound')&&write('commerce101-demo-member','active')}
 function needsBinding(){return read('commerce101-demo-member')==='active'&&!isBound()}
 function returnURL(source='new',raw=''){
  const fallback=new URL('新版功能原型/首页功能探索_v0.1.html',root);fallback.searchParams.set('tab',source==='me'?'me':'discover');
  if(!raw)return fallback.href;
  try{const u=new URL(raw,location.href),directory=new URL('新版功能原型/',root);const allowed=['首页功能探索_v0.1.html','带货模板与制作_v0.1.html','带货创作助手_v0.1.html','创作助手_灵感卡片版.html'];if(u.origin===location.origin&&allowed.some(name=>u.pathname===new URL(name,directory).pathname))return u.href}catch{}
  return fallback.href;
 }
 function claimPrompt(id){if(!id)return true;let shown=[];try{shown=JSON.parse(read('commerce101-demo-bind-prompts')||'[]');if(!Array.isArray(shown))shown=[]}catch{}if(shown.includes(id))return false;write('commerce101-demo-bind-prompts',JSON.stringify([...shown.slice(-29),id]));return true}
 function beforeGenerate(options={}){
  if(!needsBinding())return true;
  if(document.querySelector('#commerce101-binding-dialog'))return false;
  if(!document.querySelector('#commerce101-binding-styles')){const css=document.createElement('link');css.id='commerce101-binding-styles';css.rel='stylesheet';css.href=new URL('commerce-binding.css?v=101-bind-close-51',script).href;document.head.append(css)}
  const trigger=document.activeElement,dialog=document.createElement('dialog');dialog.id='commerce101-binding-dialog';dialog.className='commerce101-binding-dialog';dialog.setAttribute('aria-labelledby','commerce101-binding-title');dialog.setAttribute('aria-describedby','commerce101-binding-copy');
  dialog.innerHTML='<button type="button" class="cb-close" aria-label="关闭绑定弹窗"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg></button><div class="cb-emblem" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="m6 10 5 5 5-8 5 8 5-5-3 14H9L6 10Z"/><path d="M10 27h12" fill="none" stroke="currentColor" stroke-width="2"/></svg></div><h2 id="commerce101-binding-title">绑定手机号，继续创作</h2><p id="commerce101-binding-copy">会员已开通，绑定后就能开始生成</p><form novalidate><label class="cb-field"><span>+86</span><input type="tel" name="phone" inputmode="numeric" autocomplete="tel-national" maxlength="11" aria-label="手机号" placeholder="请输入手机号"></label><div class="cb-field"><input name="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-label="验证码" placeholder="请输入验证码"><button type="button" class="cb-send">获取验证码</button></div><p class="cb-error" role="status" aria-live="polite"></p><button type="submit" class="cb-primary">绑定并返回创作</button><label class="cb-agreement"><input type="checkbox" name="agree"><span>我已阅读并同意 <button type="button" class="cb-policy">《用户协议》与《隐私政策》</button></span></label></form>';
  const q=s=>dialog.querySelector(s),phone=q('[name=phone]'),otp=q('[name=otp]'),error=q('.cb-error'),send=q('.cb-send');let sent=false,seconds=0,timer;
  const close=()=>{clearInterval(timer);dialog.close();dialog.remove();if(trigger?.isConnected)trigger.focus({preventScroll:true})};
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()});q('.cb-close').onclick=close;
  phone.oninput=()=>{phone.value=phone.value.replace(/\D/g,'');sent=false;clearInterval(timer);send.disabled=false;send.textContent='获取验证码';otp.value=''};
  otp.oninput=()=>otp.value=otp.value.replace(/\D/g,'');
  send.onclick=()=>{if(!/^1[3-9]\d{9}$/.test(phone.value)){error.textContent='请输入正确的11位手机号';phone.focus();return}sent=true;seconds=60;send.disabled=true;send.textContent=seconds+'秒后重试';error.textContent='演示验证码：123456（未发送短信）';timer=setInterval(()=>{seconds--;send.textContent=seconds?seconds+'秒后重试':'重新获取';if(!seconds){clearInterval(timer);send.disabled=false}},1000)};
  q('.cb-policy').onclick=()=>{error.textContent='正式协议待补充；查看说明不会自动勾选同意。'};
  q('form').onsubmit=e=>{e.preventDefault();if(!/^1[3-9]\d{9}$/.test(phone.value)){error.textContent='请输入正确的11位手机号';return}if(!sent){error.textContent='请先获取验证码';return}if(otp.value!=='123456'){error.textContent='验证码不正确，请重新输入';return}if(!q('[name=agree]').checked){error.textContent='请先同意用户协议与隐私政策';return}if(!complete()){error.textContent='绑定状态未能保存，请重试';return}close();options.onBound?.();window.dispatchEvent(new CustomEvent('commerce101:bound'))};
  (document.querySelector('.phone')||document.body).append(dialog);dialog.showModal();q('.cb-close').focus({preventScroll:true});return false;
 }
 const preview=new URLSearchParams(location.search).get('bindingPreview');
 if(preview==='gate')document.addEventListener('DOMContentLoaded',()=>{write(key,'pending');purchased();const clean=new URL(location.href);clean.searchParams.delete('bindingPreview');history.replaceState(history.state,'',clean);beforeGenerate()},{once:true});
 return {purchased,complete,needsBinding,returnURL,claimPrompt,beforeGenerate,isBound};
})();
