// Site interactions, bundled by esbuild into /js/site.js. Each module starts only when its
// element is on the page. Everything works without script (content is in the HTML); under
// prefers-reduced-motion nothing animates on its own.
import { initLens } from './lens';
import { initLineMap } from './linemap';
import { initTerminal } from './terminal';
import { initSwitches } from './switches';
import { initFlip } from './flip';
import { initSpotlight } from './spotlight';
import { initInterference } from './interference';
import { initEmail } from './email';

const run = () => {
  initLens();
  initEmail();
  document.querySelectorAll<HTMLElement>('[data-linemap]').forEach(initLineMap);
  document.querySelectorAll<HTMLElement>('[data-terminal]').forEach(initTerminal);
  document.querySelectorAll<HTMLElement>('[data-switches]').forEach(initSwitches);
  document.querySelectorAll<HTMLElement>('[data-flip]').forEach(initFlip);
  document.querySelectorAll<HTMLElement>('[data-spotlight]').forEach(initSpotlight);
  document.querySelectorAll<HTMLElement>('[data-interference]').forEach(initInterference);
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
