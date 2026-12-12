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
    void testConnection().then((ok) => setFirestoreConnected(ok));
  }, []);

  useEffect(() => {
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
    if (!authReady || !user) return;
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
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in cancelled or failed.');
    }
  };

  const signOutUser = async () => {
    setAuthError(null);
    try {
      await firebaseSignOut(auth);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-out failed.');
    }
  };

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
