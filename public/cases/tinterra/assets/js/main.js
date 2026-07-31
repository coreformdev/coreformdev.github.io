(() => {
  const root = document.documentElement;
  const topbar = document.querySelector('[data-topbar]');
  const progress = document.querySelector('.page-progress span');
  const menu = document.querySelector('.menu-panel');
  const menuToggle = document.querySelector('.menu-toggle');
  const menuClose = document.querySelector('.menu-panel__close');
  const menuBackdrop = document.querySelector('.menu-panel__bg');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.querySelector('.hero');
  const preloader = document.querySelector('[data-preloader]');
  const preloaderValue = document.querySelector('[data-preloader-value]');
  const projectModal = document.querySelector('[data-project-modal]');
  const projectModalOpen = document.querySelector('[data-project-modal-open]');
  const projectModalClose = [...document.querySelectorAll('[data-project-modal-close]')];
  const projectForm = document.querySelector('[data-project-form]');
  const projectFormStatus = document.querySelector('[data-project-form-status]');
  const partnerModal = document.querySelector('[data-partner-modal]');
  const partnerModalOpen = document.querySelector('[data-partner-modal-open]');
  const partnerModalClose = [...document.querySelectorAll('[data-partner-modal-close]')];
  const partnerForm = document.querySelector('[data-partner-form]');
  const partnerFormStatus = document.querySelector('[data-partner-form-status]');
  let projectModalLastFocus = null;
  let partnerModalLastFocus = null;


  const preventHangingPrepositions = (scope = document.body) => {
    if (!scope) return;
    const shortWords = /(^|[\s(«„"—–-])((?:а|без|в|во|для|до|за|и|из|к|ко|на|над|не|ни|но|о|об|от|по|под|при|про|с|со|у|через))[ \t]+(?=\S)/giu;
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || !node.nodeValue?.trim()) return NodeFilter.FILTER_REJECT;
        if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA'].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      let value = node.nodeValue;
      let previous = '';
      while (value !== previous) {
        previous = value;
        value = value.replace(shortWords, '$1$2\u00a0');
      }
      node.nodeValue = value;
    });
  };
  preventHangingPrepositions();


  let preloaderProgress = 0;
  let preloaderDone = false;
  let preloaderRaf = 0;
  const preloaderStartedAt = performance.now();
  const paintPreloader = (value) => {
    const clamped = Math.max(0, Math.min(100, value));
    root.style.setProperty('--preload-progress', clamped.toFixed(2));
    if (preloaderValue) preloaderValue.textContent = `${Math.round(clamped)}%`;
  };
  const hidePreloader = () => {
    if (!preloader || preloaderDone) return;
    preloaderDone = true;
    paintPreloader(100);
    window.setTimeout(() => {
      preloader.classList.add('is-hidden');
      document.body.classList.remove('preload-lock');
      window.setTimeout(() => {
        document.body.classList.add('hero-enter');
      }, reduceMotion ? 0 : 840);
      window.setTimeout(() => preloader.remove(), 900);
    }, reduceMotion ? 110 : 340);
  };
  const tickPreloader = () => {
    if (preloaderDone) return;
    const target = document.readyState === 'complete' ? 100 : 80;
    const speed = document.readyState === 'complete' ? .075 : .018;
    preloaderProgress += (target - preloaderProgress) * speed;
    if (target === 80 && preloaderProgress > 78.6) preloaderProgress = 78.6;
    paintPreloader(preloaderProgress);
    if (document.readyState === 'complete' && preloaderProgress >= 99.2) {
      const elapsed = performance.now() - preloaderStartedAt;
      const delay = Math.max(0, (reduceMotion ? 450 : 1850) - elapsed);
      window.setTimeout(hidePreloader, delay);
      return;
    }
    preloaderRaf = window.requestAnimationFrame(tickPreloader);
  };
  if (preloader) {
    paintPreloader(0);
    preloaderRaf = window.requestAnimationFrame(tickPreloader);
    window.addEventListener('load', () => {
      window.cancelAnimationFrame(preloaderRaf);
      preloaderRaf = window.requestAnimationFrame(tickPreloader);
    }, { once: true });
  }

  let menuUnlockTimer = 0;
  const setMenu = (open) => {
    window.clearTimeout(menuUnlockTimer);
    menu.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));

    if (open) {
      document.body.classList.add('menu-open');
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => menu.classList.add('is-open'));
      });
      return;
    }

    menu.classList.remove('is-open');
    menuUnlockTimer = window.setTimeout(() => {
      document.body.classList.remove('menu-open');
    }, 1140);
  };

  menuToggle?.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  menuClose?.addEventListener('click', () => setMenu(false));
  menuBackdrop?.addEventListener('click', () => setMenu(false));
  // Close the mobile menu synchronously before the browser follows the anchor.
  // Native hash navigation is more reliable on iOS than scrollIntoView while body is locked.
  menu?.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      window.clearTimeout(menuUnlockTimer);
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
      menuToggle?.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    });
  });
  const setProjectModal = (open) => {
    if (!projectModal) return;
    if (open) {
      projectModalLastFocus = document.activeElement;
      setMenu(false);
      projectModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('project-modal-open');
      window.requestAnimationFrame(() => {
        projectModal.classList.add('is-open');
        window.setTimeout(() => projectModal.querySelector('input')?.focus(), reduceMotion ? 0 : 180);
      });
      return;
    }
    projectModal.classList.remove('is-open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('project-modal-open');
    projectModalLastFocus?.focus?.();
  };

  projectModalOpen?.addEventListener('click', () => setProjectModal(true));
  projectModalClose.forEach((button) => button.addEventListener('click', () => setProjectModal(false)));
  projectModal?.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const focusable = [...projectModal.querySelectorAll('button, input, a[href], [tabindex]:not([tabindex="-1"])')].filter((item) => !item.disabled);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });


  const setPartnerModal = (open) => {
    if (!partnerModal) return;
    if (open) {
      partnerModalLastFocus = document.activeElement;
      setMenu(false);
      setProjectModal(false);
      partnerModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('partner-modal-open');
      window.requestAnimationFrame(() => {
        partnerModal.classList.add('is-open');
        window.setTimeout(() => partnerModal.querySelector('input')?.focus(), reduceMotion ? 0 : 180);
      });
      return;
    }
    partnerModal.classList.remove('is-open');
    partnerModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('partner-modal-open');
    partnerModalLastFocus?.focus?.();
  };

  partnerModalOpen?.addEventListener('click', () => setPartnerModal(true));
  partnerModalClose.forEach((button) => button.addEventListener('click', () => setPartnerModal(false)));
  partnerModal?.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const focusable = [...partnerModal.querySelectorAll('button, input, a[href], [tabindex]:not([tabindex="-1"])')].filter((item) => !item.disabled);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  projectForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = [...projectForm.querySelectorAll('input[required]')];
    let valid = true;
    fields.forEach((field) => {
      const empty = !field.value.trim();
      field.classList.toggle('is-invalid', empty);
      if (empty) valid = false;
    });
    if (!valid) {
      if (projectFormStatus) projectFormStatus.textContent = 'Заполните, пожалуйста, оба поля.';
      fields.find((field) => !field.value.trim())?.focus();
      return;
    }
    if (projectFormStatus) projectFormStatus.textContent = 'Спасибо! Заявка подготовлена — мы свяжемся с вами.';
    projectForm.reset();
  });
  projectForm?.querySelectorAll('input').forEach((field) => field.addEventListener('input', () => {
    field.classList.remove('is-invalid');
    if (projectFormStatus) projectFormStatus.textContent = '';
  }));


  partnerForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = [...partnerForm.querySelectorAll('input[required]')];
    let valid = true;
    fields.forEach((field) => {
      const empty = !field.value.trim();
      field.classList.toggle('is-invalid', empty);
      if (empty) valid = false;
    });
    if (!valid) {
      if (partnerFormStatus) partnerFormStatus.textContent = 'Заполните, пожалуйста, все поля.';
      fields.find((field) => !field.value.trim())?.focus();
      return;
    }
    if (partnerFormStatus) partnerFormStatus.textContent = 'Спасибо! Мы свяжемся с вами и обсудим партнёрство.';
    partnerForm.reset();
  });
  partnerForm?.querySelectorAll('input').forEach((field) => field.addEventListener('input', () => {
    field.classList.remove('is-invalid');
    if (partnerFormStatus) partnerFormStatus.textContent = '';
  }));

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (partnerModal?.classList.contains('is-open')) {
      setPartnerModal(false);
      return;
    }
    if (projectModal?.classList.contains('is-open')) {
      setProjectModal(false);
      return;
    }
    setMenu(false);
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -7% 0px' });

  document.querySelectorAll('.reveal, .manifest-line').forEach((item) => revealObserver.observe(item));

  const storyVideos = [...document.querySelectorAll('.story-card__video')];
  storyVideos.forEach((video) => {
    video.muted = true;
    const startVideo = () => video.play().catch(() => {});
    if (video.readyState >= 2) startVideo();
    else video.addEventListener('canplay', startVideo, { once: true });
  });

  const parallaxLayers = [...document.querySelectorAll('[data-parallax]')];
  let ticking = false;
  const updateScroll = () => {
    const scrollTop = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progress.style.transform = `scaleX(${Math.min(1, scrollTop / max)})`;
    topbar?.classList.toggle('is-scrolled', scrollTop > 80);

    if (hero) {
      const heroRange = Math.max(1, hero.offsetHeight - window.innerHeight);
      const heroProgress = Math.min(1, Math.max(0, scrollTop / heroRange));
      root.style.setProperty('--hero-progress', heroProgress.toFixed(4));
    }

    if (!reduceMotion) {
      parallaxLayers.forEach((layer) => {
        const parent = layer.parentElement;
        const rect = parent.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
        const speed = Number(layer.dataset.parallax || 0);
        let offsetY = centerOffset * speed;

        // Keep the oversized story image covering the section at all times.
        // Without this clamp, parallax can expose the dark parent background
        // as a horizontal strip between the second and third screens.
        if (layer.classList.contains('story-card__media')) {
          const overflow = Math.max(0, (layer.offsetHeight - parent.clientHeight) / 2 - 1);
          offsetY = Math.max(-overflow, Math.min(overflow, offsetY));
        }

        layer.style.transform = `translate3d(0, ${offsetY}px, 0)`;
      });
    }
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScroll);
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener('resize', updateScroll);
  updateScroll();


  const manifestHeading = document.querySelector('.manifest__heading');
  const manifestTitle = manifestHeading?.querySelector('h2');
  const manifestWhere = document.querySelector('.manifest__where');
  const manifestStack = document.querySelector('.manifest-stack');
  const manifestCards = manifestStack ? [...manifestStack.querySelectorAll('.manifest-card')] : [];

  const desktopManifestLayout = [
    { x: -6, y: 44, rotate: 3.4, factor: 1.0, rx: .30, ry: .42 },
    { x: 246, y: 0, rotate: 7.8, factor: .62, rx: .20, ry: .24 }
  ];

  const getManifestLineRects = () => {
    if (!manifestTitle) return [];
    const range = document.createRange();
    range.selectNodeContents(manifestTitle);
    const rects = [...range.getClientRects()].filter((rect) => rect.width > 1 && rect.height > 1);
    range.detach?.();
    return rects;
  };

  const useManifestFlowLayout = (enabled) => {
    if (!manifestStack) return;
    manifestStack.classList.toggle('is-flow-layout', enabled);
    if (enabled) {
      manifestStack.style.removeProperty('left');
      manifestStack.style.removeProperty('top');
    }
  };

  const placeManifestStack = () => {
    if (!manifestHeading || !manifestTitle || !manifestWhere || !manifestStack) return;

    /* Phones/tablets already use the established responsive layout. */
    if (window.innerWidth <= 1050) {
      useManifestFlowLayout(false);
      manifestStack.style.removeProperty('left');
      manifestStack.style.removeProperty('top');
      return;
    }

    /* Measure the original desktop composition first. */
    useManifestFlowLayout(false);
    manifestStack.style.removeProperty('left');
    manifestStack.style.removeProperty('top');

    const headingRect = manifestHeading.getBoundingClientRect();
    const wordRect = manifestWhere.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const desiredTop = wordRect.top - headingRect.top - 74;
    const stackTop = headingRect.top + desiredTop;
    const stackBottom = stackTop + manifestStack.offsetHeight;

    const relevantLineRects = getManifestLineRects().filter((rect) => (
      rect.bottom > stackTop + 10 && rect.top < stackBottom - 10
    ));
    const textRight = Math.max(
      wordRect.right,
      ...relevantLineRects.map((rect) => rect.right)
    );

    /* Keep a real gap after the rendered text. A small part of the cards may
       leave the right edge, but never enough to hide the composition. */
    const desiredLeft = textRight - headingRect.left + 34;
    const allowedOverflow = Math.min(96, Math.max(54, viewportWidth * .055));
    const latestSafeLeft = viewportWidth - headingRect.left - manifestStack.offsetWidth + allowedOverflow;

    if (desiredLeft > latestSafeLeft) {
      useManifestFlowLayout(true);
      return;
    }

    manifestStack.style.left = `${Math.max(0, desiredLeft)}px`;
    manifestStack.style.top = `${desiredTop}px`;
  };

  const getManifestLayout = () => {
    if (!manifestStack || !manifestCards.length) return desktopManifestLayout;

    if (!manifestStack.classList.contains('is-flow-layout') && window.innerWidth > 1050) {
      return desktopManifestLayout;
    }

    const stackWidth = manifestStack.clientWidth;
    const cardWidth = manifestCards[0].offsetWidth;
    const mobile = window.innerWidth <= 760;
    const overlap = mobile ? 0 : cardWidth * .10;
    const mobileGap = mobile ? 10 : 0;
    const pairWidth = cardWidth * 2 - overlap + mobileGap;
    const startX = Math.max(0, (stackWidth - pairWidth) / 2);
    const companionX = Math.min(
      stackWidth - cardWidth,
      startX + cardWidth - overlap + mobileGap
    );
    const compact = window.innerWidth <= 520;

    return [
      { x: startX, y: compact ? 46 : 58, rotate: mobile ? -2.2 : -3.2, factor: .30, rx: .10, ry: .12 },
      { x: companionX, y: 0, rotate: mobile ? 3.2 : 5.2, factor: .22, rx: .08, ry: .10 }
    ];
  };

  const applyManifestCards = (offsetX = 0, offsetY = 0) => {
    const flowLayout = manifestStack?.classList.contains('is-flow-layout');
    const manifestLayout = getManifestLayout();
    manifestCards.forEach((card, index) => {
      const cfg = manifestLayout[index] || manifestLayout[0];
      const safeOffsetX = flowLayout ? 0 : offsetX;
      const safeOffsetY = flowLayout ? 0 : offsetY;
      const x = cfg.x + safeOffsetX * cfg.factor;
      const y = cfg.y + safeOffsetY * cfg.factor;
      const rx = -safeOffsetY * cfg.rx;
      const ry = safeOffsetX * cfg.ry;
      card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${cfg.rotate}deg) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });
  };

  const refreshManifestLayout = () => {
    placeManifestStack();
    applyManifestCards();
  };

  window.addEventListener('resize', refreshManifestLayout);
  window.addEventListener('load', refreshManifestLayout);
  document.fonts?.ready.then(refreshManifestLayout);
  refreshManifestLayout();

  if (manifestStack && manifestCards.length && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let manifestFrame = 0;

    const animateManifest = () => {
      currentX += (targetX - currentX) * .065;
      currentY += (targetY - currentY) * .065;
      applyManifestCards(currentX, currentY);
      const moving = Math.abs(targetX - currentX) > .08 || Math.abs(targetY - currentY) > .08;
      if (moving) {
        manifestFrame = window.requestAnimationFrame(animateManifest);
      } else {
        currentX = targetX;
        currentY = targetY;
        applyManifestCards(currentX, currentY);
        manifestFrame = 0;
      }
    };

    const startManifestAnimation = () => {
      if (!manifestFrame) manifestFrame = window.requestAnimationFrame(animateManifest);
    };

    manifestStack.addEventListener('pointermove', (event) => {
      if (manifestStack.classList.contains('is-flow-layout')) return;
      const rect = manifestStack.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - .5;
      const py = (event.clientY - rect.top) / rect.height - .5;
      targetX = Math.max(-14, Math.min(14, px * 14));
      targetY = Math.max(-10, Math.min(10, py * 10));
      startManifestAnimation();
    }, { passive: true });

    const resetManifestMotion = () => {
      targetX = 0;
      targetY = 0;
      startManifestAnimation();
    };

    manifestStack.addEventListener('pointerleave', resetManifestMotion);
    manifestStack.addEventListener('pointercancel', resetManifestMotion);
  }


  const paletteButtons = [...document.querySelectorAll('.palette-switcher__item')];
  const colorWash = document.querySelector('[data-color-wash]');
  const landscapeImage = document.querySelector('[data-landscape-image]');
  const polaroid = document.querySelector('[data-polaroid]');
  const polaroidWash = document.querySelector('[data-polaroid-wash]');
  const polaroidImage = document.querySelector('[data-polaroid-image]');
  const place = document.querySelector('[data-place]');
  const flag = document.querySelector('[data-flag]');
  const coords = document.querySelector('[data-coordinates]');
  const colorName = document.querySelector('[data-color-name]');
  const paletteCode = document.querySelector('[data-palette-code]');
  const paletteName = document.querySelector('[data-palette-name]');

  if (polaroid && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let polaroidFrame = 0;

    const applyPolaroid = (x = 0, y = 0) => {
      polaroid.style.setProperty('--polaroid-x', `${x.toFixed(2)}px`);
      polaroid.style.setProperty('--polaroid-y', `${y.toFixed(2)}px`);
      polaroid.style.setProperty('--polaroid-rx', `${(-y * 0.36).toFixed(2)}deg`);
      polaroid.style.setProperty('--polaroid-ry', `${(x * 0.45).toFixed(2)}deg`);
    };

    const animatePolaroid = () => {
      currentX += (targetX - currentX) * .065;
      currentY += (targetY - currentY) * .065;
      applyPolaroid(currentX, currentY);
      const moving = Math.abs(targetX - currentX) > .08 || Math.abs(targetY - currentY) > .08;
      if (moving) {
        polaroidFrame = window.requestAnimationFrame(animatePolaroid);
      } else {
        currentX = targetX;
        currentY = targetY;
        applyPolaroid(currentX, currentY);
        polaroidFrame = 0;
      }
    };

    const startPolaroidAnimation = () => {
      if (!polaroidFrame) polaroidFrame = window.requestAnimationFrame(animatePolaroid);
    };

    polaroid.addEventListener('pointermove', (event) => {
      const rect = polaroid.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - .5;
      const py = (event.clientY - rect.top) / rect.height - .5;
      targetX = Math.max(-14, Math.min(14, px * 14));
      targetY = Math.max(-10, Math.min(10, py * 10));
      startPolaroidAnimation();
    }, { passive: true });

    const resetPolaroid = () => {
      targetX = 0;
      targetY = 0;
      startPolaroidAnimation();
    };

    polaroid.addEventListener('pointerleave', resetPolaroid);
    polaroid.addEventListener('pointercancel', resetPolaroid);
    applyPolaroid();
  }

  const swapCoordinateImages = (source, altText = '') => {
    if (!source) return;
    const targets = [landscapeImage, polaroidImage].filter(Boolean);
    if (!targets.length || targets.every((image) => image.getAttribute('src') === source)) {
      if (polaroidImage && altText) polaroidImage.alt = altText;
      return;
    }

    targets.forEach((image) => image.classList.add('is-changing'));
    const preload = new Image();
    preload.onload = () => {
      targets.forEach((image) => {
        image.src = source;
        if (image === polaroidImage && altText) image.alt = altText;
      });
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => targets.forEach((image) => image.classList.remove('is-changing')));
      });
    };
    preload.onerror = () => targets.forEach((image) => image.classList.remove('is-changing'));
    preload.src = source;
  };

  const applyPalette = (button, { updateActive = true } = {}) => {
    if (!button) return;
    if (updateActive) {
      paletteButtons.forEach((item) => {
        item.classList.remove('is-active');
        item.setAttribute('aria-pressed', 'false');
      });
      button.classList.add('is-active');
      button.setAttribute('aria-pressed', 'true');
    }

    const color = button.dataset.color || 'transparent';
    swapCoordinateImages(button.dataset.image || '', button.dataset.imageAlt || '');
    if (colorWash) colorWash.style.background = color;
    if (polaroidWash) polaroidWash.style.background = color;

    const imageFilter = button.dataset.filter || 'none';
    if (landscapeImage) landscapeImage.style.filter = imageFilter;
    if (polaroidImage) polaroidImage.style.filter = imageFilter;

    if (place) place.textContent = button.dataset.place || '';
    if (flag) {
      const flagSrc = button.dataset.flag || '';
      if (flagSrc) {
        flag.src = flagSrc;
        flag.alt = button.dataset.flagAlt || '';
        flag.style.display = '';
      } else {
        flag.removeAttribute('src');
        flag.alt = '';
        flag.style.display = 'none';
      }
    }
    if (coords) coords.textContent = button.dataset.coordinates || '';
    if (colorName) colorName.textContent = button.dataset.name || '';
    if (paletteCode) paletteCode.textContent = button.dataset.code || '';
    if (paletteName) paletteName.textContent = button.dataset.name || '';
  };

  paletteButtons.forEach((button) => {
    button.addEventListener('click', () => {
      applyPalette(button);
      window.requestAnimationFrame(() => button.blur());
    });
  });

  // Synchronize the initially active palette item immediately. This prevents
  // the former default green wash/filter from flashing before the first click.
  applyPalette(document.querySelector('.palette-switcher__item.is-active'), { updateActive: false });

  const products = [
    {
      number: '3.0',
      kicker: 'ГЛУБОКОМАТОВАЯ',
      title: 'VERTICE 3.0',
      description: 'Краска для&nbsp;стен и&nbsp;потолков с&nbsp;глубоким матовым финишем.<br>Мягко рассеивает свет и&nbsp;делает цвет визуально насыщеннее.',
      finish: 'Глубокоматовый',
      use: 'Стены · потолки',
      image: 'assets/images/vertice-3.png',
      alt: 'Краска TINT TERRA Vertice 3.0',
      bg: '#172345',
      tabBg: '#172345'
    },
    {
      number: '7.0',
      kicker: 'PROFESSIONAL · МАТОВАЯ',
      title: 'VERTICE 7.0',
      description: 'Высокоукрывистая моющаяся краска для интерьерных стен. Благородная матовость, стойкость к ежедневной эксплуатации и точная передача сложных оттенков.',
      finish: 'Матовый',
      use: 'Стены · общественные пространства',
      image: 'assets/images/vertice-7.png',
      alt: 'Краска TINT TERRA Vertice 7.0 Professional',
      bg: '#103425',
      tabBg: '#103425'
    },
    {
      number: '20.0',
      kicker: 'PROFESSIONAL · ПОЛУМАТОВАЯ',
      title: 'VERTICE 20.0',
      description: 'Особопрочная полуматовая моющаяся краска для поверхностей, к которым прикасаются каждый день. Выразительный деликатный блеск и высокая износостойкость.',
      finish: 'Полуматовый',
      use: 'Мебель · двери · активные зоны',
      image: 'assets/images/vertice-20.png',
      alt: 'Краска TINT TERRA Vertice 20.0 Professional',
      bg: '#4a2322',
      tabBg: '#4a2322'
    }
  ];

  const stage = document.querySelector('[data-product-stage]');
  const productTabs = [...document.querySelectorAll('[data-product]')];
  const productTabsPanel = document.querySelector('.product-tabs');
  const productKicker = document.querySelector('[data-product-kicker]');
  const productTitle = document.querySelector('[data-product-title]');
  const productDescription = document.querySelector('[data-product-description]');
  const productFinish = document.querySelector('[data-product-finish]');
  const productUse = document.querySelector('[data-product-use]');
  const productImage = document.querySelector('[data-product-image]');

  const setProduct = (index) => {
    const item = products[index];
    if (!item || !stage) return;
    productTabsPanel?.style.setProperty('--product-tab-active', item.tabBg || item.bg);
    productTabs.forEach((tab, tabIndex) => {
      const active = tabIndex === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    stage.classList.add('is-changing');
    window.setTimeout(() => {
      stage.style.setProperty('--product-bg', item.bg);
      stage.dataset.index = String(index);
      productKicker.textContent = item.kicker;
      productTitle.innerHTML = item.title;
      productDescription.innerHTML = item.description;
      productFinish.textContent = item.finish;
      productUse.textContent = item.use;
      productImage.src = item.image;
      productImage.alt = item.alt;
      preventHangingPrepositions(stage);
      stage.classList.remove('is-changing');
    }, 280);
  };

  productTabs.forEach((tab) => tab.addEventListener('click', () => setProduct(Number(tab.dataset.product))));

  const scrollTopButtons = document.querySelectorAll('[data-scroll-top]');
  scrollTopButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  // Smooth cursor-responsive depth for the hero image and expedition card.
  // Values are eased in JS so the layers never snap when the pointer leaves
  // the viewport or when the full-screen menu covers the hero.
  if (hero && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let pointerFrame = 0;

    const animatePointer = () => {
      currentX += (targetX - currentX) * .075;
      currentY += (targetY - currentY) * .075;
      root.style.setProperty('--mouse-x', currentX.toFixed(4));
      root.style.setProperty('--mouse-y', currentY.toFixed(4));

      const moving = Math.abs(targetX - currentX) > .0005 || Math.abs(targetY - currentY) > .0005;
      if (moving) {
        pointerFrame = window.requestAnimationFrame(animatePointer);
      } else {
        currentX = targetX;
        currentY = targetY;
        root.style.setProperty('--mouse-x', currentX.toFixed(4));
        root.style.setProperty('--mouse-y', currentY.toFixed(4));
        pointerFrame = 0;
      }
    };

    const startPointerAnimation = () => {
      if (!pointerFrame) pointerFrame = window.requestAnimationFrame(animatePointer);
    };

    hero.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      targetX = Math.max(-.5, Math.min(.5, (event.clientX - rect.left) / rect.width - .5));
      targetY = Math.max(-.5, Math.min(.5, event.clientY / window.innerHeight - .5));
      startPointerAnimation();
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      startPointerAnimation();
    });

    menuToggle?.addEventListener('click', () => {
      targetX = 0;
      targetY = 0;
      startPointerAnimation();
    });
  }
})();
