import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {BODY, HEAD} from './theme.js';
import {Mascot} from './Mascot.jsx';

// Bright "pop sticker" style: saffron sunburst, white/colour stickers with thick black outlines and hard shadows.
// Takes the same script blocks as Neon.jsx, so a script switches style by changing "style" only.
const P = {
  bg: '#FFB23F', ink: '#111111', white: '#FFFFFF', yellow: '#FFE14D',
  green: '#2BD98B', red: '#FF4D6D', blue: '#4D7CFF', saffron: '#FF9F1C',
};
// Sticker fill and text colour for each script colour name; "yellow" stays readable as a yellow sticker.
const FILL = {white: [P.white, P.ink], green: [P.green, P.ink], red: [P.red, P.white], yellow: [P.yellow, P.ink],
  blue: [P.blue, P.white], saffron: [P.white, P.ink]};
const fill = (c) => FILL[c] || FILL.white;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const W = 900;
const TILT = [-3, 2.5, -2, 3, -1.5]; // stickers alternate their tilt so a stack looks hand-placed
const sticker = (bg, k = 1) => ({background: bg, border: `${8 * k}px solid ${P.ink}`, borderRadius: 34 * k,
  boxShadow: `${16 * k}px ${16 * k}px 0 ${P.ink}`});

// The brand logo as a round sticker.
const Logo = ({size}) => (
  <Img src={staticFile('brand/logo.png')} style={{width: size, height: size, borderRadius: '50%', border: `${Math.max(5, size / 28)}px solid ${P.ink}`,
    boxShadow: `${size / 14}px ${size / 14}px 0 ${P.ink}`}} />
);

const Background = ({word, f = 0}) => (
  <AbsoluteFill style={{background: P.bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', width: 2400, height: 2400, left: -660, top: -240, borderRadius: '50%',
      background: 'repeating-conic-gradient(rgba(255,255,255,.22) 0 10deg, transparent 10deg 20deg)',
      transform: `rotate(${f * 0.12}deg)`}} />
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(0,0,0,.13) 3px, transparent 3.5px)', backgroundSize: '36px 36px'}} />
    {word && (
      <div style={{position: 'absolute', top: 1560, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 260,
        color: 'rgba(255,255,255,.28)', whiteSpace: 'nowrap', letterSpacing: '.02em'}}>{word}</div>
    )}
  </AbsoluteFill>
);

const Box = ({b, i}) => {
  const [bg, fg] = fill(b.color);
  const size = {m: 64, l: 84, xl: 124}[b.size || 'm'];
  return (
    <div style={{...sticker(bg), padding: b.size === 'xl' ? '40px 56px' : '28px 44px', maxWidth: W, textAlign: 'center',
      fontFamily: BODY, fontWeight: 800, fontSize: size, lineHeight: 1.08, color: fg, textTransform: 'uppercase',
      transform: `rotate(${TILT[i % TILT.length]}deg)`}}>
      {b.emoji ? `${b.emoji} ` : ''}{b.text}
    </div>
  );
};

const Pill = ({b}) => {
  const [bg, fg] = b.color ? fill(b.color) : [P.ink, P.yellow];
  return (
    <div style={{background: bg, color: fg, border: `6px solid ${P.ink}`, boxShadow: `9px 9px 0 ${P.ink}`, fontFamily: BODY,
      fontWeight: 800, fontSize: 42, padding: '16px 38px', borderRadius: 20, textTransform: 'uppercase'}}>{b.text}</div>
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

const Big = ({b, f, start}) => {
  const [bg, fg] = b.color && b.color !== 'green' ? fill(b.color) : [P.white, P.ink];
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
      {b.over && <div style={{...sticker(P.blue, 0.7), color: P.white, fontFamily: BODY, fontWeight: 800, fontSize: 64,
        padding: '10px 40px', textTransform: 'uppercase', transform: 'rotate(-3deg)'}}>{b.over}</div>}
      <div style={{fontFamily: HEAD, fontSize: b.fontSize || 330, lineHeight: 0.95, color: bg === P.white ? P.white : bg,
        WebkitTextStroke: `12px ${P.ink}`, paintOrder: 'stroke fill', textShadow: `18px 18px 0 ${P.ink}`}}>{countUp(b, f, start)}</div>
      {b.sub && <div style={{...sticker(P.white, 0.7), color: fg === P.white ? P.ink : fg, fontFamily: BODY, fontWeight: 800,
        fontSize: 48, padding: '12px 36px', textTransform: 'uppercase'}}>{b.sub}</div>}
    </div>
  );
};

// Point on a cubic bezier, so the rocket can ride the curve as it draws.
const bez = (t, p0, p1, p2, p3) => (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3 * p3;

const Curve = ({b, p}) => {
  const t = Math.max(0.001, p);
  const x = bez(t, 30, 420, 600, 860), y = bez(t, 320, 320, 250, 40);
  const path = 'M30 320 C420 320 600 250 860 40';
  return (
    <div style={{position: 'relative', width: W, height: 360}}>
      <svg width={W} height={360} viewBox={`0 0 ${W} 360`} style={{overflow: 'visible'}}>
        <path d={path} fill="none" stroke={P.ink} strokeWidth={30} strokeLinecap="round" pathLength={1} strokeDasharray={1}
          strokeDashoffset={1 - p} transform="translate(8 8)" />
        <path d={path} fill="none" stroke={P.green} strokeWidth={18} strokeLinecap="round" pathLength={1} strokeDasharray={1}
          strokeDashoffset={1 - p} />
      </svg>
      <div style={{position: 'absolute', left: x - 34, top: y - 50, fontSize: 70, opacity: p > 0.02 ? 1 : 0}}>🚀</div>
      {b.label && <div style={{position: 'absolute', left: 0, top: 0, ...sticker(P.white, 0.6), padding: '10px 26px', fontFamily: BODY,
        fontWeight: 800, fontSize: 40, color: P.ink, textTransform: 'uppercase', opacity: p}}>{b.label}</div>}
    </div>
  );
};

const UpDown = ({b, f, start}) => {
  const up = interpolate(f, [start, start + 26], [0, 1], clamp);
  const down = interpolate(f, [start + 30, start + 56], [0, 1], clamp);
  const line = {fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round', pathLength: 1, strokeDasharray: 1};
  const seg = (d, c, p) => (
    <>
      <path d={d} stroke={P.ink} strokeWidth={30} strokeDashoffset={1 - p} transform="translate(8 8)" {...line} />
      <path d={d} stroke={c} strokeWidth={18} strokeDashoffset={1 - p} {...line} />
    </>
  );
  const tag = (p, c, text, r) => {
    const [bg, fg] = fill(c);
    return <div style={{...sticker(bg, 0.6), padding: '14px 26px', fontFamily: BODY, fontWeight: 800, fontSize: 38, color: fg,
      opacity: p, transform: `scale(${0.7 + 0.3 * p}) rotate(${r}deg)`}}>{text}</div>;
  };
  return (
    <div style={{width: W}}>
      <svg width={W} height={270} viewBox={`0 0 ${W} 270`} style={{overflow: 'visible'}}>
        {seg('M20 230 L170 170 L270 195 L440 50', P.green, up)}
        {seg('M440 50 L580 110 L660 90 L880 235', P.red, down)}
      </svg>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 26}}>
        {tag(up, 'green', b.upLabel, -3)}{tag(down, 'red', b.downLabel, 3)}
      </div>
    </div>
  );
};

const Grid = ({b, f, fps, start}) => (
  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '34px 40px', width: W}}>
    {b.items.map((it, i) => {
      const s = spring({frame: f - start - i * 6, fps, config: {damping: 11, stiffness: 200}});
      const [bg, fg] = fill(it.color || ['white', 'yellow', 'green', 'blue'][i % 4]);
      return (
        <div key={i} style={{...sticker(bg, 0.6), padding: '24px 28px', fontFamily: BODY, fontWeight: 800, fontSize: 44, color: fg,
          opacity: Math.min(1, s * 1.4), transform: `scale(${0.5 + 0.5 * s}) rotate(${TILT[(i + 1) % TILT.length]}deg)`}}>
          {it.emoji} {it.label}
          {it.sub && <div style={{fontSize: 32, fontWeight: 700, marginTop: 6, opacity: 0.8}}>{it.sub}</div>}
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
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 44}}>
      <div style={{...sticker(P.white, 0.8), padding: '22px 46px', minWidth: 440, display: 'flex', alignItems: 'center', gap: 22,
        fontFamily: BODY, fontWeight: 800, fontSize: 64, color: P.ink}}>
        <span style={{fontSize: 52}}>💬</span>
        {b.text.slice(0, n)}<span style={{opacity: cursor ? 1 : 0, color: P.red}}>|</span>
      </div>
      {b.button && (
        <div style={{...sticker(done ? P.red : P.white, 0.8), color: done ? P.white : P.ink, fontFamily: BODY, fontWeight: 800,
          fontSize: 54, padding: '18px 60px', transform: `scale(${done ? 1.06 : 0.92}) rotate(-2deg)`}}>{b.button}</div>
      )}
    </div>
  );
};

const Block = ({b, i, f, fps, start}) => {
  // Stickers "slap" on: drop in big and over-rotated, then settle with a bounce.
  const s = spring({frame: f - start, fps, config: {damping: 9, stiffness: 210, mass: 0.8}});
  const p = interpolate(f, [start, start + 34], [0, 1], clamp);
  let inner;
  switch (b.type) {
    case 'box': inner = <Box b={b} i={i} />; break;
    case 'pill': inner = <Pill b={b} />; break;
    case 'big': inner = <Big b={b} f={f} start={start} />; break;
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
  const spin = (1 - s) * (i % 2 ? 14 : -14);
  const sfx = b.sfx ?? 'pop';
  return (
    <div style={{opacity: fades ? 1 : Math.min(1, s * 2), transform: `translate(${jx}px, ${jy}px)`
      + (fades ? '' : ` scale(${1.6 - 0.6 * s}) rotate(${spin}deg)`)}}>
      {sfx !== 'none' && <Sequence from={start} layout="none"><Audio src={staticFile(`sfx/${sfx}.wav`)} volume={0.45} /></Sequence>}
      {inner}
    </div>
  );
};

// Word-by-word captions (Roman Hinglish), three words at a time, active word in yellow.
const Captions = ({text, f, voiceFrames}) => {
  const words = text.split(/\s+/).filter(Boolean);
  const per = Math.max(1, (voiceFrames || 60) / words.length);
  const active = Math.min(words.length - 1, Math.floor(Math.max(0, f - 2) / per));
  const chunk = Math.floor(active / 3) * 3;
  return (
    <div style={{position: 'absolute', top: 1300, left: 250, right: 40, display: 'flex', justifyContent: 'center', flexWrap: 'wrap',
      gap: '0 26px', fontFamily: HEAD, fontSize: 88, textTransform: 'uppercase', lineHeight: 1.1}}>
      {words.slice(chunk, chunk + 3).map((w, i) => {
        const on = chunk + i === active;
        return <span key={chunk + i} style={{color: on ? P.yellow : P.white, WebkitTextStroke: `6px ${P.ink}`, paintOrder: 'stroke fill',
          textShadow: `7px 7px 0 ${P.ink}`, transform: `scale(${on ? 1.12 : 1}) rotate(${on ? -2 : 0}deg)`, display: 'inline-block'}}>{w}</span>;
      })}
    </div>
  );
};

// Buzzy (the mascot) on a white sticker disc, mouth following the voice; pose follows the scene's mood.
const useTalk = (src, f) => {
  const {fps} = useVideoConfig();
  const data = useAudioData(src);
  if (!data) return 0;
  const bins = visualizeAudio({fps, frame: f, audioData: data, numberOfSamples: 32}).slice(0, 12);
  return Math.min(1, (bins.reduce((a, b) => a + b, 0) / bins.length) * 9);
};
const poseFor = (scene) => scene.mascot || (scene.blocks.some((b) => b.color === 'red') ? 'wow'
  : scene.blocks.some((b) => b.sfx === 'ding') ? 'happy' : scene.blocks.some((b) => b.type === 'typing') ? 'wave' : 'point');

const Buzzy = ({scene, f}) => {
  const {fps} = useVideoConfig();
  const talk = useTalk(staticFile(scene.audio), f);
  const pop = spring({frame: f, fps, config: {damping: 9, stiffness: 200}});
  return (
    <div style={{position: 'absolute', left: 30, top: 1250 + Math.sin(f / 6) * 6, width: 200, height: 200, borderRadius: '50%',
      background: P.white, border: `7px solid ${P.ink}`, boxShadow: `10px 10px 0 ${P.ink}`, display: 'flex', alignItems: 'center',
      justifyContent: 'center', transform: `scale(${0.8 + 0.2 * pop}) rotate(${-4 + 4 * pop}deg)`}}>
      <Mascot size={150} pose={poseFor(scene)} talk={talk} frame={f} limb={P.ink} />
    </div>
  );
};

const Scene = ({scene, disclaimer, isLast}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame: f, fps, config: {damping: 14, stiffness: 220}});
  const out = interpolate(f, [scene.frames - 4, scene.frames], [1, 0], clamp);
  const zoom = (1.12 - 0.12 * enter) * (1 + 0.04 * (f / scene.frames));
  // Exit: everything slides off sideways, like the page being swiped.
  const slide = interpolate(f, [scene.frames - 6, scene.frames], [0, -1200], {...clamp, easing: Easing.in(Easing.cubic)});
  const gap = Math.max(6, Math.min(14, Math.floor((scene.frames * 0.45) / Math.max(1, scene.blocks.length))));
  return (
    <AbsoluteFill style={{opacity: out}}>
      <Audio src={staticFile(scene.audio)} />
      <Audio src={staticFile('sfx/whoosh.wav')} volume={0.35} />
      <Background word={scene.bgWord} f={f} />
      <div style={{position: 'absolute', top: 340, bottom: 650, left: 0, right: 0, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 44, transform: `translateX(${slide}px) scale(${zoom})`}}>
        {scene.blocks.map((b, i) => <Block key={i} b={b} i={i} f={f} fps={fps} start={2 + i * gap} />)}
        {isLast && <div style={{background: 'rgba(255,255,255,.85)', border: `3px solid ${P.ink}`, borderRadius: 14, padding: '10px 22px',
          fontFamily: BODY, fontWeight: 500, fontSize: 26, color: P.ink, width: 780, textAlign: 'center', lineHeight: 1.4}}>{disclaimer}</div>}
      </div>
      {scene.caption && <Captions text={scene.caption} f={f} voiceFrames={scene.voiceFrames} />}
      <Buzzy scene={scene} f={f} />
    </AbsoluteFill>
  );
};

const Header = ({series, handle}) => (
  <div style={{position: 'absolute', top: 226, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22}}>
   <Logo size={96} />
   <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10}}>
    <div style={{background: P.ink, color: P.bg, fontFamily: BODY, fontWeight: 800, fontSize: 32, padding: '12px 30px', borderRadius: 14,
      transform: 'rotate(-2deg)', letterSpacing: '.03em'}}>
      {series.split('·')[0]}{series.includes('·') && <span style={{color: P.white}}>·{series.split('·').slice(1).join('·')}</span>}
    </div>
    <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 28, color: P.ink, paddingLeft: 8}}>Bazaar Buzz · {handle}</div>
   </div>
  </div>
);

const TopProgress = ({total}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 14, width: `${(f / total) * 100}%`, background: P.ink}} />;
};

export const Pop = ({scenes, series, handle, disclaimer, music}) => {
  let from = 0;
  const total = scenes.reduce((a, s) => a + s.frames, 0);
  return (
    <AbsoluteFill style={{background: P.bg}}>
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
