import { describe, expect, test } from 'bun:test';
import { INTERACTION_RULES, PEPTIDE_COMPOUNDS } from '../src/data/peptides';
import { evaluateStackProfile, evaluateSynergyPair } from '../src/rules/synergyMatrixEngine';

describe('synergy classification evidence boundaries', () => {
  test('does not infer combination compatibility from two individually approved products', () => {
    const semaglutide = PEPTIDE_COMPOUNDS.find((compound) => compound.id === 'semaglutide');
    const tesamorelin = PEPTIDE_COMPOUNDS.find((compound) => compound.id === 'tesamorelin');
    expect(semaglutide).toBeDefined();
    expect(tesamorelin).toBeDefined();
    const result = evaluateSynergyPair(semaglutide!, tesamorelin!);
    expect(result.tier).toBe('insufficient_combination_evidence');
    expect(result.tierLabel).toContain('Insufficient');
  });

  test('classifies shared primary receptors as pharmacodynamic overlap', () => {
    let overlappingPair: ReturnType<typeof evaluateSynergyPair> | undefined;
    for (let i = 0; i < PEPTIDE_COMPOUNDS.length && !overlappingPair; i++) {
      for (let j = i + 1; j < PEPTIDE_COMPOUNDS.length; j++) {
        const result = evaluateSynergyPair(PEPTIDE_COMPOUNDS[i], PEPTIDE_COMPOUNDS[j]);
        if (result.sharedReceptors.length > 0 && result.matchedRuleSeverity !== 'contraindicated') {
          overlappingPair = result;
          break;
        }
      }
    }
    expect(overlappingPair).toBeDefined();
    expect(overlappingPair!.sharedReceptors.length).toBeGreaterThan(0);
    expect(overlappingPair!.tier).toBe('redundant_antagonistic');
  });

  test('does not mislabel class-overlap combinations as formal contraindications', () => {
    const rule = INTERACTION_RULES.find((candidate) => candidate.id === 'rule-sema-tirz');
    expect(rule).toBeDefined();
    expect(rule!.severity).toBe('major');
    const semaglutide = PEPTIDE_COMPOUNDS.find((compound) => compound.id === 'semaglutide');
    const tirzepatide = PEPTIDE_COMPOUNDS.find((compound) => compound.id === 'tirzepatide');
    expect(semaglutide).toBeDefined();
    expect(tirzepatide).toBeDefined();
    const forward = evaluateSynergyPair(semaglutide!, tirzepatide!);
    const reverse = evaluateSynergyPair(tirzepatide!, semaglutide!);
    expect(forward.matchedRuleSeverity).toBe('major');
    expect(forward.tier).toBe('redundant_antagonistic');
    expect(reverse.tier).toBe(forward.tier);
    expect(INTERACTION_RULES.some((candidate) => candidate.type === 'compound_compound' && candidate.severity === 'contraindicated')).toBe(false);
    expect(INTERACTION_RULES.find((candidate) => candidate.id === 'rule-sema-mtc')?.severity).toBe('contraindicated');
  });

  test('keeps pair classification symmetric across the catalogue', () => {
    for (let i = 0; i < PEPTIDE_COMPOUNDS.length; i++) {
      for (let j = i + 1; j < PEPTIDE_COMPOUNDS.length; j++) {
        const forward = evaluateSynergyPair(PEPTIDE_COMPOUNDS[i], PEPTIDE_COMPOUNDS[j]);
        const reverse = evaluateSynergyPair(PEPTIDE_COMPOUNDS[j], PEPTIDE_COMPOUNDS[i]);
        expect(forward.tier).toBe(reverse.tier);
      }
    }
  });

  test('deduplicates stack inputs and reports all unique pair combinations', () => {
    const result = evaluateStackProfile(['semaglutide', 'liraglutide', 'semaglutide']);
    expect(result.pairs).toHaveLength(1);
    expect(result.pairs[0].compoundA.id).not.toBe(result.pairs[0].compoundB.id);
    expect(result.overallTier).toBe(result.pairs[0].tier);
  });

  test('retains a deterministic caution flag instead of inferring clinical complementarity', () => {
    const semaglutide = PEPTIDE_COMPOUNDS.find((compound) => compound.id === 'semaglutide');
    const cagrilintide = PEPTIDE_COMPOUNDS.find((compound) => compound.id === 'cagrilintide');
    expect(semaglutide).toBeDefined();
    expect(cagrilintide).toBeDefined();
    expect(evaluateSynergyPair(semaglutide!, cagrilintide!).tier).toBe('caution_overlap');
  });
});
