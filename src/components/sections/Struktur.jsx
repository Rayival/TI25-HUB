import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, ChevronRight, FileText } from 'lucide-react';
import { DIVISI_META, DIVISI_TABS, PENGURUS_LIST } from '../../data/pengurus';
import { TUPOKSI_MAP } from '../../data/tupoksi';
import { cn } from '../../lib/utils';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { Reveal } from '../ui/Reveal';
import { TornEdge } from '../ui/TornEdge';

function HierarchyNode({ label, sublabel, code, onClick, highlight = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group flex w-full flex-col items-start border-l-2 px-4 py-3 text-left transition-all duration-200',
        highlight
          ? 'border-cobalt bg-cobalt/15 hover:bg-cobalt/25'
          : 'border-white/25 bg-white/[0.03] hover:border-cobalt-light hover:bg-white/[0.06]',
      )}
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cobalt-light">
          {code}
        </span>
        <ChevronRight className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
      </div>
      <p className="mt-1 font-heading text-sm font-bold text-white">{label}</p>
      {sublabel && <p className="mt-0.5 text-xs text-zinc-400">{sublabel}</p>}
    </button>
  );
}

export function Struktur() {
  const [activeTab, setActiveTab] = useState('Semua');
  const [selectedTupoksiId, setSelectedTupoksiId] = useState(null);

  const filteredMembers =
    activeTab === 'Semua'
      ? PENGURUS_LIST
      : PENGURUS_LIST.filter((member) => member.divisi === activeTab);

  const activeTupoksi = selectedTupoksiId ? TUPOKSI_MAP[selectedTupoksiId] : null;
  const activeDivisiMeta = activeTab !== 'Semua' ? DIVISI_META[activeTab] : null;

  return (
    <section id="struktur" className="relative overflow-hidden bg-ink text-white">
      {/* Giant Condensed Blue Watermark */}
      <div
        className="pointer-events-none absolute inset-x-0 top-12 flex select-none justify-center overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-display whitespace-nowrap text-[22vw] leading-[0.82] text-cobalt-deep/45 sm:text-[17vw]">
          STRUKTUR
        </span>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cobalt-light">
                Susunan Pengurus &amp; Tupoksi
              </span>
              <h2 className="mt-2 font-display text-5xl uppercase tracking-tight text-white sm:text-6xl">
                Struktur Kepengurusan
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Klik simpul bagan atau tombol Tupoksi untuk membaca Tugas &amp; Fungsi resmi sesuai Pedoman Kepengurusan.
            </p>
          </div>
        </Reveal>

        {/* Connected Spine Org Flow */}
        <Reveal delay={0.08}>
          <div className="mt-12 border-y border-white/15 py-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                Alur Hierarki Koordinasi
              </span>
              <span className="rounded-full border border-cobalt/40 bg-cobalt/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cobalt-light">
                Klik node untuk Tupoksi
              </span>
            </div>

            {/* Tier 1 */}
            <div className="mx-auto grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
              <HierarchyNode
                code="Pimpinan BPH"
                label="Ketua Angkatan"
                sublabel="Rizkan Anwar Fauzi"
                highlight
                onClick={() => setSelectedTupoksiId('ketua')}
              />
              <HierarchyNode
                code="Pimpinan BPH"
                label="Wakil Ketua Angkatan"
                sublabel="Rayival Dede Saputra"
                highlight
                onClick={() => setSelectedTupoksiId('wakil-ketua')}
              />
            </div>

            <div className="mx-auto hidden h-6 w-0.5 bg-cobalt/60 sm:block" aria-hidden="true" />
            <div className="mx-auto hidden h-px w-2/3 bg-white/25 sm:block" aria-hidden="true" />

            {/* Tier 2 */}
            <div className="mx-auto mt-3 grid max-w-3xl grid-cols-1 gap-3 sm:mt-0 sm:grid-cols-2 sm:pt-4">
              <HierarchyNode
                code="Sekretariat & Keuangan"
                label="Sekretaris 1 & 2"
                sublabel="Marsha Olivia • Fitriani"
                onClick={() => setSelectedTupoksiId('sekretaris')}
              />
              <HierarchyNode
                code="Sekretariat & Keuangan"
                label="Bendahara 1 & 2"
                sublabel="Reva Nur Budiman • Triyana Wadia H."
                onClick={() => setSelectedTupoksiId('bendahara')}
              />
            </div>

            <div className="mx-auto hidden h-6 w-0.5 bg-cobalt/60 sm:block" aria-hidden="true" />
            <div className="mx-auto hidden h-px w-5/6 bg-white/25 sm:block" aria-hidden="true" />

            {/* Tier 3 */}
            <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-0 sm:grid-cols-3 sm:pt-4">
              <HierarchyNode
                code="Divisi Kerja"
                label="DEPR"
                sublabel="Event & Public Relations (4 Pengurus)"
                onClick={() => setSelectedTupoksiId('depr')}
              />
              <HierarchyNode
                code="Divisi Kerja"
                label="DPD"
                sublabel="Publikasi, Dokumentasi & Desain (4 Pengurus)"
                onClick={() => setSelectedTupoksiId('dpd')}
              />
              <HierarchyNode
                code="Divisi Kerja"
                label="PSDM"
                sublabel="Pemberdayaan SDM (4 Pengurus)"
                onClick={() => setSelectedTupoksiId('psdm')}
              />
            </div>

            <div className="mx-auto hidden h-6 w-0.5 bg-cobalt/60 sm:block" aria-hidden="true" />

            {/* Tier 4 */}
            <div className="mx-auto mt-3 max-w-4xl sm:mt-0">
              <HierarchyNode
                code="Koordinator Kelas"
                label="Ketua Kelas A, B, C, D, dan E"
                sublabel="Penghubung langsung koordinasi pengurus angkatan di setiap rombongan belajar"
                onClick={() => setSelectedTupoksiId('ketua-kelas')}
              />
            </div>
          </div>
        </Reveal>

        {/* Pill Filter Tabs */}
        <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Filter divisi pengurus">
          {DIVISI_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'relative rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors',
                  isActive
                    ? 'text-white'
                    : 'border border-white/15 text-zinc-400 hover:border-white/35 hover:text-white',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="struktur-active-pill"
                    className="absolute inset-0 rounded-full bg-cobalt"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Division Context */}
        {activeDivisiMeta && (
          <div className="mt-7 flex flex-col justify-between gap-4 border-l-2 border-cobalt pl-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-heading text-lg font-bold text-white">
                {activeDivisiMeta.nama}
              </p>
              <p className="mt-1 text-sm text-zinc-400">{activeDivisiMeta.deskripsi}</p>
            </div>
            {['DEPR', 'DPD', 'PSDM', 'Ketua Kelas'].includes(activeTab) && (
              <button
                type="button"
                onClick={() =>
                  setSelectedTupoksiId(
                    activeTab === 'Ketua Kelas' ? 'ketua-kelas' : activeTab.toLowerCase(),
                  )
                }
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-cobalt-light/50 bg-cobalt/15 px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-cobalt-light transition-colors hover:bg-cobalt hover:text-white"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Tupoksi {activeDivisiMeta.singkatan}
              </button>
            )}
          </div>
        )}

        {/* Open Typographic Roster Rows (Anti-Boxy) */}
        <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="group grid grid-cols-1 items-center gap-3 py-4 transition-colors hover:bg-white/[0.03] sm:grid-cols-12 sm:px-3"
            >
              <div className="sm:col-span-2">
                <span className="font-mono text-xs tracking-wider text-zinc-500 group-hover:text-cobalt-light">
                  {member.urutan}
                </span>
              </div>

              <div className="sm:col-span-5">
                <h3 className="font-heading text-base font-bold text-white sm:text-lg">
                  {member.nama}
                </h3>
              </div>

              <div className="flex items-center gap-2.5 sm:col-span-3">
                <Badge variant={member.divisi === 'BPH' ? 'blue-solid' : 'white'}>
                  {member.divisi}
                </Badge>
                <span className="text-xs text-zinc-400">{member.jabatan}</span>
              </div>

              <div className="flex sm:col-span-2 sm:justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedTupoksiId(member.tupoksiId)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-200 transition-colors hover:border-cobalt-light hover:bg-cobalt hover:text-white"
                >
                  <FileText className="h-3 w-3" />
                  Tupoksi
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tupoksi Modal */}
      <Modal
        isOpen={Boolean(activeTupoksi)}
        onClose={() => setSelectedTupoksiId(null)}
        subtitle={activeTupoksi?.shortLabel}
        title={activeTupoksi?.title}
      >
        {activeTupoksi && (
          <div className="space-y-6">
            <p className="text-sm leading-relaxed text-zinc-300">{activeTupoksi.ringkasan}</p>

            <div className="border-t border-white/10 pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                Pemegang Amanah
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeTupoksi.pemegang.map((nama) => (
                  <span
                    key={nama}
                    className="rounded-full border border-white/15 bg-ink px-3.5 py-1 text-xs text-zinc-100"
                  >
                    {nama}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cobalt-light">
                Tugas Pokok
              </p>
              <ul className="mt-3 space-y-2.5">
                {activeTupoksi.tugas.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-light"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cobalt-light">
                Fungsi Strategis
              </p>
              <ul className="mt-3 space-y-2">
                {activeTupoksi.fungsi.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-zinc-400">
                    <span className="font-mono text-xs text-cobalt-light">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>

      <TornEdge topColor="ink" bottomColor="paper" />
    </section>
  );
}
