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
  .navidad-luces { position: absolute; left: 0; right: 0; top: 0; height: 20px; display: flex; justify-content: space-around;
    overflow: hidden; pointer-events: none; }
  .navidad-luces::before { content: ""; position: absolute; left: 0; right: 0; top: 2px; border-top: 1.5px solid #0d3b33; }
  .navidad-luces i { position: relative; top: 4px; width: 8px; height: 12px; border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
    background: var(--c); box-shadow: 0 0 9px 2px var(--c); animation: navidad-titilar 2.4s ease-in-out infinite; }
  @keyframes navidad-titilar { 50% { opacity: .4; box-shadow: none; } }
  .navidad-luciernaga { position: fixed; z-index: 80; width: 5px; height: 5px; border-radius: 50%; background: #ffe27a;
    box-shadow: 0 0 10px 4px rgba(255, 210, 70, .65); pointer-events: none; opacity: 0; animation: navidad-volar var(--t) ease-in-out infinite; }
  @keyframes navidad-volar { 0%, 100% { opacity: 0; transform: translate(0, 0); } 25% { opacity: .9; }
    50% { opacity: .2; transform: translate(34px, -46px); } 75% { opacity: .9; transform: translate(-22px, -20px); } }
  @media (prefers-reduced-motion: reduce) { .navidad-luces i { animation: none; } .navidad-luciernaga { display: none; } }
  .navidad-franja { position: relative; }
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

    const luces = document.createElement('div');
    luces.className = 'navidad-luces';
    const colores = ['#e5484d', '#f2b33d', '#2db35a', '#44c6c0'];
    const total = Math.max(12, Math.round(window.innerWidth / 42));
    for (let i = 0; i < total; i++) {
      const foco = document.createElement('i');
      foco.style.setProperty('--c', colores[i % colores.length]);
      foco.style.animationDelay = (i % 4) * 0.6 + 's';
      luces.appendChild(foco);
    }
    franja.appendChild(luces);

    const logo = header.querySelector('.brand-logo');
    if (logo) {
      const marco = document.createElement('span');
      marco.className = 'navidad-logo';
      logo.replaceWith(marco);
      marco.appendChild(logo);
      marco.insertAdjacentHTML('beforeend', gorro);
    }
  }

  for (let i = 0; i < 9; i++) {
    const bicho = document.createElement('span');
    bicho.className = 'navidad-luciernaga';
    bicho.setAttribute('aria-hidden', 'true');
    bicho.style.left = Math.random() * 94 + 'vw';
    bicho.style.top = 15 + Math.random() * 80 + 'vh';
    bicho.style.setProperty('--t', 6 + Math.random() * 7 + 's');
    bicho.style.animationDelay = -Math.random() * 10 + 's';
    document.body.appendChild(bicho);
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
