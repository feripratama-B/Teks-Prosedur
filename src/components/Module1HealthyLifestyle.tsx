import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, RotateCcw } from 'lucide-react';
import { LIFESTYLE_PILLARS, MODULE_1_CHECKS } from '../data/learningData';

type SnackChoice = 'manis' | 'campuran' | 'seimbang';

export default function Module1HealthyLifestyle() {
  const [selectedPillarId, setSelectedPillarId] = useState<string>(LIFESTYLE_PILLARS[0].id);

  // STEM Daily Habit Simulator states
  const [waterGlasses, setWaterGlasses] = useState<number>(4);
  const [snackChoice, setSnackChoice] = useState<SnackChoice>('manis');
  const [activityMinutes, setActivityMinutes] = useState<number>(20);
  const [sleepHours, setSleepHours] = useState<number>(6.5);

  // Quick check answers
  const [checkAnswers, setCheckAnswers] = useState<Record<number, number>>({});

  const activePillar =
    LIFESTYLE_PILLARS.find((p) => p.id === selectedPillarId) ?? LIFESTYLE_PILLARS[0];

  const simulation = useMemo(() => {
    const waterScore = Math.min(25, Math.round((waterGlasses / 8) * 25));
    const snackScore = snackChoice === 'seimbang' ? 30 : snackChoice === 'campuran' ? 18 : 6;
    const activityScore = Math.min(20, Math.round((activityMinutes / 60) * 20));
    const sleepDelta = Math.abs(sleepHours - 8.5);
    const sleepScore = Math.max(4, Math.round(25 - sleepDelta * 5));

    const totalScore = Math.min(100, waterScore + snackScore + activityScore + sleepScore);

    const energyFocus = Math.min(
      100,
      Math.round(waterScore * 1.4 + sleepScore * 1.4 + snackScore * 1.0)
    );
    const sugarStability =
      snackChoice === 'seimbang' ? 92 : snackChoice === 'campuran' ? 64 : 28;
    const stamina = Math.min(100, Math.round(activityScore * 2.8 + sleepScore * 1.6));

    let statusLabel = 'Perlu Perbaikan Segera';
    let statusType: 'warning' | 'caution' | 'optimal' = 'warning';
    let diagnosis =
      'Pola kebiasaan ini berisiko menyebabkan kelelahan, rasa mengantuk setelah istirahat, dan penurunan fokus belajar.';

    if (totalScore >= 80) {
      statusLabel = 'Optimal (Pola Hidup Sehat Terpenuhi)';
      statusType = 'optimal';
      diagnosis =
        'Luar biasa! Tubuh terhidrasi baik, gula darah stabil, dan otak mendapat cukup oksigen serta istirahat untuk belajar.';
    } else if (totalScore >= 55) {
      statusLabel = 'Cukup Baik (Masih Bisa Ditingkatkan)';
      statusType = 'caution';
      diagnosis =
        'Kondisi tubuh cukup stabil, namun menambah asupan air putih atau mengganti jajanan manis akan meningkatkan fokus belajar.';
    }

    return {
      totalScore,
      energyFocus,
      sugarStability,
      stamina,
      statusLabel,
      statusType,
      diagnosis,
    };
  }, [waterGlasses, snackChoice, activityMinutes, sleepHours]);

  const handleResetSimulation = () => {
    setWaterGlasses(4);
    setSnackChoice('manis');
    setActivityMinutes(20);
    setSleepHours(6.5);
  };

  return (
    <div className="space-y-10">
      {/* Pengertian Inti */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-bold text-slate-900">
          Apa Itu Pola Hidup Sehat?
        </h2>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-700">
          <strong>Pola hidup sehat</strong> adalah komitmen jangka panjang untuk menjaga
          keseimbangan tubuh dan pikiran melalui kebiasaan harian yang teratur: memilih
          makanan bergizi seimbang, mencukupi kebutuhan air putih, beraktivitas fisik secara
          rutin, menjaga kebersihan, dan tidur cukup. Bagi pelajar SMP, pola hidup sehat
          secara langsung menentukan daya konsentrasi, suasana hati, dan ketahanan tubuh
          di sekolah.
        </p>

        {/* 4 Pilar Interaktif */}
        <div className="mt-6">
          <p className="text-xs font-semibold text-slate-500">
            Klik setiap pilar untuk mempelajari penerapannya di sekolah:
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {LIFESTYLE_PILLARS.map((pillar) => {
              const active = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedPillarId(pillar.id)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-emerald-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {pillar.title}
                </button>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-3">
            <div>
              <p className="text-xs font-semibold text-emerald-700">Penjelasan Pilar</p>
              <h3 className="mt-1 text-base font-semibold text-slate-900">
                {activePillar.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {activePillar.summary}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-sky-700">Fakta Sains (Biologi)</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {activePillar.scienceFact}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-700">Contoh Aksi & Target</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {activePillar.schoolExample}
              </p>
              <p className="mt-2 font-mono text-xs font-semibold text-emerald-800">
                Target: {activePillar.targetMetric}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Zone Educational Sandbox: Simulator Kebiasaan Harian */}
      <section aria-labelledby="sim-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="sim-heading" className="text-xl font-bold text-slate-900">
              Simulator Keseimbangan Energi Harian Siswa (STEM)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Ubah empat variabel kebiasaan harian di sebelah kanan dan amati dampaknya
              terhadap kesiapan belajarmu di kelas.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetSimulation}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Simulasi</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Stage: Visual Telemetry & Output (60%) */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Skor Kebugaran Harian
                </p>
                <p className="mt-0.5 font-mono text-3xl font-bold text-slate-900 tabular-nums">
                  {simulation.totalScore}
                  <span className="text-base font-normal text-slate-500"> / 100</span>
                </p>
              </div>

              <div
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold ${
                  simulation.statusType === 'optimal'
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                    : simulation.statusType === 'caution'
                      ? 'border-amber-300 bg-amber-50 text-amber-800'
                      : 'border-red-300 bg-red-50 text-red-800'
                }`}
              >
                {simulation.statusType === 'optimal' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : simulation.statusType === 'caution' ? (
                  <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{simulation.statusLabel}</span>
              </div>
            </div>

            {/* Responsive Meter Bars */}
            <div className="mt-6 space-y-5">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-800">
                    Konsentrasi & Fokus Belajar
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {simulation.energyFocus}%
                  </span>
                </div>
                <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-sky-600 transition-all duration-200"
                    style={{ width: `${simulation.energyFocus}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-800">
                    Kestabilan Gula Darah (Bebas Sugar Crash)
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {simulation.sugarStability}%
                  </span>
                </div>
                <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-200"
                    style={{ width: `${simulation.sugarStability}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-800">
                    Daya Tahan & Stamina Tubuh
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {simulation.stamina}%
                  </span>
                </div>
                <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-amber-500 transition-all duration-200"
                    style={{ width: `${simulation.stamina}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-600">Analisis Ilmiah Kondisi Tubuh</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-800">
                {simulation.diagnosis}
              </p>
            </div>
          </div>

          {/* Right Control Deck (40%) */}
          <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="water-range" className="font-semibold text-slate-800">
                  1. Konsumsi Air Putih
                </label>
                <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                  {waterGlasses} gelas/hari ({(waterGlasses * 0.25).toFixed(2)} L)
                </span>
              </div>
              <input
                id="water-range"
                type="range"
                min={1}
                max={10}
                step={1}
                value={waterGlasses}
                onChange={(e) => setWaterGlasses(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-600"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-500 tabular-nums">
                <span>1 gelas</span>
                <span>Target: 8 gelas</span>
                <span>10 gelas</span>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <p className="text-sm font-semibold text-slate-800">
                2. Pilihan Makanan & Minuman Istirahat
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2">
                {[
                  {
                    id: 'manis' as SnackChoice,
                    label: 'Minuman Manis Kemasan & Gorengan',
                    note: 'Tinggi gula tambahan & lemak jenuh',
                  },
                  {
                    id: 'campuran' as SnackChoice,
                    label: 'Campuran (Kadang Jajan, Kadang Bekal)',
                    note: 'Asupan nutrisi belum konsisten',
                  },
                  {
                    id: 'seimbang' as SnackChoice,
                    label: 'Bekal Gizi Seimbang & Air / Infused Water',
                    note: 'Kaya serat, protein, dan vitamin',
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSnackChoice(opt.id)}
                    className={`rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                      snackChoice === opt.id
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className="text-sm font-medium">{opt.label}</p>
                    <p className="text-xs text-slate-500">{opt.note}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="activity-range" className="font-semibold text-slate-800">
                  3. Aktivitas Fisik / Olahraga
                </label>
                <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                  {activityMinutes} menit/hari
                </span>
              </div>
              <input
                id="activity-range"
                type="range"
                min={0}
                max={90}
                step={10}
                value={activityMinutes}
                onChange={(e) => setActivityMinutes(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-600"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-500 tabular-nums">
                <span>0 mnt</span>
                <span>Target: 60 mnt</span>
                <span>90 mnt</span>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="sleep-range" className="font-semibold text-slate-800">
                  4. Durasi Tidur Malam
                </label>
                <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                  {sleepHours} jam/malam
                </span>
              </div>
              <input
                id="sleep-range"
                type="range"
                min={5}
                max={10}
                step={0.5}
                value={sleepHours}
                onChange={(e) => setSleepHours(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-600"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-500 tabular-nums">
                <span>5 jam</span>
                <span>Ideal: 8–9 jam</span>
                <span>10 jam</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cek Pemahaman Cepat */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-900">
          Cek Pemahaman Konsep Bagian 01
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Jawab tiga pertanyaan singkat berikut untuk menguji pemahamanmu sebelum lanjut ke
          Bagian 02.
        </p>

        <div className="mt-5 space-y-6">
          {MODULE_1_CHECKS.map((item, qIndex) => {
            const chosen = checkAnswers[qIndex];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === item.correctIndex;

            return (
              <div key={qIndex} className="border-t border-slate-200 pt-5 first:border-t-0 first:pt-0">
                <p className="text-sm font-semibold text-slate-900">
                  {qIndex + 1}. {item.question}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2">
                  {item.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() =>
                          setCheckAnswers((prev) => ({ ...prev, [qIndex]: optIdx }))
                        }
                        className={`rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${
                          selected
                            ? optIdx === item.correctIndex
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium'
                              : 'border-red-400 bg-red-50 text-red-900 font-medium'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <p
                    className={`mt-2.5 text-xs font-medium ${
                      isCorrect ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {isCorrect ? '✓ Benar: ' : '✕ Kurang tepat: '}
                    {item.feedback}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
