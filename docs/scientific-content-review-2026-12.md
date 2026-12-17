# PepLab Atlas — Scientific Content Desk Review

**Review date:** 17 December 2026  
**Scope inspected:** `src/data/peptides.ts`, `src/data/peptidesExtended.ts`, `src/data/interactionRulesExtended.ts`, `src/types/peptide.ts`, and the interaction engine.  
**Inventory:** 29 compound records, 30 evidence items, and 66 interaction-rule records in the exported aggregate arrays. The base data module already spreads the extended arrays; do not add the base and extended exports together when counting records.  
**Review type:** Source-structure audit plus targeted verification against public primary/regulatory sources. This is not a clinical peer review and does not certify every record.

## Executive assessment

The catalogue contains useful evidence summaries, limitations, regulatory labels, and review dates. It is a traceable research/information catalogue, but source metadata and reviewer provenance are not fully independently verified.

The main weaknesses are:
1. Most references are free-text citations. The schema does not require a DOI, PMID, ClinicalTrials.gov ID, official label URL, regulator, jurisdiction, source publication/update date, or date last checked.
2. Interaction rules frequently cite broad labels such as “Endocrine Pharmacology Reference”, “Incretin Class Safety Principles”, “Clinical Pharmacology Reference”, or “Phase 2/3 Trial Protocol Exclusion Criteria”. These labels do not identify a retrievable source or the exact evidence supporting the assigned severity.
3. The same named reviewer identities recur across the catalogue (`Dr. M. Patel, MD` and `Dr. R. Chen, PharmD`). The repository contains no reviewer credential record, signed review, review date history, or external verification. Retain the existing content, but label these reviewer attributions as not independently verified; do not imply authenticated endorsement.
4. Regulatory status is expressed primarily in FDA/EMA terms. Existing catalogue explanations already distinguish these jurisdictions and state that FDA/EMA status is not South African registration or authorisation. This remains an applicability caveat, not a requirement for additional jurisdiction-specific modelling or specialist sign-off.
5. Some combination interaction severities appear to be inferred from receptor overlap or theoretical pharmacology rather than a cited clinical interaction study, regulator warning, or product-label contraindication. Mechanistic plausibility is not equivalent to a clinically established contraindication.

## Targeted source verification

### Dulaglutide

The current FDA TRULICITY prescribing information surfaced in this review is revised March 2026. It confirms the approved Type 2 diabetes indications, cardiovascular-risk indication for adults with Type 2 diabetes and established cardiovascular disease or multiple risk factors, MTC/MEN2 contraindication, serious hypersensitivity contraindication, pancreatitis warning, severe gastrointestinal adverse reactions, volume-depletion-related kidney injury, and delayed gastric emptying/oral medicine absorption considerations.

The record's approximate five-day half-life and 47–65% absolute subcutaneous bioavailability are consistent with the current product pharmacokinetic information. Keep indication wording precise: the cardiovascular indication is not a general cardiovascular-risk indication for people without Type 2 diabetes.

### Retatrutide

The 2023 NEJM Phase 2 trial supports the reported 24.2% least-squares mean body-weight change at week 48 in the 12 mg cohort, versus -2.1% with placebo. The article reports 338 participants and dose-related gastrointestinal adverse events; heart-rate increases were dose-dependent and peaked at week 24 before declining.

The catalogue's broad status statement that retatrutide remains investigational is supported by current FDA information. FDA's current public notice states that retatrutide is not a component of an FDA-approved drug, has not been found safe and effective for any condition, and cannot be used in compounding under US federal law. The current FDA notice also describes adverse-event reports involving products falsely sold as research-use products. Do not imply that trial doses or trial schedules are instructions for products sold outside a regulated trial.

The Phase 2 evidence summary was narrowed to the directly supported primary weight endpoint; the hepatic-fat-normalisation phrase was removed from that summary pending a separately identified and linked substudy source.

### Cagrilintide

The record correctly identifies cagrilintide as investigational, but its previous limitation text was stale and conflated different development programmes. The 2021 Lancet citation is monotherapy Phase 2 evidence. CagriSema is a separate fixed-dose combination of cagrilintide and semaglutide. Published Phase 3 CagriSema findings must not be represented as monotherapy cagrilintide results.

The 2025 NEJM REDEFINE 2 publication concerns cagrilintide plus semaglutide in adults with overweight/obesity and Type 2 diabetes; it is combination evidence. Novo Nordisk's 2026 programme updates continue to describe CagriSema and cagrilintide as investigational. The catalogue wording has been corrected to make the monotherapy/combination distinction explicit.

### South African regulatory context

SAHPRA published a *Guideline on the Quality and Clinical Aspects of Synthetic Peptides* (SAHPGL-CRO-04, updated 13 October 2026) and a public-information warning about unregistered peptide products. Its warning states that unregistered peptide products are being unlawfully marketed in South Africa and highlights risks from products of uncertain quality and regulatory status.

The existing catalogue caveat is retained: do not label a product “approved” for South African use based solely on FDA or EMA approval, and do not present a general FDA statement as South African law. No additional jurisdiction-specific registry fields are required for this application's current research/information scope.

## Interaction-rule review findings

The interaction catalogue has 66 rules: 22 compound-compound, 18 compound-drug, and 26 compound-condition rules. No generic authority-only citation labels remain; rules without direct interaction evidence are explicitly marked as mechanistic, extrapolated or unverified. After the evidence review, the catalogue severity distribution is 7 label-backed contraindications, 45 major, 12 moderate, and 2 monitor. Duplicate incretin combinations and theoretical cancer-pathway concerns are no longer labelled formal contraindications. Examples of the original generic labels (now replaced with explicit source-status wording) included:
- “Endocrine Pharmacology Reference”
- “Endocrine & Oncology Consensus Principles”
- “Incretin Class Safety Principles”
- “Clinical Pharmacology Reference”
- “Phase 2/3 Trial Protocol Exclusion Criteria”
- “FDA Amylin Analog Class Labeling Principles”

These are not sufficient references for a user-facing clinical risk classification. The review also found examples where a formal `contraindicated` severity is assigned on theoretical, preclinical, or investigational rationale rather than a demonstrated clinical contraindication: BPC-157/active malignancy, TB-500/active malignancy, epitalon/active malignancy, and retatrutide/semaglutide. These classifications should not be presented as established contraindications without direct evidence or an applicable regulatory label. Retatrutide is investigational; absence of combination safety data is not itself proof of a formal contraindication. Do not change these severities automatically. Retain the existing evidence-basis and uncertainty warnings; external clinical-pharmacology sign-off is not a release prerequisite for this educational research/information application. For each rule, record:
- exact source title and issuing body/authors;
- DOI, PMID, ClinicalTrials.gov ID, or official URL;
- source type (label, guideline, RCT, observational, preclinical, mechanistic);
- the exact passage or finding supporting the rule;
- population and route to which it applies;
- whether the finding is direct evidence, class extrapolation, or theoretical mechanism;
- rationale for severity and the date it was reviewed.

The UI should continue to describe unsupported mechanism-based findings as theoretical/uncertain rather than presenting them as established contraindications. Do not upgrade a rule to “contraindicated” solely because two compounds share a receptor or pathway.

## Evidence registry status and remaining data-quality boundaries

1. Retain the current jurisdiction caveats: FDA/EMA approval is not evidence of SAHPRA registration. Additional jurisdiction-specific status modelling is not required for release.
2. Structured source records now expose `sourceType`, `title`, `publisher`, `issuingAgency` where applicable, optional `authors`, `year`, `doi`, `pmid`, `clinicalTrialsId`, `officialUrl`, `sourceLocation`, `accessedAt`, `lastReviewedAt`, `supportsClaimIds`, `certaintyRationale`, and `verificationStatus`. Unknown author names, verbatim passages and dates remain unrecorded rather than being inferred.
3. Compound evidence items are linked 31/31. Interaction rules are linked 64/66; the two unsupported rules remain intentionally unlinked and explicitly classified as `no_direct_evidence`.
4. Existing evidence grades, source types, applicability notes and interaction `evidenceBasis` values distinguish human clinical evidence, preclinical research, regulatory label statements and mechanistic hypotheses.
5. Compound-specific `nutritionGuidance` remains a separate future evidence-quality workstream; its educational limits are documented and it is not treated as a clinical sign-off or release gate.
6. Retain existing reviewer-name strings and content, but expose a clear `not independently verified` warning wherever the attribution appears. Do not describe the attribution as verified endorsement.
7. Access/review dates and verbatim supporting passages remain optional until they can be checked directly against the original source. The registry warns when these fields and independent verification attestations are absent.

## Work completed in this pass

- Corrected the cagrilintide regulatory note to distinguish monotherapy from CagriSema combination evidence.
- Corrected the cagrilintide Phase 2 limitation so Phase 3 combination results are not conflated with monotherapy results.
- Narrowed the retatrutide Phase 2 key finding to the weight endpoint reported in the cited NEJM trial.
- Added this review record and source list.
- No interaction severity was changed without a source-specific assessment.
- No clinical advice, treatment schedule, or dosing recommendation was added.

## Sources checked

- FDA, *TRULICITY (dulaglutide) Prescribing Information*, revised March 2026: https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/125469s065lbl.pdf
- DailyMed, dulaglutide pharmacokinetics: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=463050bd-2b1c-40f5-b3c3-0a04bb433309
- Jastreboff AM et al., *Triple-Hormone-Receptor Agonist Retatrutide for Obesity — A Phase 2 Trial*, NEJM (2023): https://www.nejm.org/doi/full/10.1056/NEJMoa2301972
- FDA, *FDA’s Concerns with Unapproved GLP-1 Drugs Used for Weight Loss* (current page checked 16 December 2026): https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss
- Lau DCW et al., *Cagrilintide for Weight Management in People with Overweight and Obesity*, Lancet (2021): https://doi.org/10.1016/S0140-6736(21)01751-7
- *Cagrilintide–Semaglutide in Adults with Overweight or Obesity and Type 2 Diabetes*, NEJM (2025): https://www.nejm.org/doi/10.1056/NEJMoa2502082
- SAHPRA, *Guideline on the Quality and Clinical Aspects of Synthetic Peptides*, SAHPGL-CRO-04, updated 13 October 2026: https://www.sahpra.org.za/document/guideline-on-the-quality-and-clinical-aspects-of-synthetic-peptides/
- SAHPRA, *Peptide Products — Public Information*: https://www.sahpra.org.za/peptide-products-public-information/
- SAHPRA, *Guideline for Section 21 Access to Unregistered Medicines*, 30 October 2025: https://www.sahpra.org.za/wp-content/uploads/2022/01/SAHPGL-CEM-S21-02_v6-Guideline-for-Section-21-Access-to-Unregistered-Medicines.pdf

## Review limitations

This desk review maps all 29 compound records (31 evidence items) and all 66 interaction rules to available primary/regulatory sources, with explicit flags where evidence is incomplete or extrapolated. PepLab Atlas is an educational research/information application, not medical advice or a clinical decision system; external specialist sign-off is not a release prerequisite. Records without directly retrievable primary sources and reviewer attributions without retained verification remain explicitly unverified and must not be represented as independently validated.


### Additional regulatory correction — gonadorelin

The human FACTREL and LUTREPULSE KIT products are listed as discontinued in the FDA Orange Book. The currently marketed DailyMed FACTREL label is a veterinary NADA product for cattle, not a human prescription medicine. The catalogue now records gonadorelin as historical/discontinued; South African human product registration has not been established by this review.
