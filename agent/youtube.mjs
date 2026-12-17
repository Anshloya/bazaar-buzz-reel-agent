// YouTube Shorts upload through the official YouTube Data API v3.
//
//   node agent/youtube.mjs auth      # one time: opens Google sign-in, saves YT_REFRESH_TOKEN to .env
//
// Needs in .env (repo root, never committed):
//   YT_CLIENT_ID=...       OAuth client (type "Desktop app") from Google Cloud Console
//   YT_CLIENT_SECRET=...
//   YT_REFRESH_TOKEN=...   written by `node agent/youtube.mjs auth`
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ENV_FILE = path.join(ROOT, '.env');
const PORT = 8765;
const REDIRECT = `http://127.0.0.1:${PORT}`;
const SCOPE = 'https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly';

export function readEnv() {
  return Object.fromEntries((fs.existsSync(ENV_FILE) ? fs.readFileSync(ENV_FILE, 'utf8') : '')
    .split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#') && l.includes('='))
    .map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()]));
}

function setEnv(key, value) {
  let text = fs.existsSync(ENV_FILE) ? fs.readFileSync(ENV_FILE, 'utf8') : '';
  const line = `${key}=${value}`;
  text = new RegExp(`^${key}=.*$`, 'm').test(text) ? text.replace(new RegExp(`^${key}=.*$`, 'm'), line) : `${text.trimEnd()}\n${line}\n`;
  fs.writeFileSync(ENV_FILE, text, {mode: 0o600});
}

async function token(env) {
  if (!env.YT_CLIENT_ID || !env.YT_CLIENT_SECRET || !env.YT_REFRESH_TOKEN) {
    throw new Error('YouTube is not connected: set YT_CLIENT_ID and YT_CLIENT_SECRET in .env, then run `node agent/youtube.mjs auth`.');
  }
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({client_id: env.YT_CLIENT_ID, client_secret: env.YT_CLIENT_SECRET,
      refresh_token: env.YT_REFRESH_TOKEN, grant_type: 'refresh_token'}),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`Google token: ${json.error_description || json.error}`);
  return json.access_token;
}

// Title: the caption's first line (the hook), max 100 chars including " #Shorts".
export function shortTitle(caption) {
  let t = caption.split('\n').find((l) => l.trim())?.trim() || 'Bazaar Buzz';
  if (t.length > 90) t = `${t.slice(0, 87).replace(/\s+\S*$/, '')}…`;
  return `${t} #Shorts`;
}

export async function uploadShort({file, title, description, tags = []}) {
  const access = await token(readEnv());
  const meta = {
    snippet: {title, description: description.slice(0, 4900), tags: tags.slice(0, 15), categoryId: '27',
      defaultLanguage: 'en', defaultAudioLanguage: 'en'},
    status: {privacyStatus: 'public', selfDeclaredMadeForKids: false, containsSyntheticMedia: true},
  };
  const size = fs.statSync(file).size;
  const start = await fetch('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', {
    method: 'POST',
    headers: {Authorization: `Bearer ${access}`, 'Content-Type': 'application/json; charset=UTF-8',
      'X-Upload-Content-Type': 'video/mp4', 'X-Upload-Content-Length': String(size)},
    body: JSON.stringify(meta),
  });
  if (!start.ok) throw new Error(`YouTube upload start ${start.status}: ${await start.text()}`);
  const put = await fetch(start.headers.get('location'), {
    method: 'PUT', headers: {'Content-Type': 'video/mp4', 'Content-Length': String(size)}, body: fs.readFileSync(file),
  });
  const video = await put.json();
  if (!put.ok) throw new Error(`YouTube upload ${put.status}: ${video.error?.message || JSON.stringify(video)}`);
  return {id: video.id, url: `https://youtube.com/shorts/${video.id}`, privacy: video.status?.privacyStatus};
}

// One-time sign-in: a tiny local server catches Google's redirect, so the refresh token goes
// straight into .env and is never shown or typed anywhere.
async function auth() {
  const env = readEnv();
  if (!env.YT_CLIENT_ID || !env.YT_CLIENT_SECRET) throw new Error('Set YT_CLIENT_ID and YT_CLIENT_SECRET in .env first.');
  const url = `https://accounts.google.com/o/oauth2/v2/auth?${new URLSearchParams({
    client_id: env.YT_CLIENT_ID, redirect_uri: REDIRECT, response_type: 'code', scope: SCOPE,
    access_type: 'offline', prompt: 'consent'})}`;
  const code = await new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const q = new URL(req.url, REDIRECT).searchParams;
      res.end(q.get('code') ? 'Bazaar Buzz is connected to YouTube. You can close this tab.' : `Sign-in failed: ${q.get('error')}`);
      server.close();
      q.get('code') ? resolve(q.get('code')) : reject(new Error(q.get('error') || 'no code'));
    }).listen(PORT, '127.0.0.1');
    console.log(`Open this link and sign in with the Google account that owns the channel:\n${url}`);
    try { execFileSync('open', [url]); } catch {}
  });
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({code, client_id: env.YT_CLIENT_ID, client_secret: env.YT_CLIENT_SECRET,
      redirect_uri: REDIRECT, grant_type: 'authorization_code'}),
  });
  const json = await res.json();
  if (!json.refresh_token) throw new Error(`Google did not return a refresh token: ${json.error_description || JSON.stringify(json)}`);
  setEnv('YT_REFRESH_TOKEN', json.refresh_token);
  const ch = await (await fetch('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true',
    {headers: {Authorization: `Bearer ${json.access_token}`}})).json();
  console.log(`✅ YouTube connected: ${ch.items?.[0]?.snippet?.title || '(no channel found on this account)'}`);
}

if (process.argv[1] === new URL(import.meta.url).pathname && process.argv[2] === 'auth') {
  auth().catch((e) => { console.error(`❌ ${e.message}`); process.exit(1); });
}
