import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assetPath';

interface NavbarProps {
  orderCount: number;
  onOpenOrderDrawer: () => void;
}

const NAV_ITEMS = [
  { label: 'Katalog', href: '#katalog' },
  { label: 'Kalkulator', href: '#kalkulator' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Tim Kami', href: '#tim' },
  { label: 'Kontak', href: '#kontak' },
];

export function Navbar({ orderCount, onOpenOrderDrawer }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#09090B]/95 backdrop-blur-sm border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand logo and wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 rounded-sm"
        >
          <span className="bg-white rounded-md p-0.5 flex items-center justify-center shrink-0">
            <img
              src={resolveAssetUrl('/assets/aistudio/WhatsApp_Image_2026-12-02_at_14.47.08_6085f781.jpeg')}
              alt="Logo One Vision"
              className="h-9 w-9 object-contain"
            />
          </span>
          <span>One Vision</span>
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-white hover:underline underline-offset-4 decoration-blue-400/70 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenOrderDrawer}
            className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 tabular-nums"
          >
            {orderCount > 0 ? `Daftar Pesanan (${orderCount})` : 'Daftar Pesanan'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2.5 text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-[#0E1015] px-4 py-3">
          <nav aria-label="Navigasi Seluler" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-zinc-200 hover:text-white hover:bg-zinc-800/80 rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
