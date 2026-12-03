import { ArrowDownRight } from 'lucide-react';
import { STUDIO_CAPABILITIES } from '../data/printCatalog';
import { resolveAssetUrl } from '../utils/assetPath';

interface HeroSectionProps {
  onJumpToCalculator: () => void;
}

const LOGO_PHILOSOPHY = [
  {
    title: 'Monogram “O” & “V” Menyatu',
    description:
      'Lingkaran “O” melambangkan kesatuan tim yang utuh, sementara huruf “V” (Vision) yang tertanam di dalamnya menegaskan satu visi, satu misi, dan satu tujuan dalam berkarya.',
  },
  {
    title: 'Tipografi “ONE VISION”',
    description:
      'Gaya huruf tegas dan proporsional mencerminkan profesionalisme, ketelitian pra-cetak, serta konsistensi mutu di setiap produk.',
  },
  {
    title: 'Kontras Monokrom Hitam & Putih',
    description:
      'Hitam merepresentasikan ketegasan karakter dan presisi produksi, berpadu dengan putih sebagai simbol kejernihan ide kreatif.',
  },
];

export function HeroSection({ onJumpToCalculator }: HeroSectionProps) {
  return (
    <section id="top" className="bg-[#09090B] border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Asymmetric 2-Column Split with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-400">
                Kelompok Percetakan &amp; Studio Desain · Produksi In-House · Pengiriman Nasional
              </p>

              <h1
                className="mt-4 font-extrabold tracking-tight text-white leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                One Vision: Satu Visi, Satu Misi, Satu Tujuan
              </h1>

              <p className="mt-5 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-[60ch]">
                One Vision menangani perancangan grafis hingga produksi fisik untuk mug custom,
                ID card PVC dan RFID, brosur promosi, katalog perusahaan, topi, tumbler, baju,
                hingga souvenir dengan kalibrasi warna CMYK yang konsisten.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onJumpToCalculator}
                className="px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                Hitung Estimasi Cetak
              </button>

              <a
                href="#katalog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-200 hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 py-2"
              >
                <span>Jelajahi Katalog Produk</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full rounded-xl overflow-hidden border border-zinc-800 bg-[#14161D] flex flex-col">
              <div className="w-full bg-white px-6 py-6 sm:py-7 flex items-center justify-center border-b border-zinc-800">
                <img
                  src={resolveAssetUrl('/assets/aistudio/WhatsApp_Image_2026-12-02_at_14.47.08_6085f781.jpeg')}
                  alt="Logo Resmi One Vision — Monogram OV dengan tulisan ONE VISION"
                  className="max-h-44 sm:max-h-48 w-auto object-contain"
                />
              </div>

              <div className="p-5 sm:p-6 bg-[#14161D] flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-blue-400">
                    Filosofi Logo One Vision
                  </p>
                  <h2 className="mt-1.5 text-base sm:text-lg font-bold text-white">
                    Identitas Visual dalam Satu Kesatuan Arah
                  </h2>
                </div>

                <dl className="mt-4 divide-y divide-zinc-800 border-t border-zinc-800">
                  {LOGO_PHILOSOPHY.map((item) => (
                    <div key={item.title} className="py-3 last:pb-0">
                      <dt className="text-sm font-semibold text-white">{item.title}</dt>
                      <dd className="mt-1 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                        {item.description}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Studio Capabilities Strip */}
        <div className="mt-10 pt-8 border-t border-zinc-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STUDIO_CAPABILITIES.map((cap) => (
            <div key={cap.index} className="flex flex-col">
              <span className="text-xs font-mono text-zinc-500 tabular-nums">
                {cap.index}. {cap.label}
              </span>
              <span className="mt-1.5 text-base font-bold text-white tabular-nums">
                {cap.value}
              </span>
              <span className="mt-1 text-sm text-zinc-400">{cap.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
