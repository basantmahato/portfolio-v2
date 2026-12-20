import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import clsx from 'clsx';

/**
 * Mini Basant: a chibi pixel version of Basant on a 28×28 grid (rendered at 2×).
 * The static parts are drawn from a pixel map; eyes, mouth, arms and legs are
 * separate so they can animate per `mode`. eyeX / eyeY are motion values in grid units.
 */
const C = {
  h: '#1b1511', // hair
  s: '#c08260', // skin
  d: '#a66b4c', // skin shadow
  b: '#7a5542', // stubble
  w: '#f7f4ee', // shirt
  l: '#8ea6d6', // shirt stripe
  p: '#2b2723', // pants
  k: '#121010', // shoes / eyes
  m: '#5a2a1f', // mouth
  c: '#ee8e8e', // blush
};

// prettier-ignore
const HAIR_TUFTS = [
  '........hh..hhhh..hh........',
];
// prettier-ignore
const BODY = [
  '.......hhhhhhhhhhhhhh.......',
  '......hhhhhhhhhhhhhhhh......',
  '.....hhhhhhhhhhhhhhhhhh.....',
  '.....hhhhhhhhhhhhhhhhhh.....',
  '......hhsshhhssshhsshh......',
  '......hssssssssssssssh......',
  '......hssssssssssssssh......',
  '......hssssssssssssssh......',
  '.....shsssssssssssssshs.....',
  '.....shsssssssssssssshs.....',
  '......hssssssssssssssh......',
  '......hbssssssssssssbh......',
  '.......bbssssssssssbb.......',
  '........bbbbbbbbbbbb........',
  '..........bbbbbbbb..........',
  '........wwwwddddwwww........',
  '.......wwlwlwddwlwlww.......',
  '.......wwlwlwwwwlwlww.......',
  '.......wwlwlwwwwlwlww.......',
  '.......wwlwlwwwwlwlww.......',
  '.......wwlwlwwwwlwlww.......',
  '........pppppppppppp........',
];

/** Turn rows of chars into run-length rects. */
function toRects(rows, y0 = 0) {
  const out = [];
  rows.forEach((row, ry) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === '.' || !C[ch]) {
        x += 1;
        continue;
      }
      let w = 1;
      while (row[x + w] === ch) w += 1;
      out.push({ x, y: y0 + ry, w, fill: C[ch] });
      x += w;
    }
  });
  return out;
}
const TUFT_RECTS = toRects(HAIR_TUFTS, 0);
const BODY_RECTS = toRects(BODY, 1);

const Px = ({ r }) => <rect x={r.x} y={r.y} width={r.w} height={r.h ?? 1} fill={r.fill} />;

function Arm({ side, up, className }) {
  // side: -1 left, 1 right
  if (up) {
    const x = side < 0 ? 3 : 23;
    return (
      <g className={className}>
        <rect x={x} y={9} width={2} height={7} fill={C.w} />
        <rect x={x} y={11} width={2} height={1} fill={C.l} />
        <rect x={x} y={7} width={2} height={2} fill={C.s} />
      </g>
    );
  }
  const x = side < 0 ? 5 : 21;
  return (
    <g className={className}>
      <rect x={x} y={17} width={2} height={4} fill={C.w} />
      <rect x={x} y={18} width={2} height={1} fill={C.l} />
      <rect x={x} y={21} width={2} height={1} fill={C.s} />
    </g>
  );
}

export default function Buddy({ mode = 'idle', eyeX, eyeY, size = 56 }) {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    let t;
    let t2;
    const loop = () => {
      t = setTimeout(() => {
        setBlink(true);
        t2 = setTimeout(() => setBlink(false), 140);
        loop();
      }, 2200 + Math.random() * 2800);
    };
    loop();
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, []);

  const armsUp = mode === 'grabbed' || mode === 'fall' || mode === 'chute';
  const waving = mode === 'wave';
  const surprised = mode === 'grabbed' || mode === 'fall';
  const squint = mode === 'land';
  const eyeTop = surprised ? 8 : 9;
  const eyeH = surprised ? 3 : 2;

  return (
    <svg
      className={clsx('bit', `bit--${mode}`)}
      width={size}
      height={size}
      viewBox="0 0 28 28"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* legs (pants + shoes) */}
      <g className="bit-legs">
        <g className="bit-leg bit-leg-l">
          <rect x={9} y={23} width={4} height={3} fill={C.p} />
          <rect x={8} y={26} width={5} height={2} fill={C.k} />
        </g>
        <g className="bit-leg bit-leg-r">
          <rect x={15} y={23} width={4} height={3} fill={C.p} />
          <rect x={15} y={26} width={5} height={2} fill={C.k} />
        </g>
      </g>

      {/* arms */}
      <Arm side={-1} up={armsUp} className="bit-arm bit-arm-l" />
      <Arm side={1} up={armsUp || waving} className={waving ? 'bit-arm-wave' : 'bit-arm bit-arm-r'} />

      {/* curly hair tufts (wobble when grabbed) */}
      <g className="bit-hair">
        {TUFT_RECTS.map((r, i) => <Px key={i} r={r} />)}
      </g>

      {/* head, hair, beard, shirt */}
      {BODY_RECTS.map((r, i) => <Px key={i} r={r} />)}

      {/* eyebrows */}
      <rect x={9} y={surprised ? 6 : 7} width={3} height={1} fill={C.h} />
      <rect x={16} y={surprised ? 6 : 7} width={3} height={1} fill={C.h} />

      {/* eyes */}
      <motion.g style={{ x: eyeX, y: eyeY }}>
        <g className={clsx('bit-eyes', blink && !surprised && 'is-blinking')}>
          {squint ? (
            <>
              <rect x={10} y={10} width={2} height={1} fill={C.k} />
              <rect x={16} y={10} width={2} height={1} fill={C.k} />
            </>
          ) : (
            <>
              <rect x={10} y={eyeTop} width={2} height={eyeH} fill={C.k} />
              <rect x={16} y={eyeTop} width={2} height={eyeH} fill={C.k} />
              <rect x={10} y={eyeTop} width={1} height={1} fill="#fff" />
              <rect x={16} y={eyeTop} width={1} height={1} fill="#fff" />
            </>
          )}
        </g>
      </motion.g>

      {/* blush */}
      <rect x={8} y={11} width={2} height={1} fill={C.c} opacity="0.75" />
      <rect x={18} y={11} width={2} height={1} fill={C.c} opacity="0.75" />

      {/* moustache + mouth */}
      <rect x={11} y={12} width={6} height={1} fill={C.b} />
      {surprised ? (
        <rect x={13} y={13} width={2} height={2} fill={C.m} />
      ) : (
        <>
          <rect x={12} y={13} width={4} height={1} fill={C.m} />
          <rect x={13} y={13} width={2} height={1} fill="#fff" opacity="0.9" />
        </>
      )}
    </svg>
  );
}
