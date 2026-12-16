// Shared by the homepage, dialogs and dynamically added WooCommerce controls.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(any-hover: hover)');
  const segmenter = window.Intl?.Segmenter && new Intl.Segmenter(undefined, { granularity: 'grapheme' });

  function roll(event) {
    const button = event.target.closest('.site-header nav a, .button, .wp-element-button, .wc-block-components-button');
    if (!button || reduced.matches || !Element.prototype.animate ||
        button.matches(':disabled, .disabled, .loading, [aria-disabled="true"]')) return;
    if (event.type === 'pointerover') {
      if (!hover.matches || event.pointerType === 'touch' || button.contains(event.relatedTarget)) return;
    } else if (!button.matches(':focus-visible')) return;

    const label = button.querySelector('.wc-block-components-button__text') || button;
    const original = label.firstChild;
    if (label.childNodes.length !== 1 || original.nodeType !== Node.TEXT_NODE) return;
    const text = original.data.trim();
    if (!text || label.scrollHeight > label.clientHeight + 1) return;
    const letters = segmenter ? Array.from(segmenter.segment(text), part => part.segment) : Array.from(text);
    const strip = document.createElement('span');
    strip.className = 'ng-roll';
    const glyphs = [];
    let word;
    for (const letter of letters) {
      if (/\s/.test(letter)) {
        word = null;
        strip.append(letter);
        continue;
      }
      if (!word) {
        word = document.createElement('span');
        strip.append(word);
      }
      const cell = document.createElement('span');
      const glyph = document.createElement('span');
      glyph.textContent = letter;
      cell.append(glyph);
      word.append(cell);
      glyphs.push(glyph);
    }
    // Keep the real menu text in flow so kerning changes cannot shift nearby links.
    const menuLink = button.matches('.site-header nav a');
    if (menuLink) {
      strip.setAttribute('aria-hidden', 'true');
      label.classList.add('ng-rolling');
      label.append(strip);
    } else {
      original.replaceWith(strip);
    }
    const step = Math.min(24, 240 / Math.max(1, glyphs.length - 1));
    const animations = glyphs.map((glyph, index) => glyph.animate(
      [{transform: 'translateY(0)'}, {transform: 'translateY(-100%)'}],
      {duration: 205, delay: index * step, easing: 'cubic-bezier(.45,0,.25,1)'}
    ));
    const restore = () => {
      if (menuLink) {
        strip.remove();
        label.classList.remove('ng-rolling');
      } else {
        strip.replaceWith(original);
      }
    };
    animations.at(-1).onfinish = restore;
    animations.at(-1).oncancel = restore;
  }
  document.addEventListener('pointerover', roll);
  document.addEventListener('focusin', roll);
})();

(() => {
  if (!document.querySelector('.hero')) return;
  const header = document.querySelector('.site-header');
  const hero = document.querySelector('.hero');

  if (header && 'IntersectionObserver' in window) {
    const headerObserver = new IntersectionObserver(([entry]) => {
      header.classList.toggle('is-scrolled', !entry.isIntersecting);
    }, { threshold: 0.8 });
    if (hero) headerObserver.observe(hero);
  }

  // The links and disclosures continue to work before the script loads.
  const menu = document.querySelector('.mobile-nav');
  if (menu) {
    menu.addEventListener('click', event => {
      if (event.target.closest('a')) menu.open = false;
    });
    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
    document.addEventListener('click', event => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
  }

  // Reuse the catalog's product data and purchase actions in the featured card.
  const feature = document.querySelector('.harvest .feature');
  const alternatives = [...document.querySelectorAll('.catalog-grid [data-spice]:not([data-spice="pepper"])')];
  if (feature && alternatives.length) {
    const photo = feature.querySelector('.feature-photo');
    const copy = feature.querySelector('.feature-copy');
    const slides = [[photo, copy]];
    for (const product of alternatives) {
      const source = product.querySelector('.product-copy');
      const action = source.querySelector('.button');
      const cover = product.querySelector('img').cloneNode();
      cover.className = 'feature-photo';
      cover.alt = source.querySelector('h3').textContent;
      const panel = copy.cloneNode();
      panel.append(source.querySelector('h3').cloneNode(true), source.querySelector('p').cloneNode(true));
      const buy = document.createElement('div');
      buy.className = 'feature-buy';
      const link = action.cloneNode(true);
      if (link.matches('button:not(:disabled)')) {
        link.removeAttribute('data-add');
        link.addEventListener('click', () => action.click());
      }
      buy.append(link);
      const price = source.querySelector('.price');
      if (price) {
        const amount = document.createElement('span');
        amount.className = 'feature-pricing feature-price';
        amount.append(...price.cloneNode(true).childNodes);
        buy.append(amount);
      }
      panel.append(buy);
      panel.inert = true;
      feature.append(panel);
      slides.push([cover, panel]);
    }
    let current = 0;
    feature.setAttribute('aria-label', 'Featured products');
    feature.setAttribute('aria-live', 'polite');
    function showSlide(step) {
      const previous = slides[current];
      current = (current + step + slides.length) % slides.length;
      previous[0].replaceWith(slides[current][0]);
      previous[1].inert = true;
      slides[current][1].inert = false;
    }
    for (const [name, label, step] of [['prev', 'Previous product', -1], ['next', 'Next product', 1]]) {
      const arrow = document.createElement('button');
      arrow.type = 'button';
      arrow.className = 'feature-arrow feature-' + name;
      arrow.setAttribute('aria-label', label);
      arrow.addEventListener('click', () => showSlide(step));
      feature.append(arrow);
    }
  }

  const search = document.querySelector('.nav-search');
  if (search) {
    const input = search.querySelector('input');
    const results = search.querySelector('.nav-results');
    const status = search.querySelector('[role="status"]');
    const products = Array.from(document.querySelectorAll('.catalog-grid .product'));
    function renderMatches() {
      const query = input.value.trim().toLowerCase();
      results.replaceChildren();
      for (const product of products) {
        const name = product.querySelector('h3').textContent;
        const description = product.querySelector('p')?.textContent || '';
        if (!(name + ' ' + description).toLowerCase().includes(query)) continue;
        const item = document.createElement('button');
        item.type = 'button';
        item.textContent = name;
        item.addEventListener('click', () => {
          search.open = false;
          product.tabIndex = -1;
          product.focus({ preventScroll: true });
          product.scrollIntoView({ block: 'center' });
        });
        results.append(item);
      }
      status.textContent = results.childElementCount ? '' : 'No matching products';
    }
    search.addEventListener('toggle', () => {
      if (search.open) {
        renderMatches();
        input.focus();
      }
    });
    input.addEventListener('input', renderMatches);
    search.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        search.open = false;
        search.querySelector('summary').focus();
      } else if (event.target === input && event.key === 'Enter') {
        results.firstElementChild?.click();
      }
    });
    document.addEventListener('click', event => {
      if (!search.contains(event.target)) search.open = false;
    });
    search.addEventListener('focusout', event => {
      if (event.relatedTarget && !search.contains(event.relatedTarget)) search.open = false;
    });
  }

  const tiles = Array.from(document.querySelectorAll('[data-gallery]'));
  const gallery = document.querySelector('.gallery-dialog');
  if (tiles.length && typeof gallery?.showModal === 'function') {
    const image = gallery.querySelector('figure img');
    const caption = gallery.querySelector('figcaption');
    const position = gallery.querySelector('.gallery-position');
    let active = 0;
    let touchStart = null;

    function selectImage(index) {
      active = (index + tiles.length) % tiles.length;
      const tile = tiles[active];
      const description = tile.querySelector('img').alt;
      image.src = tile.href;
      caption.textContent = description;
      position.textContent = (active + 1) + ' of ' + tiles.length;
    }

    tiles.forEach((tile, index) => {
      tile.setAttribute('aria-haspopup', 'dialog');
      tile.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        selectImage(index);
        gallery.showModal();
      });
    });

    gallery.querySelector('[data-gallery-prev]').addEventListener('click', () => selectImage(active - 1));
    gallery.querySelector('[data-gallery-next]').addEventListener('click', () => selectImage(active + 1));
    gallery.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        selectImage(active + (event.key === 'ArrowLeft' ? -1 : 1));
      }
    });

    image.addEventListener('touchstart', event => {
      touchStart = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    image.addEventListener('touchcancel', () => { touchStart = null; });
    image.addEventListener('touchend', event => {
      if (!touchStart) return;
      const touch = event.changedTouches[0];
      const deltaX = touch.clientX - touchStart.clientX;
      const deltaY = touch.clientY - touchStart.clientY;
      touchStart = null;
      if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
        selectImage(active + (deltaX > 0 ? -1 : 1));
      }
    }, { passive: true });
  }

  const ticker = document.querySelector('.quality-ticker');
  if (ticker) {
    const track = ticker.querySelector('.quality-track');
    const repeat = ticker.querySelector('.quality-strip').cloneNode(true);
    const toggle = ticker.querySelector('.quality-toggle');
    repeat.classList.add('quality-repeat');
    repeat.removeAttribute('aria-label');
    repeat.setAttribute('aria-hidden', 'true');
    track.append(repeat);
    ticker.classList.add('is-looping');
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const paused = ticker.classList.toggle('is-paused');
      toggle.setAttribute('aria-label', paused ? 'Resume benefits scroll' : 'Pause benefits scroll');
    });
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reviews = document.querySelector('.reviews');
  const track = reviews?.querySelector('.review-track');
  if (track && track.children.length > 1) {
    const controls = reviews.querySelector('.review-controls');
    let timer, moving = false, reading = false, visible = false;
    controls.hidden = false;
    track.classList.add('ready');
    function activate(active) {
      for (const card of track.children) card.setAttribute('aria-hidden', String(card !== active));
    }
    activate(track.firstElementChild);
    function schedule() {
      clearTimeout(timer);
      if (visible && !document.hidden && !moving && !reading &&
          !reducedMotion.matches && !reviews.querySelector(':focus-visible')) {
        timer = setTimeout(() => slide(1, true), 3000);
      }
    }
    function slide(direction, automatic = false) {
      if (moving) return;
      clearTimeout(timer);
      moving = true;
      const first = track.firstElementChild;
      const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
      const forward = direction > 0;
      const active = forward ? first.nextElementSibling : track.lastElementChild;
      // Keep the trailing preview filled even with just two reviews.
      const extra = (forward ? first : active).cloneNode(true);
      track.append(extra);
      if (!forward) track.prepend(active);
      activate(active);
      const finish = () => {
        if (forward) track.append(first);
        extra.remove();
        moving = false;
        schedule();
      };
      if (reducedMotion.matches || !track.animate) return finish();
      const frames = [{transform:'translateX(0)'}, {transform:'translateX(-' + step + 'px)'}];
      const animation = track.animate(forward ? frames : frames.reverse(), {
        duration: automatic ? 800 : 620,
        easing: 'cubic-bezier(.42,0,.25,1)',
        fill: 'forwards'
      });
      animation.oncancel = finish;
      animation.onfinish = () => {
        // Keep the last frame until the cards are reordered to avoid a flash.
        animation.oncancel = null;
        finish();
        animation.cancel();
      };
    }
    controls.querySelector('[data-review-prev]').onclick = () => slide(-1);
    controls.querySelector('[data-review-next]').onclick = () => slide(1);
    reviews.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        slide(event.key === 'ArrowLeft' ? -1 : 1);
      }
    });
    let start;
    track.addEventListener('pointerdown', event => {
      start = event.clientX;
      track.setPointerCapture(event.pointerId);
      clearTimeout(timer);
    });
    track.addEventListener('pointerup', event => {
      const delta = event.clientX - start;
      if (Math.abs(delta) > 45) slide(delta < 0 ? 1 : -1);
      else schedule();
    });
    track.addEventListener('pointercancel', schedule);
    track.addEventListener('mouseenter', () => { reading = true; schedule(); });
    track.addEventListener('mouseleave', () => { reading = false; schedule(); });
    reviews.addEventListener('focusin', schedule);
    reviews.addEventListener('focusout', () => setTimeout(schedule, 0));
    document.addEventListener('visibilitychange', schedule);
    reducedMotion.addEventListener('change', schedule);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        schedule();
      }).observe(track);
    } else { visible = true; schedule(); }
  }
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const el = entry.target;
      if (entry.isIntersecting) {
        if (!el.hasAttribute('data-motion-pending')) return;
        el.removeAttribute('data-motion-pending');
        el.classList.add('motion-in');
      } else if (entry.boundingClientRect.top >= (entry.rootBounds?.bottom ?? window.innerHeight)) {
        // Re-arm only below the viewport so scrolling back up stays readable.
        el.classList.remove('motion-in');
        el.setAttribute('data-motion-pending', '');
      } else {
        // A jump link or a fast scroll can skip the entire viewport.
        el.removeAttribute('data-motion-pending');
        el.classList.remove('motion-in');
      }
    });
  }, { threshold: 0 });

  function stage(selector, direction, step = 0) {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.dataset.motion = direction;
      element.style.setProperty('--ng-delay', Math.min(index, 3) * step + 'ms');
      const bounds = element.getBoundingClientRect();
      if (bounds.top >= 0) element.setAttribute('data-motion-pending', '');
      revealObserver.observe(element);
    });
  }

  stage('.hero-copy > *', 'rise', 90);
  stage('.hero-pouch', 'art');
  stage('.quality-ticker, .section-intro, .footer-banner, .footer-bottom', 'rise');
  stage('.safety-card', 'rise', 85);
  stage('.safety-grid > .button, .safety-note, .social > .shell > .button', 'rise');
  stage('.feature', 'art');
  stage('.story > div', 'rise', 90);
  stage('.reviews > div', 'rise', 90);
  stage('.catalog-grid > *', 'rise', 65);
  stage('.values-grid > *', 'rise', 65);
  stage('.gallery-tile', 'art', 65);
  stage('.footer-content > *', 'rise', 55);

  reducedMotion.addEventListener('change', event => {
    if (event.matches) {
      revealObserver.disconnect();
      document.querySelectorAll('[data-motion]').forEach(element => {
        element.removeAttribute('data-motion-pending');
        element.classList.remove('motion-in');
      });
    }
  });
})();

// Keep the original poster and avoid third-party requests until playback.
const ngVideoTrigger = document.querySelector('.safety-video button[data-video]');
ngVideoTrigger?.setAttribute('aria-haspopup', 'dialog');
ngVideoTrigger?.addEventListener('click', function () {
  if (document.querySelector('.ng-video-popup')) return;
  const popup = document.createElement('dialog');
  popup.className = 'ng-video-popup';
  popup.setAttribute('aria-label', 'Why FSSAI Matters?');
  const dismiss = document.createElement('button');
  dismiss.type = 'button';
  dismiss.setAttribute('aria-label', 'Close video');
  dismiss.textContent = '\u00d7';
  dismiss.addEventListener('click', () => popup.close());
  popup.addEventListener('click', event => {
    if (event.target === popup) popup.close();
  });
  popup.addEventListener('close', () => {
    popup.querySelector('video')?.pause();
    popup.remove();
    this.focus({ preventScroll: true });
  }, { once: true });
  popup.append(dismiss);
  document.body.append(popup);
  popup.showModal();
  const url = new URL(this.dataset.video, document.baseURI);
  const host = url.hostname.replace(/^(www|m|music)\./, '');
  let id;
  if (host === 'youtu.be') {
    id = url.pathname.slice(1);
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    id = url.pathname === '/watch' ? url.searchParams.get('v')
      : url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];
  }
  if (id && /^[\w-]{11}$/.test(id)) {
    const frame = document.createElement('iframe');
    frame.title = 'Why FSSAI Matters?';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1';
    popup.append(frame);
    return;
  }
  const player = document.createElement('video');
  player.controls = true;
  player.playsInline = true;
  player.setAttribute('aria-label', 'Why FSSAI Matters?');
  player.poster = this.querySelector('img').src;
  player.src = this.dataset.video;
  popup.append(player);
  player.play().catch(() => { /* Native controls remain available. */ });
});

// A decorative mouse follower. The native pointer remains the click target.
(() => {
  if (!document.querySelector('.hero')) return;
  const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const ring = document.createElement('span');
  ring.className = 'ng-cursor';
  ring.setAttribute('aria-hidden', 'true');
  ring.hidden = true;
  let x, y, targetX, targetY, frame, lastTime;

  function hide() {
    ring.hidden = true;
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function follow(time) {
    const ease = 1 - Math.exp(-Math.max(1, time - lastTime) / 55);
    lastTime = time;
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    const settled = Math.hypot(targetX - x, targetY - y) < 0.3;
    if (settled) {
      x = targetX;
      y = targetY;
    }
    ring.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    frame = settled ? 0 : requestAnimationFrame(follow);
  }

  function move(event) {
    if (event.pointerType !== 'mouse' || event.buttons ||
        event.target.closest('input,textarea,select,[contenteditable],iframe,dialog')) return hide();
    targetX = event.clientX;
    targetY = event.clientY;
    ring.classList.toggle('is-link', !!event.target.closest('a[href],button:enabled,summary,[role="button"]'));
    if (ring.hidden) {
      x = targetX;
      y = targetY;
      ring.hidden = false;
    }
    if (!frame) {
      lastTime = performance.now() - 12;
      frame = requestAnimationFrame(follow);
    }
  }

  function sync() {
    hide();
    if (enabled.matches) document.body.append(ring);
    else ring.remove();
    const method = enabled.matches ? 'addEventListener' : 'removeEventListener';
    document[method]('pointermove', move);
    document.documentElement[method]('pointerleave', hide);
    document[method]('pointerdown', hide, true);
    document[method]('keydown', hide, true);
    window[method]('blur', hide);
  }
  enabled.addEventListener('change', sync);
  sync();
})();
