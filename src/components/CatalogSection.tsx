import { useState } from 'react';
import { SlidersHorizontal, X, Check } from 'lucide-react';
import {
  OrderItem,
  PRINT_CATEGORIES,
  PRINT_PRODUCTS,
  PrintProduct,
  ProductCategory,
} from '../data/printCatalog';
import { calculatePrintEstimate, formatRupiah } from '../utils/formatters';
import { StudioImage } from './StudioImage';

interface CatalogSectionProps {
  onSelectForCalculator: (productId: string) => void;
  onQuickAddOrder: (item: OrderItem) => void;
}

export function CatalogSection({
  onSelectForCalculator,
  onQuickAddOrder,
}: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'Semua' | ProductCategory>('Semua');
  const [selectedProduct, setSelectedProduct] = useState<PrintProduct | null>(null);
  const [modalVariantId, setModalVariantId] = useState<string>('');
  const [modalFinishing, setModalFinishing] = useState<string>('');
  const [modalQty, setModalQty] = useState<number>(1);
  const [modalIncludeDesign, setModalIncludeDesign] = useState<boolean>(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts =
    activeCategory === 'Semua'
      ? PRINT_PRODUCTS
      : PRINT_PRODUCTS.filter((p) => p.category === activeCategory);

  const openProductModal = (product: PrintProduct) => {
    setSelectedProduct(product);
    setModalVariantId(product.variants[0].id);
    setModalFinishing(product.finishingOptions[0]);
    setModalQty(product.quickQuantities[0] ?? product.minOrder);
    setModalIncludeDesign(false);
  };

  const handleModalAdd = () => {
    if (!selectedProduct) return;
    const variant =
      selectedProduct.variants.find((v) => v.id === modalVariantId) ??
      selectedProduct.variants[0];
    const calc = calculatePrintEstimate(
      selectedProduct,
      variant,
      modalQty,
      modalIncludeDesign
    );

    const newOrder: OrderItem = {
      id: `${selectedProduct.id}-${variant.id}-${Date.now()}`,
      productId: selectedProduct.id,
      category: selectedProduct.category,
      productName: selectedProduct.name,
      variantName: variant.name,
      finishing: modalFinishing,
      quantity: Math.max(selectedProduct.minOrder, modalQty),
      includeDesign: modalIncludeDesign,
      unitPrice: calc.discountedUnitPrice,
      discountPercent: calc.discountPercent,
      designFee: calc.designFee,
      totalPrice: calc.totalPrice,
      turnaroundDays: variant.turnaroundDays,
      notes: '',
    };

    onQuickAddOrder(newOrder);
    setJustAddedId(selectedProduct.id);
    setSelectedProduct(null);
    setTimeout(() => setJustAddedId(null), 2000);
  };

  const activeModalVariant = selectedProduct
    ? selectedProduct.variants.find((v) => v.id === modalVariantId) ??
      selectedProduct.variants[0]
    : null;

  const modalEstimate =
    selectedProduct && activeModalVariant
      ? calculatePrintEstimate(
          selectedProduct,
          activeModalVariant,
          modalQty,
          modalIncludeDesign
        )
      : null;

  return (
    <section id="katalog" className="py-16 lg:py-20 bg-[#0E1015]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Segmented Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-zinc-800">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-blue-400">
              Layanan &amp; Produk Inti
            </p>
            <h2
              className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Sembilan lini produksi cetak, merchandise, dan desain grafis One Vision
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori produk cetak"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-900 border border-zinc-800 rounded-lg self-start lg:self-auto"
          >
            {PRINT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                    isActive
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Product Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group bg-[#14161D] border border-zinc-800 rounded-xl overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 hover:border-zinc-700"
            >
              <button
                type="button"
                onClick={() => openProductModal(product)}
                className="text-left block w-full overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-500"
                aria-label={`Lihat detail spesifikasi ${product.name}`}
              >
                <StudioImage
                  src={product.imagePath}
                  alt={product.imageAlt}
                  aspectClassName="aspect-[4/3]"
                  fallbackTitle={product.name}
                  className="transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="uppercase tracking-wider font-medium text-blue-400">
                      {product.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">Min. {product.minOrder} {product.unit}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-white leading-snug">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    {product.shortDesc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <span className="text-xs text-zinc-400 block">Mulai dari</span>
                      <span className="text-base font-bold text-white font-mono tabular-nums">
                        {formatRupiah(product.startingPrice)}
                      </span>
                      <span className="text-xs text-zinc-400"> / {product.unit}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openProductModal(product)}
                        className="px-3.5 py-2 text-xs font-semibold text-zinc-200 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Spesifikasi
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectForCalculator(product.id)}
                        className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {justAddedId === product.id ? 'Ditambahkan' : 'Hitung Harga'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Full-Width Bundle Bar when viewing All so 9 products stay a clean 3x3 grid */}
        {activeCategory === 'Semua' && (
          <div className="mt-8 bg-[#14161D] text-white border border-zinc-800 rounded-xl p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span className="uppercase tracking-wider font-medium text-blue-400">
                  Paket Terpadu
                </span>
                <span aria-hidden="true">·</span>
                <span>Korporat, Komunitas &amp; Acara</span>
              </div>

              <h3 className="mt-2 text-xl font-bold tracking-tight text-white leading-snug">
                Paket Pengadaan Branding &amp; Merchandise Lengkap
              </h3>

              <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                Gabungkan produksi baju seragam, topi, tumbler, mug, ID card, brosur, katalog, dan
                souvenir dalam satu jalur proofing warna agar seluruh materi tampil seragam dan lebih
                hemat hingga 15%.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
              <div className="text-left sm:text-right">
                <span className="text-xs text-zinc-400 block">Konsultasi Paket</span>
                <span className="text-sm font-semibold text-white">Gratis Proofing Awal</span>
              </div>
              <a
                href="#kontak"
                className="px-5 py-3 text-xs font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0 text-center"
              >
                Ajukan Paket Lengkap
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Product Detail & Quick Order Modal */}
      {selectedProduct && activeModalVariant && modalEstimate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-[#14161D] border border-zinc-800 rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-[#14161D] border-b border-zinc-800 px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-wider font-medium text-blue-400">
                  {selectedProduct.category}
                </span>
                <h3
                  id="modal-product-title"
                  className="text-lg font-bold text-white leading-tight"
                >
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Tutup jendela detail produk"
                className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-5 space-y-4">
                <div className="rounded-lg overflow-hidden border border-zinc-800">
                  <StudioImage
                    src={selectedProduct.imagePath}
                    alt={selectedProduct.imageAlt}
                    aspectClassName="aspect-[4/3]"
                    fallbackTitle={selectedProduct.name}
                  />
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {selectedProduct.fullDesc}
                </p>
                <div className="border-t border-zinc-800 pt-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                    Spesifikasi Teknis
                  </p>
                  <ul className="space-y-1.5 text-xs text-zinc-300">
                    {selectedProduct.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="md:col-span-7 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                      Pilih Varian Bahan / Paket
                    </label>
                    <div className="space-y-2">
                      {selectedProduct.variants.map((variant) => {
                        const selected = variant.id === activeModalVariant.id;
                        return (
                          <button
                            key={variant.id}
                            type="button"
                            onClick={() => setModalVariantId(variant.id)}
                            className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                              selected
                                ? 'border-blue-500 bg-blue-950/40'
                                : 'border-zinc-800 hover:border-zinc-700 bg-[#0B0C10]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-white">
                                {variant.name}
                              </span>
                              <span className="text-sm font-mono font-semibold text-white tabular-nums shrink-0">
                                {formatRupiah(variant.basePrice)}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-400 mt-0.5">{variant.specDetail}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="modal-finishing"
                        className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5"
                      >
                        Finishing
                      </label>
                      <select
                        id="modal-finishing"
                        value={modalFinishing}
                        onChange={(e) => setModalFinishing(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-zinc-800 rounded-lg bg-[#0B0C10] text-white focus:outline-2 focus:outline-blue-500"
                      >
                        {selectedProduct.finishingOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="modal-qty"
                        className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5"
                      >
                        Jumlah ({selectedProduct.unit})
                      </label>
                      <input
                        id="modal-qty"
                        type="number"
                        min={selectedProduct.minOrder}
                        value={modalQty}
                        onChange={(e) =>
                          setModalQty(
                            Math.max(
                              selectedProduct.minOrder,
                              Number(e.target.value) || selectedProduct.minOrder
                            )
                          )
                        }
                        className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-zinc-800 rounded-lg bg-[#0B0C10] text-white focus:outline-2 focus:outline-blue-500"
                      />
                    </div>
                  </div>

                  {activeModalVariant.designFee > 0 && (
                    <label className="flex items-start gap-3 p-3 rounded-lg border border-zinc-800 bg-[#0B0C10] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={modalIncludeDesign}
                        onChange={(e) => setModalIncludeDesign(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-blue-500"
                      />
                      <div className="text-xs">
                        <span className="font-semibold text-white block">
                          Tambah Jasa Desain One Vision (+
                          {formatRupiah(activeModalVariant.designFee)})
                        </span>
                        <span className="text-zinc-400">
                          Jika belum memiliki file siap cetak CMYK
                        </span>
                      </div>
                    </label>
                  )}
                </div>

                <div className="pt-4 border-t border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <span>Estimasi Total</span>
                      {modalEstimate.discountPercent > 0 && (
                        <span className="font-mono text-blue-400 font-semibold">
                          Hemat {modalEstimate.discountPercent}%
                        </span>
                      )}
                    </div>
                    <div className="text-xl font-bold font-mono text-white tabular-nums">
                      {formatRupiah(modalEstimate.totalPrice)}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const id = selectedProduct.id;
                        setSelectedProduct(null);
                        onSelectForCalculator(id);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-zinc-200 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>Kalkulator Penuh</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleModalAdd}
                      className="px-4 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Masukkan Pesanan
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
