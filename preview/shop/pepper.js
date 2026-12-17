(() => {
  const gallery = document.querySelector('.pack-gallery');
  const views = [...gallery.querySelectorAll('button')];
  const image = gallery.querySelector('.pack-frame img');
  const description = image.alt;
  function select(index) {
    gallery.dataset.view = index;
    image.alt = description + ' — ' + views[index].getAttribute('aria-label');
    views.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  }
  views.forEach((view, index) => {
    view.addEventListener('click', () => select(index));
    view.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + views.length) % views.length;
      select(next);
      views[next].focus();
    });
  });
  const quantity = document.getElementById('pack-count');
  const [minus, plus] = document.querySelectorAll('.pack-count button');
  const total = document.getElementById('bag-price');
  function refresh() {
    minus.disabled = !quantity.valueAsNumber || quantity.valueAsNumber <= 1;
    total.textContent = quantity.validity.valid ? '₹ ' + (quantity.valueAsNumber * 199).toLocaleString('en-IN') : '—';
  }
  quantity.addEventListener('input', refresh);
  quantity.addEventListener('change', () => {
    if (!quantity.validity.valid) quantity.value = 1;
    refresh();
  });
  minus.addEventListener('click', () => { quantity.stepDown(); refresh(); });
  plus.addEventListener('click', () => { quantity.stepUp(); refresh(); });
  refresh();
})();
