import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import SEO from '../components/SEO';
import { launch } from '../components/mascot/buddyBus';

export default function NotFound() {
  return (
    <main className="dotted-bg grid min-h-[100svh] place-items-center px-5 py-28 text-center">
      <SEO title="404 · Lost in the sky" path="/404" />
      <div>
        <motion.div
          className="flex items-center justify-center text-[clamp(7rem,28vw,20rem)] leading-none font-[800] tracking-[-0.06em]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 14 }}
          aria-label="404"
        >
          <span>4</span>
          <motion.span
            className="mx-2 inline-block text-[0.6em]"
            animate={{ y: [0, -16, 0], rotate: [-8, 8, -8] }}
            transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            🪂
          </motion.span>
          <span>4</span>
        </motion.div>
        <h1 className="mt-4 text-3xl font-bold tracking-[-0.03em] md:text-4xl">
          This page drifted <span className="serif-accent text-accent">off the map</span>.
        </h1>
        <p className="mx-auto mt-4 max-w-[40ch] text-ink-soft">
          Even mini me couldn&apos;t find it. While you&apos;re here, toss him around, or head back home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">Take me home</Link>
          <button type="button" onClick={() => launch()} className="btn btn-ghost">Launch mini me 🚀</button>
        </div>
      </div>
    </main>
  );
}
