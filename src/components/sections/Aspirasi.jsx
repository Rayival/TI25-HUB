import { useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send, ShieldCheck } from 'lucide-react';
import { SITE_META } from '../../data/content';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { Reveal } from '../ui/Reveal';

const KELAS_OPTIONS = ['Kelas A', 'Kelas B', 'Kelas C', 'Kelas D', 'Kelas E'];
const KATEGORI_OPTIONS = [
  'Akademik & Perkuliahan',
  'Program Kerja & Kegiatan',
  'Fasilitas & Koordinasi Kelas',
  'Saran untuk Kepengurusan',
  'Lainnya',
];

export function Aspirasi() {
  const [isAnonim, setIsAnonim] = useState(true);
  const [nama, setNama] = useState('');
  const [kelas, setKelas] = useState('Kelas A');
  const [kategori, setKategori] = useState(KATEGORI_OPTIONS[0]);
  const [pesan, setPesan] = useState('');
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const buildMessagePreview = () => {
    const pengirim = isAnonim ? 'Anonim' : nama.trim() || 'Mahasiswa TI 2025';
    return `[Aspirasi TI-UNPER '25]\nPengirim: ${pengirim}\nKelas: ${kelas}\nKategori: ${kategori}\nPesan:\n${pesan.trim() || '(Tulis aspirasi Anda di sini)'}`;
  };

  const whatsappHref = `https://wa.me/${SITE_META.aspirasiContact.whatsappNumber}?text=${encodeURIComponent(
    buildMessagePreview(),
  )}`;

  const mailtoHref = `mailto:${SITE_META.aspirasiContact.email}?subject=${encodeURIComponent(
    `[Aspirasi TI-UNPER '25] ${kategori} - ${kelas}`,
  )}&body=${encodeURIComponent(buildMessagePreview())}`;

  const validate = () => {
    const nextErrors = {};
    if (!isAnonim && nama.trim().length < 2) {
      nextErrors.nama = 'Nama lengkap minimal 2 karakter jika tidak memilih mode anonim.';
    }
    if (pesan.trim().length < 10) {
      nextErrors.pesan = 'Tuliskan aspirasi atau masukan minimal 10 karakter.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    setSubmittedData({
      pengirim: isAnonim ? 'Anonim' : nama.trim(),
      kelas,
      kategori,
      pesan: pesan.trim(),
      waktu: new Date().toLocaleString('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    });

    setNama('');
    setPesan('');
    setErrors({});
  };

  return (
    <section id="aspirasi" className="relative overflow-hidden bg-ink py-20 text-white sm:py-24">
      {/* Giant Condensed Blue Watermark */}
      <div
        className="pointer-events-none absolute inset-x-0 top-10 flex select-none justify-center overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-display whitespace-nowrap text-[24vw] leading-[0.82] text-cobalt-deep/45 sm:text-[18vw]">
          ASPIRASI
        </span>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Manifesto & Direct Channels */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cobalt-light">
                Suara Mahasiswa
              </span>
              <h2 className="mt-2 font-display text-5xl uppercase tracking-tight text-white sm:text-6xl">
                Kotak Aspirasi
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                Ruang terbuka bagi mahasiswa Teknik Informatika 2025 untuk menyampaikan kritik, saran, kendala kelas, maupun gagasan kegiatan secara transparan dan setara.
              </p>

              <div className="mt-8 space-y-5 border-t border-white/15 pt-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-light" aria-hidden="true" />
                  <p className="text-xs leading-relaxed text-zinc-400">
                    Pilih kirim secara anonim atau sertakan nama lengkap Anda.
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                    Penerusan Langsung
                  </p>
                  <div className="mt-3 flex flex-col gap-2.5">
                    <Button
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="md"
                      className="justify-start"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Kirim via WhatsApp Pengurus
                    </Button>
                    <Button
                      href={mailtoHref}
                      variant="outline-light"
                      size="md"
                      className="justify-start"
                    >
                      <Mail className="h-4 w-4 text-cobalt-light" />
                      Kirim via Email ({SITE_META.aspirasiContact.email})
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right High-Contrast White Form Sheet */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative bg-white p-6 text-ink shadow-2xl sm:p-9"
              >
                <div
                  className="absolute -top-3 left-8 h-6 w-24 rotate-1 bg-cobalt"
                  aria-hidden="true"
                />

                {/* Mode Identitas Toggle */}
                <div className="flex flex-col justify-between gap-3 border-b-2 border-ink pb-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-heading text-base font-bold text-ink">
                      Identitas Pengirim
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-600">
                      Pilih kirim sebagai anonim atau tampilkan nama.
                    </p>
                  </div>

                  <div
                    className="inline-flex rounded-full border border-ink/20 bg-paper p-1"
                    role="group"
                    aria-label="Mode identitas pengirim"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setIsAnonim(true);
                        setErrors((prev) => ({ ...prev, nama: undefined }));
                      }}
                      className={cn(
                        'rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors',
                        isAnonim
                          ? 'bg-ink font-semibold text-white'
                          : 'text-zinc-600 hover:text-ink',
                      )}
                    >
                      Anonim
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsAnonim(false)}
                      className={cn(
                        'rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors',
                        !isAnonim
                          ? 'bg-cobalt font-semibold text-white'
                          : 'text-zinc-600 hover:text-ink',
                      )}
                    >
                      Sertakan Nama
                    </button>
                  </div>
                </div>

                <div className="mt-6 space-y-5">
                  {!isAnonim && (
                    <div>
                      <label
                        htmlFor="aspirasi-nama"
                        className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-700"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="aspirasi-nama"
                        type="text"
                        value={nama}
                        onChange={(e) => setNama(e.target.value)}
                        placeholder="Masukkan nama lengkap Anda"
                        className="mt-2 w-full border-b-2 border-ink/25 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder-zinc-400 focus:border-cobalt focus:outline-none"
                      />
                      {errors.nama && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.nama}</p>
                      )}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="aspirasi-kelas"
                        className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-700"
                      >
                        Kelas
                      </label>
                      <select
                        id="aspirasi-kelas"
                        value={kelas}
                        onChange={(e) => setKelas(e.target.value)}
                        className="mt-2 w-full border-b-2 border-ink/25 bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-cobalt focus:outline-none"
                      >
                        {KELAS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="aspirasi-kategori"
                        className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-700"
                      >
                        Kategori
                      </label>
                      <select
                        id="aspirasi-kategori"
                        value={kategori}
                        onChange={(e) => setKategori(e.target.value)}
                        className="mt-2 w-full border-b-2 border-ink/25 bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-cobalt focus:outline-none"
                      >
                        {KATEGORI_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="aspirasi-pesan"
                        className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-700"
                      >
                        Pesan / Aspirasi
                      </label>
                      <span className="font-mono text-[11px] text-zinc-500">
                        {pesan.length} karakter
                      </span>
                    </div>
                    <textarea
                      id="aspirasi-pesan"
                      rows={5}
                      value={pesan}
                      onChange={(e) => setPesan(e.target.value)}
                      placeholder="Sampaikan masukan, kendala, atau usulan Anda untuk Angkatan TI UNPER 2025..."
                      className="mt-2 w-full resize-y border-b-2 border-ink/25 bg-paper px-3.5 py-3 text-sm text-ink placeholder-zinc-400 focus:border-cobalt focus:outline-none"
                    />
                    {errors.pesan && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.pesan}</p>
                    )}
                  </div>

                  <div className="flex flex-col justify-between gap-4 border-t border-ink/15 pt-5 sm:flex-row sm:items-center">
                    <p className="font-mono text-[11px] text-zinc-500">
                      MVP Client-Side • Integrasi live V2.
                    </p>
                    <Button type="submit" variant="primary" size="md">
                      <Send className="h-4 w-4" />
                      Kirim Aspirasi
                    </Button>
                  </div>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={Boolean(submittedData)}
        onClose={() => setSubmittedData(null)}
        subtitle="KONFIRMASI PENGIRIMAN"
        title="Aspirasi Berhasil Dicatat"
        maxWidth="max-w-lg"
      >
        {submittedData && (
          <div className="space-y-5">
            <div className="flex items-start gap-3 border border-cobalt/40 bg-cobalt/15 p-4">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-light"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-zinc-200">
                Terima kasih atas kontribusi Anda untuk TI-UNPER &apos;25. Pada versi MVP ini, Anda juga dapat meneruskan langsung salinan pesan melalui WhatsApp atau Email pengurus jika membutuhkan tindak lanjut cepat.
              </p>
            </div>

            <div className="space-y-2.5 border-t border-white/10 pt-4 text-sm">
              <div className="flex justify-between gap-4">
                <span className="font-mono text-xs uppercase text-zinc-500">Pengirim</span>
                <span className="text-white">{submittedData.pengirim}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="font-mono text-xs uppercase text-zinc-500">Kelas</span>
                <span className="text-white">{submittedData.kelas}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="font-mono text-xs uppercase text-zinc-500">Kategori</span>
                <span className="text-white">{submittedData.kategori}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="font-mono text-xs uppercase text-zinc-500">Waktu</span>
                <span className="text-zinc-400">{submittedData.waktu}</span>
              </div>
            </div>

            <div className="border border-white/10 bg-ink p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                Ringkasan Pesan
              </p>
              <p className="mt-2 whitespace-pre-line text-sm text-zinc-200">
                {submittedData.pesan}
              </p>
            </div>

            <div className="flex justify-end">
              <Button variant="primary" size="sm" onClick={() => setSubmittedData(null)}>
                Tutup
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
