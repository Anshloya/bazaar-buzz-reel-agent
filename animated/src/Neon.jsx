import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {BODY} from './theme.js';
import {Mascot} from './Mascot.jsx';

// "Neon" style in the Bazaar Buzz brand: glowing outlined boxes on the brand navy, saffron + green accents,
// the megaphone logo up top and Buzzy (the mascot) talking in the corner.
const N = {
  bg: '#0A1A33', ink: '#12284D', white: '#F5F7FA', muted: '#9AA8C0',
  green: '#16C784', red: '#EA3943', yellow: '#FF9F1C', blue: '#3B82F6', saffron: '#FF9F1C',
};
const color = (c) => N[c] || c || N.green;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const W = 900; // content width
const glow = (c, k = 1) => `0 0 ${18 * k}px ${c}, 0 0 ${42 * k}px ${c}55, inset 0 0 ${22 * k}px ${c}33`;

const Background = ({word, f = 0}) => (
  <AbsoluteFill style={{
    background: `radial-gradient(ellipse 75% 45% at 50% 40%, ${N.ink}, transparent 75%), radial-gradient(ellipse 60% 30% at 50% 45%, rgba(255,159,28,.10), transparent 70%), ${N.bg}`,
  }}>
    <AbsoluteFill style={{
      backgroundImage: 'linear-gradient(rgba(245,247,250,.05) 2px, transparent 2px), linear-gradient(90deg, rgba(245,247,250,.05) 2px, transparent 2px)',
      backgroundSize: '72px 72px', backgroundPosition: `0 ${f * 1.5}px`, // slow drift keeps the frame alive
    }} />
    {word && (
      <div style={{position: 'absolute', top: 780, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 800,
        fontSize: 300, color: 'transparent', WebkitTextStroke: '3px rgba(255,159,28,.10)', whiteSpace: 'nowrap'}}>{word}</div>
    )}
  </AbsoluteFill>
);

const Box = ({b, s}) => {
  const c = color(b.color);
  const size = {m: 56, l: 78, xl: 124}[b.size || 'm'];
  return (
    <div style={{border: `5px solid ${c}`, borderRadius: 30, padding: b.size === 'xl' ? '40px 56px' : '26px 40px', background: `${c}14`,
      boxShadow: glow(c, s), maxWidth: W, textAlign: 'center', fontFamily: BODY, fontWeight: 800, fontSize: size, lineHeight: 1.12,
      color: N.white, textTransform: 'uppercase', letterSpacing: '.01em'}}>
      {b.emoji ? `${b.emoji} ` : ''}{b.text}
    </div>
  );
};

const Pill = ({b}) => {
  const c = color(b.color);
  return (
    <div style={{background: c, color: N.bg, fontFamily: BODY, fontWeight: 800, fontSize: 40, padding: '16px 36px', borderRadius: 50,
      textTransform: 'uppercase', boxShadow: `0 0 26px ${c}88`}}>{b.text}</div>
  );
};

// "count": true ticks the number in value up from countFrom (default 0), e.g. +111% or ₹634.
const countUp = (b, f, start) => {
  if (!b.count) return b.value;
  const m = b.value.match(/[\d,]+(\.\d+)?/);
  if (!m) return b.value;
  const target = parseFloat(m[0].replace(/,/g, ''));
  const n = interpolate(f, [start, start + 24], [b.countFrom || 0, target], {...clamp, easing: Easing.out(Easing.cubic)});
  return b.value.replace(m[0], Math.round(n).toLocaleString('en-IN'));
};

const Big = ({b, s, f, start}) => {
  const c = color(b.color);
  return (
    <div style={{textAlign: 'center', fontFamily: BODY, fontWeight: 800}}>
      {b.over && <div style={{fontSize: 84, color: N.white, textTransform: 'uppercase', lineHeight: 1}}>{b.over}</div>}
      <div style={{fontSize: b.fontSize || 170, color: c, lineHeight: 1.05, textShadow: `0 0 ${26 * s}px ${c}, 0 0 ${60 * s}px ${c}88`}}>{countUp(b, f, start)}</div>
      {b.sub && <div style={{fontSize: 52, color: N.white, letterSpacing: '.18em', textTransform: 'uppercase'}}>{b.sub}</div>}
    </div>
  );
};

// Point on a cubic bezier, so the rocket can ride the curve as it draws.
const bez = (t, p0, p1, p2, p3) => (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3 * p3;

const Curve = ({b, p}) => {
  const t = Math.max(0.001, p);
  const x = bez(t, 30, 420, 600, 860), y = bez(t, 320, 320, 250, 40);
  return (
    <div style={{position: 'relative', width: W, height: 360}}>
      <svg width={W} height={360} viewBox={`0 0 ${W} 360`} style={{overflow: 'visible'}}>
        <path d="M30 320 C420 320 600 250 860 40" fill="none" stroke={N.green} strokeWidth={12} strokeLinecap="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} style={{filter: `drop-shadow(0 0 12px ${N.green})`}} />
      </svg>
      <div style={{position: 'absolute', left: x - 34, top: y - 50, fontSize: 64, opacity: p > 0.02 ? 1 : 0}}>🚀</div>
      {b.label && <div style={{position: 'absolute', left: 0, top: 0, fontFamily: BODY, fontWeight: 800, fontSize: 40, color: N.green,
        textTransform: 'uppercase', opacity: p}}>{b.label}</div>}
    </div>
  );
};

const UpDown = ({b, f, start}) => {
  const up = interpolate(f, [start, start + 26], [0, 1], clamp);
  const down = interpolate(f, [start + 30, start + 56], [0, 1], clamp);
  const line = {fill: 'none', strokeWidth: 12, strokeLinecap: 'round', strokeLinejoin: 'round', pathLength: 1, strokeDasharray: 1};
  const tag = (p, c, text) => (
    <div style={{border: `4px solid ${c}`, boxShadow: glow(c, 0.6), borderRadius: 22, padding: '14px 24px', fontFamily: BODY,
      fontWeight: 800, fontSize: 38, color: N.white, opacity: p, transform: `scale(${0.7 + 0.3 * p})`, background: `${c}14`}}>{text}</div>
  );
  return (
    <div style={{width: W}}>
      <svg width={W} height={260} viewBox={`0 0 ${W} 260`}>
        <path d="M20 230 L170 170 L270 195 L440 50" stroke={N.green} strokeDashoffset={1 - up} {...line} style={{filter: `drop-shadow(0 0 10px ${N.green})`}} />
        <path d="M440 50 L580 110 L660 90 L880 235" stroke={N.red} strokeDashoffset={1 - down} {...line} style={{filter: `drop-shadow(0 0 10px ${N.red})`}} />
      </svg>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 20}}>
        {tag(up, N.green, b.upLabel)}{tag(down, N.red, b.downLabel)}
      </div>
    </div>
  );
};

const Grid = ({b, f, fps, start}) => (
  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '26px 36px', width: W}}>
    {b.items.map((it, i) => {
      const s = spring({frame: f - start - i * 6, fps, config: {damping: 14}});
      const c = color(it.color);
      return (
        <div key={i} style={{border: `4px solid ${c}`, borderRadius: 24, padding: '22px 26px', background: `${c}12`,
          boxShadow: glow(c, 0.5 * s), fontFamily: BODY, fontWeight: 800, fontSize: 42, color: N.white,
          opacity: s, transform: `translateY(${(1 - s) * 40}px)`}}>
          {it.emoji} {it.label}
          {it.sub && <div style={{fontSize: 30, fontWeight: 600, color: c, marginTop: 6}}>{it.sub}</div>}
        </div>
      );
    })}
  </div>
);

const Typing = ({b, f, start}) => {
  const n = Math.round(interpolate(f, [start, start + 14], [0, b.text.length], clamp));
  const cursor = Math.floor(f / 8) % 2 === 0;
  const done = f > start + 22;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
      <div style={{background: N.white, borderRadius: 60, padding: '22px 46px', minWidth: 420, display: 'flex', alignItems: 'center', gap: 22,
        boxShadow: `0 0 30px ${N.green}66`, fontFamily: BODY, fontWeight: 800, fontSize: 62, color: N.bg}}>
        <span style={{width: 30, height: 30, borderRadius: 15, background: N.green, display: 'inline-block'}} />
        {b.text.slice(0, n)}<span style={{opacity: cursor ? 1 : 0, color: N.green}}>|</span>
      </div>
      {b.button && (
        <div style={{background: done ? N.green : 'transparent', border: `4px solid ${N.green}`, color: done ? N.bg : N.green,
          fontFamily: BODY, fontWeight: 800, fontSize: 50, padding: '18px 56px', borderRadius: 60, boxShadow: `0 0 26px ${N.green}88`,
          transform: `scale(${done ? 1 : 0.92})`}}>{b.button}</div>
      )}
    </div>
  );
};

const Logo = ({size, ring = N.saffron}) => (
  <Img src={staticFile('brand/logo.png')} style={{width: size, height: size, borderRadius: '50%', border: `${Math.round(size / 30)}px solid ${ring}`,
    boxShadow: `0 0 ${size / 6}px ${ring}66`}} />
);

const Block = ({b, f, fps, start}) => {
  const s = spring({frame: f - start, fps, config: {damping: 12, stiffness: 170}});
  const flicker = f - start < 10 && (f - start) % 3 === 1 ? 0.55 : 1;
  const p = interpolate(f, [start, start + 34], [0, 1], clamp);
  let inner;
  switch (b.type) {
    case 'box': inner = <Box b={b} s={s * flicker} />; break;
    case 'pill': inner = <Pill b={b} />; break;
    case 'big': inner = <Big b={b} s={s * flicker} f={f} start={start} />; break;
    case 'curve': inner = <Curve b={b} p={p} />; break;
    case 'updown': inner = <UpDown b={b} f={f} start={start} />; break;
    case 'grid': inner = <Grid b={b} f={f} fps={fps} start={start} />; break;
    case 'typing': inner = <Typing b={b} f={f} start={start} />; break;
    case 'logo': inner = <Logo size={b.size || 260} />; break;
    default: throw new Error(`unknown block: ${b.type}`);
  }
  const fades = b.type === 'grid' || b.type === 'curve' || b.type === 'updown';
  // "shake": true jolts the block for a beat as it lands (losses, warnings).
  const k = b.shake ? interpolate(f - start, [0, 14], [1, 0], clamp) : 0;
  const jx = k * 18 * Math.sin((f - start) * 2.7), jy = k * 10 * Math.cos((f - start) * 3.3);
  const sfx = b.sfx ?? 'pop';
  return (
    <div style={{opacity: fades ? 1 : Math.min(1, s * 1.3),
      transform: `translate(${jx}px, ${jy}px)${fades ? '' : ` scale(${0.6 + 0.4 * s})`}`}}>
      {sfx !== 'none' && <Sequence from={start} layout="none"><Audio src={staticFile(`sfx/${sfx}.wav`)} volume={0.45} /></Sequence>}
      {inner}
    </div>
  );
};

// Word-by-word captions (Roman Hinglish), timed evenly across the voice line, three words at a time.
const Captions = ({text, f, voiceFrames}) => {
  const words = text.split(/\s+/).filter(Boolean);
  const per = Math.max(1, (voiceFrames || 60) / words.length);
  const active = Math.min(words.length - 1, Math.floor(Math.max(0, f - 2) / per));
  const chunk = Math.floor(active / 3) * 3;
  return (
    <div style={{position: 'absolute', top: 1300, left: 250, right: 50, display: 'flex', justifyContent: 'center', flexWrap: 'wrap',
      gap: '0 34px', fontFamily: BODY, fontWeight: 800, fontSize: 58, textTransform: 'uppercase', lineHeight: 1.15}}>
      {words.slice(chunk, chunk + 3).map((w, i) => {
        const on = chunk + i === active;
        return <span key={chunk + i} style={{color: on ? N.yellow : N.white, transform: `scale(${on ? 1.12 : 1})`, display: 'inline-block',
          textShadow: `0 4px 0 #000, 0 0 18px ${on ? N.yellow + '99' : '#000'}`}}>{w}</span>;
      })}
    </div>
  );
};

// Buzzy's mouth follows the voiceover's loudness.
const useTalk = (src, f) => {
  const {fps} = useVideoConfig();
  const data = useAudioData(src);
  if (!data) return 0;
  const bins = visualizeAudio({fps, frame: f, audioData: data, numberOfSamples: 32}).slice(0, 12);
  return Math.min(1, (bins.reduce((a, b) => a + b, 0) / bins.length) * 9);
};

// Pose follows the scene: excited on gains, shocked on losses, otherwise pointing at the content.
const poseFor = (scene) => scene.mascot || (scene.blocks.some((b) => b.color === 'red') ? 'wow'
  : scene.blocks.some((b) => b.sfx === 'ding') ? 'happy' : scene.blocks.some((b) => b.type === 'typing') ? 'wave' : 'point');

const Buzzy = ({scene, f}) => {
  const {fps} = useVideoConfig();
  const talk = useTalk(staticFile(scene.audio), f);
  const pop = spring({frame: f, fps, config: {damping: 10, stiffness: 200}});
  const bob = Math.sin(f / 6) * 6;
  return (
    <div style={{position: 'absolute', left: 40, top: 1255 + bob, transform: `scale(${0.85 + 0.15 * pop})`, transformOrigin: 'bottom center'}}>
      <Mascot size={180} pose={poseFor(scene)} talk={talk} frame={f} limb="#F5F7FA" />
    </div>
  );
};

const Scene = ({scene, disclaimer, isLast}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Quick punch-in on entry and a short zoom-out exit, instead of slow fades.
  const enter = spring({frame: f, fps, config: {damping: 16, stiffness: 220}});
  const out = interpolate(f, [scene.frames - 4, scene.frames], [1, 0], clamp);
  const zoom = (1.18 - 0.18 * enter) * (1 + 0.05 * (f / scene.frames)) * (1 + 0.1 * (1 - out));
  const flash = interpolate(f, [0, 4], [0.35, 0], clamp);
  // Blocks land fast: one every ~0.4s, all in by 45% of the line.
  const gap = Math.max(6, Math.min(14, Math.floor((scene.frames * 0.45) / Math.max(1, scene.blocks.length))));
  return (
    <AbsoluteFill style={{opacity: out}}>
      <Audio src={staticFile(scene.audio)} />
      <Audio src={staticFile('sfx/whoosh.wav')} volume={0.35} />
      <Background word={scene.bgWord} f={f} />
      <div style={{position: 'absolute', top: 340, bottom: 650, left: 0, right: 0, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 36, transform: `scale(${zoom})`}}>
        {scene.blocks.map((b, i) => <Block key={i} b={b} f={f} fps={fps} start={2 + i * gap} />)}
        {isLast && <div style={{fontFamily: BODY, fontSize: 26, color: N.muted, width: 760, textAlign: 'center', lineHeight: 1.4}}>{disclaimer}</div>}
      </div>
      {scene.caption && <Captions text={scene.caption} f={f} voiceFrames={scene.voiceFrames} />}
      <Buzzy scene={scene} f={f} />
      <AbsoluteFill style={{background: N.white, opacity: flash}} />
    </AbsoluteFill>
  );
};

const Header = ({series, handle}) => (
  <div style={{position: 'absolute', top: 226, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18}}>
    <Logo size={92} />
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8}}>
      <div style={{border: `3px solid ${N.saffron}`, borderRadius: 40, padding: '10px 28px', background: N.ink, fontFamily: BODY,
        fontWeight: 800, fontSize: 30, color: N.white, letterSpacing: '.05em', boxShadow: `0 0 18px ${N.saffron}55`}}>
        {series.split('·')[0]}{series.includes('·') && <span style={{color: N.saffron}}>·{series.split('·').slice(1).join('·')}</span>}
      </div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 26, color: N.muted, paddingLeft: 10}}>Bazaar Buzz · {handle}</div>
    </div>
  </div>
);

const TopProgress = ({total}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, width: `${(f / total) * 100}%`,
    background: `linear-gradient(90deg, ${N.saffron}, ${N.green})`, boxShadow: `0 0 16px ${N.saffron}`}} />;
};

export const Neon = ({scenes, series, handle, disclaimer, music}) => {
  let from = 0;
  const total = scenes.reduce((a, s) => a + s.frames, 0);
  return (
    <AbsoluteFill style={{background: N.bg}}>
      {scenes.map((s, i) => {
        const seq = (
          <Sequence key={i} from={from} durationInFrames={s.frames}>
            <Scene scene={s} disclaimer={disclaimer} isLast={i === scenes.length - 1} />
          </Sequence>
        );
        from += s.frames;
        return seq;
      })}
      {/* music: true = the built-in beat; a file name = a track dropped into public/music/ */}
      {music && <Audio src={staticFile(music === true ? 'sfx/beat.wav' : `music/${music}`)} loop volume={music === true ? 0.13 : 0.1} />}
      <Header series={series} handle={handle} />
      <TopProgress total={total} />
    </AbsoluteFill>
  );
};
