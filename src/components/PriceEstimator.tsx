import { useEffect, useState } from 'react';
import { Check, Minus, Plus, Upload } from 'lucide-react';
import { OrderItem, PRINT_PRODUCTS } from '../data/printCatalog';
import { calculatePrintEstimate, formatRupiah } from '../utils/formatters';

interface PriceEstimatorProps {
  selectedProductId: string;
  onSelectProductId: (id: string) => void;
  onAddOrderItem: (item: OrderItem) => void;
}

export function PriceEstimator({
  selectedProductId,
  onSelectProductId,
  onAddOrderItem,
}: PriceEstimatorProps) {
  const product =
    PRINT_PRODUCTS.find((p) => p.id === selectedProductId) ?? PRINT_PRODUCTS[1];

  const [variantId, setVariantId] = useState<string>(product.variants[0].id);
  const [finishing, setFinishing] = useState<string>(product.finishingOptions[0]);
  const [quantity, setQuantity] = useState<number>(
    product.quickQuantities[1] ?? product.minOrder
  );
  const [includeDesign, setIncludeDesign] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>('');
  const [artworkFileName, setArtworkFileName] = useState<string>('');
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);

  useEffect(() => {
    setVariantId(product.variants[0].id);
    setFinishing(product.finishingOptions[0]);
    setQuantity(product.quickQuantities[1] ?? product.quickQuantities[0] ?? product.minOrder);
    setIncludeDesign(false);
  }, [product]);

  const variant =
    product.variants.find((v) => v.id === variantId) ?? product.variants[0];

  const estimate = calculatePrintEstimate(product, variant, quantity, includeDesign);
  const safeQuantity = Math.max(product.minOrder, quantity || product.minOrder);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setArtworkFileName(file.name);
      setIncludeDesign(false);
    }
  };

  const handleAddToOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const combinedNotes = [
      artworkFileName ? `File: ${artworkFileName}` : '',
      notes.trim(),
    ]
      .filter(Boolean)
      .join(' · ');

    const newItem: OrderItem = {
      id: `${product.id}-${variant.id}-${Date.now()}`,
      productId: product.id,
      category: product.category,
      productName: product.name,
      variantName: variant.name,
      finishing,
      quantity: safeQuantity,
      includeDesign,
      unitPrice: estimate.discountedUnitPrice,
      discountPercent: estimate.discountPercent,
      designFee: estimate.designFee,
      totalPrice: estimate.totalPrice,
      turnaroundDays: variant.turnaroundDays,
      notes: combinedNotes,
    };

    onAddOrderItem(newItem);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2200);
  };

  return (
    <section id="kalkulator" className="py-16 lg:py-20 bg-[#09090B] border-y border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-wider text-blue-400">
            Kalkulator Estimasi Biaya
          </p>
          <h2
            className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Simulasikan spesifikasi cetak dan potongan harga volume secara langsung
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400">
            Pilih kategori produk, jenis bahan, dan jumlah oplah untuk mendapatkan estimasi biaya
            transparan sebelum mengirim berkas ke meja pra-cetak kami.
          </p>
        </div>

        <form
          onSubmit={handleAddToOrder}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          {/* Left Column: Configurator Inputs */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 01: Category */}
            <div>
              <label className="block text-sm font-bold text-white mb-3">
                01. Pilih Kategori Layanan
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                {PRINT_PRODUCTS.map((item) => {
                  const isSelected = item.id === product.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectProductId(item.id)}
                      className={`px-3 py-2.5 text-xs font-semibold rounded-lg border text-center transition-colors cursor-pointer whitespace-nowrap truncate ${
                        isSelected
                          ? 'border-blue-500 bg-blue-600 text-white'
                          : 'border-zinc-800 bg-[#14161D] text-zinc-300 hover:border-zinc-700 hover:text-white'
                      }`}
                    >
                      {item.category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 02: Variant */}
            <div>
              <label className="block text-sm font-bold text-white mb-3">
                02. Pilih Jenis Bahan &amp; Ukuran
              </label>
              <div className="grid grid-cols-1 gap-3">
                {product.variants.map((v) => {
                  const isSelected = v.id === variant.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVariantId(v.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-blue-500 bg-blue-950/40'
                          : 'border-zinc-800 bg-[#14161D] hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="text-sm font-semibold text-white block">
                            {v.name}
                          </span>
                          <span className="text-xs text-zinc-400 mt-1 block">
                            {v.specDetail} · Estimasi {v.turnaroundDays}
                          </span>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-sm font-mono font-bold text-white tabular-nums">
                            {formatRupiah(v.basePrice)}
                          </span>
                          <span className="text-xs text-zinc-400 block">/ {v.unitLabel}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 03: Finishing & Quantity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="estimator-finishing"
                  className="block text-sm font-bold text-white mb-2.5"
                >
                  03. Finishing &amp; Lipatan
                </label>
                <select
                  id="estimator-finishing"
                  value={finishing}
                  onChange={(e) => setFinishing(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-800 rounded-lg bg-[#14161D] text-white focus:outline-2 focus:outline-blue-500"
                >
                  {product.finishingOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="estimator-qty"
                  className="block text-sm font-bold text-white mb-2.5"
                >
                  04. Jumlah Oplah ({variant.unitLabel})
                </label>
                <div className="flex items-center border border-zinc-800 rounded-lg overflow-hidden bg-[#14161D]">
                  <button
                    type="button"
                    aria-label="Kurangi jumlah"
                    onClick={() =>
                      setQuantity((q) => Math.max(product.minOrder, q - product.minOrder))
                    }
                    className="p-2.5 text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    id="estimator-qty"
                    type="number"
                    min={product.minOrder}
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, Number(e.target.value) || product.minOrder))
                    }
                    className="w-full text-center text-sm font-mono font-semibold tabular-nums text-white bg-transparent py-2 focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Tambah jumlah"
                    onClick={() => setQuantity((q) => q + product.minOrder)}
                    className="p-2.5 text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Quick Quantity Tier Buttons */}
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {product.quickQuantities.map((qtyOption) => (
                    <button
                      key={qtyOption}
                      type="button"
                      onClick={() => setQuantity(qtyOption)}
                      className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded-md border transition-colors cursor-pointer ${
                        safeQuantity === qtyOption
                          ? 'border-blue-500 bg-blue-950/60 text-blue-300 font-semibold'
                          : 'border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                      }`}
                    >
                      {qtyOption}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 05: Design File Readiness & Notes */}
            <div className="space-y-4 pt-2 border-t border-zinc-800">
              <span className="block text-sm font-bold text-white">
                05. Kesiapan File Desain &amp; Catatan
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setIncludeDesign(false)}
                  className={`p-3.5 text-left rounded-lg border transition-colors cursor-pointer ${
                    !includeDesign
                      ? 'border-blue-500 bg-blue-950/40'
                      : 'border-zinc-800 bg-[#14161D] hover:border-zinc-700'
                  }`}
                >
                  <span className="text-sm font-semibold text-white block">
                    Sudah Punya File Siap Cetak
                  </span>
                  <span className="text-xs text-zinc-400 mt-0.5 block">
                    PDF / AI / CDR / PNG resolusi tinggi · Gratis cek pra-cetak
                  </span>
                </button>

                {variant.designFee > 0 ? (
                  <button
                    type="button"
                    onClick={() => setIncludeDesign(true)}
                    className={`p-3.5 text-left rounded-lg border transition-colors cursor-pointer ${
                      includeDesign
                        ? 'border-blue-500 bg-blue-950/40'
                        : 'border-zinc-800 bg-[#14161D] hover:border-zinc-700'
                    }`}
                  >
                    <span className="text-sm font-semibold text-white block">
                      Gunakan Jasa Desain One Vision
                    </span>
                    <span className="text-xs text-zinc-400 mt-0.5 block font-mono tabular-nums">
                      +{formatRupiah(variant.designFee)} · Revisi hingga final
                    </span>
                  </button>
                ) : (
                  <div className="p-3.5 rounded-lg border border-zinc-800 bg-[#14161D]">
                    <span className="text-sm font-semibold text-white block">
                      Sudah Termasuk Layanan Desain
                    </span>
                    <span className="text-xs text-zinc-400 mt-0.5 block">
                      Paket ini mencakup penyusunan konsep &amp; file master
                    </span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="artwork-upload"
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-medium text-zinc-300 border border-dashed border-zinc-700 rounded-lg hover:border-blue-500 hover:bg-[#14161D] transition-colors cursor-pointer"
                  >
                    <span className="truncate">
                      {artworkFileName ? artworkFileName : 'Lampirkan referensi nama file (opsional)'}
                    </span>
                    <Upload className="w-4 h-4 text-zinc-400 shrink-0" />
                  </label>
                  <input
                    id="artwork-upload"
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg,.ai,.cdr,.psd"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </div>

                <div>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Catatan warna, ukuran khusus, atau tenggat acara"
                    aria-label="Catatan tambahan pesanan"
                    className="w-full px-3.5 py-2.5 text-xs border border-zinc-800 rounded-lg bg-[#14161D] text-white placeholder:text-zinc-500 focus:outline-2 focus:outline-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Cost Breakdown Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-[#14161D] border border-zinc-800 rounded-xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                <div>
                  <span className="text-xs uppercase tracking-wider font-medium text-zinc-400">
                    Ringkasan Estimasi
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5">
                    {product.category}
                  </h3>
                </div>
                <span className="text-xs font-mono text-zinc-300 tabular-nums">
                  {variant.turnaroundDays}
                </span>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-zinc-400">Varian Dipilih</dt>
                  <dd className="font-medium text-white text-right">{variant.name}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-zinc-400">Finishing</dt>
                  <dd className="font-medium text-white text-right">{finishing}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-zinc-400">Jumlah Oplah</dt>
                  <dd className="font-mono font-semibold text-white tabular-nums">
                    {safeQuantity.toLocaleString('id-ID')} {variant.unitLabel}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-zinc-400">Harga Satuan</dt>
                  <dd className="font-mono text-white tabular-nums">
                    {formatRupiah(estimate.discountedUnitPrice)}
                  </dd>
                </div>

                {estimate.discountPercent > 0 && (
                  <div className="flex items-center justify-between gap-4 text-blue-400">
                    <dt className="font-medium">
                      Potongan Volume ({estimate.discountPercent}%)
                    </dt>
                    <dd className="font-mono font-semibold tabular-nums">
                      -{formatRupiah(estimate.savingsAmount)}
                    </dd>
                  </div>
                )}

                {estimate.designFee > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-zinc-400">Jasa Desain Studio</dt>
                    <dd className="font-mono text-white tabular-nums">
                      {formatRupiah(estimate.designFee)}
                    </dd>
                  </div>
                )}
              </dl>

              {/* Active Volume Discount Tiers Guide */}
              {product.discountTiers.length > 0 && (
                <div className="mt-5 pt-4 border-t border-zinc-800">
                  <span className="text-xs font-medium text-zinc-400 block mb-2">
                    Skema Diskon Oplah {product.category}:
                  </span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono tabular-nums">
                    {product.discountTiers.map((tier) => {
                      const reached = safeQuantity >= tier.minQty;
                      return (
                        <span
                          key={tier.minQty}
                          className={
                            reached ? 'text-blue-400 font-semibold' : 'text-zinc-500'
                          }
                        >
                          {tier.label}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="mt-6 pt-5 border-t border-zinc-800 flex items-baseline justify-between gap-4">
                <span className="text-sm font-semibold text-zinc-300">Total Estimasi</span>
                <span className="text-2xl font-extrabold font-mono text-white tabular-nums">
                  {formatRupiah(estimate.totalPrice)}
                </span>
              </div>

              <button
                type="submit"
                className="mt-6 w-full py-3.5 px-5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:scale-[0.99] rounded-lg transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Berhasil Masuk Daftar Pesanan</span>
                  </>
                ) : (
                  <span>Tambahkan ke Daftar Pesanan</span>
                )}
              </button>

              <p className="mt-3 text-xs text-zinc-400 text-center">
                Harga final dikonfirmasi ulang setelah tim pra-cetak memeriksa file Anda.
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
