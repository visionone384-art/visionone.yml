import { useRef, useState } from 'react';
import {
  Check,
  MapPin,
  Clock,
  AtSign,
  Phone,
  Maximize2,
  X,
  Copy,
  Download,
  ExternalLink,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const WHATSAPP_NUMBER_DISPLAY = '081255322826';
const WHATSAPP_URL =
  'https://wa.me/6281255322826?text=Halo%20One%20Vision%2C%20saya%20ingin%20konsultasi%20desain%20dan%20cetak.';

export function ContactSection() {
  const [name, setName] = useState('One Vision');
  const [contact, setContact] = useState('081255322826');
  const [service, setService] = useState('Desain Grafis & Paket Lengkap');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [copiedWaLink, setCopiedWaLink] = useState(false);
  const modalQrWrapRef = useRef<HTMLDivElement | null>(null);

  const handleCopyWaLink = async () => {
    try {
      await navigator.clipboard.writeText('https://wa.me/6281255322826');
      setCopiedWaLink(true);
      setTimeout(() => setCopiedWaLink(false), 2000);
    } catch {
      setCopiedWaLink(false);
    }
  };

  const handleDownloadQrSvg = () => {
    const svgEl = modalQrWrapRef.current?.querySelector('svg');
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgEl);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'one-vision-whatsapp-qr.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (name.trim().length < 2) {
      setErrorMsg('Mohon isi nama lengkap atau nama instansi minimal 2 karakter.');
      return;
    }

    const cleanedContact = contact.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedContact);
    const isValidPhone = /^[+\d][\d\s-]{7,18}$/.test(cleanedContact);

    if (!isValidEmail && !isValidPhone) {
      setErrorMsg('Masukkan nomor WhatsApp atau alamat email aktif yang valid.');
      return;
    }

    if (message.trim().length < 10) {
      setErrorMsg('Mohon tuliskan detail singkat kebutuhan cetak atau desain Anda.');
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`OV-INQ-${randomCode}`);
  };

  return (
    <section id="kontak" className="py-16 lg:py-20 bg-[#09090B] border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Studio Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-blue-400">
                Hubungi Workshop
              </p>
              <h2
                className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                Konsultasikan spesifikasi desain dan jadwal produksi Anda
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
                Butuh sampel bahan kertas, contoh fisik mug, atau penawaran resmi untuk pengadaan
                perusahaan dan komunitas? Kirimkan detailnya melalui formulir di samping.
              </p>
            </div>

            <div className="pt-6 border-t border-zinc-800 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold text-white block">
                    Workshop Produksi One Vision
                  </span>
                  <span className="text-zinc-400">
                    SMK 4 PPU (Penajam Paser Utara)
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold text-white block">Jam Operasional</span>
                  <span className="text-zinc-400">
                    Senin – Sabtu · 08.30 – 18.00 WITA
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold text-white block">Layanan Pelanggan</span>
                  <span className="text-zinc-400 font-mono tabular-nums">
                    081255322826
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <AtSign className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold text-white block">Instagram</span>
                  <span className="text-zinc-400">@one.vision5</span>
                </div>
              </div>
            </div>

            {/* Scan QR WhatsApp One Vision */}
            <div className="bg-[#14161D] border border-zinc-800 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button
                type="button"
                onClick={() => setQrModalOpen(true)}
                aria-label="Perbesar QR Code WhatsApp One Vision"
                className="bg-white p-2.5 rounded-lg shrink-0 hover:ring-2 hover:ring-blue-500 transition-all cursor-pointer"
              >
                <QRCodeSVG
                  value={WHATSAPP_URL}
                  size={104}
                  level="M"
                  marginSize={1}
                  bgColor="#FFFFFF"
                  fgColor="#09090B"
                />
              </button>

              <div className="flex-1 min-w-0">
                <span className="text-xs font-medium uppercase tracking-wider text-blue-400 block">
                  Scan WhatsApp
                </span>
                <h3 className="mt-1 text-sm font-bold text-white">
                  Chat Langsung · {WHATSAPP_NUMBER_DISPLAY}
                </h3>
                <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                  Arahkan kamera ponsel atau pemindai QR WhatsApp untuk terhubung langsung
                  dengan tim One Vision.
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQrModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-zinc-200 bg-[#0B0C10] border border-zinc-700 hover:border-zinc-500 rounded-lg transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Perbesar QR</span>
                  </button>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                  >
                    <span>Buka WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#14161D] border border-zinc-800 rounded-xl p-6 sm:p-8">
              {submittedRef ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold">
                      Referensi #{submittedRef}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-white">
                      Permintaan Konsultasi Diterima
                    </h3>
                    <p className="mt-2 text-sm text-zinc-300 max-w-md mx-auto">
                      Terima kasih, {name}. Tim pra-cetak One Vision akan menghubungi{' '}
                      <span className="font-medium text-white">{contact}</span> dalam 1–2 jam
                      kerja untuk tindak lanjut layanan{' '}
                      <span className="font-medium text-white">{service}</span>.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setName('One Vision');
                      setContact('081255322826');
                      setMessage('');
                    }}
                    className="px-4 py-2 text-xs font-semibold text-zinc-200 bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 rounded-lg transition-colors cursor-pointer"
                  >
                    Kirim Permintaan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5"
                      >
                        Nama / Instansi
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="One Vision"
                        className="w-full px-3.5 py-2.5 text-sm border border-zinc-800 rounded-lg bg-[#0B0C10] text-white placeholder:text-zinc-500 focus:outline-2 focus:outline-blue-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-channel"
                        className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5"
                      >
                        WhatsApp atau Email
                      </label>
                      <input
                        id="contact-channel"
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="081255322826"
                        className="w-full px-3.5 py-2.5 text-sm border border-zinc-800 rounded-lg bg-[#0B0C10] text-white placeholder:text-zinc-500 focus:outline-2 focus:outline-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5"
                    >
                      Kategori Kebutuhan
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-800 rounded-lg bg-[#0B0C10] text-white focus:outline-2 focus:outline-blue-500"
                    >
                      <option value="Desain Grafis & Paket Lengkap">
                        Desain Grafis &amp; Paket Lengkap
                      </option>
                      <option value="Mug Keramik Custom">Mug Keramik Custom</option>
                      <option value="ID Card PVC / RFID & Lanyard">
                        ID Card PVC / RFID &amp; Lanyard
                      </option>
                      <option value="Brosur & Flyer Promosi">Brosur &amp; Flyer Promosi</option>
                      <option value="Katalog Produk & Company Profile">
                        Katalog Produk &amp; Company Profile
                      </option>
                      <option value="Topi, Tumbler & Baju Custom">
                        Topi, Tumbler &amp; Baju Custom
                      </option>
                      <option value="Souvenir & Merchandise Acara">
                        Souvenir &amp; Merchandise Acara
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5"
                    >
                      Rincian Pesanan atau Brief Singkat
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tuliskan perkiraan jumlah, ukuran, apakah sudah memiliki file desain, dan target tanggal selesai."
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-800 rounded-lg bg-[#0B0C10] text-white placeholder:text-zinc-500 focus:outline-2 focus:outline-blue-500 resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-red-300 bg-red-950/50 border border-red-800/70 rounded-lg px-3.5 py-2.5"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-zinc-400">
                      Respon pra-cetak rata-rata di bawah 2 jam pada hari kerja.
                    </span>
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                    >
                      Kirim Permintaan Penawaran
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal Perbesar QR WhatsApp */}
      {qrModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-wa-modal-title"
          onClick={() => setQrModalOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-[#14161D] border border-zinc-800 rounded-2xl p-6 shadow-2xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 text-left">
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-blue-400 block">
                  Scan QR WhatsApp
                </span>
                <h3 id="qr-wa-modal-title" className="mt-1 text-lg font-bold text-white">
                  One Vision · {WHATSAPP_NUMBER_DISPLAY}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQrModalOpen(false)}
                aria-label="Tutup modal QR WhatsApp"
                className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              ref={modalQrWrapRef}
              className="mt-5 inline-flex flex-col items-center bg-white p-4 rounded-xl"
            >
              <QRCodeSVG
                value={WHATSAPP_URL}
                size={216}
                level="M"
                marginSize={1}
                bgColor="#FFFFFF"
                fgColor="#09090B"
              />
              <span className="mt-2.5 text-xs font-mono font-bold text-zinc-900 tracking-wide">
                wa.me/6281255322826
              </span>
            </div>

            <p className="mt-4 text-xs text-zinc-400 leading-relaxed">
              Pindai kode QR di atas lewat kamera atau menu pemindai WhatsApp untuk memulai
              konsultasi cetak dan desain.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCopyWaLink}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-zinc-200 bg-[#0B0C10] border border-zinc-700 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedWaLink ? 'Link Disalin' : 'Salin Link'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadQrSvg}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Simpan QR</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
