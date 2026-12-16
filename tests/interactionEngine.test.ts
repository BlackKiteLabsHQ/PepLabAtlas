import { describe, expect, test } from 'bun:test';
import { INTERACTION_RULES } from '../src/data/peptides';
import { evaluateSafetyProfile } from '../src/rules/interactionEngine';

describe('deterministic interaction safety regression coverage', () => {
  test('evaluates representative compound, medication, and condition rules', () => {
    const compoundRule = INTERACTION_RULES.find((rule) => rule.type === 'compound_compound');
    const medicationRule = INTERACTION_RULES.find((rule) => rule.type === 'compound_drug');
    const conditionRule = INTERACTION_RULES.find((rule) => rule.type === 'compound_condition');
    expect(compoundRule).toBeDefined();
    expect(medicationRule).toBeDefined();
    expect(conditionRule).toBeDefined();

    const cases = [
      evaluateSafetyProfile([compoundRule!.compoundId, compoundRule!.targetId], [], []),
      evaluateSafetyProfile([medicationRule!.compoundId], [medicationRule!.targetId], []),
      evaluateSafetyProfile([conditionRule!.compoundId], [], [conditionRule!.targetId]),
    ];
    [compoundRule, medicationRule, conditionRule].forEach((rule, index) => {
      expect(cases[index].findings.some((finding) => finding.id === rule!.id)).toBe(true);
    });
  });

  test('adds a universal contraindication advisory for pregnancy or lactation', () => {
    const result = evaluateSafetyProfile(['semaglutide'], [], ['pregnancy_lactation']);
    expect(result.findings.some((finding) => finding.id === 'preg-universal-semaglutide')).toBe(true);
    expect(result.highestSeverity).toBe('contraindicated');
  });

  test('flags investigational products independently of pairwise interaction rules', () => {
    const result = evaluateSafetyProfile(['bpc157'], [], []);
    expect(result.findings.some((finding) => finding.id === 'inv-regulatory-bpc157')).toBe(true);
    expect(result.highestSeverity).toBe('major');
    expect(result.investigationalSelected.map((compound) => compound.id)).toEqual(['bpc157']);
  });

  test('deduplicates repeated selections and ignores unknown catalogue identifiers', () => {
    const result = evaluateSafetyProfile(
      ['semaglutide', 'semaglutide', 'not-a-real-compound'],
      [],
      ['pregnancy_lactation', 'pregnancy_lactation']
    );
    expect(result.findings.filter((finding) => finding.id === 'preg-universal-semaglutide')).toHaveLength(1);
    expect(result.investigationalSelected).toHaveLength(0);
  });

  test('sorts findings by severity before title for deterministic output', () => {
    const result = evaluateSafetyProfile(['bpc157', 'semaglutide'], [], ['pregnancy_lactation']);
    const ranks = { contraindicated: 4, major: 3, moderate: 2, monitor: 1, none: 0 };
    const actual = result.findings.map((finding) => ranks[finding.severity]);
    expect(actual).toEqual([...actual].sort((a, b) => b - a));
    expect(result.highestSeverity).toBe('contraindicated');
  });
});
