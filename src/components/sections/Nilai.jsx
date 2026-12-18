import { NILAI_KEPENGURUSAN } from '../../data/content';
import { Reveal } from '../ui/Reveal';
import { TornEdge } from '../ui/TornEdge';

export function Nilai() {
  return (
    <section id="nilai" className="relative bg-paper text-ink">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b-2 border-ink pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cobalt">
                Prinsip &amp; Etika Kerja
              </span>
              <h2 className="mt-2 font-display text-5xl uppercase tracking-tight text-ink sm:text-6xl">
                10 Nilai Kepengurusan
              </h2>
            </div>
            <p className="max-w-sm font-editorial text-xl italic text-zinc-600">
              Komitmen etika kerja dan solidaritas seluruh pengurus TI UNPER 2025.
            </p>
          </div>
        </Reveal>

        {/* Open Typographic 2-Col Index (No Enclosed Cards) */}
        <div className="grid grid-cols-1 divide-y divide-ink/15 border-b border-ink/15 md:grid-cols-2 md:gap-x-12">
          {NILAI_KEPENGURUSAN.map((nilai, idx) => (
            <Reveal key={nilai.nomor} delay={idx * 0.03}>
              <div className="group flex items-baseline gap-5 py-6 transition-colors">
                <span className="font-display text-3xl leading-none text-zinc-300 transition-colors group-hover:text-cobalt">
                  {nilai.nomor}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-ink transition-colors group-hover:text-cobalt">
                    {nilai.judul}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                    {nilai.deskripsi}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <TornEdge topColor="paper" bottomColor="ink" flip />
    </section>
  );
}
