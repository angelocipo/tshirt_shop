/* Menu di testata condiviso.
   Un solo posto da modificare: la costante MENU qui sotto.
   Ogni pagina mette solo il segnaposto  <nav class="nav" data-site-nav></nav>
   e carica questo file:  <script defer src="site-nav.js"></script>
   (prima di i18n.js e nav-mobile.js — entrambi funzionano anche sul menu iniettato).

   COME MODIFICARE IL MENU
   - aggiungere una voce di primo livello: nuovo oggetto in MENU.items
   - aggiungere un prodotto: nuovo { it, en, href } dentro il "sub" giusto
   - voce non ancora cliccabile: ometti href e diventa testo grigio "in arrivo"
   Le etichette EN sono opzionali: se manca "en" la voce non viene tradotta. */
(function () {
  if (window.tsSiteNav) return; // il file viene caricato sia da <head> sia da <helmet>
  // Vercel Speed Insights (solo sul dominio live, non in anteprima locale)
  if (/tshirt-shop\.online$/.test(location.hostname)) {
    window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
    var siScript = document.createElement('script');
    siScript.defer = true;
    siScript.src = '/_vercel/speed-insights/script.js';
    document.head.appendChild(siScript);
  }
  var MENU = {
    brand: { href: '/', logo: 'img/logo-tshirt-shop.webp', name: 'TSHIRT SHOP ONLINE' },
    whatsapp: { href: 'https://api.whatsapp.com/send/?phone=393396021366', it: 'Preventivo WhatsApp', en: 'Quote on WhatsApp' },
    items: [
      { it: 'PROMO', en: 'Promo', href: 'promozioni.html', accent: true, sub: [
        { it: '100 Magliette + Stampa', en: '100 T-Shirts + Printing', promo: true, href: 'promozione-100-magliette.html' },
        { it: 'Felpe Personalizzate', en: 'Custom Hoodies', promo: true, href: 'promozione-felpe.html' },
        { it: 'Polo Personalizzate', en: 'Custom Polos', promo: true, href: 'promozione-polo.html' },
      ] },
      { it: 'Uomo', en: 'Men', href: 'uomo.html', sub: [
        { it: 'T-shirt', en: 'T-shirts', href: 'tshirt-uomo.html' },
        { it: 'Polo', en: 'Polo', href: 'polo-uomo.html' },
        { it: 'Camicie', en: 'Shirts', href: 'camicie-uomo.html' },
        { it: 'Camici da laboratorio', en: 'Lab coats', href: 'camici-uomo.html' },
        { it: 'Sport', en: 'Sport', href: 'sport-uomo.html' },
        { it: 'Felpe', en: 'Sweatshirts', href: 'felpe.html' },
        { it: 'Gilet', en: 'Vests', href: 'gilet-uomo.html' },
        { it: 'Giubbotti', en: 'Jackets', href: 'giubbotti-uomo.html' },
        { it: 'Stampa Oro, Argento, Ologramma', en: 'Gold, Silver, Hologram Print', href: 'maglietta-oro-argento-ologramma.html' },
      ] },
      { it: 'Donna', en: 'Women', href: 'donna.html', sub: [
        { it: 'T-shirt', en: 'T-shirts', href: 'tshirt-donna.html' },
        { it: 'Polo', en: 'Polo', href: 'polo-donna.html' },
        { it: 'Camicie', en: 'Shirts', href: 'camicie-donna.html' },
        { it: 'Camici da laboratorio', en: 'Lab coats', href: 'camici.html' },
        { it: 'Sport', en: 'Sport', href: 'sport-donna.html' },
        { it: 'Felpe', en: 'Sweatshirts', href: 'felpe.html' },
        { it: 'Gilet', en: 'Vests', href: 'gilet-donna.html' },
        { it: 'Giubbotti', en: 'Jackets', href: 'giubbotti-donna.html' },
      ] },
      { it: 'Bambino', en: 'Kids', href: 'bambino.html', sub: [
        { it: 'T-shirt', en: 'T-shirts', href: 'tshirt-bambino.html' },
        { it: 'Polo', en: 'Polo', href: 'polo-bambino.html' },
        { it: 'Felpe', en: 'Sweatshirts', href: 'felpe-bambino.html' },
        { it: 'Giubbotti', en: 'Jackets', href: 'giubbotti-bambino.html' },
      ] },
      { it: 'Sport', en: 'Sport', href: 'sport.html', sub: [
        { it: 'Sport Uomo', en: 'Men\'s Sport', href: 'sport-uomo.html' },
        { it: 'Sport Donna', en: 'Women\'s Sport', href: 'sport-donna.html' },
        { it: 'Polo tecniche', en: 'Technical polos', href: 'sport.html#polo' },
        { it: 'T-shirt tecniche', en: 'Technical T-shirts', href: 'sport.html#tshirt' },
        { it: 'Shorts e gonne sport', en: 'Sports shorts and skirts', href: 'sport.html#shorts' },
        { it: 'Canotte e top', en: 'Vests and tops', href: 'sport.html#canotte' },
        { it: 'Leggings', en: 'Leggings', href: 'sport.html#leggings' },
        { it: 'Pantaloni e tute', en: 'Trousers and tracksuits', href: 'sport.html#pantaloni' },
        { it: 'Felpe e giacche', en: 'Sweatshirts and jackets', href: 'sport.html#felpe' },
        { it: 'Completi calcio', en: 'Football kits', href: 'sport.html#calcio' },
      ] },
      { it: 'Tema', en: 'Themes', href: 'temi.html', sub: [
        { it: 'Italian Lifestyle', en: 'Italian Lifestyle', href: 'temi.html#italian-lifestyle' },
      ] },
      { it: 'Lavoro', en: 'Workwear', href: 'lavoro.html', sub: [
        { it: 'Alta visibilità', en: 'High visibility', href: 'alta-visibilita.html' },
        { it: 'Camicie', en: 'Shirts', href: 'camicie.html' },
        { it: 'Camici da laboratorio', en: 'Lab coats', href: 'camici.html' },
      ] },
      { it: 'Gadget', en: 'Gadgets', href: 'cappellini.html', sub: [
        { it: 'Cappellini', en: 'All caps', href: 'cappellini.html' },
        { it: 'Zaini', en: 'Backpacks', href: 'zaini.html' },
        { it: 'Shopper', en: 'Tote bags', href: 'shopper.html' },
      ] },
      { it: 'Solo stampa', en: 'Print only', href: 'solo-stampa.html' },
      { it: 'Esempi', en: 'Examples', href: 'esempi.html' },
    ],
  };

  var CSS = [
    'nav.nav[data-site-nav] { flex-wrap: wrap; row-gap: var(--space-2); }',
    'nav.nav[data-site-nav] .nav-brand { flex: 0 0 100%; text-decoration: none; color: inherit; white-space: nowrap; font-family: var(--font-heading); font-weight: 800; display: flex; align-items: center; gap: 10px; }',
    'nav.nav[data-site-nav] .nav-brand img { height: 34px; width: auto; display: block; flex: none; }',
    'nav.nav[data-site-nav] > a:not(.nav-brand) { font-size: 14px; }',
    'nav.nav[data-site-nav] .btn-primary, nav.nav[data-site-nav] .btn-primary:hover { font-size: 14px; padding: 10px 16px; white-space: nowrap; color: var(--color-bg); }',
    'nav.nav[data-site-nav] .nav-drop { position: relative; display: inline-flex; align-items: center; }',
    'nav.nav[data-site-nav] .nav-sub { position: absolute; top: 100%; left: 0; min-width: 280px; background: var(--color-neutral-200); box-shadow: 0 8px 24px rgba(0,0,0,.12); display: none; flex-direction: column; z-index: 60; }',
    'nav.nav[data-site-nav] .nav-drop:hover > .nav-sub, nav.nav[data-site-nav] .nav-drop:focus-within > .nav-sub { display: flex; }',
    'nav.nav[data-site-nav] .nav-sub > a { padding: 16px 20px; font-size: 14px; text-decoration: none; color: var(--color-text); white-space: nowrap; }',
    'nav.nav[data-site-nav] .nav-sub > a:hover { background: var(--color-neutral-300); }',
    'nav.nav[data-site-nav] .nav-sub > span:not(.nav-drop) { padding: 16px 20px; font-size: 14px; color: var(--color-text); white-space: nowrap; }',
    'nav.nav[data-site-nav] .nav-lang { display: flex; align-items: center; border: 1px solid var(--color-divider); margin-left: auto; }',
    'nav.nav[data-site-nav] .nav-lang button { font-family: var(--font-heading); font-size: 12px; letter-spacing: .06em; padding: 7px 10px; border: none; background: transparent; color: var(--color-neutral-700); font-weight: 600; cursor: pointer; }',
    'nav.nav[data-site-nav] .nav-lang button + button { border-left: 1px solid var(--color-divider); }',
    'nav.nav[data-site-nav] .nav-cart { display: inline-flex; align-items: center; gap: 7px; border: 1px solid var(--color-divider); padding: 6px 11px; text-decoration: none; color: var(--color-text); font-family: var(--font-heading); font-weight: 700; font-size: 13px; letter-spacing: .04em; }',
    'nav.nav[data-site-nav] .nav-cart:hover { background: color-mix(in srgb, var(--color-accent) 12%, transparent); }',
    'nav.nav[data-site-nav] .nav-cart svg { flex: none; }',
    'nav.nav[data-site-nav] > .btn-primary, nav.nav[data-site-nav] .nav-cart { height: 40px; box-sizing: border-box; padding-top: 0; padding-bottom: 0; display: inline-flex; align-items: center; justify-content: center; }',
    'nav.nav[data-site-nav] .nav-cart[data-cart-full="1"] { border-color: var(--color-accent); color: var(--color-accent-700); }',
    '@media (min-width: 701px) {',
    '  nav.nav[data-site-nav] .nav-lang, nav.nav[data-site-nav] > .btn-primary, nav.nav[data-site-nav] > .nav-cart { height: 30px; min-height: 0; box-sizing: border-box; align-self: center; }',
    '  nav.nav[data-site-nav] .nav-lang button { height: 100%; padding-top: 0; padding-bottom: 0; }',
    '  nav.nav[data-site-nav] > .btn-primary { font-size: 13px; }',
    '}',
    '@media (max-width: 700px) {',
    '  :has(> nav.nav[data-site-nav]) { padding-top: 5px !important; }',
    '  nav.nav[data-site-nav] { padding-top: 0 !important; }',
    '  nav.nav[data-site-nav] { justify-content: center; row-gap: 4px; padding-left: 0 !important; padding-right: 0 !important; box-sizing: border-box; position: relative; }',
    '  nav.nav[data-site-nav]::before { content: ""; order: -1; flex: 0 0 100%; height: 0; }',
    '  nav.nav[data-site-nav] .nav-brand { order: -3; flex: 1 1 0; min-width: 0; justify-content: flex-start; gap: 6px; white-space: nowrap; }',
    '  nav.nav[data-site-nav] .nav-brand img { height: 38px; }',
    '  nav.nav[data-site-nav] .nav-lang { order: -2; position: absolute; right: 0; top: 19px; transform: translateY(-50%); margin: 0; flex: none; }',
    '  nav.nav[data-site-nav] .nav-brand > span { position: absolute; left: 50%; transform: translateX(-50%); max-width: calc(100% - 200px); text-align: center; font-size: clamp(11px, 3.6vw, 17px); line-height: 1; white-space: nowrap; overflow: hidden; text-overflow: clip; }',
    '  nav.nav[data-site-nav] > a, nav.nav[data-site-nav] .nav-drop > a { padding-top: 2px; padding-bottom: 2px; }',
    '  nav.nav[data-site-nav]::after { content: ""; order: 1; flex: 0 0 100%; height: 0; }',
    '  nav.nav[data-site-nav] > .btn-primary, nav.nav[data-site-nav] > .nav-cart { order: 2; }',
    '  nav.nav[data-site-nav] .btn-primary { margin-left: 0; flex: 1 1 0; }',
    '  nav.nav[data-site-nav] .nav-sub { display: none; }',
    '  nav.nav[data-site-nav] .nav-cart { flex: none; width: var(--nav-lang-w, auto); padding-left: 0; padding-right: 0; margin-left: 8px; justify-content: center; }',
    '  nav.nav[data-site-nav] > .btn-primary, nav.nav[data-site-nav] > .nav-cart { height: 30px; min-height: 0; font-size: 13px; margin-top: 10px; margin-bottom: 0; align-self: center; }',
    '}',
    // alcune pagine nascondono i link del menu sotto i 600px con ".nav a { display: none }":
    // qui li rimettiamo, altrimenti su telefono resterebbe solo il logo.
    'nav.nav[data-site-nav] > a, nav.nav[data-site-nav] .nav-drop > a,',
    'nav.nav[data-site-nav] .nav-sub > a { display: flex; align-items: center; }',
    'nav.nav[data-site-nav] > a.btn-primary { display: inline-flex; }',
  ].join('\n');

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function en(node) {
    return node.en ? ' data-en="' + esc(node.en) + '"' : '';
  }
  // Livello 2 del menu (voci del sottomenu: nessuna ha pi\u00f9 un ulteriore sottolivello).
  function renderChild(node) {
    if (!node.href) return '<span' + en(node) + '>' + esc(node.it) + '</span>';
    if (node.promo) return '<a href="' + esc(node.href) + '"><span style="color:#ec3013;font-weight:800;margin-right:5px;">PROMO</span><span' + en(node) + '>' + esc(node.it) + '</span></a>';
    return '<a href="' + esc(node.href) + '"' + en(node) + '>' + esc(node.it) + '</a>';
  }
  function renderTop(item) {
    var style = item.accent ? ' style="color:#ec3013;font-weight:800;"' : '';
    var link = '<a href="' + esc(item.href || '#') + '"' + en(item) + style + '>' + esc(item.it) + '</a>';
    if (!item.sub || !item.sub.length) return link;
    return '<span class="nav-drop">' + link +
      '<span class="nav-sub">' + item.sub.map(renderChild).join('') + '</span></span>';
  }

  function html() {
    var b = MENU.brand;
    var out = '<a href="' + esc(b.href) + '" class="nav-brand"><img src="' + esc(b.logo) + '" alt="' + esc(b.name) + '"><span>' +
      esc(b.name) + '</span></a>';
    out += MENU.items.map(renderTop).join('');
    out += '<span class="nav-lang">' +
      '<button type="button" data-lang="it" aria-pressed="true">IT</button>' +
      '<button type="button" data-lang="en" aria-pressed="false">EN</button></span>';
    out += '<a class="btn btn-primary" href="' + esc(MENU.whatsapp.href) + '" style="text-decoration:none;" data-en="' +
      esc(MENU.whatsapp.en) + '">' + esc(MENU.whatsapp.it) + '</a>';
    out += '<a class="nav-cart" href="carrello.html" data-cart-link aria-label="Carrello" title="Carrello">' +
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>' +
      '<path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>' +
      '<span data-cart-count>0</span></a>';
    return out;
  }

  // Il contatore del carrello vive in cart.js: caricalo una volta per tutte le pagine.
  if (!window.tsCart && !document.querySelector('script[data-ts-cart]')) {
    var cartScript = document.createElement('script');
    cartScript.setAttribute('data-ts-cart', '');
    cartScript.defer = true;
    cartScript.src = 'cart.js';
    (document.head || document.documentElement).appendChild(cartScript);
  }

  var style = document.createElement('style');
  style.setAttribute('data-site-nav-css', '');
  style.textContent = CSS;
  (document.head || document.documentElement).appendChild(style);

  function mount() {
    var slots = document.querySelectorAll('[data-site-nav]');
    for (var i = 0; i < slots.length; i++) {
      var el = slots[i];
      if (el.getAttribute('data-site-nav-done') === '1') continue;
      el.innerHTML = html();
      el.setAttribute('data-site-nav-done', '1');
      (function (nav) {
        function syncW() {
          var l = nav.querySelector('.nav-lang');
          if (l && l.offsetWidth) nav.style.setProperty('--nav-lang-w', l.offsetWidth + 'px');
          // su telefono IT/EN è assoluto: allinea il suo bordo destro a quello del carrello
          var c = nav.querySelector('.nav-cart');
          if (!l || !c) return;
          l.style.right = '';
          if (window.matchMedia('(max-width: 700px)').matches && c.offsetWidth) {
            var d = c.getBoundingClientRect().right - l.getBoundingClientRect().right;
            if (Math.abs(d) > 0.5) l.style.right = (-d) + 'px';
          }
        }
        syncW();
        window.addEventListener('resize', syncW);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncW);
        window.addEventListener('load', syncW);
      })(el);
      // Il menu appena iniettato porta il contatore a zero: cart.js lo riallinea subito.
      if (window.tsCart) window.tsCart.paint();
    }
  }


  // Simbolo Roly in alto a destra sulle foto dei prodotti Roly (card negli elenchi e foto
  // principale della pagina prodotto). È un livello sopra l'immagine, non dentro il file:
  // le foto restano pulite per Google Merchant, dove i loghi sovrapposti non sono ammessi.
  var ROLY = ["aifos-ls.html", "aifos.html", "austral-polo.html", "bahrain-donna.html", "bahrain-kids.html", "bahrain.html", "beagle-kids.html", "beagle.html", "carpe-polo-kids.html", "carpe-polo.html", "estrella-donna.html", "estrella-polo-kids.html", "estrella-polo.html", "extreme-donna.html", "extreme-kids.html", "extreme.html", "felpa-aneto.html", "felpa-badet-kids.html", "felpa-badet.html", "felpa-clasica-kids.html", "felpa-clasica.html", "felpa-fuji.html", "felpa-himalaya-kids.html", "felpa-himalaya.html", "felpa-montblanc-kids.html", "felpa-montblanc.html", "felpa-roma-sacra.html", "felpa-ulan-kids.html", "felpa-ulan.html", "felpa-urban-kids.html", "felpa-urban.html", "gilet-jannu.html", "hv-atrio-ls.html", "hv-atrio.html", "hv-delta.html", "hv-foran-ls.html", "hv-foran.html", "hv-polaris.html", "hv-tauri.html", "hv-vega-ls.html", "hv-vega.html", "jamaica-kids.html", "jamaica.html", "maglietta-effetto-jeans-donna.html", "maglietta-effetto-jeans.html", "maglietta-oro-argento-ologramma.html", "maglietta-roma-sacra.html", "monzha.html", "moscu-donna.html", "moscu.html", "murray.html", "nebraska-donna.html", "nebraska-kids.html", "nebraska.html", "pegaso-donna.html", "pegaso-polo-kids.html", "pegaso-polo.html", "pile-new-artic-kids.html", "pile-new-artic.html", "polo-roma-sacra.html", "prince-donna.html", "prince-polo.html", "rudolph.html", "serena.html", "slam-donna.html", "slam.html", "sofia-ls.html", "sofia.html", "star-polo-donna.html", "star-polo-kids.html", "star-polo.html", "tormo.html", "vaccine-donna.html", "vaccine.html"];
  var ROLY_CSS = 'img.roly-mark{position:absolute!important;top:12px!important;right:12px!important;left:auto!important;bottom:auto!important;width:auto!important;height:24px!important;max-width:none!important;min-width:0!important;aspect-ratio:auto!important;object-fit:contain!important;margin:0!important;padding:0!important;border:0!important;background:none!important;pointer-events:none;z-index:2;display:block!important;}';
  function pageOf(href) {
    var h = String(href || '').split('#')[0].split('?')[0];
    return h.slice(h.lastIndexOf('/') + 1);
  }
  function addMark(img) {
    var box = img && img.parentElement;
    if (!box || box.querySelector(':scope > .roly-mark')) return;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    var m = document.createElement('img');
    m.className = 'roly-mark'; m.src = 'img/logo-roly-simbolo.webp'; m.alt = ''; m.setAttribute('aria-hidden', 'true');
    box.appendChild(m);
  }
  function markRoly() {
    if (!document.querySelector('style[data-roly-mark]')) {
      var st = document.createElement('style'); st.setAttribute('data-roly-mark', ''); st.textContent = ROLY_CSS;
      (document.head || document.documentElement).appendChild(st);
    }
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.closest('nav, footer') || ROLY.indexOf(pageOf(a.getAttribute('href'))) < 0) continue;
      var img = a.querySelector('img:not(.roly-mark)');
      if (img) addMark(img);
    }
    if (ROLY.indexOf(pageOf(location.pathname)) >= 0) addMark(document.getElementById('prod-hero'));
  }
  var markQueued = false;
  function queueMark() {
    if (markQueued) return; markQueued = true;
    requestAnimationFrame(function () { markQueued = false; markRoly(); });
  }

  window.tsSiteNav = { menu: MENU, mount: mount };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { mount(); markRoly(); });
  } else {
    mount(); markRoly();
  }
  // I product page sono Design Component: React può rimontare il segnaposto.
  if (window.MutationObserver) {
    var obs = new MutationObserver(function () {
      var slots = document.querySelectorAll('[data-site-nav]:not([data-site-nav-done="1"])');
      if (slots.length) mount();
      queueMark();
    });
    if (document.body) obs.observe(document.body, { childList: true, subtree: true });
    else document.addEventListener('DOMContentLoaded', function () { obs.observe(document.body, { childList: true, subtree: true }); });
  }
})();
