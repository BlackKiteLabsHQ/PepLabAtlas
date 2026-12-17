import type {
  BodySystemId,
  ConditionOption,
  InteractionRule,
  MedicationClassOption,
  PeptideCompound,
} from '../types/peptide';
import { EXTENDED_INTERACTION_RULES } from './interactionRulesExtended';
import { EXTENDED_PEPTIDE_COMPOUNDS } from './peptidesExtended';

export const BODY_SYSTEM_META: Record<
  BodySystemId,
  { label: string; organSummary: string; colorHex: string }
> = {
  hypothalamus_cns: {
    label: 'Hypothalamus & CNS',
    organSummary: 'Arcuate nucleus satiety signaling, melanocortin pathways, and autonomic tone.',
    colorHex: '#06B6D4',
  },
  gi_pancreas: {
    label: 'GI Tract & Endocrine Pancreas',
    organSummary: 'Gastric emptying modulation, incretin-mediated beta-cell glucose sensitivity.',
    colorHex: '#10B981',
  },
  musculoskeletal: {
    label: 'Musculoskeletal & Tendon Matrix',
    organSummary: 'Lean mass preservation, actin regulation, and fibroblast migration studies.',
    colorHex: '#38BDF8',
  },
  vascular_endothelium: {
    label: 'Vascular Endothelium',
    organSummary: 'Nitric oxide signaling, microvascular tone, and blood pressure dynamics.',
    colorHex: '#F59E0B',
  },
  endocrine_pituitary: {
    label: 'Pituitary & Somatotropic Axis',
    organSummary: 'Pulsatile growth hormone releasing hormone (GHRH) signaling and IGF-1 feedback.',
    colorHex: '#A78BFA',
  },
};

export const MEDICATION_CLASSES: MedicationClassOption[] = [
  {
    id: 'insulin_sulfonylurea',
    label: 'Insulin or Sulfonylureas',
    examples: 'Insulin glargine, glipizide, glimepiride',
  },
  {
    id: 'oral_narrow_index',
    label: 'Oral Narrow-Therapeutic-Index Drugs',
    examples: 'Levothyroxine, warfarin, oral contraceptives, digoxin',
  },
  {
    id: 'antihypertensives',
    label: 'Antihypertensives & PDE5 Inhibitors',
    examples: 'ACE inhibitors, beta-blockers, sildenafil',
  },
  {
    id: 'anticoagulants_nsaid',
    label: 'Anticoagulants & Chronic NSAIDs',
    examples: 'Apixaban, aspirin, ibuprofen, naproxen',
  },
  {
    id: 'corticosteroids',
    label: 'Systemic Corticosteroids',
    examples: 'Prednisone, dexamethasone',
  },
];

export const HEALTH_CONDITIONS: ConditionOption[] = [
  {
    id: 'pregnancy_lactation',
    label: 'Pregnancy, Trying to Conceive, or Lactation',
    category: 'Reproductive',
  },
  {
    id: 'mtc_men2',
    label: 'Personal or Family History of MTC / MEN2',
    category: 'Endocrine',
  },
  {
    id: 'pancreatitis_history',
    label: 'History of Acute or Chronic Pancreatitis',
    category: 'Gastrointestinal',
  },
  {
    id: 'gastroparesis',
    label: 'Severe Gastroparesis or GI Motility Disorder',
    category: 'Gastrointestinal',
  },
  {
    id: 'active_malignancy',
    label: 'Active Malignancy or Recent Cancer History',
    category: 'Oncology',
  },
  {
    id: 'uncontrolled_hypertension',
    label: 'Uncontrolled Hypertension or Cardiovascular Disease',
    category: 'Cardiovascular',
  },
  {
    id: 'renal_impairment',
    label: 'Moderate-to-Severe Renal Impairment',
    category: 'Renal',
  },
];

export const PEPTIDE_COMPOUNDS: PeptideCompound[] = [
  {
    id: 'semaglutide',
    name: 'Semaglutide',
    aliases: ['GLP-1 RA', 'Ozempic', 'Wegovy', 'Rybelsus'],
    pharmacologicalClass: 'GLP-1 Receptor Agonist',
    regulatoryStatus: 'approved_rx',
    regulatoryNote: 'FDA/EMA approved prescription medication for Type 2 diabetes and chronic weight management.',
    evidenceGrade: 'A',
    aminoAcidCount: 31,
    molecularWeightDa: 4113.6,
    primaryReceptors: ['GLP-1R'],
    targetSystems: ['hypothalamus_cns', 'gi_pancreas', 'vascular_endothelium'],
    mechanismSummary:
      'Long-acting human glucagon-like peptide-1 (GLP-1) analog with 94% sequence homology, modified with an Aib8 substitution and C18 fatty diacid chain for albumin binding and DPP-4 resistance.',
    plainLanguageOverview:
      'Mimics the natural gut hormone GLP-1 to enhance glucose-dependent insulin release, slow stomach emptying, and signal fullness in brain appetite centers.',
    pharmacology: {
      routesStudied: 'Subcutaneous (SC) weekly injection; Oral tablet co-formulated with SNAC absorption enhancer',
      literatureDoseRange:
        'FDA-labeled clinical escalation ranges: 0.25 mg to 2.4 mg/week SC (STEP obesity trials) or 3 mg to 14 mg/day oral (PIONEER T2D trials). Individual clinical dosing must be determined solely by a licensed prescriber.',
      halfLife: '~7 days (165 hours)',
      bioavailabilityAndAbsorption:
        '~89% subcutaneous bioavailability (Tmax 1–3 days); ~0.4–1% oral bioavailability via gastric SNAC permeation enhancement requiring strict empty-stomach spacing in clinical trials.',
      metabolismAndClearance:
        'Proteolytic cleavage of the peptide backbone and sequential beta-oxidation of the C18 fatty diacid chain; excreted via urine and feces.',
      clinicalContextNote:
        'Gradual multi-week dose escalation in clinical trials was designed specifically to mitigate transient nausea and delayed gastric emptying.',
      sourceReference: 'FDA Prescribing Information (Wegovy / Ozempic / Rybelsus); Jensen L et al., Eur J Pharm Sci. 2017',
    },
    commonSideEffects: [
      'Nausea, early satiety, and mild reflux (especially during initiation)',
      'Constipation or loose stools related to slower gut transit',
      'Fatigue or lightheadedness if hydration and protein intake drop',
    ],
    contraindications: [
      'Personal or family history of medullary thyroid carcinoma (MTC) or Multiple Endocrine Neoplasia syndrome type 2 (MEN2).',
      'Pregnancy or planned pregnancy (discontinue well ahead of conception per prescriber guidance).',
      'Known serious hypersensitivity to semaglutide or excipients.',
    ],
    redFlags: [
      {
        id: 'sema-rf-1',
        symptom: 'Severe, persistent upper abdominal pain radiating to the back with vomiting',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Possible acute pancreatitis; requires urgent medical evaluation.',
      },
      {
        id: 'sema-rf-2',
        symptom: 'Neck mass, dysphagia, hoarseness, or persistent difficulty breathing',
        urgency: 'prompt_prescriber',
        clinicalContext: 'Evaluate thyroid symptoms promptly per class boxed warning.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Prioritize 1.2–1.6 g/kg reference body weight of distributed protein across smaller meals to help preserve lean skeletal muscle during reduced appetite.',
      hydrationFloorNote:
        'Target 2.2–3.0 L daily fluids with sodium/potassium electrolytes, as blunted thirst signals often accompany reduced food intake.',
      mealTimingSummary:
        'Favor 3–4 compact, lower-fat meals spaced evenly; avoid lying flat within 2–3 hours after eating.',
      giToleranceTips: [
        'Keep high-fat or fried meals minimal when gastric emptying is slowed to reduce nausea.',
        'Introduce soluble fiber (oats, chia, cooked vegetables) gradually alongside fluids to prevent constipation.',
        'Eat slowly and pause at early fullness cues rather than finishing fixed plate portions.',
      ],
      micronutrientFocus: ['Vitamin B12', 'Iron', 'Magnesium', 'Potassium', 'Vitamin D'],
      timelineWindows: [
        {
          hourLabel: '07:00',
          phase: 'Morning Hydration',
          guidance: '400–500 mL water with light electrolytes before solid breakfast.',
          focus: 'hydration',
        },
        {
          hourLabel: '08:30',
          phase: 'First Protein Anchor',
          guidance: '25–35 g easily digestible protein (e.g., Greek yogurt, eggs, tofu) with low grease.',
          focus: 'protein',
        },
        {
          hourLabel: '13:00',
          phase: 'Soluble Fiber & Lean Meal',
          guidance: 'Balanced lean protein + steamed vegetables + complex carbs; stop at 80% fullness.',
          focus: 'fiber',
        },
        {
          hourLabel: '19:00',
          phase: 'Early Light Dinner & GI Rest',
          guidance: 'Finish light dinner 3 hours before sleep to minimize nocturnal reflux.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'sema-ev-1',
        studyTitle: 'STEP 1: Once-Weekly Semaglutide in Adults with Overweight or Obesity',
        studyType: 'Randomized Controlled Trial',
        grade: 'A',
        year: 2021,
        citation: 'Wilding JPH et al., N Engl J Med. 2021;384(11):989-1002',
        keyFinding:
          'Demonstrated sustained 14.9% mean body weight reduction at 68 weeks alongside lifestyle counseling, with GI events being the primary adverse effect.',
        limitations: 'Body composition sub-analysis showed a proportion of weight lost includes lean mass if protein/resistance training are neglected.',

      sourceIds: ['study-sema-ev-1'],
    },
      {
        id: 'sema-ev-2',
        studyTitle: 'SELECT: Semaglutide and Cardiovascular Outcomes in Obesity without Diabetes',
        studyType: 'Randomized Controlled Trial',
        grade: 'A',
        year: 2023,
        citation: 'Lincoff AM et al., N Engl J Med. 2023;389(24):2221-2232',
        keyFinding:
          'Reduced major adverse cardiovascular events (MACE) by 20% over a mean follow-up of 39.8 months in adults with preexisting CVD.',
        limitations: 'Enrolled secondary-prevention population; results require clinician interpretation for primary prevention.',

      sourceIds: ['study-sema-ev-2'],
    },
    ],
    structureProfile: {
      backboneTurns: 3.4,
      loopRadius: 1.15,
      sequenceSnippet: 'H-Aib-E-G-T-F-T-S-D-V-S-S-Y-L-E-G-Q-A-A-K(C18)-E-F-I-A-W-L-V-R-G-R-G',
      motifSegments: [
        {
          name: 'N-Terminal Activation Motif',
          role: 'Binds GLP-1R transmembrane pocket; Aib8 resists DPP-4 cleavage',
          residueRange: 'Residues 7–15',
          colorHex: '#06B6D4',
        },
        {
          name: 'Alpha-Helical Core',
          role: 'Stabilizes receptor extracellular domain alignment',
          residueRange: 'Residues 16–27',
          colorHex: '#38BDF8',
        },
        {
          name: 'C18 Albumin Linker',
          role: 'Lys26 fatty-diacid side chain extends circulatory half-life to ~7 days',
          residueRange: 'Lys26 Spacer',
          colorHex: '#10B981',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-10-18',
  },
  {
    id: 'tirzepatide',
    name: 'Tirzepatide',
    aliases: ['Dual GIP/GLP-1 RA', 'Mounjaro', 'Zepbound'],
    pharmacologicalClass: 'Dual GIP / GLP-1 Receptor Agonist',
    regulatoryStatus: 'approved_rx',
    regulatoryNote: 'FDA-approved for Type 2 diabetes, chronic weight management and moderate-to-severe OSA in adults with obesity. EMA authorisation and indications differ by product; verify the local label rather than generalising FDA OSA approval.',
    evidenceGrade: 'A',
    aminoAcidCount: 39,
    molecularWeightDa: 4813.5,
    primaryReceptors: ['GIPR', 'GLP-1R'],
    targetSystems: ['hypothalamus_cns', 'gi_pancreas', 'vascular_endothelium'],
    mechanismSummary:
      'Single 39-amino-acid synthetic peptide engineered from the native GIP sequence to co-activate both glucose-dependent insulinotropic polypeptide (GIP) and GLP-1 receptors.',
    plainLanguageOverview:
      'Dual-hormone incretin mimetic that coordinates satiety signaling, post-meal glucose control, and lipid metabolism across gut, adipose, and brain pathways.',
    pharmacology: {
      routesStudied: 'Subcutaneous (SC) weekly injection',
      literatureDoseRange:
        'FDA-labeled clinical trial escalation ranges: 2.5 mg/week initiation stepped up toward 5 mg, 10 mg, or 15 mg/week SC (SURPASS / SURMOUNT trials). Prescriber supervision required.',
      halfLife: '~5 days (116 hours)',
      bioavailabilityAndAbsorption:
        '~80% subcutaneous bioavailability; peak plasma concentrations reached in 8–72 hours via high-affinity C20 fatty diacid albumin binding.',
      metabolismAndClearance:
        'Proteolytic cleavage of the peptide backbone, beta-oxidation of the C20 diacid moiety, and amide hydrolysis; renal and fecal excretion.',
      clinicalContextNote:
        'Delayed gastric emptying is most pronounced after the first escalation steps, warranting pharmacist review of concurrent narrow-index oral medications.',
      sourceReference: 'FDA Prescribing Information (Mounjaro / Zepbound); Coskun T et al., Mol Metab. 2018',
    },
    commonSideEffects: [
      'Nausea, eructation (burping), dyspepsia, and altered bowel habits',
      'Decreased oral fluid intake leading to dehydration headaches',
      'Transient injection-site redness',
    ],
    contraindications: [
      'Personal or family history of MTC or MEN2.',
      'Pregnancy or breastfeeding; may reduce absorption of oral contraceptives during initiation/escalation.',
      'Known severe hypersensitivity.',
    ],
    redFlags: [
      {
        id: 'tirz-rf-1',
        symptom: 'Severe unrelenting abdominal pain, persistent vomiting, or inability to keep fluids down',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Evaluate for pancreatitis, gallbladder disease, or severe volume depletion.',
      },
      {
        id: 'tirz-rf-2',
        symptom: 'Signs of hypoglycemia (shakiness, sweating, confusion) if combined with insulin/sulfonylureas',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Requires immediate glucose check and clinician medication review.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Aim for 25–35 g protein per eating occasion plus progressive resistance exercise to support muscle protein synthesis.',
      hydrationFloorNote:
        'Maintain 2.5 L+ fluid baseline with balanced electrolytes; monitor urine color closely on days of low appetite.',
      mealTimingSummary:
        'Small, frequent nutrient-dense meals prevent excessive gastric distension; separate high-fat foods from peak GI sensitivity.',
      giToleranceTips: [
        'Choose cooked, soft-textured proteins and soups if solid meats feel overly heavy.',
        'Avoid carbonated beverages and large raw cruciferous salads during transient bloating.',
        'Discuss backup non-oral contraception with your prescriber if taking oral hormonal pills.',
      ],
      micronutrientFocus: ['Calcium', 'Vitamin D', 'Magnesium', 'Folate', 'Zinc'],
      timelineWindows: [
        {
          hourLabel: '07:30',
          phase: 'Electrolyte Rehydration',
          guidance: '500 mL water + pinch of mineral salt before morning caffeine.',
          focus: 'hydration',
        },
        {
          hourLabel: '09:00',
          phase: 'Soft Protein Breakfast',
          guidance: '30 g protein shake or poached eggs with toast; low saturated fat.',
          focus: 'protein',
        },
        {
          hourLabel: '14:00',
          phase: 'Balanced Midday Plate',
          guidance: 'Lean fish/poultry or legumes with cooked greens and olive oil.',
          focus: 'fiber',
        },
        {
          hourLabel: '19:30',
          phase: 'Overnight Gastric Rest',
          guidance: 'Avoid late-night heavy meals so slowed gastric transit settles before sleep.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'tirz-ev-1',
        studyTitle: 'SURMOUNT-1: Tirzepatide Once Weekly for the Treatment of Obesity',
        studyType: 'Randomized Controlled Trial',
        grade: 'A',
        year: 2022,
        citation: 'Jastreboff AM et al., N Engl J Med. 2022;387(3):205-216',
        keyFinding:
          'Achieved 15.0% to 20.9% mean weight reduction over 72 weeks across dose cohorts with improvements in cardiometabolic markers.',
        limitations: 'Requires ongoing medical monitoring; discontinuation typically leads to weight regain without maintenance plan.',

      sourceIds: ['study-tirz-ev-1'],
    },
    ],
    structureProfile: {
      backboneTurns: 4.1,
      loopRadius: 1.28,
      sequenceSnippet: 'Y-Aib-E-G-T-F-T-S-D-Y-S-I-Aib-L-D-K-I-A-Q-K(C20)-A-F-V-Q-W-L-I-A-G-G-P-S-S-G-A-P-P-P-S',
      motifSegments: [
        {
          name: 'Dual N-Terminal Head',
          role: 'Co-engages GIPR and GLP-1R binding clefts',
          residueRange: 'Residues 1–14',
          colorHex: '#06B6D4',
        },
        {
          name: 'C20 Diacid Albumin Anchor',
          role: 'Prolongs plasma exposure across a ~5-day half-life',
          residueRange: 'Lys20 Linker',
          colorHex: '#10B981',
        },
        {
          name: 'Exendin-Like C-Terminal Tail',
          role: 'Enhances receptor residence and helical stability',
          residueRange: 'Residues 29–39',
          colorHex: '#F59E0B',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-10-22',
  },
  {
    id: 'liraglutide',
    name: 'Liraglutide',
    aliases: ['Victoza', 'Saxenda'],
    pharmacologicalClass: 'Daily GLP-1 Receptor Agonist',
    regulatoryStatus: 'approved_rx',
    regulatoryNote: 'FDA/EMA approved daily prescription GLP-1 analog with extensive long-term safety registry data.',
    evidenceGrade: 'A',
    aminoAcidCount: 31,
    molecularWeightDa: 3751.2,
    primaryReceptors: ['GLP-1R'],
    targetSystems: ['hypothalamus_cns', 'gi_pancreas', 'vascular_endothelium'],
    mechanismSummary:
      'Acylated GLP-1 analog with a C16 palmitic acid chain attached via a gamma-glutamyl spacer at Lys26, yielding a ~13-hour half-life.',
    plainLanguageOverview:
      'Shorter-acting daily GLP-1 receptor agonist that moderates post-meal glucose spikes and slows gastric emptying.',
    pharmacology: {
      routesStudied: 'Subcutaneous (SC) daily injection',
      literatureDoseRange:
        'FDA-labeled clinical ranges: 0.6 mg to 1.8 mg/day SC (Type 2 diabetes) or up to 3.0 mg/day SC (chronic weight management in SCALE trials). Prescriber-directed titration only.',
      halfLife: '~13 hours',
      bioavailabilityAndAbsorption:
        '~55% subcutaneous bioavailability; self-association into heptamers at the depot and C16 palmitoyl albumin binding delay absorption (Tmax 8–12 hours).',
      metabolismAndClearance:
        'Endogenously degraded by DPP-4 and neutral endopeptidase (NEP) at a slower rate than native GLP-1 without a single primary organ of elimination.',
      clinicalContextNote:
        'Shorter half-life compared to weekly incretin analogs means steady-state exposure clears more rapidly if paused for medical procedures.',
      sourceReference: 'FDA Prescribing Information (Victoza / Saxenda); Jacobsen LV et al., Clin Pharmacokinet. 2016',
    },
    commonSideEffects: [
      'Transient nausea during initial weeks',
      'Mild headache or constipation',
      'Elevated resting heart rate (2–3 bpm average in trials)',
    ],
    contraindications: [
      'Personal or family history of MTC or MEN2.',
      'Pregnancy.',
    ],
    redFlags: [
      {
        id: 'lira-rf-1',
        symptom: 'Sudden severe right-upper-quadrant abdominal pain or yellowing of eyes/skin',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Evaluate for acute gallbladder disease (cholelithiasis/cholecystitis) or pancreatitis.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Consistent 1.2 g/kg daily protein spread across three structured meals supports satiety and lean tissue.',
      hydrationFloorNote:
        '2.0–2.5 L daily fluids; pair morning hydration with soluble fiber.',
      mealTimingSummary:
        'Regular meal intervals help smooth glycemic excursions and reduce nausea.',
      giToleranceTips: [
        'Sip ginger or peppermint herbal tea between meals for mild queasiness.',
        'Avoid skipping all meals, which can worsen nausea and reflux.',
      ],
      micronutrientFocus: ['Magnesium', 'Fiber', 'B-Complex'],
      timelineWindows: [
        {
          hourLabel: '07:00',
          phase: 'Hydration & Electrolytes',
          guidance: '400 mL water upon waking.',
          focus: 'hydration',
        },
        {
          hourLabel: '08:00',
          phase: 'Balanced Breakfast',
          guidance: '25–30 g protein + slow-digesting oats or berries.',
          focus: 'protein',
        },
        {
          hourLabel: '13:00',
          phase: 'Fiber-Rich Lunch',
          guidance: 'Vegetables + legumes + lean protein to support bowel regularity.',
          focus: 'fiber',
        },
        {
          hourLabel: '19:30',
          phase: 'Evening Rest',
          guidance: 'Light evening meal; avoid greasy late snacks.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'lira-ev-1',
        studyTitle: 'LEADER: Liraglutide and Cardiovascular Outcomes in Type 2 Diabetes',
        studyType: 'Randomized Controlled Trial',
        grade: 'A',
        year: 2016,
        citation: 'Marso SP et al., N Engl J Med. 2016;375(4):311-322',
        keyFinding:
          'Reduced cardiovascular death and major adverse cardiac events over 3.8 years median follow-up.',
        limitations: 'Conducted specifically in adults with Type 2 diabetes and high CV risk.',

      sourceIds: ['study-lira-ev-1'],
    },
    ],
    structureProfile: {
      backboneTurns: 3.1,
      loopRadius: 1.05,
      sequenceSnippet: 'H-A-E-G-T-F-T-S-D-V-S-S-Y-L-E-G-Q-A-A-K(C16)-E-F-I-A-W-L-V-R-G-R-G',
      motifSegments: [
        {
          name: 'Receptor Recognition Segment',
          role: 'High-affinity GLP-1R agonist core',
          residueRange: 'Residues 7–18',
          colorHex: '#06B6D4',
        },
        {
          name: 'C16 Palmitoyl Chain',
          role: 'Reversible albumin binding and self-association depot',
          residueRange: 'Lys26 Spacer',
          colorHex: '#10B981',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-09-29',
  },
  {
    id: 'tesamorelin',
    name: 'Tesamorelin',
    aliases: ['Egrifta', 'GHRH(1-44) Analog'],
    pharmacologicalClass: 'Growth Hormone Releasing Hormone (GHRH) Analog',
    regulatoryStatus: 'approved_rx',
    regulatoryNote: 'FDA approved solely for reduction of excess abdominal fat in HIV-associated lipodystrophy.',
    evidenceGrade: 'A',
    aminoAcidCount: 44,
    molecularWeightDa: 5135.9,
    primaryReceptors: ['GHRHR'],
    targetSystems: ['endocrine_pituitary', 'musculoskeletal', 'gi_pancreas'],
    mechanismSummary:
      'Synthetic 44-amino-acid GHRH analog stabilized by a trans-3-hexenoic acid moiety at the N-terminus, stimulating endogenous pulsatile pituitary GH release and raising IGF-1.',
    plainLanguageOverview:
      'Signals the pituitary gland to release natural growth hormone pulses, studied clinically for reducing visceral adipose tissue in a specific prescription indication.',
    pharmacology: {
      routesStudied: 'Subcutaneous (SC) daily injection (clinical formulation)',
      literatureDoseRange:
        'FDA-labeled fixed clinical dose: 2 mg/day SC in HIV-associated lipodystrophy trials (Falutz et al., 2007). Off-label wellness or anti-aging dosing is not FDA-established.',
      halfLife: '26–38 minutes (peptide); downstream IGF-1 elevation persists over 24+ hours',
      bioavailabilityAndAbsorption:
        'Rapid subcutaneous absorption (<4% absolute bioavailability; Tmax ~0.15 hours) triggering pulsatile pituitary GH release.',
      metabolismAndClearance:
        'Rapid enzymatic proteolysis in plasma; trans-3-hexenoic N-terminal cap slows DPP-4 inactivation relative to native GHRH(1-44).',
      clinicalContextNote:
        'Because clinical effects are mediated via IGF-1, prescribing physicians typically monitor fasting glucose, HbA1c, and serum IGF-1 levels.',
      sourceReference: 'FDA Prescribing Information (Egrifta SV); Ferdinandi ES et al., Basic Clin Pharmacol Toxicol. 2007',
    },
    commonSideEffects: [
      'Joint stiffness (arthralgia), peripheral fluid retention, or tingling in extremities',
      'Transient elevation in fasting blood glucose or HbA1c',
      'Injection-site erythema or itching',
    ],
    contraindications: [
      'Disruption of the hypothalamic-pituitary axis (e.g., hypophysectomy, pituitary tumor).',
      'Active malignancy (due to IGF-1 mitogenic signaling concern).',
      'Pregnancy.',
    ],
    redFlags: [
      {
        id: 'tesa-rf-1',
        symptom: 'Persistent numbness/tingling in hands (carpal tunnel symptoms) or rapidly rising blood sugar',
        urgency: 'prompt_prescriber',
        clinicalContext: 'Indicates excess GH/IGF-1 activity requiring clinician IGF-1 and glucose lab check.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Adequate zinc, magnesium, and 1.2–1.5 g/kg protein support healthy metabolic partitioning alongside sleep hygiene.',
      hydrationFloorNote:
        'Balanced hydration and moderated refined sodium reduce mild fluid retention.',
      mealTimingSummary:
        'Avoid high-glycemic late-night carbohydrates to support natural nocturnal insulin sensitivity and endogenous GH pulsatility.',
      giToleranceTips: [
        'Prioritize high-fiber low-glycemic carbohydrates (berries, legumes, greens) to buffer glucose variability.',
        'Include potassium-rich whole foods (avocado, leafy greens) to balance mild fluid shifts.',
      ],
      micronutrientFocus: ['Zinc', 'Magnesium', 'Potassium', 'Chromium'],
      timelineWindows: [
        {
          hourLabel: '07:30',
          phase: 'Hydration & Mineral Balance',
          guidance: '500 mL water with balanced potassium-rich breakfast.',
          focus: 'hydration',
        },
        {
          hourLabel: '12:30',
          phase: 'Protein + Low-Glycemic Fiber',
          guidance: '35 g protein paired with non-starchy vegetables to steady post-prandial glucose.',
          focus: 'protein',
        },
        {
          hourLabel: '18:30',
          phase: 'Early Glycemic Cutoff',
          guidance: 'Complete dinner 3 hours before bedtime; avoid late sugary snacks.',
          focus: 'gi_rest',
        },
        {
          hourLabel: '21:30',
          phase: 'Sleep Hygiene Window',
          guidance: 'Cool, dark sleep environment supports physiological somatotropic rhythm.',
          focus: 'fiber',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'tesa-ev-1',
        studyTitle: 'Metabolic Effects of Tesamorelin in HIV-Infected Patients with Abdominal Fat Accumulation',
        studyType: 'Randomized Controlled Trial',
        grade: 'A',
        year: 2007,
        citation: 'Falutz J et al., N Engl J Med. 2007;357(23):2359-2370',
        keyFinding:
          'Reduced visceral adipose tissue by ~15% at 26 weeks compared to placebo, with measurable IGF-1 increases.',
        limitations: 'Studied in HIV-associated lipodystrophy; general longevity/cosmetic off-label claims lack long-term RCT outcome data.',

      sourceIds: ['study-tesa-ev-1'],
    },
    ],
    structureProfile: {
      backboneTurns: 4.5,
      loopRadius: 1.32,
      sequenceSnippet: 'Hex-Y-A-D-A-I-F-T-N-S-Y-R-K-V-L-G-Q-L-S-A-R-K-L-L-Q-D-I-M-S-R...',
      motifSegments: [
        {
          name: 'Trans-3-Hexenoic Cap',
          role: 'Protects N-terminus from enzymatic degradation',
          residueRange: 'N-Cap + Residues 1–10',
          colorHex: '#A78BFA',
        },
        {
          name: 'GHRHR Helical Core',
          role: 'Binds pituitary somatotroph GHRH receptors',
          residueRange: 'Residues 11–32',
          colorHex: '#06B6D4',
        },
        {
          name: 'C-Terminal Domain',
          role: 'Maintains structural amphipathicity',
          residueRange: 'Residues 33–44',
          colorHex: '#38BDF8',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-10-05',
  },
  {
    id: 'bremelanotide',
    name: 'Bremelanotide (PT-141)',
    aliases: ['Vyleesi', 'Melanocortin Agonist'],
    pharmacologicalClass: 'Melanocortin Receptor Agonist (MC3R / MC4R)',
    regulatoryStatus: 'approved_rx',
    regulatoryNote: 'FDA approved prescription therapy for premenopausal hypoactive sexual desire disorder (HSDD).',
    evidenceGrade: 'A',
    aminoAcidCount: 7,
    molecularWeightDa: 1025.2,
    primaryReceptors: ['MC4R', 'MC3R', 'MC1R'],
    targetSystems: ['hypothalamus_cns', 'vascular_endothelium'],
    mechanismSummary:
      'Cyclic heptapeptide lactam analog of alpha-MSH acting centrally on hypothalamic melanocortin-4 receptors involved in neural arousal signaling.',
    plainLanguageOverview:
      'Works on central brain pathways rather than blood vessels directly, but can transiently raise blood pressure and trigger nausea.',
    pharmacology: {
      routesStudied: 'Subcutaneous (SC) on-demand injection (earlier intranasal research discontinued due to BP variability)',
      literatureDoseRange:
        'FDA-labeled clinical exposure: 1.75 mg SC as needed at least 45 minutes before anticipated activity, limited in trials to <=1 dose per 24 hours and <=8 doses per month.',
      halfLife: '~2.7 hours (range 1.9–4.0 hours)',
      bioavailabilityAndAbsorption:
        '~100% subcutaneous bioavailability (Tmax ~1.0 hour); cyclic lactam bridge confers resistance to peptidase degradation.',
      metabolismAndClearance:
        'Hydrolysis of peptide bonds followed by renal (~64.8%) and fecal (~22.8%) excretion.',
      clinicalContextNote:
        'Subcutaneous delivery replaced intranasal formulations in Phase 3 development to achieve predictable systemic exposure and monitor blood pressure spikes.',
      sourceReference: 'FDA Prescribing Information (Vyleesi); Clayton AH et al., J Sex Med. 2016',
    },
    commonSideEffects: [
      'Nausea (reported in ~40% of clinical trial participants)',
      'Facial flushing and transient headache',
      'Transient blood pressure elevation and focal skin hyperpigmentation with frequent exposure',
    ],
    contraindications: [
      'Uncontrolled hypertension or known cardiovascular disease.',
      'Pregnancy.',
    ],
    redFlags: [
      {
        id: 'pt141-rf-1',
        symptom: 'Severe headache, chest tightness, vision changes, or hypertensive spike',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Requires immediate blood pressure check and emergency evaluation if symptomatic.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Light, non-greasy protein and complex carbohydrates buffer nausea sensitivity.',
      hydrationFloorNote:
        'Adequate hydration and avoiding heavy alcohol intake reduce headache and blood pressure swings.',
      mealTimingSummary:
        'Avoid heavy, high-fat meals or alcohol when GI sensitivity is heightened.',
      giToleranceTips: [
        'Ginger chews or bland complex crackers may soothe mild transient nausea.',
        'Limit alcohol, which compounds flushing and hemodynamic variability.',
      ],
      micronutrientFocus: ['Magnesium', 'Electrolytes'],
      timelineWindows: [
        {
          hourLabel: '08:00',
          phase: 'Hydration Baseline',
          guidance: 'Steady morning water intake to support vascular stability.',
          focus: 'hydration',
        },
        {
          hourLabel: '13:00',
          phase: 'Light Protein & Fiber',
          guidance: 'Easy-to-digest lean meal; avoid excess sodium.',
          focus: 'protein',
        },
        {
          hourLabel: '18:00',
          phase: 'Low-Fat Evening Meal',
          guidance: 'Minimize heavy fats and alcohol to keep GI comfort steady.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'pt141-ev-1',
        studyTitle: 'Bremelanotide for the Treatment of Hypoactive Sexual Desire Disorder: Two Randomized Phase 3 Trials',
        studyType: 'Randomized Controlled Trial',
        grade: 'A',
        year: 2019,
        citation: 'Kingsberg SA et al., Obstet Gynecol. 2019;134(5):899-908',
        keyFinding:
          'Showed statistically significant improvements in sexual desire and distress scores vs. placebo; nausea and transient BP rise were primary side effects.',
        limitations: 'Restricted to specific approved population; contraindicated in uncontrolled hypertension.',

      sourceIds: ['study-pt141-ev-1'],
    },
    ],
    structureProfile: {
      backboneTurns: 1.5,
      loopRadius: 0.9,
      sequenceSnippet: 'Ac-Nle-cyclo[Asp-His-D-Phe-Arg-Trp-Lys]-OH',
      motifSegments: [
        {
          name: 'Cyclic Lactam Ring',
          role: 'Locks melanocortin pharmacophore (His-D-Phe-Arg-Trp) in active turn',
          residueRange: 'Residues 2–7',
          colorHex: '#06B6D4',
        },
        {
          name: 'Nle1 Hydrophobic Cap',
          role: 'Enhances metabolic stability and receptor affinity',
          residueRange: 'N-Terminus',
          colorHex: '#F59E0B',
        },
      ],
    },
    reviewedBy: 'Dr. R. Chen, PharmD (Clinical Pharmacology)',
    reviewedDate: '2026-10-12',
  },
  {
    id: 'bpc157',
    name: 'BPC-157',
    aliases: ['Body Protection Compound-157', 'Bepecin'],
    pharmacologicalClass: 'Investigational Gastric Pentadecapeptide',
    regulatoryStatus: 'investigational',
    regulatoryNote: 'NOT FDA/EMA approved. Classified as an unapproved research compound; prohibited by WADA in competitive sport.',
    evidenceGrade: 'C',
    aminoAcidCount: 15,
    molecularWeightDa: 1419.5,
    primaryReceptors: ['VEGFR2 (indirect)', 'eNOS pathway', 'FAK-Paxillin axis'],
    targetSystems: ['gi_pancreas', 'musculoskeletal', 'vascular_endothelium'],
    mechanismSummary:
      'Synthetic 15-amino-acid fragment derived from a human gastric juice protein. Preclinical rodent and cell models study nitric oxide modulation, angiogenesis (VEGFR2), and tendon fibroblast migration.',
    plainLanguageOverview:
      'Frequently discussed online for tendon or gut recovery, but human clinical evidence is severely limited—almost all published data comes from animal or cell-culture experiments.',
    pharmacology: {
      routesStudied: 'Preclinical animal models: intraperitoneal (IP), oral gavage, topical gel, and subcutaneous; human clinical route safety is unestablished',
      literatureDoseRange:
        'No FDA-approved or validated human therapeutic dose. Published rodent experiments frequently test 10 ng/kg to 10 mcg/kg body weight; these preclinical values cannot be safely extrapolated to human self-administration.',
      halfLife: '<30 minutes in plasma (preclinical rodent PK; tissue-level retention remains poorly characterized)',
      bioavailabilityAndAbsorption:
        'Demonstrates unusual stability in simulated gastric juice in vitro; however, formal human oral and parenteral bioavailability trials are lacking.',
      metabolismAndClearance:
        'Hepatic/renal peptidase cleavage into shorter amino acid fragments; human elimination kinetics remain unverified in controlled clinical studies.',
      clinicalContextNote:
        'Lack of GMP human Phase II/III dose-escalation trials means therapeutic index, cumulative toxicity, and purity risks remain unknown.',
      sourceReference: 'He L et al., Front Pharmacol. 2022 (Preclinical PK); Seiwerth S et al., Curr Pharm Des. 2018',
    },
    commonSideEffects: [
      'Human safety profile is NOT established in large controlled trials',
      'Potential theoretical risk of promoting unintended angiogenesis near occult tumors',
      'Unregulated product purity, endotoxin, or mislabeling risks in non-pharmacy sourcing',
    ],
    contraindications: [
      'Active malignancy: theoretical preclinical angiogenesis concern only; no human evidence establishes a formal contraindication.',
      'Pregnancy or lactation (zero human reproductive safety data).',
      'Competitive athletes subject to WADA anti-doping regulations.',
    ],
    redFlags: [
      {
        id: 'bpc-rf-1',
        symptom: 'Fever, chills, localized warmth/swelling, or signs of contamination/infection',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Unregulated research products carry sterility and endotoxin risks requiring urgent clinical care.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Evidence-based tissue recovery relies first on 1.6 g/kg protein, leucine-rich meals, and vitamin C + collagen/gelatin cofactors before mechanical loading.',
      hydrationFloorNote:
        'Maintain 2.2–2.8 L daily fluids to support extracellular matrix perfusion.',
      mealTimingSummary:
        'Pair vitamin C-rich foods with protein 45–60 minutes prior to clinician-guided physical therapy.',
      giToleranceTips: [
        'For gut mucosal support, prioritize evidence-backed soluble fiber, fermented foods if tolerated, and eliminating NSAID irritants under physician advice.',
        'Discuss physical therapy and established GI diagnostics with a licensed clinician before considering unapproved compounds.',
      ],
      micronutrientFocus: ['Vitamin C', 'Zinc', 'Copper', 'Glycine / Proline'],
      timelineWindows: [
        {
          hourLabel: '08:00',
          phase: 'Hydration & Vitamin C',
          guidance: '500 mL fluids + citrus/berries to support endogenous collagen hydroxylation.',
          focus: 'hydration',
        },
        {
          hourLabel: '10:00',
          phase: 'Pre-Rehab Protein Synthesis',
          guidance: '20–30 g complete protein prior to physical therapy loading.',
          focus: 'protein',
        },
        {
          hourLabel: '14:00',
          phase: 'Anti-Inflammatory Whole Foods',
          guidance: 'Omega-3 rich fish, olive oil, and colorful polyphenols.',
          focus: 'fiber',
        },
        {
          hourLabel: '20:00',
          phase: 'Overnight Tissue Rest',
          guidance: '7.5–9 hours sleep for endogenous growth and tissue remodeling.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'bpc-ev-1',
        studyTitle: 'BPC 157 and Standard Angiogenic Growth Factors. Gastrointestinal Tract Healing, Lessons from Tendon, Ligament, Muscle and Bone Healing',
        studyType: 'Preclinical / Mechanistic',
        grade: 'C',
        year: 2018,
        citation: 'Seiwerth S et al., Curr Pharm Des. 2018;24(18):1972-1989. DOI: 10.2174/1381612824666180712110447. PMID: 29998800.',
        keyFinding:
          'Consistent accelerated tendon-to-bone and mucosal healing observed in rodent injury models via FAK-paxillin and NO pathways.',
        limitations: 'Preclinical/narrative evidence only; no large, multi-centre, placebo-controlled human Phase II/III trials confirm efficacy or long-term safety. The previously appended 2025 J Orthop Surg Res citation was incomplete and could not be independently identified.',

      sourceIds: ['study-bpc-ev-1', 'fda-compounding-safety-review-2026'],
    },
    ],
    structureProfile: {
      backboneTurns: 2.0,
      loopRadius: 0.95,
      sequenceSnippet: 'Gly-Glu-Pro-Pro-Pro-Gly-Lys-Pro-Ala-Asp-Asp-Ala-Gly-Leu-Val',
      motifSegments: [
        {
          name: 'Proline-Rich Hinge',
          role: 'Confers unusual resistance to gastric acid degradation in vitro',
          residueRange: 'Pro3–Pro5 / Pro8',
          colorHex: '#F59E0B',
        },
        {
          name: 'Charged Hydrophilic Core',
          role: 'Asp-Asp-Lys motif studied for endothelial signaling',
          residueRange: 'Residues 7–11',
          colorHex: '#06B6D4',
        },
      ],
    },
    reviewedBy: 'Dr. R. Chen, PharmD (Clinical Pharmacology)',
    reviewedDate: '2026-11-02',
  },
  {
    id: 'tb500',
    name: 'TB-500 (Thymosin Beta-4 Fragment)',
    aliases: ['Tβ4(17-23)', 'Ac-LKKTETQ'],
    pharmacologicalClass: 'Investigational Actin-Sequestering Peptide',
    regulatoryStatus: 'investigational',
    regulatoryNote: 'NOT FDA/EMA approved for systemic human use; banned by WADA. Full-length Thymosin Beta-4 has limited topical/ophthalmic trial data.',
    evidenceGrade: 'C',
    aminoAcidCount: 7,
    molecularWeightDa: 889.0,
    primaryReceptors: ['G-actin binding domain', 'ILK / Akt pathway (preclinical)'],
    targetSystems: ['musculoskeletal', 'vascular_endothelium'],
    mechanismSummary:
      'Synthetic 7-amino-acid fragment corresponding to the active actin-binding motif (LKKTETQ) of endogenous Thymosin Beta-4, studied for cell migration in preclinical tissue models.',
    plainLanguageOverview:
      'A short synthetic fragment of a natural cellular protein involved in cell movement and repair, but human systemic clinical trial evidence is absent and theoretical tumor-promotion concerns exist.',
    pharmacology: {
      routesStudied: 'No human exposure data identified for drug products containing the TB-500 LKKTETQ fragment; full-length Thymosin Beta-4 has separate early topical/ophthalmic research',
      literatureDoseRange:
        'No established human systemic dose. Preclinical animal and equine literature varies widely without standardized human pharmacokinetic scaling; not approved for systemic human use.',
      halfLife: 'Not established in humans for the TB-500 LKKTETQ fragment; do not infer from full-length Thymosin Beta-4 or generic peptide kinetics',
      bioavailabilityAndAbsorption:
        'Poor oral stability due to rapid GI proteolysis; preclinical studies rely on parenteral or localized tissue models.',
      metabolismAndClearance:
        'Cleaved by endogenous endopeptidases and aminopeptidases into constituent amino acids (Ac-SDKP metabolite reported for native Tβ4).',
      clinicalContextNote:
        'Do not confuse early-stage topical/ophthalmic full-length Thymosin Beta-4 trials with unapproved systemic TB-500 fragment products.',
      sourceReference: 'FDA PCAC/FDA bulk-substance review of Thymosin Beta-4 fragment LKKTETQ (TB-500); full-length Tβ4 literature is not direct TB-500 evidence',
    },
    commonSideEffects: [
      'No validated human systemic safety database',
      'Transient lethargy or headache reported anecdotally',
      'Theoretical proliferative/angiogenic risk in occult neoplasia',
    ],
    contraindications: [
      'Active malignancy: no human safety data for the TB-500 fragment; theoretical preclinical concern only, not a labelled clinical contraindication.',
      'Pregnancy or breastfeeding.',
      'Competitive sports (WADA prohibited substance).',
    ],
    redFlags: [
      {
        id: 'tb500-rf-1',
        symptom: 'Unexplained swelling, rapid heart rate, or systemic allergic reaction',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Stop exposure immediately and seek urgent medical assessment.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Support connective tissue remodeling through adequate daily protein (1.4–1.6 g/kg) and omega-3 fatty acids.',
      hydrationFloorNote:
        '2.5 L daily hydration supports synovial and fascial tissue viscosity.',
      mealTimingSummary:
        'Consistent protein intake every 4–5 waking hours maintains positive nitrogen balance.',
      giToleranceTips: [
        'Favor whole-food anti-inflammatory patterns (Mediterranean) over unproven systemic compounds.',
      ],
      micronutrientFocus: ['Vitamin C', 'Magnesium', 'Omega-3 EPA/DHA'],
      timelineWindows: [
        {
          hourLabel: '08:00',
          phase: 'Hydration & Omega-3',
          guidance: '500 mL water + breakfast with flax, chia, or fatty fish.',
          focus: 'hydration',
        },
        {
          hourLabel: '13:00',
          phase: 'Protein + Polyphenols',
          guidance: '35 g protein with dark leafy greens and olive oil.',
          focus: 'protein',
        },
        {
          hourLabel: '19:00',
          phase: 'Recovery Nutrition',
          guidance: 'Balanced dinner supporting overnight tissue turnover.',
          focus: 'fiber',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'tb500-ev-1',
        studyTitle: 'FDA Safety Review of Thymosin Beta-4 Fragment (LKKTETQ), Also Known as TB-500',
        studyType: 'Regulatory Safety Review',
        grade: 'C',
        year: 2026,
        citation: 'U.S. FDA, Certain Bulk Drug Substances for Use in Compounding That May Present Significant Safety Risks; TB-500 fragment (LKKTETQ).',
        keyFinding:
          'Full-length endogenous Tβ4 has been studied for cell migration and wound repair; these findings do not establish efficacy or safety of the TB-500 LKKTETQ fragment.',
        limitations: 'This regulatory safety review is not evidence for full-length thymosin beta-4 efficacy and does not establish safety or efficacy of TB-500 fragment products.',

      sourceIds: ['fda-compounding-safety-review-2026'],
    },
    ],
    structureProfile: {
      backboneTurns: 1.4,
      loopRadius: 0.85,
      sequenceSnippet: 'Ac-Leu-Lys-Lys-Thr-Glu-Thr-Gln-OH',
      motifSegments: [
        {
          name: 'Actin-Binding Motif (LKKTETQ)',
          role: 'Interacts with monomeric G-actin in preclinical assays',
          residueRange: 'Residues 17–23',
          colorHex: '#38BDF8',
        },
      ],
    },
    reviewedBy: 'Dr. R. Chen, PharmD (Clinical Pharmacology)',
    reviewedDate: '2026-10-29',
  },
  {
    id: 'cjc1295',
    name: 'CJC-1295 (Mod GRF 1-29)',
    aliases: ['Modified GRF (1-29)', 'Tetrasubstituted GHRH'],
    pharmacologicalClass: 'Investigational GHRH(1-29) Analog',
    regulatoryStatus: 'investigational',
    regulatoryNote: 'NOT FDA/EMA approved. The human Phase II pharmacokinetic study cited in this record evaluated long-acting CJC-1295 DAC, not short-acting Mod GRF (1-29) without DAC. Do not transfer DAC results to this distinct variant; prohibited by WADA.',
    evidenceGrade: 'C',
    aminoAcidCount: 29,
    molecularWeightDa: 3367.9,
    primaryReceptors: ['GHRHR'],
    targetSystems: ['endocrine_pituitary', 'musculoskeletal'],
    mechanismSummary:
      'Tetrasubstituted 29-amino-acid GHRH analog (without DAC) engineered to resist DPP-4 cleavage and stimulate transient pituitary growth hormone pulses.',
    plainLanguageOverview:
      'An unapproved growth-hormone-releasing peptide analog researched in early-stage studies; chronic IGF-1 elevation carries metabolic, fluid-retention, and proliferative risks.',
    pharmacology: {
      routesStudied: 'Subcutaneous (SC) injection in early-phase human PK research',
      literatureDoseRange:
        'No approved or validated therapeutic dose for Mod GRF (1-29) without DAC. The cited Teichman et al. study tested long-acting CJC-1295 DAC; its exposures must not be transferred to this distinct short-acting variant.',
      halfLife: 'Not established by the cited human study for Mod GRF (1-29) without DAC. Teichman et al. reported 5.8–8.1 days for the long-acting DAC variant only.',
      bioavailabilityAndAbsorption:
        'Subcutaneous absorption in early PK cohorts; tetrasubstitution (D-Ala2, Gln8, Ala15, Leu27) reduces rapid DPP-4 cleavage compared to native GHRH(1-29).',
      metabolismAndClearance:
        'Hepatic and renal peptide proteolysis; secondary endocrine clearance governed by somatostatin negative feedback and IGF-1 binding proteins.',
      clinicalContextNote:
        'Clinical development of CJC-1295 with DAC was discontinued during Phase II; consult an endocrinologist regarding approved diagnostic or therapeutic options.',
      sourceReference: 'Teichman SL et al., JCEM. 2006;91(3):799-805; PMID 16352683; DOI 10.1210/jc.2005-1536 (long-acting DAC variant only; not direct evidence for Mod GRF 1-29)',
    },
    commonSideEffects: [
      'Facial flushing, transient warmth, and head rush',
      'Water retention, joint aches, and reduced insulin sensitivity',
      'Risk of pituitary desensitization or inappropriate IGF-1 elevation',
    ],
    contraindications: [
      'Active malignancy: theoretical GH/IGF-1 pathway concern; no product-label contraindication for Mod GRF 1-29 established in this evidence set.',
      'Diabetes or impaired glucose tolerance without specialist supervision.',
      'Pregnancy or lactation.',
    ],
    redFlags: [
      {
        id: 'cjc-rf-1',
        symptom: 'Chest pain, severe dyspnea, or acute allergic flushing with hypotension',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Seek emergency care immediately.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Optimize endogenous GH naturally via 1.4 g/kg protein, resistance training, and sleep before any pharmacologic consideration.',
      hydrationFloorNote:
        '2.5 L daily fluids with moderated sodium to prevent peripheral edema.',
      mealTimingSummary:
        'Avoid large high-sugar meals right before sleep, as high insulin blunts natural nocturnal GH pulses.',
      giToleranceTips: [
        'Emphasize low-glycemic, magnesium-rich dinners at least 3 hours prior to sleep.',
      ],
      micronutrientFocus: ['Magnesium', 'Zinc', 'Vitamin D'],
      timelineWindows: [
        {
          hourLabel: '07:30',
          phase: 'Morning Sunlight & Hydration',
          guidance: '500 mL water + circadian light exposure.',
          focus: 'hydration',
        },
        {
          hourLabel: '13:00',
          phase: 'Lean Protein & Complex Carbs',
          guidance: '35 g protein with high-fiber vegetables.',
          focus: 'protein',
        },
        {
          hourLabel: '19:00',
          phase: 'Early Low-Glycemic Dinner',
          guidance: 'Finish dinner 3 hours before bed to protect natural nocturnal GH rhythm.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'cjc-ev-1',
        studyTitle: 'Prolonged Stimulation of Growth Hormone (GH) and Insulin-Like Growth Factor I Secretion by CJC-1295, a Long-Acting Analog of GH-Releasing Hormone, in Healthy Adults',
        studyType: 'Randomized Controlled Trial',
        grade: 'C',
        year: 2006,
        citation: 'Teichman SL et al., JCEM. 2006;91(3):799-805. DOI: 10.1210/jc.2005-1536. PMID: 16352683. Study variant: long-acting DAC.',
        keyFinding:
          'Demonstrated dose-dependent increases in mean GH and IGF-1 levels in small healthy-volunteer cohorts.',
        limitations: 'Small healthy-volunteer studies of the long-acting DAC variant; results do not establish PK, safety or efficacy for Mod GRF (1-29) without DAC. No long-term Phase III endpoints.',

      sourceIds: ['study-cjc-ev-1', 'fda-compounding-safety-review-2026'],
    },
    ],
    structureProfile: {
      backboneTurns: 3.0,
      loopRadius: 1.08,
      sequenceSnippet: 'Tyr-D-Ala-Asp-Ala-Ile-Phe-Thr-Gln-Ser-Tyr-Arg-Lys-Val-Leu-Ala-Gln-Leu-Ser-Ala-Arg-Lys-Leu-Leu-Gln-Asp-Ile-Leu-Ser-Arg-NH2',
      motifSegments: [
        {
          name: 'D-Ala2 / Gln8 / Ala15 / Leu27 Substitutions',
          role: 'Stabilizes the 29-residue GHRH core against enzymatic proteolysis',
          residueRange: 'Residues 1–29',
          colorHex: '#A78BFA',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-10-15',
  },
  ...EXTENDED_PEPTIDE_COMPOUNDS,
];

export const INTERACTION_RULES: InteractionRule[] = [
  // Compound <-> Compound
  {
    id: 'rule-sema-tirz',
    type: 'compound_compound',
    compoundId: 'semaglutide',
    targetId: 'tirzepatide',
    severity: 'major',
    title: 'Concomitant GLP-1 Therapy Not Recommended by Semaglutide Label',
    mechanism:
      'Both semaglutide and tirzepatide strongly activate GLP-1 receptors. Concurrent exposure compounds gastrointestinal motility inhibition, severe nausea, dehydration, and pancreatitis risk without additive clinical benefit.',
    discussionPrompt:
      'Ask your prescriber why two GLP-1-active agents are selected; clinical guidelines avoid overlapping incretin therapies.',
    citation: 'FDA WEGOVY Prescribing Information — concomitant use with other GLP-1 RAs not recommended',
    sourceIds: ['fda-wegovy-pi-2026', 'fda-zepbound-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-sema-lira',
    type: 'compound_compound',
    compoundId: 'semaglutide',
    targetId: 'liraglutide',
    severity: 'major',
    title: 'Concomitant GLP-1 Receptor Agonist Use Not Recommended',
    mechanism:
      'Combining weekly semaglutide with daily liraglutide causes overlapping GLP-1 receptor saturation and high risk of severe GI intolerance or hypoglycemia.',
    discussionPrompt:
      'Confirm with your prescriber that only a single GLP-1 agonist is part of a treatment plan.',
    citation: 'FDA WEGOVY and SAXENDA Prescribing Information — concomitant GLP-1 RA use not recommended',
    sourceIds: ['fda-wegovy-pi-2026', 'fda-saxenda-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-tirz-lira',
    type: 'compound_compound',
    compoundId: 'tirzepatide',
    targetId: 'liraglutide',
    severity: 'major',
    title: 'Overlapping Incretin Therapy — Combination Not Recommended',
    mechanism:
      'Concurrent tirzepatide and liraglutide over-stimulate GLP-1 pathways, elevating severe gastric stasis and dehydration risk.',
    discussionPrompt:
      'Discuss transitioning rather than combining incretin therapies with your prescriber.',
    citation: 'FDA SAXENDA Prescribing Information — concomitant GLP-1 RA use not recommended; no direct pair trial identified',
    sourceIds: ['fda-zepbound-pi-2026', 'fda-saxenda-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-tesa-cjc',
    type: 'compound_compound',
    compoundId: 'tesamorelin',
    targetId: 'cjc1295',
    severity: 'major',
    title: 'Overlapping Pituitary GHRH Axis Stimulation',
    mechanism:
      'Tesamorelin and CJC-1295 are GHRH-pathway agents, but their component studies do not evaluate the combination. Pair-specific GH/IGF-1 effects and clinical outcomes remain unestablished.',
    discussionPrompt:
      'Discuss IGF-1 monitoring and avoid unapproved overlapping GHRH analogs with your endocrinologist.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-tesa-ev-1', 'study-cjc-ev-1'],
  },
  {
    id: 'rule-bpc-tb500',
    type: 'compound_compound',
    compoundId: 'bpc157',
    targetId: 'tb500',
    severity: 'major',
    title: 'Unstudied Dual Investigational Angiogenic / Proliferative Pathways',
    mechanism:
      'No human clinical coadministration evidence was identified for BPC-157 plus the TB-500 LKKTETQ fragment. Separate preclinical and regulatory safety information does not demonstrate that combined exposure multiplies risk or establishes a pair-specific interaction.',
    discussionPrompt:
      'Bring questions about evidence-based physical therapy and approved recovery options to your physician.',
    citation: 'Evidence basis: no direct evidence. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. R. Chen, PharmD',

    evidenceBasis: 'no_direct_evidence',

    sourceIds: ['study-bpc-ev-1', 'fda-compounding-safety-review-2026'],
  },
  {
    id: 'rule-glp1-pt141',
    type: 'compound_compound',
    compoundId: 'semaglutide',
    targetId: 'bremelanotide',
    severity: 'moderate',
    title: 'Additive Nausea & Volume Depletion Risk',
    mechanism:
      'Separate product labels describe gastrointestinal adverse effects and nausea, but no direct coadministration study or established pharmacokinetic interaction was identified. Potential symptom overlap is not a demonstrated interaction.',
    discussionPrompt:
      'Ask your prescriber about timing, hydration strategies, and anti-nausea planning if both are prescribed.',
    citation: 'Evidence basis: no direct evidence. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. R. Chen, PharmD',

    evidenceBasis: 'no_direct_evidence',

    sourceIds: ['fda-wegovy-pi-2026', 'fda-vyleesi-pi-2026'],
  },

  // Compound <-> Drug Class
  {
    id: 'rule-sema-insulin',
    type: 'compound_drug',
    compoundId: 'semaglutide',
    targetId: 'insulin_sulfonylurea',
    severity: 'major',
    title: 'Elevated Hypoglycemia Risk with Insulin or Sulfonylureas',
    mechanism:
      'GLP-1 receptor activation amplifies insulin secretion when combined with exogenous insulin or secretagogues, requiring clinician dose adjustment.',
    discussionPrompt:
      'Ask your prescriber whether blood glucose monitoring frequency or insulin/sulfonylurea adjustments are needed.',
    citation: 'FDA Prescribing Information — Semaglutide',
    sourceIds: ['fda-wegovy-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-tirz-insulin',
    type: 'compound_drug',
    compoundId: 'tirzepatide',
    targetId: 'insulin_sulfonylurea',
    severity: 'major',
    title: 'Elevated Hypoglycemia Risk with Insulin or Sulfonylureas',
    mechanism:
      'Dual GIP/GLP-1 agonism significantly lowers post-prandial and fasting glucose, increasing hypoglycemia risk alongside insulin or sulfonylureas.',
    discussionPrompt:
      'Review hypoglycemia thresholds and rescue carbohydrate plans with your prescriber.',
    citation: 'FDA ZEPBOUND Prescribing Information (2026), Sections 5.7 and 7.1 — hypoglycemia risk with concomitant insulin or insulin secretagogues',
    sourceIds: ['fda-zepbound-pi-2026'],
        evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-lira-insulin',
    type: 'compound_drug',
    compoundId: 'liraglutide',
    targetId: 'insulin_sulfonylurea',
    severity: 'major',
    title: 'Elevated Hypoglycemia Risk with Insulin or Sulfonylureas',
    mechanism:
      'Additive glucose-lowering effect increases symptomatic hypoglycemia risk.',
    discussionPrompt:
      'Ask your clinician about glucose monitoring when starting or adjusting therapy.',
    citation: 'FDA Prescribing Information — Liraglutide',
    sourceIds: ['fda-saxenda-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-sema-oral',
    type: 'compound_drug',
    compoundId: 'semaglutide',
    targetId: 'oral_narrow_index',
    severity: 'moderate',
    title: 'Oral Medication Absorption — Formulation-Specific Evidence',
    mechanism:
      'Semaglutide delays gastric emptying, but evidence differs by formulation: in clinical pharmacology trials with once-weekly injectable semaglutide, no effect on tested oral-drug absorption was observed; with oral semaglutide tablets, levothyroxine exposure increased 33%. Labels advise monitoring oral medicines with a narrow therapeutic index or requiring clinical monitoring. This does not establish equivalent effects for warfarin or oral contraceptives.',
    discussionPrompt:
      'Ask your pharmacist or prescriber whether formulation-specific monitoring is needed for oral medicines with a narrow therapeutic index or that require clinical monitoring.',
    citation: 'FDA WEGOVY Prescribing Information (2026), Section 7.2 — injectable semaglutide study and oral-tablet levothyroxine interaction',
    sourceIds: ['fda-wegovy-pi-2026'],
        evidenceBasis: 'formulation_specific_label',
    reviewedBy: 'Dr. R. Chen, PharmD',
  },
  {
    id: 'rule-tirz-oral',
    type: 'compound_drug',
    compoundId: 'tirzepatide',
    targetId: 'oral_narrow_index',
    severity: 'major',
    title: 'Reduced Oral Contraceptive & Narrow-Index Drug Exposure',
    mechanism:
      'Tirzepatide has a specific clinical warning regarding reduced bioavailability of oral hormonal contraceptives during initiation/escalation and altered absorption of narrow-therapeutic-index oral drugs.',
    discussionPrompt:
      'Ask your prescriber about backup non-oral contraception or lab monitoring for narrow-index medications.',
    citation: 'FDA Prescribing Information — Tirzepatide Section 7.2',
    sourceIds: ['fda-zepbound-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. R. Chen, PharmD',
  },
  {
    id: 'rule-pt141-bp',
    type: 'compound_drug',
    compoundId: 'bremelanotide',
    targetId: 'antihypertensives',
    severity: 'moderate',
    title: 'Transient Blood Pressure Increase — Antihypertensive Interaction Unestablished',
    mechanism:
      'The VYLEESI label describes transient blood-pressure increases and heart-rate reductions. It contraindicates use in uncontrolled hypertension or known cardiovascular disease, but does not establish a specific interaction with antihypertensive medicines.',
    discussionPrompt:
      'Review baseline blood pressure control and cardiovascular history with the prescriber; this entry does not establish a drug interaction with antihypertensives.',
    citation: 'FDA VYLEESI Prescribing Information (2026), Sections 4 and 5.1 — contraindications and transient haemodynamic effects',
    sourceIds: ['fda-vyleesi-pi-2026'],
        evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. R. Chen, PharmD',
  },
  {
    id: 'rule-tesa-steroids',
    type: 'compound_drug',
    compoundId: 'tesamorelin',
    targetId: 'corticosteroids',
    severity: 'moderate',
    title: 'Antagonistic Effects on Insulin Sensitivity & Glycemia',
    mechanism:
      'EGRIFTA WR section 7.2 states that patients receiving glucocorticoid replacement for previously diagnosed hypoadrenalism may require increased maintenance or stress doses after tesamorelin initiation. This is a specific replacement-therapy warning, not a general claim that all corticosteroid use causes hyperglycaemia or that all tesamorelin formulations have identical labelling.',
    discussionPrompt:
      'Discuss fasting glucose and HbA1c monitoring with your physician.',
    citation: 'Mechanistic glycaemic extrapolation; no direct tesamorelin/systemic glucocorticoid interaction study identified',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'direct_label',

    sourceIds: ['dailymed-egrifta-wr-pi-2025'],
  },

  // Compound <-> Condition
  {
    id: 'rule-sema-mtc',
    type: 'compound_condition',
    compoundId: 'semaglutide',
    targetId: 'mtc_men2',
    severity: 'contraindicated',
    title: 'Boxed Contraindication: Personal or Family History of MTC / MEN2',
    mechanism:
      'GLP-1 receptor agonists caused thyroid C-cell tumors in rodent studies and carry an absolute contraindication in individuals with personal or family history of Medullary Thyroid Carcinoma or MEN2.',
    discussionPrompt:
      'Share any personal or family thyroid cancer history immediately with your prescriber.',
    citation: 'FDA Boxed Warning — GLP-1 Receptor Agonists',
    sourceIds: ['fda-wegovy-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-tirz-mtc',
    type: 'compound_condition',
    compoundId: 'tirzepatide',
    targetId: 'mtc_men2',
    severity: 'contraindicated',
    title: 'Boxed Contraindication: Personal or Family History of MTC / MEN2',
    mechanism:
      'Absolute contraindication due to C-cell thyroid tumor findings in preclinical rodent carcinogenicity studies.',
    discussionPrompt:
      'Discuss alternative non-incretin options with your physician.',
    citation: 'FDA Boxed Warning — Tirzepatide',
    sourceIds: ['fda-zepbound-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-lira-mtc',
    type: 'compound_condition',
    compoundId: 'liraglutide',
    targetId: 'mtc_men2',
    severity: 'contraindicated',
    title: 'Boxed Contraindication: Personal or Family History of MTC / MEN2',
    mechanism:
      'Absolute contraindication across the GLP-1 receptor agonist class.',
    discussionPrompt:
      'Inform your clinician of any family history of MTC or MEN2.',
    citation: 'FDA Boxed Warning — Liraglutide',
    sourceIds: ['fda-saxenda-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-sema-pancreatitis',
    type: 'compound_condition',
    compoundId: 'semaglutide',
    targetId: 'pancreatitis_history',
    severity: 'major',
    title: 'Acute Pancreatitis Warning — Prior-History Restriction Not Established',
    mechanism:
      'WEGOVY labeling reports acute pancreatitis and directs discontinuation and evaluation if suspected. The current label does not state that a prior history of pancreatitis is a formal contraindication or that alternative therapy is universally preferred. This entry is an evidence boundary, not a prior-history interaction finding.',
    discussionPrompt:
      'Review prior pancreatitis and current symptoms with the prescriber; do not treat this catalogue entry as a formal contraindication or an automatic exclusion.',
    citation: 'Current WEGOVY Prescribing Information, acute pancreatitis warning; no current prior-history contraindication or blanket alternative-therapy instruction identified.',
    sourceIds: ['fda-wegovy-pi-2026'],
    evidenceBasis: 'no_direct_evidence',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-tirz-pancreatitis',
    type: 'compound_condition',
    compoundId: 'tirzepatide',
    targetId: 'pancreatitis_history',
    severity: 'major',
    title: 'Acute Pancreatitis Warning — Prior-History Restriction Not Established',
    mechanism:
      'ZEPBOUND labeling reports acute pancreatitis and directs discontinuation and evaluation if suspected. The current label does not state that a prior history of pancreatitis is a formal contraindication or that alternative therapy is universally preferred. This entry is an evidence boundary, not a prior-history interaction finding.',
    discussionPrompt:
      'Review prior pancreatitis and current symptoms with the prescriber; do not treat this catalogue entry as a formal contraindication or an automatic exclusion.',
    citation: 'Current ZEPBOUND Prescribing Information, acute pancreatitis warning; no current prior-history contraindication or blanket alternative-therapy instruction identified.',
    sourceIds: ['fda-zepbound-pi-2026'],
    evidenceBasis: 'no_direct_evidence',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-glp1-gastroparesis',
    type: 'compound_condition',
    compoundId: 'semaglutide',
    targetId: 'gastroparesis',
    severity: 'major',
    title: 'Preexisting Severe Gastroparesis',
    mechanism:
      'GLP-1 agonists further delay gastric emptying and are not recommended in severe gastroparesis.',
    discussionPrompt:
      'Discuss motility symptoms and gastric emptying history with your gastroenterologist.',
    citation: 'FDA WEGOVY Prescribing Information — severe gastrointestinal adverse reactions / severe gastroparesis precaution',
    sourceIds: ['fda-wegovy-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-tirz-gastroparesis',
    type: 'compound_condition',
    compoundId: 'tirzepatide',
    targetId: 'gastroparesis',
    severity: 'major',
    title: 'Preexisting Severe Gastroparesis',
    mechanism:
      'Delayed gastric emptying may severely worsen preexisting GI motility disorders.',
    discussionPrompt:
      'Discuss gastroparesis diagnosis with your prescriber.',
    citation: 'FDA Prescribing Information — Tirzepatide',
    sourceIds: ['fda-zepbound-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-pt141-htn',
    type: 'compound_condition',
    compoundId: 'bremelanotide',
    targetId: 'uncontrolled_hypertension',
    severity: 'contraindicated',
    title: 'Contraindicated in Uncontrolled Hypertension or CVD',
    mechanism:
      'Transient post-dose elevations in systolic and diastolic blood pressure pose cardiovascular risk in uncontrolled hypertension.',
    discussionPrompt:
      'Confirm blood pressure control and cardiovascular clearance with your clinician.',
    citation: 'FDA Prescribing Information — Bremelanotide Contraindications',
    sourceIds: ['fda-vyleesi-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. R. Chen, PharmD',
  },
  {
    id: 'rule-tesa-cancer',
    type: 'compound_condition',
    compoundId: 'tesamorelin',
    targetId: 'active_malignancy',
    severity: 'contraindicated',
    title: 'Contraindicated in Active Malignancy',
    mechanism:
      'Elevations in IGF-1 and growth hormone signaling are contraindicated in active neoplasia.',
    discussionPrompt:
      'Coordinate any endocrine therapy review with your oncologist.',
    citation: 'FDA Prescribing Information — Egrifta',
    sourceIds: ['fda-egrifta-sv-pi-2024'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-bpc-cancer',
    type: 'compound_condition',
    compoundId: 'bpc157',
    targetId: 'active_malignancy',
    severity: 'major',
    title: 'Uncertain Theoretical Angiogenesis Concern — Not an Established Contraindication',
    mechanism:
      'The cited BPC-157 source is a preclinical/narrative review. It does not establish human tumour promotion, cancer recurrence risk or a clinical contraindication. This remains a theoretical safety gap.',
    discussionPrompt:
      'Consult your oncologist before using any unapproved peptide or supplement.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. R. Chen, PharmD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-bpc-ev-1'],
  },
  {
    id: 'rule-tb500-cancer',
    type: 'compound_condition',
    compoundId: 'tb500',
    targetId: 'active_malignancy',
    severity: 'major',
    title: 'Unknown Oncology Safety of TB-500 Fragment — Not an Established Contraindication',
    mechanism:
      'No human oncologic safety data or clinical TB-500 cancer interaction evidence was identified. FDA compounding safety information is not an oncologic assessment and does not establish tumour promotion or a formal contraindication.',
    discussionPrompt:
      'Consult your oncologist before any investigational compound.',
    citation: 'No direct human oncologic interaction evidence or authoritative product-label source identified.',
    reviewedBy: 'Dr. R. Chen, PharmD',

    evidenceBasis: 'no_direct_evidence',

    sourceIds: [],
  },
  {
    id: 'rule-cjc-cancer',
    type: 'compound_condition',
    compoundId: 'cjc1295',
    targetId: 'active_malignancy',
    severity: 'major',
    title: 'Theoretical GH/IGF-1 Concern — No Established CJC-1295 Contraindication',
    mechanism:
      'Tesamorelin product labelling addresses active malignancy for tesamorelin specifically. The CJC-1295 DAC healthy-volunteer study does not establish cancer outcomes or a CJC-1295-specific formal contraindication; any GH/IGF-1 concern is extrapolative.',
    discussionPrompt:
      'Discuss safe recovery and metabolic support with your oncology team.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-cjc-ev-1', 'fda-egrifta-sv-pi-2024'],
  },
  ...EXTENDED_INTERACTION_RULES,
];
