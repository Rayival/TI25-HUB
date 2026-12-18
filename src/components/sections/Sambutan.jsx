import { Quote } from 'lucide-react';
import { SAMBUTAN_PIMPINAN, TENTANG_KEPENGURUSAN } from '../../data/content';
import { Reveal } from '../ui/Reveal';
import { TornEdge } from '../ui/TornEdge';

export function Sambutan() {
  return (
    <section id="tentang" className="relative bg-paper text-ink">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
        {/* Top Magazine Intro */}
        <Reveal>
          <div className="grid items-start gap-8 border-b-2 border-ink pb-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white">
                  Profil Angkatan
                </span>
                <span className="font-editorial text-2xl italic text-cobalt">
                  Mengenal Kepengurusan
                </span>
              </div>
              <h2 className="mt-4 font-display text-5xl uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">
                {TENTANG_KEPENGURUSAN.judul}
              </h2>
            </div>

            <div className="lg:col-span-7 lg:pt-2">
              <p className="text-base leading-relaxed text-zinc-700 sm:text-xl sm:leading-relaxed">
                {TENTANG_KEPENGURUSAN.deskripsi}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Sambutan Pimpinan — Open Magazine Spread (No Enclosed Boxes) */}
        <div className="pt-14">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cobalt">
                Sambutan Pimpinan Angkatan
              </span>
              <span className="font-editorial text-xl italic text-zinc-500">
                Suara Koordinasi &amp; Amanah
              </span>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
            {SAMBUTAN_PIMPINAN.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.1}>
                <article className="relative flex h-full flex-col justify-between border-l-4 border-cobalt pl-6 sm:pl-8">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-ink/20 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">
                        {item.kode}
                      </span>
                      <Quote className="h-7 w-7 text-cobalt/30" aria-hidden="true" />
                    </div>

                    <blockquote className="mt-5 font-heading text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl">
                      &ldquo;{item.kutipan}&rdquo;
                    </blockquote>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
                      {item.pesan}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-ink/15 pt-5">
                    <div>
                      <p className="font-heading text-lg font-bold text-ink">{item.nama}</p>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cobalt">
                        {item.jabatan}
                      </p>
                    </div>
                    <span className="font-display text-3xl text-ink/15">
                      0{idx + 1}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Torn Paper Transition Back to Deep Black */}
      <TornEdge topColor="paper" bottomColor="ink" flip halftone />
    </section>
  );
}
