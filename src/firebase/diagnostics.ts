export type SafeFirestoreResource = 'profile' | 'checklist' | 'briefs' | 'account-data' | 'other';

const FIRESTORE_ERROR_CODES = new Set([
  'aborted', 'already-exists', 'cancelled', 'data-loss', 'deadline-exceeded',
  'failed-precondition', 'internal', 'invalid-argument', 'not-found',
  'out-of-range', 'permission-denied', 'resource-exhausted', 'unauthenticated',
  'unavailable', 'unimplemented', 'unknown',
]);

export function getFirebaseErrorCode(error: unknown): string {
  if (typeof error !== 'object' || error === null || !('code' in error)) return 'unknown';
  const rawCode = (error as { code?: unknown }).code;
  if (typeof rawCode !== 'string') return 'unknown';
  const code = rawCode.replace(/^firestore\//, '').replace(/^auth\//, '');
  return FIRESTORE_ERROR_CODES.has(code) ? code : 'unknown';
}

export function classifyFirestoreResource(path: string | null): SafeFirestoreResource {
  if (!path) return 'other';
  const segments = path.split('/').filter(Boolean);
  if (segments[0] !== 'users') return 'other';
  if (segments.length === 2) return 'profile';
  if (segments[2] === 'checklists') return 'checklist';
  if (segments[2] === 'briefs') return 'briefs';
  return 'account-data';
}

export function buildFirestoreDiagnostic(
  error: unknown,
  operationType: string,
  path: string | null
): { errorCode: string; operationType: string; resource: SafeFirestoreResource } {
  return {
    errorCode: getFirebaseErrorCode(error),
    operationType,
    resource: classifyFirestoreResource(path),
  };
}

export function getFirestoreUserMessage(errorCode: string, operationType: string): string {
  if (errorCode === 'permission-denied') {
    return 'You do not have permission to complete that cloud-data action. Check your sign-in and account access, then try again.';
  }
  if (errorCode === 'unauthenticated') {
    return 'Your sign-in session may have expired. Sign in again and retry.';
  }
  if (errorCode === 'unavailable' || errorCode === 'deadline-exceeded') {
    return 'The cloud data service is temporarily unavailable. Check your connection and try again.';
  }
  if (errorCode === 'not-found') {
    return 'The requested cloud record could not be found. Refresh the workspace and try again.';
  }
  const action = operationType === 'get' || operationType === 'list' ? 'load' :
    operationType === 'delete' ? 'delete' : operationType === 'create' ? 'create' : 'save';
  return `Unable to ${action} cloud data. Please try again. If the problem continues, contact support.`;
}
