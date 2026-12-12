import React, { useMemo } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { BODY_SYSTEM_META } from '../data/peptides';
import type { BodySystemId, PeptideCompound } from '../types/peptide';
import {
  AFFINITY_TIER_META,
  DEFAULT_MULTI_CRITERIA_FILTER,
  MECHANISM_META,
  RECEPTOR_FAMILY_META,
  RESEARCH_FILTER_PRESETS,
  SELECTIVITY_META,
  countActiveCriteria,
  extractAvailableReceptors,
  getCompoundPharmacologyMeta,
  type AffinityTierId,
  type CompoundSortOption,
  type MechanismCategoryId,
  type MultiCriteriaFilterState,
  type ReceptorFamilyId,
  type ReceptorSelectivityId,
} from '../utils/compoundFilterEngine';

interface MultiCriteriaFilterPanelProps {
  compounds: PeptideCompound[];
  filteredCount: number;
  filterState: MultiCriteriaFilterState;
  isExpanded: boolean;
  onToggleExpanded: () => void;
  onChangeFilter: (updater: (prev: MultiCriteriaFilterState) => MultiCriteriaFilterState) => void;
  onResetFilters: () => void;
}

const MECHANISM_ORDER: MechanismCategoryId[] = [
  'gpcr_agonist',
  'poly_receptor',
  'gpcr_inhibitory',
  'incretin_metabolic',
  'somatotropic_axis',
  'melanocortin_neuroendocrine',
  'tissue_vascular_bone',
  'immunomodulatory_antimicrobial',
  'cns_neuropeptide',
  'indirect_pathway',
];

const AFFINITY_TIER_ORDER: AffinityTierId[] = [
  'picomolar',
  'sub_nanomolar',
  'nanomolar',
  'micromolar',
  'indirect_non_canonical',
];

const SELECTIVITY_ORDER: ReceptorSelectivityId[] = [
  'selective',
  'poly_agonist',
  'multi_subtype',
  'indirect_pleiotropic',
];

const BODY_SYSTEM_ORDER: BodySystemId[] = [
  'hypothalamus_cns',
  'gi_pancreas',
  'endocrine_pituitary',
  'musculoskeletal',
  'vascular_endothelium',
];

const POTENCY_CEILING_OPTIONS: { value: number | null; label: string }[] = [
  { value: null, label: 'Any' },
  { value: 0.1, label: '≤ 0.1 nM' },
  { value: 1, label: '≤ 1 nM' },
  { value: 10, label: '≤ 10 nM' },
  { value: 100, label: '≤ 100 nM' },
  { value: 5000, label: '≤ 5 µM' },
];

function toggleArrayItem<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

export const MultiCriteriaFilterPanel: React.FC<MultiCriteriaFilterPanelProps> = ({
  compounds,
  filteredCount,
  filterState,
  isExpanded,
  onToggleExpanded,
  onChangeFilter,
  onResetFilters,
}) => {
  const activeCount = useMemo(() => countActiveCriteria(filterState), [filterState]);
  const availableReceptors = useMemo(
    () => extractAvailableReceptors(compounds),
    [compounds]
  );

  // Catalog-wide counts for each facet to guide multi-criteria narrowing
  const facetCounts = useMemo(() => {
    const mech = new Map<MechanismCategoryId, number>();
    const tier = new Map<AffinityTierId, number>();
    const sel = new Map<ReceptorSelectivityId, number>();
    const sys = new Map<BodySystemId, number>();

    for (const c of compounds) {
      const meta = getCompoundPharmacologyMeta(c);
      for (const m of meta.mechanisms) {
        mech.set(m, (mech.get(m) ?? 0) + 1);
      }
      tier.set(meta.affinityTier, (tier.get(meta.affinityTier) ?? 0) + 1);
      sel.set(meta.selectivity, (sel.get(meta.selectivity) ?? 0) + 1);
      for (const s of c.targetSystems) {
        sys.set(s, (sys.get(s) ?? 0) + 1);
      }
    }
    return { mech, tier, sel, sys };
  }, [compounds]);

  const applyPreset = (presetPatch: Partial<MultiCriteriaFilterState>) => {
    onChangeFilter((prev) => ({
      ...DEFAULT_MULTI_CRITERIA_FILTER,
      searchQuery: prev.searchQuery,
      regulatoryFilter: prev.regulatoryFilter,
      ...presetPatch,
    }));
  };

  return (
    <section
      aria-label="Mechanism of action and receptor affinity filters"
      className="bg-slate-50 dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl transition-colors"
    >
      {/* Top Toolbar: Expand/Collapse, Sort Order, Quick Count, Reset */}
      <div className="px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-expanded={isExpanded}
            onClick={onToggleExpanded}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-900 dark:text-[#F1F5F9] hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors whitespace-nowrap"
          >
            <SlidersHorizontal className="w-4 h-4 text-cyan-700 dark:text-cyan-400 shrink-0" />
            <span>Mechanism &amp; Receptor Affinity Filters</span>
            {activeCount > 0 && (
              <span className="font-mono-tabular text-xs text-cyan-700 dark:text-cyan-400 font-semibold">
                ({activeCount} active)
              </span>
            )}
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 text-slate-500 dark:text-[#94A3B8]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-500 dark:text-[#94A3B8]" />
            )}
          </button>

          <span className="text-slate-300 dark:text-[#334155] hidden sm:inline" aria-hidden="true">
            |
          </span>

          <span className="text-xs font-mono-tabular text-slate-600 dark:text-[#94A3B8]">
            {filteredCount} / {compounds.length} matching
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-[#94A3B8]">
            <span className="whitespace-nowrap">Sort by</span>
            <select
              aria-label="Sort filtered compounds"
              value={filterState.sortBy}
              onChange={(e) =>
                onChangeFilter((prev) => ({
                  ...prev,
                  sortBy: e.target.value as CompoundSortOption,
                }))
              }
              className="px-2.5 py-1.5 text-xs rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
            >
              <option value="catalog">Catalog Order</option>
              <option value="affinity_desc">Highest Receptor Affinity (EC50 / Ki)</option>
              <option value="evidence_desc">Highest Evidence Grade (A → D)</option>
              <option value="mw_asc">Molecular Weight (Lowest first)</option>
              <option value="mw_desc">Molecular Weight (Highest first)</option>
            </select>
          </label>

          {activeCount > 0 && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#07090E] text-slate-700 dark:text-[#CBD5E1] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Multi-Criteria Matrix */}
      {isExpanded && (
        <div className="border-t border-slate-200 dark:border-[#1E293B] px-4 sm:px-5 py-5 space-y-5">
          {/* Quick Research Screening Presets */}
          <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-slate-200 dark:border-[#1E293B]">
            <span className="text-xs font-medium text-slate-600 dark:text-[#94A3B8] mr-1 whitespace-nowrap">
              Quick Screening Profiles:
            </span>
            {RESEARCH_FILTER_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                title={preset.description}
                onClick={() => applyPreset(preset.patch)}
                className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#07090E] text-slate-700 dark:text-[#CBD5E1] hover:border-cyan-600 hover:text-cyan-800 dark:hover:border-cyan-500/60 dark:hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* 3-Column Multi-Criteria Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Column 1: Mechanism of Action (Multi-Select + AND/OR Logic) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  01. Mechanism of Action
                </h3>
                <div
                  role="group"
                  aria-label="Mechanism matching logic"
                  className="inline-flex items-center p-0.5 rounded-md bg-slate-200/70 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B]"
                >
                  <button
                    type="button"
                    aria-pressed={filterState.mechanismMatchMode === 'any'}
                    onClick={() =>
                      onChangeFilter((prev) => ({ ...prev, mechanismMatchMode: 'any' }))
                    }
                    className={`px-2 py-0.5 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                      filterState.mechanismMatchMode === 'any'
                        ? 'bg-white text-cyan-800 shadow-xs dark:bg-[#151C2C] dark:text-cyan-400'
                        : 'text-slate-600 dark:text-[#94A3B8]'
                    }`}
                  >
                    Match Any
                  </button>
                  <button
                    type="button"
                    aria-pressed={filterState.mechanismMatchMode === 'all'}
                    onClick={() =>
                      onChangeFilter((prev) => ({ ...prev, mechanismMatchMode: 'all' }))
                    }
                    className={`px-2 py-0.5 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                      filterState.mechanismMatchMode === 'all'
                        ? 'bg-white text-cyan-800 shadow-xs dark:bg-[#151C2C] dark:text-cyan-400'
                        : 'text-slate-600 dark:text-[#94A3B8]'
                    }`}
                  >
                    Match All
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {MECHANISM_ORDER.map((mechId) => {
                  const active = filterState.mechanisms.includes(mechId);
                  const count = facetCounts.mech.get(mechId) ?? 0;
                  return (
                    <button
                      key={mechId}
                      type="button"
                      aria-pressed={active}
                      title={MECHANISM_META[mechId].description}
                      onClick={() =>
                        onChangeFilter((prev) => ({
                          ...prev,
                          mechanisms: toggleArrayItem(prev.mechanisms, mechId),
                        }))
                      }
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-lg border transition-colors whitespace-nowrap ${
                        active
                          ? 'border-cyan-600 bg-cyan-50 text-cyan-900 font-medium dark:border-cyan-500/70 dark:bg-cyan-500/15 dark:text-cyan-300'
                          : 'border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#07090E] text-slate-700 dark:text-[#CBD5E1] hover:border-slate-400 dark:hover:border-[#334155]'
                      }`}
                    >
                      <span>{MECHANISM_META[mechId].shortLabel}</span>
                      <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-[#64748B]">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Receptor Affinity Tiers & Potency Ceiling */}
            <div className="space-y-3 lg:border-l lg:border-slate-200 lg:dark:border-[#1E293B] lg:pl-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  02. Receptor Affinity &amp; Potency
                </h3>
                <span className="text-[11px] font-mono-tabular text-slate-500 dark:text-[#64748B]">
                  EC50 / Ki / Kd
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {AFFINITY_TIER_ORDER.map((tierId) => {
                  const active = filterState.affinityTiers.includes(tierId);
                  const count = facetCounts.tier.get(tierId) ?? 0;
                  const meta = AFFINITY_TIER_META[tierId];
                  return (
                    <button
                      key={tierId}
                      type="button"
                      aria-pressed={active}
                      title={meta.description}
                      onClick={() =>
                        onChangeFilter((prev) => ({
                          ...prev,
                          affinityTiers: toggleArrayItem(prev.affinityTiers, tierId),
                        }))
                      }
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-lg border transition-colors whitespace-nowrap ${
                        active
                          ? 'border-cyan-600 bg-cyan-50 text-cyan-900 font-medium dark:border-cyan-500/70 dark:bg-cyan-500/15 dark:text-cyan-300'
                          : 'border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#07090E] text-slate-700 dark:text-[#CBD5E1] hover:border-slate-400 dark:hover:border-[#334155]'
                      }`}
                    >
                      <span>{meta.label}</span>
                      <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-[#94A3B8]">
                        {meta.rangeLabel} · {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Potency Ceiling Selector */}
              <div className="pt-1 space-y-2">
                <div className="text-xs text-slate-600 dark:text-[#94A3B8]">
                  Maximum Potency Threshold (nM):
                </div>
                <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-slate-200/60 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B]">
                  {POTENCY_CEILING_OPTIONS.map((opt) => {
                    const isSelected = filterState.maxPotencyNm === opt.value;
                    return (
                      <button
                        key={String(opt.value)}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          onChangeFilter((prev) => ({ ...prev, maxPotencyNm: opt.value }))
                        }
                        className={`px-2 py-1 text-[11px] font-mono-tabular font-medium rounded transition-colors whitespace-nowrap ${
                          isSelected
                            ? 'bg-white text-cyan-800 shadow-xs dark:bg-[#151C2C] dark:text-cyan-400'
                            : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                {filterState.maxPotencyNm !== null && (
                  <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-[#CBD5E1] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filterState.includeIndirectWithPotencyCap}
                      onChange={(e) =>
                        onChangeFilter((prev) => ({
                          ...prev,
                          includeIndirectWithPotencyCap: e.target.checked,
                        }))
                      }
                      className="rounded border-slate-300 dark:border-[#334155] text-cyan-700 focus:ring-cyan-600"
                    />
                    <span>Also include indirect / uncloned pathways</span>
                  </label>
                )}
              </div>
            </div>

            {/* Column 3: Target Receptor Family, Specific Receptor, Selectivity & Body System */}
            <div className="space-y-3 lg:border-l lg:border-slate-200 lg:dark:border-[#1E293B] lg:pl-6">
              <h3 className="text-xs font-semibold text-slate-900 dark:text-[#F1F5F9]">
                03. Receptor Target &amp; Selectivity
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                <label className="block space-y-1">
                  <span className="text-[11px] text-slate-600 dark:text-[#94A3B8]">
                    Receptor Family
                  </span>
                  <select
                    aria-label="Filter by receptor family"
                    value={filterState.receptorFamily}
                    onChange={(e) =>
                      onChangeFilter((prev) => ({
                        ...prev,
                        receptorFamily: e.target.value as ReceptorFamilyId,
                      }))
                    }
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
                  >
                    {(Object.keys(RECEPTOR_FAMILY_META) as ReceptorFamilyId[]).map((rf) => (
                      <option key={rf} value={rf}>
                        {RECEPTOR_FAMILY_META[rf].label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] text-slate-600 dark:text-[#94A3B8]">
                    Specific Receptor / Target
                  </span>
                  <select
                    aria-label="Filter by specific receptor target"
                    value={filterState.receptorQuery}
                    onChange={(e) =>
                      onChangeFilter((prev) => ({
                        ...prev,
                        receptorQuery: e.target.value,
                      }))
                    }
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
                  >
                    <option value="">All Specific Receptors</option>
                    {availableReceptors.map((rec) => (
                      <option key={rec} value={rec}>
                        {rec}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] text-slate-600 dark:text-[#94A3B8]">
                  Receptor Selectivity Profile:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SELECTIVITY_ORDER.map((selId) => {
                    const active = filterState.selectivities.includes(selId);
                    const count = facetCounts.sel.get(selId) ?? 0;
                    return (
                      <button
                        key={selId}
                        type="button"
                        aria-pressed={active}
                        title={SELECTIVITY_META[selId].description}
                        onClick={() =>
                          onChangeFilter((prev) => ({
                            ...prev,
                            selectivities: toggleArrayItem(prev.selectivities, selId),
                          }))
                        }
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-lg border transition-colors whitespace-nowrap ${
                          active
                            ? 'border-cyan-600 bg-cyan-50 text-cyan-900 font-medium dark:border-cyan-500/70 dark:bg-cyan-500/15 dark:text-cyan-300'
                            : 'border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#07090E] text-slate-700 dark:text-[#CBD5E1] hover:border-slate-400 dark:hover:border-[#334155]'
                        }`}
                      >
                        <span>{SELECTIVITY_META[selId].label}</span>
                        <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-[#64748B]">
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Target Body Systems Row */}
          <div className="pt-4 border-t border-slate-200 dark:border-[#1E293B] flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-600 dark:text-[#94A3B8] mr-1 whitespace-nowrap">
              Target Organ Systems:
            </span>
            {BODY_SYSTEM_ORDER.map((sysId) => {
              const active = filterState.targetSystems.includes(sysId);
              const count = facetCounts.sys.get(sysId) ?? 0;
              return (
                <button
                  key={sysId}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    onChangeFilter((prev) => ({
                      ...prev,
                      targetSystems: toggleArrayItem(prev.targetSystems, sysId),
                    }))
                  }
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-lg border transition-colors whitespace-nowrap ${
                    active
                      ? 'border-cyan-600 bg-cyan-50 text-cyan-900 font-medium dark:border-cyan-500/70 dark:bg-cyan-500/15 dark:text-cyan-300'
                      : 'border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#07090E] text-slate-700 dark:text-[#CBD5E1] hover:border-slate-400 dark:hover:border-[#334155]'
                  }`}
                >
                  <span>{BODY_SYSTEM_META[sysId].label}</span>
                  <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-[#64748B]">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Active Removable Filter Summary Strip (Always visible when filters are active, even if panel collapsed) */}
      {activeCount > 0 && (
        <div className="border-t border-slate-200 dark:border-[#1E293B] px-4 sm:px-5 py-2.5 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-600 dark:text-[#94A3B8] font-medium whitespace-nowrap">
            Active Criteria:
          </span>

          {filterState.mechanisms.map((m) => (
            <button
              key={`active-mech-${m}`}
              type="button"
              onClick={() =>
                onChangeFilter((prev) => ({
                  ...prev,
                  mechanisms: prev.mechanisms.filter((x) => x !== m),
                }))
              }
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white dark:bg-[#07090E] border border-cyan-600/50 dark:border-cyan-500/50 text-cyan-900 dark:text-cyan-300 hover:border-rose-500 transition-colors whitespace-nowrap"
            >
              <span>MoA: {MECHANISM_META[m].shortLabel}</span>
              <X className="w-3 h-3" />
            </button>
          ))}

          {filterState.affinityTiers.map((t) => (
            <button
              key={`active-tier-${t}`}
              type="button"
              onClick={() =>
                onChangeFilter((prev) => ({
                  ...prev,
                  affinityTiers: prev.affinityTiers.filter((x) => x !== t),
                }))
              }
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white dark:bg-[#07090E] border border-cyan-600/50 dark:border-cyan-500/50 text-cyan-900 dark:text-cyan-300 hover:border-rose-500 transition-colors whitespace-nowrap"
            >
              <span>Affinity: {AFFINITY_TIER_META[t].label}</span>
              <X className="w-3 h-3" />
            </button>
          ))}

          {filterState.maxPotencyNm !== null && (
            <button
              type="button"
              onClick={() =>
                onChangeFilter((prev) => ({ ...prev, maxPotencyNm: null }))
              }
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white dark:bg-[#07090E] border border-cyan-600/50 dark:border-cyan-500/50 text-cyan-900 dark:text-cyan-300 hover:border-rose-500 transition-colors whitespace-nowrap font-mono-tabular"
            >
              <span>Potency ≤ {filterState.maxPotencyNm} nM</span>
              <X className="w-3 h-3" />
            </button>
          )}

          {filterState.receptorFamily !== 'all' && (
            <button
              type="button"
              onClick={() =>
                onChangeFilter((prev) => ({ ...prev, receptorFamily: 'all' }))
              }
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white dark:bg-[#07090E] border border-cyan-600/50 dark:border-cyan-500/50 text-cyan-900 dark:text-cyan-300 hover:border-rose-500 transition-colors whitespace-nowrap"
            >
              <span>Family: {RECEPTOR_FAMILY_META[filterState.receptorFamily].label}</span>
              <X className="w-3 h-3" />
            </button>
          )}

          {filterState.receptorQuery && (
            <button
              type="button"
              onClick={() =>
                onChangeFilter((prev) => ({ ...prev, receptorQuery: '' }))
              }
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white dark:bg-[#07090E] border border-cyan-600/50 dark:border-cyan-500/50 text-cyan-900 dark:text-cyan-300 hover:border-rose-500 transition-colors whitespace-nowrap"
            >
              <span>Receptor: {filterState.receptorQuery}</span>
              <X className="w-3 h-3" />
            </button>
          )}

          {filterState.selectivities.map((s) => (
            <button
              key={`active-sel-${s}`}
              type="button"
              onClick={() =>
                onChangeFilter((prev) => ({
                  ...prev,
                  selectivities: prev.selectivities.filter((x) => x !== s),
                }))
              }
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white dark:bg-[#07090E] border border-cyan-600/50 dark:border-cyan-500/50 text-cyan-900 dark:text-cyan-300 hover:border-rose-500 transition-colors whitespace-nowrap"
            >
              <span>Selectivity: {SELECTIVITY_META[s].label}</span>
              <X className="w-3 h-3" />
            </button>
          ))}

          {filterState.targetSystems.map((sys) => (
            <button
              key={`active-sys-${sys}`}
              type="button"
              onClick={() =>
                onChangeFilter((prev) => ({
                  ...prev,
                  targetSystems: prev.targetSystems.filter((x) => x !== sys),
                }))
              }
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white dark:bg-[#07090E] border border-cyan-600/50 dark:border-cyan-500/50 text-cyan-900 dark:text-cyan-300 hover:border-rose-500 transition-colors whitespace-nowrap"
            >
              <span>System: {BODY_SYSTEM_META[sys].label}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
