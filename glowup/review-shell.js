// Keep review navigation outside the product, including modal and onboarding layers.
(()=>{
 const query=new URLSearchParams(location.search);
 if(window===window.top&&query.get('review')!=='0'){
  location.replace('review.html'+location.search);return;
 }
 if(window===window.top)return;
 const scene=query.get('reviewScene');if(['processing','done','failed','failed-detail'].includes(scene))reviewCreation(scene==='failed-detail'?'failed':scene,scene==='failed-detail');
 const style=document.createElement('style');style.textContent='body>details{display:none!important}';document.head.append(style);
 window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==parent||event.data?.type!=='glowup-review-control')return;
  const {action,value}=event.data;
  if(action==='outcome'&&['ok','network','failed'].includes(value))document.getElementById('outcome').value=value;
  if(action==='membership'&&[0,100].includes(value)){state.member=true;state.credits=value;update();}
 });
})();
