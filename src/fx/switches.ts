// Aptuni's switches: each module's switch shows or hides its line in the context card, as
// Aptuni's own expose controls do (hidden, never deleted).
export function initSwitches(el: HTMLElement) {
  const card = el.querySelector('.ctx');
  const empty = el.querySelector<HTMLElement>('.ctx__empty');
  const update = () => {
    let on = 0;
    el.querySelectorAll<HTMLInputElement>('input[data-module]').forEach((i) => {
      const li = card?.querySelector<HTMLElement>(`[data-for="${i.dataset.module}"]`);
      if (li) li.hidden = !i.checked;
      if (i.checked) on++;
    });
    if (empty) empty.hidden = on > 0;
  };
  el.addEventListener('change', update);
  update();
}
