import { SITE_META } from '../../data/content';

const FOOTER_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang & Sambutan', href: '#tentang' },
  { label: 'Visi & Misi', href: '#visi-misi' },
  { label: 'Struktur & Tupoksi', href: '#struktur' },
  { label: 'Direktori Kelas', href: '#kelas' },
  { label: 'Timeline Proker', href: '#proker' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Project Angkatan', href: '#project' },
  { label: 'Kotak Aspirasi', href: '#aspirasi' },
];

export function Footer({ onNavigate }) {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink text-white">
      <div className="halftone-strip pointer-events-none absolute inset-x-0 top-0 h-16 opacity-35" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12 md:items-center">
          {/* Brand Poster Block */}
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center md:col-span-7">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-black p-2">
              <img
                src="/logo-ti25.jpg"
                alt="Logo Teknik Informatika UNPER 2025"
                className="h-full w-full object-contain mix-blend-screen"
              />
            </div>

            <div>
              <span className="inline-block rounded-full border border-cobalt/40 bg-cobalt/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-cobalt-light">
                {SITE_META.brand}
              </span>
              <h3 className="mt-3 font-display text-3xl leading-[1.05] tracking-wide text-white sm:text-4xl">
                {SITE_META.tagline}
              </h3>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-zinc-400 sm:text-sm">
                {SITE_META.institusi}.
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cobalt-light">
              Navigasi Portal
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => onNavigate && onNavigate(e, link.href)}
                  className="text-sm text-zinc-400 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal / Credit */}
        <div className="mt-14 border-t border-white/10 pt-6">
          <p className="font-mono text-xs text-zinc-500">
            &copy; 2025 Angkatan Teknik Informatika 2025 — Universitas Perjuangan Tasikmalaya.
          </p>
        </div>
      </div>
    </footer>
  );
}
