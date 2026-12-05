/* Non-modal, two-position preset panel for the standalone HTML prototype. */
(()=>{
const panel=document.querySelector('.options'),phone=document.querySelector('.phone'),footer=document.querySelector('.foot');
if(!panel||!phone)return;
phone.classList.add('has-preset-panel');
const handle=document.createElement('button');handle.className='preset-panel-handle';handle.type='button';handle.setAttribute('aria-label','Expand styles');handle.setAttribute('aria-expanded','false');handle.setAttribute('aria-controls','presets');handle.innerHTML='<span></span>';panel.prepend(handle);
const css=document.createElement('style');css.textContent=`
.has-preset-panel .preview{position:absolute;left:0;right:0;top:106px;bottom:calc(var(--panel-foot,91px) + 218px);height:auto;padding:8px 20px 16px}
.has-preset-panel .photo{width:auto;max-width:100%;height:100%;aspect-ratio:3/4}
.has-preset-panel .options{position:absolute;left:0;right:0;bottom:var(--panel-foot,91px);height:var(--panel-max,480px);padding:0 20px 12px;background:#1a1a1c;border:1px solid #ffffff12;border-bottom:0;border-radius:24px 24px 0 0;z-index:3;overflow:hidden;will-change:transform;transition:transform .35s cubic-bezier(.32,.72,0,1)}
.has-preset-panel .options[data-dragging]{transition:none;user-select:none}
.preset-panel-handle{display:flex;align-items:center;justify-content:center;min-height:44px;width:calc(100% + 40px);margin:0 -20px;padding:0;touch-action:none;cursor:ns-resize}
.preset-panel-handle span{width:34px;height:4px;border-radius:4px;background:#777}
.has-preset-panel .options .tabs{padding:0 0 10px;margin:0;flex:none}
.has-preset-panel .options .presets{display:flex;gap:10px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;touch-action:pan-x;overscroll-behavior-x:contain;padding:0 0 4px}
.has-preset-panel .options .preset{flex:0 0 88px}
.has-preset-panel .options:not([data-expanded]) .preset span{min-height:15px}
.has-preset-panel .options .preset .art{height:88px}
.has-preset-panel .options[data-expanded] .presets{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));overflow-x:hidden;overflow-y:auto;max-height:calc(100% - 102px);touch-action:pan-y;overscroll-behavior-y:contain}
.has-preset-panel .foot{position:relative;z-index:4;margin-top:auto}
@media(max-height:720px){.has-preset-panel .preview{top:86px}}
@media(prefers-reduced-motion:reduce){.has-preset-panel .options{transition-duration:.08s}}
`;document.head.append(css);
let expanded=false,max=480,travel=262,y=262,drag=null,suppressClick=false;
function position(value){y=value;panel.style.transform='translateY('+value+'px)'}
function snap(open){expanded=open;panel.toggleAttribute('data-expanded',open);handle.setAttribute('aria-expanded',String(open));handle.setAttribute('aria-label',open?'Collapse styles':'Expand styles');position(open?0:travel)}
function measure(){const foot=footer.getBoundingClientRect().height;max=Math.max(218,Math.min(500,phone.clientHeight-foot-126));travel=max-218;phone.style.setProperty('--panel-foot',foot+'px');phone.style.setProperty('--panel-max',max+'px');if(!drag)position(expanded?0:travel)}
panel.style.transition='none';new ResizeObserver(measure).observe(phone);new ResizeObserver(measure).observe(footer);measure();snap(false);requestAnimationFrame(()=>requestAnimationFrame(()=>panel.style.transition=''));
handle.addEventListener('pointerdown',e=>{if(e.button!==0)return;const actual=new DOMMatrixReadOnly(getComputedStyle(panel).transform).m42;panel.setAttribute('data-dragging','');position(actual);drag={id:e.pointerId,start:e.clientY,initial:actual,last:e.clientY,time:performance.now(),velocity:0,moved:false};handle.setPointerCapture(e.pointerId)});
handle.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const now=performance.now(),delta=e.clientY-drag.start;drag.velocity=(e.clientY-drag.last)/Math.max(1,now-drag.time);drag.last=e.clientY;drag.time=now;drag.moved ||= Math.abs(delta)>4;let next=drag.initial+delta;if(next<0)next*=.15;if(next>travel)next=travel+(next-travel)*.15;position(next)});
function release(e,cancel=false){if(!drag||drag.id!==e.pointerId)return;const d=drag;drag=null;panel.removeAttribute('data-dragging');suppressClick=d.moved;const velocity=performance.now()-d.time<100?d.velocity:0;snap(cancel?expanded:d.moved?(Math.abs(velocity)>.45?velocity<0:y<travel/2):expanded);}
handle.addEventListener('pointerup',e=>release(e));handle.addEventListener('pointercancel',e=>release(e,true));
handle.addEventListener('click',()=>{if(suppressClick){suppressClick=false;return}snap(!expanded)});
handle.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','Home','End'].includes(e.key)){e.preventDefault();snap(e.key==='ArrowUp'||e.key==='Home')}});
})();
