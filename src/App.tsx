import React, { lazy, Suspense, useEffect, useState } from 'react';
import { LogOut, X } from 'lucide-react';

import { ErrorBoundary } from './components/ErrorBoundary';

import { OfflineIndicator } from './components/OfflineIndicator';

import { TopBar, type AppView } from './components/TopBar';
import { PEPTIDE_COMPOUNDS } from './data/peptides';
import { FirebaseProvider, useFirebase } from './firebase/FirebaseProvider';
import { updateUserProfileFields } from './firebase/userService';
import type { PeptideCompound } from './types/peptide';
import { recordRecentDossierId } from './utils/recentDossiers';

const ClinicianBriefView = lazy(() =>
  import('./components/ClinicianBriefView').then(({ClinicianBriefView}) => ({
    default: ClinicianBriefView,
  }))
);

const CompoundDossier = lazy(() =>
  import('./components/CompoundDossier').then(({CompoundDossier}) => ({
    default: CompoundDossier,
  }))
);

const CompoundExplorer = lazy(() =>
  import('./components/CompoundExplorer').then(({CompoundExplorer}) => ({
    default: CompoundExplorer,
  }))
);

const CycleCalendarWorkspace = lazy(() =>
  import('./components/CycleCalendarWorkspace').then(({CycleCalendarWorkspace}) => ({
    default: CycleCalendarWorkspace,
  }))
);

const InteractionChecker = lazy(() =>
  import('./components/InteractionChecker').then(({InteractionChecker}) => ({
    default: InteractionChecker,
  }))
);

const LabWorkspace = lazy(() =>
  import('./components/LabWorkspace').then(({LabWorkspace}) => ({
    default: LabWorkspace,
  }))
);

const NutritionWorkspace = lazy(() =>
  import('./components/NutritionWorkspace').then(({NutritionWorkspace}) => ({
    default: NutritionWorkspace,
  }))
);

const ReconstitutionCalculator = lazy(() =>
  import('./components/ReconstitutionCalculator').then(({ReconstitutionCalculator}) => ({
    default: ReconstitutionCalculator,
  }))
);

const SynergyMatrixWorkspace = lazy(() =>
  import('./components/SynergyMatrixWorkspace').then(({SynergyMatrixWorkspace}) => ({
    default: SynergyMatrixWorkspace,
  }))
);

function AppShell() {
  const { user, profile, authError, signInWithGoogle, signOutUser, clearAuthError } =
    useFirebase();

  const [activeView, setActiveView] = useState<AppView>('explorer');
  const [dossierCompound, setDossierCompound] = useState<PeptideCompound | null>(null);
  const [selectedLabCompound, setSelectedLabCompound] = useState<PeptideCompound>(
    PEPTIDE_COMPOUNDS[0]
  );
  const [calculatorCompound, setCalculatorCompound] = useState<PeptideCompound>(
    PEPTIDE_COMPOUNDS[0]
  );

  const [checkedCompoundIds, setCheckedCompoundIds] = useState<string[]>(['semaglutide']);
  const [checkedMedicationIds, setCheckedMedicationIds] = useState<string[]>([]);
  const [checkedConditionIds, setCheckedConditionIds] = useState<string[]>([]);
  const [savedCompoundIds, setSavedCompoundIds] = useState<string[]>(['semaglutide']);
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [profileSaveError, setProfileSaveError] = useState<string | null>(null);

  // Sync saved compounds/meds/conditions from cloud profile when signed in
  useEffect(() => {
    if (profile) {
      setSavedCompoundIds(profile.savedCompoundIds || []);
      if (profile.selectedMedications?.length) {
        setCheckedMedicationIds(profile.selectedMedications);
      }
      if (profile.selectedConditions?.length) {
        setCheckedConditionIds(profile.selectedConditions);
      }
    }
  }, [profile]);

  const toggleItem = (
    id: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleSavedCompound = (compoundId: string) => {
    const next = savedCompoundIds.includes(compoundId)
      ? savedCompoundIds.filter((x) => x !== compoundId)
      : [...savedCompoundIds, compoundId];
    setSavedCompoundIds(next);

    if (user && profile) {
      void updateUserProfileFields(user.uid, {
        displayName: profile.displayName,
        researchGoal: profile.researchGoal,
        dietaryPattern: profile.dietaryPattern,
        giSensitivity: profile.giSensitivity,
        proteinTargetGrams: profile.proteinTargetGrams,
        hydrationTargetLiters: profile.hydrationTargetLiters,
        selectedConditions: checkedConditionIds,
        selectedMedications: checkedMedicationIds,
        savedCompoundIds: next,
      }).then(() => {
        setProfileSaveError(null);
      }).catch(() => {
        setSavedCompoundIds(profile.savedCompoundIds || []);
        setProfileSaveError('Unable to sync saved compounds. Your cloud preferences were not updated; try again.');
      });
    }
  };

  const handleNavigate = (view: AppView) => {
    setDossierCompound(null);
    setActiveView(view);
  };

  const handleOpenDossier = (compound: PeptideCompound) => {
    recordRecentDossierId(compound.id);
    setDossierCompound(compound);
  };

  const handleOpenCalculator = (compound?: PeptideCompound) => {
    if (compound) {
      setCalculatorCompound(compound);
    }
    setDossierCompound(null);
    setActiveView('calculator');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#07090E] dark:text-[#F1F5F9] flex flex-col transition-colors">
      <TopBar
        activeView={activeView}
        onNavigate={handleNavigate}
        userDisplayName={user ? profile?.displayName || user.displayName || 'Account' : null}
        onAuthAction={() => {
          if (user) {
            setShowAccountModal(true);
          } else {
            void signInWithGoogle();
          }
        }}
      />

      <aside
        aria-label="Public demonstration environment notice"
        className="no-print border-b border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100"
      >
        <div className="mx-auto flex max-w-[1400px] flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <strong>Public demo environment:</strong> This site is hosted at{' '}
            <a
              href="https://peplabatlas.unaux.com/"
              className="font-semibold underline underline-offset-2"
            >
              peplabatlas.unaux.com
            </a>{' '}
            solely to demonstrate PepLab Atlas features and appearance. Hosting-level security is not guaranteed, and security headers cannot be configured on this free subdomain. Do not enter real personal, medical, or other sensitive information.
          </p>
          <span className="shrink-0 font-semibold uppercase tracking-wide">Demonstration only</span>
        </div>
      </aside>

      {profileSaveError && (
        <div role="alert" className="no-print bg-rose-50 dark:bg-rose-500/10 border-b border-rose-200 dark:border-rose-500/40 px-4 sm:px-6 py-2.5 text-xs text-rose-800 dark:text-rose-200">
          <div className="max-w-[1400px] mx-auto">{profileSaveError}</div>
        </div>
      )}

      {authError && (
        <div className="no-print bg-rose-50 dark:bg-rose-500/10 border-b border-rose-200 dark:border-rose-500/40 px-4 sm:px-6 py-2.5">
          <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4 text-xs text-rose-800 dark:text-rose-200">
            <span>{authError}</span>
            <button
              type="button"
              onClick={clearAuthError}
              className="text-rose-700 hover:text-rose-950 dark:text-rose-300 dark:hover:text-white font-medium"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <main className="min-w-0 overflow-x-clip flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <Suspense
          fallback={
            <div
              className="min-h-[40vh] flex items-center justify-center text-sm text-slate-500"
              role="status"
            >
              Loading workspace…
            </div>
          }
        >
          {dossierCompound ? (
          <CompoundDossier
            compound={dossierCompound}
            inSafetyCheck={checkedCompoundIds.includes(dossierCompound.id)}
            onBack={() => setDossierCompound(null)}
            onOpenIn3D={(c) => {
              setSelectedLabCompound(c);
              setDossierCompound(null);
              setActiveView('lab');
            }}
            onToggleSafetyCheck={(id) => toggleItem(id, setCheckedCompoundIds)}
            onOpenNutrition={() => {
              setDossierCompound(null);
              setActiveView('nutrition');
            }}
            onOpenCalculator={handleOpenCalculator}
          />
        ) : activeView === 'explorer' ? (
          <CompoundExplorer
            selectedCompoundId={selectedLabCompound.id}
            checkedCompoundIds={checkedCompoundIds}
            savedCompoundIds={savedCompoundIds}
            onSelectCompound={(c) => setSelectedLabCompound(c)}
            onInspectDossier={handleOpenDossier}
            onOpenIn3D={(c) => {
              setSelectedLabCompound(c);
              setActiveView('lab');
            }}
            onOpenCalculator={handleOpenCalculator}
            onOpenSynergyMatrix={() => setActiveView('synergy')}
            onOpenCycleCalendar={() => setActiveView('cycles')}
            onToggleInteractionCompound={(id) => toggleItem(id, setCheckedCompoundIds)}
            onToggleSavedCompound={handleToggleSavedCompound}
            onGoToInteractions={() => setActiveView('interactions')}
          />
        ) : activeView === 'lab' ? (
          <LabWorkspace
            selectedCompound={selectedLabCompound}
            onSelectCompound={(c) => setSelectedLabCompound(c)}
            onOpenDossier={handleOpenDossier}
          />
        ) : activeView === 'calculator' ? (
          <ReconstitutionCalculator
            initialCompound={calculatorCompound}
            onInspectDossier={handleOpenDossier}
            onOpenCycleCalendar={() => setActiveView('cycles')}
          />
        ) : activeView === 'synergy' ? (
          <SynergyMatrixWorkspace
            selectedCompoundIds={checkedCompoundIds}
            onSetSelectedCompoundIds={setCheckedCompoundIds}
            onInspectDossier={handleOpenDossier}
            onGoToInteractions={() => setActiveView('interactions')}
            onOpenCycleCalendar={() => setActiveView('cycles')}
            onPrepareBrief={() => setActiveView('brief')}
          />
        ) : activeView === 'cycles' ? (
          <CycleCalendarWorkspace
            activeCompoundIds={checkedCompoundIds}
            onInspectDossier={handleOpenDossier}
            onOpenCalculator={handleOpenCalculator}
          />
        ) : activeView === 'interactions' ? (
          <InteractionChecker
            selectedCompoundIds={checkedCompoundIds}
            selectedMedicationIds={checkedMedicationIds}
            selectedConditionIds={checkedConditionIds}
            onToggleCompound={(id) => toggleItem(id, setCheckedCompoundIds)}
            onToggleMedication={(id) => toggleItem(id, setCheckedMedicationIds)}
            onToggleCondition={(id) => toggleItem(id, setCheckedConditionIds)}
            onResetAll={() => {
              setCheckedCompoundIds([]);
              setCheckedMedicationIds([]);
              setCheckedConditionIds([]);
            }}
            onOpenSynergyMatrix={() => setActiveView('synergy')}
            onPrepareBrief={() => setActiveView('brief')}
          />
        ) : activeView === 'nutrition' ? (
          <NutritionWorkspace
            activeCompoundIds={checkedCompoundIds}
            savedCompoundIds={savedCompoundIds}
            onInspectDossier={handleOpenDossier}
            onPrepareBrief={() => setActiveView('brief')}
          />
        ) : (
          <ClinicianBriefView
            selectedCompoundIds={checkedCompoundIds}
            selectedMedicationIds={checkedMedicationIds}
            selectedConditionIds={checkedConditionIds}
          />
          )}
        </Suspense>
      </main>

      <footer className="no-print border-t border-slate-200 dark:border-[#1E293B] py-6 px-4 sm:px-6">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-600 dark:text-[#64748B]">
          <span>
            Peptidelab Atlas · Educational pharmacology &amp; supportive nutrition reference. Not medical advice or dosing instruction.
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('interactions')}
              className="hover:text-slate-900 dark:hover:text-[#94A3B8] transition-colors"
            >
              Safety Screening
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('brief')}
              className="hover:text-slate-900 dark:hover:text-[#94A3B8] transition-colors"
            >
              Privacy &amp; Export
            </button>
          </div>
        </div>
      </footer>

      {showAccountModal && user && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/75 p-4">
          <div className="w-full max-w-md bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-6 space-y-5 shadow-xl dark:shadow-none">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                Account &amp; Sync Session
              </h2>
              <button
                type="button"
                onClick={() => setShowAccountModal(false)}
                aria-label="Close account modal"
                className="p-1 text-slate-500 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1 text-xs">
              <div className="text-slate-600 dark:text-[#94A3B8]">Signed in via Google</div>
              <div className="text-sm font-medium text-slate-900 dark:text-[#F1F5F9]">
                {profile?.displayName || user.displayName}
              </div>
              <div className="font-mono-tabular text-slate-500 dark:text-[#64748B]">{user.email}</div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowAccountModal(false);
                  handleNavigate('brief');
                }}
                className="flex-1 py-2 px-3 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-slate-100 dark:bg-[#151C2C] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60"
              >
                Manage Privacy &amp; Export
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAccountModal(false);
                  void signOutUser();
                }}
                className="inline-flex items-center justify-center gap-1.5 py-2 px-4 text-xs font-medium rounded-lg bg-rose-50 dark:bg-rose-500/15 border border-rose-300 dark:border-rose-500/40 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-500/25"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      <OfflineIndicator />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <AppShell />
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
