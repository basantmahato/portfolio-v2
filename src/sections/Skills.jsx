import { motion } from 'motion/react';
import Reveal from '../components/ui/Reveal';
import { skills } from '../data/portfolio';

const accents = ['#ff5a1f', '#2f6bff', '#13a37f'];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal><span className="eyebrow">Toolbox</span></Reveal>
            <Reveal delay={0.05}>
              <h2 className="section-title mt-5">
                The stack I <span className="serif-accent text-accent">reach for</span>.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[34ch] text-ink-soft">Hover the tiles. They&apos;re a little wobbly, like every good side project.</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {skills.map((cat, ci) => (
            <Reveal key={cat.title} delay={ci * 0.08} className="h-full">
              <div className="card h-full p-5 md:p-7">
                <h3 className="text-xl font-bold tracking-[-0.02em]">{cat.title}</h3>
                <ul className="mt-6 grid grid-cols-3 gap-2.5">
                  {cat.items.map((s, i) => (
                    <motion.li
                      key={s.name}
                      className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-line bg-cream p-2 text-center"
                      initial={{ opacity: 0, scale: 0.6 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 + i * 0.04 }}
                      whileHover={{
                        rotate: [0, -8, 6, -3, 0],
                        scale: 1.08,
                        backgroundColor: accents[ci],
                        color: '#fffaf1',
                        borderColor: '#17130e',
                        transition: { duration: 0.5 },
                      }}
                    >
                      <s.icon className="h-7 w-7 md:h-8 md:w-8" aria-hidden="true" />
                      <span className="text-[11px] leading-tight font-semibold md:text-xs">{s.name}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
