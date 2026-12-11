# Hosting and analytics

How the site is served and counted, and how to move it to another host. For content and design recipes see `UPDATE_GUIDE.md`; for rules, `AGENTS.md`.

## What gets deployed

`npm run build` writes a plain static folder, `dist/`: HTML for 9 pages × 2 languages, `css/`, `js/site.js`, `assets/` (design kit), `img/`, `fonts/`, `cv/` (PDFs), `share.jpg`, `favicon.svg`, `404.html` and `.nojekyll`. No server code, database or build step on the host. Any static host can serve `dist/` as it is.

Two assumptions the host must meet:

1. **The site sits at the domain root.** Every internal link and asset starts with `/` (`/css/site.css`, `/zh/research/`). Serving it under a sub-path (`example.com/ruihao/`) breaks it. Use a root domain or subdomain.
2. **Directory URLs resolve to `index.html`.** `/research/` must serve `dist/research/index.html`. Static hosts do this by default.

## English entrance: GitHub Pages

- Repo `ruihaomei/ruihaomei.github.io`. Pages source: GitHub Actions.
- `.github/workflows/deploy.yml` runs on every push to `main`: `npm ci` → `npm run build` → `node scripts/check.mjs` → upload `dist/` → deploy. A failed check means nothing deploys.
- The workflow uses only Node 22 and `npm ci`, so the same steps run on any CI.
- Check a deploy: `gh run list --limit 1`, `gh run watch <id>`, then `curl -s -o /dev/null -w '%{http_code}' https://ruihaomei.github.io/zh/`.
- Sibling sites on the same domain, served from other repos: `/vibeswitch/` and `/her-vengeance/` (`site.yaml` `links.vibeswitch_site`, `links.her_vengeance`). Never use those paths here.

## Chinese entrance: Oray Drop

- Share `https://ruihaomei.gicp.fun/` as the Chinese-first entrance. Its English homepage is `/en/index.html`. The assigned fallback subdomain is `https://wiiygd.gicp.fun/`. The short URL under `gicp.fun/s/` does not resolve root-relative assets.
- After GitHub Pages deploys from `main`, the workflow checks the site and runs `npm run deploy:drop`. It packages a copy of `dist/` with a Chinese homepage and explicit `index.html` links, then updates the existing Drop resource in place. The shared source stays in the GitHub repo. The Drop volume and request limits depend on the account's plan.
- One-time CI setup: add a file-hosting API key as the repository secret `ORAY_DROP_API_KEY` and rerun **Deploy to GitHub Pages** on `main`. If the secret is absent, the Drop job reports that it skipped the update. Keep the key out of the repository and deployment artifacts.
- For a local update, run `npm run check` and then `npm run deploy:drop` with `ORAY_DROP_API_KEY` supplied securely in the environment. To create a ZIP without publishing, run `npm run deploy:drop -- --prepare-only` after the check. Keep the same Drop resource to preserve its links and any custom prefix.
- Verify the Chinese homepage, English switch, one interior page and a CV PDF on the live subdomain. Confirm that the shared GoatCounter dashboard shows visits prefixed with `drop/`.

## Analytics: GoatCounter

- **What it records:** page views, referrers, browser and screen size, and country. No cookies, so no consent banner is needed. Dashboard: https://ruihao.goatcounter.com (the owner's account).
- **Wiring:** `content/site.yaml` `goatcounter: "ruihao"`. `src/templates/layout.mjs` then adds one tag to every page:
  `<script data-goatcounter="https://ruihao.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`.
  An empty string removes it. Nothing else in the code refers to analytics.
- **Verify after any deploy or host move:**
  1. `curl -s <origin>/ | grep -o 'data-goatcounter="[^"]*"'` and the same for `/zh/` both print the count URL.
  2. Open `/` and `/zh/` in a browser (an ad blocker hides the visit; use a clean profile).
  3. Within a few minutes the dashboard lists both paths.
- **Count both hosts:** GitHub Pages records paths such as `/` and `/zh`. Drop uses the same endpoint and labels its paths with `drop/`, so both appear in the same dashboard without merging their page rows.
- **Delegating the browser part:** Codex (or any agent with browser control) can run the dashboard steps in the owner's logged-in browser. It enters no password, stops at captchas, email checks or payment, and only reads the site code or the visit list. Changing `site.yaml`, checking, pushing and verifying follow the normal workflow.
- **Changing provider** (Plausible, Umami, Cloudflare Web Analytics): replace the GoatCounter tag in `layout.mjs` `head()` with the provider's one tag, keyed by a new `site.yaml` field, and update this section. Choose a cookie-free provider, or the site needs a consent banner.

## Moving to another host

1. **Set the origin.** `content/site.yaml` `origin:` is the new root URL, with no trailing slash (for example `https://ruihaomei.com`). It feeds canonical links, `hreflang`, `og:url` and `og:image`. `scripts/check.mjs` warns if those point to files missing from `dist/`.
2. **Build and check:** `npm ci && npm run check`.
3. **Upload `dist/`** with the host's own CLI or CI. Its build command is `npm ci && npm run build`, its output folder `dist`, and its Node version 22.
   - Cloudflare Pages, Netlify, Vercel: connect the repo with those settings. They serve `404.html` for unknown paths, as GitHub Pages does.
   - Own server (nginx and similar): copy `dist/` to the web root. Set `error_page 404 /404.html;` and `try_files $uri $uri/ $uri/index.html =404;`.
   - Mainland China hosting (for example a cloud provider's object storage with a CDN) needs an ICP filing for a custom domain. The site loads no Google resources (fonts are self-hosted), so nothing else blocks access. Only the GoatCounter script comes from abroad, and it loads `async`, so the page works even if it is blocked.
4. **Custom domain on GitHub Pages:** add the domain under Settings → Pages, and add a `CNAME` file containing the domain to `public/` so every build keeps it. Then set `origin` (step 1).
5. **Keep links working.** The sibling sites `/vibeswitch/` and `/her-vengeance/` stay on `ruihaomei.github.io` unless they move too. Their links in `site.yaml` are absolute, so they keep working from any host. The old GitHub Pages address can stay up as a mirror, or be replaced by a page that links to the new origin. GitHub Pages cannot send server redirects.
6. **Verify:** HTTP 200 for `/`, `/zh/`, one world page per language, `/cv/Ruihao_Mei_Academic_CV.pdf`, `/share.jpg`; a 404 for a made-up path; analytics as above; then open `/` and `/zh/` and click Email Ruihao (the address card appears) and the three reader-lens buttons (the order note changes).
7. **Record the move** in `docs/DECISIONS.md` and update the first line of `AGENTS.md` and this file.
