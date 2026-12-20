import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { IoCheckmark, IoCopyOutline, IoLocationOutline, IoMailOutline } from 'react-icons/io5';
import Magnetic from '../components/ui/Magnetic';
import Reveal from '../components/ui/Reveal';
import { profile } from '../data/portfolio';
import { say } from '../components/mascot/buddyBus';

const fmtTime = () =>
  new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: profile.timezone }).format(new Date());

function LocalTime() {
  const [time, setTime] = useState(fmtTime);
  useEffect(() => {
    const t = setInterval(() => setTime(fmtTime()), 15000);
    return () => clearInterval(t);
  }, []);
  return <span>{time} IST</span>;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async (e) => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      window.location.href = `mailto:${profile.email}`;
      return;
    }
    setCopied(true);
    const r = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 90,
      spread: 80,
      startVelocity: 38,
      origin: { x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight },
      colors: ['#ff5a1f', '#ffd23f', '#2f6bff', '#13a37f', '#ff8fb1', '#fffaf1'],
      disableForReducedMotion: true,
    });
    say('yay! talk soon ✉️');
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="relative px-3 pb-3 md:px-6 md:pb-6">
      <div className="relative overflow-hidden rounded-[28px] bg-ink px-5 py-20 text-paper md:rounded-[40px] md:px-12 md:py-32">
        <div className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-accent/25 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full bg-sky/20 blur-[100px]" />

        <div className="relative mx-auto max-w-[1100px]">
          <Reveal>
            <span className="eyebrow !text-paper/60">Contact</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 text-[clamp(2.8rem,8.5vw,7.5rem)] leading-[0.92] font-bold tracking-[-0.05em]">
              Let&apos;s build <br />
              something <span className="serif-accent text-accent">great</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[48ch] text-lg text-paper/70">
              I&apos;m open to full-time roles and freelance projects. Got an idea, a bug, or a product to ship? My inbox is open.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-12">
            <button
              type="button"
              onClick={copy}
              data-cursor-label={copied ? 'Copied!' : 'Copy'}
              className="group relative flex w-full items-center justify-between gap-4 rounded-[22px] border-[1.5px] border-paper/25 px-5 py-6 text-left transition-colors hover:border-accent hover:bg-paper/5 md:px-8 md:py-8"
            >
              <span className="min-w-0">
                <span className="block font-mono text-xs tracking-widest text-paper/50 uppercase">Click to copy my email</span>
                <span className="mt-2 block truncate text-[clamp(1.15rem,3.6vw,2.6rem)] font-semibold tracking-[-0.03em]">{profile.email}</span>
              </span>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paper text-ink transition-transform duration-300 group-hover:scale-110 md:h-16 md:w-16">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'ok' : 'copy'}
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 90 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                  >
                    {copied ? <IoCheckmark className="h-6 w-6 text-mint" /> : <IoCopyOutline className="h-6 w-6" />}
                  </motion.span>
                </AnimatePresence>
              </span>
            </button>
          </Reveal>

          <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href={`mailto:${profile.email}`} className="btn border-accent bg-accent text-paper hover:bg-paper hover:text-ink">
                <IoMailOutline /> Send an email
              </a>
            </Magnetic>
            <div className="flex gap-2 md:ml-auto">
              {profile.socials.map(({ label, href, icon: Icon }) => (
                <Magnetic key={label} strength={0.5}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-12 w-12 place-items-center rounded-full border-[1.5px] border-paper/30 transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </Magnetic>
              ))}
            </div>
          </Reveal>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-6 font-mono text-xs text-paper/50">
            <span className="flex items-center gap-2"><IoLocationOutline className="h-4 w-4 text-accent" aria-hidden="true" /> Based in {profile.location}</span>
            <span>Local time · <LocalTime /></span>
          </div>
        </div>

        <AnimatePresence>
          {copied && (
            <motion.div
              role="status"
              className="fixed bottom-24 left-1/2 z-[90] -translate-x-1/2 rounded-full border-[1.5px] border-ink bg-sun px-5 py-2.5 text-sm font-bold text-ink shadow-[3px_3px_0_0_#17130e]"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
            >
              Email copied to clipboard ✨
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
