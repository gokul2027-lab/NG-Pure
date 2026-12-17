(() => {
  const grid = document.querySelector('.catalog-grid');
  const cards = Array.from(grid.querySelectorAll('.product'));
  const query = document.getElementById('shop-query');
  const order = document.getElementById('shop-order');
  const count = document.getElementById('shop-count');
  const reset = document.getElementById('shop-reset');
  const name = card => card.querySelector('h3').textContent;
  function filter() {
    const term = query.value.trim().toLowerCase();
    let total = 0;
    for (const card of cards) {
      const text = name(card) + ' ' + card.querySelector('p').textContent;
      card.hidden = !text.toLowerCase().includes(term);
      if (!card.hidden) total++;
    }
    count.textContent = total ? total + (total === 1 ? ' product' : ' products') : 'No matching spices';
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
  query.addEventListener('input', filter);
  order.addEventListener('change', sort);
  reset.addEventListener('click', () => {
    query.value = '';
    filter();
    query.focus();
  });
  document.querySelector('.nav-search').addEventListener('toggle', event => {
    if (event.currentTarget.open) {
      query.value = '';
      filter();
    }
  });
  filter();
  sort();
})();
