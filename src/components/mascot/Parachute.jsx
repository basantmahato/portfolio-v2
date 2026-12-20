import { motion } from 'motion/react';

/**
 * Striped parachute canopy + strings. Drawn in a 120×106 box whose bottom
 * meets the buddy's raised hands. `state`: 'closed' | 'open' | 'fold'.
 */
export const CHUTE_W = 120;
export const CHUTE_H = 100;

const variants = {
  closed: { scaleX: 0.05, scaleY: 0.05, opacity: 0, y: 70 },
  open: {
    scaleX: [0.15, 1.18, 0.94, 1],
    scaleY: [0.1, 0.85, 1.08, 1],
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, times: [0, 0.4, 0.7, 1], ease: 'easeOut' },
  },
  fold: {
    scaleX: [1, 1.15, 0.2],
    scaleY: [1, 0.55, 0.05],
    opacity: [1, 1, 0],
    y: [0, 30, 85],
    rotate: [0, -6, 12],
    transition: { duration: 0.75, ease: 'easeIn' },
  },
};

const DOME = 'M2,52 C2,10 30,2 60,2 C90,2 118,10 118,52 Q104,42 89,52 Q74,42 60,52 Q46,42 31,52 Q16,42 2,52 Z';

export default function Parachute({ state }) {
  return (
    <motion.svg
      className="bit-chute"
      width={CHUTE_W}
      height={CHUTE_H + 6}
      viewBox={`0 0 ${CHUTE_W} ${CHUTE_H + 6}`}
      initial="closed"
      animate={state}
      variants={variants}
      style={{ originX: 0.5, originY: 1 }}
      aria-hidden="true"
    >
      <defs>
        <clipPath id="bit-dome">
          <path d={DOME} />
        </clipPath>
      </defs>
      {/* strings */}
      <g stroke="var(--color-ink)" strokeWidth="1.3" strokeLinecap="round" opacity="0.85">
        <line x1="4" y1="51" x2="35" y2="102" />
        <line x1="31" y1="50" x2="36" y2="102" />
        <line x1="89" y1="50" x2="84" y2="102" />
        <line x1="116" y1="51" x2="85" y2="102" />
      </g>
      {/* canopy gores */}
      <g clipPath="url(#bit-dome)">
        <rect x="0" y="0" width="120" height="56" fill="var(--color-paper)" />
        <path d="M60,0 L30,0 L31,56 L60,56 Z" fill="var(--color-accent)" />
        <path d="M60,0 L90,0 L89,56 L60,56 Z" fill="var(--color-sun)" />
        <path d="M0,0 L10,0 L2,56 L0,56 Z" fill="var(--color-sky)" />
        <path d="M120,0 L110,0 L118,56 L120,56 Z" fill="var(--color-sky)" />
        <ellipse cx="40" cy="14" rx="16" ry="5" fill="#fff" opacity="0.45" />
      </g>
      <path d={DOME} fill="none" stroke="var(--color-ink)" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M31,50 C31,24 44,4 60,2 M89,50 C89,24 76,4 60,2" fill="none" stroke="var(--color-ink)" strokeWidth="1.4" />
    </motion.svg>
  );
}
