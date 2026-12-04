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
  document.querySelector('.controls-pane').hidden=true;
  document.querySelector('#selection-scenes').classList.add('review-legacy-scenes');
  function fit(){
    const [width,height]=size.querySelector('select').value.split(',').map(Number);
    const scale=Math.min(1,viewport.clientWidth/width,viewport.clientHeight/height);
    frame.style.width=width+'px';frame.style.height=height+'px';frame.style.minHeight=height+'px';
    frame.style.transform=`scale(${scale})`;
    frame.style.left=(viewport.clientWidth-width*scale)/2+'px';
    frame.style.top=(viewport.clientHeight-height*scale)/2+'px';
  }
  new ResizeObserver(fit).observe(viewport);size.querySelector('select').addEventListener('change',fit);fit();
})();
