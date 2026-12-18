// Shared static shop preview. No orders are placed.
(() => {
const assetBase = new URL('../../assets/', document.currentScript.src);
const cart = document.createElement('dialog');
cart.id = 'preview-cart';
cart.className = 'dialog';
cart.setAttribute('aria-labelledby', 'cart-title');
cart.innerHTML = `
  <form method="dialog">
    <button class="bag-close" aria-label="Close cart" autofocus>&times;</button>
    <h2 id="cart-title">Your Cart</h2>
    <p data-cart-added hidden role="status"></p>
    <div data-lines></div>
    <p data-status aria-live="polite"></p>
    <p class="bag-note">Preview only. Prices are illustrative.</p>
    <button class="button red has-arrow">Continue Browsing</button>
  </form>`;
document.body.append(cart);
cart.addEventListener('click', event => {
  if (event.target !== cart) return;
  const rect = cart.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) cart.close();
});
const itemCount = document.querySelector('[data-cart-count]');
const detail = document.querySelector('#preview-product');
const lines = cart.querySelector('[data-lines]');
const addedNotice = cart.querySelector('[data-cart-added]');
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
  row.className = 'cart-controls';
  const label = document.createElement('strong');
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
      addedNotice.hidden = true;
      updateCart();
      if (row.hidden) cart.querySelector('button').focus();
    };
    return button;
  }
  controls.append(step(-1), count, step(1));
  row.append(photo, label, controls);
  lines.append(row);
  products.set(key, {name, price, row, count, label});
});
document.querySelectorAll('[data-spice]').forEach(card => {
  const key = card.dataset.spice;
  const name = card.querySelector('h3').textContent;
  const {price} = products.get(key);
  const link = card.querySelector('.product-visual');
  if (link.getAttribute('href') !== '#preview-product') return;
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
    label.textContent = name + ' \u00b7 ' + money(price * qty);
    count.textContent = qty;
    total += price * qty;
    units += qty;
  });
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(quantities));
  } catch { /* The current page can still hold a cart when storage is disabled. */ }
  cart.classList.toggle('bag-empty', !units);
  itemCount.hidden = !units;
  itemCount.textContent = units;
  cart.querySelector('[data-status]').textContent = units ? 'Subtotal ' + money(total) : 'Your cart is empty.';
}

document.querySelectorAll('[data-add]').forEach(button => {
  button.addEventListener('click', () => {
    const key = button.dataset.add;
    if (detail?.open) detail.close();
    const quantity = document.getElementById('pack-count');
    if (quantity && !quantity.reportValidity()) return;
    quantities[key] = (quantities[key] || 0) + (quantity ? quantity.valueAsNumber : 1);
    updateCart();
    addedNotice.textContent = products.get(key).name + ' added to cart';
    addedNotice.hidden = false;
    itemCount.classList.add('is-updated');
    cart.showModal();
  });
});
document.querySelector('.cart-link').addEventListener('click', event => {
  event.preventDefault();
  addedNotice.hidden = true;
  cart.showModal();
});
cart.addEventListener('close', () => itemCount.classList.remove('is-updated'));

updateCart();
if (location.hash === '#preview-cart') cart.showModal();
})();
