(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cover = $('#curtainCover');
  const openButton = $('#openInvitation');
  const body = document.body;
  let opening = false;

  const addAtmosphere = () => {
    const petalField = $('.petal-field');
    if (!petalField) return;
    const compact = window.matchMedia('(max-width: 600px)').matches;

    for (let i = 0; i < (compact ? 9 : 18); i += 1) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${9 + Math.random() * 11}s`;
      petal.style.animationDelay = `${Math.random() * -16}s`;
      petal.style.opacity = `${0.2 + Math.random() * 0.52}`;
      petalField.appendChild(petal);
    }

    for (let i = 0; i < (compact ? 4 : 10); i += 1) {
      const spark = document.createElement('span');
      spark.className = 'spark';
      spark.style.left = `${8 + Math.random() * 84}%`;
      spark.style.top = `${8 + Math.random() * 78}%`;
      spark.style.animationDuration = `${2.5 + Math.random() * 3}s`;
      spark.style.animationDelay = `${Math.random() * -4}s`;
      petalField.appendChild(spark);
    }
  };

  const addOpeningParticles = () => {
    if (!cover) return;
    for (let i = 0; i < 9; i += 1) {
      const particle = document.createElement('span');
      particle.className = 'cover-particle';
      particle.style.left = `${18 + Math.random() * 64}%`;
      particle.style.top = `${28 + Math.random() * 44}%`;
      particle.style.animationDelay = `${Math.random() * -2}s`;
      cover.appendChild(particle);
    }
  };

  const wrapHeadingWords = () => {
    document.querySelectorAll('.hero h2, .story h2, .couple h2, .invitation-card h2, .events h2, .film h2, .countdown h2, .venue h2, .closing h2').forEach((heading) => {
      const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach((node) => {
        const fragment = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (/\s+/.test(part)) fragment.appendChild(document.createTextNode(part));
          else if (part) {
            const word = document.createElement('span');
            word.className = 'heading-word';
            word.textContent = part;
            fragment.appendChild(word);
          }
        });
        node.parentNode.replaceChild(fragment, node);
      });
    });
  };

  const splitCoverNames = () => {
    $$('.cover-name').forEach((name) => {
      if (name.querySelector('.cover-letter')) return;
      name.innerHTML = [...name.textContent].map((letter) => `<span class="cover-letter">${letter}</span>`).join('');
    });
  };

  const updateScrollChrome = () => {
    const progress = $('#scrollProgress');
    const backToTop = $('#backToTop');
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleY(${scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0})`;
    backToTop?.classList.toggle('is-visible', window.scrollY > 520);
  };

  const menuToggle = $('#menuToggle');
  const siteMenu = $('#siteMenu');
  const setMenuOpen = (open) => {
    menuToggle?.setAttribute('aria-expanded', String(open));
    menuToggle?.setAttribute('aria-label', open ? 'Close invitation menu' : 'Open invitation menu');
    siteMenu?.classList.toggle('is-open', open);
  };

  const revealSite = () => {
    if (opening) return;
    opening = true;
    openButton?.setAttribute('disabled', 'disabled');
    cover?.setAttribute('aria-hidden', 'true');
    if (cover) cover.style.pointerEvents = 'none';
    body.classList.remove('is-locked');
    if (!cover) return;

    if (prefersReduced || !window.gsap) {
      cover.remove();
      const header = $('.site-header');
      if (header) {
        header.style.opacity = '1';
        header.style.transform = 'none';
      }
      return;
    }

    const timeline = gsap.timeline({ defaults: { overwrite: 'auto' }, onComplete: () => { cover.remove(); window.ScrollTrigger?.refresh(); } });
    timeline
      .to('.curtain-left', { duration: 1.42, xPercent: -116, skewX: -4, ease: 'power3.inOut' }, 0)
      .to('.curtain-right', { duration: 1.42, xPercent: 116, skewX: 4, ease: 'power3.inOut' }, 0)
      .to('.cover-center', { duration: .5, opacity: 0, y: -16, ease: 'power2.in' }, .2)
      .fromTo('.hero .heading-word', { opacity: .32, y: 12, rotateX: -24 }, { duration: .62, opacity: 1, y: 0, rotateX: 0, stagger: .04, ease: 'power3.out' }, .02)
      .fromTo('.hero-copy > .eyebrow, .hero-copy > .hero-intro, .hero-copy > .script-name, .hero-copy > .line-link', { opacity: .38, y: 10 }, { duration: .54, opacity: 1, y: 0, stagger: .05, ease: 'power3.out' }, .08)
      .fromTo('.hero .portrait', { opacity: .5, y: 20, scale: .97 }, { duration: .78, opacity: 1, y: 0, scale: 1, stagger: .08, ease: 'power3.out' }, .16)
      .to('.cover-particle', { duration: .42, opacity: 0, y: -34, stagger: .025, ease: 'power2.out' }, .3)
      .to('.cover-corner', { duration: .28, opacity: 0 }, .34)
      .to('.site-header', { duration: .45, opacity: 1, y: 0, ease: 'power2.out' }, .92);
  };

  addAtmosphere();
  addOpeningParticles();
  wrapHeadingWords();
  splitCoverNames();
  openButton?.addEventListener('click', revealSite, { once: true });
  menuToggle?.addEventListener('click', () => setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true'));
  $$('.site-menu a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenuOpen(false); });
  $('#backToTop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' }));
  updateScrollChrome();
  window.addEventListener('scroll', updateScrollChrome, { passive: true });

  if (window.gsap && !prefersReduced) {
    gsap.fromTo('.cover-center .ganesha-mark, .cover-center .eyebrow, .cover-center h1 .cover-letter, .cover-center h1 .cover-amp, .cover-center .cover-rule, .cover-center .cover-date, .cover-center .open-button',
      { opacity: .35, y: 9 },
      { opacity: 1, y: 0, duration: .72, stagger: .045, ease: 'power3.out', delay: .12, clearProps: 'transform' });
  }

  if (window.gsap && window.ScrollTrigger && !prefersReduced) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.config({ nullTargetWarn: false });

    const revealUp = gsap.utils.toArray('.reveal-up').filter((element) => !element.closest('.hero') && !element.classList.contains('event-card'));
    const revealScale = gsap.utils.toArray('.reveal-scale').filter((element) => !element.closest('.hero'));
    const revealLeft = gsap.utils.toArray('.reveal-left');
    const revealRight = gsap.utils.toArray('.reveal-right');

    revealUp.forEach((element) => {
      gsap.from(element, {
        opacity: 0,
        y: 45,
        duration: .95,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 84%', once: true },
      });
    });
    revealScale.forEach((element) => {
      gsap.from(element, {
        opacity: 0,
        scale: .9,
        duration: 1.05,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 84%', once: true },
      });
    });
    revealLeft.forEach((element) => {
      gsap.from(element, {
        opacity: 0,
        x: -45,
        duration: .95,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 84%', once: true },
      });
    });
    revealRight.forEach((element) => {
      gsap.from(element, {
        opacity: 0,
        x: 45,
        duration: .95,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 84%', once: true },
      });
    });

    gsap.utils.toArray('.heading-word').filter((word) => !word.closest('.hero')).forEach((word) => {
      gsap.from(word, {
        opacity: 0,
        y: 20,
        rotateX: -55,
        duration: .7,
        ease: 'power3.out',
        delay: (word.textContent.length % 4) * .035,
        scrollTrigger: { trigger: word.closest('h2'), start: 'top 82%', once: true },
      });
    });

    gsap.to('.hero-portraits', {
      y: -34,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
    });
    gsap.to('.hero .portrait img, .person-image img', {
      scale: 1.09,
      ease: 'none',
      scrollTrigger: { trigger: '.hero, .couple', start: 'top bottom', end: 'bottom top', scrub: 1.2 },
    });
    gsap.to('.story-seal, .venue-map', {
      y: -20,
      ease: 'none',
      scrollTrigger: { trigger: '.story-seal, .venue-map', start: 'top bottom', end: 'bottom top', scrub: 1 },
    });
    gsap.utils.toArray('.person-image img').forEach((image) => {
      gsap.fromTo(image, { clipPath: 'inset(0 0 100% 0)' }, {
        clipPath: 'inset(0 0 0% 0)', duration: 1.05, ease: 'power3.inOut',
        scrollTrigger: { trigger: image, start: 'top 82%', once: true },
      });
    });
    gsap.utils.toArray('.gold-line').forEach((line) => {
      gsap.from(line, { scaleX: 0, transformOrigin: 'left center', duration: .8, ease: 'power3.out', scrollTrigger: { trigger: line, start: 'top 86%', once: true } });
    });
    gsap.from('.event-card', {
      opacity: 0,
      y: 32,
      stagger: .18,
      duration: .78,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.event-list', start: 'top 80%', once: true },
    });
    gsap.to('.mandala', { rotation: 360, duration: 75, repeat: -1, ease: 'none' });
    gsap.to('.venue-map .map-pin, .venue-map .location-pin', { y: -5, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.hero-orbit', { rotation: 12, duration: 18, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.closing-rays', { rotation: -18, duration: 28, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }

  // Countdown to the verified ceremony date: 05 Dec 2026, 6:15 PM IST.
  const ceremony = new Date('2026-12-05T18:15:00+05:30').getTime();
  const timer = $('#timer');
  const timerNote = $('#timerNote');
  const previousValues = {};
  const updateCountdown = () => {
    const remaining = ceremony - Date.now();
    if (remaining <= 0) {
      timer?.classList.add('is-complete');
      if (timerNote) timerNote.textContent = 'The celebration has begun — thank you for being part of our story.';
      $$('[data-unit]').forEach((element) => { element.textContent = '0'; });
      return;
    }

    const values = {
      days: Math.floor(remaining / 86400000),
      hours: Math.floor((remaining / 3600000) % 24),
      minutes: Math.floor((remaining / 60000) % 60),
      seconds: Math.floor((remaining / 1000) % 60),
    };
    Object.entries(values).forEach(([key, value]) => {
      const element = $(`[data-unit="${key}"]`);
      if (!element) return;
      const nextValue = String(value).padStart(2, '0');
      if (previousValues[key] !== undefined && previousValues[key] !== nextValue && window.gsap && !prefersReduced) {
        gsap.fromTo(element, { y: -7, opacity: .35 }, { y: 0, opacity: 1, duration: .3, ease: 'power2.out', overwrite: true });
      }
      element.textContent = nextValue;
      previousValues[key] = nextValue;
    });
  };
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  const video = $('#weddingVideo');
  const playButton = $('#videoPlay');
  playButton?.addEventListener('click', () => {
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  });
  video?.addEventListener('play', () => { if (playButton) playButton.innerHTML = 'Pause film <b>Ⅱ</b>'; });
  video?.addEventListener('pause', () => { if (playButton) playButton.innerHTML = 'Play film <b>▶</b>'; });

  const musicControl = $('#musicControl');
  const musicPicker = $('#musicPicker');
  const weddingAudio = $('#weddingAudio');
  const setMusicLabel = (text, aria, pressed) => {
    const label = $('.music-label', musicControl);
    if (label) label.textContent = text;
    if (aria) musicControl?.setAttribute('aria-label', aria);
    if (pressed !== undefined) musicControl?.setAttribute('aria-pressed', String(pressed));
  };
  musicControl?.addEventListener('click', () => {
    if (!weddingAudio?.src) { musicPicker?.click(); return; }
    if (weddingAudio.paused) weddingAudio.play().catch(() => {});
    else weddingAudio.pause();
  });
  musicPicker?.addEventListener('change', () => {
    const file = musicPicker.files?.[0];
    if (!file || !weddingAudio) return;
    weddingAudio.src = URL.createObjectURL(file);
    weddingAudio.play().catch(() => {});
  });
  weddingAudio?.addEventListener('play', () => setMusicLabel('Pause music', 'Pause wedding music', true));
  weddingAudio?.addEventListener('pause', () => setMusicLabel('Play music', 'Play wedding music', false));

  window.addEventListener('pointermove', (event) => {
    const glow = $('.cursor-glow');
    if (glow && !prefersReduced) {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }
  }, { passive: true });
})();
