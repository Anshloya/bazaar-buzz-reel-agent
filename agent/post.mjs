// Post an APPROVED draft as an Instagram Reel (official Instagram API, graph.instagram.com)
// and a YouTube Short (YouTube Data API v3, see youtube.mjs).
//
//   node agent/post.mjs agent/drafts/<folder>        # post one approved draft
//   node agent/post.mjs --all                         # post every approved, not-yet-posted draft
//   add --only instagram  or  --only youtube           # just one platform
//
// Needs in .env (repo root, never committed):
//   IG_ACCESS_TOKEN=...   long-lived Instagram user token with instagram_business_content_publish
//   IG_USER_ID=...        your Instagram professional account ID
//
// Instagram downloads the video from a public URL, so the video is first committed to output/
// and pushed to the public GitHub repo; its raw.githubusercontent.com link is what Instagram fetches.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {shortTitle, uploadShort} from './youtube.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');


const env = Object.fromEntries((fs.existsSync(path.join(ROOT, '.env')) ? fs.readFileSync(path.join(ROOT, '.env'), 'utf8') : '')
  .split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#') && l.includes('='))
  .map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()]));
const TOKEN = process.env.IG_ACCESS_TOKEN || env.IG_ACCESS_TOKEN;
let IG_ID = process.env.IG_USER_ID || env.IG_USER_ID;
// Tokens from Instagram Login start with IGAA and use graph.instagram.com; tokens from the
// newer "Unified login" (Facebook Login for Business, system-user token) start with EAA and
// use graph.facebook.com. Same endpoints and fields on both.
const API = TOKEN?.startsWith('EAA') ? 'https://graph.facebook.com/v23.0' : 'https://graph.instagram.com';

const git = (...a) => execFileSync('git', a, {cwd: ROOT, encoding: 'utf8'}).trim();
const log = (line) => fs.appendFileSync(path.join(ROOT, 'agent', 'log.md'), `${line}\n`);
const today = () => new Date().toLocaleDateString('en-CA');

async function ig(method, url, params = {}) {
  const body = new URLSearchParams({...params, access_token: TOKEN});
  const res = method === 'GET'
    ? await fetch(`${API}${url}?${body}`)
    : await fetch(`${API}${url}`, {method, body});
  const json = await res.json();
  if (!res.ok || json.error) throw new Error(`Instagram ${url}: ${json.error?.message || res.status}`);
  return json;
}

// The public GitHub URL Instagram will download the video from.
function publicVideoUrl(file) {
  const rel = path.relative(ROOT, file);
  git('add', rel);
  if (git('status', '--porcelain', rel)) git('commit', '-m', `Add ${path.basename(file)} for posting`, '--', rel);
  git('push', '-q', 'origin', 'HEAD');
  const remote = git('remote', 'get-url', 'origin').replace(/\.git$/, '').replace('https://github.com/', '');
  return `https://raw.githubusercontent.com/${remote}/${git('rev-parse', 'HEAD')}/${rel}`;
}

// Adds or replaces a "<platform>: <link>" line under the status line in notes.md.
function mark(notesFile, platform, value) {
  let notes = fs.readFileSync(notesFile, 'utf8');
  const line = `${platform}: ${value}`;
  notes = new RegExp(`^${platform}:.*$`, 'm').test(notes)
    ? notes.replace(new RegExp(`^${platform}:.*$`, 'm'), line)
    : notes.replace(/^(status:.*)$/m, `$1\n${line}`);
  fs.writeFileSync(notesFile, notes);
}

async function toInstagram(id, out, caption) {
  console.log(`▶ ${id}: pushing video to the public repo`);
  const videoUrl = publicVideoUrl(out);

  console.log('▶ creating the Reel on Instagram');
  const {id: container} = await ig('POST', `/${IG_ID}/media`, {
    media_type: 'REELS', video_url: videoUrl, caption, share_to_feed: 'true',
  });

  // Instagram processes the video before it can be published (usually 30s to a few minutes).
  for (let i = 0; ; i++) {
    const {status_code: s, status} = await ig('GET', `/${container}`, {fields: 'status_code,status'});
    if (s === 'FINISHED') break;
    if (s === 'ERROR' || s === 'EXPIRED') throw new Error(`Instagram could not process the video: ${status}`);
    if (i > 60) throw new Error('Instagram is still processing after 10 minutes; try again later');
    process.stdout.write('.');
    await new Promise((r) => setTimeout(r, 10000));
  }

  console.log('\n▶ publishing on Instagram');
  const {id: media} = await ig('POST', `/${IG_ID}/media_publish`, {creation_id: container});
  const {permalink} = await ig('GET', `/${media}`, {fields: 'permalink'});
  return permalink;
}

async function toYouTube(id, out, caption) {
  console.log(`▶ ${id}: uploading the Short to YouTube`);
  const tags = (caption.match(/#\w+/g) || []).map((t) => t.slice(1));
  const {url, privacy} = await uploadShort({file: out, title: shortTitle(caption), description: caption, tags});
  if (privacy !== 'public') console.log(`⚠️ YouTube set it to "${privacy}" (unaudited API projects upload as private)`);
  return privacy === 'public' ? url : `${url} (${privacy})`;
}

// Posts an approved draft everywhere it isn't posted yet. Each platform is tracked on its own
// line in notes.md, so a failure on one is retried next time without double-posting the other.
async function post(draft, only) {
  const notesFile = path.join(draft, 'notes.md');
  const notes = fs.readFileSync(notesFile, 'utf8');
  if (/^status:\s*posted/m.test(notes)) return console.log(`skip (already posted): ${draft}`);
  if (!/^status:\s*approved/m.test(notes)) return console.log(`skip (not approved): ${draft}`);

  const id = path.basename(draft).replace(/^\d{4}-\d{2}-\d{2}-/, '');
  const out = path.join(ROOT, 'output', `${id}.mp4`);
  if (!fs.existsSync(out)) fs.copyFileSync(path.join(draft, 'video.mp4'), out);
  const caption = fs.readFileSync(path.join(draft, 'caption.txt'), 'utf8').trim();

  const platforms = {instagram: toInstagram, youtube: toYouTube};
  let failed = false;
  for (const [name, fn] of Object.entries(platforms)) {
    if (only && only !== name) continue;
    if (new RegExp(`^${name}:\\s*http`, 'm').test(fs.readFileSync(notesFile, 'utf8'))) { console.log(`${name}: already posted`); continue; }
    try {
      const link = await fn(id, out, caption);
      mark(notesFile, name, link);
      log(`- ${today()} · ${path.relative(ROOT, draft)} · ${name} posted · ${link}`);
      console.log(`✅ ${name}: ${link}`);
    } catch (e) {
      failed = true;
      mark(notesFile, name, `failed ${today()}: ${e.message.slice(0, 200)}`);
      log(`- ${today()} · ${path.relative(ROOT, draft)} · ${name} FAILED · ${e.message.slice(0, 200)}`);
      console.error(`❌ ${name}: ${e.message}`);
    }
  }
  const now = fs.readFileSync(notesFile, 'utf8');
  if (/^instagram:\s*http/m.test(now) && /^youtube:\s*http/m.test(now)) {
    fs.writeFileSync(notesFile, now.replace(/^status:.*$/m, `status: posted ${today()}`));
  }
  return !failed;
}

async function main() {
  const args = process.argv.slice(2);
  const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;
  const arg = args.find((a) => !a.startsWith('--') && a !== only);
  if (!arg && !args.includes('--all')) throw new Error('usage: node agent/post.mjs <draft folder> | --all  [--only instagram|youtube]');
  if (only !== 'youtube') {
    if (!TOKEN) throw new Error('Add IG_ACCESS_TOKEN to .env (see README: Auto-posting).');
    if (!IG_ID) IG_ID = (await ig('GET', '/me', {fields: 'user_id'})).user_id;
  }
  const drafts = args.includes('--all')
    ? fs.readdirSync(path.join(ROOT, 'agent', 'drafts')).map((d) => path.join(ROOT, 'agent', 'drafts', d)).sort()
    : [path.resolve(arg)];
  let ok = true;
  for (const d of drafts) ok = (await post(d, only)) !== false && ok;
  if (!ok) process.exit(1);
}

main().catch((e) => { console.error(`❌ ${e.message}`); process.exit(1); });
