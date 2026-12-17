import React, { useState } from 'react';
import { AlertTriangle, ArrowLeft, Atom, Calculator, Check, Clock, ShieldAlert, Utensils } from 'lucide-react';
import { getMicronutrientGuide } from '../data/nutritionGuidanceData';
import { EVIDENCE_SOURCE_BY_ID } from '../data/evidenceSources';
import { sourceStatusLabel } from '../utils/evidenceProvenance';
import { BODY_SYSTEM_META } from '../data/peptides';
import type { PeptideCompound } from '../types/peptide';
import { PharmacologySection } from './PharmacologySection';

interface CompoundDossierProps {
  compound: PeptideCompound;
  inSafetyCheck: boolean;
  onBack: () => void;
  onOpenIn3D: (compound: PeptideCompound) => void;
  onToggleSafetyCheck: (compoundId: string) => void;
  onOpenNutrition?: () => void;
  onOpenCalculator?: (compound: PeptideCompound) => void;
}

type DossierMobileTab = 'evidence' | 'nutrition' | 'pharmacology';

export const CompoundDossier: React.FC<CompoundDossierProps> = ({
  compound,
  inSafetyCheck,
  onBack,
  onOpenIn3D,
  onToggleSafetyCheck,
  onOpenNutrition,
  onOpenCalculator,
}) => {
  const [mobileTab, setMobileTab] = useState<DossierMobileTab>('evidence');

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-[#1E293B] pb-5 sm:pb-6">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-[#94A3B8] hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Explorer
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F1F5F9]">{compound.name}</h1>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono-tabular">
            <span
              className={
                compound.regulatoryStatus === 'approved_rx'
                  ? 'text-emerald-700 dark:text-emerald-400 font-medium'
                  : 'text-amber-700 dark:text-amber-400 font-medium'
              }
            >
              {compound.regulatoryStatus === 'approved_rx'
                ? '● Prescription · verify local registration'
                : '▲ Investigational / Unapproved'}
            </span>
            <span className="text-slate-400 dark:text-[#475569]">·</span>
            <span className="text-slate-900 dark:text-[#F1F5F9] font-medium">Evidence Grade {compound.evidenceGrade}</span>
            <span className="text-slate-400 dark:text-[#475569]">·</span>
            <span className="text-slate-600 dark:text-[#94A3B8]">{compound.aminoAcidCount} amino acids</span>
            <span className="text-slate-400 dark:text-[#475569]">·</span>
            <span className="text-slate-600 dark:text-[#94A3B8]">{compound.molecularWeightDa.toFixed(1)} Da</span>
            <span className="text-slate-400 dark:text-[#475569]">·</span>
            <span className="text-slate-600 dark:text-[#94A3B8]">
              Review attribution not independently verified · Record date {compound.reviewedDate}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onOpenIn3D(compound)}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-slate-100 dark:bg-[#151C2C] border border-slate-300 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
          >
            <Atom className="w-4 h-4 text-cyan-700 dark:text-cyan-400" />
            Inspect in 3D Lab
          </button>
          {onOpenCalculator && (
            <button
              type="button"
              onClick={() => onOpenCalculator(compound)}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-slate-100 dark:bg-[#151C2C] border border-slate-300 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
            >
              <Calculator className="w-4 h-4 text-cyan-700 dark:text-cyan-400" />
              Reconstitution Math
            </button>
          )}
          <button
            type="button"
            onClick={() => onToggleSafetyCheck(compound.id)}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
              inSafetyCheck
                ? 'bg-cyan-50 border-cyan-600/60 text-cyan-800 dark:bg-cyan-500/15 dark:border-cyan-500/60 dark:text-cyan-300'
                : 'bg-cyan-700 border-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:border-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400'
            }`}
          >
            {inSafetyCheck && <Check className="w-4 h-4" />}
            {inSafetyCheck ? 'Selected in Safety Checker' : 'Add to Safety Checker'}
          </button>
        </div>
      </div>

      {/* Mobile Section Toggle (reduces vertical scrolling on small viewports) */}
      <div
        role="tablist"
        aria-label="Dossier sections"
        className="md:hidden grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B]"
      >
        {(
          [
            { id: 'evidence', label: 'Evidence' },
            { id: 'nutrition', label: 'Nutrition' },
            { id: 'pharmacology', label: 'Pharmacology' },
          ] as { id: DossierMobileTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={mobileTab === tab.id}
            onClick={() => setMobileTab(tab.id)}
            className={`px-2 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap text-center ${
              mobileTab === tab.id
                ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Evidence Tab Content (Mechanism, Regulatory Profile, Literature, Safety) */}
      <div className={`space-y-6 sm:space-y-8 ${mobileTab === 'evidence' ? 'block' : 'hidden md:block'}`}>
        {/* Regulatory & Mechanism Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 sm:p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
              Mechanism of Action &amp; Sequence
            </h2>
            <p className="text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed max-w-[65ch]">
              {compound.plainLanguageOverview}
            </p>
            <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed max-w-[65ch] pt-2 border-t border-slate-200 dark:border-[#1E293B]">
              {compound.mechanismSummary}
            </p>
            <div className="pt-2 space-y-1">
              <div className="text-xs text-slate-600 dark:text-[#94A3B8]">Sequence Reference</div>
              <div className="font-mono-tabular text-xs text-cyan-800 dark:text-cyan-300 bg-slate-100 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] rounded-lg p-3 break-all">
                {compound.structureProfile.sequenceSnippet}
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 sm:p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
              Regulatory &amp; Target Profile
            </h2>
          <p className="text-xs text-slate-700 dark:text-[#CBD5E1] leading-relaxed">{compound.regulatoryNote}</p>
          <div className="pt-3 border-t border-slate-200 dark:border-[#1E293B] space-y-2">
            <div className="text-xs text-slate-600 dark:text-[#94A3B8]">Primary Receptors</div>
            <div className="text-sm font-mono-tabular text-slate-900 dark:text-[#F1F5F9]">
              {compound.primaryReceptors.join(' · ')}
            </div>
          </div>
          <div className="pt-3 border-t border-slate-200 dark:border-[#1E293B] space-y-2">
            <div className="text-xs text-slate-600 dark:text-[#94A3B8]">Target Organ Systems</div>
            <ul className="space-y-2">
              {compound.targetSystems.map((sysId) => (
                <li key={sysId} className="text-xs">
                  <div className="font-medium text-slate-900 dark:text-[#F1F5F9]">{BODY_SYSTEM_META[sysId].label}</div>
                  <div className="text-slate-600 dark:text-[#94A3B8]">{BODY_SYSTEM_META[sysId].organSummary}</div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        </div>

        {/* Clinical Evidence & Citations */}
        <section className="bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 sm:p-6 space-y-4">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
            Graded Evidence &amp; Primary Literature
          </h2>
          <p className="rounded-lg border border-amber-300/70 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
            Provenance notice: reviewer attribution is not independently verified. Source records retain their existing citations, but author metadata, exact supporting passages and access/review dates are shown only where recorded; missing details must not be assumed.
          </p>
          <div className="divide-y divide-slate-200 dark:divide-[#1E293B]">
            {compound.evidenceItems.map((ev) => (
              <div key={ev.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">{ev.studyTitle}</h3>
                  <span className="text-xs font-mono-tabular font-medium text-cyan-700 dark:text-cyan-400">
                    Grade {ev.grade} · {ev.studyType} · {ev.year}
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed max-w-[70ch]">
                  {ev.keyFinding}
                </p>
                <div className="text-xs text-slate-600 dark:text-[#94A3B8]">
                  Limitation: {ev.limitations}
                </div>
                <div className="text-xs font-mono-tabular text-slate-500 dark:text-[#64748B]">
                  Source: {ev.citation}
                </div>
                {ev.sourceIds && ev.sourceIds.length > 0 && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span className="text-slate-600 dark:text-[#94A3B8]">Linked source records:</span>
                    {ev.sourceIds.map((sourceId) => {
                      const source = EVIDENCE_SOURCE_BY_ID[sourceId];
                      if (!source) return null;
                      return (
                        <span key={source.id} className="inline-flex flex-col gap-0.5">
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`${source.applicabilityNote} ${source.certaintyRationale ?? ''}`}
                            className="text-cyan-700 dark:text-cyan-400 underline underline-offset-2 hover:text-cyan-900 dark:hover:text-cyan-300"
                          >
                            {source.title}
                          </a>
                          <span className="text-[10px] text-slate-500 dark:text-[#64748B]">
                            {source.doi ? `DOI: ${source.doi}` : source.pmid ? `PMID: ${source.pmid}` : 'DOI/PMID not recorded'}
                            {source.sourceLocation?.length ? ` · Location: ${source.sourceLocation.join(', ')}` : ' · Source location not recorded'}
                            {source.supportsClaimIds?.length ? ` · Claims: ${source.supportsClaimIds.join(', ')}` : ''}
                          </span>
                        </span>
                      );
                    })}
                    <span className="basis-full text-[11px] text-amber-700 dark:text-amber-300">
                      Source status: {sourceStatusLabel(EVIDENCE_SOURCE_BY_ID[ev.sourceIds[0]]?.verificationStatus)}. Check the original source; this registry does not retain an independent verification attestation.
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Side Effects, Contraindications, and Red Flags */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400" />
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
                Safety Profile
              </h2>
            </div>
            <div className="space-y-3">
              <div>
                <h3 className="text-xs font-medium text-slate-600 dark:text-[#94A3B8] mb-1.5">Commonly Reported</h3>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-[#CBD5E1] list-disc list-inside">
                  {compound.commonSideEffects.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="pt-3 border-t border-slate-200 dark:border-[#1E293B]">
                <h3 className="text-xs font-medium text-rose-700 dark:text-rose-400 mb-1.5">Contraindications &amp; Precautions</h3>
                <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400 mb-2">This list includes formal product-label contraindications and evidence-limited precautions. Items marked “Precaution” are not established labelled contraindications; verify the current product label and jurisdiction.</p>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-[#CBD5E1] list-disc list-inside">
                  {compound.contraindications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-rose-50/40 dark:bg-[#0F141F] border border-rose-300 dark:border-rose-500/40 rounded-xl p-4 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-700 dark:text-rose-400" />
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
                Urgent Red-Flag Symptoms
              </h2>
            </div>
            <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
              Discuss warning signs with your prescribing clinician and seek urgent medical care if any of the following occur:
            </p>
            <div className="space-y-3">
              {compound.redFlags.map((rf) => (
                <div key={rf.id} className="pt-3 border-t border-rose-200 dark:border-[#1E293B] first:border-t-0 first:pt-0 space-y-1">
                  <div className="text-xs font-mono-tabular font-semibold text-rose-700 dark:text-rose-400">
                    {rf.urgency === 'urgent_evaluation'
                      ? '✖ Urgent Medical Evaluation'
                      : '▲ Prompt Prescriber Contact'}
                  </div>
                  <div className="text-sm font-medium text-slate-900 dark:text-[#F1F5F9]">{rf.symptom}</div>
                  <div className="text-xs text-slate-600 dark:text-[#94A3B8]">{rf.clinicalContext}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Pharmacology Tab Content: Research Dosage Ranges, Routes & Physician Disclaimers */}
      <div className={mobileTab === 'pharmacology' ? 'block' : 'hidden md:block'}>
        <PharmacologySection compound={compound} mode="dossier" onOpenCalculator={onOpenCalculator} />
      </div>

      {/* Nutrition Tab Content: Supportive Nutrition & Lifestyle Guidance */}
      <section
        className={`bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 sm:p-6 space-y-6 ${
          mobileTab === 'nutrition' ? 'block' : 'hidden md:block'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-[#1E293B] pb-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
              Supportive Nutrition &amp; GI-Tolerance Guidance
            </h2>
            <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
              Educational nutrition context only — confirm individualized protein, fluid, and micronutrient targets with your physician or registered dietitian.
            </p>
          </div>
          {onOpenNutrition && (
            <button
              type="button"
              onClick={onOpenNutrition}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-100 dark:bg-[#151C2C] border border-slate-300 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 hover:text-cyan-800 dark:hover:border-cyan-500/60 dark:hover:text-cyan-300 transition-colors whitespace-nowrap"
            >
              <Utensils className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
              Open Personalized Nutrition Planner
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-slate-200 dark:border-[#1E293B] pb-5">
          <div className="space-y-1">
            <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">Protein &amp; Lean Mass</div>
            <p className="text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
              {compound.nutritionGuidance.proteinTargetNote}
            </p>
          </div>
          <div className="space-y-1">
            <div className="text-xs font-medium text-cyan-700 dark:text-cyan-400">Hydration &amp; Electrolytes</div>
            <p className="text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
              {compound.nutritionGuidance.hydrationFloorNote}
            </p>
          </div>
          <div className="space-y-1">
            <div className="text-xs font-medium text-amber-700 dark:text-amber-400">Meal Timing</div>
            <p className="text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
              {compound.nutritionGuidance.mealTimingSummary}
            </p>
          </div>
        </div>

        <div className="space-y-3 border-b border-slate-200 dark:border-[#1E293B] pb-5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-900 dark:text-[#F1F5F9]">
            <Clock className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
            Sample Daily Meal &amp; Hydration Rhythm
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {compound.nutritionGuidance.timelineWindows.map((win) => (
              <div
                key={`${win.hourLabel}-${win.phase}`}
                className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3 space-y-1"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                  <span className="font-semibold text-cyan-700 dark:text-cyan-400">{win.hourLabel}</span>
                  <span className="text-[11px] uppercase text-slate-500 dark:text-[#64748B]">
                    {win.focus.replace('_', ' ')}
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-[#F1F5F9]">{win.phase}</div>
                <p className="text-xs text-slate-600 dark:text-[#94A3B8] leading-relaxed">{win.guidance}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="text-xs font-medium text-slate-600 dark:text-[#94A3B8]">GI-Tolerance Strategies</div>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-[#CBD5E1] list-disc list-inside">
              {compound.nutritionGuidance.giToleranceTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium text-slate-600 dark:text-[#94A3B8]">
              Key Micronutrients &amp; Whole-Food Sources to Discuss
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {compound.nutritionGuidance.micronutrientFocus.map((nutrient) => {
                const info = getMicronutrientGuide(nutrient);
                return (
                  <div
                    key={nutrient}
                    className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-2.5 space-y-0.5"
                  >
                    <div className="text-xs font-mono-tabular font-semibold text-cyan-700 dark:text-cyan-400">
                      {nutrient}
                    </div>
                    <div className="text-[11px] text-slate-700 dark:text-[#CBD5E1]">{info.foodSources}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
