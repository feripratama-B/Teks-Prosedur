import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Copy,
  Download,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { RECIPE_TEMPLATES } from '../data/learningData';
import MediaFrame from './MediaFrame';

const PHRASE_CHIPS = [
  'Pertama, cucilah ',
  'Selanjutnya, irislah ',
  'Kemudian, masukkan ',
  'Setelah itu, aduklah ',
  'Terakhir, tuangkan ',
];

export default function Module5DesignCreate() {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(
    RECIPE_TEMPLATES[0].id
  );
  const [servings, setServings] = useState<number>(2);

  const template =
    RECIPE_TEMPLATES.find((t) => t.id === selectedTemplateId) ?? RECIPE_TEMPLATES[0];

  const [title, setTitle] = useState<string>(template.title);
  const [goal, setGoal] = useState<string>(template.defaultGoal);
  const [toolsText, setToolsText] = useState<string>(template.tools.join('\n'));
  const [ingredientsText, setIngredientsText] = useState<string>(() =>
    template.ingredients
      .map((ing) => `${ing.baseAmount * 2} ${ing.unit} ${ing.name}`)
      .join('\n')
  );
  const [stepsList, setStepsList] = useState<string[]>([...template.sampleSteps]);
  const [closing, setClosing] = useState<string>(template.defaultClosing);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [copiedNotice, setCopiedNotice] = useState<boolean>(false);

  const nutritionSummary = useMemo(() => {
    const perServing = template.ingredients.reduce(
      (acc, item) => ({
        calories: acc.calories + item.caloriesPerServing,
        sugar: acc.sugar + item.naturalSugarPerServing,
        fiber: acc.fiber + item.fiberPerServing,
        protein: acc.protein + item.proteinPerServing,
      }),
      { calories: 0, sugar: 0, fiber: 0, protein: 0 }
    );

    return {
      perServing,
      totalBatch: {
        calories: Math.round(perServing.calories * servings),
        sugar: Number((perServing.sugar * servings).toFixed(1)),
        fiber: Number((perServing.fiber * servings).toFixed(1)),
        protein: Number((perServing.protein * servings).toFixed(1)),
      },
    };
  }, [template, servings]);

  const handleSwitchTemplate = (newId: string) => {
    const next = RECIPE_TEMPLATES.find((t) => t.id === newId) ?? RECIPE_TEMPLATES[0];
    setSelectedTemplateId(next.id);
    setTitle(next.title);
    setGoal(next.defaultGoal);
    setToolsText(next.tools.join('\n'));
    setIngredientsText(
      next.ingredients
        .map((ing) => `${ing.baseAmount * servings} ${ing.unit} ${ing.name}`)
        .join('\n')
    );
    setStepsList([...next.sampleSteps]);
    setClosing(next.defaultClosing);
    setActiveStepIndex(0);
  };

  const handleSyncScaledIngredients = () => {
    setIngredientsText(
      template.ingredients
        .map((ing) => `${ing.baseAmount * servings} ${ing.unit} ${ing.name}`)
        .join('\n')
    );
  };

  const handleChangeServings = (newServings: number) => {
    setServings(newServings);
    setIngredientsText(
      template.ingredients
        .map((ing) => `${ing.baseAmount * newServings} ${ing.unit} ${ing.name}`)
        .join('\n')
    );
  };

  const handleInsertChip = (chip: string) => {
    setStepsList((prev) =>
      prev.map((step, idx) =>
        idx === activeStepIndex ? `${chip}${step.replace(/^(Pertama|Selanjutnya|Kemudian|Setelah itu|Terakhir),\s*/i, '')}` : step
      )
    );
  };

  const handleUpdateStep = (idx: number, val: string) => {
    setStepsList((prev) => prev.map((s, i) => (i === idx ? val : s)));
  };

  const handleAddStep = () => {
    setStepsList((prev) => [...prev, '']);
    setActiveStepIndex(stepsList.length);
  };

  const handleRemoveStep = (idx: number) => {
    if (stepsList.length <= 2) return;
    setStepsList((prev) => prev.filter((_, i) => i !== idx));
    setActiveStepIndex(0);
  };

  // Quality checker
  const qualityChecks = useMemo(() => {
    const hasTitle = title.trim().length >= 8;
    const hasGoal = goal.trim().length >= 20;
    const hasMeasuredIngredients =
      /(ml|gram|g|buah|lembar|sdm|sdt|liter)/i.test(ingredientsText) &&
      ingredientsText.trim().length >= 10;
    const nonEmptySteps = stepsList.filter((s) => s.trim().length >= 10);
    const hasSteps = nonEmptySteps.length >= 4;
    const hasLanguageRules = nonEmptySteps.some((s) =>
      /(pertama|kemudian|selanjutnya|setelah itu|terakhir|cuci|iris|potong|masukkan|tuang|aduk|sajikan)/i.test(
        s
      )
    );
    const hasClosing = closing.trim().length >= 15;

    const items = [
      { label: 'Judul spesifik teks prosedur terisi', passed: hasTitle },
      { label: 'Bagian Tujuan menjelaskan manfaat sehat', passed: hasGoal },
      { label: 'Alat & Bahan mencantumkan satuan ukur (ml/gram/buah)', passed: hasMeasuredIngredients },
      { label: 'Minimal 4 Langkah-langkah berurutan tertulis jelas', passed: hasSteps },
      { label: 'Menggunakan kaidah imperatif atau konjungsi urutan', passed: hasLanguageRules },
      { label: 'Bagian Penutup berisi saran penyajian sehat', passed: hasClosing },
    ];

    const passedCount = items.filter((i) => i.passed).length;
    return { items, passedCount, total: items.length };
  }, [title, goal, ingredientsText, stepsList, closing]);

  const compiledText = useMemo(() => {
    const stepsFormatted = stepsList
      .filter((s) => s.trim().length > 0)
      .map((s, i) => `${i + 1}. ${s.trim()}`)
      .join('\n');

    return `${title.trim()}
(Karya Proyek STEM — Misi Hidup Sehat Kelas VII · Untuk ${servings} Porsi)

TUJUAN:
${goal.trim()}

ALAT:
${toolsText
  .split('\n')
  .filter(Boolean)
  .map((t) => `- ${t.trim()}`)
  .join('\n')}

BAHAN (${servings} Porsi):
${ingredientsText
  .split('\n')
  .filter(Boolean)
  .map((b) => `- ${b.trim()}`)
  .join('\n')}

LANGKAH-LANGKAH:
${stepsFormatted}

PENUTUP:
${closing.trim()}`;
  }, [title, servings, goal, toolsText, ingredientsText, stepsList, closing]);

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(compiledText);
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 2500);
    } catch {
      setCopiedNotice(false);
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([compiledText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `teks-prosedur-${template.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-10">
      {/* Tahap A: Rancang Menu & Kalibrasi Takaran STEM */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-bold text-slate-900">
          Tahap A: Rancang Menu Sehat & Kalibrasi Takaran (STEM Engineering & Math)
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Pilih salah satu inspirasi menu sehat berikut sebagai proyek solusimu untuk
          mengatasi jajanan kurang sehat di sekolah, lalu atur jumlah porsinya.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          {RECIPE_TEMPLATES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSwitchTemplate(item.id)}
              className={`rounded-xl border p-4 text-left transition-colors ${
                item.id === template.id
                  ? 'border-emerald-600 bg-emerald-50/70 text-emerald-950'
                  : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <p className="text-xs font-semibold text-emerald-700">{item.category}</p>
              <p className="mt-1 text-sm font-bold leading-snug">{item.title}</p>
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <MediaFrame
              src={template.image}
              alt={template.title}
              caption={`${template.category} · Takaran otomatis dikalibrasi untuk ${servings} porsi.`}
            />
          </div>

          <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-600">
                  Skala Porsi Proyek (Rasio Matematika)
                </p>
                <p className="text-sm font-medium text-slate-900">
                  Pilih jumlah porsi untuk menghitung kebutuhan bahan secara otomatis:
                </p>
              </div>

              <div className="flex gap-2">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleChangeServings(num)}
                    className={`min-h-[40px] rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold transition-colors tabular-nums ${
                      servings === num
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    {num} Porsi
                  </button>
                ))}
              </div>
            </div>

            {/* Tabel Takaran Terkalibrasi */}
            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Bahan Baku</th>
                    <th className="px-4 py-2.5 font-semibold">Takaran 1 Porsi</th>
                    <th className="px-4 py-2.5 font-semibold">
                      Takaran {servings} Porsi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {template.ingredients.map((ing) => (
                    <tr key={ing.id}>
                      <td className="px-4 py-2.5 font-medium text-slate-900">
                        {ing.name}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs text-slate-600 tabular-nums">
                        {ing.baseAmount} {ing.unit}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                        {ing.baseAmount * servings} {ing.unit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Estimasi Nutrisi */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-xs text-slate-500">Energi / Porsi</p>
                <p className="mt-0.5 font-mono text-base font-bold text-slate-900 tabular-nums">
                  {nutritionSummary.perServing.calories} kkal
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-xs text-slate-500">Gula Alami / Porsi</p>
                <p className="mt-0.5 font-mono text-base font-bold text-emerald-700 tabular-nums">
                  {nutritionSummary.perServing.sugar.toFixed(1)} g
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-xs text-slate-500">Serat / Porsi</p>
                <p className="mt-0.5 font-mono text-base font-bold text-slate-900 tabular-nums">
                  {nutritionSummary.perServing.fiber.toFixed(1)} g
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-xs text-slate-500">Protein / Porsi</p>
                <p className="mt-0.5 font-mono text-base font-bold text-slate-900 tabular-nums">
                  {nutritionSummary.perServing.protein.toFixed(1)} g
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tahap B: Editor Terstruktur Teks Prosedur + Pratinjau */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Form Editor */}
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Tahap B: Susun dan Sunting Teks Prosedurmu
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Ubah dan lengkapi setiap bagian teks prosedur di bawah ini dengan bahasamu
              sendiri agar sesuai struktur dan kaidah kebahasaan.
            </p>
          </div>

          <div>
            <label htmlFor="proc-title" className="block text-sm font-semibold text-slate-800">
              Judul Teks Prosedur
            </label>
            <input
              id="proc-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Cara Membuat Infused Water Jeruk Nipis"
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="proc-goal" className="block text-sm font-semibold text-slate-800">
              1. Tujuan
            </label>
            <textarea
              id="proc-goal"
              rows={2}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Tuliskan tujuan dan manfaat kesehatan dari menu yang kamu buat..."
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="proc-tools" className="block text-sm font-semibold text-slate-800">
                2a. Alat (satu alat per baris)
              </label>
              <textarea
                id="proc-tools"
                rows={4}
                value={toolsText}
                onChange={(e) => setToolsText(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="proc-ingredients"
                  className="block text-sm font-semibold text-slate-800"
                >
                  2b. Bahan & Takaran
                </label>
                <button
                  type="button"
                  onClick={handleSyncScaledIngredients}
                  className="text-xs font-semibold text-emerald-700 hover:underline"
                >
                  Sinkronkan {servings} Porsi
                </button>
              </div>
              <textarea
                id="proc-ingredients"
                rows={4}
                value={ingredientsText}
                onChange={(e) => setIngredientsText(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Langkah-langkah */}
          <div className="space-y-3 border-t border-slate-200 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-slate-800">
                3. Langkah-langkah (klik langkah untuk menyisipkan kaidah kebahasaan)
              </p>
              <button
                type="button"
                onClick={handleAddStep}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tambah Langkah</span>
              </button>
            </div>

            {/* Asisten Sisipan Kaidah */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <Sparkles className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                <span>
                  Sisipkan awalan konjungsi & imperatif ke Langkah {activeStepIndex + 1}:
                </span>
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PHRASE_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleInsertChip(chip)}
                    className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-500 hover:text-emerald-800"
                  >
                    + {chip.trim()}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              {stepsList.map((stepVal, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className="mt-2.5 w-6 shrink-0 font-mono text-xs font-semibold text-slate-500 tabular-nums">
                    {idx + 1}.
                  </span>
                  <textarea
                    rows={2}
                    value={stepVal}
                    onFocus={() => setActiveStepIndex(idx)}
                    onChange={(e) => handleUpdateStep(idx, e.target.value)}
                    placeholder={`Tuliskan langkah ke-${idx + 1} dengan kalimat imperatif...`}
                    className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 focus:outline-none ${
                      activeStepIndex === idx
                        ? 'border-emerald-500'
                        : 'border-slate-300'
                    }`}
                  />
                  {stepsList.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveStep(idx)}
                      aria-label={`Hapus langkah ${idx + 1}`}
                      className="mt-2 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="proc-closing" className="block text-sm font-semibold text-slate-800">
              4. Penutup
            </label>
            <textarea
              id="proc-closing"
              rows={2}
              value={closing}
              onChange={(e) => setClosing(e.target.value)}
              placeholder="Tuliskan saran penyajian atau ajakan menerapkan pola hidup sehat..."
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Right: Checklist & Live Preview Card */}
        <div className="space-y-5 lg:col-span-5">
          {/* Pemeriksa Kualitas Otomatis */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Pemeriksa Struktur & Kaidah
              </h3>
              <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                {qualityChecks.passedCount}/{qualityChecks.total} Terpenuhi
              </span>
            </div>

            <ul className="mt-3 space-y-2.5">
              {qualityChecks.items.map((check, i) => (
                <li key={i} className="flex items-start gap-2 text-xs">
                  {check.passed ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-300"
                      aria-hidden="true"
                    />
                  )}
                  <span className={check.passed ? 'text-slate-800' : 'text-slate-500'}>
                    {check.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pratinjau Kartu Hasil Karya */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Pratinjau Karya Teks Prosedur
              </h3>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copiedNotice ? 'Tersalin!' : 'Salin Teks'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Unduh .TXT</span>
                </button>
              </div>
            </div>

            <pre className="mt-4 max-h-[460px] overflow-y-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-sans text-xs leading-relaxed text-slate-800">
              {compiledText}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}
