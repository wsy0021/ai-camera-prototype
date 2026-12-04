'use strict';
(() => {
  const preview=document.querySelector('.preview-pane');
  const frame=document.querySelector('#prototype');
  const viewport=document.createElement('div');
  viewport.className='prototype-viewport';
  frame.before(viewport);viewport.append(frame);
  const size=document.createElement('label');
  size.className='preview-size';
  size.innerHTML='画板尺寸 <select aria-label="原型画板尺寸"><option value="402,874">402 × 874</option><option value="375,667">375 × 667</option><option value="440,956">440 × 956</option></select>';
  viewport.before(size);
  const controls=document.createElement('details');
  controls.className='preview-state-controls';
  const summary=document.createElement('summary');summary.textContent='状态操作';
  controls.append(summary,document.querySelector('.controls-pane'));preview.append(controls);
  function fit(){
    const [width,height]=size.querySelector('select').value.split(',').map(Number);
    const scale=Math.min(1,viewport.clientWidth/width,viewport.clientHeight/height);
    frame.style.width=width+'px';frame.style.height=height+'px';frame.style.minHeight=height+'px';
    frame.style.transform=`scale(${scale})`;
    frame.style.left=(viewport.clientWidth-width*scale)/2+'px';
    frame.style.top=(viewport.clientHeight-height*scale)/2+'px';
  }
  new ResizeObserver(fit).observe(viewport);size.querySelector('select').addEventListener('change',fit);fit();
  const search=document.querySelector('#directory-search');
  function filter(){
    let count=0;
    document.querySelectorAll('nav [data-stage]').forEach(button=>{
      button.hidden=!button.textContent.toLowerCase().includes(search.value.trim().toLowerCase());
      if(!button.hidden)count++;
    });
    document.querySelector('#directory-empty').hidden=count>0;
  }
  search.addEventListener('input',filter);
  new MutationObserver(filter).observe(document.querySelector('nav'),{childList:true});
})();
