// Script JSON -> voiceover per scene -> animated Reel MP4 (Remotion).
//
// Usage: node make.mjs scripts/day01-share-market-kya-hai.json [--voice edge|sarvam|voicebox|elevenlabs|mac]
// Voice, first one configured in .env wins: Microsoft Edge neural (EDGE_VOICE, free, no key), Sarvam Bulbul
// (SARVAM_API_KEY, natural Hindi/Hinglish), Voicebox
// (VOICEBOX_PROFILE, local), ElevenLabs (ELEVENLABS_API_KEY), otherwise the macOS Hindi voice (draft quality).
// Output: out/<name>.mp4 and out/<name>-caption.txt
import {execFileSync, spawnSync} from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const BREW = '/opt/homebrew/bin';
const FPS = 30;
const PAD_FRAMES = 14; // breathing room after each line (a script can set "pad" for faster cuts)

const loadEnv = () => {
  const file = path.join(ROOT, '.env');
  if (!fs.existsSync(file)) return {};
  return Object.fromEntries(fs.readFileSync(file, 'utf8').split('\n')
    .map((l) => l.trim()).filter((l) => l && !l.startsWith('#') && l.includes('='))
    .map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]));
};

// One place for the handle: posts/content.py
const handle = fs.readFileSync(path.join(ROOT, '..', 'posts', 'content.py'), 'utf8').match(/^HANDLE = "(.+)"/m)[1];
const DISCLAIMER = 'Education only. Not investment advice. Bazaar Buzz is not registered with SEBI.';

const duration = (file) => parseFloat(execFileSync(`${BREW}/ffprobe`,
  ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], {encoding: 'utf8'}));

async function elevenlabs(env, text, prev, next, dest) {
  const voice = env.ELEVENLABS_VOICE_ID;
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: {'xi-api-key': env.ELEVENLABS_API_KEY, 'Content-Type': 'application/json'},
    body: JSON.stringify({
      text, model_id: env.ELEVENLABS_MODEL || 'eleven_multilingual_v2',
      previous_text: prev, next_text: next, // keeps the tone continuous across scenes
      voice_settings: {stability: 0.45, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true},
    }),
  });
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`);
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
}

// Microsoft Edge neural voices through the free edge-tts tool (installed in .venv). hi-IN-MadhurNeural is male.
function edge(env, text, dest) {
  const mp3 = dest.replace(/\.wav$/, '.mp3');
  // The free service sometimes closes the connection on a line and then reads it fine a moment later: retry.
  for (let attempt = 1; ; attempt++) {
    try {
      execFileSync(path.join(ROOT, '.venv', 'bin', 'edge-tts'), ['--voice', env.EDGE_VOICE, `--rate=${env.EDGE_RATE || '+12%'}`,
        '--text', text, '--write-media', mp3], {stdio: ['ignore', 'ignore', 'pipe']});
      break;
    } catch (e) {
      if (attempt >= 6) throw e;
      console.log(`edge-tts failed (attempt ${attempt}), retrying`);
      execFileSync('sleep', [String(2 * attempt)]);
    }
  }
  // Edge pads each line with silence; trim both ends so cuts stay snappy.
  const trim = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse';
  execFileSync(`${BREW}/ffmpeg`, ['-v', 'error', '-y', '-i', mp3, '-af', `${trim},loudnorm=I=-16:TP=-1.5:LRA=8`, '-ar', '44100', dest]);
  fs.rmSync(mp3);
}

// Sarvam AI Bulbul: Indian TTS built for Hindi and Hinglish. Persona speakers look like sunny_hi_reels.
async function sarvam(env, text, dest) {
  const res = await fetch('https://api.sarvam.ai/text-to-speech', {
    method: 'POST',
    headers: {'api-subscription-key': env.SARVAM_API_KEY, 'Content-Type': 'application/json'},
    body: JSON.stringify({
      text, language_code: 'hi-IN', model: env.SARVAM_MODEL || 'bulbul:v4-flash',
      speaker: env.SARVAM_SPEAKER || 'sunny_hi_reels', pace: parseFloat(env.SARVAM_PACE || '1.1'),
      temperature: 0.6, speech_sample_rate: 44100,
    }),
  });
  if (!res.ok) throw new Error(`Sarvam ${res.status}: ${await res.text()}`);
  const raw = dest.replace(/\.wav$/, '.raw.wav');
  fs.writeFileSync(raw, Buffer.from((await res.json()).audios[0], 'base64'));
  execFileSync(`${BREW}/ffmpeg`, ['-v', 'error', '-y', '-i', raw, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=8', '-ar', '44100', dest]);
  fs.rmSync(raw);
}

// Voicebox desktop app (local voice clone). Chatterbox Multilingual is its engine that speaks Hindi.
const VOICEBOX = 'http://127.0.0.1:17493';
async function voiceboxProfile(env) {
  const res = await fetch(`${VOICEBOX}/profiles`).catch(() => null);
  if (!res?.ok) throw new Error('Voicebox is not running. Open Voicebox.app and try again.');
  const want = env.VOICEBOX_PROFILE;
  const p = (await res.json()).find((x) => x.id === want || x.name.toLowerCase() === want.toLowerCase());
  if (!p) throw new Error(`No Voicebox voice profile named "${want}"`);
  return p.id;
}

async function voicebox(env, profileId, text, dest) {
  const res = await fetch(`${VOICEBOX}/generate`, {
    method: 'POST', headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({profile_id: profileId, text, language: env.VOICEBOX_LANGUAGE || 'hi',
      engine: env.VOICEBOX_ENGINE || 'chatterbox', seed: 7}), // fixed seed keeps the delivery consistent
  });
  if (!res.ok) throw new Error(`Voicebox ${res.status}: ${await res.text()}`);
  let gen = await res.json();
  while (!['completed', 'failed', 'cancelled'].includes(gen.status)) {
    await new Promise((r) => setTimeout(r, 1000));
    gen = await (await fetch(`${VOICEBOX}/history/${gen.id}`)).json();
  }
  if (gen.status !== 'completed') throw new Error(`Voicebox ${gen.status}: ${gen.error || ''}`);
  const raw = dest.replace(/\.wav$/, '.raw.wav');
  fs.writeFileSync(raw, Buffer.from(await (await fetch(`${VOICEBOX}/audio/${gen.id}`)).arrayBuffer()));
  // VOICEBOX_TEMPO speeds up slow voices (Kokoro) without changing pitch.
  const tempo = parseFloat(env.VOICEBOX_TEMPO || '1');
  const af = (tempo !== 1 ? `atempo=${tempo},` : '') + VOICE_POLISH;
  execFileSync(`${BREW}/ffmpeg`, ['-v', 'error', '-y', '-i', raw, '-af', af, '-ar', '44100', dest]);
  fs.rmSync(raw);
}

// Clone output can carry hiss/room tone from the reference clips: cut rumble, light spectral denoise,
// tame peaks, then level to Instagram loudness (~-16 LUFS).
const VOICE_POLISH = 'highpass=f=70,afftdn=nr=10:nf=-50:tn=1,acompressor=threshold=-18dB:ratio=2.5:attack=6:release=120,'
  + 'loudnorm=I=-16:TP=-1.5:LRA=8';

function mac(text, dest, voice = 'Rishi') {
  const aiff = dest.replace(/\.wav$/, '.aiff');
  execFileSync('say', ['-v', voice, '-r', '175', '-o', aiff, text]);
  execFileSync(`${BREW}/ffmpeg`, ['-v', 'error', '-y', '-i', aiff, '-ar', '44100', dest]);
  fs.rmSync(aiff);
}

async function main() {
  const [scriptPath, ...rest] = process.argv.slice(2);
  if (!scriptPath) throw new Error('usage: node make.mjs <script.json> [--voice voicebox|elevenlabs|mac]');
  // VOICEBOX_* in the shell overrides .env, e.g. VOICEBOX_PROFILE="AI Male - omega" VOICEBOX_ENGINE=kokoro node make.mjs ...
  const env = {...loadEnv(), ...Object.fromEntries(Object.entries(process.env).filter(([k]) => /^(VOICEBOX|SARVAM|EDGE)_/.test(k)))};
  const forced = rest.includes('--voice') ? rest[rest.indexOf('--voice') + 1] : null;
  const provider = forced || (env.EDGE_VOICE ? 'edge' : env.SARVAM_API_KEY ? 'sarvam' : env.VOICEBOX_PROFILE ? 'voicebox' : env.ELEVENLABS_API_KEY ? 'elevenlabs' : 'mac');
  if (provider === 'sarvam' && !env.SARVAM_API_KEY) throw new Error('Set SARVAM_API_KEY in animated/.env');
  if (provider === 'voicebox' && !env.VOICEBOX_PROFILE) throw new Error('Set VOICEBOX_PROFILE in animated/.env');
  const profileId = provider === 'voicebox' ? await voiceboxProfile(env) : null;
  if (provider === 'elevenlabs' && !(env.ELEVENLABS_API_KEY && env.ELEVENLABS_VOICE_ID)) {
    throw new Error('Set ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID in animated/.env');
  }

  const script = JSON.parse(fs.readFileSync(scriptPath, 'utf8'));
  // A script can pick its own Edge voice and speed (the Story style uses a deep narrator).
  if (script.lang) env.VOICEBOX_LANGUAGE = script.lang; // Hindi scripts read in Hindi on the Voicebox fallback too
  if (script.voiceName && provider === 'edge') env.EDGE_VOICE = script.voiceName;
  if (script.voiceRate && provider === 'edge') env.EDGE_RATE = script.voiceRate;
  const name = path.basename(scriptPath, '.json');
  const audioDir = path.join(ROOT, 'public', name);
  fs.rmSync(audioDir, {recursive: true, force: true});
  fs.mkdirSync(audioDir, {recursive: true});
  fs.mkdirSync(path.join(ROOT, 'out'), {recursive: true});
  console.log(`voice: ${{mac: 'macOS Rishi (draft)', elevenlabs: 'ElevenLabs', voicebox: `Voicebox (${env.VOICEBOX_PROFILE})`, sarvam: `Sarvam (${env.SARVAM_SPEAKER || 'sunny_hi_reels'})`, edge: `Edge (${env.EDGE_VOICE})`}[provider]}`);

  // Story style: one AI image per scene, made locally with Z-Image Turbo (mflux). Images live in
  // public/<name>-img/ and are kept between renders, so only missing ones are generated.
  if (script.style === 'story') {
    const imgDir = path.join(ROOT, 'public', `${name}-img`);
    fs.mkdirSync(imgDir, {recursive: true});
    for (const [i, s] of script.scenes.entries()) {
      const file = path.join(imgDir, `s${i + 1}.png`);
      s.image = `${name}-img/s${i + 1}.png`;
      if (fs.existsSync(file)) continue;
      console.log(`image ${i + 1}/${script.scenes.length}: generating`);
      execFileSync(path.join(process.env.HOME, '.local/bin/mflux-generate-z-image-turbo'), ['--prompt', `${s.imagePrompt}, ${script.look || 'cinematic film still, 35mm film grain, dramatic lighting'}`,
        '--width', '768', '--height', '1344', '--steps', '8', '-q', '8', '--seed', String(script.seed ?? 7 + i), '--output', file], {stdio: 'ignore'});
    }
  }

  const scenes = [];
  for (const [i, s] of script.scenes.entries()) {
    const ext = provider === 'elevenlabs' ? 'mp3' : 'wav';
    const file = path.join(audioDir, `s${i + 1}.${ext}`);
    // Voice lines are kept in public/_voice, so a re-render doesn't need the (flaky) voice service again.
    const key = crypto.createHash('sha1').update([provider, env.EDGE_VOICE, env.EDGE_RATE, s.voice].join('|')).digest('hex').slice(0, 16);
    const cached = path.join(ROOT, 'public', '_voice', `${key}.${ext}`), useCache = script.style === 'build';
    if (useCache && fs.existsSync(cached)) fs.copyFileSync(cached, file);
    else if (provider === 'mac') mac(s.voice, file, script.lang === 'hi' ? 'Lekha' : 'Rishi');
    else if (provider === 'sarvam') await sarvam(env, s.voice, file);
    else if (provider === 'edge') edge(env, s.voice, file);
    else if (provider === 'voicebox') await voicebox(env, profileId, s.voice, file);
    else await elevenlabs(env, s.voice, script.scenes[i - 1]?.voice || '', script.scenes[i + 1]?.voice || '', file);
    if (useCache && !fs.existsSync(cached)) { fs.mkdirSync(path.dirname(cached), {recursive: true}); fs.copyFileSync(file, cached); }
    // "squeeze": shorten every pause inside a line to this many seconds (the 3D style has no dead air).
    if (script.squeeze) {
      const tmp = file.replace(/\.(\w+)$/, '.tmp.$1');
      execFileSync(`${BREW}/ffmpeg`, ['-v', 'error', '-y', '-i', file, '-af', `silenceremove=stop_periods=-1:stop_duration=${script.squeeze}:stop_threshold=-38dB`, tmp]);
      fs.renameSync(tmp, file);
    }
    const voiceFrames = Math.ceil(duration(file) * FPS);
    const frames = voiceFrames + (script.pad ?? PAD_FRAMES);
    scenes.push({...s, audio: `${name}/s${i + 1}.${ext}`, frames, voiceFrames});
    console.log(`scene ${i + 1}/${script.scenes.length}: ${(frames / FPS).toFixed(1)}s`);
  }

  // --voice-only: make the voice and props.json, then stop (to preview stills while building a 3D scene).
  const propsFile = path.join(audioDir, 'props.json');
  fs.writeFileSync(propsFile, JSON.stringify({scenes, series: script.series, handle, disclaimer: script.disclaimer ?? DISCLAIMER, music: script.music ?? false}));
  if (rest.includes('--voice-only')) return console.log(`voice ready: ${(scenes.reduce((a, s) => a + s.frames, 0) / FPS).toFixed(1)}s`);
  const out = path.join(ROOT, 'out', `${name}.mp4`);
  // Remotion's downloaded headless shell crashes on this Mac (missing icudtl.dat), so render with installed Chrome.
  const composition = {neon: 'Neon', pop: 'Pop', story: 'Story', build: 'Build'}[script.style] || 'Reel';
  const r = spawnSync('npx', ['remotion', 'render', 'src/index.jsx', composition, out, `--props=${propsFile}`, '--log=error', '--timeout=120000',
    ...(script.style === 'build' ? ['--gl=angle', '--concurrency=3'] : []), // 3D needs the GPU
    '--browser-executable=/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'],
    {cwd: ROOT, stdio: 'inherit', env: {...process.env, PATH: `${BREW}:${process.env.PATH}`}});
  if (r.status !== 0) throw new Error('render failed');
  // 3D frames are heavy (170 MB for 73 s): squeeze to an upload-friendly size and keep the loud hits from clipping.
  if (script.style === 'build') {
    const tmp = out.replace('.mp4', '.tmp.mp4');
    execFileSync(`${BREW}/ffmpeg`, ['-v', 'error', '-y', '-i', out, '-c:v', 'libx264', '-preset', 'medium', '-crf', '22', '-maxrate', '5500k', '-bufsize', '11M', '-pix_fmt', 'yuv420p',
      '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', tmp]);
    fs.renameSync(tmp, out);
  }

  fs.writeFileSync(path.join(ROOT, 'out', `${name}-caption.txt`),
    `${script.caption}\n\n⚠️ ${script.disclaimer ?? `${DISCLAIMER} Do your own research.`}\n\n${script.hashtags}\n`);
  const secs = scenes.reduce((a, s) => a + s.frames, 0) / FPS;
  console.log(`done: ${out} (${secs.toFixed(0)}s)`);
}

main().catch((e) => { console.error(e.message); process.exit(1); });
