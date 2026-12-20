import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FaBug, FaReact } from 'react-icons/fa';
import { IoArrowDown, IoTerminal } from 'react-icons/io5';
import { SiDocker } from 'react-icons/si';
import BouncyText from '../components/ui/BouncyText';
import Sticker from '../components/ui/Sticker';
import Magnetic from '../components/ui/Magnetic';
import { profile } from '../data/portfolio';
import { scrollTo } from '../lib/smoothScroll';

function RoleRotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-grid h-[1.15em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={profile.roles[i]}
          className="serif-accent col-start-1 row-start-1 text-accent"
          initial={{ y: '100%', rotate: 6, opacity: 0 }}
          animate={{ y: '0%', rotate: 0, opacity: 1 }}
          exit={{ y: '-100%', rotate: -6, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Polaroid({ src, caption, className = 'w-[180px]' }) {
  return (
    <div className={`sticker relative rotate-0 bg-paper p-2.5 pb-3 ${className}`}>
      <span className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 rotate-[-4deg] bg-sun/80 shadow-sm" />
      <img src={src} alt="Basant at his desk giving a thumbs up" className="pointer-events-none aspect-[4/5] w-full rounded-md object-cover" draggable="false" />
      <p className="serif-accent mt-2 text-center text-lg leading-none">{caption}</p>
    </div>
  );
}

export default function Hero() {
  const area = useRef(null);

  return (
    <section id="home" className="dotted-bg relative overflow-hidden pt-28 pb-20 md:min-h-[100svh] md:pt-36">
      <div ref={area} className="pointer-events-none absolute inset-3 md:inset-6" />

      <div className="container-x relative">
        <motion.div
          className="flex flex-wrap items-center justify-between gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="eyebrow">{profile.role} · {profile.location}</span>
        </motion.div>

        <h1 className="mt-6 md:mt-8">
          <span className="sr-only">{profile.name}, {profile.role}</span>
          <BouncyText
            text="BASANT"
            className="block text-[18vw] leading-[0.82] font-[800] tracking-[0.02em] whitespace-nowrap md:text-[clamp(6rem,14.5vw,14rem)] md:tracking-[0.05em]"
            delay={0.2}
          />
        </h1>

        <div className="mt-8 grid gap-10 md:mt-10 md:grid-cols-[1.25fr_1fr]">
          <div>
            <motion.p
              className="text-[clamp(1.6rem,3.6vw,2.9rem)] leading-[1.08] font-semibold tracking-[-0.03em]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              Full-stack <RoleRotator />
              <br />
              building for the web <span className="serif-accent">&amp;</span> your pocket.
            </motion.p>
            <motion.p
              className="mt-5 max-w-[46ch] text-base leading-relaxed text-ink-soft md:text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {profile.tagline}
            </motion.p>
            <motion.div
              className="mt-8 flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
            >
              <Magnetic>
                <a href="#work" onClick={(e) => { e.preventDefault(); scrollTo('#work'); }} className="btn btn-primary">
                  See my work <IoArrowDown />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }} className="btn btn-ghost">
                  Say hello 👋
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* mobile polaroid (in flow) */}
          <div className="flex justify-center md:hidden">
            <Polaroid src="/pf1.webp" caption="that's me! 👍" className="w-[200px] rotate-[3deg]" />
          </div>
        </div>
      </div>

      {/* draggable stickers (desktop) */}
      <div className="hidden md:block">
        <Sticker constraints={area} rotate={6} delay={1.1} className="top-[50%] right-[7%]" label="Polaroid photo of Basant">
          <Polaroid src="/pf1.webp" caption="that's me! 👍" />
        </Sticker>
        <Sticker constraints={area} rotate={-10} delay={1.25} className="top-[47%] right-[27%]" label="React sticker">
          <div className="sticker grid h-20 w-20 place-items-center rounded-full !bg-ink text-[#61dafb]">
            <FaReact className="h-11 w-11 animate-[spin_9s_linear_infinite]" />
          </div>
        </Sticker>
        <Sticker constraints={area} rotate={8} delay={1.35} className="top-[76%] right-[24%]" label="Coffee powered sticker">
          <div className="sticker rounded-full !bg-sun px-4 py-2 font-mono text-sm font-bold">☕ coffee → code</div>
        </Sticker>
        <Sticker constraints={area} rotate={-4} delay={1.45} className="top-[24%] right-[5%]" label="Terminal coding sticker">
          <div className="sticker grid h-14 w-14 place-items-center rounded-2xl !bg-ink text-mint">
            <IoTerminal className="h-7 w-7" />
          </div>
        </Sticker>
        <Sticker constraints={area} rotate={9} delay={1.75} className="top-[64%] right-[36%]" label="Bug fixing sticker">
          <div className="sticker flex items-center gap-2 rounded-full !bg-bubble px-3.5 py-2 font-mono text-xs font-bold">
            <FaBug className="h-4 w-4" /> bugs fixed in 1 day
          </div>
        </Sticker>
        <Sticker constraints={area} rotate={12} delay={1.55} className="top-[29%] right-[17%]" label="Docker sticker">
          <div className="sticker grid h-16 w-16 place-items-center rounded-2xl !bg-sky text-paper">
            <SiDocker className="h-9 w-9" />
          </div>
        </Sticker>
        <Sticker constraints={area} rotate={-7} delay={1.65} className="top-[86%] right-[6%]" label="Idea to product sticker">
          <div className="sticker rounded-md !bg-mint px-3 py-1.5 font-mono text-xs font-bold tracking-widest text-paper uppercase">
            idea → product
          </div>
        </Sticker>

        <motion.p
          className="serif-accent pointer-events-none absolute top-[42%] right-[14%] flex items-center gap-1 text-xl text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          drag to make a mess
          <svg width="40" height="26" viewBox="0 0 40 26" fill="none" aria-hidden="true">
            <path d="M2 4c10 0 22 4 30 16m0 0l-8-2m8 2l1-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </motion.p>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollTo('#about')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-xs tracking-widest text-muted uppercase md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ opacity: { delay: 2.2 }, y: { repeat: Infinity, duration: 2, ease: 'easeInOut' } }}
      >
        scroll <IoArrowDown />
      </motion.button>
    </section>
  );
}
