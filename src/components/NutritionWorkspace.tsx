import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Calculator,
  Check,
  Clock,
  Cloud,
  Droplets,
  FileText,
  Save,
  ShieldAlert,
  Sparkles,
  Trash2,
  Utensils,
} from 'lucide-react';
import {
  DIETARY_PATTERN_GUIDES,
  GI_SENSITIVITY_GUIDES,
  RESEARCH_GOAL_GUIDES,
  estimateSupportiveTargets,
  getMicronutrientGuide,
} from '../data/nutritionGuidanceData';
import { HEALTH_CONDITIONS, MEDICATION_CLASSES, PEPTIDE_COMPOUNDS } from '../data/peptides';
import { useFirebase } from '../firebase/FirebaseProvider';
import {
  getTodayDateKey,
  saveDailyChecklist,
  updateUserProfileFields,
} from '../firebase/userService';
import type {
  DietaryPattern,
  GiSensitivity,
  PeptideCompound,
  ResearchGoal,
} from '../types/peptide';

interface ChecklistTemplateItem {
  id: string;
  label: string;
  rationale: string;
}

const DAILY_CHECKLIST_ITEMS: ChecklistTemplateItem[] = [
  {
    id: 'morning_electrolytes',
    label: 'Morning Hydration & Electrolytes (400–500 mL)',
    rationale: 'Prevents volume depletion and headaches when appetite or thirst cues are blunted.',
  },
  {
    id: 'distributed_protein',
    label: 'Distributed Protein Anchors (25–35 g per meal)',
    rationale: 'Supports lean skeletal muscle retention and connective tissue synthesis.',
  },
  {
    id: 'soluble_fiber_pace',
    label: 'Gradual Soluble Fiber & Fluid Pairing',
    rationale: 'Promotes steady GI transit without sudden bloating.',
  },
  {
    id: 'low_grease_prep',
    label: 'Lower-Fat Cooking During Heightened GI Sensitivity',
    rationale: 'Dietary fat delays gastric emptying further; lighter prep improves comfort.',
  },
  {
    id: 'evening_gi_rest',
    label: 'Finish Evening Meal 3 Hours Before Sleep',
    rationale: 'Minimizes nocturnal reflux and supports restorative sleep hygiene.',
  },
  {
    id: 'resistance_movement',
    label: 'Resistance / Mechanical Loading Activity',
    rationale: 'Pairs mechanical stimulus with dietary protein to preserve lean mass.',
  },
];

const GUEST_STORAGE_KEY = 'peptidelab_guest_nutrition_v1';

interface GuestNutritionSnapshot {
  researchGoal: ResearchGoal;
  dietaryPattern: DietaryPattern;
  giSensitivity: GiSensitivity;
  proteinTarget: number;
  hydrationTarget: number;
  completedIds: string[];
  hydrationLogged: number;
  proteinLogged: number;
  giComfort: number;
  notes: string;
  dateKey: string;
}

function loadGuestSnapshot(todayKey: string): Partial<GuestNutritionSnapshot> {
  try {
    const raw = localStorage.getItem(GUEST_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Partial<GuestNutritionSnapshot>;
    if (parsed.dateKey !== todayKey) {
      return {
        researchGoal: parsed.researchGoal,
        dietaryPattern: parsed.dietaryPattern,
        giSensitivity: parsed.giSensitivity,
        proteinTarget: parsed.proteinTarget,
        hydrationTarget: parsed.hydrationTarget,
      };
    }
    return parsed;
  } catch {
    return {};
  }
}

interface NutritionWorkspaceProps {
  activeCompoundIds?: string[];
  savedCompoundIds?: string[];
  onInspectDossier?: (compound: PeptideCompound) => void;
  onPrepareBrief?: () => void;
}

type NutritionSubTab = 'guidance' | 'tracker';

export const NutritionWorkspace: React.FC<NutritionWorkspaceProps> = ({
  activeCompoundIds = [],
  savedCompoundIds = [],
  onInspectDossier,
  onPrepareBrief,
}) => {
  const { user, profile, todayChecklist, signInWithGoogle } = useFirebase();
  const dateKey = getTodayDateKey();
  const guestDefaults = useMemo(() => loadGuestSnapshot(dateKey), [dateKey]);

  const [subTab, setSubTab] = useState<NutritionSubTab>('guidance');

  // Profile form state (persisted locally for guests, synced to Firestore when signed in)
  const [displayName, setDisplayName] = useState('Researcher');
  const [researchGoal, setResearchGoal] = useState<ResearchGoal>(
    guestDefaults.researchGoal ?? 'clinician_prep'
  );
  const [dietaryPattern, setDietaryPattern] = useState<DietaryPattern>(
    guestDefaults.dietaryPattern ?? 'balanced_whole_foods'
  );
  const [giSensitivity, setGiSensitivity] = useState<GiSensitivity>(
    guestDefaults.giSensitivity ?? 'low'
  );
  const [proteinTarget, setProteinTarget] = useState(guestDefaults.proteinTarget ?? 110);
  const [hydrationTarget, setHydrationTarget] = useState(guestDefaults.hydrationTarget ?? 2.5);

  // Checklist state
  const [completedIds, setCompletedIds] = useState<string[]>(guestDefaults.completedIds ?? []);
  const [hydrationLogged, setHydrationLogged] = useState(guestDefaults.hydrationLogged ?? 1.5);
  const [proteinLogged, setProteinLogged] = useState(guestDefaults.proteinLogged ?? 75);
  const [giComfort, setGiComfort] = useState(guestDefaults.giComfort ?? 4);
  const [notes, setNotes] = useState(guestDefaults.notes ?? '');

  // Reference estimator state
  const [showEstimator, setShowEstimator] = useState(false);
  const [weightInput, setWeightInput] = useState(72);
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>('kg');

  // Compound selector for compound-specific guidance
  const prioritizedCompoundIds = useMemo(() => {
    const merged = Array.from(
      new Set([
        ...(profile?.savedCompoundIds ?? []),
        ...savedCompoundIds,
        ...activeCompoundIds,
      ])
    );
    return merged.length > 0 ? merged : ['semaglutide'];
  }, [profile?.savedCompoundIds, savedCompoundIds, activeCompoundIds]);

  const [selectedGuideCompoundId, setSelectedGuideCompoundId] = useState<string>(
    () => prioritizedCompoundIds[0] ?? 'semaglutide'
  );

  const [savingProfile, setSavingProfile] = useState(false);
  const [savingChecklist, setSavingChecklist] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName);
      setResearchGoal(profile.researchGoal);
      setDietaryPattern(profile.dietaryPattern);
      setGiSensitivity(profile.giSensitivity);
      setProteinTarget(profile.proteinTargetGrams);
      setHydrationTarget(profile.hydrationTargetLiters);
    }
  }, [profile]);

  useEffect(() => {
    if (todayChecklist) {
      setCompletedIds(todayChecklist.completedItemIds || []);
      setHydrationLogged(todayChecklist.hydrationLitersLogged ?? 1.5);
      setProteinLogged(todayChecklist.proteinGramsLogged ?? 75);
      setGiComfort(todayChecklist.giComfortScore ?? 4);
      setNotes(todayChecklist.notes ?? '');
    }
  }, [todayChecklist]);

  useEffect(() => {
    if (
      !PEPTIDE_COMPOUNDS.some((c) => c.id === selectedGuideCompoundId) &&
      prioritizedCompoundIds[0]
    ) {
      setSelectedGuideCompoundId(prioritizedCompoundIds[0]);
    }
  }, [prioritizedCompoundIds, selectedGuideCompoundId]);

  const persistGuestDraft = (overrides?: Partial<GuestNutritionSnapshot>) => {
    if (user) return;
    try {
      const payload: GuestNutritionSnapshot = {
        researchGoal,
        dietaryPattern,
        giSensitivity,
        proteinTarget,
        hydrationTarget,
        completedIds,
        hydrationLogged,
        proteinLogged,
        giComfort,
        notes,
        dateKey,
        ...overrides,
      };
      localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  };

  const toggleItem = (id: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      persistGuestDraft({ completedIds: next });
      return next;
    });
  };

  const handleClearGuestData = () => {
    if (user) return;
    try {
      localStorage.removeItem(GUEST_STORAGE_KEY);
    } catch {
      setStatusMessage('Unable to clear guest tracker data from this browser. Check the browser storage settings.');
      return;
    }
    setResearchGoal('clinician_prep');
    setDietaryPattern('balanced_whole_foods');
    setGiSensitivity('low');
    setProteinTarget(110);
    setHydrationTarget(2.5);
    setCompletedIds([]);
    setHydrationLogged(1.5);
    setProteinLogged(75);
    setGiComfort(4);
    setNotes('');
    setStatusMessage('Guest tracker data was cleared from this browser profile.');
  };

  const handleSaveProfile = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!user) {
      persistGuestDraft();
      setStatusMessage('Nutrition guidance preferences updated locally.');
      return;
    }
    setSavingProfile(true);
    setStatusMessage(null);
    try {
      await updateUserProfileFields(user.uid, {
        displayName,
        researchGoal,
        dietaryPattern,
        giSensitivity,
        proteinTargetGrams: proteinTarget,
        hydrationTargetLiters: hydrationTarget,
        selectedConditions: profile?.selectedConditions ?? [],
        selectedMedications: profile?.selectedMedications ?? [],
        savedCompoundIds: profile?.savedCompoundIds ?? prioritizedCompoundIds,
      });
      setStatusMessage('Profile preferences saved to cloud.');
    } catch {
      setStatusMessage('Unable to save profile preferences. Check your connection and try again.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSaveChecklist = async () => {
    if (!user) {
      persistGuestDraft();
      setStatusMessage(`Checklist for ${dateKey} saved locally on this device.`);
      return;
    }
    setSavingChecklist(true);
    setStatusMessage(null);
    try {
      await saveDailyChecklist(user.uid, dateKey, {
        completedItemIds: completedIds,
        hydrationLitersLogged: hydrationLogged,
        proteinGramsLogged: proteinLogged,
        giComfortScore: giComfort,
        notes,
      });
      setStatusMessage(`Checklist for ${dateKey} synced to cloud.`);
    } catch {
      setStatusMessage('Unable to sync the checklist. Your current entries remain visible; try saving again.');
    } finally {
      setSavingChecklist(false);
    }
  };

  const weightInKg = weightUnit === 'kg' ? weightInput : weightInput * 0.453592;
  const estimatedTargets = useMemo(
    () => estimateSupportiveTargets(weightInKg, researchGoal),
    [weightInKg, researchGoal]
  );

  const handleApplyEstimatedTargets = () => {
    setProteinTarget(estimatedTargets.proteinGrams);
    setHydrationTarget(estimatedTargets.hydrationLiters);
    persistGuestDraft({
      proteinTarget: estimatedTargets.proteinGrams,
      hydrationTarget: estimatedTargets.hydrationLiters,
    });
    setStatusMessage(
      `Applied reference estimates (${estimatedTargets.proteinGrams} g protein, ${estimatedTargets.hydrationLiters.toFixed(1)} L fluids). Save profile to sync.`
    );
  };

  const activePatternGuide = DIETARY_PATTERN_GUIDES[dietaryPattern];
  const activeGiGuide = GI_SENSITIVITY_GUIDES[giSensitivity];
  const activeGoalGuide = RESEARCH_GOAL_GUIDES[researchGoal];

  const mealsPerDay = giSensitivity === 'high' ? 4 : 3;
  const proteinPerMealLow = Math.max(15, Math.round(proteinTarget / (mealsPerDay + 0.5)));
  const proteinPerMealHigh = Math.max(20, Math.round(proteinTarget / Math.max(2.5, mealsPerDay - 0.3)));

  const guideCompound = useMemo(
    () =>
      PEPTIDE_COMPOUNDS.find((c) => c.id === selectedGuideCompoundId) ?? PEPTIDE_COMPOUNDS[0],
    [selectedGuideCompoundId]
  );

  const activeSavedCompounds = useMemo(
    () => PEPTIDE_COMPOUNDS.filter((c) => prioritizedCompoundIds.includes(c.id)),
    [prioritizedCompoundIds]
  );

  return (
    <div className="min-w-0 max-w-full space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-[#1E293B] pb-6">
        <div className="space-y-2">
          <p className="text-xs font-mono-tabular text-cyan-700 dark:text-cyan-400 font-medium">
            Supportive Nutrition &amp; GI-Tolerance Framework
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F1F5F9]">
            Nutrition Guidance &amp; Daily Tolerance Tracker
          </h1>
          <p className="text-sm text-slate-600 dark:text-[#94A3B8] max-w-[68ch]">
            General educational meal-timing, protein-distribution, hydration, and food-first micronutrient frameworks. These are not validated compound-specific nutrition protocols.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!user ? (
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors whitespace-nowrap"
            >
              <Cloud className="w-4 h-4" />
              Sign In to Sync Cloud Logs
            </button>
          ) : (
            <div className="text-xs font-mono-tabular font-medium text-emerald-700 dark:text-emerald-400">
              ● Cloud Sync Active · {dateKey}
            </div>
          )}
        </div>
      </div>

      {/* Sub-navigation Switcher + Status */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Nutrition workspace sections"
          className="flex w-full max-w-full sm:w-auto flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'guidance'}
            onClick={() => setSubTab('guidance')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-normal text-center min-w-0 ${
              subTab === 'guidance'
                ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
            }`}
          >
            <Utensils className="w-3.5 h-3.5" />
            Tailored Guidance
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'tracker'}
            onClick={() => setSubTab('tracker')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-normal text-center min-w-0 ${
              subTab === 'tracker'
                ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            Daily Checklist &amp; Profile ({completedIds.length}/{DAILY_CHECKLIST_ITEMS.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tabular text-slate-600 dark:text-[#94A3B8]">
          <span>Pattern: {activePatternGuide.label}</span>
          <span className="text-slate-400 dark:text-[#475569]">·</span>
          <span>
            Targets: {proteinTarget} g protein / {hydrationTarget.toFixed(1)} L fluid
          </span>
        </div>
      </div>

      {statusMessage && (
        <div className="bg-cyan-50 dark:bg-[#0F141F] border border-cyan-500/50 rounded-lg px-4 py-2.5 text-xs text-cyan-800 dark:text-cyan-300">
          {statusMessage}
        </div>
      )}

      {!user && subTab === 'tracker' && (
        <div role="note" className="bg-amber-50 dark:bg-[#0F141F] border border-amber-300 dark:border-amber-500/50 rounded-lg px-4 py-3 text-xs text-amber-900 dark:text-amber-200 flex flex-wrap items-center justify-between gap-3">
          <p className="min-w-0 flex-1">
            <strong>Local storage privacy:</strong> Guest tracker entries, notes, and preferences are stored in this browser profile on this device using localStorage. This app does not encrypt that local data. Anyone with access to this browser profile may be able to view it. Avoid entering highly sensitive details on shared devices.
          </p>
          <button
            type="button"
            onClick={handleClearGuestData}
            className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/60 px-3 py-2 font-medium hover:bg-amber-100 dark:hover:bg-amber-500/10 shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear guest data
          </button>
        </div>
      )}

      {subTab === 'guidance' ? (
        <div className="min-w-0 max-w-full space-y-6 sm:space-y-8">
          {/* Educational Scope & Physician / Dietitian Disclaimer */}
          <div className="bg-amber-50/70 dark:bg-[#0F141F] border border-amber-300 dark:border-amber-500/50 rounded-xl p-4 sm:p-5 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                Educational Nutrition Guidance — Consult Your Physician or Registered Dietitian
              </h2>
              <p className="text-xs text-slate-700 dark:text-[#CBD5E1] leading-relaxed max-w-[85ch]">
                These are general educational frameworks, not validated nutrition protocols for any peptide or medicine. Protein and fluid estimates are rough planning references, not prescriptions or individualized requirements. Kidney or heart disease, fluid restrictions, pregnancy, diabetes treated with insulin/sulfonylureas, gastroparesis, and a history of disordered eating require individualized advice from a licensed clinician or registered dietitian. Do not increase fluid or protein intake based on these estimates when you have a medical restriction.
              </p>
            </div>
          </div>

          {/* Quick Profile Calibration Strip */}
          <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  Personalize Guidance Parameters
                </h2>
                <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                  Adjust your focus, eating pattern, or digestive sensitivity to tailor recommendations below.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowEstimator((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-slate-50 dark:bg-[#151C2C] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors"
                >
                  <Calculator className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
                  {showEstimator ? 'Hide Reference Estimator' : 'Reference Target Estimator'}
                </button>
                <button
                  type="button"
                  disabled={savingProfile}
                  onClick={() => void handleSaveProfile()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 disabled:opacity-50 transition-colors"
                >
                  <Save className="w-3.5 h-3.5" />
                  {user ? (savingProfile ? 'Saving...' : 'Save to Cloud') : 'Save Locally'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="guide-goal" className="text-xs text-slate-600 dark:text-[#94A3B8]">
                  Research Focus
                </label>
                <select
                  id="guide-goal"
                  value={researchGoal}
                  onChange={(e) => {
                    const next = e.target.value as ResearchGoal;
                    setResearchGoal(next);
                    persistGuestDraft({ researchGoal: next });
                  }}
                  className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-sm text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
                >
                  <option value="clinician_prep">Clinician Discussion Prep</option>
                  <option value="metabolic_health">Metabolic &amp; Incretin Science</option>
                  <option value="tissue_recovery">Tissue &amp; Musculoskeletal Nutrition</option>
                  <option value="longevity_science">Endocrine &amp; Aging Evidence</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="guide-diet" className="text-xs text-slate-600 dark:text-[#94A3B8]">
                  Dietary Pattern
                </label>
                <select
                  id="guide-diet"
                  value={dietaryPattern}
                  onChange={(e) => {
                    const next = e.target.value as DietaryPattern;
                    setDietaryPattern(next);
                    persistGuestDraft({ dietaryPattern: next });
                  }}
                  className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-sm text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
                >
                  <option value="balanced_whole_foods">Balanced Whole Foods</option>
                  <option value="high_protein">High-Protein Lean Preservation</option>
                  <option value="mediterranean">Mediterranean Anti-Inflammatory</option>
                  <option value="plant_forward">Plant-Forward</option>
                  <option value="gi_gentle">GI-Gentle Soft &amp; Low-Fat</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="guide-gi" className="text-xs text-slate-600 dark:text-[#94A3B8]">
                  GI Sensitivity Level
                </label>
                <select
                  id="guide-gi"
                  value={giSensitivity}
                  onChange={(e) => {
                    const next = e.target.value as GiSensitivity;
                    setGiSensitivity(next);
                    persistGuestDraft({ giSensitivity: next });
                  }}
                  className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-sm text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
                >
                  <option value="low">Low — Standard meal tolerance</option>
                  <option value="moderate">Moderate — Early fullness / mild reflux</option>
                  <option value="high">High — Slow emptying / nausea sensitivity</option>
                </select>
              </div>
            </div>

            {showEstimator && (
              <div className="pt-4 border-t border-slate-200 dark:border-[#1E293B] bg-slate-50 dark:bg-[#07090E] rounded-lg p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-slate-900 dark:text-[#F1F5F9]">
                    Educational Reference Intake Estimator ({activeGoalGuide.label})
                  </div>
                  <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                    Uses reference body weight × {activeGoalGuide.suggestedProteinPerKg} and ~33 mL/kg baseline hydration. Confirm personal targets with your clinician.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center rounded-lg border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#0F141F] overflow-hidden">
                    <input
                      type="number"
                      aria-label="Reference body weight"
                      min={35}
                      max={400}
                      value={weightInput}
                      onChange={(e) => setWeightInput(Number(e.target.value) || 70)}
                      className="w-20 px-2.5 py-1.5 text-sm font-mono-tabular bg-transparent text-slate-900 dark:text-[#F1F5F9] focus:outline-none"
                    />
                    <select
                      aria-label="Weight unit"
                      value={weightUnit}
                      onChange={(e) => setWeightUnit(e.target.value as 'kg' | 'lb')}
                      className="px-2 py-1.5 text-xs font-medium bg-slate-100 dark:bg-[#151C2C] text-slate-900 dark:text-[#F1F5F9] border-l border-slate-300 dark:border-[#1E293B] focus:outline-none"
                    >
                      <option value="kg">kg</option>
                      <option value="lb">lb</option>
                    </select>
                  </div>
                  <div className="text-xs font-mono-tabular text-slate-700 dark:text-[#CBD5E1]">
                    Est: <strong className="text-cyan-700 dark:text-cyan-400">{estimatedTargets.proteinRangeText}</strong> ·{' '}
                    <strong className="text-emerald-700 dark:text-emerald-400">{estimatedTargets.hydrationLiters.toFixed(1)} L/day</strong>
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyEstimatedTargets}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors whitespace-nowrap"
                  >
                    Apply to Targets
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Daily Macro & Hydration Blueprint + Dietary Pattern + GI Plan */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Protein & Fluid Distribution */}
            <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-cyan-700 dark:text-cyan-400" />
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  Daily Distribution Targets
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3">
                  <div className="text-[11px] text-slate-600 dark:text-[#94A3B8]">Protein Goal</div>
                  <div className="font-mono-tabular text-xl font-bold text-emerald-700 dark:text-emerald-400">
                    {proteinTarget} g
                  </div>
                  <div className="text-[11px] font-mono-tabular text-slate-600 dark:text-[#94A3B8] mt-0.5">
                    ~{proteinPerMealLow}–{proteinPerMealHigh} g × {mealsPerDay} meals
                  </div>
                </div>
                <div className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3">
                  <div className="text-[11px] text-slate-600 dark:text-[#94A3B8]">Fluid Goal</div>
                  <div className="font-mono-tabular text-xl font-bold text-cyan-700 dark:text-cyan-400">
                    {hydrationTarget.toFixed(1)} L
                  </div>
                  <div className="text-[11px] font-mono-tabular text-slate-600 dark:text-[#94A3B8] mt-0.5">
                    ~{Math.round((hydrationTarget * 1000) / 8)} mL × 8 windows
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-[#1E293B]">
                <div className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
                  Focus: {activeGoalGuide.label}
                </div>
                <p className="text-xs text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
                  {activeGoalGuide.nutritionalPriority}
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-[#94A3B8] list-disc list-inside pt-1">
                  {activeGoalGuide.keyHabitPillars.map((pillar) => (
                    <li key={pillar}>{pillar}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Dietary Pattern Guidance */}
            <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Utensils className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  {activePatternGuide.label}
                </h3>
              </div>
              <p className="text-xs text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
                {activePatternGuide.summary}
              </p>

              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-[#1E293B]">
                <div className="text-xs font-medium text-slate-900 dark:text-[#F1F5F9]">
                  Recommended Protein Anchors
                </div>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-[#94A3B8] list-disc list-inside">
                  {activePatternGuide.proteinAnchors.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-[#1E293B]">
                <div className="text-xs font-medium text-slate-900 dark:text-[#F1F5F9]">
                  Fiber, Carbs &amp; Fat Preparation
                </div>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-[#94A3B8] list-disc list-inside">
                  {activePatternGuide.fiberAndCarbPairings.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="text-xs text-slate-600 dark:text-[#94A3B8] pt-1">
                  {activePatternGuide.fatAndPrepGuidance}
                </p>
              </div>
            </section>

            {/* GI Sensitivity Strategy */}
            <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  {activeGiGuide.label} Strategy
                </h3>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3 space-y-1">
                  <div className="font-medium text-cyan-700 dark:text-cyan-400">Meal Cadence</div>
                  <p className="text-slate-700 dark:text-[#CBD5E1]">{activeGiGuide.mealCadence}</p>
                </div>

                <div className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3 space-y-1">
                  <div className="font-medium text-cyan-700 dark:text-cyan-400">Fluid Timing Rule</div>
                  <p className="text-slate-700 dark:text-[#CBD5E1]">{activeGiGuide.fluidTimingRule}</p>
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="font-medium text-slate-900 dark:text-[#F1F5F9]">Practical Adjustments</div>
                  <ul className="space-y-1 text-slate-600 dark:text-[#94A3B8] list-disc list-inside">
                    {activeGiGuide.cookingAdjustments.map((adj) => (
                      <li key={adj}>{adj}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-slate-200 dark:border-[#1E293B] text-[11px] text-amber-800 dark:text-amber-300">
                  {activeGiGuide.escalationReminder}
                </div>
              </div>
            </section>
          </div>

          {/* Compound-Specific Supportive Nutrition & Daily Meal Rhythm */}
          <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-6">
            <div className="min-w-0 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-[#1E293B] pb-4">
              <div className="space-y-1">
                <div className="text-xs font-mono-tabular text-cyan-700 dark:text-cyan-400">
                  Compound-Specific Nutrition Protocol
                </div>
                <h2 className="min-w-0 break-words font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  {guideCompound.name} — Supportive Nutrition &amp; Meal Rhythm
                </h2>
              </div>

              <div className="min-w-0 flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                <select
                  aria-label="Select peptide for nutrition guidance"
                  value={guideCompound.id}
                  onChange={(e) => setSelectedGuideCompoundId(e.target.value)}
                  className="w-full min-w-0 max-w-full sm:w-auto rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-xs font-medium text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
                >
                  <optgroup label="Your Active / Bookmarked Compounds">
                    {activeSavedCompounds.map((c) => (
                      <option key={`active-${c.id}`} value={c.id}>
                        {c.name} ({c.pharmacologicalClass})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="All Cataloged Compounds">
                    {PEPTIDE_COMPOUNDS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </optgroup>
                </select>

                {onInspectDossier && (
                  <button
                    type="button"
                    onClick={() => onInspectDossier(guideCompound)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-slate-100 dark:bg-[#151C2C] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
                    Dossier
                  </button>
                )}

                {onPrepareBrief && (
                  <button
                    type="button"
                    onClick={onPrepareBrief}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors whitespace-nowrap"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Clinician Brief
                  </button>
                )}
              </div>
            </div>

            {/* 3 Core Nutrition Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1.5">
                <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Protein &amp; Lean Mass Support
                </div>
                <p className="text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
                  {guideCompound.nutritionGuidance.proteinTargetNote}
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
                  Hydration &amp; Electrolyte Floor
                </div>
                <p className="text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
                  {guideCompound.nutritionGuidance.hydrationFloorNote}
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-medium text-amber-700 dark:text-amber-400">
                  Meal Timing &amp; Portion Structure
                </div>
                <p className="text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
                  {guideCompound.nutritionGuidance.mealTimingSummary}
                </p>
              </div>
            </div>

            {/* Daily Meal & Hydration Rhythm Windows */}
            <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-[#1E293B]">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-[#F1F5F9]">
                <Clock className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
                Sample Daily Meal &amp; Hydration Rhythm
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {guideCompound.nutritionGuidance.timelineWindows.map((win) => (
                  <div
                    key={`${win.hourLabel}-${win.phase}`}
                    className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                      <span className="font-semibold text-cyan-700 dark:text-cyan-400">
                        {win.hourLabel}
                      </span>
                      <span className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-[#64748B]">
                        {win.focus.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-[#F1F5F9]">
                      {win.phase}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                      {win.guidance}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* GI Tips + Micronutrient Food-First Context */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-[#1E293B]">
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  Compound-Specific GI-Tolerance Strategies
                </div>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-[#CBD5E1] list-disc list-inside">
                  {guideCompound.nutritionGuidance.giToleranceTips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  Key Micronutrients &amp; Food-First Sources to Discuss
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {guideCompound.nutritionGuidance.micronutrientFocus.map((nutrient) => {
                    const info = getMicronutrientGuide(nutrient);
                    return (
                      <div
                        key={nutrient}
                        className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3 space-y-1"
                      >
                        <div className="text-xs font-mono-tabular font-semibold text-cyan-700 dark:text-cyan-400">
                          {nutrient}
                        </div>
                        <div className="text-[11px] text-slate-700 dark:text-[#CBD5E1]">
                          Sources: {info.foodSources}
                        </div>
                        <div className="text-[11px] text-slate-600 dark:text-[#94A3B8]">
                          {info.educationalRole}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 items-start">
          {/* Daily Checklist & Tracking */}
          <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  Daily Supportive Habit Checklist
                </h2>
                <p className="text-xs text-slate-600 dark:text-[#94A3B8] font-mono-tabular mt-0.5">
                  {completedIds.length} / {DAILY_CHECKLIST_ITEMS.length} completed · Date {dateKey}
                </p>
              </div>
              <button
                type="button"
                disabled={savingChecklist}
                onClick={() => void handleSaveChecklist()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 disabled:opacity-50 transition-colors whitespace-nowrap"
              >
                <Save className="w-3.5 h-3.5" />
                {user ? (savingChecklist ? 'Saving...' : 'Save Log') : 'Save Locally'}
              </button>
            </div>

            <div className="space-y-2.5">
              {DAILY_CHECKLIST_ITEMS.map((item) => {
                const checked = completedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className={`w-full flex items-start gap-3 p-3.5 rounded-lg border text-left transition-colors ${
                      checked
                        ? 'bg-emerald-50 border-emerald-500/70 dark:bg-emerald-500/10 dark:border-emerald-500/50'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-400 dark:bg-[#07090E] dark:border-[#1E293B] dark:hover:border-[#334155]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                        checked
                          ? 'bg-emerald-600 border-emerald-600 text-white dark:bg-emerald-500 dark:border-emerald-500 dark:text-slate-950'
                          : 'border-slate-400 dark:border-[#475569]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <div className="space-y-0.5">
                      <div className="text-sm font-medium text-slate-900 dark:text-[#F1F5F9]">{item.label}</div>
                      <div className="text-xs text-slate-600 dark:text-[#94A3B8]">{item.rationale}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Tabular Metric Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-slate-200 dark:border-[#1E293B]">
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <label htmlFor="hydration-range" className="text-slate-600 dark:text-[#94A3B8]">
                    Hydration Logged
                  </label>
                  <span className="font-mono-tabular text-slate-900 dark:text-[#F1F5F9] font-medium">
                    {hydrationLogged.toFixed(1)} / {hydrationTarget.toFixed(1)} L
                  </span>
                </div>
                <input
                  id="hydration-range"
                  type="range"
                  min={0}
                  max={5}
                  step={0.1}
                  value={hydrationLogged}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setHydrationLogged(val);
                    persistGuestDraft({ hydrationLogged: val });
                  }}
                  className="w-full accent-cyan-700 dark:accent-cyan-400"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <label htmlFor="protein-range" className="text-slate-600 dark:text-[#94A3B8]">
                    Protein Logged
                  </label>
                  <span className="font-mono-tabular text-slate-900 dark:text-[#F1F5F9] font-medium">
                    {proteinLogged} / {proteinTarget} g
                  </span>
                </div>
                <input
                  id="protein-range"
                  type="range"
                  min={0}
                  max={260}
                  step={5}
                  value={proteinLogged}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setProteinLogged(val);
                    persistGuestDraft({ proteinLogged: val });
                  }}
                  className="w-full accent-emerald-700 dark:accent-emerald-400"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <label htmlFor="gi-range" className="text-slate-600 dark:text-[#94A3B8]">
                    GI Comfort (1–5)
                  </label>
                  <span className="font-mono-tabular text-slate-900 dark:text-[#F1F5F9] font-medium">{giComfort} / 5</span>
                </div>
                <input
                  id="gi-range"
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={giComfort}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setGiComfort(val);
                    persistGuestDraft({ giComfort: val });
                  }}
                  className="w-full accent-amber-600 dark:accent-amber-400"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="checklist-notes" className="text-xs text-slate-600 dark:text-[#94A3B8]">
                Digestive &amp; Nutrition Observations for Clinician Review
              </label>
              <textarea
                id="checklist-notes"
                rows={3}
                maxLength={500}
                value={notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                  persistGuestDraft({ notes: e.target.value });
                }}
                placeholder="Note meal timing tolerance, nausea triggers, or hydration questions..."
                className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] p-3 text-sm text-slate-900 dark:text-[#F1F5F9] placeholder-slate-400 dark:placeholder-[#64748B] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
              />
            </div>
          </section>

          {/* Personalization & Bookmarked Guidance */}
          <div className="space-y-6">
            <form
              onSubmit={(e) => void handleSaveProfile(e)}
              className="bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  Personal Nutrition &amp; Research Profile
                </h2>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="prof-name" className="text-xs text-slate-600 dark:text-[#94A3B8]">
                  Display Label
                </label>
                <input
                  id="prof-name"
                  type="text"
                  maxLength={80}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-sm text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="prof-goal" className="text-xs text-slate-600 dark:text-[#94A3B8]">
                    Research Focus
                  </label>
                  <select
                    id="prof-goal"
                    value={researchGoal}
                    onChange={(e) => setResearchGoal(e.target.value as ResearchGoal)}
                    className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-sm text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
                  >
                    <option value="clinician_prep">Clinician Discussion Prep</option>
                    <option value="metabolic_health">Metabolic &amp; Incretin Science</option>
                    <option value="tissue_recovery">Tissue &amp; Musculoskeletal Nutrition</option>
                    <option value="longevity_science">Endocrine &amp; Aging Evidence</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="prof-diet" className="text-xs text-slate-600 dark:text-[#94A3B8]">
                    Dietary Pattern
                  </label>
                  <select
                    id="prof-diet"
                    value={dietaryPattern}
                    onChange={(e) => setDietaryPattern(e.target.value as DietaryPattern)}
                    className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-sm text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
                  >
                    <option value="balanced_whole_foods">Balanced Whole Foods</option>
                    <option value="high_protein">High-Protein Lean Preservation</option>
                    <option value="mediterranean">Mediterranean Anti-Inflammatory</option>
                    <option value="plant_forward">Plant-Forward</option>
                    <option value="gi_gentle">GI-Gentle Soft &amp; Low-Fat</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="prof-gi" className="text-xs text-slate-600 dark:text-[#94A3B8]">
                    GI Sensitivity
                  </label>
                  <select
                    id="prof-gi"
                    value={giSensitivity}
                    onChange={(e) => setGiSensitivity(e.target.value as GiSensitivity)}
                    className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-2.5 py-2 text-sm text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
                  >
                    <option value="low">Low</option>
                    <option value="moderate">Moderate</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="prof-prot" className="text-xs text-slate-600 dark:text-[#94A3B8]">
                    Protein Goal (g)
                  </label>
                  <input
                    id="prof-prot"
                    type="number"
                    min={30}
                    max={350}
                    value={proteinTarget}
                    onChange={(e) => setProteinTarget(Number(e.target.value))}
                    className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-sm font-mono-tabular text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="prof-hyd" className="text-xs text-slate-600 dark:text-[#94A3B8]">
                    Fluid Goal (L)
                  </label>
                  <input
                    id="prof-hyd"
                    type="number"
                    min={1}
                    max={6}
                    step={0.1}
                    value={hydrationTarget}
                    onChange={(e) => setHydrationTarget(Number(e.target.value))}
                    className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-sm font-mono-tabular text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="w-full py-2 px-4 text-xs font-medium rounded-lg bg-slate-100 dark:bg-[#151C2C] border border-slate-300 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 hover:text-cyan-800 dark:hover:border-cyan-500/60 dark:hover:text-cyan-300 disabled:opacity-50 transition-colors"
              >
                {user
                  ? savingProfile
                    ? 'Saving Preferences...'
                    : 'Save Profile Preferences'
                  : 'Save Local Preferences'}
              </button>
            </form>

            {/* Tailored Nutrition Summary for Active / Bookmarked Compounds */}
            <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  Active Compound Nutrition Notes
                </h3>
                <button
                  type="button"
                  onClick={() => setSubTab('guidance')}
                  className="text-xs font-medium text-cyan-700 hover:text-cyan-800 dark:text-cyan-400 dark:hover:text-cyan-300"
                >
                  View Full Guidance
                </button>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-[#1E293B]">
                {activeSavedCompounds.map((c) => (
                  <div key={c.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">{c.name}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedGuideCompoundId(c.id);
                          setSubTab('guidance');
                        }}
                        className="text-[11px] text-slate-600 hover:text-cyan-700 dark:text-[#94A3B8] dark:hover:text-cyan-400"
                      >
                        Meal Rhythm →
                      </button>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
                      {c.nutritionGuidance.mealTimingSummary}
                    </p>
                  </div>
                ))}
              </div>
              {profile && (profile.selectedMedications.length > 0 || profile.selectedConditions.length > 0) && (
                <div className="pt-3 border-t border-slate-200 dark:border-[#1E293B] text-xs text-slate-600 dark:text-[#94A3B8]">
                  Saved screening profile:{' '}
                  {profile.selectedMedications
                    .map((id) => MEDICATION_CLASSES.find((m) => m.id === id)?.label ?? id)
                    .concat(
                      profile.selectedConditions.map(
                        (id) => HEALTH_CONDITIONS.find((h) => h.id === id)?.label ?? id
                      )
                    )
                    .join(' · ')}
                </div>
              )}
            </section>
          </div>
        </div>
      )}
    </div>
  );
};
