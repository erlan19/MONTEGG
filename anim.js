(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ease = 'cubic-bezier(.16,1,.3,1)';
  function stagger() {
    if (still) return;
    document.querySelectorAll('header > *, main > :not(#panel-kandang), #panel-kandang, #hen-grid > *, #hen-list > *').forEach((el, i) =>
      el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
        { duration: 250, delay: Math.min(i * 12, 120), easing: ease, fill: 'backwards' }));
  }

  // loader: logo + TELURKITA, scale+fade in lalu out; hanya sekali per sesi
  const loader = document.getElementById('loader');
  let seen = false;
  try { seen = sessionStorage.getItem('seen'); sessionStorage.setItem('seen', 1); } catch {}
  if (loader && !seen && !still) {
    setTimeout(() => {
      loader.classList.add('out');
      loader.addEventListener('animationend', () => loader.remove(), { once: true });
      stagger();
      setTimeout(() => loader.remove(), 400); // fallback kalau animationend tidak jalan
    }, 700);
  } else {
    loader?.remove();
    stagger();
  }

  // tile di-update di tempat (node tetap), jadi animasikan langsung node yang diklik tanpa setTimeout
  document.addEventListener('click', e => {
    const btn = e.target.closest?.('#hen-grid button');
    if (!btn || still) return;
    btn.animate([{ transform: 'scale(.95)' }, { transform: 'scale(1.04)', offset: .5 }, { transform: 'scale(1)' }],
      { duration: 180, easing: ease });
  }, true);

  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
