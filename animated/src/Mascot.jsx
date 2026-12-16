import React from 'react';
import {C} from './theme.js';

// "Buzzy": the Bazaar Buzz megaphone, seen mouth-on, with a face and arms.
// pose: idle | point | think | happy | wave | wow.  talk: 0..1 mouth openness (from voice volume).
// limb: colour of arms, handle and feet (navy on paper; pass a light colour on dark backgrounds).
export const Mascot = ({size = 260, pose = 'idle', talk = 0, frame = 0, flip = false, limb = C.navy}) => {
  const blink = frame % 96 < 4 ? 0.1 : 1;
  const look = pose === 'think' ? {x: 3, y: -5} : pose === 'point' ? {x: -5, y: 0} : {x: 0, y: 0};
  const wave = Math.sin(frame / 4) * 18;
  const arm = {stroke: limb, strokeWidth: 9, strokeLinecap: 'round', fill: 'none'};
  const hand = (x, y) => <circle cx={x} cy={y} r={10} fill={limb} />;

  let arms;
  if (pose === 'point') {
    arms = (<>
      <path d="M34 118 L-14 96" {...arm} />{hand(-16, 95)}
      <path d="M166 125 L182 160" {...arm} />{hand(183, 162)}
    </>);
  } else if (pose === 'think') {
    arms = (<>
      <path d="M34 125 L18 160" {...arm} />{hand(17, 162)}
      <path d="M166 120 Q196 165 132 158" {...arm} />{hand(130, 157)}
    </>);
  } else if (pose === 'happy' || pose === 'wow') {
    arms = (<>
      <path d="M36 112 L6 58" {...arm} />{hand(5, 55)}
      <path d="M164 112 L194 58" {...arm} />{hand(195, 55)}
    </>);
  } else if (pose === 'wave') {
    arms = (<>
      <path d="M34 125 L18 160" {...arm} />{hand(17, 162)}
      <g transform={`rotate(${wave} 166 118)`}><path d="M166 118 L204 70" {...arm} />{hand(205, 68)}</g>
    </>);
  } else {
    arms = (<>
      <path d="M34 125 L18 160" {...arm} />{hand(17, 162)}
      <path d="M166 125 L182 160" {...arm} />{hand(183, 162)}
    </>);
  }

  let mouth;
  if (pose === 'wow') {
    mouth = <ellipse cx={100} cy={134} rx={11} ry={13} fill={C.navy} />;
  } else if (talk > 0.05) {
    const h = 4 + talk * 16;
    mouth = (<g>
      <ellipse cx={100} cy={132} rx={17} ry={h} fill={C.navy} />
      <ellipse cx={100} cy={132 + h * 0.45} rx={9} ry={Math.max(1, h * 0.35)} fill={C.red} />
    </g>);
  } else {
    mouth = <path d="M82 128 Q100 146 118 128" stroke={C.navy} strokeWidth={6} strokeLinecap="round" fill="none" />;
  }

  return (
    <svg width={size} height={size * 1.1} viewBox="-30 -10 260 240" style={{overflow: 'visible', transform: flip ? 'scaleX(-1)' : undefined}}>
      {/* brand antenna: the rising chart */}
      <polyline points="84,42 94,24 104,32 118,10" stroke={C.green} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <polygon points="124,2 126,22 108,14" fill={C.green} />
      {/* handle + feet */}
      <rect x={86} y={168} width={28} height={34} rx={9} fill={limb} />
      <ellipse cx={86} cy={208} rx={16} ry={8} fill={limb} />
      <ellipse cx={114} cy={208} rx={16} ry={8} fill={limb} />
      {arms}
      {/* bell (face) */}
      <circle cx={100} cy={105} r={70} fill={C.saffronLight} />
      <circle cx={100} cy={105} r={66} fill="none" stroke="#E07F00" strokeWidth={8} />
      <circle cx={100} cy={108} r={50} fill="#FFB547" />
      {/* eyes */}
      <g transform={`translate(0 ${92 * (1 - blink)}) scale(1 ${blink})`}>
        <ellipse cx={78} cy={92} rx={14} ry={17} fill="#fff" />
        <ellipse cx={122} cy={92} rx={14} ry={17} fill="#fff" />
        <circle cx={78 + look.x} cy={94 + look.y} r={7.5} fill={C.navy} />
        <circle cx={122 + look.x} cy={94 + look.y} r={7.5} fill={C.navy} />
      </g>
      <circle cx={60} cy={118} r={8} fill={C.red} opacity={0.35} />
      <circle cx={140} cy={118} r={8} fill={C.red} opacity={0.35} />
      {mouth}
      {pose === 'think' && (
        <text x={168} y={30} fontSize={56} fontWeight={800} fill={limb} fontFamily="Arial">?</text>
      )}
    </svg>
  );
};
