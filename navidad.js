// ECLAT&GLAMOUR — decoración navideña (banner, lazo, destellos y gorrito).
// Se quita sola el 7 de enero de 2027. Para quitarla antes, borra la línea
// <script src="navidad.js"> de index.html.
(function () {
  if (Date.now() >= Date.parse('2027-01-07T00:00:00-05:00')) return;

  const css = `
  .navidad-banner { display: block; background: linear-gradient(90deg, #6e0f22, #a3142f 50%, #6e0f22); color: #ffe7a8;
    text-align: center; text-decoration: none; padding: 11px 16px; border-bottom: 2px solid #d9b25f;
    font-family: 'Bodoni Moda', serif; font-size: 1.02rem; }
  .navidad-banner span { display: block; font-family: 'Jost', sans-serif; font-size: .78rem; color: #fff; letter-spacing: .03em; }
  header { border-bottom: 2px solid #d9b25f; }
  .navidad-lazo { width: 34px; margin: 0 auto 0 12px; }
  .navidad-destello { position: absolute; z-index: 0; color: #c9962e; pointer-events: none; line-height: 1;
    text-shadow: 0 0 8px #ffe7a8; animation: navidad-brillar 2.8s ease-in-out infinite; }
  @keyframes navidad-brillar { 0%, 100% { opacity: .15; transform: scale(.6) rotate(0); } 50% { opacity: 1; transform: scale(1.1) rotate(25deg); } }
  .float-wa { background: #a3142f; border: 2px solid #d9b25f; }
  .navidad-gorro { position: absolute; top: -15px; right: -6px; width: 32px; transform: rotate(18deg); pointer-events: none; }
  @media (prefers-reduced-motion: reduce) { .navidad-destello { animation: none; opacity: .7; } }
  `;
  const estilo = document.createElement('style');
  estilo.textContent = css;
  document.head.appendChild(estilo);

  const header = document.querySelector('header');
  if (header) {
    const banner = document.createElement('a');
    banner.className = 'navidad-banner';
    banner.href = 'https://wa.me/593967937808?text=' + encodeURIComponent('Hola, quiero ideas de regalos para esta Navidad 🎁');
    banner.target = '_blank';
    banner.rel = 'noopener';
    banner.innerHTML = '🎁 Regala belleza esta Navidad<span>Toca aquí y pide tu idea de regalo por WhatsApp</span>';
    header.after(banner);

    const logo = header.querySelector('.brand-logo');
    if (logo) logo.insertAdjacentHTML('afterend',
      '<svg class="navidad-lazo" viewBox="0 0 40 32" aria-hidden="true"><g fill="#a3142f" stroke="#d9b25f" stroke-width="1.5" stroke-linejoin="round"><path d="M18 13 3 4v18z"/><path d="M22 13 37 4v18z"/><path d="m18 15-7 15 6-2 4-12zM22 15l7 15-6-2-4-12z"/><circle cx="20" cy="13" r="4.5"/></g></svg>');
  }

  const hero = document.querySelector('.hero');
  if (hero) {
    [[6,12],[15,68],[24,28],[33,84],[68,82],[77,22],[86,62],[93,16],[50,6]].forEach(([x, y], i) => {
      const d = document.createElement('span');
      d.className = 'navidad-destello';
      d.setAttribute('aria-hidden', 'true');
      d.textContent = '✦';
      d.style.cssText = `left:${x}%;top:${y}%;font-size:${14 + (i % 3) * 8}px;animation-delay:${(i % 4) * 0.7}s`;
      hero.insertBefore(d, hero.querySelector('.hero-inner'));
    });
  }

  const wa = document.querySelector('.float-wa');
  if (wa) wa.insertAdjacentHTML('beforeend',
    '<svg class="navidad-gorro" viewBox="0 0 40 32" aria-hidden="true"><path d="M5 25C7 11 17 3 27 5c6 1 9 7 9 13-4-5-7-5-9-4l4 11z" fill="#c92a32" stroke="#fff"/><rect x="2" y="23" width="32" height="7" rx="3.5" fill="#fff"/><circle cx="35" cy="19" r="4.5" fill="#fff"/></svg>');
})();
