import { describe, expect, test } from 'bun:test';
import {
  buildFirestoreDiagnostic,
  classifyFirestoreResource,
  getFirebaseErrorCode,
  getFirestoreUserMessage,
} from '../src/firebase/diagnostics';

describe('privacy-safe Firebase diagnostics', () => {
  test('removes raw exception text and identifiers from structured diagnostics', () => {
    const error = Object.assign(new Error('failed for user private-uid at users/private-uid/briefs/private-brief'), {
      code: 'firestore/permission-denied',
    });
    const diagnostic = buildFirestoreDiagnostic(
      error,
      'update',
      'users/private-uid/briefs/private-brief'
    );
    const serialized = JSON.stringify(diagnostic);

    expect(diagnostic).toEqual({
      errorCode: 'permission-denied',
      operationType: 'update',
      resource: 'briefs',
    });
    expect(serialized).not.toContain('private-uid');
    expect(serialized).not.toContain('private-brief');
    expect(serialized).not.toContain('failed for user');
  });

  test('classifies only coarse resource types and never returns path segments', () => {
    expect(classifyFirestoreResource('users/user-123/checklists/2026-12-16')).toBe('checklist');
    expect(classifyFirestoreResource('users/user-123/briefs/brief-123')).toBe('briefs');
    expect(classifyFirestoreResource('users/user-123')).toBe('profile');
    expect(classifyFirestoreResource('test/connection')).toBe('other');
    expect(classifyFirestoreResource(null)).toBe('other');
  });

  test('normalizes unknown or untrusted error codes', () => {
    expect(getFirebaseErrorCode(new Error('sensitive detail'))).toBe('unknown');
    expect(getFirebaseErrorCode({ code: 'firestore/permission-denied' })).toBe('permission-denied');
    expect(getFirebaseErrorCode({ code: 'custom/private-user-message' })).toBe('unknown');
  });

  test('returns generic user messages without provider exception text', () => {
    const message = getFirestoreUserMessage('unavailable', 'update');
    expect(message).toContain('temporarily unavailable');
    expect(message).not.toContain('FirebaseError');
    expect(getFirestoreUserMessage('permission-denied', 'delete')).toContain('permission');
  });
});
