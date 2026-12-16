import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {BODY, C, HEAD} from './theme.js';

const pop = (frame, fps, delay) => spring({frame: frame - delay, fps, config: {damping: 13, stiffness: 170}});
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};

// Sticker-style card: white, thick navy outline, flat offset shadow.
const card = (extra = {}) => ({
  background: C.card, border: `5px solid ${C.navy}`, borderRadius: 30, boxShadow: `0 10px 0 ${C.navy}`,
  fontFamily: BODY, color: C.navy, ...extra,
});

const Chips = ({v, f, fps, start}) => (
  <div style={{display: 'flex', flexWrap: 'wrap', gap: 28}}>
    {v.items.map((it, i) => {
      const s = pop(f, fps, start + i * 7);
      return (
        <div key={i} style={{...card({padding: '22px 34px', fontSize: 50, fontWeight: 800, background: it.color || C.card,
          color: it.color ? '#fff' : C.navy}), transform: `scale(${s}) rotate(${(1 - s) * -8}deg)`, opacity: s}}>
          {it.emoji ? `${it.emoji} ` : ''}{it.label}
        </div>
      );
    })}
  </div>
);

const Compare = ({v, f, fps, start}) => {
  const side = (x, i) => {
    const s = pop(f, fps, start + i * 9);
    return (
      <div style={{...card({width: 380, padding: '26px 30px', textAlign: 'center'}),
        transform: `translateY(${(1 - s) * 80}px)`, opacity: s}}>
        <div style={{fontSize: 74}}>{x.emoji}</div>
        <div style={{fontFamily: HEAD, fontSize: 60, lineHeight: 1.05, color: x.color || C.navy, marginTop: 6}}>{x.title}</div>
        <div style={{fontSize: 34, fontWeight: 500, color: C.muted, marginTop: 8, lineHeight: 1.25}}>{x.sub}</div>
      </div>
    );
  };
  const vs = pop(f, fps, start + 14);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
      {side(v.left, 0)}
      <div style={{width: 96, height: 96, borderRadius: 48, background: C.saffron, color: '#fff', fontFamily: HEAD, fontSize: 44,
        display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${vs})`, flex: 'none'}}>VS</div>
      {side(v.right, 1)}
    </div>
  );
};

const Pie = ({v, f, fps, start}) => {
  const n = 12;
  const s = pop(f, fps, start);
  const out = interpolate(f, [start + 12, start + 24], [0, 26], clamp);
  const r = 120;
  const wedge = (i) => {
    const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
    return `M0 0 L${r * Math.cos(a0)} ${r * Math.sin(a0)} A${r} ${r} 0 0 1 ${r * Math.cos(a1)} ${r * Math.sin(a1)} Z`;
  };
  const mid = ((0.5) / n) * 2 * Math.PI - Math.PI / 2;
  const label = pop(f, fps, start + 20);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 44}}>
      <svg width={300} height={300} viewBox="-150 -150 300 300" style={{transform: `scale(${s}) rotate(${(1 - s) * -90}deg)`, flex: 'none'}}>
        {Array.from({length: n}, (_, i) => i).filter((i) => i !== 0).map((i) => (
          <path key={i} d={wedge(i)} fill="#DCE3EE" stroke={C.navy} strokeWidth={4} />
        ))}
        <path d={wedge(0)} fill={C.saffronLight} stroke={C.navy} strokeWidth={5}
          transform={`translate(${Math.cos(mid) * out} ${Math.sin(mid) * out})`} />
      </svg>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 46, lineHeight: 1.25, color: C.navy, opacity: label,
        transform: `translateX(${(1 - label) * 60}px)`}}>
        {v.label}
      </div>
    </div>
  );
};

const Chart = ({v, f, start}) => {
  const up = interpolate(f, [start, start + 28], [0, 1], clamp);
  const down = interpolate(f, [start + 34, start + 62], [0, 1], clamp);
  const common = {fill: 'none', strokeWidth: 14, strokeLinecap: 'round', strokeLinejoin: 'round', pathLength: 1, strokeDasharray: 1};
  const tag = (p, color, text, style) => (
    <div style={{position: 'absolute', ...style, ...card({padding: '12px 22px', fontSize: 34, fontWeight: 800, color, borderColor: color,
      boxShadow: `0 7px 0 ${color}`}), opacity: p, transform: `scale(${0.6 + 0.4 * p})`}}>{text}</div>
  );
  return (
    <div style={{position: 'relative', width: 900, height: 280}}>
      <svg width={900} height={280} viewBox="0 0 900 280">
        <line x1={0} y1={262} x2={900} y2={262} stroke="#C9D2DF" strokeWidth={4} />
        <path d="M10 240 L150 185 L250 205 L420 70" stroke={C.green} strokeDashoffset={1 - up} {...common} />
        <path d="M420 70 L560 120 L640 100 L860 240" stroke={C.red} strokeDashoffset={1 - down} {...common} />
      </svg>
      {tag(up, C.green, v.upLabel, {left: 0, top: 0})}
      {tag(down, C.red, v.downLabel, {right: 0, top: 0})}
    </div>
  );
};

const Cta = ({v, f, fps, start, handle}) => {
  const s = pop(f, fps, start);
  const press = f > start + 30 && f < start + 40 ? 0.93 : 1;
  const bell = Math.sin(f / 2) * interpolate(f, [start + 40, start + 60], [18, 0], clamp);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 30, opacity: s, transform: `scale(${s})`}}>
      <div style={{...card({padding: '22px 44px', fontSize: 52, fontWeight: 800, background: f > start + 34 ? C.card : C.saffron,
        color: f > start + 34 ? C.navy : '#fff'}), transform: `scale(${press})`}}>
        {f > start + 34 ? '✓ Following' : '+ Follow'}
      </div>
      <div style={{fontSize: 70, transform: `rotate(${bell}deg)`}}>🔔</div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.saffron}}>{handle}</div>
    </div>
  );
};

export const Visual = ({v, f, start, handle}) => {
  const {fps} = useVideoConfig();
  if (!v) return null;
  const props = {v, f, fps, start, handle};
  switch (v.type) {
    case 'chips': return <Chips {...props} />;
    case 'compare': return <Compare {...props} />;
    case 'pie': return <Pie {...props} />;
    case 'chart': return <Chart {...props} />;
    case 'cta': return <Cta {...props} />;
    default: throw new Error(`unknown visual: ${v.type}`);
  }
};
