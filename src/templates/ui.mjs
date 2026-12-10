// Live HTML pieces of the owner's own work: the VibeSwitch terminal, Aptuni's module switches,
// a KPI window from the Dewu work, the old/new volunteer system card. Behaviour: /js/site.js.
import { esc, href } from './lib.mjs';

export const SCENES = ['paper-garden', 'koi-mosaic', 'aurora', 'night-reef', 'departure-board', 'honu-lagoon', 'halftone-dawn'];

export function terminal({ site, t, lang, imgs, id }) {
  const alt = (s) => (lang === 'zh' ? `VibeSwitch 场景预览：${s}` : `VibeSwitch scene preview: ${s}`);
  const scenes = SCENES.map((s, i) => `<img class="term__scene${i === 0 ? ' is-on' : ''}" data-scene="${s}" src="/img/vibe-${s}-800.webp" alt="${alt(s)}" width="800" height="450" ${i ? 'loading="lazy" ' : ''}decoding="async" data-source="client" data-subject="VibeSwitch scene preview">`).join('');
  return `<div class="term frame" data-terminal id="${id}" data-scenes="${SCENES.join(',')}" data-lang="${lang}">
  <div class="term__scenes">${scenes}</div>
  <div class="term__win ui ui-terminal">
    <div class="term__bar"><span class="term__dots" aria-hidden="true"><i></i><i></i><i></i></span><span>${esc(t.title)} · ~/claude-code</span><span class="term__scene-name" data-scene-name>paper-garden</span></div>
    <div class="term__log" data-log aria-live="polite"><p><span class="term__ps">$</span> claude plugin install vibeswitch --marketplace ruihaomei/vibeswitch</p><p class="term__ok">✓ vibeswitch installed · 38 scenes found</p></div>
    <form class="term__form" data-term-form>
      <label class="term__label" for="${id}-in">${esc(t.prompt)}</label>
      <div class="term__row"><span class="term__ps" aria-hidden="true">›</span><input id="${id}-in" class="term__in" name="cmd" type="text" autocomplete="off" spellcheck="false" value="/vibe" aria-describedby="${id}-hint"><button class="btn btn--secondary term__go" type="submit">${lang === 'zh' ? '运行命令' : 'Run command'}</button></div>
      <p class="term__hint" id="${id}-hint">${esc(t.hint)}</p>
    </form>
  </div>
</div>`;
}

export function switches({ t, id, lang = 'en' }) {
  const toggles = t.modules.map((m, i) => `<label class="sw" for="${id}-${m.id}"><input type="checkbox" role="switch" id="${id}-${m.id}" data-module="${m.id}" checked><span class="sw__track" aria-hidden="true"></span><span class="sw__label">${esc(m.label)}</span></label>`).join('');
  const lines = t.modules.map((m) => `<li data-for="${m.id}"><span class="ctx__k">${esc(m.label)}</span><span class="ctx__v">${esc(m.line)}</span></li>`).join('');
  return `<div class="grid switches" data-switches id="${id}">
  <div class="card card--panel span-5 sw-card"><p class="t-label sw-head"><img src="/img/aptuni-icon.svg" alt="Aptuni logo" width="40" height="40">Aptuni</p><div class="sw-list ui ui-switches" role="group" aria-label="${lang === 'zh' ? 'Aptuni 模块' : 'Aptuni modules'}">${toggles}</div><p class="sw-note">${esc(t.h2_muted)}</p></div>
  <div class="card card--panel span-7 ctx-card"><p class="t-label">${esc(t.card_title)}</p><ul class="ctx ui ui-context" aria-live="polite">${lines}</ul><p class="ctx__empty" hidden>${esc(t.empty)}</p></div>
</div>`;
}

export function kpiWindow(u) {
  return `<div class="kpi ui ui-kpi" role="img" aria-label="${esc(u.title)}: ${u.rows.map((r) => `${r.k} ${r.a} → ${r.b}`).join('; ')}">
  <div class="kpi__bar" aria-hidden="true"><span class="term__dots"><i></i><i></i><i></i></span><span>${esc(u.title)}</span></div>
  <div class="kpi__head" aria-hidden="true"><span></span><span>${esc(u.before)}</span><span>${esc(u.after)}</span></div>
  ${u.rows.map((r, i) => `<div class="kpi__row" aria-hidden="true"><span class="kpi__k">${esc(r.k)}</span><span class="kpi__a">${esc(r.a)}</span><span class="kpi__b${i ? ' is-good' : ''}">${esc(r.b)}</span></div>`).join('')}
</div>`;
}

export function flipCard({ t, id, compact = false }) {
  const f = t.flip;
  return `<div class="flip ui ui-system${compact ? ' flip--compact' : ''}" data-flip id="${id}">
  <div class="flip__face flip__face--old"><p class="t-label">${esc(f.before)}</p><ul>${t.old.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
  <div class="flip__face flip__face--new"><p class="t-label">${esc(f.after)}</p><ul>${t.new.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
  <button class="btn btn--secondary flip__btn" type="button" aria-pressed="false" data-on="${esc(f.back)}" data-off="${esc(f.button)}">${esc(f.button)}</button>
</div>`;
}

export function contextCard(c, modules) {
  return `<div class="ctx-win" role="img" aria-label="${esc(c.title)}: ${esc(c.task)}">
  <div class="kpi__bar" aria-hidden="true"><span class="term__dots"><i></i><i></i><i></i></span><span>aptuni · ${esc(c.title)}</span></div>
  <p class="ctx-win__task" aria-hidden="true">${esc(c.task)}</p>
  <ul class="ctx" aria-hidden="true">${modules.map((m) => `<li><span class="ctx__k">${esc(m.label)}</span><span class="ctx__v">${esc(m.line)}</span><span class="ctx__src">${esc(c.src)}</span></li>`).join('')}</ul>
</div>`;
}
