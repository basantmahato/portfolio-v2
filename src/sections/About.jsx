import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../lib/smoothScroll';
import CountUp from '../components/ui/CountUp';
import Reveal from '../components/ui/Reveal';
import { profile, stats } from '../data/portfolio';

function TiltPhoto() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 180, damping: 18 });
  const glare = useTransform(
    mx,
    [-0.5, 0.5],
    ['radial-gradient(circle at 0% 20%, rgba(255,255,255,0.55), transparent 55%)', 'radial-gradient(circle at 100% 20%, rgba(255,255,255,0.55), transparent 55%)'],
  );

  return (
    <div className="[perspective:900px]">
      <motion.figure
        className="sticker relative mx-auto w-full max-w-[340px] rotate-[-3deg] bg-paper p-3 pb-4"
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
        }}
      >
        <span className="absolute -top-3 left-6 h-6 w-20 rotate-[-8deg] bg-bubble/70" />
        <span className="absolute -top-2 right-6 h-6 w-14 rotate-[10deg] bg-sky/40" />
        <div className="relative overflow-hidden rounded-lg">
          <img src="/pf3.webp" alt="Basant sitting by the sea at sunset, city skyline in the distance" className="aspect-[4/5] w-full object-cover" loading="lazy" />
          <motion.div
            className="pointer-events-none absolute inset-0 mix-blend-soft-light"
            style={{ background: glare }}
          />
        </div>
        <figcaption className="serif-accent mt-3 flex items-center justify-between px-1 text-xl">
          that's me too!👍 <span className="font-mono text-xs not-italic text-muted">Mumbai, IN</span>
        </figcaption>
      </motion.figure>
    </div>
  );
}

export default function About() {
  const textRef = useRef(null);

  useGSAP(
    () => {
      const words = textRef.current.querySelectorAll('.w');
      gsap.fromTo(
        words,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: { trigger: textRef.current, start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      );
    },
    { scope: textRef },
  );

  return (
    <section id="about" className="relative py-24 md:py-36">
      <div className="container-x grid items-start gap-14 md:grid-cols-[1.35fr_1fr] md:gap-20">
        <div>
          <Reveal>
            <span className="eyebrow">About me</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title mt-5">
              Hi, I&apos;m Basant. I turn ideas into <span className="serif-accent text-accent">shipped</span> products.
            </h2>
          </Reveal>

          <p ref={textRef} className="mt-10 text-xl leading-[1.55] font-medium tracking-[-0.01em] md:text-[1.6rem]">
            {profile.bio.split(' ').map((w, i) => (
              <span key={i} className="w">
                {w}{' '}
              </span>
            ))}
          </p>

          <div className="mt-12 grid grid-cols-3 gap-3 md:gap-5">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <motion.div
                  className="card h-full p-4 md:p-6"
                  style={{ rotate: [-1.5, 1, -0.5][i] }}
                  whileHover={{ rotate: 0, y: -6, boxShadow: '5px 5px 0 0 #17130e' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                >
                  <div className="text-[clamp(1.8rem,5vw,3.4rem)] leading-none font-bold tracking-[-0.04em]">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-2 text-xs text-muted md:text-sm">{s.label}</div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.15} className="md:sticky md:top-28">
          <TiltPhoto />
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {['MERN', 'Next.js', 'NestJS', 'React Native', 'PostgreSQL', 'Docker'].map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
