// Reader lens: ?lens=research|hiring|build (or the button group on the home page) reorders the
// branch sections on the home page and shows the matching conversation topics in the close.
// The choice is kept in localStorage so a reader who arrives through a shared link keeps it.
// So that a click shows at once, the note under the buttons names the new order and the line map
// lights the lens's first two branches for a moment.
const LENSES = ['research', 'hiring', 'build'];

export function initLens() {
  const root = document.documentElement;
  const control = document.querySelector<HTMLElement>('[data-lens-control]');
  const orders: Record<string, string[]> = control ? JSON.parse(control.dataset.orders || '{}') : {};
  const names: Record<string, string> = control ? JSON.parse(control.dataset.names || '{}') : {};
  const note = document.querySelector<HTMLElement>('[data-lens-note]');
  const map = document.querySelector<SVGElement>('.lm');
  let flash = 0;

  const showOrder = (order: string[]) => {
    if (!note) return;
    const list = note.querySelector('.lens__order');
    if (list) list.innerHTML = order.map((id) => `<a href="#${id}" style="--lc:var(--line-${id})">${names[id] || id}</a>`).join('<span aria-hidden="true">→</span>');
  };
  const light = (order: string[]) => {
    if (!map || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hot = order.slice(0, 2);
    map.querySelectorAll('[data-line]').forEach((el) => el.classList.toggle('is-hot', hot.includes((el as HTMLElement).dataset.line || '')));
    map.classList.add('is-focus');
    window.clearTimeout(flash);
    flash = window.setTimeout(() => { map.classList.remove('is-focus'); map.querySelectorAll('.is-hot').forEach((el) => el.classList.remove('is-hot')); }, 1800);
  };

  const apply = (lens: string, persist: boolean) => {
    if (!LENSES.includes(lens)) lens = 'research';
    root.dataset.lens = lens;
    if (persist) {
      try { localStorage.setItem('lens', lens); } catch { /* private mode */ }
      const u = new URL(location.href);
      u.searchParams.set('lens', lens);
      history.replaceState(null, '', u);
    }
    const order = orders[lens];
    const anchor = document.getElementById('honours');
    if (order && anchor?.parentElement) {
      for (const id of order) {
        const s = document.querySelector(`[data-branch="${id}"]`);
        if (s) anchor.parentElement.insertBefore(s, anchor);
      }
    }
    if (order) { showOrder(order); if (persist) light(order); }
    if (control) control.querySelectorAll<HTMLButtonElement>('[data-lens]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lens === lens)));
  };
  apply(root.dataset.lens || 'research', false);
  control?.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-lens]');
    if (b?.dataset.lens) apply(b.dataset.lens, true);
  });
}
