# Decisions

One entry per decision: what was decided, then why. Newest at the bottom. Add an entry when a choice would surprise the next agent.

### 2026-12-10 · Node static generator and esbuild, not Astro
Decision: `scripts/build.mjs` renders plain template functions (`src/templates/*.mjs`) from the YAML in `content/` into `dist/`; esbuild bundles `src/fx/*.ts` into one `dist/js/site.js`. This replaces the Astro stack named in the plan (section 8).
Why: Astro 7 postdates the lead agent's knowledge, a small hand-written build has fewer moving parts, and the owner's Her Vengeance site uses the same pattern.

### 2026-12-10 · Fonts self-hosted
Decision: Instrument Sans and DM Mono (latin and latin-ext) are downloaded once by `scripts/fonts.mjs` into `public/fonts/` and committed; Chinese text uses system fonts (PingFang SC, Hiragino Sans GB, Noto Sans SC, Microsoft YaHei).
Why: Google Fonts is unreliable from mainland China, where many readers are, and full Chinese web fonts weigh several MB.

### 2026-12-10 · Design kit copied verbatim
Decision: the design-taste-frontend kit is copied unchanged into `public/assets/` and loaded as plain files (`/assets/system.css`, motion, layout, moments). Site CSS lives in `src/styles/site.css` on top of it.
Why: the skill's gate fails on any edit to the kit.

### 2026-12-10 · The design deal
Decision: the home page uses the dealt choices: hero split, palette lunar-grey-bronze, type instrument (Instrument Sans + DM Mono), radius soft, buttons tonal, nav with a mega menu, dark footer, a type-led close, rhythm "space", an initial "R" as the mark, and two moments (liquid-hover on the portrait, counter-rolls on the stats). `/research/` has a centred hero, the thin-film interference ground in its hero window and the pinned-chapters moment. The other heroes are triptych (industry), collage (open source, people), split (Aptuni), photo (lens) and statement (CV, 404).
Why: the skill deals these choices so the site does not fall back on defaults; the history is in `.taste-skill/history.json` and `layout-history.json`, no waivers are recorded in `.taste-skill/gate.json`, and each page's deal is written at the top of its `<body>` from the `PAGES` table in `scripts/build.mjs`.

### 2026-12-10 · World palettes from start.mjs brand
Decision: each world has its own `:root` palette in `content/themes/<id>.css`: research the dealt lunar-grey-bronze; the others from `start.mjs brand` with bg, ink and accent of industry `#F6F5F1 #16181A #1E7A4F`, open source `#0C0D0C #E9EDE6 #F2C14E`, Aptuni `#F4F7F8 #17345B #1F8FC3` (Aptuni's own brand colours), lens `#0B0A0A #EFE7DA #E5484D`, people `#F5EFE6 #2A211B #B8562F`.
Why: the plan gives every world its own skin on one shared skeleton (section 7), and `brand` turns three colours into the kit's full token set, so the kit's components recolour without edits. No purple anywhere.

### 2026-12-10 · Reader lenses through ?lens=
Decision: `?lens=research|hiring|build` (or the switch on the home page, remembered in localStorage) reorders the five branch sections on the home page and the closing topics; every lens shows all content. Orders are in `site.yaml` `lenses`.
Why: the owner can send one link to a professor and another to a recruiter (plan, section 5) without keeping two sites.

### 2026-12-10 · No GitHub star or usage counts
Decision: no star, download or install counts anywhere.
Why: they are in single digits, and showing them would count against the work.

### 2026-12-10 · clash-once left out
Decision: the tool clash-once is not shown or linked.
Why: a proxy-routing tool invites region associations, against the rule of showing no nationality information.

### 2026-12-10 · Privacy rules
Decision: the site, the repo and the web CVs show no phone number, nationality, hometown, ID numbers, address, political status, date of birth, or GRE and IELTS scores; contact goes through email. `scripts/check.mjs` enforces a deny-list, and it holds the phone number only as a scrypt hash so the public repo does not publish it.
Why: the site and the repo are public, and the readers need none of these.

### 2026-12-10 · Under-review papers by journal and topic
Decision: manuscripts under review appear only as journal plus topic (Radiology: CT-FFR prediction; RESS: Earth–Moon logistics), always marked under review.
Why: nothing before acceptance should read as accepted.

### 2026-12-10 · CT-FFR validation is temporal
Decision: the CT-FFR model's test is called temporal validation (时间验证), never external.
Why: the model was trained on 615 lesions and tested on 183 later ones. A split in time is temporal validation; "external" would claim data from another centre.

### 2026-12-10 · Gemini writer for copy
Decision: page copy can be drafted by a fixed Gemini writer (`agy` CLI, one persistent conversation, tickets in `writer/tickets/`); the lead agent keeps the facts, structure, verification (`scripts/copy-diff.mjs`) and every file edit.
Why: a dedicated writer gives one consistent voice in English and natural Chinese, while facts and numbers stay under the lead's checks.

### 2026-12-10 · Generated images and fonts committed; dist/ built in CI
Decision: `public/img/` and `public/fonts/` are committed; `dist/` is gitignored and built by GitHub Actions on every push to `main`.
Why: the deploy needs no network fetches or image processing, and what is served always comes from a clean build that passed `scripts/check.mjs`.

### 2026-12-11 · Palettes on the 70/25/5 rule
The owner asked for a main colour that is not black: bright, colourful, still clear. Each world now has a main colour (70%), a shared white/paper neutral (25%) and one accent (5%); the main colour matches the world's line. The home page uses the owner's own set: Sky Blue, White, Hot Pink. Sky Blue fails body contrast with both white and navy text, so text sits on a light sky of the same hue and the pure colour draws the main line, the hero glow and figures. Research keeps cobalt with lime; Aptuni keeps its brand colours. The lens world is the one dark page (darkroom cherry) because photographs read best on it.

### 2026-12-11 · Email buttons copy the address
A bare `mailto:` did nothing for readers without a mail app. Every mailto click now copies the address and shows it in a card with an "Open mail app" link (`src/fx/email.ts`); without script the plain link still works.

### 2026-12-11 · The reader lens shows what it changed
The lens buttons reordered sections below the fold, so a click looked like nothing. A note under the buttons now names the new order, and the line map lights the lens's first two lines for 1.8 s. A hint under the map tells readers to hover stations and click line names.
