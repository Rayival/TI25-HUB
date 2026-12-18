import { MISI_DATA, VISI_DATA } from '../../data/content';
import { Reveal } from '../ui/Reveal';
import { TornEdge } from '../ui/TornEdge';

export function VisiMisi() {
  return (
    <section id="visi-misi" className="relative overflow-hidden bg-ink text-white">
      {/* Giant Condensed Blue Watermark */}
      <div
        className="pointer-events-none absolute inset-x-0 top-10 flex select-none justify-center overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-display whitespace-nowrap text-[24vw] leading-[0.82] text-cobalt-deep/45 sm:text-[18vw]">
          3S + 1P
        </span>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cobalt-light">
                Arah Gerak &amp; Landasan
              </span>
              <h2 className="mt-2 font-display text-5xl uppercase tracking-tight text-white sm:text-7xl">
                Visi &amp; Misi
              </h2>
            </div>
            <span className="font-editorial text-2xl italic text-zinc-400 sm:text-3xl">
              {VISI_DATA.kode} &bull; {MISI_DATA.kode}
            </span>
          </div>
        </Reveal>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Open Typographic Visi */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="border-l-4 border-cobalt pl-5 sm:pl-7">
                <span className="inline-block rounded-full bg-cobalt px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                  Visi Utama — {VISI_DATA.kode}
                </span>
                <p className="mt-4 font-heading text-xl font-semibold leading-snug text-white sm:text-2xl">
                  &ldquo;{VISI_DATA.statement}&rdquo;
                </p>
              </div>
            </Reveal>

            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {VISI_DATA.pilar.map((pilar, idx) => (
                <Reveal key={pilar.kode} delay={idx * 0.05}>
                  <div className="group flex items-start gap-5 py-5">
                    <span className="font-display text-3xl leading-none text-cobalt-light transition-transform group-hover:scale-110">
                      {pilar.kode}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-white">
                        {pilar.judul}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                        {pilar.deskripsi}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: Tilted White Zine Sheet for Misi */}
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="relative bg-white p-7 text-ink shadow-2xl sm:p-9 lg:rotate-1 lg:transition-transform lg:duration-300 lg:hover:rotate-0">
                {/* Decorative blue corner tape */}
                <div
                  className="absolute -top-3 right-8 h-6 w-20 -rotate-2 bg-cobalt"
                  aria-hidden="true"
                />

                <div className="flex items-end justify-between border-b-2 border-ink pb-4">
                  <div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cobalt">
                      Misi Kepengurusan
                    </span>
                    <h3 className="mt-1 font-display text-4xl uppercase tracking-tight text-ink sm:text-5xl">
                      {MISI_DATA.kode}
                    </h3>
                  </div>
                  <span className="rounded-full bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                    4 Pilar
                  </span>
                </div>

                <div className="mt-2 divide-y divide-ink/15">
                  {MISI_DATA.items.map((item) => (
                    <div key={item.index} className="py-5 last:pb-0">
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-2xl text-cobalt">
                          {item.index}
                        </span>
                        <h4 className="font-heading text-base font-bold text-ink">
                          {item.judul}
                        </h4>
                      </div>
                      <p className="mt-1.5 pl-8 text-sm leading-relaxed text-zinc-700">
                        {item.deskripsi}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <TornEdge topColor="ink" bottomColor="paper" halftone />
    </section>
  );
}
