// Independent GlowUp preview state: never reads MuseMe's onboarding or free offer.
(() => {
  const key = 'glowup-onboarding-v1';
  const slides = [
    { title: 'Own your look.', lines: 'Own your look.', description: 'One photo. A whole new look.', image: 'assets/men-directions/day-out.jpg', alt: 'A relaxed male portrait with a natural smile' },
    { title: 'Feel the spark.', lines: 'Feel the spark.', description: 'Upload two photos. Bring a kiss to life.', image: 'assets/compare-golden-kiss-after.jpg', alt: 'Two people sharing a kiss outdoors' },
    { title: 'Your photo. Your style.', lines: 'Your photo. Your style.', description: 'Pick a style. Make it yours.', image: 'assets/men-directions/day-out.jpg', alt: 'Male portrait reference for personal celebrations and retro styles' }
  ];
  const scenes = [
    { name: 'Golden hour', image: 'assets/compare-golden-kiss-after.jpg', inputs: ['assets/onboarding-person-1.jpg', 'assets/onboarding-person-2.jpg'], video: null }
  ];
  let selectedScene = 0;
  let selectedLifestyle = 2;
  let step = 0;
  let shell;
  let sceneTimer;
  let lifestyleTimer;
  const playPortraitEntrance = () => {
    if (step !== 0 || !shell?.isConnected) return;
    shell.querySelector('.portrait-discovery')?.classList.add('is-playing');
  };
  document.addEventListener('glowup-startup-ready', playPortraitEntrance);
  const stopSceneRotation = () => { clearInterval(sceneTimer); clearInterval(lifestyleTimer); sceneTimer = undefined; lifestyleTimer = undefined; };
  const rotateScene = () => {
    if (document.hidden || step !== 1 || !shell?.isConnected) return;
    const art = shell.querySelector('.onboarding-art');
    const image = art.querySelector('img');
    if (!image) return;
    art.style.backgroundImage = `url("${scenes[selectedScene].image}")`;
    selectedScene = (selectedScene + 1) % scenes.length;
    const scene = scenes[selectedScene];
    image.src = scene.image;
    image.alt = scene.name + ' kiss scene reference';
    shell.querySelectorAll('.kiss-inputs img').forEach((input, i) => { input.src = scene.inputs[i]; });
    document.body.style.setProperty('--intro-backdrop', `url("${scene.image}")`);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      image.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: 'ease-in-out' });
    }
  };
  const readSeen = () => { try { return localStorage.getItem(key) === 'done'; } catch { return false; } };
  const render = () => {
    stopSceneRotation();
    const slide = slides[step];
    shell.dataset.step = String(step);
    document.body.style.setProperty('--intro-backdrop', `url("${step === 1 ? scenes[selectedScene].image : slide.image}")`);
    const scene = scenes[selectedScene];
    const kissProcess = `<div class="kiss-inputs" aria-label="Two individual photos used for the kiss scene"><figure><img src="${scene.inputs[0]}" alt="First person’s input photo"></figure><figure><img src="${scene.inputs[1]}" alt="Second person’s input photo"></figure></div>`;
    const media = step === 1 ? scene : slide;
    const collections = [
      [
        { image: 'assets/men-directions/day-out.jpg', label: 'Your style', alt: 'A man smiling in a relaxed outfit' },
        { image: 'assets/men-directions/city-walk.jpg', label: 'Everyday', alt: 'A man outdoors in natural daylight' },
        { image: 'assets/men-directions/outdoor-casual.jpg', label: 'Fresh profile', alt: 'A natural male portrait in a casual T-shirt' },
        { image: 'assets/compare-golden-kiss-after.jpg', label: 'Couple kiss', alt: 'Two people sharing a kiss outdoors', kiss: true }
      ],
      [
        { image: 'assets/men-directions/weekend.jpg', label: 'Birthday portrait', alt: 'Male birthday portrait composition reference', theme: 'birthday' },
        { image: 'assets/compare-golden-kiss-after.jpg', label: 'Time for two', alt: 'A couple sharing a romantic moment outdoors', theme: 'romance' },
        { image: 'assets/men-directions/day-out.jpg', label: 'Back to the ’80s', alt: 'Male retro portrait layout reference', theme: 'retro' },
        { image: 'assets/men-directions/city-walk.jpg', label: 'Days out', alt: 'A man enjoying a sunny day outdoors', theme: 'everyday' },
        { image: 'assets/men-directions/outdoor-casual.jpg', label: 'Your own style', alt: 'A relaxed male portrait in a casual T-shirt', theme: 'casual' }
      ]
    ];
    const lifestyleMedia = item => `<img src="${item.image}" alt="${item.alt}">${item.theme === 'birthday' ? '<img class="lifestyle-cake" src="assets/men-directions/birthday-cake.jpg" alt="Birthday cake photography reference">' : item.theme === 'retro' ? '<span class="lifestyle-year" aria-hidden="true">1986</span>' : ''}`;
    const lifestyle = collections[1];
    const selected = lifestyle[selectedLifestyle];
    const collage = step === 0 ? `<div id="intro-looks" class="intro-gallery portrait-gallery" aria-label="Male portrait gallery">${[collections[0].slice(0, 2), collections[0].slice(2)].map(column => `<div class="portrait-column"><div class="portrait-track">${[false, true].map(duplicate => `<div class="portrait-group"${duplicate ? ' aria-hidden="true"' : ''}>${column.map(item => `<figure class="${item.kiss ? 'portrait-kiss' : 'portrait-photo'}"><img src="${item.image}" alt="${item.alt}">${item.kiss ? `<div class="portrait-kiss-originals" aria-label="Two individual source photos"><img src="${scene.inputs[0]}" alt="First person’s original photo"><img src="${scene.inputs[1]}" alt="Second person’s original photo"></div>` : ''}<figcaption>${item.label}</figcaption></figure>`).join('')}</div>`).join('')}</div></div>`).join('')}</div>` : step === 2 ? `<div id="intro-moments" class="lifestyle-gallery" aria-label="Lifestyle theme gallery"><figure class="lifestyle-preview theme-${selected.theme}">${lifestyleMedia(selected)}</figure><div class="lifestyle-thumbnails" aria-label="Choose a lifestyle theme">${lifestyle.map((item, i) => `<button type="button" class="lifestyle-thumbnail theme-${item.theme}" aria-label="${item.label}" aria-pressed="${i === selectedLifestyle}" data-lifestyle="${i}">${lifestyleMedia(item)}</button>`).join('')}</div></div>` : '';
    shell.innerHTML = `<figure class="onboarding-art">${step === 1 && scene.video ? `<video src="${scene.video}" poster="${scene.image}" autoplay muted loop playsinline controls aria-label="${scene.name} kiss video"></video>` : `<img src="${media.image}" alt="${step === 1 ? scene.name + ' kiss scene reference' : slide.alt}">`}</figure><div class="onboarding-top">${step ? '<button type="button" class="onboarding-back" aria-label="Previous introduction">‹</button>' : ''}<span class="onboarding-brand">GlowUp</span></div>${collage}<div class="onboarding-copy">${step === 1 ? kissProcess : ''}<h1 id="onboarding-title" tabindex="-1" aria-label="${slide.title}">${slide.lines}</h1><p>${slide.description}</p><button class="onboarding-next" type="button">${step === slides.length - 1 ? 'Get started' : 'Continue'}</button><div class="onboarding-dots" role="img" aria-label="Step ${step + 1} of ${slides.length}">${slides.map((_, i) => `<i class="${i === step ? 'active' : ''}"></i>`).join('')}</div></div>`;
    const selectLifestyle = index => {
      selectedLifestyle = index;
      const item = lifestyle[index];
      const preview = shell.querySelector('.lifestyle-preview');
      preview.getAnimations().forEach(animation => animation.cancel());
      preview.className = `lifestyle-preview theme-${item.theme}`;
      preview.innerHTML = lifestyleMedia(item);
      const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduceMotion) preview.animate([{ opacity: .65 }, { opacity: 1 }], { duration: 180, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
      shell.querySelectorAll('[data-lifestyle]').forEach(thumb => thumb.setAttribute('aria-pressed', String(Number(thumb.dataset.lifestyle) === index)));
      const rail = shell.querySelector('.lifestyle-thumbnails');
      const button = rail.querySelector(`[data-lifestyle="${index}"]`);
      rail.scrollTo({ left: button.offsetLeft + button.offsetWidth / 2 - rail.clientWidth / 2, behavior: reduceMotion ? 'instant' : 'smooth' });
    };
    const startLifestyleRotation = () => {
      clearInterval(lifestyleTimer);
      lifestyleTimer = setInterval(() => {
        if (document.hidden || document.body.classList.contains('startup-active') || step !== 2 || !shell?.isConnected || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        selectLifestyle((selectedLifestyle + 1) % lifestyle.length);
      }, 1000);
    };
    shell.querySelectorAll('[data-lifestyle]').forEach(button => {
      button.addEventListener('click', () => {
        selectLifestyle(Number(button.dataset.lifestyle));
        startLifestyleRotation();
      });
    });
    if (step === 2) {
      const rail = shell.querySelector('.lifestyle-thumbnails');
      const active = rail.querySelector('[aria-pressed="true"]');
      rail.scrollLeft = active.offsetLeft + active.offsetWidth / 2 - rail.clientWidth / 2;
      startLifestyleRotation();
    }
    shell.querySelector('.onboarding-back')?.addEventListener('click', () => { step--; render(); });
    shell.querySelector('.onboarding-next').addEventListener('click', () => {
      if (step < slides.length - 1) { step++; render(); return; }
      try { localStorage.setItem(key, 'done'); } catch { /* Preview still works without storage. */ }
      stopSceneRotation();
        shell.remove();
      document.body.classList.remove('onboarding-active');
      filter = 'Couples';
      browse();
      window.scrollTo(0, 0);
      showPlans(false);
    });
    shell.querySelector('h1').focus({ preventScroll: true });
    window.scrollTo(0, 0);
    if (!document.body.classList.contains('startup-active')) playPortraitEntrance();
    if (step === 1 && scenes.length > 1) sceneTimer = setInterval(rotateScene, 1300);
  };
  window.startGlowUpOnboarding = () => {
    if (modal.open) closeModal();
    if (templateDetail.open) templateDetail.close();
    closeAccount();
    document.getElementById('glowup-onboarding')?.remove();
    const entry = new URLSearchParams(location.search).get('onboardingStep');
    step = entry === 'kiss' || entry === 'scenes' ? 1 : entry === 'birthday' || entry === 'moments' ? 2 : 0;
    shell = document.createElement('section');
    shell.id = 'glowup-onboarding';
    shell.className = 'onboarding-shell';
    shell.setAttribute('aria-labelledby', 'onboarding-title');
    document.body.classList.add('onboarding-active');
    document.body.insertBefore(shell, document.body.firstChild);
    render();
  };
  const review = document.querySelector('body > details');
  const replay = document.createElement('button');
  replay.type = 'button';
  replay.className = 'onboarding-replay';
  replay.textContent = '重新体验新人流程';
  replay.onclick = window.startGlowUpOnboarding;
  review.append(replay);
  const replayEntrance = document.createElement('button');
  replayEntrance.type = 'button';
  replayEntrance.className = 'onboarding-replay';
  replayEntrance.textContent = '重看个人形象页';
  replayEntrance.onclick = () => { step = 0; render(); };
  review.append(replayEntrance);
  const note = document.createElement('p');
  note.textContent = '面向海外25–50岁男性：个人形象 → Kiss → 生日写真、情侣浪漫时刻与80年代复古。生活主题采用大图预览＋底部叠放横向缩略图，选中项放大并以淡紫色描边，点击切换。采用写真画廊构图与自然日常摄影，不再采用电影角色或电影光影。Kiss为重要引流卖点，当前为户外亲吻静态参考，真实视频待补；生日卡由男性生活照和蛋糕参考图组合，复古卡为男性肖像加年代图形，真实男性生日及80年代模板成片待补；其余摄影图也仅作风格参考，非同一人的生成前后效果。当前末页仍直接进入订阅，已确认的先登录承接尚待实现。';
  review.append(note);
  ['assets/men-directions/birthday-cake.jpg', 'assets/men-directions/weekend.jpg', 'assets/men-directions/outdoor-casual.jpg', ...slides.map(slide => slide.image), ...scenes.flatMap(scene => [scene.image, ...scene.inputs])].forEach(source => { const image = new Image(); image.src = source; });
  const query = new URLSearchParams(location.search);
  if (query.get('onboarding') === '1' || (!readSeen() && query.get('onboarding') !== '0' && !query.has('preview'))) window.startGlowUpOnboarding();
})();
