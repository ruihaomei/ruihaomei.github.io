# ruihaomei.github.io

Source of Ruihao Mei's personal website, in English and Chinese: **https://ruihaomei.github.io/** (Chinese at `/zh/`).

The site is drawn as a line map. Research is the main line ("models you can check"); five branches each have their own page: industry, open source, Aptuni, lens and film, and people. It is a static site: Node scripts render YAML content through plain template functions into `dist/`, and GitHub Actions deploys it to GitHub Pages on every push to `main`.

## Quick start

Node 22 or later.

```sh
npm ci
npm run dev      # build, watch and serve at http://localhost:4321
npm run check    # build, then check copy keys, numbers, privacy, links, alt text and image sizes
```

## Folders

```
content/       site.yaml (links, lines, lenses, numbers), events.yaml (stations), copy/en.yaml + zh.yaml, themes/
src/           templates/ (HTML), fx/ (TypeScript interactions), styles/site.css
public/        copied into the site as is: design kit (assets/), images, fonts, CV PDFs
assets-src/    source pictures for public/img (see ASSET_SOURCES.md)
cv-src/        LaTeX sources of the web CVs
scripts/       build, dev, check, images, fonts and copy tools
docs/          plan, update guide, decisions
writer/        optional Gemini copy-writer harness
```

## More

- [AGENTS.md](AGENTS.md): rules, commands and workflow for anyone (person or agent) changing the site.
- [docs/UPDATE_GUIDE.md](docs/UPDATE_GUIDE.md): recipes for adding an event, a paper, a photo or a new line, and for rolling back.
- [docs/DECISIONS.md](docs/DECISIONS.md): why the site is built the way it is.

Fonts are under the SIL Open Font License. ASSET_SOURCES.md lists where each picture comes from.
