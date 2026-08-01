// ─── DATA ───────────────────────────────────────────────
const PRODUCTS = {
  home: [
    { id:'egg',  name:'Eggs', desc:'Farm-fresh, a dozen', price:280, img:'images/egg.jpg', cat:'grocery' },
    { id:'pasta', name:'Pasta', desc:'120g artisan pasta', price:190, img:'images/pasta.jpg', cat:'grocery' },
    { id:'cans',  name:'Cold Drinks', desc:'Pack of 3', price:350, img:'images/cans.jpg', cat:'grocery' },
    { id:'ramen', name:'Samyang Ramen', desc:'Carbonara, 5-pack', price:650, img:'images/Samyang Carbonara Hot Chicken Ramen Noodles 5 Pack by World Market.jpg', cat:'grocery' },
    { id:'tea',   name:'Lipton Black Tea', desc:'100 teabags', price:420, img:'images/Lipton Black Tea Bags, Unsweetened, Can Help Support a Healthy Heart, 100 Black Tea Bags.jpg', cat:'grocery' },
    { id:'beans', name:'Frozen Beans', desc:'Premium quality', price:160, img:'images/beans.jpg', cat:'grocery' },
    { id:'flour', name:'Farm Flour', desc:'Csoroszlya organic', price:310, img:'images/flour.jpg', cat:'grocery' },
    { id:'milk',  name:'Nido Milk Powder', desc:'200g, from Holland', price:580, img:'images/Nestle Nido Milk Powder, Imported from Holland, Specially Formulated, Fortified with Vitamins and Minerals, Easy To Prepare, over 12 months, 2 lbs.jpg', cat:'dairy' },
  ],
  sellers: [
    { id:'pizza',  name:'Star-Cut Pizza', desc:'Crispy, hand-stretched', price:890, img:'images/starcut.jpg', cat:'food' },
    { id:'fruits', name:'Hand-Packed Mix Fruits', desc:'Seasonal selection', price:450, img:'images/fruitpack.jpg', cat:'grocery' },
    { id:'bread',  name:'Uncut Bread Loaf', desc:'Pack of 3', price:320, img:'images/bread.jpg', cat:'bakery' },
    { id:'woody',  name:'Specialty Box', desc:'Curated selection', price:1200, img:'images/woody.jpg', cat:'grocery' },
  ],
  bakery: [
    { id:'macaron',   name:'Macarons', desc:'Classic French almond meringue, 6-pack', price:750, img:'images/macroons.jpg' },
    { id:'croissant', name:'Croissant', desc:'Buttery golden layers, baked daily', price:320, img:'images/Classic French Croissants 101 Guide.jpg' },
    { id:'choc-donut',name:'Chocolate Frosted Donuts', desc:'Velvety cocoa glaze', price:280, img:'images/Chocolate Frosted Vanilla Donuts - Baker by Nature.jpg' },
    { id:'straw-donut',name:'Strawberry Donuts', desc:'Fresh berry sweetness', price:280, img:'images/strawberry.jpg' },
    { id:'pastry',    name:'Assorted Pastries', desc:'Flaky, freshly baked', price:420, img:'images/pastry.jpg' },
    { id:'gb',        name:'Garlic Bread', desc:'Buttery perfection with herbs', price:190, img:'images/gb.jpg' },
    { id:'cupcake',   name:'Black Velvet Cupcakes', desc:'Rich, indulgent, beautiful', price:360, img:'images/Black Velvet Cupcakes - In Bloom Bakery.jpg' },
    { id:'muffin',    name:'Double Chocolate Muffins', desc:'Sour cream for extra richness', price:290, img:'images/Sour Cream Double Chocolate Muffins - Jaja Bakes - jajabakes_com.jpg' },
  ]
};

// ─── CART STATE ─────────────────────────────────────────
let cart = {};

function cartCount() {
  return Object.values(cart).reduce((s,v)=>s+v,0);
}
function cartTotal() {
  let total = 0;
  const allP = [...PRODUCTS.home,...PRODUCTS.sellers,...PRODUCTS.bakery];
  for (const [id,qty] of Object.entries(cart)) {
    const p = allP.find(x=>x.id===id);
    if (p) total += p.price * qty;
  }
  return total;
}
function updateCartBadge() {
  const n = cartCount();
  const el = document.getElementById('cartBadge');
  el.textContent = n;
  el.classList.toggle('visible', n > 0);
}

// ─── TOAST ──────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), 2200);
}

// ─── ADD TO CART ─────────────────────────────────────────
function addToCart(id, name, btn) {
  const qty = parseInt(document.getElementById('qty-'+id)?.textContent || '1');
  if (qty < 1) { showToast('Select a quantity first'); return; }
  cart[id] = (cart[id] || 0) + qty;
  updateCartBadge();
  if (btn) {
    btn.textContent = '✓ Added';
    btn.classList.add('added');
    setTimeout(()=>{ btn.textContent = 'Add to cart'; btn.classList.remove('added'); }, 1600);
  }
  showToast(`${name} added to cart`);
}

// ─── QTY CONTROLS ────────────────────────────────────────
function changeQty(id, delta) {
  const el = document.getElementById('qty-'+id);
  if (!el) return;
  const cur = parseInt(el.textContent);
  el.textContent = Math.max(1, cur + delta);
}

// ─── RENDER PRODUCTS ────────────────────────────────────
function renderGrid(products, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <div class="product-body">
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-price">Rs ${p.price.toLocaleString()}</div>
      </div>
      <div class="product-footer">
        <div class="qty-control">
          <button class="qty-btn" onclick="changeQty('${p.id}',-1)" aria-label="Decrease">−</button>
          <span class="qty-display" id="qty-${p.id}">1</span>
          <button class="qty-btn" onclick="changeQty('${p.id}',1)" aria-label="Increase">+</button>
        </div>
        <button class="add-btn" onclick="addToCart('${p.id}','${p.name}',this)">Add to cart</button>
      </div>
    </div>
  `).join('');
}

// ─── FILTER HOME ─────────────────────────────────────────
function filterHome(cat, btn) {
  document.querySelectorAll('#homeCats .cat-pill').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const list = cat === 'all' ? PRODUCTS.home : PRODUCTS.home.filter(p=>p.cat===cat);
  renderGrid(list, 'homeGrid');
}

// ─── CART RENDER ─────────────────────────────────────────
function renderCart() {
  const container = document.getElementById('cartItems');
  const allP = [...PRODUCTS.home,...PRODUCTS.sellers,...PRODUCTS.bakery];
  const items = Object.entries(cart).filter(([,q])=>q>0);

  if (items.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Add some delicious items to get started.</p>
        <button class="btn-primary" onclick="showPage('home')" style="margin-top:1.5rem;">
          Start Shopping
        </button>
      </div>`;
    return;
  }

  container.innerHTML = items.map(([id, qty], i) => {
    const p = allP.find(x=>x.id===id);
    if (!p) return '';
    return `
      <div class="cart-item" style="animation-delay:${i*50}ms">
        <img class="cart-item-img" src="${p.img}" alt="${p.name}">
        <div>
          <div class="cart-item-name">${p.name}</div>
          <div style="font-size:0.8125rem;color:var(--ink-3);margin-top:2px;">Qty: ${qty}</div>
        </div>
        <div class="cart-item-price">Rs ${(p.price*qty).toLocaleString()}</div>
        <button class="remove-btn" onclick="removeFromCart('${id}')" aria-label="Remove ${p.name}">×</button>
      </div>`;
  }).join('');

  updateSummary();
}

function removeFromCart(id) {
  delete cart[id];
  updateCartBadge();
  renderCart();
  showToast('Item removed');
}

function updateSummary() {
  const sub = cartTotal();
  const ship = parseInt(document.getElementById('provinceSelect').value);
  document.getElementById('sumSubtotal').textContent = `Rs ${sub.toLocaleString()}`;
  document.getElementById('sumShipping').textContent = `Rs ${ship}`;
  document.getElementById('sumTotal').textContent    = `Rs ${(sub + ship).toLocaleString()}`;
}

function checkout() {
  if (cartCount() === 0) { showToast('Add items to cart first'); return; }
  cart = {};
  updateCartBadge();
  renderCart();
  showToast('🎉 Order placed! Thank you.');
}

// ─── FEEDBACK ────────────────────────────────────────────
let rating = 0;
function setRating(v) {
  rating = v;
  document.querySelectorAll('#starRow .star-btn').forEach(b => {
    b.classList.toggle('lit', parseInt(b.dataset.v) <= v);
  });
}
function submitFeedback() {
  const name = document.getElementById('fbName').value.trim();
  const email = document.getElementById('fbEmail').value.trim();
  const text = document.getElementById('fbText').value.trim();
  if (!name || !email || !text) { showToast('Please fill in all fields'); return; }
  document.getElementById('fbSuccess').style.display = 'block';
  document.getElementById('fbName').value = '';
  document.getElementById('fbEmail').value = '';
  document.getElementById('fbText').value = '';
  setRating(0);
  showToast('Feedback sent — thank you!');
}

// ─── PAGE ROUTING ────────────────────────────────────────
function showPage(name) {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-links button').forEach(b=>b.classList.remove('active'));

  const page = document.getElementById('page-'+name);
  const navBtn = document.getElementById('nav-'+name);
  if (page) page.classList.add('active');
  if (navBtn) navBtn.classList.add('active');

  if (name === 'cart') renderCart();

  window.scrollTo({ top: 0, behavior: 'instant' });
}

// ─── INIT ────────────────────────────────────────────────
renderGrid(PRODUCTS.home, 'homeGrid');
renderGrid(PRODUCTS.sellers, 'sellersGrid');
renderGrid(PRODUCTS.bakery, 'bakeryGrid');