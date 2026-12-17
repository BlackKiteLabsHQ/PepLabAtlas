import { describe, expect, test } from 'bun:test';
import { estimateSupportiveTargets } from '../src/data/nutritionGuidanceData';

describe('nutrition reference estimates', () => {
  test('returns bounded planning estimates for supported goals', () => {
    for (const goal of ['metabolic_health', 'tissue_recovery', 'longevity_science', 'clinician_prep'] as const) {
      const result = estimateSupportiveTargets(75, goal);
      expect(Number.isFinite(result.proteinGrams)).toBe(true);
      expect(result.proteinGrams).toBeGreaterThanOrEqual(45);
      expect(result.proteinGrams).toBeLessThanOrEqual(300);
      expect(result.hydrationLiters).toBeGreaterThanOrEqual(1.5);
      expect(result.hydrationLiters).toBeLessThanOrEqual(5);
    }
  });

  test('rejects non-finite and non-positive body weights', () => {
    for (const weight of [0, -1, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
      expect(() => estimateSupportiveTargets(weight, 'metabolic_health')).toThrow(RangeError);
    }
  });
});
