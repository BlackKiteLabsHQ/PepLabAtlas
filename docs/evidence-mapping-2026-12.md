# PepLab Atlas — Record-by-record evidence mapping

**Review date:** 17 December 2026
**Scope:** all 29 exported compound records (31 evidence items) and all 66 interaction rules.
**Purpose:** traceability and evidence classification; not clinical sign-off.
**Decision rule:** absence of evidence is not evidence of absence; mechanistic plausibility is not a demonstrated clinical interaction.

## Evidence categories

- **Label-supported contraindication:** the relevant current product label explicitly lists the condition as a contraindication.
- **Label-supported precaution/interaction:** the label warns, advises monitoring, or says a use is not recommended; this is not automatically a formal contraindication.
- **Human clinical evidence:** direct trial or systematic-review evidence in the stated population/route/formulation.
- **Preclinical/mechanistic:** animal, cell, receptor or pathway evidence only.
- **Unverified/insufficient:** source is incomplete, cannot be resolved, or does not support the claim as written.

## A. Compound-by-compound evidence mapping

| Compound | Current grade/status | Evidence record(s) and cited source | Mapping assessment | Primary/regulatory source(s) |
|---|---|---|---|---|
| Semaglutide (`semaglutide`) | A / `approved_rx` | `sema-ev-1` STEP 1: Once-Weekly Semaglutide in Adults with Overweight or Obesity [Randomized Controlled Trial] (2021; grade A) — Wilding JPH et al., N Engl J Med. 2021;384(11):989-1002; `sema-ev-2` SELECT: Semaglutide and Cardiovascular Outcomes in Obesity without Diabetes [Randomized Controlled Trial] (2023; grade A) — Lincoff AM et al., N Engl J Med. 2023;389(24):2221-2232 | Primary evidence matched: STEP 1 (2021) and SELECT (2023). Current WEGOVY label supports MTC/MEN2 contraindication, insulin/sulfonylurea hypoglycemia warning and formulation-specific oral-drug interaction statements. Keep obesity, diabetes and cardiovascular indications separate by product/label. | https://www.nejm.org/doi/10.1056/NEJMoa2032183 ; https://www.nejm.org/doi/10.1056/NEJMoa2307563 ; https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215256s029lbl.pdf |
| Tirzepatide (`tirzepatide`) | A / `approved_rx` | `tirz-ev-1` SURMOUNT-1: Tirzepatide Once Weekly for the Treatment of Obesity [Randomized Controlled Trial] (2022; grade A) — Jastreboff AM et al., N Engl J Med. 2022;387(3):205-216 | Primary SURMOUNT-1 RCT and current MOUNJARO/ZEPBOUND labels matched. Label directly supports insulin/sulfonylurea hypoglycemia, delayed gastric emptying, narrow-index oral-drug monitoring and oral hormonal contraceptive precautions. MTC/MEN2 is a labelled contraindication. | https://www.nejm.org/doi/10.1056/NEJMoa2206038 ; https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0818426a-53eb-4db7-9609-bbae1e7a3964 |
| Liraglutide (`liraglutide`) | A / `approved_rx` | `lira-ev-1` LEADER: Liraglutide and Cardiovascular Outcomes in Type 2 Diabetes [Randomized Controlled Trial] (2016; grade A) — Marso SP et al., N Engl J Med. 2016;375(4):311-322 | LEADER primary CV outcome trial and SAXENDA/VICTOZA labels are the correct evidence family. Distinguish dose/formulation/indication. Label says not recommended with other GLP-1 RAs; MTC/MEN2 is a labelled contraindication. | https://www.nejm.org/doi/10.1056/NEJMoa1603827 ; https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/206321s025lbl.pdf |
| Tesamorelin (`tesamorelin`) | A / `approved_rx` | `tesa-ev-1` Metabolic Effects of Tesamorelin in HIV-Infected Patients with Abdominal Fat Accumulation [Randomized Controlled Trial] (2007; grade A) — Falutz J et al., N Engl J Med. 2007;357(23):2359-2370 | Falutz et al. NEJM 2007 is a direct RCT in HIV-associated lipodystrophy, not general weight loss/anti-aging. EGRIFTA SV/WR labels restrict indication and contraindicate active malignancy; monitor IGF-1 and glucose. | https://www.nejm.org/doi/10.1056/NEJMoa072375 ; https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3d783378-b02d-4f19-99dd-0fc91a042224 |
| Bremelanotide (PT-141) (`bremelanotide`) | A / `approved_rx` | `pt141-ev-1` RECONNECT Phase 3 Trials of Bremelanotide in Premenopausal Women with HSDD [Randomized Controlled Trial] (2019; grade A) — Kingsberg SA et al., Obstet Gynecol. 2019;134(5):899-908 | RECONNECT Phase 3 and current VYLEESI label match. Approval is limited to premenopausal women with acquired, generalized HSDD; uncontrolled hypertension and known cardiovascular disease are labelled contraindications. Nausea and transient BP increase are label-supported. | https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/210557s005lbl.pdf |
| BPC-157 (`bpc157`) | C / `investigational` | `bpc-ev-1` Pentadecapeptide BPC 157 and Tendon / GI Healing Preclinical Reviews [Preclinical / Mechanistic] (2021; grade C) — Seiwerth S et al., Curr Pharm Des. 2018;24(18):1972-1989 & J Orthop Surg Res. 2025 | Evidence is predominantly preclinical. FDA states it has limited/no safety information for proposed compounded routes and flags immunogenicity/impurity/characterisation concerns. The evidence item citation combines a 2018 review with an unspecified 2025 paper; do not describe animal findings as demonstrated human efficacy. | https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks |
| TB-500 (Thymosin Beta-4 Fragment) (`tb500`) | C / `investigational` | `tb500-ev-1` Full-Length Thymosin Beta-4 Wound Healing Literature (Not TB-500 Fragment Evidence) [Preclinical / Mechanistic] (2020; grade C) — Full-length Tβ4 literature review; FDA bulk-substance review states no human exposure data for TB-500 fragment LKKTETQ | Critical entity mismatch: FDA describes TB-500 as the thymosin beta-4 fragment LKKTETQ and reports no human exposure data for drug products containing that fragment. Full-length thymosin beta-4 wound/corneal studies are not evidence for TB-500 fragment products. Keep the distinction explicit. | https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks |
| CJC-1295 (Mod GRF 1-29) (`cjc1295`) | C / `investigational` | `cjc-ev-1` Prolonged Stimulation of GH and IGF-1 by Long-Acting CJC-1295 DAC in Healthy Adults [Randomized Controlled Trial] (2006; grade C) — Teichman SL et al., JCEM. 2006;91(3):799-805. DOI: 10.1210/jc.2005-1536. PMID: 16352683. Study variant: long-acting DAC. | Critical formulation mismatch: Teichman et al. 2006 studied long-acting CJC-1295 DAC, with a reported 5.8–8.1 day half-life. The catalogue labels the entity Mod GRF 1-29 and gives a short half-life. Do not attach DAC PK/PD or dose findings to the short-acting Mod GRF variant. FDA identifies limited clinical data and serious adverse-event reports for CJC-1295 bulk substances. | https://pubmed.ncbi.nlm.nih.gov/16352683/ ; https://www.fda.gov/media/183819/download |
| Dulaglutide (`dulaglutide`) | A / `approved_rx` | `dula-ev-1` REWIND: Dulaglutide and Cardiovascular Outcomes in Type 2 Diabetes [Randomized Controlled Trial] (2019; grade A) — Gerstein HC et al., Lancet. 2019;394(10193):121-130 | REWIND primary RCT matched. Current TRULICITY label supports MTC/MEN2 contraindication, pancreatitis warning, hypoglycemia with insulin/secretagogues, severe gastroparesis non-recommendation, and delayed oral-drug absorption. Cardiovascular result applies to the REWIND Type 2 diabetes population. | https://pubmed.ncbi.nlm.nih.gov/31189511/ ; https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=463050bd-2b1c-40f5-b3c3-0a04bb433309 |
| Retatrutide (LY3437943) (`retatrutide`) | B / `investigational` | `reta-ev-1` Triple-Hormone-Receptor Agonist Retatrutide for Obesity — A Phase 2 Trial [Randomized Controlled Trial] (2023; grade B) — Jastreboff AM et al., N Engl J Med. 2023;389(6):514-526 | NEJM Phase 2 RCT matched (NCT04881760): 338 adults, 48 weeks; 12 mg cohort -24.2% vs -2.1% placebo; dose-dependent HR increase peaked at week 24. Investigational; FDA states not component of approved drugs and cannot be used in US compounding. Do not infer labelled contraindications or clinical interaction rules from GLP-1 class membership. | https://pubmed.ncbi.nlm.nih.gov/37366315/ ; https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss |
| Cagrilintide (`cagrilintide`) | B / `investigational` | `cagri-ev-1` Once-Weekly Cagrilintide for Weight Management in People with Overweight and Obesity [Randomized Controlled Trial] (2021; grade B) — Lau DCW et al., Lancet. 2021;398(10317):2160-2172 | Lancet Phase 2 monotherapy trial matched (NCT03856047). CagriSema Phase 3 is a separate fixed combination; its findings cannot be assigned to cagrilintide monotherapy. FDA states cagrilintide is not a component of an FDA-approved drug and cannot be used in US compounding. | https://pubmed.ncbi.nlm.nih.gov/34798060/ ; https://pubmed.ncbi.nlm.nih.gov/40544433/ ; https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss |
| Sermorelin (`sermorelin`) | B / `historical_discontinued` | `serm-ev-1` Sermorelin: A Review of its Use in the Diagnosis and Treatment of GH Deficiency [Narrative Review] (1999; grade B) — Prakash A & Goa KL, BioDrugs. 1999;12(2):139-157 | Prakash/Goa review is a historical review. FDA Federal Register notice (2013) states GEREF products were discontinued but not withdrawn for safety/effectiveness reasons. Current blanket “investigational” status is incomplete: distinguish historical FDA-approved diagnostic product, discontinued commercial status, and current jurisdiction/product availability. | https://www.govinfo.gov/content/pkg/FR-2013-03-04/html/2013-04827.htm |
| Ipamorelin (`ipamorelin`) | C / `investigational` | `ipa-ev-1` Phase 2 Randomized Trial of Ipamorelin for Postoperative Ileus [Randomized Controlled Trial] (2014; grade C) — Beck DE et al., Int J Colorectal Dis. 2014;29(12):1527-1534 | Beck et al. 2014 randomized proof-of-concept trial studied postoperative ileus, not wellness/body-composition claims. The current evidence item should quote the actual primary endpoint/results rather than overgeneralize “development halted”. FDA compounding review reports limited safety information for nominated bulk substances. | https://pubmed.ncbi.nlm.nih.gov/25331030/ ; https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks |
| AOD-9604 (`aod9604`) | C / `investigational` | `aod-ev-1` Safety and Tolerability of the Hexadecapeptide AOD9604 in Humans [Narrative Review] (2013; grade C) — Stier H et al., J Endocrinol Metab. 2013;3(1-2):7-15 | Stier et al. 2013 summarizes six randomized, double-blind, placebo-controlled trials and reports no IGF-1/glucose effects in those trials; this does not establish safety for every route/product. Obesity efficacy development did not produce an effective approved medicine. FDA flags limited safety information and possible serious adverse events for compounded material. | https://doi.org/10.4021/jem157w ; https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks |
| GHK-Cu (Copper Tripeptide-1) (`ghk_cu`) | C / `investigational` | `ghk-ev-1` Regenerative and Protective Actions of the GHK-Cu Peptide in the Light of New Gene Data [Preclinical / Mechanistic] (2018; grade C) — Pickart L & Margolina A, Int J Mol Sci. 2018;19(7):1987 | The cited 2018 paper is a narrative/preclinical review. The “Leyden JJ et al., 2002” reference is incomplete and not sufficiently identifiable as written. Human evidence is mainly small topical/cosmetic studies; no substantiated systemic injectable human RCT or pharmacokinetic basis was identified. Do not generalize topical cosmetic findings to injection. | https://www.mdpi.com/1422-0067/19/7/1987 |
| MOTS-c (`mots_c`) | C / `investigational` | `mots-ev-1` The Mitochondrial-Derived Peptide MOTS-c Promotes Metabolic Homeostasis and Reduces Obesity and Insulin Resistance [Preclinical / Mechanistic] (2015; grade C) — Lee C et al., Cell Metab. 2015;21(3):443-454 | Lee et al. 2015 is preclinical mouse work. Reynolds et al. 2021 shows endogenous MOTS-c responses to exercise in humans plus intervention work in mice/cells; it is not an exogenous human therapeutic trial. No human dose, ADME or efficacy claim for administered MOTS-c is established. | https://www.nature.com/articles/s41467-020-20790-0 |
| Thymosin Alpha-1 (Thymalfasin) (`thymosin_alpha_1`) | C / `investigational` | `ta1-ev-1` Thymosin Alpha-1: Clinical Experience in Viral Hepatitis and Immune Adjuvant Settings [Narrative Review] (2015; grade C) — Camerini R & Garaci E, Expert Opin Biol Ther. 2015;15(Suppl 1):S117-S127; `ta1-ev-2` Thymosin-alpha-1 for People with Chronic Hepatitis B [Systematic Review] (2026; grade C) — Naing C et al., Cochrane Database Syst Rev. 2026;9:CD014610. DOI: 10.1002/14651858.CD014610.pub2; PMID: 42713852 | Camerini/Garaci is a narrative review, not a definitive efficacy trial. A 2026 Cochrane review of chronic hepatitis B found very-low-certainty evidence for most outcomes and low certainty for serious adverse events. Current evidence grade B overstates certainty; downgrade/qualify pending indication-specific assessment. FDA also flags limited safety/quality information for compounded Ta1. | https://pubmed.ncbi.nlm.nih.gov/42713852/ ; https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks |
| LL-37 (Cathelicidin) (`ll37`) | C / `investigational` | `ll37-ev-1` Treatment with LL-37 is Safe and Effective in Enhancing Healing of Hard-to-Heal Venous Leg Ulcers [Randomized Controlled Trial] (2014; grade C) — Grönberg A et al., Wound Repair Regen. 2014;22(5):613-621 | Grönberg et al. 2014 is a first-in-human topical venous-ulcer study with 34 participants and a randomized phase; results are local wound-healing endpoints. It does not support systemic injectable safety or general wound-healing claims. | https://pubmed.ncbi.nlm.nih.gov/25041740/ |
| KPV (Alpha-MSH 11-13) (`kpv`) | C / `investigational` | `kpv-ev-1` PepT1-Mediated Tripeptide KPV Uptake Reduces Intestinal Inflammation [Preclinical / Mechanistic] (2008; grade C) — Dalmasso G et al., Gastroenterology. 2008;134(1):166-178 | Dalmasso et al. 2008 is cell/mouse colitis work involving PepT1-mediated uptake; it is not human clinical efficacy. Keep all benefit claims explicitly preclinical. | https://pubmed.ncbi.nlm.nih.gov/18061177/ |
| Selank (`selank`) | C / `investigational` | `sela-ev-1` Comparative Efficacy of Selank and Medazepam in Generalized Anxiety Disorder [Randomized Controlled Trial] (2008; grade C) — Zozulia AA et al., Zh Nevrol Psikhiatr Im S S Korsakova. 2008;108(4):38-48 | Zozulia et al. 2008 is a small regional comparative study (62 participants) with limited generalisability and independent replication. FDA lists selank acetate among substances with inadequate human safety information for compounding. Do not present as established anxiety treatment. | https://pubmed.ncbi.nlm.nih.gov/18454096/ ; https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks |
| Semax (`semax`) | C / `investigational` | `semax-ev-1` Semax Effects on Neurotrophin Expression and Cerebral Ischemia Models [Preclinical / Mechanistic] (2014; grade C) — Medvedeva EV et al., BMC Genomics. 2014;15:228 | Medvedeva et al. 2014 is rat focal-ischemia gene-expression research, not a human stroke efficacy trial. Regional clinical use claims need their own primary trial citations and jurisdictional regulatory verification. FDA reports limited safety information for compounded Semax. | https://pubmed.ncbi.nlm.nih.gov/24661604/ ; https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks |
| Epitalon (Epithalamin Tetrapeptide) (`epitalon`) | D / `investigational` | `epi-ev-1` Epitalon Peptide Induces Telomerase Activity and Telomere Elongation in Human Somatic Cells [Preclinical / Mechanistic] (2003; grade D) — Khavinson VK et al., Bull Exp Biol Med. 2003;135(6):590-592 | Khavinson et al. 2003 is an in-vitro human fibroblast study showing telomerase activity/telomere changes in cultured cells. It does not demonstrate lifespan extension, human rejuvenation or cancer outcomes. Evidence grade D and limitations should remain explicit. | https://pubmed.ncbi.nlm.nih.gov/12937682/ |
| DSIP (Delta Sleep-Inducing Peptide) (`dsip`) | D / `investigational` | `dsip-ev-1` Delta Sleep-Inducing Peptide: A Review of Mechanisms and Clinical Trials [Narrative Review] (2001; grade D) — Pollard BJ & Pomfrett CJ, Eur J Anaesthesiol. 2001;18(7):419-422 | The Pollard/Pomfrett 2001 source is a review; an early 1981 controlled crossover study involved only six volunteers. Evidence is old, small and not sufficient for clinical sleep efficacy or safety claims. | https://pubmed.ncbi.nlm.nih.gov/11437870/ ; https://pubmed.ncbi.nlm.nih.gov/6895513/ |
| Oxytocin (`oxytocin`) | A / `approved_rx` | `oxy-ev-1` Advances in Intranasal Oxytocin Research: Mechanisms and Translational Challenges [Narrative Review] (2021; grade B) — Quintana DS et al., Nat Rev Neurosci. 2021;22(1):11-26 | Pitocin is an established obstetric medicine; intranasal psychiatric/social-cognition studies are a separate investigational research context. SAHPRA product information documents water intoxication/hyponatremia with high-dose oxytocin plus electrolyte-free fluid. Do not imply intranasal approval. | https://medsinfoportal.sahpra.org.za/pi/c94e8afa173c313de416fb74a4a5afe3.pdf |
| Kisspeptin-10 / Kisspeptin-54 (`kisspeptin`) | B / `investigational` | `kiss-ev-1` Efficacy of Kisspeptin-54 to Trigger Oocyte Maturation in Women at High Risk of OHSS [Randomized Controlled Trial] (2015; grade B) — Abbara A et al., J Clin Endocrinol Metab. 2015;100(9):3322-3331 | Abbara et al. 2015 supports a specific academic IVF/oocyte-maturation research protocol, not general fertility or wellness use. KP-10 and KP-54 have different PK and should not share unqualified PK claims. | https://pubmed.ncbi.nlm.nih.gov/26254425/ |
| Gonadorelin (GnRH) (`gonadorelin`) | C / `historical_discontinued` | `gnrh-ev-1` Gonadotropin-Releasing Hormone and its Analogues in Clinical Endocrinology [Narrative Review] (1991; grade C) — Conn PM & Crowley WF, N Engl J Med. 1991;324(2):93-103 | Historical FDA human products FACTREL (NDA 018123) and LUTREPULSE KIT (NDA 019687) are discontinued. The current DailyMed FACTREL product is a veterinary NADA for cattle only; it is not a current human prescription label. SAHPRA status remains unverified. | FDA Orange Book discontinued product list: https://www.fda.gov/media/136324/download?attachment=#page=700 ; DailyMed FACTREL veterinary label: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1451663c-b85a-4b45-8b27-6d572d0032f9 |
| Desmopressin (DDAVP) (`desmopressin`) | A / `approved_rx` | `ddavp-ev-1` Practical Consensus Guidelines for the Management of Enuresis and Central Diabetes Insipidus with Desmopressin [Clinical Practice Guideline] (2012; grade A) — Vande Walle J et al., Eur J Pediatr. 2012;171(6):971-983 | Current FDA/DailyMed labeling directly supports hyponatremia warnings and route-specific contraindications, including CrCl <50 mL/min for relevant formulations. Bibliographic mismatch: Vande Walle et al. 2012 is Eur J Pediatr 171:971–983, not Nat Rev Urol. Indication/route-specific fluid and renal restrictions matter. | https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0cd550f1-d4a8-42e0-9328-84a462e6effe |
| Octreotide (`octreotide`) | A / `approved_rx` | `oct-ev-1` Octreotide in the Treatment of Acromegaly and Neuroendocrine Tumors [Narrative Review] (1996; grade A) — Lamberts SW et al., N Engl J Med. 1996;334(4):246-254 | Current Sandostatin label supports indications and specific interactions: cyclosporine concentrations may decrease; insulin/oral hypoglycemics require glucose monitoring; bradycardia-inducing drugs may have additive effects. The 1996 review is historical context, not a substitute for current label. | https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/019667s078lbl.pdf |
| Teriparatide (`teriparatide`) | A / `approved_rx` | `teri-ev-1` Effect of Parathyroid Hormone (1-34) on Fractures and Bone Mineral Density in Postmenopausal Women with Osteoporosis [Randomized Controlled Trial] (2001; grade A) — Neer RM et al., N Engl J Med. 2001;344(19):1434-1441 | Neer et al. 2001 is the pivotal fracture/BMD RCT. Current FORTEO label supports 20 mcg/day, digoxin interaction via transient hypercalcemia, and “avoid use” in specified osteosarcoma-risk groups. Those risk groups are not all formal contraindications; formal label contraindication is severe hypersensitivity. | https://pubmed.ncbi.nlm.nih.gov/11274687/ ; https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=aae667c5-381f-4f92-93df-2ed6158d07b0 |

### Cross-cutting compound-data corrections

1. The `reviewedBy` values are not authenticated by repository evidence. Keep them hidden until identity, credentials, permission and signed approval are verified.
2. All 29 `nutritionGuidance` blocks contain prescriptive numeric targets, fluid floors or meal-timing recommendations without structured source IDs. They require a separate nutrition evidence review and must not be presented as individualized medical nutrition therapy.
3. `regulatoryStatus: approved_rx` is not jurisdiction-aware. Store status by regulator/jurisdiction, exact product, formulation, indication and last-checked date. FDA approval is not SAHPRA registration.
4. Pharmacokinetic values (half-life, bioavailability, clearance and dose ranges) need separate claim-level citations. A general review citation is not enough to substantiate every PK field.
5. For unapproved peptides, remove human dose ranges from prominent user-facing fields unless they are clearly identified as historical trial exposures and explicitly not instructions for use.

## B. Interaction-rule evidence mapping (all 66 records)

| Rule ID | Current severity | Evidence classification and disposition |
|---|---|---|
| `rule-sema-tirz` | `major` | LABEL CLASS WARNING: semaglutide label says concomitant use with any other GLP-1 RA is not recommended. Not a formal contraindication; use “not recommended/avoid duplicate incretin therapy” rather than “contraindicated”. |
| `rule-sema-lira` | `major` | LABEL CLASS WARNING: WEGOVY and SAXENDA labels do not recommend concomitant GLP-1 RA use. Not a formal contraindication. |
| `rule-tirz-lira` | `major` | LABEL CLASS WARNING: SAXENDA label says not recommended with other GLP-1 RAs; not a formal contraindication and no specific tirzepatide+liraglutide interaction trial. |
| `rule-tesa-cjc` | `major` | MECHANISTIC EXTRAPOLATION: overlapping GHRH signalling is plausible; no direct combination trial or source passage substantiates the assigned severity. |
| `rule-bpc-tb500` | `major` | INSUFFICIENT EVIDENCE: no human combination safety/efficacy data; FDA safety concerns for each substance do not prove a synergistic interaction. |
| `rule-glp1-pt141` | `moderate` | MECHANISTIC/ADVERSE-EFFECT OVERLAP: nausea is known for both; no direct coadministration study or formal interaction warning identified. |
| `rule-sema-insulin` | `major` | LABEL-SUPPORTED: semaglutide label directly warns hypoglycemia risk with insulin/secretagogues and recommends considering dose reduction. |
| `rule-tirz-insulin` | `major` | LABEL-SUPPORTED: MOUNJARO/ZEPBOUND label directly warns of increased hypoglycemia with insulin/sulfonylureas. |
| `rule-lira-insulin` | `major` | LABEL-SUPPORTED: liraglutide label warns of hypoglycemia with insulin/secretagogues; verify product-specific wording. |
| `rule-sema-oral` | `moderate` | LABEL-SUPPORTED BUT FORMULATION-SPECIFIC: injectable semaglutide did not affect tested oral drug absorption in a clinical pharmacology trial; oral semaglutide increased levothyroxine exposure 33%. Rewrite to avoid blanket claims across all formulations/drugs. |
| `rule-tirz-oral` | `major` | LABEL-SUPPORTED: tirzepatide delays gastric emptying; label specifies narrow-index monitoring and additional/barrier contraception for 4 weeks after initiation and each escalation. |
| `rule-pt141-bp` | `moderate` | LABEL-SUPPORTED EFFECT, NOT A SPECIFIC ANTIHYPERTENSIVE INTERACTION: transient BP increase/HR decrease; avoid claiming clinically proven interaction with antihypertensives. |
| `rule-tesa-steroids` | `moderate` | MECHANISTIC EXTRAPOLATION: GH/IGF-1 and glucocorticoids can affect glycaemia; no direct interaction study/source identified for this exact pairing. |
| `rule-sema-mtc` | `contraindicated` | LABEL CONTRAINDICATION: personal/family MTC or MEN2 per WEGOVY label. |
| `rule-tirz-mtc` | `contraindicated` | LABEL CONTRAINDICATION: personal/family MTC or MEN2 per MOUNJARO/ZEPBOUND label. |
| `rule-lira-mtc` | `contraindicated` | LABEL CONTRAINDICATION: personal/family MTC or MEN2 per SAXENDA/VICTOZA label. |
| `rule-sema-pancreatitis` | `major` | LABEL WARNING: pancreatitis has been observed; history of pancreatitis is not itself a universal formal contraindication. Reword as prescriber assessment/precaution. |
| `rule-tirz-pancreatitis` | `major` | LABEL WARNING: acute pancreatitis warning; prior history is not a labelled absolute contraindication. Do not infer trial exclusion unless exact protocol is linked. |
| `rule-glp1-gastroparesis` | `major` | LABEL-SUPPORTED PRECAUTION: semaglutide product label states not recommended in severe gastroparesis (verify current formulation label). |
| `rule-tirz-gastroparesis` | `major` | LABEL-SUPPORTED PRECAUTION: MOUNJARO is not recommended in severe gastroparesis; this is not a formal contraindication. |
| `rule-pt141-htn` | `contraindicated` | LABEL CONTRAINDICATION: uncontrolled hypertension or known cardiovascular disease. |
| `rule-tesa-cancer` | `contraindicated` | LABEL CONTRAINDICATION: EGRIFTA SV/WR labels list active malignancy as a contraindication; keep indication/formulation context. |
| `rule-bpc-cancer` | `major` | THEORETICAL/UNVERIFIED: angiogenesis concern is not a demonstrated clinical contraindication; no human oncology safety dataset. Mark as unknown/precaution, not formal contraindication. |
| `rule-tb500-cancer` | `major` | THEORETICAL/UNVERIFIED: fragment lacks human exposure data; preclinical cell migration/angiogenesis does not establish a clinical contraindication. |
| `rule-cjc-cancer` | `major` | THEORETICAL/UNVERIFIED: IGF-1 mechanism is not a source-backed formal contraindication for CJC-1295; FDA clinical safety data are limited. |
| `rule-dula-sema` | `major` | LABEL CLASS WARNING: semaglutide label does not recommend concomitant use with other GLP-1 RAs. Not a formal contraindication. |
| `rule-dula-tirz` | `major` | CLASS EXTRAPOLATION: overlapping GLP-1 activity; no specific direct combination trial or formal label contraindication identified. |
| `rule-dula-lira` | `major` | LABEL CLASS WARNING: liraglutide/SAXENDA not recommended with other GLP-1 RAs; not a formal contraindication. |
| `rule-reta-sema` | `major` | INSUFFICIENT COMBINATION EVIDENCE: retatrutide is investigational; shared GLP-1 activity makes combination unstudied, but no formal contraindication/label exists. |
| `rule-reta-tirz` | `major` | INSUFFICIENT COMBINATION EVIDENCE: shared GIP/GLP-1 activity is mechanistic rationale only; no coadministration safety trial or label. |
| `rule-reta-lira` | `major` | INSUFFICIENT COMBINATION EVIDENCE: shared GLP-1 activity is mechanistic rationale only; no coadministration safety trial or label. |
| `rule-reta-dula` | `major` | INSUFFICIENT COMBINATION EVIDENCE: shared GLP-1 activity is mechanistic rationale only; no coadministration safety trial or label. |
| `rule-cagri-sema` | `moderate` | DIRECT COMBINATION TRIAL EVIDENCE: Phase 3 REDEFINE 1/2 studied fixed coadministration; does not validate arbitrary/unmonitored use. Update source to NEJM 2025 REDEFINE 1/2, not the 2021 monotherapy paper. |
| `rule-cagri-tirz` | `major` | MECHANISTIC/CLASS EXTRAPOLATION: no cagrilintide+tirzepatide clinical combination evidence identified. |
| `rule-tesa-serm` | `major` | MECHANISTIC EXTRAPOLATION: same GHRH receptor pathway; no direct clinical combination evidence identified. |
| `rule-cjc-serm` | `major` | MECHANISTIC EXTRAPOLATION: shared GHRH axis; no direct clinical combination evidence. Also CJC DAC vs Mod GRF identity must be clarified. |
| `rule-cjc-ipa` | `major` | MECHANISTIC EXTRAPOLATION: dual secretagogue rationale only; no direct clinical combination evidence or validated safety severity. |
| `rule-tesa-ipa` | `major` | MECHANISTIC EXTRAPOLATION: no direct combination study; do not present as quantified IGF-1 toxicity. |
| `rule-oct-tesa` | `major` | PHARMACOLOGIC ANTAGONISM: somatostatin analogue suppresses GH, opposing GHRH stimulation; clinical significance and severity for this pair are not established by a direct trial. |
| `rule-oxy-ddavp` | `major` | MECHANISTIC/SAFETY EXTRAPOLATION: both agents can contribute to water retention/hyponatremia in relevant contexts; no direct pair study identified. Context/route/fluid exposure matter. |
| `rule-kiss-gnrh` | `moderate` | PHYSIOLOGIC HYPOTHESIS: kisspeptin stimulates endogenous GnRH; no clinical coadministration outcome evidence identified. |
| `rule-dula-insulin` | `major` | LABEL-SUPPORTED: TRULICITY label warns hypoglycemia with insulin/sulfonylureas. |
| `rule-dula-oral` | `moderate` | LABEL-SUPPORTED: TRULICITY delays gastric emptying and may affect oral drug absorption; narrow-index-specific risk should be framed as monitoring, not established toxicity. |
| `rule-reta-insulin` | `major` | INVESTIGATIONAL/EXTRAPOLATED: no approved retatrutide label or direct interaction evidence; trial evidence does not establish a clinical interaction with insulin. |
| `rule-cagri-insulin` | `major` | CLASS EXTRAPOLATION: amylin-class pramlintide label is not a cagrilintide label; no direct cagrilintide+insulin safety evidence identified. |
| `rule-ddavp-nsaid` | `major` | LABEL/CLASS PRECAUTION NEEDS EXACT CITATION: NSAIDs may increase hyponatremia risk with desmopressin; the current rule citation is too broad. Separate the hyponatremia concern from the unrelated bleeding-risk phrase. |
| `rule-oct-insulin` | `major` | LABEL-SUPPORTED: Sandostatin label states insulin and oral hypoglycemic drugs require glucose monitoring/adjustment because octreotide inhibits insulin and glucagon secretion. |
| `rule-oct-oral` | `moderate` | LABEL-SUPPORTED SPECIFICALLY FOR CYCLOSPORINE: Sandostatin label says cyclosporine levels may decrease. Do not generalize to all narrow-index medicines without drug-specific evidence. |
| `rule-teri-oral` | `moderate` | LABEL-SUPPORTED: FORTEO label identifies transient hypercalcemia and possible digitalis toxicity; target should explicitly be digoxin/digitalis, not all narrow-index oral medicines. |
| `rule-serm-steroids` | `moderate` | MECHANISTIC EXTRAPOLATION: no direct sermorelin-glucocorticoid interaction study identified. |
| `rule-ipa-steroids` | `moderate` | MECHANISTIC EXTRAPOLATION: no direct ipamorelin-glucocorticoid interaction study identified. |
| `rule-semax-bp` | `monitor` | UNSUPPORTED AS WRITTEN: no reliable clinical evidence for a Semax-antihypertensive interaction identified. Remove or label explicitly as unverified theoretical hypothesis; do not display as established interaction. |
| `rule-dula-mtc` | `contraindicated` | LABEL CONTRAINDICATION: personal/family MTC or MEN2 per current TRULICITY label. |
| `rule-reta-mtc` | `major` | INVESTIGATIONAL/CLASS EXTRAPOLATION: no retatrutide label or established MTC/MEN2 contraindication. Do not inherit semaglutide/tirzepatide label status as a proven retatrutide contraindication. |
| `rule-dula-pancreatitis` | `major` | LABEL WARNING: pancreatitis has been reported; prior pancreatitis is a clinical caution, not an absolute labelled contraindication. |
| `rule-reta-pancreatitis` | `major` | UNVERIFIED TRIAL-EXCLUSION CLAIM: exact retatrutide protocol passage not cited. Do not treat class pancreatitis warnings or an unspecified exclusion as established retatrutide contraindication. |
| `rule-dula-gastroparesis` | `major` | LABEL-SUPPORTED PRECAUTION: TRULICITY is not recommended in severe gastroparesis. |
| `rule-cagri-gastroparesis` | `major` | CLASS/MECHANISTIC EXTRAPOLATION: amylin slows gastric emptying; no cagrilintide label or direct severe-gastroparesis contraindication identified. |
| `rule-ddavp-renal` | `contraindicated` | LABEL CONTRAINDICATION: relevant desmopressin labels contraindicate moderate/severe renal impairment (CrCl <50 mL/min); verify formulation-specific label. |
| `rule-teri-cancer` | `major` | LABEL WARNING, NOT FORMAL CONTRAINDICATION: FORTEO says avoid use in patients with bone metastases/history skeletal malignancy, prior skeletal radiation and other osteosarcoma risk factors. Restrict wording to label-listed risk groups. |
| `rule-serm-cancer` | `major` | UNVERIFIED/THEORETICAL: no current sermorelin label contraindication for active malignancy identified; do not infer from tesamorelin label. |
| `rule-ipa-cancer` | `major` | UNVERIFIED/THEORETICAL: no clinical or label-based formal contraindication identified for ipamorelin; GH/IGF-1 concern is mechanistic. |
| `rule-ghk-cancer` | `major` | PRECLINICAL ONLY: in-vitro ECM/angiogenesis pathways do not establish clinical cancer risk or formal contraindication. |
| `rule-epi-cancer` | `major` | PRECLINICAL ONLY: in-vitro telomerase induction in cultured fibroblasts does not establish tumour promotion in patients or a clinical contraindication. |
| `rule-oxy-htn` | `monitor` | UNSUPPORTED AS WRITTEN: available oxytocin product information documents context/route-dependent haemodynamic effects, including hypotension with rapid IV bolus and water intoxication; it does not substantiate an uncontrolled-hypertension interaction classification. |
| `rule-reta-htn` | `moderate` | TRIAL-BASED SAFETY SIGNAL, NOT CONDITION CONTRAINDICATION: Phase 2 reports dose-dependent heart-rate increase peaking at week 24; it does not establish uncontrolled hypertension as a contraindication. |

- FDA Orange Book discontinued products: https://www.fda.gov/media/136324/download?attachment=#page=700
- DailyMed FACTREL veterinary label (NADA 139237): https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1451663c-b85a-4b45-8b27-6d572d0032f9

## C. Source registry

- FDA semaglutide WEGOVY label: https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215256s029lbl.pdf
- FDA tirzepatide MOUNJARO label: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0818426a-53eb-4db7-9609-bbae1e7a3964
- FDA tirzepatide ZEPBOUND label: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b
- FDA liraglutide SAXENDA label: https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/206321s025lbl.pdf
- FDA dulaglutide TRULICITY label: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=463050bd-2b1c-40f5-b3c3-0a04bb433309
- FDA bremelanotide VYLEESI label: https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/210557s005lbl.pdf
- FDA tesamorelin EGRIFTA SV label: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3d783378-b02d-4f19-99dd-0fc91a042224
- FDA desmopressin tablet label: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0cd550f1-d4a8-42e0-9328-84a462e6effe
- FDA octreotide SANDOSTATIN label: https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/019667s078lbl.pdf
- FDA teriparatide FORTEO label: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=aae667c5-381f-4f92-93df-2ed6158d07b0
- FDA retatrutide/cagrilintide compounding notice: https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss
- NEJM CagriSema REDEFINE 1: https://www.nejm.org/doi/10.1056/NEJMoa2502081
- NEJM retatrutide Phase 2: https://www.nejm.org/doi/10.1056/NEJMoa2301972
- FDA oxytocin product information (SAHPRA): https://medsinfoportal.sahpra.org.za/pi/c94e8afa173c313de416fb74a4a5afe3.pdf

## D. Immediate corrections required before public release

1. Do not describe duplicate incretin combinations or mechanistic-only combinations as formal `contraindicated` unless a current applicable product label or direct regulator source says so. “Not recommended”, “avoid combination due to absent evidence”, and “formal contraindication” must remain distinct.
2. Keep the seven label-backed condition contraindications distinct from precautions: MTC/MEN2 for semaglutide, tirzepatide, liraglutide and dulaglutide; uncontrolled hypertension/known CVD for bremelanotide; active malignancy for tesamorelin; and CrCl <50 mL/min for the relevant desmopressin formulation.
3. Teriparatide osteosarcoma-risk populations are a label “avoid use” warning, not a blanket formal contraindication for every active malignancy.
4. Retatrutide MTC, pancreatitis and insulin interaction records must not inherit approved incretin product label language as if retatrutide had an approved label.
5. `rule-cagri-sema` must cite the 2025 REDEFINE 1/2 Phase 3 combination trials, not the 2021 cagrilintide monotherapy paper. State that this was a studied fixed combination in controlled trials.
6. `rule-semax-bp` currently lacks a reliable source for the claimed antihypertensive interaction; remove or mark unverified.
7. `rule-oxy-htn` does not match the retrieved product information: route-specific hypotension/water-intoxication warnings do not establish an uncontrolled-hypertension interaction.
8. `rule-ddavp-nsaid` conflates hyponatremia with a bleeding-risk note. Split the claims and attach the exact desmopressin/NSAID label passage before release.
9. The former BPC-157/TB-500/CJC-1295/epitalon cancer-pathway rules, plus sermorelin/ipamorelin and retatrutide class extrapolations, have been reclassified as major evidence-limited precautions and must not be described as established contraindications.
10. Every record must have a source ID, source type, regulator/author, title, publication/update date, DOI/PMID/trial ID or official URL, access date, supported claim IDs, and evidence-population/route notes.

## E. Severity distribution after evidence corrections

The exported catalogue now contains 7 label-backed formal contraindications, 45 major, 12 moderate and 2 monitor rules. No compound-compound interaction is classified as a formal contraindication; duplicate incretin combinations are represented as major/not-recommended rather than as a label contraindication.

## F. Release gate

This mapping identifies the support level for every compound and interaction record. It does **not** constitute independent clinical approval. Records marked mechanistic, extrapolated, unverified or insufficient must be revised or clearly labelled before public release. A qualified clinical pharmacologist/pharmacist and South African regulatory reviewer must sign off on final severity and jurisdiction claims.

## G. Follow-up source-to-claim audit — 17 December 2026

This follow-up checked the live interaction-rule text against current primary/regulatory sources. No severity values were changed in this pass.

### Confirmed source corrections and wording boundaries

- `rule-tirz-insulin`: replace the broad SURPASS programme citation with the FDA ZEPBOUND Prescribing Information, §§5.7 and 7.1. The label directly addresses concomitant insulin/insulin-secretagogue use and hypoglycemia risk.
- `rule-sema-oral`: distinguish injectable from oral semaglutide. The WEGOVY label reports no effect on tested oral-drug absorption in the cited 1 mg weekly injection studies, while oral semaglutide tablets increased levothyroxine exposure by 33%. Do not imply the same effect for warfarin or oral contraceptives.
- `rule-ddavp-nsaid`: DailyMed desmopressin acetate injection §7.1 names NSAIDs among drugs that may increase hyponatremia risk and recommends more frequent serum sodium monitoring. It does not direct universal NSAID avoidance; the discussion prompt has been narrowed accordingly.
- `rule-ddavp-renal`: DailyMed desmopressin acetate tablets §4 explicitly contraindicates moderate-to-severe renal impairment at CrCl <50 mL/min. This statement is formulation-specific and must not be generalized to all desmopressin products.
- `rule-oxy-ddavp`: the oxytocin and desmopressin labels provide separate pharmacology/safety context, not a direct combination outcome study. The rule wording now identifies this as an extrapolated additive concern and notes route, dose and fluid-exposure dependence.
- `rule-pt141-bp`: VYLEESI labelling supports transient BP increase/HR reduction and formal contraindication in uncontrolled hypertension or known cardiovascular disease. It does not establish a specific interaction with antihypertensive drugs; the rule now says so.
- `rule-tesa-serm`: the prior Endocrine Society guideline citation did not substantiate the specific combination. The rule is now explicitly described as GHRH-axis mechanistic extrapolation without direct pair evidence.
- `rule-reta-insulin`, `rule-cagri-insulin`, and `rule-cagri-gastroparesis`: wording now distinguishes investigational/class extrapolation from a demonstrated compound-specific interaction.

### Verified primary/regulatory sources

- FDA, ZEPBOUND Prescribing Information (2026), §§5.7 and 7.1: https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/217806s037lbl.pdf
- FDA, WEGOVY Prescribing Information (2026), §7.2: https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215256s029lbl.pdf
- DailyMed, desmopressin acetate injection, §7.1: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1052a869-b64d-655d-e063-6294a90ad0e2
- DailyMed, desmopressin acetate tablets, §4 (updated 19 November 2026): https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0cd550f1-d4a8-42e0-9328-84a462e6effe
- SAHPRA, Oxytocin 10 IU/mL Product Information, §4.8: https://medsinfoportal.sahpra.org.za/pi/c94e8afa173c313de416fb74a4a5afe3.pdf
- FDA, VYLEESI Prescribing Information (2026), §§4 and 5.1: https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/210557s005lbl.pdf
- FDA, EGRIFTA SV Prescribing Information, §4: https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/022505s018lbl.pdf
- FDA, WEGOVY Prescribing Information (2026), §4: https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215256s029lbl.pdf
- FDA, MOUNJARO Prescribing Information (2026), §4: https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215866s041lbl.pdf
- FDA, SAXENDA Prescribing Information (2026), §4: https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/206321s025lbl.pdf
- FDA, TRULICITY Prescribing Information (2026), §4: https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/125469s065lbl.pdf

### Still requiring qualified clinical review

The following are not resolved merely by improving their wording: the severity assigned to mechanism-only compound combinations; class extrapolations involving cagrilintide, retatrutide, secretagogues and corticosteroids; whether the two `monitor` entries with no established direct interaction should remain visible in the interaction checker; and the precise population/route/formulation limits for each label-derived rule. No severity change is recommended without a qualified clinical pharmacologist/pharmacist review.


## H. Structured interaction-source migration update — 17 December 2026

This section supersedes earlier source-count statements in this document where they differ. The application now has a structured registry with **49 source records**. All 66 interaction rules have an explicit evidence-basis classification; **64 of 66 have at least one structured source link**. Two rules intentionally remain unlinked because no relevant human interaction evidence or authoritative product-label source was identified: Semax with antihypertensives and TB-500 with cancer risk. Evidence-basis distribution across all rules: 28 `direct_label`, 2 `formulation_specific_label`, 20 `mechanistic_extrapolation`, 12 `no_direct_evidence`, 2 `class_context`, and 2 `direct_human_study`. No severity classifications were changed.

All seven formal contraindication records now have linked current product-label sources:

- `rule-sema-mtc` — WEGOVY, personal/family MTC or MEN2.
- `rule-tirz-mtc` — ZEPBOUND, personal/family MTC or MEN2.
- `rule-lira-mtc` — SAXENDA, personal/family MTC or MEN2.
- `rule-dula-mtc` — TRULICITY, personal/family MTC or MEN2.
- `rule-pt141-htn` — VYLEESI, uncontrolled hypertension or known cardiovascular disease.
- `rule-tesa-cancer` — EGRIFTA SV, active malignancy; formulation/product-specific.
- `rule-ddavp-renal` — desmopressin acetate tablets, CrCl <50 mL/min; formulation-specific.

### Prior pancreatitis wording correction

The current semaglutide, tirzepatide and dulaglutide label sources support warnings about acute pancreatitis and instructions to discontinue/evaluate when pancreatitis is suspected. They do not establish a universal formal contraindication based solely on prior pancreatitis. In addition, the FDA-approved 2025 TRULICITY label revision removed the former limitation that said patients with prior pancreatitis had not been studied and that alternative therapies should be considered. The corresponding three catalogue rules now use `no_direct_evidence` for the *prior-history-specific restriction* and link the current label for context; this is not a claim that pancreatitis risk is absent. No severity value was changed.

### Additional source-linked label claims

The source-linked batch also covers non-recommended GLP-1 coadministration language, insulin/sulfonylurea hypoglycaemia warnings, narrow-index/oral-drug absorption cautions, severe-gastroparesis precautions, octreotide/cyclosporine and glucose-monitoring label statements, and teriparatide/digitalis and osteosarcoma-risk label statements. These sources do not establish direct clinical outcomes for unstudied combinations or investigational compounds.

The registry URLs and section applicability were checked against official FDA, DailyMed and SAHPRA records during this increment. No interaction severity values were changed. Automated validation now asserts that all seven contraindication rules have source links and that prior-pancreatitis-specific records are not classified as direct-label contraindications.


### Compound evidence source migration update

All **31 evidence items across 29 compounds** now have structured source links. Corrections include the exact BPC-157 2018 review; FDA TB-500 fragment safety record; CJC-1295 DAC variant; the correct oxytocin review; kisspeptin PMID 26192876; and the enuresis-only scope of the desmopressin guideline. FDA bulk-substance safety information is linked as regulatory context, not as efficacy evidence or a formal contraindication.


### Interaction rule evidence pass

Remaining rules now carry explicit evidence-basis metadata and scoped sources where relevant. Newly added primary records include the 2025 REDEFINE 1/2 CagriSema Phase 3a trials, DailyMed SYMLIN label (amylin-class context only), and DailyMed EGRIFTA WR label (specific glucocorticoid replacement warning). The exact-pair evidence gap is retained for combinations without direct human studies. Empty source links are intentional where no relevant evidence source was identified; they are not to be replaced with inferred citations.


The generic investigational-product advisory now links to the FDA's general compounded-drug risk guidance with `regulatory_context` basis. Its applicability note is explicitly limited to U.S. compounded preparations and does not claim to determine South African or other jurisdictional registration status.


Semax regulatory wording now cites the FDA's July 2026 Pharmacy Compounding Advisory Committee review. The note is explicitly limited to the U.S. 503A compounding assessment and does not assert whether Semax is registered or authorised in Russia, the EU, South Africa or another jurisdiction.
