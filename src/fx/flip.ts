// The volunteer system card: one button turns it from the old points system to the new one.
export function initFlip(el: HTMLElement) {
  const btn = el.querySelector<HTMLButtonElement>('.flip__btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const on = el.classList.toggle('is-new');
    btn.setAttribute('aria-pressed', String(on));
    btn.textContent = (on ? btn.dataset.on : btn.dataset.off) || btn.textContent;
  });
}
