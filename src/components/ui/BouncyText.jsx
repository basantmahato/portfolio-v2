import { motion } from 'motion/react';

/**
 * Splits text into letters that rise in on mount and hop when hovered.
 */
export default function BouncyText({ text, className = '', letterClassName = '', delay = 0, as = 'span' }) {
  const Tag = motion[as];
  return (
    <Tag className={className} aria-label={text}>
      {text.split('').map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
          <motion.span
            className={`inline-block ${letterClassName}`}
            initial={{ y: '105%' }}
            animate={{ y: 0 }}
            transition={{ delay: delay + i * 0.06, type: 'spring', stiffness: 160, damping: 18 }}
            whileHover={{
              y: [0, -28, 0],
              rotate: [0, i % 2 ? 8 : -8, 0],
              color: ['#17130e', '#ff5a1f', '#17130e'],
              transition: { duration: 0.55, ease: 'easeOut' },
            }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
