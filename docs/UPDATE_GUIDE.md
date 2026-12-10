# Update guide

Recipes for the common updates, with the exact files and fields. Rules are in `AGENTS.md`. Every recipe ends the same way: `npm run check` passes, the pages look right in `npm run dev`, then branch → PR → merge to `main` (GitHub Actions deploys) → tag `vYYYY.MM.DD`.

YAML in `content/` uses flow maps (`{ key: value }`). Quote any value that contains a colon, a comma or a leading number, and quote every entry in `site.yaml` `numbers`.

## 1. Add an event (a station on the line map)

The most common update. Add one line to `content/events.yaml` (order does not matter):

```yaml
- { date: 2027-03, line: tools, en: "<one line in English>", zh: "<一句中文>", href: <links key>, news: true }
```

| Field | Meaning |
|---|---|
| `date` | `YYYY-MM`. Places the station on the map. |
| `line` | A line id from `site.yaml` `lines`: `research`, `industry`, `people`, `lens`, `tools`, `aptuni`. |
| `en`, `zh` | One short line each. Shown in the station's tooltip, in the list that replaces the map on phones (latest station per line) and, with `news: true`, in the hero cards. |
| `when` (optional) | Label printed instead of the date, such as `"2024–25"` or `"2026"`. The same string is shown in both languages, so prefer years; leave it out to get a localised month ("Dec 2026" / "2026 年 12 月"). |
| `href` (optional) | A key from `site.yaml` `links` (add the URL there first) or a full URL. Without it the station links to its line's page. |
| `news: true` (optional) | The newest `news` event is the "Latest" card in the home hero; the newest `news` event on the `research` line is the pill on `/research/`. Keep at least one research event with `news: true`: the research hero needs one. |

Then:
- Add every number in `en` and `zh` to `site.yaml` `numbers` (years 2000–2030 are exempt).
- The map runs from Sep 2023 to Jul 2027 (`T0`, `T1` in `src/templates/linemap.mjs`). The solid part of each line ends at `NOW = '2026-12'`; later dates sit on the dashed part. As months pass, move `NOW`; to run the map past Jul 2027, move `T1` and the year-tick loop (`yv <= 2027`) in the same file.
- Two stations on the same line in the same month are drawn 14 px apart automatically.

## 2. Add a paper, patent or award

Edit `content/copy/en.yaml` and `zh.yaml` together, at the same list position in both.

**Published paper.** Add a link to `site.yaml` `links` (for example `doi_radiology: https://doi.org/...`). Add a row to `worlds.research.outputs.groups[0].rows` (the "Published" group):

```yaml
- { name: "<paper title>", detail: "<Journal>, Article <number>, <year> · first author", href: doi_radiology, link: Read the paper }
```

In zh.yaml the row is the same with Chinese `detail` and `link: 阅读论文`.

**Paper under review.** Add `{ name: <topic>, detail: <Journal> · first author }` to `groups[1].rows`. Journal and topic only, no title and no link.

**A paper under review is accepted.** Move its row from `groups[1]` to `groups[0]` and add the DOI. Then update every place that labels or counts it: `home.lines.stats[0]`, `worlds.research.hero.facts[0]`, `nav.research_menu.items[].line`, `nav.research_menu.outputs[0].line`, `home.research.cards[].tag`, `worlds.research.chapters.steps[].p`. To find them: `grep -n "under review\|在审" content/copy/*.yaml`.

**Patent.** Add `{ name: <title>, detail: "Granted invention patent ZL <number> · <role>" }` to `groups[2].rows` ("Patents and code"). Update the counts in `home.lines.stats[1]` and `worlds.research.hero.facts[1]`.

**Award.** Add `{ name: <award>, detail: <one line>, year: "2027" }` to `home.honours.rows` (the honours list on the home page, shown in list order). Quote `year`.

Then for all of these:
- New figures go into `site.yaml` `numbers`. Ranges are checked number by number (`0.85–0.90` needs `"0.85"` and `"0.90"`). DOIs, `ZL` patent numbers, `Article <n>` and `pp. <a>–<b>` are exempt.
- Add a station (recipe 1), usually with `href` and `news: true`.
- If the CV should show it, update the CV PDFs (recipe 5).

## 3. Add or replace a photo

1. Put the original in `assets-src/` (`lens/` for photographs, `photos/` for the portrait, `projects/` for screenshots and art, `research/` for figures). For travel photos use landscapes and photos without other people's faces.
2. Add one line to `JOBS` in `scripts/images.mjs`:
   ```js
   ['lens-harbour', ['assets-src/lens/harbour.jpg'], [640, 1280, 2048]],
   ```
   That is the name used on the site, the source files (the first one that exists is used), and the widths to make. Widths larger than the source are skipped. An optional fourth item `{ flatten: '#ffffff' }` puts a transparent PNG on a background.
3. Run `npm run images`. It writes `public/img/<name>-<width>.webp` and `public/img/manifest.json`; commit both. When replacing a picture, delete the old `public/img/<name>-*.webp` first (the script never removes files).
4. Show it. For the lens gallery, append `{ src: lens-harbour, alt: <what the picture shows> }` to `worlds.lens.gallery.photos` in en.yaml and the Chinese alt text at the same position in zh.yaml. Append; do not reorder, because `src/templates/home.mjs` reads `gallery.photos[7].alt` for the honours photo. Elsewhere, templates call `img(imgs, '<name>', alt)` from `src/templates/lib.mjs`, which stops the build if the name is not in the manifest.
5. Add a row to `ASSET_SOURCES.md`.
6. `npm run check` warns about any file in dist/img over 400 KB; lower the widths if it does.

To replace a picture in place, keep the name, put the new file at the JOBS path (or change the path), rerun `npm run images` and update the alt text in both languages if the subject changed.

## 4. Add a new line (a new world)

Example: id `music`, page `/music/`. A new line needs all of these:

1. **Line.** `content/site.yaml` `lines`: `- { id: music, slug: music, colour: "#3E7CB1", from: 2027-01 }`. `colour` is the line on the map and the world's accent. The page path itself comes from steps 5 and 6; keep `slug` equal to it.
2. **Lane.** `src/templates/linemap.mjs` `LANE`: give `music` a y position. Current lanes: industry 38, people 94, (main line 150), aptuni 206, tools 254, lens 302, in a viewBox 336 high (`H`). A line without a lane is drawn at y 340, below the map, so re-space the lanes or raise `H`.
3. **Theme.** Run
   `node ~/.claude/skills/design-taste-frontend/scripts/start.mjs brand --page software --bg "#..." --ink "#..." --accent "#..." --type instrument --radius soft`
   and save only the printed `:root { ... }` block as `content/themes/music.css`. The build loads every file in `content/themes/` by its file name. No purple (plan, section 7).
4. **Template.** Add `export function music({ site, t, lang, imgs, events })` to `src/templates/worlds.mjs`, returning the page's sections; the hero's heading is `<h1 id="hero-h">`. Reuse `lib.mjs`, `ui.mjs` and `viz.mjs`. World-specific CSS goes in `src/styles/site.css` under `[data-world="music"]`.
5. **Page.** Add to `PAGES` in `scripts/build.mjs`:
   ```js
   ['music', '/music/', 'music', 'music', 'music', [], 'hero split; palette brand (#bg, #ink, #accent)', W.music],
   ```
   The fields are page id (also the `meta` key), path, theme file, world (`data-world` on `<html>`), nav item to mark current, kit moments to preload, the deal summary written at the top of `<body>`, and the render function.
6. **Nav and footer.** In `src/templates/layout.mjs`: add `music: '/music/'` to `WORLD_PATH`, add `'music'` to the list of nav items in `nav()`, and add a footer link in `closing()`.
7. **Copy keys, in en.yaml and zh.yaml:** `nav.music`, `meta.music.title`, `meta.music.description`, `common.line_names.music`, `common.see_world.music`, everything the template reads under `worlds.music`, and `home.music` if it has a home section.
8. **Home section and lenses.** In `src/templates/home.mjs`, add `branch.music` (a `<section id="music" data-branch="music" ...>` like the others). Add `music` to all three orders in `site.yaml` `lenses`; the home page renders the `research` order and `/js/site.js` reorders for the others.
9. **Stations.** Add events with `line: music` (recipe 1).
10. Do not use `/vibeswitch/` or `/her-vengeance/` as paths: those are the owner's project sites on the same domain, served from their own repos.
11. `npm run check`, then run the design gate on the new page (`dist/music/index.html`).

## 5. Update the CV PDFs

The PDFs in `public/cv/` are phone-free web copies built from `cv-src/*.tex`. Follow `cv-src/README.md` (XeLaTeX on the owner's machine; the originals live outside this repo), then copy the two PDFs into `public/cv/`. The file names are set in `site.yaml` `cv.academic.en` and `cv.academic.zh`; if they change, update them there. `npm run check` scans `cv-src/*.tex` for the privacy deny-list (not the PDFs themselves, so keep the `.tex` and the PDFs in step) and confirms the `/cv/*.pdf` links resolve.

## 6. Change a reader lens order

`content/site.yaml` `lenses.<research|hiring|build>.order` lists the five branch ids in the order the home page shows them; research, the main line, always comes first. The page is rendered in the `research` order; `?lens=hiring` or `?lens=build` (or the reader's last choice, kept in localStorage) makes `/js/site.js` reorder the sections on load. The topics in the closing section are `common.topics.<lens>` in both copy files. The `cv` field of each lens is not read yet: every CV button uses `site.yaml` `cv.academic`. Lens names are fixed in `src/fx/lens.ts` (`LENSES`), `common.lenses` and the `html[data-lens=...]` rules in `src/styles/site.css`.

Share links: `https://ruihaomei.github.io/?lens=hiring`, `?lens=build`.

## 7. Turn on analytics

1. Create a site at goatcounter.com (free, no cookies) and pick its code, for example `ruihaomei` for `https://ruihaomei.goatcounter.com`.
2. Set `goatcounter: "ruihaomei"` in `content/site.yaml`. `src/templates/layout.mjs` then adds the GoatCounter script (`https://gc.zgo.at/count.js`, posting to `https://<code>.goatcounter.com/count`) to every page. An empty string means no script.
3. Merge to `main`. Page counts appear in the GoatCounter dashboard.

## 8. Roll back

- **Fast:** GitHub → Actions → "Deploy to GitHub Pages" → Run workflow → "Use workflow from" → Tags → the last good `vYYYY.MM.DD`. This rebuilds and deploys that tag. The first time, allow tags to deploy: Settings → Environments → `github-pages` → Deployment branches and tags → add the tag pattern `v*` (otherwise only `main` may deploy).
- **Then fix `main`:** `git revert <bad commit>` on a branch → PR → merge. Until `main` is fixed, the next push to `main` redeploys the broken version.
- List tags with `git tag --sort=-creatordate | head`.

## First deploy (once)

1. Create the public repo `ruihaomei/ruihaomei.github.io` and push `main`.
2. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
3. The push (or Actions → Run workflow) builds, checks and deploys to https://ruihaomei.github.io/. Tag it `vYYYY.MM.DD`.

## Line breaks in headlines

In `home.hero.h1` a `|` marks where the line may break (rendered as `<br>`). The Chinese headline uses it (`我做经得起|检验的模型。`) so that a two-character word is never split at the line end. English needs none.
