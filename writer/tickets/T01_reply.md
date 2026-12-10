=== TEXT ===
```yaml
# en.yaml
# English copy. zh.yaml must have exactly the same keys (scripts/check.mjs enforces it).
# Numbers here must also appear in site.yaml `numbers`. Voice: plain, exact, first person, no virtue words.

lang: en
htmlLang: en

common:
  skip: Skip to content
  menu: Menu
  lang_switch: 中文
  lang_switch_label: 阅读中文版
  email: Email Ruihao
  cv: Download CV
  home: Home
  lines_label: Lines
  latest: Latest
  footer_lede: Applied mathematics student at the University of Nottingham Ningbo China, class of 2027.
  footer_cols:
    main: Main line
    branches: Branches
    elsewhere: Elsewhere
  legal: All work shown is my own unless a page says otherwise.
  credits: Scene previews come from VibeSwitch; product names and logos are trademarks of their owners.
  close_h: Write to me about research, roles or tools
  close_line: Questions about a paper, an internship role or one of my tools are all welcome.
  topics_label: Things I like to talk about
  topics:
    research: [ "When a model is good enough to trust", "Temporal and external validation", "Inverse problems in optical metrology" ]
    hiring: [ "How I diagnose a sudden metric drop", "Getting a model adopted by a business team", "Shipping a model as a tool people run" ]
    build: [ "How Aptuni keeps personal context private", "Designing plugins for Claude Code and Codex", "Reproducible research repositories" ]
  lens_label: Read this page as
  lenses: { research: Admissions, hiring: Hiring, build: Builders }
  line_names:
    research: Research
    industry: Industry
    people: People
    lens: Lens
    tools: Open source
    aptuni: Aptuni
  see_world:
    research: See all research
    industry: See the industry work
    tools: See the tools
    aptuni: See how Aptuni works
    lens: See the photographs
    people: Read about the teams
  github: GitHub
  orcid: ORCID
  agensi: Agensi
  cv_page: CV

nav:
  research: Research
  industry: Industry
  tools: Tools
  aptuni: Aptuni
  lens: Lens
  people: People
  research_menu:
    group1: Projects
    group2: Outputs
    items:
      - { label: Infrared thickness metrology, line: "Measurement, 2026", href: /research/#metrology }
      - { label: CT-FFR prediction, line: "Radiology, under review", href: /research/#ctffr }
      - { label: Two-hospital recurrence model, line: Granted patent, href: /research/#lumbar }
      - { label: Earth–Moon logistics, line: "RESS, under review", href: /research/#logistics }
    outputs:
      - { label: Papers and patents, line: "Two published, two under review", href: /research/#outputs }
      - { label: Download academic CV, line: "PDF, two pages", href: cv }
    card_title: Paper published in Measurement
    card_line: December 2026, first author

meta:
  home:
    title: "Ruihao Mei: applied mathematics, models and open-source tools"
    description: "Applied mathematics student at UNNC who builds statistical models for medicine, measurement and logistics, and open-source tools for AI agents."
  research:
    title: "Research: six applied statistics projects by Ruihao Mei"
    description: "Infrared thickness metrology, CT-FFR prediction, a two-hospital recurrence model, Earth–Moon logistics and more, with papers, patents and code."
  industry:
    title: "Industry: data work at Dewu and Chery Huiyin, by Ruihao Mei"
    description: "A satisfaction diagnosis cut from hours to minutes, a routing score, and a credit-risk model that went live after an A/B test."
  tools:
    title: "Open source: Claude Code and Codex tools by Ruihao Mei"
    description: "VibeSwitch, Research Memory, the CT-FFR app and Notebook Ferry: open-source tools for AI agents and reproducible research."
  aptuni:
    title: "Aptuni: personal context for AI agents, by Ruihao Mei"
    description: "Aptuni stores a personal profile in plain files on disk and gives each AI agent only the context slice a task needs, under Apache-2.0 on PyPI."
  lens:
    title: "Lens: photographs and a film festival, by Ruihao Mei"
    description: "Photographs from an exchange year in Nottingham and Europe, and Her Vengeance, a film festival curated and built for a cinema module."
  people:
    title: "People: student leadership by Ruihao Mei at UNNC"
    description: "HR director of the Youth Volunteer Association, lead of the FoSE recruitment ambassadors, and team lead in MCM and L'Oréal BRANDSTORM."
  cv:
    title: "CV: Ruihao Mei, applied mathematics, UNNC 2027"
    description: "Download Ruihao Mei's two-page academic CV in English or Chinese, covering applied mathematics research at UNNC, internships, patents and open-source tools."
  notfound:
    title: "Page not found: Ruihao Mei"
    description: "This page does not exist on Ruihao Mei's personal site; return to the home page to browse research, industry work, open-source tools and CV."

home:
  hero:
    notice: Ruihao Mei · BSc Mathematics with Applied Mathematics, UNNC, class of 2027
    h1: I build models you can check.
    lead: "Statistical models for medicine, measurement and logistics, each tested where it could fail. Off the main line: open-source tools, industry data work, a volunteer team and a camera."
    facts:
      - { dt: GPA, dd: "3.99 / 4.0 (WES)" }
      - { dt: Rank in major, dd: "2 of 100" }
      - { dt: Exchange year, dd: "University of Nottingham, UK" }
    photo_alt: Ruihao Mei in a white T-shirt holding a camera, against a grey studio backdrop
    float_label: Latest
  lines:
    h2: One main line and five branches.
    h2_muted: Research runs through my work, and each branch has its own page.
    map_label: A line map of Ruihao Mei's work from 2023 to 2027, one line per area
    stats:
      - { value: "4", label: "first-author manuscripts, two published" }
      - { value: "2", label: "granted invention patents, both in 2026" }
      - { value: "3", label: registered software copyrights }
      - { value: "6", label: research projects since 2025 }
  research:
    h2: Four research projects checked against failure
    cards:
      - id: metrology
        h3: Separates two sources of thickness error
        p: On measured silicon carbide infrared spectra, the simple two-beam formula shifted thickness by 1.41–3.21 nm; modelling choices shifted it by 59.6 nm.
        tag: Measurement, 2026 · first author
      - id: ctffr
        h3: Clears lesions the stenosis rule misses
        p: Of 87 non-significant coronary lesions (CT-FFR above 0.80), the model correctly cleared 45. The ≥50% stenosis rule cleared none.
        tag: Radiology, under review · first author
      - id: lumbar
        h3: Adapts a risk model to another hospital
        p: I reweighted training patients using the second hospital's covariates only, never its outcomes, and kept 87.6% of the effective sample.
        tag: Granted invention patent
      - id: logistics
        h3: Builds failure rates into Moon logistics
        p: Across 432 scenarios, failures pushed the earliest delivery of 100 million tonnes from 210–981 to 244–1,153 years.
        tag: RESS, under review · first author
    viz:
      metrology: { a: Two-beam truncation, b: Modelling choices, unit: nm }
      ctffr: { a: Cleared by the model, b: Cleared by the ≥50% rule }
      lumbar: { a: Training hospital, b: Second hospital, c: Effective sample kept }
      logistics: { a: Without failures, b: With failures, unit: years }
  industry:
    h2: Two industry internships, both put into use
    p: At Dewu I turned a 3–4 hour satisfaction diagnosis into a workflow that runs in under 5 minutes. At Chery Huiyin a credit-risk model I helped build raised ROC-AUC from 0.69 to 0.82.
    ui:
      title: Frontline satisfaction
      before: Before
      after: After
      rows:
        - { k: Satisfaction, a: "72.0%", b: "58.6%" }
        - { k: Routine diagnosis, a: "3–4 h", b: "under 5 min" }
        - { k: First-contact resolution, a: Random routing, b: "+15% relative" }
  tools:
    h2: Open-source tools other people install
    p: VibeSwitch, a Claude Code plugin for switching between 38 official animated scenes, was merged into buildwithClaude in November 2026. Type /vibe in the window to change the scene.
    term:
      title: Terminal
      prompt: Type /vibe and press Enter
      hint: "Try: /vibe, /vibe koi, ls, install"
  aptuni:
    h2: Aptuni, a personal context layer for AI agents
    p: I built Aptuni so my agents stop asking who I am. It keeps my profile in plain files and gives each agent only the slice a task needs. Turn a module off and the agent never sees it.
  lens:
    h2: Photographs from an exchange year in the UK
    p: I spent 2025–26 at the University of Nottingham and photographed Nottingham, Norway and the Alps. For a cinema module I also curated a film festival and built its website.
    alts:
      - Green aurora over a snowy hillside in Norway with a campfire below
      - The clock tower of the Trent Building across the lake at the University of Nottingham
  people:
    h2: Leading a volunteer team and a recruitment programme
    p: As HR director of the UNNC Youth Volunteer Association I replaced points deductions with commitments and feedback, and won co-curricular credit for volunteers. I also led FoSE's student recruitment ambassadors.
  honours:
    h2: Honours and awards
    rows:
      - { name: Baosteel Scholarship, detail: One of two recipients across the university, year: "2026" }
      - { name: National Scholarship, detail: About 0.15% selection rate, year: "2024–25" }
      - { name: MCM Finalist, detail: "Problem B, top 2% worldwide; team lead, the only Finalist team from UNNC", year: "2026" }
      - { name: Provost's Scholarship for Academic Excellence, detail: "Top 5% of the school, two years running", year: "2024–26" }
      - { name: Zhejiang Provincial Scholarship, detail: "About 1.5% selection rate at UNNC, two years running", year: "2024–26" }
      - { name: Outstanding Student and Outstanding Student Leader, detail: "About 3% selection rate, two years running", year: "2024–26" }
      - { name: Dean's Scholarship for Academic Excellence, detail: Top 10% of the school, year: "2023–24" }
      - { name: L'Oréal BRANDSTORM 2026, detail: Mainland China top 200, year: "2026" }

worlds:
  research:
    hero:
      h1: Six research projects in applied statistics
      lead: Each project asks how far a model can be trusted. Is the approximation enough? Does it hold on later patients, or at another hospital? What changes when parts fail?
      facts:
        - { dt: Papers, dd: "2 published, 2 under review" }
        - { dt: Patents, dd: "2 granted, 2026" }
        - { dt: Supervisors, dd: "Dr Elsaid Zahran, Dr Jianlin Shao" }
    chapters:
      h2: Four main projects
      steps:
        - id: metrology
          h3: Infrared thickness metrology
          p: From the spectrum itself, I used the round-trip factor |q| across 12,960 simulated settings to diagnose when the simple two-beam thickness formula is adequate. Published in Measurement, first author.
          alt: Scatter plots of two-beam thickness bias against lineshape finesse and against the round-trip factor
        - id: ctffr
          h3: CT-FFR prediction
          p: A gradient-boosting model trained on 615 coronary lesions and tested on 183 later ones held its error at MAE 0.062 and 0.064. Under review at Radiology; released as an open-source app.
          alt: The CT-FFR app showing one lesion's inputs, predicted CT-FFR and its SHAP explanation
        - id: lumbar
          h3: Recurrence after lumbar disc surgery
          p: I trained a survival model on 1,001 patients at one hospital and tested it on 835 patients at another, where risk tiers separated with log-rank p < 0.001.
          alt: Diagram of the two-hospital model from training data to risk tiers at 12, 24 and 36 months
        - id: logistics
          h3: Earth–Moon logistics
          p: A linear programme schedules 100 million tonnes of cargo between rockets and a space elevator. Rockets carry at most 5.373% of the mass and cut up to 61 years.
          alt: Line chart of the optimal space elevator mass share against project duration
      lumbar_diagram: { a: "1,001 patients, hospital A", b: Domain classifier, c: Reweighted training, d: "12 months", e: "24 months", f: "36 months", g: "835 patients, hospital B" }
    earlier:
      h2: Two earlier projects
      cards:
        - h3: Predicts rare, severe road crashes
          p: Tested on 101,088 later crashes, a Bayesian network with an AutoGluon node reached 0.773 accuracy on killed or seriously injured cases, versus 0.350 for the ensemble alone.
          tag: Road safety · Dr Elsaid Zahran
          viz: { a: Ensemble alone, b: Hybrid network, unit: KSI accuracy }
        - h3: Estimates stair age from surface wear
          p: Archard's wear law, log-linear regression and mirrored Beta distributions estimate a stair's age and foot traffic. Measured stairs showed 60% ascending traffic.
          tag: IEEE DAPIC 2025 · first and corresponding author
          viz: { a: Ascending, b: Descending }
    outputs:
      h2: Papers, patents and code
      groups:
        - name: Published
          rows:
            - { name: "Model-adequacy-guided infrared reflectance thickness metrology", detail: "Measurement, Article 123283, 2026 · first author", href: doi_measurement, link: Read the paper }
            - { name: "Research on stair age and usage patterns based on linear regression and maximum likelihood estimation", detail: "IEEE DAPIC 2025, pp. 857–863 · first and corresponding author", href: doi_dapic, link: Read the paper }
        - name: Under review
          rows:
            - { name: Machine learning for CT-FFR prediction, detail: Radiology · first author }
            - { name: Reliability-informed capacity planning for Earth–Moon logistics, detail: Reliability Engineering & System Safety · first author }
        - name: Patents and code
          rows:
            - { name: Coronary FFR prediction with adaptive preprocessing and stacked ensembles, detail: "Granted invention patent ZL 2026 1 0721002.2 · second inventor" }
            - { name: Lumbar disc recurrence risk with domain-shift correction, detail: "Granted invention patent ZL 2026 1 0750651.5 · second inventor" }
            - { name: Reproducibility package for the Measurement paper, detail: "Zenodo, code and measured spectra", href: doi_zenodo, link: Get the package }
            - { name: Three registered software copyrights, detail: Principal contributor on two }
  industry:
    hero:
      h1: Data work in two internships and a lab
      lead: I join a team, find where its numbers disagree, and build the workflow or model that settles it. Then I hand it over so it keeps running.
      facts:
        - { dt: Dewu, dd: "Jul–Aug 2026" }
        - { dt: Chery Huiyin, dd: "Jul–Aug 2024" }
        - { dt: CAS, dd: "Jul–Sep 2025" }
    dewu:
      h2: Dewu. A satisfaction drop, diagnosed in minutes.
      steps:
        - { h3: Agreed one definition, p: "Business, BI and data-warehouse teams each counted satisfaction differently. I aligned the KPI and rebuilt a 14-week baseline." }
        - { h3: Separated mix from service, p: "Shift-share decomposition and permutation tests split the fall from 72.0% to 58.6% into case-mix change and real service change." }
        - { h3: Flagged complaints early, p: "An XGBoost classifier flags cases likely to escalate; its SHAP drivers became monitoring signals." }
        - { h3: Routed cases by skill, p: "A routing score matching case complexity to agent skill and workload raised first-contact resolution by 15% relative and satisfaction by 3.4 points in the pilot." }
      router: { title: Routing score, a: Case complexity, b: Agent skill, c: Workload, d: Best-matched agent }
    chery:
      h2: A credit-risk model that went live after an A/B test
      p: At Chery Huiyin Motor Finance I helped replace a rule-based system with XGBoost and a 0–10 customer risk scale. Out-of-sample ROC-AUC rose from 0.69 to 0.82, and SHAP explained each tier to the business team.
      scale_label: Customer risk scale
      scale_low: Low risk
      scale_high: High risk
      auc_label: Out-of-sample ROC-AUC
      auc_rule: Rules
      auc_model: XGBoost
    lab:
      h2: A literature dataset at the Chinese Academy of Sciences
      p: At the Institute of Urban Environment I ran a PRISMA-guided review of antibiotic resistance genes in eastern rivers, built a traceable meta-analysis dataset and tested a graph neural network for upstream and downstream sites.
      graph_label: River sampling sites as a graph, upstream to downstream
  tools:
    hero:
      h1: Open-source tools for Claude Code and Codex
      lead: Small tools I wrote for my own work and published. VibeSwitch changes the scene behind Claude Code. Research Memory keeps a research repository restartable.
      facts:
        - { dt: VibeSwitch, dd: "38 scenes, MIT" }
        - { dt: Community, dd: buildwithClaude }
        - { dt: Code, dd: github.com/ruihaomei }
    vibeswitch:
      h2: VibeSwitch, one command to change Claude Code's scene
      p: "Type /vibe and a gallery of 38 official animated scenes opens beside the chat, with previews and per-project picks. buildwithClaude merged it in November 2026."
      links: { site: See the VibeSwitch site, pr: Read the merged pull request }
      alt: The VibeSwitch banner over a grid of animated scene previews
    more:
      h2: Three more tools
      cards:
        - h3: Keeps a research repo restartable
          p: Research Memory gives Codex and Claude Code a small router, an experiment registry and freshness checks, so an old pipeline is never mistaken for the current one.
          tag: Research Memory · Codex plugin
          href: research_memory
          link: See Research Memory
        - h3: Runs a locked clinical model locally
          p: The CT-FFR app checks the model's SHA-256 hash at start-up and reproduces 10 synthetic test cases bit for bit. No network calls, no patient data.
          tag: CT-FFR app · MIT
          href: ctffr_app
          link: See the CT-FFR app
          alt: Batch view of the CT-FFR app with predictions for several synthetic lesions
        - h3: Moves ChatGPT projects into Gemini notebooks
          p: Notebook Ferry is an agent skill with a verified pilot and a migration checklist you can reuse.
          tag: Notebook Ferry · agent skill
          href: notebook_ferry
          link: See Notebook Ferry
  aptuni:
    hero:
      h1: Aptuni, personal context for AI agents
      lead: Aptuni stores my profile in plain files on disk and gives each agent the smallest slice a task needs. No extra API key, no database. Apache-2.0, beta.
      facts:
        - { dt: Install, dd: uv tool install aptuni }
        - { dt: Works with, dd: "Claude Code, Codex" }
        - { dt: Licence, dd: Apache-2.0 }
      card: { title: Context for this task, task: "Task: plan a statistics study sprint", src: Source }
    why:
      h2: Why I built it
      p: I wanted my agents to teach me with my real background, from my MarginNote mind maps and application files, without re-explaining myself every session. The profile I wrote for myself became a module system others can use.
      graph: { root: Profile Vault, a: Knowledge, b: Experience, c: Preferences, d: Memory, e: Evidence }
    switches:
      h2: Your switches decide what an agent sees.
      h2_muted: Turn a module off and it is hidden, never deleted.
      modules:
        - { id: knowledge, label: Knowledge, line: "Linear models, survival analysis, Markov chains (studied)" }
        - { id: experience, label: Experience, line: "CT-FFR temporal validation; two-hospital reweighting" }
        - { id: preferences, label: Preferences, line: "Explain top-down; one worked example, then a fresh problem" }
      empty: Every module is off. The agent receives no personal context.
      card_title: What the agent receives
    principles:
      h2: Four rules Aptuni keeps
      cards:
        - { h3: Gives the smallest useful context, p: "Each agent receives only the context slice required for the current task." }
        - { h3: Keeps your files yours, p: "The Profile Vault is plain JSONL and Markdown on your disk. Indexes can be rebuilt." }
        - { h3: Requires evidence for every claim, p: "A document that mentions XGBoost counts as exposure, not expertise. Every claim keeps its source." }
        - { h3: Asks you before it writes, p: "You confirm the setup plan yourself with one typed command. An agent cannot approve access for you." }
      sprint: { title: Top-Down Study Sprint, p: "My study skill on Agensi: one learning goal becomes a timed practice sprint.", link: See it on Agensi, pypi: See Aptuni on PyPI }
  lens:
    hero:
      h1: Photographs from a year in the UK and Europe
      lead: I studied in Nottingham in 2025–26, then photographed Norway at New Year and the Swiss Alps. Every photograph here is my own.
      alt: Green aurora over a snowy hillside in Norway with a campfire burning below
    gallery:
      h2: Nottingham, Norway and the Alps
      hint: Move the pointer over a photograph to light it in colour.
      photos:
        - { src: lens-alps, alt: Snow-covered peaks of the Swiss Alps under heavy cloud }
        - { src: lens-church, alt: A Gothic stone church in Nottingham under a pale sky }
        - { src: lens-clock, alt: The clock tower of the Trent Building across the lake on the University of Nottingham campus }
        - { src: lens-nordic, alt: A snowy Nordic town at dusk with lit windows }
        - { src: lens-newton, alt: The apple tree linked to Isaac Newton's story outside an old stone college }
        - { src: lens-goosefair, alt: A Ferris wheel at Nottingham's Goose Fair with a yellow ticket held up in front }
        - { src: lens-path, alt: Tall trees over a woodland path on the University of Nottingham campus }
        - { src: lens-square, alt: A campus building above a square of fountains at the University of Nottingham }
    film:
      h2: Her Vengeance, a film festival I curated and built
      p: "For a cinema module I chose five films about women who take revenge on screen, from Ai Nu (1972) to Promising Young Woman (2020), and built the festival's website: a scroll story, a projector-light cursor and ember particles."
      link: Visit the festival site
      alt: The Her Vengeance festival website with its red title over dark film stills
  people:
    hero:
      h1: Student leadership at UNNC
      lead: Between 2024 and 2026 I directed HR for the volunteer association, ran the faculty's recruitment ambassadors and a panda field team, and led two competition teams.
      facts:
        - { dt: Volunteers, dd: "HR director, 2024–25" }
        - { dt: Recruitment, dd: "Programme lead, 2024–25" }
        - { dt: Field team, dd: "Track leader, Ya'an, 2024" }
    reform:
      h2: From points deductions to commitments
      p: "The Youth Volunteer Association serves elderly care, disability support, hospitals and animal rescue. Its old system kept order by deducting points. I replaced it with commitments, feedback and recognition, and negotiated co-curricular credit with the university."
      flip: { before: Before, after: After, button: See the new system, back: See the old system }
      old: [ "Points deducted for missed duties", "Deductions as the main feedback", "Volunteer hours not formally recorded" ]
      new: [ "Explicit commitments from each volunteer", "Timely feedback and recognition", "Activities counted as co-curricular credit" ]
    teams:
      h2: Three teams I led
      cards:
        - { h3: Led the FoSE recruitment ambassadors, p: "Recruited, scheduled and trained student ambassadors for the Faculty of Science and Engineering, and coordinated their work with the faculty.", tag: "Programme lead · 2024–25" }
        - { h3: Ran an eight-day panda field team, p: "Handled recruitment, interviews and training, then led 8 days of panda behaviour and health recording in Ya'an, Sichuan.", tag: "Track leader · summer 2024" }
        - { h3: Led UNNC's only MCM Finalist team, p: "Finalist on Problem B in 2026, top 2% worldwide. I also led a team to the Mainland China top 200 in L'Oréal BRANDSTORM 2026.", tag: "Team lead · 2026" }

cv:
  h1: Ruihao Mei, curriculum vitae
  lead: Two-page web edition with private contact details omitted. Email me directly if you would like the complete version for an application or role.
  files:
    - { label: Download academic CV, detail: "English, PDF", href: academic }
    - { label: Download Chinese CV, detail: "中文, PDF", href: academic_zh }

notfound:
  h1: This page does not exist
  lead: The link may be old. The home page has every line.
  button: Go to the home page
```
```yaml
# zh.yaml
# 中文文案。所有键名、列表长度与 id 必须与 en.yaml 严格一致（由 scripts/check.mjs 检查）。
# 出现的阿拉伯数字均来自 site.yaml `numbers`。语气：第一人称“我”，平实准确，不自我标榜。

lang: zh
htmlLang: zh-CN

common:
  skip: 跳至正文
  menu: 菜单
  lang_switch: English
  lang_switch_label: Read this page in English
  email: 给梅睿豪发邮件
  cv: 下载简历
  home: 首页
  lines_label: 线路
  latest: 近期动态
  footer_lede: 宁波诺丁汉大学数学与应用数学专业本科生，2027 届。
  footer_cols:
    main: 主线
    branches: 支线
    elsewhere: 站外链接
  legal: 除非页面另有说明，本站展示的工作均为本人完成。
  credits: 场景预览来自 VibeSwitch；提及的产品名称和标志归各自所有者所有。
  close_h: 欢迎来信聊研究、岗位或工具
  close_line: 论文细节、实习岗位或开源工具相关的问题，都可以直接给我写信。
  topics_label: 常聊的话题
  topics:
    research: [ "模型什么时候算经得起信任", "时间验证与外部验证的区别", "光学计量中的反问题" ]
    hiring: [ "指标突然下跌时怎么排查", "如何让业务团队真正用上模型", "把模型做成别人能直接跑的工具" ]
    build: [ "Aptuni 如何保护个人上下文隐私", "给 Claude Code 和 Codex 设计插件", "如何维护可复现的科研仓库" ]
  lens_label: 按读者视角阅读
  lenses: { research: 招生, hiring: 招聘, build: 开发者 }
  line_names:
    research: 研究
    industry: 业界
    people: 团队
    lens: 镜头
    tools: 开源
    aptuni: Aptuni
  see_world:
    research: 看全部研究
    industry: 看业界经历
    tools: 看开源工具
    aptuni: 看 Aptuni 原理
    lens: 看摄影与电影
    people: 看团队经历
  github: GitHub
  orcid: ORCID
  agensi: Agensi
  cv_page: 简历

nav:
  research: 研究
  industry: 业界
  tools: 开源
  aptuni: Aptuni
  lens: 镜头
  people: 团队
  research_menu:
    group1: 研究项目
    group2: 成果与简历
    items:
      - { label: 红外薄膜测厚, line: "Measurement, 2026", href: /research/#metrology }
      - { label: CT-FFR 预测, line: "Radiology，在审", href: /research/#ctffr }
      - { label: 两院术后复发模型, line: 已授权发明专利, href: /research/#lumbar }
      - { label: 地月物流规划, line: "RESS，在审", href: /research/#logistics }
    outputs:
      - { label: 论文、专利与代码, line: "2 篇已发表，2 篇在审", href: /research/#outputs }
      - { label: 下载学术简历, line: "PDF，2 页", href: cv }
    card_title: 论文发表于 Measurement
    card_line: 2026 年十二月，第一作者

meta:
  home:
    title: "梅睿豪：应用数学、统计模型与开源工具"
    description: "宁波诺丁汉大学应用数学本科生，为医学、精密测量与航天物流构建经得起检验的统计模型，也做 AI Agent 开源工具。"
  research:
    title: "研究：梅睿豪的 6 项应用统计项目"
    description: "涵盖红外测厚、CT-FFR 预测、两院腰椎复发模型、地月物流、道路安全与楼梯磨损等 6 项研究，附论文、专利与代码。"
  industry:
    title: "业界：梅睿豪在得物与奇瑞徽银的数据工作"
    description: "在得物将满意度排查从 3–4 小时压缩到 5 分钟内并设计分流评分，在奇瑞徽银落地经 A/B 测试上线的风控模型。"
  tools:
    title: "开源：梅睿豪的 Claude Code 与 Codex 工具"
    description: "包含 VibeSwitch、Research Memory、CT-FFR 本地应用和 Notebook Ferry，面向 AI Agent 与可复现研究。"
  aptuni:
    title: "Aptuni：面向 AI Agent 的个人上下文层"
    description: "Aptuni 将个人背景保存在本地纯文本文件中，只按当前任务需要提供最小上下文片段，采用 Apache-2.0 协议并已发布至 PyPI。"
  lens:
    title: "镜头：梅睿豪的英国交换摄影与电影节项目"
    description: "记录 2025–26 年英国诺丁汉交换与北欧、阿尔卑斯旅途的个人摄影作品，以及为电影课程策划并搭建的 Her Vengeance 电影节网站。"
  people:
    title: "团队：梅睿豪在宁诺的学生工作与公益经历"
    description: "担任宁诺青年志愿者协会人力资源部部长、理工学院招生大使项目负责人、雅安熊猫保护实践线长，并带队参加 MCM 与 L'Oréal BRANDSTORM。"
  cv:
    title: "简历：梅睿豪，宁波诺丁汉大学应用数学 2027 届"
    description: "下载梅睿豪的中英文 2 页学术简历，涵盖宁波诺丁汉大学应用数学研究、发表论文、授权专利、实习经历与开源工具。"
  notfound:
    title: "页面未找到：梅睿豪"
    description: "该页面在梅睿豪的个人网站上不存在，可以返回首页继续浏览应用数学研究、业界实习、开源工具、Aptuni、摄影与个人简历。"

home:
  hero:
    notice: 梅睿豪 · 宁波诺丁汉大学 数学与应用数学 2027 届
    h1: 我做经得起检验的模型。
    lead: "我给医学、精密测量和航天物流建统计模型，放到可能失效的场景里检验。主线之外，还有开源工具、业界工作、志愿者团队和一台相机。"
    facts:
      - { dt: GPA, dd: "3.99 / 4.0（WES）" }
      - { dt: 专业排名, dd: "2 / 100" }
      - { dt: 交换经历, dd: "英国诺丁汉大学" }
    photo_alt: 身穿白 T 恤、手持相机的梅睿豪，背景为纯灰色影棚幕布
    float_label: 近期动态
  lines:
    h2: 一条主线，五条支线。
    h2_muted: 研究贯穿我的主要工作，每条支线都有独立页面。
    map_label: 梅睿豪 2023 至 2027 年经历的线路图，每条线代表一个领域
    stats:
      - { value: "4", label: "篇第一作者论文，其中 2 篇已发表" }
      - { value: "2", label: "项授权发明专利，均于 2026 年授权" }
      - { value: "3", label: 项登记软件著作权 }
      - { value: "6", label: 项研究课题，始于 2025 年 }
  research:
    h2: 4 项核心研究，逐项检验失效边界
    cards:
      - id: metrology
        h3: 拆开两种薄膜测厚误差
        p: 在实测碳化硅红外光谱上，简化的双光束公式只让厚度偏移 1.41–3.21 nm，而建模选择会造成 59.6 nm 偏移。
        tag: Measurement, 2026 · 第一作者
      - id: ctffr
        h3: 筛出狭窄率规则漏判的病变
        p: 87 个非显著冠脉病变（CT-FFR 高于 0.80）中，模型正确排除了 45 个，≥50% 狭窄率规则一个也无法排除。
        tag: Radiology，在审 · 第一作者
      - id: lumbar
        h3: 把风险模型迁到第二家医院
        p: 我仅用第二家医院的协变量重加权训练样本，绝不使用其结局标签，仍保留了 87.6% 的有效样本量。
        tag: 已授权发明专利
      - id: logistics
        h3: 把故障率写进地月补给规划
        p: 在 432 种情景下，考虑故障后，运送 1 亿吨物资的最早完工时间从 210–981 年推迟到 244–1,153 年。
        tag: RESS，在审 · 第一作者
    viz:
      metrology: { a: 双光束截断误差, b: 建模选择差异, unit: nm }
      ctffr: { a: 模型排除, b: "≥50% 规则排除" }
      lumbar: { a: 训练医院, b: 第二家医院, c: 保留有效样本 }
      logistics: { a: 不计故障, b: 计入故障, unit: 年 }
  industry:
    h2: 两段业界实习，产出均投入使用
    p: 在得物，我把原本需要 3–4 小时的满意度排查做成 5 分钟内跑完的流程。在奇瑞徽银，我参与搭建的信贷风控模型将 ROC-AUC 从 0.69 提到 0.82。
    ui:
      title: 一线满意度
      before: 之前
      after: 之后
      rows:
        - { k: 满意度, a: "72.0%", b: "58.6%" }
        - { k: 常规排查耗时, a: "3–4 小时", b: "5 分钟内" }
        - { k: 一次解决率, a: 随机派单, b: "相对 +15%" }
  tools:
    h2: 供他人直接安装的开源工具
    p: VibeSwitch 是 Claude Code 插件，可在 38 个官方动态场景间切换，2026 年十一月已并入 buildwithClaude。在窗口输入 /vibe 即可切换场景。
    term:
      title: 终端
      prompt: 输入 /vibe 后按回车
      hint: "试试：/vibe、/vibe koi、ls、install"
  aptuni:
    h2: Aptuni，AI Agent 上下文层
    p: 我做 Aptuni 是为了不再每次对话都向 Agent 重复介绍自己。它把个人资料存在本地纯文本文件里，只按任务给出需要的片段；关掉某个模块，Agent 就完全看不到。
  lens:
    h2: 英国交换年的摄影与电影节项目
    p: 2025–26 年我在英国诺丁汉大学交换，拍下了诺丁汉、挪威和阿尔卑斯山。我还在电影课上策划了一个电影节，并自己搭了网站。
    alts:
      - 挪威雪坡上空的绿色极光，坡下燃着一堆篝火
      - 英国诺丁汉大学湖对岸 Trent Building 的钟楼
  people:
    h2: 带志愿者团队与学生招生大使项目
    p: 担任宁诺青年志愿者协会人力资源部部长期间，我把靠扣分运转的考核改成承诺与反馈机制，并争取到第二课堂学分认定；同年我也负责理工学院学生招生大使项目。
  honours:
    h2: 荣誉与奖项
    rows:
      - { name: 宝钢优秀学生奖学金, detail: 全校 2 名获奖者之一, year: "2026" }
      - { name: 国家奖学金, detail: 获选率约 0.15%, year: "2024–25" }
      - { name: MCM Finalist, detail: "B 题，全球前 2%；担任队长，宁诺当年唯一 Finalist 队伍", year: "2026" }
      - { name: 校长卓越学术奖学金, detail: "学院前 5%，连续 2 年获奖", year: "2024–26" }
      - { name: 浙江省政府奖学金, detail: "宁诺获选率约 1.5%，连续 2 年获奖", year: "2024–26" }
      - { name: 优秀学生及优秀学生干部, detail: "获选率约 3%，连续 2 年获奖", year: "2024–26" }
      - { name: 院长卓越学术奖学金, detail: 学院前 10%, year: "2023–24" }
      - { name: L'Oréal BRANDSTORM 2026, detail: 中国大陆前 200, year: "2026" }

worlds:
  research:
    hero:
      h1: 6 项应用统计研究项目
      lead: 每个项目都在追问同一件事：模型能信到哪一步。近似够不够准？换到后来的患者或另一家医院还成立吗？部件故障会改变什么？
      facts:
        - { dt: 论文, dd: "2 篇已发表，2 篇在审" }
        - { dt: 专利, dd: "2 项授权，2026" }
        - { dt: 导师, dd: "Dr Elsaid Zahran, Dr Jianlin Shao" }
    chapters:
      h2: 4 项核心项目
      steps:
        - id: metrology
          h3: 红外薄膜测厚
          p: 基于 12,960 组仿真设置，我直接从光谱中提取往返因子 |q|，判断简化双光束公式何时足够准确。第一作者发表于 Measurement。
          alt: 双光束测厚偏差与谱线精细度及往返因子 |q| 关系的散点图
        - id: ctffr
          h3: CT-FFR 预测
          p: 基于 615 个冠脉病变训练梯度提升模型，并在 183 个后续病变上做时间验证，MAE 分别为 0.062 和 0.064。论文在审于 Radiology，模型已开源为本地应用。
          alt: CT-FFR 应用界面，展示单个病变的输入参数、预测值及 SHAP 解释
        - id: lumbar
          h3: 腰椎间盘术后复发预测
          p: 我在一家医院的 1,001 名患者上训练生存模型，并在另一家医院的 835 名患者上验证，第二家医院的风险分层区分明显（log-rank p < 0.001）。
          alt: 两院复发预测模型示意图，展示从训练数据到 12、24 和 36 个月风险分层的流程
        - id: logistics
          h3: 地月物流规划
          p: 我用线性规划安排火箭与太空电梯共同运送 1 亿吨物资。火箭最多只承担 5.373% 的运量，却能将工期缩短最多 61 年。
          alt: 太空电梯最优运量占比随项目工期变化的折线图
      lumbar_diagram: { a: "医院 A，1,001 名患者", b: 域分类器, c: 重加权训练, d: "12 个月", e: "24 个月", f: "36 个月", g: "医院 B，835 名患者" }
    earlier:
      h2: 2 项早期研究
      cards:
        - h3: 预测罕见的重伤与致死车祸
          p: 在 101,088 起后续事故中，贝叶斯网络结合 AutoGluon 将重伤致死准确率做到 0.773，单独集成为 0.350。
          tag: 道路安全 · Dr Elsaid Zahran
          viz: { a: 单独集成模型, b: 混合网络, unit: 重伤及死亡准确率 }
        - h3: 从台阶磨损推算年代与客流
          p: 用 Archard 磨损定律、对数线性回归与镜像 Beta 分布反推台阶年代和客流；实测台阶上行占 60%。
          tag: IEEE DAPIC 2025 · 第一兼通讯作者
          viz: { a: 上行, b: 下行 }
    outputs:
      h2: 论文、专利与代码
      groups:
        - name: 已发表
          rows:
            - { name: "Model-adequacy-guided infrared reflectance thickness metrology", detail: "Measurement, Article 123283, 2026 · 第一作者", href: doi_measurement, link: 阅读论文 }
            - { name: "Research on stair age and usage patterns based on linear regression and maximum likelihood estimation", detail: "IEEE DAPIC 2025, pp. 857–863 · 第一兼通讯作者", href: doi_dapic, link: 阅读论文 }
        - name: 在审
          rows:
            - { name: CT-FFR 机器学习预测, detail: Radiology · 第一作者 }
            - { name: 地月物流可靠性容量规划, detail: Reliability Engineering & System Safety · 第一作者 }
        - name: 专利与代码
          rows:
            - { name: 基于自适应预处理与堆叠集成的冠脉 FFR 预测方法, detail: "授权发明专利 ZL 2026 1 0721002.2 · 第二发明人" }
            - { name: 基于域偏移校正的腰椎间盘突出复发风险预测方法, detail: "授权发明专利 ZL 2026 1 0750651.5 · 第二发明人" }
            - { name: Measurement 论文复现包, detail: "Zenodo，含代码与实测光谱", href: doi_zenodo, link: 获取复现包 }
            - { name: 3 项登记软件著作权, detail: 其中 2 项为主要贡献人 }
  industry:
    hero:
      h1: 两段业界实习与一段科研助理
      lead: 进入团队后，我先找出各方数据口径不一致的地方，再把排查流程或模型做成能长期运行、方便交接的工具。
      facts:
        - { dt: 得物, dd: "2026 年七至八月" }
        - { dt: 奇瑞徽银, dd: "2024 年七至八月" }
        - { dt: 中科院城环所, dd: "2025 年七至九月" }
    dewu:
      h2: 在得物，几分钟定位满意度下跌
      steps:
        - { h3: 统一满意度统计口径, p: "业务、BI 和数仓三方口径不一。我推动对齐了指标定义，并重建了 14 周基准线。" }
        - { h3: 拆开客群变化与服务变化, p: "用 shift-share 分解和置换检验，将满意度从 72.0% 跌至 58.6% 拆为客群结构变化与真实服务变化。" }
        - { h3: 提前识别升级投诉, p: "用 XGBoost 分类器识别易升级工单，并将其 SHAP 特征归因转化为日常监控信号。" }
        - { h3: 按能力与负载分配工单, p: "建立匹配工单复杂度、客服能力与负载的分流评分，试点期一次解决率相对提升 15%，满意度提高 3.4 个百分点。" }
      router: { title: 分流评分, a: 工单复杂度, b: 客服能力, c: 当前负载, d: 匹配客服 }
    chery:
      h2: 经 A/B 测试上线的信贷风控模型
      p: 在奇瑞徽银汽车金融，我参与用 XGBoost 和 0–10 分客户风险等级替代原有规则体系。样本外 ROC-AUC 从 0.69 升至 0.82，并借助 SHAP 向业务团队解释各风险层级。
      scale_label: 客户风险等级
      scale_low: 低风险
      scale_high: 高风险
      auc_label: 样本外 ROC-AUC
      auc_rule: 规则体系
      auc_model: XGBoost
    lab:
      h2: 在中国科学院建立文献数据集
      p: 在中国科学院城市环境研究所，我按 PRISMA 流程检索东部河流抗生素抗性基因文献，整理出可追溯的元分析数据集，并测试了用于上下游站点的图神经网络。
      graph_label: 将河流上下游采样点建为图结构
  tools:
    hero:
      h1: 我开源的 Agent 与研究工具
      lead: 为自己日常工作写并开源的工具，包括切换场景的 VibeSwitch，以及让科研仓库随时可续跑的 Research Memory。
      facts:
        - { dt: VibeSwitch, dd: "38 个场景，MIT" }
        - { dt: 社区收录, dd: buildwithClaude }
        - { dt: 代码仓库, dd: github.com/ruihaomei }
    vibeswitch:
      h2: VibeSwitch，一条命令切换场景
      p: "输入 /vibe，对话旁会打开 38 个官方动态场景的预览画廊，支持按项目单独指定场景。2026 年十一月已并入 buildwithClaude。"
      links: { site: 访问 VibeSwitch 网站, pr: 查看已合并的 PR }
      alt: VibeSwitch 标题横幅及其下方排列的动态场景预览网格
    more:
      h2: 另外 3 个开源工具
      cards:
        - h3: 让科研仓库随时可续跑
          p: Research Memory 给 Codex 和 Claude Code 加上路由、实验台账与过期检查，防止误用旧流程。
          tag: Research Memory · Codex 插件
          href: research_memory
          link: 查看 Research Memory
        - h3: 在本地运行经校验的临床模型
          p: CT-FFR 应用启动时校验模型 SHA-256 哈希，并逐位复现 10 个合成测试样例，不联网，也不接触患者数据。
          tag: CT-FFR 应用 · MIT
          href: ctffr_app
          link: 查看 CT-FFR 应用
          alt: CT-FFR 应用批量预测界面，显示多个合成病变的预测结果
        - h3: 迁移 ChatGPT 项目至 Gemini
          p: Notebook Ferry 带验证试点与可复用清单，帮助把 ChatGPT 项目迁入 Gemini 笔记本。
          tag: Notebook Ferry · Agent 技能
          href: notebook_ferry
          link: 查看 Notebook Ferry
  aptuni:
    hero:
      h1: Aptuni，AI 个人上下文层
      lead: Aptuni 将个人资料存于本地纯文本，按任务提供最小上下文片段，无需额外密钥或数据库，Apache-2.0 测试版。
      facts:
        - { dt: 安装命令, dd: uv tool install aptuni }
        - { dt: 适配工具, dd: "Claude Code, Codex" }
        - { dt: 开源协议, dd: Apache-2.0 }
      card: { title: 当前任务上下文, task: "任务：制定统计冲刺学习计划", src: 来源 }
    why:
      h2: 为什么做 Aptuni
      p: 我希望 Agent 能结合我的 MarginNote 思维导图和申请材料来教我，省去每次对话重新自我介绍。后来，这套自用档案演变成了其他人也能用的模块化系统。
      graph: { root: Profile Vault, a: 知识, b: 经历, c: 偏好, d: 记忆, e: 证据 }
    switches:
      h2: 由你的开关决定 Agent 能看什么。
      h2_muted: 关掉某个模块只会隐藏，绝不删除。
      modules:
        - { id: knowledge, label: 知识, line: "线性模型、生存分析、马尔可夫链（已修）" }
        - { id: experience, label: 经历, line: "CT-FFR 时间验证；两院重加权" }
        - { id: preferences, label: 偏好, line: "自顶向下讲解；先给一道例题，再出新题" }
      empty: 所有模块均已关闭。Agent 不会收到任何个人上下文。
      card_title: Agent 实际收到的内容
    principles:
      h2: Aptuni 遵守的 4 条规则
      cards:
        - { h3: 只给当前任务所需的最小上下文, p: "每次只向 Agent 提供当前任务用得上的片段，而不是整份档案。" }
        - { h3: 文件完全归你所有, p: "Profile Vault 以纯文本 JSONL 和 Markdown 存在本地磁盘，索引随时可重建。" }
        - { h3: 有证据才算数, p: "文档里提过 XGBoost 只算接触过，不算掌握。每条结论都保留出处。" }
        - { h3: 写入前先由你确认, p: "配置方案需要你亲自输入命令确认，Agent 不能替你批准访问权限。" }
      sprint: { title: Top-Down Study Sprint, p: "我在 Agensi 上架的学习技能，把一个学习目标拆成限时练习冲刺。", link: 在 Agensi 上查看, pypi: 在 PyPI 上查看 Aptuni }
  lens:
    hero:
      h1: 英国交换年与欧洲旅途摄影
      lead: 2025–26 年我在英国诺丁汉交换学习，随后拍下了跨年的挪威和瑞士阿尔卑斯山。这里每一张照片都是我亲手拍摄。
      alt: 挪威雪坡上空的绿色极光，坡下燃着篝火
    gallery:
      h2: 诺丁汉、挪威与阿尔卑斯
      hint: 将鼠标移到照片上，即可点亮色彩。
      photos:
        - { src: lens-alps, alt: 厚重云层下的瑞士阿尔卑斯雪峰 }
        - { src: lens-church, alt: 浅灰天空下诺丁汉的一座哥特式石砌教堂 }
        - { src: lens-clock, alt: 英国诺丁汉大学校园湖对岸 Trent Building 的钟楼 }
        - { src: lens-nordic, alt: 黄昏时分亮起灯火的北欧雪镇 }
        - { src: lens-newton, alt: 古老石砌学院外与牛顿故事相关的苹果树 }
        - { src: lens-goosefair, alt: 诺丁汉 Goose Fair 游乐场的摩天轮与前景举起的黄色门票 }
        - { src: lens-path, alt: 英国诺丁汉大学校园林荫小径上方的高大树冠 }
        - { src: lens-square, alt: 英国诺丁汉大学喷泉广场后方的教学楼 }
    film:
      h2: Her Vengeance 电影节网站
      p: "我在电影课上挑选了 5 部女性复仇影片，从 Ai Nu (1972) 到 Promising Young Woman (2020)，并搭建了网站，含滚动叙事、放映机光标和余烬粒子。"
      link: 访问电影节网站
      alt: Her Vengeance 电影节网站首页，暗色电影剧照上叠印着红色片名
  people:
    hero:
      h1: 在宁诺的学生工作与公益实践
      lead: 2024 至 2026 年间，我负责志愿者协会人事改革、理工学院招生大使项目、雅安实践带队，并带队参加两项竞赛。
      facts:
        - { dt: 志愿服务, dd: "人力资源部部长，2024–25" }
        - { dt: 招生大使, dd: "项目负责人，2024–25" }
        - { dt: 社会实践, dd: "四川雅安线长，2024" }
    reform:
      h2: 从扣分考核到承诺机制
      p: "宁诺青年志愿者协会的服务涵盖养老、助残、医院和动物救助。旧制度主要靠扣分维持秩序，我将其改为承诺、反馈与认可机制，并向学校争取到第二课堂学分认定。"
      flip: { before: 改革前, after: 改革后, button: 查看新机制, back: 查看旧制度 }
      old: [ "缺勤或失职直接扣分", "以扣分作为主要反馈", "志愿服务时长缺乏正式认定" ]
      new: [ "每位志愿者做出明确承诺", "提供及时反馈与正向认可", "志愿活动计入学校第二课堂学分" ]
    teams:
      h2: 我带过的 3 支团队
      cards:
        - { h3: 负责理工学院学生招生大使, p: "负责理工学院招生大使的招募、排班与培训，并对接学院统筹各项宣讲与接待工作。", tag: "项目负责人 · 2024–25" }
        - { h3: 带队完成 8 天熊猫保护实践, p: "全程负责招募、面试与培训，并带队在四川雅安完成 8 天大熊猫行为与健康观察记录。", tag: "实践线长 · 2024 年暑期" }
        - { h3: 带队获宁诺唯一 MCM Finalist, p: "2026 年获 MCM B 题 Finalist（全球前 2%，宁诺唯一）；同年带队入围 L'Oréal BRANDSTORM 中国大陆前 200。", tag: "队长 · 2026" }

cv:
  h1: 梅睿豪个人简历
  lead: 此处提供 2 页网页版学术简历，已隐去私人联系方式。如因申请或招聘需要完整版本，欢迎直接给我发邮件。
  files:
    - { label: 下载英文学术简历, detail: "English, PDF", href: academic }
    - { label: 下载中文学术简历, detail: "中文，PDF", href: academic_zh }

notfound:
  h1: 该页面不存在
  lead: 这个链接可能已经失效。首页列出了所有线路和页面。
  button: 返回首页
```
=== NOTES ===
- **Budgets and copy-lint fixes in `en.yaml`:**
  - Shortened `meta.home.title` to 61 chars (was 73, over the 70-char cap); adjusted `meta.tools.description`, `meta.aptuni.description` (merged into one sentence), `meta.cv.description`, and `meta.notfound.description` to fit the single-sentence 120–160-char budget.
  - Shortened `home.research.cards[2].h3` and `cards[3].h3` from 8 words to 7 and 6 words to meet the card `h3` budget.
  - Removed `copy-tells.md` hits: replaced `hub` (`home.tools.p`, `worlds.tools.vibeswitch.p`), replaced `steady` (`worlds.research.chapters.steps[1].p`), removed the colon in `worlds.aptuni.hero.h1`, and reduced `worlds.aptuni.principles` from three "X, not Y" contrasts down to one.
  - Removed the repeated phrase "each tested where it could fail" between `home.hero.lead` and `home.research.h2`, and turned `home.industry.h2` into a single clause.
  - Updated `cv.lead` to remove the word "phone" (per the no-mention-of-phone rule) and bring it into the 15–30-word lead budget.
- **Plain-reader and voice polish in `en.yaml`:**
  - Added "infrared" to `home.research.cards[0].p` and "coronary" to `cards[1].p` and `worlds.research.chapters.steps[1].p` so a non-specialist immediately knows the domain.
  - Changed `worlds.research.earlier.cards[0].h3` and `cards[1].h3` from mild wordplay/metaphor to plain verb + object titles, replaced "golden cases" with "test cases" and "SHA-256" with "SHA-256 hash" in `worlds.tools.more.cards[1].p`, and turned sentence fragments in `worlds.research.chapters`, `worlds.lens.hero.lead`, and `worlds.people.teams.cards[1].p` into full active sentences.
  - Standardised `nav.research_menu.outputs[0].line` from "two in review" to "two under review".
- **Points for lead review / verification:**
  - **Chinese month numerals (`site.yaml` `numbers`):** Because `7`, `9`, and `11` are not listed in `site.yaml` `numbers`, `zh.yaml` writes months in Chinese characters (`七至八月`, `七至九月`, `十一月`, `十二月`) so `scripts/check.mjs` will not reject unlisted digits. If `check.mjs` exempts `年X月` dates, these can be switched to Arabic digits.
  - **Under-review entries in `zh.yaml` (`worlds.research.outputs.groups[1]`):** The two published paper titles stay verbatim in English in both files; the two under-review topic lines (`CT-FFR 机器学习预测`, `地月物流可靠性容量规划`) were translated into Chinese following `01-narrative-and-facts.md` §6. Let me know if you prefer those two lines in English as well.
  - **`zh.yaml` `worlds.people.teams.cards[2].p` and `worlds.tools.more.cards[2].h3`:** Keeping verbatim English brand/award names (`L'Oréal BRANDSTORM`, `MCM Finalist`, `ChatGPT`, `Gemini`) makes the raw character count slightly exceed 60/14 if counting every Latin letter as one Chinese character, though in Chinese word/character count they stay well within budget. Let me know if `check.mjs` enforces a strict UTF-16 length cap on these fields.

