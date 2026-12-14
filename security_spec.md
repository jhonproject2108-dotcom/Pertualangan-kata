# Security Specification — Kata Kita

## 1. Data Invariants
1. **Student Record Integrity**: Every document in `/students/{studentId}` must have `id == studentId` matching `^[a-zA-Z0-9_\\-]+$`, `studentName` (1..80 chars), `className` in `['Kelas III A', 'Kelas III B', 'Kelas III C']`, bounded integer scores, and server-verified `updatedAt == request.time`.
2. **Strict Schema Enforcement**: No shadow/ghost fields are allowed on `/students/{studentId}` or `/admins/{userId}` on create or update.
3. **RBAC & Email Verification**: Only verified admins/teachers (`request.auth.token.email_verified == true` and either bootstrapped admin email `jhonproject2108@gmail.com` or an existing `/admins/{uid}` document) may read, list, create, update, or delete student or admin records.
4. **No Self-Privilege Escalation**: Regular users cannot write to `/admins/{userId}` to promote themselves.
5. **Query Boundary Enforcement**: All `allow list` rules validate `resource.data` fields explicitly instead of delegating filtering to the client.

## 2. The "Dirty Dozen" Payloads (Expected: `PERMISSION_DENIED`)
1. **Unauthenticated Student Create**: `auth == null` attempting `create /students/alif-1`.
2. **Unverified Admin Email Spoof**: `auth` with `email: 'jhonproject2108@gmail.com'` and `email_verified: false` attempting `read /students/alif-1`.
3. **Non-Admin Student Read**: Verified non-admin user (`guru@other.com`, not in `/admins`) attempting `get /students/alif-1`.
4. **Non-Admin Student List**: Verified non-admin user attempting `list /students`.
5. **Self-Role Escalation**: Verified non-admin user attempting `create /admins/{uid}` with `{ email, role: 'admin' }`.
6. **Shadow/Ghost Field Injection**: Admin attempting `create /students/alif-1` with extra field `isAdmin: true`.
7. **ID Poisoning on Path**: Admin attempting `create /students/bad$id` with invalid characters or >128 chars.
8. **Mismatched Document ID**: Admin attempting `create /students/alif-1` with `{ id: 'other-id', ... }`.
9. **Client-Spoofed Timestamp**: Admin attempting `create /students/alif-1` with a past timestamp string instead of `request.time`.
10. **Out-of-Bounds Quiz Score**: Admin attempting `update /students/alif-1` with `quiz.score: 999`.
11. **Invalid Class Enum**: Admin attempting `create /students/alif-1` with `className: 'Kelas IX'`.
12. **Immutable ID Mutation on Update**: Admin attempting `update /students/alif-1` changing `id` field.
