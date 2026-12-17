import { describe, expect, test } from 'bun:test';
import { EVIDENCE_SOURCES, EVIDENCE_SOURCE_BY_ID } from '../src/data/evidenceSources';
import { INTERACTION_RULES, PEPTIDE_COMPOUNDS } from '../src/data/peptides';
import { evaluateSafetyProfile } from '../src/rules/interactionEngine';

const VALID_BASES = new Set([
  'direct_label',
  'direct_human_study',
  'formulation_specific_label',
  'class_context',
  'mechanistic_extrapolation',
  'no_direct_evidence',
  'regulatory_context',
]);

describe('structured evidence source registry', () => {
  test('source IDs are unique and records have navigable, scoped metadata', () => {
    const ids = EVIDENCE_SOURCES.map((source) => source.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const source of EVIDENCE_SOURCES) {
      expect(source.id.length).toBeGreaterThan(2);
      expect(source.title.length).toBeGreaterThan(5);
      expect(source.publisher.length).toBeGreaterThan(2);
      expect(source.url.startsWith('https://')).toBe(true);
      expect(source.applicabilityNote.length).toBeGreaterThan(20);
      expect(source.publicationYear).toBeGreaterThanOrEqual(1900);
    }
  });

  test('source provenance fields distinguish recorded metadata from unknown metadata', () => {
    for (const source of EVIDENCE_SOURCES) {
      expect(source.sourceLocation).toEqual(source.sections ?? []);
      expect(source.supportsClaimIds).toBeDefined();
      expect(source.certaintyRationale?.length).toBeGreaterThan(30);
      expect(source.verificationStatus).toBe('not_independently_verified');
      expect(source.verificationNote).toContain('does not retain an independent');
      // Do not manufacture access dates, authors, or verbatim passages.
      expect(source.accessedAt).toBeUndefined();
      expect(source.lastReviewedAt).toBeUndefined();
      expect(source.supportingPassage).toBeUndefined();
    }
  });

  test('source claim links are generated from canonical compound and interaction sourceIds', () => {
    const semaglutideSource = EVIDENCE_SOURCE_BY_ID['fda-zepbound-pi-2026'];
    expect(semaglutideSource?.supportsClaimIds).toContain('rule-tirz-insulin');
    const compoundSource = EVIDENCE_SOURCE_BY_ID['study-reta-ev-1'];
    expect(compoundSource?.supportsClaimIds).toContain('reta-ev-1');
    for (const source of EVIDENCE_SOURCES) {
      for (const claimId of source.supportsClaimIds ?? []) {
        const isRule = INTERACTION_RULES.some((rule) => rule.id === claimId && rule.sourceIds?.includes(source.id));
        const isEvidenceItem = PEPTIDE_COMPOUNDS.some((compound) =>
          compound.evidenceItems.some((item) => item.id === claimId && item.sourceIds?.includes(source.id))
        );
        expect(isRule || isEvidenceItem).toBe(true);
      }
    }
  });

  test('source provenance fields distinguish recorded metadata from unknown metadata', () => {
    for (const source of EVIDENCE_SOURCES) {
      expect(source.sourceLocation).toEqual(source.sections ?? []);
      expect(source.supportsClaimIds).toBeDefined();
      expect(source.certaintyRationale?.length).toBeGreaterThan(30);
      expect(source.verificationStatus).toBe('not_independently_verified');
      expect(source.verificationNote).toContain('does not retain an independent');
      expect(source.accessedAt).toBeUndefined();
      expect(source.lastReviewedAt).toBeUndefined();
      expect(source.supportingPassage).toBeUndefined();
    }
  });

  test('source claim links resolve to canonical compound and interaction sourceIds', () => {
    expect(EVIDENCE_SOURCE_BY_ID['fda-zepbound-pi-2026']?.supportsClaimIds).toContain('rule-tirz-insulin');
    expect(EVIDENCE_SOURCE_BY_ID['study-reta-ev-1']?.supportsClaimIds).toContain('reta-ev-1');
    for (const source of EVIDENCE_SOURCES) {
      for (const claimId of source.supportsClaimIds ?? []) {
        const isRule = INTERACTION_RULES.some((rule) => rule.id === claimId && rule.sourceIds?.includes(source.id));
        const isEvidenceItem = PEPTIDE_COMPOUNDS.some((compound) =>
          compound.evidenceItems.some((item) => item.id === claimId && item.sourceIds?.includes(source.id))
        );
        expect(isRule || isEvidenceItem).toBe(true);
      }
    }
  });

  test('all interaction rules declare an explicit evidence basis', () => {
    expect(INTERACTION_RULES).toHaveLength(66);
    for (const rule of INTERACTION_RULES) {
      expect(rule.evidenceBasis).toBeDefined();
      expect(VALID_BASES.has(rule.evidenceBasis!)).toBe(true);
    }
  });

  test('all source references on interaction rules resolve', () => {
    for (const rule of INTERACTION_RULES) {
      for (const sourceId of rule.sourceIds ?? []) {
        expect(EVIDENCE_SOURCE_BY_ID[sourceId]).toBeDefined();
      }
      if (rule.evidenceBasis) expect(VALID_BASES.has(rule.evidenceBasis)).toBe(true);
    }
  });

  test('mechanistic and no-evidence records cannot masquerade as direct label evidence', () => {
    const rule = (id: string) => INTERACTION_RULES.find((item) => item.id === id)!;
    expect(rule('rule-tesa-serm').evidenceBasis).toBe('mechanistic_extrapolation');
    expect(rule('rule-reta-insulin').evidenceBasis).toBe('no_direct_evidence');
    expect(rule('rule-cagri-insulin').evidenceBasis).toBe('class_context');
    expect(rule('rule-oxy-ddavp').evidenceBasis).toBe('class_context');
    expect(rule('rule-ddavp-renal').evidenceBasis).toBe('formulation_specific_label');
  });

  test('investigational regulatory advisories carry jurisdiction-scoped FDA context', () => {
    const result = evaluateSafetyProfile(['semax'], [], []);
    const advisory = result.findings.find((item) => item.id === 'inv-regulatory-semax');
    expect(advisory?.evidenceBasis).toBe('regulatory_context');
    expect(advisory?.sourceIds).toEqual(['fda-compounded-drugs-general-2026', 'fda-pcac-semax-review-2026']);
    expect(EVIDENCE_SOURCE_BY_ID['fda-compounded-drugs-general-2026']?.jurisdiction).toBe('US');
    expect(EVIDENCE_SOURCE_BY_ID['fda-compounded-drugs-general-2026']?.applicabilityNote).toContain('does not determine product registration');
    expect(EVIDENCE_SOURCE_BY_ID['fda-pcac-semax-review-2026']?.applicabilityNote).toContain('not a determination of marketing authorisation');
  });

  test('screening results preserve source links and evidence basis for the UI', () => {
    const result = evaluateSafetyProfile(['tirzepatide'], ['insulin_sulfonylurea'], []);
    const finding = result.findings.find((item) => item.id === 'rule-tirz-insulin');
    expect(finding?.evidenceBasis).toBe('direct_label');
    expect(finding?.sourceIds).toEqual(['fda-zepbound-pi-2026']);
  });

  test('every mapped direct-label rule links to at least one source record', () => {
    for (const rule of INTERACTION_RULES.filter((item) =>
      item.evidenceBasis === 'direct_label' || item.evidenceBasis === 'formulation_specific_label'
    )) {
      expect((rule.sourceIds ?? []).length).toBeGreaterThan(0);
    }
  });

  test('all compound evidence items resolve to structured source records', () => {
    const items = PEPTIDE_COMPOUNDS.flatMap((compound) => compound.evidenceItems);
    expect(PEPTIDE_COMPOUNDS).toHaveLength(29);
    expect(items).toHaveLength(31);
    for (const item of items) {
      expect(item.sourceIds?.length).toBeGreaterThan(0);
      expect(item.sourceIds?.every((id) => Boolean(EVIDENCE_SOURCE_BY_ID[id]))).toBe(true);
    }
  });

  test('unsupported interaction claims remain explicitly unlinked rather than borrowing irrelevant sources', () => {
    const intentionallyUnlinked = INTERACTION_RULES.filter((rule) => (rule.sourceIds ?? []).length === 0);
    expect(intentionallyUnlinked.map((rule) => rule.id).sort()).toEqual(['rule-semax-bp', 'rule-tb500-cancer']);
    for (const rule of intentionallyUnlinked) expect(rule.evidenceBasis).toBe('no_direct_evidence');
  });

  test('all seven formal contraindication rules resolve to current product-label sources', () => {
    const contraindications = INTERACTION_RULES.filter((rule) => rule.severity === 'contraindicated');
    expect(contraindications).toHaveLength(7);
    for (const rule of contraindications) {
      expect(rule.evidenceBasis === 'direct_label' || rule.evidenceBasis === 'formulation_specific_label').toBe(true);
      expect(rule.sourceIds?.length).toBeGreaterThan(0);
      expect(rule.sourceIds?.every((id) => EVIDENCE_SOURCE_BY_ID[id]?.sourceType === 'regulatory_label')).toBe(true);
    }
  });

  test('prior-pancreatitis records do not claim an unsupported label contraindication', () => {
    for (const id of ['rule-sema-pancreatitis', 'rule-tirz-pancreatitis', 'rule-dula-pancreatitis']) {
      const rule = INTERACTION_RULES.find((item) => item.id === id)!;
      expect(rule.evidenceBasis).toBe('no_direct_evidence');
      expect(rule.title.toLowerCase()).toContain('prior-history');
      expect(rule.mechanism.toLowerCase()).not.toContain('alternative therapies are generally preferred');
    }
    expect(EVIDENCE_SOURCE_BY_ID['fda-trulicity-label-change-2025']?.sourceType).toBe('regulatory_correspondence');
  });
});
