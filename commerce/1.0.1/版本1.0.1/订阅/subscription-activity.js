/* 会员开通动态：仅轮播原型示例，不查询或模拟真实订单。 */
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),states=[];
 const examples=[{name:'林***',time:'1分钟前'},{name:'陈***',time:'刚刚'},{name:'周***',time:'2分钟前'},{name:'李***',time:'刚刚'}];
 const INTERVAL=3500,DURATION=250;
 function row(entry,hidden=false){
  const item=document.createElement('div');item.className='activity-item';if(hidden)item.setAttribute('aria-hidden','true');
  const copy=document.createElement('p'),name=document.createElement('span'),pro=document.createElement('strong'),time=document.createElement('span');
  name.className='activity-name';name.textContent=entry.name;pro.textContent='帧妙Pro';time.className='activity-time';time.textContent=entry.time;
  copy.append('用户 ',name,' 开通了 ',pro);item.append(copy,time);return item;
 }
 function eligible(s){return s.visible&&!s.hovered&&!document.hidden&&s.el.isConnected}
 function arm(s){clearTimeout(s.timer);s.timer=null;if(eligible(s)&&!s.motion)s.timer=setTimeout(()=>advance(s),INTERVAL)}
 function commit(s,index){s.index=index;s.track.replaceChildren(row(examples[index]));s.el.dataset.activityIndex=String(index);arm(s)}
 function stop(s){clearTimeout(s.timer);s.timer=null;if(s.motion){s.motion.onfinish=null;s.motion.cancel();s.motion=null}s.track.replaceChildren(row(examples[s.index]))}
 function advance(s){
  s.timer=null;if(!eligible(s))return;
  const next=(s.index+1)%examples.length;
  if(reduce.matches||typeof s.track.animate!=='function'){commit(s,next);return}
  s.track.append(row(examples[next],true));
  s.motion=s.track.animate([{transform:'translateY(0)'},{transform:'translateY(-50%)'}],{duration:DURATION,easing:'ease-out',fill:'both'});
  s.motion.onfinish=()=>{const motion=s.motion;s.motion=null;motion.cancel();commit(s,next)};
 }
 document.querySelectorAll('.membership-activity[data-demo="true"]').forEach(el=>{
  if(el.dataset.activityReady)return;
  el.dataset.activityReady='true';el.dataset.activityIndex='0';
  const viewport=document.createElement('div'),track=document.createElement('div');viewport.className='activity-window';track.className='activity-track';viewport.append(track);
  el.replaceChildren(el.querySelector('.activity-speaker'),viewport);track.append(row(examples[0]));
  const s={el,track,index:0,timer:null,motion:null,hovered:false,visible:false};states.push(s);
  el.addEventListener('pointerenter',event=>{if(event.pointerType!=='mouse')return;s.hovered=true;clearTimeout(s.timer);s.timer=null});
  el.addEventListener('pointerleave',event=>{if(event.pointerType!=='mouse')return;s.hovered=false;arm(s)});
 });
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){const s=states.find(item=>item.el===entry.target);if(!s)continue;s.visible=entry.isIntersecting;if(s.visible)arm(s);else stop(s)}});states.forEach(s=>observer.observe(s.el))}
 else states.forEach(s=>{s.visible=Boolean(s.el.getClientRects().length);arm(s)});
 document.addEventListener('visibilitychange',()=>states.forEach(s=>document.hidden?stop(s):arm(s)));
 reduce.addEventListener('change',()=>states.forEach(s=>{stop(s);arm(s)}));
 addEventListener('pagehide',()=>states.forEach(stop));addEventListener('pageshow',()=>states.forEach(arm));
})();
