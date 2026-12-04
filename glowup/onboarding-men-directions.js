(() => {
 const root='assets/men-directions/';
 const phone=document.querySelector('.phone'), visual=document.querySelector('#visual'), heading=document.querySelector('#headline'), description=document.querySelector('#description');
 const options={a:{title:'Your photo.<br>A whole new look.',description:'Create portraits you’ll want to be seen in.',image:'portrait.jpg'},b:{title:'Own your look.',description:'Sharp portraits. Quiet confidence.<br>Your photo. A sharper first impression.',image:'portrait.jpg'},c:{title:'Put yourself<br>in the scene.',description:'Portraits, movie roles, dream destinations.<br>Explore them with your photo.',image:'city.jpg'}};
 function select(direction){
  if(!options[direction]) direction='a';
  const data=options[direction]; phone.dataset.direction=direction;heading.innerHTML=data.title;description.innerHTML=data.description;
  document.querySelectorAll('[data-direction]').forEach(button=>{if(button.tagName==='BUTTON')button.setAttribute('aria-pressed',String(button.dataset.direction===direction));});
  phone.querySelector('.scene-picker')?.remove();
  if(direction==='b') visual.innerHTML='<figure><img src="'+root+'portrait.jpg" alt="男性自然光肖像参考"><figcaption>Studio portrait</figcaption></figure><figure><img src="'+root+'city.jpg" alt="男性西装造型参考"><figcaption>Leading role</figcaption></figure>';
  else visual.innerHTML='<img src="'+root+data.image+'" alt="男性肖像与电影造型风格参考">';
  if(direction==='c'){
   const picker=document.createElement('div');picker.className='scene-picker';picker.setAttribute('aria-label','探索影像场景');
   const scenes=[['Portrait','portrait.jpg','男性肖像摄影参考'],['Movie role','city.jpg','男性电影角色造型参考'],['Travel','travel.jpg','公路旅行场景参考']];
   scenes.forEach(([name,file,alt],i)=>{const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',String(i===1));b.onclick=()=>{picker.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));visual.innerHTML='<img src="'+root+file+'" alt="'+alt+'">';};picker.append(b);});
   document.querySelector('.copy').prepend(picker);
  }
  const url=new URL(location);url.searchParams.set('direction',direction);history.replaceState(null,'',url);
  document.querySelector('#feedback').textContent='';
 }
 document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>select(b.dataset.direction));
 document.querySelector('#continue').onclick=()=>{location.href='review.html?scene=intro';};
 select(new URLSearchParams(location.search).get('direction')||'a');
})();
