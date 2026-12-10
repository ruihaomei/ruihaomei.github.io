// The page shell: <head>, the fixed nav, the closing footer. Built on the design kit in /assets
// (system.css, motion, layout). Kit files are never edited; site CSS lives in /css/site.css.
import { esc, join, path, href, ext, arrow, chev, burger } from './lib.mjs';

const WORLD_PATH = { research: '/research/', industry: '/industry/', tools: '/open-source/', aptuni: '/aptuni/', lens: '/lens/', people: '/people/' };
export const worldPath = (id, lang) => path(WORLD_PATH[id], lang);

// moments: ids of kit moments this page mounts (preloaded here, mounted by system.js)
export function head({ site, t, page, lang, theme, moments = [], world = 'home', pagePath }) {
  const m = t.meta[page];
  const other = lang === 'en' ? 'zh' : 'en';
  const altPath = other === 'zh' ? '/zh' + pagePath : pagePath.replace(/^\/zh/, '') || '/';
  const enPath = lang === 'en' ? pagePath : altPath;
  const zhPath = lang === 'zh' ? pagePath : altPath;
  const bg = (theme.match(/--p-bg:\s*(#[0-9a-f]+)/i) || [])[1] || '#111111';
  const zhFonts = lang === 'zh'
    ? `\n:root { --font-text: "Instrument Sans", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, sans-serif; --font-display: "Instrument Sans", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, sans-serif; }`
    : '';
  return join(
    '<!doctype html>',
    `<html lang="${t.htmlLang}" data-type="software" data-radius="soft" data-ground="sand" data-buttons="tonal" data-motion data-world="${world}">`,
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    `<meta property="og:image" content="${site.origin}/share.jpg">`,
    `<meta property="og:url" content="${site.origin}${pagePath}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
    `<meta name="theme-color" content="${bg}">`,
    `<link rel="canonical" href="${site.origin}${pagePath}">`,
    `<link rel="alternate" hreflang="en" href="${site.origin}${enPath}">`,
    `<link rel="alternate" hreflang="zh-CN" href="${site.origin}${zhPath}">`,
    `<link rel="alternate" hreflang="x-default" href="${site.origin}${enPath}">`,
    '<meta name="site-kind" content="software">',
    '<meta name="page-type" content="software">',
    '<link rel="stylesheet" href="/fonts/fonts.css">',
    '<link rel="stylesheet" href="/assets/system.css">',
    '<link rel="stylesheet" href="/assets/ui/cards.css">',
    '<link rel="stylesheet" href="/assets/motion/motion.css">',
    '<link rel="stylesheet" href="/assets/backgrounds/backgrounds.css">',
    '<link rel="stylesheet" href="/assets/layout/layout.css">',
    '<link rel="stylesheet" href="/assets/icons/icon.css">',
    `<style>\n${theme.trim()}${zhFonts}\n</style>`,
    '<link rel="stylesheet" href="/css/site.css">',
    "<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>",
    '<script src="/assets/backgrounds/backgrounds.js"></script>',
    moments.length
      ? join(
          "<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>",
          '<link rel="modulepreload" href="/assets/moments/moments.js">',
          '<link rel="modulepreload" href="/assets/moments/lib.js">',
          moments.map((id) => `<link rel="modulepreload" href="/assets/moments/${id}/moment.js">`),
        )
      : '',
    // reader lens: read before first paint so the CV button and topics never flash
    "<script>try{var l=new URLSearchParams(location.search).get('lens')||localStorage.getItem('lens');if(l)document.documentElement.dataset.lens=l}catch(e){}</script>",
    site.goatcounter
      ? `<script data-goatcounter="https://${site.goatcounter}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`
      : '',
    '</head>',
  );
}

export function nav({ site, t, lang, current, pagePath }) {
  const n = t.nav;
  const other = lang === 'en' ? 'zh' : 'en';
  const otherPath = other === 'zh' ? '/zh' + pagePath : pagePath.replace(/^\/zh/, '') || '/';
  const cur = (id) => (current === id ? ' aria-current="page"' : '');
  const menuHref = (h) => (h === 'cv' ? path('/cv/', lang) : path(h, lang));
  const card = t.nav.research_menu;
  const word = (id) => `<div class="nav__item"><a class="nav__link" href="${worldPath(id, lang)}"${cur(id)}>${esc(n[id])}</a></div>`;
  return `<header class="nav">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">${esc(t.common.skip)}</a>
    <a class="nav__logo" href="${path('/', lang)}"><span class="mark mark--initial" aria-hidden="true">${site.initial}</span>${esc(site.name[lang])}</a>
    <nav class="nav__links" aria-label="${lang === 'zh' ? '主导航' : 'Main'}">
      <div class="nav__item">
        <a class="nav__link" href="${worldPath('research', lang)}"${cur('research')}>${esc(n.research)} ${chev}</a>
        <div class="nav__menu">
          <div class="wrap grid">
            <div class="menu-col span-3">
              <p class="t-label">${esc(card.group1)}</p>
              ${card.items.map((i) => `<a href="${menuHref(i.href)}">${esc(i.label)}<span>${esc(i.line)}</span></a>`).join('\n              ')}
            </div>
            <div class="menu-col span-3">
              <p class="t-label">${esc(card.group2)}</p>
              ${card.outputs.map((i) => `<a href="${menuHref(i.href)}">${esc(i.label)}<span>${esc(i.line)}</span></a>`).join('\n              ')}
            </div>
            <a class="menu-card span-3 start-10" href="${href(site, 'doi_measurement')}"${ext(href(site, 'doi_measurement'))}>
              <div class="panel"><img class="frame__img" src="/img/fig-sic-finesse-800.webp" alt="" loading="lazy"></div>
              <span class="t-card">${esc(card.card_title)}</span>
              <span class="t-small muted">${esc(card.card_line)}</span>
            </a>
          </div>
        </div>
      </div>
      ${['industry', 'tools', 'aptuni', 'lens', 'people'].map(word).join('\n      ')}
      <div class="nav__item nav__item--lang"><a class="nav__link" href="${otherPath}" hreflang="${other === 'zh' ? 'zh-CN' : 'en'}" lang="${other === 'zh' ? 'zh-CN' : 'en'}">${esc(t.common.lang_switch)}</a></div>
    </nav>
    <div class="nav__actions">
      <a class="nav__link nav__lang" href="${otherPath}" hreflang="${other === 'zh' ? 'zh-CN' : 'en'}" lang="${other === 'zh' ? 'zh-CN' : 'en'}" aria-label="${esc(t.common.lang_switch_label)}">${esc(t.common.lang_switch)}</a>
      <a class="btn btn--primary" href="mailto:${site.email}">${esc(t.common.email)}</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="${esc(t.common.menu)}">${burger}</button>
  </div>
</header>`;
}

// The closing section: close--type (h2, a line, the big email button) + footer--dark links.
export function closing({ site, t, lang }) {
  const c = t.common;
  const topics = Object.entries(c.topics)
    .map(([lens, list]) => `<p class="topics" data-lens-show="${lens}"><span class="muted">${esc(c.topics_label)}:</span> ${list.map((x) => esc(x)).join(lang === 'zh' ? '；' : '; ')}.</p>`)
    .join('\n        ');
  const col = (title, links) => `<div class="span-2 footer__col"><h3>${esc(title)}</h3><ul>${links.map(([l, h]) => `<li><a href="${h}"${ext(h)}>${esc(l)}</a></li>`).join('')}</ul></div>`;
  const year = new Date().getFullYear();
  return `<footer class="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta close--type">
      <div class="section-head">
        <h2 id="close-h">${esc(c.close_h)}</h2>
        <p>${esc(c.close_line)}</p>
        ${topics}
      </div>
      <a class="btn btn--primary btn--xl btn--wide" href="mailto:${site.email}">${esc(c.email)}${arrow}</a>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          <a class="footer__mark" href="${path('/', lang)}">${esc(site.name[lang])}</a>
          <p class="footer__lede">${esc(c.footer_lede)}</p>
        </div>
        ${col(c.footer_cols.main, [[c.line_names.research, worldPath('research', lang)], [c.cv_page, path('/cv/', lang)]])}
        ${col(c.footer_cols.branches, [[c.line_names.industry, worldPath('industry', lang)], [c.line_names.tools, worldPath('tools', lang)], [c.line_names.aptuni, worldPath('aptuni', lang)]])}
        ${col(' ', [[c.line_names.lens, worldPath('lens', lang)], [c.line_names.people, worldPath('people', lang)]])}
        ${col(c.footer_cols.elsewhere, [[c.github, site.links.github], [c.orcid, site.links.orcid], [c.agensi, site.links.agensi]])}
      </div>
      <div class="footer__legal">
        <span>&copy; ${year} ${esc(site.name[lang])} &nbsp; ${esc(c.legal)}</span>
        <span class="credits-line">${esc(c.credits)}</span>
      </div>
    </div>
  </div>
</footer>`;
}

export function scripts({ moments = [] } = {}) {
  return join(
    '<script type="module" src="/assets/system.js"></script>',
    '<script type="module" src="/assets/motion/motion.js"></script>',
    '<script type="module" src="/assets/layout/layout.js"></script>',
    '<script type="module" src="/js/site.js"></script>',
  );
}

export function page({ site, t, lang, page, theme, moments, world, current, pagePath, body, deal }) {
  return join(
    head({ site, t, page, lang, theme, moments, world, pagePath }),
    '<body>',
    `<!-- type: software (personal site of a researcher who builds software tools)\n     deal: ${deal}\n     moments: ${moments.join(', ') || 'none'} -->`,
    nav({ site, t, lang, current, pagePath }),
    `<main id="top">\n${body}\n</main>`,
    closing({ site, t, lang }),
    scripts({ moments }),
    '</body>',
    '</html>',
  );
}
