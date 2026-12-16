import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {Mascot} from './Mascot.jsx';
import {Visual} from './Visuals.jsx';
import {BODY, C, HAND, HEAD, SAFE} from './theme.js';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const CONTENT_W = 1080 - SAFE.side * 2;

const Paper = () => (
  <AbsoluteFill style={{
    background: C.paper,
    backgroundImage: `linear-gradient(rgba(10,26,51,.06) 2px, transparent 2px), linear-gradient(90deg, rgba(10,26,51,.06) 2px, transparent 2px)`,
    backgroundSize: '64px 64px',
  }} />
);

// Mouth movement from the voiceover's loudness.
const useTalk = (src, f) => {
  const {fps} = useVideoConfig();
  const data = useAudioData(src);
  if (!data) return 0;
  const bins = visualizeAudio({fps, frame: f, audioData: data, numberOfSamples: 32}).slice(0, 12);
  const level = bins.reduce((a, b) => a + b, 0) / bins.length;
  return Math.min(1, level * 9);
};

// Anton is narrow but long lines still need shrinking to fit the width.
const fitSize = (text, max) => Math.min(max, CONTENT_W / (text.length * 0.47));

const Scene = ({scene, handle, disclaimer, isLast}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const src = staticFile(scene.audio);
  const talk = useTalk(src, f);
  const out = interpolate(f, [scene.frames - 6, scene.frames], [1, 0], clamp);

  const kickerChars = Math.round(interpolate(f, [0, 16], [0, scene.kicker.length], clamp));
  const lines = scene.headline;
  const bgX = interpolate(f, [0, scene.frames], [80, -120]);
  const visualStart = 10 + lines.length * 7 + 6;
  const mascotIn = spring({frame: f - 4, fps, config: {damping: 12}});

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Audio src={src} />
      {scene.bgWord && (
        <div style={{position: 'absolute', top: 760, left: 0, whiteSpace: 'nowrap', fontFamily: HEAD, fontSize: 380,
          color: 'rgba(10,26,51,.05)', transform: `translateX(${bgX}px) rotate(-4deg)`}}>{scene.bgWord}</div>
      )}
      <div style={{position: 'absolute', left: SAFE.side, top: 400, width: CONTENT_W}}>
        <div style={{fontFamily: HAND, fontSize: 74, color: C.navy, height: 92}}>
          {scene.kicker.slice(0, kickerChars)}
        </div>
        <div style={{marginTop: 8}}>
          {lines.map((line, i) => {
            const s = spring({frame: f - 8 - i * 7, fps, config: {damping: 11, stiffness: 180}});
            const color = i % 2 === 0 ? C.navy : C.saffron;
            return (
              <div key={i} style={{fontFamily: HEAD, fontSize: fitSize(line, 176), lineHeight: 1.02, color, textTransform: 'uppercase',
                transformOrigin: 'left center', transform: `translateY(${(1 - s) * 50}px) scale(${0.55 + 0.45 * s})`, opacity: Math.min(1, s * 1.4)}}>
                {line}
              </div>
            );
          })}
        </div>
        <div style={{marginTop: 54}}>
          <Visual v={scene.visual} f={f} start={visualStart} handle={handle} />
        </div>
        {isLast && (
          <div style={{marginTop: 40, fontFamily: BODY, fontSize: 28, fontWeight: 500, color: C.muted, width: 640, lineHeight: 1.35,
            opacity: interpolate(f, [visualStart + 10, visualStart + 20], [0, 1], clamp)}}>{disclaimer}</div>
        )}
      </div>
      <div style={{position: 'absolute', right: 40, top: 1150, transform: `translateY(${(1 - mascotIn) * 300 + Math.sin(f / 7) * 7}px)`}}>
        <Mascot size={250} pose={scene.mascot || 'idle'} talk={talk} frame={f} />
      </div>
    </AbsoluteFill>
  );
};

const TopPill = ({series}) => (
  <div style={{position: 'absolute', top: SAFE.top + 10, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
    <div style={{background: C.navy, color: '#fff', fontFamily: BODY, fontWeight: 800, fontSize: 32, letterSpacing: '.06em',
      padding: '14px 34px', borderRadius: 40, border: `4px solid ${C.saffron}`}}>
      BAZAAR BUZZ{series ? ` · ${series}` : ''}
    </div>
  </div>
);

const Progress = ({total}) => {
  const f = useCurrentFrame();
  const p = f / Math.max(1, total - 1);
  const x0 = SAFE.side, w = CONTENT_W - 60, y = SAFE.bottom - 10;
  return (
    <>
      <div style={{position: 'absolute', left: x0, top: y, width: w, height: 12, borderRadius: 6, background: '#D9DFE8'}} />
      <div style={{position: 'absolute', left: x0, top: y, width: w * p, height: 12, borderRadius: 6,
        background: `linear-gradient(90deg, ${C.blue}, ${C.saffron})`}} />
      <div style={{position: 'absolute', left: x0 + w + 8, top: y - 30, fontSize: 48}}>🏁</div>
      <div style={{position: 'absolute', left: x0 + w * p - 34, top: y - 82 + Math.abs(Math.sin(f / 3)) * -10}}>
        <Mascot size={68} pose="happy" frame={f} />
      </div>
    </>
  );
};

export const Reel = ({scenes, series, handle, disclaimer}) => {
  let from = 0;
  const total = scenes.reduce((a, s) => a + s.frames, 0);
  return (
    <AbsoluteFill>
      <Paper />
      {scenes.map((s, i) => {
        const seq = (
          <Sequence key={i} from={from} durationInFrames={s.frames}>
            <Scene scene={s} handle={handle} disclaimer={disclaimer} isLast={i === scenes.length - 1} />
          </Sequence>
        );
        from += s.frames;
        return seq;
      })}
      <TopPill series={series} />
      <Progress total={total} />
    </AbsoluteFill>
  );
};
