import { useEffect, useState } from 'react';
import HomeView from './components/HomeView';
import Module1HealthyLifestyle from './components/Module1HealthyLifestyle';
import Module2HealthyFood from './components/Module2HealthyFood';
import Module3ProcedureText from './components/Module3ProcedureText';
import Module4HowToWrite from './components/Module4HowToWrite';
import Module5DesignCreate from './components/Module5DesignCreate';
import Module6Quiz from './components/Module6Quiz';
import ModuleFooterActions from './components/ModuleFooterActions';
import SectionHeaderBar from './components/SectionHeaderBar';
import { MODULES_META } from './data/learningData';
import type { ModuleId } from './types';

const STORAGE_KEY = 'misi_hidup_sehat_completed_v1';

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId | null>(null);
  const [completedModules, setCompletedModules] = useState<ModuleId[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((n): n is ModuleId => [1, 2, 3, 4, 5, 6].includes(n));
        }
      }
    } catch {
      // Ignore storage read failure
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedModules));
    } catch {
      // Ignore storage write failure
    }
  }, [completedModules]);

  const navigateToModule = (id: ModuleId | null) => {
    setActiveModule(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markCompleted = (id: ModuleId) => {
    setCompletedModules((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleCompleteAndContinue = (id: ModuleId) => {
    markCompleted(id);
    if (id < 6) {
      navigateToModule((id + 1) as ModuleId);
    } else {
      navigateToModule(null);
    }
  };

  const handleResetProgress = () => {
    setCompletedModules([]);
  };

  const currentMeta = activeModule
    ? MODULES_META.find((m) => m.id === activeModule) ?? null
    : null;

  const nextPendingModule =
    MODULES_META.find((m) => !completedModules.includes(m.id))?.id ?? 1;

  const allOtherModulesDone = ([1, 2, 3, 4, 5] as ModuleId[]).every((id) =>
    completedModules.includes(id)
  );

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => navigateToModule(null)}
            className="text-left font-display text-lg font-bold tracking-tight text-slate-900 hover:text-emerald-700 whitespace-nowrap shrink-0"
          >
            Misi Hidup Sehat
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
          >
            <button
              type="button"
              onClick={() => navigateToModule(null)}
              className={`transition-colors hover:text-slate-900 whitespace-nowrap shrink-0 ${
                activeModule === null ? 'text-emerald-700 font-semibold' : ''
              }`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => navigateToModule(1)}
              className={`transition-colors hover:text-slate-900 whitespace-nowrap shrink-0 ${
                activeModule === 1 || activeModule === 2
                  ? 'text-emerald-700 font-semibold'
                  : ''
              }`}
            >
              Pola &amp; Gizi
            </button>
            <button
              type="button"
              onClick={() => navigateToModule(3)}
              className={`transition-colors hover:text-slate-900 whitespace-nowrap shrink-0 ${
                activeModule === 3 || activeModule === 4
                  ? 'text-emerald-700 font-semibold'
                  : ''
              }`}
            >
              Teks Prosedur
            </button>
            <button
              type="button"
              onClick={() => navigateToModule(5)}
              className={`transition-colors hover:text-slate-900 whitespace-nowrap shrink-0 ${
                activeModule === 5 ? 'text-emerald-700 font-semibold' : ''
              }`}
            >
              Rancang Karya
            </button>
            <button
              type="button"
              onClick={() => navigateToModule(6)}
              className={`transition-colors hover:text-slate-900 whitespace-nowrap shrink-0 ${
                activeModule === 6 ? 'text-emerald-700 font-semibold' : ''
              }`}
            >
              Kuis
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            {activeModule === null ? (
              <button
                type="button"
                onClick={() => navigateToModule(nextPendingModule)}
                className="min-h-[40px] rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap shrink-0"
              >
                {completedModules.length === 0 ? 'Mulai Misi' : 'Lanjutkan Misi'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigateToModule(null)}
                className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                Kembali ke Beranda
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {activeModule === null || currentMeta === null ? (
          <HomeView
            completedModules={completedModules}
            onSelectModule={(id) => navigateToModule(id)}
            onResetProgress={handleResetProgress}
          />
        ) : (
          <div>
            <SectionHeaderBar
              moduleMeta={currentMeta}
              isCompleted={completedModules.includes(activeModule)}
              onBackHome={() => navigateToModule(null)}
            />

            {activeModule === 1 && <Module1HealthyLifestyle />}
            {activeModule === 2 && <Module2HealthyFood />}
            {activeModule === 3 && <Module3ProcedureText />}
            {activeModule === 4 && <Module4HowToWrite />}
            {activeModule === 5 && <Module5DesignCreate />}
            {activeModule === 6 && (
              <Module6Quiz
                onQuizCompleted={() => markCompleted(6)}
                allOtherModulesDone={allOtherModulesDone}
              />
            )}

            <ModuleFooterActions
              currentId={activeModule}
              isCompleted={completedModules.includes(activeModule)}
              onMarkCompleteOnly={() => markCompleted(activeModule)}
              onCompleteAndContinue={() => handleCompleteAndContinue(activeModule)}
              onBackHome={() => navigateToModule(null)}
            />
          </div>
        )}
      </main>

      {/* Clean Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-slate-500 sm:px-6">
          <p>
            Misi Hidup Sehat · Media Pembelajaran Interaktif STEM Bahasa Indonesia SMP
            Kelas VII
          </p>
          <p className="font-mono tabular-nums">
            {completedModules.length}/6 Bagian Selesai
          </p>
        </div>
      </footer>
    </div>
  );
}
