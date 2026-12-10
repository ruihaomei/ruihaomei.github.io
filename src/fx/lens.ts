// Reader lens: ?lens=research|hiring|build (or the radio group on the home page) reorders the
// branch sections on the home page and shows the matching conversation topics in the close.
// The choice is kept in localStorage so a reader who arrives through a shared link keeps it.
const LENSES = ['research', 'hiring', 'build'];

export function initLens() {
  const root = document.documentElement;
  const control = document.querySelector<HTMLElement>('[data-lens-control]');
  const orders: Record<string, string[]> = control ? JSON.parse(control.dataset.orders || '{}') : {};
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
    if (control) control.querySelectorAll<HTMLButtonElement>('[data-lens]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lens === lens)));
  };
  apply(root.dataset.lens || 'research', false);
  control?.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-lens]');
    if (b?.dataset.lens) apply(b.dataset.lens, true);
  });
}
