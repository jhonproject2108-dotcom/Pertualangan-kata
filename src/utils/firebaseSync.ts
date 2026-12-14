import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
} from 'firebase/firestore';
import { auth, db } from '../firebase';
import { StudentRecord } from '../types';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function sanitizeRecordPayload(record: StudentRecord) {
  const safeId = record.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128) || 'siswa';
  return {
    id: safeId,
    studentName: record.studentName.trim().slice(0, 80),
    className: ['Kelas III A', 'Kelas III B', 'Kelas III C'].includes(record.className)
      ? record.className
      : ('Kelas III A' as const),
    sinonimLearned: Boolean(record.sinonimLearned),
    sinonimPracticeDone: Boolean(record.sinonimPracticeDone),
    antonimLearned: Boolean(record.antonimLearned),
    antonimPracticeDone: Boolean(record.antonimPracticeDone),
    games: {
      pasangkanDone: Boolean(record.games.pasangkanDone),
      lawanKataDone: Boolean(record.games.lawanKataDone),
      tebakGambarDone: Boolean(record.games.tebakGambarDone),
      detektifKalimatDone: Boolean(record.games.detektifKalimatDone),
      pasangkanScore: Math.max(0, Math.min(1000, Math.round(record.games.pasangkanScore || 0))),
      lawanKataScore: Math.max(0, Math.min(1000, Math.round(record.games.lawanKataScore || 0))),
      tebakGambarScore: Math.max(0, Math.min(1000, Math.round(record.games.tebakGambarScore || 0))),
      detektifKalimatScore: Math.max(0, Math.min(1000, Math.round(record.games.detektifKalimatScore || 0))),
      bestGameScore: Math.max(0, Math.min(1000, Math.round(record.games.bestGameScore || 0))),
    },
    quiz: record.quiz
      ? {
          completed: Boolean(record.quiz.completed),
          score: Math.max(0, Math.min(100, Math.round(record.quiz.score || 0))),
          correctCount: Math.max(0, Math.min(10, Math.round(record.quiz.correctCount || 0))),
          wrongCount: Math.max(0, Math.min(10, Math.round(record.quiz.wrongCount || 0))),
          stars: Math.max(0, Math.min(5, Math.round(record.quiz.stars || 0))),
          percentage: Math.max(0, Math.min(100, Math.round(record.quiz.percentage || 0))),
          sinonimCorrect: Math.max(0, Math.min(5, Math.round(record.quiz.sinonimCorrect ?? 0))),
          antonimCorrect: Math.max(0, Math.min(5, Math.round(record.quiz.antonimCorrect ?? 0))),
          completedAt: String(record.quiz.completedAt || new Date().toISOString()).slice(0, 64),
        }
      : null,
    starsEarned: Math.max(0, Math.min(20, Math.round(record.starsEarned || 0))),
    overallPercent: Math.max(0, Math.min(100, Math.round(record.overallPercent || 0))),
    updatedAt: serverTimestamp(),
  };
}

function normalizeTimestampToString(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string') {
    return val;
  }
  return new Date().toISOString();
}

export async function syncStudentRecordToFirebase(
  record: StudentRecord
): Promise<boolean> {
  if (!auth.currentUser) {
    return false;
  }
  const payload = sanitizeRecordPayload(record);
  const path = `students/${payload.id}`;
  try {
    await setDoc(doc(db, 'students', payload.id), payload);
    return true;
  } catch (error) {
    try {
      handleFirestoreError(error, OperationType.WRITE, path);
    } catch {
      return false;
    }
  }
}

export async function syncAllStudentRecordsToFirebase(
  records: StudentRecord[]
): Promise<boolean> {
  if (!auth.currentUser || records.length === 0) {
    return false;
  }
  let anySuccess = false;
  for (const record of records) {
    const ok = await syncStudentRecordToFirebase(record);
    if (ok) anySuccess = true;
  }
  return anySuccess;
}

export async function deleteStudentRecordFromFirebase(id: string): Promise<void> {
  if (!auth.currentUser) return;
  const path = `students/${id}`;
  try {
    await deleteDoc(doc(db, 'students', id));
  } catch (error) {
    try {
      handleFirestoreError(error, OperationType.DELETE, path);
    } catch {
      // Logged via handleFirestoreError
    }
  }
}

export function subscribeToFirebaseStudents(
  onData: (records: StudentRecord[]) => void,
  onError: () => void
): () => void {
  if (!auth.currentUser) {
    onError();
    return () => {};
  }

  const path = 'students';
  const q = query(collection(db, path), limit(200));

  return onSnapshot(
    q,
    (snapshot) => {
      const list: StudentRecord[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data() as Record<string, unknown>;
        if (data && typeof data.studentName === 'string') {
          list.push({
            ...(data as unknown as StudentRecord),
            id: docSnap.id,
            updatedAt: normalizeTimestampToString(data.updatedAt),
          });
        }
      });
      onData(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch {
        onError();
      }
    }
  );
}
