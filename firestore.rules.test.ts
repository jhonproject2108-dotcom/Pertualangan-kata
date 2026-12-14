/**
 * Security Rule Test Specification for Kata Kita Firestore Rules
 * Verifies that all "Dirty Dozen" adversarial payloads are rejected (PERMISSION_DENIED).
 */
export interface DirtyDozenCase {
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

const VALID_GAMES = {
  pasangkanDone: true,
  lawanKataDone: false,
  tebakGambarDone: false,
  detektifKalimatDone: false,
  pasangkanScore: 100,
  lawanKataScore: 0,
  tebakGambarScore: 0,
  detektifKalimatScore: 0,
  bestGameScore: 100,
};

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    name: '1. Unauthenticated Student Create',
    operation: 'create',
    path: 'students/alif-1',
    auth: null,
    payload: { id: 'alif-1', studentName: 'Alif', className: 'Kelas III A' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '2. Email Spoof with Unverified Email',
    operation: 'get',
    path: 'students/alif-1',
    auth: { uid: 'spoof-uid', email: 'jhonproject2108@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '3. Non-Admin Verified User Reading Student PII/Scores',
    operation: 'get',
    path: 'students/alif-1',
    auth: { uid: 'stranger-uid', email: 'stranger@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '4. Non-Admin Verified User Listing Students',
    operation: 'list',
    path: 'students',
    auth: { uid: 'stranger-uid', email: 'stranger@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '5. Self-Assigned Admin Role Escalation',
    operation: 'create',
    path: 'admins/stranger-uid',
    auth: { uid: 'stranger-uid', email: 'stranger@example.com', email_verified: true },
    payload: { email: 'stranger@example.com', role: 'admin' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '6. Shadow Field Injection on Student Create',
    operation: 'create',
    path: 'students/alif-1',
    auth: { uid: 'admin-uid', email: 'jhonproject2108@gmail.com', email_verified: true },
    payload: {
      id: 'alif-1',
      studentName: 'Alif',
      className: 'Kelas III A',
      sinonimLearned: true,
      sinonimPracticeDone: false,
      antonimLearned: false,
      antonimPracticeDone: false,
      games: VALID_GAMES,
      quiz: null,
      starsEarned: 1,
      overallPercent: 15,
      ghostField: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '7. ID Poisoning with Invalid Path Characters',
    operation: 'create',
    path: 'students/bad$id!',
    auth: { uid: 'admin-uid', email: 'jhonproject2108@gmail.com', email_verified: true },
    payload: { id: 'bad$id!', studentName: 'Alif', className: 'Kelas III A' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '8. Mismatched Document ID vs Path',
    operation: 'create',
    path: 'students/alif-1',
    auth: { uid: 'admin-uid', email: 'jhonproject2108@gmail.com', email_verified: true },
    payload: {
      id: 'other-id',
      studentName: 'Alif',
      className: 'Kelas III A',
      sinonimLearned: false,
      sinonimPracticeDone: false,
      antonimLearned: false,
      antonimPracticeDone: false,
      games: VALID_GAMES,
      starsEarned: 0,
      overallPercent: 0,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '9. Client-Spoofed Timestamp String',
    operation: 'create',
    path: 'students/alif-1',
    auth: { uid: 'admin-uid', email: 'jhonproject2108@gmail.com', email_verified: true },
    payload: {
      id: 'alif-1',
      studentName: 'Alif',
      className: 'Kelas III A',
      sinonimLearned: false,
      sinonimPracticeDone: false,
      antonimLearned: false,
      antonimPracticeDone: false,
      games: VALID_GAMES,
      starsEarned: 0,
      overallPercent: 0,
      updatedAt: '2020-01-01T00:00:00.000Z',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '10. Out-of-Bounds Quiz Score (999)',
    operation: 'update',
    path: 'students/alif-1',
    auth: { uid: 'admin-uid', email: 'jhonproject2108@gmail.com', email_verified: true },
    payload: {
      quiz: {
        completed: true,
        score: 999,
        correctCount: 10,
        wrongCount: 0,
        stars: 5,
        percentage: 100,
        completedAt: '2026-01-01T00:00:00.000Z',
      },
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '11. Invalid Class Enum Value',
    operation: 'create',
    path: 'students/alif-1',
    auth: { uid: 'admin-uid', email: 'jhonproject2108@gmail.com', email_verified: true },
    payload: {
      id: 'alif-1',
      studentName: 'Alif',
      className: 'Kelas IX Z',
      sinonimLearned: false,
      sinonimPracticeDone: false,
      antonimLearned: false,
      antonimPracticeDone: false,
      games: VALID_GAMES,
      starsEarned: 0,
      overallPercent: 0,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '12. Mutating Immutable Student ID on Update',
    operation: 'update',
    path: 'students/alif-1',
    auth: { uid: 'admin-uid', email: 'jhonproject2108@gmail.com', email_verified: true },
    payload: { id: 'alif-2' },
    expected: 'PERMISSION_DENIED',
  },
];
