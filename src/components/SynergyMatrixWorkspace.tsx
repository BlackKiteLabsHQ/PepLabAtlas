import React, { useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  FlaskConical,
  Grid3X3,
  Layers,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { PEPTIDE_COMPOUNDS } from '../data/peptides';
import {
  CURATED_STACK_SCENARIOS,
  TIER_META,
  classifyCompoundPk,
  evaluateStackProfile,
  evaluateSynergyPair,
  type CompoundPkClassification,
  type SynergyCompatibilityTier,
} from '../rules/synergyMatrixEngine';
import type { PeptideCompound } from '../types/peptide';
import { StackPkCurveChart } from './StackPkCurveChart';

interface SynergyMatrixWorkspaceProps {
  selectedCompoundIds: string[];
  onSetSelectedCompoundIds: (ids: string[]) => void;
  onInspectDossier: (compound: PeptideCompound) => void;
  onGoToInteractions: () => void;
  onOpenCycleCalendar?: () => void;
  onPrepareBrief: () => void;
}

type MatrixViewMode = 'stack' | 'matrix';
type FamilyFilter = 'all' | CompoundPkClassification['pathwayFamily'];

const FAMILY_LABELS: Record<FamilyFilter, string> = {
  all: 'All Pathways',
  incretin_metabolic: 'Incretin & Metabolic',
  gh_anabolic: 'GH & Anabolic Axis',
  tissue_immune: 'Tissue & Immune',
  cns_neuroendocrine: 'CNS & Neuroendocrine',
};

function getTierBadgeClasses(tier: SynergyCompatibilityTier): string {
  switch (tier) {
    case 'contraindicated':
      return 'bg-rose-50 text-rose-800 border-rose-300 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/50';
    case 'redundant_antagonistic':
      return 'bg-amber-50 text-amber-900 border-amber-300 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/50';
    case 'caution_overlap':
      return 'bg-yellow-50 text-yellow-900 border-yellow-300 dark:bg-amber-400/10 dark:text-amber-200 dark:border-amber-400/40';
    case 'insufficient_combination_evidence':
      return 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-500/15 dark:text-slate-300 dark:border-slate-500/40';
  }
}

function getMatrixCellClasses(tier: SynergyCompatibilityTier, selected: boolean): string {
  const ring = selected ? 'ring-2 ring-cyan-600 dark:ring-cyan-400 z-10 relative' : '';
  switch (tier) {
    case 'contraindicated':
      return `bg-rose-100 text-rose-800 hover:bg-rose-200 dark:bg-rose-500/25 dark:text-rose-200 dark:hover:bg-rose-500/35 ${ring}`;
    case 'redundant_antagonistic':
      return `bg-amber-100 text-amber-900 hover:bg-amber-200 dark:bg-amber-500/20 dark:text-amber-200 dark:hover:bg-amber-500/30 ${ring}`;
    case 'caution_overlap':
      return `bg-yellow-50 text-yellow-900 hover:bg-yellow-100 dark:bg-amber-400/10 dark:text-amber-200 dark:hover:bg-amber-400/20 ${ring}`;
    case 'insufficient_combination_evidence':
      return `bg-slate-100 text-slate-800 hover:bg-slate-200 dark:bg-slate-500/15 dark:text-slate-300 dark:hover:bg-slate-500/25 ${ring}`;
  }
}

function shortAbbrev(name: string): string {
  const clean = name.split('(')[0].trim();
  if (clean.length <= 7) return clean;
  return `${clean.slice(0, 6)}…`;
}

export const SynergyMatrixWorkspace: React.FC<SynergyMatrixWorkspaceProps> = ({
  selectedCompoundIds,
  onSetSelectedCompoundIds,
  onInspectDossier,
  onGoToInteractions,
  onOpenCycleCalendar,
  onPrepareBrief,
}) => {
  const [viewMode, setViewMode] = useState<MatrixViewMode>('stack');
  const [familyFilter, setFamilyFilter] = useState<FamilyFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedPairIds, setInspectedPairIds] = useState<[string, string]>(() => [
    'semaglutide',
    'cagrilintide',
  ]);

  // Ensure a meaningful default stack of at least 2 compounds if user only had 0 or 1 selected
  const activeStackIds = useMemo(() => {
    if (selectedCompoundIds.length >= 2) return selectedCompoundIds.slice(0, 6);
    if (selectedCompoundIds.length === 1) {
      const first = selectedCompoundIds[0];
      const partner = first === 'semaglutide' ? 'cagrilintide' : 'semaglutide';
      return [first, partner];
    }
    return ['semaglutide', 'cagrilintide'];
  }, [selectedCompoundIds]);

  const stackEvaluation = useMemo(
    () => evaluateStackProfile(activeStackIds),
    [activeStackIds]
  );

  const filteredCompounds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PEPTIDE_COMPOUNDS.filter((c) => {
      const pk = classifyCompoundPk(c);
      if (familyFilter !== 'all' && pk.pathwayFamily !== familyFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.pharmacologicalClass.toLowerCase().includes(q) ||
        c.primaryReceptors.some((r) => r.toLowerCase().includes(q))
      );
    });
  }, [familyFilter, searchQuery]);

  const matrixCompounds = useMemo(() => {
    return PEPTIDE_COMPOUNDS.filter((c) => {
      if (familyFilter === 'all') return true;
      return classifyCompoundPk(c).pathwayFamily === familyFilter;
    });
  }, [familyFilter]);

  const inspectedPair = useMemo(() => {
    const cA = PEPTIDE_COMPOUNDS.find((c) => c.id === inspectedPairIds[0]) ?? PEPTIDE_COMPOUNDS[0];
    const cB = PEPTIDE_COMPOUNDS.find((c) => c.id === inspectedPairIds[1]) ?? PEPTIDE_COMPOUNDS[1];
    return evaluateSynergyPair(cA, cB);
  }, [inspectedPairIds]);

  const handleToggleCompound = (id: string) => {
    const exists = activeStackIds.includes(id);
    if (exists) {
      if (activeStackIds.length <= 1) return;
      onSetSelectedCompoundIds(activeStackIds.filter((x) => x !== id));
    } else {
      if (activeStackIds.length >= 6) return;
      onSetSelectedCompoundIds([...activeStackIds, id]);
    }
  };

  const overallMeta = TIER_META[stackEvaluation.overallTier];

  return (
    <div className="min-w-0 max-w-full space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-[#1E293B] pb-6">
        <div className="space-y-2">
          <p className="text-xs font-mono-tabular text-cyan-700 dark:text-cyan-400 font-medium">
            Pathway Orthogonality &amp; Pharmacokinetic Synchrony
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F1F5F9]">
            Peptide Synergy &amp; Compatibility Matrix
          </h1>
          <p className="text-sm text-slate-600 dark:text-[#94A3B8] max-w-[70ch]">
            Evaluate combined half-life profiles, receptor overlap, complementary organ-system pathways, and safety monitoring burdens across multi-compound research cohorts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onGoToInteractions}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#0F141F] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
          >
            Med &amp; Condition Screening
          </button>
          {onOpenCycleCalendar && (
            <button
              type="button"
              onClick={onOpenCycleCalendar}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#0F141F] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
              Cycle Calendar
            </button>
          )}
          <button
            type="button"
            onClick={onPrepareBrief}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors whitespace-nowrap"
          >
            Export to Clinician Brief
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Educational Disclaimer */}
      <div className="bg-amber-50/70 dark:bg-[#0F141F] border border-amber-300 dark:border-amber-500/50 rounded-xl p-4 sm:p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
            Mechanistic Compatibility &amp; Safety Analysis Only
          </h2>
          <p className="text-xs text-slate-700 dark:text-[#CBD5E1] leading-relaxed max-w-[88ch]">
            Evaluating pathway orthogonality or complementary receptor signaling does not endorse combining unapproved or investigational peptides. Most experimental combinations lack controlled human Phase 2/3 safety trials. Consult a licensed physician before initiating or combining any agents.
          </p>
        </div>
      </div>

      {/* Mode Switcher + Family Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Matrix workspace mode"
          className="flex w-full max-w-full sm:w-auto flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'stack'}
            onClick={() => setViewMode('stack')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-normal text-center min-w-0 ${
              viewMode === 'stack'
                ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Stack PK &amp; Pathway Evaluator ({activeStackIds.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'matrix'}
            onClick={() => setViewMode('matrix')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-normal text-center min-w-0 ${
              viewMode === 'matrix'
                ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" />
            Full N×N Compatibility Grid ({matrixCompounds.length}×{matrixCompounds.length})
          </button>
        </div>

        {/* Pathway Family Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(Object.keys(FAMILY_LABELS) as FamilyFilter[]).map((fam) => (
            <button
              key={fam}
              type="button"
              onClick={() => setFamilyFilter(fam)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                familyFilter === fam
                  ? 'border-cyan-600 bg-cyan-50 text-cyan-800 dark:border-cyan-500/60 dark:bg-cyan-500/15 dark:text-cyan-300'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400 dark:border-[#1E293B] dark:bg-[#0F141F] dark:text-[#94A3B8]'
              }`}
            >
              {FAMILY_LABELS[fam]}
            </button>
          ))}
        </div>
      </div>

      {viewMode === 'stack' ? (
        <div className="space-y-6">
          {/* Curated Literature & Research Case Studies */}
          <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                Reference Comparison Scenarios
              </h2>
              <button
                type="button"
                onClick={() => onSetSelectedCompoundIds(['semaglutide', 'cagrilintide'])}
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-cyan-700 dark:text-[#94A3B8] dark:hover:text-cyan-400"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {CURATED_STACK_SCENARIOS.map((sc) => {
                const isSelected =
                  sc.compoundIds.length === activeStackIds.length &&
                  sc.compoundIds.every((id) => activeStackIds.includes(id));
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => onSetSelectedCompoundIds(sc.compoundIds)}
                    className={`p-3 rounded-lg border text-left transition-colors space-y-1 ${
                      isSelected
                        ? 'bg-cyan-50 border-cyan-600/70 dark:bg-cyan-500/10 dark:border-cyan-500/60'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-400 dark:bg-[#07090E] dark:border-[#1E293B] dark:hover:border-[#334155]'
                    }`}
                  >
                    <div className="text-xs font-semibold text-slate-900 dark:text-[#F1F5F9] leading-snug">
                      {sc.title}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-[#94A3B8] leading-snug">
                      {sc.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6 sm:gap-8 items-start">
            {/* Left Selector Column */}
            <section className="min-w-0 bg-slate-50 dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  Select Compounds (2–6)
                </h2>
                <span className="font-mono-tabular text-xs text-slate-600 dark:text-[#94A3B8]">
                  {activeStackIds.length} / 6 active
                </span>
              </div>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by name or receptor..."
                aria-label="Filter compounds for synergy cohort"
                className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-xs text-slate-900 dark:text-[#F1F5F9] placeholder-slate-400 dark:placeholder-[#64748B] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
              />

              <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-1">
                {filteredCompounds.map((c) => {
                  const active = activeStackIds.includes(c.id);
                  const pk = classifyCompoundPk(c);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleToggleCompound(c.id)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-left transition-colors ${
                        active
                          ? 'bg-cyan-50 border-cyan-600/70 text-slate-900 dark:bg-cyan-500/10 dark:border-cyan-500/60 dark:text-[#F1F5F9]'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 dark:bg-[#07090E] dark:border-[#1E293B] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-medium truncate">{c.name}</div>
                        <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-[#64748B] truncate">
                          {c.primaryReceptors[0]} · {pk.halfLifeBucketLabel.split('(')[0].trim()}
                        </div>
                      </div>
                      {active && <Check className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Right Analysis Column */}
            <div className="space-y-6">
              {/* Overall Compatibility Verdict Banner */}
              <section
                className={`rounded-xl border p-5 sm:p-6 space-y-3 ${getTierBadgeClasses(
                  stackEvaluation.overallTier
                )}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-xs font-mono-tabular font-semibold uppercase tracking-wide">
                      {overallMeta.code} Overall Cohort Compatibility: {overallMeta.label}
                    </div>
                    <p className="text-xs opacity-90 max-w-[75ch]">
                      {overallMeta.description}
                    </p>
                  </div>
                  <div className="text-xs font-mono-tabular text-right">
                    <div>{stackEvaluation.pairs.length} evaluated pair(s)</div>
                    <div>
                      {stackEvaluation.investigationalCount} investigational · {stackEvaluation.historicalDiscontinuedCount} historical/discontinued · {stackEvaluation.compounds.length - stackEvaluation.investigationalCount - stackEvaluation.historicalDiscontinuedCount} prescription-status records
                    </div>
                  </div>
                </div>
              </section>

              {/* Dynamic Recharts PK Plasma Concentration Curve Comparison */}
              <StackPkCurveChart
                compounds={stackEvaluation.compounds}
                onInspectDossier={onInspectDossier}
              />

              {/* Combined Pharmacokinetic Profile Table */}
              <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-cyan-700 dark:text-cyan-400" />
                    <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                      Combined Pharmacokinetic (PK) &amp; Clearance Profile
                    </h2>
                  </div>
                  {stackEvaluation.gastricDelayWarning && (
                    <span className="text-[11px] font-mono-tabular font-medium text-amber-700 dark:text-amber-400">
                      ▲ Delays Gastric Emptying
                    </span>
                  )}
                </div>

                <div className="w-full min-w-0 max-w-full overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-[#1E293B] font-mono-tabular text-slate-600 dark:text-[#94A3B8]">
                        <th className="py-2.5 pr-4 font-medium">Compound</th>
                        <th className="py-2.5 px-3 font-medium">Studied Route</th>
                        <th className="py-2.5 px-3 font-medium">Half-Life Window</th>
                        <th className="py-2.5 px-3 font-medium">Clearance Mechanism</th>
                        <th className="py-2.5 pl-3 font-medium">Primary Receptors</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B]">
                      {stackEvaluation.compounds.map((c) => {
                        const pk = classifyCompoundPk(c);
                        return (
                          <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-[#151C2C]/40">
                            <td className="py-3 pr-4 whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => onInspectDossier(c)}
                                className="font-medium text-cyan-700 hover:underline dark:text-cyan-400 text-left"
                              >
                                {c.name}
                              </button>
                              <div className="text-[11px] text-slate-500 dark:text-[#64748B]">
                                {c.regulatoryStatus === 'approved_rx' ? 'Prescription · verify local registration' : c.regulatoryStatus === 'historical_discontinued' ? 'Historical product · discontinued' : 'Investigational'}
                              </div>
                            </td>
                            <td className="py-3 px-3 font-mono-tabular text-slate-900 dark:text-[#F1F5F9] whitespace-nowrap">
                              {pk.primaryRouteSummary}
                            </td>
                            <td className="py-3 px-3 text-slate-700 dark:text-[#CBD5E1] min-w-[180px]">
                              <div className="font-mono-tabular font-medium text-slate-900 dark:text-[#F1F5F9]">
                                {pk.halfLifeBucketLabel}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-[#64748B]">
                                {c.pharmacology.halfLife}
                              </div>
                            </td>
                            <td className="py-3 px-3 text-slate-700 dark:text-[#CBD5E1] min-w-[180px]">
                              {pk.clearanceSummary}
                            </td>
                            <td className="py-3 pl-3 font-mono-tabular text-slate-900 dark:text-[#F1F5F9]">
                              {c.primaryReceptors.join(', ')}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Organ-System & Receptor Pathway Coverage */}
              <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-700 dark:text-cyan-400" />
                  <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                    Distinct vs. Overlapping Organ-System Pathways
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {stackEvaluation.systemCoverage.map((sys) => {
                    const statusLabel =
                      sys.status === 'overlapping_receptor'
                        ? '▲ Shared Receptor Overlap'
                        : sys.status === 'multi_distinct'
                          ? '● Multiple Distinct Pathways'
                          : sys.status === 'single_pathway'
                            ? '○ Single Compound Active'
                            : '— Not Targeted';
                    const statusColor =
                      sys.status === 'overlapping_receptor'
                        ? 'text-amber-700 dark:text-amber-400'
                        : sys.status === 'multi_distinct'
                          ? 'text-slate-600 dark:text-slate-300'
                          : sys.status === 'single_pathway'
                            ? 'text-cyan-700 dark:text-cyan-400'
                            : 'text-slate-400 dark:text-[#64748B]';

                    return (
                      <div
                        key={sys.systemId}
                        className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3.5 space-y-1.5"
                      >
                        <div className="text-xs font-semibold text-slate-900 dark:text-[#F1F5F9]">
                          {sys.label}
                        </div>
                        <div className={`text-[11px] font-mono-tabular font-medium ${statusColor}`}>
                          {statusLabel}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-[#94A3B8]">
                          {sys.compounds.length > 0
                            ? sys.compounds.map((c) => c.name).join(' · ')
                            : 'No active compound in current cohort'}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Receptor Saturation & Lab Monitoring Strip */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-200 dark:border-[#1E293B]">
                  <div className="space-y-1.5">
                    <div className="text-xs font-medium text-slate-900 dark:text-[#F1F5F9]">
                      Receptor Targets Engaged
                    </div>
                    <ul className="space-y-1 text-xs text-slate-600 dark:text-[#94A3B8]">
                      {stackEvaluation.receptorCounts.map((rc) => (
                        <li key={rc.receptor} className="flex items-center justify-between gap-2">
                          <span className="font-mono-tabular text-slate-900 dark:text-[#F1F5F9]">
                            {rc.receptor}
                          </span>
                          <span
                            className={`text-[11px] ${
                              rc.compounds.length > 1
                                ? 'text-rose-700 dark:text-rose-400 font-semibold'
                                : 'text-slate-500 dark:text-[#64748B]'
                            }`}
                          >
                            {rc.compounds.join(', ')}
                            {rc.compounds.length > 1 ? ' (Overlap)' : ''}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-xs font-medium text-slate-900 dark:text-[#F1F5F9]">
                      Suggested Clinician Baseline &amp; Lab Monitoring
                    </div>
                    <ul className="space-y-1 text-xs text-slate-600 dark:text-[#94A3B8] list-disc list-inside">
                      {stackEvaluation.combinedMonitoringLabs.map((lab) => (
                        <li key={lab}>{lab}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* Pairwise Compatibility Breakdown */}
              <section className="min-w-0 space-y-3">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  Pairwise Interaction &amp; Synergy Breakdown ({stackEvaluation.pairs.length})
                </h2>

                {stackEvaluation.pairs.map((pair) => (
                  <article
                    key={`${pair.compoundA.id}-${pair.compoundB.id}`}
                    className="bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                        {pair.compoundA.name} + {pair.compoundB.name}
                      </h3>
                      <span
                        className={`px-2.5 py-1 text-[11px] font-mono-tabular font-semibold rounded border ${getTierBadgeClasses(
                          pair.tier
                        )}`}
                      >
                        {pair.tierCode} {pair.tierLabel}
                      </span>
                    </div>

                    <div className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
                      {pair.pathwayRelationship}
                    </div>

                    <p className="text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
                      {pair.evidenceSummary}
                    </p>

                    <div className="pt-3 border-t border-slate-200 dark:border-[#1E293B] grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-slate-500 dark:text-[#64748B]">PK Synchrony: </span>
                        <span className="text-slate-700 dark:text-[#CBD5E1]">{pair.pkSynchronySummary}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-[#64748B]">Monitoring: </span>
                        <span className="font-mono-tabular text-slate-700 dark:text-[#CBD5E1]">
                          {pair.monitoringNotes.join(' · ')}
                        </span>
                      </div>
                    </div>

                    {pair.matchedRuleCitation && (
                      <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-[#64748B]">
                        Rule Citation: {pair.matchedRuleCitation}
                      </div>
                    )}
                  </article>
                ))}
              </section>
            </div>
          </div>
        </div>
      ) : (
        /* FULL N x N COMPATIBILITY MATRIX GRID */
        <div className="space-y-6">
          {/* Legend Bar */}
          <div className="bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 flex flex-wrap items-center gap-4 text-xs">
            <span className="font-medium text-slate-900 dark:text-[#F1F5F9]">Matrix Key:</span>
            {(Object.keys(TIER_META) as SynergyCompatibilityTier[]).map((t) => (
              <span
                key={t}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border font-mono-tabular text-[11px] font-medium ${getTierBadgeClasses(
                  t
                )}`}
              >
                <span>{TIER_META[t].code}</span>
                <span>{TIER_META[t].shortLabel}</span>
              </span>
            ))}
          </div>

          {/* Selected Pair Inspector Card */}
          <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-cyan-700 dark:text-cyan-400" />
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  Inspected Cell: {inspectedPair.compoundA.name} × {inspectedPair.compoundB.name}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2.5 py-1 text-[11px] font-mono-tabular font-semibold rounded border ${getTierBadgeClasses(
                    inspectedPair.tier
                  )}`}
                >
                  {inspectedPair.tierCode} {inspectedPair.tierLabel}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onSetSelectedCompoundIds([
                      inspectedPair.compoundA.id,
                      inspectedPair.compoundB.id,
                    ]);
                    setViewMode('stack');
                  }}
                  className="px-3 py-1 text-xs font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors"
                >
                  Analyze Pair in Stack View
                </button>
              </div>
            </div>
            <div className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
              {inspectedPair.pathwayRelationship}
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
              {inspectedPair.evidenceSummary}
            </p>
            <div className="text-xs text-slate-600 dark:text-[#94A3B8]">
              <strong className="text-slate-900 dark:text-[#F1F5F9]">PK Synchrony:</strong>{' '}
              {inspectedPair.pkSynchronySummary}
            </div>
          </section>

          {/* Interactive Matrix Table */}
          <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 sm:p-5 space-y-3">
            <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
              Click any cell in the {matrixCompounds.length}×{matrixCompounds.length} matrix to inspect pathway complementarity, receptor overlap, and pharmacokinetic synchrony above.
            </p>
            <div className="w-full min-w-0 max-w-full overflow-x-auto">
              <table className="border-collapse text-[11px] font-mono-tabular">
                <thead>
                  <tr>
                    <th className="sticky left-0 z-20 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] px-2.5 py-2 text-left text-slate-600 dark:text-[#94A3B8] min-w-[140px]">
                      Compound
                    </th>
                    {matrixCompounds.map((col) => (
                      <th
                        key={`col-${col.id}`}
                        title={col.name}
                        className="border border-slate-200 dark:border-[#1E293B] px-1.5 py-2 text-center font-medium text-slate-700 dark:text-[#CBD5E1] min-w-[54px] max-w-[64px] truncate"
                      >
                        {shortAbbrev(col.name)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {matrixCompounds.map((row) => (
                    <tr key={`row-${row.id}`}>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] px-2.5 py-1.5 text-left font-medium text-slate-900 dark:text-[#F1F5F9] whitespace-nowrap"
                      >
                        {row.name.split('(')[0].trim()}
                      </th>
                      {matrixCompounds.map((col) => {
                        if (row.id === col.id) {
                          return (
                            <td
                              key={`${row.id}-${col.id}`}
                              className="border border-slate-200 dark:border-[#1E293B] bg-slate-100 dark:bg-[#07090E] text-center text-slate-400 dark:text-[#475569] select-none"
                            >
                              —
                            </td>
                          );
                        }
                        const assessment = evaluateSynergyPair(row, col);
                        const isSelected =
                          (inspectedPairIds[0] === row.id && inspectedPairIds[1] === col.id) ||
                          (inspectedPairIds[0] === col.id && inspectedPairIds[1] === row.id);
                        return (
                          <td
                            key={`${row.id}-${col.id}`}
                            className="border border-slate-200 dark:border-[#1E293B] p-0"
                          >
                            <button
                              type="button"
                              onClick={() => setInspectedPairIds([row.id, col.id])}
                              title={`${row.name} + ${col.name}: ${assessment.tierLabel}`}
                              aria-label={`${row.name} and ${col.name}: ${assessment.tierLabel}`}
                              className={`w-full h-8 flex items-center justify-center font-semibold transition-colors ${getMatrixCellClasses(
                                assessment.tier,
                                isSelected
                              )}`}
                            >
                              {assessment.tierCode}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
