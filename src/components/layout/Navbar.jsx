import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageSquarePlus, X } from 'lucide-react';
import { Button } from '../ui/Button';

const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Struktur', href: '#struktur' },
  { label: 'Kelas', href: '#kelas' },
  { label: 'Proker', href: '#proker' },
];

export function Navbar({ onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (event, href) => {
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(event, href);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand with Official Logo */}
        <a
          href="#beranda"
          onClick={(e) => handleLinkClick(e, '#beranda')}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-black p-0.5 transition-colors group-hover:border-cobalt-light">
            <img
              src="/logo-ti25.jpg"
              alt="Logo Teknik Informatika UNPER 2025"
              className="h-full w-full object-contain mix-blend-screen"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-sm font-bold tracking-tight text-white">
              TI-UNPER &apos;25
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cobalt-light">
              Teknik Informatika
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Button
            href="#aspirasi"
            onClick={(e) => handleLinkClick(e, '#aspirasi')}
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <MessageSquarePlus className="h-3.5 w-3.5" />
            Aspirasi
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-ink-soft p-2.5 text-zinc-200 transition-colors hover:border-cobalt-light hover:text-white md:hidden"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/10 bg-ink-soft md:hidden"
          >
            <nav className="mx-auto flex max-w-6xl flex-col px-4 py-4 sm:px-6" aria-label="Navigasi mobile">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="border-b border-white/10 py-3 font-mono text-xs uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:text-cobalt-light"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4">
                <Button
                  href="#aspirasi"
                  onClick={(e) => handleLinkClick(e, '#aspirasi')}
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  <MessageSquarePlus className="h-4 w-4" />
                  Kirim Aspirasi
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
