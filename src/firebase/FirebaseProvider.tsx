import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  type User,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { collection, doc, limit, onSnapshot, orderBy, query } from 'firebase/firestore';
import {
  OperationType,
  auth,
  db,
  firebaseConfigured,
  googleProvider,
  handleFirestoreError,
  testConnection,
} from './config';
import { acceptEducationalConsent, CONSENT_VERSION, ensureUserProfile, getTodayDateKey } from './userService';
import type {
  ChecklistEntryDoc,
  ClinicianBriefDoc,
  UserProfileDoc,
} from '../types/peptide';

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  firestoreConnected: boolean;
  profile: UserProfileDoc | null;
  todayChecklist: ChecklistEntryDoc | null;
  briefs: ClinicianBriefDoc[];
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  clearAuthError: () => void;
}

const FirebaseContext = createContext<FirebaseContextValue | undefined>(undefined);

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [firestoreConnected, setFirestoreConnected] = useState(true);
  const [profile, setProfile] = useState<UserProfileDoc | null>(null);
  const [profileLoaded, setProfileLoaded] = useState(false);
  const [todayChecklist, setTodayChecklist] = useState<ChecklistEntryDoc | null>(null);
  const [briefs, setBriefs] = useState<ClinicianBriefDoc[]>([]);
  const [authError, setAuthError] = useState<string | null>(null);
  const [consentSaving, setConsentSaving] = useState(false);

  useEffect(() => {
    if (!firebaseConfigured) {
      setAuthReady(true);
      setFirestoreConnected(false);
      return;
    }
    void testConnection().then((ok) => setFirestoreConnected(ok));
  }, []);

  useEffect(() => {
    if (!firebaseConfigured) {
      setAuthReady(true);
      return;
    }
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      setProfile(null);
      setProfileLoaded(false);
      setTodayChecklist(null);
      setBriefs([]);
      setAuthError(null);
    });
    return () => unsub();
  }, []);

  // Read the existing profile first, but do not create a new cloud profile
  // until the user explicitly acknowledges the data-storage notice.
  useEffect(() => {
    if (!firebaseConfigured || !authReady || !user) return;
    const profilePath = `users/${user.uid}`;
    const unsubProfile = onSnapshot(
      doc(db, 'users', user.uid),
      (snap) => {
        setProfile(snap.exists() ? (snap.data() as UserProfileDoc) : null);
        setProfileLoaded(true);
      },
      (err) => {
        setProfileLoaded(true);
        try {
          handleFirestoreError(err, OperationType.GET, profilePath);
        } catch (error) {
          setAuthError(error instanceof Error ? error.message : 'Unable to load account profile.');
        }
      }
    );
    return () => unsubProfile();
  }, [authReady, user]);

  // Do not subscribe to health-related logs or saved briefs until the current
  // acknowledgement is present on the profile.
  useEffect(() => {
    if (
      !firebaseConfigured ||
      !authReady ||
      !user ||
      !profile?.consentAccepted ||
      profile.consentVersion !== CONSENT_VERSION
    ) {
      setTodayChecklist(null);
      setBriefs([]);
      return;
    }

    const uid = user.uid;
    const dateKey = getTodayDateKey();
    const checklistPath = `users/${uid}/checklists/${dateKey}`;
    const unsubChecklist = onSnapshot(
      doc(db, 'users', uid, 'checklists', dateKey),
      (snap) => {
        setTodayChecklist(snap.exists() ? (snap.data() as ChecklistEntryDoc) : null);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.GET, checklistPath);
        } catch (error) {
          setAuthError(error instanceof Error ? error.message : 'Unable to load today’s checklist.');
        }
      }
    );

    const briefsPath = `users/${uid}/briefs`;
    // Bound the live workspace subscription; full export remains paginated and complete.
    const briefsQuery = query(
      collection(db, 'users', uid, 'briefs'),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const unsubBriefs = onSnapshot(
      briefsQuery,
      (snap) => {
        setBriefs(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as ClinicianBriefDoc),
          }))
        );
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, briefsPath);
        } catch (error) {
          setAuthError(error instanceof Error ? error.message : 'Unable to load saved briefs.');
        }
      }
    );

    return () => {
      unsubChecklist();
      unsubBriefs();
    };
  }, [authReady, user, profile?.consentAccepted, profile?.consentVersion]);

  const acceptConsent = async () => {
    if (!user) return;
    setConsentSaving(true);
    setAuthError(null);
    try {
      await ensureUserProfile(
        user.uid,
        user.displayName || user.email?.split('@')[0] || 'Researcher'
      );
      await acceptEducationalConsent(user.uid);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to save your consent. Please try again.');
    } finally {
      setConsentSaving(false);
    }
  };

  const signInWithGoogle = async () => {
    setAuthError(null);
    if (!firebaseConfigured) {
      setAuthError('Firebase is not configured. Copy .env.example to .env.local and add your Firebase project settings.');
      return;
    }
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthError('Google sign-in could not be completed. Check your popup settings and try again.');
    }
  };

  const signOutUser = async () => {
    setAuthError(null);
    if (!firebaseConfigured) return;
    try {
      await firebaseSignOut(auth);
    } catch {
      setAuthError('Unable to sign out cleanly. Refresh the page and try again.');
    }
  };

  if (!firebaseConfigured) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900 dark:bg-[#07090E] dark:text-[#F1F5F9]">
        <main className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-[#1E293B] dark:bg-[#101621]">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400">
            PeptideLab Atlas · Deployment setup
          </p>
          <h1 className="mb-4 text-2xl font-semibold">Firebase configuration required</h1>
          <p className="mb-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
            This deployment has no Firebase project configured. Add your own Firebase web app settings to enable Google sign-in and cloud-synced data.
          </p>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-700 dark:text-slate-200">
            <li>Create a Firebase project and register a Web app.</li>
            <li>Enable Google as a sign-in provider in Firebase Authentication.</li>
            <li>Create a Firestore database and deploy the repository's <code>firestore.rules</code>.</li>
            <li>Copy <code>.env.example</code> to <code>.env.local</code> and enter your Firebase web app settings.</li>
            <li>Restart the development server or rebuild the app.</li>
          </ol>
          <p className="mt-5 text-xs leading-5 text-slate-500 dark:text-slate-400">
            Firebase configuration is public client-side configuration. Protect your data with Authentication, Firestore Security Rules, and authorized-domain restrictions; never place service-account credentials in this app.
          </p>
        </main>
      </div>
    );
  }

  return (
    <FirebaseContext.Provider
      value={{
        user,
        authReady,
        firestoreConnected,
        profile,
        todayChecklist,
        briefs,
        authError,
        signInWithGoogle,
        signOutUser,
        clearAuthError: () => setAuthError(null),
      }}
    >
      {user && (!profile || !profile.consentAccepted || profile.consentVersion !== CONSENT_VERSION) ? (
        <ConsentGate
          loading={!profileLoaded}
          saving={consentSaving}
          error={authError}
          onAccept={() => void acceptConsent()}
          onSignOut={() => void signOutUser()}
        />
      ) : children}
    </FirebaseContext.Provider>
  );
};

const ConsentGate: React.FC<{
  loading: boolean;
  saving: boolean;
  error: string | null;
  onAccept: () => void;
  onSignOut: () => void;
}> = ({ loading, saving, error, onAccept, onSignOut }) => {
  const [acknowledged, setAcknowledged] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900 dark:bg-[#07090E] dark:text-[#F1F5F9]">
      <main className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-[#1E293B] dark:bg-[#101621]">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400">PeptideLab Atlas · User acknowledgement</p>
        <h1 className="mb-4 text-2xl font-semibold">{loading ? 'Loading account profile' : 'Educational-use acknowledgement'}</h1>
        {loading ? (
          <>
            <p className="text-sm text-slate-600 dark:text-slate-300">Your account profile is being prepared. The application will not load or save account data until the acknowledgement status is checked.</p>
            {error && <p role="alert" className="mt-4 text-sm text-rose-700 dark:text-rose-300">{error}</p>}
            <button type="button" onClick={onSignOut} className="mt-6 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 dark:border-slate-600 dark:text-slate-200">Sign out and try again</button>
          </>
        ) : (
          <>
            <div className="space-y-3 text-sm leading-6 text-slate-700 dark:text-slate-200">
              <p>PeptideLab Atlas is an educational and research reference. It is not a medical device, diagnostic service, prescriber, pharmacist, or substitute for professional medical advice.</p>
              <p>Compound information, interaction screening, nutrition content, and calculators may be incomplete or incorrect. They do not establish safety, efficacy, sterility, product identity, or an appropriate treatment or dose.</p>
              <p>Do not start, stop, prepare, reconstitute, inject, or change any medication or investigational compound based on this application. Verify decisions with a licensed healthcare professional and the applicable product information and institutional procedures. Seek emergency care for urgent symptoms.</p>
              <p>If you acknowledge and continue, this deployment can read and store your profile preferences, health-related selections, daily logs, and saved discussion briefs in its configured Firebase project. Declining signs you out but does not automatically delete data already stored; you can export or request deletion from the account area after continuing.</p>
            </div>
            <label className="mt-6 flex items-start gap-3 rounded-lg border border-slate-200 p-4 text-sm dark:border-[#334155]">
              <input type="checkbox" checked={acknowledged} onChange={(event) => setAcknowledged(event.target.checked)} className="mt-1 h-4 w-4 accent-cyan-600" />
              <span>I have read and understood this educational-use and data-storage acknowledgement. I understand this is not medical advice and I am choosing to continue.</span>
            </label>
            {error && <p role="alert" className="mt-4 text-sm text-rose-700 dark:text-rose-300">{error}</p>}
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" disabled={!acknowledged || saving} onClick={onAccept} className="rounded-lg bg-cyan-700 px-5 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 dark:bg-cyan-500 dark:text-slate-950">{saving ? 'Saving acknowledgement…' : 'Acknowledge and continue'}</button>
              <button type="button" disabled={saving} onClick={onSignOut} className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 disabled:opacity-50 dark:border-slate-600 dark:text-slate-200">Decline and sign out</button>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase must be used inside FirebaseProvider');
  }
  return ctx;
}
