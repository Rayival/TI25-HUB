import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { Aspirasi } from './components/sections/Aspirasi';
import { Galeri } from './components/sections/Galeri';
import { Hero } from './components/sections/Hero';
import { Kelas } from './components/sections/Kelas';
import { Nilai } from './components/sections/Nilai';
import { ProjectAngkatan } from './components/sections/ProjectAngkatan';
import { Proker } from './components/sections/Proker';
import { Sambutan } from './components/sections/Sambutan';
import { Struktur } from './components/sections/Struktur';
import { VisiMisi } from './components/sections/VisiMisi';

export default function App() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((event, href) => {
    if (!href || !href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-ink text-white">
      <Navbar onNavigate={handleNavigate} />

      <main>
        <Hero onNavigate={handleNavigate} />
        <Sambutan />
        <VisiMisi />
        <Nilai />
        <Struktur />
        <Kelas />
        <Proker />
        <Galeri />
        <ProjectAngkatan />
        <Aspirasi />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
