import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SEO from '../components/SEO';
import Marquee from '../components/ui/Marquee';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Process from '../sections/Process';
import Experience from '../sections/Experience';
import Work from '../sections/Work';
import Skills from '../sections/Skills';
import Contact from '../sections/Contact';
import Footer from '../sections/Footer';
import { marquee } from '../data/portfolio';
import { scrollTo, ScrollTrigger } from '../lib/smoothScroll';

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    // refresh pinned sections once fonts & images settle
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    let t;
    if (hash) t = setTimeout(() => scrollTo(hash), 350);
    return () => {
      window.removeEventListener('load', refresh);
      clearTimeout(t);
    };
  }, [hash]);

  return (
    <>
      <SEO />
      <main>
        <Hero />
        <div className="relative z-10 -my-2 rotate-[-2deg] border-y-[1.5px] border-ink bg-ink py-4 text-[clamp(1.6rem,4vw,3.2rem)] font-bold tracking-[-0.03em] text-paper md:py-6">
          <Marquee items={marquee} />
        </div>
        <About />
        <Process />
        <Experience />
        <Work />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
