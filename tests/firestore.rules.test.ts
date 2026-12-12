import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'bun:test';
import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
  Timestamp,
} from 'firebase/firestore';

const PROJECT_ID = 'demo-peptidelab-atlas';
let testEnv: RulesTestEnvironment;

function validProfile(uid: string, overrides: Record<string, unknown> = {}) {
  return {
    uid,
    displayName: 'Test User',
    researchGoal: 'clinician_prep',
    dietaryPattern: 'balanced_whole_foods',
    giSensitivity: 'low',
    proteinTargetGrams: 110,
    hydrationTargetLiters: 2.5,
    selectedConditions: [],
    selectedMedications: [],
    savedCompoundIds: [],
    consentAccepted: false,
    consentVersion: '2026-12-v1',
    consentAcceptedAt: null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    ...overrides,
  };
}

function validChecklist(uid: string, dateKey: string, overrides: Record<string, unknown> = {}) {
  return {
    uid,
    dateKey,
    completedItemIds: ['morning_electrolytes'],
    hydrationLitersLogged: 2,
    proteinGramsLogged: 100,
    giComfortScore: 4,
    notes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    ...overrides,
  };
}

function validBrief(uid: string, overrides: Record<string, unknown> = {}) {
  return {
    uid,
    title: 'Test discussion brief',
    compoundIds: ['semaglutide'],
    medicationClasses: [],
    conditions: [],
    highestRiskLevel: 'none',
    customQuestions: '',
    nutritionNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    ...overrides,
  };
}

async function seedProfile(uid = 'userA', consentAccepted = true) {
  await testEnv.withSecurityRulesDisabled(async (context) => {
    await setDoc(doc(context.firestore(), 'users', uid), {
      uid,
      displayName: 'Test User',
      researchGoal: 'clinician_prep',
      dietaryPattern: 'balanced_whole_foods',
      giSensitivity: 'low',
      proteinTargetGrams: 110,
      hydrationTargetLiters: 2.5,
      selectedConditions: [],
      selectedMedications: [],
      savedCompoundIds: [],
      consentAccepted,
      consentVersion: '2026-12-v1',
      consentAcceptedAt: consentAccepted ? Timestamp.now() : null,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
  });
}

beforeAll(async () => {
  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: { rules: await Bun.file('firestore.rules').text() },
  });
});

beforeEach(async () => {
  await testEnv.clearFirestore();
});

afterAll(async () => {
  await testEnv.cleanup();
});

describe('Firestore security rules — Dirty Dozen', () => {
  it('1. denies unauthenticated profile reads', async () => {
    await seedProfile();
    const db = testEnv.unauthenticatedContext().firestore();
    await assertFails(getDoc(doc(db, 'users', 'userA')));
  });

  it('2. denies cross-user profile reads', async () => {
    await seedProfile();
    const db = testEnv.authenticatedContext('userB', { email_verified: true }).firestore();
    await assertFails(getDoc(doc(db, 'users', 'userA')));
  });

  it('3. denies collection-level user enumeration', async () => {
    await seedProfile();
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    await assertFails(getDocs(collection(db, 'users')));
  });

  it('4. rejects shadow-field injection on profile creation', async () => {
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    await assertFails(setDoc(doc(db, 'users', 'userA'), validProfile('userA', { isAdmin: true })));
  });

  it('5. rejects UID spoofing on profile creation', async () => {
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    await assertFails(setDoc(doc(db, 'users', 'userA'), validProfile('userB')));
  });

  it('6. rejects client-controlled profile timestamps', async () => {
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    await assertFails(setDoc(doc(db, 'users', 'userA'), validProfile('userA', {
      createdAt: Timestamp.fromDate(new Date('2020-01-01T00:00:00Z')),
    })));
  });

  it('7. rejects writes from unverified email accounts', async () => {
    const db = testEnv.authenticatedContext('userA', { email_verified: false }).firestore();
    await assertFails(setDoc(doc(db, 'users', 'userA'), validProfile('userA')));
  });

  it('8. rejects oversized document IDs', async () => {
    await seedProfile();
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    const oversizedId = 'x'.repeat(1500);
    await assertFails(setDoc(doc(db, 'users', 'userA', 'briefs', oversizedId), validBrief('userA')));
  });

  it('9. rejects array overflow and non-string array members', async () => {
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    await assertFails(setDoc(doc(db, 'users', 'userA'), validProfile('userA', {
      selectedConditions: ['valid', 123],
    })));
    await assertFails(setDoc(doc(db, 'users', 'userA'), validProfile('userA', {
      selectedConditions: [
        'pregnancy_lactation', 'mtc_men2', 'pancreatitis_history', 'gastroparesis',
        'active_malignancy', 'uncontrolled_hypertension', 'renal_impairment',
        'pregnancy_lactation', 'mtc_men2', 'pancreatitis_history', 'gastroparesis',
      ],
    })));
  });

  it('10. rejects checklist date-key mismatch and oversized notes', async () => {
    await seedProfile();
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    await assertFails(setDoc(
      doc(db, 'users', 'userA', 'checklists', '2026-11-27'),
      validChecklist('userA', '2026-01-01'),
    ));
    await assertFails(setDoc(
      doc(db, 'users', 'userA', 'checklists', '2026-11-27'),
      validChecklist('userA', '2026-11-27', { notes: 'n'.repeat(501) }),
    ));
  });

  it('11. rejects immutable provenance changes on a saved brief', async () => {
    await seedProfile();
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), 'users', 'userA', 'briefs', 'brief1'), {
        uid: 'userA',
        title: 'Test brief',
        compoundIds: [],
        medicationClasses: [],
        conditions: [],
        highestRiskLevel: 'none',
        customQuestions: '',
        nutritionNotes: '',
        createdAt: Timestamp.fromDate(new Date('2026-01-01T00:00:00Z')),
        updatedAt: Timestamp.now(),
      });
    });
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    await assertFails(updateDoc(doc(db, 'users', 'userA', 'briefs', 'brief1'), {
      createdAt: Timestamp.fromDate(new Date('2025-01-01T00:00:00Z')),
      updatedAt: serverTimestamp(),
    }));
  });

  it('12. rejects orphaned subcollection writes', async () => {
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    await assertFails(setDoc(
      doc(db, 'users', 'userA', 'checklists', '2026-11-27'),
      validChecklist('userA', '2026-11-27'),
    ));
  });

  it('allows a consented owner to create a valid clinician brief', async () => {
    await seedProfile();
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    await assertSucceeds(setDoc(
      doc(db, 'users', 'userA', 'briefs', 'brief1'),
      validBrief('userA'),
    ));
  });

  it('allows the owner to read historical checklist entries while consent is pending', async () => {
    await seedProfile('userA', false);
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await setDoc(
        doc(context.firestore(), 'users', 'userA', 'checklists', '2026-12-12'),
        validChecklist('userA', '2026-12-12'),
      );
    });
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    const snapshot = await getDocs(collection(db, 'users', 'userA', 'checklists'));
    expect(snapshot.size).toBe(1);
  });

  it('blocks child data access until current consent is accepted', async () => {
    await seedProfile('userA', false);
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    await assertFails(setDoc(
      doc(db, 'users', 'userA', 'checklists', '2026-12-12'),
      validChecklist('userA', '2026-12-12'),
    ));
    await assertSucceeds(updateDoc(doc(db, 'users', 'userA'), {
      consentAccepted: true,
      consentVersion: '2026-12-v1',
      consentAcceptedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }));
    await assertSucceeds(setDoc(
      doc(db, 'users', 'userA', 'checklists', '2026-12-12'),
      validChecklist('userA', '2026-12-12'),
    ));
  });

  it('rejects self-asserted consent during profile creation', async () => {
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    await assertFails(setDoc(doc(db, 'users', 'userA'), validProfile('userA', {
      consentAccepted: true,
      consentAcceptedAt: serverTimestamp(),
    })));
  });

  it('accepts valid catalogue IDs in profile arrays', async () => {
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    await assertSucceeds(setDoc(doc(db, 'users', 'userA'), validProfile('userA', {
      selectedConditions: ['mtc_men2', 'renal_impairment'],
      selectedMedications: ['insulin_sulfonylurea'],
      savedCompoundIds: ['semaglutide', 'bpc157'],
    })));
  });

  it('allows an explicitly unaccepted consent record at profile creation', async () => {
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    await assertSucceeds(setDoc(doc(db, 'users', 'userA'), validProfile('userA')));
  });

  it('allows a verified user to accept the current consent version', async () => {
    await seedProfile();
    const db = testEnv.authenticatedContext('userA', { email_verified: true }).firestore();
    await assertSucceeds(updateDoc(doc(db, 'users', 'userA'), {
      consentAccepted: true,
      consentVersion: '2026-12-v1',
      consentAcceptedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }));
  });
});
