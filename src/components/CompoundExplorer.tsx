import React, { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Calculator, Calendar, Check, Clock, Grid3X3, Search, ShieldAlert, X } from 'lucide-react';
import { BODY_SYSTEM_META, PEPTIDE_COMPOUNDS } from '../data/peptides';
import type { PeptideCompound } from '../types/peptide';
import {
  AFFINITY_TIER_META,
  DEFAULT_MULTI_CRITERIA_FILTER,
  SELECTIVITY_META,
  filterAndSortCompounds,
  getCompoundPharmacologyMeta,
  type MultiCriteriaFilterState,
} from '../utils/compoundFilterEngine';
import {
  clearRecentDossierIds,
  loadRecentDossierIds,
  recordRecentDossierId,
  saveRecentDossierIds,
} from '../utils/recentDossiers';
import { MultiCriteriaFilterPanel } from './MultiCriteriaFilterPanel';
import { PharmacologySection } from './PharmacologySection';
import { PWAInstallButton } from './PWAInstallButton';

interface CompoundExplorerProps {
  selectedCompoundId: string;
  checkedCompoundIds: string[];
  savedCompoundIds: string[];
  onSelectCompound?: (compound: PeptideCompound) => void;
  onInspectDossier: (compound: PeptideCompound) => void;
  onOpenIn3D: (compound: PeptideCompound) => void;
  onOpenCalculator?: (compound?: PeptideCompound) => void;
  onOpenSynergyMatrix?: () => void;
  onOpenCycleCalendar?: () => void;
  onToggleInteractionCompound: (compoundId: string) => void;
  onToggleSavedCompound: (compoundId: string) => void;
  onGoToInteractions: () => void;
}

type RegulatoryFilter = 'all' | 'approved_rx' | 'investigational' | 'historical_discontinued' | 'grade_a';
type ExplorerWorkspaceMode = 'library' | 'pharmacology';

export const CompoundExplorer: React.FC<CompoundExplorerProps> = ({
  selectedCompoundId,
  checkedCompoundIds,
  savedCompoundIds,
  onSelectCompound,
  onInspectDossier,
  onOpenIn3D,
  onOpenCalculator,
  onOpenSynergyMatrix,
  onOpenCycleCalendar,
  onToggleInteractionCompound,
  onToggleSavedCompound,
  onGoToInteractions,
}) => {
  const [workspaceMode, setWorkspaceMode] = useState<ExplorerWorkspaceMode>('library');
  const [filterState, setFilterState] = useState<MultiCriteriaFilterState>(
    DEFAULT_MULTI_CRITERIA_FILTER
  );
  const [filtersExpanded, setFiltersExpanded] = useState(true);
  const [recentDossierIds, setRecentDossierIds] = useState<string[]>(() =>
    loadRecentDossierIds()
  );

  const recentCompounds = useMemo(
    () =>
      recentDossierIds
        .map((id) => PEPTIDE_COMPOUNDS.find((c) => c.id === id))
        .filter((c): c is PeptideCompound => Boolean(c)),
    [recentDossierIds]
  );

  const handleOpenDossier = (compound: PeptideCompound) => {
    setRecentDossierIds(recordRecentDossierId(compound.id));
    onInspectDossier(compound);
  };

  const handleRemoveRecent = (compoundId: string) => {
    const next = recentDossierIds.filter((id) => id !== compoundId);
    setRecentDossierIds(next);
    saveRecentDossierIds(next);
  };

  const handleClearRecent = () => {
    setRecentDossierIds([]);
    clearRecentDossierIds();
  };

  const activeCompound = useMemo(
    () => PEPTIDE_COMPOUNDS.find((c) => c.id === selectedCompoundId) ?? PEPTIDE_COMPOUNDS[0],
    [selectedCompoundId]
  );

  const filtered = useMemo(
    () => filterAndSortCompounds(PEPTIDE_COMPOUNDS, filterState),
    [filterState]
  );

  const handleResetFilters = () => {
    setFilterState(DEFAULT_MULTI_CRITERIA_FILTER);
  };

  return (
    <div className="space-y-8">
      {/* Focused Hero Header & Scope Boundary */}
      <section className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8 items-stretch border-b border-slate-200 dark:border-[#1E293B] pb-8">
        <div className="space-y-4">
          <p className="text-xs font-mono-tabular text-cyan-700 dark:text-cyan-400 font-medium">
            Educational Reference · Evidence-Graded Pharmacology &amp; Nutrition
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#F1F5F9] tracking-tight">
            Peptide Science, Safety Screening &amp; Supportive Nutrition
          </h1>
          <p className="text-base text-slate-600 dark:text-[#94A3B8] max-w-[65ch] leading-relaxed">
            Explore peer-reviewed peptide mechanisms, regulatory status, safety precautions, and practical nutrition strategies to prepare informed questions for a qualified clinician.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onGoToInteractions}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors whitespace-nowrap"
            >
              Run Interaction Screening
              <ArrowRight className="w-4 h-4" />
            </button>
            {onOpenCalculator && (
              <button
                type="button"
                onClick={() => onOpenCalculator(activeCompound)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#0F141F] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
              >
                <Calculator className="w-4 h-4 text-cyan-700 dark:text-cyan-400" />
                Reconstitution Calculator
              </button>
            )}
            {onOpenSynergyMatrix && (
              <button
                type="button"
                onClick={onOpenSynergyMatrix}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#0F141F] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
              >
                <Grid3X3 className="w-4 h-4 text-cyan-700 dark:text-cyan-400" />
                Synergy Matrix
              </button>
            )}
            {onOpenCycleCalendar && (
              <button
                type="button"
                onClick={onOpenCycleCalendar}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#0F141F] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
              >
                <Calendar className="w-4 h-4 text-cyan-700 dark:text-cyan-400" />
                Cycle Calendar
              </button>
            )}
            <PWAInstallButton />
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                Strict Educational Scope Notice
              </h2>
              <p className="text-xs text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                This resource provides scientific education, stoichiometry/reconstitution math tools, and safety screening only. It intentionally omits sourcing, prescriptions, and clinical dosing recommendations. Always consult a licensed prescriber.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-[#1E293B] text-xs">
            <div>
              <div className="text-slate-600 dark:text-[#94A3B8]">Cataloged</div>
              <div className="font-mono-tabular text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
                {PEPTIDE_COMPOUNDS.length}
              </div>
            </div>
            <div>
              <div className="text-slate-600 dark:text-[#94A3B8]">Prescription · verify local registration</div>
              <div className="font-mono-tabular text-lg font-semibold text-emerald-700 dark:text-emerald-400">
                {PEPTIDE_COMPOUNDS.filter((c) => c.regulatoryStatus === 'approved_rx').length}
              </div>
            </div>
            <div>
              <div className="text-slate-600 dark:text-[#94A3B8]">Investigational</div>
              <div className="font-mono-tabular text-lg font-semibold text-amber-700 dark:text-amber-400">
                {PEPTIDE_COMPOUNDS.filter((c) => c.regulatoryStatus === 'investigational').length}
              </div>
            </div>
            <div>
              <div className="text-slate-600 dark:text-[#94A3B8]">Historical · discontinued</div>
              <div className="font-mono-tabular text-lg font-semibold text-slate-600 dark:text-slate-300">
                {PEPTIDE_COMPOUNDS.filter((c) => c.regulatoryStatus === 'historical_discontinued').length}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workspace Mode Switcher: Compound Library vs Pharmacology */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Explorer section"
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={workspaceMode === 'library'}
            onClick={() => setWorkspaceMode('library')}
            className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              workspaceMode === 'library'
                ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
            }`}
          >
            Compound Library
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={workspaceMode === 'pharmacology'}
            onClick={() => setWorkspaceMode('pharmacology')}
            className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              workspaceMode === 'pharmacology'
                ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
            }`}
          >
            Pharmacology
          </button>
        </div>
        <div className="text-xs text-slate-600 dark:text-[#94A3B8]">
          {workspaceMode === 'pharmacology'
            ? `Active Reference: ${activeCompound.name}`
            : `${filtered.length} of ${PEPTIDE_COMPOUNDS.length} compounds shown`}
        </div>
      </section>

      {workspaceMode === 'pharmacology' ? (
        <PharmacologySection
          compound={activeCompound}
          mode="workspace"
          onSelectCompound={(c) => onSelectCompound?.(c)}
          onInspectDossier={handleOpenDossier}
          onOpenCalculator={onOpenCalculator}
        />
      ) : (
        <>
          {/* Search & Segmented Regulatory Filters */}
          <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-500 dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={filterState.searchQuery}
                onChange={(e) =>
                  setFilterState((prev) => ({ ...prev, searchQuery: e.target.value }))
                }
                placeholder="Search compounds, receptors, MoA, or Kd..."
                aria-label="Search compounds"
                className="w-full pl-10 pr-4 py-2 text-sm rounded-lg bg-white dark:bg-[#0F141F] border border-slate-300 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] placeholder-slate-400 dark:placeholder-[#64748B] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
              />
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] overflow-x-auto">
              {(
                [
                  { id: 'all', label: 'All Compounds' },
                  { id: 'approved_rx', label: 'Prescription · verify local registration' },
                  { id: 'investigational', label: 'Investigational' },
                  { id: 'grade_a', label: 'Grade A Evidence' },
                ] as { id: RegulatoryFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setFilterState((prev) => ({ ...prev, regulatoryFilter: tab.id }))
                  }
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    filterState.regulatoryFilter === tab.id
                      ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </section>

          {/* Multi-Criteria Mechanism of Action & Receptor Affinity Filter Panel */}
          <MultiCriteriaFilterPanel
            compounds={PEPTIDE_COMPOUNDS}
            filteredCount={filtered.length}
            filterState={filterState}
            isExpanded={filtersExpanded}
            onToggleExpanded={() => setFiltersExpanded((prev) => !prev)}
            onChangeFilter={setFilterState}
            onResetFilters={handleResetFilters}
          />

          {/* Recent Searches (Locally Persisted Previously Viewed Dossiers) */}
          <section
            aria-label="Recent Searches"
            className="bg-slate-50 dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-[#94A3B8] whitespace-nowrap">
                <Clock className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
                Recent Searches
              </span>

              {recentCompounds.length === 0 ? (
                <span className="text-xs text-slate-500 dark:text-[#64748B]">
                  Previously viewed peptide dossiers will appear here for quick return.
                </span>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  {recentCompounds.map((item) => (
                    <div
                      key={item.id}
                      className="inline-flex items-center rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] hover:border-cyan-600/60 dark:hover:border-cyan-500/60 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => handleOpenDossier(item)}
                        className="inline-flex items-center gap-1.5 pl-2.5 pr-2 py-1 text-xs font-medium text-slate-900 dark:text-[#F1F5F9] hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors whitespace-nowrap"
                      >
                        <span
                          className={`text-[10px] ${
                            item.regulatoryStatus === 'approved_rx'
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-amber-700 dark:text-amber-400'
                          }`}
                          aria-hidden="true"
                        >
                          {item.regulatoryStatus === 'approved_rx' ? '●' : item.regulatoryStatus === 'historical_discontinued' ? '◌' : '▲'}
                        </span>
                        {item.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveRecent(item.id)}
                        aria-label={`Remove ${item.name} from recent searches`}
                        className="pr-2 pl-1 py-1 text-slate-500 hover:text-slate-900 dark:text-[#64748B] dark:hover:text-[#F1F5F9] transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {recentCompounds.length > 0 && (
              <button
                type="button"
                onClick={handleClearRecent}
                className="text-xs text-slate-600 hover:text-slate-900 dark:text-[#64748B] dark:hover:text-[#CBD5E1] transition-colors whitespace-nowrap"
              >
                Clear
              </button>
            )}
          </section>

          {/* Compound Grid (Single-Elevation Flat Cards, Zero-Pill Metadata) */}
      {filtered.length === 0 ? (
        <div className="bg-slate-50 dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-10 text-center space-y-3">
          <p className="text-sm font-medium text-slate-900 dark:text-[#F1F5F9]">No matching compounds found</p>
          <p className="text-xs text-slate-600 dark:text-[#94A3B8] max-w-md mx-auto">
            No cataloged peptides satisfy all currently selected mechanism of action, affinity tier, and receptor constraints.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((compound) => {
            const isSelected = compound.id === selectedCompoundId;
            const inChecker = checkedCompoundIds.includes(compound.id);
            const isSaved = savedCompoundIds.includes(compound.id);
            const pharmaMeta = getCompoundPharmacologyMeta(compound);
            const affinityMeta = AFFINITY_TIER_META[pharmaMeta.affinityTier];
            const selectivityMeta = SELECTIVITY_META[pharmaMeta.selectivity];

            return (
              <article
                key={compound.id}
                className={`bg-white dark:bg-[#0F141F] border rounded-xl p-6 flex flex-col justify-between gap-5 transition-colors ${
                  isSelected
                    ? 'border-cyan-600 dark:border-cyan-500/70'
                    : 'border-slate-200 hover:border-slate-400 dark:border-[#1E293B] dark:hover:border-[#334155]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
                        {compound.name}
                      </h3>
                      <div className="text-xs text-slate-600 dark:text-[#94A3B8] mt-1">
                        {compound.pharmacologicalClass}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSavedCompound(compound.id)}
                      aria-label={isSaved ? `Remove ${compound.name} bookmark` : `Bookmark ${compound.name}`}
                      className={`p-2 rounded-lg border transition-colors shrink-0 ${
                        isSaved
                          ? 'border-cyan-600/60 text-cyan-700 bg-cyan-50 dark:border-cyan-500/50 dark:text-cyan-400 dark:bg-cyan-500/10'
                          : 'border-slate-200 text-slate-500 hover:text-slate-900 dark:border-[#1E293B] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Clean unboxed typographic metadata with separator */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono-tabular">
                    <span
                      className={
                        compound.regulatoryStatus === 'approved_rx' ? 'text-emerald-700 dark:text-emerald-400 font-medium' : compound.regulatoryStatus === 'historical_discontinued' ? 'text-slate-600 dark:text-slate-300 font-medium' : 'text-amber-700 dark:text-amber-400 font-medium'
                      }
                    >
                      {compound.regulatoryStatus === 'approved_rx' ? '● Prescription · verify local registration' : compound.regulatoryStatus === 'historical_discontinued' ? '◌ Historical product · discontinued' : '▲ Investigational / Unapproved'}
                    </span>
                    <span className="text-slate-400 dark:text-[#475569]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-slate-900 dark:text-[#F1F5F9] font-medium">
                      Evidence Grade {compound.evidenceGrade}
                    </span>
                    <span className="text-slate-400 dark:text-[#475569]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-slate-600 dark:text-[#94A3B8]">{compound.aminoAcidCount} aa</span>
                    <span className="text-slate-400 dark:text-[#475569]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-slate-600 dark:text-[#94A3B8]">
                      {compound.molecularWeightDa.toFixed(1)} Da
                    </span>
                  </div>

                  <p className="text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
                    {compound.plainLanguageOverview}
                  </p>

                  {/* Mechanism & Receptor Affinity Telemetry Lines */}
                  <div className="pt-2.5 border-t border-slate-100 dark:border-[#1E293B]/70 space-y-1 text-xs">
                    <div className="text-slate-700 dark:text-[#CBD5E1]">
                      <span className="text-slate-500 dark:text-[#64748B]">MoA:</span>{' '}
                      {pharmaMeta.primaryMoaLabel}
                    </div>
                    <div className="font-mono-tabular text-cyan-800 dark:text-cyan-300">
                      <span className="text-slate-500 dark:text-[#64748B]">Affinity:</span>{' '}
                      {affinityMeta.label} ({affinityMeta.rangeLabel}) · {pharmaMeta.affinityBenchmarkLabel}
                    </div>
                    <div className="text-slate-600 dark:text-[#94A3B8]">
                      Receptors: {compound.primaryReceptors.join(' / ')} · {selectivityMeta.label} · Systems:{' '}
                      {compound.targetSystems.map((s) => BODY_SYSTEM_META[s].label).join(', ')}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenDossier(compound)}
                      className="px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-100 dark:bg-[#151C2C] border border-slate-300 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 hover:text-cyan-800 dark:hover:border-cyan-500/60 dark:hover:text-cyan-300 transition-colors whitespace-nowrap"
                    >
                      Evidence Dossier
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenIn3D(compound)}
                      className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] hover:border-slate-400 dark:hover:border-[#334155] transition-colors whitespace-nowrap"
                    >
                      3D Lab View
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleInteractionCompound(compound.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                      inChecker
                        ? 'border-cyan-600/60 bg-cyan-50 text-cyan-800 dark:border-cyan-500/60 dark:bg-cyan-500/10 dark:text-cyan-300'
                        : 'border-slate-300 dark:border-[#1E293B] text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    {inChecker && <Check className="w-3.5 h-3.5" />}
                    {inChecker ? 'In Safety Check' : 'Add to Safety Check'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
        </>
      )}
    </div>
  );
};
