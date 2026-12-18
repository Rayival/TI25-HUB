import { Calendar, MapPin } from 'lucide-react';
import { PROKER_LIST } from '../../data/proker';
import { cn } from '../../lib/utils';
import { Badge } from '../ui/Badge';
import { Reveal } from '../ui/Reveal';
import { TornEdge } from '../ui/TornEdge';

export function Proker() {
  return (
    <section id="proker" className="relative overflow-hidden bg-ink text-white">
      {/* Giant Condensed Blue Background Watermark */}
      <div
        className="pointer-events-none absolute inset-x-0 top-24 flex select-none justify-center overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-display whitespace-nowrap text-[20vw] leading-[0.82] text-cobalt-deep/50 sm:text-[16vw]">
          PROGRAM KERJA
        </span>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cobalt-light">
                Agenda &amp; Realisasi
              </span>
              <h2 className="mt-2 font-display text-5xl uppercase tracking-tight text-white sm:text-7xl">
                Timeline Proker
              </h2>
            </div>
            <p className="font-editorial text-xl italic text-zinc-400 sm:text-2xl">
              Rekam Jejak Agenda Angkatan TI-UNPER &apos;25
            </p>
          </div>
        </Reveal>

        {/* Central Vertical White Spine Timeline */}
        <div className="relative mt-16">
          {/* Vertical Spine */}
          <div
            className="absolute bottom-0 left-4 top-0 w-0.5 bg-white/80 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-14">
            {PROKER_LIST.map((item, idx) => {
              const isLeft = idx % 2 === 0;

              return (
                <Reveal key={item.id} delay={idx * 0.05}>
                  <div className="relative grid grid-cols-1 items-center md:grid-cols-2">
                    {/* Spine Node Circle */}
                    <span
                      className="absolute left-4 top-2 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-ink bg-white md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                      aria-hidden="true"
                    />

                    {/* Horizontal Connector Bar (Desktop) */}
                    <span
                      className={cn(
                        'pointer-events-none absolute top-1/2 hidden h-0.5 w-8 -translate-y-1/2 bg-white/75 md:block',
                        isLeft ? 'right-1/2' : 'left-1/2',
                      )}
                      aria-hidden="true"
                    />

                    {/* Content Block */}
                    <div
                      className={cn(
                        'pl-10 md:pl-0',
                        isLeft
                          ? 'md:col-start-1 md:pr-12 md:text-right'
                          : 'md:col-start-2 md:pl-12 md:text-left',
                      )}
                    >
                      <div
                        className={cn(
                          'flex flex-wrap items-center gap-2.5',
                          isLeft ? 'md:justify-end' : 'md:justify-start',
                        )}
                      >
                        <span className="font-display text-2xl leading-none text-cobalt-light">
                          {item.urutan}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-cobalt-light">
                          <Calendar className="h-3.5 w-3.5" />
                          {item.tanggal}
                        </span>
                        <Badge variant="blue">{item.semester}</Badge>
                      </div>

                      <h3 className="mt-3 font-heading text-xl font-bold text-white sm:text-2xl">
                        {item.judul}
                      </h3>

                      <div
                        className={cn(
                          'mt-2 flex items-center gap-1.5 font-mono text-xs text-zinc-300',
                          isLeft ? 'md:justify-end' : 'md:justify-start',
                        )}
                      >
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-cobalt-light" />
                        <span>{item.lokasi}</span>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {item.deskripsi}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      <TornEdge topColor="ink" bottomColor="paper" halftone />
    </section>
  );
}
