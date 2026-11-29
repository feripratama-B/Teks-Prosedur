import { useState } from 'react';
import {
  DISSECTION_PROCEDURE,
  INFUSED_WATER_IMAGE,
  MODULE_3_QUIZ,
} from '../data/learningData';
import type { LanguageFeature, StructurePart } from '../types';
import MediaFrame from './MediaFrame';

const STRUCTURE_META: Record<
  StructurePart,
  { title: string; badgeClass: string; borderClass: string }
> = {
  tujuan: {
    title: '1. Tujuan',
    badgeClass: 'bg-sky-100 text-sky-900',
    borderClass: 'border-sky-300 bg-sky-50/40',
  },
  alat_bahan: {
    title: '2. Alat dan Bahan',
    badgeClass: 'bg-amber-100 text-amber-900',
    borderClass: 'border-amber-300 bg-amber-50/40',
  },
  langkah: {
    title: '3. Langkah-langkah',
    badgeClass: 'bg-emerald-100 text-emerald-900',
    borderClass: 'border-emerald-300 bg-emerald-50/40',
  },
  penutup: {
    title: '4. Penutup',
    badgeClass: 'bg-slate-200 text-slate-900',
    borderClass: 'border-slate-400 bg-slate-100/70',
  },
};

const LANGUAGE_META: Record<
  LanguageFeature,
  { label: string; highlightClass: string; summary: string }
> = {
  imperatif: {
    label: 'Kalimat / Kata Kerja Imperatif (Perintah)',
    highlightClass: 'bg-emerald-200 text-emerald-950 font-semibold px-1 rounded',
    summary: 'Memberi perintah atau instruksi langsung, seperti cucilah, irislah, masukkan, tuangkan.',
  },
  konjungsi: {
    label: 'Konjungsi Urutan (Temporal)',
    highlightClass: 'bg-sky-200 text-sky-950 font-semibold px-1 rounded',
    summary: 'Menghubungkan urutan waktu antarlangkah: Pertama, Selanjutnya, Kemudian, Setelah itu.',
  },
  keterangan: {
    label: 'Kata Keterangan (Takaran, Alat, Cara, Waktu)',
    highlightClass: 'bg-amber-200 text-amber-950 font-semibold px-1 rounded',
    summary: 'Menjelaskan ukuran pasti dan cara pengerjaan: 500 ml, dengan air mengalir, selama 2 jam.',
  },
  aktif: {
    label: 'Kata Kerja Aktif',
    highlightClass: 'bg-slate-300 text-slate-950 font-semibold px-1 rounded',
    summary: 'Kata kerja berimbuhan me- yang menunjukkan tindakan subjek: menyatu, menikmati.',
  },
};

export default function Module3ProcedureText() {
  const [selectedStructure, setSelectedStructure] = useState<StructurePart | 'all'>('all');
  const [activeFeature, setActiveFeature] = useState<LanguageFeature | 'all'>('all');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const activeStructureBlock =
    selectedStructure === 'all'
      ? null
      : DISSECTION_PROCEDURE.blocks.find((b) => b.part === selectedStructure) ?? null;

  return (
    <div className="space-y-10">
      {/* Intro & Visual */}
      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <h2 className="text-xl font-bold text-slate-900">
            Apa Itu Teks Prosedur?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            <strong>Teks prosedur</strong> adalah teks yang berisi tujuan dan langkah-langkah
            berurutan untuk membuat, melakukan, atau menggunakan sesuatu secara tepat dan
            aman. Dalam <em>Misi Hidup Sehat</em>, teks prosedur membantu siapa saja meniru
            cara pembuatan makanan atau minuman sehat dengan takaran yang benar.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-xs font-semibold text-slate-900">4 Struktur Utama</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                1) Tujuan · 2) Alat dan Bahan · 3) Langkah-langkah · 4) Penutup (opsional).
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-xs font-semibold text-slate-900">4 Kaidah Kebahasaan</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Kalimat imperatif, konjungsi urutan, kata kerja aktif, dan kata keterangan
                takaran/cara/waktu.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <MediaFrame
            src={INFUSED_WATER_IMAGE}
            alt="Persiapan alat dan bahan infused water lemon dan daun mint di atas meja dapur bersih dengan gelas ukur"
            caption="Contoh objek teks prosedur sehat: pembuatan infused water lemon & mint dengan gelas ukur 500 ml."
            className="flex h-full flex-col"
            aspectClass="aspect-[4/3] lg:aspect-auto lg:flex-1"
          />
        </div>
      </section>

      {/* Bedah Teks Interaktif */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Bedah Teks Prosedur Interaktif
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Pilih filter <strong>Struktur Teks</strong> atau{' '}
            <strong>Kaidah Kebahasaan</strong> di bawah ini untuk menyoroti bagian yang
            ingin kamu pelajari langsung pada teks.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-5 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold text-slate-600">
              Sorot Struktur Teks Prosedur:
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedStructure('all')}
                className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedStructure === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Semua Struktur
              </button>
              {(['tujuan', 'alat_bahan', 'langkah', 'penutup'] as StructurePart[]).map(
                (part) => (
                  <button
                    key={part}
                    type="button"
                    onClick={() => setSelectedStructure(part)}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      selectedStructure === part
                        ? 'bg-emerald-600 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {STRUCTURE_META[part].title}
                  </button>
                )
              )}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-600">
              Sorot Kaidah Kebahasaan:
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveFeature('all')}
                className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeFeature === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Tampilkan Semua Kaidah
              </button>
              {(['imperatif', 'konjungsi', 'keterangan', 'aktif'] as LanguageFeature[]).map(
                (feat) => (
                  <button
                    key={feat}
                    type="button"
                    onClick={() => setActiveFeature(feat)}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      activeFeature === feat
                        ? 'bg-sky-700 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {feat === 'imperatif'
                      ? 'Imperatif'
                      : feat === 'konjungsi'
                        ? 'Konjungsi Urutan'
                        : feat === 'keterangan'
                          ? 'Keterangan'
                          : 'Kata Kerja Aktif'}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {/* Annotated Text Viewer + Context Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8">
            <h3 className="border-b border-slate-200 pb-3 text-lg font-bold text-slate-900">
              {DISSECTION_PROCEDURE.title}
            </h3>

            <div className="space-y-4">
              {DISSECTION_PROCEDURE.blocks.map((block) => {
                const isDimmed =
                  selectedStructure !== 'all' && selectedStructure !== block.part;
                const styleMeta = STRUCTURE_META[block.part];

                return (
                  <div
                    key={block.id}
                    onClick={() => setSelectedStructure(block.part)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedStructure(block.part);
                      }
                    }}
                    className={`cursor-pointer rounded-xl border p-4 transition-opacity ${
                      selectedStructure === block.part
                        ? styleMeta.borderClass
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    } ${isDimmed ? 'opacity-40' : 'opacity-100'}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-block rounded px-2 py-0.5 text-xs font-semibold ${styleMeta.badgeClass}`}
                      >
                        {block.label}
                      </span>
                      <span className="text-xs text-slate-500">Klik untuk detail</span>
                    </div>

                    <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-800">
                      {block.lines.map((line, lIdx) => (
                        <p key={lIdx}>
                          {line.map((tok, tIdx) => {
                            const shouldHighlight =
                              tok.feature &&
                              (activeFeature === 'all' || activeFeature === tok.feature);

                            return (
                              <span
                                key={tIdx}
                                className={
                                  shouldHighlight && tok.feature
                                    ? LANGUAGE_META[tok.feature].highlightClass
                                    : undefined
                                }
                              >
                                {tok.text}
                              </span>
                            );
                          })}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Legend & Explanation Deck */}
          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold text-slate-500">Penjelasan Struktur</p>
              {activeStructureBlock ? (
                <div className="mt-2">
                  <h4 className="text-base font-bold text-slate-900">
                    Bagian: {activeStructureBlock.label}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {activeStructureBlock.explanation}
                  </p>
                </div>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Klik salah satu blok teks atau tombol struktur untuk membaca penjelasan
                  fungsi bagian tersebut.
                </p>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold text-slate-500">
                Legenda Kaidah Kebahasaan
              </p>
              <div className="mt-3 space-y-3">
                {(['imperatif', 'konjungsi', 'keterangan', 'aktif'] as LanguageFeature[]).map(
                  (feat) => {
                    const meta = LANGUAGE_META[feat];
                    const isFocused = activeFeature === 'all' || activeFeature === feat;
                    return (
                      <div
                        key={feat}
                        className={`rounded-lg border border-slate-200 p-3 text-xs transition-opacity ${
                          isFocused ? 'opacity-100' : 'opacity-45'
                        }`}
                      >
                        <span className={meta.highlightClass}>{meta.label}</span>
                        <p className="mt-1.5 leading-relaxed text-slate-600">
                          {meta.summary}
                        </p>
                      </div>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Misi Detektif 4 Soal */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-900">
          Misi Detektif Struktur & Kaidah Kebahasaan
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Uji ketelitianmu mengenali ciri kebahasaan dan struktur teks prosedur.
        </p>

        <div className="mt-5 space-y-6">
          {MODULE_3_QUIZ.map((item, idx) => {
            const chosen = quizAnswers[idx];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === item.correctIndex;

            return (
              <div
                key={idx}
                className="border-t border-slate-200 pt-5 first:border-t-0 first:pt-0"
              >
                <p className="text-sm font-semibold text-slate-900">
                  {idx + 1}. {item.question}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2">
                  {item.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() =>
                        setQuizAnswers((prev) => ({ ...prev, [idx]: oIdx }))
                      }
                      className={`rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${
                        chosen === oIdx
                          ? oIdx === item.correctIndex
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium'
                            : 'border-red-400 bg-red-50 text-red-900 font-medium'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {isAnswered && (
                  <p
                    className={`mt-2 text-xs font-medium ${
                      isCorrect ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {isCorrect ? '✓ Benar: ' : '✕ Belum tepat: '}
                    {item.explanation}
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
