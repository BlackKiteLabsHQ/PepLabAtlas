import type { PeptideCompound } from '../types/peptide';

export const EXTENDED_PEPTIDE_COMPOUNDS: PeptideCompound[] = [
  {
    id: 'dulaglutide',
    name: 'Dulaglutide',
    aliases: ['Trulicity', 'GLP-1-Fc Fusion'],
    pharmacologicalClass: 'GLP-1 Receptor Agonist (IgG4-Fc Fusion)',
    regulatoryStatus: 'approved_rx',
    regulatoryNote:
      'FDA/EMA approved once-weekly prescription therapy for Type 2 diabetes and cardiovascular risk reduction in adults with T2D.',
    evidenceGrade: 'A',
    aminoAcidCount: 274,
    molecularWeightDa: 59669.8,
    primaryReceptors: ['GLP-1R'],
    targetSystems: ['gi_pancreas', 'hypothalamus_cns', 'vascular_endothelium'],
    mechanismSummary:
      'Dimeric fusion protein linking DPP-4-protected human GLP-1(7-37) analogs to a modified human IgG4 Fc fragment, slowing renal clearance to enable weekly dosing.',
    plainLanguageOverview:
      'Once-weekly prescription GLP-1 analog studied extensively for blood glucose control and long-term cardiovascular event reduction in Type 2 diabetes.',
    pharmacology: {
      routesStudied: 'Subcutaneous (SC) weekly injection',
      literatureDoseRange:
        'FDA-labeled clinical ranges: 0.75 mg to 4.5 mg/week SC in Type 2 diabetes (AWARD & REWIND trials). Individual dosing must be prescribed by a clinician.',
      halfLife: '~5 days (120 hours)',
      bioavailabilityAndAbsorption:
        '~47–65% subcutaneous bioavailability depending on dose strength; large IgG4-Fc molecular weight (~60 kDa) slows lymphatic absorption (Tmax ~48 hours).',
      metabolismAndClearance:
        'Catabolized via general protein degradation pathways into constituent peptides and amino acids rather than hepatic CYP enzymes.',
      clinicalContextNote:
        'Large fusion structure prevents rapid glomerular filtration; dose adjustments are generally not required for mild-to-moderate renal impairment, though GI hydration remains critical.',
      sourceReference: 'FDA Prescribing Information (Trulicity); Gerstein HC et al., Lancet. 2019',
    },
    commonSideEffects: [
      'Nausea, diarrhea, and abdominal discomfort during early titration',
      'Decreased appetite and mild fatigue',
      'Injection-site erythema',
    ],
    contraindications: [
      'Personal or family history of MTC or MEN2.',
      'Known serious hypersensitivity to dulaglutide or excipients.',
      'Not indicated for Type 1 diabetes or diabetic ketoacidosis.',
    ],
    redFlags: [
      {
        id: 'dula-rf-1',
        symptom: 'Severe persistent epigastric pain radiating to the back with nausea or vomiting',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Possible acute pancreatitis requiring immediate clinical workup.',
      },
      {
        id: 'dula-rf-2',
        symptom: 'Sudden visual changes or worsening diabetic retinopathy symptoms',
        urgency: 'prompt_prescriber',
        clinicalContext: 'Rapid glycemic improvement warrants prompt ophthalmologic review.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Distribute 1.2–1.5 g/kg protein evenly across 3 meals to preserve lean body mass and stabilize post-meal glycemia.',
      hydrationFloorNote:
        'Maintain 2.2–2.8 L fluids daily, increasing electrolytes if loose stools occur.',
      mealTimingSummary:
        'Consistent carbohydrate-to-protein ratios at each meal help prevent glycemic swings alongside concurrent therapies.',
      giToleranceTips: [
        'Keep added fats moderate on injection day and the following 48 hours.',
        'Favor cooked vegetables and soluble fiber over raw high-roughage salads if bloated.',
      ],
      micronutrientFocus: ['Vitamin B12', 'Magnesium', 'Potassium', 'Vitamin D'],
      timelineWindows: [
        {
          hourLabel: '07:30',
          phase: 'Morning Hydration',
          guidance: '400 mL water with light electrolytes before coffee.',
          focus: 'hydration',
        },
        {
          hourLabel: '08:30',
          phase: 'Protein + Low-GI Breakfast',
          guidance: '25–30 g protein paired with steel-cut oats or berries.',
          focus: 'protein',
        },
        {
          hourLabel: '13:00',
          phase: 'Balanced Midday Fiber',
          guidance: 'Lean poultry or fish with cooked greens and olive oil.',
          focus: 'fiber',
        },
        {
          hourLabel: '19:00',
          phase: 'Light Early Dinner',
          guidance: 'Finish light meal 3 hours before sleep.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'dula-ev-1',
        studyTitle: 'REWIND: Dulaglutide and Cardiovascular Outcomes in Type 2 Diabetes',
        studyType: 'Randomized Controlled Trial',
        grade: 'A',
        year: 2019,
        citation: 'Gerstein HC et al., Lancet. 2019;394(10193):121-130',
        keyFinding:
          'Reduced major adverse cardiovascular events by 12% over 5.4 years median follow-up across primary and secondary prevention cohorts.',
        limitations: 'Conducted in adults >=50 years with Type 2 diabetes and cardiovascular risk factors.',

      sourceIds: ['study-dula-ev-1'],
    },
    ],
    structureProfile: {
      backboneTurns: 4.8,
      loopRadius: 1.4,
      sequenceSnippet: 'GLP-1(7-37)[Gly8,Glu22,Gly36]-Linker-Human IgG4 Fc Chimera',
      motifSegments: [
        {
          name: 'Modified GLP-1 Moiety',
          role: 'Activates GLP-1R with Gly8 substitution blocking DPP-4 cleavage',
          residueRange: 'Domains 1–31',
          colorHex: '#06B6D4',
        },
        {
          name: 'IgG4-Fc Fusion Scaffold',
          role: 'Extends circulatory half-life to ~5 days via FcRn recycling',
          residueRange: 'Fc Hinge–CH3',
          colorHex: '#10B981',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-10-20',
  },
  {
    id: 'retatrutide',
    name: 'Retatrutide (LY3437943)',
    aliases: ['Triple G Agonist', 'GGG Tri-Agonist'],
    pharmacologicalClass: 'Investigational Triple GIP / GLP-1 / Glucagon Receptor Agonist',
    regulatoryStatus: 'investigational',
    regulatoryNote:
      'NOT FDA/EMA approved. Currently in Phase 3 clinical trials (TRIUMPH program); unapproved outside regulated clinical research.',
    evidenceGrade: 'B',
    aminoAcidCount: 39,
    molecularWeightDa: 4731.3,
    primaryReceptors: ['GIPR', 'GLP-1R', 'GCGR'],
    targetSystems: ['hypothalamus_cns', 'gi_pancreas', 'vascular_endothelium'],
    mechanismSummary:
      'Single 39-amino-acid acylated peptide engineered with GIP-backbone modifications to co-activate GIP, GLP-1, and glucagon receptors, combining appetite suppression with hepatic lipid oxidation.',
    plainLanguageOverview:
      'An investigational triple-hormone incretin/glucagon peptide showing pronounced Phase 2 weight and liver-fat reductions, still awaiting Phase 3 safety completion.',
    pharmacology: {
      routesStudied: 'Subcutaneous (SC) weekly injection in Phase 1/2/3 clinical trials',
      literatureDoseRange:
        'Investigational Phase 2 trial cohorts evaluated 1 mg to 12 mg/week SC with slow step-wise titration (Jastreboff et al., 2023). Not approved for clinical prescribing.',
      halfLife: '~6 days (~144 hours)',
      bioavailabilityAndAbsorption:
        'Subcutaneous depot absorption mediated by a C20 fatty diacid moiety binding serum albumin.',
      metabolismAndClearance:
        'Peptide backbone proteolysis and fatty-acid beta-oxidation; cleared via renal and biliary routes.',
      clinicalContextNote:
        'Glucagon receptor co-activation increases resting heart rate transiently (up to ~5–7 bpm peak in Phase 2), requiring cardiovascular safety completion in Phase 3.',
      sourceReference: 'Jastreboff AM et al., N Engl J Med. 2023;389(6):514-526; Coskun T et al., Cell Metab. 2022',
    },
    commonSideEffects: [
      'Nausea, vomiting, diarrhea, and early satiety (dose-dependent)',
      'Transient resting heart rate elevation',
      'Skin sensitivity (dysesthesia) reported in higher-dose Phase 2 cohorts',
    ],
    contraindications: [
      'Precaution only: personal/family MTC or MEN2; no retatrutide product label exists and class extrapolation is not a proven contraindication.',
      'Pregnancy or lactation.',
      'Significant cardiac arrhythmia or uncontrolled tachyarrhythmia.',
    ],
    redFlags: [
      {
        id: 'reta-rf-1',
        symptom: 'Persistent palpitations, resting tachycardia, or chest discomfort',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Glucagon/incretin co-agonism requires urgent cardiac evaluation if symptomatic.',
      },
      {
        id: 'reta-rf-2',
        symptom: 'Severe abdominal pain with persistent vomiting',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Evaluate urgently for pancreatitis or gallbladder complications.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'High-priority protein target (1.4–1.6 g/kg reference weight) with resistance training to protect lean skeletal muscle during rapid energy deficits.',
      hydrationFloorNote:
        '2.5–3.0 L/day fluids with electrolytes to prevent orthostasis and constipation.',
      mealTimingSummary:
        'Small, frequent protein-anchored meals; avoid skipping nutrition entirely during appetite suppression.',
      giToleranceTips: [
        'Use liquid or blended protein sources when solid food appetite is very low.',
        'Monitor hydration and magnesium intake daily.',
      ],
      micronutrientFocus: ['Vitamin B12', 'Iron', 'Magnesium', 'Calcium', 'Vitamin D'],
      timelineWindows: [
        {
          hourLabel: '07:30',
          phase: 'Electrolyte Start',
          guidance: '500 mL water with sodium/potassium electrolytes.',
          focus: 'hydration',
        },
        {
          hourLabel: '09:00',
          phase: 'Compact Protein Meal',
          guidance: '30 g whey/soy or Greek yogurt bowl.',
          focus: 'protein',
        },
        {
          hourLabel: '13:30',
          phase: 'Nutrient-Dense Lunch',
          guidance: 'Lean protein + cooked vegetables + micronutrients.',
          focus: 'fiber',
        },
        {
          hourLabel: '19:00',
          phase: 'Early Light Dinner',
          guidance: 'Gentle protein meal; avoid greasy foods.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'reta-ev-1',
        studyTitle: 'Triple-Hormone-Receptor Agonist Retatrutide for Obesity — A Phase 2 Trial',
        studyType: 'Randomized Controlled Trial',
        grade: 'B',
        year: 2023,
        citation: 'Jastreboff AM et al., N Engl J Med. 2023;389(6):514-526',
        keyFinding:
          'In this 48-week Phase 2 trial, the 12 mg cohort had a least-squares mean body-weight change of -24.2% at week 48 versus -2.1% with placebo.',
        limitations: '48-week Phase 2 trial (n=338); Phase 3 cardiovascular and long-term safety data are still pending.',

      sourceIds: ['study-reta-ev-1'],
    },
    ],
    structureProfile: {
      backboneTurns: 4.2,
      loopRadius: 1.28,
      sequenceSnippet: 'Y-Aib-Q-G-T-F-T-S-D-Y-S-I-alphaMeL-L-D-K-K(C20)-A-Q-A-A-F-I-E-Y-L-L-E-G-G-P-S-S-G-A-P-P-P-S',
      motifSegments: [
        {
          name: 'Tri-Receptor Pharmacophore',
          role: 'Balanced activation of GCGR, GIPR, and GLP-1R',
          residueRange: 'Residues 1–16',
          colorHex: '#06B6D4',
        },
        {
          name: 'C20 Fatty Diacid Anchor',
          role: 'Lys17 acylation confers ~6-day weekly exposure',
          residueRange: 'Lys17 Linker',
          colorHex: '#F59E0B',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-11-05',
  },
  {
    id: 'cagrilintide',
    name: 'Cagrilintide',
    aliases: ['AM833', 'Long-Acting Amylin Analog'],
    pharmacologicalClass: 'Investigational Long-Acting Amylin Receptor Agonist',
    regulatoryStatus: 'investigational',
    regulatoryNote:
      'Investigational; not FDA- or EMA-approved as a medicine. Cagrilintide monotherapy and the fixed-dose cagrilintide/semaglutide combination (CagriSema) are distinct development programmes; do not attribute combination-trial findings to cagrilintide monotherapy.',
    evidenceGrade: 'B',
    aminoAcidCount: 37,
    molecularWeightDa: 4409.0,
    primaryReceptors: ['AMY1R', 'AMY3R', 'CTR'],
    targetSystems: ['hypothalamus_cns', 'gi_pancreas'],
    mechanismSummary:
      'Acylated 37-amino-acid peptide analog of human amylin (co-secreted physiologically with insulin) engineered to resist fibril aggregation and activate area postrema satiety circuits.',
    plainLanguageOverview:
      'An investigational analog of the pancreatic hormone amylin that signals fullness in the hindbrain and slows stomach emptying via a non-GLP-1 pathway.',
    pharmacology: {
      routesStudied: 'Subcutaneous (SC) weekly injection in Phase 2/3 clinical trials',
      literatureDoseRange:
        'Investigational Phase 2 monotherapy studied 0.3 mg to 4.5 mg/week SC (Lau et al., 2021); Phase 3 combination trials remain investigational.',
      halfLife: '~7–8 days (160–190 hours)',
      bioavailabilityAndAbsorption:
        'Slow subcutaneous absorption via C20 fatty diacid albumin binding; proline substitutions prevent native amylin amyloid aggregation.',
      metabolismAndClearance:
        'Proteolytic degradation and renal/hepatic peptide catabolism.',
      clinicalContextNote:
        'Amylin analogs add to gastric emptying delay and nausea when paired with incretin agonists, requiring careful prescriber monitoring.',
      sourceReference: 'Lau DCW et al., Lancet. 2021;398(10317):2160-2172',
    },
    commonSideEffects: [
      'Nausea, constipation, and early fullness',
      'Injection-site erythema or induration',
      'Mild fatigue during dose escalation',
    ],
    contraindications: [
      'Severe gastroparesis or GI motility disorders.',
      'Pregnancy or lactation.',
      'Hypoglycemia unawareness if paired with exogenous insulin.',
    ],
    redFlags: [
      {
        id: 'cagri-rf-1',
        symptom: 'Severe vomiting, inability to tolerate fluids, or symptomatic hypoglycemia',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Requires urgent glucose assessment and medical evaluation.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Prioritize 1.2–1.5 g/kg protein in small, frequent meals to offset pronounced early satiety.',
      hydrationFloorNote:
        '2.2–2.8 L daily fluids; sip consistently between meals rather than large boluses with food.',
      mealTimingSummary:
        'Separate liquids from dense solid meals by 20–30 minutes if gastric fullness is noticeable.',
      giToleranceTips: [
        'Choose lower-fat protein preparations and cooked soluble fibers.',
      ],
      micronutrientFocus: ['Vitamin B12', 'Magnesium', 'Iron'],
      timelineWindows: [
        {
          hourLabel: '07:30',
          phase: 'Hydration Window',
          guidance: '450 mL water with electrolytes before breakfast.',
          focus: 'hydration',
        },
        {
          hourLabel: '08:30',
          phase: 'Light Protein Breakfast',
          guidance: '25 g easily digested protein.',
          focus: 'protein',
        },
        {
          hourLabel: '13:00',
          phase: 'Balanced Midday Plate',
          guidance: 'Lean protein + steamed vegetables.',
          focus: 'fiber',
        },
        {
          hourLabel: '19:00',
          phase: 'Evening GI Rest',
          guidance: 'Light dinner >=3 hours before bed.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'cagri-ev-1',
        studyTitle: 'Once-Weekly Cagrilintide for Weight Management in People with Overweight and Obesity',
        studyType: 'Randomized Controlled Trial',
        grade: 'B',
        year: 2021,
        citation: 'Lau DCW et al., Lancet. 2021;398(10317):2160-2172',
        keyFinding:
          'Achieved 10.8% mean weight loss at 26 weeks at the 4.5 mg dose vs. 3.0% with placebo, outperforming liraglutide 3.0 mg.',
        limitations: 'This is monotherapy Phase 2 evidence. Later CagriSema Phase 3 findings concern the fixed-dose cagrilintide/semaglutide combination and cannot be treated as cagrilintide-monotherapy results; the separate monotherapy development programme requires its own evidence assessment.',

      sourceIds: ['study-cagri-ev-1'],
    },
    ],
    structureProfile: {
      backboneTurns: 3.3,
      loopRadius: 1.12,
      sequenceSnippet: 'C20-γGlu-K-C-N-T-A-T-C-A-T-Q-R-L-A-E-F-L-R-H-S-S-N-N-F-G-P-I-L-P-P-T-N-V-G-S-N-T-P-NH2',
      motifSegments: [
        {
          name: 'Disulfide Loop (Cys2–Cys7)',
          role: 'Essential cyclic ring for calcitonin/amylin receptor activation',
          residueRange: 'Residues 2–7',
          colorHex: '#06B6D4',
        },
        {
          name: 'Proline Fibril-Blocking Tail',
          role: 'Prevents amyloid aggregation seen with native human amylin',
          residueRange: 'Residues 25–29',
          colorHex: '#10B981',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-10-28',
  },
  {
    id: 'sermorelin',
    name: 'Sermorelin',
    aliases: ['GRF 1-29', 'GHRH(1-29)-NH2', 'Geref (Discontinued Brand)'],
    pharmacologicalClass: 'GHRH(1-29) Pituitary Secretagogue',
    regulatoryStatus: 'historical_discontinued',
    regulatoryNote:
      'Historical FDA-approved GEREF diagnostic product; discontinued from marketing. FDA determined it was not withdrawn for safety or effectiveness reasons (2013). Current human product availability and authorisation are jurisdiction-specific; compounded wellness use is not thereby approved.',
    evidenceGrade: 'B',
    aminoAcidCount: 29,
    molecularWeightDa: 3357.9,
    primaryReceptors: ['GHRHR'],
    targetSystems: ['endocrine_pituitary', 'musculoskeletal'],
    mechanismSummary:
      'Unmodified first 29 N-terminal amino acids of endogenous human Growth Hormone Releasing Hormone (1-44), representing the minimal sequence retaining full pituitary GHRH receptor agonism.',
    plainLanguageOverview:
      'The shortest biologically active fragment of natural growth hormone releasing hormone; historically studied in pediatric GH deficiency and pituitary diagnostic testing.',
    pharmacology: {
      routesStudied: 'Subcutaneous (SC) or intravenous (IV) bolus in endocrine diagnostic and pediatric trials',
      literatureDoseRange:
        'Historical FDA diagnostic label used 1 mcg/kg IV; historical pediatric trials used 30 mcg/kg/day SC. Adult longevity or fitness protocols lack FDA approval.',
      halfLife: '~11–12 minutes (rapid DPP-4 proteolysis)',
      bioavailabilityAndAbsorption:
        'Rapid absorption after SC administration followed by brisk enzymatic cleavage; pulses pituitary GH briefly while preserving somatostatin negative feedback.',
      metabolismAndClearance:
        'Rapidly inactivated in plasma by dipeptidyl peptidase-4 (DPP-4) and cleared hepatically/renally.',
      clinicalContextNote:
        'Because native GHRH(1-29) is rapidly cleaved by DPP-4, adult clinical efficacy for body composition has not been established in modern Phase 3 trials.',
      sourceReference: 'Prakash A & Goa KL, BioDrugs. 1999;12(2):139-157; Historical FDA Geref NDA',
    },
    commonSideEffects: [
      'Transient facial flushing, warmth, or dizziness',
      'Headache or injection-site redness',
      'Mild fluid retention or arthralgia if IGF-1 rises',
    ],
    contraindications: [
      'Active malignancy: theoretical GH/IGF-1 pathway concern; no current sermorelin product-label contraindication established in this evidence set.',
      'Precaution: untreated hypothyroidism may blunt the GH response; this is not a formal product-label contraindication.',
      'Pregnancy or lactation.',
    ],
    redFlags: [
      {
        id: 'serm-rf-1',
        symptom: 'Severe headache, visual field changes, or acute hypersensitivity reaction',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Evaluate promptly for pituitary or systemic hypersensitivity events.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Support endogenous somatotropic function first with 1.4 g/kg dietary protein and consistent resistance exercise.',
      hydrationFloorNote:
        '2.2–2.5 L daily fluids.',
      mealTimingSummary:
        'Avoid large high-sugar evening meals close to bedtime to support physiological nocturnal GH release.',
      giToleranceTips: [
        'Pair dinner with high-fiber vegetables and lean protein 3 hours before sleep.',
      ],
      micronutrientFocus: ['Zinc', 'Magnesium', 'Vitamin D'],
      timelineWindows: [
        {
          hourLabel: '07:30',
          phase: 'Hydration & Morning Light',
          guidance: '450 mL water + morning daylight.',
          focus: 'hydration',
        },
        {
          hourLabel: '13:00',
          phase: 'Protein + Micronutrients',
          guidance: '35 g complete protein with leafy greens.',
          focus: 'protein',
        },
        {
          hourLabel: '19:00',
          phase: 'Early Low-GI Dinner',
          guidance: 'Complete dinner 3 hours prior to sleep.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'serm-ev-1',
        studyTitle: 'Sermorelin: A Review of Its Use in the Diagnosis and Treatment of Children with Idiopathic Growth Hormone Deficiency',
        studyType: 'Narrative Review',
        grade: 'B',
        year: 1999,
        citation: 'Prakash A & Goa KL, BioDrugs. 1999;12(2):139-157',
        keyFinding:
          'Stimulated endogenous GH release in children with intact pituitary function and served as a specific diagnostic challenge.',
        limitations: 'Adult anti-aging/wellness use lacks large placebo-controlled clinical outcome trials.',

      sourceIds: ['study-serm-ev-1'],
    },
    ],
    structureProfile: {
      backboneTurns: 2.9,
      loopRadius: 1.05,
      sequenceSnippet: 'Tyr-Ala-Asp-Ala-Ile-Phe-Thr-Asn-Ser-Tyr-Arg-Lys-Val-Leu-Gly-Gln-Leu-Ser-Ala-Arg-Lys-Leu-Leu-Gln-Asp-Ile-Met-Ser-Arg-NH2',
      motifSegments: [
        {
          name: 'N-Terminal Activation Triad',
          role: 'Tyr1-Ala2-Asp3 engages GHRH receptor pocket (vulnerable to DPP-4)',
          residueRange: 'Residues 1–10',
          colorHex: '#A78BFA',
        },
        {
          name: 'Amphipathic Helix',
          role: 'Stabilizes receptor binding conformation',
          residueRange: 'Residues 11–29',
          colorHex: '#06B6D4',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-10-18',
  },
  {
    id: 'ipamorelin',
    name: 'Ipamorelin',
    aliases: ['NNC 26-0161', 'Selective GHSR-1a Agonist'],
    pharmacologicalClass: 'Investigational Ghrelin Receptor (GHSR-1a) Pentapeptide',
    regulatoryStatus: 'investigational',
    regulatoryNote:
      'NOT FDA/EMA approved. Phase 2 clinical trials for postoperative ileus were discontinued for lack of efficacy; banned by WADA.',
    evidenceGrade: 'C',
    aminoAcidCount: 5,
    molecularWeightDa: 711.9,
    primaryReceptors: ['GHSR-1a'],
    targetSystems: ['endocrine_pituitary', 'musculoskeletal'],
    mechanismSummary:
      'Synthetic pentapeptide ghrelin-mimetic activating pituitary GHSR-1a receptors to trigger GH release with comparatively minimal ACTH/cortisol or prolactin co-stimulation in early PK assays.',
    plainLanguageOverview:
      'An unapproved growth-hormone secretagogue studied unsuccessfully for post-surgical gut recovery; lacks long-term human body-composition safety or efficacy data.',
    pharmacology: {
      routesStudied: 'Intravenous (IV) infusion in Phase 2 postoperative ileus trials; subcutaneous in early PK cohorts',
      literatureDoseRange:
        'Phase 2 ileus trials tested IV 0.03 mg/kg twice daily (Beck et al., 2014) without clinical endpoint success; no approved human wellness dose exists.',
      halfLife: '~2 hours (terminal plasma t1/2 in early human PK studies)',
      bioavailabilityAndAbsorption:
        'Low oral bioavailability; early human PK research relied on IV and SC parenteral routes (Gobburu et al., 1999).',
      metabolismAndClearance:
        'Hepatic enzymatic metabolism and renal elimination; clearance ~0.078 L/h/kg reported in early PK studies.',
      clinicalContextNote:
        'Often paired anecdotally with GHRH analogs despite absence of FDA approval, GMP quality assurance, or long-term IGF-1 safety data.',
      sourceReference: 'Gobburu JV et al., Pharm Res. 1999;16(9):1412-1416; Beck DE et al., Int J Colorectal Dis. 2014',
    },
    commonSideEffects: [
      'Transient headache, lightheadedness, or warmth',
      'Mild appetite stimulation or water retention',
      'Potential reduction in insulin sensitivity with chronic GH/IGF-1 elevation',
    ],
    contraindications: [
      'Precaution only: active malignancy — theoretical GH/IGF-1 concern; no product-label contraindication established.',
      'Uncontrolled diabetes or impaired glucose tolerance.',
      'Pregnancy, lactation, or competitive sport (WADA prohibited).',
    ],
    redFlags: [
      {
        id: 'ipa-rf-1',
        symptom: 'Peripheral edema, carpal tunnel numbness, or rising fasting blood glucose',
        urgency: 'prompt_prescriber',
        clinicalContext: 'Evaluate IGF-1 and fasting glucose promptly with a physician.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Support natural muscle maintenance with 1.4–1.6 g/kg protein and progressive strength training.',
      hydrationFloorNote:
        '2.2–2.5 L daily fluids.',
      mealTimingSummary:
        'Space meals consistently and avoid high-glycemic late-night snacks.',
      giToleranceTips: [
        'Emphasize high-fiber whole foods to maintain insulin sensitivity.',
      ],
      micronutrientFocus: ['Magnesium', 'Chromium', 'Zinc'],
      timelineWindows: [
        {
          hourLabel: '07:30',
          phase: 'Morning Hydration',
          guidance: '500 mL water upon waking.',
          focus: 'hydration',
        },
        {
          hourLabel: '13:00',
          phase: 'Protein & Fiber',
          guidance: '35 g protein + non-starchy vegetables.',
          focus: 'protein',
        },
        {
          hourLabel: '19:00',
          phase: 'Glycemic Rest',
          guidance: 'Finish dinner >=3 hours before sleep.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'ipa-ev-1',
        studyTitle: 'Prospective, Randomized, Controlled, Proof-of-Concept Study of the Ghrelin Mimetic Ipamorelin for the Management of Postoperative Ileus in Bowel Resection Patients',
        studyType: 'Randomized Controlled Trial',
        grade: 'C',
        year: 2014,
        citation: 'Beck DE et al., Int J Colorectal Dis. 2014;29(12):1527-1534',
        keyFinding:
          'Did not meet primary efficacy endpoints for shortening postoperative GI recovery after bowel resection compared with placebo.',
        limitations: 'Small Phase 2 proof-of-concept trial after bowel resection; no significant difference in the primary time-to-first-tolerated-meal endpoint versus placebo. It does not support wellness or lean-mass claims.',

      sourceIds: ['study-ipa-ev-1', 'fda-compounding-safety-review-2026'],
    },
    ],
    structureProfile: {
      backboneTurns: 1.2,
      loopRadius: 0.78,
      sequenceSnippet: 'Aib-His-D-2-Nal-D-Phe-Lys-NH2',
      motifSegments: [
        {
          name: 'Aib-His-D-2-Nal Core',
          role: 'Mimics ghrelin N-terminal binding motif at GHSR-1a',
          residueRange: 'Residues 1–5',
          colorHex: '#A78BFA',
        },
      ],
    },
    reviewedBy: 'Dr. R. Chen, PharmD (Clinical Pharmacology)',
    reviewedDate: '2026-10-25',
  },
  {
    id: 'aod9604',
    name: 'AOD-9604',
    aliases: ['Tyr-hGH(177-191)', 'hGH Lipolytic Fragment'],
    pharmacologicalClass: 'Investigational Human Growth Hormone C-Terminal Fragment',
    regulatoryStatus: 'investigational',
    regulatoryNote:
      'NOT FDA/EMA approved as a drug; clinical obesity trials were terminated after failing to achieve statistically significant weight loss.',
    evidenceGrade: 'C',
    aminoAcidCount: 16,
    molecularWeightDa: 1815.1,
    primaryReceptors: ['Beta-3 adrenergic pathway (proposed preclinical)'],
    targetSystems: ['musculoskeletal', 'endocrine_pituitary'],
    mechanismSummary:
      'Synthetic 16-amino-acid C-terminal fragment of human growth hormone (residues 177–191 plus N-terminal tyrosine) designed to study lipolysis without binding the full hGH receptor or raising IGF-1.',
    plainLanguageOverview:
      'A short synthetic fragment of human growth hormone tested in mid-2000s clinical trials for fat loss; development was discontinued because it failed to outperform placebo in Phase 2b human trials.',
    pharmacology: {
      routesStudied: 'Oral capsule (historical Phase 2b obesity trials); subcutaneous/intra-articular studied only preclinically',
      literatureDoseRange:
        'Historical terminated Phase 2b trials tested oral 1 mg to 30 mg/day (Stier et al., 2013) without meeting weight-loss endpoints. No approved therapeutic dose exists.',
      halfLife: 'Very short (<15–30 minutes in plasma)',
      bioavailabilityAndAbsorption:
        'Limited oral absorption; cyclic disulfide bridge (Cys182–Cys189) provides modest structural stability.',
      metabolismAndClearance:
        'Rapid proteolytic cleavage into endogenous amino acids without elevating serum IGF-1.',
      clinicalContextNote:
        'Important case study in why preclinical rodent fat-loss results frequently fail to translate in human randomized trials.',
      sourceReference: 'Stier H et al., J Endocrinol Metab. 2013;3(1-2):7-15; Ng FM et al., Horm Res. 2000',
    },
    commonSideEffects: [
      'Generally mild GI upset or headache in oral trials',
      'Lack of validated long-term injectable safety data',
    ],
    contraindications: [
      'Pregnancy or lactation.',
      'Competitive sports subject to WADA S0 non-approved substances rules.',
    ],
    redFlags: [
      {
        id: 'aod-rf-1',
        symptom: 'Localized redness, warmth, fever, or allergic reaction from unregulated vials',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Non-GMP products carry contamination risks requiring urgent care.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Evidence-based body composition management relies on a modest calorie deficit paired with 1.4–1.6 g/kg protein.',
      hydrationFloorNote:
        '2.2–2.5 L daily fluids.',
      mealTimingSummary:
        'Prioritize high-satiety whole foods, protein, and dietary fiber across 3 structured meals.',
      giToleranceTips: [
        'Discuss proven prescription metabolic options with a licensed clinician rather than discontinued investigational fragments.',
      ],
      micronutrientFocus: ['Magnesium', 'Fiber', 'Vitamin D'],
      timelineWindows: [
        {
          hourLabel: '07:30',
          phase: 'Hydration & Movement',
          guidance: '500 mL water + morning walk.',
          focus: 'hydration',
        },
        {
          hourLabel: '12:30',
          phase: 'Protein + High-Satiety Fiber',
          guidance: '35 g lean protein + legumes/vegetables.',
          focus: 'protein',
        },
        {
          hourLabel: '19:00',
          phase: 'Balanced Dinner',
          guidance: 'Whole-food dinner without late grazing.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'aod-ev-1',
        studyTitle: 'Safety and Tolerability of the Hexadecapeptide AOD9604 in Humans',
        studyType: 'Narrative Review',
        grade: 'C',
        year: 2013,
        citation: 'Stier H et al., J Endocrinol Metab. 2013;3(1-2):7-15',
        keyFinding:
          'Did not elevate serum IGF-1 or glucose, confirming distinct signaling from full-length hGH, but clinical weight-loss efficacy in Phase 2b was insufficient to advance.',
        limitations: 'The publication is an industry-linked summary of six trials, not an independent systematic review. It does not establish clinically meaningful obesity efficacy or safety for every route/product.',

      sourceIds: ['study-aod-ev-1', 'fda-compounding-safety-review-2026'],
    },
    ],
    structureProfile: {
      backboneTurns: 1.9,
      loopRadius: 0.92,
      sequenceSnippet: 'Tyr-Leu-Arg-Ile-Val-Gln-Cys-Arg-Ser-Val-Glu-Gly-Ser-Cys-Gly-Phe',
      motifSegments: [
        {
          name: 'Cys7–Cys14 Disulfide Loop',
          role: 'Mimics C-terminal hGH(177-191) fold without GH receptor dimerization',
          residueRange: 'Residues 7–14',
          colorHex: '#38BDF8',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-10-14',
  },
  {
    id: 'ghk_cu',
    name: 'GHK-Cu (Copper Tripeptide-1)',
    aliases: ['Glycyl-L-Histidyl-L-Lysine Copper', 'Copper Peptide'],
    pharmacologicalClass: 'Endogenous Copper-Binding Tripeptide Complex',
    regulatoryStatus: 'investigational',
    regulatoryNote:
      'Used topically in cosmetic/dermatologic formulations; NOT FDA-approved as an injectable drug and restricted from compounding for systemic injection.',
    evidenceGrade: 'C',
    aminoAcidCount: 3,
    molecularWeightDa: 403.9,
    primaryReceptors: ['TGF-beta / ECM remodeling pathways', 'Copper chaperone transport'],
    targetSystems: ['musculoskeletal', 'vascular_endothelium'],
    mechanismSummary:
      'Naturally occurring human plasma tripeptide (Gly-His-Lys) chelated with a Cu2+ ion; studied primarily in topical dermatology for collagen synthesis, glycosaminoglycan turnover, and wound remodeling.',
    plainLanguageOverview:
      'A natural copper-binding tripeptide found in human plasma that declines with age; widely studied in topical skin creams, while systemic injectable use lacks clinical trials.',
    pharmacology: {
      routesStudied: 'Topical cream/serum/hydrogel in dermatology studies; systemic parenteral human safety/efficacy trials are absent',
      literatureDoseRange:
        'Topical cosmetic/dermatologic formulations commonly study 0.05%–2% GHK-Cu creams (Leyden et al., 2002); no FDA-approved injectable human dose exists.',
      halfLife: '<30 minutes in plasma (rapid aminopeptidase cleavage of free tripeptide)',
      bioavailabilityAndAbsorption:
        'Topical stratum corneum permeation is limited and formulation-dependent; unbound copper poses oxidative and hepatic concerns if administered inappropriately.',
      metabolismAndClearance:
        'Cleaved by serum aminopeptidases into glycine, histidine, and lysine; chelated copper enters hepatic ceruloplasmin/metallothionein handling and biliary excretion.',
      clinicalContextNote:
        'Excess exogenous copper exposure can trigger gastrointestinal distress or hepatic stress in susceptible individuals (e.g., Wilson disease).',
      sourceReference: 'Pickart L & Margolina A, Int J Mol Sci. 2018;19(7):1987; Leyden JJ et al., 2002',
    },
    commonSideEffects: [
      'Mild local skin irritation or stinging with high-concentration topical formulations',
      'Theoretical copper overload or oxidative stress with unapproved systemic exposure',
    ],
    contraindications: [
      'Wilson disease or disorders of copper metabolism.',
      'Precaution only: active malignancy — in-vitro tissue-remodelling mechanisms are not clinical evidence of cancer promotion or a formal contraindication.',
      'Pregnancy or lactation (systemic use).',
    ],
    redFlags: [
      {
        id: 'ghk-rf-1',
        symptom: 'Jaundice, right-upper-quadrant abdominal pain, or severe injection-site reaction',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Evaluate urgently for hepatic copper toxicity or soft-tissue infection.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Endogenous collagen synthesis depends on dietary protein, glycine, proline, vitamin C, and balanced trace minerals.',
      hydrationFloorNote:
        '2.0–2.5 L daily hydration supports skin turgor and microcirculation.',
      mealTimingSummary:
        'Obtain trace copper naturally from food (nuts, seeds, shellfish, dark chocolate) balanced with zinc.',
      giToleranceTips: [
        'Avoid high-dose copper supplements without lab testing (serum copper/ceruloplasmin), as excess copper depletes zinc.',
      ],
      micronutrientFocus: ['Vitamin C', 'Zinc', 'Glycine', 'Dietary Copper Balance'],
      timelineWindows: [
        {
          hourLabel: '08:00',
          phase: 'Hydration & Vitamin C',
          guidance: '400 mL water + vitamin C-rich breakfast.',
          focus: 'hydration',
        },
        {
          hourLabel: '13:00',
          phase: 'Collagen Cofactor Meal',
          guidance: '30 g protein + colorful vegetables.',
          focus: 'protein',
        },
        {
          hourLabel: '19:00',
          phase: 'Antioxidant Dinner',
          guidance: 'Polyphenol-rich vegetables + omega-3 fats.',
          focus: 'fiber',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'ghk-ev-1',
        studyTitle: 'Regenerative and Protective Actions of the GHK-Cu Peptide in the Light of New Gene Data',
        studyType: 'Narrative Review',
        grade: 'C',
        year: 2018,
        citation: 'Pickart L & Margolina A, Int J Mol Sci. 2018;19(7):1987',
        keyFinding:
          'Summarized topical collagen remodeling data and in vitro gene-expression modulation across wound and skin fibroblast assays.',
        limitations: 'Systemic injectable human RCT data confirming safety, copper balance, or clinical outcomes are lacking.',

      sourceIds: ['study-ghk-ev-1', 'fda-compounding-safety-review-2026'],
    },
    ],
    structureProfile: {
      backboneTurns: 1.0,
      loopRadius: 0.7,
      sequenceSnippet: 'Gly-His-Lys : Cu(2+)',
      motifSegments: [
        {
          name: 'Copper Chelation Triad',
          role: 'Coordinates Cu2+ via Gly1 amine, His2 imidazole, and amide nitrogen',
          residueRange: 'Residues 1–3',
          colorHex: '#06B6D4',
        },
      ],
    },
    reviewedBy: 'Dr. R. Chen, PharmD (Clinical Pharmacology)',
    reviewedDate: '2026-10-30',
  },
  {
    id: 'mots_c',
    name: 'MOTS-c',
    aliases: ['Mitochondrial Open Reading Frame of 12S rRNA-c'],
    pharmacologicalClass: 'Investigational Mitochondrial-Derived Peptide',
    regulatoryStatus: 'investigational',
    regulatoryNote:
      'NOT FDA/EMA approved. Strictly preclinical and observational biomarker research; prohibited by WADA as an unapproved metabolic modulator.',
    evidenceGrade: 'C',
    aminoAcidCount: 16,
    molecularWeightDa: 2174.6,
    primaryReceptors: ['Folate-AICAR-AMPK pathway', 'Nuclear stress-response regulation'],
    targetSystems: ['musculoskeletal', 'gi_pancreas'],
    mechanismSummary:
      'Endogenous 16-amino-acid peptide encoded within mitochondrial 12S rRNA; translocates to the nucleus under metabolic stress to regulate AMPK and skeletal muscle glucose uptake in rodent models.',
    plainLanguageOverview:
      'A natural peptide produced by cellular mitochondria that rises with exercise in humans; animal studies explore insulin sensitivity, but human therapeutic trials are not established.',
    pharmacology: {
      routesStudied: 'Preclinical intraperitoneal (IP) / IV rodent models; human studies measure endogenous plasma levels during exercise',
      literatureDoseRange:
        'No validated human clinical dose. Preclinical mouse studies tested 5–15 mg/kg/day IP (Lee et al., 2015; Reynolds et al., 2021); exogenous human safety is unestablished.',
      halfLife: 'Unknown in humans (short linear peptide subject to plasma peptidases)',
      bioavailabilityAndAbsorption:
        'No human pharmacokinetic or bioavailability studies published for exogenous administration.',
      metabolismAndClearance:
        'Expected enzymatic proteolysis into constituent amino acids; formal human ADME uncharacterized.',
      clinicalContextNote:
        'Aerobic and resistance exercise naturally upregulate endogenous skeletal-muscle MOTS-c expression in humans without exogenous drug risks.',
      sourceReference: 'Lee C et al., Cell Metab. 2015;21(3):443-454; Reynolds JC et al., Nat Commun. 2021',
    },
    commonSideEffects: [
      'Human adverse effect profile for exogenous administration is unknown',
      'Potential purity and sterility hazards in non-clinical sources',
    ],
    contraindications: [
      'Pregnancy or lactation.',
      'Precaution only: active malignancy — oncology safety of administered MOTS-c is unstudied; the mechanism alone does not establish a contraindication.',
      'Competitive sports (WADA prohibited).',
    ],
    redFlags: [
      {
        id: 'mots-rf-1',
        symptom: 'Hypoglycemia symptoms, systemic fever, or chills after unregulated exposure',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Seek immediate medical assessment for blood glucose or sterile-product infection.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Pair regular Zone 2 aerobic and resistance exercise with 1.4 g/kg protein to stimulate endogenous mitochondrial biogenesis.',
      hydrationFloorNote:
        '2.2–2.8 L daily hydration around exercise sessions.',
      mealTimingSummary:
        'Distribute folate-rich leafy greens and balanced carbohydrates around physical activity.',
      giToleranceTips: [
        'Evidence-backed lifestyle interventions (exercise, sleep, Mediterranean diet) remain the proven way to activate AMPK.',
      ],
      micronutrientFocus: ['Folate', 'Magnesium', 'CoQ10-Supporting B Vitamins'],
      timelineWindows: [
        {
          hourLabel: '07:00',
          phase: 'Hydration & Activity',
          guidance: '500 mL water prior to morning movement.',
          focus: 'hydration',
        },
        {
          hourLabel: '12:30',
          phase: 'Folate & Protein Plate',
          guidance: '35 g protein + spinach, lentils, or avocado.',
          focus: 'protein',
        },
        {
          hourLabel: '19:00',
          phase: 'Recovery Dinner',
          guidance: 'Balanced whole foods; avoid late excess calories.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'mots-ev-1',
        studyTitle: 'The Mitochondrial-Derived Peptide MOTS-c Promotes Metabolic Homeostasis and Reduces Obesity and Insulin Resistance',
        studyType: 'Preclinical / Mechanistic',
        grade: 'C',
        year: 2015,
        citation: 'Lee C et al., Cell Metab. 2015;21(3):443-454',
        keyFinding:
          'Activated AMPK via the folate-purine-AICAR pathway in mice, improving skeletal muscle glucose disposal.',
        limitations: 'Preclinical rodent findings and small human exercise-biomarker studies; no human therapeutic RCTs completed.',

      sourceIds: ['study-mots-ev-1', 'fda-compounding-safety-review-2026'],
    },
    ],
    structureProfile: {
      backboneTurns: 2.1,
      loopRadius: 0.96,
      sequenceSnippet: 'Met-Arg-Trp-Gln-Glu-Met-Gly-Tyr-Ile-Phe-Tyr-Pro-Arg-Lys-Leu-Arg',
      motifSegments: [
        {
          name: 'Hydrophobic Core (Trp3–Tyr11)',
          role: 'Mediates nuclear translocation and metabolic stress response in vitro',
          residueRange: 'Residues 3–11',
          colorHex: '#10B981',
        },
        {
          name: 'Basic C-Terminal Tail',
          role: 'Arg/Lys-rich region supporting cellular signaling interactions',
          residueRange: 'Residues 13–16',
          colorHex: '#06B6D4',
        },
      ],
    },
    reviewedBy: 'Dr. R. Chen, PharmD (Clinical Pharmacology)',
    reviewedDate: '2026-11-01',
  },
  {
    id: 'thymosin_alpha_1',
    name: 'Thymosin Alpha-1 (Thymalfasin)',
    aliases: ['Tα1', 'Zadaxin'],
    pharmacologicalClass: 'Thymic Immunomodulatory Peptide',
    regulatoryStatus: 'investigational',
    regulatoryNote:
      'Regulatory status varies by country, product and indication. Some regional authorisations have been reported, but each must be verified in the relevant official register; not FDA-approved in the US.',
    evidenceGrade: 'C',
    aminoAcidCount: 28,
    molecularWeightDa: 3108.3,
    primaryReceptors: ['TLR2', 'TLR9 (dendritic/T-cell signaling)'],
    targetSystems: ['vascular_endothelium', 'gi_pancreas'],
    mechanismSummary:
      'N-terminally acetylated 28-amino-acid peptide originally isolated from thymic tissue; stimulates Toll-like receptor signaling on dendritic cells and promotes T-cell maturation and Th1 cytokine balance.',
    plainLanguageOverview:
      'An immune-modulating peptide approved internationally as an adjunct in viral hepatitis and vaccine adjuvants, though not FDA-approved in the United States.',
    pharmacology: {
      routesStudied: 'Subcutaneous (SC) injection in international clinical trials',
      literatureDoseRange:
        'International clinical labels/trials commonly evaluated 1.6 mg SC twice weekly for 6–12 months in chronic viral hepatitis (Rasi et al., 1996). Not FDA-approved in US.',
      halfLife: '~2 hours (terminal elimination); immunologic effects persist longer',
      bioavailabilityAndAbsorption:
        'Rapid subcutaneous absorption with peak plasma concentration reached within 1–2 hours.',
      metabolismAndClearance:
        'Proteolytic degradation in tissues and plasma; renal clearance of small fragments.',
      clinicalContextNote:
        'Because Tα1 stimulates T-cell responses, physicians carefully evaluate autoimmune conditions and solid-organ transplant immunosuppression before any consideration.',
      sourceReference: 'Camerini R & Garaci E, Expert Opin Biol Ther. 2015;15(Suppl 1):S117-S127',
    },
    commonSideEffects: [
      'Mild local injection-site discomfort or erythema',
      'Transient low-grade fever or fatigue',
      'Theoretical flare of autoimmune conditions',
    ],
    contraindications: [
      'Organ transplant recipients on deliberate immunosuppression.',
      'Active autoimmune disease flares unless directed by immunology specialist.',
      'Pregnancy or lactation.',
    ],
    redFlags: [
      {
        id: 'ta1-rf-1',
        symptom: 'High fever, generalized rash, joint swelling, or autoimmune symptom flare',
        urgency: 'prompt_prescriber',
        clinicalContext: 'Discontinue investigational exposure and contact your physician promptly.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Adequate protein (1.2–1.5 g/kg) supplies amino acids for immunoglobulin and immune cell synthesis.',
      hydrationFloorNote:
        '2.2–2.5 L daily fluids.',
      mealTimingSummary:
        'Prioritize anti-inflammatory polyphenol-rich whole foods and fermented probiotic foods as tolerated.',
      giToleranceTips: [
        'Ensure vitamin D, zinc, and selenium sufficiency via standard lab work with your physician.',
      ],
      micronutrientFocus: ['Vitamin D', 'Zinc', 'Selenium', 'Vitamin C'],
      timelineWindows: [
        {
          hourLabel: '08:00',
          phase: 'Hydration & Vitamin D Meal',
          guidance: '450 mL water + eggs or fortified breakfast.',
          focus: 'hydration',
        },
        {
          hourLabel: '13:00',
          phase: 'Immune-Supportive Lunch',
          guidance: '30 g protein + colorful vegetables and olive oil.',
          focus: 'protein',
        },
        {
          hourLabel: '19:30',
          phase: 'Restorative Sleep Window',
          guidance: 'Early dinner supporting 8-hour immune recovery sleep.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'ta1-ev-1',
        studyTitle: 'Historical Review of Thymosin Alpha 1 in Infectious Diseases',
        studyType: 'Narrative Review',
        grade: 'C',
        year: 2015,
        citation: 'Camerini R & Garaci E, Expert Opin Biol Ther. 2015;15(Suppl 1):S117-S127. DOI: 10.1517/14712598.2015.1033393. PMID: 26098768.',
        keyFinding:
          'Earlier regional studies reported potential immunomodulatory effects in selected viral hepatitis cohorts; later systematic review evidence does not establish reliable clinical benefit.',
        limitations: 'A 2026 Cochrane review found very-low-certainty evidence for most chronic hepatitis B outcomes and low-certainty evidence for serious adverse events; do not describe benefit as established.',

      sourceIds: ['study-ta1-ev-1', 'fda-compounding-safety-review-2026'],
    },
      {
        id: 'ta1-ev-2',
        studyTitle: 'Thymosin-ɑ1 for People with Chronic Hepatitis B',
        studyType: 'Systematic Review',
        grade: 'C',
        year: 2026,
        citation: 'Naing C et al., Cochrane Database Syst Rev. 2026;9:CD014610. DOI: 10.1002/14651858.CD014610.pub2; PMID: 42713852',
        keyFinding: 'The review found very-low-certainty evidence for most outcomes and no reliable conclusion that thymosin-alpha-1 improves major clinical outcomes in chronic hepatitis B.',
        limitations: 'Ten studies had methodological limitations, imprecision and inconsistency; conclusions apply to chronic hepatitis B and should not be generalized to other indications.',

      sourceIds: ['study-ta1-ev-2'],
    },
    ],
    structureProfile: {
      backboneTurns: 2.8,
      loopRadius: 1.04,
      sequenceSnippet: 'Ac-Ser-Asp-Ala-Ala-Val-Asp-Thr-Ser-Ser-Glu-Ile-Thr-Thr-Lys-Asp-Leu-Lys-Glu-Lys-Lys-Glu-Val-Val-Glu-Glu-Ala-Glu-Asn',
      motifSegments: [
        {
          name: 'N-Acetyl Immunomodulatory Region',
          role: 'Activates dendritic TLR2/TLR9 signaling cascade',
          residueRange: 'Residues 1–14',
          colorHex: '#06B6D4',
        },
        {
          name: 'Acidic C-Terminal Domain',
          role: 'Glutamate-rich tail contributing to receptor orientation',
          residueRange: 'Residues 15–28',
          colorHex: '#38BDF8',
        },
      ],
    },
    reviewedBy: 'Dr. R. Chen, PharmD (Clinical Pharmacology)',
    reviewedDate: '2026-10-27',
  },
  {
    id: 'll37',
    name: 'LL-37 (Cathelicidin)',
    aliases: ['hCAP18 Fragment', 'Human Cathelicidin Antimicrobial Peptide'],
    pharmacologicalClass: 'Investigational Host-Defense Antimicrobial Peptide',
    regulatoryStatus: 'investigational',
    regulatoryNote:
      'NOT FDA/EMA approved. Studied in Phase 1/2 topical trials for chronic venous leg ulcers; systemic use lacks human safety clearance.',
    evidenceGrade: 'C',
    aminoAcidCount: 37,
    molecularWeightDa: 4493.3,
    primaryReceptors: ['FPR2', 'P2X7', 'EGFR transactivation'],
    targetSystems: ['vascular_endothelium', 'musculoskeletal'],
    mechanismSummary:
      'Cationic amphipathic 37-amino-acid peptide cleaved from human hCAP18, disrupting microbial membranes and modulating local re-epithelialization and immune cell recruitment.',
    plainLanguageOverview:
      'A natural human antimicrobial peptide induced by vitamin D in skin and immune cells; studied topically for chronic non-healing ulcers, while injectable safety is unestablished.',
    pharmacology: {
      routesStudied: 'Topical solution/gel in Phase 1/2 venous leg ulcer clinical trials (Grönberg et al., 2014)',
      literatureDoseRange:
        'Phase 2a topical ulcer trials applied 0.5 mg/mL or 1.6 mg/mL topically twice weekly; systemic injection is not clinically established.',
      halfLife: 'Short in free serum (rapidly bound by serum lipoproteins/apolipoprotein A-I and cleaved by proteases)',
      bioavailabilityAndAbsorption:
        'Acts locally at mucosal or wound surfaces; systemic distribution carries hemolytic and inflammatory cytokine risks at high concentrations.',
      metabolismAndClearance:
        'Proteolytic breakdown by neutrophil elastase, kallikreins, and bacterial proteases.',
      clinicalContextNote:
        'Maintaining physiological vitamin D status naturally supports endogenous CAMP gene transcription for LL-37 production.',
      sourceReference: 'Grönberg A et al., Wound Repair Regen. 2014;22(5):613-621',
    },
    commonSideEffects: [
      'Local wound pain or erythema in higher topical concentrations',
      'Potential tissue irritation or unintended inflammatory signaling',
    ],
    contraindications: [
      'Precaution only: active malignancy — preclinical receptor-signalling concerns have not established a clinical contraindication.',
      'Autoimmune skin disorders (psoriasis/rosacea flares linked to excess endogenous LL-37).',
      'Pregnancy or lactation.',
    ],
    redFlags: [
      {
        id: 'll37-rf-1',
        symptom: 'Spreading skin redness, fever, or worsening wound infection',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Requires urgent medical evaluation and wound culture/antibiotic review.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Wound repair requires 1.4–1.6 g/kg dietary protein plus vitamin D sufficiency to support natural cathelicidin synthesis.',
      hydrationFloorNote:
        '2.2–2.5 L daily fluids.',
      mealTimingSummary:
        'Pair protein meals with vitamin C and zinc for epithelial barrier healing.',
      giToleranceTips: [
        'Ask your doctor to check serum 25-OH Vitamin D, as Vitamin D directly regulates endogenous LL-37 expression.',
      ],
      micronutrientFocus: ['Vitamin D', 'Zinc', 'Vitamin C'],
      timelineWindows: [
        {
          hourLabel: '08:00',
          phase: 'Hydration & Vitamin D',
          guidance: '400 mL water + fortified/egg breakfast.',
          focus: 'hydration',
        },
        {
          hourLabel: '13:00',
          phase: 'Tissue Repair Plate',
          guidance: '35 g protein + citrus/peppers for vitamin C.',
          focus: 'protein',
        },
        {
          hourLabel: '19:00',
          phase: 'Anti-Inflammatory Dinner',
          guidance: 'Whole foods supporting overnight barrier remodeling.',
          focus: 'fiber',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'll37-ev-1',
        studyTitle: 'Treatment with LL-37 Is Safe and Effective in Enhancing Healing of Hard-to-Heal Venous Leg Ulcers: A Randomized, Placebo-Controlled Clinical Trial',
        studyType: 'Randomized Controlled Trial',
        grade: 'C',
        year: 2014,
        citation: 'Grönberg A et al., Wound Repair Regen. 2014;22(5):613-621',
        keyFinding:
          'Topical LL-37 at lower doses (0.5–1.6 mg/mL) improved healing rate in a small 34-patient Phase 1/2 venous ulcer trial.',
        limitations: 'Small sample size, topical wound application only; systemic injectable safety is unverified.',

      sourceIds: ['study-ll37-ev-1', 'fda-compounding-safety-review-2026'],
    },
    ],
    structureProfile: {
      backboneTurns: 4.0,
      loopRadius: 1.15,
      sequenceSnippet: 'LLGDFFRKSKEKIGKEFKRIVQRIKDFLRNLVPRTES',
      motifSegments: [
        {
          name: 'Cationic Amphipathic Helix',
          role: 'Binds negatively charged microbial membranes and FPR2',
          residueRange: 'Residues 1–30',
          colorHex: '#F59E0B',
        },
      ],
    },
    reviewedBy: 'Dr. R. Chen, PharmD (Clinical Pharmacology)',
    reviewedDate: '2026-10-21',
  },
  {
    id: 'kpv',
    name: 'KPV (Alpha-MSH 11-13)',
    aliases: ['Lys-Pro-Val', 'C-Terminal α-MSH Tripeptide'],
    pharmacologicalClass: 'Investigational Melanocortin-Derived Anti-Inflammatory Tripeptide',
    regulatoryStatus: 'investigational',
    regulatoryNote:
      'NOT FDA/EMA approved. Studied in preclinical colitis and keratinocyte inflammation models; lacks human clinical RCTs.',
    evidenceGrade: 'C',
    aminoAcidCount: 3,
    molecularWeightDa: 342.4,
    primaryReceptors: ['PepT1 transporter uptake', 'NF-κB nuclear translocation inhibition'],
    targetSystems: ['gi_pancreas', 'vascular_endothelium'],
    mechanismSummary:
      'C-terminal tripeptide fragment (Lys-Pro-Val) of alpha-melanocyte-stimulating hormone; enters intestinal epithelial cells via PepT1 to inhibit NF-κB inflammatory signaling in rodent colitis models without pigmentary MC1R stimulation.',
    plainLanguageOverview:
      'A tiny three-amino-acid fragment of a natural hormone studied in animal and cell models of gut and skin inflammation, but lacking human clinical trials.',
    pharmacology: {
      routesStudied: 'Preclinical oral nanoparticle/gavage and topical models in rodent colitis and dermatitis',
      literatureDoseRange:
        'No established human therapeutic dose. Preclinical mouse colitis models used oral PepT1-targeted concentrations (Dalmasso et al., 2008).',
      halfLife: 'Minutes in systemic plasma; intracellular persistence via PepT1 epithelial uptake studied in vitro',
      bioavailabilityAndAbsorption:
        'Transported across intestinal brush-border via oligopeptide transporter PepT1 in preclinical gut models.',
      metabolismAndClearance:
        'Hydrolyzed by cellular peptidases into lysine, proline, and valine.',
      clinicalContextNote:
        'Patients with inflammatory bowel disease require evidence-based gastroenterology management rather than unapproved research tripeptides.',
      sourceReference: 'Dalmasso G et al., Gastroenterology. 2008;134(1):166-178',
    },
    commonSideEffects: [
      'Human clinical adverse event profile is uncharacterized',
      'Potential purity/sterility risk outside regulated pharmacy manufacturing',
    ],
    contraindications: [
      'Pregnancy or lactation.',
      'Uncontrolled inflammatory bowel flare requiring standard medical care.',
    ],
    redFlags: [
      {
        id: 'kpv-rf-1',
        symptom: 'Bloody stools, persistent fever, or severe abdominal cramping',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Requires urgent gastroenterological evaluation for active IBD flare or infection.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'During GI sensitivity, emphasize gentle cooked proteins (fish, eggs, tofu) at 1.2–1.4 g/kg.',
      hydrationFloorNote:
        '2.2–2.8 L fluids with oral rehydration salts if stool frequency increases.',
      mealTimingSummary:
        'Smaller, low-residue meals during sensitive GI periods, expanding soluble fiber gradually.',
      giToleranceTips: [
        'Prioritize soluble fibers (oats, peeled apples, psyllium if cleared by GI doctor) and omega-3 fats.',
      ],
      micronutrientFocus: ['Iron', 'Vitamin B12', 'Zinc', 'Vitamin D'],
      timelineWindows: [
        {
          hourLabel: '08:00',
          phase: 'Gentle Hydration',
          guidance: '400 mL room-temperature water + electrolytes.',
          focus: 'hydration',
        },
        {
          hourLabel: '12:30',
          phase: 'Low-Irritant Protein',
          guidance: 'Poached fish/poultry + well-cooked carrots/rice.',
          focus: 'protein',
        },
        {
          hourLabel: '18:30',
          phase: 'Evening Gut Rest',
          guidance: 'Light gentle dinner 3 hours before sleep.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'kpv-ev-1',
        studyTitle: 'PepT1-Mediated Tripeptide KPV Uptake Reduces Intestinal Inflammation',
        studyType: 'Preclinical / Mechanistic',
        grade: 'C',
        year: 2008,
        citation: 'Dalmasso G et al., Gastroenterology. 2008;134(1):166-178',
        keyFinding:
          'Demonstrated intracellular uptake via PepT1 and reduced NF-κB activation in mouse DSS/TNBS colitis models.',
        limitations: 'Preclinical animal and cell-line data only; lacks human Phase II/III clinical trial validation.',

      sourceIds: ['study-kpv-ev-1', 'fda-compounding-safety-review-2026'],
    },
    ],
    structureProfile: {
      backboneTurns: 0.9,
      loopRadius: 0.68,
      sequenceSnippet: 'Ac-Lys-Pro-Val-NH2',
      motifSegments: [
        {
          name: 'Tripeptide Anti-Inflammatory Motif',
          role: 'PepT1 substrate attenuating IκBα degradation in vitro',
          residueRange: 'Residues 11–13',
          colorHex: '#10B981',
        },
      ],
    },
    reviewedBy: 'Dr. R. Chen, PharmD (Clinical Pharmacology)',
    reviewedDate: '2026-10-19',
  },
  {
    id: 'selank',
    name: 'Selank',
    aliases: ['TP-7', 'Tuftsin Analog'],
    pharmacologicalClass: 'Investigational Synthetic Tuftsin-Derived Heptapeptide',
    regulatoryStatus: 'investigational',
    regulatoryNote:
      'NOT FDA/EMA approved. Registered as an intranasal anxiolytic in Russia; lacks Western Phase III regulatory approval.',
    evidenceGrade: 'C',
    aminoAcidCount: 7,
    molecularWeightDa: 751.9,
    primaryReceptors: ['GABAergic allosteric modulation (proposed)', 'Enkephalinase inhibition'],
    targetSystems: ['hypothalamus_cns'],
    mechanismSummary:
      'Synthetic 7-amino-acid peptide combining the endogenous immunomodulatory tetrapeptide tuftsin (Thr-Lys-Pro-Arg) with a C-terminal Pro-Gly-Pro stabilizing sequence studied for anxiolytic and BDNF-modulating effects.',
    plainLanguageOverview:
      'A short synthetic peptide studied in Eastern European clinical research as a nasal spray for generalized anxiety, though it has not undergone FDA or EMA approval.',
    pharmacology: {
      routesStudied: 'Intranasal (IN) drops/spray in regional Russian clinical studies',
      literatureDoseRange:
        'Regional clinical literature tested 0.15% intranasal drops (approx. 300–900 mcg/day divided intranasally; Zozulia et al., 2008). Not FDA-evaluated.',
      halfLife: 'Minutes in plasma; rapid nasal/mucosal peptidase cleavage',
      bioavailabilityAndAbsorption:
        'Intranasal mucosal absorption avoids first-pass hepatic proteolysis; Pro-Gly-Pro cap slows aminopeptidase breakdown relative to native tuftsin.',
      metabolismAndClearance:
        'Cleaved by mucosal and plasma peptidases into tuftsin fragments and free amino acids.',
      clinicalContextNote:
        'Standard anxiety or mood disorders should be evaluated by a clinician with FDA-approved therapies and evidence-based psychotherapy.',
      sourceReference: 'Zozulia AA et al., Zh Nevrol Psikhiatr Im S S Korsakova. 2008; Volkova A et al., Front Pharmacol. 2016',
    },
    commonSideEffects: [
      'Mild nasal mucosa irritation with intranasal use',
      'Occasional fatigue or mild headache reported in regional studies',
    ],
    contraindications: [
      'Pregnancy or lactation (insufficient human reproductive data).',
      'Known hypersensitivity to peptide excipients.',
    ],
    redFlags: [
      {
        id: 'sela-rf-1',
        symptom: 'Worsening anxiety, panic episodes, or mood destabilization',
        urgency: 'prompt_prescriber',
        clinicalContext: 'Consult a qualified behavioral health clinician promptly.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Support neurotransmitter synthesis via 1.2 g/kg complete protein rich in tryptophan, tyrosine, and B6.',
      hydrationFloorNote:
        '2.0–2.5 L daily hydration supports cognitive focus.',
      mealTimingSummary:
        'Stabilize blood sugar across the day with protein + complex carbohydrates to reduce autonomic jitteriness.',
      giToleranceTips: [
        'Moderate caffeine intake and prioritize magnesium-rich whole foods.',
      ],
      micronutrientFocus: ['Magnesium', 'Vitamin B6', 'Omega-3 EPA/DHA'],
      timelineWindows: [
        {
          hourLabel: '07:30',
          phase: 'Hydration & Steady Glucose',
          guidance: '450 mL water + protein-rich breakfast before caffeine.',
          focus: 'hydration',
        },
        {
          hourLabel: '13:00',
          phase: 'Neuro-Supportive Lunch',
          guidance: 'Fatty fish or legumes + leafy greens.',
          focus: 'protein',
        },
        {
          hourLabel: '20:00',
          phase: 'Evening Calm',
          guidance: 'Magnesium-rich dinner; limit late stimulants.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'sela-ev-1',
        studyTitle: 'Efficacy and Possible Mechanisms of Action of a New Peptide Anxiolytic Selank in the Therapy of Generalized Anxiety Disorders and Neurasthenia',
        studyType: 'Randomized Controlled Trial',
        grade: 'C',
        year: 2008,
        citation: 'Zozulia AA et al., Zh Nevrol Psikhiatr Im S S Korsakova. 2008;108(4):38-48. PMID: 18454096.',
        keyFinding:
          'Reported anxiolytic symptom reductions without sedative benzodiazepine withdrawal in small regional cohorts.',
        limitations: 'Small open-label/regional studies lacking large independent multi-center Western Phase III double-blind RCTs.',

      sourceIds: ['study-selank-ev-1', 'fda-compounding-safety-review-2026'],
    },
    ],
    structureProfile: {
      backboneTurns: 1.4,
      loopRadius: 0.82,
      sequenceSnippet: 'Thr-Lys-Pro-Arg-Pro-Gly-Pro',
      motifSegments: [
        {
          name: 'Tuftsin Core (TKPR)',
          role: 'Endogenous tetrapeptide motif',
          residueRange: 'Residues 1–4',
          colorHex: '#06B6D4',
        },
        {
          name: 'Pro-Gly-Pro Cap',
          role: 'Stabilizes peptide against rapid carboxypeptidase degradation',
          residueRange: 'Residues 5–7',
          colorHex: '#A78BFA',
        },
      ],
    },
    reviewedBy: 'Dr. R. Chen, PharmD (Clinical Pharmacology)',
    reviewedDate: '2026-10-16',
  },
  {
    id: 'semax',
    name: 'Semax',
    aliases: ['ACTH(4-10) Pro-Gly-Pro', 'Heptapeptide Semax'],
    pharmacologicalClass: 'Investigational ACTH(4-10) Melanocortin Analog',
    regulatoryStatus: 'investigational',
    regulatoryNote:
      "U.S. FDA's July 2026 Pharmacy Compounding Advisory Committee review found insufficient characterization and safety/efficacy evidence to support adding Semax-related bulk substances to the U.S. 503A Bulks List. This is a U.S. compounding assessment, not a determination of marketing authorisation in Russia, the EU, South Africa or other jurisdictions; verify local status with the relevant regulator.",
    evidenceGrade: 'C',
    aminoAcidCount: 7,
    molecularWeightDa: 813.9,
    primaryReceptors: ['BDNF / TrkB pathway modulation', 'Melanocortin-4 indirect signaling'],
    targetSystems: ['hypothalamus_cns', 'vascular_endothelium'],
    mechanismSummary:
      'Synthetic heptapeptide analog of ACTH(4-10) stabilized with a C-terminal Pro-Gly-Pro tripeptide; lacks adrenocortical steroidogenic activity while upregulating BDNF/NGF transcripts in rodent ischemia models.',
    plainLanguageOverview:
      'An unapproved synthetic fragment related to ACTH(4-10) studied in Eastern Europe as a nasal spray for cognitive recovery after stroke, without Western regulatory clearance.',
    pharmacology: {
      routesStudied: 'Intranasal (IN) solution (0.1% and 1% concentrations in regional studies)',
      literatureDoseRange:
        'Regional clinical protocols tested 0.1%–1% intranasal drops (approx. 200–3,000 mcg/day depending on indication; Gusev et al.). Not FDA-approved.',
      halfLife: 'Minutes in systemic circulation (metabolized into active tri/tetrapeptide intermediates)',
      bioavailabilityAndAbsorption:
        'Rapid intranasal mucosal uptake; Pro-Gly-Pro sequence slows enzymatic hydrolysis compared with native ACTH(4-10).',
      metabolismAndClearance:
        'Sequential peptidase cleavage in nasal mucosa, blood, and CNS tissue.',
      clinicalContextNote:
        'Acute stroke, concussion, or cognitive decline require urgent evidence-based neurology care rather than unapproved nootropic peptides.',
      sourceReference: 'Gusev EI et al., Neurosci Behav Physiol. 2005; Medvedeva EV et al., BMC Genomics. 2014',
    },
    commonSideEffects: [
      'Nasal dryness or irritation',
      'Transient restlessness, mild headache, or blood pressure fluctuation',
    ],
    contraindications: [
      'Acute psychosis or severe agitation.',
      'Pregnancy or lactation.',
      'Precaution only: uncontrolled hypertension — no reliable Semax-specific clinical contraindication or antihypertensive interaction identified.',
    ],
    redFlags: [
      {
        id: 'sema-x-rf-1',
        symptom: 'Sudden focal weakness, slurred speech, facial droop, or severe headache',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Signs of acute cerebrovascular event — call emergency services immediately.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Brain health relies on 1.2–1.4 g/kg protein, omega-3 DHA/EPA, and steady glycemic control.',
      hydrationFloorNote:
        '2.2–2.5 L daily hydration.',
      mealTimingSummary:
        'Emphasize MIND/Mediterranean dietary patterns rich in berries, leafy greens, and extra-virgin olive oil.',
      giToleranceTips: [
        'Prioritize aerobic exercise and 7.5–9 hours sleep, the strongest proven drivers of endogenous BDNF.',
      ],
      micronutrientFocus: ['Omega-3 DHA', 'B-Complex', 'Choline', 'Magnesium'],
      timelineWindows: [
        {
          hourLabel: '07:30',
          phase: 'Hydration & Morning Walk',
          guidance: '500 mL water + brisk outdoor walk to boost natural BDNF.',
          focus: 'hydration',
        },
        {
          hourLabel: '13:00',
          phase: 'Mediterranean Lunch',
          guidance: 'Salmon or walnuts + dark leafy greens.',
          focus: 'protein',
        },
        {
          hourLabel: '19:30',
          phase: 'Overnight Neuro-Recovery',
          guidance: 'Light dinner 3 hours prior to sleep.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'semax-ev-1',
        studyTitle: 'The Peptide Semax Affects the Expression of Genes Related to the Immune and Vascular Systems in Rat Brain Focal Ischemia: Genome-Wide Transcriptional Analysis',
        studyType: 'Preclinical / Mechanistic',
        grade: 'C',
        year: 2014,
        citation: 'Medvedeva EV et al., BMC Genomics. 2014;15:228',
        keyFinding:
          'Reported altered expression of genes related to immune and vascular systems in a rat focal brain ischemia model; this is not a human neurotrophin, stroke-recovery or cognitive-outcome trial.',
        limitations: 'Lacks large multi-center Western randomized controlled trials confirming human cognitive or stroke benefit.',

      sourceIds: ['study-semax-ev-1', 'fda-compounding-safety-review-2026'],
    },
    ],
    structureProfile: {
      backboneTurns: 1.5,
      loopRadius: 0.84,
      sequenceSnippet: 'Met-Glu-His-Phe-Pro-Gly-Pro',
      motifSegments: [
        {
          name: 'ACTH(4-7) Pharmacophore',
          role: 'Minimal sequence conferring CNS activity without adrenal cortisol release',
          residueRange: 'Residues 1–4',
          colorHex: '#38BDF8',
        },
        {
          name: 'Pro-Gly-Pro Stabilizer',
          role: 'Protects C-terminus from rapid proteolysis',
          residueRange: 'Residues 5–7',
          colorHex: '#06B6D4',
        },
      ],
    },
    reviewedBy: 'Dr. R. Chen, PharmD (Clinical Pharmacology)',
    reviewedDate: '2026-10-17',
  },
  {
    id: 'epitalon',
    name: 'Epitalon (Epithalamin Tetrapeptide)',
    aliases: ['Epithalon', 'Ala-Glu-Asp-Gly', 'AEDG'],
    pharmacologicalClass: 'Investigational Synthetic Pineal Tetrapeptide',
    regulatoryStatus: 'investigational',
    regulatoryNote:
      'NOT FDA/EMA approved. Researched primarily in Russian in vitro and small observational cohorts; lacks peer-reviewed Western Phase II/III RCTs.',
    evidenceGrade: 'D',
    aminoAcidCount: 4,
    molecularWeightDa: 390.3,
    primaryReceptors: ['Proposed chromatin / telomerase promoter interaction'],
    targetSystems: ['endocrine_pituitary', 'hypothalamus_cns'],
    mechanismSummary:
      'Synthetic 4-amino-acid tetrapeptide (Ala-Glu-Asp-Gly) modeled on bovine pineal extract (epithalamin); studied in cell cultures for telomerase expression and melatonin circadian modulation.',
    plainLanguageOverview:
      'A tiny four-amino-acid peptide widely discussed in longevity forums, but independent Western randomized clinical trials verifying safety or human lifespan benefit do not exist.',
    pharmacology: {
      routesStudied: 'Cell culture / rodent studies; small historical Russian observational cohorts used parenteral courses',
      literatureDoseRange:
        'No FDA-validated human clinical dose. Historical regional papers cited short-course parenteral exposures without modern Phase I/II dose-finding toxicology.',
      halfLife: 'Very brief (minutes in plasma due to rapid tetrapeptide cleavage)',
      bioavailabilityAndAbsorption:
        'Uncharacterized human pharmacokinetics; no standardized oral or parenteral bioavailability trials exist.',
      metabolismAndClearance:
        'Rapidly hydrolyzed into alanine, glutamate, aspartate, and glycine.',
      clinicalContextNote:
        'Claims of human lifespan extension or telomere rejuvenation remain scientifically unverified in controlled clinical medicine.',
      sourceReference: 'Khavinson VK et al., Bull Exp Biol Med. 2003;135(6):590-592',
    },
    commonSideEffects: [
      'Controlled human safety database is absent',
      'Theoretical proliferative risk if telomerase is upregulated near occult malignancy',
    ],
    contraindications: [
      'Precaution only: active malignancy — in-vitro telomerase findings do not establish human tumour promotion or a clinical contraindication.',
      'Pregnancy or lactation.',
    ],
    redFlags: [
      {
        id: 'epi-rf-1',
        symptom: 'Fever, chills, or localized swelling from unregulated research products',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Stop exposure and seek medical care for potential product contamination.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Support circadian health and healthy aging with 1.2–1.5 g/kg protein and polyphenol-rich plants.',
      hydrationFloorNote:
        '2.0–2.5 L daily fluids.',
      mealTimingSummary:
        'Align daytime meals and dim evening light 2 hours before sleep to protect endogenous pineal melatonin.',
      giToleranceTips: [
        'Prioritize proven longevity habits: aerobic fitness, grip/leg strength, sleep regularity, and cardiometabolic screening.',
      ],
      micronutrientFocus: ['Magnesium', 'Omega-3 EPA/DHA', 'Vitamin D'],
      timelineWindows: [
        {
          hourLabel: '07:00',
          phase: 'Circadian Anchor',
          guidance: '500 mL water + morning outdoor light.',
          focus: 'hydration',
        },
        {
          hourLabel: '12:30',
          phase: 'Polyphenol + Protein Meal',
          guidance: '30 g protein + berries, greens, nuts.',
          focus: 'protein',
        },
        {
          hourLabel: '19:00',
          phase: 'Early Light Dinner',
          guidance: 'Support natural evening melatonin rise.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'epi-ev-1',
        studyTitle: 'Epithalon Peptide Induces Telomerase Activity and Telomere Elongation in Human Somatic Cells',
        studyType: 'Preclinical / Mechanistic',
        grade: 'D',
        year: 2003,
        citation: 'Khavinson VK et al., Bull Exp Biol Med. 2003;135(6):590-592',
        keyFinding:
          'Reported telomerase induction in cultured somatic cells in vitro.',
        limitations: 'Single-group preclinical origin lacking independent Western replication and modern randomized human safety/efficacy trials.',

      sourceIds: ['study-epi-ev-1', 'fda-compounding-safety-review-2026'],
    },
    ],
    structureProfile: {
      backboneTurns: 1.0,
      loopRadius: 0.72,
      sequenceSnippet: 'Ala-Glu-Asp-Gly',
      motifSegments: [
        {
          name: 'AEDG Tetrapeptide Sequence',
          role: 'Short acidic tetrapeptide studied in chromatin/pineal cell models',
          residueRange: 'Residues 1–4',
          colorHex: '#A78BFA',
        },
      ],
    },
    reviewedBy: 'Dr. R. Chen, PharmD (Clinical Pharmacology)',
    reviewedDate: '2026-10-12',
  },
  {
    id: 'dsip',
    name: 'DSIP (Delta Sleep-Inducing Peptide)',
    aliases: ['Trp-Ala-Gly-Gly-Asp-Ala-Ser-Gly-Glu'],
    pharmacologicalClass: 'Investigational Endogenous Neuropeptide',
    regulatoryStatus: 'investigational',
    regulatoryNote:
      'NOT FDA/EMA approved. Studied sparsely in 1980s–1990s sleep and withdrawal trials with inconsistent replication.',
    evidenceGrade: 'D',
    aminoAcidCount: 9,
    molecularWeightDa: 848.8,
    primaryReceptors: ['Unidentified CNS binding sites (no cloned canonical receptor)'],
    targetSystems: ['hypothalamus_cns', 'endocrine_pituitary'],
    mechanismSummary:
      'Nonapeptide originally isolated from rabbit cerebral venous blood during slow-wave sleep; lacks a confirmed mammalian receptor gene and shows inconsistent human sleep architecture results.',
    plainLanguageOverview:
      'An older experimental sleep neuropeptide from early animal research; human sleep studies were small and mixed, and no dedicated receptor has ever been definitively cloned.',
    pharmacology: {
      routesStudied: 'Intravenous (IV) bolus in small 1980s human polysomnography studies',
      literatureDoseRange:
        'Historical exploratory IV trials tested ~25 nmol/kg single IV infusions (Schneider-Helmert, 1987); no approved clinical dose exists.',
      halfLife: '~7–15 minutes in human plasma',
      bioavailabilityAndAbsorption:
        'Rapidly degraded in blood by aminopeptidases; minimal blood-brain barrier penetration demonstrated for intact peptide.',
      metabolismAndClearance:
        'Rapid enzymatic proteolysis into constituent amino acids.',
      clinicalContextNote:
        'Chronic insomnia responds best to Cognitive Behavioral Therapy for Insomnia (CBT-I) and sleep apnea screening rather than unverified neuropeptides.',
      sourceReference: 'Schneider-Helmert D, Eur Neurol. 1987;27(2):120-129; Pollard BJ & Pomfrett CJ, Eur J Anaesthesiol. 2001',
    },
    commonSideEffects: [
      'Headache or paradoxical sleep fragmentation reported occasionally in old trials',
      'Unknown long-term purity/safety profile',
    ],
    contraindications: [
      'Pregnancy or lactation.',
      'Untreated sleep apnea or sedative polypharmacy.',
    ],
    redFlags: [
      {
        id: 'dsip-rf-1',
        symptom: 'Excessive daytime somnolence, breathing pauses during sleep, or allergic symptoms',
        urgency: 'prompt_prescriber',
        clinicalContext: 'Consult a sleep medicine physician for formal sleep evaluation.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Include tryptophan-containing proteins (poultry, dairy, pumpkin seeds) paired with complex carbs at dinner.',
      hydrationFloorNote:
        'Complete primary hydration earlier in the day (2.0–2.4 L) to minimize nocturia.',
      mealTimingSummary:
        'Avoid caffeine after midday and finish dinner 3 hours before bedtime.',
      giToleranceTips: [
        'Magnesium glycinate-rich foods (leafy greens, seeds) and tart cherry/kiwi patterns are gentle dietary sleep supports.',
      ],
      micronutrientFocus: ['Magnesium', 'Vitamin B6', 'Potassium'],
      timelineWindows: [
        {
          hourLabel: '07:30',
          phase: 'Morning Hydration',
          guidance: '500 mL water + morning daylight exposure.',
          focus: 'hydration',
        },
        {
          hourLabel: '13:00',
          phase: 'Balanced Midday Meal',
          guidance: '30 g protein + complex carbohydrates.',
          focus: 'protein',
        },
        {
          hourLabel: '19:00',
          phase: 'Sleep-Friendly Dinner',
          guidance: 'Light, low-spice dinner 3 hours before sleep.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'dsip-ev-1',
        studyTitle: 'Delta Sleep-Inducing Peptide',
        studyType: 'Narrative Review',
        grade: 'D',
        year: 2001,
        citation: 'Pollard BJ & Pomfrett CJ, Eur J Anaesthesiol. 2001;18(7):419-422',
        keyFinding:
          'Highlighted inconsistent sleep efficacy across small early studies and absence of an identified mammalian DSIP gene/receptor.',
        limitations: 'Historical editorial/review and small early studies with limited reproducibility; not supported as an established sleep treatment by modern clinical guidelines.',

      sourceIds: ['study-dsip-ev-1', 'fda-compounding-safety-review-2026'],
    },
    ],
    structureProfile: {
      backboneTurns: 1.5,
      loopRadius: 0.86,
      sequenceSnippet: 'Trp-Ala-Gly-Gly-Asp-Ala-Ser-Gly-Glu',
      motifSegments: [
        {
          name: 'Glycine-Rich Flexible Chain',
          role: 'Flexible nonapeptide rapidly cleaved in peripheral blood',
          residueRange: 'Residues 1–9',
          colorHex: '#38BDF8',
        },
      ],
    },
    reviewedBy: 'Dr. R. Chen, PharmD (Clinical Pharmacology)',
    reviewedDate: '2026-10-10',
  },
  {
    id: 'oxytocin',
    name: 'Oxytocin',
    aliases: ['Pitocin', 'Syntocinon', 'Neurohypophyseal Nonapeptide'],
    pharmacologicalClass: 'Hypothalamic Nonapeptide Hormone (OXTR Agonist)',
    regulatoryStatus: 'approved_rx',
    regulatoryNote:
      'FDA-approved IV/IM prescription medication for obstetric labor induction and postpartum hemorrhage control; intranasal CNS/behavioral use remains investigational.',
    evidenceGrade: 'A',
    aminoAcidCount: 9,
    molecularWeightDa: 1007.2,
    primaryReceptors: ['OXTR', 'AVPR1A (weak partial)'],
    targetSystems: ['hypothalamus_cns', 'vascular_endothelium'],
    mechanismSummary:
      'Endogenous cyclic 9-amino-acid pituitary hormone regulating uterine smooth muscle contraction, lactation milk-letdown, and central hypothalamic-limbic social-bonding pathways.',
    plainLanguageOverview:
      'A core human hormone essential in childbirth and breastfeeding (hospital prescription), also studied via nasal spray in psychiatric and social cognition trials.',
    pharmacology: {
      routesStudied: 'Intravenous (IV) / Intramuscular (IM) hospital obstetric routes; Intranasal (IN) in psychiatric research trials',
      literatureDoseRange:
        'Obstetric IV/IM protocols are strictly hospital-monitored (milliunits/min titration); investigational intranasal trials commonly tested 24 IU single or twice-daily doses (Quintana et al., 2021).',
      halfLife: '~3–6 minutes in plasma',
      bioavailabilityAndAbsorption:
        'IV route provides immediate systemic exposure; intranasal CNS bioavailability is very low (<1–2% reaching CSF) and highly variable.',
      metabolismAndClearance:
        'Rapidly inactivated by hepatic/renal oxytocinase and aminopeptidases; minor unchanged renal excretion.',
      clinicalContextNote:
        'High-dose IV oxytocin has weak antidiuretic (vasopressin-like) activity that can cause severe water intoxication/hyponatremia if paired with excessive hypotonic fluids.',
      sourceReference: 'FDA Prescribing Information (Pitocin); Quintana DS et al., Nat Rev Neurosci. 2021',
    },
    commonSideEffects: [
      'Uterine contractions / cramping (contraindicated outside supervised obstetric care in pregnancy)',
      'Transient nausea, headache, or nasal irritation (intranasal trials)',
      'Fluid retention / hyponatremia risk with prolonged parenteral exposure',
    ],
    contraindications: [
      'Non-supervised use during pregnancy (risk of uterine hyperstimulation and fetal distress).',
      'Significant cephalopelvic disproportion or obstetric contraindications to vaginal delivery.',
      'Known hypersensitivity.',
    ],
    redFlags: [
      {
        id: 'oxy-rf-1',
        symptom: 'Painful uterine contractions during pregnancy, confusion, or severe headache (hyponatremia)',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Requires immediate emergency obstetric or electrolyte evaluation.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Maintain 1.2–1.4 g/kg protein and balanced electrolytes.',
      hydrationFloorNote:
        'Avoid excessive plain-water chugging during any vasopressin/oxytocin exposure; balance fluids with sodium.',
      mealTimingSummary:
        'Regular balanced meals support steady mood and autonomic stability.',
      giToleranceTips: [
        'Discuss maternal/prenatal nutrition directly with an OB/GYN before using any hormone-active product.',
      ],
      micronutrientFocus: ['Sodium / Electrolyte Balance', 'Magnesium', 'Folate'],
      timelineWindows: [
        {
          hourLabel: '08:00',
          phase: 'Balanced Electrolyte Hydration',
          guidance: '350–400 mL water with breakfast electrolytes.',
          focus: 'hydration',
        },
        {
          hourLabel: '13:00',
          phase: 'Balanced Protein Plate',
          guidance: '30 g protein + mineral-rich vegetables.',
          focus: 'protein',
        },
        {
          hourLabel: '19:00',
          phase: 'Restorative Dinner',
          guidance: 'Balanced whole-food meal.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'oxy-ev-1',
        studyTitle: 'Advances in the Field of Intranasal Oxytocin Research: Lessons Learned and Future Directions for Clinical Research',
        studyType: 'Narrative Review',
        grade: 'B',
        year: 2021,
        citation: 'Quintana DS et al., Mol Psychiatry. 2021;26(1):80-91. DOI: 10.1038/s41380-020-00864-7. PMID: 32807845.',
        keyFinding:
          'Reviews methodological challenges, variable findings, assumptions about nose-to-brain delivery and the need for more rigorous replication in intranasal oxytocin research.',
        limitations: 'Narrative review of intranasal research; it does not establish psychiatric efficacy or support extrapolation to approved obstetric oxytocin products.',

      sourceIds: ['study-oxy-ev-1'],
    },
    ],
    structureProfile: {
      backboneTurns: 1.4,
      loopRadius: 0.88,
      sequenceSnippet: 'cyclo[Cys-Tyr-Ile-Gln-Asn-Cys]-Pro-Leu-Gly-NH2',
      motifSegments: [
        {
          name: 'Cys1–Cys6 Disulfide Ring',
          role: '6-residue cyclic ring required for OXTR activation',
          residueRange: 'Residues 1–6',
          colorHex: '#06B6D4',
        },
        {
          name: 'C-Terminal Tripeptide Tail',
          role: 'Pro-Leu-Gly-NH2 confers receptor selectivity over vasopressin',
          residueRange: 'Residues 7–9',
          colorHex: '#F59E0B',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-10-24',
  },
  {
    id: 'kisspeptin',
    name: 'Kisspeptin-10 / Kisspeptin-54',
    aliases: ['KP-10', 'KP-54', 'Metastin'],
    pharmacologicalClass: 'Investigational Hypothalamic KISS1R Neuropeptide',
    regulatoryStatus: 'investigational',
    regulatoryNote:
      'NOT FDA/EMA approved. Extensively studied in academic reproductive endocrinology trials (IVF maturation, hypothalamic amenorrhea, hypogonadism).',
    evidenceGrade: 'B',
    aminoAcidCount: 54,
    molecularWeightDa: 5857.5,
    primaryReceptors: ['KISS1R (GPR54)'],
    targetSystems: ['hypothalamus_cns', 'endocrine_pituitary'],
    mechanismSummary:
      'RF-amide peptide cleaved from KISS1 that acts directly on hypothalamic GnRH neurons to stimulate physiological pulsatile LH and FSH release from the anterior pituitary.',
    plainLanguageOverview:
      'The master hypothalamic switch that triggers natural GnRH, LH, and reproductive hormone pulses; studied clinically in fertility medicine and functional hypothalamic amenorrhea.',
    pharmacology: {
      routesStudied: 'Subcutaneous (SC) bolus/twice-weekly and Intravenous (IV) infusion in academic clinical trials',
      literatureDoseRange:
        'Academic clinical trials tested SC KP-54 at 6.4–12.8 nmol/kg in IVF oocyte maturation (Abbara et al., 2015) or IV KP-10 infusions in endocrine challenge studies.',
      halfLife: '~28 minutes (KP-54) vs. ~4 minutes (KP-10)',
      bioavailabilityAndAbsorption:
        'Rapid SC or IV systemic delivery; KP-54 exhibits longer circulating persistence than the minimal 10-aa C-terminal KP-10 fragment.',
      metabolismAndClearance:
        'Cleaved by matrix metalloproteinases (MMPs) and plasma peptidases; continuous high-dose exposure can desensitize KISS1R.',
      clinicalContextNote:
        'In clinical research, kisspeptin preserves negative feedback and dramatically lowered ovarian hyperstimulation syndrome (OHSS) risk compared to hCG in IVF trials.',
      sourceReference: 'Abbara A et al., J Clin Endocrinol Metab. 2015;100(9):3322-3331; Jayasena CN et al., JCEM. 2014',
    },
    commonSideEffects: [
      'Mild transient flushing or warmth',
      'Potential HPG-axis desensitization if administered continuously at high exposure',
    ],
    contraindications: [
      'Precaution only: hormone-sensitive malignancy — reproductive-axis stimulation is a theoretical concern; no product-label contraindication established.',
      'Pregnancy (outside specialist reproductive protocols).',
    ],
    redFlags: [
      {
        id: 'kiss-rf-1',
        symptom: 'Severe pelvic pain, rapid abdominal bloating, or acute visual/headache changes',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Requires urgent reproductive endocrinology assessment.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Endogenous kisspeptin/GnRH pulsatility is tightly linked to energy availability: maintain adequate calories, healthy fats, and 1.2–1.4 g/kg protein.',
      hydrationFloorNote:
        '2.2–2.5 L daily fluids.',
      mealTimingSummary:
        'Avoid severe chronic caloric restriction or under-fueling around exercise, which directly suppresses hypothalamic KISS1 signaling.',
      giToleranceTips: [
        'Ensure adequate dietary fat and carbohydrate energy balance in consultation with a sports or reproductive dietitian.',
      ],
      micronutrientFocus: ['Iron', 'Folate', 'Zinc', 'Vitamin D'],
      timelineWindows: [
        {
          hourLabel: '07:30',
          phase: 'Energy-Sufficient Breakfast',
          guidance: '400 mL water + 25 g protein with whole-grain carbohydrates.',
          focus: 'protein',
        },
        {
          hourLabel: '13:00',
          phase: 'Balanced Midday Fuel',
          guidance: 'Protein + healthy monounsaturated fats + iron-rich greens.',
          focus: 'fiber',
        },
        {
          hourLabel: '19:00',
          phase: 'Restorative Dinner',
          guidance: 'Adequate evening nourishment supporting HPG rhythm.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'kiss-ev-1',
        studyTitle: 'Efficacy of Kisspeptin-54 to Trigger Oocyte Maturation in Women at High Risk of Ovarian Hyperstimulation Syndrome (OHSS) During In Vitro Fertilization (IVF) Therapy',
        studyType: 'Randomized Controlled Trial',
        grade: 'B',
        year: 2015,
        citation: 'Abbara A et al., J Clin Endocrinol Metab. 2015;100(9):3322-3331. DOI: 10.1210/jc.2015-2332. PMID: 26192876.',
        keyFinding:
          'Successfully triggered LH surges and live births in high-risk IVF cohorts without severe ovarian hyperstimulation syndrome.',
        limitations: 'Investigational academic fertility protocol; not yet an approved commercial medication.',

      sourceIds: ['study-kiss-ev-1'],
    },
    ],
    structureProfile: {
      backboneTurns: 3.6,
      loopRadius: 1.18,
      sequenceSnippet: 'GTSLSPPPESSGSPQQPGLSAPHSRQIPAPQGAVLVQREKDLPNYNWNSFGLRF-NH2',
      motifSegments: [
        {
          name: 'C-Terminal RF-Amide Core (KP-10)',
          role: 'Minimal 10-aa sequence (YNWNSFGLRF-NH2) activating KISS1R',
          residueRange: 'Residues 45–54',
          colorHex: '#A78BFA',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-10-26',
  },
  {
    id: 'gonadorelin',
    name: 'Gonadorelin (GnRH)',
    aliases: ['LHRH', 'Factrel', 'Lutrepulse'],
    pharmacologicalClass: 'Gonadotropin-Releasing Hormone (GnRH) Decapeptide',
    regulatoryStatus: 'historical_discontinued',
    regulatoryNote:
      'Historical FDA human products FACTREL (NDA 018123) and LUTREPULSE KIT (NDA 019687) are listed as discontinued. The currently marketed FACTREL label is a veterinary NADA product for cattle only; do not present it as an available human prescription product. Verify South African product registration separately.',
    evidenceGrade: 'C',
    aminoAcidCount: 10,
    molecularWeightDa: 1182.3,
    primaryReceptors: ['GnRHR'],
    targetSystems: ['hypothalamus_cns', 'endocrine_pituitary'],
    mechanismSummary:
      'Synthetic identical decapeptide to endogenous human GnRH; pulsatile administration stimulates pituitary LH and FSH secretion, whereas continuous non-pulsatile exposure paradoxically downregulates GnRHR.',
    plainLanguageOverview:
      'Identical to the body’s natural reproductive-axis trigger hormone; prescribed clinically as a diagnostic test of pituitary LH/FSH reserve.',
    pharmacology: {
      routesStudied: 'Intravenous (IV) or subcutaneous (SC) bolus / pulsatile pump',
      literatureDoseRange:
        'FDA-labeled diagnostic test: single 100 mcg IV or SC bolus with serial LH/FSH blood sampling. Must be administered under medical supervision.',
      halfLife: '2–4 minutes (alpha phase) / ~10–40 minutes (terminal)',
      bioavailabilityAndAbsorption:
        'Rapid absorption post-IV/SC; requires physiological ~90-minute pulsatility to maintain pituitary stimulation rather than receptor desensitization.',
      metabolismAndClearance:
        'Hydrolyzed by hypothalamic/pituitary pyroglutamyl peptidases and renal endopeptidases.',
      clinicalContextNote:
        'Continuous or overly frequent GnRH exposure causes pituitary desensitization (the exact mechanism behind leuprolide suppression).',
      sourceReference: 'FDA Prescribing Information (Factrel); Conn PM & Crowley WF, N Engl J Med. 1991',
    },
    commonSideEffects: [
      'Transient abdominal discomfort, nausea, or headache',
      'Flushing or injection-site warmth',
      'Rare hypersensitivity reactions',
    ],
    contraindications: [
      'Precaution only: hormone-sensitive malignancy — gonadotropin/sex-steroid stimulation may be clinically relevant, but product-specific contraindication status must be verified.',
      'Pregnancy (outside specialist oversight).',
      'Known hypersensitivity to gonadorelin.',
    ],
    redFlags: [
      {
        id: 'gnrh-rf-1',
        symptom: 'Hives, bronchospasm, hypotension, or acute visual disturbance/pituitary apoplexy headache',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Seek immediate emergency care for anaphylaxis or acute pituitary symptoms.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        '1.2–1.4 g/kg protein with adequate zinc and selenium supports normal endocrine signaling.',
      hydrationFloorNote:
        '2.0–2.5 L daily fluids.',
      mealTimingSummary:
        'Consistent meal energy prevents stress-induced cortisol suppression of gonadotropins.',
      giToleranceTips: [
        'Coordinate endocrine lab timing (often morning fasting baseline) directly with your endocrinologist.',
      ],
      micronutrientFocus: ['Zinc', 'Vitamin D', 'Iron'],
      timelineWindows: [
        {
          hourLabel: '08:00',
          phase: 'Hydration & Endocrine Prep',
          guidance: '450 mL water; follow clinic fasting instructions if labs scheduled.',
          focus: 'hydration',
        },
        {
          hourLabel: '13:00',
          phase: 'Nutrient-Dense Lunch',
          guidance: '30 g protein + zinc-rich seeds/seafood.',
          focus: 'protein',
        },
        {
          hourLabel: '19:00',
          phase: 'Balanced Dinner',
          guidance: 'Whole foods supporting healthy sleep.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'gnrh-ev-1',
        studyTitle: 'Gonadotropin-Releasing Hormone and Its Analogues',
        studyType: 'Narrative Review',
        grade: 'C',
        year: 1991,
        citation: 'Conn PM & Crowley WF Jr., N Engl J Med. 1991;324(2):93-103. DOI: 10.1056/NEJM199101103240205. PMID: 1984190.',
        keyFinding:
          'Established pulsatile vs. continuous GnRH receptor physiology for diagnostic and reproductive endocrinology.',
        limitations: 'Diagnostic and specialist-supervised reproductive indications only.',

      sourceIds: ['study-gnrh-ev-1'],
    },
    ],
    structureProfile: {
      backboneTurns: 1.5,
      loopRadius: 0.85,
      sequenceSnippet: 'pGlu-His-Trp-Ser-Tyr-Gly-Leu-Arg-Pro-Gly-NH2',
      motifSegments: [
        {
          name: 'pGlu1–Trp3 Activation Cap',
          role: 'Engages GnRHR transmembrane pocket',
          residueRange: 'Residues 1–3',
          colorHex: '#A78BFA',
        },
        {
          name: 'Gly6 Beta-Turn',
          role: 'Bends decapeptide into active U-shape conformation',
          residueRange: 'Residues 5–8',
          colorHex: '#06B6D4',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-10-15',
  },
  {
    id: 'desmopressin',
    name: 'Desmopressin (DDAVP)',
    aliases: ['1-Deamino-8-D-Arginine Vasopressin', 'Minirin', 'Stimate'],
    pharmacologicalClass: 'Synthetic Vasopressin V2 Receptor Agonist',
    regulatoryStatus: 'approved_rx',
    regulatoryNote:
      'FDA/EMA approved prescription peptide for central diabetes insipidus, nocturnal enuresis, and hemophilia A / von Willebrand disease.',
    evidenceGrade: 'A',
    aminoAcidCount: 9,
    molecularWeightDa: 1069.2,
    primaryReceptors: ['AVPR2 (V2R)'],
    targetSystems: ['vascular_endothelium', 'endocrine_pituitary'],
    mechanismSummary:
      'Modified 9-amino-acid vasopressin analog (deaminated Cys1, D-Arg8) selective for renal collecting-duct V2 receptors to promote aquaporin-2 water reabsorption and endothelial Factor VIII/vWF release without strong V1 vasoconstriction.',
    plainLanguageOverview:
      'A widely prescribed synthetic antidiuretic peptide used for central diabetes insipidus and specific bleeding disorders; carries a strict hyponatremia safety warning if fluid intake is excessive.',
    pharmacology: {
      routesStudied: 'Oral tablet, sublingual melt, intranasal spray, intravenous (IV), and subcutaneous (SC)',
      literatureDoseRange:
        'FDA-labeled clinical ranges vary dramatically by indication and route (e.g., 0.05–0.4 mg oral, 10–40 mcg intranasal, or 0.3 mcg/kg IV for vWD). Strict physician prescribing and serum sodium monitoring required.',
      halfLife: '~1.5–3.7 hours (prolonged significantly in renal impairment)',
      bioavailabilityAndAbsorption:
        '~0.16% oral tablet bioavailability, ~3.4% intranasal bioavailability, and ~85% subcutaneous bioavailability; food reduces oral absorption by ~40%.',
      metabolismAndClearance:
        'Primarily excreted unchanged via the kidneys (~50–65% renal clearance), requiring contraindication in moderate-to-severe renal impairment.',
      clinicalContextNote:
        'Carries an FDA Boxed Warning for severe hyponatremia; fluid restriction protocols are prescribed alongside dosing.',
      sourceReference: 'FDA/DailyMed desmopressin prescribing information; Vande Walle J et al., Eur J Pediatr. 2012;171(6):971-983',
    },
    commonSideEffects: [
      'Fluid retention and dilutional hyponatremia if fluids are not moderated',
      'Headache, mild nausea, or facial flushing',
      'Nasal congestion (intranasal formulation)',
    ],
    contraindications: [
      'Moderate-to-severe renal impairment (CrCl < 50 mL/min).',
      'History of hyponatremia, SIADH, or psychogenic polydipsia.',
      'Concurrent loop diuretics or systemic/inhaled corticosteroids without strict electrolyte monitoring.',
    ],
    redFlags: [
      {
        id: 'ddavp-rf-1',
        symptom: 'Severe headache, confusion, nausea/vomiting, muscle cramps, or seizures',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Classic signs of acute hyponatremia — seek emergency electrolyte evaluation immediately.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Maintain 1.2 g/kg dietary protein and adequate dietary sodium per physician guidance.',
      hydrationFloorNote:
        'CRITICAL EXCEPTION: Do NOT push excess fluids on desmopressin — follow your prescriber’s exact evening/daily fluid restriction to prevent dangerous low blood sodium.',
      mealTimingSummary:
        'Space oral desmopressin away from heavy meals if instructed by your pharmacist for consistent absorption.',
      giToleranceTips: [
        'Avoid NSAIDs (ibuprofen/naproxen) without physician approval, as they amplify water retention and hyponatremia risk.',
      ],
      micronutrientFocus: ['Serum Sodium Balance', 'Potassium'],
      timelineWindows: [
        {
          hourLabel: '08:00',
          phase: 'Measured Morning Fluids',
          guidance: 'Sip measured fluids per clinician hydration cap.',
          focus: 'hydration',
        },
        {
          hourLabel: '13:00',
          phase: 'Balanced Midday Plate',
          guidance: '30 g protein + normal salted whole foods.',
          focus: 'protein',
        },
        {
          hourLabel: '19:30',
          phase: 'Evening Fluid Restriction',
          guidance: 'Follow prescriber fluid cutoff 1–2 hours prior to evening dose/sleep.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'ddavp-ev-1',
        studyTitle: 'Practical Consensus Guidelines for the Management of Enuresis',
        studyType: 'Clinical Practice Guideline',
        grade: 'A',
        year: 2012,
        citation: 'Vande Walle J et al., Eur J Pediatr. 2012;171(6):971-983',
        keyFinding:
          'Provides consensus guidance for management of enuresis, including desmopressin use and fluid-restriction safety practices; it is not a central diabetes insipidus guideline.',
        limitations: 'Scope is enuresis, not central diabetes insipidus. Hyponatremia risk and fluid restrictions must be assessed using current formulation- and indication-specific product information.',

      sourceIds: ['study-ddavp-ev-1'],
    },
    ],
    structureProfile: {
      backboneTurns: 1.4,
      loopRadius: 0.87,
      sequenceSnippet: 'Mpr-Tyr-Phe-Gln-Asn-Cys-Pro-D-Arg-Gly-NH2 (Disulfide 1–6)',
      motifSegments: [
        {
          name: 'Deaminated Vasopressin Ring',
          role: 'Mpr1–Cys6 disulfide ring increases V2 receptor selectivity and stability',
          residueRange: 'Residues 1–6',
          colorHex: '#06B6D4',
        },
        {
          name: 'D-Arg8 Tail',
          role: 'Eliminates V1 pressor activity and resists peptidase cleavage',
          residueRange: 'Residues 7–9',
          colorHex: '#10B981',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-10-20',
  },
  {
    id: 'octreotide',
    name: 'Octreotide',
    aliases: ['Sandostatin', 'SMS 201-995'],
    pharmacologicalClass: 'Cyclic Somatostatin Analog (SSTR2 / SSTR5 Agonist)',
    regulatoryStatus: 'approved_rx',
    regulatoryNote:
      'FDA/EMA approved prescription peptide for acromegaly, carcinoid syndrome diarrhea, and VIPomas.',
    evidenceGrade: 'A',
    aminoAcidCount: 8,
    molecularWeightDa: 1019.2,
    primaryReceptors: ['SSTR2', 'SSTR5'],
    targetSystems: ['endocrine_pituitary', 'gi_pancreas'],
    mechanismSummary:
      'Cyclic 8-amino-acid synthetic somatostatin analog stabilized by D-amino acids and a disulfide bridge, potently inhibiting excessive growth hormone, serotonin, gastrin, and VIP secretion.',
    plainLanguageOverview:
      'A cornerstone prescription peptide used in endocrinology and oncology to suppress excess growth hormone in acromegaly or hormone-driven flushing and diarrhea in neuroendocrine tumors.',
    pharmacology: {
      routesStudied: 'Subcutaneous (SC) injection, IV infusion, and monthly Intramuscular (IM) depot (Sandostatin LAR)',
      literatureDoseRange:
        'FDA-labeled ranges: 50–500 mcg SC 2–3x daily or 10–40 mg IM depot every 4 weeks depending on acromegaly or carcinoid indication. Specialist oncology/endocrinology oversight required.',
      halfLife: '~1.7–1.9 hours (immediate-release SC) vs. weeks (IM PLGA microsphere depot)',
      bioavailabilityAndAbsorption:
        '~100% SC absorption (Tmax ~30 minutes); depot microsphere formulation maintains steady therapeutic trough over 4 weeks.',
      metabolismAndClearance:
        'Hepatic metabolism (~30–40%) and biliary/renal excretion (~32% unchanged in urine); clearance reduced in severe renal failure or cirrhosis.',
      clinicalContextNote:
        'Suppresses cholecystokinin and gallbladder contractility, leading to gallstones/biliary sludge in 20–30% of long-term patients, alongside altered insulin/glucagon balance.',
      sourceReference: 'FDA Prescribing Information (Sandostatin / LAR); Lamberts SW et al., N Engl J Med. 1996',
    },
    commonSideEffects: [
      'Gallbladder sludge or gallstones with chronic therapy',
      'Loose stools, steatorrhea (fat malabsorption), abdominal cramping',
      'Sinus bradycardia or glucose fluctuations (hypo- or hyperglycemia)',
    ],
    contraindications: [
      'Known hypersensitivity to octreotide.',
      'Requires close monitoring in symptomatic cholelithiasis, cardiac conduction block, and insulin-treated diabetes.',
    ],
    redFlags: [
      {
        id: 'oct-rf-1',
        symptom: 'Severe right-upper-quadrant abdominal pain, jaundice, or symptomatic bradycardia/dizziness',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Evaluate urgently for biliary colic/cholecystitis or cardiac conduction block.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Maintain 1.2–1.5 g/kg protein; monitor fat-soluble vitamins (A, D, E, K) and vitamin B12 if steatorrhea occurs.',
      hydrationFloorNote:
        '2.2–2.8 L fluids daily.',
      mealTimingSummary:
        'Administer SC doses between meals or at bedtime when directed by your physician to reduce GI cramping.',
      giToleranceTips: [
        'Moderate dietary fat per meal if steatorrhea develops; ask your physician whether pancreatic enzyme support or fat-soluble vitamin labs are needed.',
      ],
      micronutrientFocus: ['Vitamin B12', 'Vitamin D', 'Fat-Soluble Vitamins (A/E/K)'],
      timelineWindows: [
        {
          hourLabel: '08:00',
          phase: 'Hydration & Gentle Breakfast',
          guidance: '450 mL water + 25 g protein with low saturated fat.',
          focus: 'hydration',
        },
        {
          hourLabel: '13:00',
          phase: 'Moderate-Fat Protein Plate',
          guidance: 'Lean fish/poultry + cooked grains and vegetables.',
          focus: 'protein',
        },
        {
          hourLabel: '19:00',
          phase: 'Early Light Dinner',
          guidance: 'Avoid greasy meals to ease biliary and pancreatic load.',
          focus: 'gi_rest',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'oct-ev-1',
        studyTitle: 'Octreotide',
        studyType: 'Narrative Review',
        grade: 'A',
        year: 1996,
        citation: 'Lamberts SW et al., N Engl J Med. 1996;334(4):246-254. DOI: 10.1056/NEJM199601253340408. PMID: 8532003.',
        keyFinding:
          'Demonstrated sustained GH/IGF-1 normalization in acromegaly and symptom control in carcinoid/VIPoma syndromes.',
        limitations: 'Long-term therapy requires ultrasound/clinical biliary vigilance, glucose checks, and ECG/thyroid monitoring.',

      sourceIds: ['study-oct-ev-1'],
    },
    ],
    structureProfile: {
      backboneTurns: 1.4,
      loopRadius: 0.85,
      sequenceSnippet: 'D-Phe-cyclo[Cys-Phe-D-Trp-Lys-Thr-Cys]-Thr(ol)',
      motifSegments: [
        {
          name: 'Beta-Turn Pharmacophore',
          role: 'Phe-D-Trp-Lys-Thr motif binds SSTR2/SSTR5 with nanomolar affinity',
          residueRange: 'Residues 3–6',
          colorHex: '#06B6D4',
        },
        {
          name: 'D-Phe1 & Threoninol Caps',
          role: 'Blocks exopeptidase breakdown relative to native 14-aa somatostatin',
          residueRange: 'Termini',
          colorHex: '#10B981',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-10-23',
  },
  {
    id: 'teriparatide',
    name: 'Teriparatide',
    aliases: ['Forteo', 'PTH(1-34)', 'Recombinant Human Parathyroid Hormone'],
    pharmacologicalClass: 'Bone-Anabolic Parathyroid Hormone Fragment (PTH1R Agonist)',
    regulatoryStatus: 'approved_rx',
    regulatoryNote:
      'FDA/EMA approved prescription anabolic therapy for severe osteoporosis with high fracture risk.',
    evidenceGrade: 'A',
    aminoAcidCount: 34,
    molecularWeightDa: 4117.8,
    primaryReceptors: ['PTH1R'],
    targetSystems: ['musculoskeletal', 'endocrine_pituitary'],
    mechanismSummary:
      'Recombinant N-terminal 34-amino-acid fragment of endogenous human parathyroid hormone; intermittent once-daily pulses stimulate osteoblast bone formation over osteoclast resorption.',
    plainLanguageOverview:
      'A well-established prescription peptide that actively builds new bone mineral density in patients with severe osteoporosis and high fracture risk.',
    pharmacology: {
      routesStudied: 'Subcutaneous (SC) daily injection into thigh or abdominal wall',
      literatureDoseRange:
        'FDA-labeled clinical dose: 20 mcg/day SC (Neer et al., 2001). Prescribed by endocrinology/rheumatology with calcium/vitamin D assessment.',
      halfLife: '~1 hour (SC)',
      bioavailabilityAndAbsorption:
        '~95% subcutaneous bioavailability (Tmax ~30 minutes); brief transient pulse triggers osteoblast anabolism while continuous elevation would cause bone resorption.',
      metabolismAndClearance:
        'Hepatic and renal non-specific enzymatic cleavage; transient serum calcium peak occurs 4–6 hours post-dose.',
      clinicalContextNote:
        'Requires baseline screening for hypercalcemia, Paget disease, skeletal radiation history, and bone metastases; transient orthostatic hypotension can follow early doses.',
      sourceReference: 'FDA Prescribing Information (Forteo); Neer RM et al., N Engl J Med. 2001',
    },
    commonSideEffects: [
      'Transient orthostatic dizziness or leg cramps shortly after administration',
      'Mild transient elevation in serum calcium or urinary calcium',
      'Nausea or mild arthralgia',
    ],
    contraindications: [
      'Preexisting hypercalcemia or primary hyperparathyroidism.',
      'Label precaution — avoid use in patients with Paget disease, unexplained alkaline phosphatase elevation, prior skeletal radiation, or bone malignancy/metastases; these are not listed as formal contraindications in the current label.',
      'Open epiphyses (pediatric/adolescent patients) or pregnancy.',
    ],
    redFlags: [
      {
        id: 'teri-rf-1',
        symptom: 'Persistent severe bone pain, kidney stone flank pain, confusion, or severe constipation',
        urgency: 'urgent_evaluation',
        clinicalContext: 'Evaluate urgently for symptomatic hypercalcemia or nephrolithiasis.',
      },
    ],
    nutritionGuidance: {
      proteinTargetNote:
        'Bone matrix is ~35% collagen protein by volume: target 1.2–1.5 g/kg protein alongside weight-bearing exercise.',
      hydrationFloorNote:
        '2.2–2.8 L daily hydration helps reduce kidney stone risk during mild hypercalciuria.',
      mealTimingSummary:
        'Verify total calcium (diet + supplements) and Vitamin D targets directly with your bone specialist to avoid hypercalcemia.',
      giToleranceTips: [
        'Prioritize dietary calcium (dairy, fortified tofu, sardines, greens) before stacking excessive high-dose calcium pills.',
      ],
      micronutrientFocus: ['Calcium (Physician-Guided)', 'Vitamin D', 'Magnesium', 'Vitamin K'],
      timelineWindows: [
        {
          hourLabel: '07:30',
          phase: 'Hydration & Bone Mobility',
          guidance: '500 mL water + morning resistance/walking session.',
          focus: 'hydration',
        },
        {
          hourLabel: '12:30',
          phase: 'Protein + Calcium Plate',
          guidance: '30 g protein + yogurt or leafy greens.',
          focus: 'protein',
        },
        {
          hourLabel: '19:00',
          phase: 'Evening Mineral Support',
          guidance: 'Balanced dinner with magnesium-rich vegetables.',
          focus: 'fiber',
        },
      ],
    },
    evidenceItems: [
      {
        id: 'teri-ev-1',
        studyTitle: 'Effect of Parathyroid Hormone (1-34) on Fractures and Bone Mineral Density in Postmenopausal Women with Osteoporosis',
        studyType: 'Randomized Controlled Trial',
        grade: 'A',
        year: 2001,
        citation: 'Neer RM et al., N Engl J Med. 2001;344(19):1434-1441. DOI: 10.1056/NEJM200105103441904. PMID: 11346808.',
        keyFinding:
          'Reduced new vertebral fractures by 65% and nonvertebral fragility fractures by 53% at the 20 mcg/day dose.',
        limitations: 'Followed typically by antiresorptive consolidation therapy upon completion to preserve gained bone mineral density.',

      sourceIds: ['study-teri-ev-1'],
    },
    ],
    structureProfile: {
      backboneTurns: 3.5,
      loopRadius: 1.15,
      sequenceSnippet: 'Ser-Val-Ser-Glu-Ile-Gln-Leu-Met-His-Asn-Leu-Gly-Lys-His-Leu-Asn-Ser-Met-Glu-Arg-Val-Glu-Trp-Leu-Arg-Lys-Lys-Leu-Gln-Asp-Val-His-Asn-Phe',
      motifSegments: [
        {
          name: 'N-Terminal Signaling Domain',
          role: 'Residues 1–14 activate PTH1R G-protein signaling',
          residueRange: 'Residues 1–14',
          colorHex: '#38BDF8',
        },
        {
          name: 'C-Terminal Binding Helix',
          role: 'Residues 15–34 anchor high-affinity extracellular domain binding',
          residueRange: 'Residues 15–34',
          colorHex: '#06B6D4',
        },
      ],
    },
    reviewedBy: 'Dr. M. Patel, MD (Endocrinology)',
    reviewedDate: '2026-10-22',
  },
];
