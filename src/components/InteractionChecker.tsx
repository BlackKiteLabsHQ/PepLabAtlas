import React, { useMemo } from 'react';
import { ArrowRight, Check, Grid3X3, RotateCcw, ShieldAlert } from 'lucide-react';
import { EVIDENCE_SOURCE_BY_ID } from '../data/evidenceSources';
import { sourceStatusLabel } from '../utils/evidenceProvenance';
import {
  HEALTH_CONDITIONS,
  MEDICATION_CLASSES,
  PEPTIDE_COMPOUNDS,
} from '../data/peptides';
import { evaluateSafetyProfile } from '../rules/interactionEngine';
import type { RiskSeverity } from '../types/peptide';

interface InteractionCheckerProps {
  selectedCompoundIds: string[];
  selectedMedicationIds: string[];
  selectedConditionIds: string[];
  onToggleCompound: (id: string) => void;
  onToggleMedication: (id: string) => void;
  onToggleCondition: (id: string) => void;
  onResetAll: () => void;
  onOpenSynergyMatrix?: () => void;
  onPrepareBrief: () => void;
}

const SEVERITY_META: Record<
  RiskSeverity,
  { label: string; borderClass: string; textClass: string }
> = {
  contraindicated: {
    label: '✖ Contraindicated / Avoid',
    borderClass: 'border-rose-400 dark:border-rose-500/60',
    textClass: 'text-rose-700 dark:text-rose-400',
  },
  major: {
    label: '▲ Major Caution — Discuss Before Use',
    borderClass: 'border-amber-400 dark:border-amber-500/60',
    textClass: 'text-amber-700 dark:text-amber-400',
  },
  moderate: {
    label: '▲ Moderate Overlap / Monitoring Needed',
    borderClass: 'border-amber-300 dark:border-amber-400/40',
    textClass: 'text-amber-800 dark:text-amber-300',
  },
  monitor: {
    label: '● Monitor & Confirm With Prescriber',
    borderClass: 'border-cyan-500/70 dark:border-cyan-500/50',
    textClass: 'text-cyan-700 dark:text-cyan-400',
  },
  none: {
    label: '● No Known Rule Flagged',
    borderClass: 'border-emerald-400 dark:border-emerald-500/40',
    textClass: 'text-emerald-700 dark:text-emerald-400',
  },
};

export const InteractionChecker: React.FC<InteractionCheckerProps> = ({
  selectedCompoundIds,
  selectedMedicationIds,
  selectedConditionIds,
  onToggleCompound,
  onToggleMedication,
  onToggleCondition,
  onResetAll,
  onOpenSynergyMatrix,
  onPrepareBrief,
}) => {
  const evaluation = useMemo(
    () =>
      evaluateSafetyProfile(
        selectedCompoundIds,
        selectedMedicationIds,
        selectedConditionIds
      ),
    [selectedCompoundIds, selectedMedicationIds, selectedConditionIds]
  );

  const highestMeta = SEVERITY_META[evaluation.highestSeverity];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-[#1E293B] pb-6">
        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F1F5F9]">
            Deterministic Interaction &amp; Risk Screening
          </h1>
          <p className="text-sm text-slate-600 dark:text-[#94A3B8] max-w-[68ch]">
            Select compounds, concurrent medication classes, and health considerations to surface deterministic rule-based overlap risks, contraindications, and prescriber discussion questions. This tool screens risk only and never recommends combinations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {onOpenSynergyMatrix && (
            <button
              type="button"
              onClick={onOpenSynergyMatrix}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#0F141F] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
            >
              <Grid3X3 className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
              Synergy &amp; PK Matrix
            </button>
          )}
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Clear Selection
          </button>
          <button
            type="button"
            onClick={onPrepareBrief}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors whitespace-nowrap"
          >
            Export to Clinician Brief
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-8 items-start">
        {/* Left Selection Inputs */}
        <div className="bg-slate-50 dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                1. Compounds Under Review
              </h2>
              <span className="font-mono-tabular text-xs text-slate-600 dark:text-[#94A3B8]">
                {selectedCompoundIds.length} selected
              </span>
            </div>
            <div className="space-y-1.5">
              {PEPTIDE_COMPOUNDS.map((c) => {
                const active = selectedCompoundIds.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onToggleCompound(c.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-left text-xs transition-colors ${
                      active
                        ? 'bg-cyan-50 border-cyan-600/70 text-slate-900 dark:bg-cyan-500/10 dark:border-cyan-500/60 dark:text-[#F1F5F9]'
                        : 'bg-white border-slate-200 text-slate-700 hover:text-slate-950 hover:border-slate-300 dark:bg-[#07090E] dark:border-[#1E293B] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    <span className="truncate">
                      {c.name}{' '}
                      <span className="text-slate-500 dark:text-[#64748B]">
                        ({c.regulatoryStatus === 'approved_rx' ? 'Prescription · local status varies' : c.regulatoryStatus === 'historical_discontinued' ? 'Historical · discontinued' : 'Investigational'})
                      </span>
                    </span>
                    {active && <Check className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-[#1E293B] space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                2. Concurrent Medication Classes
              </h2>
              <span className="font-mono-tabular text-xs text-slate-600 dark:text-[#94A3B8]">
                {selectedMedicationIds.length} selected
              </span>
            </div>
            <div className="space-y-1.5">
              {MEDICATION_CLASSES.map((med) => {
                const active = selectedMedicationIds.includes(med.id);
                return (
                  <button
                    key={med.id}
                    type="button"
                    onClick={() => onToggleMedication(med.id)}
                    className={`w-full flex items-start justify-between gap-2 px-3 py-2 rounded-lg border text-left transition-colors ${
                      active
                        ? 'bg-cyan-50 border-cyan-600/70 text-slate-900 dark:bg-cyan-500/10 dark:border-cyan-500/60 dark:text-[#F1F5F9]'
                        : 'bg-white border-slate-200 text-slate-700 hover:text-slate-950 hover:border-slate-300 dark:bg-[#07090E] dark:border-[#1E293B] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-medium">{med.label}</div>
                      <div className="text-[11px] text-slate-500 dark:text-[#64748B]">{med.examples}</div>
                    </div>
                    {active && <Check className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400 shrink-0 mt-0.5" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-[#1E293B] space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                3. Health Considerations
              </h2>
              <span className="font-mono-tabular text-xs text-slate-600 dark:text-[#94A3B8]">
                {selectedConditionIds.length} selected
              </span>
            </div>
            <div className="space-y-1.5">
              {HEALTH_CONDITIONS.map((cond) => {
                const active = selectedConditionIds.includes(cond.id);
                return (
                  <button
                    key={cond.id}
                    type="button"
                    onClick={() => onToggleCondition(cond.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-left text-xs transition-colors ${
                      active
                        ? 'bg-amber-50 border-amber-500/70 text-slate-900 dark:bg-amber-500/10 dark:border-amber-500/60 dark:text-[#F1F5F9]'
                        : 'bg-white border-slate-200 text-slate-700 hover:text-slate-950 hover:border-slate-300 dark:bg-[#07090E] dark:border-[#1E293B] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    <span>{cond.label}</span>
                    {active && <Check className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Deterministic Evaluation Results */}
        <div className="space-y-6">
          <div className={`bg-white dark:bg-[#0F141F] border ${highestMeta.borderClass} rounded-xl p-5 sm:p-6 space-y-2`}>
            <div className="text-xs font-mono-tabular text-slate-600 dark:text-[#94A3B8]">
              Deterministic Rule Evaluation · {selectedCompoundIds.length} Compound(s) ·{' '}
              {selectedMedicationIds.length} Medication Class(es) · {selectedConditionIds.length}{' '}
              Condition(s)
            </div>
            <div className={`font-display text-xl font-bold ${highestMeta.textClass}`}>
              {selectedCompoundIds.length === 0
                ? 'Select at least one compound to begin screening'
                : highestMeta.label}
            </div>
            <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
              Absence of a flagged rule does not prove safety. Always review your complete medication and supplement list with a licensed clinician or pharmacist.
            </p>
          </div>

          {selectedCompoundIds.length > 0 && evaluation.findings.length === 0 && (
            <div className="bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-6 space-y-2">
              <div className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                ● No Specific Overlap Rule Triggered in Current Selection
              </div>
              <p className="text-xs text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                No deterministic interaction rules matched your current compound, medication, and condition pairing. Continue reviewing compound-specific red flags and baseline labs with your prescriber.
              </p>
            </div>
          )}

          {evaluation.findings.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
                Flagged Interactions &amp; Contraindications ({evaluation.findings.length})
              </h2>
              {evaluation.findings.map((finding) => {
                const meta = SEVERITY_META[finding.severity];
                return (
                  <article
                    key={finding.id}
                    className={`bg-white dark:bg-[#0F141F] border ${meta.borderClass} rounded-xl p-5 sm:p-6 space-y-3`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`text-xs font-mono-tabular font-semibold ${meta.textClass}`}>
                        {meta.label}
                      </span>
                      <span className="text-xs font-mono-tabular text-slate-600 dark:text-[#94A3B8]">
                        {finding.involvedEntities.join(' × ')}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                      {finding.title}
                    </h3>
                    <p className="text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">{finding.mechanism}</p>
                    <div className="pt-3 border-t border-slate-200 dark:border-[#1E293B] space-y-1">
                      <div className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
                        Discuss with your prescriber:
                      </div>
                      <p className="text-xs text-slate-900 dark:text-[#F1F5F9]">{finding.discussionPrompt}</p>
                      <div className="text-[11px] text-slate-500 dark:text-[#64748B] pt-1 space-y-1">
                        <p>Evidence basis: {(finding.evidenceBasis ?? 'not yet mapped').replaceAll('_', ' ')} · {finding.citation}</p>
                        {finding.sourceIds?.length ? (
                          <div className="flex flex-wrap gap-x-3 gap-y-1">
                            {finding.sourceIds.map((sourceId) => {
                              const source = EVIDENCE_SOURCE_BY_ID[sourceId];
                              if (!source) return null;
                              return (
                                <a
                                  key={source.id}
                                  href={source.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="underline underline-offset-2 text-cyan-700 dark:text-cyan-400"
                                >
                                  {source.publisher}: {source.title}
                                  {source.sections?.length ? ` (${source.sections.join(', ')})` : ''}
                                  · {sourceStatusLabel(source.verificationStatus)}
                                  · {source.doi ? `DOI: ${source.doi}` : source.pmid ? `PMID: ${source.pmid}` : 'DOI/PMID not recorded'}
                                </a>
                              );
                            })}
                          </div>
                        ) : (
                          <p>Structured source link not yet mapped; citation requires manual verification.</p>
                        )}
                        <p>Reviewer attribution not independently verified.</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {evaluation.redFlags.length > 0 && (
            <section className="bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  Compound Red-Flag Screening Reminders
                </h2>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-[#1E293B]">
                {evaluation.redFlags.map(({ compoundName, flag }) => (
                  <div key={flag.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                      <span className="font-semibold text-rose-700 dark:text-rose-400">
                        {flag.urgency === 'urgent_evaluation'
                          ? '✖ Urgent Evaluation'
                          : '▲ Prompt Prescriber Contact'}
                      </span>
                      <span className="text-slate-600 dark:text-[#94A3B8]">{compoundName}</span>
                    </div>
                    <div className="text-sm font-medium text-slate-900 dark:text-[#F1F5F9]">{flag.symptom}</div>
                    <div className="text-xs text-slate-600 dark:text-[#94A3B8]">{flag.clinicalContext}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
