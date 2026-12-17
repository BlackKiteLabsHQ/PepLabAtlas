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
      'Retatrutide already contains potent GLP-1 receptor agonism alongside GIP and glucagon activity; overlapping with semaglutide risks severe GI stasis and autonomic stress.',
    discussionPrompt:
      'Do not combine investigational multi-agonists with prescribed incretin medications.',
    citation: 'Mechanistic extrapolation only; no retatrutide coadministration label or clinical trial identified',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-reta-tirz',
    type: 'compound_compound',
    compoundId: 'retatrutide',
    targetId: 'tirzepatide',
    severity: 'major',
    title: 'Unstudied Retatrutide + Tirzepatide Combination — No Approved Contraindication',
    mechanism:
      'Both agents share GIPR and GLP-1R activation; combining them creates severe overlapping receptor exposure and GI toxicity.',
    discussionPrompt:
      'Review approved single-agent metabolic options with your physician.',
    citation: 'Mechanistic extrapolation only; no retatrutide/tirzepatide coadministration trial identified',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-reta-lira',
    type: 'compound_compound',
    compoundId: 'retatrutide',
    targetId: 'liraglutide',
    severity: 'major',
    title: 'Unstudied Retatrutide + Liraglutide Combination — No Approved Contraindication',
    mechanism:
      'Concurrent exposure compounds delayed gastric emptying and nausea.',
    discussionPrompt:
      'Discuss evidence-based approved therapies with your clinician.',
    citation: 'Mechanistic extrapolation only; no retatrutide/liraglutide coadministration trial identified',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-reta-dula',
    type: 'compound_compound',
    compoundId: 'retatrutide',
    targetId: 'dulaglutide',
    severity: 'major',
    title: 'Unstudied Retatrutide + Dulaglutide Combination — No Approved Contraindication',
    mechanism:
      'Concurrent GLP-1 receptor stimulation increases severe GI motility inhibition risk.',
    discussionPrompt:
      'Avoid combining unapproved multi-agonists with prescription GLP-1 therapies.',
    citation: 'Mechanistic extrapolation only; no retatrutide/dulaglutide coadministration trial identified',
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
    citation: 'Garvey et al., NEJM 2025 REDEFINE 1 (DOI 10.1056/NEJMoa2502081) and REDEFINE 2 (DOI 10.1056/NEJMoa2502082) — fixed cagrilintide/semaglutide combination trials',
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
    citation: 'Mechanistic amylin/incretin extrapolation; no cagrilintide/tirzepatide combination trial identified',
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
    citation: 'Mechanistic GHRH-axis overlap only; no direct CJC-1295/sermorelin combination study identified',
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
    citation: 'Mechanistic secretagogue extrapolation; no direct CJC-1295/ipamorelin combination outcome study identified',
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
    citation: 'Mechanistic GH/IGF-1 extrapolation; no direct tesamorelin/ipamorelin combination study identified',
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
    citation: 'Pharmacodynamic mechanism only; direct octreotide/tesamorelin clinical interaction evidence not identified',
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
    citation: 'Physiologic mechanism only; no direct kisspeptin/gonadorelin coadministration outcome trial identified',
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
    citation: 'No approved retatrutide label or direct retatrutide/insulin interaction study identified',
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
    citation: 'Pramlintide label is class context only; no cagrilintide/insulin product label or direct interaction study identified',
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
      'Confirm safe pain-relief alternatives with your prescriber and avoid OTC NSAIDs while taking desmopressin.',
    citation: 'DailyMed desmopressin acetate injection Prescribing Information, section 7.1 — drugs that may increase hyponatremia risk',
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
    title: 'Reduced Cyclosporine Exposure — Monitor Drug Levels',
    mechanism:
      'Sandostatin labeling specifically reports that concomitant octreotide may decrease cyclosporine blood levels and potentially result in transplant rejection; do not generalize this evidence to all narrow-index medicines.',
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
    title: 'Transient Hypercalcemia May Increase Digitalis Toxicity Risk (Digoxin)',
    mechanism:
      'FORTEO labeling warns that transient hypercalcemia may predispose patients to digitalis toxicity; the relevant medicine example is digoxin, not all narrow-therapeutic-index oral drugs.',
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
    citation: 'Mechanistic GH-axis extrapolation; no direct sermorelin/glucocorticoid interaction study identified',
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
    citation: 'Mechanistic glycaemic extrapolation; no direct ipamorelin/glucocorticoid interaction study identified',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-semax-bp',
    type: 'compound_drug',
    compoundId: 'semax',
    targetId: 'antihypertensives',
    severity: 'monitor',
    title: 'Unverified Theoretical Blood Pressure Interaction — Evidence Insufficient',
    mechanism:
      'No reliable clinical evidence was identified for a Semax-antihypertensive interaction. This is an unverified theoretical hypothesis, not an established interaction.',
    discussionPrompt:
      'Track blood pressure readings and review unapproved CNS peptides with your physician.',
    citation: 'No direct clinical interaction source identified — evidence insufficient',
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
    severity: 'major',
    title: 'MTC / MEN2: Class-Based Concern Only; No Retatrutide Label Contraindication',
    mechanism:
      'Retatrutide activates GLP-1 receptors and is excluded in individuals with MTC or MEN2 history.',
    discussionPrompt:
      'Discuss non-incretin options with your endocrinologist.',
    citation: 'Retatrutide is investigational; no approved product label or established MTC/MEN2 contraindication identified',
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
    title: 'History of Pancreatitis — Retatrutide-Specific Evidence Unverified',
    mechanism:
      'Retatrutide is investigational. A retatrutide-specific trial protocol exclusion has not been identified in the cited record; do not infer a formal contraindication from class warnings.',
    discussionPrompt:
      'Ask your physician about safe non-incretin metabolic strategies.',
    citation: 'No retatrutide-specific source identified; trial-exclusion claim remains unverified',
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
    citation: 'Amylin-class mechanism extrapolation; no cagrilintide product label or direct severe-gastroparesis study identified',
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
    severity: 'major',
    title: 'Label Says Avoid Use in Specific Osteosarcoma-Risk Groups (Not Formal Contraindication)',
    mechanism:
      'FORTEO labeling advises avoiding use in patients with bone metastases or prior skeletal malignancy, prior skeletal radiation, Paget disease and other listed osteosarcoma-risk groups; these are label precautions, not the formal contraindication section.',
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
    severity: 'major',
    title: 'Theoretical GH/IGF-1 Concern — No Established Sermorelin Contraindication',
    mechanism:
      'Stimulating pituitary GH and downstream IGF-1 is contraindicated in active neoplasia.',
    discussionPrompt:
      'Consult your oncologist before any growth-hormone-axis agent.',
    citation: 'Mechanistic extrapolation only; no current sermorelin label contraindication identified',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-ipa-cancer',
    type: 'compound_condition',
    compoundId: 'ipamorelin',
    targetId: 'active_malignancy',
    severity: 'major',
    title: 'Theoretical GH/IGF-1 Concern — No Established Ipamorelin Contraindication',
    mechanism:
      'GHSR-1a stimulation increases GH/IGF-1 signaling, which is contraindicated in active malignancy.',
    discussionPrompt:
      'Avoid all GH secretagogues and discuss safe support with your oncology team.',
    citation: 'Mechanistic extrapolation only; no approved ipamorelin product label identified',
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
    citation: 'In-vitro GHK-Cu tissue-remodelling literature only; no human oncology outcome evidence identified',
    reviewedBy: 'Dr. R. Chen, PharmD',
  },
  {
    id: 'rule-epi-cancer',
    type: 'compound_condition',
    compoundId: 'epitalon',
    targetId: 'active_malignancy',
    severity: 'major',
    title: 'In-vitro Telomerase Signal — Clinical Oncology Risk Unestablished',
    mechanism:
      'Epitalon is claimed in vitro to upregulate telomerase activity; telomerase reactivation is a hallmark of malignant cell immortality and lacks oncology safety clearance.',
    discussionPrompt:
      'Strictly avoid unapproved telomerase-modulating peptides and consult your oncologist.',
    citation: 'Khavinson et al. 2003 in-vitro fibroblast study; no clinical oncology outcome evidence',
    reviewedBy: 'Dr. R. Chen, PharmD',
  },
  {
    id: 'rule-oxy-htn',
    type: 'compound_condition',
    compoundId: 'oxytocin',
    targetId: 'uncontrolled_hypertension',
    severity: 'monitor',
    title: 'Route-Specific Haemodynamic Effects — Hypertension Interaction Unestablished',
    mechanism:
      'Oxytocin product information describes route- and context-dependent haemodynamic effects, including hypotension with rapid IV bolus and water intoxication with high-dose infusion plus electrolyte-free fluids; evidence does not establish an uncontrolled-hypertension interaction.',
    discussionPrompt:
      'Confirm cardiovascular clearance with your physician.',
    citation: 'SAHPRA Oxytocin 10 IU/mL Product Information, section 4.8 — route-specific haemodynamic effects and water intoxication',
    reviewedBy: 'Dr. M. Patel, MD',
  },
  {
    id: 'rule-reta-htn',
    type: 'compound_condition',
    compoundId: 'retatrutide',
    targetId: 'uncontrolled_hypertension',
    severity: 'moderate',
    title: 'Phase 2 Heart-Rate Signal — Hypertension Interaction Unestablished',
    mechanism:
      'Retatrutide Phase 2 reported dose-dependent heart-rate increases that peaked at week 24 and declined thereafter; this does not establish uncontrolled hypertension as a contraindication or direct interaction.',
    discussionPrompt:
      'Discuss resting heart rate and cardiovascular safety with your cardiologist.',
    citation: 'Jastreboff et al., NEJM 2023 Phase 2 retatrutide trial; DOI 10.1056/NEJMoa2301972',
    reviewedBy: 'Dr. M. Patel, MD',
  },
];
