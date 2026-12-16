import { initializeApp } from 'firebase/app';
import { GoogleAuthProvider, getAuth } from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
import { buildFirestoreDiagnostic, getFirebaseErrorCode, getFirestoreUserMessage } from './diagnostics';
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
};

export const firebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
);

const app = initializeApp(firebaseConfig);
const databaseId = import.meta.env.VITE_FIREBASE_DATABASE_ID || '(default)';
export const db = getFirestore(app, databaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const diagnostic = buildFirestoreDiagnostic(error, operationType, path);
  // Log only an allow-listed Firebase error code and coarse resource category.
  // Never log raw error text, document paths, UIDs, emails, or auth-provider data.
  console.error('Firestore operation failed.', diagnostic);
  throw new Error(getFirestoreUserMessage(diagnostic.errorCode, operationType));
}

export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    // Permission denied is expected for this deliberately unlisted test path;
    // it proves the Firestore endpoint is reachable.
    const code = getFirebaseErrorCode(error);
    if (code === 'permission-denied' || code === 'unauthenticated') return true;
    console.warn('Firestore connectivity check failed.', { errorCode: code });
    return false;
  }
}
