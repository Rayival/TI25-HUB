import { Clock, UserCheck } from 'lucide-react';
import { KELAS_LIST } from '../../data/kelas';
import { Reveal } from '../ui/Reveal';
import { TornEdge } from '../ui/TornEdge';

export function Kelas() {
  return (
    <section id="kelas" className="relative bg-paper text-ink">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b-2 border-ink pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cobalt">
                Rombongan Belajar
              </span>
              <h2 className="mt-2 font-display text-5xl uppercase tracking-tight text-ink sm:text-6xl">
                Direktori Kelas A – E
              </h2>
            </div>
            <p className="max-w-sm font-editorial text-xl italic text-zinc-600">
              Koordinator kelas dan tautan portal resmi di lingkungan TI UNPER 2025.
            </p>
          </div>
        </Reveal>

        {/* Full-Width Interactive Editorial Index Rows */}
        <div className="divide-y divide-ink/15 border-b border-ink/15">
          {KELAS_LIST.map((kelas, idx) => (
            <Reveal key={kelas.id} delay={idx * 0.04}>
              <article className="group grid grid-cols-1 items-center gap-5 px-2 py-7 transition-colors duration-200 hover:bg-ink hover:px-5 hover:text-white lg:grid-cols-12">
                {/* Class Code + Active Indicator */}
                <div className="flex items-center gap-3 lg:col-span-2">
                  <span className="font-display text-3xl tracking-wide text-cobalt group-hover:text-cobalt-light">
                    {kelas.kode}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full bg-emerald-active"
                    title={kelas.status}
                    aria-hidden="true"
                  />
                </div>

                {/* Class Name + Description */}
                <div className="lg:col-span-5">
                  <h3 className="font-heading text-2xl font-bold tracking-tight">
                    {kelas.nama}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600 group-hover:text-zinc-300">
                    {kelas.deskripsi}
                  </p>
                </div>

                {/* Ketua Kelas */}
                <div className="flex items-center gap-2 text-xs text-zinc-700 group-hover:text-zinc-300 lg:col-span-2">
                  <UserCheck className="h-4 w-4 shrink-0 text-cobalt group-hover:text-cobalt-light" />
                  <span>{kelas.ketuaKelas}</span>
                </div>

                {/* Portal Status */}
                <div className="flex lg:col-span-3 lg:justify-end">
                  <span className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500 group-hover:border-white/20 group-hover:text-zinc-300">
                    <Clock className="h-3.5 w-3.5 text-cobalt group-hover:text-cobalt-light" />
                    Portal akan segera hadir
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <TornEdge topColor="paper" bottomColor="ink" flip halftone />
    </section>
  );
}
