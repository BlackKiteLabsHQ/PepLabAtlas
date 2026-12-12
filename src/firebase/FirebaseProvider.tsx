import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  type User,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { collection, doc, onSnapshot, orderBy, query } from 'firebase/firestore';
import {
  OperationType,
  auth,
  db,
  firebaseConfigured,
  googleProvider,
  handleFirestoreError,
  testConnection,
} from './config';
import { ensureUserProfile, getTodayDateKey } from './userService';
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
  const [todayChecklist, setTodayChecklist] = useState<ChecklistEntryDoc | null>(null);
  const [briefs, setBriefs] = useState<ClinicianBriefDoc[]>([]);
  const [authError, setAuthError] = useState<string | null>(null);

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
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        try {
          await ensureUserProfile(
            nextUser.uid,
            nextUser.displayName || nextUser.email?.split('@')[0] || 'Researcher'
          );
        } catch (err) {
          setAuthError(err instanceof Error ? err.message : 'Unable to initialize profile.');
        }
      } else {
        setProfile(null);
        setTodayChecklist(null);
        setBriefs([]);
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!firebaseConfigured || !authReady || !user) return;
    const uid = user.uid;
    const dateKey = getTodayDateKey();

    const profilePath = `users/${uid}`;
    const unsubProfile = onSnapshot(
      doc(db, 'users', uid),
      (snap) => {
        setProfile(snap.exists() ? (snap.data() as UserProfileDoc) : null);
      },
      (err) => handleFirestoreError(err, OperationType.GET, profilePath)
    );

    const checklistPath = `users/${uid}/checklists/${dateKey}`;
    const unsubChecklist = onSnapshot(
      doc(db, 'users', uid, 'checklists', dateKey),
      (snap) => {
        setTodayChecklist(snap.exists() ? (snap.data() as ChecklistEntryDoc) : null);
      },
      (err) => handleFirestoreError(err, OperationType.GET, checklistPath)
    );

    const briefsPath = `users/${uid}/briefs`;
    const briefsQuery = query(
      collection(db, 'users', uid, 'briefs'),
      orderBy('createdAt', 'desc')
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
      (err) => handleFirestoreError(err, OperationType.LIST, briefsPath)
    );

    return () => {
      unsubProfile();
      unsubChecklist();
      unsubBriefs();
    };
  }, [authReady, user]);

  const signInWithGoogle = async () => {
    setAuthError(null);
    if (!firebaseConfigured) {
      setAuthError('Firebase is not configured. Copy .env.example to .env.local and add your Firebase project settings.');
      return;
    }
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in cancelled or failed.');
    }
  };

  const signOutUser = async () => {
    setAuthError(null);
    if (!firebaseConfigured) return;
    try {
      await firebaseSignOut(auth);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-out failed.');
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
      {children}
    </FirebaseContext.Provider>
  );
};

export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase must be used inside FirebaseProvider');
  }
  return ctx;
}
