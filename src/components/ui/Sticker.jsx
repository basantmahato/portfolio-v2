import { motion } from 'motion/react';
import clsx from 'clsx';

/** A draggable "sticker" that pops in, tilts while dragged and stays where dropped. */
export default function Sticker({
  children,
  className,
  rotate = 0,
  delay = 0,
  constraints,
  style,
  label = 'Draggable sticker',
}) {
  return (
    <motion.div
      className={clsx('absolute touch-none select-none', className)}
      style={style}
      drag
      dragConstraints={constraints}
      dragElastic={0.18}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 18, power: 0.25 }}
      initial={{ opacity: 0, scale: 0.4, rotate: rotate - 25 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      transition={{ type: 'spring', stiffness: 260, damping: 16, delay }}
      whileHover={{ scale: 1.06, rotate: rotate + 3 }}
      whileDrag={{ scale: 1.12, rotate: rotate - 6, zIndex: 30, boxShadow: '0 24px 40px -14px rgba(23,19,14,0.45)' }}
      data-cursor="grab"
      aria-label={label}
      role="img"
    >
      {children}
    </motion.div>
  );
}
