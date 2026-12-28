import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {HEAD as ANTON, DEVA} from './theme.js';

// Latin letters in Anton, Hindi letters fall back to Khand.
const HEAD = `${ANTON}, ${DEVA}`;
const isHindi = (t) => /[\u0900-\u097F]/.test(t || '');

// "Story" style: a cinematic true story. Each scene is one full-screen AI image with a slow camera
// move, crossfading into the next, a dark film grade, and big word-by-word captions in the middle.
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const FADE = 12; // frames of crossfade between images
const GOLD = '#FFC83D';

// Alternate the camera move per scene so consecutive shots never feel the same.
const MOVES = [
  {s0: 1.05, s1: 1.22, x0: 0, x1: -30, y0: 0, y1: -20},
  {s0: 1.25, s1: 1.08, x0: 30, x1: -10, y0: 10, y1: 0},
  {s0: 1.08, s1: 1.2, x0: -30, x1: 30, y0: 0, y1: 0},
  {s0: 1.2, s1: 1.06, x0: 0, x1: 0, y0: 40, y1: -20},
];

const Shot = ({src, i, frames}) => {
  const f = useCurrentFrame();
  const m = MOVES[i % MOVES.length];
  const t = interpolate(f, [0, frames + FADE], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
  const s = m.s0 + (m.s1 - m.s0) * t, x = m.x0 + (m.x1 - m.x0) * t, y = m.y0 + (m.y1 - m.y0) * t;
  const fadeIn = i === 0 ? 1 : interpolate(f, [0, FADE], [0, 1], clamp);
  return (
    <AbsoluteFill style={{opacity: fadeIn, overflow: 'hidden'}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover',
        transform: `scale(${s}) translate(${x}px, ${y}px)`, filter: 'contrast(1.08) saturate(0.9) brightness(0.92)'}} />
    </AbsoluteFill>
  );
};

// Two or three words at a time, the spoken word in gold; timed evenly across the voice line.
const Captions = ({text, f, voiceFrames}) => {
  const words = text.split(/\s+/).filter(Boolean);
  const per = Math.max(1, (voiceFrames || 60) / words.length);
  const active = Math.min(words.length - 1, Math.floor(Math.max(0, f - 2) / per));
  const size = 3;
  const chunk = Math.floor(active / size) * size;
  const pop = interpolate((f - 2) % per, [0, 4], [0.85, 1], clamp);
  return (
    <div style={{position: 'absolute', top: 1180, left: 70, right: 70, display: 'flex', justifyContent: 'center', flexWrap: 'wrap',
      gap: '0 26px', fontFamily: HEAD, fontSize: isHindi(text) ? 124 : 104, lineHeight: isHindi(text) ? 1.3 : 1.08, fontWeight: isHindi(text) ? 700 : 400, textTransform: 'uppercase', textAlign: 'center'}}>
      {words.slice(chunk, chunk + size).map((w, k) => {
        const on = chunk + k === active;
        return <span key={chunk + k} style={{display: 'inline-block', color: on ? GOLD : '#fff',
          transform: `scale(${on ? pop * 1.06 : 1})`,
          textShadow: '0 6px 0 #000, 0 0 30px rgba(0,0,0,.9), 4px 4px 0 #000, -4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000'}}>{w}</span>;
      })}
    </div>
  );
};

// Optional big title on a scene (e.g. "1992" or "₹4,000 CRORE"), slams in.
const Title = ({text, f}) => {
  const s = interpolate(f, [0, 8], [1.6, 1], {...clamp, easing: Easing.out(Easing.back(2))});
  const o = interpolate(f, [0, 5], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', top: 430, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 190, color: '#fff',
      transform: `scale(${s})`, opacity: o, letterSpacing: '.02em',
      textShadow: '0 10px 0 #000, 0 0 60px rgba(0,0,0,.85)'}}>{text}</div>
  );
};

const Scene = ({scene, i, isLast, disclaimer, end}) => {
  const f = useCurrentFrame();
  const showText = f < end; // hide this scene's captions while the next shot fades in
  return (
    <AbsoluteFill>
      <Shot src={scene.image} i={i} frames={scene.frames} />
      {/* film grade: dark top and bottom so text always reads, soft vignette */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 52%, rgba(0,0,0,.75) 100%)'}} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 260px rgba(0,0,0,.85)'}} />
      {scene.title && showText && <Title text={scene.title} f={f} />}
      {scene.audio && <Audio src={staticFile(scene.audio)} />}
      {i > 0 && <Audio src={staticFile('sfx/whoosh.wav')} volume={0.25} />}
      {scene.caption && showText && <Captions text={scene.caption} f={f} voiceFrames={scene.voiceFrames} />}
      {isLast && disclaimer && (
        <div style={{position: 'absolute', bottom: 150, left: 90, right: 90, textAlign: 'center', fontFamily: `Helvetica, Arial, ${DEVA}`,
          fontSize: 30, color: 'rgba(255,255,255,.8)', textShadow: '0 2px 6px #000'}}>{disclaimer}</div>
      )}
    </AbsoluteFill>
  );
};

export const Story = ({scenes, series, disclaimer, music}) => {
  let from = 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {scenes.map((s, i) => {
        // each shot starts FADE frames early so it crossfades over the previous one
        const start = Math.max(0, from - (i ? FADE : 0));
        const seq = (
          <Sequence key={i} from={start} durationInFrames={s.frames + (i ? FADE : 0)}>
            <Scene scene={s} i={i} isLast={i === scenes.length - 1} disclaimer={disclaimer}
              end={s.frames + (i ? FADE : 0) - (i === scenes.length - 1 ? 0 : FADE)} />
          </Sequence>
        );
        from += s.frames;
        return seq;
      })}
      {music && <Audio src={staticFile(music === true ? 'sfx/tension.wav' : `music/${music}`)} loop volume={0.16} />}
      {series && (
        <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 40,
          color: 'rgba(255,255,255,.85)', letterSpacing: '.25em', textShadow: '0 3px 8px #000'}}>{series}</div>
      )}
    </AbsoluteFill>
  );
};
