// The line map: a station's card follows the pointer or the keyboard focus, and the line
// under the pointer stays lit while the others step back.
export function initLineMap(wrap: HTMLElement) {
  const svg = wrap.querySelector('svg');
  const tip = wrap.querySelector<HTMLElement>('.lm-tip');
  if (!svg || !tip) return;
  const show = (el: Element) => {
    const line = el.getAttribute('data-line');
    svg.classList.add('is-focus');
    svg.querySelectorAll('[data-line]').forEach((n) => n.classList.toggle('is-hot', n.getAttribute('data-line') === line));
    const text = el.getAttribute('data-tip');
    if (!text) { tip.classList.remove('is-on'); return; }
    tip.textContent = text;
    const c = el.querySelector('circle');
    if (!c) return;
    const r = c.getBoundingClientRect(), w = wrap.getBoundingClientRect();
    const x = r.left + r.width / 2 - w.left, y = r.top - w.top;
    tip.style.setProperty('--x', `${Math.min(Math.max(x, 140), w.width - 140)}px`);
    tip.style.setProperty('--y', `${y}px`);
    tip.classList.add('is-on');
  };
  const hide = () => {
    svg.classList.remove('is-focus');
    svg.querySelectorAll('.is-hot').forEach((n) => n.classList.remove('is-hot'));
    tip.classList.remove('is-on');
  };
  svg.querySelectorAll('.lm-st, .lm-label').forEach((el) => {
    el.addEventListener('pointerenter', () => show(el));
    el.addEventListener('focus', () => show(el));
    el.addEventListener('pointerleave', hide);
    el.addEventListener('blur', hide);
  });
}
