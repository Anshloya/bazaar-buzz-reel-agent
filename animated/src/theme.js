import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadCaveat} from '@remotion/google-fonts/Caveat';
import {loadFont as loadPoppins} from '@remotion/google-fonts/Poppins';
import {loadFont as loadKhand} from '@remotion/google-fonts/Khand';

export const HEAD = loadAnton('normal', {weights: ['400'], subsets: ['latin']}).fontFamily;
// Hindi (Devanagari) text falls back to Khand: bold and condensed like Anton.
export const DEVA = loadKhand('normal', {weights: ['600', '700'], subsets: ['devanagari', 'latin']}).fontFamily;
export const HAND = loadCaveat('normal', {weights: ['700'], subsets: ['latin']}).fontFamily;
export const BODY = loadPoppins('normal', {weights: ['500', '700', '800'], subsets: ['latin']}).fontFamily;

// Light "whiteboard" variant of the Bazaar Buzz palette; saffron/green are a shade deeper so they read on paper.
export const C = {
  navy: '#0A1A33',
  saffron: '#F28C0F',
  saffronLight: '#FF9F1C',
  green: '#12A86B',
  red: '#E23B4A',
  blue: '#2F6BFF',
  paper: '#F6F4EE',
  card: '#FFFFFF',
  muted: '#5B6B82',
};

// Instagram covers ~220px at the top and ~420px at the bottom of a Reel with its UI.
export const SAFE = {top: 230, bottom: 1480, side: 90};
