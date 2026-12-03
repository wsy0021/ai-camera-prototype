/* Local photo preparation. The original chat changes only after Done. */
window.CommerceImageEditor={async open(file,{host,onSave}){
 const url=URL.createObjectURL(file),image=new Image();
 try{image.src=url;await image.decode()}catch(e){URL.revokeObjectURL(url);throw e}
 return new Promise(resolve=>{
  let angle=0,zoom=1,ratio=0,closed=false;
  const focus=document.activeElement,background=[document.querySelector('header'),document.querySelector('#conversation'),document.querySelector('#composer')];
  background.forEach(e=>e.inert=true);host.classList.add('image-editor-layer');
  host.innerHTML='<section class="image-editor" role="dialog" aria-modal="true" aria-labelledby="image-editor-title"><div class="image-editor-header"><button type="button" data-edit="cancel">取消</button><h2 id="image-editor-title">编辑图片</h2><button type="button" data-edit="done">完成</button></div><div class="image-editor-preview"><canvas aria-label="裁剪预览"></canvas></div><div class="image-editor-tools"><div class="image-editor-ratios" role="group" aria-label="裁剪比例"><button data-ratio="0" aria-pressed="true">原图</button><button data-ratio="1" aria-pressed="false">1:1</button><button data-ratio="0.75" aria-pressed="false">3:4</button><button data-ratio="0.5625" aria-pressed="false">9:16</button></div><label class="image-editor-zoom">缩放<input type="range" min="1" max="3" step="0.01" value="1" aria-label="缩放图片"></label><div class="image-editor-actions"><button data-edit="rotate">↻ 旋转</button><button data-edit="reset">还原</button></div></div></section>';
  const panel=host.firstElementChild,canvas=panel.querySelector('canvas'),preview=panel.querySelector('.image-editor-preview'),slider=panel.querySelector('input');
  function dimensions(){const swapped=angle%180!==0;return {w:swapped?image.height:image.width,h:swapped?image.width:image.height}}
  function paint(target,width){const {w,h}=dimensions(),r=ratio||w/h;target.width=width;target.height=Math.round(width/r);const ctx=target.getContext('2d'),scale=Math.max(target.width/w,target.height/h)*zoom;ctx.fillStyle='#fff';ctx.fillRect(0,0,target.width,target.height);ctx.translate(target.width/2,target.height/2);ctx.rotate(angle*Math.PI/180);ctx.drawImage(image,-image.width*scale/2,-image.height*scale/2,image.width*scale,image.height*scale)}
  function draw(){const {w,h}=dimensions(),r=ratio||w/h,width=Math.max(1,Math.min(preview.clientWidth-32,(preview.clientHeight-32)*r));canvas.style.width=width+'px';canvas.style.height=width/r+'px';paint(canvas,Math.round(width*2));panel.querySelectorAll('[data-ratio]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.ratio)===ratio)))}
  function close(){if(closed)return;closed=true;observer.disconnect();host.replaceChildren();host.classList.remove('image-editor-layer');background.forEach(e=>e.inert=false);URL.revokeObjectURL(url);focus?.focus();resolve()}
  const observer=new ResizeObserver(draw);observer.observe(preview);
  slider.oninput=()=>{zoom=Number(slider.value);draw()};
  panel.onclick=e=>{const button=e.target.closest('button');if(!button)return;if(button.dataset.ratio!==undefined){ratio=Number(button.dataset.ratio);draw();return}switch(button.dataset.edit){case 'cancel':close();break;case 'rotate':angle=(angle+90)%360;draw();break;case 'reset':angle=0;zoom=1;ratio=0;slider.value=1;draw();break;case 'done':{const output=document.createElement('canvas'),{w,h}=dimensions(),r=ratio||w/h;paint(output,Math.max(1,Math.round(Math.min(1000,1000*r,w))));if(onSave(output.toDataURL('image/jpeg',.85))!==false)close();break}}};
  panel.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();close();return}if(e.key==='Tab'){const items=[...panel.querySelectorAll('button,input')],first=items[0],last=items.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}};
  draw();panel.querySelector('button').focus();
 });
}};
