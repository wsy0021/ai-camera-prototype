/* Template example comparison stays separate from the user's input photo. */
if(tool==='figurine'){
 const base=render,box=$('.photo');let split=50;
 const style=document.createElement('style');style.textContent=`.figurine-preview{position:absolute;inset:0;overflow:hidden;background:#ccc}.figurine-preview>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.figurine-preview .before-image{clip-path:inset(0 calc(100% - var(--split,50%)) 0 0)}.figurine-divider{position:absolute;top:0;bottom:0;left:var(--split,50%);width:2px;background:#fff;pointer-events:none}.figurine-divider:after{content:'‹  ›';position:absolute;top:55%;left:50%;transform:translate(-50%,-50%);width:38px;height:38px;border-radius:50%;background:#1119;border:1px solid #fff9;display:grid;place-items:center;font-size:16px;white-space:pre;color:white}.figurine-slider{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}.figurine-preview:focus-within{outline:2px solid #f2b181;outline-offset:-3px}.figurine-label{position:absolute;bottom:12px;background:#1119;padding:4px 8px;border-radius:8px;font-size:10px;pointer-events:none}.figurine-label.before{left:10px}.figurine-label.after{right:10px}.phone.has-figurine-example .photo>#upload,.phone.has-figurine-example .photo>#remove{display:none!important}`;document.head.append(style);
 function paintExample(){
  box.querySelector('.figurine-preview')?.remove();$('.phone').classList.toggle('has-figurine-example',!!photoURL);if(!photoURL)return;
  const key=['classic','mini','toy','collectible'][selected]||'classic',path='../assets/figurine-demo/'+key;
  const wrap=document.createElement('div');wrap.className='figurine-preview';wrap.style.setProperty('--split',split+'%');
  wrap.innerHTML='<img src="'+path+'-after.svg" alt="'+c.items[selected][0]+' template after example"><img class="before-image" src="'+path+'-before.svg" alt="Template before example"><div class="figurine-divider"></div><input class="figurine-slider" type="range" min="0" max="100" value="'+split+'" aria-label="Compare template before and after"><span class="figurine-label before">Before</span><span class="figurine-label after">After</span>';
  wrap.querySelector('input').oninput=e=>{split=+e.target.value;wrap.style.setProperty('--split',split+'%')};box.append(wrap);

 }
 render=function(){base();paintExample()};render();
 const note=document.createElement('p');note.textContent='3D形象主图为所选模板的同角色前后对比，拖动分割线查看，不展示原图缩略框。当前为绘制的结构示意素材，不是上传图实时生成的结果；正式模板需配套Before／After示例。';document.querySelector('aside').append(note);
}
