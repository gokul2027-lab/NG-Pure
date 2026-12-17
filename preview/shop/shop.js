(() => {
  const grid = document.querySelector('.catalog-grid');
  const cards = Array.from(grid.querySelectorAll('.product'));
  const query = document.getElementById('shop-query');
  const toggle = document.querySelector('.shop-filter');
  const panel = document.getElementById('filters');
  const pack = document.getElementById('pack');
  const order = document.getElementById('shop-order');
  const count = document.getElementById('shop-count');
  const reset = document.getElementById('shop-reset');
  const name = card => card.querySelector('h3').textContent;
  function filter() {
    const term = query.value.trim().toLowerCase();
    let total = 0;
    for (const card of cards) {
      const text = name(card) + ' ' + card.querySelector('p').textContent;
      card.hidden = !text.toLowerCase().includes(term) || (pack.checked && !/\b100\s*g\b/i.test(text));
      if (!card.hidden) total++;
    }
    count.textContent = total ? total + (total === 1 ? ' Product' : ' Products') : 'No matching spices';
    reset.hidden = total > 0;
  }
  function sort() {
    const result = cards.slice();
    if (order.value !== 'featured') {
      const direction = order.value === 'asc' ? 1 : -1;
      result.sort((a, b) => direction * name(a).localeCompare(name(b), 'en'));
    }
    grid.append(...result);
  }
  toggle.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    toggle.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) query.focus();
  });
  panel.addEventListener('submit', event => event.preventDefault());
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
  panel.addEventListener('reset', () => queueMicrotask(() => { filter(); sort(); }));
  pack.addEventListener('change', filter);
  query.addEventListener('input', filter);
  order.addEventListener('change', sort);
  reset.addEventListener('click', () => {
    panel.reset();
    toggle.focus();
  });
  document.querySelector('.nav-search').addEventListener('toggle', event => {
    if (event.currentTarget.open) {
      pack.checked = false;
      query.value = '';
      filter();
    }
  });
  filter();
  sort();
  if (new URLSearchParams(location.search).has('search')) toggle.click();
})();
