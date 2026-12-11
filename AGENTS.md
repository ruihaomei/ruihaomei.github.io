# AGENTS.md

Ruihao Mei's bilingual (English / Simplified Chinese) personal website: a static site built by Node scripts and deployed to **https://ruihaomei.github.io/** from the repo `ruihaomei/ruihaomei.github.io`. Readers are admissions tutors and supervisors, recruiters, and developers. The site has one main line, research ("models you can check"), and five branch worlds: industry, open source (id `tools`), Aptuni, lens and film (`lens`), people. The approved plan is `docs/plan/01-narrative-and-facts.md` (in Chinese). This file is the single source of rules for every agent (Claude Code, Codex, Gemini).

## Hard rules

1. **Privacy.** Never show the owner's phone number (in any spacing, with or without +86), nationality, hometown (籍贯), political status (政治面貌, 党员), ID numbers, address or city of residence (现居), date of birth, GRE or IELTS (雅思) scores, or native-language labels ("(native)", 母语). `scripts/check.mjs` fails on these in dist/, content/ and cv-src/*.tex.
2. **Facts and numbers come only from content/** (`site.yaml`, `events.yaml`, `copy/*.yaml`, checked against the fact sheet in the plan). Never invent, round or "improve" a fact. Every number in visible text must be listed in `site.yaml` `numbers` as a quoted string (years 2000–2030, DOIs, patent, article and page numbers are exempt).
3. **en.yaml and zh.yaml keep identical key paths and list lengths.** Change both in the same commit.
4. **Never edit `public/assets/`** (the design kit, copied verbatim from the design-taste-frontend skill; its gate fails on any edit) **or `dist/`** (build output; every build deletes it).
5. **Papers under review are named by journal and topic only** (Radiology: CT-FFR prediction; Reliability Engineering & System Safety: Earth–Moon logistics), always "under review" / 在审, never implied accepted.
6. **CT-FFR validation is "temporal" (时间验证), never "external".**
7. **No GitHub star counts or usage counts.**
8. **The tool clash-once is never shown or linked.**
9. **Copy changes that alter meaning go through the owner** before they ship.
10. **Palettes follow 70/25/5** (main colour, neutral, accent; docs/UPDATE_GUIDE.md section 9). The home page uses the owner's set (Sky Blue, White, Hot Pink); a palette change keeps body text at 7:1 (`node scripts/contrast.mjs`).

## Commands

| Command | What it does |
|---|---|
| `npm ci` | Install (Node 22+). |
| `npm run dev` | Build, watch content/ src/ public/, rebuild on change, serve http://localhost:4321. |
| `npm run preview` | Serve the existing dist/ only: no build, no watch. |
| `npm run build` | Render 9 pages × 2 languages into dist/, copy public/, bundle src/fx into dist/js/site.js. |
| `npm run check` | Build, then `scripts/check.mjs`: copy keys, numbers, privacy, links, alt/lang, image weight. Must pass before a PR. |
| `npm run images` | `assets-src/` → `public/img/<name>-<width>.webp` + `manifest.json` (JOBS list in scripts/images.mjs). Commit the output. |
| `npm run fonts` | Re-download Instrument Sans + DM Mono into public/fonts (rarely needed). |
| `node ~/.claude/skills/design-taste-frontend/scripts/gate.mjs dist/index.html` | Design gate (owner's machine), after a build. Run one Chrome check at a time. |
| `node scripts/copy-diff.mjs <base.yaml> <candidate.yaml> [--show]` | Verify writer copy: keys, list lengths, numbers, changed lines. |
| `node scripts/copy-set.mjs <file.yaml> <fixes.json>` | Apply small fixes by dotted key path, keeping the rest of the file. |
| `node scripts/contrast.mjs [world]` | Text contrast of every pair in the theme palettes (body 7:1, labels and buttons 4.5:1). |

A build starts by deleting dist/. Do not build while another agent is reading dist/ (gate, check, screenshots).

## Map

```
content/site.yaml          name, email, links, lines (the line map), lenses, cv paths, goatcounter, numbers
content/events.yaml        stations on the line map (date, line, en, zh, when?, href?, news?)
content/copy/{en,zh}.yaml  all page copy, identical keys
content/themes/<id>.css    each world's :root palette on the 70/25/5 rule (home.css: home, CV, 404); docs/UPDATE_GUIDE.md section 9
src/templates/*.mjs        plain functions returning HTML: lib, layout (head, nav, footer), home,
                           worlds (one function per page), ui, viz (SVG figures), linemap
src/fx/*.ts                interactions, bundled by esbuild into dist/js/site.js
src/styles/site.css        site CSS on top of the kit
public/                    copied into dist/: assets/ (kit, verbatim), img/ (generated), fonts/, cv/ (PDFs)
assets-src/                source pictures (ASSET_SOURCES.md)
cv-src/                    LaTeX for the web CVs (cv-src/README.md)
scripts/                   build, dev, check, images, fonts, copy-diff, copy-set, sheet (contact sheet)
writer/                    optional Gemini writer harness
docs/                      plan, UPDATE_GUIDE.md (recipes), HOSTING.md (deploy, analytics, moving host), DECISIONS.md
.taste-skill/              design gate state (deal history, waivers); not site content
```

Pages (PAGES in scripts/build.mjs): `/`, `/research/`, `/industry/`, `/open-source/`, `/aptuni/`, `/lens/`, `/people/`, `/cv/`, `/404/`, and the same under `/zh/`.

## Workflow

1. Branch from `main`.
2. Make the change. Most updates touch only content/; recipes are in `docs/UPDATE_GUIDE.md` (a new branch: section 4; palettes: section 9; routine maintenance: section 10).
3. `npm run check` passes; look at the pages with `npm run dev`. After layout or style changes, also run the design gate.
4. Open a PR and merge it to `main`. GitHub Actions (`.github/workflows/deploy.yml`) builds, checks and deploys GitHub Pages, then updates the existing Chinese-first Drop resource when its repository secret is configured. Verify both hosts as described in `docs/HOSTING.md`.
5. Tag each release `vYYYY.MM.DD` (for example `git tag v2026.12.10 && git push origin v2026.12.10`).

## Where copy comes from

Copy lives in `content/copy/en.yaml` and `zh.yaml`. It can be drafted by an optional Gemini writer (the `agy` CLI, one persistent conversation): `writer/BOOTSTRAP.md` holds its rules, `writer/SESSION.md` the resume command, `writer/tickets/` the tickets and replies, `writer/NOTES.md` one line per ticket. The writer returns text only. The lead agent verifies each reply with `node scripts/copy-diff.mjs content/copy/en.yaml <reply.yaml> --show`, fixes it with `scripts/copy-set.mjs`, applies it and runs `npm run check`. Any agent may also edit copy directly under the hard rules.
