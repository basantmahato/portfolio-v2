import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../lib/smoothScroll';
import Reveal from '../components/ui/Reveal';
import { process } from '../data/portfolio';

const colors = ['bg-sun', 'bg-paper', 'bg-accent text-paper', 'bg-ink text-paper', 'bg-mint text-paper'];

/* ---- tiny UI mockups, one per step ---- */
function ListenMock() {
  return (
    <div className="space-y-2 text-[13px]">
      <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-paper px-3 py-2 text-ink shadow-sm">We need users to publish news faster 📰</div>
      <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-ink px-3 py-2 text-paper">Got it. Who publishes, and who reads?</div>
      <div className="w-fit rounded-2xl rounded-bl-sm bg-paper px-3 py-2 text-ink shadow-sm">Publishers & readers!</div>
    </div>
  );
}
function Box({ t, f }) {
  return (
    <div className="rounded-lg border-[1.5px] border-ink bg-paper font-mono text-[11px] text-ink">
      <div className="border-b-[1.5px] border-ink bg-sun px-2 py-1 font-bold">{t}</div>
      {f.map((x) => <div key={x} className="px-2 py-0.5">{x}</div>)}
    </div>
  );
}
function PlanMock() {
  return (
    <div className="relative grid grid-cols-2 gap-6">
      <Box t="User" f={['id', 'role', 'email']} />
      <Box t="Article" f={['id', 'authorId', 'title']} />
      <svg className="absolute top-1/2 left-[45%] w-[10%]" viewBox="0 0 20 10" aria-hidden="true">
        <path d="M0 5h20" stroke="#17130e" strokeWidth="1.5" strokeDasharray="3 2" />
      </svg>
    </div>
  );
}
function BuildMock() {
  return (
    <pre className="overflow-hidden rounded-xl bg-ink p-3 font-mono text-[11.5px] leading-relaxed text-paper/90">
      <span className="text-sun">@Get</span>(<span className="text-bubble">&apos;articles&apos;</span>){'\n'}
      <span className="text-sky">async</span> findAll() {'{'}{'\n'}
      {'  '}<span className="text-sky">return</span> this.svc.list();{'\n'}
      {'}'} <span className="text-paper/40">// ✓ typed, tested</span>
    </pre>
  );
}
function ShipMock() {
  return (
    <div className="rounded-xl border border-paper/20 bg-[#0d0b08] p-3 font-mono text-[11.5px] leading-relaxed">
      <div className="text-paper/50">$ docker compose up -d</div>
      <div className="text-mint">✓ api      started</div>
      <div className="text-mint">✓ web      started</div>
      <div className="text-sun">→ deployed via Dockploy 🚀</div>
    </div>
  );
}
function MonitorMock() {
  return (
    <div className="rounded-xl bg-paper p-3 text-ink">
      <div className="flex items-center justify-between font-mono text-[11px]">
        <span>errors / day</span>
        <span className="rounded bg-mint/15 px-1.5 text-mint">−92%</span>
      </div>
      <svg viewBox="0 0 200 60" className="mt-2 w-full" aria-hidden="true">
        <path d="M0 8 C30 10 40 30 70 32 S110 48 140 52 S180 54 200 55" fill="none" stroke="#13a37f" strokeWidth="3" strokeLinecap="round" />
        <path d="M0 8 C30 10 40 30 70 32 S110 48 140 52 S180 54 200 55 V60 H0Z" fill="#13a37f" opacity="0.12" />
      </svg>
    </div>
  );
}
const mocks = [ListenMock, PlanMock, BuildMock, ShipMock, MonitorMock];

export default function Process() {
  const wrap = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const distance = () => track.current.scrollWidth - window.innerWidth + 48;
        gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrap.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray('.process-card').forEach((card, i) => {
          gsap.from(card, { rotate: i % 2 ? 6 : -6, y: 60, opacity: 0.3, duration: 1, scrollTrigger: { trigger: wrap.current, start: 'top 70%' }, delay: i * 0.08 });
        });
      });
      return () => mm.revert();
    },
    { scope: wrap },
  );

  return (
    <section id="process" ref={wrap} className="relative overflow-hidden bg-cream py-24 min-[900px]:flex min-[900px]:h-[100svh] min-[900px]:flex-col min-[900px]:justify-center min-[900px]:py-0">
      <div className="container-x mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <Reveal><span className="eyebrow">How I work</span></Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title mt-5">
              From first chat <br className="hidden md:block" />to <span className="serif-accent text-accent">production</span>.
            </h2>
          </Reveal>
        </div>
        <p className="max-w-[34ch] text-ink-soft">Five steps I follow on every project, whether it is a landing page or a full-stack mobile app.</p>
      </div>

      <div
        ref={track}
        className="flex flex-col gap-5 px-[clamp(1.1rem,4vw,2.5rem)] min-[900px]:w-max min-[900px]:flex-row min-[900px]:gap-6 min-[900px]:pr-[30vw]"
      >
        {process.map((p, i) => {
          const Mock = mocks[i];
          return (
            <article
              key={p.step}
              className={`process-card card flex shrink-0 flex-col justify-between gap-8 p-6 min-[900px]:h-[440px] min-[900px]:w-[380px] min-[900px]:p-7 ${colors[i]}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm opacity-70">{p.step} / 05</span>
                  <span className="rounded-full border border-current px-2.5 py-0.5 font-mono text-[11px] opacity-80">{p.tag}</span>
                </div>
                <h3 className="mt-6 text-4xl font-bold tracking-[-0.04em] md:text-5xl">{p.title}</h3>
                <p className="mt-3 max-w-[32ch] text-[15px] leading-relaxed opacity-85">{p.text}</p>
              </div>
              <Mock />
            </article>
          );
        })}
      </div>
    </section>
  );
}
