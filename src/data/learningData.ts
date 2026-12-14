import { AntonimExample, QuizQuestion, SinonimExample, StudentRecord } from '../types';

// Local high-resolution artwork paths from /public/assets/aistudio/
export const MINECRAFT_MEADOW_BG =
  '/assets/aistudio/minecraft_meadow_horizon_bg_1796316033694_1a68dabf.jpg';
export const MINECRAFT_SKY_VILLAGE_BG =
  '/assets/aistudio/minecraft_sky_village_bg_1796316033358_9d6d8995.jpg';
export const MINECRAFT_LIBRARY_BG =
  '/assets/aistudio/minecraft_library_room_bg_1796316033442_c4e028ce.jpg';

export const HERO_IMAGE_PATH =
  '/assets/aistudio/hero_children_learning_1796314160123_8dbc0fe1.jpg';
export const MASCOT_IMAGE_PATH =
  '/assets/aistudio/mascot_kata_book_1796314159267_07ff18ea.jpg';

export const CARD_MC_SINONIM =
  '/assets/aistudio/card_mc_sinonim_1796317589987_b4ae1187.jpg';
export const CARD_MC_ANTONIM =
  '/assets/aistudio/card_mc_antonim_1796317590186_0bf6b2be.jpg';
export const CARD_MC_PERMAINAN =
  '/assets/aistudio/card_mc_permainan_1796317590128_b68f62ea.jpg';
export const CARD_MC_KUIS =
  '/assets/aistudio/card_mc_kuis_1796317590998_74b5614e.jpg';

export const GAME_REAL_ICE =
  '/assets/aistudio/game_real_ice_cubes_1796317590727_811a4529.jpg';
export const GAME_REAL_ELEPHANT =
  '/assets/aistudio/game_real_elephant_meadow_1796317591927_2a7f55fb.jpg';

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchingRound {
  title: string;
  pairs: MatchingPair[];
}

export interface PictureGuessItem {
  id: string;
  visualType:
    | 'ice'
    | 'clean-ice'
    | 'elephant'
    | 'meadow-wide'
    | 'bright-sky'
    | 'tall-mountain';
  badgeText: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SentenceDetectiveItem {
  id: string;
  mode: 'Sinonim' | 'Antonim';
  highlightedWord: string;
  clueSentence: string;
  targetSentenceBefore: string;
  targetSentenceAfter: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const SINONIM_EXAMPLES: SinonimExample[] = [
  {
    id: 'sin-1',
    wordA: 'Senang',
    wordB: 'Gembira',
    captionA: 'Hati merasa riang dan tersenyum',
    captionB: 'Perasaan sangat suka cita',
    sentence: 'Aisyah merasa senang dan gembira saat bermain di taman.',
    illustrationKey: 'senang-gembira',
    imagePath: '/assets/aistudio/sinonim_senang_gembira_1796314161856_12156720.jpg',
    contextNote: 'Kata "senang" dan "gembira" sama-sama menunjukkan perasaan hati yang riang.',
  },
  {
    id: 'sin-2',
    wordA: 'Pintar',
    wordB: 'Pandai',
    captionA: 'Cepat memahami pelajaran sekolah',
    captionB: 'Cakap dan cerdas dalam belajar',
    sentence: 'Zaki anak yang pintar dan pandai berhitung.',
    illustrationKey: 'pintar-pandai',
  },
  {
    id: 'sin-3',
    wordA: 'Indah',
    wordB: 'Cantik',
    captionA: 'Elok dipandang oleh mata',
    captionB: 'Molek dan menarik dilihat',
    sentence: 'Taman madrasah terlihat indah dengan bunga yang cantik.',
    illustrationKey: 'indah-cantik',
    contextNote: 'Untuk pemandangan alam sering dipakai "indah", sedangkan bunga atau hiasan bisa memakai keduanya.',
  },
  {
    id: 'sin-4',
    wordA: 'Cepat',
    wordB: 'Lekas',
    captionA: 'Bergerak dalam waktu singkat',
    captionB: 'Segera dan tidak menunda',
    sentence: 'Ayo berjalan cepat supaya lekas sampai di kelas.',
    illustrationKey: 'cepat-lekas',
  },
  {
    id: 'sin-5',
    wordA: 'Rajin',
    wordB: 'Giat',
    captionA: 'Suka belajar dan bekerja tekun',
    captionB: 'Bersemangat melakukan tugas',
    sentence: 'Siswa kelas 3 rajin membaca dan giat berlatih menulis.',
    illustrationKey: 'rajin-giat',
  },
  {
    id: 'sin-6',
    wordA: 'Bahagia',
    wordB: 'Sukacita',
    captionA: 'Merasa tenteram dan penuh syukur',
    captionB: 'Dipenuhi rasa girang di hati',
    sentence: 'Keluarga kami bahagia dan penuh sukacita menyambut hari raya.',
    illustrationKey: 'bahagia-sukacita',
  },
  {
    id: 'sin-7',
    wordA: 'Melihat',
    wordB: 'Memandang',
    captionA: 'Menggunakan mata untuk mengamati',
    captionB: 'Mengarahkan pandangan pada sesuatu',
    sentence: 'Kami melihat pelangi dan memandang langit yang cerah.',
    illustrationKey: 'melihat-memandang',
  },
  {
    id: 'sin-8',
    wordA: 'Besar',
    wordB: 'Luas',
    captionA: 'Ukurannya lapang dan tidak sempit',
    captionB: 'Area yang lega untuk bermain',
    sentence: 'Halaman madrasah sangat besar dan luas untuk upacara.',
    illustrationKey: 'besar-luas',
  },
];

export const SINONIM_PRACTICE = [
  {
    question: 'Apa sinonim dari kata "Pintar"?',
    options: ['Pandai', 'Malas', 'Kecil', 'Lambat'],
    correctIndex: 0,
    feedback: 'Pintar bersinonim dengan pandai karena sama-sama berarti cerdas dan mudah memahami pelajaran.',
  },
  {
    question: 'Kata yang memiliki arti sama dengan "Senang" adalah...',
    options: ['Sedih', 'Gembira', 'Marah', 'Takut'],
    correctIndex: 1,
    feedback: 'Senang dan gembira memiliki arti sama, yaitu perasaan hati yang riang.',
  },
  {
    question: 'Ayo kita berjalan "lekas" ke perpustakaan. Sinonim kata "lekas" adalah...',
    options: ['Pelan', 'Cepat', 'Diam', 'Jauh'],
    correctIndex: 1,
    feedback: 'Lekas artinya segera atau cepat.',
  },
  {
    question: 'Bunga melati itu terlihat sangat "cantik". Kata yang bersinonim dengan "cantik" adalah...',
    options: ['Indah', 'Kotor', 'Layu', 'Buruk'],
    correctIndex: 0,
    feedback: 'Cantik bersinonim dengan indah karena sama-sama berarti elok dipandang.',
  },
  {
    question: 'Salma selalu "giat" belajar setiap malam. Sinonim dari "giat" adalah...',
    options: ['Lelah', 'Rajin', 'Lupa', 'Malas'],
    correctIndex: 1,
    feedback: 'Giat dan rajin sama-sama berarti tekun dan bersemangat.',
  },
];

export const ANTONIM_EXAMPLES: AntonimExample[] = [
  {
    id: 'ant-1',
    wordA: 'Besar',
    wordB: 'Kecil',
    captionA: 'Ukuran tubuh gajah sangat besar',
    captionB: 'Ukuran tubuh semut sangat kecil',
    sentence: 'Gajah berbadan besar, sedangkan semut berbadan kecil.',
    illustrationKey: 'besar-kecil',
  },
  {
    id: 'ant-2',
    wordA: 'Tinggi',
    wordB: 'Rendah',
    captionA: 'Pohon kelapa menjulang ke atas',
    captionB: 'Semak-semak tumbuh dekat tanah',
    sentence: 'Pohon mangga itu tinggi, sedangkan tanaman stroberi rendah.',
    illustrationKey: 'tinggi-rendah',
  },
  {
    id: 'ant-3',
    wordA: 'Panjang',
    wordB: 'Pendek',
    captionA: 'Pensil baru masih utuh memanjang',
    captionB: 'Pensil yang sering diraut jadi pendek',
    sentence: 'Penggaris kayu panjang, sedangkan penghapus ukurannya pendek.',
    illustrationKey: 'panjang-pendek',
  },
  {
    id: 'ant-4',
    wordA: 'Panas',
    wordB: 'Dingin',
    captionA: 'Api unggun terasa hangat dan panas',
    captionB: 'Es batu terasa sangat sejuk dan dingin',
    sentence: 'Air teh baru diseduh masih panas, sedangkan es teh terasa dingin.',
    illustrationKey: 'panas-dingin',
  },
  {
    id: 'ant-5',
    wordA: 'Rajin',
    wordB: 'Malas',
    captionA: 'Tekun membaca buku setiap hari',
    captionB: 'Enggan belajar dan suka menunda',
    sentence: 'Anak yang rajin akan pandai, berbeda dengan sikap malas.',
    illustrationKey: 'rajin-malas',
  },
  {
    id: 'ant-6',
    wordA: 'Terang',
    wordB: 'Gelap',
    captionA: 'Lampu menyala membuat ruangan terang',
    captionB: 'Saat lampu padam ruangan menjadi gelap',
    sentence: 'Siang hari suasana terang, saat malam tanpa lampu terasa gelap.',
    illustrationKey: 'terang-gelap',
  },
  {
    id: 'ant-7',
    wordA: 'Cepat',
    wordB: 'Lambat',
    captionA: 'Kelinci berlari sangat kencang',
    captionB: 'Kura-kura berjalan dengan pelan',
    sentence: 'Kereta api melaju cepat, sedangkan siput merayap lambat.',
    illustrationKey: 'cepat-lambat',
  },
  {
    id: 'ant-8',
    wordA: 'Bersih',
    wordB: 'Kotor',
    captionA: 'Sepatu dicuci rapi tanpa noda',
    captionB: 'Sepatu terkena lumpur setelah hujan',
    sentence: 'Kelas harus selalu bersih, jangan dibiarkan kotor.',
    illustrationKey: 'bersih-kotor',
  },
  {
    id: 'ant-9',
    wordA: 'Senang',
    wordB: 'Sedih',
    captionA: 'Tersenyum ceria mendapat hadiah',
    captionB: 'Murung saat kehilangan barang',
    sentence: 'Hati Alif senang saat menang, bukan sedih.',
    illustrationKey: 'senang-sedih',
  },
  {
    id: 'ant-10',
    wordA: 'Siang',
    wordB: 'Malam',
    captionA: 'Matahari bersinar cerah di langit',
    captionB: 'Bulan dan bintang tampak di langit',
    sentence: 'Kami belajar di madrasah pada waktu siang dan beristirahat pada waktu malam.',
    illustrationKey: 'siang-malam',
  },
];

export const ANTONIM_PRACTICE = [
  {
    prompt: 'Pilih lawan kata yang tepat untuk kata di samping:',
    word: 'Panas',
    options: ['Hangat', 'Dingin', 'Terang', 'Kering'],
    correctIndex: 1,
    feedback: 'Panas berlawanan arti dengan dingin (seperti api >< es batu).',
  },
  {
    prompt: 'Lawan kata dari "Tinggi" adalah...',
    word: 'Tinggi',
    options: ['Rendah', 'Besar', 'Panjang', 'Jauh'],
    correctIndex: 0,
    feedback: 'Tinggi >< rendah adalah pasangan antonim.',
  },
  {
    prompt: 'Sepatu Rina sudah dicuci sehingga "bersih". Antonim kata "bersih" adalah...',
    word: 'Bersih',
    options: ['Rapi', 'Harum', 'Kotor', 'Baru'],
    correctIndex: 2,
    feedback: 'Bersih >< kotor karena memiliki makna yang saling bertentangan.',
  },
  {
    prompt: 'Apa lawan kata dari "Cepat"?',
    word: 'Cepat',
    options: ['Lekas', 'Lambat', 'Gesit', 'Lincah'],
    correctIndex: 1,
    feedback: 'Cepat berlawanan arti dengan lambat. Sedangkan lekas adalah sinonimnya!',
  },
  {
    prompt: 'Lampu belajar dinyalakan supaya kamar menjadi "terang". Antonim dari "terang" adalah...',
    word: 'Terang',
    options: ['Silau', 'Gelap', 'Cerah', 'Indah'],
    correctIndex: 1,
    feedback: 'Terang >< gelap adalah pasangan antonim.',
  },
];

export const GAME_SINONIM_ROUNDS: MatchingRound[] = [
  {
    title: 'Babak 1: Kata Sifat',
    pairs: [
      { id: 'gs1-1', left: 'Pintar', right: 'Pandai' },
      { id: 'gs1-2', left: 'Senang', right: 'Gembira' },
      { id: 'gs1-3', left: 'Indah', right: 'Cantik' },
      { id: 'gs1-4', left: 'Cepat', right: 'Lekas' },
    ],
  },
  {
    title: 'Babak 2: Sikap & Perasaan',
    pairs: [
      { id: 'gs2-1', left: 'Rajin', right: 'Giat' },
      { id: 'gs2-2', left: 'Bahagia', right: 'Sukacita' },
      { id: 'gs2-3', left: 'Berani', right: 'Gagah' },
      { id: 'gs2-4', left: 'Ramah', right: 'Sopan' },
    ],
  },
  {
    title: 'Babak 3: Kata Kerja & Ukuran',
    pairs: [
      { id: 'gs3-1', left: 'Melihat', right: 'Memandang' },
      { id: 'gs3-2', left: 'Besar', right: 'Luas' },
      { id: 'gs3-3', left: 'Menolong', right: 'Membantu' },
      { id: 'gs3-4', left: 'Bertemu', right: 'Berjumpa' },
    ],
  },
];

export const GAME_ANTONIM_ROUNDS: MatchingRound[] = [
  {
    title: 'Babak 1: Ukuran & Suhu',
    pairs: [
      { id: 'ga1-1', left: 'Besar', right: 'Kecil' },
      { id: 'ga1-2', left: 'Tinggi', right: 'Rendah' },
      { id: 'ga1-3', left: 'Panjang', right: 'Pendek' },
      { id: 'ga1-4', left: 'Panas', right: 'Dingin' },
    ],
  },
  {
    title: 'Babak 2: Keadaan & Waktu',
    pairs: [
      { id: 'ga2-1', left: 'Terang', right: 'Gelap' },
      { id: 'ga2-2', left: 'Siang', right: 'Malam' },
      { id: 'ga2-3', left: 'Bersih', right: 'Kotor' },
      { id: 'ga2-4', left: 'Jauh', right: 'Dekat' },
    ],
  },
  {
    title: 'Babak 3: Sikap & Gerakan',
    pairs: [
      { id: 'ga3-1', left: 'Rajin', right: 'Malas' },
      { id: 'ga3-2', left: 'Cepat', right: 'Lambat' },
      { id: 'ga3-3', left: 'Senang', right: 'Sedih' },
      { id: 'ga3-4', left: 'Maju', right: 'Mundur' },
    ],
  },
];

export const TEBAK_GAMBAR_ITEMS: PictureGuessItem[] = [
  {
    id: 'tg-1',
    visualType: 'ice',
    badgeText: 'Antonim (Lawan Kata)',
    question: 'Es batu pada foto terasa DINGIN. Apa antonim dari kata "Dingin"?',
    options: ['Sejuk', 'Panas', 'Basah', 'Bening'],
    correctIndex: 1,
    explanation: 'Es batu terasa dingin, sedangkan lawannya adalah panas (seperti api).',
  },
  {
    id: 'tg-2',
    visualType: 'elephant',
    badgeText: 'Antonim (Lawan Kata)',
    question: 'Gajah pada foto bertubuh BESAR. Apa lawan kata dari "Besar"?',
    options: ['Kecil', 'Berat', 'Tinggi', 'Kuat'],
    correctIndex: 0,
    explanation: 'Besar berlawanan arti dengan kecil (seperti gajah dan semut).',
  },
  {
    id: 'tg-3',
    visualType: 'meadow-wide',
    badgeText: 'Sinonim (Persamaan Kata)',
    question: 'Padang rumput pada foto terlihat sangat LUAS. Sinonim dari kata "Luas" adalah...',
    options: ['Sempit', 'Lebar / Lapang', 'Pendek', 'Kering'],
    correctIndex: 1,
    explanation: 'Luas bersinonim dengan lapang atau lebar karena sama-sama bermakna lega.',
  },
  {
    id: 'tg-4',
    visualType: 'clean-ice',
    badgeText: 'Antonim (Lawan Kata)',
    question: 'Es batu yang bening tampak BERSIH. Apa antonim dari "Bersih"?',
    options: ['Rapi', 'Kotor', 'Terang', 'Murni'],
    correctIndex: 1,
    explanation: 'Bersih >< kotor merupakan pasangan lawan kata.',
  },
  {
    id: 'tg-5',
    visualType: 'bright-sky',
    badgeText: 'Antonim (Lawan Kata)',
    question: 'Langit siang hari pada foto tampak TERANG. Apa lawan kata dari "Terang"?',
    options: ['Gelap', 'Cerah', 'Biru', 'Indah'],
    correctIndex: 0,
    explanation: 'Terang berlawanan arti dengan gelap.',
  },
];

export const DETEKTIF_KALIMAT_ITEMS: SentenceDetectiveItem[] = [
  {
    id: 'dk-1',
    mode: 'Sinonim',
    highlightedWord: 'pintar',
    clueSentence: 'Salma rajin membaca buku sehingga menjadi anak yang pintar.',
    targetSentenceBefore: 'Semua teman memuji Salma karena ia anak yang sangat',
    targetSentenceAfter: 'di kelas.',
    options: ['pandai', 'malas', 'sedih', 'lambat'],
    correctIndex: 0,
    explanation: '"Pandai" adalah sinonim dari "pintar", sehingga makna kalimat tetap sama.',
  },
  {
    id: 'dk-2',
    mode: 'Antonim',
    highlightedWord: 'panas',
    clueSentence: 'Sup ayam yang baru dimasak ibu masih terasa sangat panas.',
    targetSentenceBefore: 'Berbeda dengan sup itu, es buah di dalam kulkas terasa',
    targetSentenceAfter: 'sekali.',
    options: ['hangat', 'dingin', 'pedas', 'manis'],
    correctIndex: 1,
    explanation: 'Es buah yang disimpan di kulkas terasa dingin, yaitu antonim dari panas.',
  },
  {
    id: 'dk-3',
    mode: 'Sinonim',
    highlightedWord: 'senang',
    clueSentence: 'Alif merasa sangat senang ketika mendapat hadiah buku cerita.',
    targetSentenceBefore: 'Wajah Alif tampak berseri-seri penuh rasa',
    targetSentenceAfter: 'sepanjang hari.',
    options: ['gembira', 'murung', 'takut', 'gelap'],
    correctIndex: 0,
    explanation: '"Gembira" memiliki arti yang sama dengan "senang".',
  },
  {
    id: 'dk-4',
    mode: 'Antonim',
    highlightedWord: 'rajin',
    clueSentence: 'Siswa yang rajin selalu mengerjakan tugas sekolah tepat waktu.',
    targetSentenceBefore: 'Jangan meniru sikap',
    targetSentenceAfter: 'yang suka menunda-nunda pekerjaan.',
    options: ['tekun', 'giat', 'malas', 'cepat'],
    correctIndex: 2,
    explanation: 'Lawan kata dari rajin adalah malas.',
  },
  {
    id: 'dk-5',
    mode: 'Sinonim',
    highlightedWord: 'menolong',
    clueSentence: 'Budi segera menolong temannya yang terjatuh di halaman.',
    targetSentenceBefore: 'Kita harus saling',
    targetSentenceAfter: 'saat ada teman yang kesulitan.',
    options: ['membantu', 'menjauhi', 'menutup', 'menunggu'],
    correctIndex: 0,
    explanation: '"Membantu" bersinonim dengan "menolong".',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    category: 'sinonim',
    prompt: 'Apa sinonim dari kata "Pintar"?',
    options: ['Malas', 'Pandai', 'Lambat', 'Pendek'],
    correctIndex: 1,
    explanation: 'Pintar dan pandai adalah sinonim karena keduanya berarti cerdas.',
  },
  {
    id: 'q-2',
    category: 'sinonim',
    prompt: 'Nadia merasa sangat "senang" bisa berlibur. Sinonim kata "senang" adalah...',
    options: ['Sedih', 'Gembira', 'Marah', 'Sepi'],
    correctIndex: 1,
    explanation: 'Senang bersinonim dengan gembira.',
  },
  {
    id: 'q-3',
    category: 'sinonim',
    prompt: 'Pemandangan gunung di pagi hari terlihat sangat "indah". Persamaan kata "indah" adalah...',
    options: ['Cantik / Elok', 'Buruk', 'Gelap', 'Sempit'],
    correctIndex: 0,
    explanation: 'Indah memiliki persamaan arti dengan cantik atau elok.',
  },
  {
    id: 'q-4',
    category: 'sinonim',
    prompt: 'Anak kelas 3 MI "giat" berlatih membaca puisi. Sinonim kata "giat" adalah...',
    options: ['Rajin', 'Lelah', 'Malas', 'Diam'],
    correctIndex: 0,
    explanation: 'Giat bersinonim dengan rajin.',
  },
  {
    id: 'q-5',
    category: 'sinonim',
    prompt: 'Ayo kita berangkat "lekas" agar tidak terlambat! Kata "lekas" bersinonim dengan...',
    options: ['Pelan', 'Cepat', 'Jauh', 'Lama'],
    correctIndex: 1,
    explanation: 'Lekas artinya segera atau cepat.',
  },
  {
    id: 'q-6',
    category: 'antonim',
    prompt: 'Apa antonim (lawan kata) dari kata "Besar"?',
    options: ['Luas', 'Tinggi', 'Kecil', 'Panjang'],
    correctIndex: 2,
    explanation: 'Besar berlawanan arti dengan kecil.',
  },
  {
    id: 'q-7',
    category: 'antonim',
    prompt: 'Api terasa "panas", sedangkan es batu terasa...',
    options: ['Hangat', 'Dingin', 'Terang', 'Kering'],
    correctIndex: 1,
    explanation: 'Panas >< dingin adalah pasangan antonim.',
  },
  {
    id: 'q-8',
    category: 'antonim',
    prompt: 'Lawan kata dari "Tinggi" adalah...',
    options: ['Rendah', 'Jauh', 'Lebar', 'Cepat'],
    correctIndex: 0,
    explanation: 'Tinggi berlawanan arti dengan rendah.',
  },
  {
    id: 'q-9',
    category: 'antonim',
    prompt: 'Ruang kelas harus dijaga agar tetap "bersih". Antonim kata "bersih" adalah...',
    options: ['Rapi', 'Kotor', 'Harum', 'Terang'],
    correctIndex: 1,
    explanation: 'Bersih berlawanan arti dengan kotor.',
  },
  {
    id: 'q-10',
    category: 'antonim',
    prompt: 'Kelinci berlari "cepat", sedangkan kura-kura berjalan...',
    options: ['Lekas', 'Gesit', 'Lambat', 'Kuat'],
    correctIndex: 2,
    explanation: 'Cepat berlawanan arti dengan lambat.',
  },
];

function createEmptyStudent(
  id: string,
  studentName: string,
  className: 'Kelas III A' | 'Kelas III B' | 'Kelas III C'
): StudentRecord {
  return {
    id,
    studentName,
    className,
    sinonimLearned: false,
    sinonimPracticeDone: false,
    antonimLearned: false,
    antonimPracticeDone: false,
    games: {
      pasangkanDone: false,
      lawanKataDone: false,
      tebakGambarDone: false,
      detektifKalimatDone: false,
      pasangkanScore: 0,
      lawanKataScore: 0,
      tebakGambarScore: 0,
      detektifKalimatScore: 0,
      bestGameScore: 0,
    },
    quiz: null,
    starsEarned: 0,
    overallPercent: 0,
    updatedAt: '2026-12-14T00:00:00.000Z',
  };
}

export const INITIAL_STUDENT_ROSTER: StudentRecord[] = [
  createEmptyStudent('iii-a-01', 'Muhammad Alif Ramadhan', 'Kelas III A'),
  createEmptyStudent('iii-a-02', 'Aisyah Putri Azzahra', 'Kelas III A'),
  createEmptyStudent('iii-a-03', 'Zaki Pratama Putra', 'Kelas III A'),
  createEmptyStudent('iii-a-04', 'Nadia Khairunnisa', 'Kelas III A'),
  createEmptyStudent('iii-a-05', 'Rafka Aditya Maulana', 'Kelas III A'),
  createEmptyStudent('iii-a-06', 'Salma Nur Hidayah', 'Kelas III A'),
  createEmptyStudent('iii-b-01', 'Ahmad Fauzan Hakim', 'Kelas III B'),
  createEmptyStudent('iii-b-02', 'Siti Fatimah Zahra', 'Kelas III B'),
  createEmptyStudent('iii-b-03', 'Bintang Akbar Saputra', 'Kelas III B'),
  createEmptyStudent('iii-b-04', 'Kayla Salsabila', 'Kelas III B'),
  createEmptyStudent('iii-b-05', 'Daffa Alfarezel', 'Kelas III B'),
  createEmptyStudent('iii-b-06', 'Zahra Aulia Rahma', 'Kelas III B'),
  createEmptyStudent('iii-c-01', 'Rizky Fajar Nugroho', 'Kelas III C'),
  createEmptyStudent('iii-c-02', 'Hana Humaira Putri', 'Kelas III C'),
  createEmptyStudent('iii-c-03', 'Farel Danendra', 'Kelas III C'),
  createEmptyStudent('iii-c-04', 'Nabila Syafa Kamila', 'Kelas III C'),
  createEmptyStudent('iii-c-05', 'Gilang Ramadhan', 'Kelas III C'),
  createEmptyStudent('iii-c-06', 'Afifa Maharani', 'Kelas III C'),
];
