// ECLAT&GLAMOUR — decoración navideña (fondo, franja, franja, mensaje de regalo, destellos y gorritos).
// Se quita sola el 7 de enero de 2027. Para quitarla antes, borra la línea
// <script src="navidad.js"> de index.html.
(function () {
  if (Date.now() >= Date.parse('2027-01-07T00:00:00-05:00')) return;

  const css = `
  body::before { content: ""; position: fixed; inset: 0; z-index: -1; pointer-events: none; opacity: .55;
    background: url("navidad-fondo.webp") center / cover no-repeat; }
  .navidad-franja { height: clamp(130px, 13vw, 180px); border-bottom: 2px solid #d9b25f;
    background: url("navidad-franja.webp?v=2") center top / auto 100% repeat-x #333; }
  .navidad-regalo { position: fixed; right: 86px; bottom: 22px; z-index: 60; max-width: calc(100vw - 100px); min-height: 54px;
    display: flex; flex-direction: column; justify-content: center; text-align: center; text-decoration: none; color: #8e0f26;
    background: rgba(255, 255, 255, .96); border: 1px solid #d9b25f; border-radius: 27px; padding: 6px 18px;
    box-shadow: 0 8px 22px rgba(26, 17, 23, .22); font-family: 'Bodoni Moda', serif; font-weight: 700; font-size: .95rem; }
  .navidad-regalo span { font-family: 'Jost', sans-serif; font-weight: 500; font-size: .74rem; color: #1a1117; }
  .navidad-logo { position: relative; display: inline-block; }
  .navidad-logo .navidad-gorro { top: -11px; left: 24%; right: auto; width: 30px; transform: rotate(-22deg); }
  footer { padding-bottom: 96px !important; }
  #catalogo .section-head { max-width: 440px; margin-left: auto; margin-right: auto; padding: 16px; border-radius: 18px;
    background: rgba(255, 247, 249, .93); }
  .tab:not(.active), .sin-resultados { background: rgba(255, 255, 255, .94); }
  footer { background-color: rgba(255, 247, 249, .93); }
  header { border-bottom: 2px solid #d9b25f; }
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

  const gorro = '<svg class="navidad-gorro" viewBox="0 0 40 32" aria-hidden="true"><path d="M5 25C7 11 17 3 27 5c6 1 9 7 9 13-4-5-7-5-9-4l4 11z" fill="#c92a32" stroke="#fff"/><rect x="2" y="23" width="32" height="7" rx="3.5" fill="#fff"/><circle cx="35" cy="19" r="4.5" fill="#fff"/></svg>';

  const header = document.querySelector('header');
  if (header) {
    const franja = document.createElement('div');
    franja.className = 'navidad-franja';
    franja.setAttribute('aria-hidden', 'true');
    header.after(franja);

    const logo = header.querySelector('.brand-logo');
    if (logo) {
      const marco = document.createElement('span');
      marco.className = 'navidad-logo';
      logo.replaceWith(marco);
      marco.appendChild(logo);
      marco.insertAdjacentHTML('beforeend', gorro);
    }
  }

  const regalo = document.createElement('a');
  regalo.className = 'navidad-regalo';
  regalo.href = 'https://wa.me/593967937808?text=' + encodeURIComponent('Hola, quiero ideas de regalos para esta Navidad 🎁');
  regalo.target = '_blank';
  regalo.rel = 'noopener';
  regalo.innerHTML = '🎁 Regala belleza esta Navidad<span>Toca y pide tu idea de regalo</span>';
  document.body.appendChild(regalo);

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
    gorro);
})();
