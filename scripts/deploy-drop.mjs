import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const resourceId = '1797007218739552940';
const prepareOnly = process.argv[2] === '--prepare-only';
const { ORAY_DROP_API_KEY: apiKey, ...commandEnv } = process.env;
if (!prepareOnly && !apiKey) throw new Error('Set ORAY_DROP_API_KEY before deploying to Drop.');

const workspace = await mkdtemp(join(tmpdir(), 'ruihaomei-drop-'));
const site = join(workspace, 'site');
const archive = join(workspace, 'ruihaomei.zip');

function run(command, args, cwd, input = '') {
  const result = spawnSync(command, args, { cwd, input, env: commandEnv, encoding: 'utf8' });
  if (result.error) throw result.error;
  const output = result.stdout.trim();
  if (result.status !== 0) {
    let diagnostic = [output, result.stderr.trim()].filter(Boolean).join('\n');
    if (apiKey) diagnostic = diagnostic.replaceAll(apiKey, '[redacted]');
    throw new Error(diagnostic || command + ' exited with status ' + result.status);
  }
  return output;
}

function hsk(args, input) {
  const output = run('npx', ['--yes', '--package=@aweray/hsk-cli@0.11.25', '--', 'hsk-cli', ...args, '--format', 'json'], workspace, input);
  const result = JSON.parse(output);
  if (!result.success) throw new Error(result.code + ' ' + (result.error ?? result.message ?? ''));
  return result;
}

try {
  await cp('dist', site, { recursive: true });
  await rm(join(site, '.nojekyll'), { force: true });
  await mkdir(join(site, 'en'));
  await cp(join(site, 'index.html'), join(site, 'en/index.html'));
  await cp(join(site, 'zh/index.html'), join(site, 'index.html'));

  const files = await readdir(site, { recursive: true });
  const pages = new Set(files.filter((file) => file.endsWith('index.html') && !file.startsWith('assets/')));
  for (const page of [...pages, '404.html']) {
    const filename = join(site, page);
    let html = await readFile(filename, 'utf8');
    html = html.replace(/href="(\/(?!\/)[^"#?]*)([?#][^"]*)?"/g, (attribute, path, suffix = '') => {
      if (path === '/') path = '/en/';
      const target = path + 'index.html';
      return pages.has(target.slice(1)) ? 'href="' + target + suffix + '"' : attribute;
    });
    // Drop serves explicit file paths. Label its visits in the shared dashboard.
    html = html.replace('<script data-goatcounter=', '<script>window.goatcounter={path:function(p){return "drop"+p.replace(/\/index\.html$/,"/")}}</script>\n<script data-goatcounter=');
    await writeFile(filename, html);
  }

  const chinese = await readFile(join(site, 'index.html'), 'utf8');
  const english = await readFile(join(site, 'en/index.html'), 'utf8');
  assert.match(chinese, /<html lang="zh-CN"/);
  assert.match(chinese, /href="\/en\/index\.html" hreflang="en"/);
  assert.match(english, /<html lang="en"/);
  assert.match(english, /href="\/zh\/index\.html" hreflang="zh-CN"/);
  run('zip', ['-qr', archive, '.'], site);
  if (prepareOnly) {
    console.log(archive);
  } else {
    hsk(['download']);
    hsk(['doctor']);
    hsk(['context', 'wizard']);
    const result = hsk([
      'file-hosting', 'update', archive, '--resource-id', resourceId, '--entry-file', 'index.html',
      '--yes', '--api-key-stdin', '--context',
      'task_goal=share_file,agent_channel=rich,sensitivity_signals=none,content_sensitivity=non_sensitive',
    ], apiKey + '\n');
    assert.equal(result.resourceId, resourceId);
    assert.equal(result.mode, 'update');
    console.log('Drop updated ' + result.publicUrl);
  }
} finally {
  if (!prepareOnly) await rm(workspace, { recursive: true, force: true });
}
