/**
 * Security Rules Adversarial Test Specification (Dirty Dozen)
 * Run against Firebase Local Emulator Suite when @firebase/rules-unit-testing is active.
 */

export const dirtyDozenPayloads = [
  {
    id: 1,
    name: 'Unauthenticated Profile Read',
    operation: 'GET /users/userA',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Cross-User Profile Hijack',
    operation: 'GET /users/userB',
    auth: { uid: 'userA', token: { email_verified: true } },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'User Enumeration Scrape',
    operation: 'LIST /users',
    auth: { uid: 'userA', token: { email_verified: true } },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Shadow Field Injection on Profile',
    operation: 'CREATE /users/userA',
    auth: { uid: 'userA', token: { email_verified: true } },
    payload: { uid: 'userA', isAdmin: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'UID Spoofing on Create',
    operation: 'CREATE /users/userA',
    auth: { uid: 'userA', token: { email_verified: true } },
    payload: { uid: 'userB' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Client-Spoofed Timestamp',
    operation: 'CREATE /users/userA',
    auth: { uid: 'userA', token: { email_verified: true } },
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Unverified Email Write',
    operation: 'CREATE /users/userA',
    auth: { uid: 'userA', token: { email_verified: false } },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'ID Poisoning (Oversized Document ID)',
    operation: `CREATE /users/userA/briefs/${'x'.repeat(200)}`,
    auth: { uid: 'userA', token: { email_verified: true } },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Array Overflow and Type Poisoning',
    operation: 'CREATE /users/userA',
    auth: { uid: 'userA', token: { email_verified: true } },
    payload: { selectedConditions: [123] },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Checklist Date Key Mismatch',
    operation: 'CREATE /users/userA/checklists/2026-11-27',
    auth: { uid: 'userA', token: { email_verified: true } },
    payload: { dateKey: '2026-01-01' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Immutable Field Mutation',
    operation: 'UPDATE /users/userA/briefs/brief1',
    auth: { uid: 'userA', token: { email_verified: true } },
    payload: { createdAt: '2025-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Orphaned Subcollection Write',
    operation: 'CREATE /users/userA/checklists/2026-11-27 (missing parent)',
    auth: { uid: 'userA', token: { email_verified: true } },
    expected: 'PERMISSION_DENIED',
  },
];
