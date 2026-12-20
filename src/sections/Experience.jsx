import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import clsx from 'clsx';
import { IoAdd, IoCalendarClearOutline, IoLocationOutline } from 'react-icons/io5';
import Reveal from '../components/ui/Reveal';
import { experience } from '../data/portfolio';

function Job({ job, index, open, onToggle }) {
  return (
    <Reveal delay={index * 0.06} className="relative pl-10 md:pl-14">
      {/* node on the timeline */}
      <span
        className={clsx(
          'absolute top-7 left-[5px] h-[15px] w-[15px] rounded-full border-[2.5px] border-ink md:left-[13px]',
          job.current ? 'bg-accent' : 'bg-paper',
        )}
      >
        {job.current && <span className="absolute inset-[-6px] animate-ping rounded-full border-2 border-accent/50" />}
      </span>

      <motion.article
        className={clsx('card overflow-hidden transition-shadow duration-300', open && 'shadow-[5px_5px_0_0_#17130e]')}
        whileHover={{ y: -3 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className="flex w-full items-start justify-between gap-4 p-5 text-left md:p-7"
        >
          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
              <span className="inline-flex items-center gap-1.5"><IoCalendarClearOutline /> {job.duration}</span>
              <span className="inline-flex items-center gap-1.5"><IoLocationOutline /> {job.location}</span>
              {job.current && <span className="rounded-full bg-accent px-2 py-0.5 text-paper">now</span>}
            </div>
            <h3 className="mt-3 text-2xl font-bold tracking-[-0.03em] md:text-3xl">{job.role}</h3>
            <p className="serif-accent mt-1 text-xl text-ink-soft">@ {job.company}</p>
          </div>
          <motion.span
            className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border-[1.5px] border-ink"
            animate={{ rotate: open ? 45 : 0, backgroundColor: open ? '#17130e' : '#fffaf1', color: open ? '#fffaf1' : '#17130e' }}
          >
            <IoAdd className="h-5 w-5" />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="border-t border-dashed border-line px-5 pt-5 pb-6 md:px-7">
                <p className="leading-relaxed text-ink-soft">{job.description}</p>
                <ul className="mt-4 grid gap-2.5">
                  {job.highlights.map((h, i) => (
                    <motion.li
                      key={h}
                      className="flex gap-3 text-[15px]"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.06 }}
                    >
                      <span className="mt-[7px] h-2 w-2 shrink-0 rotate-45 bg-accent" />
                      {h}
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {job.stack.map((s) => <span key={s} className="chip">{s}</span>)}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>
    </Reveal>
  );
}

export default function Experience() {
  const [open, setOpen] = useState(0);
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experience" className="relative py-24 md:py-36">
      <div className="container-x grid gap-12 md:grid-cols-[0.8fr_1.4fr] md:gap-16">
        <div className="md:sticky md:top-28 md:self-start">
          <Reveal><span className="eyebrow">Experience</span></Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title mt-5">
              Where I&apos;ve been <span className="serif-accent text-accent">building</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[36ch] text-ink-soft">
              From data analysis to full-stack production apps. Tap a role to see what I shipped.
            </p>
          </Reveal>
        </div>

        <div ref={listRef} className="relative grid gap-5">
          <div className="absolute top-2 bottom-2 left-[11px] w-[3px] rounded-full bg-line md:left-[19px]" />
          <motion.div
            className="absolute top-2 bottom-2 left-[11px] w-[3px] origin-top rounded-full bg-accent md:left-[19px]"
            style={{ scaleY }}
          />
          {experience.map((job, i) => (
            <Job key={job.company} job={job} index={i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
