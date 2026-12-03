import { useRef, useState } from 'react';
import { Expand, ImagePlus, Trash2, X } from 'lucide-react';
import posterTelatela5k from '../assets/images/poster_telatela_5k_1796267645391.jpg';
import { resolveAssetUrl } from '../utils/assetPath';

type ImageFitMode = 'cover-top' | 'contain-warm' | 'contain-white' | 'cover';

interface GalleryItem {
  id: string;
  index: string;
  category: string;
  title: string;
  caption: string;
  imageUrl: string;
  fitMode?: ImageFitMode;
  isCustom?: boolean;
}

const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'galeri-1',
    index: '01',
    category: 'Dokumentasi Persiapan',
    title: 'Persiapan & Pengemasan Produk',
    caption: 'Persiapan dan penataan kemasan produk bersama tim di SMKN 4 PPU.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-03_at_10.08.58__1__6bf24108.jpeg',
    fitMode: 'cover-top',
  },
  {
    id: 'galeri-2',
    index: '02',
    category: 'Dokumentasi Penjualan',
    title: 'Pemasaran Langsung di Sekolah',
    caption: 'Aktivitas pemasaran dan serah terima produk secara langsung bersama pelanggan.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-03_at_10.08.58_0abb0a83.jpeg',
    fitMode: 'cover-top',
  },
  {
    id: 'galeri-3',
    index: '03',
    category: 'Desain Poster',
    title: 'Poster Promosi Tela-Tela',
    caption: 'Karya desain poster promosi lengkap dengan harga 5K dan info SMKN 4 PPU.',
    imageUrl: posterTelatela5k,
    fitMode: 'contain-warm',
  },
  {
    id: 'galeri-4',
    index: '04',
    category: 'Desain Stiker & Label',
    title: 'Label Kemasan Cassava Sweet Spicy',
    caption: 'Desain stiker kemasan bulat dengan ilustrasi karakter dan tipografi produk.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-03_at_10.08.57_59b668a3.jpeg',
    fitMode: 'contain-white',
  },
];

function getContainerClass(fitMode?: ImageFitMode): string {
  switch (fitMode) {
    case 'contain-warm':
      return 'bg-[#FBE6D1] p-2';
    case 'contain-white':
      return 'bg-white p-3';
    default:
      return 'bg-[#0B0C10]';
  }
}

function getImageClass(fitMode?: ImageFitMode): string {
  switch (fitMode) {
    case 'contain-warm':
    case 'contain-white':
      return 'w-full h-full object-contain';
    case 'cover-top':
      return 'w-full h-full object-cover object-top';
    default:
      return 'w-full h-full object-cover';
  }
}

export function GallerySection() {
  const [items, setItems] = useState<GalleryItem[]>(INITIAL_GALLERY_ITEMS);
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);
  const addInputRef = useRef<HTMLInputElement | null>(null);

  const handleAddFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result !== 'string') return;
        const resultUrl = reader.result;
        const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');

        setItems((prev) => {
          const nextNum = String(prev.length + 1).padStart(2, '0');
          return [
            ...prev,
            {
              id: `galeri-custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              index: nextNum,
              category: 'Dokumentasi Tambahan',
              title: cleanName || `Karya One Vision ${nextNum}`,
              caption: 'Foto tambahan yang diunggah langsung dari perangkat Anda.',
              imageUrl: resultUrl,
              fitMode: 'cover',
              isCustom: true,
            },
          ];
        });
      };
      reader.readAsDataURL(file);
    });

    if (addInputRef.current) {
      addInputRef.current.value = '';
    }
  };

  const handleRemoveCustom = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section id="galeri" className="py-16 lg:py-20 bg-[#09090B] border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-zinc-800">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-wider text-blue-400">
              Galeri Karya One Vision
            </p>
            <h2
              className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Dokumentasi kegiatan, desain poster, dan label kemasan
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400">
              Kumpulan dokumentasi aktivitas pemasaran di SMKN 4 PPU serta hasil karya desain
              promosi dan stiker produk oleh tim One Vision.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <input
              ref={addInputRef}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              aria-label="Unggah foto tambahan ke galeri"
              onChange={(e) => handleAddFiles(e.target.files)}
            />
            <button
              type="button"
              onClick={() => addInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-200 bg-[#14161D] border border-zinc-700 hover:border-blue-500 hover:text-white rounded-lg transition-colors cursor-pointer"
            >
              <ImagePlus className="w-4 h-4 text-blue-400" />
              <span>Tambah Foto</span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              className="bg-[#14161D] border border-zinc-800 rounded-xl overflow-hidden flex flex-col group"
            >
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-800 ${getContainerClass(
                  item.fitMode
                )}`}
              >
                <button
                  type="button"
                  onClick={() => setPreviewItem(item)}
                  className="w-full h-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-500"
                  aria-label={`Lihat ukuran penuh: ${item.title}`}
                >
                  <img
                    src={resolveAssetUrl(item.imageUrl)}
                    alt={`${item.title} — Galeri One Vision`}
                    loading="lazy"
                    className={`${getImageClass(
                      item.fitMode
                    )} transition-transform duration-300 group-hover:scale-[1.03]`}
                  />
                </button>

                <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    aria-label={`Perbesar ${item.title}`}
                    className="p-1.5 bg-black/75 text-white hover:bg-blue-600 rounded-lg transition-colors cursor-pointer"
                  >
                    <Expand className="w-3.5 h-3.5" />
                  </button>
                  {item.isCustom && (
                    <button
                      type="button"
                      onClick={() => handleRemoveCustom(item.id)}
                      aria-label={`Hapus ${item.title}`}
                      className="p-1.5 bg-black/75 text-zinc-200 hover:bg-red-600 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <span className="text-xs font-mono text-blue-400 tabular-nums">
                  {item.index} · {item.category}
                </span>
                <h3 className="mt-1 text-sm font-bold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal Pratinjau Foto Galeri */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-preview-title"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="w-full max-w-3xl bg-[#14161D] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-zinc-800 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-blue-400">
                  {previewItem.index} · {previewItem.category}
                </span>
                <h3 id="gallery-preview-title" className="text-base font-bold text-white">
                  {previewItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Tutup pratinjau galeri"
                className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-[#09090B] flex items-center justify-center p-4 max-h-[75vh]">
              <img
                src={resolveAssetUrl(previewItem.imageUrl)}
                alt={previewItem.title}
                className="max-h-[70vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
