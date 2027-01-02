import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Build} from './Build.jsx';
import {Neon} from './Neon.jsx';
import {Pop} from './Pop.jsx';
import {Reel} from './Reel.jsx';
import {Story} from './Story.jsx';

const common = {
  width: 1080,
  height: 1920,
  fps: 30,
  defaultProps: {scenes: [], series: '', handle: '', disclaimer: ''},
  calculateMetadata: ({props}) => ({durationInFrames: Math.max(30, props.scenes.reduce((a, s) => a + s.frames, 0))}),
};

// "Reel" = light whiteboard + mascot; "Neon" = dark glowing boxes; "Pop" = saffron stickers; "Story" = AI images; "Build" = 3D explainer. Scripts choose with "style".
const Root = () => (
  <>
    <Composition id="Reel" component={Reel} {...common} />
    <Composition id="Neon" component={Neon} {...common} />
    <Composition id="Pop" component={Pop} {...common} />
    <Composition id="Story" component={Story} {...common} />
    <Composition id="Build" component={Build} {...common} />
  </>
);

registerRoot(Root);
