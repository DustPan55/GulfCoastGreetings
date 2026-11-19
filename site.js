/* Gulf Coast Greetings: shared behavior for every page.
   Each page provides <header id="siteHead">, <footer id="siteFoot"> and sets <body data-page="...">;
   this script fills in the header, footer and cart, then wires whatever sections the page contains. */
(function(){
  const CAT = window.GCG_CATALOG;
  /* Supabase backend. The publishable key is safe to expose; access is limited by Row Level Security
     (see supabase/schema.sql). Both forms use the dedicated Gulf Coast Greetings project. */
  const GCG_URL = 'https://ubdnxnpptqvyijswjyju.supabase.co', GCG_KEY = 'sb_publishable_2R1cCTNlNE1qqg00llGBdQ_xeBIQwHL';
  const LEADS_URL = GCG_URL, LEADS_KEY = GCG_KEY, REVIEWS_URL = GCG_URL, REVIEWS_KEY = GCG_KEY;
  const sbClient = (url, key) => url && key && window.supabase ? window.supabase.createClient(url, key) : null;
  const PAGE = document.body.dataset.page || '';
  const money = n => '$' + n.toFixed(2);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ARROW = d => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const PAGES = [
    ['index.html', 'home', 'Home'],
    ['vacation-rental.html', 'vacation', 'Vacation Rental|Welcome Bags'],
    ['realtor-closing.html', 'realtor', 'Realtor|Closing Gifts'],
    ['gallery.html', 'gallery', 'Gallery'],
    ['reviews.html', 'reviews', 'Reviews'],
    ['contact.html', 'contact', 'Contact']
  ];
  const CAT_PAGE = { vacation: 'vacation-rental.html', realtor: 'realtor-closing.html' };

  /* ---------- Header / footer ---------- */
  document.getElementById('siteHead').innerHTML = `
    <div class="wrap head-inner">
      <a class="brand" href="index.html" aria-label="Gulf Coast Greetings home">
        <img class="mark" src="assets/logo-mark.webp" alt="Gulf Coast Greetings logo" width="50" height="50" />
        <span class="txt"><span class="a">GULF COAST</span><span class="b">Greetings</span></span>
      </a>
      <nav class="main-nav" id="navLinks">${PAGES.map(([href, id, label]) => `<a href="${href}" class="${id === PAGE ? 'on' : ''}">${label.split('|').map(t => `<span>${t}</span>`).join(' ')}</a>`).join('')}</nav>
      <div class="head-right">
        <button class="cart-btn" id="cartBtn" aria-label="Open cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1 13H7z"/><path d="M9 7a3 3 0 016 0"/></svg>
          <span class="lbl">Cart</span><span class="cart-count" id="cartCount">0</span>
        </button>
        <button class="hamburger" id="hamburger" aria-label="Menu"><span></span><span></span><span></span></button>
      </div>
    </div>`;
  document.getElementById('siteHead').classList.add('site-head');

  /* Social accounts shown in the footer and on the Contact page ([label, url, icon path]). */
  const SOCIAL = [
    ['Facebook', 'https://www.facebook.com/profile.php?id=61591935668599', '<path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>'],
    ['Instagram', 'https://www.instagram.com/gulfcoastgreetingstx/', '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>'],
  ];
  const socialLinks = SOCIAL.map(([label, url, icon]) => `<a class="social" href="${url}" target="_blank" rel="noopener" aria-label="Gulf Coast Greetings on ${label}">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>${label}</a>`).join('');
  document.getElementById('siteFoot').innerHTML = `
    <div class="wrap">
      <div class="foot-grid">
        <div>
          <div class="brand"><img class="mark" src="assets/logo-mark.webp" alt="Gulf Coast Greetings logo" style="width:44px;height:44px" />
            <span class="txt"><span class="a" style="color:var(--cream)">GULF COAST</span><span class="b">Greetings</span></span></div>
          <p>Curated, locally-inspired welcome gifts for vacation rentals, realtors, and new residents across the Texas Coastal Bend.</p>
        </div>
        <div><h5>Explore</h5><ul>${PAGES.map(([href, , label]) => `<li><a href="${href}">${label.replace('|', ' ')}</a></li>`).join('')}</ul></div>
        <div><h5>Get in Touch</h5><ul><li><span data-cc="e">&nbsp;</span></li><li>Rockport, Texas</li>${SOCIAL.length ? `<li class="socials">${socialLinks}</li>` : ''}</ul></div>
      </div>
      <div class="foot-bottom"><span>© ${new Date().getFullYear()} Gulf Coast Greetings, LLC · Rockport, TX</span><span>Warm Welcomes. Lasting Memories.</span></div>
    </div>`;

  document.body.insertAdjacentHTML('beforeend', `
    <div class="scrim" id="scrim"></div>
    <aside class="drawer" id="drawer" aria-label="Shopping cart" aria-hidden="true">
      <div class="drawer-head"><h3>Your Cart</h3><button class="x" id="cartClose" aria-label="Close cart">&times;</button></div>
      <div class="drawer-body">
        <div id="cartLines"></div>
        <section class="cart-brand" id="branding" hidden aria-labelledby="brandHead">
          <h4 id="brandHead">Your branding</h4>
          <p class="fine" style="margin:0 0 12px">Welcome bags carry your logo on the bag and koozies, plus a card with your business info.</p>
          <label for="bName">Business name <span class="req">*</span></label>
          <input id="bName" maxlength="200" autocomplete="organization">
          <label for="bCard">Details for the card</label>
          <textarea id="bCard" maxlength="1000" placeholder="Phone, website, or a short welcome message"></textarea>
          <label for="bLogo">Logo <span class="req" id="bLogoReq">*</span></label>
          <input id="bLogo" type="file" accept="image/png,image/jpeg,image/webp,image/gif,application/pdf,.png,.jpg,.jpeg,.webp,.gif,.pdf">
          <small class="brand-hint">PNG, JPG, WebP, GIF or PDF, up to 10 MB.</small>
          <label class="chk"><input type="checkbox" id="bLater"> I'll email my logo later</label>
        </section>
      </div>
      <div class="drawer-foot" id="cartFoot">
        <div class="totals">
          <div><span>Subtotal</span><span id="tSub">$0.00</span></div>
          <div><span>Sales tax (${CAT.salesTaxPct}%)</span><span id="tTax">$0.00</span></div>
          <div class="grand"><span>Total</span><span id="tTotal">$0.00</span></div>
        </div>
        <div class="form-msg" id="minMsg" role="status" style="margin:0 0 12px"></div>
        <button class="btn btn-primary" id="checkoutBtn" style="width:100%;justify-content:center">Checkout →</button>
        <div class="form-msg" id="checkoutMsg" role="status"></div>
        <p class="fine">A personalized thank-you card is provided with every basket for you to present to your client. Please Note: Due to high order volume and customized orders, processing and delivery times may occasionally be delayed.</p>
      </div>
    </aside>
    <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer">
      <button class="x" id="lbClose" aria-label="Close">&times;</button>
      <button class="car-arrow prev" id="lbPrev" aria-label="Previous photo">${ARROW('M15 18l-6-6 6-6')}</button>
      <img id="lbImg" alt="" />
      <button class="car-arrow next" id="lbNext" aria-label="Next photo">${ARROW('M9 18l6-6-6-6')}</button>
    </div>
    <div class="toast" id="toast"></div>`);

  /* ---------- Contact details (assembled at runtime so bots can't scrape plain text) ---------- */
  const _dec = a => a.map(c => String.fromCharCode(c)).join('');
  const EMAIL = _dec([87,101,108,99,111,109,101,64,103,117,108,102,99,111,97,115,116,103,114,101,101,116,105,110,103,115,116,120,46,99,111,109]);
  document.querySelectorAll('[data-social]').forEach(el => { el.innerHTML = socialLinks; });
  document.querySelectorAll('[data-cc="e"]').forEach(el => { el.innerHTML = `<a href="mailto:${EMAIL}" rel="nofollow">${EMAIL}</a>`; });

  /* ---------- Mobile nav ---------- */
  const links = document.getElementById('navLinks');
  document.getElementById('hamburger').addEventListener('click', () => links.classList.toggle('open'));

  /* ---------- Carousel: native swipe (scroll-snap) + arrows + dots ---------- */
  function makeCarousel(root){
    const track = root.querySelector('.car-track');
    const slides = [...track.children];
    if(slides.length < 2) return { go(){} };
    const prev = document.createElement('button'); prev.className = 'car-arrow prev'; prev.type = 'button'; prev.setAttribute('aria-label','Previous'); prev.innerHTML = ARROW('M15 18l-6-6 6-6');
    const next = document.createElement('button'); next.className = 'car-arrow next'; next.type = 'button'; next.setAttribute('aria-label','Next'); next.innerHTML = ARROW('M9 18l6-6-6-6');
    const dots = document.createElement('div'); dots.className = 'car-dots';
    slides.forEach((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Go to slide ' + (i+1)); b.onclick = () => go(i); dots.appendChild(b); });
    root.append(prev, next, dots);
    const step = () => (slides[1].offsetLeft - slides[0].offsetLeft) || track.clientWidth;
    const idx = () => Math.round(track.scrollLeft / step());
    const go = i => track.scrollTo({ left: Math.max(0, Math.min(slides.length-1, i)) * step() });
    const sync = () => {
      const i = idx();
      prev.disabled = track.scrollLeft < 4; next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      [...dots.children].forEach((d, j) => d.classList.toggle('on', j === i));
    };
    prev.onclick = () => go(idx() - 1); next.onclick = () => go(idx() + 1);
    track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    addEventListener('resize', sync);
    sync();
    return { go };
  }
  const FALLBACK = `this.onerror=null;this.src='assets/logo.webp';this.classList.add('contain')`;

  /* ---------- Home: banner crossfade + swipe strip of every basket ---------- */
  const bs = [...document.querySelectorAll('#bannerSlides .bs')];
  if(bs.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    let i = 0;
    setInterval(() => { bs[i].classList.remove('on'); i = (i + 1) % bs.length; bs[i].classList.add('on'); }, 5500);
  }
  const strip = document.getElementById('strip');
  if(strip){
    strip.querySelector('.car-track').innerHTML = CAT.products.map(p => `
      <a class="car-slide strip-card" href="${CAT_PAGE[p.category]}#${p.id}">
        <img src="${p.photos[0].src}" alt="${esc(p.photos[0].alt)}" loading="lazy" onerror="${FALLBACK}">
        <div class="t"><b>${esc(p.name)}</b><small>${p.price == null ? 'Price coming soon' : money(p.price)}</small></div>
      </a>`).join('');
    makeCarousel(strip);
  }
  document.querySelectorAll('.carousel[data-auto]').forEach(makeCarousel);

  /* ---------- Shop pages ---------- */
  const prodEl = document.getElementById('products');
  if(prodEl){
    const catId = prodEl.dataset.cat;
    const seg = document.getElementById('seg');
    const filters = seg ? [...seg.children].map(b => b.dataset.f) : [];
    let f = filters.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'all';
    const render = () => {
      if(seg) [...seg.children].forEach(b => b.classList.toggle('on', b.dataset.f === f));
      const list = CAT.products.filter(p => p.category === catId && (f === 'all' || p.material === f))
        .sort((a, b) => (a.price == null) - (b.price == null) || (a.price - b.price) || ((a.num || 0) - (b.num || 0)));
      prodEl.innerHTML = list.map(productCard).join('');
      const cat = CAT.categories.find(c => c.id === catId);
      const perks = document.querySelector('.perks');
      if(cat && cat.minNote && perks && !perks.querySelector('.min')) perks.insertAdjacentHTML('afterbegin', `<span class="min">&#10022; ${esc(cat.minNote)}</span>`);
      prodEl.querySelectorAll('.product').forEach(wireCard);
    };
    if(seg) seg.querySelectorAll('button').forEach(b => b.onclick = () => { f = b.dataset.f; render(); });
    render();
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if(target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150);
  }

  function productCard(p){
    const slides = p.photos.map((ph, i) => `<div class="car-slide">${p.champagne && !i ? '<span class="champ-flag">Champagne not included</span>' : ''}<img src="${ph.src}" alt="${esc(ph.alt)}" class="${ph.fit === 'contain' ? 'contain' : ''}" loading="lazy" onerror="${FALLBACK}"></div>`).join('')
;
    const inside = `<div class="inside" hidden><ul class="bag-contents">${p.items.map(([n, q]) => `<li><b>${esc(n)}</b><span>${esc(q)}</span></li>`).join('')}</ul>${p.champagne ? `<p class="champ-note"><b>Champagne not included:</b> drop yours off before pickup, or add it after.</p>` : ''}</div>`;
    const wrapOk = p.wrap !== false;
    return `<article class="product" id="${p.id}" data-id="${p.id}">
      <div class="carousel">${p.placeholder ? '<span class="ph-flag">Sample</span>' : ''}<div class="car-track">${slides}</div></div>
      <div class="p-body">
        ${p.num ? `<div class="p-num">Basket #${p.num}</div>` : ''}
        <div class="p-head"><h3>${esc(p.name)}</h3><span class="p-price">${p.price == null ? '<small style="font:700 .8rem Mulish,sans-serif;color:var(--muted)">Price coming soon</small>' : money(p.price)}</span></div>
        ${p.size ? `<div class="p-size">${esc(p.size)}</div>` : ''}
        <button type="button" class="p-link" data-contents aria-expanded="false">See what's inside →</button>
        ${inside}
        ${wrapOk ? `<div class="addon">
          <label class="chk"><input type="checkbox" data-wrap> ${esc(CAT.wrapAddon.label)} (+$${CAT.wrapAddon.price})</label>
        </div>` : ''}
        ${p.capri && CAT.capriAddon ? `<div class="addon">
          <label class="chk"><input type="checkbox" data-capri> Add a ${esc(CAT.capriAddon.label)} (+${money(CAT.capriAddon.price)} each)</label>
        </div>` : ''}
        <div class="buy">
          <div class="qty"><button type="button" data-q="-1" aria-label="Decrease quantity">−</button><input type="text" inputmode="numeric" value="1" aria-label="Quantity"><button type="button" data-q="1" aria-label="Increase quantity">+</button></div>
          <button type="button" class="btn btn-teal" data-add ${p.price == null ? 'disabled' : ''}>Add to Cart</button>
        </div>
      </div>
    </article>`;
  }
  function wireCard(card){
    makeCarousel(card.querySelector(".carousel"));
    const p = CAT.products.find(x => x.id === card.dataset.id);
    card.querySelectorAll('.car-slide img').forEach((img, i) => img.onclick = () => openLightbox(p.photos, i));
    const btn = card.querySelector('[data-contents]'), inside = card.querySelector('.inside');
    btn.onclick = () => { inside.hidden = !inside.hidden; btn.setAttribute('aria-expanded', !inside.hidden); btn.textContent = inside.hidden ? "See what's inside →" : 'Hide contents ↑'; };
    const wrap = card.querySelector('[data-wrap]');
    const q = card.querySelector('.qty input');
    card.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { q.value = Math.max(1, (parseInt(q.value) || 1) + +b.dataset.q); });
    card.querySelector('[data-add]').onclick = () => {
      const ribbon = wrap && wrap.checked ? 'Tulle and raffia' : null;
      const capri = card.querySelector('[data-capri]');
      addToCart(card.dataset.id, Math.max(1, parseInt(q.value) || 1), ribbon, !!(capri && capri.checked));
    };
  }

  /* ---------- Cart (kept in this browser, shared across pages) ---------- */
  const CART_KEY = 'gcg-cart-v2', BRAND_KEY = 'gcg-branding-v1', SENT_KEY = 'gcg-branding-sent';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch(e) { cart = []; }
  const save = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch(e) {} };
  if(PAGE === 'thanks'){
    // Welcome-bag orders need the customer's logo and business info: show that step before the cart is cleared.
    const bags = cart.some(l => { const p = CAT.products.find(x => x.id === l.id); return p && p.category === 'vacation'; });
    let sent = {};
    try { sent = JSON.parse(sessionStorage.getItem(SENT_KEY)) || {}; } catch(e) {}
    const step = document.getElementById('logoStep'), got = document.getElementById('logoGot');
    const note = document.getElementById('logoNote');
    if(bags && sent.logo && got){
      got.hidden = false; if(note) note.hidden = true;
      document.getElementById('gotRef').textContent = sent.ref;
    } else if(step && bags){
      step.hidden = false; if(note) note.hidden = true;
      const subject = 'Logo & business info for my welcome bag order' + (sent.ref ? ' (' + sent.ref + ')' : '');
      document.getElementById('logoMail').href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent('Name on the order:\nBusiness name:\nDetails for the card (phone, website, etc.):\n\nLogo file attached.');
    }
    cart = []; save();
    try { sessionStorage.removeItem(SENT_KEY); localStorage.removeItem(BRAND_KEY); } catch(e) {}
  }
  const product = id => CAT.products.find(p => p.id === id);
  const unitPrice = l => product(l.id).price + (l.ribbon ? CAT.wrapAddon.price : 0) + (l.capri ? CAT.capriAddon.price : 0);
  function addToCart(id, qty, ribbon, capri = false){
    const hit = cart.find(l => l.id === id && l.ribbon === ribbon && !!l.capri === capri);
    hit ? hit.qty += qty : cart.push({ id, qty, ribbon, capri });
    save(); renderCart(); toast(`Added ${qty} × ${product(id).name}`);
  }
  const drawer = document.getElementById('drawer'), scrim = document.getElementById('scrim');
  const openCart = () => { drawer.classList.add('open'); scrim.classList.add('open'); drawer.setAttribute('aria-hidden','false'); };
  const closeCart = () => { drawer.classList.remove('open'); scrim.classList.remove('open'); drawer.setAttribute('aria-hidden','true'); };
  document.getElementById('cartBtn').onclick = openCart;
  document.getElementById('cartClose').onclick = closeCart; scrim.onclick = closeCart;
  function renderCart(){
    cart = cart.filter(l => product(l.id) && product(l.id).price != null);
    document.getElementById('cartCount').textContent = cart.reduce((n, l) => n + l.qty, 0);
    const linesEl = document.getElementById('cartLines'), foot = document.getElementById('cartFoot');
    if(!cart.length){ linesEl.innerHTML = '<p class="empty">Your cart is empty.</p>'; foot.style.display = 'none'; return; }
    foot.style.display = '';
    linesEl.innerHTML = cart.map((l, i) => { const p = product(l.id); return `<div class="line">
      <img src="${p.photos[0].src}" alt="" onerror="${FALLBACK}">
      <div><b>${esc(p.name)}</b><small>${money(p.price)} each${l.ribbon ? ` · ${esc(CAT.wrapAddon.label)} (+${money(CAT.wrapAddon.price)})` : ''}${l.capri ? ` · ${esc(CAT.capriAddon.label)} (+${money(CAT.capriAddon.price)})` : ''}</small>
        <div class="qty" style="margin-top:6px;transform:scale(.85);transform-origin:left"><button data-li="${i}" data-d="-1" aria-label="Decrease">−</button><input value="${l.qty}" readonly aria-label="Quantity"><button data-li="${i}" data-d="1" aria-label="Increase">+</button></div>
        <button class="rm" data-rm="${i}">Remove</button></div>
      <span class="amt">${money(unitPrice(l) * l.qty)}</span></div>`; }).join('');
    linesEl.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const l = cart[b.dataset.li]; l.qty = Math.max(1, l.qty + +b.dataset.d); save(); renderCart(); });
    linesEl.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { cart.splice(+b.dataset.rm, 1); save(); renderCart(); });
    const short = CAT.categories.filter(c => c.minQty).map(c => {
      const n = cart.filter(l => product(l.id).category === c.id).reduce((t, l) => t + l.qty, 0);
      return n && n < c.minQty ? `${c.minNote}. You have ${n}; add ${c.minQty - n} more to check out.` : null;
    }).filter(Boolean);
    const minEl = document.getElementById('minMsg');
    minEl.textContent = short.join(' '); minEl.className = short.length ? 'form-msg err' : 'form-msg';
    document.getElementById('checkoutBtn').disabled = short.length > 0;
    document.getElementById('branding').hidden = !hasBags();
    const sub = cart.reduce((s, l) => s + unitPrice(l) * l.qty, 0);
    const tax = Math.round(sub * CAT.salesTaxPct) / 100;
    document.getElementById('tSub').textContent = money(sub);
    document.getElementById('tTax').textContent = money(tax);
    document.getElementById('tTotal').textContent = money(sub + tax);
  }
  /* Branding for welcome bags: business name, card details and logo, collected before checkout.
     Text is kept with the cart in this browser; the logo goes to a private Supabase bucket only at checkout. */
  function hasBags(){ return cart.some(l => product(l.id).category === 'vacation'); }
  const bName = document.getElementById('bName'), bCard = document.getElementById('bCard');
  const bLogo = document.getElementById('bLogo'), bLater = document.getElementById('bLater');
  const LOGO_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'application/pdf'], LOGO_MAX = 10 * 1024 * 1024;
  try { const b = JSON.parse(localStorage.getItem(BRAND_KEY)) || {}; bName.value = b.name || ''; bCard.value = b.card || ''; bLater.checked = !!b.later; } catch(e) {}
  const saveBrand = () => { try { localStorage.setItem(BRAND_KEY, JSON.stringify({ name: bName.value, card: bCard.value, later: bLater.checked })); } catch(e) {} };
  const logoReq = () => { document.getElementById('bLogoReq').hidden = bLater.checked; };
  [bName, bCard].forEach(el => el.addEventListener('input', saveBrand));
  bLater.addEventListener('change', () => { saveBrand(); logoReq(); });
  logoReq();
  const logoProblem = f => !f ? null
    : !LOGO_TYPES.includes(f.type) ? 'Your logo needs to be a PNG, JPG, WebP, GIF or PDF file.'
    : f.size > LOGO_MAX ? 'Your logo file is over 10 MB. Please choose a smaller file.' : null;
  bLogo.addEventListener('change', () => {
    const problem = logoProblem(bLogo.files[0]), m = document.getElementById('checkoutMsg');
    m.className = problem ? 'form-msg err' : 'form-msg'; m.textContent = problem || '';
  });
  const newRef = () => { const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', b = crypto.getRandomValues(new Uint8Array(6)); return 'GCG-' + [...b].map(n => A[n % 36]).join(''); };
  const sbHeaders = { apikey: GCG_KEY, Authorization: 'Bearer ' + GCG_KEY };
  // Saves the branding and returns its reference, or throws a message for the shopper.
  async function sendBranding(){
    const name = bName.value.trim(), file = bLogo.files[0];
    if(!name) throw new Error('Please enter your business name under "Your branding".');
    if(!file && !bLater.checked) throw new Error('Please upload your logo, or tick "I\'ll email my logo later".');
    const problem = logoProblem(file); if(problem) throw new Error(problem);
    const ref = newRef();
    let logo_path = null;
    if(file){
      const clean = file.name.replace(/[^A-Za-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(-80) || 'logo';
      logo_path = ref + '/' + clean;
      const up = await fetch(`${GCG_URL}/storage/v1/object/logos/${logo_path}`, {
        method: 'POST', headers: { ...sbHeaders, 'Content-Type': file.type, 'x-upsert': 'false' }, body: file
      }).catch(() => null);
      if(!up || !up.ok) throw new Error('We couldn\'t upload your logo. Please try again, or tick "I\'ll email my logo later" to continue.');
    }
    const row = await fetch(`${GCG_URL}/rest/v1/gcg_branding`, {
      method: 'POST', headers: { ...sbHeaders, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ ref, business_name: name, card_info: bCard.value.trim() || null, logo_path, email_later: !file })
    }).catch(() => null);
    // If the details can't be saved, checkout still goes ahead: Square's page asks for them instead.
    if(!row || !row.ok) return { ref: null, logo: false };
    return { ref, logo: !!file };
  }
  renderCart();
  /* Checkout: a Supabase function prices the cart from the catalog and returns a Square checkout link. */
  const checkoutBtn = document.getElementById('checkoutBtn');
  checkoutBtn.onclick = async () => {
    const m = document.getElementById('checkoutMsg');
    m.className = 'form-msg'; checkoutBtn.disabled = true; checkoutBtn.textContent = 'Starting secure checkout…';
    let brand = { ref: null, logo: false };
    if(hasBags()){
      try { brand = await sendBranding(); }
      catch(e) {
        m.className = 'form-msg err'; m.textContent = e.message;
        document.getElementById('branding').scrollIntoView({ behavior: 'smooth', block: 'start' });
        checkoutBtn.disabled = false; checkoutBtn.textContent = 'Checkout →'; return;
      }
      try { sessionStorage.setItem(SENT_KEY, JSON.stringify(brand)); } catch(e) {}
    }
    try {
      const r = await fetch(GCG_URL + '/functions/v1/square-checkout', {
        method: 'POST', headers: { 'Content-Type': 'application/json', apikey: GCG_KEY },
        body: JSON.stringify({ cart: cart.map(l => ({ id: l.id, qty: l.qty, wrap: !!l.ribbon, capri: !!l.capri })), returnUrl: new URL('thank-you.html', location.href).href, ref: brand.ref })
      });
      const d = await r.json().catch(() => ({}));
      if(r.ok && d.url){ location.href = d.url; return; }
      throw Object.assign(new Error(d.error || ''), { fromServer: true });
    } catch(e) {
      m.className = 'form-msg err';
      m.textContent = (e.fromServer && e.message ? e.message + ' ' : 'Online checkout isn\'t available right now. ') + 'To order, email us at ' + EMAIL + '.';
    }
    checkoutBtn.disabled = false; checkoutBtn.textContent = 'Checkout →';
  };

  let toastT;
  function toast(t){ const el = document.getElementById('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2200); }

  /* ---------- Gallery + lightbox ---------- */
  const lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg');
  let pics = [], cur = 0;
  const show = i => { cur = (i + pics.length) % pics.length; lbImg.src = pics[cur].src; lbImg.alt = pics[cur].alt; };
  const closeLb = () => lb.classList.remove('open');
  function openLightbox(list, i){ pics = list; show(i); lb.classList.add('open'); }
  document.getElementById('lbPrev').onclick = () => show(cur - 1);
  document.getElementById('lbNext').onclick = () => show(cur + 1);
  document.getElementById('lbClose').onclick = closeLb;
  lb.onclick = e => { if(e.target === lb) closeLb(); };
  let x0 = null;
  lb.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  lb.addEventListener('touchend', e => { if(x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if(Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape'){ closeLb(); closeCart(); }
    if(lb.classList.contains('open') && e.key === 'ArrowLeft') show(cur - 1);
    if(lb.classList.contains('open') && e.key === 'ArrowRight') show(cur + 1);
  });
  const gal = document.getElementById('gal');
  if(gal){
    const seen = new Set();
    const add = ph => { if(!seen.has(ph.src)){ seen.add(ph.src); pics.push(ph); } };
    (CAT.gallery || []).forEach(add);
    CAT.products.filter(p => !p.placeholder).forEach(p => p.photos.filter(ph => ph.gallery !== false).forEach(add));
    gal.innerHTML = pics.map((ph, i) => `<button type="button" data-i="${i}" aria-label="Enlarge: ${esc(ph.alt)}"><img src="${ph.src}" alt="${esc(ph.alt)}" loading="lazy" onerror="this.closest('button').remove()"></button>`).join('');
    const galPics = pics;
    gal.querySelectorAll('button').forEach(b => b.onclick = () => openLightbox(galPics, +b.dataset.i));
  }

  /* ---------- Reviews: show approved ones, submit new ones for approval ---------- */
  const rf = document.getElementById('reviewForm');
  if(rf){
    const sbr = sbClient(REVIEWS_URL, REVIEWS_KEY);
    const listEl = document.getElementById('reviewList'), m = document.getElementById('reviewMsg');
    const stars = n => '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n);
    if(sbr) sbr.from('gcg_reviews').select('rating,name,org,body,created_at').order('created_at', { ascending: false }).limit(50)
      .then(({ data, error }) => {
        if(error){ console.error(error); return; }
        if(data && data.length) listEl.innerHTML = data.map(r => `<div class="review"><span class="stars" aria-label="${r.rating} out of 5 stars">${stars(r.rating)}</span>
          <p>${esc(r.body)}</p><small>${esc(r.name)}${r.org ? ' · ' + esc(r.org) : ''}</small></div>`).join('');
      });
    rf.addEventListener('submit', async e => {
      e.preventDefault();
      const fd = new FormData(rf);
      const payload = { rating: +fd.get('rating') || 0, name: (fd.get('name')||'').trim(), org: (fd.get('org')||'').trim() || null, body: (fd.get('text')||'').trim() };
      if(!payload.rating || !payload.name || !payload.body){ m.className = 'form-msg err'; m.textContent = 'Please choose a star rating and fill in your name and review.'; return; }
      if(!sbr){ m.className = 'form-msg ok'; m.textContent = 'Thanks! (Preview: reviews will be saved once this form is connected.)'; return; }
      const btn = rf.querySelector('button[type=submit]'); btn.disabled = true;
      try{
        const { error } = await sbr.from('gcg_reviews').insert([payload]);
        if(error) throw error;
        rf.reset(); m.className = 'form-msg ok'; m.textContent = "Thank you! Your review has been sent and will appear once it's approved.";
      }catch(err){
        console.error(err); m.className = 'form-msg err'; m.textContent = 'Sorry, something went wrong. Please try again, or email us at ' + EMAIL + '.';
      }finally{ btn.disabled = false; }
    });
  }

  /* ---------- Consultation form (Supabase) ---------- */
  const form = document.getElementById('inquiryForm');
  if(form && window.supabase){
    const sb = sbClient(LEADS_URL, LEADS_KEY);
    const btn = document.getElementById('submitBtn'), msg = document.getElementById('formMsg');
    const showMsg = (kind, text) => { msg.className = 'form-msg ' + kind; msg.textContent = text; };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      msg.className = 'form-msg';
      const fd = new FormData(form);
      const payload = {
        name: (fd.get('name')||'').trim(),
        company: (fd.get('company')||'').trim() || null,
        email: (fd.get('email')||'').trim(),
        phone: (fd.get('phone')||'').trim() || null,
        inquiry_type: fd.get('inquiry_type') || 'general',
        units: (fd.get('units')||'').trim() || null,
        message: (fd.get('message')||'').trim() || null,
        source: 'website'
      };
      if(!payload.name || !payload.email || !payload.inquiry_type){ showMsg('err', "Please fill in your name, email, and what you're interested in."); return; }
      btn.disabled = true; const orig = btn.textContent; btn.textContent = 'Sending…';
      try{
        const { error } = await sb.from('gcg_inquiries').insert([payload]);
        if(error) throw error;
        form.reset();
        showMsg('ok', "Thank you! Your request is in. We'll be in touch within one business day.");
      }catch(err){
        console.error(err);
        showMsg('err', 'Sorry, something went wrong. Please email us at ' + EMAIL + " and we'll take care of you.");
      }finally{ btn.disabled = false; btn.textContent = orig; }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();
