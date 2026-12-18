// Shared static shop preview. No orders are placed.
(() => {
const assetBase = new URL('../../assets/', document.currentScript.src);
const cart = document.createElement('dialog');
cart.id = 'preview-cart';
cart.className = 'dialog';
cart.setAttribute('aria-labelledby', 'cart-title');
cart.innerHTML = `
  <div class="bag-head">
    <h2 id="cart-title"></h2>
    <button type="button" class="bag-close" aria-label="Close cart" autofocus>
      <svg width="42%" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
    </button>
  </div>
  <div data-lines></div>
  <div class="bag-blank">
    <p>Your bag is empty.</p>
    <button type="button" class="button red has-arrow">Continue Browsing</button>
  </div>
  <div class="bag-summary">
    <div class="bag-total" aria-live="polite">Subtotal <span data-status></span></div>
    <p class="bag-note">Shipping charges, applicable discounts and final order total will be calculated at checkout.</p>
    <button type="button" class="button red has-arrow" data-checkout>Continue To Checkout</button>
    <p role="status" data-preview hidden>Checkout is unavailable in this preview. No order has been placed.</p>
  </div>`;
cart.querySelector('.bag-close').onclick = cart.querySelector('.bag-blank button').onclick = () => cart.close();
const preview = cart.querySelector('[data-preview]');
cart.querySelector('[data-checkout]').onclick = () => {
  preview.hidden = false;
  preview.scrollIntoView({ block: 'nearest' });
};
document.body.append(cart);
cart.addEventListener('click', event => {
  if (event.target !== cart) return;
  const rect = cart.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) cart.close();
});
const itemCounts = document.querySelectorAll('[data-cart-count]');
const detail = document.querySelector('#preview-product');
const lines = cart.querySelector('[data-lines]');
const products = new Map();
const storageKey = 'ngPurePreviewCart';
function readBag(fallback = {}) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) || '{}');
    return Object.fromEntries(Object.entries(saved).filter(([, value]) =>
      Number.isSafeInteger(value) && value > 0));
  } catch {
    return fallback;
  }
}
let quantities = readBag();
window.addEventListener('pageshow', event => {
  if (event.persisted) {
    quantities = readBag(quantities);
    updateCart();
  }
});
const money = amount => '\u20B9' + amount.toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2});

const catalog = [
  ['pepper', 'Black Pepper', 199], ['cardamom', 'Cardamom', 199],
  ['cloves', 'Cloves', 199], ['bay-leaves', 'Bay Leaves', 199]
];
catalog.forEach(([key, name, price]) => {
  const row = document.createElement('div');
  row.className = 'bag-row';
  const label = document.createElement('strong');
  const info = document.createElement('div');
  const title = document.createElement('strong');
  title.textContent = key === 'pepper' ? 'Black pepper (100g) : Essential spice for Indian cooking' : name;
  info.append(title);
  if (key === 'pepper') {
    const weight = document.createElement('span');
    weight.textContent = '100 g';
    info.append(weight);
  }
  info.append(label);
  const photo = document.createElement('img');
  photo.alt = '';
  photo.src = new URL(key === 'pepper' ? 'pepper-pouch.svg' : key + '.jpg', assetBase);
  const controls = document.createElement('div');
  controls.className = 'bag-steps';
  const count = document.createElement('span');
  function step(delta) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = delta > 0 ? '+' : '\u2212';
    button.setAttribute('aria-label', (delta > 0 ? 'Add one ' : 'Remove one ') + name);
    button.onclick = () => {
      quantities[key] = Math.max(0, quantities[key] + delta);
      updateCart();
      if (row.hidden) cart.querySelector('button').focus();
    };
    return button;
  }
  controls.append(step(1), count, step(-1));
  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'bag-remove';
  remove.textContent = 'Remove';
  remove.setAttribute('aria-label', 'Remove ' + name);
  remove.onclick = () => {
    delete quantities[key];
    updateCart();
    cart.querySelector('.bag-close').focus();
  };
  const actions = document.createElement('div');
  actions.className = 'bag-actions';
  actions.append(controls, remove);
  row.append(photo, info, actions);
  lines.append(row);
  products.set(key, {name, price, row, count, label});
});
document.querySelectorAll('[data-spice]').forEach(card => {
  const key = card.dataset.spice;
  const name = card.querySelector('h3').textContent;
  const product = products.get(key);
  if (!product) return;
  const {price} = product;
  const link = card.querySelector('.product-visual');
  if (!detail || link?.getAttribute('href') !== '#preview-product') return;
  link.onclick = event => {
    event.preventDefault();
    detail.querySelector('img').src = card.querySelector('img').src;
    detail.querySelector('h2').textContent = name;
    detail.querySelector('p').textContent = card.querySelector('p').textContent + ' \u00b7 ' + money(price);
    detail.querySelector('[data-add]').dataset.add = key;
    detail.showModal();
  };
});

function updateCart() {
  let total = 0, units = 0;
  products.forEach(({name, price, row, count, label}, key) => {
    const qty = quantities[key] || 0;
    row.hidden = !qty;
    label.textContent = money(price * qty);
    count.textContent = qty;
    total += price * qty;
    units += qty;
  });
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(quantities));
  } catch { /* The current page can still hold a cart when storage is disabled. */ }
  cart.classList.toggle('bag-empty', !units);
  itemCounts.forEach(count => {
    count.hidden = !units;
    count.textContent = units;
  });
  preview.hidden = true;
  cart.querySelector('#cart-title').textContent = 'In Your Bag (' + String(units).padStart(2, '0') + (units === 1 ? ' Item)' : ' Items)');
  cart.querySelector('[data-status]').textContent = money(total);
}

document.querySelectorAll('[data-add]').forEach(button => {
  button.addEventListener('click', () => {
    const key = button.dataset.add;
    if (!products.has(key)) return;
    if (detail?.open) detail.close();
    const quantity = document.getElementById('pack-count');
    if (quantity && !quantity.reportValidity()) return;
    quantities[key] = (quantities[key] || 0) + (quantity ? quantity.valueAsNumber : 1);
    updateCart();
    itemCounts.forEach(count => count.classList.add('is-updated'));
    openBag();
  });
});
function openBag() {
  if (!cart.open) cart.showModal();
}
document.querySelectorAll('.cart-link').forEach(trigger => {
  trigger.addEventListener('click', event => {
    event.preventDefault();
    openBag();
  });
});
cart.addEventListener('close', () => {
  preview.hidden = true;
  itemCounts.forEach(count => count.classList.remove('is-updated'));
});

updateCart();
if (location.hash === '#preview-cart') openBag();
})();
