// The six world pages. Each has its own palette (content/themes/<id>.css), its dealt hero and
// its own interaction. Shared parts come from layout.mjs, ui.mjs and viz.mjs.
import { esc, join, path, href, ext, arrow, img } from './lib.mjs';
import { worldPath } from './layout.mjs';
import { fmtDate } from './linemap.mjs';
import * as viz from './viz.mjs';
import { terminal, switches, kpiWindow, flipCard, contextCard } from './ui.mjs';

const btnEmail = (site, t) => `<a class="btn btn--primary" href="mailto:${site.email}">${esc(t.common.email)}${arrow}</a>`;
const facts = (list, cls = 'hero-facts') => `<dl class="${cls}">${list.map((f) => `<div><dt>${esc(f.dt)}</dt><dd>${esc(f.dd)}</dd></div>`).join('')}</dl>`;
const linkOut = (site, key, label) => { const u = href(site, key); return `<a class="link" href="${u}"${ext(u)}>${esc(label)}</a>`; };

export function research({ site, t, lang, imgs, events }) {
  const w = t.worlds.research;
  const latest = events.filter((e) => e.line === 'research' && e.news).sort((a, b) => (a.date < b.date ? 1 : -1))[0];
  const rows = w.chapters.steps.map((s) => ({ ...s }));
  const hero = `<section class="hero hero--centred" data-enter aria-labelledby="hero-h">
  <div class="wrap"><div class="hero-text">
    <div class="hero__c">
      <a class="pill" href="${href(site, latest.href)}"${ext(href(site, latest.href))}><span>${esc(latest[lang])}</span><span class="muted">${esc(latest.when || fmtDate(latest.date, lang))}</span></a>
      <h1 id="hero-h">${esc(w.hero.h1)}</h1>
      <p class="hero__lead">${esc(w.hero.lead)}</p>
      <div class="btn-row">${btnEmail(site, t)}<a class="btn btn--secondary" href="${site.cv.academic[lang]}">${esc(t.common.cv)}</a></div>
    </div>
    <div class="hero__window" data-interference>
      <canvas class="interf" aria-hidden="true"></canvas>
      <div class="rwin ui ui-results" role="img" aria-label="${esc(rows.map((r) => r.h3).join(', '))}">
        <div class="kpi__bar" aria-hidden="true"><span class="term__dots"><i></i><i></i><i></i></span><span>results.csv</span></div>
        ${t.home.research.cards.map((c) => `<div class="rwin__row" aria-hidden="true"><span class="rwin__k">${esc(c.h3)}</span><span class="rwin__v">${esc(c.tag)}</span></div>`).join('')}
      </div>
    </div>
  </div></div>
</section>`;

  const vis = {
    metrology: img(imgs, 'fig-sic-finesse', rows[0].alt, { sizes: '(max-width: 1023px) 100vw, 50vw' }),
    ctffr: img(imgs, 'shot-ctffr-single', rows[1].alt, { sizes: '(max-width: 1023px) 100vw, 50vw' }),
    lumbar: viz.lumbarDiagram(w.chapters.lumbar_diagram),
    logistics: img(imgs, 'fig-lunar-fraction', rows[3].alt, { sizes: '(max-width: 1023px) 100vw, 50vw' }),
  };
  const chapters = `<section class="section" id="projects" data-moment="pinned-chapters" aria-labelledby="projects-h">
  <div class="wrap mo-pc__grid">
    <div class="mo-pc__text">
      <h2 id="projects-h">${esc(w.chapters.h2)}</h2>
      <ol class="mo-pc__steps">
        ${rows.map((s) => `<li class="mo-pc__step" id="${s.id}"><h3>${esc(s.h3)}</h3><p>${esc(s.p)}</p><figure class="mo-pc__visual${s.id === 'lumbar' ? ' mo-pc__visual--draw' : ' mo-pc__visual--paper'}">${vis[s.id]}</figure></li>`).join('\n        ')}
      </ol>
    </div>
    <div class="mo-pc__visuals frame"></div>
  </div>
</section>`;

  const e = w.earlier;
  const earlier = `<section class="section ground-inverse" id="earlier" aria-labelledby="earlier-h">
  <div class="wrap">
    <div class="section-head"><h2 id="earlier-h">${esc(e.h2)}</h2></div>
    <div class="grid">
      <article class="card card--open span-6"><h3>${esc(e.cards[0].h3)}</h3><p>${esc(e.cards[0].p)}</p><p class="r-card__tag">${esc(e.cards[0].tag)}</p><div class="panel panel--viz"><div class="vwin">${viz.pairBars(e.cards[0].viz.a, '0.350', e.cards[0].viz.b, '0.773', e.cards[0].viz.unit, e.cards[0].viz.unit)}</div></div></article>
      <article class="card card--open span-6"><h3>${esc(e.cards[1].h3)}</h3><p>${esc(e.cards[1].p)}</p><p class="r-card__tag">${esc(e.cards[1].tag)}</p><div class="panel panel--viz"><div class="vwin">${viz.stairs(e.cards[1].viz)}</div></div></article>
    </div>
  </div>
</section>`;

  const g = w.outputs.groups;
  const group = (gr) => `<div class="out-group"><h3>${esc(gr.name)}</h3><ul class="rows">${gr.rows.map((r) => `<li><span class="rows__name">${esc(r.name)}</span><p>${esc(r.detail)}</p>${r.href ? `<span class="rows__value">${linkOut(site, r.href, r.link)}</span>` : ''}</li>`).join('')}</ul></div>`;
  const outputs = `<section class="section g2 ground-inverse" id="outputs" aria-labelledby="outputs-h">
  <div class="wrap">
    <div class="group"><div class="section-head"><h2 id="outputs-h">${esc(w.outputs.h2)}</h2></div>${group(g[0])}${group(g[1])}</div>
    <div class="group"><div class="grid grid--top"><div class="span-6">${group(g[2])}</div><figure class="span-6 start-7 out-fig">${img(imgs, 'fig-lunar-cone', w.outputs.fig_alt, { sizes: '(max-width: 639px) 100vw, 44vw' })}</figure></div></div>
  </div>
</section>`;
  return join(hero, chapters, earlier, outputs);
}

export function industry({ site, t, lang }) {
  const w = t.worlds.industry;
  const ui = t.home.industry.ui;
  const hero = `<section class="hero hero--triptych" data-enter aria-labelledby="hero-h">
  <div class="wrap"><div class="hero-text grid hero__grid">
    <div class="span-3">
      <h1 id="hero-h">${esc(w.hero.h1)}</h1>
      <p class="hero__lead">${esc(w.hero.lead)}</p>
      ${facts(w.hero.facts)}
    </div>
    <div class="ly-collage span-6 start-4" role="img" aria-label="${esc(`${ui.title}; ${w.chery.scale_label}; ${w.lab.graph_label}`)}">
      <div class="ly-collage__set is-on">
        <div class="ly-piece" style="left: 2%; top: 4%; width: 70%">${kpiWindow(ui)}</div>
        <div class="ly-piece pc-note" style="left: 46%; top: 58%; width: 50%"><span class="t-label">${esc(w.dewu.router.title)}</span><p>${esc(w.dewu.router.a)} · ${esc(w.dewu.router.b)} · ${esc(w.dewu.router.c)}</p><b>${esc(w.dewu.router.d)}</b></div>
      </div>
      <div class="ly-collage__set" aria-hidden="true">
        <div class="ly-piece pc-panel" style="left: 4%; top: 8%; width: 62%"><span class="t-label">${esc(w.chery.scale_label)}</span>${viz.riskScale({ label: w.chery.scale_label, low: w.chery.scale_low, high: w.chery.scale_high })}</div>
        <div class="ly-piece pc-panel" style="left: 36%; top: 52%; width: 60%"><span class="t-label">${esc(w.chery.auc_label)}</span>${viz.pairBars(w.chery.auc_rule, '0.69', w.chery.auc_model, '0.82', w.chery.auc_label)}</div>
      </div>
      <div class="ly-collage__set" aria-hidden="true">
        <div class="ly-piece pc-panel" style="left: 6%; top: 10%; width: 66%"><span class="t-label">${esc(w.lab.graph_label)}</span>${viz.riverGraph(w.lab.graph_label)}</div>
        <div class="ly-piece pc-note" style="left: 52%; top: 62%; width: 44%"><span class="t-label">PRISMA</span><b>${esc(w.hero.facts[2].dt)} · ${esc(w.hero.facts[2].dd)}</b></div>
      </div>
    </div>
    <div class="span-3 start-10 hero__cta">${btnEmail(site, t)}</div>
  </div></div>
</section>`;
  const d = w.dewu;
  const dewu = `<section class="section" id="dewu" aria-labelledby="dewu-h">
  <div class="wrap">
    <div class="section-head"><h2 id="dewu-h">${esc(d.h2)}</h2></div>
    <div class="grid grid--top">
      <ol class="steps span-6">${d.steps.map((s) => `<li><h3>${esc(s.h3)}</h3><p>${esc(s.p)}</p></li>`).join('')}</ol>
      <div class="span-6 panel panel--stage router">${routerDiagram(d.router)}</div>
    </div>
  </div>
</section>`;
  const c = w.chery;
  const chery = `<section class="section ground-inverse" id="chery" aria-labelledby="chery-h">
  <div class="wrap stack-6">
    <div class="section-head section-head--split"><h2 id="chery-h">${esc(c.h2)}</h2><p>${esc(c.p)}</p></div>
    <div class="grid">
      <div class="card card--panel span-6"><p class="t-label">${esc(c.scale_label)}</p>${viz.riskScale({ label: c.scale_label, low: c.scale_low, high: c.scale_high })}</div>
      <div class="card card--panel span-6"><p class="t-label">${esc(c.auc_label)}</p>${viz.pairBars(c.auc_rule, '0.69', c.auc_model, '0.82', c.auc_label)}</div>
    </div>
  </div>
</section>`;
  const l = w.lab;
  const lab = `<section class="section" id="lab" aria-labelledby="lab-h">
  <div class="wrap"><div class="grid grid--top fill">
    <div class="span-5 stack-4"><h2 id="lab-h">${esc(l.h2)}</h2><p>${esc(l.p)}</p></div>
    <div class="span-6 start-7 panel panel--stage">${viz.riverGraph(l.graph_label)}</div>
  </div></div>
</section>`;
  return join(hero, dewu, chery, lab);
}

function routerDiagram(r) {
  const box = (x, y, w, h, s, cls = 'viz-box') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" class="${cls}"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" class="viz-s" text-anchor="middle">${esc(s)}</text>`;
  return `<svg class="viz viz--wide" viewBox="0 0 600 320" role="img" aria-label="${esc(`${r.a}, ${r.b}, ${r.c} → ${r.title} → ${r.d}`)}">
    ${box(10, 40, 160, 52, r.a)}${box(10, 134, 160, 52, r.b)}${box(10, 228, 160, 52, r.c)}
    <path class="viz-line viz-pulse" fill="none" d="M170 66 H202 V160 H232 M170 160 H232 M170 254 H202 V160"/>
    ${box(232, 132, 150, 56, r.title, 'viz-box viz-box--acc')}
    <path class="viz-line viz-pulse" fill="none" d="M382 160 H410"/>
    ${box(410, 132, 180, 56, r.d)}
  </svg>`;
}

export function tools({ site, t, lang, imgs }) {
  const w = t.worlds.tools;
  const hero = `<section class="hero hero--collage" data-enter aria-labelledby="hero-h">
  <div class="wrap"><div class="hero-text grid hero__grid">
    <div class="hero__text span-5">
      <h1 id="hero-h">${esc(w.hero.h1)}</h1>
      <p class="hero__lead">${esc(w.hero.lead)}</p>
      <div class="btn-row">${btnEmail(site, t)}<a class="btn btn--secondary" href="${site.links.github}" target="_blank" rel="noopener noreferrer">${esc(lang === 'zh' ? '打开 GitHub' : 'Open GitHub')}</a></div>
      ${facts(w.hero.facts)}
    </div>
    <div class="hero__art span-6 start-7">
      ${terminal({ site, t: t.home.tools.term, lang, imgs, id: 'term-tools' })}
    </div>
  </div></div>
</section>`;
  const v = w.vibeswitch;
  const vibe = `<section class="section ground-surface" id="vibeswitch" aria-labelledby="vibe-h">
  <div class="wrap"><div class="grid grid--top fill">
    <div class="span-5 stack-4"><h2 id="vibe-h">${esc(v.h2)}</h2><p>${esc(v.p)}</p><p class="more">${linkOut(site, 'vibeswitch_site', v.links.site)}</p><p class="more">${linkOut(site, 'vibeswitch_pr', v.links.pr)}</p></div>
    <a class="span-6 start-7 frame frame--photo frame--link" href="${site.links.vibeswitch}" target="_blank" rel="noopener noreferrer">${img(imgs, 'shot-vibeswitch', v.alt, { sizes: '(max-width: 639px) 100vw, 44vw' })}</a>
  </div></div>
</section>`;
  const m = w.more;
  const panels = [
    `<div class="mini-ui" aria-hidden="true"><p class="mini-ui__file">PROJECT_KNOWLEDGE.md</p><p>→ one route</p><p>→ experiment registry</p><p class="is-ok">✓ freshness check passed</p></div>`,
    img(imgs, 'shot-ctffr-batch', m.cards[1].alt || '', { sizes: '(max-width: 639px) 100vw, 30vw' }),
    `<div class="mini-ui" aria-hidden="true"><p class="mini-ui__file">ChatGPT · Project</p><p>→ export, check, map</p><p class="mini-ui__file">Gemini · Notebook</p><p class="is-ok">✓ pilot verified</p></div>`,
  ];
  const more = `<section class="section" id="more" aria-labelledby="more-h">
  <div class="wrap">
    <div class="section-head"><h2 id="more-h">${esc(m.h2)}</h2></div>
    <div class="grid">
      ${m.cards.map((c, i) => `<a class="card card--open span-4" href="${href(site, c.href)}" target="_blank" rel="noopener noreferrer"><div class="panel${i === 1 ? ' panel--shot' : ' panel--ui'}">${panels[i]}</div><h3>${esc(c.h3)}</h3><p>${esc(c.p)}</p><p class="r-card__tag">${esc(c.tag)}</p></a>`).join('\n      ')}
    </div>
  </div>
</section>`;
  return join(hero, vibe, more);
}

const SNIPPETS = [
  '<p class="mini-ui__file">aptuni context --task study</p><p>→ 3 lines, not the vault</p>',
  '<p class="mini-ui__file">~/Aptuni/Vault/</p><p>profile.jsonl</p><p>memory/*.md</p>',
  '<p class="mini-ui__file">claim: XGBoost</p><p>level: exposure</p><p class="is-ok">source · time · history</p>',
  '<p class="mini-ui__file">aptuni setup apply ACTION_ID</p><p>Type APPLY to confirm</p>',
];

export function aptuni({ site, t, lang, imgs }) {
  const w = t.worlds.aptuni;
  const hero = `<section class="hero hero--split" data-enter aria-labelledby="hero-h">
  <div class="wrap"><div class="hero-text grid hero__grid">
    <div class="hero__text span-5">
      <h1 id="hero-h">${esc(w.hero.h1)}</h1>
      <p class="hero__lead">${esc(w.hero.lead)}</p>
      <div class="btn-row">${btnEmail(site, t)}<a class="btn btn--secondary" href="${site.links.aptuni}" target="_blank" rel="noopener noreferrer">${esc(lang === 'zh' ? '打开 Aptuni 仓库' : 'Open the Aptuni repo')}</a></div>
      ${facts(w.hero.facts)}
    </div>
    <div class="hero__media hero__media--ui span-6 start-7">
      <img class="aptuni-art" src="/img/aptuni-icon.svg" alt="" width="700" height="700">
      ${contextCard(w.hero.card, w.switches.modules)}
      <div class="ly-float"><div class="ly-float__row"><span class="ly-live">Agensi</span><span>${esc(fmtDate('2026-12', lang))}</span></div><div class="ly-float__title">${esc(w.principles.sprint.title)}</div></div>
    </div>
  </div></div>
</section>`;
  const why = `<section class="section ground-inverse" id="why" aria-labelledby="why-h">
  <div class="wrap"><div class="grid grid--top fill">
    <div class="span-5 stack-4"><h2 id="why-h">${esc(w.why.h2)}</h2><p>${esc(w.why.p)}</p></div>
    <div class="span-6 start-7 panel panel--stage">${viz.moduleGraph(w.why.graph)}</div>
  </div></div>
</section>`;
  const sw = `<section class="section" id="switches" aria-labelledby="switches-h">
  <div class="wrap stack-6">
    <div class="section-head"><h2 id="switches-h">${esc(w.switches.h2)} <span class="muted">${esc(w.switches.h2_muted)}</span></h2></div>
    ${switches({ t: w.switches, id: 'sw-world', lang })}
  </div>
</section>`;
  const p = w.principles;
  const rules = `<section class="section" id="principles" aria-labelledby="principles-h">
  <div class="wrap stack-6">
    <div class="section-head"><h2 id="principles-h">${esc(p.h2)}</h2></div>
    <div class="grid">${p.cards.map((c, i) => `<article class="card card--open span-3"><div class="panel panel--ui"><div class="mini-ui ui ui-snippet" aria-hidden="true">${SNIPPETS[i]}</div></div><h3>${esc(c.h3)}</h3><p>${esc(c.p)}</p></article>`).join('')}</div>
    <div class="sprint card card--panel"><div><p class="t-label">Agensi</p><h3>${esc(p.sprint.title)}</h3><p>${esc(p.sprint.p)}</p></div><code class="sprint__cmd">uv tool install aptuni</code><div class="btn-row"><a class="btn btn--secondary" href="${site.links.agensi}" target="_blank" rel="noopener noreferrer">${esc(p.sprint.link)}</a><a class="link" href="${site.links.pypi}" target="_blank" rel="noopener noreferrer">${esc(p.sprint.pypi)}</a></div></div>
  </div>
</section>`;
  return join(hero, why, sw, rules);
}

export function lens({ site, t, lang, imgs }) {
  const w = t.worlds.lens;
  const hero = `<section class="hero hero--photo" data-enter data-calm="left" aria-labelledby="hero-h">
  ${img(imgs, 'lens-aurora', w.hero.alt, { eager: true, sizes: '100vw', cls: 'hero__bg', style: '--ly-pos: 55% 50%; --ly-pos-phone: 70% 50%' })}
  <div class="wrap"><div class="hero-text">
    <div class="hero__text">
      <h1 id="hero-h">${esc(w.hero.h1)}</h1>
      <p class="hero__lead">${esc(w.hero.lead)}</p>
      <div class="btn-row">${btnEmail(site, t)}<a class="btn btn--secondary" href="#film">${esc(lang === 'zh' ? '看电影节项目' : 'See the film festival')}</a></div>
    </div>
  </div></div>
</section>`;
  const g = w.gallery;
  const gallery = `<section class="section" id="gallery" aria-labelledby="gallery-h">
  <div class="wrap stack-6">
    <div class="section-head section-head--split"><h2 id="gallery-h">${esc(g.h2)}</h2><p class="t-small muted">${esc(g.hint)}</p></div>
    <div class="wall" data-spotlight>
      ${g.photos.map((p) => `<figure class="wall__item">${img(imgs, p.src, p.alt, { sizes: '(max-width: 639px) 50vw, 25vw' })}</figure>`).join('\n      ')}
    </div>
  </div>
</section>`;
  const f = w.film;
  const film = `<section class="section ground-inverse" id="film" aria-labelledby="film-h">
  <div class="wrap"><div class="grid grid--top fill">
    <div class="span-5 stack-4"><h2 id="film-h">${esc(f.h2)}</h2><p>${esc(f.p)}</p><p class="more">${linkOut(site, 'her_vengeance', f.link)}</p></div>
    <a class="span-6 start-7 frame frame--photo frame--link" href="${site.links.her_vengeance}" target="_blank" rel="noopener noreferrer">${img(imgs, 'shot-hervengeance', f.alt, { sizes: '(max-width: 639px) 100vw, 44vw' })}</a>
  </div></div>
</section>`;
  return join(hero, gallery, film);
}

export function people({ site, t, lang }) {
  const w = t.worlds.people;
  const hero = `<section class="hero hero--collage" data-enter aria-labelledby="hero-h">
  <div class="wrap"><div class="hero-text grid hero__grid">
    <div class="hero__text span-5">
      <h1 id="hero-h">${esc(w.hero.h1)}</h1>
      <p class="hero__lead">${esc(w.hero.lead)}</p>
      <div class="btn-row">${btnEmail(site, t)}<a class="btn btn--secondary" href="#teams">${esc(lang === 'zh' ? '看三支团队' : 'See the three teams')}</a></div>
      ${facts(w.hero.facts)}
    </div>
    <div class="hero__art span-6 start-7">
      <div class="ly-piece ly-piece--main">${flipCard({ t: w.reform, id: 'flip-hero' })}</div>
      <div class="ly-piece ly-piece--note pc-note" aria-hidden="true" data-ly-steps="700">
        <span class="t-label">${esc(w.reform.flip.after)}</span>
        ${w.reform.new.map((x) => `<p data-step>✓ ${esc(x)}</p>`).join('')}
      </div>
    </div>
  </div></div>
</section>`;
  const r = w.reform;
  const steps = r.new.map((x, i) => `<li><span class="cycle__n">${i + 1}</span><span>${esc(x)}</span></li>`).join('');
  const reform = `<section class="section ground-inverse" id="reform" aria-labelledby="reform-h">
  <div class="wrap"><div class="grid grid--top fill">
    <div class="span-5 stack-4"><h2 id="reform-h">${esc(r.h2)}</h2><p>${esc(r.p)}</p></div>
    <div class="span-6 start-7 panel panel--stage"><ol class="cycle">${steps}</ol></div>
  </div></div>
</section>`;
  const tm = w.teams;
  const figs = ['FoSE', lang === 'zh' ? '8 天' : '8 days', 'Top 2%'];
  const teams = `<section class="section" id="teams" aria-labelledby="teams-h">
  <div class="wrap">
    <div class="section-head"><h2 id="teams-h">${esc(tm.h2)}</h2></div>
    <div class="grid">${tm.cards.map((c, i) => `<article class="card card--open span-4"><div class="panel panel--type"><div class="vwin vwin--type"><p class="type-figure">${esc(figs[i])}</p><p class="t-small muted">${esc(c.tag)}</p></div></div><h3>${esc(c.h3)}</h3><p>${esc(c.p)}</p></article>`).join('')}</div>
  </div>
</section>`;
  return join(hero, reform, teams);
}

export function cvPage({ site, t, lang }) {
  const c = t.cv;
  const files = c.files.map((f) => {
    const u = f.href === 'academic_zh' ? site.cv.academic.zh : site.cv.academic.en;
    return `<li><span class="rows__name">${esc(f.label)}</span><p>${esc(f.detail)}</p><span class="rows__value"><a class="link" href="${u}" download>${esc(f.label)}</a></span></li>`;
  });
  return `<section class="hero hero--statement" data-enter aria-labelledby="hero-h">
  <div class="wrap"><div class="hero-text">
    <h1 id="hero-h">${esc(c.h1)}</h1>
    <p class="hero__lead">${esc(c.lead)}</p>
    <div class="btn-row">${btnEmail(site, t)}<a class="btn btn--secondary" href="${site.cv.academic[lang]}" download>${esc(t.common.cv)}</a></div>
    <ul class="rows cv-rows">${files.join('')}</ul>
  </div></div>
</section>`;
}

export function notFound({ site, t, lang }) {
  const n = t.notfound;
  return `<section class="hero hero--statement" data-enter aria-labelledby="hero-h">
  <div class="wrap"><div class="hero-text">
    <h1 id="hero-h">${esc(n.h1)}</h1>
    <p class="hero__lead">${esc(n.lead)}</p>
    <div class="btn-row"><a class="btn btn--primary" href="${path('/', lang)}">${esc(n.button)}${arrow}</a></div>
  </div></div>
</section>`;
}
