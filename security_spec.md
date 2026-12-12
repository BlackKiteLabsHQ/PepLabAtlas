# Security Specification — Peptidelab Atlas

## 1. Data Invariants
1. **Strict UID Ownership & Zero Enumeration**: Every user profile (`/users/{userId}`), checklist (`/users/{userId}/checklists/{dateId}`), and clinician brief (`/users/{userId}/briefs/{briefId}`) is strictly owned by `request.auth.uid == userId`. Collection-level listing of `/users` is permanently disabled (`allow list: if false`).
2. **Master Gate Integrity**: Subcollections (`checklists`, `briefs`) verify parent `/users/{userId}` document existence on `get`, `create`, `update`, and `delete` (`exists(/databases/$(database)/documents/users/$(userId))`). List queries evaluate `resource.data.uid == request.auth.uid` without `get()`/`exists()` reads.
3. **Immutable Provenance & Temporal Integrity**: `uid`, `createdAt`, and `dateKey` cannot be altered after creation. All `createdAt`, `updatedAt`, and `consentAcceptedAt` timestamps must match `request.time`.
4. **Strict Key & Volumetric Boundaries**: Every create and update enforces exact `keys().hasAll(...)` + `keys().hasOnly(...)` and `affectedKeys().hasOnly(...)` allowlists, type validation, array length caps, and string `.size()` limits matching `firebase-blueprint.json`.
5. **Verified Identity**: All writes require `request.auth != null && request.auth.token.email_verified == true`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Yield `PERMISSION_DENIED`)
1. **Unauthenticated Profile Read**: `GET /users/userA` with `auth == null`.
2. **Cross-User Profile Hijack**: `GET /users/userB` authenticated as `userA`.
3. **User Enumeration Scrape**: `LIST /users` authenticated as `userA`.
4. **Shadow Field Injection on Profile**: `CREATE /users/userA` containing valid fields plus `"isAdmin": true`.
5. **UID Spoofing on Create**: `CREATE /users/userA` with payload `uid: "userB"`.
6. **Client-Spoofed Timestamp**: `CREATE /users/userA` with `createdAt` set to a past client timestamp instead of `request.time`.
7. **Unverified Email Write**: `CREATE /users/userA` with `email_verified: false`.
8. **ID Poisoning (1.5KB Document ID)**: `CREATE /users/userA/briefs/<1500-char-id>` or invalid characters in ID.
9. **Array Overflow / Type Poisoning**: `CREATE /users/userA` with `selectedConditions` of length 25 or first element as number `123`.
10. **Checklist Date Key Mismatch / Oversized Notes**: `CREATE /users/userA/checklists/2026-11-27` with `dateKey: "2026-01-01"` or `notes` of 2,000 characters.
11. **Immutable Field Mutation**: `UPDATE /users/userA/briefs/brief1` modifying `createdAt` or `uid`.
12. **Orphaned Subcollection Write**: `CREATE /users/userA/checklists/2026-11-27` when `/users/userA` parent document does not exist.
