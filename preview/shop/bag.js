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
    <button type="button" class="button red has-arrow" data-checkout aria-haspopup="dialog" aria-controls="preview-checkout">Continue To Checkout</button>
  </div>`;
cart.querySelector('.bag-close').onclick = cart.querySelector('.bag-blank button').onclick = () => cart.close();
cart.querySelector('[data-checkout]').onclick = openCheckout;
document.body.append(cart);

// One checkout dialog for all six static preview pages. It never posts an
// address, stores personal details, creates an order or opens a payment gateway.
const checkout = document.createElement('dialog');
checkout.id = 'preview-checkout';
checkout.className = 'dialog';
checkout.setAttribute('aria-labelledby', 'checkout-title');
checkout.innerHTML = `
  <header class="checkout-head">
    <div class="checkout-heading">
      <button type="button" class="checkout-back" data-back-to-bag>
        <svg viewBox="0 0 18 16" width="18" height="16" aria-hidden="true"><path d="M16 8H2.2l5.6-5.6M2.2 8l5.6 5.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        Back to bag
      </button>
      <h2 id="checkout-title" tabindex="-1">Checkout</h2>
    </div>
    <button type="button" class="bag-close" data-checkout-close aria-label="Close checkout">
      <svg width="42%" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
    </button>
  </header>
  <div class="checkout-body">
    <form id="checkout-form" class="checkout-form" method="dialog">
      <h3>Delivery Details</h3>
      <p class="checkout-section-caption">Use sample delivery details to try this checkout.</p>
      <div class="checkout-fields">
        <label>Full name <span aria-hidden="true">*</span><input name="name" autocomplete="name" required maxlength="120" placeholder="Enter your name"></label>
        <label>Mobile number <span aria-hidden="true">*</span><input name="phone" type="tel" autocomplete="tel-national" inputmode="numeric" pattern="[0-9]{10}" maxlength="10" required placeholder="10-digit number" title="Enter a 10-digit mobile number"></label>
        <label class="checkout-span">Email <small>(optional)</small><input name="email" type="email" autocomplete="email" maxlength="180" placeholder="Enter your email"></label>
        <label class="checkout-span">Delivery address <span aria-hidden="true">*</span><textarea name="address" autocomplete="street-address" maxlength="500" rows="2" required placeholder="House / flat number, street and locality"></textarea></label>
        <label>City / Town <span aria-hidden="true">*</span><input name="city" autocomplete="address-level2" required maxlength="100" placeholder="City or town"></label>
        <label>State / UT <span aria-hidden="true">*</span><input name="state" autocomplete="address-level1" required maxlength="100" placeholder="State or union territory"></label>
        <label>PIN code <span aria-hidden="true">*</span><input name="postcode" autocomplete="postal-code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required placeholder="6-digit PIN" title="Enter a 6-digit Indian PIN code"></label>
        <label>Country<input name="country" autocomplete="country-name" value="India" readonly></label>
      </div>
      <fieldset class="checkout-payment">
        <legend>Payment Preference</legend>
        <p class="checkout-section-caption">Illustrative options for the storefront preview.</p>
        <label class="checkout-choice"><input type="radio" name="payment" value="online" checked>
          <span><strong>Pay online</strong><small>UPI, credit or debit card</small></span>
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M5 15h5"/></svg>
        </label>
        <label class="checkout-choice"><input type="radio" name="payment" value="cod">
          <span><strong>Cash on delivery</strong><small>Demo preference only</small></span>
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M5 9h1m12 6h1"/></svg>
        </label>
      </fieldset>
    </form>
    <aside class="checkout-summary" aria-labelledby="checkout-summary-title">
      <div class="checkout-summary-heading">
        <h3 id="checkout-summary-title">Order Summary</h3>
        <span data-checkout-count></span>
      </div>
      <div class="checkout-lines" data-checkout-lines></div>
      <dl class="checkout-costs">
        <div><dt>Subtotal</dt><dd data-checkout-subtotal></dd></div>
        <div><dt>Delivery</dt><dd>Calculated at live checkout</dd></div>
      </dl>
      <div class="checkout-total"><span>Estimated total</span><strong data-checkout-total></strong></div>
      <p class="checkout-notice">Demo checkout: Place Order simulates confirmation only. No real order or payment is created. Delivery charges are confirmed at live checkout.</p>
      <button type="submit" form="checkout-form" class="button red has-arrow checkout-submit">Place Order</button>
    </aside>
  </div>
  <div class="checkout-complete" hidden>
    <span class="checkout-check" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 32 32"><path d="m7 16 6 6L25 10" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    <h3 tabindex="-1">Your order has been successfully placed!</h3>
    <p>This is a demo confirmation. No real order was created, no payment was taken, and your delivery details were not sent. Your items are still in your bag.</p>
    <button type="button" class="button red has-arrow" data-back-to-bag>Back To Bag</button>
    <button type="button" class="checkout-text-button" data-checkout-close>Continue Browsing</button>
  </div>`;
document.body.append(checkout);
const checkoutForm = checkout.querySelector('#checkout-form');
const checkoutBody = checkout.querySelector('.checkout-body');
const checkoutComplete = checkout.querySelector('.checkout-complete');
let bagOrigin = null;
let returnToBag = false;

function resetCheckout() {
  checkoutForm.reset();
  checkoutBody.hidden = false;
  checkoutComplete.hidden = true;
  checkout.classList.remove('is-confirmed');
  checkout.querySelector('#checkout-title').textContent = 'Checkout';
}
function openCheckout() {
  if (!cart.open || !renderCheckout()) return;
  resetCheckout();
  cart.close();
  checkout.showModal();
  checkoutBody.scrollTop = 0;
  checkout.querySelector('#checkout-title').focus({preventScroll:true});
}
checkout.querySelectorAll('[data-back-to-bag]').forEach(button => {
  button.onclick = () => {
    returnToBag = true;
    checkout.close();
    openBag(true);
  };
});
checkout.querySelectorAll('[data-checkout-close]').forEach(button => {
  button.onclick = () => checkout.close();
});
checkout.addEventListener('click', event => {
  if (event.target !== checkout) return;
  const rect = checkout.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) checkout.close();
});
checkout.addEventListener('close', () => {
  resetCheckout();
  if (!returnToBag && !cart.open && bagOrigin?.isConnected) {
    bagOrigin.focus({preventScroll:true});
  }
  returnToBag = false;
});
checkoutForm.addEventListener('submit', event => {
  event.preventDefault(); // method=dialog is a non-network fallback, too.
  if (!checkoutForm.reportValidity() || !renderCheckout()) return;
  checkoutForm.reset();
  checkoutBody.hidden = true;
  checkoutComplete.hidden = false;
  checkout.classList.add('is-confirmed');
  checkout.querySelector('#checkout-title').textContent = 'Order Confirmation (Demo)';
  checkoutComplete.querySelector('h3').focus({preventScroll:true});
});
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
  products.set(key, {name, price, row, count, label, image: photo.src, weight: key === 'pepper' ? '100 g' : ''});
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
  cart.querySelector('#cart-title').textContent = 'In Your Bag (' + String(units).padStart(2, '0') + (units === 1 ? ' Item)' : ' Items)');
  cart.querySelector('[data-status]').textContent = money(total);
  if (checkout.open && !renderCheckout()) checkout.close();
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
function openBag(fromCheckout = false) {
  if (cart.open) return;
  if (!fromCheckout) {
    const active = document.activeElement;
    bagOrigin = active instanceof HTMLElement && active !== document.body && !active.closest('dialog') ? active : document.querySelector('.cart-link');
  }
  cart.showModal();
}

function renderCheckout() {
  let subtotal = 0, units = 0;
  const summaryLines = checkout.querySelector('[data-checkout-lines]');
  summaryLines.replaceChildren();
  products.forEach(({name, price, image, weight}, key) => {
    const qty = quantities[key] || 0;
    if (!qty) return;
    const line = document.createElement('div');
    line.className = 'checkout-line';
    const thumb = document.createElement('img');
    thumb.src = image;
    thumb.alt = '';
    const info = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = name;
    const count = document.createElement('small');
    count.textContent = (weight ? weight + ' · ' : '') + 'Qty ' + qty;
    info.append(title, count);
    const linePrice = document.createElement('strong');
    linePrice.textContent = money(qty * price);
    line.append(thumb, info, linePrice);
    summaryLines.append(line);
    subtotal += price * qty;
    units += qty;
  });
  checkout.querySelector('[data-checkout-count]').textContent = units + (units === 1 ? ' item' : ' items');
  checkout.querySelector('[data-checkout-subtotal]').textContent = money(subtotal);
  checkout.querySelector('[data-checkout-total]').textContent = money(subtotal);
  return units > 0;
}
document.querySelectorAll('.cart-link').forEach(trigger => {
  trigger.addEventListener('click', event => {
    event.preventDefault();
    openBag();
  });
});
cart.addEventListener('close', () => {
  itemCounts.forEach(count => count.classList.remove('is-updated'));
});

updateCart();
if (location.hash === '#preview-cart') openBag();
})();
