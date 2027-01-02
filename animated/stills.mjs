// Preview frames of a 3D script without rendering the video.
// Usage: node stills.mjs <script-name> <out-dir> hook:0.2,loan:0.75,...   (shot name : moment 0..1)
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
const [name, out, list, scale = '0.3'] = process.argv.slice(2);
const inputProps = JSON.parse(fs.readFileSync(`public/${name}/props.json`, 'utf8'));
const chromiumOptions = {gl: 'angle'}, browserExecutable = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.jsx')});
const browser = await openBrowser('chrome', {browserExecutable, chromiumOptions});
const base = {serveUrl, inputProps, puppeteerInstance: browser, chromiumOptions, browserExecutable, timeoutInMilliseconds: 110000, onBrowserLog: (l) => ['error', 'warning'].includes(l.type) && console.log(l.text.slice(0, 400))};
const composition = await selectComposition({...base, id: 'Build'});
fs.mkdirSync(out, {recursive: true});
let n = 0;
for (const item of list.split(',')) {
  const [shot, k] = item.split(':'); let from = 0; for (const s of inputProps.scenes) { if (s.shot === shot) { from += Math.min(s.frames - 1, Math.round(s.frames * +k)); break; } from += s.frames; }
  const t0 = Date.now(); await renderStill({...base, composition, frame: from, output: path.join(out, `${String(++n).padStart(2, '0')}.png`), scale: +scale}); console.log(item, from, `${Date.now() - t0}ms`);
}
setTimeout(() => process.exit(0), 3000); await browser.close({silent: true}); process.exit(0);
