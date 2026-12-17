import React, { useMemo, useState } from 'react';
import { Activity, BookOpen, Calculator, ShieldAlert } from 'lucide-react';
import { PEPTIDE_COMPOUNDS } from '../data/peptides';
import type { PeptideCompound } from '../types/peptide';

interface PharmacologySectionProps {
  compound: PeptideCompound;
  mode?: 'dossier' | 'workspace';
  onSelectCompound?: (compound: PeptideCompound) => void;
  onInspectDossier?: (compound: PeptideCompound) => void;
  onOpenCalculator?: (compound: PeptideCompound) => void;
}

type PharmFilter = 'all' | 'approved_rx' | 'investigational';

export const PharmacologySection: React.FC<PharmacologySectionProps> = ({
  compound,
  mode = 'dossier',
  onSelectCompound,
  onInspectDossier,
  onOpenCalculator,
}) => {
  const [filter, setFilter] = useState<PharmFilter>('all');

  const filteredCompounds = useMemo(() => {
    return PEPTIDE_COMPOUNDS.filter((c) => {
      if (filter === 'approved_rx') return c.regulatoryStatus === 'approved_rx';
      if (filter === 'investigational') return c.regulatoryStatus === 'investigational';
      return true;
    });
  }, [filter]);

  const activeIsApproved = compound.regulatoryStatus === 'approved_rx';

  return (
    <section
      aria-labelledby="pharmacology-heading"
      className="space-y-6"
    >
      {/* Strong Consult Your Physician & Education-Only Disclaimer */}
      <div className="bg-amber-50/70 dark:bg-[#0F141F] border border-amber-300 dark:border-amber-500/50 rounded-xl p-4 sm:p-6 space-y-3">
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <h2
              id="pharmacology-heading"
              className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]"
            >
              Pharmacology &amp; Published Literature Parameters — Consult Your Physician
            </h2>
            <p className="text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed max-w-[75ch]">
              All dosage ranges and administration routes below are reported strictly for scientific and educational reference from FDA prescribing labels, peer-reviewed clinical trials, or preclinical animal studies. They are <strong className="text-slate-950 dark:text-[#F1F5F9] font-semibold">not</strong> medical advice, dosing instructions, or recommendations for self-administration. Consult a licensed physician before starting, modifying, or discontinuing any therapy.
            </p>
          </div>
        </div>
      </div>

      {/* Selected Compound Pharmacokinetic Detail Card */}
      <div className="bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-[#1E293B] pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
              <span className={activeIsApproved ? 'text-emerald-700 dark:text-emerald-400 font-medium' : 'text-amber-700 dark:text-amber-400 font-medium'}>
                {activeIsApproved ? '● Prescription reference · verify local registration' : compound.regulatoryStatus === 'historical_discontinued' ? '◌ Historical product · discontinued' : '▲ Investigational / Preclinical Literature Only'}
              </span>
              <span className="text-slate-400 dark:text-[#475569]">·</span>
              <span className="text-slate-600 dark:text-[#94A3B8]">Evidence Grade {compound.evidenceGrade}</span>
            </div>
            <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-[#F1F5F9]">
              {compound.name} — Pharmacokinetic &amp; Route Profile
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onOpenCalculator && (
              <button
                type="button"
                onClick={() => onOpenCalculator(compound)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors whitespace-nowrap"
              >
                <Calculator className="w-3.5 h-3.5" />
                Reconstitution Calculator
              </button>
            )}
            {mode === 'workspace' && onInspectDossier && (
              <button
                type="button"
                onClick={() => onInspectDossier(compound)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-100 dark:bg-[#151C2C] border border-slate-300 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 hover:text-cyan-800 dark:hover:border-cyan-500/60 dark:hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
                Full Evidence Dossier
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
              Published Research / Label Dosage Ranges
            </div>
            <p className="text-sm text-slate-900 dark:text-[#F1F5F9] leading-relaxed font-mono-tabular">
              {compound.pharmacology.literatureDoseRange}
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
              Administration Routes Studied
            </div>
            <p className="text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
              {compound.pharmacology.routesStudied}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-200 dark:border-[#1E293B]">
          <div className="space-y-1">
            <div className="text-xs text-slate-600 dark:text-[#94A3B8]">Reported Plasma Half-Life</div>
            <div className="text-sm font-mono-tabular font-semibold text-slate-900 dark:text-[#F1F5F9]">
              {compound.pharmacology.halfLife}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-slate-600 dark:text-[#94A3B8]">Bioavailability &amp; Absorption</div>
            <p className="text-xs text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
              {compound.pharmacology.bioavailabilityAndAbsorption}
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-slate-600 dark:text-[#94A3B8]">Metabolism &amp; Clearance</div>
            <p className="text-xs text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
              {compound.pharmacology.metabolismAndClearance}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-[#1E293B] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-900 dark:text-[#F1F5F9]">
              <Activity className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
              Prescriber Discussion Context
            </div>
            <p className="text-xs text-slate-600 dark:text-[#94A3B8] max-w-[70ch]">
              {compound.pharmacology.clinicalContextNote} Consult your physician to review whether any prescription pathway is appropriate for your medical history.
            </p>
          </div>
          <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-[#64748B] shrink-0 sm:max-w-[260px] sm:text-right">
            Source: {compound.pharmacology.sourceReference}
          </div>
        </div>
      </div>

      {/* Cross-Compound Pharmacokinetic Reference Matrix (shown in workspace mode) */}
      {mode === 'workspace' && (
        <div className="bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-0.5">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
                Comparative Literature Pharmacokinetics
              </h3>
              <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                Select any row to inspect full absorption, clearance, and physician-consultation context above.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B]">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'approved_rx', label: 'Prescription · verify local registration' },
                  { id: 'investigational', label: 'Investigational' },
                ] as { id: PharmFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    filter === tab.id
                      ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#1E293B] text-xs font-mono-tabular text-slate-600 dark:text-[#94A3B8]">
                  <th className="py-3 pr-4 font-medium">Compound</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium">Routes Studied</th>
                  <th className="py-3 px-4 font-medium">Half-Life</th>
                  <th className="py-3 pl-4 font-medium">Published Trial / Label Range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B] text-xs">
                {filteredCompounds.map((item) => {
                  const selected = item.id === compound.id;
                  const approved = item.regulatoryStatus === 'approved_rx';
                  const historical = item.regulatoryStatus === 'historical_discontinued';
                  return (
                    <tr
                      key={item.id}
                      onClick={() => onSelectCompound?.(item)}
                      className={`cursor-pointer transition-colors ${
                        selected
                          ? 'bg-cyan-50 dark:bg-cyan-500/10'
                          : 'hover:bg-slate-50 dark:hover:bg-[#151C2C]/60'
                      }`}
                    >
                      <td className="py-3.5 pr-4 font-medium text-slate-900 dark:text-[#F1F5F9] whitespace-nowrap">
                        {item.name}
                      </td>
                      <td className="py-3.5 px-4 font-mono-tabular whitespace-nowrap">
                        <span className={approved ? 'text-emerald-700 dark:text-emerald-400 font-medium' : 'text-amber-700 dark:text-amber-400 font-medium'}>
                          {approved ? '● Prescription · verify local registration' : historical ? '◌ Historical product · discontinued' : '▲ Investigational'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 dark:text-[#CBD5E1] min-w-[200px]">
                        {item.pharmacology.routesStudied}
                      </td>
                      <td className="py-3.5 px-4 font-mono-tabular text-slate-900 dark:text-[#F1F5F9] whitespace-nowrap">
                        {item.pharmacology.halfLife}
                      </td>
                      <td className="py-3.5 pl-4 text-slate-600 dark:text-[#94A3B8] min-w-[260px]">
                        {item.pharmacology.literatureDoseRange}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};
