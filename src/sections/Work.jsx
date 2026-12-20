import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import clsx from 'clsx';
import { FaGithub } from 'react-icons/fa';
import { IoArrowForward } from 'react-icons/io5';
import Reveal from '../components/ui/Reveal';
import Magnetic from '../components/ui/Magnetic';
import { projectFilters, projects } from '../data/portfolio';
import { say } from '../components/mascot/buddyBus';

function BrowserFrame({ project }) {
  return (
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-label="Open ↗"
      className="group/frame block overflow-hidden rounded-[20px] border-[1.5px] border-ink"
      style={{ backgroundColor: project.color }}
      aria-label={`Open ${project.title} live site`}
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} on desktop and mobile`}
          loading="lazy"
          width="1800"
          height="1013"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover/frame:scale-[1.04]"
        />
      </div>
    </a>
  );
}

function ProjectCard({ project, index }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 200, damping: 24 }}
      className={clsx('group', index % 2 === 1 && 'md:mt-24')}
      onHoverStart={() => index === 0 && say('ooh, my favourite one 👀', 1800)}
    >
      <motion.div whileHover={{ rotate: index % 2 ? 0.8 : -0.8 }} transition={{ type: 'spring', stiffness: 200, damping: 16 }}>
        <BrowserFrame project={project} />
      </motion.div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs text-muted">
            <span>0{index + 1}</span>
            <span className="h-px w-6 bg-muted" />
            <span>{project.year}</span>
          </div>
          <h3 className="mt-2 text-3xl font-bold tracking-[-0.04em] md:text-4xl">{project.title}</h3>
        </div>
        <div className="flex shrink-0 gap-2 pt-1">
          <Magnetic strength={0.4}>
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-ink bg-paper transition-colors hover:bg-ink hover:text-paper"
              aria-label={`${project.title} on GitHub`}
            >
              <FaGithub />
            </a>
          </Magnetic>
          <Magnetic strength={0.4}>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-ink bg-ink text-paper transition-colors hover:border-accent hover:bg-accent"
              aria-label={`Visit ${project.title}`}
            >
              <IoArrowForward className="-rotate-45 transition-transform duration-300 group-hover:rotate-0" />
            </a>
          </Magnetic>
        </div>
      </div>
      <p className="mt-3 max-w-[52ch] leading-relaxed text-ink-soft">{project.blurb}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((t) => <span key={t} className="chip">{t}</span>)}
      </div>
    </motion.article>
  );
}

export default function Work() {
  const [filter, setFilter] = useState('All');
  const list = filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="work" className="relative border-t-[1.5px] border-ink bg-paper py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal><span className="eyebrow">Selected work</span></Reveal>
            <Reveal delay={0.05}>
              <h2 className="section-title mt-5">
                Things I&apos;ve <span className="serif-accent text-accent">shipped</span>.
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-1.5 rounded-full border-[1.5px] border-ink bg-cream p-1.5" role="tablist" aria-label="Filter projects">
              {projectFilters.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={clsx('relative rounded-full px-4 py-2 text-sm font-semibold transition-colors', filter === f ? 'text-paper' : 'text-ink-soft hover:text-ink')}
                >
                  {filter === f && (
                    <motion.span layoutId="work-filter" className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                  )}
                  <span className="relative">{f}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-20 flex justify-center">
          <a href="https://github.com/basantmahato" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <FaGithub /> More on GitHub
          </a>
        </Reveal>
      </div>
    </section>
  );
}
