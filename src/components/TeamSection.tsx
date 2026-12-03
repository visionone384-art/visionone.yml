import { resolveAssetUrl } from '../utils/assetPath';

interface TeamMember {
  index: string;
  name: string;
  monogram?: string;
  division: string;
  photoPath?: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    index: '01',
    name: 'Muhammad Dhafa Wahyudi',
    monogram: 'D',
    division: 'Desain Grafis & Pra-Cetak',
  },
  {
    index: '02',
    name: 'Kasih Safitri',
    division: 'Produksi Mug Custom',
    photoPath: '/assets/aistudio/WhatsApp_Image_2026-09-17_at_13.44.38__2__copy_aa673bba.png',
  },
  {
    index: '03',
    name: 'Yermia Padang',
    division: 'ID Card & Lanyard',
    photoPath: '/assets/aistudio/WhatsApp_Image_2026-09-17_at_13.44.38__4__copy_0045f361.png',
  },
  {
    index: '04',
    name: 'Aina Syahkiyah Aulia',
    division: 'Cetak Brosur & Offset',
    photoPath: '/assets/aistudio/WhatsApp_Image_2026-09-17_at_13.44.38__3__copy_43d322e0.png',
  },
  {
    index: '05',
    name: 'Muhammad Sandi Maulana',
    monogram: 'S',
    division: 'Katalog & Finishing',
  },
];

export function TeamSection() {
  return (
    <section id="tim" className="py-16 lg:py-20 bg-[#0E1015] border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-8 border-b border-zinc-800">
          <p className="text-xs font-medium uppercase tracking-wider text-blue-400">
            Tim Kelompok One Vision
          </p>
          <h2
            className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Satu visi, satu misi, satu tujuan di balik setiap hasil cetak
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400">
            Lima anggota kelompok One Vision yang berkolaborasi langsung menangani konsep desain
            hingga pengemasan akhir pesanan Anda.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.index}
              className="bg-[#14161D] border border-zinc-800 rounded-xl overflow-hidden flex flex-col"
            >
              {member.photoPath ? (
                <div className="aspect-[4/5] w-full bg-zinc-100 overflow-hidden pt-2">
                  <img
                    src={resolveAssetUrl(member.photoPath)}
                    alt={`${member.name} — Anggota Kelompok One Vision`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ) : (
                <div
                  aria-label={`${member.name} — Anggota Kelompok One Vision`}
                  className="aspect-[4/5] w-full bg-[#0B0C10] flex items-center justify-center"
                >
                  <div className="w-16 h-16 rounded-full border border-zinc-800 bg-[#14161D] flex items-center justify-center">
                    <span className="text-2xl font-bold text-zinc-300">
                      {member.monogram ?? member.name.charAt(0)}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-4 border-t border-zinc-800 bg-[#14161D] flex-1">
                <span className="text-xs font-mono text-zinc-400 tabular-nums block">
                  {member.index} · {member.division}
                </span>
                <h3 className="mt-1 text-base font-bold text-white leading-snug">
                  {member.name}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
