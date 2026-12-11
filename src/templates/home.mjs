// The home page: hero, the line map, the main line (research) and one screen per branch.
// Branch sections carry data-branch so /js/site.js can reorder them per reader lens.
import { esc, join, path, href, ext, arrow, img } from './lib.mjs';
import { worldPath } from './layout.mjs';
import { lineMap, fmtDate } from './linemap.mjs';
import * as viz from './viz.mjs';
import { terminal, switches, kpiWindow, flipCard } from './ui.mjs';

export function home(ctx) {
  const { site, t, lang, events, imgs } = ctx;
  const h = t.home;
  const cvHref = site.cv.academic[lang];
  const news = events.filter((e) => e.news).sort((a, b) => (a.date < b.date ? 1 : -1));
  const latest = news[0];

  const hero = `<section class="hero hero--split" data-enter aria-labelledby="hero-h">
  <div class="wrap"><div class="hero-text grid hero__grid">
    <div class="hero__text span-5">
      <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(h.hero.notice)}</p>
      <h1 id="hero-h">${esc(h.hero.h1).replace('|', '<br>')}</h1>
      <p class="hero__lead">${esc(h.hero.lead)}</p>
      <div class="btn-row"><a class="btn btn--primary" href="mailto:${site.email}">${esc(t.common.email)}${arrow}</a><a class="btn btn--secondary" href="${cvHref}" data-cv>${esc(t.common.cv)}</a></div>
      <dl class="hero-facts">${h.hero.facts.map((f) => `<div><dt>${esc(f.dt)}</dt><dd>${esc(f.dd)}</dd></div>`).join('')}</dl>
    </div>
    <div class="hero__media span-6 start-7" data-moment="liquid-hover" data-moment-opts='{"strength": 0.45, "radius": 0.12}'>
      ${img(imgs, 'portrait', h.hero.photo_alt, { eager: true, sizes: '(max-width: 639px) 100vw, 44vw', style: '--ly-pos: 50% 30%' })}
      <a class="ly-float" href="${href(site, latest.href)}"${ext(href(site, latest.href))}>
        <div class="ly-float__row"><span class="ly-live">${esc(h.hero.float_label)}</span><span>${esc(latest.when || fmtDate(latest.date, lang))}</span></div>
        <div class="ly-float__title">${esc(latest[lang])}</div>
      </a>
    </div>
  </div></div>
</section>`;

  const lname = t.common.line_names;
  const firstOrder = site.lenses.research.order;
  const lensControl = `<div class="lens" role="group" aria-labelledby="lens-label" data-lens-control data-orders='${JSON.stringify(Object.fromEntries(Object.entries(site.lenses).map(([k, v]) => [k, v.order])))}' data-names='${esc(JSON.stringify(lname))}'>
        <span class="t-label lens__label" id="lens-label">${esc(t.common.lens_label)}</span>
        ${Object.entries(t.common.lenses).map(([id, label], i) => `<button class="lens__opt" type="button" data-lens="${id}" aria-pressed="${i === 0}">${esc(label)}</button>`).join('')}
      </div>
      <p class="lens__note t-small" data-lens-note aria-live="polite">${esc(t.common.lens_note)} <span class="lens__order">${firstOrder.map((id) => `<a href="#${id}" style="--lc:var(--line-${id})">${esc(lname[id])}</a>`).join('<span aria-hidden="true">→</span>')}</span></p>`;
  const lineVars = site.lines.map((l) => `--line-${l.id}:${l.colour}`).join(';');

  const lines = `<section class="section ground-surface" id="lines" aria-labelledby="lines-h" style="${lineVars}">
  <div class="wrap">
    <div class="grid head2">
      <div class="span-6"><h2 id="lines-h">${esc(h.lines.h2)} <span class="muted">${esc(h.lines.h2_muted)}</span></h2></div>
      <div class="span-6 start-7">${lensControl}</div>
    </div>
    ${lineMap({ site, events, t, lang })}
    <p class="lm-hint t-small"><span class="lm-hint__mouse">${esc(h.lines.hint)}</span><span class="lm-hint__touch">${esc(h.lines.hint_touch)}</span></p>
    <div class="grid figs" data-moment="counter-rolls">
      ${h.lines.stats.map((s) => `<div class="span-3"><p class="t-stat">${esc(s.value)}</p><p class="t-small muted">${esc(s.label)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>`;

  const card = (c) => {
    const v = h.research.viz[c.id];
    const fig = c.id === 'metrology' ? viz.metrology(v) : c.id === 'ctffr' ? viz.ctffr(v) : c.id === 'lumbar' ? viz.lumbar(v) : viz.logistics(v);
    return `<a class="card card--open span-6 r-card" href="${worldPath('research', lang)}#${c.id}">
          <h3>${esc(c.h3)}</h3>
          <p>${esc(c.p)}</p>
          <p class="r-card__tag">${esc(c.tag)}</p>
          <div class="panel panel--viz"><div class="vwin">${fig}</div></div>
        </a>`;
  };
  const rc = h.research.cards;
  const research = `<section class="section g2" id="research" aria-labelledby="research-h">
  <div class="wrap">
    <div class="group">
      <div class="section-head"><h2 id="research-h">${esc(h.research.h2)}</h2></div>
      <div class="grid">
        ${card(rc[0])}
        ${card(rc[1])}
      </div>
    </div>
    <div class="group">
      <div class="grid">
        ${card(rc[2])}
        ${card(rc[3])}
      </div>
      <p class="more"><a class="link" href="${worldPath('research', lang)}">${esc(t.common.see_world.research)}</a></p>
    </div>
  </div>
</section>`;

  const seeLink = (id) => `<p class="more"><a class="link" href="${worldPath(id, lang)}">${esc(t.common.see_world[id])}</a></p>`;
  const branch = {};
  branch.industry = `<section class="section" id="industry" data-branch="industry" aria-labelledby="industry-h" style="--lc:${colour(site, 'industry')}">
  <div class="wrap"><div class="grid grid--top fill">
    <div class="span-5 stack-4 branch-text">
      <p class="branch-mark t-label">${esc(t.common.line_names.industry)}</p>
      <h2 id="industry-h">${esc(h.industry.h2)}</h2>
      <p>${esc(h.industry.p)}</p>
      <dl class="hero-facts">${t.worlds.industry.hero.facts.map((f) => `<div><dt>${esc(f.dt)}</dt><dd>${esc(f.dd)}</dd></div>`).join('')}</dl>
      ${seeLink('industry')}
    </div>
    <div class="span-6 start-7 panel panel--stage">${kpiWindow(h.industry.ui)}</div>
  </div></div>
</section>`;
  branch.tools = `<section class="section" id="tools" data-branch="tools" aria-labelledby="tools-h" style="--lc:${colour(site, 'tools')}">
  <div class="wrap"><div class="grid grid--top fill">
    <div class="span-5 stack-4 branch-text">
      <p class="branch-mark t-label">${esc(t.common.line_names.tools)}</p>
      <h2 id="tools-h">${esc(h.tools.h2)}</h2>
      <p>${esc(h.tools.p)}</p>
      ${seeLink('tools')}
    </div>
    <div class="span-6 start-7">${terminal({ site, t: h.tools.term, lang, imgs, id: 'term-home' })}</div>
  </div></div>
</section>`;
  branch.aptuni = `<section class="section" id="aptuni" data-branch="aptuni" aria-labelledby="aptuni-h" style="--lc:${colour(site, 'aptuni')}">
  <div class="wrap stack-6">
    <p class="branch-mark t-label">${esc(t.common.line_names.aptuni)}</p>
    <div class="grid head2">
      <div class="span-6"><h2 id="aptuni-h">${esc(h.aptuni.h2)}</h2></div>
      <div class="span-6 start-7 stack-4"><p>${esc(h.aptuni.p)}</p>${seeLink('aptuni')}</div>
    </div>
    ${switches({ t: t.worlds.aptuni.switches, id: 'sw-home', lang })}
    <div class="only-phone panel panel--stage">${viz.moduleGraph(t.worlds.aptuni.why.graph)}</div>
  </div>
</section>`;
  branch.lens = `<section class="section" id="lens" data-branch="lens" aria-labelledby="lens-h" style="--lc:${colour(site, 'lens')}">
  <div class="wrap stack-6">
    <p class="branch-mark t-label">${esc(t.common.line_names.lens)}</p>
    <div class="grid head2">
      <div class="span-6"><h2 id="lens-h">${esc(h.lens.h2)}</h2></div>
      <div class="span-6 start-7 stack-4"><p>${esc(h.lens.p)}</p>${seeLink('lens')}</div>
    </div>
    <div class="grid photo-pair">
      <div class="span-6 frame frame--photo">${img(imgs, 'lens-aurora', h.lens.alts[0], { sizes: '(max-width: 639px) 100vw, 44vw' })}</div>
      <div class="span-6 frame frame--photo">${img(imgs, 'lens-clock', h.lens.alts[1], { sizes: '(max-width: 639px) 100vw, 44vw' })}</div>
    </div>
  </div>
</section>`;
  const pc = t.worlds.people.teams.cards;
  branch.people = `<section class="section" id="people" data-branch="people" aria-labelledby="people-h" style="--lc:${colour(site, 'people')}">
  <div class="wrap stack-6">
    <p class="branch-mark t-label">${esc(t.common.line_names.people)}</p>
    <div class="grid head2">
      <div class="span-6"><h2 id="people-h">${esc(h.people.h2)}</h2></div>
      <div class="span-6 start-7 stack-4"><p>${esc(h.people.p)}</p>${seeLink('people')}</div>
    </div>
    <div class="grid">
      <article class="card card--open span-4"><div class="panel panel--ui">${flipCard({ t: t.worlds.people.reform, id: 'flip-home', compact: true })}</div><h3>${esc(t.worlds.people.reform.h2)}</h3></article>
      <article class="card card--open span-4"><div class="panel panel--type"><div class="vwin vwin--type"><p class="type-figure">FoSE</p><p class="t-small muted">${esc(pc[0].tag)}</p></div></div><h3>${esc(pc[0].h3)}</h3></article>
      <article class="card card--open span-4"><div class="panel panel--type"><div class="vwin vwin--type"><p class="type-figure">MCM</p><p class="t-small muted">${esc(pc[2].tag)}</p></div></div><h3>${esc(pc[2].h3)}</h3></article>
    </div>
  </div>
</section>`;

  const honours = `<section class="section ground-surface" id="honours" aria-labelledby="honours-h">
  <div class="wrap">
    <div class="section-head"><h2 id="honours-h">${esc(h.honours.h2)}</h2></div>
    <div class="grid">
      <ul class="rows rows--honours span-6">
        ${h.honours.rows.map((r) => `<li><span class="rows__name">${esc(r.name)}</span><p>${esc(r.detail)}</p><span class="rows__value">${esc(r.year)}</span></li>`).join('\n        ')}
      </ul>
      <div class="span-6 start-7 frame frame--photo honours__photo">${img(imgs, 'lens-newton', t.worlds.lens.gallery.photos[4].alt, { sizes: '(max-width: 639px) 100vw, 44vw', cls: 'frame__img', style: 'object-position: 50% 40%' })}</div>
    </div>
  </div>
</section>`;

  const order = site.lenses.research.order;
  return join(hero, lines, research, order.map((id) => branch[id]), honours);
}

const colour = (site, id) => site.lines.find((l) => l.id === id).colour;
