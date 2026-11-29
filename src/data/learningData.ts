import type {
  CanteenItem,
  LifestylePillar,
  ModuleMeta,
  ProcedureBlock,
  QuizQuestion,
  RecipeTemplate,
  ScrambledStep,
  SugarProduct,
  WritingStage,
} from '../types';

export const HERO_CANTEEN_IMAGE = '/src/assets/images/hero_healthy_canteen_1795923787691.jpg';
export const HEALTHY_PLATE_IMAGE = '/src/assets/images/healthy_plate_guide_1795923789232.jpg';
export const INFUSED_WATER_IMAGE = '/src/assets/images/infused_water_procedure_1795923788324.jpg';
export const SMOOTHIE_PREP_IMAGE = '/src/assets/images/smoothie_prep_lab_1795923788572.jpg';

export const MODULES_META: ModuleMeta[] = [
  {
    id: 1,
    numberLabel: '01',
    title: 'Pengertian Pola Hidup Sehat',
    shortTitle: 'Pola Hidup Sehat',
    description:
      'Pahami konsep pola hidup sehat remaja dan simulasikan pengaruh air putih, jajanan, olahraga, dan tidur terhadap energi belajarmu.',
    stemFocus: 'Sains & Matematika',
    estimatedMinutes: 8,
  },
  {
    id: 2,
    numberLabel: '02',
    title: 'Kenali Makanan dan Minuman yang Sehat',
    shortTitle: 'Makanan & Minuman Sehat',
    description:
      'Uji kemampuan memilah jajanan kantin dan hitung kandungan gula kemasan dibanding batas aman harian remaja.',
    stemFocus: 'Sains Gizi & Matematika',
    estimatedMinutes: 10,
  },
  {
    id: 3,
    numberLabel: '03',
    title: 'Kenali Teks Prosedur Sesuai Struktur dan Kaidah Kebahasaannya',
    shortTitle: 'Struktur & Kaidah Teks',
    description:
      'Bedah struktur teks prosedur (tujuan, alat/bahan, langkah, penutup) serta kaidah kebahasaan langsung pada resep minuman sehat.',
    stemFocus: 'Bahasa Indonesia & Analisis',
    estimatedMinutes: 10,
  },
  {
    id: 4,
    numberLabel: '04',
    title: 'Cara Membuat atau Menulis Teks Prosedur',
    shortTitle: 'Cara Menulis Prosedur',
    description:
      'Pelajari lima tahap menulis teks prosedur efektif dan selesaikan tantangan menyusun langkah pembuatan smoothie secara logis.',
    stemFocus: 'Rekayasa Algoritma & Bahasa',
    estimatedMinutes: 10,
  },
  {
    id: 5,
    numberLabel: '05',
    title: 'Rancang dan Membuat Teks Prosedur',
    shortTitle: 'Rancang Teks Prosedur',
    description:
      'Rancang menu sehat pilihanmu, kalibrasi takaran porsinya secara matematis, lalu tulis teks prosedur lengkap siap cetak.',
    stemFocus: 'Proyek STEM Terpadu',
    estimatedMinutes: 15,
  },
  {
    id: 6,
    numberLabel: '06',
    title: 'Kuis Pola Hidup Sehat',
    shortTitle: 'Kuis Evaluasi',
    description:
      'Uji pemahamanmu mengenai gaya hidup sehat, analisis nutrisi STEM, dan penulisan teks prosedur melalui 10 soal evaluasi.',
    stemFocus: 'Evaluasi Akhir Misi',
    estimatedMinutes: 10,
  },
];

export const LIFESTYLE_PILLARS: LifestylePillar[] = [
  {
    id: 'gizi',
    title: 'Gizi Seimbang (Isi Piringku)',
    summary:
      'Mengonsumsi makanan beragam yang mengandung karbohidrat kompleks, protein, lemak baik, vitamin, dan serat dalam porsi seimbang.',
    schoolExample:
      'Membawa bekal nasi, lauk telur/tempe, dan sayur atau memilih buah potong di kantin dibanding gorengan berminyak berlebih.',
    scienceFact:
      'Karbohidrat kompleks dan serat melepaskan glukosa secara bertahap sehingga otak mendapat pasokan energi stabil selama pelajaran.',
    targetMetric: '1/2 piring sayur & buah setiap makan utama',
  },
  {
    id: 'hidrasi',
    title: 'Cukup Minum Air Putih',
    summary:
      'Memenuhi kebutuhan cairan tubuh dengan air mineral bersih dan membatasi minuman manis kemasan atau bersoda.',
    schoolExample:
      'Membawa botol minum isi ulang (tumbler) 600 ml dari rumah untuk diisi ulang di sekolah daripada membeli es teh manis kemasan.',
    scienceFact:
      'Sekitar 75% jaringan otak adalah air. Kekurangan cairan 2% saja sudah menurunkan konsentrasi dan daya ingat di kelas.',
    targetMetric: '7–8 gelas (1,6–2 liter) per hari',
  },
  {
    id: 'aktivitas',
    title: 'Aktivitas Fisik Teratur',
    summary:
      'Menggerakkan tubuh secara aktif minimal 60 menit per hari melalui olahraga, berjalan kaki, atau permainan fisik.',
    schoolExample:
      'Berjalan cepat saat istirahat, mengikuti ekstrakurikuler olahraga, atau melakukan peregangan ringan di antara jam belajar.',
    scienceFact:
      'Aktivitas fisik memicu pelepasan endorfin dan melancarkan aliran darah beroksigen ke seluruh tubuh serta otak.',
    targetMetric: 'Minimal 60 menit aktivitas fisik harian',
  },
  {
    id: 'istirahat',
    title: 'Istirahat Cukup & Kebersihan Diri',
    summary:
      'Tidur berkualitas pada malam hari serta mencuci tangan pakai sabun sebelum makan untuk mencegah infeksi saluran pencernaan.',
    schoolExample:
      'Tidur pukul 21.30 WIB agar bangun segar pukul 05.30 WIB dan selalu mencuci tangan sebelum menyantap bekal.',
    scienceFact:
      'Selama tidur nyenyak, tubuh memperbaiki sel-sel otot dan otak mengonsolidasikan memori pelajaran yang dipelajari siang hari.',
    targetMetric: '8–9 jam tidur per malam untuk usia SMP',
  },
];

export const MODULE_1_CHECKS = [
  {
    question:
      'Mengapa siswa yang sering mengonsumsi minuman manis kemasan saat istirahat justru mudah mengantuk pada jam pelajaran berikutnya?',
    options: [
      'Karena minuman manis mengandung protein tinggi yang membuat perut penuh',
      'Karena lonjakan gula darah cepat turun kembali (sugar crash) sehingga energi merosot',
      'Karena air putih di dalam minuman manis menghambat kerja otot',
    ],
    correctIndex: 1,
    feedback:
      'Tepat! Gula sederhana melonjakkan glukosa darah dengan cepat lalu turun drastis, memicu rasa lemas dan mengantuk.',
  },
  {
    question:
      'Berapa rekomendasi durasi tidur malam yang sehat bagi pelajar SMP berusia 12–15 tahun?',
    options: ['4–5 jam per malam', '8–9 jam per malam', '12–13 jam per malam'],
    correctIndex: 1,
    feedback:
      'Benar! Remaja SMP membutuhkan 8–9 jam tidur berkualitas agar pertumbuhan dan konsentrasi belajar tetap optimal.',
  },
  {
    question:
      'Apa hubungan antara teks prosedur dengan penerapan pola hidup sehat di sekolah?',
    options: [
      'Teks prosedur membimbing langkah terstruktur untuk menyiapkan makanan/minuman sehat sendiri',
      'Teks prosedur hanya digunakan untuk menulis cerita pengalaman pribadi',
      'Teks prosedur melarang siswa berolahraga di sekolah',
    ],
    correctIndex: 0,
    feedback:
      'Betul sekali! Dengan teks prosedur, kita bisa menyiapkan bekal dan minuman sehat secara tepat takaran dan higienis.',
  },
];

export const CANTEEN_ITEMS: CanteenItem[] = [
  {
    id: 'air-putih',
    name: 'Air Mineral Botol / Tumbler',
    category: 'minuman',
    isHealthy: true,
    sugarGrams: 0,
    sodiumMg: 5,
    fiberGrams: 0,
    proteinGrams: 0,
    calories: 0,
    reason: 'Nol gula, nol kalori, dan menghidrasi sel tubuh secara optimal tanpa membebani pankreas.',
    healthySwap: 'Sudah menjadi pilihan terbaik! Bisa ditambah irisan lemon atau daun mint (infused water).',
  },
  {
    id: 'es-teh-kemasan',
    name: 'Teh Manis Botol Kemasan (350 ml)',
    category: 'minuman',
    isHealthy: false,
    sugarGrams: 28,
    sodiumMg: 35,
    fiberGrams: 0,
    proteinGrams: 0,
    calories: 120,
    reason: 'Satu botol saja mengandung 28 gram gula (7 sendok teh), sudah melampaui batas aman gula harian remaja (25 gram).',
    healthySwap: 'Ganti dengan air mineral atau infused water buah segar tanpa gula tambahan.',
  },
  {
    id: 'buah-potong',
    name: 'Buah Potong Segar (Pepaya & Semangka)',
    category: 'makanan',
    isHealthy: true,
    sugarGrams: 11,
    sodiumMg: 2,
    fiberGrams: 3.5,
    proteinGrams: 1,
    calories: 65,
    reason: 'Mengandung gula alami yang disertai serat, vitamin C, vitamin A, dan air sehingga penyerapan energi stabil.',
    healthySwap: 'Pilihan camilan sehat yang menyegarkan di jam istirahat.',
  },
  {
    id: 'keripik-asin',
    name: 'Keripik Ekstrudat Kemasan Pedas Asin',
    category: 'makanan',
    isHealthy: false,
    sugarGrams: 2,
    sodiumMg: 540,
    fiberGrams: 1,
    proteinGrams: 2,
    calories: 240,
    reason: 'Tinggi natrium (garam) hingga 540 mg per bungkus, lemak jenuh, dan perisa buatan yang membuat cepat haus.',
    healthySwap: 'Ganti dengan kacang rebus, edamame, atau jagung pipil kukus.',
  },
  {
    id: 'telur-roti',
    name: 'Roti Gandum Isi Telur Rebus & Selada',
    category: 'makanan',
    isHealthy: true,
    sugarGrams: 3,
    sodiumMg: 210,
    fiberGrams: 4,
    proteinGrams: 11,
    calories: 230,
    reason: 'Kombinasi karbohidrat kompleks dari gandum, protein lengkap dari telur, dan serat vitamin dari sayuran segar.',
    healthySwap: 'Menu sarapan atau bekal istirahat yang sangat seimbang.',
  },
  {
    id: 'soda-manis',
    name: 'Minuman Soda Rasa Buah (330 ml)',
    category: 'minuman',
    isHealthy: false,
    sugarGrams: 35,
    sodiumMg: 45,
    fiberGrams: 0,
    proteinGrams: 0,
    calories: 140,
    reason: 'Mengandung ~35 gram gula tambahan (~8,75 sendok teh) tanpa serat atau vitamin, berisiko merusak enamel gigi dan memicu obesitas.',
    healthySwap: 'Ganti dengan air dingin perasan jeruk nipis atau jus buah murni tanpa gula.',
  },
  {
    id: 'sosis-goreng',
    name: 'Sosis Tepung Goreng + Saus Kemasan',
    category: 'makanan',
    isHealthy: false,
    sugarGrams: 5,
    sodiumMg: 620,
    fiberGrams: 0.5,
    proteinGrams: 6,
    calories: 290,
    reason: 'Makanan ultra-proses tinggi lemak jenuh dari minyak goreng berulang serta tinggi natrium dan pengawet.',
    healthySwap: 'Ganti dengan tempe mendoan panggang/kukus, telur puyuh rebus, atau lemper isi ayam.',
  },
  {
    id: 'yoghurt-buah',
    name: 'Yoghurt Plain dengan Potongan Pisang',
    category: 'minuman',
    isHealthy: true,
    sugarGrams: 9,
    sodiumMg: 55,
    fiberGrams: 2.5,
    proteinGrams: 7,
    calories: 145,
    reason: 'Kaya kalsium, protein, dan bakteri baik (probiotik) untuk pencernaan, dengan rasa manis alami dari buah.',
    healthySwap: 'Menu sehat yang mudah dibuat sendiri di rumah lewat teks prosedur.',
  },
];

export const SUGAR_PRODUCTS: SugarProduct[] = [
  {
    id: 'boba',
    name: 'Minuman Boba Susu Gula Aren',
    servingLabel: '1 gelas sedang (400 ml)',
    sugarPerServingGrams: 38,
    caloriesPerServing: 340,
    notes: 'Mengandung hampir 1,5 kali lipat batas gula harian remaja hanya dalam 1 gelas.',
  },
  {
    id: 'teh-botol',
    name: 'Teh Manis Kemasan',
    servingLabel: '1 botol (350 ml)',
    sugarPerServingGrams: 28,
    caloriesPerServing: 120,
    notes: 'Terlihat ringan, tetapi menyimpan 7 sendok teh gula tersembunyi.',
  },
  {
    id: 'cokelat-susu',
    name: 'Susu Cokelat Kotak Kemasan',
    servingLabel: '1 kotak (250 ml)',
    sugarPerServingGrams: 20,
    caloriesPerServing: 180,
    notes: 'Bermanfaat kalsiumnya, namun gula tambahannya cukup tinggi bila diminum lebih dari 1 kotak.',
  },
  {
    id: 'infused-lemon',
    name: 'Infused Water Lemon & Mint (Buatan Sendiri)',
    servingLabel: '1 botol (500 ml)',
    sugarPerServingGrams: 1,
    caloriesPerServing: 8,
    notes: 'Menyegarkan secara alami tanpa gula tambahan; aman diminum sepanjang hari.',
  },
];

export const DISSECTION_PROCEDURE: {
  title: string;
  blocks: ProcedureBlock[];
} = {
  title: 'Cara Membuat Infused Water Lemon dan Mint yang Menyegarkan',
  blocks: [
    {
      id: 'b1',
      part: 'tujuan',
      label: 'Tujuan',
      explanation:
        'Bagian Tujuan memperkenalkan minuman yang akan dibuat serta menjelaskan manfaat kesehatannya sebagai pengganti minuman kemasan tinggi gula.',
      lines: [
        [
          {
            text: 'Infused water lemon dan mint adalah minuman sehat tanpa gula tambahan yang membantu menjaga hidrasi tubuh siswa selama belajar di sekolah.',
          },
        ],
      ],
    },
    {
      id: 'b2',
      part: 'alat_bahan',
      label: 'Alat dan Bahan',
      explanation:
        'Bagian Alat dan Bahan merinci perlengkapan serta komposisi bahan lengkap dengan satuan ukur yang pasti (ml, buah, lembar).',
      lines: [
        [{ text: 'Alat: 1 buah botol kaca atau tumbler ukuran ' }, { text: '500 ml', feature: 'keterangan' }, { text: ', talenan, dan pisau bersih.' }],
        [{ text: 'Bahan: ' }, { text: '500 ml', feature: 'keterangan' }, { text: ' air matang dingin, ' }, { text: '1/2 buah', feature: 'keterangan' }, { text: ' lemon segar, dan ' }, { text: '5 lembar', feature: 'keterangan' }, { text: ' daun mint.' }],
      ],
    },
    {
      id: 'b3',
      part: 'langkah',
      label: 'Langkah-langkah',
      explanation:
        'Bagian Langkah-langkah berisi urutan tindakan kronologis menggunakan kata kerja perintah (imperatif), kata kerja aktif, konjungsi urutan, serta keterangan cara/waktu.',
      lines: [
        [
          { text: '1. ' },
          { text: 'Pertama,', feature: 'konjungsi' },
          { text: ' ' },
          { text: 'cucilah', feature: 'imperatif' },
          { text: ' buah lemon dan daun mint ' },
          { text: 'dengan air mengalir hingga bersih.', feature: 'keterangan' },
        ],
        [
          { text: '2. ' },
          { text: 'Selanjutnya,', feature: 'konjungsi' },
          { text: ' ' },
          { text: 'irislah', feature: 'imperatif' },
          { text: ' lemon secara tipis agar sari buah mudah ' },
          { text: 'menyatu', feature: 'aktif' },
          { text: ' dengan air.' },
        ],
        [
          { text: '3. ' },
          { text: 'Kemudian,', feature: 'konjungsi' },
          { text: ' ' },
          { text: 'masukkan', feature: 'imperatif' },
          { text: ' irisan lemon dan daun mint ke dalam botol, lalu ' },
          { text: 'tuangkan', feature: 'imperatif' },
          { text: ' air matang ' },
          { text: 'sebanyak 500 ml.', feature: 'keterangan' },
        ],
        [
          { text: '4. ' },
          { text: 'Setelah itu,', feature: 'konjungsi' },
          { text: ' ' },
          { text: 'tutuplah', feature: 'imperatif' },
          { text: ' botol dan ' },
          { text: 'diamkan', feature: 'imperatif' },
          { text: ' di dalam kulkas ' },
          { text: 'selama 2 jam', feature: 'keterangan' },
          { text: ' sebelum ' },
          { text: 'menikmati', feature: 'aktif' },
          { text: ' rasanya.' },
        ],
      ],
    },
    {
      id: 'b4',
      part: 'penutup',
      label: 'Penutup',
      explanation:
        'Bagian Penutup bersifat opsional, berisi penegasan manfaat, ucapan selamat mencoba, atau saran penyimpanan agar minuman tetap higienis.',
      lines: [
        [
          {
            text: 'Minuman infused water lemon dan mint siap dibawa ke sekolah sebagai pengganti minuman manis kemasan. Selamat mencoba dan jaga hidrasimu setiap hari!',
          },
        ],
      ],
    },
  ],
};

export const MODULE_3_QUIZ = [
  {
    question: 'Manakah kalimat berikut yang mengandung kata kerja imperatif (perintah)?',
    options: [
      'Infused water sangat menyegarkan saat cuaca panas.',
      'Tuangkan 500 ml air matang dingin ke dalam botol kaca.',
      'Lemon dan daun mint memiliki aroma yang khas.',
    ],
    correctIndex: 1,
    explanation: 'Kata "Tuangkan" adalah kata kerja imperatif yang memberi instruksi tindakan secara langsung.',
  },
  {
    question: 'Kata "Selanjutnya" dan "Setelah itu" pada teks prosedur berfungsi sebagai...',
    options: [
      'Konjungsi urutan waktu (temporal)',
      'Kata benda penunjuk bahan',
      'Kalimat penutup teks',
    ],
    correctIndex: 0,
    explanation: 'Konjungsi urutan waktu menghubungkan langkah sebelumnya dengan langkah berikutnya agar kronologis.',
  },
  {
    question: 'Mengapa pada bagian Alat dan Bahan harus mencantumkan takaran seperti "500 ml" atau "5 lembar"?',
    options: [
      'Agar teks terlihat lebih panjang',
      'Sebagai kata keterangan kuantitas agar hasil pembuatan konsisten dan terukur',
      'Karena merupakan syarat kalimat tanya',
    ],
    correctIndex: 1,
    explanation: 'Keterangan ukuran/kuantitas membuat prosedur mudah ditiru secara akurat (keterampilan STEM matematika & rekayasa).',
  },
  {
    question: 'Bagian teks yang berisi ucapan selamat mencoba atau saran penyajian disebut...',
    options: ['Tujuan', 'Alat dan Bahan', 'Penutup'],
    correctIndex: 2,
    explanation: 'Bagian Penutup menegaskan manfaat hasil akhir dan memberi saran penyajian atau penyimpanan.',
  },
];

export const WRITING_STAGES: WritingStage[] = [
  {
    step: 1,
    title: 'Menentukan Topik dan Tujuan yang Jelas',
    instruction:
      'Pilih topik pembuatan makanan/minuman sehat yang relevan bagi siswa SMP, lalu tuliskan tujuan serta manfaatnya dalam 1–2 kalimat efektif.',
    beforeExample: 'Judul: Minuman. Tujuan: Saya mau bikin minuman yang enak biar nggak haus.',
    afterExample:
      'Judul: Cara Membuat Smoothie Pisang Bayam Sehat. Tujuan: Menyediakan minuman sarapan kaya serat dan energi tanpa gula tambahan bagi pelajar.',
    reason: 'Judul dan tujuan menjadi spesifik, baku, dan menjelaskan manfaat kesehatan secara jelas.',
  },
  {
    step: 2,
    title: 'Mencatat Alat dan Bahan Secara Terukur',
    instruction:
      'Pisahkan daftar Alat dan Bahan. Gunakan satuan ukur baku (gram, ml, sendok makan, buah) agar siapa pun yang membaca mendapat hasil yang konsisten.',
    beforeExample: 'Bahan: pisang secukupnya, bayam dikit, susu tuang saja sampai penuh.',
    afterExample: 'Bahan: 1 buah pisang matang (100 g), 1 genggam bayam muda (30 g), dan 200 ml susu oat tawar.',
    reason: 'Takaran yang pasti mencegah kegagalan rasa maupun kelebihan gula/kalori.',
  },
  {
    step: 3,
    title: 'Menyusun Langkah Secara Kronologis',
    instruction:
      'Urutkan proses dari persiapan kebersihan (mencuci, mengupas), pengolahan (memotong, mencampur), hingga penyajian. Pastikan tidak ada langkah yang melompat.',
    beforeExample: 'Blender semua bahan lalu kupas pisangnya dan cuci bayam terlebih dahulu.',
    afterExample: '1) Cuci daun bayam hingga bersih. 2) Kupas dan potong pisang. 3) Masukkan bayam, pisang, dan susu ke blender, lalu haluskan.',
    reason: 'Urutan logis (berpikir algoritmik) menjamin proses aman, higienis, dan berhasil.',
  },
  {
    step: 4,
    title: 'Menerapkan Kaidah Kebahasaan Prosedur',
    instruction:
      'Awali langkah dengan konjungsi urutan (Pertama, Kemudian, Terakhir), gunakan kalimat imperatif (Cuci, Iris, Aduk), serta tambahkan keterangan cara/waktu.',
    beforeExample: 'Kita harus mencuci buah apelnya kalau mau bikin salad buah.',
    afterExample: 'Pertama, cucilah buah apel dengan air mengalir selama 30 detik hingga bersih.',
    reason: 'Kalimat menjadi ringkas, tegas (imperatif), dan dilengkapi keterangan cara serta waktu.',
  },
  {
    step: 5,
    title: 'Menyunting Ejaan dan Menulis Penutup',
    instruction:
      'Periksa penggunaan huruf kapital, tanda baca, serta kata baku (EYD). Tambahkan paragraf penutup berisi saran penyajian sehat.',
    beforeExample: 'udah jadi nih smoothie nya minum aja langsung.',
    afterExample:
      'Smoothie pisang bayam siap disajikan selagi segar. Konsumsi segera tanpa tambahan gula agar kandungan vitaminnya tetap terjaga.',
    reason: 'Bahasa baku dan penutup yang informatif membuat teks prosedur siap dipublikasikan.',
  },
];

export const SCRAMBLED_SMOOTHIE_STEPS: ScrambledStep[] = [
  {
    id: 's3',
    correctOrder: 3,
    text: 'Selanjutnya, masukkan potongan pisang, daun bayam bersih, dan 200 ml susu oat tawar ke dalam tabung blender.',
    languageNote: 'Konjungsi "Selanjutnya", imperatif "masukkan", takaran "200 ml".',
  },
  {
    id: 's1',
    correctOrder: 1,
    text: 'Pertama, cucilah 30 gram daun bayam muda dengan air mengalir hingga bersih, lalu tiriskan.',
    languageNote: 'Konjungsi pembuka "Pertama", imperatif "cucilah", keterangan cara "dengan air mengalir".',
  },
  {
    id: 's5',
    correctOrder: 5,
    text: 'Terakhir, tuangkan smoothie ke dalam gelas saji dan nikmati segera tanpa tambahan gula.',
    languageNote: 'Konjungsi penutup "Terakhir", imperatif "tuangkan", keterangan tempat "ke dalam gelas saji".',
  },
  {
    id: 's2',
    correctOrder: 2,
    text: 'Kemudian, kupas 1 buah pisang matang dan potonglah menjadi beberapa bagian kecil.',
    languageNote: 'Konjungsi "Kemudian", imperatif "kupas" dan "potonglah".',
  },
  {
    id: 's4',
    correctOrder: 4,
    text: 'Setelah itu, nyalakan blender selama 45 detik hingga seluruh bahan tercampur halus dan merata.',
    languageNote: 'Konjungsi "Setelah itu", keterangan waktu "selama 45 detik" dan cara "halus dan merata".',
  },
];

export const RECIPE_TEMPLATES: RecipeTemplate[] = [
  {
    id: 'infused-tropis',
    title: 'Cara Membuat Infused Water Jeruk Nipis dan Timun Segar',
    category: 'Minuman Sehat',
    image: INFUSED_WATER_IMAGE,
    defaultGoal:
      'Membuat minuman hidrasi sehat tanpa gula tambahan sebagai pengganti minuman kemasan manis di sekolah.',
    tools: ['1 botol minum / tumbler tahan bocor', '1 buah pisau bersih', '1 buah talenan'],
    ingredients: [
      {
        id: 'air',
        name: 'Air matang dingin',
        baseAmount: 500,
        unit: 'ml',
        caloriesPerServing: 0,
        naturalSugarPerServing: 0,
        fiberPerServing: 0,
        proteinPerServing: 0,
      },
      {
        id: 'timun',
        name: 'Mentimun segar iris tipis',
        baseAmount: 50,
        unit: 'gram',
        caloriesPerServing: 8,
        naturalSugarPerServing: 0.8,
        fiberPerServing: 0.4,
        proteinPerServing: 0.3,
      },
      {
        id: 'jeruk',
        name: 'Jeruk nipis iris bulat',
        baseAmount: 30,
        unit: 'gram',
        caloriesPerServing: 9,
        naturalSugarPerServing: 0.5,
        fiberPerServing: 0.8,
        proteinPerServing: 0.2,
      },
      {
        id: 'mint',
        name: 'Daun mint segar',
        baseAmount: 5,
        unit: 'lembar',
        caloriesPerServing: 1,
        naturalSugarPerServing: 0,
        fiberPerServing: 0.2,
        proteinPerServing: 0.1,
      },
    ],
    sampleSteps: [
      'Pertama, cucilah mentimun, jeruk nipis, dan daun mint dengan air mengalir hingga bersih.',
      'Kemudian, irislah mentimun dan jeruk nipis tipis-tipis di atas talenan.',
      'Selanjutnya, masukkan irisan buah dan daun mint ke dalam botol, lalu tuangkan 500 ml air matang dingin.',
      'Setelah itu, tutuplah botol dengan rapat dan diamkan di dalam lemari pendingin selama 2 jam agar aroma meresap.',
    ],
    defaultClosing:
      'Infused water siap dinikmati di sekolah. Habiskan dalam waktu 24 jam agar kesegaran dan vitaminnya tetap optimal.',
  },
  {
    id: 'smoothie-pisang',
    title: 'Cara Membuat Smoothie Pisang Bayam Sumber Energi',
    category: 'Minuman Sehat',
    image: SMOOTHIE_PREP_IMAGE,
    defaultGoal:
      'Menyiapkan minuman sarapan bergizi tinggi serat, kalium, dan protein nabati tanpa pemanis buatan.',
    tools: ['1 unit blender', '1 buah gelas ukur', '1 buah pisau', '1 buah gelas saji / botol bekal'],
    ingredients: [
      {
        id: 'pisang',
        name: 'Pisang matang kupas',
        baseAmount: 100,
        unit: 'gram',
        caloriesPerServing: 89,
        naturalSugarPerServing: 12,
        fiberPerServing: 2.6,
        proteinPerServing: 1.1,
      },
      {
        id: 'bayam',
        name: 'Daun bayam muda segar',
        baseAmount: 30,
        unit: 'gram',
        caloriesPerServing: 7,
        naturalSugarPerServing: 0.1,
        fiberPerServing: 0.7,
        proteinPerServing: 0.9,
      },
      {
        id: 'susu-oat',
        name: 'Susu kedelai / oat tawar',
        baseAmount: 200,
        unit: 'ml',
        caloriesPerServing: 80,
        naturalSugarPerServing: 2,
        fiberPerServing: 1.2,
        proteinPerServing: 6,
      },
    ],
    sampleSteps: [
      'Pertama, cucilah daun bayam muda dengan air mengalir hingga bersih, lalu tiriskan.',
      'Selanjutnya, kupas dan potonglah pisang menjadi ukuran kecil agar mudah dihaluskan.',
      'Kemudian, masukkan potongan pisang, daun bayam, dan susu tawar ke dalam blender.',
      'Setelah itu, proses seluruh bahan selama 45 detik hingga lembut, lalu tuangkan ke dalam gelas saji.',
    ],
    defaultClosing:
      'Smoothie pisang bayam siap menjadi bekal energi sebelum belajar. Minum segera selagi dingin agar nutrisinya terjaga.',
  },
  {
    id: 'salad-buah',
    title: 'Cara Membuat Salad Buah Yoghurt Tanpa Kental Manis',
    category: 'Makanan Ringan Sehat',
    image: HEALTHY_PLATE_IMAGE,
    defaultGoal:
      'Membuat camilan buah segar yang kaya serat dan probiotik tanpa tambahan sirup atau susu kental manis tinggi gula.',
    tools: ['1 buah mangkuk sedang', '1 buah sendok aduk', '1 buah pisau dan talenan', '1 wadah bekal tertutup'],
    ingredients: [
      {
        id: 'pepaya',
        name: 'Buah pepaya potong dadu',
        baseAmount: 80,
        unit: 'gram',
        caloriesPerServing: 34,
        naturalSugarPerServing: 6.2,
        fiberPerServing: 1.4,
        proteinPerServing: 0.4,
      },
      {
        id: 'semangka',
        name: 'Buah semangka potong dadu',
        baseAmount: 80,
        unit: 'gram',
        caloriesPerServing: 24,
        naturalSugarPerServing: 5.0,
        fiberPerServing: 0.4,
        proteinPerServing: 0.5,
      },
      {
        id: 'yoghurt',
        name: 'Yoghurt plain tanpa gula',
        baseAmount: 60,
        unit: 'ml',
        caloriesPerServing: 38,
        naturalSugarPerServing: 2.5,
        fiberPerServing: 0,
        proteinPerServing: 3.2,
      },
      {
        id: 'chia',
        name: 'Biji chia / wijen sangrai',
        baseAmount: 5,
        unit: 'gram',
        caloriesPerServing: 24,
        naturalSugarPerServing: 0,
        fiberPerServing: 1.7,
        proteinPerServing: 0.9,
      },
    ],
    sampleSteps: [
      'Pertama, cucilah buah dan peralatan dengan air bersih sebelum mulai memotong.',
      'Kemudian, potonglah pepaya dan semangka berbentuk dadu kecil ke dalam mangkuk.',
      'Selanjutnya, tuangkan yoghurt plain ke atas potongan buah dan aduklah secara perlahan hingga merata.',
      'Terakhir, taburkan biji chia di atasnya dan pindahkan ke dalam wadah bekal tertutup.',
    ],
    defaultClosing:
      'Salad buah yoghurt sehat siap dinikmati saat jam istirahat. Simpan di tempat sejuk sebelum disantap.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Pola Hidup Sehat (Sains)',
    question:
      'Seorang siswa SMP sering membeli es teh kemasan dengan 28 gram gula saat istirahat pertama. Apa risiko ilmiah jika kebiasaan ini dilakukan setiap hari?',
    options: [
      'Kadar glukosa darah melonjak lalu turun drastis sehingga siswa cepat lemas dan mengantuk di kelas',
      'Asupan serat tubuh meningkat tajam sehingga pencernaan menjadi terlalu cepat',
      'Tubuh menjadi kekurangan karbohidrat dan mengalami dehidrasi berat secara langsung',
      'Otot tubuh tumbuh lebih cepat karena kandungan natrium yang sangat tinggi',
    ],
    correctIndex: 0,
    explanation:
      'Minuman tinggi gula tambahan memicu lonjakan gula darah cepat yang diikuti penurunan tajam (sugar crash), membuat siswa mudah lelah dan sulit berkonsentrasi.',
  },
  {
    id: 2,
    topic: 'Matematika Gizi',
    question:
      'Batas aman konsumsi gula tambahan harian remaja adalah 25 gram (1 sendok teh = 4 gram gula). Jika Dina minum 1 botol soda berisi 36 gram gula, berapa kelebihan gula yang dikonsumsi Dina?',
    options: [
      '9 gram (2,25 sendok teh)',
      '11 gram (2,75 sendok teh)',
      '16 gram (4 sendok teh)',
      '25 gram (6,25 sendok teh)',
    ],
    correctIndex: 1,
    explanation:
      '36 gram - 25 gram = 11 gram kelebihan gula. Jika dibagi 4 gram/sdt, kelebihannya adalah 2,75 sendok teh.',
  },
  {
    id: 3,
    topic: 'Isi Piringku',
    question:
      'Menurut panduan gizi seimbang "Isi Piringku", bagaimana pembagian porsi sayur dan buah yang tepat dalam satu piring makan?',
    options: [
      'Seperempat piring berisi sayur dan buah, tiga perempat berisi nasi',
      'Setengah bagian piring diisi oleh sayur-sayuran dan buah-buahan',
      'Seluruh piring hanya diisi oleh lauk berprotein hewani',
      'Buah dan sayur hanya dimakan seminggu sekali sebagai pencuci mulut',
    ],
    correctIndex: 1,
    explanation:
      'Panduan Isi Piringku membagi 1/2 piring untuk sayur dan buah (sumber serat dan vitamin), serta 1/2 piring lainnya untuk makanan pokok dan lauk-pauk.',
  },
  {
    id: 4,
    topic: 'Struktur Teks Prosedur',
    question:
      'Perhatikan kutipan berikut: "Siapkan 500 ml air matang, 1/2 buah lemon, dan 5 lembar daun mint." Kutipan tersebut termasuk dalam struktur teks prosedur bagian...',
    options: ['Tujuan', 'Alat dan Bahan', 'Langkah-langkah', 'Penutup'],
    correctIndex: 1,
    explanation:
      'Bagian Alat dan Bahan merinci perlengkapan serta komposisi bahan beserta takaran atau ukurannya.',
  },
  {
    id: 5,
    topic: 'Struktur Teks Prosedur',
    question:
      'Manakah pernyataan yang paling tepat menggambarkan fungsi bagian "Tujuan" pada teks prosedur membuat makanan sehat?',
    options: [
      'Menjelaskan urutan kegiatan dari awal hingga makanan siap dihidangkan',
      'Menguraikan informasi umum mengenai produk yang dibuat dan manfaat kesehatannya',
      'Memberikan daftar harga bahan makanan yang dibeli di pasar',
      'Menyampaikan ucapan selamat menikmati di akhir tulisan',
    ],
    correctIndex: 1,
    explanation:
      'Bagian Tujuan berisi pengantar tentang apa yang akan dibuat serta alasan atau manfaat dilakukannya prosedur tersebut.',
  },
  {
    id: 6,
    topic: 'Kaidah Kebahasaan',
    question:
      'Bacalah kalimat berikut: "Kemudian, irislah buah apel berbentuk dadu kecil secara hati-hati." Kata yang berfungsi sebagai konjungsi urutan dan kata kerja imperatif secara berturut-turut adalah...',
    options: [
      '"buah apel" dan "kecil"',
      '"Kemudian" dan "irislah"',
      '"berbentuk" dan "hati-hati"',
      '"dadu" dan "secara"',
    ],
    correctIndex: 1,
    explanation:
      '"Kemudian" merupakan konjungsi temporal/urutan, sedangkan "irislah" adalah kata kerja imperatif (perintah).',
  },
  {
    id: 7,
    topic: 'Kaidah Kebahasaan',
    question:
      'Kalimat manakah yang mengandung keterangan alat dan keterangan waktu sekaligus?',
    options: [
      'Cuci seluruh sayuran hingga bersih dan segar.',
      'Haluskan pisang menggunakan blender selama 45 detik.',
      'Pertama, kupaslah kulit jeruk secara perlahan.',
      'Siapkan wadah kaca bertutup untuk menyimpan salad.',
    ],
    correctIndex: 1,
    explanation:
      '"menggunakan blender" adalah keterangan alat, dan "selama 45 detik" adalah keterangan waktu/durasi.',
  },
  {
    id: 8,
    topic: 'Menulis Teks Prosedur',
    question:
      'Perhatikan langkah acak pembuatan roti gandum telur:\n(1) Letakkan telur orak-arik dan daun selada di atas roti.\n(2) Siapkan dua lembar roti gandum panggang.\n(3) Tangkapkan lembar roti kedua dan sajikan selagi hangat.\n(4) Masak telur dengan sedikit minyak hingga matang.\nUrutan langkah yang logis adalah...',
    options: [
      '(2) - (4) - (1) - (3)',
      '(4) - (1) - (2) - (3)',
      '(1) - (2) - (4) - (3)',
      '(2) - (1) - (4) - (3)',
    ],
    correctIndex: 0,
    explanation:
      'Dimulai dari menyiapkan roti (2), memasak telur hingga matang (4), menyusun isian di atas roti (1), lalu menutup dan menyajikan (3).',
  },
  {
    id: 9,
    topic: 'Menyunting Kalimat Prosedur',
    question:
      'Perhatikan kalimat tidak baku berikut: "Masukkan gula pasir secukupnya aja terus aduk sampai rata." Perbaikan kalimat prosedur yang baku dan mendukung hidup sehat adalah...',
    options: [
      'Aduk gula pasir bersama air matang hingga larut semua.',
      'Tambahkan 1 sendok teh madu murni, lalu aduk secara merata.',
      'Gula pasir boleh dimasukkan sebanyak yang kamu suka setiap hari.',
      'Jangan pernah mengaduk minuman dengan sendok kayu.',
    ],
    correctIndex: 1,
    explanation:
      'Kalimat perbaikan menggunakan bahasa baku, kata kerja imperatif yang jelas, dan takaran terukur ("1 sendok teh") yang lebih sehat.',
  },
  {
    id: 10,
    topic: 'Penerapan STEM & Bahasa',
    question:
      'Jika resep infused water untuk 1 porsi membutuhkan 500 ml air dan 30 gram jeruk nipis, berapa takaran bahan yang harus ditulis pada bagian Alat dan Bahan untuk 3 porsi?',
    options: [
      '1.000 ml air dan 60 gram jeruk nipis',
      '1.500 ml air dan 90 gram jeruk nipis',
      '1.500 ml air dan 30 gram jeruk nipis',
      '2.000 ml air dan 120 gram jeruk nipis',
    ],
    correctIndex: 1,
    explanation:
      'Menggunakan perkalian rasio porsi: 3 × 500 ml = 1.500 ml air, dan 3 × 30 gram = 90 gram jeruk nipis.',
  },
];
