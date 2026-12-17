export type RegulatoryStatus = 'approved_rx' | 'investigational' | 'historical_discontinued';

export type EvidenceGrade = 'A' | 'B' | 'C' | 'D';

export type BodySystemId =
  | 'hypothalamus_cns'
  | 'gi_pancreas'
  | 'musculoskeletal'
  | 'vascular_endothelium'
  | 'endocrine_pituitary';

export type EvidenceBasis =
  | 'direct_label'
  | 'direct_human_study'
  | 'formulation_specific_label'
  | 'class_context'
  | 'mechanistic_extrapolation'
  | 'no_direct_evidence'
  | 'regulatory_context';

export type EvidenceVerificationStatus =
  | 'independently_verified'
  | 'publisher_metadata_verified'
  | 'not_independently_verified'
  | 'unavailable';

export interface EvidenceSource {
  id: string;
  title: string;
  publisher: string;
  sourceType: 'regulatory_label' | 'regulatory_correspondence' | 'regulatory_safety_review' | 'regulatory_guidance' | 'clinical_trial' | 'systematic_review' | 'clinical_guideline' | 'primary_research' | 'narrative_review';
  jurisdiction: 'US' | 'South Africa' | 'International';
  publicationYear: number;
  url: string;
  sections?: string[];
  applicabilityNote: string;
  /** Issuing agency for regulator-issued material; distinct from journal publisher. */
  issuingAgency?: string;
  /** Authors are recorded only when the source record provides them explicitly. */
  authors?: string[];
  doi?: string;
  pmid?: string;
  clinicalTrialsId?: string;
  /** Exact section/table/figure references available from the current source record. */
  sourceLocation?: string[];
  /** Verbatim supporting passage; intentionally absent until checked against the source. */
  supportingPassage?: string;
  /** ISO date strings; absent means the registry has no recorded access/review date. */
  accessedAt?: string;
  lastReviewedAt?: string;
  /** Evidence-item and interaction-rule IDs linked to this source. */
  supportsClaimIds?: string[];
  /** Source-type limitations relevant to interpreting certainty. */
  certaintyRationale?: string;
  verificationStatus?: EvidenceVerificationStatus;
  verificationNote?: string;
}

export interface EvidenceItem {
  id: string;
  studyTitle: string;
  studyType: 'Randomized Controlled Trial' | 'Meta-Analysis' | 'Systematic Review' | 'Clinical Practice Guideline' | 'Narrative Review' | 'Cohort Study' | 'Preclinical / Mechanistic' | 'Regulatory Safety Review';
  grade: EvidenceGrade;
  year: number;
  citation: string;
  keyFinding: string;
  limitations: string;
  sourceIds?: string[];
}

export interface NutritionGuidance {
  proteinTargetNote: string;
  hydrationFloorNote: string;
  mealTimingSummary: string;
  giToleranceTips: string[];
  micronutrientFocus: string[];
  timelineWindows: {
    hourLabel: string;
    phase: string;
    guidance: string;
    focus: 'hydration' | 'protein' | 'gi_rest' | 'fiber';
  }[];
}

export interface RedFlag {
  id: string;
  symptom: string;
  urgency: 'urgent_evaluation' | 'prompt_prescriber';
  clinicalContext: string;
}

export interface PharmacologyProfile {
  routesStudied: string;
  literatureDoseRange: string;
  halfLife: string;
  bioavailabilityAndAbsorption: string;
  metabolismAndClearance: string;
  clinicalContextNote: string;
  sourceReference: string;
}

export interface PeptideCompound {
  id: string;
  name: string;
  aliases: string[];
  pharmacologicalClass: string;
  regulatoryStatus: RegulatoryStatus;
  regulatoryNote: string;
  evidenceGrade: EvidenceGrade;
  aminoAcidCount: number;
  molecularWeightDa: number;
  primaryReceptors: string[];
  targetSystems: BodySystemId[];
  mechanismSummary: string;
  plainLanguageOverview: string;
  pharmacology: PharmacologyProfile;
  commonSideEffects: string[];
  contraindications: string[];
  redFlags: RedFlag[];
  nutritionGuidance: NutritionGuidance;
  evidenceItems: EvidenceItem[];
  structureProfile: {
    backboneTurns: number;
    loopRadius: number;
    motifSegments: {
      name: string;
      role: string;
      residueRange: string;
      colorHex: string;
    }[];
    sequenceSnippet: string;
  };
  reviewedBy: string;
  reviewedDate: string;
}

export interface MedicationClassOption {
  id: string;
  label: string;
  examples: string;
}

export interface ConditionOption {
  id: string;
  label: string;
  category: string;
}

export type RiskSeverity = 'contraindicated' | 'major' | 'moderate' | 'monitor' | 'none';

export interface InteractionFinding {
  id: string;
  severity: RiskSeverity;
  title: string;
  involvedEntities: string[];
  mechanism: string;
  discussionPrompt: string;
  citation: string;
  reviewedBy: string;
  sourceIds?: string[];
  evidenceBasis?: EvidenceBasis;
}

export interface InteractionRule {
  id: string;
  type: 'compound_compound' | 'compound_drug' | 'compound_condition';
  compoundId: string;
  targetId: string;
  severity: Exclude<RiskSeverity, 'none'>;
  title: string;
  mechanism: string;
  discussionPrompt: string;
  citation: string;
  reviewedBy: string;
  sourceIds?: string[];
  evidenceBasis?: EvidenceBasis;
}

export type ResearchGoal =
  | 'metabolic_health'
  | 'tissue_recovery'
  | 'longevity_science'
  | 'clinician_prep';

export type DietaryPattern =
  | 'balanced_whole_foods'
  | 'high_protein'
  | 'plant_forward'
  | 'mediterranean'
  | 'gi_gentle';

export type GiSensitivity = 'low' | 'moderate' | 'high';

export interface UserProfileDoc {
  uid: string;
  displayName: string;
  researchGoal: ResearchGoal;
  dietaryPattern: DietaryPattern;
  giSensitivity: GiSensitivity;
  proteinTargetGrams: number;
  hydrationTargetLiters: number;
  selectedConditions: string[];
  selectedMedications: string[];
  savedCompoundIds: string[];
  consentAccepted: boolean;
  consentVersion: string;
  consentAcceptedAt: unknown;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface ChecklistEntryDoc {
  uid: string;
  dateKey: string;
  completedItemIds: string[];
  hydrationLitersLogged: number;
  proteinGramsLogged: number;
  giComfortScore: number;
  notes: string;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface ClinicianBriefDoc {
  id?: string;
  uid: string;
  title: string;
  compoundIds: string[];
  medicationClasses: string[];
  conditions: string[];
  highestRiskLevel: RiskSeverity;
  customQuestions: string;
  nutritionNotes: string;
  createdAt: unknown;
  updatedAt: unknown;
}
