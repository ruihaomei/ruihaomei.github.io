# Ticket T01: polish the whole English copy and write the Chinese copy

The site is built from `content/copy/en.yaml` (read it now from disk; it is the current text, facts already checked by the lead). Return TWO complete YAML documents: the polished `en.yaml` and a new `zh.yaml` with exactly the same keys, list lengths and ids.

## Budgets (per field kind, both languages)
- `meta.*.title`: at most 70 characters EN; ZH at most 34 characters. `meta.*.description`: one sentence, 120–160 characters EN; ZH 50–80 字.
- `*.hero.h1`: at most 45 characters EN (it is a hero headline); ZH at most 18 字. Must name what the page is about (a thing), never a slogan. The home h1 stays "I build models you can check." / "我做经得起检验的模型。" (owner-approved, keep verbatim).
- `*.hero.lead`: 15–30 words EN; ZH 30–60 字.
- `h2`: at most 10 words EN, at most two lines; ZH at most 20 字. A `h2` + `h2_muted` pair is two full sentences.
- `p` under a heading: 10–45 words EN; ZH at most 90 字.
- card `h3`: a verb plus an object, at most 7 words EN; ZH at most 14 字. Card `p`: at most 30 words EN; ZH at most 60 字.
- labels, tags, `dt`, `dd`, buttons, alts: keep them short; buttons verb + object (EN) / 动词 + 宾语 (ZH, e.g. "下载简历", "看全部研究").

## What to do
1. EN: keep the facts and the structure; improve clarity for a stranger (plain-reader test), tighten wording, remove anything that sounds like generic model copy. Do not change any number, name, venue, date, title or claim. If a line is already good, keep it.
2. ZH: write natural Chinese for the same content (not a literal translation). Keys identical. `lang: zh`, `htmlLang: zh-CN`. `common.lang_switch` becomes `English`, `common.lang_switch_label` becomes `Read this page in English`.
3. Alt texts describe what the picture shows, in each language.

## Fixed material (verbatim, both files)
- All `id`, `src`, `href` values and every key name.
- The home h1 (see above), product and project names: VibeSwitch, Aptuni, Research Memory, Notebook Ferry, CT-FFR, Top-Down Study Sprint, Her Vengeance, Agensi, buildwithClaude, PyPI, Measurement, Radiology, RESS, Reliability Engineering & System Safety, IEEE DAPIC, MCM, L'Oréal BRANDSTORM, XGBoost, SHAP, AutoGluon, PRISMA, Zenodo, MarginNote, JSONL, Markdown, Codex, Claude Code, Gemini, ChatGPT.
- Paper titles under `worlds.research.outputs` stay in English in both files (they are published titles); patent titles may be translated in ZH.
- Commands and code: `uv tool install aptuni`, `/vibe`, `ls`, `install`, `|q|`, `ZL 2026 1 0721002.2`, `ZL 2026 1 0750651.5`, `pp. 857–863`, `Article 123283`.
- Names: Ruihao Mei / 梅睿豪, Dr Elsaid Zahran, Dr Jianlin Shao (keep English names in ZH), UNNC / 宁波诺丁汉大学, University of Nottingham / 英国诺丁汉大学, FoSE / 理工学院, UNNC Youth Volunteer Association / 宁诺青年志愿者协会, Chinese Academy of Sciences Institute of Urban Environment / 中国科学院城市环境研究所, Dewu / 得物, Chery Huiyin Motor Finance / 奇瑞徽银汽车金融, Ya'an / 四川雅安.

## Facts allowed (nothing else)
Every number in `content/site.yaml` `numbers`, the dates in `content/events.yaml`, and the facts already in `en.yaml`. Chinese numerals: write numbers as digits, as in EN (e.g. "87 个病变中排除了 45 个").

## Must not cut
- Under-review status for Radiology and RESS; "temporal" sense of the CT-FFR check (later lesions); "the second hospital's covariates only, never its outcomes"; the ≥50% stenosis rule cleared none; MCM "the only Finalist team from UNNC" and "team lead"; Aptuni "hidden, never deleted"; "Every photograph here is my own".

## Do not add
- Any new fact, number, adjective claim (leading, first, best, innovative, world-class), anecdote, reason, feeling or future promise. No reply-time promise. No mention of nationality, phone, GRE, IELTS, star counts or usage counts.
- No em dashes in EN. In ZH no 破折号 unless it is a range (use "–" for ranges as in EN, e.g. 2024–25).

## Reply format
=== TEXT ===
```yaml
# en.yaml
...
```
```yaml
# zh.yaml
...
```
=== NOTES ===
- the main changes in EN (short bullets)
- any line where you were unsure of the meaning or a fact
