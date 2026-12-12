import type { InteractionRule } from '../types/peptide';

export const EXTENDED_INTERACTION_RULES: InteractionRule[] = [
  // Duplicate GLP-1 / Incretin class combinations
  {
    id: 'rule-dula-sema',
    type: 'compound_compound',
    compoundId: 'dulaglutide',
    targetId: 'semaglutide',
    severity: 'contraindicated',
    title: 'Duplicate GLP-1 Receptor Agonist Exposure',
    mechanism:
      'Both dulaglutide and semaglutide activate GLP-1 receptors; overlapping therapy compounds GI stasis, severe nausea, and pancreatitis risk without additive efficacy.',
    discussionPrompt:
      'Confirm with your prescriber that only one GLP-1 receptor agonist is used at a time.',
    citation: 'ADA Standards of Care in Diabetes, 2026',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-dula-tirz',
    type: 'compound_compound',
    compoundId: 'dulaglutide',
    targetId: 'tirzepatide',
    severity: 'contraindicated',
    title: 'Redundant GLP-1 Receptor Agonism (Duplicate Incretin Class)',
    mechanism:
      'Combining dulaglutide with tirzepatide causes overlapping GLP-1 receptor saturation and elevated GI intolerance.',
    discussionPrompt:
      'Discuss transitioning between incretin therapies rather than combining them.',
    citation: 'FDA Prescribing Information — Trulicity / Mounjaro',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-dula-lira',
    type: 'compound_compound',
    compoundId: 'dulaglutide',
    targetId: 'liraglutide',
    severity: 'contraindicated',
    title: 'Duplicate GLP-1 Receptor Agonist Exposure',
    mechanism:
      'Overlapping weekly dulaglutide and daily liraglutide increases nausea, vomiting, and dehydration risk.',
    discussionPrompt:
      'Ask your clinician to clarify a single GLP-1 therapy plan.',
    citation: 'FDA Prescribing Information — Dulaglutide',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-reta-sema',
    type: 'compound_compound',
    compoundId: 'retatrutide',
    targetId: 'semaglutide',
    severity: 'contraindicated',
    title: 'Duplicate GLP-1 Receptor Pathway (Investigational Triple Agonist + Approved GLP-1)',
    mechanism:
      'Retatrutide already contains potent GLP-1 receptor agonism alongside GIP and glucagon activity; overlapping with semaglutide risks severe GI stasis and autonomic stress.',
    discussionPrompt:
      'Do not combine investigational multi-agonists with prescribed incretin medications.',
    citation: 'Incretin Pharmacology & Phase 2 Trial Exclusions',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-reta-tirz',
    type: 'compound_compound',
    compoundId: 'retatrutide',
    targetId: 'tirzepatide',
    severity: 'contraindicated',
    title: 'Overlapping Dual/Triple GIPR + GLP-1R Agonism',
    mechanism:
      'Both agents share GIPR and GLP-1R activation; combining them creates severe overlapping receptor exposure and GI toxicity.',
    discussionPrompt:
      'Review approved single-agent metabolic options with your physician.',
    citation: 'Phase 2/3 Trial Protocol Exclusion Criteria',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-reta-lira',
    type: 'compound_compound',
    compoundId: 'retatrutide',
    targetId: 'liraglutide',
    severity: 'contraindicated',
    title: 'Overlapping GLP-1 Receptor Agonism',
    mechanism:
      'Concurrent exposure compounds delayed gastric emptying and nausea.',
    discussionPrompt:
      'Discuss evidence-based approved therapies with your clinician.',
    citation: 'Incretin Class Safety Principles',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-reta-dula',
    type: 'compound_compound',
    compoundId: 'retatrutide',
    targetId: 'dulaglutide',
    severity: 'contraindicated',
    title: 'Overlapping GLP-1 Receptor Agonism',
    mechanism:
      'Concurrent GLP-1 receptor stimulation increases severe GI motility inhibition risk.',
    discussionPrompt:
      'Avoid combining unapproved multi-agonists with prescription GLP-1 therapies.',
    citation: 'Incretin Class Safety Principles',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-cagri-sema',
    type: 'compound_compound',
    compoundId: 'cagrilintide',
    targetId: 'semaglutide',
    severity: 'moderate',
    title: 'Additive Gastric Slowing & Nausea (Investigational Co-Therapy)',
    mechanism:
      'Amylin and GLP-1 agonists both delay gastric emptying and reduce appetite; although co-formulated in Phase 3 trials (CagriSema), unmonitored overlap can cause marked nausea and dehydration.',
    discussionPrompt:
      'Ask your clinician about trial status and hydration planning rather than self-combining agents.',
    citation: 'Enebo LB et al., Lancet. 2021 (Cagrilintide + Semaglutide Phase 1b)',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-cagri-tirz',
    type: 'compound_compound',
    compoundId: 'cagrilintide',
    targetId: 'tirzepatide',
    severity: 'major',
    title: 'Unstudied Amylin + Dual GIP/GLP-1 Gastric Stasis Risk',
    mechanism:
      'Combining an investigational amylin analog with tirzepatide compounds delayed gastric emptying without established safety trials.',
    discussionPrompt:
      'Discuss GI motility safety with your endocrinologist before layering appetite-suppressing agents.',
    citation: 'Clinical Pharmacology Reference — Amylin & Incretin Motility',
    reviewedBy: 'Dr. R. Chen, PharmD',
  },

  // Overlapping Somatotropic / GH Axis combinations
  {
    id: 'rule-tesa-serm',
    type: 'compound_compound',
    compoundId: 'tesamorelin',
    targetId: 'sermorelin',
    severity: 'major',
    title: 'Duplicate Pituitary GHRH Receptor Stimulation',
    mechanism:
      'Both tesamorelin and sermorelin target pituitary GHRH receptors, creating redundant GH/IGF-1 elevation, fluid retention, and insulin resistance risk.',
    discussionPrompt:
      'Ask your endocrinologist to review IGF-1 lab targets and avoid duplicate GHRH analogs.',
    citation: 'Endocrine Society Clinical Practice Guidelines',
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
      'Both agents are GHRH(1-29) analogs acting on the identical pituitary receptor.',
    discussionPrompt:
      'Review evidence-based endocrine evaluation with your physician.',
    citation: 'Endocrine Pharmacology Reference',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-cjc-ipa',
    type: 'compound_compound',
    compoundId: 'cjc1295',
    targetId: 'ipamorelin',
    severity: 'major',
    title: 'Unapproved Dual GHRH + GHSR-1a Secretagogue Amplification',
    mechanism:
      'Synergistic pituitary GH release from combining GHRH and ghrelin-mimetic peptides lacks Phase III human safety trials and elevates risk of supra-physiological IGF-1, edema, and impaired glucose tolerance.',
    discussionPrompt:
      'Discuss potential IGF-1, glucose, and proliferative risks with an endocrinologist.',
    citation: 'FDA Compounding Safety Evaluation — GHRH/GHRP Combinations',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-tesa-ipa',
    type: 'compound_compound',
    compoundId: 'tesamorelin',
    targetId: 'ipamorelin',
    severity: 'major',
    title: 'Amplified GH/IGF-1 Exposure (Rx GHRH + Investigational Ghrelin Mimetic)',
    mechanism:
      'Combining prescribed tesamorelin with an unapproved ghrelin secretagogue can excessively raise IGF-1 and impair insulin sensitivity.',
    discussionPrompt:
      'Inform your prescriber about all secretagogues before IGF-1 and HbA1c labs.',
    citation: 'Endocrine Pharmacology Reference',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-oct-tesa',
    type: 'compound_compound',
    compoundId: 'octreotide',
    targetId: 'tesamorelin',
    severity: 'major',
    title: 'Direct Pharmacodynamic Antagonism (Somatostatin vs. GHRH)',
    mechanism:
      'Octreotide suppresses pituitary growth hormone secretion via SSTR2/5, directly opposing the mechanism of GHRH analogs like tesamorelin.',
    discussionPrompt:
      'Review all endocrine medications with your endocrinologist to avoid conflicting therapies.',
    citation: 'Endocrine Pharmacology — Somatostatin/GHRH Axis',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-oxy-ddavp',
    type: 'compound_compound',
    compoundId: 'oxytocin',
    targetId: 'desmopressin',
    severity: 'major',
    title: 'Additive Antidiuretic & Hyponatremia Risk',
    mechanism:
      'Oxytocin shares partial sequence homology with vasopressin and exhibits weak antidiuretic activity; combining with desmopressin compounds water retention and severe hyponatremia risk.',
    discussionPrompt:
      'Ask your physician about serum sodium monitoring and fluid limits.',
    citation: 'FDA Prescribing Information — Pitocin / DDAVP',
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
      'Kisspeptin stimulates endogenous GnRH release, overlapping directly with exogenous gonadorelin and risking pituitary GnRHR desensitization.',
    discussionPrompt:
      'Coordinate reproductive axis testing protocols exclusively with an endocrinologist.',
    citation: 'Reproductive Endocrinology Clinical Trials',
    reviewedBy: 'Dr. M. Patel, MD',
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
    reviewedBy: 'Dr. R. Chen, PharmD',
  },
  {
    id: 'rule-reta-insulin',
    type: 'compound_drug',
    compoundId: 'retatrutide',
    targetId: 'insulin_sulfonylurea',
    severity: 'major',
    title: 'Pronounced Hypoglycemia Risk with Insulin or Sulfonylureas',
    mechanism:
      'Potent GIP/GLP-1 insulinotropic signaling can precipitate hypoglycemia alongside exogenous insulin or secretagogues.',
    discussionPrompt:
      'Discuss glucose monitoring targets with your diabetes clinician.',
    citation: 'Incretin Safety Standards',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-cagri-insulin',
    type: 'compound_drug',
    compoundId: 'cagrilintide',
    targetId: 'insulin_sulfonylurea',
    severity: 'major',
    title: 'Severe Post-Prandial Hypoglycemia Risk (Amylin + Insulin Class Warning)',
    mechanism:
      'Amylin analogs slow gastric nutrient delivery and suppress glucagon; paired with mealtime insulin or sulfonylureas, severe hypoglycemia can occur.',
    discussionPrompt:
      'Review mealtime insulin adjustment protocols with your endocrinologist.',
    citation: 'FDA Amylin Analog Class Labeling Principles',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-ddavp-nsaid',
    type: 'compound_drug',
    compoundId: 'desmopressin',
    targetId: 'anticoagulants_nsaid',
    severity: 'major',
    title: 'Severe Hyponatremia Risk with NSAIDs (+ Bleeding Modulation Note)',
    mechanism:
      'NSAIDs inhibit renal prostaglandins and potentiate desmopressin-mediated water retention, markedly elevating risk of severe dilutional hyponatremia.',
    discussionPrompt:
      'Confirm safe pain-relief alternatives with your prescriber and avoid OTC NSAIDs while taking desmopressin.',
    citation: 'FDA Prescribing Information — Desmopressin Drug Interactions',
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
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-oct-oral',
    type: 'compound_drug',
    compoundId: 'octreotide',
    targetId: 'oral_narrow_index',
    severity: 'moderate',
    title: 'Reduced Absorption of Oral Narrow-Index Medications',
    mechanism:
      'Octreotide reduces splanchnic blood flow and GI absorption of oral medications such as cyclosporine and certain narrow-index agents.',
    discussionPrompt:
      'Ask your pharmacist to check therapeutic drug level monitoring schedules.',
    citation: 'FDA Prescribing Information — Octreotide Section 7',
    reviewedBy: 'Dr. R. Chen, PharmD',
  },
  {
    id: 'rule-teri-oral',
    type: 'compound_drug',
    compoundId: 'teriparatide',
    targetId: 'oral_narrow_index',
    severity: 'moderate',
    title: 'Transient Hypercalcemia May Predispose to Digoxin Toxicity',
    mechanism:
      'Teriparatide transiently elevates serum calcium 4–6 hours post-dose, which can precipitate arrhythmias in patients taking digitalis glycosides (digoxin).',
    discussionPrompt:
      'Confirm whether digoxin or similar cardiac medications are part of your regimen.',
    citation: 'FDA Prescribing Information — Forteo Section 7',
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
      'Systemic glucocorticoids suppress pituitary GH responsiveness while both pathways worsen insulin sensitivity.',
    discussionPrompt:
      'Review glucocorticoid dosing and glycemic labs with your endocrinologist.',
    citation: 'Endocrine Pharmacology Reference',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-ipa-steroids',
    type: 'compound_drug',
    compoundId: 'ipamorelin',
    targetId: 'corticosteroids',
    severity: 'moderate',
    title: 'Additive Glucose Intolerance & Altered GH Axis',
    mechanism:
      'Concurrent corticosteroid and GH secretagogue exposure increases risk of hyperglycemia.',
    discussionPrompt:
      'Discuss fasting glucose and HbA1c checks with your physician.',
    citation: 'Clinical Pharmacology Reference',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-semax-bp',
    type: 'compound_drug',
    compoundId: 'semax',
    targetId: 'antihypertensives',
    severity: 'monitor',
    title: 'Blood Pressure Monitoring Advisory',
    mechanism:
      'Central melanocortin-related peptides can subtly influence autonomic vascular tone alongside antihypertensive medications.',
    discussionPrompt:
      'Track blood pressure readings and review unapproved CNS peptides with your physician.',
    citation: 'Clinical Pharmacology Safety Advisory',
    reviewedBy: 'Dr. R. Chen, PharmD',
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
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-reta-mtc',
    type: 'compound_condition',
    compoundId: 'retatrutide',
    targetId: 'mtc_men2',
    severity: 'contraindicated',
    title: 'Incretin Class Contraindication: MTC / MEN2 History',
    mechanism:
      'Retatrutide activates GLP-1 receptors and is excluded in individuals with MTC or MEN2 history.',
    discussionPrompt:
      'Discuss non-incretin options with your endocrinologist.',
    citation: 'Incretin Clinical Trial Exclusion Standards',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-dula-pancreatitis',
    type: 'compound_condition',
    compoundId: 'dulaglutide',
    targetId: 'pancreatitis_history',
    severity: 'major',
    title: 'History of Pancreatitis Requires Specialist Evaluation',
    mechanism:
      'Acute pancreatitis has been reported with GLP-1 receptor agonists; alternative therapies are generally preferred.',
    discussionPrompt:
      'Review prior pancreatitis history with your gastroenterologist or endocrinologist.',
    citation: 'FDA Prescribing Information — Dulaglutide',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-reta-pancreatitis',
    type: 'compound_condition',
    compoundId: 'retatrutide',
    targetId: 'pancreatitis_history',
    severity: 'major',
    title: 'History of Pancreatitis Exclusion',
    mechanism:
      'Incretin multi-agonists carry class pancreatitis precautions and exclude prior pancreatitis in trials.',
    discussionPrompt:
      'Ask your physician about safe non-incretin metabolic strategies.',
    citation: 'Phase 2/3 Clinical Trial Protocols',
    reviewedBy: 'Dr. M. Patel, MD',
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
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-cagri-gastroparesis',
    type: 'compound_condition',
    compoundId: 'cagrilintide',
    targetId: 'gastroparesis',
    severity: 'major',
    title: 'Preexisting Severe Gastroparesis',
    mechanism:
      'Amylin receptor activation markedly slows gastric emptying, worsening gastroparesis.',
    discussionPrompt:
      'Avoid motility-slowing agents and consult your gastroenterologist.',
    citation: 'Amylin Pharmacology Class Reference',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-ddavp-renal',
    type: 'compound_condition',
    compoundId: 'desmopressin',
    targetId: 'renal_impairment',
    severity: 'contraindicated',
    title: 'Contraindicated in Moderate-to-Severe Renal Impairment (CrCl < 50 mL/min)',
    mechanism:
      'Desmopressin is primarily excreted unchanged by the kidneys; impaired clearance prolongs antidiuretic exposure and markedly increases fatal hyponatremia risk.',
    discussionPrompt:
      'Review eGFR and creatinine clearance immediately with your prescribing physician.',
    citation: 'FDA Prescribing Information — Desmopressin Contraindications',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-teri-cancer',
    type: 'compound_condition',
    compoundId: 'teriparatide',
    targetId: 'active_malignancy',
    severity: 'contraindicated',
    title: 'Contraindicated in Bone Malignancy, Skeletal Metastases, or Prior Bone Radiation',
    mechanism:
      'PTH1R anabolic signaling is contraindicated in patients with primary bone malignancies, bone metastases, Paget disease, or prior skeletal radiation.',
    discussionPrompt:
      'Coordinate osteoporosis therapy selection closely with your oncologist and endocrinologist.',
    citation: 'FDA Prescribing Information — Forteo Warnings',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-serm-cancer',
    type: 'compound_condition',
    compoundId: 'sermorelin',
    targetId: 'active_malignancy',
    severity: 'contraindicated',
    title: 'Contraindicated in Active Malignancy (GH/IGF-1 Axis)',
    mechanism:
      'Stimulating pituitary GH and downstream IGF-1 is contraindicated in active neoplasia.',
    discussionPrompt:
      'Consult your oncologist before any growth-hormone-axis agent.',
    citation: 'Endocrine & Oncology Consensus Principles',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-ipa-cancer',
    type: 'compound_condition',
    compoundId: 'ipamorelin',
    targetId: 'active_malignancy',
    severity: 'contraindicated',
    title: 'Contraindicated in Active Malignancy (GH/IGF-1 Secretagogue)',
    mechanism:
      'GHSR-1a stimulation increases GH/IGF-1 signaling, which is contraindicated in active malignancy.',
    discussionPrompt:
      'Avoid all GH secretagogues and discuss safe support with your oncology team.',
    citation: 'Endocrine & Oncology Consensus Principles',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-ghk-cancer',
    type: 'compound_condition',
    compoundId: 'ghk_cu',
    targetId: 'active_malignancy',
    severity: 'major',
    title: 'Unstudied Tissue-Remodeling / Angiogenic Pathways in Active Malignancy',
    mechanism:
      'GHK-Cu modulates TGF-beta, ECM remodeling, and angiogenesis in vitro without clinical oncology safety clearance.',
    discussionPrompt:
      'Discuss any topical or systemic regenerative products with your oncology team.',
    citation: 'Oncology Safety Review — Tissue Remodeling Peptides',
    reviewedBy: 'Dr. R. Chen, PharmD',
  },
  {
    id: 'rule-epi-cancer',
    type: 'compound_condition',
    compoundId: 'epitalon',
    targetId: 'active_malignancy',
    severity: 'contraindicated',
    title: 'Theoretical Telomerase Activation Risk in Active Malignancy',
    mechanism:
      'Epitalon is claimed in vitro to upregulate telomerase activity; telomerase reactivation is a hallmark of malignant cell immortality and lacks oncology safety clearance.',
    discussionPrompt:
      'Strictly avoid unapproved telomerase-modulating peptides and consult your oncologist.',
    citation: 'Oncology Safety Principles — Telomerase Pathways',
    reviewedBy: 'Dr. R. Chen, PharmD',
  },
  {
    id: 'rule-oxy-htn',
    type: 'compound_condition',
    compoundId: 'oxytocin',
    targetId: 'uncontrolled_hypertension',
    severity: 'moderate',
    title: 'Hemodynamic & Vascular Tone Monitoring Advisory',
    mechanism:
      'Oxytocin cross-reacts weakly at vascular AVPR1A receptors and causes transient blood pressure shifts depending on dose and route.',
    discussionPrompt:
      'Confirm cardiovascular clearance with your physician.',
    citation: 'FDA Prescribing Information — Oxytocin',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-reta-htn',
    type: 'compound_condition',
    compoundId: 'retatrutide',
    targetId: 'uncontrolled_hypertension',
    severity: 'moderate',
    title: 'Cardiovascular & Heart-Rate Monitoring Advisory',
    mechanism:
      'Glucagon receptor co-agonism caused dose-dependent resting heart rate increases in Phase 2 trials; uncontrolled cardiovascular disease requires Phase 3 outcome clearance.',
    discussionPrompt:
      'Discuss resting heart rate and cardiovascular safety with your cardiologist.',
    citation: 'Jastreboff AM et al., N Engl J Med. 2023',
    reviewedBy: 'Dr. M. Patel, MD',
  },
];
