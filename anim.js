(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loader = document.getElementById('loader');
  const ease = 'cubic-bezier(.16,1,.3,1)';
  function stagger() {
    if (still) return;
    document.querySelectorAll('header > *, main > :not(#panel-kandang), #panel-kandang, #hen-grid > *, #hen-list > *').forEach((el, i) =>
      el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
        { duration: 420, delay: Math.min(i * 28, 480), easing: ease, fill: 'backwards' }));
  }
  let seen = false;
  try { seen = sessionStorage.getItem('seen'); sessionStorage.setItem('seen', 1); } catch {}
  if (loader && !seen) {
    setTimeout(() => {
      stagger();
      if (still) return loader.remove();
      loader.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-10px) scale(1.06)' }], { duration: 320, easing: ease, fill: 'forwards' })
        .onfinish = () => loader.remove();
    }, still ? 200 : 1100);
  } else { loader?.remove(); stagger(); }

  // grid dirender ulang saat tile diketuk (node lama lepas dari DOM), jadi catat di fase capture lalu animasikan node barunya
  document.addEventListener('click', e => {
    const label = e.target.closest?.('#hen-grid button')?.getAttribute('aria-label');
    if (!label || still) return;
    const id = label.match(/\d+/)[0];
    setTimeout(() => [...document.querySelectorAll('#hen-grid button')]
      .find(b => b.getAttribute('aria-label').match(/\d+/)[0] === id)
      ?.animate([{ transform: 'scale(.94)' }, { transform: 'scale(1.04)', offset: .55 }, { transform: 'scale(1)' }],
        { duration: 260, easing: ease }), 0);
  }, true);

  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
