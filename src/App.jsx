import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Cursor from './components/ui/Cursor';
import ParachuteBuddy from './components/mascot/ParachuteBuddy';
import Home from './pages/Home';
const NotFound = lazy(() => import('./pages/NotFound'));
import { scrollTo, useSmoothScroll } from './lib/smoothScroll';

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) scrollTo(0, { immediate: true });
  }, [pathname, hash]);
  return null;
}

function Shell() {
  useSmoothScroll();
  return (
    <>
      <ScrollToTopOnRoute />
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <Navbar />
      <Suspense fallback={<div className="min-h-[100svh]" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <ParachuteBuddy />
      <Cursor />
      <div className="grain" aria-hidden="true" />
    </>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Shell />
      </BrowserRouter>
    </HelmetProvider>
  );
}
