import {
  deleteUser,
  reauthenticateWithPopup,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  documentId,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  startAfter,
  updateDoc,
  writeBatch,
  type CollectionReference,
  type DocumentData,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';
import { OperationType, auth, db, googleProvider, handleFirestoreError } from './config';
import { readAllPages } from './pagination';
import type {
  ChecklistEntryDoc,
  ClinicianBriefDoc,
  DietaryPattern,
  GiSensitivity,
  ResearchGoal,
  RiskSeverity,
  UserProfileDoc,
} from '../types/peptide';

export const CONSENT_VERSION = '2026-12-v1';

const VALID_GOALS: ResearchGoal[] = [
  'metabolic_health',
  'tissue_recovery',
  'longevity_science',
  'clinician_prep',
];

const VALID_DIETS: DietaryPattern[] = [
  'balanced_whole_foods',
  'high_protein',
  'plant_forward',
  'mediterranean',
  'gi_gentle',
];

const VALID_SENSITIVITY: GiSensitivity[] = ['low', 'moderate', 'high'];

function clampString(val: string, maxLen: number, fallback = ''): string {
  const trimmed = (val || '').trim();
  if (!trimmed) return fallback;
  return trimmed.slice(0, maxLen);
}

function sanitizeStringArray(arr: string[], maxItems: number): string[] {
  const clean: string[] = [];
  const seen = new Set<string>();
  for (const item of arr) {
    const s = String(item).trim().slice(0, 64);
    if (s && !seen.has(s)) {
      seen.add(s);
      clean.push(s);
      if (clean.length >= maxItems) break;
    }
  }
  return clean;
}

function clampNumber(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, val));
}

export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export async function ensureUserProfile(
  uid: string,
  fallbackDisplayName: string
): Promise<UserProfileDoc> {
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as UserProfileDoc;
    }
    const payload = {
      uid,
      displayName: clampString(fallbackDisplayName, 80, 'Researcher'),
      researchGoal: 'clinician_prep' as ResearchGoal,
      dietaryPattern: 'balanced_whole_foods' as DietaryPattern,
      giSensitivity: 'low' as GiSensitivity,
      proteinTargetGrams: 110,
      hydrationTargetLiters: 2.5,
      selectedConditions: [] as string[],
      selectedMedications: [] as string[],
      savedCompoundIds: [] as string[],
      consentAccepted: false,
      consentVersion: CONSENT_VERSION,
      consentAcceptedAt: null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
    const createdSnap = await getDoc(ref);
    return (createdSnap.data() as UserProfileDoc) ?? (payload as UserProfileDoc);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function acceptEducationalConsent(uid: string): Promise<void> {
  const path = 'users/' + uid;
  try {
    await updateDoc(doc(db, 'users', uid), {
      consentAccepted: true,
      consentVersion: CONSENT_VERSION,
      consentAcceptedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function updateUserProfileFields(
  uid: string,
  updates: {
    displayName: string;
    researchGoal: ResearchGoal;
    dietaryPattern: DietaryPattern;
    giSensitivity: GiSensitivity;
    proteinTargetGrams: number;
    hydrationTargetLiters: number;
    selectedConditions: string[];
    selectedMedications: string[];
    savedCompoundIds: string[];
  }
): Promise<void> {
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  const safeGoal = VALID_GOALS.includes(updates.researchGoal)
    ? updates.researchGoal
    : 'clinician_prep';
  const safeDiet = VALID_DIETS.includes(updates.dietaryPattern)
    ? updates.dietaryPattern
    : 'balanced_whole_foods';
  const safeSens = VALID_SENSITIVITY.includes(updates.giSensitivity)
    ? updates.giSensitivity
    : 'low';

  try {
    await updateDoc(ref, {
      displayName: clampString(updates.displayName, 80, 'Researcher'),
      researchGoal: safeGoal,
      dietaryPattern: safeDiet,
      giSensitivity: safeSens,
      proteinTargetGrams: Math.round(clampNumber(updates.proteinTargetGrams, 30, 350)),
      hydrationTargetLiters: Number(clampNumber(updates.hydrationTargetLiters, 1.0, 6.0).toFixed(1)),
      selectedConditions: sanitizeStringArray(updates.selectedConditions, 10),
      selectedMedications: sanitizeStringArray(updates.selectedMedications, 10),
      savedCompoundIds: sanitizeStringArray(updates.savedCompoundIds, 12),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function saveDailyChecklist(
  uid: string,
  dateKey: string,
  entry: {
    completedItemIds: string[];
    hydrationLitersLogged: number;
    proteinGramsLogged: number;
    giComfortScore: number;
    notes: string;
  }
): Promise<void> {
  const path = `users/${uid}/checklists/${dateKey}`;
  const ref = doc(db, 'users', uid, 'checklists', dateKey);
  try {
    const existingSnap = await getDoc(ref);
    const sanitized = {
      completedItemIds: sanitizeStringArray(entry.completedItemIds, 24),
      hydrationLitersLogged: Number(clampNumber(entry.hydrationLitersLogged, 0, 8).toFixed(2)),
      proteinGramsLogged: Math.round(clampNumber(entry.proteinGramsLogged, 0, 400)),
      giComfortScore: Math.round(clampNumber(entry.giComfortScore, 1, 5)),
      notes: (entry.notes || '').slice(0, 500),
      updatedAt: serverTimestamp(),
    };
    if (existingSnap.exists()) {
      await updateDoc(ref, sanitized);
    } else {
      await setDoc(ref, {
        uid,
        dateKey,
        ...sanitized,
        createdAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function createClinicianBrief(
  uid: string,
  brief: {
    title: string;
    compoundIds: string[];
    medicationClasses: string[];
    conditions: string[];
    highestRiskLevel: RiskSeverity;
    customQuestions: string;
    nutritionNotes: string;
  }
): Promise<string> {
  const briefId = `brief_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `users/${uid}/briefs/${briefId}`;
  const ref = doc(db, 'users', uid, 'briefs', briefId);
  try {
    await setDoc(ref, {
      uid,
      title: clampString(brief.title, 120, 'Clinician Discussion Brief'),
      compoundIds: sanitizeStringArray(brief.compoundIds, 12),
      medicationClasses: sanitizeStringArray(brief.medicationClasses, 10),
      conditions: sanitizeStringArray(brief.conditions, 10),
      highestRiskLevel: brief.highestRiskLevel,
      customQuestions: (brief.customQuestions || '').slice(0, 1500),
      nutritionNotes: (brief.nutritionNotes || '').slice(0, 800),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return briefId;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function deleteClinicianBrief(uid: string, briefId: string): Promise<void> {
  const path = `users/${uid}/briefs/${briefId}`;
  const ref = doc(db, 'users', uid, 'briefs', briefId);
  try {
    await deleteDoc(ref);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

const ACCOUNT_EXPORT_PAGE_SIZE = 450;

async function readCollectionInPages(
  collectionRef: CollectionReference<DocumentData>
): Promise<QueryDocumentSnapshot<DocumentData>[]> {
  return readAllPages<QueryDocumentSnapshot<DocumentData>>(async (cursor) => {
    const pageQuery = cursor
      ? query(collectionRef, orderBy(documentId()), startAfter(cursor), limit(ACCOUNT_EXPORT_PAGE_SIZE))
      : query(collectionRef, orderBy(documentId()), limit(ACCOUNT_EXPORT_PAGE_SIZE));
    const page = await getDocs(pageQuery);
    return page.docs;
  }, ACCOUNT_EXPORT_PAGE_SIZE);
}

export async function exportUserAccountData(uid: string): Promise<{
  exportedAt: string;
  profile: UserProfileDoc | null;
  checklists: ChecklistEntryDoc[];
  briefs: ClinicianBriefDoc[];
}> {
  try {
    const profileSnap = await getDoc(doc(db, 'users', uid));
    const [checklistDocs, briefDocs] = await Promise.all([
      readCollectionInPages(collection(db, 'users', uid, 'checklists')),
      readCollectionInPages(collection(db, 'users', uid, 'briefs')),
    ]);

    return {
      exportedAt: new Date().toISOString(),
      profile: profileSnap.exists() ? (profileSnap.data() as UserProfileDoc) : null,
      checklists: checklistDocs.map((d) => d.data() as ChecklistEntryDoc),
      briefs: briefDocs.map((d) => ({ id: d.id, ...(d.data() as ClinicianBriefDoc) })),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `users/${uid}`);
  }
}

export async function deleteAllUserAccountData(uid: string): Promise<void> {
  const path = 'users/' + uid;
  try {
    // Keep the parent profile until all child documents are removed because
    // Firestore Rules require it to exist for subcollection deletion.
    for (const childCollection of ['checklists', 'briefs'] as const) {
      const childRef = collection(db, 'users', uid, childCollection);
      while (true) {
        const page = await getDocs(query(childRef, limit(450)));
        if (page.empty) break;

        const batch = writeBatch(db);
        page.docs.forEach((document) => batch.delete(document.ref));
        await batch.commit();

        if (page.size < 450) break;
      }
    }

    await deleteDoc(doc(db, 'users', uid));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

/** Reauthenticate, remove all Firestore data, then delete the Firebase Auth user. */
export async function deleteCurrentUserAccount(user: User): Promise<void> {
  if (!auth.currentUser || auth.currentUser.uid !== user.uid) {
    throw new Error('Your sign-in session is no longer active. Sign in again before deleting your account.');
  }

  if (!user.providerData.some((provider) => provider.providerId === 'google.com')) {
    throw new Error('This account is not linked to Google sign-in. Contact support to complete account deletion.');
  }

  // Firebase requires recent authentication for account deletion. Reauthenticate
  // before deleting Firestore data so a failed/cancelled popup leaves data intact.
  try {
    await reauthenticateWithPopup(user, googleProvider);
  } catch (error) {
    const code = typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : '';
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      throw new Error('Account deletion was cancelled during Google reauthentication. No account data was deleted.');
    }
    throw new Error('Google reauthentication failed. No account data was deleted. Please try again.');
  }

  await deleteAllUserAccountData(user.uid);

  try {
    await deleteUser(user);
  } catch {
    throw new Error('Your Firestore data was deleted, but your Firebase Authentication account could not be deleted. Sign in again and retry account deletion.');
  }
}
