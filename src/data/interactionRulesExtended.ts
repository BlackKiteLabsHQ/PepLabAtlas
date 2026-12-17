import type { InteractionRule } from '../types/peptide';

export const EXTENDED_INTERACTION_RULES: InteractionRule[] = [
  // Duplicate GLP-1 / Incretin class combinations
  {
    id: 'rule-dula-sema',
    type: 'compound_compound',
    compoundId: 'dulaglutide',
    targetId: 'semaglutide',
    severity: 'major',
    title: 'Concomitant GLP-1 Receptor Agonist Use Not Recommended',
    mechanism:
      'Both dulaglutide and semaglutide activate GLP-1 receptors; overlapping therapy compounds GI stasis, severe nausea, and pancreatitis risk without additive efficacy.',
    discussionPrompt:
      'Confirm with your prescriber that only one GLP-1 receptor agonist is used at a time.',
    citation: 'FDA WEGOVY Prescribing Information — concomitant use with other GLP-1 RAs not recommended',
    sourceIds: ['fda-wegovy-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-dula-tirz',
    type: 'compound_compound',
    compoundId: 'dulaglutide',
    targetId: 'tirzepatide',
    severity: 'major',
    title: 'Unstudied Overlapping GLP-1 Receptor Agonism — Not a Labelled Contraindication',
    mechanism:
      'Combining dulaglutide with tirzepatide causes overlapping GLP-1 receptor saturation and elevated GI intolerance.',
    discussionPrompt:
      'Discuss transitioning between incretin therapies rather than combining them.',
    citation: 'FDA ZEPBOUND Prescribing Information — coadministration with any other GLP-1 receptor agonist is not recommended; no direct dulaglutide/tirzepatide combination trial identified',
    sourceIds: ['fda-zepbound-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-dula-lira',
    type: 'compound_compound',
    compoundId: 'dulaglutide',
    targetId: 'liraglutide',
    severity: 'major',
    title: 'Concomitant GLP-1 Receptor Agonist Use Not Recommended',
    mechanism:
      'Overlapping weekly dulaglutide and daily liraglutide increases nausea, vomiting, and dehydration risk.',
    discussionPrompt:
      'Ask your clinician to clarify a single GLP-1 therapy plan.',
    citation: 'FDA SAXENDA Prescribing Information — concomitant GLP-1 RA use not recommended',
    sourceIds: ['fda-saxenda-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-reta-sema',
    type: 'compound_compound',
    compoundId: 'retatrutide',
    targetId: 'semaglutide',
    severity: 'major',
    title: 'Unstudied Retatrutide + Semaglutide Combination — No Approved Contraindication',
    mechanism:
      'Retatrutide is investigational and has no approved interaction label. Its Phase 2 trial does not establish safety or outcomes when combined with semaglutide. GLP-1 pathway overlap is a mechanistic concern only; pair-specific clinical risk is unknown.',
    discussionPrompt:
      'Do not combine investigational multi-agonists with prescribed incretin medications.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-reta-ev-1', 'fda-wegovy-pi-2026'],
  },
  {
    id: 'rule-reta-tirz',
    type: 'compound_compound',
    compoundId: 'retatrutide',
    targetId: 'tirzepatide',
    severity: 'major',
    title: 'Unstudied Retatrutide + Tirzepatide Combination — No Approved Contraindication',
    mechanism:
      'Retatrutide and tirzepatide share GIP/GLP-1 receptor activity, but no direct coadministration trial was identified. The retatrutide Phase 2 trial and tirzepatide label do not establish pair-specific safety or severity.',
    discussionPrompt:
      'Review approved single-agent metabolic options with your physician.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-reta-ev-1', 'fda-zepbound-pi-2026'],
  },
  {
    id: 'rule-reta-lira',
    type: 'compound_compound',
    compoundId: 'retatrutide',
    targetId: 'liraglutide',
    severity: 'major',
    title: 'Unstudied Retatrutide + Liraglutide Combination — No Approved Contraindication',
    mechanism:
      'Retatrutide is investigational. GLP-1 pathway overlap with liraglutide is mechanistic extrapolation; no direct coadministration outcome evidence was identified.',
    discussionPrompt:
      'Discuss evidence-based approved therapies with your clinician.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-reta-ev-1', 'fda-saxenda-pi-2026'],
  },
  {
    id: 'rule-reta-dula',
    type: 'compound_compound',
    compoundId: 'retatrutide',
    targetId: 'dulaglutide',
    severity: 'major',
    title: 'Unstudied Retatrutide + Dulaglutide Combination — No Approved Contraindication',
    mechanism:
      'Retatrutide is investigational. GLP-1 pathway overlap with dulaglutide is mechanistic extrapolation; no direct coadministration outcome evidence was identified.',
    discussionPrompt:
      'Avoid combining unapproved multi-agonists with prescription GLP-1 therapies.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-reta-ev-1', 'dailymed-trulicity-pi-2026'],
  },
  {
    id: 'rule-cagri-sema',
    type: 'compound_compound',
    compoundId: 'cagrilintide',
    targetId: 'semaglutide',
    severity: 'moderate',
    title: 'Additive Gastric Slowing & Nausea (Investigational Co-Therapy)',
    mechanism:
      'Coadministration of fixed-dose cagrilintide 2.4 mg plus semaglutide 2.4 mg was studied in two 68-week Phase 3a trials (REDEFINE 1 and 2). Gastrointestinal adverse events were common and mostly mild-to-moderate. This is direct evidence for the studied fixed combination and populations, not evidence that arbitrary doses, titration schedules or other combinations are safe.',
    discussionPrompt:
      'Ask your clinician about trial status and hydration planning rather than self-combining agents.',
    citation: 'Garvey et al., NEJM 2025 REDEFINE 1 (DOI 10.1056/NEJMoa2502081) and REDEFINE 2 (DOI 10.1056/NEJMoa2502082) — fixed cagrilintide/semaglutide combination trials',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'direct_human_study',

    sourceIds: ['nejm-redefine1-cagrisema-2025', 'nejm-redefine2-cagrisema-2025'],
  },
  {
    id: 'rule-cagri-tirz',
    type: 'compound_compound',
    compoundId: 'cagrilintide',
    targetId: 'tirzepatide',
    severity: 'major',
    title: 'Unstudied Amylin + Dual GIP/GLP-1 Gastric Stasis Risk',
    mechanism:
      'Cagrilintide and tirzepatide have no identified direct coadministration trial. Delayed gastric emptying and gastrointestinal tolerability are plausible overlapping pharmacology, but pair-specific risk and severity are unknown.',
    discussionPrompt:
      'Discuss GI motility safety with your endocrinologist before layering appetite-suppressing agents.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. R. Chen, PharmD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-cagri-ev-1', 'fda-zepbound-pi-2026'],
  },

  // Overlapping Somatotropic / GH Axis combinations
  {
    id: 'rule-tesa-serm',
    type: 'compound_compound',
    compoundId: 'tesamorelin',
    targetId: 'sermorelin',
    severity: 'major',
    title: 'Theoretical GHRH-Axis Overlap — Combination Evidence Unavailable',
    mechanism:
      'Both act through the GHRH/GH axis, but the cited tesamorelin trial and historical sermorelin review do not study the combination. Additive GH/IGF-1 effects and clinical outcomes are unquantified.',
    discussionPrompt:
      'Discuss the evidence gap and any product-specific monitoring considerations with a qualified clinician; this is not a demonstrated clinical interaction.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    sourceIds: ['study-tesa-ev-1', 'study-serm-ev-1'],
        evidenceBasis: 'mechanistic_extrapolation',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-cjc-serm',
    type: 'compound_compound',
    compoundId: 'cjc1295',
    targetId: 'sermorelin',
    severity: 'major',
    title: 'Duplicate Unapproved GHRH(1-29) Stimulation',
    mechanism:
      'CJC-1295 DAC and sermorelin have separate component-level literature. No direct CJC-1295/sermorelin coadministration study was identified. Do not infer a demonstrated additive clinical effect.',
    discussionPrompt:
      'Review evidence-based endocrine evaluation with your physician.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-cjc-ev-1', 'study-serm-ev-1'],
  },
  {
    id: 'rule-cjc-ipa',
    type: 'compound_compound',
    compoundId: 'cjc1295',
    targetId: 'ipamorelin',
    severity: 'major',
    title: 'Unapproved Dual GHRH + GHSR-1a Secretagogue Amplification',
    mechanism:
      'CJC-1295 DAC and ipamorelin have separate component-level evidence. No human trial of this exact pair was identified; synergy, supraphysiologic IGF-1 and clinical harms are not established outcomes.',
    discussionPrompt:
      'Discuss potential IGF-1, glucose, and proliferative risks with an endocrinologist.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-cjc-ev-1', 'study-ipa-ev-1'],
  },
  {
    id: 'rule-tesa-ipa',
    type: 'compound_compound',
    compoundId: 'tesamorelin',
    targetId: 'ipamorelin',
    severity: 'major',
    title: 'Amplified GH/IGF-1 Exposure (Rx GHRH + Investigational Ghrelin Mimetic)',
    mechanism:
      'Tesamorelin and ipamorelin act on distinct GH-secretagogue pathways, but the cited trials studied each separately. No direct combination trial was identified; additive endocrine and metabolic effects remain theoretical.',
    discussionPrompt:
      'Inform your prescriber about all secretagogues before IGF-1 and HbA1c labs.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-tesa-ev-1', 'study-ipa-ev-1'],
  },
  {
    id: 'rule-oct-tesa',
    type: 'compound_compound',
    compoundId: 'octreotide',
    targetId: 'tesamorelin',
    severity: 'major',
    title: 'Direct Pharmacodynamic Antagonism (Somatostatin vs. GHRH)',
    mechanism:
      'Octreotide suppresses GH secretion and tesamorelin stimulates GH release. Their opposing pharmacology supports a mechanistic interaction hypothesis, but these labels do not establish a clinical outcome or dosing recommendation for the combination.',
    discussionPrompt:
      'Review all endocrine medications with your endocrinologist to avoid conflicting therapies.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['dailymed-sandostatin-pi', 'fda-egrifta-sv-pi-2024'],
  },
  {
    id: 'rule-oxy-ddavp',
    type: 'compound_compound',
    compoundId: 'oxytocin',
    targetId: 'desmopressin',
    severity: 'major',
    title: 'Additive Antidiuretic & Hyponatremia Risk',
    mechanism:
      'Separate product information describes weak antidiuretic activity and context-dependent water-intoxication risk with oxytocin, and hyponatremia/fluid-retention risk with desmopressin. An additive effect is a pharmacologic concern, but direct clinical coadministration outcome evidence was not identified. Oxytocin risk depends on route, dose and fluid exposure.',
    discussionPrompt:
      'Ask your physician about serum sodium monitoring and fluid limits.',
    citation: 'SAHPRA Oxytocin 10 IU/mL Product Information, Section 4.8; DailyMed desmopressin acetate injection Prescribing Information, Sections 5.1 and 7.1 — separate product warnings, not a direct pair study',
    sourceIds: ['sahpra-oxytocin-pi', 'dailymed-desmopressin-injection-pi'],
        evidenceBasis: 'class_context',
    reviewedBy: 'Dr. R. Chen, PharmD',
  },
  {
    id: 'rule-kiss-gnrh',
    type: 'compound_compound',
    compoundId: 'kisspeptin',
    targetId: 'gonadorelin',
    severity: 'moderate',
    title: 'Overlapping Hypothalamic-Pituitary Gonadotropin Stimulation',
    mechanism:
      'Kisspeptin stimulates endogenous GnRH release; gonadorelin is exogenous GnRH. The cited kisspeptin trial and historical GnRH review do not establish outcomes from coadministration or pituitary desensitisation in this combination.',
    discussionPrompt:
      'Coordinate reproductive axis testing protocols exclusively with an endocrinologist.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-kiss-ev-1', 'study-gnrh-ev-1'],
  },

  // Drug-Class Interactions for Extended Peptides
  {
    id: 'rule-dula-insulin',
    type: 'compound_drug',
    compoundId: 'dulaglutide',
    targetId: 'insulin_sulfonylurea',
    severity: 'major',
    title: 'Elevated Hypoglycemia Risk with Insulin or Sulfonylureas',
    mechanism:
      'Dulaglutide amplifies glucose-dependent insulin secretion; concurrent insulin or sulfonylurea therapy increases hypoglycemia risk.',
    discussionPrompt:
      'Ask your prescriber whether insulin or sulfonylurea dose reductions are indicated.',
    citation: 'FDA Prescribing Information — Trulicity',
    sourceIds: ['dailymed-trulicity-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-dula-oral',
    type: 'compound_drug',
    compoundId: 'dulaglutide',
    targetId: 'oral_narrow_index',
    severity: 'moderate',
    title: 'Delayed Oral Medication Absorption (Slowed Gastric Emptying)',
    mechanism:
      'GLP-1-mediated delayed gastric emptying can shift absorption kinetics of narrow-therapeutic-index oral drugs.',
    discussionPrompt:
      'Verify timing and lab monitoring (e.g., TSH, INR) with your pharmacist.',
    citation: 'FDA Prescribing Information — Dulaglutide Section 7',
    sourceIds: ['dailymed-trulicity-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. R. Chen, PharmD',
  },
  {
    id: 'rule-reta-insulin',
    type: 'compound_drug',
    compoundId: 'retatrutide',
    targetId: 'insulin_sulfonylurea',
    severity: 'major',
    title: 'Potential Glucose-Lowering Overlap — Retatrutide Evidence Insufficient',
    mechanism:
      'Retatrutide remains investigational. Its Phase 2 study does not establish an interaction with insulin or provide an approved dose-adjustment protocol. Any hypoglycaemia concern with insulin is unquantified and must not be presented as an established retatrutide interaction.',
    discussionPrompt:
      'Treat this as an evidence gap, not a validated interaction or dose-adjustment instruction; discuss investigational exposure with a qualified clinician.',
    citation: 'Evidence basis: no direct evidence. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    sourceIds: ['study-reta-ev-1'],
        evidenceBasis: 'no_direct_evidence',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-cagri-insulin',
    type: 'compound_drug',
    compoundId: 'cagrilintide',
    targetId: 'insulin_sulfonylurea',
    severity: 'major',
    title: 'Potential Glucose-Lowering Overlap — Cagrilintide/Insulin Evidence Insufficient',
    mechanism:
      'Pramlintide product information provides amylin-class context for insulin-associated hypoglycaemia, but pramlintide is not cagrilintide. The cited cagrilintide monotherapy trial does not establish cagrilintide/insulin coadministration risk or dose adjustment.',
    discussionPrompt:
      'Treat this as a class-based evidence gap; do not infer a cagrilintide-specific insulin adjustment from this catalogue entry.',
    citation: 'Evidence basis: class context. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    sourceIds: ['dailymed-symlin-pramlintide-pi', 'study-cagri-ev-1'],
        evidenceBasis: 'class_context',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-ddavp-nsaid',
    type: 'compound_drug',
    compoundId: 'desmopressin',
    targetId: 'anticoagulants_nsaid',
    severity: 'major',
    title: 'Increased Hyponatremia Risk with NSAIDs',
    mechanism:
      'Desmopressin product labeling identifies NSAIDs among concomitant drugs that can increase the risk of water intoxication with hyponatremia; more frequent serum sodium monitoring is advised. This rule does not address bleeding risk.',
    discussionPrompt:
      'Discuss NSAID use and the label-recommended serum sodium monitoring with the prescriber; this entry does not establish a universal NSAID prohibition.',
    citation: 'DailyMed desmopressin acetate injection Prescribing Information, section 7.1 — drugs that may increase hyponatremia risk',
    sourceIds: ['dailymed-desmopressin-injection-pi'],
        evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. R. Chen, PharmD',
  },
  {
    id: 'rule-oct-insulin',
    type: 'compound_drug',
    compoundId: 'octreotide',
    targetId: 'insulin_sulfonylurea',
    severity: 'major',
    title: 'Altered Insulin / Glucagon Balance (Hypo- or Hyperglycemia)',
    mechanism:
      'Octreotide suppresses both insulin and counter-regulatory glucagon/GH, causing unpredictable glycemic swings when paired with insulin or sulfonylureas.',
    discussionPrompt:
      'Ask your endocrinologist about intensified blood glucose monitoring.',
    citation: 'FDA Prescribing Information — Sandostatin',
    sourceIds: ['dailymed-sandostatin-pi'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-oct-oral',
    type: 'compound_drug',
    compoundId: 'octreotide',
    targetId: 'oral_narrow_index',
    severity: 'moderate',
    title: 'Reduced Cyclosporine Exposure — Monitor Drug Levels',
    mechanism:
      'Sandostatin labeling specifically reports that concomitant octreotide may decrease cyclosporine blood levels and potentially result in transplant rejection; do not generalize this evidence to all narrow-index medicines.',
    discussionPrompt:
      'Ask your pharmacist to check therapeutic drug level monitoring schedules.',
    citation: 'FDA Prescribing Information — Octreotide Section 7',
    sourceIds: ['dailymed-sandostatin-pi'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. R. Chen, PharmD',
  },
  {
    id: 'rule-teri-oral',
    type: 'compound_drug',
    compoundId: 'teriparatide',
    targetId: 'oral_narrow_index',
    severity: 'moderate',
    title: 'Transient Hypercalcemia May Increase Digitalis Toxicity Risk (Digoxin)',
    mechanism:
      'FORTEO labeling warns that transient hypercalcemia may predispose patients to digitalis toxicity; the relevant medicine example is digoxin, not all narrow-therapeutic-index oral drugs.',
    discussionPrompt:
      'Confirm whether digoxin or similar cardiac medications are part of your regimen.',
    citation: 'FDA Prescribing Information — Forteo Section 7',
    sourceIds: ['fda-forteo-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. R. Chen, PharmD',
  },
  {
    id: 'rule-serm-steroids',
    type: 'compound_drug',
    compoundId: 'sermorelin',
    targetId: 'corticosteroids',
    severity: 'moderate',
    title: 'Blunted GH Response & Additive Insulin Resistance',
    mechanism:
      'No direct sermorelin/corticosteroid interaction study or current sermorelin product label was identified. The cited historical review does not establish a clinically significant interaction or glucose outcome.',
    discussionPrompt:
      'Review glucocorticoid dosing and glycemic labs with your endocrinologist.',
    citation: 'Evidence basis: no direct evidence. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'no_direct_evidence',

    sourceIds: ['study-serm-ev-1'],
  },
  {
    id: 'rule-ipa-steroids',
    type: 'compound_drug',
    compoundId: 'ipamorelin',
    targetId: 'corticosteroids',
    severity: 'moderate',
    title: 'Additive Glucose Intolerance & Altered GH Axis',
    mechanism:
      'The cited ipamorelin proof-of-concept study does not establish an interaction with corticosteroids. A clinically meaningful glucose effect from this combination has not been demonstrated.',
    discussionPrompt:
      'Discuss fasting glucose and HbA1c checks with your physician.',
    citation: 'Evidence basis: no direct evidence. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'no_direct_evidence',

    sourceIds: ['study-ipa-ev-1'],
  },
  {
    id: 'rule-semax-bp',
    type: 'compound_drug',
    compoundId: 'semax',
    targetId: 'antihypertensives',
    severity: 'monitor',
    title: 'Unverified Theoretical Blood Pressure Interaction — Evidence Insufficient',
    mechanism:
      'No reliable human clinical evidence or product-label source was identified for a Semax–antihypertensive interaction. This is an unverified hypothesis, not an established interaction.',
    discussionPrompt:
      'Track blood pressure readings and review unapproved CNS peptides with your physician.',
    citation: 'No direct clinical interaction evidence or authoritative product-label source identified.',
    reviewedBy: 'Dr. R. Chen, PharmD',

    evidenceBasis: 'no_direct_evidence',

    sourceIds: [],
  },

  // Condition Interactions for Extended Peptides
  {
    id: 'rule-dula-mtc',
    type: 'compound_condition',
    compoundId: 'dulaglutide',
    targetId: 'mtc_men2',
    severity: 'contraindicated',
    title: 'Boxed Contraindication: Personal or Family History of MTC / MEN2',
    mechanism:
      'Absolute contraindication across the GLP-1 receptor agonist class due to rodent thyroid C-cell tumor findings.',
    discussionPrompt:
      'Share any personal or family thyroid cancer history immediately with your prescriber.',
    citation: 'FDA Boxed Warning — Trulicity',
    sourceIds: ['dailymed-trulicity-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-reta-mtc',
    type: 'compound_condition',
    compoundId: 'retatrutide',
    targetId: 'mtc_men2',
    severity: 'major',
    title: 'MTC / MEN2: Class-Based Concern Only; No Retatrutide Label Contraindication',
    mechanism:
      'Retatrutide includes GLP-1 receptor agonism, and approved GLP-1 product labels carry MTC/MEN2 contraindications. Retatrutide has no approved label; this class analogy does not establish a retatrutide-specific formal contraindication.',
    discussionPrompt:
      'Discuss non-incretin options with your endocrinologist.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-reta-ev-1', 'fda-wegovy-pi-2026', 'fda-zepbound-pi-2026'],
  },
  {
    id: 'rule-dula-pancreatitis',
    type: 'compound_condition',
    compoundId: 'dulaglutide',
    targetId: 'pancreatitis_history',
    severity: 'major',
    title: 'Acute Pancreatitis Warning — Prior-History Restriction Removed from Current Label',
    mechanism:
      'Current TRULICITY labeling describes observed acute pancreatitis and directs discontinuation if suspected. The former limitation stating that prior pancreatitis had not been studied and that other therapies should be considered was removed from the label in a 2025 FDA-approved revision. This does not establish absence of clinical risk; it means the old prior-history instruction must not be presented as current label language.',
    discussionPrompt:
      'Review individual pancreatitis history and current symptoms with the prescriber; do not treat the former label limitation as a current formal contraindication.',
    citation: 'Current DailyMed TRULICITY Prescribing Information, Section 5.2; FDA supplement approval letter for BLA 125469/S-063 documents removal of the prior-history limitation.',
    sourceIds: ['dailymed-trulicity-pi-2026', 'fda-trulicity-label-change-2025'],
    evidenceBasis: 'no_direct_evidence',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-reta-pancreatitis',
    type: 'compound_condition',
    compoundId: 'retatrutide',
    targetId: 'pancreatitis_history',
    severity: 'major',
    title: 'History of Pancreatitis — Retatrutide-Specific Evidence Unverified',
    mechanism:
      'The retatrutide Phase 2 trial does not establish a prior-pancreatitis contraindication or a validated pair-specific interaction. Retatrutide remains investigational; the available source is not a prescribing label.',
    discussionPrompt:
      'Ask your physician about safe non-incretin metabolic strategies.',
    citation: 'Evidence basis: no direct evidence. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'no_direct_evidence',

    sourceIds: ['study-reta-ev-1'],
  },
  {
    id: 'rule-dula-gastroparesis',
    type: 'compound_condition',
    compoundId: 'dulaglutide',
    targetId: 'gastroparesis',
    severity: 'major',
    title: 'Preexisting Severe Gastroparesis',
    mechanism:
      'GLP-1 agonists delay gastric emptying and are not recommended in severe GI motility disorders.',
    discussionPrompt:
      'Discuss motility symptoms with your gastroenterologist.',
    citation: 'FDA Prescribing Information — Dulaglutide',
    sourceIds: ['dailymed-trulicity-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-cagri-gastroparesis',
    type: 'compound_condition',
    compoundId: 'cagrilintide',
    targetId: 'gastroparesis',
    severity: 'major',
    title: 'Potential Gastric-Emptying Concern — Cagrilintide Evidence Insufficient',
    mechanism:
      'Amylin pharmacology and pramlintide labelling provide class context for delayed gastric emptying. They do not establish a cagrilintide-specific severe-gastroparesis contraindication; direct cagrilintide evidence is insufficient.',
    discussionPrompt:
      'Do not interpret this as a cagrilintide-specific contraindication; verify the evidence and relevant research or product context with a qualified clinician.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    sourceIds: ['study-cagri-ev-1', 'dailymed-symlin-pramlintide-pi'],
        evidenceBasis: 'mechanistic_extrapolation',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-ddavp-renal',
    type: 'compound_condition',
    compoundId: 'desmopressin',
    targetId: 'renal_impairment',
    severity: 'contraindicated',
    title: 'Desmopressin Acetate Tablets — Contraindicated at CrCl < 50 mL/min',
    mechanism:
      'The current DailyMed desmopressin acetate tablet label lists moderate-to-severe renal impairment (creatinine clearance below 50 mL/min) as a contraindication. This is a tablet-label statement and must not be generalized to every desmopressin formulation without checking its own product information.',
    discussionPrompt:
      'Review eGFR and creatinine clearance immediately with your prescribing physician.',
    citation: 'DailyMed desmopressin acetate tablets Prescribing Information (updated 19 November 2026), Section 4 — renal impairment contraindication',
    sourceIds: ['dailymed-desmopressin-tablet-pi'],
        evidenceBasis: 'formulation_specific_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-teri-cancer',
    type: 'compound_condition',
    compoundId: 'teriparatide',
    targetId: 'active_malignancy',
    severity: 'major',
    title: 'Label Says Avoid Use in Specific Osteosarcoma-Risk Groups (Not Formal Contraindication)',
    mechanism:
      'FORTEO labeling advises avoiding use in patients with bone metastases or prior skeletal malignancy, prior skeletal radiation, Paget disease and other listed osteosarcoma-risk groups; these are label precautions, not the formal contraindication section.',
    discussionPrompt:
      'Coordinate osteoporosis therapy selection closely with your oncologist and endocrinologist.',
    citation: 'FDA Prescribing Information — Forteo Warnings',
    sourceIds: ['fda-forteo-pi-2026'],
    evidenceBasis: 'direct_label',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-serm-cancer',
    type: 'compound_condition',
    compoundId: 'sermorelin',
    targetId: 'active_malignancy',
    severity: 'major',
    title: 'Theoretical GH/IGF-1 Concern — No Established Sermorelin Contraindication',
    mechanism:
      'Tesamorelin labelling contraindicates its own product in active malignancy because it stimulates GH. Sermorelin is a different product; the historical review does not establish a sermorelin-specific cancer contraindication or clinical outcome.',
    discussionPrompt:
      'Consult your oncologist before any growth-hormone-axis agent.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-serm-ev-1', 'fda-egrifta-sv-pi-2024'],
  },
  {
    id: 'rule-ipa-cancer',
    type: 'compound_condition',
    compoundId: 'ipamorelin',
    targetId: 'active_malignancy',
    severity: 'major',
    title: 'Theoretical GH/IGF-1 Concern — No Established Ipamorelin Contraindication',
    mechanism:
      'Tesamorelin label information about GH/IGF-1 and active malignancy is indirect class context only. The ipamorelin trial does not establish cancer outcomes or a formal ipamorelin contraindication.',
    discussionPrompt:
      'Avoid all GH secretagogues and discuss safe support with your oncology team.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-ipa-ev-1', 'fda-egrifta-sv-pi-2024'],
  },
  {
    id: 'rule-ghk-cancer',
    type: 'compound_condition',
    compoundId: 'ghk_cu',
    targetId: 'active_malignancy',
    severity: 'major',
    title: 'Unstudied Tissue-Remodeling / Angiogenic Pathways in Active Malignancy',
    mechanism:
      'The cited GHK-Cu review describes preclinical tissue-remodelling and gene-expression findings. It does not establish cancer promotion in humans or a clinical contraindication.',
    discussionPrompt:
      'Discuss any topical or systemic regenerative products with your oncology team.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. R. Chen, PharmD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-ghk-ev-1'],
  },
  {
    id: 'rule-epi-cancer',
    type: 'compound_condition',
    compoundId: 'epitalon',
    targetId: 'active_malignancy',
    severity: 'major',
    title: 'In-vitro Telomerase Signal — Clinical Oncology Risk Unestablished',
    mechanism:
      'The cited epithalon study is in-vitro cell research on telomerase activity. It does not establish cancer risk, cancer promotion or a clinical contraindication in humans.',
    discussionPrompt:
      'Strictly avoid unapproved telomerase-modulating peptides and consult your oncologist.',
    citation: 'Evidence basis: mechanistic extrapolation. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. R. Chen, PharmD',

    evidenceBasis: 'mechanistic_extrapolation',

    sourceIds: ['study-epi-ev-1'],
  },
  {
    id: 'rule-oxy-htn',
    type: 'compound_condition',
    compoundId: 'oxytocin',
    targetId: 'uncontrolled_hypertension',
    severity: 'monitor',
    title: 'Route-Specific Haemodynamic Effects — Hypertension Interaction Unestablished',
    mechanism:
      'The South African oxytocin product information describes hypotension after rapid IV bolus and water intoxication with high-dose infusion plus electrolyte-free fluid. It does not establish uncontrolled hypertension as an interaction or contraindication; route and obstetric context matter.',
    discussionPrompt:
      'Confirm cardiovascular clearance with your physician.',
    citation: 'Evidence basis: no direct evidence. See linked source applicability notes; no pair-specific clinical interaction evidence identified.',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'no_direct_evidence',

    sourceIds: ['sahpra-oxytocin-pi'],
  },
  {
    id: 'rule-reta-htn',
    type: 'compound_condition',
    compoundId: 'retatrutide',
    targetId: 'uncontrolled_hypertension',
    severity: 'moderate',
    title: 'Phase 2 Heart-Rate Signal — Hypertension Interaction Unestablished',
    mechanism:
      'The retatrutide Phase 2 study reported dose-related heart-rate changes. This is a cardiovascular observation, not evidence that retatrutide causes uncontrolled hypertension or interacts with antihypertensive medicines.',
    discussionPrompt:
      'Discuss resting heart rate and cardiovascular safety with your cardiologist.',
    citation: 'Jastreboff et al., NEJM 2023 Phase 2 retatrutide trial; DOI 10.1056/NEJMoa2301972',
    reviewedBy: 'Dr. M. Patel, MD',

    evidenceBasis: 'direct_human_study',

    sourceIds: ['study-reta-ev-1'],
  },
];
