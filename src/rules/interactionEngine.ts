import {
  HEALTH_CONDITIONS,
  INTERACTION_RULES,
  MEDICATION_CLASSES,
  PEPTIDE_COMPOUNDS,
} from '../data/peptides';
import type {
  InteractionFinding,
  PeptideCompound,
  RedFlag,
  RiskSeverity,
} from '../types/peptide';

const SEVERITY_RANK: Record<RiskSeverity, number> = {
  contraindicated: 4,
  major: 3,
  moderate: 2,
  monitor: 1,
  none: 0,
};

export interface ScreeningEvaluation {
  findings: InteractionFinding[];
  highestSeverity: RiskSeverity;
  redFlags: { compoundName: string; flag: RedFlag }[];
  clinicianQuestions: string[];
  investigationalSelected: PeptideCompound[];
}

/**
 * Pure deterministic rule-based interaction & contraindication evaluator.
 * Never uses generative models for medical safety checks.
 */
export function evaluateSafetyProfile(
  compoundIds: string[],
  medicationClassIds: string[],
  conditionIds: string[]
): ScreeningEvaluation {
  const uniqueCompounds = Array.from(new Set(compoundIds));
  const uniqueMeds = Array.from(new Set(medicationClassIds));
  const uniqueConditions = Array.from(new Set(conditionIds));

  const compoundMap = new Map(PEPTIDE_COMPOUNDS.map((c) => [c.id, c]));
  const medMap = new Map(MEDICATION_CLASSES.map((m) => [m.id, m]));
  const conditionMap = new Map(HEALTH_CONDITIONS.map((c) => [c.id, c]));

  const findings: InteractionFinding[] = [];
  const seenRuleIds = new Set<string>();

  // 1. Compound <-> Compound checks
  for (let i = 0; i < uniqueCompounds.length; i++) {
    for (let j = i + 1; j < uniqueCompounds.length; j++) {
      const a = uniqueCompounds[i];
      const b = uniqueCompounds[j];
      for (const rule of INTERACTION_RULES) {
        if (
          rule.type === 'compound_compound' &&
          ((rule.compoundId === a && rule.targetId === b) ||
            (rule.compoundId === b && rule.targetId === a))
        ) {
          if (!seenRuleIds.has(rule.id)) {
            seenRuleIds.add(rule.id);
            findings.push({
              id: rule.id,
              severity: rule.severity,
              title: rule.title,
              involvedEntities: [
                compoundMap.get(a)?.name ?? a,
                compoundMap.get(b)?.name ?? b,
              ],
              mechanism: rule.mechanism,
              discussionPrompt: rule.discussionPrompt,
              citation: rule.citation,
              reviewedBy: rule.reviewedBy,
              sourceIds: rule.sourceIds,
              evidenceBasis: rule.evidenceBasis,
            });
          }
        }
      }
    }
  }

  // 2. Compound <-> Drug Class checks
  for (const cId of uniqueCompounds) {
    for (const mId of uniqueMeds) {
      for (const rule of INTERACTION_RULES) {
        if (
          rule.type === 'compound_drug' &&
          rule.compoundId === cId &&
          rule.targetId === mId &&
          !seenRuleIds.has(rule.id)
        ) {
          seenRuleIds.add(rule.id);
          findings.push({
            id: rule.id,
            severity: rule.severity,
            title: rule.title,
            involvedEntities: [
              compoundMap.get(cId)?.name ?? cId,
              medMap.get(mId)?.label ?? mId,
            ],
            mechanism: rule.mechanism,
            discussionPrompt: rule.discussionPrompt,
            citation: rule.citation,
            reviewedBy: rule.reviewedBy,
            sourceIds: rule.sourceIds,
            evidenceBasis: rule.evidenceBasis,
          });
        }
      }
    }
  }

  // 3. Compound <-> Condition checks (plus universal pregnancy/lactation & renal advisories)
  for (const cId of uniqueCompounds) {
    const compound = compoundMap.get(cId);
    for (const condId of uniqueConditions) {
      for (const rule of INTERACTION_RULES) {
        if (
          rule.type === 'compound_condition' &&
          rule.compoundId === cId &&
          rule.targetId === condId &&
          !seenRuleIds.has(rule.id)
        ) {
          seenRuleIds.add(rule.id);
          findings.push({
            id: rule.id,
            severity: rule.severity,
            title: rule.title,
            involvedEntities: [
              compound?.name ?? cId,
              conditionMap.get(condId)?.label ?? condId,
            ],
            mechanism: rule.mechanism,
            discussionPrompt: rule.discussionPrompt,
            citation: rule.citation,
            reviewedBy: rule.reviewedBy,
            sourceIds: rule.sourceIds,
            evidenceBasis: rule.evidenceBasis,
          });
        }
      }

      // Universal deterministic pregnancy/lactation rule across all peptides
      if (condId === 'pregnancy_lactation' && compound) {
        findings.push({
          id: `preg-universal-${cId}`,
          severity: 'contraindicated',
          title: 'Pregnancy / Lactation Safety Exclusion',
          involvedEntities: [
            compound.name,
            conditionMap.get(condId)?.label ?? 'Pregnancy / Lactation',
          ],
          mechanism:
            compound.regulatoryStatus === 'approved_rx'
              ? 'Prescription incretin, GHRH, and melanocortin peptides are contraindicated or not recommended during pregnancy and lactation due to fetal developmental findings or lack of safety data.'
              : 'Investigational peptides have zero controlled human reproductive or lactation safety data and must be avoided.',
          discussionPrompt:
            'Discuss pregnancy plans or breastfeeding status immediately with your OB/GYN or prescribing clinician.',
          citation: 'FDA Pregnancy & Lactation Labeling Standards',
          reviewedBy: compound.reviewedBy,
        });
      }

      // Renal impairment hydration & clearance advisory for GLP-1 / dual / triple / amylin agonists
      if (
        condId === 'renal_impairment' &&
        compound &&
        (cId === 'semaglutide' ||
          cId === 'tirzepatide' ||
          cId === 'liraglutide' ||
          cId === 'dulaglutide' ||
          cId === 'retatrutide' ||
          cId === 'cagrilintide')
      ) {
        findings.push({
          id: `renal-gi-${cId}`,
          severity: 'monitor',
          title: 'Monitor Hydration & Renal Function During GI Side Effects',
          involvedEntities: [
            compound.name,
            conditionMap.get(condId)?.label ?? 'Renal Impairment',
          ],
          mechanism:
            'While GLP-1 and amylin-class peptides do not directly injure the kidneys, severe nausea, vomiting, or reduced fluid intake can trigger volume depletion and acute kidney injury.',
          discussionPrompt:
            'Ask your nephrologist or prescriber for fluid/electrolyte targets and lab follow-up intervals.',
          citation: 'KDIGO & FDA Renal Monitoring Guidance',
          reviewedBy: compound.reviewedBy,
        });
      }
    }
  }

  // 4. Investigational compound regulatory warning
  const investigationalSelected = uniqueCompounds
    .map((id) => compoundMap.get(id))
    .filter((c): c is PeptideCompound => Boolean(c && c.regulatoryStatus === 'investigational'));

  for (const inv of investigationalSelected) {
    findings.push({
      id: `inv-regulatory-${inv.id}`,
      severity: 'major',
      title: 'Investigational / Jurisdiction-Specific Regulatory Status',
      involvedEntities: [inv.name, 'Regulatory & Purity Advisory'],
      mechanism: `${inv.regulatoryNote} U.S. FDA compounding guidance applies only to compounded preparations and does not determine registration status in other jurisdictions. Verify the exact product, formulation and indication with the relevant local regulator.`,
      discussionPrompt: `Ask your clinician about evidence-based, approved alternatives to ${inv.name} and review why human RCT safety data is lacking.`,
      citation: 'U.S. FDA guidance for compounded preparations; not a determination of local registration or global approval status.',
      sourceIds: inv.id === 'semax'
        ? ['fda-compounded-drugs-general-2026', 'fda-pcac-semax-review-2026']
        : ['fda-compounded-drugs-general-2026'],
      evidenceBasis: 'regulatory_context',
      reviewedBy: inv.reviewedBy,
    });
  }

  // Sort deterministically by severity descending, then title ascending
  findings.sort((a, b) => {
    const diff = SEVERITY_RANK[b.severity] - SEVERITY_RANK[a.severity];
    if (diff !== 0) return diff;
    return a.title.localeCompare(b.title);
  });

  const highestSeverity: RiskSeverity =
    findings.length > 0 ? findings[0].severity : 'none';

  // Gather compound-specific urgent red flags
  const redFlags: { compoundName: string; flag: RedFlag }[] = [];
  for (const cId of uniqueCompounds) {
    const compound = compoundMap.get(cId);
    if (compound) {
      for (const flag of compound.redFlags) {
        redFlags.push({ compoundName: compound.name, flag });
      }
    }
  }

  // Build deterministic clinician discussion questions
  const clinicianQuestions = new Set<string>();
  for (const f of findings) {
    clinicianQuestions.add(f.discussionPrompt);
  }
  for (const cId of uniqueCompounds) {
    const compound = compoundMap.get(cId);
    if (compound) {
      clinicianQuestions.add(
        `For ${compound.name}: What baseline labs, lean-mass/protein targets, and follow-up schedule do you recommend?`
      );
    }
  }

  return {
    findings,
    highestSeverity,
    redFlags,
    clinicianQuestions: Array.from(clinicianQuestions),
    investigationalSelected,
  };
}
