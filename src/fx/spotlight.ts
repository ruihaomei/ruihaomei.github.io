// The projector light over the photo wall: a dim layer over the wall lifts around the pointer,
// like a projector beam. The photographs themselves are never filtered. Fine pointers only;
// on touch and under reduced motion the wall is shown fully lit.
export function initSpotlight(el: HTMLElement) {
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduced) return;
  el.classList.add('is-live');
  let raf = 0, tx = 0.5, ty = 0.5, x = 0.5, y = 0.5;
  const tick = () => {
    x += (tx - x) * 0.18; y += (ty - y) * 0.18;
    el.style.setProperty('--sx', `${(x * 100).toFixed(2)}%`);
    el.style.setProperty('--sy', `${(y * 100).toFixed(2)}%`);
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
  };
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height;
    el.classList.add('is-lit');
    if (!raf) raf = requestAnimationFrame(tick);
  });
  el.addEventListener('pointerleave', () => el.classList.remove('is-lit'));
}
