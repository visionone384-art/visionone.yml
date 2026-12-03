export function Footer() {
  return (
    <footer className="bg-[#050507] text-zinc-300 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-zinc-800">
          <div className="max-w-sm">
            <span className="text-lg font-extrabold tracking-tight text-white">
              One Vision
            </span>
            <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
              Kelompok percetakan dan studio desain grafis untuk kebutuhan mug custom,
              ID card PVC &amp; RFID, brosur promosi, katalog perusahaan, topi, tumbler,
              baju, serta souvenir acara.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 block mb-3">
                Layanan
              </span>
              <ul className="space-y-2 text-zinc-300">
                <li>
                  <a href="#katalog" className="hover:text-white transition-colors">
                    Desain Grafis
                  </a>
                </li>
                <li>
                  <a href="#katalog" className="hover:text-white transition-colors">
                    Mug Custom
                  </a>
                </li>
                <li>
                  <a href="#katalog" className="hover:text-white transition-colors">
                    ID Card &amp; Lanyard
                  </a>
                </li>
                <li>
                  <a href="#katalog" className="hover:text-white transition-colors">
                    Brosur &amp; Katalog
                  </a>
                </li>
                <li>
                  <a href="#katalog" className="hover:text-white transition-colors">
                    Topi, Tumbler &amp; Baju
                  </a>
                </li>
                <li>
                  <a href="#katalog" className="hover:text-white transition-colors">
                    Souvenir Acara
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 block mb-3">
                Studio
              </span>
              <ul className="space-y-2 text-zinc-300">
                <li>
                  <a href="#kalkulator" className="hover:text-white transition-colors">
                    Kalkulator Harga
                  </a>
                </li>
                <li>
                  <a href="#portofolio" className="hover:text-white transition-colors">
                    Portofolio Proyek
                  </a>
                </li>
                <li>
                  <a href="#galeri" className="hover:text-white transition-colors">
                    Galeri Karya
                  </a>
                </li>
                <li>
                  <a href="#tim" className="hover:text-white transition-colors">
                    Tim One Vision
                  </a>
                </li>
                <li>
                  <a href="#kontak" className="hover:text-white transition-colors">
                    Konsultasi Cetak
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 block mb-3">
                Workshop
              </span>
              <p className="text-zinc-400 text-xs leading-relaxed">
                SMK 4 PPU
                <br />
                Penajam Paser Utara
                <br />
                Telp/WA: 081255322826 · IG: @one.vision5
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <span>© 2026 One Vision Print &amp; Design Collective.</span>
          <span>Desain · Mug · ID Card · Brosur · Katalog · Topi · Tumbler · Baju · Souvenir</span>
        </div>
      </div>
    </footer>
  );
}
