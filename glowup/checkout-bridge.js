// Connect the local checkout preview to the existing prototype without reloading photo drafts.
let checkoutFrame=null;
const completedCheckoutOrders=new Set();
// Device override is for review only; desktop payment policy remains unconfirmed.
function subscriptionDevice(){
  const override=new URLSearchParams(location.search).get('device');
  if(override==='apple'||override==='android')return override;
  if(/Android/i.test(navigator.userAgent))return 'android';
  if(/iPhone|iPad|iPod/i.test(navigator.userAgent)||(/Macintosh/i.test(navigator.userAgent)&&navigator.maxTouchPoints>1))return 'apple';
  return 'other';
}
function subscriptionPaymentButtons(){
  if(subscriptionDevice()!=='apple')return '<div class="subscription-payments"><button class="wide" onclick="startCheckout(\'card\')">Subscribe</button></div>';
  return `<div class="subscription-payments apple-payments"><button class="wide subscription-apple-pay" aria-label="Pay with Apple Pay" onclick="startCheckout('apple')"><svg aria-hidden="true" viewBox="0 0 24 27"><path d="M17.2 4.2c1-1.2 1.5-2.6 1.4-4.2-1.5.1-3.2 1-4.2 2.2-.9 1-1.6 2.5-1.4 4 1.6.1 3.2-.8 4.2-2zM20.7 14.2c0-3 2.5-4.5 2.6-4.6-1.4-2-3.5-2.3-4.3-2.4-1.8-.2-3.5 1.1-4.4 1.1-.9 0-2.3-1.1-3.8-1-2 0-3.8 1.2-4.8 2.9-2 3.5-.5 8.7 1.5 11.5 1 1.4 2 2.9 3.5 2.8 1.4-.1 2-1 3.8-1s2.3 1 3.9 1c1.6 0 2.6-1.4 3.5-2.8 1.1-1.6 1.6-3.2 1.6-3.3-.1 0-3.1-1.2-3.1-4.2z" transform="translate(-3 1)"/></svg><span>Pay</span></button><button class="wide subscription-card-pay" onclick="startCheckout('card')" aria-label="Pay with card"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v3H2V6a1 1 0 0 1 1-1zm-1 7h20v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-6zm4 3v2h5v-2H6z"/></svg><span>Card</span></button></div>`;
}
function startCheckout(paymentMethod){
  const device=subscriptionDevice()==='android'?'android':'apple';
  const selected=paymentMethod==='apple'?'apple':'card';
  const params=new URLSearchParams({v:'paywall21',embed:'1',device,entry:selected});
  popup('<iframe id="checkout-frame" title="Glow Up checkout preview" src="checkout.html?'+params+'" style="width:100%;height:100%;border:0;background:white"></iframe>','checkout-preview-modal');
  checkoutFrame=document.getElementById('checkout-frame');
}
window.addEventListener('message',event=>{
  if(event.origin!==location.origin||!checkoutFrame||event.source!==checkoutFrame.contentWindow||event.data?.type!=='glowup-checkout-preview')return;
  if(event.data.action==='ready'){checkoutFrame.contentWindow.postMessage({type:'glowup-checkout-account',email:accountSignedIn?accountEmail:'',start:true},location.origin);return}
  if(event.data.action==='cancel'){checkoutFrame=null;closeModal();return}
  if(event.data.action==='success'&&typeof event.data.orderId==='string'&&!completedCheckoutOrders.has(event.data.orderId)){
    completedCheckoutOrders.add(event.data.orderId);checkoutFrame=null;window.resumeAfterPurchase=false;paid();
  }
});
const checkoutStyle=document.createElement('style');checkoutStyle.textContent='dialog.checkout-preview-modal{width:min(100vw,440px);max-width:100vw;height:92dvh;max-height:92dvh;padding:0;overflow:hidden;border-radius:16px;background:white}dialog.checkout-preview-modal>.modal-close{display:none}@media(max-width:600px){dialog.checkout-preview-modal{width:100vw;height:100dvh;max-height:100dvh;border-radius:0;margin:0}}';document.head.append(checkoutStyle);
if(new URLSearchParams(location.search).get('checkoutDemo')==='success'){
  let receipt;try{receipt=JSON.parse(sessionStorage.getItem('glowup-checkout-demo-handoff')||'null');sessionStorage.removeItem('glowup-checkout-demo-handoff')}catch{}
  if(receipt?.status==='success'&&Date.now()-receipt.createdAt<300000){completedCheckoutOrders.add(receipt.id);window.resumeAfterPurchase=false;paid()}
  const url=new URL(location);url.searchParams.delete('checkoutDemo');history.replaceState(null,'',url);
}

const subscriptionPaymentStyle=document.createElement('style');
subscriptionPaymentStyle.textContent=`.subscription-payments{display:grid;gap:10px}.immersive-purchase .subscription-payments .wide{margin:0;min-height:52px;animation:none}.immersive-purchase .subscription-apple-pay{display:flex;align-items:center;justify-content:center;gap:3px;background:#fff;color:#000;border:1px solid #fff;font:500 24px/1 system-ui}.subscription-card-pay svg{width:20px;height:20px;fill:currentColor}.subscription-apple-pay svg{width:22px;height:26px;fill:currentColor}.immersive-purchase .apple-payments .wide{width:100%;height:60px;min-height:60px;padding:0 20px;border-radius:30px;box-sizing:border-box}.immersive-purchase .subscription-card-pay{display:flex;align-items:center;justify-content:center;gap:8px;background:#ffffff08;color:#eee7f5;border:1px solid #ffffff60;font-size:15px}@media(max-height:720px){.apple-payments{gap:8px}.immersive-purchase .apple-payments .wide{height:56px;min-height:56px;border-radius:28px}.paywall-selected-a:has(.apple-payments) .offer-benefits{gap:7px}.paywall-selected-a:has(.apple-payments) .subscription-benefits h2{font-size:27px;margin-bottom:14px}}`;
document.head.append(subscriptionPaymentStyle);

// Direct review entry for the existing subscription page.
if(new URLSearchParams(location.search).get('paywall')==='1')showPlans(false);
