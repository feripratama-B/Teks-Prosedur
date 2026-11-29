import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { ModuleId } from '../types';

interface ModuleFooterActionsProps {
  currentId: ModuleId;
  isCompleted: boolean;
  onCompleteAndContinue: () => void;
  onMarkCompleteOnly: () => void;
  onBackHome: () => void;
}

export default function ModuleFooterActions({
  currentId,
  isCompleted,
  onCompleteAndContinue,
  onMarkCompleteOnly,
  onBackHome,
}: ModuleFooterActionsProps) {
  const hasNext = currentId < 6;

  return (
    <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Beranda</span>
      </button>

      <div className="flex flex-wrap items-center gap-3">
        {!isCompleted && (
          <button
            type="button"
            onClick={onMarkCompleteOnly}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-emerald-300 bg-white px-4 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-50 whitespace-nowrap shrink-0"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Tandai Bagian Selesai</span>
          </button>
        )}

        <button
          type="button"
          onClick={onCompleteAndContinue}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap shrink-0"
        >
          <span>
            {hasNext
              ? isCompleted
                ? `Lanjut ke Bagian 0${currentId + 1}`
                : `Selesaikan & Lanjut Bagian 0${currentId + 1}`
              : 'Selesaikan & Kembali ke Beranda'}
          </span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
