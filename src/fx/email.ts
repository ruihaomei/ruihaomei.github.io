// Email buttons: many readers have no mail app set up (webmail users), so a bare mailto: link does
// nothing for them. A click on any mailto: link copies the address and opens a small card with the
// address in full and a link that opens the mail app. Without script the mailto: link still works.
const COPY = {
  en: { copied: 'Email address copied', manual: 'Email address', open: 'Open mail app', close: 'Close' },
  zh: { copied: '邮箱地址已复制', manual: '邮箱地址', open: '打开邮件应用', close: '关闭' },
};

export function initEmail() {
  const T = document.documentElement.lang.startsWith('zh') ? COPY.zh : COPY.en;
  let card: HTMLElement | null = null;
  let timer = 0;
  let opener: HTMLElement | null = null;

  const close = () => {
    if (!card) return;
    const inside = card.contains(document.activeElement);
    card.classList.remove('is-on');
    window.clearTimeout(timer);
    if (inside) opener?.focus({ preventScroll: true });
    opener = null;
  };

  const show = (addr: string, href: string, copied: boolean) => {
    if (!card) {
      card = document.createElement('div');
      card.className = 'mail-card';
      card.setAttribute('role', 'status');
      card.setAttribute('aria-live', 'polite');
      document.body.append(card);
      card.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('[data-mail-close]')) close(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    }
    card.innerHTML = `<p class="mail-card__k">${copied ? T.copied : T.manual}</p>
      <p class="mail-card__addr">${addr}</p>
      <div class="mail-card__row"><a class="btn btn--primary" href="${href}" data-mail-direct>${T.open}</a>
      <button class="btn btn--secondary" type="button" data-mail-close>${T.close}</button></div>`;
    if (!copied) {
      const r = document.createRange();
      r.selectNodeContents(card.querySelector('.mail-card__addr')!);
      const s = window.getSelection(); s?.removeAllRanges(); s?.addRange(r);
    }
    requestAnimationFrame(() => card!.classList.add('is-on'));
    window.clearTimeout(timer);
    timer = window.setTimeout(close, 9000);
    card.addEventListener('pointerenter', () => window.clearTimeout(timer), { once: true });
  };

  document.addEventListener('click', async (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="mailto:"]');
    if (!a || a.hasAttribute('data-mail-direct') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    opener = a;
    const addr = decodeURIComponent(a.getAttribute('href')!.slice(7).split('?')[0]);
    let copied = false;
    try { await navigator.clipboard.writeText(addr); copied = true; } catch { /* no clipboard: the address is selected instead */ }
    show(addr, a.getAttribute('href')!, copied);
  });
}
