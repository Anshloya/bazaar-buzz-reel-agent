import React, {useLayoutEffect, useRef, useState} from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {HEAD as ANTON, DEVA} from './theme.js';
import {buildWorld} from './build/world.js';
import {shots as valley} from './build/shots.js';
import {addGulf, gulfShots} from './build/gulf.js';

import {addTen, tenShots} from './build/ten.js';

const shots = {...valley, ...gulfShots, ...tenShots};

// "Build" style: a 3D explainer. One valley, real 3D shots, each fix breaks and leads to the next one.
// One or two words on screen at a time; the voice and the pictures do the explaining.
const INK = {w: '#FFFFFF', r: '#FF5A66', g: '#FFC83D'};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};

const World = ({scenes}) => {
  const f = useCurrentFrame(), {width, height, fps} = useVideoConfig(), ref = useRef(null), world = useRef(null);
  const [handle] = useState(() => delayRender('3D world', {timeoutInMilliseconds: 110000}));
  useLayoutEffect(() => {
    if (!world.current) {
      const W = world.current = buildWorld(ref.current, width, height), a = new THREE.Color(), b = new THREE.Color();
      W.col = (h) => a.setHex(h); W.mixc = (x, y, k) => a.setHex(x).lerp(b.setHex(y), k);
      const ten = scenes.some((s) => tenShots[s.shot]); if (ten || scenes.some((s) => gulfShots[s.shot])) addGulf(W); if (ten) addTen(W); // extra world, only built when a script uses it
    }
    const W = world.current; let from = 0, i = 0; while (i < scenes.length - 1 && f >= from + scenes[i].frames) from += scenes[i++].frames;
    W.begin(); const t = (f - from) / fps; W.water.offset.set(-f / fps * .12, f / fps * .03);
    (shots[scenes[i].shot] || shots.hook)(W, t, scenes[i].frames / fps); W.end(); W.render(); continueRender(handle);
  }, [f, scenes, width, height, fps, handle]);
  return <canvas ref={ref} width={width} height={height} style={{width: '100%', height: '100%'}} />;
};

const Label = ({text, color, frames}) => {
  const f = useCurrentFrame(), s = interpolate(f, [0, 5, 9], [.6, 1.08, 1], clamp), o = Math.min(interpolate(f, [0, 3], [0, 1], clamp), interpolate(f, [frames - 4, frames], [1, 0], clamp));
  const hi = /[\u0900-\u097F]/.test(text);
  return <div style={{position: 'absolute', top: 1330, left: 60, right: 60, textAlign: 'center', opacity: o, transform: `scale(${s})`, fontFamily: `${ANTON}, ${DEVA}`, fontWeight: hi ? 700 : 400, fontSize: hi ? 138 : 122, lineHeight: 1.1, color: INK[color],
    WebkitTextStroke: '14px #0a1222', paintOrder: 'stroke fill', textShadow: '0 10px 24px rgba(0,0,0,.45)'}}>{text}</div>;
};

// Sounds that land with the picture: [shot, moment 0..1, file, volume]
const SFX = [['hook', .3, 'whoosh', .3], ['hook', .74, 'pop', .5], ['loan', .05, 'whoosh', .4], ['loan', .73, 'boom', .9], ['split', .18, 'pop', .6], ['split', .6, 'ding', .4], ['ipo', .05, 'whoosh', .3], ['ipo', .87, 'boom', .5], ['ipo', .88, 'ding', .4], ['stuck', .44, 'whoosh', .4],
  ['wander', .35, 'whoosh', .3], ['exchange', .05, 'boom', .6], ['chaos', .02, 'whoosh', .4], ['book', .2, 'pop', .4], ['book', .53, 'ding', .55], ['runaway', .58, 'whoosh', .6], ['clearing', .15, 'boom', .7], ['clearing', .76, 'ding', .5], ['paper', .44, 'whoosh', .6], ['demat', .16, 'boom', .6], ['demat', .68, 'pop', .8],
  ['panic', .16, 'boom', .6], ['panic', .44, 'boom', .5], ['circuit', .415, 'boom', 1], ['sebi', .18, 'boom', .5], ['end', .02, 'whoosh', .4]];

export const Build = ({scenes, disclaimer, music}) => {
  const f = useCurrentFrame(); let from = 0; const starts = scenes.map((s) => { const a = from; from += s.frames; return a; });
  return (
    <AbsoluteFill style={{background: '#8fc4ec'}}>
      {scenes.length > 0 && <World scenes={scenes} />}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 62%, rgba(4,10,26,.26) 100%)'}} />
      {scenes.map((s, i) => (
        <React.Fragment key={i}>
          {s.audio && <Sequence from={starts[i]} durationInFrames={s.frames} layout="none"><Audio src={staticFile(s.audio)} /></Sequence>}
          {(s.labels || []).map(([t, a, b, c], k) => { const n = Math.max(8, Math.round((b - a) * s.frames)); return <Sequence key={k} from={starts[i] + Math.round(a * s.frames)} durationInFrames={n}><Label text={t} color={c} frames={n} /></Sequence>; })}
          {[...SFX.filter(([n]) => n === s.shot), ...(s.sfx || []).map(([file, at, v]) => [s.shot, at, file, v])].map(([, at, file, v], k) => <Sequence key={'x' + k} from={starts[i] + Math.round(at * s.frames)} layout="none"><Audio src={staticFile(`sfx/${file}.wav`)} volume={v} /></Sequence>)}
        </React.Fragment>))}
      {music && <Audio src={staticFile(music === true ? 'sfx/tension.wav' : `music/${music}`)} loop volume={.14} />}
      {scenes.length > 0 && <div style={{position: 'absolute', top: 236, width: '100%', textAlign: 'center', fontFamily: 'Helvetica, Arial', fontWeight: 700, fontSize: 28, color: 'rgba(255,255,255,.55)', letterSpacing: '.04em'}}>@bazaaar.buzz</div>}
      {disclaimer && f > starts[scenes.length - 1] && f < from - 16 && <div style={{position: 'absolute', top: 1540, left: 90, right: 90, textAlign: 'center', fontFamily: `Helvetica, Arial, ${DEVA}`, fontSize: 31, color: '#fff', textShadow: '0 2px 8px #000'}}>{disclaimer}</div>}
    </AbsoluteFill>
  );
};
