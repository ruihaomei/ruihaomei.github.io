// A small VibeSwitch terminal: /vibe switches the scene behind the window, /vibe <name> picks
// one, ls lists the tools, install prints the real install commands, help lists the commands.
// The scene pictures are VibeSwitch's own gallery previews.
const TXT = {
  en: {
    switched: (s: string) => `✓ scene switched to ${s} for this session`,
    unknown: (c: string) => `command not found: ${c}. Try /vibe, ls, install or help`,
    nomatch: (s: string) => `no scene called "${s}". Try /vibe koi or /vibe aurora`,
    ls: ['vibeswitch       38 scenes for Claude Code · MIT', 'aptuni           personal context for agents · Apache-2.0', 'research-memory  restartable research repos', 'ctffr-app        local CT-FFR inference · MIT', 'notebook-ferry   ChatGPT projects to Gemini notebooks'],
    install: ['claude plugin install theme-examples --marketplace anthropics/claude-plugins-official', 'claude plugin install vibeswitch --marketplace ruihaomei/vibeswitch'],
    help: ['/vibe            next scene', '/vibe <name>     a scene by name (koi, reef, garden, board, lagoon, dawn, aurora)', 'ls               my open-source tools', 'install          install VibeSwitch'],
  },
  zh: {
    switched: (s: string) => `✓ 本次会话的场景已切换为 ${s}`,
    unknown: (c: string) => `没有这个命令：${c}。试试 /vibe、ls、install 或 help`,
    nomatch: (s: string) => `没有叫 "${s}" 的场景。试试 /vibe koi 或 /vibe aurora`,
    ls: ['vibeswitch       Claude Code 的 38 个场景 · MIT', 'aptuni           给 Agent 的个人上下文 · Apache-2.0', 'research-memory  可随时重启的研究仓库', 'ctffr-app        本地运行的 CT-FFR 推理 · MIT', 'notebook-ferry   把 ChatGPT 项目搬到 Gemini 笔记本'],
    install: ['claude plugin install theme-examples --marketplace anthropics/claude-plugins-official', 'claude plugin install vibeswitch --marketplace ruihaomei/vibeswitch'],
    help: ['/vibe            下一个场景', '/vibe <名字>     按名字选场景（koi、reef、garden、board、lagoon、dawn、aurora）', 'ls               我的开源工具', 'install          安装 VibeSwitch'],
  },
};

export function initTerminal(el: HTMLElement) {
  const lang = (el.dataset.lang === 'zh' ? 'zh' : 'en') as 'en' | 'zh';
  const T = TXT[lang];
  const scenes = (el.dataset.scenes || '').split(',');
  const imgs = Array.from(el.querySelectorAll<HTMLImageElement>('.term__scene'));
  const log = el.querySelector<HTMLElement>('[data-log]')!;
  const form = el.querySelector<HTMLFormElement>('[data-term-form]')!;
  const input = form.querySelector<HTMLInputElement>('input')!;
  const name = el.querySelector<HTMLElement>('[data-scene-name]');
  let cur = 0;
  const say = (lines: string[], cls = '') => {
    for (const l of lines) { const p = document.createElement('p'); if (cls) p.className = cls; p.textContent = l; log.append(p); }
    while (log.children.length > 7) log.firstElementChild?.remove();
  };
  const show = (i: number) => {
    cur = (i + scenes.length) % scenes.length;
    imgs.forEach((im, k) => { im.classList.toggle('is-on', k === cur); if (k === cur) im.loading = 'eager'; });
    if (name) name.textContent = scenes[cur];
    say([T.switched(scenes[cur])], 'term__ok');
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const cmd = input.value.trim();
    if (!cmd) return;
    say([`› ${cmd}`], 'term__cmd');
    const [head, ...rest] = cmd.split(/\s+/);
    const arg = rest.join(' ').toLowerCase();
    if (head === '/vibe') {
      if (!arg) show(cur + 1);
      else {
        const k = scenes.findIndex((s) => s.includes(arg) || arg.split(' ').some((w) => w && s.includes(w)));
        if (k >= 0) show(k); else say([T.nomatch(arg)], 'term__err');
      }
    } else if (head === 'ls') say(T.ls);
    else if (head === 'install') say(T.install);
    else if (head === 'help') say(T.help);
    else say([T.unknown(head)], 'term__err');
    input.value = '/vibe';
    input.select();
  });
}
