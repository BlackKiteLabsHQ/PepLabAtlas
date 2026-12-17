import type { EvidenceSource } from '../types/peptide';
import { INTERACTION_RULES, PEPTIDE_COMPOUNDS } from './peptides';

/** Stable source records for audited, high-impact interaction claims. */
export const EVIDENCE_SOURCES: EvidenceSource[] = [
  {
    id: 'fda-zepbound-pi-2026',
    title: 'ZEPBOUND (tirzepatide) Prescribing Information',
    publisher: 'U.S. Food and Drug Administration',
    sourceType: 'regulatory_label',
    jurisdiction: 'US',
    publicationYear: 2026,
    url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/217806s041lbl.pdf',
    sections: ['4', '5.2', '5.9', '7.1', '7.2'],
    applicabilityNote: 'Label evidence for tirzepatide and concomitant insulin or insulin secretagogues; not evidence for investigational retatrutide or cagrilintide.',
  },
  {
    id: 'fda-wegovy-pi-2026',
    title: 'WEGOVY (semaglutide) Prescribing Information',
    publisher: 'U.S. Food and Drug Administration',
    sourceType: 'regulatory_label',
    jurisdiction: 'US',
    publicationYear: 2026,
    url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215256s031%2C218316s00lbl.pdf',
    sections: ['1', '4', '5.2', '5.4', '5.6', '7.2'],
    applicabilityNote: 'Distinguish injectable semaglutide pharmacology data from oral semaglutide tablet data; oral levothyroxine exposure finding is formulation-specific.',
  },
  {
    id: 'fda-vyleesi-pi-2026',
    title: 'VYLEESI (bremelanotide) Prescribing Information',
    publisher: 'U.S. Food and Drug Administration',
    sourceType: 'regulatory_label',
    jurisdiction: 'US',
    publicationYear: 2026,
    url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/210557s005lbl.pdf',
    sections: ['4', '5.1'],
    applicabilityNote: 'Supports contraindication in uncontrolled hypertension or known cardiovascular disease and transient haemodynamic effects; does not establish a specific interaction with antihypertensive medicines.',
  },
  {
    id: 'dailymed-desmopressin-injection-pi',
    title: 'Desmopressin Acetate Injection Prescribing Information',
    publisher: 'U.S. National Library of Medicine, DailyMed',
    sourceType: 'regulatory_label',
    jurisdiction: 'US',
    publicationYear: 2026,
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1052a869-b64d-655d-e063-6294a90ad0e2',
    sections: ['5.1', '7.1'],
    applicabilityNote: 'Injection-specific label. NSAIDs may increase hyponatremia risk and prompt more frequent sodium monitoring; do not generalize formulation-specific statements without checking the relevant product label.',
  },
  {
    id: 'dailymed-desmopressin-tablet-pi',
    title: 'Desmopressin Acetate Tablets Prescribing Information',
    publisher: 'U.S. National Library of Medicine, DailyMed',
    sourceType: 'regulatory_label',
    jurisdiction: 'US',
    publicationYear: 2026,
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0cd550f1-d4a8-42e0-9328-84a462e6effe',
    sections: ['4'],
    applicabilityNote: 'Tablet label contraindicates moderate-to-severe renal impairment at creatinine clearance below 50 mL/min; not a class-wide statement for every desmopressin formulation.',
  },
  {
    id: 'sahpra-oxytocin-pi',
    title: 'Oxytocin 10 IU/mL Product Information',
    publisher: 'South African Health Products Regulatory Authority',
    sourceType: 'regulatory_label',
    jurisdiction: 'South Africa',
    publicationYear: 2026,
    url: 'https://medsinfoportal.sahpra.org.za/pi/c94e8afa173c313de416fb74a4a5afe3.pdf',
    sections: ['4.8'],
    applicabilityNote: 'Route- and context-dependent haemodynamic and water-intoxication warnings; not a direct oxytocin/desmopressin coadministration study.',
  },

  {
    id: 'dailymed-trulicity-pi-2026',
    title: 'TRULICITY (dulaglutide) Prescribing Information',
    publisher: 'U.S. National Library of Medicine, DailyMed',
    sourceType: 'regulatory_label',
    jurisdiction: 'US',
    publicationYear: 2026,
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=463050bd-2b1c-40f5-b3c3-0a04bb433309',
    sections: ['4', '5.2', '5.3', '5.6', '7.1', '7.2'],
    applicabilityNote: 'Current dulaglutide label supports MTC/MEN2 contraindication, acute pancreatitis warning, hypoglycemia with insulin/secretagogues, severe gastroparesis precaution and oral-drug absorption caution. It does not retain the former prior-pancreatitis limitation.',
  },
  {
    id: 'fda-saxenda-pi-2026',
    title: 'SAXENDA (liraglutide) Prescribing Information',
    publisher: 'U.S. Food and Drug Administration',
    sourceType: 'regulatory_label',
    jurisdiction: 'US',
    publicationYear: 2026,
    url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/206321s025lbl.pdf',
    sections: ['1', '4', '5.2', '5.4', '5.7'],
    applicabilityNote: 'Supports liraglutide-specific MTC/MEN2 contraindication, non-recommended concomitant GLP-1 receptor agonist use, hypoglycemia with insulin/secretagogues and severe-gastroparesis precaution; not evidence for unstudied pair-specific outcomes.',
  },
  {
    id: 'fda-egrifta-sv-pi-2024',
    title: 'EGRIFTA SV (tesamorelin) Prescribing Information',
    publisher: 'U.S. Food and Drug Administration',
    sourceType: 'regulatory_label',
    jurisdiction: 'US',
    publicationYear: 2024,
    url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/022505s018lbl.pdf',
    sections: ['4', '5.1', '5.2'],
    applicabilityNote: 'Product/formulation-specific EGRIFTA SV label. Active malignancy is a formal contraindication for this product; do not generalize to unapproved GHRH analogues.',
  },
  {
    id: 'fda-forteo-pi-2026',
    title: 'FORTEO (teriparatide) Prescribing Information',
    publisher: 'U.S. Food and Drug Administration',
    sourceType: 'regulatory_label',
    jurisdiction: 'US',
    publicationYear: 2026,
    url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021318s059lbl.pdf',
    sections: ['5.2', '7.1'],
    applicabilityNote: 'Supports listed osteosarcoma-risk precautions and the digoxin/digitalis toxicity warning; avoid broadening the specific interaction to all narrow-therapeutic-index oral medicines.',
  },
  {
    id: 'dailymed-sandostatin-pi',
    title: 'SANDOSTATIN (octreotide acetate) Injection Prescribing Information',
    publisher: 'U.S. National Library of Medicine, DailyMed',
    sourceType: 'regulatory_label',
    jurisdiction: 'US',
    publicationYear: 2023,
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4e2c9856-1836-49f0-9472-4dbeeb408f39',
    sections: ['7.1', '7.2'],
    applicabilityNote: 'Supports reduced cyclosporine blood levels and glucose monitoring with insulin/oral hypoglycaemics; the cyclosporine finding must not be generalized to every narrow-index medicine.',
  },
  {
    id: 'fda-trulicity-label-change-2025',
    title: 'FDA Supplement Approval Letter — TRULICITY Prescribing Information Changes',
    publisher: 'U.S. Food and Drug Administration',
    sourceType: 'regulatory_correspondence',
    jurisdiction: 'US',
    publicationYear: 2025,
    url: 'https://www.accessdata.fda.gov/drugsatfda_docs/appletter/2025/125469Orig1s063ltr.pdf',
    sections: ['Indications and Usage (1)', 'label revision history'],
    applicabilityNote: 'FDA approval letter documents removal of the prior-history-of-pancreatitis and severe-gastroparesis limitation wording from the TRULICITY label; it does not establish that prior pancreatitis carries no clinical risk.',
  },
  {
    id: 'study-sema-ev-1',
    title: 'STEP 1: Once-Weekly Semaglutide in Adults with Overweight or Obesity',
    publisher: 'New England Journal of Medicine',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2021,
    url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2032183',
    sections: ['Abstract'],
    applicabilityNote: 'STEP 1 enrolled adults with overweight/obesity without diabetes; 68-week trial. Not evidence for every semaglutide formulation or indication.',
  },
  {
    id: 'study-sema-ev-2',
    title: 'SELECT: Semaglutide and Cardiovascular Outcomes in Obesity without Diabetes',
    publisher: 'New England Journal of Medicine',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2023,
    url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2307563',
    sections: ['Abstract'],
    applicabilityNote: 'Secondary-prevention cardiovascular outcomes in adults with overweight/obesity and established cardiovascular disease without diabetes.',
  },
  {
    id: 'study-tirz-ev-1',
    title: 'Tirzepatide Once Weekly for the Treatment of Obesity',
    publisher: 'New England Journal of Medicine',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2022,
    url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2206038',
    sections: ['Abstract'],
    applicabilityNote: 'SURMOUNT-1 Phase 3 trial; adults with obesity/overweight and no diabetes. Trial outcomes are not interchangeable with every tirzepatide product indication.',
  },
  {
    id: 'study-lira-ev-1',
    title: 'Liraglutide and Cardiovascular Outcomes in Type 2 Diabetes',
    publisher: 'New England Journal of Medicine',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2016,
    url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa1603827',
    sections: ['Abstract'],
    applicabilityNote: 'LEADER cardiovascular-outcomes trial in adults with type 2 diabetes and high cardiovascular risk.',
  },
  {
    id: 'study-tesa-ev-1',
    title: 'Metabolic Effects of a Growth Hormone-Releasing Factor in Patients with HIV',
    publisher: 'New England Journal of Medicine',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2007,
    url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa072375',
    sections: ['Abstract'],
    applicabilityNote: 'Tesamorelin RCT in HIV-associated abdominal fat accumulation; do not generalize to anti-aging or general obesity.',
  },
  {
    id: 'study-pt141-ev-1',
    title: 'Bremelanotide for the Treatment of Hypoactive Sexual Desire Disorder: Two Randomized Phase 3 Trials',
    publisher: 'Obstetrics & Gynecology',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2019,
    url: 'https://pubmed.ncbi.nlm.nih.gov/31599840/',
    sections: ['Abstract'],
    applicabilityNote: 'RECONNECT Phase 3 trials in premenopausal women with acquired, generalized HSDD; population and indication-specific.',
  },
  {
    id: 'study-bpc-ev-1',
    title: 'BPC 157 and Standard Angiogenic Growth Factors. Gastrointestinal Tract Healing, Lessons from Tendon, Ligament, Muscle and Bone Healing',
    publisher: 'Current Pharmaceutical Design',
    sourceType: 'narrative_review',
    jurisdiction: 'International',
    publicationYear: 2018,
    url: 'https://pubmed.ncbi.nlm.nih.gov/29998800/',
    sections: ['Abstract'],
    applicabilityNote: 'Narrative/preclinical review; does not establish human clinical efficacy. The earlier unspecified 2025 J Orthop Surg Res citation was not independently identifiable and is not retained as a verified citation.',
  },
  {
    id: 'study-cjc-ev-1',
    title: 'Prolonged Stimulation of Growth Hormone and IGF-I Secretion by CJC-1295 in Healthy Adults',
    publisher: 'Journal of Clinical Endocrinology & Metabolism',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2006,
    url: 'https://pubmed.ncbi.nlm.nih.gov/16352683/',
    sections: ['Abstract'],
    applicabilityNote: 'Healthy-volunteer study of long-acting CJC-1295 DAC; findings must not be transferred to short-acting Mod GRF (1-29) without DAC.',
  },
  {
    id: 'study-dula-ev-1',
    title: 'Dulaglutide and Cardiovascular Outcomes in Type 2 Diabetes (REWIND)',
    publisher: 'The Lancet',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2019,
    url: 'https://pubmed.ncbi.nlm.nih.gov/31189511/',
    sections: ['Abstract'],
    applicabilityNote: 'REWIND enrolled adults aged 50 years or older with type 2 diabetes and cardiovascular risk factors or established disease.',
  },
  {
    id: 'study-reta-ev-1',
    title: 'Triple-Hormone-Receptor Agonist Retatrutide for Obesity — A Phase 2 Trial',
    publisher: 'New England Journal of Medicine',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2023,
    url: 'https://pubmed.ncbi.nlm.nih.gov/37366315/',
    sections: ['Abstract'],
    applicabilityNote: 'Phase 2 trial, 338 adults, 48 weeks; investigational retatrutide. Does not establish approved-label interactions or long-term outcomes.',
  },
  {
    id: 'study-cagri-ev-1',
    title: 'Once-Weekly Cagrilintide for Weight Management in People with Overweight and Obesity',
    publisher: 'The Lancet',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2021,
    url: 'https://pubmed.ncbi.nlm.nih.gov/34798060/',
    sections: ['Abstract'],
    applicabilityNote: 'Phase 2 cagrilintide monotherapy trial; must be kept separate from the fixed cagrilintide/semaglutide CagriSema trials.',
  },
  {
    id: 'study-serm-ev-1',
    title: 'Sermorelin: A Review of Its Use in the Diagnosis and Treatment of Children with Idiopathic Growth Hormone Deficiency',
    publisher: 'BioDrugs',
    sourceType: 'narrative_review',
    jurisdiction: 'International',
    publicationYear: 1999,
    url: 'https://pubmed.ncbi.nlm.nih.gov/18031173/',
    sections: ['Abstract'],
    applicabilityNote: 'Historical review focused on diagnostic testing and pediatric idiopathic GH deficiency; not evidence for adult anti-aging use.',
  },
  {
    id: 'study-ipa-ev-1',
    title: 'Prospective, Randomized, Controlled, Proof-of-Concept Study of the Ghrelin Mimetic Ipamorelin for Postoperative Ileus',
    publisher: 'International Journal of Colorectal Disease',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2014,
    url: 'https://pubmed.ncbi.nlm.nih.gov/25331030/',
    sections: ['Abstract'],
    applicabilityNote: 'Phase 2 proof-of-concept trial after bowel resection; primary efficacy endpoint was not significantly different from placebo.',
  },
  {
    id: 'study-aod-ev-1',
    title: 'Safety and Tolerability of the Hexadecapeptide AOD9604 in Humans',
    publisher: 'Journal of Endocrinology and Metabolism',
    sourceType: 'narrative_review',
    jurisdiction: 'International',
    publicationYear: 2013,
    url: 'https://www.jofem.org/index.php/jofem/article/view/157',
    sections: ['Abstract'],
    applicabilityNote: 'Industry-linked summary of six randomized trials; not an independent systematic review and not evidence for all routes or current compounded products.',
  },
  {
    id: 'study-ghk-ev-1',
    title: 'Regenerative and Protective Actions of the GHK-Cu Peptide in the Light of New Gene Data',
    publisher: 'International Journal of Molecular Sciences',
    sourceType: 'narrative_review',
    jurisdiction: 'International',
    publicationYear: 2018,
    url: 'https://www.mdpi.com/1422-0067/19/7/1987',
    sections: ['Abstract'],
    applicabilityNote: 'Narrative/preclinical review; topical/cellular findings do not establish systemic injectable safety or efficacy.',
  },
  {
    id: 'study-mots-ev-1',
    title: 'The Mitochondrial-Derived Peptide MOTS-c Promotes Metabolic Homeostasis and Reduces Obesity and Insulin Resistance',
    publisher: 'Cell Metabolism',
    sourceType: 'primary_research',
    jurisdiction: 'International',
    publicationYear: 2015,
    url: 'https://pubmed.ncbi.nlm.nih.gov/25738459/',
    sections: ['Abstract'],
    applicabilityNote: 'Preclinical mouse and cellular research; not an exogenous human therapeutic trial.',
  },
  {
    id: 'study-ta1-ev-1',
    title: 'Historical Review of Thymosin Alpha 1 in Infectious Diseases',
    publisher: 'Expert Opinion on Biological Therapy',
    sourceType: 'narrative_review',
    jurisdiction: 'International',
    publicationYear: 2015,
    url: 'https://pubmed.ncbi.nlm.nih.gov/26098768/',
    sections: ['Abstract'],
    applicabilityNote: 'Narrative/historical review of selected infectious-disease settings; not definitive indication-specific efficacy evidence.',
  },
  {
    id: 'study-ta1-ev-2',
    title: 'Thymosin-Alpha 1 for People with Chronic Hepatitis B',
    publisher: 'Cochrane Database of Systematic Reviews',
    sourceType: 'systematic_review',
    jurisdiction: 'International',
    publicationYear: 2026,
    url: 'https://pubmed.ncbi.nlm.nih.gov/42713852/',
    sections: ['Abstract'],
    applicabilityNote: '2026 Cochrane review; evidence certainty very low for most outcomes and low for serious adverse events; applies to chronic hepatitis B.',
  },
  {
    id: 'study-ll37-ev-1',
    title: 'Treatment with LL-37 Is Safe and Effective in Enhancing Healing of Hard-to-Heal Venous Leg Ulcers',
    publisher: 'Wound Repair and Regeneration',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2014,
    url: 'https://pubmed.ncbi.nlm.nih.gov/25041740/',
    sections: ['Abstract'],
    applicabilityNote: 'Small first-in-human topical venous-ulcer trial (34 participants); does not establish systemic injectable safety.',
  },
  {
    id: 'study-kpv-ev-1',
    title: 'PepT1-Mediated Tripeptide KPV Uptake Reduces Intestinal Inflammation',
    publisher: 'Gastroenterology',
    sourceType: 'primary_research',
    jurisdiction: 'International',
    publicationYear: 2008,
    url: 'https://pubmed.ncbi.nlm.nih.gov/18061177/',
    sections: ['Abstract'],
    applicabilityNote: 'Cell and mouse colitis research; not human clinical efficacy evidence.',
  },
  {
    id: 'study-selank-ev-1',
    title: 'Efficacy and Possible Mechanisms of Action of a New Peptide Anxiolytic Selank in Generalized Anxiety Disorders and Neurasthenia',
    publisher: 'Zhurnal Nevrologii i Psikhiatrii imeni S.S. Korsakova',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2008,
    url: 'https://pubmed.ncbi.nlm.nih.gov/18454096/',
    sections: ['Abstract'],
    applicabilityNote: 'Small regional comparative study; limited independent replication and generalisability.',
  },
  {
    id: 'study-semax-ev-1',
    title: 'The Peptide Semax Affects the Expression of Genes Related to the Immune and Vascular Systems in Rat Brain Focal Ischemia: Genome-Wide Transcriptional Analysis',
    publisher: 'BMC Genomics',
    sourceType: 'primary_research',
    jurisdiction: 'International',
    publicationYear: 2014,
    url: 'https://pubmed.ncbi.nlm.nih.gov/24661604/',
    sections: ['Abstract'],
    applicabilityNote: 'Rat focal-ischemia gene-expression study; not a human stroke or cognitive-outcome trial.',
  },
  {
    id: 'study-epi-ev-1',
    title: 'Epithalon Peptide Induces Telomerase Activity and Telomere Elongation in Human Somatic Cells',
    publisher: 'Bulletin of Experimental Biology and Medicine',
    sourceType: 'primary_research',
    jurisdiction: 'International',
    publicationYear: 2003,
    url: 'https://pubmed.ncbi.nlm.nih.gov/12937682/',
    sections: ['Abstract'],
    applicabilityNote: 'In-vitro human fetal fibroblast research; does not demonstrate whole-person rejuvenation, lifespan extension or cancer outcomes.',
  },
  {
    id: 'study-dsip-ev-1',
    title: 'Delta Sleep-Inducing Peptide',
    publisher: 'European Journal of Anaesthesiology',
    sourceType: 'narrative_review',
    jurisdiction: 'International',
    publicationYear: 2001,
    url: 'https://pubmed.ncbi.nlm.nih.gov/11437870/',
    sections: ['Abstract'],
    applicabilityNote: 'Editorial/review discussing limited and inconsistent early DSIP literature; not a modern efficacy guideline.',
  },
  {
    id: 'study-oxy-ev-1',
    title: 'Advances in the Field of Intranasal Oxytocin Research: Lessons Learned and Future Directions for Clinical Research',
    publisher: 'Molecular Psychiatry',
    sourceType: 'narrative_review',
    jurisdiction: 'International',
    publicationYear: 2021,
    url: 'https://pubmed.ncbi.nlm.nih.gov/32807845/',
    sections: ['Abstract'],
    applicabilityNote: 'Review of intranasal oxytocin research and translational limitations; does not establish psychiatric efficacy or apply to obstetric product use.',
  },
  {
    id: 'study-kiss-ev-1',
    title: 'Efficacy of Kisspeptin-54 to Trigger Oocyte Maturation in Women at High Risk of Ovarian Hyperstimulation Syndrome During IVF Therapy',
    publisher: 'Journal of Clinical Endocrinology & Metabolism',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2015,
    url: 'https://pubmed.ncbi.nlm.nih.gov/26192876/',
    sections: ['Abstract'],
    applicabilityNote: 'Phase 2 open-label randomized trial in 60 women at high risk of OHSS; specific IVF protocol, not general fertility use.',
  },
  {
    id: 'study-gnrh-ev-1',
    title: 'Gonadotropin-Releasing Hormone and Its Analogues',
    publisher: 'New England Journal of Medicine',
    sourceType: 'narrative_review',
    jurisdiction: 'International',
    publicationYear: 1991,
    url: 'https://pubmed.ncbi.nlm.nih.gov/1984190/',
    sections: ['Abstract'],
    applicabilityNote: 'Historical review of GnRH physiology and analogues; not a current product label or jurisdictional registration source.',
  },
  {
    id: 'study-ddavp-ev-1',
    title: 'Practical Consensus Guidelines for the Management of Enuresis',
    publisher: 'European Journal of Pediatrics',
    sourceType: 'clinical_guideline',
    jurisdiction: 'International',
    publicationYear: 2012,
    url: 'https://pubmed.ncbi.nlm.nih.gov/22362256/',
    sections: ['Abstract'],
    applicabilityNote: 'Consensus guideline is specifically about enuresis; it is not a central diabetes insipidus guideline and must not be cited as such.',
  },
  {
    id: 'study-oct-ev-1',
    title: 'Octreotide',
    publisher: 'New England Journal of Medicine',
    sourceType: 'narrative_review',
    jurisdiction: 'International',
    publicationYear: 1996,
    url: 'https://pubmed.ncbi.nlm.nih.gov/8532003/',
    sections: ['Abstract'],
    applicabilityNote: 'Historical drug-therapy review; current prescribing information should support present-day indications, dosing and interaction claims.',
  },
  {
    id: 'study-teri-ev-1',
    title: 'Effect of Parathyroid Hormone (1-34) on Fractures and Bone Mineral Density in Postmenopausal Women with Osteoporosis',
    publisher: 'New England Journal of Medicine',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2001,
    url: 'https://pubmed.ncbi.nlm.nih.gov/11346808/',
    sections: ['Abstract'],
    applicabilityNote: 'Pivotal randomized trial in postmenopausal women with osteoporosis and prior vertebral fractures.',
  },
  {
    id: 'fda-compounding-safety-review-2026',
    title: 'Certain Bulk Drug Substances for Use in Compounding That May Present Significant Safety Risks',
    publisher: 'U.S. Food and Drug Administration',
    sourceType: 'regulatory_safety_review',
    jurisdiction: 'US',
    publicationYear: 2026,
    url: 'https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks',
    sections: ['Bulk drug substances nominated but withdrawn', 'TB-500 fragment (LKKTETQ)', 'route-specific safety information'],
    applicabilityNote: 'FDA describes proposed-route safety information gaps, immunogenicity and peptide impurity concerns for nominated bulk substances; not a clinical efficacy assessment or a formal contraindication.',
  },
  {
    id: 'nejm-redefine1-cagrisema-2025',
    title: 'Coadministered Cagrilintide and Semaglutide in Adults with Overweight or Obesity (REDEFINE 1)',
    publisher: 'New England Journal of Medicine',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2025,
    url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2502081',
    sections: ['Abstract', 'Methods', 'Safety'],
    applicabilityNote: 'Phase 3a, 68-week fixed cagrilintide 2.4 mg plus semaglutide 2.4 mg trial in adults without diabetes. Supports evidence for this studied fixed combination and its reported GI adverse events; does not validate arbitrary dosing or combinations with other agents.',
  },
  {
    id: 'nejm-redefine2-cagrisema-2025',
    title: 'Cagrilintide–Semaglutide in Adults with Overweight or Obesity and Type 2 Diabetes (REDEFINE 2)',
    publisher: 'New England Journal of Medicine',
    sourceType: 'clinical_trial',
    jurisdiction: 'International',
    publicationYear: 2025,
    url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2502082',
    sections: ['Abstract', 'Methods', 'Safety'],
    applicabilityNote: 'Phase 3a, 68-week fixed cagrilintide 2.4 mg plus semaglutide 2.4 mg trial in adults with type 2 diabetes. Supports evidence for this studied fixed combination and its reported GI adverse events; does not validate combinations with tirzepatide or insulin outside the studied protocol.',
  },
  {
    id: 'dailymed-symlin-pramlintide-pi',
    title: 'SYMLIN (pramlintide acetate) Prescribing Information',
    publisher: 'U.S. National Library of Medicine, DailyMed',
    sourceType: 'regulatory_label',
    jurisdiction: 'US',
    publicationYear: 2025,
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4aea30ff-eb0d-45c1-b114-3127966328ff',
    sections: ['5.2', '5.4', '5.5', '5.6', '7.1', '7.2', '7.3'],
    applicabilityNote: 'Pramlintide is an approved amylin analogue. Its insulin-associated hypoglycaemia and gastric-emptying warnings provide amylin-class context only; these are not a cagrilintide label or direct cagrilintide/insulin interaction data.',
  },
  {
    id: 'dailymed-egrifta-wr-pi-2025',
    title: 'EGRIFTA WR (tesamorelin) Prescribing Information',
    publisher: 'U.S. National Library of Medicine, DailyMed',
    sourceType: 'regulatory_label',
    jurisdiction: 'US',
    publicationYear: 2025,
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=839334d3-8c1d-4c26-9036-2ab524a6ea75',
    sections: ['7.1', '7.2', '12.2'],
    applicabilityNote: 'EGRIFTA WR formulation-specific label. Section 7.2 states patients receiving glucocorticoid replacement for hypoadrenalism may require increased maintenance or stress doses; this must not be generalized to all corticosteroid use or to unapproved GHRH analogues.',
  },
  {
    id: 'fda-compounded-drugs-general-2026',
    title: 'Understanding the Risks of Compounded Drugs',
    publisher: 'U.S. Food and Drug Administration',
    sourceType: 'regulatory_guidance',
    jurisdiction: 'US',
    publicationYear: 2026,
    url: 'https://www.fda.gov/drugs/human-drug-compounding/understanding-risks-compounded-drugs',
    sections: ['Compounded drugs are not FDA-approved', 'Safety, effectiveness and quality review'],
    applicabilityNote: 'General U.S. FDA guidance: compounded drugs are not FDA-approved and are not reviewed by FDA for safety, effectiveness or quality before marketing. This source applies to compounded preparations in the U.S.; it does not determine product registration or legal status in South Africa, the EU, Russia or other jurisdictions.',
  },
  {
    id: 'fda-pcac-semax-review-2026',
    title: 'Pharmacy Compounding Advisory Committee Review — Semax Bulk Drug Substances',
    publisher: 'U.S. Food and Drug Administration',
    sourceType: 'regulatory_safety_review',
    jurisdiction: 'US',
    publicationYear: 2026,
    url: 'https://www.fda.gov/media/193774/download',
    sections: ['Semax clinical safety conclusions', 'Evaluation conclusion — 503A Bulks List'],
    applicabilityNote: 'FDA 2026 PCAC review of Semax free base and Semax acetate found insufficient characterization and safety/efficacy evidence to support placement on the U.S. 503A Bulks List. This is a U.S. compounding assessment, not a determination of marketing authorisation in Russia, the EU, South Africa or other jurisdictions.',
  },
];

/**
 * Complete provenance fields from information already present in the catalogue.
 * Missing author, access-date and verbatim-passage data remain absent rather than
 * being guessed. Claim links are generated from the canonical sourceIds fields.
 */
const claimIdsBySource = new Map<string, Set<string>>();
const citationTextBySource = new Map<string, string[]>();

function addSourceClaim(sourceId: string, claimId: string, citation?: string) {
  const claims = claimIdsBySource.get(sourceId) ?? new Set<string>();
  claims.add(claimId);
  claimIdsBySource.set(sourceId, claims);
  if (citation) {
    const citations = citationTextBySource.get(sourceId) ?? [];
    citations.push(citation);
    citationTextBySource.set(sourceId, citations);
  }
}

for (const rule of INTERACTION_RULES) {
  for (const sourceId of rule.sourceIds ?? []) {
    addSourceClaim(sourceId, rule.id, rule.citation);
  }
}

for (const compound of PEPTIDE_COMPOUNDS) {
  for (const item of compound.evidenceItems) {
    for (const sourceId of item.sourceIds ?? []) {
      addSourceClaim(sourceId, item.id, item.citation);
    }
  }
}

function extractIdentifier(pattern: RegExp, values: string[]): string | undefined {
  for (const value of values) {
    const match = value.match(pattern);
    if (match?.[1]) return match[1].replace(/[).,;]+$/, '');
  }
  return undefined;
}

function certaintyRationale(source: EvidenceSource): string {
  switch (source.sourceType) {
    case 'regulatory_label':
      return 'High authority for the named product, formulation, jurisdiction and labelled sections; it does not establish unlisted combinations or claims about other products.';
    case 'regulatory_correspondence':
      return 'Documents a regulator action or label change; it should not be interpreted as standalone clinical efficacy evidence.';
    case 'regulatory_safety_review':
      return 'Documents regulatory safety concerns or evidence gaps; it is not by itself proof of a clinical interaction or formal contraindication.';
    case 'regulatory_guidance':
      return 'Describes regulator policy or expectations; confirm the jurisdiction and scope before applying it to a product-specific claim.';
    case 'clinical_trial':
      return 'Human trial evidence is limited to its enrolled population, intervention, comparator, endpoints, route and follow-up; it does not establish unstudied combinations.';
    case 'systematic_review':
      return 'Certainty depends on the included studies, risk of bias, consistency, precision and outcome; consult the review findings and certainty ratings.';
    case 'clinical_guideline':
      return 'Recommendations are population- and context-specific; check the guideline methods, publication date and intended setting.';
    case 'narrative_review':
      return 'Narrative synthesis may be selective and is not equivalent to a systematic review or primary clinical study.';
    case 'primary_research':
      return 'Interpretation depends on the experimental model, population, route and endpoints; preclinical findings do not establish human therapeutic efficacy.';
  }
}

for (const source of EVIDENCE_SOURCES) {
  const linkedCitations = citationTextBySource.get(source.id) ?? [];
  const identifiers = [source.url, ...linkedCitations];
  source.doi ??= extractIdentifier(/(10\.\d{4,9}\/[^\s?#]+)/i, identifiers);
  source.pmid ??= extractIdentifier(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/i, [source.url])
    ?? extractIdentifier(/PMID:?\s*(\d+)/i, linkedCitations);
  source.clinicalTrialsId ??= extractIdentifier(/(NCT\d{8})/i, identifiers);
  if (source.sourceType.startsWith('regulatory_')) {
    source.issuingAgency ??= source.publisher;
  }
  source.sourceLocation ??= source.sections ?? [];
  source.supportsClaimIds = [...(claimIdsBySource.get(source.id) ?? [])].sort();
  source.certaintyRationale ??= certaintyRationale(source);
  source.verificationStatus ??= 'not_independently_verified';
  source.verificationNote ??= 'The repository does not retain an independent source-verification attestation for this record. The linked source and applicability note are retained; check the original document before relying on a claim.';
}

export const EVIDENCE_SOURCE_BY_ID = Object.fromEntries(
  EVIDENCE_SOURCES.map((source) => [source.id, source])
) as Record<string, EvidenceSource>;
