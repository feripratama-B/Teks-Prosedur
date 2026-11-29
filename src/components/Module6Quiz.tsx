import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/learningData';

interface Module6QuizProps {
  onQuizCompleted: () => void;
  allOtherModulesDone: boolean;
}

export default function Module6Quiz({
  onQuizCompleted,
  allOtherModulesDone,
}: Module6QuizProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [studentName, setStudentName] = useState<string>('');
  const [studentClass, setStudentClass] = useState<string>('VII-A');

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const totalQuestions = QUIZ_QUESTIONS.length;

  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const finalScore = Math.round((correctCount / totalQuestions) * 100);

  const handleSelectOption = (optIndex: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optIndex }));
  };

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    onQuizCompleted();
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
  };

  if (submitted) {
    const passed = finalScore >= 70;

    return (
      <div className="space-y-8">
        {/* Ringkasan Skor */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <p className="text-xs font-semibold text-emerald-700">
                Hasil Evaluasi Akhir Misi Hidup Sehat
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                {passed
                  ? 'Selamat! Kamu Menguasai Materi Misi Hidup Sehat'
                  : 'Terus Berlatih! Tinjau Kembali Pembahasan di Bawah'}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Jawaban benar{' '}
                <strong className="font-mono tabular-nums">
                  {correctCount} dari {totalQuestions}
                </strong>{' '}
                soal.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-center">
                <p className="text-xs text-slate-500">Skor Akhir</p>
                <p
                  className={`font-mono text-3xl font-bold tabular-nums ${
                    passed ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {finalScore}
                </p>
              </div>

              <button
                type="button"
                onClick={handleResetQuiz}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Ulangi Kuis</span>
              </button>
            </div>
          </div>

          {/* Kartu Pencapaian Misi */}
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <Award className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Kartu Penyelesaian Misi Hidup Sehat
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {allOtherModulesDone
                      ? 'Seluruh 6 bagian beruntun telah diselesaikan! Isi namamu di bawah untuk dokumentasi belajar.'
                      : 'Lengkapi juga bagian 01–05 di Beranda agar seluruh tanda centang misi penuh.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Nama Lengkap Siswa"
                  aria-label="Nama Lengkap Siswa"
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
                <input
                  type="text"
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  placeholder="Kelas"
                  aria-label="Kelas Siswa"
                  className="w-24 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

            {studentName.trim().length > 0 && (
              <div className="mt-4 rounded-lg border border-emerald-300 bg-white p-4 text-sm text-slate-800">
                <p className="font-semibold text-slate-900">
                  Dinyatakan telah mengikuti MPI STEM “Misi Hidup Sehat” — Materi Teks
                  Prosedur Bahasa Indonesia SMP
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Nama: <strong className="text-slate-900">{studentName}</strong> · Kelas:{' '}
                  <strong className="text-slate-900">{studentClass}</strong> · Skor Kuis:{' '}
                  <strong className="font-mono text-emerald-700 tabular-nums">
                    {finalScore}/100
                  </strong>
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Pembahasan Lengkap 10 Soal */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900">
            Pembahasan Jawaban (10 Soal)
          </h3>

          {QUIZ_QUESTIONS.map((q) => {
            const userChoice = answers[q.id];
            const isCorrect = userChoice === q.correctIndex;

            return (
              <div
                key={q.id}
                className={`rounded-xl border bg-white p-5 ${
                  isCorrect ? 'border-emerald-200' : 'border-red-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-500">
                    Soal {q.id} · {q.topic}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      isCorrect ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>Benar</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Salah</span>
                      </>
                    )}
                  </span>
                </div>

                <p className="mt-2 whitespace-pre-line text-sm font-semibold text-slate-900">
                  {q.question}
                </p>

                <div className="mt-3 space-y-1 text-xs">
                  <p className="text-slate-600">
                    Jawabanmu:{' '}
                    <span className="font-semibold text-slate-900">
                      {userChoice !== undefined ? q.options[userChoice] : 'Tidak dijawab'}
                    </span>
                  </p>
                  <p className="text-emerald-800">
                    Kunci jawaban:{' '}
                    <span className="font-semibold">{q.options[q.correctIndex]}</span>
                  </p>
                </div>

                <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                  <strong>Pembahasan:</strong> {q.explanation}
                </p>
              </div>
            );
          })}
        </section>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Soal Aktif */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
          <span className="text-xs font-semibold text-emerald-700">
            {currentQuestion.topic}
          </span>
          <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
            Soal {currentIndex + 1} dari {totalQuestions}
          </span>
        </div>

        <h2 className="mt-5 whitespace-pre-line text-lg font-semibold leading-relaxed text-slate-900">
          {currentQuestion.question}
        </h2>

        <div className="mt-5 space-y-3">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = answers[currentQuestion.id] === idx;
            const letter = ['A', 'B', 'C', 'D'][idx];

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm transition-colors ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-medium'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-bold ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-300 bg-slate-50 text-slate-700'
                  }`}
                >
                  {letter}
                </span>
                <span className="leading-relaxed">{opt}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Soal Sebelumnya</span>
          </button>

          {currentIndex < totalQuestions - 1 ? (
            <button
              type="button"
              onClick={() =>
                setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1))
              }
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
            >
              <span>Soal Berikutnya</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmitQuiz}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 whitespace-nowrap"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Kumpulkan & Lihat Nilai</span>
            </button>
          )}
        </div>
      </div>

      {/* Navigasi Nomor Soal */}
      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Navigasi Nomor Soal</h3>
          <p className="mt-1 font-mono text-xs text-slate-600 tabular-nums">
            Terjawab: {answeredCount}/{totalQuestions} soal
          </p>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const isAnswered = answers[q.id] !== undefined;
            const isCurrent = idx === currentIndex;

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`min-h-[40px] rounded-lg border font-mono text-xs font-semibold transition-colors tabular-nums ${
                  isCurrent
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : isAnswered
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <div className="border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={handleSubmitQuiz}
            disabled={answeredCount === 0}
            className="min-h-[42px] w-full rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Selesaikan Kuis ({answeredCount}/{totalQuestions})
          </button>
          <p className="mt-2 text-xs text-slate-500">
            Pastikan seluruh soal sudah dijawab sebelum mengumpulkan untuk mendapatkan
            skor maksimal.
          </p>
        </div>
      </div>
    </div>
  );
}
