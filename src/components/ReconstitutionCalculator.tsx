import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Beaker,
  BookOpen,
  Calendar,
  Check,
  Copy,
  FlaskConical,
  RotateCcw,
  Save,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { PEPTIDE_COMPOUNDS } from '../data/peptides';
import type { PeptideCompound } from '../types/peptide';
import {
  SYRINGE_PRESETS,
  calculateForwardReconstitution,
  calculateReverseReconstitution,
  formatPrecision,
  type MassUnit,
  type SolverMode,
  type SyringePresetId,
  type VolumeUnit,
} from '../utils/reconstitutionMath';
import { ReconstitutionVisualizer } from './ReconstitutionVisualizer';

interface ReconstitutionCalculatorProps {
  initialCompound?: PeptideCompound | null;
  onInspectDossier?: (compound: PeptideCompound) => void;
  onOpenCycleCalendar?: () => void;
}

type DiluentTypeId = 'bac_water' | 'swfi' | 'normal_saline' | 'acetic_acid';

const DILUENT_OPTIONS: Record<DiluentTypeId, { label: string; note: string }> = {
  bac_water: {
    label: 'Bacteriostatic Water (0.9% Benzyl Alcohol)',
    note: 'Preserved sterile water commonly referenced for multi-aliquot stock stability under refrigeration.',
  },
  swfi: {
    label: 'Sterile Water for Injection (Preservative-Free)',
    note: 'Single-session preservative-free diluent; lacks antimicrobial preservative for multi-entry vials.',
  },
  normal_saline: {
    label: '0.9% Sodium Chloride (Normal Saline)',
    note: 'Isotonic buffered salt solution; verify peptide-specific salt solubility to avoid precipitation.',
  },
  acetic_acid: {
    label: 'Dilute Acetic Acid / Buffer Co-Solvent',
    note: 'Used in bench chemistry for hydrophobic or basic peptides (e.g., AOD-9604, LL-37) that resist neutral water.',
  },
};

interface SavedCalcPreset {
  id: string;
  label: string;
  compoundId: string;
  solverMode: SolverMode;
  vialMassValue: number;
  vialMassUnit: MassUnit;
  purityPercent: number;
  diluentValue: number;
  diluentUnit: VolumeUnit;
  targetDoseValue: number;
  targetDoseUnit: MassUnit;
  desiredDrawUnits: number;
  syringePresetId: SyringePresetId;
  diluentType: DiluentTypeId;
  customMw: string;
  savedAt: string;
}

const PRESETS_STORAGE_KEY = 'peptidelab_calc_presets_v1';

function loadSavedPresets(): SavedCalcPreset[] {
  try {
    const raw = localStorage.getItem(PRESETS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedCalcPreset[]) : [];
  } catch {
    return [];
  }
}

export const ReconstitutionCalculator: React.FC<ReconstitutionCalculatorProps> = ({
  initialCompound,
  onInspectDossier,
  onOpenCycleCalendar,
}) => {
  const [selectedCompoundId, setSelectedCompoundId] = useState<string>(
    () => initialCompound?.id ?? PEPTIDE_COMPOUNDS[0]?.id ?? 'custom'
  );
  const [customCompoundName, setCustomCompoundName] = useState('Custom Research Peptide');
  const [customMw, setCustomMw] = useState('');

  const [solverMode, setSolverMode] = useState<SolverMode>('forward');
  const [vialMassValue, setVialMassValue] = useState<number>(5);
  const [vialMassUnit, setVialMassUnit] = useState<MassUnit>('mg');
  const [purityPercent, setPurityPercent] = useState<number>(100);

  const [diluentValue, setDiluentValue] = useState<number>(2);
  const [diluentUnit, setDiluentUnit] = useState<VolumeUnit>('mL');
  const [diluentType, setDiluentType] = useState<DiluentTypeId>('bac_water');

  const [targetDoseValue, setTargetDoseValue] = useState<number>(250);
  const [targetDoseUnit, setTargetDoseUnit] = useState<MassUnit>('mcg');

  const [syringePresetId, setSyringePresetId] = useState<SyringePresetId>('u100_10');
  const [desiredDrawUnits, setDesiredDrawUnits] = useState<number>(10);

  const [savedPresets, setSavedPresets] = useState<SavedCalcPreset[]>(() => loadSavedPresets());
  const [presetLabel, setPresetLabel] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (initialCompound) {
      setSelectedCompoundId(initialCompound.id);
    }
  }, [initialCompound]);

  const activeCompound = useMemo(
    () => PEPTIDE_COMPOUNDS.find((c) => c.id === selectedCompoundId) ?? null,
    [selectedCompoundId]
  );

  const effectiveCompoundName = activeCompound ? activeCompound.name : customCompoundName || 'Custom Peptide';
  const effectiveMw = activeCompound
    ? activeCompound.molecularWeightDa
    : Number(customMw) > 0
      ? Number(customMw)
      : null;

  const activePreset = SYRINGE_PRESETS[syringePresetId];

  const result = useMemo(() => {
    if (solverMode === 'forward') {
      return calculateForwardReconstitution({
        vialMassValue,
        vialMassUnit,
        purityPercent,
        diluentValue,
        diluentUnit,
        targetDoseValue,
        targetDoseUnit,
        molecularWeightDa: effectiveMw,
        syringePresetId,
      });
    }
    return calculateReverseReconstitution({
      vialMassValue,
      vialMassUnit,
      purityPercent,
      targetDoseValue,
      targetDoseUnit,
      desiredDrawUnits,
      molecularWeightDa: effectiveMw,
      syringePresetId,
    });
  }, [
    solverMode,
    vialMassValue,
    vialMassUnit,
    purityPercent,
    diluentValue,
    diluentUnit,
    targetDoseValue,
    targetDoseUnit,
    desiredDrawUnits,
    effectiveMw,
    syringePresetId,
  ]);

  const handleReset = () => {
    setSolverMode('forward');
    setVialMassValue(5);
    setVialMassUnit('mg');
    setPurityPercent(100);
    setDiluentValue(2);
    setDiluentUnit('mL');
    setTargetDoseValue(250);
    setTargetDoseUnit('mcg');
    setDesiredDrawUnits(10);
    setSyringePresetId('u100_10');
  };

  const handleSavePreset = (e: React.FormEvent) => {
    e.preventDefault();
    const defaultTitle = `${effectiveCompoundName} · ${vialMassValue}${vialMassUnit} / ${
      solverMode === 'forward'
        ? `${diluentValue}${diluentUnit}`
        : `${formatPrecision(result.diluentMl, 2)}mL`
    } @ ${targetDoseValue}${targetDoseUnit}`;
    const entry: SavedCalcPreset = {
      id: `calc_${Date.now()}`,
      label: presetLabel.trim() || defaultTitle,
      compoundId: selectedCompoundId,
      solverMode,
      vialMassValue,
      vialMassUnit,
      purityPercent,
      diluentValue,
      diluentUnit,
      targetDoseValue,
      targetDoseUnit,
      desiredDrawUnits,
      syringePresetId,
      diluentType,
      customMw,
      savedAt: new Date().toLocaleDateString(),
    };
    const next = [entry, ...savedPresets].slice(0, 12);
    setSavedPresets(next);
    setPresetLabel('');
    try {
      localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleLoadPreset = (p: SavedCalcPreset) => {
    setSelectedCompoundId(p.compoundId);
    setSolverMode(p.solverMode);
    setVialMassValue(p.vialMassValue);
    setVialMassUnit(p.vialMassUnit);
    setPurityPercent(p.purityPercent);
    setDiluentValue(p.diluentValue);
    setDiluentUnit(p.diluentUnit);
    setTargetDoseValue(p.targetDoseValue);
    setTargetDoseUnit(p.targetDoseUnit);
    setDesiredDrawUnits(p.desiredDrawUnits);
    setSyringePresetId(p.syringePresetId);
    setDiluentType(p.diluentType);
    setCustomMw(p.customMw);
  };

  const handleDeletePreset = (id: string) => {
    const next = savedPresets.filter((p) => p.id !== id);
    setSavedPresets(next);
    try {
      localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleCopySummary = async () => {
    if (!result.valid) return;
    const lines = [
      `Peptidelab Atlas — Reconstitution & Aliquot Stoichiometry`,
      `Compound: ${effectiveCompoundName}${effectiveMw ? ` (MW: ${effectiveMw} Da)` : ''}`,
      `Vial Mass: ${vialMassValue} ${vialMassUnit} (${formatPrecision(result.effectiveVialMcg, 1)} µg effective at ${result.purityPercent}% net content)`,
      `Diluent: ${formatPrecision(result.diluentMl, 3)} mL (${formatPrecision(result.diluentUl, 0)} µL) · ${DILUENT_OPTIONS[diluentType].label}`,
      `Stock Concentration: ${formatPrecision(result.concentrationMcgPerMl, 2)} µg/mL (${formatPrecision(result.concentrationMgPerMl, 3)} mg/mL)${
        result.molarityMicromolar != null ? ` · ${formatPrecision(result.molarityMicromolar, 2)} µM` : ''
      }`,
      `Target Dose: ${formatPrecision(result.targetDoseMcg, 2)} µg (${formatPrecision(result.targetDoseMcg / 1000, 4)} mg)`,
      `Draw Volume: ${formatPrecision(result.drawMl, 4)} mL (${formatPrecision(result.drawUl, 1)} µL) = ${formatPrecision(result.syringeUnits, 2)} ${activePreset.unitLabel} [${activePreset.shortLabel}]`,
      `Aliquots per Vial: ${formatPrecision(result.dosesPerVial, 2)}`,
      `Note: Mathematical concentration reference only; not medical advice.`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Clipboard fallback not required
    }
  };

  const drawUnitQuickValues =
    activePreset.scaleType === 'volumetric'
      ? [50, 100, 200, 250, 500]
      : activePreset.maxUnits <= 30
        ? [5, 10, 15, 20, 25]
        : [5, 10, 20, 25, 40];

  return (
    <div className="min-w-0 max-w-full space-y-6 sm:space-y-8">
      {/* Header & Research Disclaimer */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-[#1E293B] pb-6">
        <div className="space-y-2">
          <p className="text-xs font-mono-tabular text-cyan-700 dark:text-cyan-400 font-medium">
            Stoichiometry &amp; Volumetric Dilution Reference
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F1F5F9]">
            Peptide Reconstitution &amp; Microgram Dose Calculator
          </h1>
          <p className="text-sm text-slate-600 dark:text-[#94A3B8] max-w-[70ch]">
            Calculate exact stock concentrations, microgram-to-volume draws, U-100 / U-40 / micropipette graduations, molarity, and reverse target-draw reconstitution volumes with dimensional audit checks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {onOpenCycleCalendar && (
            <button
              type="button"
              onClick={onOpenCycleCalendar}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#0F141F] text-slate-700 dark:text-[#CBD5E1] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
              Cycle Calendar
            </button>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#0F141F] text-slate-700 dark:text-[#CBD5E1] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Defaults
          </button>
          <button
            type="button"
            disabled={!result.valid}
            onClick={() => void handleCopySummary()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 disabled:opacity-50 transition-colors whitespace-nowrap"
          >
            {copiedSummary ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedSummary ? 'Copied Summary' : 'Copy Calculation'}
          </button>
        </div>
      </div>

      {/* Scope Notice */}
      <div className="bg-amber-50/70 dark:bg-[#0F141F] border border-amber-300 dark:border-amber-500/50 rounded-xl p-4 sm:p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
            Laboratory Math &amp; Educational Reference Only
          </h2>
          <p className="text-xs text-slate-700 dark:text-[#CBD5E1] leading-relaxed max-w-[88ch]">
            This calculator performs purely mathematical unit conversions (milligrams, micrograms, milliliters, syringe graduations, and molar concentrations) for research and educational verification. It does not recommend doses, prescribe therapies, or verify sterility. Always follow institutional SOPs or consult a licensed physician and pharmacist.
          </p>
        </div>
      </div>

      {/* Compound Selector & Mode Switcher */}
      <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Solver Mode Toggle */}
          <div
            role="tablist"
            aria-label="Calculation mode"
            className="flex w-full max-w-full sm:w-auto flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={solverMode === 'forward'}
              onClick={() => setSolverMode('forward')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-normal text-center min-w-0 ${
                solverMode === 'forward'
                  ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
              }`}
            >
              Calculate Draw Volume
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={solverMode === 'reverse'}
              onClick={() => setSolverMode('reverse')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-normal text-center min-w-0 ${
                solverMode === 'reverse'
                  ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
              }`}
            >
              Solve Ideal Diluent Volume
            </button>
          </div>

          {/* Peptide Reference Selector */}
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="calc-compound" className="text-xs font-medium text-slate-600 dark:text-[#94A3B8]">
              Reference Compound
            </label>
            <select
              id="calc-compound"
              value={selectedCompoundId}
              onChange={(e) => setSelectedCompoundId(e.target.value)}
              className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-xs font-medium text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500 min-w-[220px]"
            >
              {PEPTIDE_COMPOUNDS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.molecularWeightDa.toFixed(1)} Da)
                </option>
              ))}
              <option value="custom">Custom / Unlisted Compound</option>
            </select>

            {activeCompound && onInspectDossier && (
              <button
                type="button"
                onClick={() => onInspectDossier(activeCompound)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-slate-50 dark:bg-[#151C2C] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
                Dossier
              </button>
            )}
          </div>
        </div>

        {/* Selected Compound Pharmacology Reference Strip OR Custom Fields */}
        {activeCompound ? (
          <div className="pt-4 border-t border-slate-200 dark:border-[#1E293B] grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <div className="text-slate-500 dark:text-[#64748B]">Class &amp; Molecular Weight</div>
              <div className="font-mono-tabular text-slate-900 dark:text-[#F1F5F9] font-medium mt-0.5">
                {activeCompound.pharmacologicalClass} · {activeCompound.molecularWeightDa.toFixed(1)} Da
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#64748B]">Studied Routes</div>
              <div className="text-slate-700 dark:text-[#CBD5E1] mt-0.5">
                {activeCompound.pharmacology.routesStudied}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#64748B]">Published Literature Range (Ref Only)</div>
              <div className="text-slate-700 dark:text-[#CBD5E1] mt-0.5">
                {activeCompound.pharmacology.literatureDoseRange}
              </div>
            </div>
          </div>
        ) : (
          <div className="pt-4 border-t border-slate-200 dark:border-[#1E293B] grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="custom-peptide-name" className="text-xs text-slate-600 dark:text-[#94A3B8]">
                Custom Compound Label
              </label>
              <input
                id="custom-peptide-name"
                type="text"
                maxLength={60}
                value={customCompoundName}
                onChange={(e) => setCustomCompoundName(e.target.value)}
                className="w-full rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-xs text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="custom-mw" className="text-xs text-slate-600 dark:text-[#94A3B8]">
                Optional Molecular Weight (Da / g·mol⁻¹ for µM molarity)
              </label>
              <input
                id="custom-mw"
                type="number"
                min={0}
                step="0.1"
                placeholder="e.g., 1419.5"
                value={customMw}
                onChange={(e) => setCustomMw(e.target.value)}
                className="w-full rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-xs font-mono-tabular text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
              />
            </div>
          </div>
        )}
      </section>

      {/* Main Two-Column Calculator Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-6 sm:gap-8 items-start">
        {/* LEFT COLUMN: Inputs & Instrument Selection */}
        <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-[#1E293B] pb-3">
            <FlaskConical className="w-4 h-4 text-cyan-700 dark:text-cyan-400" />
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
              01. Vial &amp; Volumetric Parameters
            </h2>
          </div>

          {/* 1. Vial Mass */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="vial-mass-input" className="text-xs font-medium text-slate-700 dark:text-[#CBD5E1]">
                Lyophilized Vial Peptide Mass
              </label>
              <div className="inline-flex rounded-md border border-slate-300 dark:border-[#1E293B] overflow-hidden text-xs">
                {(['mg', 'mcg'] as MassUnit[]).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => {
                      if (vialMassUnit !== u) {
                        setVialMassValue(
                          u === 'mcg'
                            ? Number((vialMassValue * 1000).toFixed(2))
                            : Number((vialMassValue / 1000).toFixed(4))
                        );
                        setVialMassUnit(u);
                      }
                    }}
                    className={`px-2.5 py-1 font-mono-tabular font-medium transition-colors ${
                      vialMassUnit === u
                        ? 'bg-cyan-700 text-white dark:bg-cyan-500 dark:text-slate-950'
                        : 'bg-slate-50 text-slate-600 hover:text-slate-900 dark:bg-[#07090E] dark:text-[#94A3B8]'
                    }`}
                  >
                    {u === 'mcg' ? 'µg (mcg)' : 'mg'}
                  </button>
                ))}
              </div>
            </div>

            <input
              id="vial-mass-input"
              type="number"
              min={0.01}
              step="any"
              value={vialMassValue || ''}
              onChange={(e) => setVialMassValue(Number(e.target.value))}
              className="w-full rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3.5 py-2.5 text-base font-mono-tabular font-semibold text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
            />

            <div className="flex flex-wrap gap-1.5">
              {[2, 5, 10, 15, 20, 30].map((presetMg) => (
                <button
                  key={presetMg}
                  type="button"
                  onClick={() => {
                    setVialMassUnit('mg');
                    setVialMassValue(presetMg);
                  }}
                  className={`px-2.5 py-1 text-xs font-mono-tabular rounded border transition-colors ${
                    vialMassUnit === 'mg' && vialMassValue === presetMg
                      ? 'border-cyan-600 bg-cyan-50 text-cyan-800 dark:border-cyan-500/60 dark:bg-cyan-500/15 dark:text-cyan-300'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400 dark:border-[#1E293B] dark:bg-[#07090E] dark:text-[#94A3B8]'
                  }`}
                >
                  {presetMg} mg
                </button>
              ))}
            </div>
          </div>

          {/* 2. Net Peptide Content / Purity (%) */}
          <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-[#1E293B]">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="purity-input" className="text-xs font-medium text-slate-700 dark:text-[#CBD5E1]">
                Net Peptide Content / Purity Adjustment (%)
              </label>
              <span className="text-xs font-mono-tabular text-slate-500 dark:text-[#64748B]">
                Effective: {formatPrecision(result.effectiveVialMcg, 1)} µg
              </span>
            </div>
            <div className="flex items-center gap-3">
              <input
                id="purity-input"
                type="number"
                min={10}
                max={100}
                step={0.5}
                value={purityPercent}
                onChange={(e) => setPurityPercent(Number(e.target.value))}
                className="w-24 rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-1.5 text-xs font-mono-tabular text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
              />
              <div className="flex flex-wrap gap-1.5">
                {[80, 90, 98, 100].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setPurityPercent(pct)}
                    className={`px-2 py-1 text-[11px] font-mono-tabular rounded border transition-colors ${
                      purityPercent === pct
                        ? 'border-cyan-600 bg-cyan-50 text-cyan-800 dark:border-cyan-500/60 dark:bg-cyan-500/15 dark:text-cyan-300'
                        : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-[#1E293B] dark:bg-[#07090E] dark:text-[#94A3B8]'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-[#64748B]">
              Keep at 100% for nominal vial label math, or enter Certificate of Analysis net peptide content (salt/moisture corrected) for molar assay work.
            </p>
          </div>

          {/* 3. Forward: Diluent Volume OR Reverse: Desired Syringe Draw */}
          {solverMode === 'forward' ? (
            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-[#1E293B]">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="diluent-input" className="text-xs font-medium text-slate-700 dark:text-[#CBD5E1]">
                  Diluent Volume Added to Vial
                </label>
                <div className="inline-flex rounded-md border border-slate-300 dark:border-[#1E293B] overflow-hidden text-xs">
                  {(['mL', 'uL'] as VolumeUnit[]).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => {
                        if (diluentUnit !== u) {
                          setDiluentValue(
                            u === 'uL'
                              ? Number((diluentValue * 1000).toFixed(1))
                              : Number((diluentValue / 1000).toFixed(4))
                          );
                          setDiluentUnit(u);
                        }
                      }}
                      className={`px-2.5 py-1 font-mono-tabular font-medium transition-colors ${
                        diluentUnit === u
                          ? 'bg-cyan-700 text-white dark:bg-cyan-500 dark:text-slate-950'
                          : 'bg-slate-50 text-slate-600 hover:text-slate-900 dark:bg-[#07090E] dark:text-[#94A3B8]'
                      }`}
                    >
                      {u === 'uL' ? 'µL' : 'mL'}
                    </button>
                  ))}
                </div>
              </div>

              <input
                id="diluent-input"
                type="number"
                min={0.05}
                step="any"
                value={diluentValue || ''}
                onChange={(e) => setDiluentValue(Number(e.target.value))}
                className="w-full rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3.5 py-2.5 text-base font-mono-tabular font-semibold text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
              />

              <div className="flex flex-wrap gap-1.5">
                {[0.5, 1, 1.5, 2, 2.5, 3, 5].map((ml) => (
                  <button
                    key={ml}
                    type="button"
                    onClick={() => {
                      setDiluentUnit('mL');
                      setDiluentValue(ml);
                    }}
                    className={`px-2.5 py-1 text-xs font-mono-tabular rounded border transition-colors ${
                      diluentUnit === 'mL' && diluentValue === ml
                        ? 'border-cyan-600 bg-cyan-50 text-cyan-800 dark:border-cyan-500/60 dark:bg-cyan-500/15 dark:text-cyan-300'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400 dark:border-[#1E293B] dark:bg-[#07090E] dark:text-[#94A3B8]'
                    }`}
                  >
                    {ml} mL
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-[#1E293B]">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="desired-draw-input" className="text-xs font-medium text-slate-700 dark:text-[#CBD5E1]">
                  Desired Draw per Aliquot ({activePreset.unitLabel})
                </label>
                <span className="text-xs font-mono-tabular text-slate-500 dark:text-[#64748B]">
                  {formatPrecision(desiredDrawUnits / activePreset.unitsPerMl, 3)} mL
                </span>
              </div>
              <input
                id="desired-draw-input"
                type="number"
                min={0.5}
                step="any"
                value={desiredDrawUnits || ''}
                onChange={(e) => setDesiredDrawUnits(Number(e.target.value))}
                className="w-full rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3.5 py-2.5 text-base font-mono-tabular font-semibold text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
              />
              <div className="flex flex-wrap gap-1.5">
                {drawUnitQuickValues.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setDesiredDrawUnits(val)}
                    className={`px-2.5 py-1 text-xs font-mono-tabular rounded border transition-colors ${
                      desiredDrawUnits === val
                        ? 'border-cyan-600 bg-cyan-50 text-cyan-800 dark:border-cyan-500/60 dark:bg-cyan-500/15 dark:text-cyan-300'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400 dark:border-[#1E293B] dark:bg-[#07090E] dark:text-[#94A3B8]'
                    }`}
                  >
                    {val} {activePreset.scaleType === 'volumetric' ? 'µL' : 'U'}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 4. Target Microgram Dose */}
          <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-[#1E293B]">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="target-dose-input" className="text-xs font-medium text-slate-700 dark:text-[#CBD5E1]">
                Target Dose / Aliquot Amount
              </label>
              <div className="inline-flex rounded-md border border-slate-300 dark:border-[#1E293B] overflow-hidden text-xs">
                {(['mcg', 'mg'] as MassUnit[]).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => {
                      if (targetDoseUnit !== u) {
                        setTargetDoseValue(
                          u === 'mcg'
                            ? Number((targetDoseValue * 1000).toFixed(2))
                            : Number((targetDoseValue / 1000).toFixed(4))
                        );
                        setTargetDoseUnit(u);
                      }
                    }}
                    className={`px-2.5 py-1 font-mono-tabular font-medium transition-colors ${
                      targetDoseUnit === u
                        ? 'bg-cyan-700 text-white dark:bg-cyan-500 dark:text-slate-950'
                        : 'bg-slate-50 text-slate-600 hover:text-slate-900 dark:bg-[#07090E] dark:text-[#94A3B8]'
                    }`}
                  >
                    {u === 'mcg' ? 'µg (mcg)' : 'mg'}
                  </button>
                ))}
              </div>
            </div>

            <input
              id="target-dose-input"
              type="number"
              min={0.1}
              step="any"
              value={targetDoseValue || ''}
              onChange={(e) => setTargetDoseValue(Number(e.target.value))}
              className="w-full rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3.5 py-2.5 text-base font-mono-tabular font-semibold text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
            />

            <div className="flex flex-wrap gap-1.5">
              {[50, 100, 250, 500, 1000, 2500].map((mcg) => (
                <button
                  key={mcg}
                  type="button"
                  onClick={() => {
                    setTargetDoseUnit('mcg');
                    setTargetDoseValue(mcg);
                  }}
                  className={`px-2.5 py-1 text-xs font-mono-tabular rounded border transition-colors ${
                    targetDoseUnit === 'mcg' && targetDoseValue === mcg
                      ? 'border-cyan-600 bg-cyan-50 text-cyan-800 dark:border-cyan-500/60 dark:bg-cyan-500/15 dark:text-cyan-300'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400 dark:border-[#1E293B] dark:bg-[#07090E] dark:text-[#94A3B8]'
                  }`}
                >
                  {mcg >= 1000 ? `${mcg / 1000} mg (${mcg} µg)` : `${mcg} µg`}
                </button>
              ))}
            </div>
          </div>

          {/* 5. Syringe / Pipette Calibration Scale & Diluent Context */}
          <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-[#1E293B]">
            <div className="space-y-1.5">
              <label htmlFor="syringe-scale-select" className="text-xs font-medium text-slate-700 dark:text-[#CBD5E1]">
                Measurement Instrument / Scale
              </label>
              <select
                id="syringe-scale-select"
                value={syringePresetId}
                onChange={(e) => setSyringePresetId(e.target.value as SyringePresetId)}
                className="w-full rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-xs text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
              >
                {Object.values(SYRINGE_PRESETS).map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="diluent-type-select" className="text-xs font-medium text-slate-700 dark:text-[#CBD5E1]">
                Diluent Context Note
              </label>
              <select
                id="diluent-type-select"
                value={diluentType}
                onChange={(e) => setDiluentType(e.target.value as DiluentTypeId)}
                className="w-full rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-xs text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
              >
                {(Object.keys(DILUENT_OPTIONS) as DiluentTypeId[]).map((key) => (
                  <option key={key} value={key}>
                    {DILUENT_OPTIONS[key].label}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 dark:text-[#64748B]">
                {DILUENT_OPTIONS[diluentType].note}
              </p>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: Results, Visualizer, Warnings, Formula Audit */}
        <div className="space-y-6">
          {/* Primary Readout Panel */}
          <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-[#1E293B] pb-3">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                02. Calculated Output
              </h2>
              <span className="text-xs font-mono-tabular text-slate-500 dark:text-[#64748B]">
                {solverMode === 'forward' ? 'Draw Volume Mode' : 'Target-Draw Diluent Solver'}
              </span>
            </div>

            {!result.valid ? (
              <div className="py-6 text-center text-sm text-slate-600 dark:text-[#94A3B8]">
                {result.errorMessage}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Primary Hero Result Card */}
                  <div className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-cyan-600/40 dark:border-cyan-500/40 p-4 space-y-1">
                    <div className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
                      {solverMode === 'forward'
                        ? `Draw on ${activePreset.shortLabel}`
                        : 'Required Diluent Volume to Add'}
                    </div>
                    <div className="font-mono-tabular text-3xl font-bold text-slate-900 dark:text-[#F1F5F9]">
                      {solverMode === 'forward'
                        ? `${formatPrecision(result.syringeUnits, 2)} ${
                            activePreset.scaleType === 'volumetric' ? 'µL' : 'units'
                          }`
                        : `${formatPrecision(result.diluentMl, 3)} mL`}
                    </div>
                    <div className="text-xs font-mono-tabular text-slate-600 dark:text-[#94A3B8]">
                      {solverMode === 'forward'
                        ? `${formatPrecision(result.drawMl, 4)} mL · ${formatPrecision(result.drawUl, 1)} µL`
                        : `${formatPrecision(result.diluentUl, 0)} µL for ${formatPrecision(result.syringeUnits, 1)} ${
                            activePreset.scaleType === 'volumetric' ? 'µL' : 'units'
                          } per aliquot`}
                    </div>
                  </div>

                  {/* Secondary Concentration Card */}
                  <div className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-4 space-y-1">
                    <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      Reconstituted Stock Concentration
                    </div>
                    <div className="font-mono-tabular text-3xl font-bold text-slate-900 dark:text-[#F1F5F9]">
                      {formatPrecision(result.concentrationMcgPerMl, 1)}{' '}
                      <span className="text-base font-medium text-slate-600 dark:text-[#94A3B8]">µg/mL</span>
                    </div>
                    <div className="text-xs font-mono-tabular text-slate-600 dark:text-[#94A3B8]">
                      {formatPrecision(result.concentrationMgPerMl, 3)} mg/mL ·{' '}
                      {formatPrecision(result.concentrationMcgPerUl, 2)} µg/µL
                    </div>
                  </div>
                </div>

                {/* Supporting Telemetry Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  <div className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3">
                    <div className="text-[11px] text-slate-500 dark:text-[#64748B]">Per U-100 Unit</div>
                    <div className="font-mono-tabular text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                      {formatPrecision(result.concentrationMcgPerU100Unit, 2)} µg
                    </div>
                  </div>
                  <div className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3">
                    <div className="text-[11px] text-slate-500 dark:text-[#64748B]">Aliquots / Vial</div>
                    <div className="font-mono-tabular text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                      {formatPrecision(result.dosesPerVial, 2)}
                    </div>
                  </div>
                  <div className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3">
                    <div className="text-[11px] text-slate-500 dark:text-[#64748B]">Stock Molarity</div>
                    <div className="font-mono-tabular text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                      {result.molarityMicromolar != null
                        ? `${formatPrecision(result.molarityMicromolar, 1)} µM`
                        : 'Set MW'}
                    </div>
                  </div>
                  <div className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3">
                    <div className="text-[11px] text-slate-500 dark:text-[#64748B]">Moles / Aliquot</div>
                    <div className="font-mono-tabular text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                      {result.doseMolesNanomol != null
                        ? `${formatPrecision(result.doseMolesNanomol, 1)} nmol`
                        : 'Set MW'}
                    </div>
                  </div>
                </div>
              </>
            )}
          </section>

          {/* Interactive SVG Syringe & Vial Visualizer */}
          <ReconstitutionVisualizer
            result={result}
            syringePresetId={syringePresetId}
            compoundName={effectiveCompoundName}
          />

          {/* Guardrails & Accuracy Warnings */}
          {result.warnings.length > 0 && (
            <section className="min-w-0 space-y-2.5" aria-label="Accuracy and volume warnings">
              {result.warnings.map((w) => (
                <div
                  key={w.id}
                  className={`rounded-xl border p-4 flex items-start gap-3 ${
                    w.level === 'error'
                      ? 'bg-rose-50/70 dark:bg-rose-500/10 border-rose-300 dark:border-rose-500/50'
                      : 'bg-amber-50/70 dark:bg-amber-500/10 border-amber-300 dark:border-amber-500/40'
                  }`}
                >
                  <AlertTriangle
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      w.level === 'error'
                        ? 'text-rose-700 dark:text-rose-400'
                        : 'text-amber-700 dark:text-amber-400'
                    }`}
                  />
                  <div className="space-y-0.5">
                    <div
                      className={`text-xs font-semibold ${
                        w.level === 'error'
                          ? 'text-rose-800 dark:text-rose-300'
                          : 'text-amber-900 dark:text-amber-300'
                      }`}
                    >
                      {w.title}
                    </div>
                    <p className="text-xs text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
                      {w.detail}
                    </p>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Optional 2-Step Serial Dilution Helper */}
          {result.valid && result.serialDilution && (
            <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-cyan-600/40 dark:border-cyan-500/40 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Beaker className="w-4 h-4 text-cyan-700 dark:text-cyan-400" />
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  1:10 Working Serial Dilution Helper (Improves Volumetric Precision)
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                {result.serialDilution.neededBecause}
              </p>
              <ol className="text-xs text-slate-700 dark:text-[#CBD5E1] space-y-1.5 list-decimal list-inside font-mono-tabular">
                <li>
                  Transfer{' '}
                  <strong className="text-slate-900 dark:text-[#F1F5F9]">
                    {formatPrecision(result.serialDilution.stockTransferMl, 2)} mL ({formatPrecision(result.serialDilution.stockTransferUl, 0)} µL)
                  </strong>{' '}
                  of primary stock into a sterile secondary vial.
                </li>
                <li>
                  Add{' '}
                  <strong className="text-slate-900 dark:text-[#F1F5F9]">
                    {formatPrecision(result.serialDilution.secondaryDiluentMl, 2)} mL
                  </strong>{' '}
                  of compatible diluent (total working stock = {formatPrecision(result.serialDilution.secondaryTotalMl, 2)} mL at{' '}
                  {formatPrecision(result.serialDilution.secondaryConcentrationMcgPerMl, 2)} µg/mL).
                </li>
                <li>
                  Draw{' '}
                  <strong className="text-cyan-700 dark:text-cyan-400">
                    {formatPrecision(result.serialDilution.finalDrawUnits, 2)} {activePreset.unitLabel} (
                    {formatPrecision(result.serialDilution.finalDrawMl, 3)} mL)
                  </strong>{' '}
                  for your {formatPrecision(result.targetDoseMcg, 1)} µg target aliquot.
                </li>
              </ol>
            </section>
          )}

          {/* Dimensional Analysis Formula Audit */}
          {result.valid && (
            <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 space-y-2.5">
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                Dimensional Analysis Formula Audit
              </h3>
              <div className="space-y-1.5 text-xs font-mono-tabular text-slate-700 dark:text-[#CBD5E1] bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] rounded-lg p-3.5">
                <div>
                  1. Effective Mass = {formatPrecision(result.nominalVialMcg, 1)} µg × {result.purityPercent}% ={' '}
                  <span className="text-slate-900 dark:text-[#F1F5F9] font-semibold">
                    {formatPrecision(result.effectiveVialMcg, 1)} µg
                  </span>
                </div>
                <div>
                  2. Concentration = {formatPrecision(result.effectiveVialMcg, 1)} µg ÷{' '}
                  {formatPrecision(result.diluentMl, 3)} mL ={' '}
                  <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                    {formatPrecision(result.concentrationMcgPerMl, 2)} µg/mL
                  </span>
                </div>
                <div>
                  3. Draw Volume = {formatPrecision(result.targetDoseMcg, 2)} µg ÷{' '}
                  {formatPrecision(result.concentrationMcgPerMl, 2)} µg/mL ={' '}
                  <span className="text-cyan-700 dark:text-cyan-400 font-semibold">
                    {formatPrecision(result.drawMl, 4)} mL ({formatPrecision(result.drawUl, 1)} µL)
                  </span>
                </div>
                <div>
                  4. Instrument Scale = {formatPrecision(result.drawMl, 4)} mL × {activePreset.unitsPerMl}{' '}
                  {activePreset.scaleType === 'volumetric' ? 'µL/mL' : 'units/mL'} ={' '}
                  <span className="text-cyan-700 dark:text-cyan-400 font-semibold">
                    {formatPrecision(result.syringeUnits, 2)} {activePreset.unitLabel}
                  </span>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Bottom Section: Quick-Reference Aliquot Table & Saved Local Presets */}
      <div className="grid min-w-0 grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 sm:gap-8 items-start">
        {/* Reference Aliquot Table */}
        <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
              Microgram-to-Volume Conversion Matrix ({effectiveCompoundName})
            </h2>
            <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
              Equivalent volumes at {formatPrecision(result.concentrationMcgPerMl, 1)} µg/mL on {activePreset.shortLabel}.
            </p>
          </div>

          {!result.valid || result.referenceRows.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-[#64748B]">
              Enter valid parameters above to populate the aliquot table.
            </p>
          ) : (
            <div className="w-full min-w-0 max-w-full overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-[#1E293B] font-mono-tabular text-slate-600 dark:text-[#94A3B8]">
                    <th className="py-2.5 pr-4 font-medium">Dose (µg)</th>
                    <th className="py-2.5 px-3 font-medium">Dose (mg)</th>
                    <th className="py-2.5 px-3 font-medium">Volume (mL)</th>
                    <th className="py-2.5 px-3 font-medium">Volume (µL)</th>
                    <th className="py-2.5 px-3 font-medium">{activePreset.unitLabel}</th>
                    <th className="py-2.5 pl-3 font-medium text-right">Aliquots/Vial</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B] font-mono-tabular">
                  {result.referenceRows.map((row) => (
                    <tr
                      key={row.doseMcg}
                      onClick={() => {
                        setTargetDoseUnit('mcg');
                        setTargetDoseValue(row.doseMcg);
                      }}
                      className={`cursor-pointer transition-colors ${
                        row.isTarget
                          ? 'bg-cyan-50 dark:bg-cyan-500/10 font-semibold'
                          : 'hover:bg-slate-50 dark:hover:bg-[#151C2C]/60'
                      }`}
                    >
                      <td className="py-2.5 pr-4 text-slate-900 dark:text-[#F1F5F9]">
                        {formatPrecision(row.doseMcg, 2)} µg{row.isTarget ? ' (Target)' : ''}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 dark:text-[#94A3B8]">
                        {formatPrecision(row.doseMcg / 1000, 4)}
                      </td>
                      <td className="py-2.5 px-3 text-slate-900 dark:text-[#F1F5F9]">
                        {formatPrecision(row.volumeMl, 4)}
                      </td>
                      <td className="py-2.5 px-3 text-slate-700 dark:text-[#CBD5E1]">
                        {formatPrecision(row.volumeUl, 1)}
                      </td>
                      <td
                        className={`py-2.5 px-3 ${
                          !row.fitsSyringe
                            ? 'text-rose-700 dark:text-rose-400'
                            : row.isTarget
                              ? 'text-cyan-700 dark:text-cyan-400'
                              : 'text-slate-900 dark:text-[#F1F5F9]'
                        }`}
                      >
                        {formatPrecision(row.syringeUnits, 2)}
                        {!row.fitsSyringe ? ' (Over)' : ''}
                      </td>
                      <td className="py-2.5 pl-3 text-right text-slate-600 dark:text-[#94A3B8]">
                        {formatPrecision(row.dosesPerVial, 1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Saved Local Calculation Presets */}
        <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
              Saved Bench Presets (Local Device)
            </h2>
            <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
              Store frequent vial/diluent configurations locally for rapid offline verification.
            </p>
          </div>

          <form onSubmit={handleSavePreset} className="flex gap-2">
            <input
              type="text"
              maxLength={80}
              value={presetLabel}
              onChange={(e) => setPresetLabel(e.target.value)}
              placeholder={`${effectiveCompoundName} ${vialMassValue}${vialMassUnit} setup...`}
              className="flex-1 min-w-0 rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-xs text-slate-900 dark:text-[#F1F5F9] placeholder-slate-400 dark:placeholder-[#64748B] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
            />
            <button
              type="submit"
              disabled={!result.valid}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-100 dark:bg-[#151C2C] border border-slate-300 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
            >
              <Save className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
              Save
            </button>
          </form>

          {savedPresets.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-[#64748B] pt-1">
              No saved presets yet. Save your active stoichiometry parameters above.
            </p>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-[#1E293B]">
              {savedPresets.map((p) => (
                <div key={p.id} className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleLoadPreset(p)}
                    className="text-left min-w-0 flex-1 group"
                  >
                    <div className="text-xs font-medium text-slate-900 dark:text-[#F1F5F9] group-hover:text-cyan-700 dark:group-hover:text-cyan-400 truncate">
                      {p.label}
                    </div>
                    <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-[#64748B]">
                      {p.vialMassValue} {p.vialMassUnit} · {p.targetDoseValue} {p.targetDoseUnit} ·{' '}
                      {SYRINGE_PRESETS[p.syringePresetId]?.shortLabel ?? p.syringePresetId}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeletePreset(p.id)}
                    aria-label={`Delete preset ${p.label}`}
                    className="p-1.5 text-slate-400 hover:text-rose-700 dark:text-[#64748B] dark:hover:text-rose-400 transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
