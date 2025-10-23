// app.js — site interactivity, product rendering, forms, cart

// ------- data (demo) -------
const PRODUCTS = [
  // Smartphones
  {id:1, title:'Alpha X Phone 128GB', cat:'Smartphones', price:499, tags:['new','bestseller'], img:11},
  {id:2, title:'Gamma S Pro 5G', cat:'Smartphones', price:699, tags:['bestseller'], img:12},
  {id:3, title:'Refurb iPhone 11', cat:'Refurbished', price:329, tags:['sale'], img:13},
  {id:4, title:'Basic Landline L2', cat:'Landline', price:45, tags:[], img:14},

  // Sound & Audio
  {id:10, title:'AirMini Earbuds', cat:'Earbuds', price:39, tags:['new'], img:21},
  {id:11, title:'Studio Mic USB', cat:'Microphones', price:89, tags:['bestseller'], img:22},
  {id:12, title:'Neckband Sport', cat:'Neckband', price:25, tags:['sale'], img:23},
  {id:13, title:'BoomBox 20W', cat:'Speakers', price:59, tags:[], img:24},
  {id:14, title:'HiFi Earphones', cat:'Earphones', price:19, tags:[], img:25},
  {id:15, title:'AUX Audio Cable', cat:'Audio Cables', price:8, tags:[], img:26},

  // Gadgets
  {id:20, title:'Smartwatch Lite', cat:'Smartwatches', price:79, tags:['new','sale'], img:31},
  {id:21, title:'Digital Stylus V2', cat:'Digital Pen', price:29, tags:[], img:32},
  {id:22, title:'Mini Drone Toy', cat:'Toys', price:49, tags:['bestseller'], img:33},
  {id:23, title:'Pocket Camera', cat:'Surveillance Camera', price:99, tags:[], img:34},
  {id:24, title:'Car Cigarette Lighter', cat:'Cigarette Lighter', price:12, tags:[], img:35},

  // Accessories
  {id:30, title:'Shockproof Case', cat:'Cases', price:14, tags:['bestseller'], img:41},
  {id:31, title:'USB‑C OTG Adapter', cat:'OTG Adapter', price:9, tags:['new'], img:42},
  {id:32, title:'Selfie Ringlight', cat:'Ringlight', price:22, tags:[], img:43},
  {id:33, title:'Magnetic Car Mount', cat:'Supports', price:18, tags:[], img:44},
  {id:34, title:'Anti‑blue Glasses', cat:'Glasses', price:16, tags:['sale'], img:45},

  // Components
  {id:40, title:'Rear Camera Lens', cat:'Camera Lens', price:19, tags:[], img:51},
  {id:41, title:'LCD Connector Flex', cat:'LCD Connector', price:6, tags:['bestseller'], img:52},
  {id:42, title:'Touch + Display Module', cat:'Touch+Display', price:79, tags:['new'], img:53},
  {id:43, title:'Battery 4000mAh', cat:'Batteries', price:24, tags:[], img:54},

  // Tools
  {id:50, title:'Precision Screwdriver Set', cat:'Equipments', price:17, tags:['bestseller'], img:61},
  {id:51, title:'Solder Wire 1mm', cat:'Solder Wires', price:7, tags:[], img:62},
  {id:52, title:'UV Glue LOCA', cat:'Glues', price:5, tags:['sale'], img:63},

  // Computing
  {id:60, title:'USB‑C to HDMI Adapter', cat:'Adapters', price:12, tags:['new'], img:71},
  {id:61, title:'Wireless Mouse', cat:'Mouse', price:14, tags:[], img:72},
  {id:62, title:'Mechanical Keyboard', cat:'Keyboard', price:49, tags:['bestseller'], img:73},
  {id:63, title:'Computer Speakers 2.0', cat:'Computer Speakers', price:29, tags:[], img:74}
];

// ------- bootstrapping -------
window.addEventListener('includes:ready', () => {
  // if initApp is defined later, include.js will call it too — double-safe
});

window.initApp = function(){
  initNavActive();
  initMegaMenu();
  restoreCartBadge();
  wireAddToCart();
  setupForms();
  hydrateProductPages();
};

// ------- header/nav / mega -------
function initMegaMenu(){
  const btn = document.getElementById('btnAllCategories');
  const mega = document.getElementById('megaMenu');
  if(!btn || !mega) return;

  const isHome = document.body.classList.contains('home');
  if(isHome){ mega.hidden = false; btn.setAttribute('aria-expanded','true'); }

  const toggle = () => {
    const open = mega.hidden;
    mega.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', (e) => { e.stopPropagation(); toggle(); });
  document.addEventListener('click', () => { mega.hidden = true; btn.setAttribute('aria-expanded','false'); });
  mega.addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape'){ mega.hidden = true; btn.setAttribute('aria-expanded','false'); }});
}

function initNavActive(){
  const path = location.pathname.split('/').pop();
  const map = {
    'new.html':'new', 'bestsellers.html':'bestsellers', 'budget.html':'repair',
    'sale.html':'sale', 'stores.html':'stores', 'register.html':'account'
  };
  const key = map[path];
  if(!key) return;
  const link = document.querySelector(`[data-nav="${key}"]`);
  if(link) link.classList.add('active');
}

// ------- cart -------
function restoreCartBadge(){
  const el = document.getElementById('cartCount');
  if(!el) return;
  const count = Number(localStorage.getItem('t4m_cartCount') || 0);
  el.textContent = String(count);
}
function incrementCart(n=1){
  const key='t4m_cartCount';
  const next = Number(localStorage.getItem(key)||0)+n;
  localStorage.setItem(key, String(next));
  restoreCartBadge();
}
function wireAddToCart(){
  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-to-cart]');
    if(!btn) return;
    e.preventDefault();
    incrementCart(1);
    btn.textContent = 'Added ✓';
    setTimeout(()=>btn.textContent='Add to Cart', 1000);
  });
}

// ------- forms -------
function setupForms(){
  // Register
  const reg = document.getElementById('registerForm');
  if(reg){
    const captcha = reg.querySelector('#captcha');
    const agree = reg.querySelector('#agree');
    const btn = reg.querySelector('#continueBtn');
    const toggle = () => btn.disabled = !(captcha.checked && agree.checked);
    captcha.addEventListener('change', toggle);
    agree.addEventListener('change', toggle);
    toggle();

    reg.addEventListener('submit', (e) => {
      e.preventDefault();
      if(!reg.checkValidity()) return reg.reportValidity();
      const fd = Object.fromEntries(new FormData(reg).entries());
      if(fd.password !== fd.password2) return alert('Passwords do not match.');
      localStorage.setItem('t4m_user', JSON.stringify(fd));
      alert('Account created (demo). Redirecting to Home.');
      location.href = 'index.html';
    });
  }

  // Budget
  const budget = document.getElementById('budgetForm');
  if(budget){
    budget.addEventListener('submit', (e) => {
      e.preventDefault();
      if(!budget.checkValidity()) return budget.reportValidity();
      const d = Object.fromEntries(new FormData(budget).entries());
      alert(`Budget request sent (demo)\n\n${d.name} • ${d.phone}\n${d.brand} ${d.model}\nCollection: ${d.collect?.toUpperCase()}`);
      budget.reset();
    });

    // file name preview
    document.querySelectorAll('.file input[type=file]').forEach(input=>{
      input.addEventListener('change', ()=>{
        const span = input.closest('.file').querySelector('.file-name');
        span.textContent = input.files?.[0]?.name ?? 'No file chosen';
      });
    });
  }

  // Cart page (demo)
  const clearCartBtn = document.getElementById('clearCart');
  if(clearCartBtn){
    clearCartBtn.addEventListener('click', ()=>{
      localStorage.setItem('t4m_cartCount','0');
      restoreCartBadge();
      alert('Cart cleared (demo)');
    });
  }
}

// ------- product pages -------
function hydrateProductPages(){
  const grid = document.getElementById('productGrid');
  if(!grid) return;

  const params = new URLSearchParams(location.search);
  const cat = params.get('cat');
  const tag = params.get('tag');

  let list = PRODUCTS.slice();
  let title = 'All Products';

  if(cat){
    title = cat;
    list = list.filter(p=>p.cat.toLowerCase() === cat.toLowerCase());
  }
  if(tag){
    title = tag === 'new' ? 'New' : tag === 'bestseller' ? 'Bestsellers' : 'Sale';
    list = list.filter(p=>p.tags.includes(tag));
  }

  renderProducts(grid, list, title);
}

function renderProducts(grid, list, title){
  const titleEl = document.getElementById('productPageTitle');
  if(titleEl) titleEl.textContent = title;

  if(!list.length){
    grid.innerHTML = `<p class="muted">No products found for “${title}”.</p>`;
    return;
  }

  grid.innerHTML = list.map(p => `
    <article class="product-card">
      <a class="product-thumb" href="javascript:void(0)">
        <img src="https://picsum.photos/seed/${p.img}/600/600" alt="${p.title}">
      </a>
      <div class="product-body">
        <div class="product-title">${p.title}</div>
        <div class="product-meta">
          <div class="price">€${p.price.toFixed(2)}</div>
          <div class="badges">
            ${p.tags.includes('new') ? '<span class="badge new">NEW</span>' : ''}
            ${p.tags.includes('bestseller') ? '<span class="badge best">BEST</span>' : ''}
            ${p.tags.includes('sale') ? '<span class="badge sale">SALE</span>' : ''}
          </div>
        </div>
        <div class="card-actions">
          <a href="#" class="btn add" data-add-to-cart>Add to Cart</a>
          <a href="#" class="btn view">View</a>
        </div>
      </div>
    </article>
  `).join('');
}