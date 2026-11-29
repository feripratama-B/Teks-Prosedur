import { ArrowRight, CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import { HERO_CANTEEN_IMAGE, MODULES_META } from '../data/learningData';
import type { ModuleId } from '../types';
import MediaFrame from './MediaFrame';

interface HomeViewProps {
  completedModules: ModuleId[];
  onSelectModule: (id: ModuleId) => void;
  onResetProgress: () => void;
}

export default function HomeView({
  completedModules,
  onSelectModule,
  onResetProgress,
}: HomeViewProps) {
  const completedCount = completedModules.length;
  const totalCount = MODULES_META.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  const nextModule =
    MODULES_META.find((m) => !completedModules.includes(m.id)) ?? MODULES_META[0];

  return (
    <div className="space-y-12">
      {/* Hero Section: Problem-Based Learning STEM Context */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>Bahasa Indonesia</span>
              <span aria-hidden="true">·</span>
              <span>SMP Kelas VII</span>
              <span aria-hidden="true">·</span>
              <span>Materi Teks Prosedur</span>
              <span aria-hidden="true">·</span>
              <span>Pendekatan STEM</span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
              Misi Hidup Sehat
            </h1>

            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-5">
              <p className="text-xs font-semibold tracking-wide text-amber-800">
                Masalah Nyata di Lingkungan Sekolah
              </p>
              <p className="mt-2 text-lg font-semibold leading-snug text-slate-900 sm:text-xl [text-wrap:balance]">
                “Siswa membeli makanan atau minuman yang kurang sehat. Bisakah kita
                menerapkan pola hidup sehat?”
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Setiap hari saat jam istirahat, banyak pelajar memilih minuman kemasan manis
                dan jajanan tinggi garam tanpa membaca nilai gizinya. Melalui misi beruntun
                berbasis Sains, Teknologi, Rekayasa, dan Matematika (STEM), kamu akan
                menyelidiki masalah ini dan merancang solusi nyata berupa{' '}
                <strong className="font-semibold text-slate-900">Teks Prosedur</strong>{' '}
                pembuatan makanan dan minuman sehat.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={() => onSelectModule(nextModule.id)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0"
            >
              <span>
                {completedCount === 0
                  ? 'Mulai Bagian 01'
                  : completedCount === totalCount
                    ? 'Tinjau Ulang Misi'
                    : `Lanjutkan Bagian ${nextModule.numberLabel}`}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="text-sm text-slate-600">
              Progres Misi:{' '}
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {completedCount}/{totalCount} bagian ({progressPercent}%)
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:col-span-5">
          <MediaFrame
            src={HERO_CANTEEN_IMAGE}
            alt="Ilustrasi siswa SMP di kantin sekolah membandingkan buah potong dan air mineral dengan jajanan kemasan manis"
            caption="Studi kasus kantin: memilih asupan bergizi seimbang atau jajanan tinggi gula dan natrium."
            className="flex h-full flex-col"
            aspectClass="aspect-[16/9] lg:aspect-auto lg:flex-1"
          />
        </div>
      </section>

      {/* 4-Column STEM + Bahasa Strip */}
      <section aria-labelledby="stem-heading" className="border-y border-slate-200 py-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="stem-heading" className="text-lg font-semibold text-slate-900">
            Integrasi STEM dan Bahasa Indonesia
          </h2>
          <p className="text-sm text-slate-600">
            Empat pilar pemecahan masalah menuju karya teks prosedur autentik
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-sky-700">Science (Sains)</p>
            <h3 className="mt-1.5 text-base font-semibold text-slate-900">
              Analisis Gizi & Hidrasi
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Memahami dampak gula berlebih, natrium, dan kurang air putih terhadap energi
              dan fokus belajar siswa.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-emerald-700">Technology (Teknologi)</p>
            <h3 className="mt-1.5 text-base font-semibold text-slate-900">
              Media & Studio Digital
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Menggunakan simulasi interaktif, label nutrisi digital, dan editor terstruktur
              untuk menyusun prosedur.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-amber-700">Engineering (Rekayasa)</p>
            <h3 className="mt-1.5 text-base font-semibold text-slate-900">
              Urutan Langkah Algoritmik
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Merancang alur pembuatan makanan/minuman sehat secara kronologis, higienis,
              dan bebas kesalahan.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-slate-700">Mathematics & Bahasa</p>
            <h3 className="mt-1.5 text-base font-semibold text-slate-900">
              Takaran & Kaidah Prosedur
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Menghitung batas gula (gram/sdt) dan kalibrasi porsi dalam kalimat imperatif
              yang baku.
            </p>
          </div>
        </div>
      </section>

      {/* Menu 6 Bagian Beruntun */}
      <section id="daftar-misi" aria-labelledby="menu-misi-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="menu-misi-heading" className="text-2xl font-bold text-slate-900">
              Menu 6 Bagian Beruntun
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Ikuti misi secara berurutan dari Bagian 01 hingga Bagian 06. Bagian yang telah
              diselesaikan ditandai dengan tanda centang hijau.
            </p>
          </div>

          {completedCount > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Atur Ulang Progres</span>
            </button>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-600">
            <span>Kemajuan Misi Hidup Sehat</span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              {completedCount} dari {totalCount} Bagian Selesai ({progressPercent}%)
            </span>
          </div>
          <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-emerald-600 transition-transform duration-300"
              style={{
                width: '100%',
                transform: `scaleX(${progressPercent / 100})`,
                transformOrigin: 'left',
              }}
            />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {MODULES_META.map((mod) => {
            const isCompleted = completedModules.includes(mod.id);
            const isNext = nextModule.id === mod.id && !isCompleted;

            return (
              <div
                key={mod.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-6 transition-colors ${
                  isCompleted
                    ? 'border-emerald-300 bg-emerald-50/20'
                    : isNext
                      ? 'border-slate-400'
                      : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-sm font-semibold text-slate-500 tabular-nums">
                      Bagian {mod.numberLabel}
                    </span>

                    {isCompleted ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Selesai</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <Circle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{isNext ? 'Langkah Berikutnya' : 'Belum Selesai'}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-semibold leading-snug text-slate-900 [text-wrap:balance]">
                    {mod.numberLabel}. {mod.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>{mod.stemFocus}</span>
                    <span className="tabular-nums">{mod.estimatedMinutes} mnt</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectModule(mod.id)}
                    className={`mt-3 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                      isCompleted
                        ? 'border border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-50'
                        : isNext
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <span>
                      {isCompleted
                        ? 'Buka Kembali'
                        : isNext
                          ? 'Mulai Bagian Ini'
                          : 'Buka Bagian Ini'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
