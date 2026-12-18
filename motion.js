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
    matchMedia('(max-width: 720px)').addEventListener('change', () => { menu.open = false; });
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

  // All four positions share the original, server-rendered pepper offer.
  const feature = document.querySelector('.harvest .feature');
  if (feature) {
    const original = [feature.querySelector('.feature-photo'), feature.querySelector('.feature-copy')];
    const slides = [original];
    for (let i = 1; i < 4; i++) {
      const slide = original.map(node => node.cloneNode(true));
      const button = slide[1].querySelector('button:not(:disabled)');
      if (button) button.addEventListener('click', () => original[1].querySelector('button').click());
      slides.push(slide);
    }
    let current = 0;
    feature.setAttribute('aria-roledescription', 'carousel');
    feature.setAttribute('aria-label', 'Featured products');
    feature.setAttribute('aria-live', 'polite');
    feature.dataset.slide = '1';
    function showSlide(step) {
      const previous = slides[current];
      current = (current + step + slides.length) % slides.length;
      feature.dataset.slide = String(current + 1);
      previous.forEach((node, i) => {
        const next = slides[current][i];
        node.replaceWith(next);
        if (!reducedMotion.matches && next.animate) {
          next.animate([{ opacity: .5, transform: 'translateX(' + step * 12 + 'px)' },
            { opacity: 1, transform: 'translateX(0)' }], { duration: 260, easing: 'ease-out' });
        }
      });
    }
    // Let vertical scrolling and pinch zoom stay native.
    let swipe = null;
    feature.addEventListener('pointerdown', event => {
      swipe = event.isPrimary && event.pointerType === 'touch' && !event.target.closest('a,button')
        ? { id: event.pointerId, x: event.clientX, y: event.clientY } : null;
    });
    feature.addEventListener('pointercancel', () => { swipe = null; });
    feature.addEventListener('pointerup', event => {
      if (!swipe || swipe.id !== event.pointerId) return;
      const dx = event.clientX - swipe.x;
      const dy = event.clientY - swipe.y;
      swipe = null;
      if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.5)) showSlide(dx < 0 ? 1 : -1);
    });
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
          const destination = product.querySelector('.product-visual')?.getAttribute('href');
          if (document.getElementById('ng-site-loader') && destination && !destination.startsWith('#')) {
            location.assign(destination);
            return;
          }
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

  // Animate a temporary copy so normal text shaping and emphasis return intact.
  const activeTitles = new Map();
  const titleSegments = window.Intl?.Segmenter && new Intl.Segmenter(undefined, { granularity: 'grapheme' });
  function revealTitle(title) {
    if (activeTitles.has(title) || reducedMotion.matches || !Element.prototype.animate) return;
    const original = [...title.childNodes];
    const copy = title.cloneNode(true);
    const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    const letters = [];
    for (const node of nodes) {
      const fragment = document.createDocumentFragment();
      for (const token of node.data.split(/(\s+)/)) {
        if (!token.trim()) {
          fragment.append(token);
          continue;
        }
        const word = document.createElement('span');
        word.style.whiteSpace = 'nowrap';
        const chars = titleSegments ? Array.from(titleSegments.segment(token), p => p.segment) : Array.from(token);
        for (const char of chars) {
          const glyph = document.createElement('span');
          glyph.textContent = char;
          glyph.style.display = 'inline-block';
          word.append(glyph);
          letters.push(glyph);
        }
        fragment.append(word);
      }
      node.replaceWith(fragment);
    }
    if (!letters.length) return;
    const label = title.getAttribute('aria-label');
    if (label === null) title.setAttribute('aria-label', title.textContent.trim());
    const height = title.offsetHeight;
    title.replaceChildren(...copy.childNodes);
    const restore = () => {
      title.replaceChildren(...original);
      if (label === null) title.removeAttribute('aria-label');
      activeTitles.delete(title);
    };
    // If a tight line would wrap differently, reveal the intact heading instead.
    if (title.offsetHeight !== height || title.scrollWidth > title.clientWidth + 2) {
      restore();
      title.animate([{opacity:0, transform:'translateY(12px)'},{opacity:1, transform:'none'}],
        {duration:620,easing:'cubic-bezier(.22,1,.36,1)'});
      return;
    }
    const stagger = Math.min(18, 330 / Math.max(1, letters.length - 1));
    const animations = letters.map((glyph, i) => glyph.animate(
      [{opacity:0, transform:'translateY(.28em)'}, {opacity:1, transform:'none'}],
      {duration:530, delay:i * stagger, easing:'cubic-bezier(.22,1,.36,1)', fill:'backwards'}
    ));
    activeTitles.set(title, () => animations.forEach(animation => animation.cancel()));
    Promise.allSettled(animations.map(animation => animation.finished)).then(restore);
  }

  const titleObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      titleObserver.unobserve(entry.target);
      const title = entry.target;
      revealTitle(title);
      // Start the copy just before the last letters settle.
      const copy = title.nextElementSibling;
      const paragraphs = copy?.matches('p') ? [copy] :
        title.closest('.story')?.querySelectorAll('.story-copy > p') || [];
      const delay = Math.min(280, 100 + title.textContent.replace(/\s/g, '').length * 7);
      paragraphs.forEach((paragraph, index) => {
        paragraph.style.setProperty('--copy-delay', (delay + index * 65) + 'ms');
        paragraph.classList.add('ng-copy-in');
      });
    }
  }, { threshold: 0.12 });
  document.querySelectorAll('main h1, main h2').forEach(title => {
    if (!title.closest('.hero-carousel')) titleObserver.observe(title);
  });

  // Reveal each element just once. Scrolling back or jumping to a section
  // keeps already-viewed content in its fully visible state.
  function release(element, animate = true) {
    element.removeAttribute('data-motion-pending');
    if (animate) element.classList.add('motion-in');
    revealObserver.unobserve(element);
  }
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) release(entry.target, entry.target.hasAttribute('data-motion-pending'));
      else if (entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? 0)) {
        release(entry.target, false);
      }
    });
  }, { threshold: 0.01 });

  function stage(selector, direction, step = 0) {
    document.querySelectorAll(selector).forEach((element, index) => {
      if (element.closest('.hero-carousel')) return;
      element.dataset.motion = direction;
      element.style.setProperty('--ng-delay', Math.min(index, 3) * step + 'ms');
      const bounds = element.getBoundingClientRect();
      if (bounds.bottom > 0) {
        // Avoid flashing already-visible elements when JS loads or history is restored.
        if (bounds.top >= window.innerHeight) element.setAttribute('data-motion-pending', '');
        revealObserver.observe(element);
      }
    });
  }
  document.addEventListener('focusin', event => {
    const pending = event.target.closest('[data-motion-pending]');
    if (pending) release(pending, false);
  });

  stage('.hero-copy > .button, .hero-copy > .hero-cta-badge', 'rise');
  stage('.hero-pouch', 'art');
  stage('.eyebrow, .footer-banner, .footer-bottom', 'rise');
  stage('.safety-card', 'rise', 75);
  stage('.safety-grid > .button, .safety-note, .social > .shell > .button', 'rise');
  stage('.feature', 'art');
  stage('.story-image', 'art');
  stage('.story-copy > .button', 'rise');
  stage('.review-window, .review-controls', 'rise', 65);
  stage('.catalog-grid > *', 'rise', 55);
  stage('.values-grid > *', 'rise', 55);
  stage('.gallery-tile', 'art', 55);
  stage('.footer-content > *', 'rise', 45);

  reducedMotion.addEventListener('change', event => {
    if (event.matches) {
      titleObserver.disconnect();
      activeTitles.forEach(cancel => cancel());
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

// Frame-synced, time-based damping with a small maximum visual lag.
// The native link stays under the real pointer; only the decorative badge moves.
function ngSmoothBadgeMotion(follower) {
  let x = 0, y = 0, targetX = 0, targetY = 0;
  let frame = null, last = 0, active = false;
  function draw() {
    follower.style.setProperty('--reel-x', x + 'px');
    follower.style.setProperty('--reel-y', y + 'px');
  }
  function tick(now) {
    frame = null;
    const dt = Math.max(1, Math.min(50, now - last));
    last = now;
    const blend = 1 - Math.exp(-dt / 42);
    x += (targetX - x) * blend;
    y += (targetY - y) * blend;
    // Never let a decorative cursor drift so far that a click feels ambiguous.
    const dx = targetX - x, dy = targetY - y, distance = Math.hypot(dx, dy);
    if (distance > 24) {
      x = targetX - dx * 24 / distance;
      y = targetY - dy * 24 / distance;
    } else if (distance < .35) {
      x = targetX;
      y = targetY;
    }
    draw();
    if (x !== targetX || y !== targetY) frame = requestAnimationFrame(tick);
  }
  return {
    move(nextX, nextY) {
      targetX = nextX;
      targetY = nextY;
      if (!active) {
        active = true;
        x = targetX;
        y = targetY;
        draw();
      } else if (frame === null && (x !== targetX || y !== targetY)) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    },
    stop() {
      active = false;
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
    }
  };
}

// Homepage carousel. The leaf and slide share one eight-second clock.
(() => {
  const root = document.querySelector('.hero-carousel');
  if (!root) return;
  const slides = [...root.querySelectorAll('.hero')];
  const controls = root.querySelector('.hero-controls');
  const tracks = [...controls.querySelectorAll('[data-track]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let running = !reduced.matches, visible = true, current = 0, clock, start;
  let outgoing = null, pending = null, fadeTimer = null;
  const fineHover = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
  const follower = document.createElement('span');
  follower.className = 'ng-reel-follower ng-hero-follower';
  follower.setAttribute('aria-hidden', 'true');
  const badge = document.createElement('span');
  badge.className = 'ng-reel-badge';
  follower.append(badge);
  document.body.append(follower);
  const badgeMotion = ngSmoothBadgeMotion(follower);
  let hovering = false, badgeLink = null, x = 0, y = 0;
  function hideBadge() {
    badgeMotion.stop();
    follower.classList.remove('is-visible');
    root.classList.remove('is-hero-hovering');
    if (hovering) {
      hovering = false;
      schedule();
    }
  }
  function setHoverMode() {
    root.classList.toggle('has-floating-cta', fineHover.matches);
    hideBadge();
  }
  setHoverMode();
  function moveBadge(event) {
    if (!fineHover.matches || event.pointerType !== 'mouse') {
      root.classList.remove('has-floating-cta');
      return hideBadge();
    }
    root.classList.add('has-floating-cta');
    if (document.hidden || document.documentElement.classList.contains('ng-loading') ||
        document.querySelector('dialog[open]')) return hideBadge();
    x = event.clientX;
    y = event.clientY;
    const link = document.elementFromPoint(x, y)?.closest('.hero.is-current .hero-cta-badge');
    if (!link || !root.contains(link) || link.matches(':focus-visible')) return hideBadge();
    if (badgeLink !== link) {
      // Use the actual slide's wording; cloned text paths must have their own unique ID.
      const svg = link.querySelector('svg').cloneNode(true);
      const curve = svg.querySelector('defs path');
      curve.id = 'ng-hero-floating-curve';
      svg.querySelectorAll('textPath').forEach(path => path.setAttribute('href', '#' + curve.id));
      badge.replaceChildren(svg);
      badgeLink = link;
    }
    badgeMotion.move(x, y);
    root.classList.add('is-hero-hovering');
    follower.classList.add('is-visible');
    if (!hovering) {
      hovering = true;
      schedule();
    }
  }
  root.addEventListener('pointerover', moveBadge);
  root.addEventListener('pointermove', moveBadge);
  root.addEventListener('pointerleave', hideBadge);
  root.addEventListener('pointercancel', hideBadge);
  document.addEventListener('scroll', () => {
    if (hovering && document.elementFromPoint(x, y)?.closest('.hero.is-current .hero-cta-badge') !== badgeLink) hideBadge();
  }, {passive:true,capture:true});
  document.addEventListener('keydown', hideBadge, true);
  document.addEventListener('visibilitychange', hideBadge);
  window.addEventListener('blur', hideBadge);
  window.addEventListener('resize', hideBadge);
  window.addEventListener('pageshow', hideBadge);
  fineHover.addEventListener('change', setHoverMode);
  function schedule() {
    if (!clock) return;
    if (running && visible && !hovering && !document.hidden && !document.documentElement.classList.contains('ng-loading')) clock.play();
    else clock.pause();
  }
  // Keep the previous slide fully opaque underneath the incoming one. Rapid
  // multiple inputs coalesce to the last requested position instead of flashing.
  function finishFade(event) {
    if (!outgoing || (event && (event.target !== slides[current] || event.propertyName !== 'opacity'))) return;
    clearTimeout(fadeTimer);
    const previous = outgoing;
    previous.classList.remove('is-outgoing');
    outgoing = null;
    fadeTimer = null;
    if (pending !== null) {
      const next = pending;
      pending = null;
      // A queued reversal must start a new fade from the now-hidden slide.
      if (slides[next] === previous && !reduced.matches) void previous.offsetWidth;
      show(next);
    }
  }
  root.addEventListener('transitionend', finishFade);
  const requestedSlide = () => pending ?? current;
  function show(index) {
    const next = (index + slides.length) % slides.length;
    if (outgoing) {
      pending = next;
      return;
    }
    hideBadge();
    clock?.cancel();
    if (next !== current && !reduced.matches) {
      outgoing = slides[current];
      outgoing.classList.add('is-outgoing');
    }
    current = next;
    slides.forEach((slide, i) => {
      slide.inert = i !== current;
      slide.classList.toggle('is-current', i === current);
      if (i === current) tracks[i].setAttribute('aria-current', 'true');
      else tracks[i].removeAttribute('aria-current');
    });
    clock = tracks[current].querySelector('i').animate([
      {transform:'translateX(12%)'}, {transform:'translateX(100%)'}
    ], {duration:8000, fill:'both'});
    clock.onfinish = () => show(current + 1);
    schedule();
    if (outgoing) fadeTimer = setTimeout(finishFade, 1100);
  }
  tracks.forEach((track, i) => { track.onclick = () => show(i); });
  controls.querySelector('.feature-prev').onclick = () => show(requestedSlide() - 1);
  controls.querySelector('.feature-next').onclick = () => show(requestedSlide() + 1);
  root.addEventListener('focusin', event => {
    if (event.target.closest('.hero') || event.target.matches(':focus-visible')) {
      running = false;
      schedule();
    }
  });
  root.addEventListener('focusout', event => {
    if (!root.contains(event.relatedTarget)) {
      running = !reduced.matches;
      schedule();
    }
  });
  controls.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(requestedSlide() + (event.key === 'ArrowRight' ? 1 : -1));
      tracks[requestedSlide()].focus({preventScroll:true});
    }
  });
  root.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') { root.classList.remove('has-floating-cta'); hideBadge(); }
    start = e.isPrimary && e.pointerType === 'touch' && !e.target.closest('button,a')
      ? {id:e.pointerId, x:e.clientX, y:e.clientY} : null;
  });
  root.addEventListener('pointercancel', () => { start = null; });
  root.addEventListener('pointerup', e => {
    if (!start || e.pointerId !== start.id) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) > Math.max(42, 1.5 * Math.abs(dy))) show(requestedSlide() + (dx < 0 ? 1 : -1));
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }).observe(root);
  }
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => {
    running = false;
    if (reduced.matches) finishFade();
    schedule();
  });
  controls.hidden = false;
  show(0);
  if (document.documentElement.classList.contains('ng-loading')) {
    const loaderObserver = new MutationObserver(() => {
      if (!document.documentElement.classList.contains('ng-loading')) {
        loaderObserver.disconnect();
        schedule();
      }
    });
    loaderObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  }
})();

// One cursor-like reel action follows the mouse across the original Instagram cards.
// The card remains the only link; the decorative badge never intercepts input.
(() => {
  const grids = [...document.querySelectorAll('.social-grid')];
  if (!grids.length) return;
  const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
  const follower = document.createElement('span');
  follower.className = 'ng-reel-follower';
  follower.setAttribute('aria-hidden', 'true');
  follower.innerHTML = `<span class="ng-reel-badge"><svg viewBox="0 0 128 128" aria-hidden="true" focusable="false">
    <defs><path id="ng-reel-label-curve" d="M15 64a49 49 0 1 1 98 0a49 49 0 1 1-98 0"/></defs>
    <circle class="ng-reel-badge-dash" cx="64" cy="64" r="34.5"/>
    <g class="ng-reel-badge-lettering">
      <text textLength="135" lengthAdjust="spacing"><textPath href="#ng-reel-label-curve" startOffset="25%" text-anchor="middle">watch reel now.</textPath></text>
      <text textLength="135" lengthAdjust="spacing"><textPath href="#ng-reel-label-curve" startOffset="75%" text-anchor="middle">watch reel now.</textPath></text>
    </g>
    <path class="ng-reel-badge-arrow" d="M53 64h22M66 55l9 9-9 9"/>
  </svg></span>`;
  document.body.append(follower);
  const badgeMotion = ngSmoothBadgeMotion(follower);

  let active = null, x = 0, y = 0;
  function hide() {
    badgeMotion.stop();
    active?.classList.remove('has-reel-follower');
    active = null;
    follower.classList.remove('is-visible');
  }
  function move(event) {
    if (!enabled.matches || event.pointerType !== 'mouse' || event.buttons ||
        document.hidden || document.documentElement.classList.contains('ng-loading') || document.querySelector('dialog[open]')) return hide();
    const tile = event.target instanceof Element && event.target.closest('.social-grid .gallery-tile');
    if (!tile) return hide();
    // Raw pointer coordinates still determine the active card and click target.
    x = event.clientX;
    y = event.clientY;
    badgeMotion.move(x, y);
    if (tile !== active) {
      active?.classList.remove('has-reel-follower');
      active = tile;
      active.classList.add('has-reel-follower');
    }
    follower.classList.add('is-visible');
  }
  function checkPosition() {
    if (active && document.elementFromPoint(x,y)?.closest('.social-grid .gallery-tile') !== active) hide();
  }
  grids.forEach(grid => {
    grid.addEventListener('pointerover', move);
    grid.addEventListener('pointermove', move);
    grid.addEventListener('pointerleave', hide);
    grid.addEventListener('pointercancel', hide);
  });
  document.addEventListener('scroll', checkPosition, {passive:true,capture:true});
  document.addEventListener('keydown', hide, true);
  document.addEventListener('visibilitychange', hide);
  window.addEventListener('blur', hide);
  window.addEventListener('resize', hide);
  window.addEventListener('pageshow', hide);
  enabled.addEventListener('change', hide);
})();
