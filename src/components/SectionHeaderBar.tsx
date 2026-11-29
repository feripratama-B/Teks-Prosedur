import { ArrowLeft, CheckCircle2, Circle } from 'lucide-react';
import type { ModuleMeta } from '../types';

interface SectionHeaderBarProps {
  moduleMeta: ModuleMeta;
  isCompleted: boolean;
  onBackHome: () => void;
}

export default function SectionHeaderBar({
  moduleMeta,
  isCompleted,
  onBackHome,
}: SectionHeaderBarProps) {
  return (
    <div className="mb-8 border-b border-slate-200 pb-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="flex items-center gap-2 text-sm font-medium">
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Bagian Selesai</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-slate-600">
              <Circle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Belum Selesai</span>
            </span>
          )}
        </div>
      </div>

      <div className="mt-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <span>Bagian {moduleMeta.numberLabel} dari 06</span>
          <span aria-hidden="true">·</span>
          <span>{moduleMeta.stemFocus}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Estimasi {moduleMeta.estimatedMinutes} menit</span>
        </div>
        <h1 className="mt-2 max-w-3xl text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
          {moduleMeta.numberLabel}. {moduleMeta.title}
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600">
          {moduleMeta.description}
        </p>
      </div>
    </div>
  );
}
