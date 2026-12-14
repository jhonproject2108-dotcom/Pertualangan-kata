import { INITIAL_STUDENT_ROSTER } from '../data/learningData';
import { LearningProgress, StudentRecord } from '../types';

const PROGRESS_STORAGE_KEY = 'kata_kita_active_progress_v1';
const RECORDS_STORAGE_KEY = 'kata_kita_student_records_v1';

export function createDefaultProgress(): LearningProgress {
  return {
    studentId: '',
    studentName: '',
    studentClass: '',
    soundEnabled: true,
    musicEnabled: false,
    brightness: 100,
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
  };
}

export function calculateOverallPercent(progress: LearningProgress): number {
  let points = 0;
  if (progress.sinonimLearned) points += 10;
  if (progress.sinonimPracticeDone) points += 10;
  if (progress.antonimLearned) points += 10;
  if (progress.antonimPracticeDone) points += 10;
  if (progress.games.pasangkanDone) points += 10;
  if (progress.games.lawanKataDone) points += 10;
  if (progress.games.tebakGambarDone) points += 10;
  if (progress.games.detektifKalimatDone) points += 10;
  if (progress.quiz?.completed) points += 20;
  return Math.min(100, points);
}

export function calculateEarnedStars(progress: LearningProgress): number {
  let stars = 0;
  if (progress.sinonimLearned && progress.sinonimPracticeDone) stars += 1;
  if (progress.antonimLearned && progress.antonimPracticeDone) stars += 1;
  const gamesCompletedCount = [
    progress.games.pasangkanDone,
    progress.games.lawanKataDone,
    progress.games.tebakGambarDone,
    progress.games.detektifKalimatDone,
  ].filter(Boolean).length;
  stars += gamesCompletedCount;
  if (progress.quiz?.completed) {
    stars += progress.quiz.stars;
  }
  return stars;
}

export function loadProgress(): LearningProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    const defaults = createDefaultProgress();
    return {
      ...defaults,
      ...parsed,
      games: {
        ...defaults.games,
        ...(parsed.games || {}),
      },
      quiz: parsed.quiz ?? null,
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: LearningProgress): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors safely
  }
}

export function resetProgressStorage(): LearningProgress {
  const fresh = createDefaultProgress();
  saveProgress(fresh);
  return fresh;
}

export function loadStudentRecords(): StudentRecord[] {
  try {
    const raw = localStorage.getItem(RECORDS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(
        RECORDS_STORAGE_KEY,
        JSON.stringify(INITIAL_STUDENT_ROSTER)
      );
      return INITIAL_STUDENT_ROSTER;
    }
    const parsed = JSON.parse(raw) as StudentRecord[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return INITIAL_STUDENT_ROSTER;
    }
    return parsed;
  } catch {
    return INITIAL_STUDENT_ROSTER;
  }
}

export function saveStudentRecords(records: StudentRecord[]): void {
  try {
    localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors safely
  }
}

export function progressToStudentRecord(
  progress: LearningProgress
): StudentRecord | null {
  if (!progress.studentId || !progress.studentName.trim()) {
    return null;
  }

  return {
    id: progress.studentId,
    studentName: progress.studentName.trim(),
    className: progress.studentClass || 'Kelas III A',
    sinonimLearned: progress.sinonimLearned,
    sinonimPracticeDone: progress.sinonimPracticeDone,
    antonimLearned: progress.antonimLearned,
    antonimPracticeDone: progress.antonimPracticeDone,
    games: { ...progress.games },
    quiz: progress.quiz ? { ...progress.quiz } : null,
    starsEarned: calculateEarnedStars(progress),
    overallPercent: calculateOverallPercent(progress),
    updatedAt: new Date().toISOString(),
  };
}

export function studentRecordToProgress(
  record: StudentRecord,
  soundEnabled: boolean,
  musicEnabled: boolean,
  brightness: number
): LearningProgress {
  return {
    studentId: record.id,
    studentName: record.studentName,
    studentClass: record.className,
    soundEnabled,
    musicEnabled,
    brightness,
    sinonimLearned: record.sinonimLearned,
    sinonimPracticeDone: record.sinonimPracticeDone,
    antonimLearned: record.antonimLearned,
    antonimPracticeDone: record.antonimPracticeDone,
    games: { ...record.games },
    quiz: record.quiz ? { ...record.quiz } : null,
  };
}

export function syncActiveStudentToRecords(
  progress: LearningProgress
): StudentRecord[] {
  const currentRecords = loadStudentRecords();
  const record = progressToStudentRecord(progress);
  if (!record) return currentRecords;

  const idx = currentRecords.findIndex((r) => r.id === record.id);
  const nextRecords =
    idx >= 0
      ? currentRecords.map((r, i) => (i === idx ? record : r))
      : [record, ...currentRecords];

  saveStudentRecords(nextRecords);
  return nextRecords;
}

export function addStudentRecordToRoster(
  studentName: string,
  className: string
): { records: StudentRecord[]; newRecord: StudentRecord } {
  const currentRecords = loadStudentRecords();
  const sanitizedSlug = studentName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 24);
  const id = `siswa-${sanitizedSlug || 'baru'}-${Date.now().toString(36)}`;

  const newRecord: StudentRecord = {
    id,
    studentName: studentName.trim(),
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
    updatedAt: new Date().toISOString(),
  };

  const nextRecords = [newRecord, ...currentRecords];
  saveStudentRecords(nextRecords);
  return { records: nextRecords, newRecord };
}
