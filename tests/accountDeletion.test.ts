import { describe, expect, it } from 'bun:test';
import { runAccountDeletion } from '../src/firebase/accountDeletion';

describe('account deletion orchestration', () => {
  it('deletes Firestore data before deleting the authentication account', async () => {
    const calls: string[] = [];
    await runAccountDeletion({
      deleteFirestoreData: async () => { calls.push('firestore'); },
      deleteAuthenticationAccount: async () => { calls.push('auth'); },
    });
    expect(calls).toEqual(['firestore', 'auth']);
  });

  it('does not delete the authentication account when Firestore cleanup fails', async () => {
    let authDeleteCalled = false;
    await expect(runAccountDeletion({
      deleteFirestoreData: async () => { throw new Error('Firestore unavailable'); },
      deleteAuthenticationAccount: async () => { authDeleteCalled = true; },
    })).rejects.toThrow('Firestore unavailable');
    expect(authDeleteCalled).toBe(false);
  });

  it('reports partial completion without exposing provider error details', async () => {
    await expect(runAccountDeletion({
      deleteFirestoreData: async () => {},
      deleteAuthenticationAccount: async () => { throw new Error('sensitive provider detail'); },
    })).rejects.toThrow('Your cloud data was deleted, but your sign-in account could not be deleted. Sign in again and retry account deletion.');
  });
});
