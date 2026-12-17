# Structured Evidence Model — 17 December 2026

## Purpose

Replace free-text-only citations with stable, auditable source records and explicit claim-to-source relationships. This is an incremental schema foundation, not a declaration that all catalogue claims have been clinically validated.

## Data contract

- `EvidenceSource` records have stable IDs, title, publisher, source type, jurisdiction, publication year, official URL, applicable sections, and an applicability limitation.
- The registry derives DOI, PMID and ClinicalTrials.gov identifiers when they are present in the source URL or linked claim citation.
- `sourceLocation`, `supportsClaimIds` and `certaintyRationale` are populated from the canonical catalogue records; author names, verbatim supporting passages and access/review dates remain explicitly unrecorded when the repository cannot substantiate them.
- `verificationStatus` defaults to `not_independently_verified` unless a verification attestation is retained. This is a provenance warning, not a claim that the source is false.
- `InteractionRule.sourceIds` links a rule to zero or more registry records.
- `InteractionRule.evidenceBasis` separates direct label evidence, direct human study evidence, formulation-specific label evidence, class context, mechanistic extrapolation, and absence of direct evidence.
- `EvidenceItem.sourceIds` is populated for all 31 evidence items across the 29 exported compounds.
- Existing free-text `citation` remains for backward compatibility; it is not treated as a substitute for structured source IDs.

## Initial mapped sources

| Source ID | Document | Jurisdiction | Important scope limit |
|---|---|---|---|
| `fda-zepbound-pi-2026` | ZEPBOUND Prescribing Information, §§5.7, 7.1 | US | Tirzepatide label; not retatrutide or cagrilintide evidence |
| `fda-wegovy-pi-2026` | WEGOVY Prescribing Information, §§4, 7.2 | US | Distinguishes injectable and oral semaglutide evidence |
| `fda-vyleesi-pi-2026` | VYLEESI Prescribing Information, §§4, 5.1 | US | Haemodynamic effects and formal contraindications; not a specific antihypertensive interaction |
| `dailymed-desmopressin-injection-pi` | Desmopressin acetate injection, §§5.1, 7.1 | US | Injection formulation only |
| `dailymed-desmopressin-tablet-pi` | Desmopressin acetate tablets, §4 | US | CrCl <50 mL/min contraindication is formulation-specific |
| `sahpra-oxytocin-pi` | Oxytocin 10 IU/mL Product Information, §4.8 | South Africa | Route/context-specific warning; not direct combination evidence |
| `dailymed-trulicity-pi-2026` | TRULICITY Prescribing Information, §§4, 5.2, 5.3, 5.6, 7.1, 7.2 | US | Current dulaglutide label; prior-pancreatitis limitation was removed in an approved 2025 revision |
| `fda-saxenda-pi-2026` | SAXENDA Prescribing Information, §§1, 4, 5.2, 5.4, 5.7 | US | Liraglutide-specific MTC/MEN2, GLP-1 coadministration, insulin and gastroparesis statements |
| `fda-egrifta-sv-pi-2024` | EGRIFTA SV Prescribing Information, §§4, 5.1, 5.2 | US | Active malignancy contraindication is product/formulation-specific |
| `fda-forteo-pi-2026` | FORTEO Prescribing Information, §§5.2, 7.1 | US | Osteosarcoma-risk precautions and digoxin/digitalis warning |
| `dailymed-sandostatin-pi` | SANDOSTATIN Injection Prescribing Information, §§7.1–7.2 | US | Specific cyclosporine and glucose-monitoring claims |
| `fda-trulicity-label-change-2025` | FDA Supplement Approval Letter for TRULICITY label changes | US | Documents removal of prior-pancreatitis limitation; not evidence of zero clinical risk |

## Initial interaction mapping coverage

Sixty-four of 66 interaction rules now have at least one structured source link, and all 66 have an explicit evidence-basis classification. Two rules intentionally remain unlinked because no relevant human interaction evidence or authoritative product-label source was identified: Semax with antihypertensives and TB-500 with cancer risk. All seven formal contraindication rules are linked to current product-label records. Several source-linked rules deliberately use `no_direct_evidence` to document that a label or trial does not establish the specific claim being tested. The mapped records include direct label evidence, formulation-specific label evidence, class-context evidence, direct human combination/trial evidence, mechanistic extrapolation, and explicit no-direct-evidence status.

Automated tests enforce:

- unique source IDs and basic metadata validity;
- HTTPS source URLs and applicability notes;
- resolution of every referenced source ID;
- no direct-label classification without at least one linked source;
- explicit separation of mechanistic/class extrapolation from direct label evidence.

## Known limitations / next migration steps

1. The interaction evidence mapping is complete for this pass: 64/66 rules have structured source links and all 66 have explicit evidence-basis classifications. The two intentionally unlinked rules remain visible as `no_direct_evidence`; do not fabricate sources to fill them.
2. Compound evidence mapping is complete for this pass: 31/31 evidence items across 29 compounds have structured source links. Bibliographic identity and exact claim support still require source-by-source verification where metadata is absent.
3. The registry now exposes source-type certainty rationale, applicability notes, source locations and claim IDs. Verbatim passages and access/review dates remain blank until directly checked and recorded.
4. Existing jurisdiction explanations are retained. FDA/EMA authorisation must not be represented as SAHPRA registration; no additional jurisdiction-specific data model is a release requirement.
5. Existing reviewer-name strings are retained but explicitly labelled as not independently verified. They must not be represented as authenticated endorsement.
6. Clinical specialist sign-off is not a release gate for this educational research/information application. Engineering tests validate schema integrity and link consistency, not clinical truth.

## Nutrition guidance audit boundary

Nutrition guidance is educational and general-purpose. The per-goal protein multipliers and weight-based fluid estimate are internal planning heuristics, not a clinical guideline citation, individualized prescription, or validated compound-specific protocol. The UI now states these limits and identifies conditions requiring individualized advice. Non-finite or non-positive body weights are rejected by the estimate helper.


## Compound evidence record mapping — 17 December 2026

All **31 evidence items across 29 compound records** now have `sourceIds` resolving to the stable registry. Source types distinguish clinical trials, primary preclinical research, narrative reviews, systematic reviews, clinical guidelines and regulatory safety reviews.

Key bibliographic and applicability corrections:

- CJC-1295 evidence remains the long-acting DAC variant and is not transferred to Mod GRF (1-29) without DAC.
- TB-500 now points to the FDA safety review of the LKKTETQ fragment; full-length thymosin beta-4 findings are not transferred to the fragment.
- BPC-157 links the identified 2018 review; the former unspecified 2025 citation is documented as unverified.
- Semax, selank, bremelanotide, oxytocin, gonadorelin, octreotide, DSIP and sermorelin bibliographic titles/citations were aligned to identified publications.
- Kisspeptin-54 PMID corrected to 26192876.
- The desmopressin guideline is scoped to enuresis and is not represented as a central diabetes insipidus guideline.
- FDA compounding safety information is regulatory safety context only, not clinical efficacy evidence or a formal contraindication.


## Remaining interaction-rule evidence pass — 17 December 2026

The remaining interaction rules were reviewed individually and assigned an explicit evidence basis. This does not mean all rules have direct evidence: absence of pair-specific evidence is represented as `no_direct_evidence`, while component-level or class-level sources are labelled as mechanistic extrapolation or class context. Source applicability notes explain the boundary.

New primary sources:

- REDEFINE 1: Garvey et al., *NEJM* 2025;393:635-647, DOI 10.1056/NEJMoa2502081, https://www.nejm.org/doi/full/10.1056/NEJMoa2502081.
- REDEFINE 2: Davies et al., *NEJM* 2025;393:648-659, DOI 10.1056/NEJMoa2502082, https://www.nejm.org/doi/full/10.1056/NEJMoa2502082.
- SYMLIN (pramlintide) prescribing information, DailyMed, https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4aea30ff-eb0d-45c1-b114-3127966328ff. Used only as amylin-class context, not as cagrilintide-specific evidence.
- EGRIFTA WR (tesamorelin) prescribing information, DailyMed, https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=839334d3-8c1d-4c26-9036-2ab524a6ea75. Section 7.2 gives a specific glucocorticoid-replacement warning for hypoadrenalism; it is not generalized to all corticosteroid exposure.

The CagriSema rule now cites the two Phase 3a coadministration trials directly and describes the fixed 2.4 mg + 2.4 mg studied regimen, population, and reported GI adverse events. This is direct human combination evidence for the studied product regimen, not a blanket endorsement of arbitrary coadministration or combination with tirzepatide/insulin.

The tesamorelin/glucocorticoid rule now reflects the EGRIFTA WR label's specific glucocorticoid-replacement warning. The oxytocin/hypertension entry explicitly distinguishes route-dependent hypotension/water intoxication from an unsupported hypertension interaction. Retatrutide's heart-rate observation is not labelled as hypertension. The retatrutide/MTC rule is marked as mechanistic extrapolation and not a retatrutide-specific contraindication.

Unlinked rules with no relevant source are intentionally left with empty `sourceIds`; the UI should display the evidence gap rather than fabricate a citation. In particular, no human oncologic interaction evidence was identified for TB-500, and no human Semax-antihypertensive interaction evidence was identified, and no pair-specific trials were identified for the listed retatrutide combinations, CJC-1295/sermorelin, CJC-1295/ipamorelin, or cagrilintide/tirzepatide.


### Final structured mapping status — 17 December 2026

- Source registry: **49** unique records.
- Compound evidence: **31/31** evidence items across 29 compounds linked.
- Interaction rules: **64/66** linked; **66/66** have explicit evidence-basis classifications.
- Intentionally unlinked: `rule-semax-bp` and `rule-tb500-cancer`; both are `no_direct_evidence`.
- Broken source references: **0**.
- Severity classifications changed in this migration: **0**.


The generic investigational-product advisory now links to the FDA's general compounded-drug risk guidance with `regulatory_context` basis. Its applicability note is explicitly limited to U.S. compounded preparations and does not claim to determine South African or other jurisdictional registration status.


Semax regulatory wording now cites the FDA's July 2026 Pharmacy Compounding Advisory Committee review. The note is explicitly limited to the U.S. 503A compounding assessment and does not assert whether Semax is registered or authorised in Russia, the EU, South Africa or another jurisdiction.
