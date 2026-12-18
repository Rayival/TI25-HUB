import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Compass, Users } from 'lucide-react';
import { SITE_META } from '../../data/content';
import { Button } from '../ui/Button';
import { TornEdge } from '../ui/TornEdge';

export function Hero({ onNavigate }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="beranda" ref={heroRef} className="relative overflow-hidden bg-ink text-white">
      {/* Giant Condensed Blue Background Watermark */}
      <div
        className="pointer-events-none absolute inset-x-0 top-6 flex select-none justify-center overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-display whitespace-nowrap text-[22vw] leading-[0.82] tracking-tight text-cobalt-deep/55 sm:text-[18vw]">
          INFORMATIKA 25
        </span>
      </div>

      {/* Halftone Dot Accent */}
      <div
        className="halftone-blue pointer-events-none absolute right-0 top-0 h-80 w-80 opacity-45"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Poster Copy */}
          <div className="lg:col-span-7">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-1.5 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-cobalt" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-200 sm:text-[11px]">
                Universitas Perjuangan Tasikmalaya • FT
              </span>
            </div>

            <h1 className="hero-stagger mt-6 font-display text-6xl uppercase leading-[0.9] tracking-tight text-white sm:text-8xl lg:text-[6.2rem]">
              Teknik
              <span className="block text-cobalt-light">Informatika</span>
            </h1>

            <div className="hero-stagger mt-3 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <span className="font-editorial text-3xl italic text-white sm:text-4xl">
                Angkatan 2025 —
              </span>
              <span className="inline-block rounded-2xl bg-white px-4 py-1.5 font-mono text-[11px] font-semibold uppercase leading-snug tracking-[0.14em] text-ink sm:rounded-full sm:text-xs">
                {SITE_META.tagline}
              </span>
            </div>

            <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Pusat informasi, koordinasi, dan komunikasi satu pintu bagi mahasiswa Kelas A–E. Digerakkan oleh visi{' '}
              <span className="font-semibold text-white">3S + 1P</span> dan semangat{' '}
              <span className="font-semibold text-cobalt-light">Teknik 4 Jari</span>.
            </p>

            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-3.5">
              <Button
                href="#struktur"
                onClick={(e) => onNavigate && onNavigate(e, '#struktur')}
                variant="primary"
                size="lg"
              >
                <Users className="h-4 w-4" />
                Struktur Organisasi
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                href="#kelas"
                onClick={(e) => onNavigate && onNavigate(e, '#kelas')}
                variant="white"
                size="lg"
              >
                <Compass className="h-4 w-4 text-cobalt" />
                Direktori Kelas
              </Button>
            </div>
          </div>

          {/* Right Official Logo Focal Composition */}
          <div className="hero-stagger relative flex flex-col items-center lg:col-span-5">
            <div className="relative flex items-center justify-center">
              {/* Outer Editorial Ring */}
              <div
                className="absolute h-72 w-72 rounded-full border border-dashed border-cobalt/45 sm:h-80 sm:w-80"
                aria-hidden="true"
              />
              <div
                className="absolute h-60 w-60 rounded-full border border-white/10 sm:h-68 sm:w-68"
                aria-hidden="true"
              />

              {/* Logo Surface */}
              <div className="relative z-10 flex h-56 w-56 items-center justify-center overflow-hidden rounded-full bg-black p-4 shadow-2xl sm:h-64 sm:w-64">
                <img
                  src="/logo-ti25.jpg"
                  alt="Logo Resmi Teknik Informatika UNPER 2025"
                  className="h-full w-full object-contain mix-blend-screen"
                />
              </div>
            </div>

            {/* Connected Pill Stat Tags (Inspired by Reference 2) */}
            <div className="mt-8 flex w-full max-w-md flex-wrap items-center justify-center gap-3">
              {SITE_META.metrics.map((metric) => (
                <div
                  key={metric.value}
                  className="flex items-center gap-2 rounded-full border border-white/20 bg-ink-soft/90 px-4 py-1.5 backdrop-blur-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cobalt-light" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Torn Paper Transition into White Band */}
      <TornEdge topColor="ink" bottomColor="paper" halftone />
    </section>
  );
}
