export type ModuleId = 1 | 2 | 3 | 4 | 5 | 6;

export interface ModuleMeta {
  id: ModuleId;
  numberLabel: string;
  title: string;
  shortTitle: string;
  description: string;
  stemFocus: string;
  estimatedMinutes: number;
}

export interface LifestylePillar {
  id: string;
  title: string;
  summary: string;
  schoolExample: string;
  scienceFact: string;
  targetMetric: string;
}

export interface CanteenItem {
  id: string;
  name: string;
  category: 'makanan' | 'minuman';
  isHealthy: boolean;
  sugarGrams: number;
  sodiumMg: number;
  fiberGrams: number;
  proteinGrams: number;
  calories: number;
  reason: string;
  healthySwap: string;
}

export interface SugarProduct {
  id: string;
  name: string;
  servingLabel: string;
  sugarPerServingGrams: number;
  caloriesPerServing: number;
  notes: string;
}

export type StructurePart = 'tujuan' | 'alat_bahan' | 'langkah' | 'penutup';
export type LanguageFeature = 'imperatif' | 'konjungsi' | 'keterangan' | 'aktif';

export interface AnnotatedToken {
  text: string;
  feature?: LanguageFeature;
}

export interface ProcedureBlock {
  id: string;
  part: StructurePart;
  label: string;
  explanation: string;
  lines: AnnotatedToken[][];
}

export interface WritingStage {
  step: number;
  title: string;
  instruction: string;
  beforeExample: string;
  afterExample: string;
  reason: string;
}

export interface ScrambledStep {
  id: string;
  correctOrder: number;
  text: string;
  languageNote: string;
}

export interface RecipeIngredient {
  id: string;
  name: string;
  baseAmount: number;
  unit: string;
  caloriesPerServing: number;
  naturalSugarPerServing: number;
  fiberPerServing: number;
  proteinPerServing: number;
}

export interface RecipeTemplate {
  id: string;
  title: string;
  category: 'Minuman Sehat' | 'Makanan Ringan Sehat';
  image: string;
  defaultGoal: string;
  tools: string[];
  ingredients: RecipeIngredient[];
  sampleSteps: string[];
  defaultClosing: string;
}

export interface QuizQuestion {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
