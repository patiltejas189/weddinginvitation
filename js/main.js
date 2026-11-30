(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cover = $('#curtainCover');
  const openButton = $('#openInvitation');
  const weddingAudio = $('#weddingAudio');
  const body = document.body;
  let opening = false;
  let currentLanguage = document.documentElement.lang === 'en' ? 'en' : 'mr';

  const translations = {
    mr: {
      coverEyebrow: 'दोन कुटुंबांकडून सप्रेम आमंत्रण', openInvitation: 'आमंत्रण उघडा', coverHint: 'सोहळ्यात सहभागी होण्यासाठी स्पर्श करा',
      menuOpen: 'आमंत्रणाचे मेनू उघडा', menuClose: 'आमंत्रणाचे मेनू बंद करा', navStory: 'आमची कहाणी', navCelebrate: 'सोहळा', navDetails: 'माहिती',
      mute: 'बंद करा', unmute: 'सुरू करा', backToTop: 'वर जा', top: 'वर', heroEyebrow: 'आपल्या कुटुंबीयांच्या आशीर्वादाने',
      heroTitle: 'दोन हृदये.<br><em>एका सुंदर</em><br>नव्या सुरुवातीची.', heroIntro: 'आमच्या विवाहसोहळ्याचा आनंद साजरा करण्यासाठी आपल्या आवडत्या माणसांसह आपणही यावे, ही मनापासून विनंती.',
      scrollExplore: 'पुढे पाहा', bride: 'वधू', groom: 'वर', brideAlt: 'पारंपरिक वेशातील पूजा', groomAlt: 'पांढऱ्या शेरवानीतील प्रविण',
      storyEyebrow: 'आयुष्यभराची सुरुवात', storyTitle: 'आमच्या कायमच्या<br><em>सोबतीचा एक सुंदर क्षण.</em>',
      storyBody: 'आमच्या कुटुंबीयांच्या प्रेमाने आणि आशीर्वादाने, आयुष्याचा नवा अध्याय एकत्र सुरू करताना आपण साक्षीदार व्हावे, ही मनःपूर्वक विनंती.',
      storyNote: 'आपुलकीच्या प्रेमाने — आपल्या आगमनाची मनापासून प्रतीक्षा.', auspiciousWedding: 'शुभ विवाह', coupleEyebrow: 'मंडपात आमची भेट घ्या',
      coupleTitle: 'ज्यांनी एकमेकांपर्यंत<br><em>आपला मार्ग शोधला.</em>', pravinAlt: 'प्रविण यांचे छायाचित्र', poojaAlt: 'पूजा यांचे छायाचित्र',
      inviteEyebrow: 'कुटुंबीयांसह', inviteMessage: 'आपणांस त्यांच्या<br><strong>शुभ विवाह</strong> सोहळ्यास उपस्थित राहून नवदांपत्यास आशीर्वाद द्यावेत, ही विनम्र विनंती.',
      inviteSignoff: 'आपले, भोईर आणि पाटील कुटुंबीय', coupleCardAlt: 'विवाहाच्या पोशाखातील प्रविण आणि पूजा', cardPortraitCaption: 'आपल्या साक्षीने हा सोहळा अधिक सुंदर होईल', eventsEyebrow: 'तारखा लक्षात ठेवा', eventsTitle: 'आयुष्यभर<br><em>लक्षात राहणारे क्षण.</em>',
      eventsAside: 'विधींसाठी या,<br>नृत्यासाठी थांबा.', haldiEyebrow: 'स्वागत समारंभ', haldi: 'हळद', haldiDate: 'शुक्रवार · ०४ डिसेंबर २०२६',
      haldiTime: 'सायं. ६:०० — रात्री १०:००', haldiPlace: 'मंडपात · वाकी पाडा', vivahEyebrow: 'शुभ मुहूर्त', shubhVivah: 'शुभ विवाह',
      vivahDate: 'शनिवार · ०५ डिसेंबर २०२६', vivahTime: 'सायं. ६:१५ · शुभ मुहूर्त', vivahPlace: 'विवाहस्थळ · हनुमान मंदिर',
      filmEyebrow: 'प्ले करा', filmTitle: 'समोरच्या<br><em>आनंदाची एक झलक.</em>', filmBody: 'आपल्यासोबत शेअर करण्यासाठी आम्ही आतुर असलेल्या सोहळ्याची ही छोटीशी चलतचित्र-आठवण.',
      videoLength: '४६ सेकंद', weddingStory: 'आपली विवाहकहाणी', playFilm: 'चित्रफीत चालवा', pauseFilm: 'चित्रफीत थांबवा',
      countdownEyebrow: '‘हो’ म्हणेपर्यंत', countdownTitle: 'उलटगणती<br><em>सुरू झाली आहे.</em>', days: 'दिवस', hours: 'तास', minutes: 'मिनिटे', seconds: 'सेकंद',
      timerNote: 'शनिवार, ०५ डिसेंबर २०२६ · सायं. ६:१५', countdownComplete: 'सोहळा सुरू झाला आहे — आमच्या कहाणीचा भाग झाल्याबद्दल धन्यवाद.',
      venueEyebrow: 'आपण जिथे भेटू', venueTitle: 'दिव्यांच्या<br><em>लखलखाटात भेटूया.</em>', venueName: 'विवाहस्थळ',
      venueAddress: 'हनुमान मंदिर<br>नायगाव (पूर्व), महाराष्ट्र', viewLocation: 'स्थळ पहा', mapTitle: 'हनुमान मंदिराचा नकाशा',
      closingEyebrow: 'आपली उपस्थिती लाभावी, ही विनंती', closingThanks: 'आपली उपस्थिती, आशीर्वाद आणि प्रेम<br>आमचा दिवस पूर्ण करतील.',
      closingFamily: 'आपले,<br><span>भोईर आणि पाटील कुटुंबीय</span>', footerNames: 'Pravin आणि Pooja', footerMade: 'प्रेमाने सजविले · २०२६',
      metaTitle: 'प्रविण आणि पूजा — विवाह आमंत्रण', metaDescription: 'प्रविण आणि पूजा यांच्या विवाहसोहळ्याचे आमंत्रण — ५ डिसेंबर २०२६.'
    },
    en: {
      coverEyebrow: 'An invitation from two families', openInvitation: 'Open invitation', coverHint: 'Tap to enter the celebration',
      menuOpen: 'Open invitation menu', menuClose: 'Close invitation menu', navStory: 'Our story', navCelebrate: 'Celebration', navDetails: 'Details',
      mute: 'Mute', unmute: 'Unmute', backToTop: 'Back to top', top: 'Top', heroEyebrow: 'With the blessings of our families',
      heroTitle: 'Two hearts.<br><em>One beautiful</em><br>beginning.', heroIntro: 'Please join us as we gather our favourite people to celebrate the wedding of',
      scrollExplore: 'Scroll to explore', bride: 'The bride', groom: 'The groom', brideAlt: 'Pooja in traditional wedding attire', groomAlt: 'Pravin in a white sherwani',
      storyEyebrow: 'The beginning of forever', storyTitle: 'A little piece of<br><em>our forever.</em>',
      storyBody: 'With immense joy and the love of our families, we invite you to witness the beginning of a new chapter as we promise to walk through life together.',
      storyNote: 'With affection — we look forward to welcoming you.', auspiciousWedding: 'Shubh Vivah', coupleEyebrow: 'Meet us at the mandap',
      coupleTitle: 'The ones who<br><em>found their way.</em>', pravinAlt: 'Portrait of Pravin', poojaAlt: 'Portrait of Pooja',
      inviteEyebrow: 'Together with their families', inviteMessage: 'cordially invite you to grace the auspicious occasion of their<br><strong>Shubh Vivah</strong> and bless them as they begin their journey together.',
      inviteSignoff: 'With love, the Bhoir &amp; Patil families', coupleCardAlt: 'Pravin and Pooja in their wedding attire', cardPortraitCaption: 'Your presence will make this celebration even more beautiful', eventsEyebrow: 'Save the dates', eventsTitle: 'Moments we’ll<br><em>remember forever.</em>',
      eventsAside: 'Come for the rituals,<br>stay for the dancing.', haldiEyebrow: 'Welcome ceremony', haldi: 'Haldi', haldiDate: 'Friday · 04 December 2026',
      haldiTime: '6:00 PM — 10:00 PM', haldiPlace: 'At the mandap · Waki Pada', vivahEyebrow: 'The auspicious hour', shubhVivah: 'Shubh Vivah',
      vivahDate: 'Saturday · 05 December 2026', vivahTime: '6:15 PM · Shubh Muhurat', vivahPlace: 'Wedding venue · Hanuman Mandir',
      filmEyebrow: 'Press play', filmTitle: 'A glimpse of<br><em>the magic ahead.</em>', filmBody: 'A little moving postcard for the celebration we cannot wait to share with you.',
      videoLength: '46 sec', weddingStory: 'Our wedding story', playFilm: 'Play film', pauseFilm: 'Pause film',
      countdownEyebrow: 'Until we say “I do”', countdownTitle: 'The countdown<br><em>has begun.</em>', days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds',
      timerNote: 'Saturday, 05 December 2026 · 6:15 PM', countdownComplete: 'The celebration has begun — thank you for being part of our story.',
      venueEyebrow: 'Where we gather', venueTitle: 'Meet us<br><em>under the lights.</em>', venueName: 'Wedding venue',
      venueAddress: 'Hanuman Mandir<br>Naigaon (East), Maharashtra', viewLocation: 'View location', mapTitle: 'Map to Hanuman Mandir',
      closingEyebrow: 'We request the pleasure of your company', closingThanks: 'Your presence, blessings and love<br>will make our day complete.',
      closingFamily: 'With love,<br><span>the Bhoir &amp; Patil families</span>', footerNames: 'Pravin &amp; Pooja', footerMade: 'Made with love · 2026',
      metaTitle: 'Pravin & Pooja — A Wedding Invitation', metaDescription: 'The wedding invitation of Pravin & Pooja — 5 December 2026.'
    }
  };

  const dateCopy = {
    mr: { cover: '०५ · १२ · २०२६', day: '०५', month: '१२', year: '२०२६', video: 'Pravin & Pooja · २०२६', closing: '०५ · १२ · २०२६' },
    en: { cover: '05 · 12 · 2026', day: '05', month: '12', year: '2026', video: 'Pravin & Pooja · 2026', closing: '05 · 12 · 2026' }
  };

  const getText = (key) => translations[currentLanguage][key] || key;

  const updateDateCopy = () => {
    const copy = dateCopy[currentLanguage];
    const stampParts = $$('.hero-date-stamp span');
    if ($('.cover-date')) $('.cover-date').textContent = copy.cover;
    if (stampParts[0]) stampParts[0].textContent = copy.day;
    if (stampParts[1]) stampParts[1].textContent = copy.month;
    if ($('.hero-date-stamp small')) $('.hero-date-stamp small').textContent = copy.year;
    const sealDate = $('.seal-inner small:last-child');
    if (sealDate) sealDate.textContent = copy.cover;
    const videoTitle = $('.video-topline span');
    if (videoTitle) videoTitle.textContent = copy.video;
    if ($('.closing-date')) $('.closing-date').textContent = copy.closing;
  };

  const wrapHeadingWords = () => {
    document.querySelectorAll('.hero h2, .story h2, .couple h2, .invitation-card h2, .events h2, .film h2, .countdown h2, .venue h2, .closing h2').forEach((heading) => {
      heading.querySelectorAll('.heading-word').forEach((word) => word.replaceWith(document.createTextNode(word.textContent)));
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

  const applyLanguage = (language) => {
    currentLanguage = language === 'en' ? 'en' : 'mr';
    document.documentElement.lang = currentLanguage;
    body.dataset.language = currentLanguage;
    document.title = getText('metaTitle');
    const description = $('meta[name="description"]');
    if (description) description.setAttribute('content', getText('metaDescription'));
    $$('[data-i18n]').forEach((element) => { element.innerHTML = getText(element.dataset.i18n); });
    $$('[data-i18n-alt]').forEach((element) => element.setAttribute('alt', getText(element.dataset.i18nAlt)));
    $$('[data-i18n-title]').forEach((element) => element.setAttribute('title', getText(element.dataset.i18nTitle)));
    $$('.language-button').forEach((button) => {
      const active = button.dataset.language === currentLanguage;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    updateDateCopy();
    wrapHeadingWords();
    setMenuOpen(false);
    updateMusicControl(weddingAudio?.muted || false);
    updateVideoButton();
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  };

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
    menuToggle?.setAttribute('aria-label', getText(open ? 'menuClose' : 'menuOpen'));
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
      if (header) { header.style.opacity = '1'; header.style.transform = 'none'; }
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

  const formatDigits = (value) => currentLanguage === 'mr' ? value.replace(/\d/g, (digit) => '०१२३४५६७८९'[digit]) : value;

  const updateVideoButton = () => {
    const video = $('#weddingVideo');
    const playButton = $('#videoPlay');
    if (playButton) playButton.innerHTML = `${getText(video?.paused === false ? 'pauseFilm' : 'playFilm')} <b>${video?.paused === false ? 'Ⅱ' : '▶'}</b>`;
  };

  const updateMusicControl = (muted) => {
    const musicControl = $('#musicControl');
    if (!musicControl) return;
    musicControl.setAttribute('aria-pressed', String(muted));
    musicControl.setAttribute('aria-label', `${currentLanguage === 'mr' ? 'विवाहाचे संगीत ' : 'Wedding music '}${getText(muted ? 'unmute' : 'mute')}`);
    musicControl.setAttribute('title', musicControl.getAttribute('aria-label'));
    const label = $('.music-label', musicControl);
    if (label) label.textContent = getText(muted ? 'unmute' : 'mute');
  };

  applyLanguage(currentLanguage);
  addAtmosphere();
  addOpeningParticles();
  $$('.cover-name').forEach((name) => {
    if (!name.querySelector('.cover-letter')) name.innerHTML = [...name.textContent].map((letter) => `<span class="cover-letter">${letter}</span>`).join('');
  });
  openButton?.addEventListener('click', () => {
    weddingAudio?.play().catch((error) => console.error('Could not start invitation music:', error));
    revealSite();
  }, { once: true });
  menuToggle?.addEventListener('click', () => setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true'));
  $$('.site-menu a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
  $$('.language-button').forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.language)));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenuOpen(false); });
  $('#backToTop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' }));
  updateScrollChrome();
  window.addEventListener('scroll', updateScrollChrome, { passive: true });

  if (window.gsap && !prefersReduced) {
    gsap.fromTo('.cover-center .ganesha-mark, .cover-center .eyebrow, .cover-center h1 .cover-letter, .cover-center h1 .cover-amp, .cover-center .cover-rule, .cover-center .cover-date, .cover-center .open-button',
      { opacity: .35, y: 9 }, { opacity: 1, y: 0, duration: .72, stagger: .045, ease: 'power3.out', delay: .12, clearProps: 'transform' });
  }

  if (window.gsap && window.ScrollTrigger && !prefersReduced) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.config({ nullTargetWarn: false });
    const revealUp = gsap.utils.toArray('.reveal-up').filter((element) => !element.closest('.hero') && !element.classList.contains('event-card'));
    const revealScale = gsap.utils.toArray('.reveal-scale').filter((element) => !element.closest('.hero'));
    const revealLeft = gsap.utils.toArray('.reveal-left');
    const revealRight = gsap.utils.toArray('.reveal-right');
    revealUp.forEach((element) => gsap.from(element, { opacity: 0, y: 45, duration: .95, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 84%', once: true } }));
    revealScale.forEach((element) => gsap.from(element, { opacity: 0, scale: .9, duration: 1.05, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 84%', once: true } }));
    revealLeft.forEach((element) => gsap.from(element, { opacity: 0, x: -45, duration: .95, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 84%', once: true } }));
    revealRight.forEach((element) => gsap.from(element, { opacity: 0, x: 45, duration: .95, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 84%', once: true } }));
    gsap.utils.toArray('.heading-word').filter((word) => !word.closest('.hero')).forEach((word) => gsap.from(word, { opacity: 0, y: 20, rotateX: -55, duration: .7, ease: 'power3.out', delay: (word.textContent.length % 4) * .035, scrollTrigger: { trigger: word.closest('h2'), start: 'top 82%', once: true } }));
    gsap.to('.hero-portraits', { y: -34, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
    gsap.to('.hero .portrait img, .person-image img', { scale: 1.09, ease: 'none', scrollTrigger: { trigger: '.hero, .couple', start: 'top bottom', end: 'bottom top', scrub: 1.2 } });
    gsap.to('.story-seal, .venue-map', { y: -20, ease: 'none', scrollTrigger: { trigger: '.story-seal, .venue-map', start: 'top bottom', end: 'bottom top', scrub: 1 } });
    gsap.utils.toArray('.person-image img').forEach((image) => gsap.fromTo(image, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.05, ease: 'power3.inOut', scrollTrigger: { trigger: image, start: 'top 82%', once: true } }));
    gsap.utils.toArray('.gold-line').forEach((line) => gsap.from(line, { scaleX: 0, transformOrigin: 'left center', duration: .8, ease: 'power3.out', scrollTrigger: { trigger: line, start: 'top 86%', once: true } }));
    gsap.from('.event-card', { opacity: 0, y: 32, stagger: .18, duration: .78, ease: 'power3.out', scrollTrigger: { trigger: '.event-list', start: 'top 80%', once: true } });
    gsap.to('.mandala', { rotation: 360, duration: 75, repeat: -1, ease: 'none' });
    gsap.to('.venue-map .map-pin, .venue-map .location-pin', { y: -5, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.hero-orbit', { rotation: 12, duration: 18, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.closing-rays', { rotation: -18, duration: 28, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }

  const ceremony = new Date('2026-12-05T18:15:00+05:30').getTime();
  const timer = $('#timer');
  const timerNote = $('#timerNote');
  const previousValues = {};
  const updateCountdown = () => {
    const remaining = ceremony - Date.now();
    if (remaining <= 0) {
      timer?.classList.add('is-complete');
      if (timerNote) timerNote.textContent = getText('countdownComplete');
      $$('[data-unit]').forEach((element) => { element.textContent = formatDigits('0'); });
      return;
    }
    const values = { days: Math.floor(remaining / 86400000), hours: Math.floor((remaining / 3600000) % 24), minutes: Math.floor((remaining / 60000) % 60), seconds: Math.floor((remaining / 1000) % 60) };
    Object.entries(values).forEach(([key, value]) => {
      const element = $(`[data-unit="${key}"]`);
      if (!element) return;
      const nextValue = formatDigits(String(value).padStart(2, '0'));
      if (previousValues[key] !== undefined && previousValues[key] !== nextValue && window.gsap && !prefersReduced) gsap.fromTo(element, { y: -7, opacity: .35 }, { y: 0, opacity: 1, duration: .3, ease: 'power2.out', overwrite: true });
      element.textContent = nextValue;
      previousValues[key] = nextValue;
    });
  };
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  const video = $('#weddingVideo');
  const playButton = $('#videoPlay');
  playButton?.addEventListener('click', () => { if (!video) return; if (video.paused) video.play().catch(() => {}); else video.pause(); });
  video?.addEventListener('play', updateVideoButton);
  video?.addEventListener('pause', updateVideoButton);

  const musicControl = $('#musicControl');
  musicControl?.addEventListener('click', () => { if (weddingAudio) { weddingAudio.muted = !weddingAudio.muted; updateMusicControl(weddingAudio.muted); } });

  window.addEventListener('pointermove', (event) => {
    const glow = $('.cursor-glow');
    if (glow && !prefersReduced) { glow.style.left = `${event.clientX}px`; glow.style.top = `${event.clientY}px`; }
  }, { passive: true });
})();
