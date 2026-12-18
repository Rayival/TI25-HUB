import { useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MapPin } from 'lucide-react';
import { GALERI_LIST } from '../../data/galeri';
import { cn } from '../../lib/utils';
import { Modal } from '../ui/Modal';
import { Reveal } from '../ui/Reveal';
import { TornEdge } from '../ui/TornEdge';

const TILT_CLASSES = [
  'md:-rotate-2',
  'md:rotate-1 md:translate-y-4',
  'md:-rotate-1',
  'md:rotate-2',
  'md:-rotate-1 md:translate-y-3',
  'md:rotate-1',
];

export function Galeri() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const activeItem = selectedIndex !== null ? GALERI_LIST[selectedIndex] : null;

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? GALERI_LIST.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === GALERI_LIST.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <section id="galeri" className="relative overflow-hidden bg-paper text-ink">
      {/* Subtle Light Halftone Backdrop */}
      <div
        className="halftone-light pointer-events-none absolute inset-x-0 top-0 h-44 opacity-60"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-14 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b-2 border-ink pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cobalt">
                Arsip Kegiatan
              </span>
              <h2 className="mt-2 font-display text-5xl uppercase tracking-tight text-ink sm:text-6xl">
                Galeri Dokumentasi
              </h2>
            </div>
            <p className="font-editorial text-2xl italic text-cobalt">
              Capture the Moment — TI-UNPER &apos;25
            </p>
          </div>
        </Reveal>

        {/* Sticker-Cutout Collage Grid (Inspired by Reference 2) */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {GALERI_LIST.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  'group sticker-frame relative block w-full text-left transition-all duration-300 hover:z-10 hover:rotate-0 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt',
                  TILT_CLASSES[idx % TILT_CLASSES.length],
                )}
              >
                {/* Pill Tag Connected to Frame */}
                <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-paper px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                    <MapPin className="h-3 w-3 text-cobalt" />
                    {item.tanggal}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cobalt">
                    {item.kategori}
                  </span>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
                  <img
                    src={item.image}
                    alt={item.judul}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute right-3 top-3 rounded-full bg-white p-2 text-ink opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </div>
                </div>

                <div className="px-1.5 pb-1.5 pt-3">
                  <h3 className="font-heading text-base font-bold text-ink transition-colors group-hover:text-cobalt">
                    {item.judul}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-zinc-600">
                    {item.lokasi}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <Modal
        isOpen={Boolean(activeItem)}
        onClose={() => setSelectedIndex(null)}
        subtitle={activeItem ? `${activeItem.kategori} • ${activeItem.tanggal}` : ''}
        title={activeItem?.judul}
        maxWidth="max-w-3xl"
      >
        {activeItem && (
          <div className="space-y-5">
            <div className="overflow-hidden border border-white/15 bg-ink">
              <img
                src={activeItem.image}
                alt={activeItem.judul}
                className="max-h-[65vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {activeItem.deskripsi}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-400">
                  <span>{activeItem.tanggal}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-cobalt-light" />
                    {activeItem.lokasi}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="rounded-full border border-white/15 bg-ink p-2.5 text-zinc-200 transition-colors hover:border-cobalt-light hover:text-white"
                  aria-label="Dokumentasi sebelumnya"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-full border border-white/15 bg-ink p-2.5 text-zinc-200 transition-colors hover:border-cobalt-light hover:text-white"
                  aria-label="Dokumentasi berikutnya"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <TornEdge topColor="paper" bottomColor="ink" />
    </section>
  );
}
