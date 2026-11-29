import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  RotateCcw,
  AlertTriangle,
} from 'lucide-react';
import {
  SCRAMBLED_SMOOTHIE_STEPS,
  SMOOTHIE_PREP_IMAGE,
  WRITING_STAGES,
} from '../data/learningData';
import type { ScrambledStep } from '../types';
import MediaFrame from './MediaFrame';

export default function Module4HowToWrite() {
  const [activeStage, setActiveStage] = useState<number>(1);
  const [steps, setSteps] = useState<ScrambledStep[]>(() => [
    ...SCRAMBLED_SMOOTHIE_STEPS,
  ]);
  const [checkedOrder, setCheckedOrder] = useState<boolean>(false);

  const currentStage =
    WRITING_STAGES.find((s) => s.step === activeStage) ?? WRITING_STAGES[0];

  const moveStep = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= steps.length) return;
    const updated = [...steps];
    const temp = updated[index];
    updated[index] = updated[target];
    updated[target] = temp;
    setSteps(updated);
    setCheckedOrder(false);
  };

  const handleResetOrder = () => {
    setSteps([...SCRAMBLED_SMOOTHIE_STEPS]);
    setCheckedOrder(false);
  };

  const correctPositionsCount = steps.filter(
    (step, idx) => step.correctOrder === idx + 1
  ).length;
  const isAllCorrect = correctPositionsCount === steps.length;

  return (
    <div className="space-y-10">
      {/* 5 Tahap Menulis Teks Prosedur */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-bold text-slate-900">
          Lima Tahap Menulis Teks Prosedur yang Efektif
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Pilih setiap tahap berikut untuk melihat panduan penulisan beserta perbandingan
          kalimat sebelum dan sesudah disunting.
        </p>

        {/* Stage Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {WRITING_STAGES.map((stage) => (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActiveStage(stage.step)}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeStage === stage.step
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Tahap {stage.step}: {stage.title.split(' ').slice(0, 2).join(' ')}
            </button>
          ))}
        </div>

        {/* Active Stage Card */}
        <div className="mt-5 space-y-5 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div>
            <p className="text-xs font-semibold text-emerald-700">
              Tahap 0{currentStage.step} dari 05
            </p>
            <h3 className="mt-1 text-lg font-bold text-slate-900">
              {currentStage.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              {currentStage.instruction}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-red-200 bg-white p-4">
              <p className="text-xs font-semibold text-red-700">
                ✕ Contoh Sebelum Disunting (Kurang Tepat)
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                “{currentStage.beforeExample}”
              </p>
            </div>

            <div className="rounded-lg border border-emerald-200 bg-white p-4">
              <p className="text-xs font-semibold text-emerald-700">
                ✓ Contoh Sesudah Disunting (Baku & Terukur)
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-900">
                “{currentStage.afterExample}”
              </p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-slate-600">
            <strong className="text-slate-900">Mengapa diperbaiki?</strong>{' '}
            {currentStage.reason}
          </p>
        </div>
      </section>

      {/* Tantangan Susun Langkah Algoritmik */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Latihan Logika Urutan: Susun Langkah Pembuatan Smoothie Sehat
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Langkah-langkah di bawah ini masih acak. Gunakan tombol{' '}
              <strong>Naik</strong> dan <strong>Turun</strong> untuk menyusunnya menjadi
              urutan kronologis yang logis (Tahap persiapan → pengolahan → penyajian).
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetOrder}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Acak Ulang</span>
          </button>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <MediaFrame
              src={SMOOTHIE_PREP_IMAGE}
              alt="Bahan smoothie pisang, daun bayam segar, dan susu oat dalam gelas ukur"
              caption="Bahan: 1 buah pisang matang, 30 gram bayam muda, dan 200 ml susu oat tawar."
            />
          </div>

          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-8">
            {steps.map((step, index) => {
              const isPosCorrect = step.correctOrder === index + 1;

              return (
                <div
                  key={step.id}
                  className={`flex items-start justify-between gap-4 rounded-xl border p-4 transition-colors ${
                    checkedOrder
                      ? isPosCorrect
                        ? 'border-emerald-300 bg-emerald-50/40'
                        : 'border-amber-300 bg-amber-50/40'
                      : 'border-slate-200 bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white font-mono text-xs font-bold text-slate-800 tabular-nums">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm leading-relaxed text-slate-900">
                        {step.text}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Petunjuk kebahasaan: {step.languageNote}
                      </p>
                      {checkedOrder && (
                        <p
                          className={`mt-1.5 inline-flex items-center gap-1 text-xs font-semibold ${
                            isPosCorrect ? 'text-emerald-700' : 'text-amber-800'
                          }`}
                        >
                          {isPosCorrect ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Posisi langkah tepat</span>
                            </>
                          ) : (
                            <>
                              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>
                                Posisi belum tepat (seharusnya di urutan ke-
                                {step.correctOrder})
                              </span>
                            </>
                          )}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveStep(index, -1)}
                      disabled={index === 0}
                      aria-label={`Pindahkan langkah ${index + 1} ke atas`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveStep(index, 1)}
                      disabled={index === steps.length - 1}
                      aria-label={`Pindahkan langkah ${index + 1} ke bawah`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setCheckedOrder(true)}
                className="min-h-[42px] rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap"
              >
                Periksa Urutan Langkah
              </button>

              {checkedOrder && (
                <div className="text-sm font-semibold">
                  {isAllCorrect ? (
                    <span className="inline-flex items-center gap-1.5 text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Sempurna! Semua 5 langkah sudah tersusun secara logis.</span>
                    </span>
                  ) : (
                    <span className="font-mono text-amber-800 tabular-nums">
                      {correctPositionsCount} dari {steps.length} langkah berada di posisi
                      yang tepat.
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
