import { useState } from 'react';
import { CASE_STUDIES } from '../data/printCatalog';

const WORKFLOW_STEPS = [
  {
    index: '01',
    title: 'Konsultasi & Pra-Cetak',
    desc: 'Kirim file desain Anda atau mulai dari brief singkat. Tim kami memeriksa resolusi, bleed, dan profil warna CMYK sebelum masuk antrean mesin.',
  },
  {
    index: '02',
    title: 'Proofing Warna & Produksi',
    desc: 'Untuk pesanan katalog, brosur offset, dan mug massal, kami menyediakan pratinjau warna digital maupun cetak uji agar hasil akhir sesuai ekspektasi.',
  },
  {
    index: '03',
    title: 'Quality Control & Kirim',
    desc: 'Setiap mug, kartu PVC, dan eksemplar katalog diperiksa manual dari cacat gores atau lipatan sebelum dikemas aman menuju alamat Anda.',
  },
];

export function PortfolioSection() {
  const [selectedCaseId, setSelectedCaseId] = useState<string>(CASE_STUDIES[0].id);
  const activeCase =
    CASE_STUDIES.find((c) => c.id === selectedCaseId) ?? CASE_STUDIES[0];

  return (
    <section id="portofolio" className="py-16 lg:py-20 bg-[#0E1015]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Case Studies & Adjacent Proof */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-zinc-800">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-wider text-blue-400">
              Rekam Jejak Produksi
            </p>
            <h2
              className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Proyek cetak terukur bersama merek dan institusi
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Pilih studi kasus produksi"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-900 border border-zinc-800 rounded-lg self-start lg:self-auto"
          >
            {CASE_STUDIES.map((cs) => {
              const isSelected = cs.id === activeCase.id;
              return (
                <button
                  key={cs.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCaseId(cs.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {cs.index}. {cs.client}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Case Study Detail + Direct Client Quote Adjacent */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-[#14161D] border border-zinc-800 rounded-xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span className="font-mono font-semibold text-blue-400">
                  {activeCase.index}
                </span>
                <span aria-hidden="true">·</span>
                <span className="uppercase tracking-wider font-medium text-zinc-300">
                  {activeCase.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeCase.client}</span>
              </div>

              <h3 className="mt-3 text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug">
                {activeCase.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                {activeCase.summary}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <span className="text-xs text-zinc-400 block">Capaian Produksi</span>
                <span className="mt-1 text-sm font-bold text-white block tabular-nums">
                  {activeCase.metric}
                </span>
              </div>
              <div>
                <span className="text-xs text-zinc-400 block">Item Terkirim</span>
                <span className="mt-1 text-sm font-medium text-zinc-200 block">
                  {activeCase.deliverables}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#14161D] border border-zinc-800 rounded-xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-400 block">
                Testimoni Klien
              </span>
              <blockquote className="mt-4 text-base text-zinc-200 leading-relaxed">
                “{activeCase.quote.text}”
              </blockquote>
            </div>

            <div className="mt-8 pt-5 border-t border-zinc-800">
              <p className="text-sm font-bold text-white">{activeCase.quote.author}</p>
              <p className="text-xs text-zinc-400 mt-0.5">
                {activeCase.quote.role} · {activeCase.quote.organization}
              </p>
            </div>
          </div>
        </div>

        {/* Studio Workflow Anchor */}
        <div id="alur-kerja" className="mt-16 pt-14 border-t border-zinc-800">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-wider text-blue-400">
              Alur Kerja Kelompok One Vision
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
              Tiga tahap terstruktur dari konsep hingga barang siap pakai
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step.index}
                className="bg-[#14161D] border border-zinc-800 rounded-xl p-6 flex flex-col"
              >
                <span className="text-xs font-mono font-semibold text-blue-400 tabular-nums">
                  {step.index}.
                </span>
                <h3 className="mt-2 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
