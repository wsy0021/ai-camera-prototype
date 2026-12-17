/* Shared visual language for the Me card and the guest recharge invitation. */
(() => {
const style=document.createElement('style');
style.dataset.commerceMemberPanel='58';
style.textContent=`
.fm-pro-card{position:relative;isolation:isolate;flex-shrink:0;margin:0 0 18px;padding:21px 19px 17px;border:1px solid #ebd499;border-radius:20px;background:linear-gradient(115deg,#fffaf0 5%,#fff1cc 70%,#f7df9d);color:#64471f;overflow:hidden;box-sizing:border-box}
.fm-pro-card::before{content:"";position:absolute;z-index:-1;right:0;top:0;width:150px;height:120px;background:radial-gradient(circle at 100% 0,transparent 71px,#ead09260 72px,transparent 73px,transparent 93px,#fff9e5 94px,transparent 95px);pointer-events:none}
.fm-pro-card .fm-pro-heading{position:relative;padding-right:64px;min-height:65px}
.fm-pro-card h2{display:flex;align-items:center;gap:8px;margin:0;color:#60421d;font-size:23px;line-height:29px;letter-spacing:-.5px;font-weight:750;white-space:nowrap}
.fm-pro-card .fm-pro-status{padding:2px 6px;border:1px solid #bc8b3d55;border-radius:5px;font-size:10px;line-height:16px;letter-spacing:0;font-weight:500;color:#8b652b;background:#fff8e0}
.fm-pro-card .fm-pro-value{margin:7px 0 0;color:#8a6a39;font-size:13px;line-height:20px;white-space:nowrap}
.fm-pro-card .fm-pro-emblem{position:absolute;right:1px;top:0;display:grid;place-items:center;width:49px;height:55px;color:#b38332;transform:rotate(9deg);background:linear-gradient(145deg,#fff9e3,#ecc875);clip-path:polygon(50% 0,97% 14%,89% 72%,50% 100%,11% 72%,3% 14%);filter:drop-shadow(0 3px 2px #97691e18)}
.fm-pro-card .fm-pro-emblem svg{width:31px;height:31px;fill:currentColor;stroke:#fff6d1;stroke-width:1.1;stroke-linejoin:round}
.fm-pro-card .fm-pro-perks{display:flex;justify-content:space-between;list-style:none;margin:13px 0 18px;padding:0;gap:5px}
.fm-pro-card .fm-pro-perks li{display:flex;align-items:center;gap:4px;font-size:11px;line-height:18px;white-space:nowrap;color:#876735}
.fm-pro-card .fm-pro-perks li+li::before{content:"｜";font-weight:400;opacity:.4;margin-right:1px}.fm-pro-card .fm-pro-perks svg{flex:none;width:13px;height:13px;fill:none;stroke:#a17b32;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.fm-pro-card .fm-pro-action{display:flex;align-items:center;justify-content:center;gap:7px;box-sizing:border-box;width:100%;min-height:45px;padding:10px 16px;border:1px solid #f0c449;border-radius:12px;background:linear-gradient(105deg,#ffdb59,#ffce34);box-shadow:inset 0 1px 0 #fff3bc;color:#553b16;text-decoration:none;font-size:14px;font-weight:650;line-height:22px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.fm-pro-card .fm-pro-action svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.fm-pro-card .fm-pro-action:focus-visible{outline:2px solid #94651c;outline-offset:3px}
.fm-pro-card .fm-pro-note{margin:-5px 0 12px;text-align:center;font-size:12px;line-height:18px;color:#8a6a39}
.fm-pro-card .fm-pro-credits{position:absolute;right:0;top:-7px;min-height:44px;max-width:100px;display:flex;align-items:center;justify-content:flex-end;gap:5px;color:#64471f;text-decoration:none;font-size:16px;font-weight:650;font-variant-numeric:tabular-nums;box-sizing:border-box}.fm-pro-card .fm-pro-credits img{width:20px;height:20px;flex:none}.fm-pro-card .fm-pro-credits b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fm-pro-card .fm-pro-credits:focus-visible{outline:2px solid #94651c;outline-offset:2px;border-radius:4px}.fm-pro-card.is-active .fm-pro-heading{padding-right:100px;min-height:65px;margin-bottom:14px}
@media(max-width:380px){.fm-pro-card{padding:19px 16px 15px}.fm-pro-card .fm-pro-perks{gap:3px}.fm-pro-card .fm-pro-perks li{font-size:10px;gap:3px}.fm-pro-card .fm-pro-value{font-size:12px}}
`;
document.head.appendChild(style);
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.CommerceMemberPanel={render({active=false,href='',buttonId='',className='',note='',credits=0,buttonText=''}){
const check='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8 3 3 7-7"/></svg>';
const arrow='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 4 4 4-4 4"/></svg>';
const actionAttributes=buttonId?'type="button" id="'+escape(buttonId)+'"':'href="'+escape(href)+'"';
const tag=buttonId?'button':'a';
return '<section class="fm-pro-card '+escape(className)+(active?' is-active':'')+'" aria-label="'+(active?'帧妙Pro会员面板':'帧妙Pro会员开通引导')+'"><div class="fm-pro-heading"><h2>帧妙Pro'+(active?'<span class="fm-pro-status">周会员</span>':'')+'</h2><p class="fm-pro-value">'+(active?'帧妙陪你，让作品更出彩':'解锁全部 AI 创作功能')+'</p>'+(active?'<a class="fm-pro-credits" href="'+escape(href)+'" aria-label="当前积分'+escape(credits)+'，进入充值中心"><img src="../assets/brand/fm-credit.svg" alt=""><b>'+escape(credits)+'</b></a>':'<span class="fm-pro-emblem" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="m4 9 7 5 5-8 5 8 7-5-3 15H7L4 9Z"/><path d="M10 20h12"/></svg></span>')+'</div>'+(active?'':'<ul class="fm-pro-perks" aria-label="会员权益">'+['15项AI全功能','专业级大模型','AI帮写免费享'].map((text,index)=>'<li>'+(index?check:'')+text+'</li>').join('')+'</ul>')+(note?'<p class="fm-pro-note">'+escape(note)+'</p>':'')+'<'+tag+' class="fm-pro-action cm-member-action" '+actionAttributes+'>'+escape(buttonText||(active?'去充值':'开通会员'))+arrow+'</'+tag+'></section>';
}};
})();
