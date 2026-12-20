import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';

/**
 * Dot + ring cursor for fine pointers. Elements can opt in to a label with
 * data-cursor-label="Open ↗", or to a grab ring with data-cursor="grab".
 */
export default function Cursor() {
  const [enabled] = useState(
    () => typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [variant, setVariant] = useState('default');
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const rx = useSpring(mx, { stiffness: 380, damping: 30, mass: 0.6 });
  const ry = useSpring(my, { stiffness: 380, damping: 30, mass: 0.6 });

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-custom-cursor');

    const move = (e) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      setVisible(true);
      const t = e.target instanceof Element ? e.target : null;
      const labelled = t?.closest('[data-cursor-label]');
      if (labelled) {
        setVariant('label');
        setLabel(labelled.getAttribute('data-cursor-label'));
      } else if (t?.closest('[data-cursor="grab"]')) {
        setVariant('grab');
      } else if (t?.closest('a, button, [role="button"], input, textarea, label')) {
        setVariant('link');
      } else {
        setVariant('default');
      }
    };
    const leave = () => setVisible(false);
    const down = () => document.documentElement.classList.add('cursor-down');
    const up = () => document.documentElement.classList.remove('cursor-down');

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
    };
  }, [enabled, mx, my]);

  if (!enabled) return null;

  const ring = {
    default: { width: 34, height: 34, backgroundColor: 'rgba(23,19,14,0)', borderColor: 'rgba(23,19,14,0.5)' },
    link: { width: 54, height: 54, backgroundColor: 'rgba(255,90,31,0.12)', borderColor: 'rgba(255,90,31,0.9)' },
    grab: { width: 70, height: 70, backgroundColor: 'rgba(255,210,63,0.25)', borderColor: 'rgba(23,19,14,0.8)' },
    label: { width: 92, height: 92, backgroundColor: 'rgba(23,19,14,1)', borderColor: 'rgba(23,19,14,1)' },
  }[variant];

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      <motion.div
        className="cursor-ring absolute top-0 left-0 flex items-center justify-center rounded-full border-[1.5px]"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{ ...ring, opacity: visible ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      >
        <AnimatePresence>
          {variant === 'label' && (
            <motion.span
              key={label}
              className="text-paper font-mono text-[11px] font-semibold tracking-wide whitespace-nowrap"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
            >
              {label}
            </motion.span>
          )}
          {variant === 'grab' && (
            <motion.span
              className="font-mono text-[10px] font-bold text-ink"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              DRAG
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
      <motion.div
        className="absolute top-0 left-0 h-[7px] w-[7px] rounded-full bg-accent"
        style={{ x: mx, y: my, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible && variant !== 'label' ? 1 : 0 }}
      />
    </div>
  );
}
