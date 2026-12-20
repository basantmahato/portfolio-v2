import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import clsx from 'clsx';
import { IoArrowDown } from 'react-icons/io5';
import { scrollTo } from '../lib/smoothScroll';

const links = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(!open && y > prev && y > 260);
  });

  useEffect(() => {
    if (pathname !== '/') return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    if (pathname !== '/') navigate(`/#${id}`);
    else scrollTo(`#${id}`);
  };

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-5"
      animate={{ y: hidden ? '-130%' : '0%' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav
        className={clsx(
          'relative flex w-full max-w-[880px] items-center justify-between gap-3 rounded-full border-[1.5px] border-ink py-2 pr-2 pl-4 transition-[background,box-shadow] duration-300',
          scrolled ? 'bg-paper/85 shadow-[3px_3px_0_0_#17130e] backdrop-blur-md' : 'bg-paper/60 backdrop-blur-sm',
        )}
        aria-label="Main"
      >
        <Link
          to="/"
          onClick={(e) => {
            if (pathname === '/') {
              e.preventDefault();
              scrollTo(0);
            }
          }}
          className="group flex items-center gap-2 font-semibold tracking-tight"
        >
          <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-accent text-[17px] leading-none font-extrabold text-paper transition-transform duration-300 group-hover:rotate-[-12deg]" aria-hidden="true">
            @
          </span>
          <span>
            basant<span className="text-accent">.</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`/#${id}`}
                onClick={go(id)}
                className={clsx(
                  'relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                  active === id ? 'text-paper' : 'text-ink-soft hover:text-ink',
                )}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="/#contact" onClick={go('contact')} className="btn btn-primary !px-4 !py-2 text-sm">
            Contact <IoArrowDown className="-rotate-90" />
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-ink md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-4">
              <span className={clsx('absolute left-0 h-[2px] w-4 bg-ink transition-all', open ? 'top-[5px] rotate-45' : 'top-0')} />
              <span className={clsx('absolute left-0 h-[2px] w-4 bg-ink transition-all', open ? 'top-[5px] -rotate-45' : 'top-[10px]')} />
            </span>
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.ul
              className="card absolute top-[calc(100%+10px)] right-0 left-0 flex flex-col p-2 md:hidden"
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              {links.map(({ id, label }, i) => (
                <motion.li key={id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <a href={`/#${id}`} onClick={go(id)} className="flex items-center justify-between rounded-2xl px-4 py-3 text-lg font-semibold hover:bg-cream">
                    {label} <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
