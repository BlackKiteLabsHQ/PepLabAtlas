import { BODY_SYSTEM_META, INTERACTION_RULES, PEPTIDE_COMPOUNDS } from '../data/peptides';
import type { BodySystemId, PeptideCompound, RiskSeverity } from '../types/peptide';

export type SynergyCompatibilityTier =
  | 'contraindicated'
  | 'redundant_antagonistic'
  | 'caution_overlap'
  | 'insufficient_combination_evidence';

export type PkHalfLifeBucket = 'ultra_short' | 'short' | 'intermediate' | 'long_weekly';

export interface CompoundPkClassification {
  compoundId: string;
  halfLifeBucket: PkHalfLifeBucket;
  halfLifeBucketLabel: string;
  primaryRouteSummary: string;
  clearanceSummary: string;
  gastricSlowingEffect: boolean;
  ghIgfAxisActive: boolean;
  glycemicModulation: boolean;
  fluidElectrolyteShift: boolean;
  vascularToneEffect: boolean;
  pathwayFamily: 'incretin_metabolic' | 'gh_anabolic' | 'tissue_immune' | 'cns_neuroendocrine';
}

export interface PairwiseSynergyAssessment {
  compoundA: PeptideCompound;
  compoundB: PeptideCompound;
  tier: SynergyCompatibilityTier;
  tierLabel: string;
  tierCode: string;
  sharedReceptors: string[];
  sharedSystems: BodySystemId[];
  pkSynchronySummary: string;
  pathwayRelationship: string;
  evidenceSummary: string;
  monitoringNotes: string[];
  matchedRuleSeverity: RiskSeverity | null;
  matchedRuleCitation: string | null;
}

export interface StackEvaluationSummary {
  compounds: PeptideCompound[];
  pairs: PairwiseSynergyAssessment[];
  pkProfiles: CompoundPkClassification[];
  overallTier: SynergyCompatibilityTier;
  receptorCounts: { receptor: string; compounds: string[] }[];
  systemCoverage: {
    systemId: BodySystemId;
    label: string;
    compounds: PeptideCompound[];
    status: 'inactive' | 'single_pathway' | 'multi_distinct' | 'overlapping_receptor';
  }[];
  combinedMonitoringLabs: string[];
  gastricDelayWarning: boolean;
  investigationalCount: number;
  historicalDiscontinuedCount: number;
}

export interface CuratedStackScenario {
  id: string;
  title: string;
  subtitle: string;
  compoundIds: string[];
}

export const CURATED_STACK_SCENARIOS: CuratedStackScenario[] = [
  {
    id: 'cagri-sema-trial',
    title: 'Incretin + Amylin Co-Trial (Semaglutide + Cagrilintide)',
    subtitle: 'Distinct GLP-1R & AMY1R/3R satiety pathways with additive gastric-slowing caution.',
    compoundIds: ['semaglutide', 'cagrilintide'],
  },
  {
    id: 'incretin-ghrh-axis',
    title: 'Metabolic + Visceral/Lean Axis (Semaglutide + Tesamorelin)',
    subtitle: 'Distinct incretin vs. pituitary GHRHR pathways; contrasting weekly vs. pulsatile PK profiles.',
    compoundIds: ['semaglutide', 'tesamorelin'],
  },
  {
    id: 'tissue-matrix-preclinical',
    title: 'Preclinical Tissue Matrix (BPC-157 + TB-500 + GHK-Cu)',
    subtitle: 'Orthogonal angiogenesis, G-actin, and copper-ECM remodeling pathways (all investigational).',
    compoundIds: ['bpc157', 'tb500', 'ghk_cu'],
  },
  {
    id: 'neuro-intranasal-pair',
    title: 'Intranasal Neuropeptide Pair (Semax + Selank)',
    subtitle: 'BDNF/TrkB & melanocortin vs. tuftsin/GABAergic pathways; ultra-short nasal PK.',
    compoundIds: ['semax', 'selank'],
  },
  {
    id: 'duplicate-incretin-check',
    title: 'Duplicate Incretin Stress Check (Semaglutide + Tirzepatide)',
    subtitle: 'Demonstrates receptor saturation and contraindicated duplicate GLP-1R flagging.',
    compoundIds: ['semaglutide', 'tirzepatide'],
  },
];

const PATHWAY_FAMILY_MAP: Record<string, CompoundPkClassification['pathwayFamily']> = {
  semaglutide: 'incretin_metabolic',
  tirzepatide: 'incretin_metabolic',
  liraglutide: 'incretin_metabolic',
  dulaglutide: 'incretin_metabolic',
  retatrutide: 'incretin_metabolic',
  cagrilintide: 'incretin_metabolic',
  mots_c: 'incretin_metabolic',
  tesamorelin: 'gh_anabolic',
  cjc1295: 'gh_anabolic',
  sermorelin: 'gh_anabolic',
  ipamorelin: 'gh_anabolic',
  aod9604: 'gh_anabolic',
  teriparatide: 'gh_anabolic',
  bpc157: 'tissue_immune',
  tb500: 'tissue_immune',
  ghk_cu: 'tissue_immune',
  thymosin_alpha_1: 'tissue_immune',
  ll37: 'tissue_immune',
  kpv: 'tissue_immune',
  bremelanotide: 'cns_neuroendocrine',
  selank: 'cns_neuroendocrine',
  semax: 'cns_neuroendocrine',
  epitalon: 'cns_neuroendocrine',
  dsip: 'cns_neuroendocrine',
  oxytocin: 'cns_neuroendocrine',
  kisspeptin: 'cns_neuroendocrine',
  gonadorelin: 'cns_neuroendocrine',
  desmopressin: 'cns_neuroendocrine',
  octreotide: 'cns_neuroendocrine',
};

const TIER_RANK: Record<SynergyCompatibilityTier, number> = {
  contraindicated: 4,
  redundant_antagonistic: 3,
  caution_overlap: 2,
  insufficient_combination_evidence: 0,
};

export const TIER_META: Record<
  SynergyCompatibilityTier,
  { label: string; shortLabel: string; code: string; description: string }
> = {
  contraindicated: {
    label: 'Contraindicated / Duplicate Receptor',
    shortLabel: 'Contraindicated',
    code: '✖',
    description: 'Direct receptor duplication or contraindicated deterministic rule.',
  },
  redundant_antagonistic: {
    label: 'Redundant or Antagonistic Axis',
    shortLabel: 'Antagonistic / Major',
    code: '▲',
    description: 'Opposing endocrine mechanism, major overlap rule, or unstudied dual axis amplification.',
  },
  caution_overlap: {
    label: 'Additive / Shared System Caution',
    shortLabel: 'Caution / Overlap',
    code: '◆',
    description: 'Distinct primary receptors with additive GI slowing, hemodynamic, or fluid monitoring burden.',
  },
  insufficient_combination_evidence: {
    label: 'Insufficient Combination Evidence',
    shortLabel: 'Combination Evidence Missing',
    code: '?',
    description: 'Individual approval, distinct mechanisms, or preclinical rationale do not establish combination safety, efficacy, or clinical complementarity.',
  },
};

export function classifyCompoundPk(compound: PeptideCompound): CompoundPkClassification {
  const hl = compound.pharmacology.halfLife.toLowerCase();
  let halfLifeBucket: PkHalfLifeBucket = 'short';
  let halfLifeBucketLabel = '1–6 Hours (Short)';

  if (hl.includes('day') || hl.includes('week') || hl.includes('165') || hl.includes('116') || hl.includes('120') || hl.includes('144') || hl.includes('160')) {
    halfLifeBucket = 'long_weekly';
    halfLifeBucketLabel = '5–8 Days (Extended / Albumin-Fc)';
  } else if (hl.includes('13 hour') || hl.includes('24+ hour')) {
    halfLifeBucket = 'intermediate';
    halfLifeBucketLabel = '12–24 Hours (Daily)';
  } else if (hl.includes('minute') || hl.includes('<30') || hl.includes('<15') || hl.includes('unknown')) {
    halfLifeBucket = 'ultra_short';
    halfLifeBucketLabel = 'Minutes (<1 Hour Plasma)';
  }

  const routesLower = compound.pharmacology.routesStudied.toLowerCase();
  const routeTags: string[] = [];
  if (routesLower.includes('subcutaneous') || routesLower.includes('sc')) routeTags.push('SC');
  if (routesLower.includes('oral')) routeTags.push('Oral');
  if (routesLower.includes('intranasal') || routesLower.includes('nasal')) routeTags.push('Intranasal');
  if (routesLower.includes('topical')) routeTags.push('Topical');
  if (routesLower.includes('intravenous') || routesLower.includes('iv')) routeTags.push('IV/IM');
  const primaryRouteSummary = routeTags.length > 0 ? routeTags.join(' / ') : 'Parenteral (Studied)';

  const clearLower = compound.pharmacology.metabolismAndClearance.toLowerCase();
  let clearanceSummary = 'Proteolytic peptide cleavage';
  if (clearLower.includes('albumin') || clearLower.includes('fatty')) {
    clearanceSummary = 'Albumin-retarded proteolysis & beta-oxidation';
  } else if (clearLower.includes('renal') && clearLower.includes('unchanged')) {
    clearanceSummary = 'Substantial renal clearance (monitor eGFR)';
  } else if (clearLower.includes('renal') || clearLower.includes('kidney')) {
    clearanceSummary = 'Endopeptidase cleavage + renal elimination';
  } else if (clearLower.includes('igg4') || clearLower.includes('reticuloendothelial')) {
    clearanceSummary = 'Cellular catabolism (IgG4-Fc prolonged)';
  } else if (clearLower.includes('hepatic') || clearLower.includes('biliary')) {
    clearanceSummary = 'Hepatic / biliary + proteolytic clearance';
  }

  const gastricSlowingEffect = ['semaglutide', 'tirzepatide', 'liraglutide', 'dulaglutide', 'retatrutide', 'cagrilintide', 'octreotide'].includes(compound.id);
  const ghIgfAxisActive = ['tesamorelin', 'cjc1295', 'sermorelin', 'ipamorelin'].includes(compound.id);
  const glycemicModulation = ['semaglutide', 'tirzepatide', 'liraglutide', 'dulaglutide', 'retatrutide', 'cagrilintide', 'tesamorelin', 'cjc1295', 'sermorelin', 'ipamorelin', 'octreotide', 'mots_c'].includes(compound.id);
  const fluidElectrolyteShift = ['desmopressin', 'oxytocin', 'tesamorelin', 'cjc1295', 'sermorelin', 'ipamorelin'].includes(compound.id);
  const vascularToneEffect = ['bremelanotide', 'retatrutide', 'oxytocin', 'semax'].includes(compound.id);

  return {
    compoundId: compound.id,
    halfLifeBucket,
    halfLifeBucketLabel,
    primaryRouteSummary,
    clearanceSummary,
    gastricSlowingEffect,
    ghIgfAxisActive,
    glycemicModulation,
    fluidElectrolyteShift,
    vascularToneEffect,
    pathwayFamily: PATHWAY_FAMILY_MAP[compound.id] ?? 'tissue_immune',
  };
}

interface CuratedPairOverride {
  tier: SynergyCompatibilityTier;
  pathwayRelationship: string;
  evidenceSummary: string;
  monitoringNotes: string[];
}

const CURATED_PAIR_NOTES: Record<string, CuratedPairOverride> = {
  'cagrilintide+semaglutide': {
    tier: 'caution_overlap',
    pathwayRelationship: 'Distinct Hypothalamic Satiety (GLP-1R + AMY1R/3R) with Additive Gastric Slowing',
    evidenceSummary:
      'Co-formulated as CagriSema in Phase 1b–3 trials (Enebo et al., Lancet 2021), demonstrating additive weight/glycemic effects via distinct hindbrain/hypothalamic nuclei while requiring slow titration due to compounding nausea.',
    monitoringNotes: ['Hydration & electrolytes', 'Gastric emptying / reflux symptoms', 'HbA1c & fasting glucose'],
  },
  'semaglutide+tesamorelin': {
    tier: 'insufficient_combination_evidence',
    pathwayRelationship: 'Orthogonal Endocrine Axes (Incretin GLP-1R vs. Pituitary GHRHR / IGF-1)',
    evidenceSummary:
      'Both are FDA-approved prescription peptides targeting distinct pathways (appetite/incretin vs. pulsatile GH/visceral lipolysis) with zero direct receptor competition, though IGF-1 and insulin sensitivity require physician co-monitoring.',
    monitoringNotes: ['Serum IGF-1', 'Fasting glucose & HbA1c', 'Lean mass & resistance training adherence'],
  },
  'tesamorelin+tirzepatide': {
    tier: 'insufficient_combination_evidence',
    pathwayRelationship: 'Orthogonal Dual Incretin (GIPR/GLP-1R) + Pituitary GHRHR Axis',
    evidenceSummary:
      'Targets non-overlapping metabolic and somatotropic receptors. Weekly albumin-bound tirzepatide contrasts sharply with daily short-acting tesamorelin (~30 min peptide t1/2, 24h IGF-1 wave); clinician monitoring of glucose and IGF-1 is essential.',
    monitoringNotes: ['Serum IGF-1', 'Fasting glucose & HbA1c', 'Joint/fluid retention check'],
  },
  'bpc157+tb500': {
    tier: 'insufficient_combination_evidence',
    pathwayRelationship: 'Orthogonal Preclinical Tissue Pathways (NO/FAK-Paxillin vs. G-Actin Sequestration)',
    evidenceSummary:
      'Frequently paired in preclinical musculoskeletal models because BPC-157 modulates VEGFR2/eNOS pathways while Thymosin Beta-4 fragments sequester G-actin for cell migration; however, zero human RCT co-administration safety data exist.',
    monitoringNotes: ['Investigational status acknowledgment', 'Oncology/angiogenesis screening'],
  },
  'bpc157+ghk_cu': {
    tier: 'insufficient_combination_evidence',
    pathwayRelationship: 'Orthogonal ECM & Vascular Signaling (Pentadecapeptide vs. Copper Tripeptide)',
    evidenceSummary:
      'Preclinical studies explore distinct mechanisms (angiogenic FAK signaling vs. TGF-beta collagen remodeling); lacks controlled human combination trials.',
    monitoringNotes: ['Serum copper / ceruloplasmin if systemic', 'Investigational status acknowledgment'],
  },
  'ghk_cu+tb500': {
    tier: 'insufficient_combination_evidence',
    pathwayRelationship: 'Orthogonal Actin Migration & Collagen Remodeling Axes',
    evidenceSummary:
      'Non-overlapping preclinical targets (G-actin sequestration vs. copper-dependent ECM gene modulation); human co-administration remains unstudied.',
    monitoringNotes: ['Copper/zinc balance', 'Oncology screening'],
  },
  'selank+semax': {
    tier: 'insufficient_combination_evidence',
    pathwayRelationship: 'Distinct Intranasal Neurotrophic & Anxiolytic Pathways (BDNF/MC4 vs. Tuftsin/GABA)',
    evidenceSummary:
      'Both are Pro-Gly-Pro stabilized heptapeptides studied intranasally in regional clinical literature with ultra-short plasma half-lives; Semax targets BDNF/melanocortin signaling while Selank modulates GABAergic/enkephalin pathways.',
    monitoringNotes: ['Blood pressure / autonomic tone', 'Intranasal mucosal tolerance'],
  },
  'kpv+bpc157': {
    tier: 'insufficient_combination_evidence',
    pathwayRelationship: 'Distinct Mucosal Barrier Pathways (PepT1/NF-κB Inhibition vs. GI Nitric Oxide)',
    evidenceSummary:
      'Preclinical colitis and epithelial models investigate KPV uptake via PepT1 alongside BPC-157 vascular mucosal protection; human RCT combination data are absent.',
    monitoringNotes: ['GI symptom log', 'Investigational status acknowledgment'],
  },
  'kpv+thymosin_alpha_1': {
    tier: 'insufficient_combination_evidence',
    pathwayRelationship: 'Distinct Immune Modulation (NF-κB Downregulation vs. TLR2/9 T-Cell Priming)',
    evidenceSummary:
      'Targets different arms of immune signaling (pro-inflammatory cytokine suppression vs. dendritic/T-cell maturation) without published human combination trials.',
    monitoringNotes: ['Autoimmune / inflammatory markers', 'CBC with differential'],
  },
  'mots_c+semaglutide': {
    tier: 'insufficient_combination_evidence',
    pathwayRelationship: 'Theoretical Metabolic Complement (AMPK / Mitochondrial vs. Incretin GLP-1R)',
    evidenceSummary:
      'Preclinical AMPK/folate-AICAR pathways differ from incretin receptors, though MOTS-c lacks human pharmacokinetic or safety trial clearance alongside prescription GLP-1 therapy.',
    monitoringNotes: ['Fasting glucose / hypoglycemia watch', 'Investigational status acknowledgment'],
  },
};

function pairKey(aId: string, bId: string): string {
  return [aId, bId].sort().join('+');
}

export function evaluateSynergyPair(
  compoundA: PeptideCompound,
  compoundB: PeptideCompound
): PairwiseSynergyAssessment {
  const pkA = classifyCompoundPk(compoundA);
  const pkB = classifyCompoundPk(compoundB);

  const sharedReceptors = compoundA.primaryReceptors.filter((r) =>
    compoundB.primaryReceptors.some((rb) => rb.toLowerCase() === r.toLowerCase())
  );
  const sharedSystems = compoundA.targetSystems.filter((s) =>
    compoundB.targetSystems.includes(s)
  );

  // Check deterministic interaction rule
  const matchedRule = INTERACTION_RULES.find(
    (r) =>
      r.type === 'compound_compound' &&
      ((r.compoundId === compoundA.id && r.targetId === compoundB.id) ||
        (r.compoundId === compoundB.id && r.targetId === compoundA.id))
  );

  const curated = CURATED_PAIR_NOTES[pairKey(compoundA.id, compoundB.id)];

  // Determine tier
  let tier: SynergyCompatibilityTier;
  if (matchedRule?.severity === 'contraindicated') {
    tier = 'contraindicated';
  } else if (matchedRule?.severity === 'major' || sharedReceptors.length > 0) {
    tier = 'redundant_antagonistic';
  } else if (
    matchedRule?.severity === 'moderate' ||
    matchedRule?.severity === 'monitor' ||
    (pkA.gastricSlowingEffect && pkB.gastricSlowingEffect) ||
    (pkA.fluidElectrolyteShift && pkB.fluidElectrolyteShift) ||
    (pkA.ghIgfAxisActive && pkB.ghIgfAxisActive)
  ) {
    tier = 'caution_overlap';
  } else {
    // Curated mechanistic notes and individual product approvals do not establish pair compatibility.
    tier = 'insufficient_combination_evidence';
  }

  // PK Synchrony Description
  let pkSynchronySummary: string;
  if (pkA.halfLifeBucket === pkB.halfLifeBucket) {
    pkSynchronySummary = `Matched half-life tier (${pkA.halfLifeBucketLabel}); verify shared clearance pathways (${pkA.clearanceSummary.toLowerCase()}).`;
  } else {
    pkSynchronySummary = `Divergent PK cadence: ${compoundA.name} (${pkA.halfLifeBucketLabel}) vs. ${compoundB.name} (${pkB.halfLifeBucketLabel}).`;
  }
  if (
    (pkA.gastricSlowingEffect && pkB.primaryRouteSummary.includes('Oral')) ||
    (pkB.gastricSlowingEffect && pkA.primaryRouteSummary.includes('Oral'))
  ) {
    pkSynchronySummary += ' Gastric-emptying delay may alter oral co-absorption timing.';
  }

  // Pathway & Evidence Summaries
  let pathwayRelationship = curated?.pathwayRelationship ?? '';
  let evidenceSummary = curated?.evidenceSummary ?? '';
  if (curated) {
    evidenceSummary = `Combination compatibility is not established by this classification. The following is a descriptive literature/mechanism note, not a safety or efficacy determination: ${evidenceSummary}`;
  }

  if (matchedRule && !curated) {
    pathwayRelationship = matchedRule.title;
    evidenceSummary = matchedRule.mechanism;
  } else if (!curated) {
    if (sharedReceptors.length > 0) {
      pathwayRelationship = `Shared receptor target (${sharedReceptors.join(', ')}) — potential competitive saturation or redundant signaling.`;
      evidenceSummary = `Both ${compoundA.name} and ${compoundB.name} act directly on ${sharedReceptors.join(', ')}, creating overlapping pharmacodynamics without established combination benefit.`;
    } else if (sharedSystems.length > 0) {
      const sysNames = sharedSystems.map((s) => BODY_SYSTEM_META[s].label).join(' & ');
      pathwayRelationship = `Distinct receptors converging on ${sysNames}.`;
      evidenceSummary = `Distinct primary receptors (${compoundA.primaryReceptors[0]} vs. ${compoundB.primaryReceptors[0]}) in shared organ systems. Individual product approvals do not establish combination safety or benefit; no compatibility conclusion is made.`;
    } else {
      pathwayRelationship = `Orthogonal receptors (${compoundA.primaryReceptors[0]} vs. ${compoundB.primaryReceptors[0]}) across separate organ systems.`;
      evidenceSummary = `Mechanistically distinct pathways. Individual product approvals or separate organ-system targets do not establish combination safety or benefit; no pair-specific compatibility evidence is recorded here.`;
    }
  }

  // Monitoring Notes
  const monitoring = new Set<string>(curated?.monitoringNotes ?? []);
  if (pkA.glycemicModulation || pkB.glycemicModulation) {
    monitoring.add('Fasting glucose & HbA1c');
  }
  if (pkA.ghIgfAxisActive || pkB.ghIgfAxisActive) {
    monitoring.add('Serum IGF-1');
  }
  if (pkA.fluidElectrolyteShift || pkB.fluidElectrolyteShift) {
    monitoring.add('Serum sodium / electrolytes & renal function');
  }
  if (pkA.vascularToneEffect || pkB.vascularToneEffect) {
    monitoring.add('Blood pressure & resting heart rate');
  }
  if (pkA.gastricSlowingEffect || pkB.gastricSlowingEffect) {
    monitoring.add('GI motility, hydration & protein sufficiency');
  }
  if (compoundA.regulatoryStatus === 'investigational' || compoundB.regulatoryStatus === 'investigational') {
    monitoring.add('Investigational status & absence of established product-label safety data');
  }
  if (compoundA.regulatoryStatus === 'historical_discontinued' || compoundB.regulatoryStatus === 'historical_discontinued') {
    monitoring.add('Historical product discontinued; current human marketing authorisation is not established');
  }

  const meta = TIER_META[tier];
  return {
    compoundA,
    compoundB,
    tier,
    tierLabel: meta.label,
    tierCode: meta.code,
    sharedReceptors,
    sharedSystems,
    pkSynchronySummary,
    pathwayRelationship,
    evidenceSummary,
    monitoringNotes: Array.from(monitoring),
    matchedRuleSeverity: matchedRule?.severity ?? null,
    matchedRuleCitation: matchedRule?.citation ?? null,
  };
}

export function evaluateStackProfile(compoundIds: string[]): StackEvaluationSummary {
  const uniqueIds = Array.from(new Set(compoundIds));
  const compounds = uniqueIds
    .map((id) => PEPTIDE_COMPOUNDS.find((c) => c.id === id))
    .filter((c): c is PeptideCompound => Boolean(c));

  const pkProfiles = compounds.map(classifyCompoundPk);

  const pairs: PairwiseSynergyAssessment[] = [];
  for (let i = 0; i < compounds.length; i++) {
    for (let j = i + 1; j < compounds.length; j++) {
      pairs.push(evaluateSynergyPair(compounds[i], compounds[j]));
    }
  }

  pairs.sort((a, b) => TIER_RANK[b.tier] - TIER_RANK[a.tier]);

  const overallTier: SynergyCompatibilityTier =
    pairs.length > 0 ? pairs[0].tier : 'insufficient_combination_evidence';

  // Aggregate receptors
  const receptorMap = new Map<string, string[]>();
  for (const c of compounds) {
    for (const r of c.primaryReceptors) {
      const list = receptorMap.get(r) ?? [];
      list.push(c.name);
      receptorMap.set(r, list);
    }
  }
  const receptorCounts = Array.from(receptorMap.entries())
    .map(([receptor, names]) => ({ receptor, compounds: names }))
    .sort((a, b) => b.compounds.length - a.compounds.length);

  // System coverage across all 5 BodySystemIds
  const allSystemIds = Object.keys(BODY_SYSTEM_META) as BodySystemId[];
  const systemCoverage = allSystemIds.map((systemId) => {
    const active = compounds.filter((c) => c.targetSystems.includes(systemId));
    let status: 'inactive' | 'single_pathway' | 'multi_distinct' | 'overlapping_receptor' =
      'inactive';
    if (active.length === 1) {
      status = 'single_pathway';
    } else if (active.length > 1) {
      const hasSharedReceptor = active.some((c1, idx1) =>
        active.some(
          (c2, idx2) =>
            idx2 > idx1 &&
            c1.primaryReceptors.some((r) => c2.primaryReceptors.includes(r))
        )
      );
      status = hasSharedReceptor ? 'overlapping_receptor' : 'multi_distinct';
    }
    return {
      systemId,
      label: BODY_SYSTEM_META[systemId].label,
      compounds: active,
      status,
    };
  });

  const labSet = new Set<string>();
  for (const p of pairs) {
    for (const m of p.monitoringNotes) labSet.add(m);
  }

  return {
    compounds,
    pairs,
    pkProfiles,
    overallTier,
    receptorCounts,
    systemCoverage,
    combinedMonitoringLabs: Array.from(labSet),
    gastricDelayWarning: pkProfiles.some((pk) => pk.gastricSlowingEffect),
    investigationalCount: compounds.filter((c) => c.regulatoryStatus === 'investigational').length,
    historicalDiscontinuedCount: compounds.filter((c) => c.regulatoryStatus === 'historical_discontinued').length,
  };
}
