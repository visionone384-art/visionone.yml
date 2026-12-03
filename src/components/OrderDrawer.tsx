import { useState } from 'react';
import { Check, Copy, Minus, Plus, Trash2, X } from 'lucide-react';
import { OrderItem, PRINT_PRODUCTS } from '../data/printCatalog';
import { formatRupiah } from '../utils/formatters';

interface OrderDrawerProps {
  isOpen: boolean;
  items: OrderItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, nextQty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

export function OrderDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearAll,
}: OrderDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrderCode, setConfirmedOrderCode] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.totalPrice, 0);

  const handleStepQty = (item: OrderItem, delta: number) => {
    const product = PRINT_PRODUCTS.find((p) => p.id === item.productId);
    const minOrder = product?.minOrder ?? 1;
    const nextQty = Math.max(minOrder, item.quantity + delta);
    onUpdateQuantity(item.id, nextQty);
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (items.length === 0) return;

    if (customerName.trim().length < 2) {
      setFormError('Isi nama pemesan atau instansi terlebih dahulu.');
      return;
    }

    const contact = customerContact.trim();
    const validPhone = /^[+\d][\d\s-]{7,18}$/.test(contact);
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);

    if (!validPhone && !validEmail) {
      setFormError('Masukkan nomor WhatsApp atau email yang valid.');
      return;
    }

    const code = `OV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrderCode(code);
  };

  const handleCopySummary = async () => {
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.category} - ${item.variantName} (${item.finishing}) x ${item.quantity} = ${formatRupiah(item.totalPrice)}`
    );
    const text = [
      `Ringkasan Pesanan One Vision (${confirmedOrderCode ?? 'Draft'})`,
      customerName ? `Pemesan: ${customerName} (${customerContact})` : '',
      ...lines,
      `Total Estimasi: ${formatRupiah(subtotal)}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleResetAndClose = () => {
    setConfirmedOrderCode(null);
    setCustomerName('');
    setCustomerContact('');
    setFormError('');
    onClearAll();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-order-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#0E1015] h-full flex flex-col border-l border-zinc-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between gap-4">
          <div>
            <h2 id="drawer-order-title" className="text-lg font-bold text-white">
              Daftar Pesanan Cetak
            </h2>
            <p className="text-xs text-zinc-400">
              {items.length > 0
                ? `${items.length} item siap diajukan ke meja pra-cetak`
                : 'Belum ada item cetak di daftar Anda'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup daftar pesanan"
            className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {confirmedOrderCode ? (
            <div className="py-6 space-y-5">
              <div className="p-5 bg-blue-950/40 border border-blue-800/60 rounded-xl">
                <div className="flex items-center gap-2 text-blue-400 font-semibold text-sm">
                  <Check className="w-4 h-4" />
                  <span>Pengajuan Pesanan Tercatat</span>
                </div>
                <p className="mt-2 text-xs font-mono font-bold text-white">
                  Kode Referensi: #{confirmedOrderCode}
                </p>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  Ringkasan pesanan atas nama <strong className="text-white">{customerName}</strong> telah disiapkan.
                  Tim produksi One Vision akan menghubungi <strong className="text-white">{customerContact}</strong>{' '}
                  untuk verifikasi file cetak dan pembayaran uang muka.
                </p>
              </div>

              <div className="border border-zinc-800 bg-[#14161D] rounded-xl p-4 space-y-2 text-xs">
                <p className="font-semibold uppercase tracking-wider text-zinc-400">
                  Rincian Pesanan
                </p>
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 py-1.5 border-b border-zinc-800 last:border-0"
                  >
                    <div>
                      <span className="font-semibold text-white block">
                        {item.variantName}
                      </span>
                      <span className="text-zinc-400">
                        {item.quantity} unit · {item.finishing}
                      </span>
                    </div>
                    <span className="font-mono font-semibold text-white tabular-nums shrink-0">
                      {formatRupiah(item.totalPrice)}
                    </span>
                  </div>
                ))}
                <div className="pt-2 flex items-center justify-between font-bold text-sm text-white">
                  <span>Total Estimasi</span>
                  <span className="font-mono tabular-nums">{formatRupiah(subtotal)}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="flex-1 py-2.5 px-4 text-xs font-semibold text-zinc-200 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedSummary ? 'Ringkasan Disalin' : 'Salin Ringkasan'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="flex-1 py-2.5 px-4 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
                >
                  Selesai &amp; Kosongkan
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="text-base font-bold text-white">
                Daftar pesanan masih kosong
              </p>
              <p className="mt-2 text-sm text-zinc-400 max-w-xs">
                Pilih produk di katalog atau hitung spesifikasi mug, ID card, brosur,
                katalog, topi, tumbler, baju, dan souvenir melalui kalkulator estimasi.
              </p>
              <a
                href="#kalkulator"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
              >
                Buka Kalkulator Cetak
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => {
                const product = PRINT_PRODUCTS.find((p) => p.id === item.productId);
                const step = product?.minOrder ?? 1;
                return (
                  <div
                    key={item.id}
                    className="p-4 border border-zinc-800 rounded-xl bg-[#14161D] space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs uppercase tracking-wider font-medium text-blue-400">
                          {item.category}
                        </span>
                        <h3 className="text-sm font-bold text-white mt-0.5">
                          {item.variantName}
                        </h3>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {item.finishing}
                          {item.includeDesign ? ' · Termasuk Jasa Desain' : ''}
                        </p>
                        {item.notes && (
                          <p className="text-xs text-zinc-400 mt-1 italic">{item.notes}</p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Hapus ${item.variantName} dari pesanan`}
                        className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-red-950/50 rounded-md transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="pt-2 border-t border-zinc-800 flex items-center justify-between gap-4">
                      <div className="inline-flex items-center border border-zinc-700 rounded-lg overflow-hidden bg-[#0B0C10]">
                        <button
                          type="button"
                          onClick={() => handleStepQty(item, -step)}
                          aria-label="Kurangi kuantitas"
                          className="p-1.5 text-zinc-300 hover:bg-zinc-800 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-mono font-semibold text-white tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleStepQty(item, step)}
                          aria-label="Tambah kuantitas"
                          className="p-1.5 text-zinc-300 hover:bg-zinc-800 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        {item.discountPercent > 0 && (
                          <span className="text-[11px] font-mono text-blue-400 block">
                            Diskon -{item.discountPercent}%
                          </span>
                        )}
                        <span className="text-sm font-mono font-bold text-white tabular-nums">
                          {formatRupiah(item.totalPrice)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {items.length > 0 && !confirmedOrderCode && (
          <form
            onSubmit={handleConfirmOrder}
            className="p-6 border-t border-zinc-800 bg-[#14161D] space-y-4"
          >
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-semibold text-zinc-300">Subtotal Estimasi</span>
              <span className="text-xl font-extrabold font-mono text-white tabular-nums">
                {formatRupiah(subtotal)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Nama pemesan / instansi"
                aria-label="Nama pemesan"
                className="px-3 py-2 text-xs border border-zinc-800 rounded-lg bg-[#0B0C10] text-white placeholder:text-zinc-500 focus:outline-2 focus:outline-blue-500"
              />
              <input
                type="text"
                value={customerContact}
                onChange={(e) => setCustomerContact(e.target.value)}
                placeholder="Nomor WhatsApp / Email"
                aria-label="Kontak pemesan"
                className="px-3 py-2 text-xs border border-zinc-800 rounded-lg bg-[#0B0C10] text-white placeholder:text-zinc-500 focus:outline-2 focus:outline-blue-500"
              />
            </div>

            {formError && (
              <p className="text-xs font-medium text-red-400" role="alert">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
            >
              Ajukan Pesanan ke Pra-Cetak
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
