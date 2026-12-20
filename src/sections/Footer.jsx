import { motion } from 'motion/react';
import { IoArrowUp } from 'react-icons/io5';
import { scrollTo } from '../lib/smoothScroll';
import { say } from '../components/mascot/buddyBus';
import { profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden px-3 pt-10 pb-24 md:px-6 md:pb-10">
      <div className="container-x">
        <motion.p
          className="text-center text-[clamp(4rem,20vw,18rem)] leading-[0.8] font-[800] tracking-[0.04em] text-transparent select-none [-webkit-text-stroke:1.5px_#17130e]"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          BASANT
        </motion.p>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 text-sm text-muted md:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <button
            type="button"
            onClick={() => {
              scrollTo(0);
              say('race you to the top! 🏁', 2000);
            }}
            className="inline-flex items-center gap-2 font-semibold text-ink"
          >
            Back to top <IoArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
