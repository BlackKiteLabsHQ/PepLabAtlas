import { describe, expect, test } from 'bun:test';
import { PEPTIDE_COMPOUNDS } from '../src/data/peptides';
import { evaluateSynergyPair } from '../src/rules/synergyMatrixEngine';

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

  test('retains a deterministic caution flag instead of inferring clinical complementarity', () => {
    const semaglutide = PEPTIDE_COMPOUNDS.find((compound) => compound.id === 'semaglutide');
    const cagrilintide = PEPTIDE_COMPOUNDS.find((compound) => compound.id === 'cagrilintide');
    expect(semaglutide).toBeDefined();
    expect(cagrilintide).toBeDefined();
    expect(evaluateSynergyPair(semaglutide!, cagrilintide!).tier).toBe('caution_overlap');
  });
});
