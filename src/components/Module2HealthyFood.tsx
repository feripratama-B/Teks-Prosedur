import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, Scale } from 'lucide-react';
import {
  CANTEEN_ITEMS,
  HEALTHY_PLATE_IMAGE,
  SUGAR_PRODUCTS,
} from '../data/learningData';
import MediaFrame from './MediaFrame';

export default function Module2HealthyFood() {
  const [activeTab, setActiveTab] = useState<'sortir' | 'gula'>('sortir');

  // Tab 1: Laboratorium Sortir Kantin
  const [decisions, setDecisions] = useState<Record<string, 'sehat' | 'batasi'>>({});

  // Tab 2: Kalkulator Takaran Gula (STEM Math)
  const [selectedProductId, setSelectedProductId] = useState<string>(SUGAR_PRODUCTS[1].id);
  const [servingsPerDay, setServingsPerDay] = useState<number>(1);

  const selectedProduct =
    SUGAR_PRODUCTS.find((p) => p.id === selectedProductId) ?? SUGAR_PRODUCTS[0];

  const totalSugarGrams = selectedProduct.sugarPerServingGrams * servingsPerDay;
  const totalTeaspoons = (totalSugarGrams / 4).toFixed(1);
  const dailyLimitGrams = 25;
  const percentOfLimit = Math.round((totalSugarGrams / dailyLimitGrams) * 100);
  const exceedsLimit = totalSugarGrams > dailyLimitGrams;

  const sortedCount = Object.keys(decisions).length;
  const correctSortCount = CANTEEN_ITEMS.filter((item) => {
    const choice = decisions[item.id];
    if (!choice) return false;
    return (choice === 'sehat') === item.isHealthy;
  }).length;

  return (
    <div className="space-y-10">
      {/* Panduan Isi Piringku */}
      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Ciri Makanan & Minuman Sehat Menurut Prinsip “Isi Piringku”
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Makanan sehat tidak harus mahal. Kuncinya adalah keseimbangan komposisi gizi
              dan minim bahan tambahan berlebih (gula, garam/natrium, dan lemak trans).
              Kementerian Kesehatan RI menetapkan panduan <strong>Isi Piringku</strong> dan
              batas aman gula harian remaja maksimal{' '}
              <strong className="font-mono">25 gram</strong> (sekitar{' '}
              <strong className="font-mono">6 sendok teh</strong>) per hari.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
                <p className="text-xs font-semibold text-emerald-800">
                  ✓ Ciri Asupan Sehat
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                  <li>1. Kaya serat alami (sayur, buah segar, biji-bijian).</li>
                  <li>2. Protein lengkap (telur, ikan, ayam, tempe, tahu).</li>
                  <li>3. Tanpa pemanis, pewarna, atau pengawet berlebih.</li>
                  <li>4. Diolah secara higienis (rebus, kukus, panggang).</li>
                </ul>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4">
                <p className="text-xs font-semibold text-amber-800">
                  ▲ Asupan yang Perlu Dibatasi
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                  <li>1. Minuman kemasan manis (sering &gt; 20 g gula/botol).</li>
                  <li>2. Camilan keripik tinggi natrium (&gt; 400 mg/bungkus).</li>
                  <li>3. Gorengan berlemak jenuh dari minyak pakai ulang.</li>
                  <li>4. Makanan ultra-proses dengan saus pewarna buatan.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 border-t border-slate-200 pt-4 text-xs text-slate-600">
            <Info className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
            <span>
              Rumus konversi STEM: <strong>1 sendok teh (sdt) gula = 4 gram gula</strong>.
              Batas harian remaja = 25 gram.
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <MediaFrame
            src={HEALTHY_PLATE_IMAGE}
            alt="Panduan Isi Piringku: 1/4 nasi, 1/4 lauk protein ayam dan tempe, 1/4 sayur hijau, 1/4 buah pepaya semangka, serta segelas air putih"
            caption="Komposisi Isi Piringku: setengah piring sayur dan buah, setengah piring makanan pokok dan lauk berprotein."
            className="flex h-full flex-col"
            aspectClass="aspect-[4/3] lg:aspect-auto lg:flex-1"
          />
        </div>
      </section>

      {/* Interactive Tabs */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('sortir')}
              className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'sortir'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              1. Laboratorium Sortir Kantin (8 Item)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('gula')}
              className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'gula'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2. Kalkulator Gula Kemasan (STEM Math)
            </button>
          </div>

          {activeTab === 'sortir' && (
            <div className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
              Tersortir: {sortedCount}/{CANTEEN_ITEMS.length} · Benar: {correctSortCount}
            </div>
          )}
        </div>

        {activeTab === 'sortir' ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {CANTEEN_ITEMS.map((item) => {
              const choice = decisions[item.id];
              const isEvaluated = choice !== undefined;
              const isCorrect = isEvaluated && (choice === 'sehat') === item.isHealthy;

              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between rounded-xl border bg-white p-5 ${
                    isEvaluated
                      ? isCorrect
                        ? 'border-emerald-300'
                        : 'border-red-300'
                      : 'border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          {item.category === 'minuman' ? 'Minuman' : 'Makanan'}
                        </p>
                        <h3 className="mt-0.5 text-base font-semibold text-slate-900">
                          {item.name}
                        </h3>
                      </div>

                      {isEvaluated && (
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap shrink-0 ${
                            isCorrect ? 'text-emerald-700' : 'text-red-700'
                          }`}
                        >
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                              <span>Tepat</span>
                            </>
                          ) : (
                            <>
                              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                              <span>Periksa Ulang</span>
                            </>
                          )}
                        </span>
                      )}
                    </div>

                    {/* Nutrition Facts Strip */}
                    <div className="mt-3 grid grid-cols-4 gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-center font-mono text-xs tabular-nums">
                      <div>
                        <p className="text-slate-500">Kalori</p>
                        <p className="font-semibold text-slate-900">{item.calories} kkal</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Gula</p>
                        <p className="font-semibold text-slate-900">{item.sugarGrams} g</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Natrium</p>
                        <p className="font-semibold text-slate-900">{item.sodiumMg} mg</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Serat</p>
                        <p className="font-semibold text-slate-900">{item.fiberGrams} g</p>
                      </div>
                    </div>

                    {isEvaluated && (
                      <div className="mt-3 space-y-1.5 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                        <p>
                          <strong className="text-slate-900">Analisis Gizi:</strong>{' '}
                          {item.reason}
                        </p>
                        <p>
                          <strong className="text-emerald-800">Rekomendasi:</strong>{' '}
                          {item.healthySwap}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setDecisions((prev) => ({ ...prev, [item.id]: 'sehat' }))
                      }
                      className={`min-h-[40px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                        choice === 'sehat'
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      Sehat & Bergizi
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDecisions((prev) => ({ ...prev, [item.id]: 'batasi' }))
                      }
                      className={`min-h-[40px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                        choice === 'batasi'
                          ? 'border-amber-600 bg-amber-600 text-white'
                          : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      Kurang Sehat (Batasi)
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Tab 2: Kalkulator Takaran Gula */
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Pilih Produk Minuman untuk Dianalisis
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Bandingkan minuman kemasan populer dengan infused water buatan sendiri.
                </p>
              </div>

              <div className="space-y-2">
                {SUGAR_PRODUCTS.map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => setSelectedProductId(prod.id)}
                    className={`w-full rounded-lg border p-3.5 text-left transition-colors ${
                      prod.id === selectedProduct.id
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">{prod.name}</span>
                      <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums whitespace-nowrap">
                        {prod.sugarPerServingGrams} g gula
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">{prod.servingLabel}</p>
                  </button>
                ))}
              </div>

              <div className="border-t border-slate-200 pt-4">
                <p className="text-sm font-semibold text-slate-800">
                  Jumlah Porsi Diminum dalam Sehari
                </p>
                <div className="mt-2.5 flex gap-2">
                  {[1, 2, 3].map((qty) => (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => setServingsPerDay(qty)}
                      className={`min-h-[40px] flex-1 rounded-lg border px-3 py-2 font-mono text-sm font-semibold transition-colors tabular-nums ${
                        servingsPerDay === qty
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      {qty}× porsi
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2">
                  <Scale className="h-5 w-5 text-slate-700" aria-hidden="true" />
                  <h3 className="text-base font-bold text-slate-900">
                    Hasil Perhitungan Takaran Gula
                  </h3>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                    exceedsLimit
                      ? 'border-red-300 bg-red-50 text-red-800'
                      : 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  }`}
                >
                  {exceedsLimit ? (
                    <>
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                      <span>Melebihi Batas Aman Harian</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Dalam Batas Aman Harian</span>
                    </>
                  )}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Total Gula Harian</p>
                  <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                    {totalSugarGrams} g
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                    {selectedProduct.sugarPerServingGrams} g × {servingsPerDay} porsi
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Setara Sendok Teh</p>
                  <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                    {totalTeaspoons} sdt
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                    ({totalSugarGrams} ÷ 4 gram/sdt)
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Persentase Batas 25 g</p>
                  <p
                    className={`mt-1 font-mono text-2xl font-bold tabular-nums ${
                      exceedsLimit ? 'text-red-700' : 'text-emerald-700'
                    }`}
                  >
                    {percentOfLimit}%
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                    Kalori: {selectedProduct.caloriesPerServing * servingsPerDay} kkal
                  </p>
                </div>
              </div>

              {/* Visual Bar vs 25g threshold */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                  <span>Perbandingan terhadap Batas Aman Remaja (25 gram = 100%)</span>
                  <span className="font-mono tabular-nums">{totalSugarGrams} / 25 g</span>
                </div>
                <div className="relative mt-2 h-5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${
                      exceedsLimit ? 'bg-red-500' : 'bg-emerald-600'
                    }`}
                    style={{ width: `${Math.min(100, percentOfLimit)}%` }}
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  <strong>Catatan Gizi:</strong> {selectedProduct.notes}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
