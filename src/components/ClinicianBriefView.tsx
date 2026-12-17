import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Download,
  FileDown,
  FileText,
  Save,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  HEALTH_CONDITIONS,
  MEDICATION_CLASSES,
  PEPTIDE_COMPOUNDS,
} from '../data/peptides';
import { useFirebase } from '../firebase/FirebaseProvider';
import {
  createClinicianBrief,
  deleteCurrentUserAccount,
  deleteClinicianBrief,
  exportUserAccountData,
} from '../firebase/userService';
import { evaluateSafetyProfile } from '../rules/interactionEngine';

interface ClinicianBriefViewProps {
  selectedCompoundIds: string[];
  selectedMedicationIds: string[];
  selectedConditionIds: string[];
}

export const ClinicianBriefView: React.FC<ClinicianBriefViewProps> = ({
  selectedCompoundIds,
  selectedMedicationIds,
  selectedConditionIds,
}) => {
  const { user, profile, briefs } = useFirebase();
  const [title, setTitle] = useState('Clinician Discussion Brief');
  const [customQuestions, setCustomQuestions] = useState('');
  const [nutritionNotes, setNutritionNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmDeleteAll, setConfirmDeleteAll] = useState(false);
  const [deletingAll, setDeletingAll] = useState(false);
  const [deletingBriefId, setDeletingBriefId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const evaluation = useMemo(
    () =>
      evaluateSafetyProfile(
        selectedCompoundIds,
        selectedMedicationIds,
        selectedConditionIds
      ),
    [selectedCompoundIds, selectedMedicationIds, selectedConditionIds]
  );

  const compounds = useMemo(
    () => PEPTIDE_COMPOUNDS.filter((c) => selectedCompoundIds.includes(c.id)),
    [selectedCompoundIds]
  );

  const medications = useMemo(
    () => MEDICATION_CLASSES.filter((m) => selectedMedicationIds.includes(m.id)),
    [selectedMedicationIds]
  );

  const conditions = useMemo(
    () => HEALTH_CONDITIONS.filter((h) => selectedConditionIds.includes(h.id)),
    [selectedConditionIds]
  );

  const redFlagEntries = useMemo(
    () =>
      compounds.flatMap((c) =>
        c.redFlags.map((rf) => ({
          compoundName: c.name,
          ...rf,
        }))
      ),
    [compounds]
  );

  const preparedDate = useMemo(
    () =>
      new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    []
  );

  const handleDownloadPdf = () => {
    const previousTitle = document.title;
    const safeSlug = title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    document.title = `${safeSlug || 'clinician-brief'}-${new Date().toISOString().slice(0, 10)}`;
    setFeedback(
      'Print layout prepared — select "Save as PDF" as the printer destination to download.'
    );
    window.print();
    window.setTimeout(() => {
      document.title = previousTitle;
    }, 500);
  };

  const buildMarkdown = () => {
    const lines: string[] = [
      `# ${title}`,
      `Prepared: ${preparedDate} · Pre-Visit Educational Clinical Discussion Brief · Not Medical Advice`,
      '',
      '## Compounds Under Discussion',
      ...(compounds.length
        ? compounds.map(
            (c) =>
              `- **${c.name}** (${c.pharmacologicalClass} · ${
                c.regulatoryStatus === 'approved_rx' ? 'Prescription · verify local registration' : c.regulatoryStatus === 'historical_discontinued' ? 'Historical product · discontinued' : 'Investigational / Unapproved'
              } · Evidence Grade ${c.evidenceGrade} · Reviewer attribution not independently verified · Record date ${c.reviewedDate})`
          )
        : ['- None selected']),
      '',
      '## Concurrent Medication Classes & Health Considerations',
      `- Medications: ${medications.length ? medications.map((m) => m.label).join(', ') : 'None selected'}`,
      `- Health Considerations: ${conditions.length ? conditions.map((c) => c.label).join(', ') : 'None selected'}`,
      '',
      `## Deterministic Interaction & Risk Findings (Highest: ${evaluation.highestSeverity.toUpperCase()})`,
      ...(evaluation.findings.length
        ? evaluation.findings.map(
            (f) => `- **[${f.severity.toUpperCase()}] ${f.title}**: ${f.mechanism} *Prompt: ${f.discussionPrompt}*`
          )
        : ['- No specific interaction rule flagged in current selection.']),
      '',
      '## Red-Flag & Urgent Symptom Summary',
      ...(redFlagEntries.length
        ? redFlagEntries.map(
            (rf) =>
              `- **[${rf.urgency === 'urgent_evaluation' ? 'URGENT EVALUATION' : 'PROMPT PRESCRIBER CONTACT'}] ${rf.compoundName} — ${rf.symptom}**: ${rf.clinicalContext}`
          )
        : ['- Select one or more compounds to populate compound-specific red-flag summaries.']),
      '',
      '## Questions Prepared for Prescriber',
      ...evaluation.clinicianQuestions.map((q) => `- ${q}`),
      ...(customQuestions.trim() ? [`- Personal Note: ${customQuestions.trim()}`] : []),
      '',
      '## Supportive Nutrition Context',
      `- Dietary Pattern: ${profile?.dietaryPattern ?? 'Balanced Whole-Food'} · Protein Target: ${profile?.proteinTargetGrams ?? 110} g/day · Hydration Target: ${profile?.hydrationTargetLiters ?? 2.5} L/day`,
      ...compounds.map(
        (c) =>
          `- **${c.name} Nutrition Focus**: ${c.nutritionGuidance.mealTimingSummary} (Micronutrients: ${c.nutritionGuidance.micronutrientFocus.join(', ')})`
      ),
      ...(nutritionNotes.trim() ? [`- Patient Notes: ${nutritionNotes.trim()}`] : []),
      '',
      '## Primary Literature Citations & Pharmacology References',
      ...(compounds.length
        ? compounds.flatMap((c) => [
            `### ${c.name} (${c.pharmacology.sourceReference})`,
            ...c.evidenceItems.map(
              (ev) => `- **${ev.studyTitle}** (Grade ${ev.grade}, ${ev.studyType}, ${ev.year}): ${ev.citation}`
            ),
          ])
        : ['- No compound citations selected.']),
    ];
    return lines.join('\n');
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([buildMarkdown()], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `clinician-brief-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveSnapshot = async () => {
    if (!user) return;
    setSaving(true);
    setFeedback(null);
    try {
      await createClinicianBrief(user.uid, {
        title,
        compoundIds: selectedCompoundIds,
        medicationClasses: selectedMedicationIds,
        conditions: selectedConditionIds,
        highestRiskLevel: evaluation.highestSeverity,
        customQuestions,
        nutritionNotes,
      });
      setFeedback('Discussion brief saved to your cloud account. Data is stored in Firebase; this app does not provide application-layer encryption.');
    } catch {
      setFeedback('Unable to save the discussion brief. Check your connection and try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleExportAllData = async () => {
    if (!user) return;
    try {
      const data = await exportUserAccountData(user.uid);
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `peptidelab-atlas-export-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setFeedback('Full account data exported as JSON.');
    } catch {
      setFeedback('Unable to export account data. Check your connection and try again.');
    }
  };

  const handleDeleteBrief = async (briefId: string) => {
    if (!user || deletingBriefId) return;
    setDeletingBriefId(briefId);
    setFeedback(null);
    try {
      await deleteClinicianBrief(user.uid, briefId);
      setFeedback('Saved discussion brief deleted.');
    } catch {
      setFeedback('Unable to delete the saved brief. Check your connection and try again.');
    } finally {
      setDeletingBriefId(null);
    }
  };

  const handleDeleteAllData = async () => {
    if (!user || deletingAll) return;
    setDeletingAll(true);
    setFeedback(null);
    try {
      await deleteCurrentUserAccount(user);
      setConfirmDeleteAll(false);
      setFeedback('Your Firebase Authentication account and all associated cloud data were deleted.');
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Account data deletion failed. No successful deletion is being reported.');
    } finally {
      setDeletingAll(false);
    }
  };

  const riskBadgeClass =
    evaluation.highestSeverity === 'contraindicated' || evaluation.highestSeverity === 'major'
      ? 'text-rose-700 border-rose-300 bg-rose-50 dark:text-rose-400 dark:border-rose-500/40 dark:bg-rose-500/10 print-severity-high print-redflag'
      : evaluation.highestSeverity === 'moderate' || evaluation.highestSeverity === 'monitor'
        ? 'text-amber-800 border-amber-300 bg-amber-50 dark:text-amber-400 dark:border-amber-500/40 dark:bg-amber-500/10 print-severity-moderate print-card'
        : 'text-emerald-700 border-emerald-300 bg-emerald-50 dark:text-emerald-400 dark:border-emerald-500/40 dark:bg-emerald-500/10 print-severity-low print-card';

  return (
    <div className="space-y-8">
      <div className="no-print flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-[#1E293B] pb-6">
        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F1F5F9]">
            Clinician Discussion Brief &amp; Data Export
          </h1>
          <p className="text-sm text-slate-600 dark:text-[#94A3B8] max-w-[68ch]">
            Compile your selected compounds, deterministic risk flags, red-flag summaries, primary citations, and nutrition context into a clinical PDF or Markdown brief for your appointment.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors whitespace-nowrap"
          >
            <FileDown className="w-3.5 h-3.5" />
            Download PDF
          </button>
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#0F141F] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Download Markdown
          </button>
          {user && (
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSaveSnapshot()}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-slate-100 dark:bg-[#151C2C] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
              {saving ? 'Saving...' : 'Save Snapshot'}
            </button>
          )}
        </div>
      </div>

      {feedback && (
        <div className="no-print bg-cyan-50 dark:bg-[#0F141F] border border-cyan-500/50 rounded-lg px-4 py-2.5 text-xs text-cyan-800 dark:text-cyan-300">
          {feedback}
        </div>
      )}

      <div className="print-grid-single grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
        {/* Printable Clinical Summary Sheet */}
        <article className="print-surface bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-6">
          <div className="no-print space-y-1.5">
            <label htmlFor="brief-title" className="text-xs text-slate-600 dark:text-[#94A3B8]">
              Brief Title
            </label>
            <input
              id="brief-title"
              type="text"
              maxLength={120}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-sm font-medium text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
            />
          </div>

          {/* Clinical Document Masthead */}
          <header className="print-avoid-break print-border border-b border-slate-200 dark:border-[#1E293B] pb-4 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="print-section-label text-[11px] font-mono-tabular font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                  Peptidelab Atlas · Clinical Pre-Visit Discussion Brief
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F1F5F9]">
                  {title || 'Clinician Discussion Brief'}
                </h2>
              </div>
              <div
                className={`px-3 py-1 rounded-md border text-[11px] font-mono-tabular font-semibold uppercase tracking-wide ${riskBadgeClass}`}
              >
                Highest Risk Flag: {evaluation.highestSeverity}
              </div>
            </div>

            <div className="print-card grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3 text-xs">
              <div>
                <div className="print-ink-muted text-[11px] text-slate-600 dark:text-[#94A3B8]">Prepared Date</div>
                <div className="print-ink-primary font-mono-tabular font-medium text-slate-900 dark:text-[#F1F5F9]">
                  {preparedDate}
                </div>
              </div>
              <div>
                <div className="print-ink-muted text-[11px] text-slate-600 dark:text-[#94A3B8]">Patient / Reader</div>
                <div className="print-ink-primary font-medium text-slate-900 dark:text-[#F1F5F9] truncate">
                  {profile?.displayName || user?.displayName || 'Self-Prepared'}
                </div>
              </div>
              <div>
                <div className="print-ink-muted text-[11px] text-slate-600 dark:text-[#94A3B8]">Compounds Reviewed</div>
                <div className="print-ink-primary font-mono-tabular font-medium text-slate-900 dark:text-[#F1F5F9]">
                  {compounds.length}
                </div>
              </div>
              <div>
                <div className="print-ink-muted text-[11px] text-slate-600 dark:text-[#94A3B8]">Document Scope</div>
                <div className="print-ink-primary font-medium text-slate-900 dark:text-[#F1F5F9]">
                  Educational Only
                </div>
              </div>
            </div>

            <p className="print-ink-muted text-[11px] text-slate-600 dark:text-[#94A3B8] leading-relaxed">
              Educational reference compiled for licensed physician or pharmacist review. Intentionally omits dosing protocols, sourcing, and administration instructions.
            </p>
          </header>

          {/* Compounds & Regulatory Status */}
          <section className="print-avoid-break space-y-2.5">
            <h3 className="print-section-label text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              1. Compounds Under Review ({compounds.length})
            </h3>
            {compounds.length === 0 ? (
              <p className="print-ink-muted text-xs text-slate-600 dark:text-[#94A3B8]">No compounds selected.</p>
            ) : (
              <div className="space-y-2">
                {compounds.map((c) => (
                  <div
                    key={c.id}
                    className="print-card rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3 text-xs space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="print-ink-primary font-semibold text-sm text-slate-900 dark:text-[#F1F5F9]">
                        {c.name}
                      </span>
                      <span className="print-ink-muted font-mono-tabular text-[11px] text-slate-600 dark:text-[#94A3B8]">
                        {c.regulatoryStatus === 'approved_rx' ? 'Prescription · verify local registration' : c.regulatoryStatus === 'historical_discontinued' ? 'Historical product · discontinued' : 'Investigational / Unapproved'}{' '}
                        · Grade {c.evidenceGrade}
                      </span>
                    </div>
                    <div className="print-ink-secondary text-slate-700 dark:text-[#CBD5E1]">
                      {c.pharmacologicalClass} · Receptors: {c.primaryReceptors.join(', ')}
                    </div>
                    <div className="print-ink-muted text-[11px] text-slate-600 dark:text-[#94A3B8]">
                      Literature Route / Range: {c.pharmacology.routesStudied} ({c.pharmacology.literatureDoseRange})
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Concurrent Medications & Health Considerations */}
          <section className="print-avoid-break print-border grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200 dark:border-[#1E293B] text-xs">
            <div>
              <div className="print-ink-muted font-medium text-slate-600 dark:text-[#94A3B8] mb-1">
                Reported Medication Classes
              </div>
              <div className="print-ink-primary text-slate-900 dark:text-[#F1F5F9]">
                {medications.length ? medications.map((m) => m.label).join(', ') : 'None selected'}
              </div>
            </div>
            <div>
              <div className="print-ink-muted font-medium text-slate-600 dark:text-[#94A3B8] mb-1">
                Reported Health Considerations
              </div>
              <div className="print-ink-primary text-slate-900 dark:text-[#F1F5F9]">
                {conditions.length ? conditions.map((c) => c.label).join(', ') : 'None selected'}
              </div>
            </div>
          </section>

          {/* Deterministic Safety & Interaction Screening */}
          <section className="print-avoid-break print-border pt-3 border-t border-slate-200 dark:border-[#1E293B] space-y-2.5">
            <h3 className="print-section-label flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              2. Deterministic Safety &amp; Interaction Flags ({evaluation.findings.length})
            </h3>
            {evaluation.findings.length === 0 ? (
              <p className="print-ink-muted text-xs text-slate-600 dark:text-[#94A3B8]">
                No automated interaction rules triggered for the current selection.
              </p>
            ) : (
              <ul className="space-y-2 text-xs">
                {evaluation.findings.map((f) => (
                  <li
                    key={f.id}
                    className={`rounded-lg border p-3 space-y-1 ${
                      f.severity === 'contraindicated' || f.severity === 'major'
                        ? 'print-redflag bg-rose-50/70 border-rose-300 dark:bg-rose-500/5 dark:border-rose-500/40'
                        : 'print-card bg-slate-50 border-slate-200 dark:bg-[#07090E] dark:border-[#1E293B]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`font-mono-tabular font-semibold ${
                          f.severity === 'contraindicated' || f.severity === 'major'
                            ? 'text-rose-700 dark:text-rose-400 print-severity-high'
                            : f.severity === 'moderate' || f.severity === 'monitor'
                              ? 'text-amber-700 dark:text-amber-400 print-severity-moderate'
                              : 'text-emerald-700 dark:text-emerald-400 print-severity-low'
                        }`}
                      >
                        [{f.severity.toUpperCase()}]
                      </span>
                      <span className="print-ink-primary font-semibold text-slate-900 dark:text-[#F1F5F9]">
                        {f.title}
                      </span>
                    </div>
                    <p className="print-ink-secondary text-slate-700 dark:text-[#CBD5E1]">{f.mechanism}</p>
                    <p className="print-ink-muted text-[11px] text-slate-600 dark:text-[#94A3B8]">
                      Clinician discussion prompt: {f.discussionPrompt}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Clear Red-Flag & Urgent Symptom Summary */}
          <section className="print-avoid-break print-border pt-3 border-t border-slate-200 dark:border-[#1E293B] space-y-2.5">
            <h3 className="print-redflag-title flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-400">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
              3. Red-Flag &amp; Urgent Symptom Summary ({redFlagEntries.length})
            </h3>
            {redFlagEntries.length === 0 ? (
              <p className="print-ink-muted text-xs text-slate-600 dark:text-[#94A3B8]">
                Select one or more compounds to summarize compound-specific red-flag warning signs.
              </p>
            ) : (
              <div className="print-redflag rounded-lg bg-rose-50/70 dark:bg-rose-500/5 border border-rose-300 dark:border-rose-500/40 p-3.5 space-y-2.5">
                <p className="print-ink-secondary text-[11px] text-slate-700 dark:text-[#CBD5E1]">
                  Review urgent warning signs and monitoring criteria with the prescribing clinician prior to initiating or modifying therapy:
                </p>
                <ul className="space-y-2 text-xs">
                  {redFlagEntries.map((rf) => (
                    <li
                      key={`${rf.compoundName}-${rf.id}`}
                      className="print-border border-t border-rose-200 dark:border-rose-500/20 pt-2 first:border-t-0 first:pt-0 space-y-0.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="print-ink-primary font-semibold text-slate-900 dark:text-[#F1F5F9]">
                          {rf.compoundName}: {rf.symptom}
                        </span>
                        <span className="print-redflag-title font-mono-tabular text-[11px] font-semibold text-rose-700 dark:text-rose-400">
                          {rf.urgency === 'urgent_evaluation'
                            ? 'URGENT EVALUATION'
                            : 'PROMPT PRESCRIBER CONTACT'}
                        </span>
                      </div>
                      <p className="print-ink-secondary text-slate-700 dark:text-[#CBD5E1]">{rf.clinicalContext}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Questions for Prescriber */}
          <section className="print-avoid-break print-border pt-3 border-t border-slate-200 dark:border-[#1E293B] space-y-2">
            <h3 className="print-section-label text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              4. Questions Prepared for Prescriber
            </h3>
            <ul className="print-ink-secondary space-y-1.5 text-xs text-slate-700 dark:text-[#CBD5E1] list-disc list-inside">
              {evaluation.clinicianQuestions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
            <div className="no-print pt-2">
              <label htmlFor="custom-questions" className="text-xs text-slate-600 dark:text-[#94A3B8] block mb-1">
                Additional Personal Questions
              </label>
              <textarea
                id="custom-questions"
                rows={3}
                maxLength={1500}
                value={customQuestions}
                onChange={(e) => setCustomQuestions(e.target.value)}
                placeholder="Add specific lab questions, symptom timelines, or alternatives to discuss..."
                className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] p-3 text-xs text-slate-900 dark:text-[#F1F5F9] placeholder-slate-400 dark:placeholder-[#64748B] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
              />
            </div>
            {customQuestions.trim() && (
              <div className="hidden print:block print-card rounded-lg border border-slate-300 p-2.5 text-xs">
                <div className="print-ink-muted text-[11px] font-semibold mb-0.5">
                  Additional Patient Questions:
                </div>
                <p className="print-ink-primary whitespace-pre-wrap">{customQuestions}</p>
              </div>
            )}
          </section>

          {/* Supportive Nutrition Context */}
          <section className="print-avoid-break print-border pt-3 border-t border-slate-200 dark:border-[#1E293B] space-y-2">
            <h3 className="print-section-label text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              5. Supportive Nutrition &amp; GI-Tolerance Context
            </h3>
            <div className="print-ink-secondary text-xs text-slate-700 dark:text-[#CBD5E1] font-mono-tabular">
              Pattern: {profile?.dietaryPattern ?? 'Balanced Whole-Food'} · Protein Target:{' '}
              {profile?.proteinTargetGrams ?? 110} g/day · Hydration Target:{' '}
              {profile?.hydrationTargetLiters ?? 2.5} L/day · GI Sensitivity:{' '}
              {profile?.giSensitivity ?? 'Moderate'}
            </div>
            {compounds.length > 0 && (
              <div className="print-card rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3 space-y-2 text-xs">
                {compounds.map((c) => (
                  <div key={`nutr-${c.id}`} className="print-border border-t border-slate-200 dark:border-[#1E293B] pt-2 first:border-t-0 first:pt-0 space-y-0.5">
                    <div className="print-ink-primary font-semibold text-slate-900 dark:text-[#F1F5F9]">
                      {c.name} Supportive Nutrition:
                    </div>
                    <p className="print-ink-secondary text-slate-700 dark:text-[#CBD5E1]">
                      {c.nutritionGuidance.mealTimingSummary}
                    </p>
                    <p className="print-ink-muted text-[11px] font-mono-tabular text-slate-600 dark:text-[#94A3B8]">
                      Micronutrient focus: {c.nutritionGuidance.micronutrientFocus.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            )}
            <div className="no-print pt-1 space-y-1.5">
              <label htmlFor="nutrition-notes" className="text-xs text-slate-600 dark:text-[#94A3B8] block">
                Nutrition &amp; GI-Tolerance Notes (Included in PDF &amp; Markdown Export)
              </label>
              <textarea
                id="nutrition-notes"
                rows={2}
                maxLength={800}
                value={nutritionNotes}
                onChange={(e) => setNutritionNotes(e.target.value)}
                placeholder="Summarize current protein, hydration, or digestive tolerance notes..."
                className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] p-3 text-xs text-slate-900 dark:text-[#F1F5F9] placeholder-slate-400 dark:placeholder-[#64748B] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
              />
            </div>
            {nutritionNotes.trim() && (
              <div className="hidden print:block print-card rounded-lg border border-slate-300 p-2.5 text-xs">
                <div className="print-ink-muted text-[11px] font-semibold mb-0.5">
                  Patient Nutrition &amp; Tolerance Notes:
                </div>
                <p className="print-ink-primary whitespace-pre-wrap">{nutritionNotes}</p>
              </div>
            )}
          </section>

          {/* Primary Literature Citations & Clinical References */}
          <section className="print-border pt-3 border-t border-slate-200 dark:border-[#1E293B] space-y-2.5">
            <h3 className="print-section-label flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              6. Primary Literature Citations &amp; Clinical References
            </h3>
            {compounds.length === 0 ? (
              <p className="print-ink-muted text-xs text-slate-600 dark:text-[#94A3B8]">
                No compounds selected for citation listing.
              </p>
            ) : (
              <div className="space-y-3">
                {compounds.map((c) => (
                  <div
                    key={c.id}
                    className="print-avoid-break print-card rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3 space-y-1.5 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="print-ink-primary font-semibold text-slate-900 dark:text-[#F1F5F9]">
                        {c.name}
                      </span>
                      <span className="print-ink-muted font-mono-tabular text-[11px] text-slate-600 dark:text-[#94A3B8]">
                        Reviewer attribution not independently verified · Record date {c.reviewedDate}
                      </span>
                    </div>
                    <div className="print-ink-muted text-[11px] font-mono-tabular text-slate-600 dark:text-[#94A3B8]">
                      Pharmacology Ref: {c.pharmacology.sourceReference}
                    </div>
                    <ul className="space-y-1 pt-1">
                      {c.evidenceItems.map((ev) => (
                        <li key={ev.id} className="print-ink-secondary text-[11px] text-slate-700 dark:text-[#CBD5E1]">
                          <span className="print-ink-primary font-medium text-slate-900 dark:text-[#F1F5F9]">
                            [{ev.grade} · {ev.year}] {ev.studyTitle}:
                          </span>{' '}
                          <span className="font-mono-tabular">{ev.citation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </section>

          <footer className="print-border print-ink-muted pt-3 border-t border-slate-200 dark:border-[#1E293B] text-[10px] font-mono-tabular text-slate-500 dark:text-[#64748B] flex flex-wrap items-center justify-between gap-2">
            <span>Peptidelab Atlas · Educational Clinical Discussion Brief</span>
            <span>Consult a licensed physician before initiating or modifying any therapy.</span>
          </footer>
        </article>

        {/* Saved Briefs & Privacy Vault */}
        <div className="no-print space-y-6">
          <section className="bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-700 dark:text-cyan-400" />
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                Saved Brief Snapshots
              </h2>
            </div>

            {user && briefs.length > 0 && (
              <p className="text-[11px] text-slate-500 dark:text-[#94A3B8]">
                Showing the latest 50 saved briefs. Export All Cloud Data includes the complete saved history.
              </p>
            )}
            {!user ? (
              <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                Sign in with Google to store dated discussion briefs and retrieve them across devices.
              </p>
            ) : briefs.length === 0 ? (
              <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                No saved snapshots yet. Click Save Snapshot to store your current summary.
              </p>
            ) : (
              <div className="divide-y divide-slate-200 dark:divide-[#1E293B]">
                {briefs.map((b) => (
                  <div key={b.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                    <div className="space-y-0.5 min-w-0">
                      <div className="text-sm font-medium text-slate-900 dark:text-[#F1F5F9] truncate">{b.title}</div>
                      <div className="text-xs font-mono-tabular text-slate-600 dark:text-[#94A3B8]">
                        {b.compoundIds.length} compounds · Risk: {b.highestRiskLevel}
                      </div>
                    </div>
                    {b.id && (
                      <button
                        type="button"
                        onClick={() => void handleDeleteBrief(b.id!)}
                        disabled={deletingBriefId === b.id}
                        aria-label={`Delete ${b.title}`}
                        aria-busy={deletingBriefId === b.id}
                        className="p-1.5 text-slate-500 hover:text-rose-700 dark:text-[#94A3B8] dark:hover:text-rose-400 transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
              Health Data Privacy &amp; Controls
            </h2>
            <p className="text-xs text-slate-600 dark:text-[#94A3B8] leading-relaxed">
              Your profile, checklists, and saved briefs are strictly isolated to your authenticated UID with zero third-party ad or analytics tracking. You may export or permanently delete your cloud data anytime.
            </p>
            {user ? (
              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => void handleExportAllData()}
                  className="w-full py-2 px-4 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-slate-100 dark:bg-[#151C2C] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors"
                >
                  Export All Cloud Data (JSON)
                </button>
                {!confirmDeleteAll ? (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteAll(true)}
                    className="w-full py-2 px-4 text-xs font-medium rounded-lg border border-rose-300 dark:border-rose-500/40 text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
                  >
                    Delete All Account Data
                  </button>
                ) : (
                  <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-300 dark:border-rose-500/50 space-y-2">
                    <p className="text-xs text-rose-800 dark:text-rose-200">
                      Permanently delete your sign-in account, profile, daily logs, and saved clinician briefs? Google will ask you to verify your identity first. This cannot be undone.
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={deletingAll}
                        onClick={() => void handleDeleteAllData()}
                        className="flex-1 py-1.5 text-xs font-medium rounded bg-rose-600 text-white hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-400"
                      >
                        {deletingAll ? 'Deleting…' : 'Confirm Delete'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteAll(false)}
                        className="flex-1 py-1.5 text-xs font-medium rounded bg-white border border-slate-300 text-slate-900 dark:border-0 dark:bg-[#151C2C] dark:text-[#F1F5F9]"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs font-mono-tabular text-slate-500 dark:text-[#64748B]">
                Guest mode — zero cloud data stored.
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
