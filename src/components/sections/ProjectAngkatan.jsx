import { Clock, ShieldCheck, Wallet } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

export function ProjectAngkatan() {
  return (
    <section
      id="project"
      className="relative overflow-hidden border-b border-white/10 bg-ink py-20 text-white sm:py-24"
    >
      {/* Giant Condensed Blue Watermark */}
      <div
        className="pointer-events-none absolute inset-x-0 top-10 flex select-none justify-center overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-display whitespace-nowrap text-[22vw] leading-[0.82] text-cobalt-deep/45 sm:text-[17vw]">
          PROJECT
        </span>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cobalt-light">
                Project Angkatan
              </span>
              <h2 className="mt-2 font-display text-5xl uppercase tracking-tight text-white sm:text-6xl">
                Inisiatif Selanjutnya
              </h2>
            </div>
            <p className="max-w-md font-editorial text-xl italic text-zinc-400 sm:text-2xl">
              Pengembangan ekosistem digital TI UNPER 2025 pada pembaruan berikutnya.
            </p>
          </div>
        </Reveal>

        {/* Single Highlighted Editorial Feature Card */}
        <Reveal delay={0.08}>
          <article className="relative mt-12 bg-white p-7 text-ink shadow-2xl sm:p-10">
            <div
              className="absolute -top-3 right-8 h-6 w-28 -rotate-1 bg-cobalt"
              aria-hidden="true"
            />

            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cobalt px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                    <Clock className="h-3 w-3" />
                    Next Update
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
                    <ShieldCheck className="h-3 w-3 text-cobalt" />
                    Akuntabilitas Publik
                  </span>
                </div>

                <h3 className="mt-5 font-display text-4xl uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
                  Sistem Transparansi Keuangan TI &apos;25
                </h3>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-700 sm:text-base">
                  Platform pencatatan kas angkatan, rincian pemasukan dan pengeluaran program kerja, serta laporan arus dana terbuka yang dapat dipantau langsung oleh seluruh mahasiswa Teknik Informatika 2025.
                </p>
              </div>

              <div className="flex flex-col items-start justify-between gap-4 border-t-2 border-ink pt-6 lg:col-span-4 lg:border-l-2 lg:border-t-0 lg:pl-8 lg:pt-0">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white">
                  <Wallet className="h-6 w-6 text-cobalt-light" aria-hidden="true" />
                </div>

                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-cobalt">
                    Status Pengembangan
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-ink">
                    Direncanakan untuk V2
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                    Dikelola bersama Bendahara 1 &amp; Bendahara 2 BPH TI-UNPER &apos;25.
                  </p>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
