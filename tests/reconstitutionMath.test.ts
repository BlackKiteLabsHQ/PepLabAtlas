import { describe, expect, test } from 'bun:test';
import {
  calculateForwardReconstitution,
  calculateReverseReconstitution,
} from '../src/utils/reconstitutionMath';

describe('reconstitution calculation safety validation', () => {
  const baseInput = {
    vialMassValue: 5,
    vialMassUnit: 'mg' as const,
    purityPercent: 100,
    diluentValue: 2,
    diluentUnit: 'mL' as const,
    targetDoseValue: 100,
    targetDoseUnit: 'mcg' as const,
  };

  test('blocks a serial dilution whose final draw exceeds the selected 0.3 mL syringe', () => {
    const result = calculateForwardReconstitution({ ...baseInput, syringePresetId: 'u100_03' });
    expect(result.serialDilution?.finalDrawUnits).toBeCloseTo(40);
    expect(result.valid).toBe(false);
    expect(result.warnings.some((warning) => warning.id === 'serial-exceeds-syringe')).toBe(true);
  });

  test('accepts a serial dilution that fits a larger 0.5 mL syringe', () => {
    const result = calculateForwardReconstitution({ ...baseInput, syringePresetId: 'u100_05' });
    expect(result.serialDilution?.finalDrawUnits).toBeCloseTo(40);
    expect(result.valid).toBe(true);
    expect(result.warnings.some((warning) => warning.level === 'error')).toBe(false);
  });

  test('accepts a serial draw exactly at the 0.3 mL capacity boundary', () => {
    const result = calculateForwardReconstitution({
      ...baseInput,
      targetDoseValue: 75,
      syringePresetId: 'u100_03',
    });
    expect(result.serialDilution?.finalDrawUnits).toBeCloseTo(30);
    expect(result.valid).toBe(true);
  });

  test('blocks target amounts that exceed effective vial mass', () => {
    const result = calculateForwardReconstitution({
      ...baseInput,
      targetDoseValue: 6000,
      syringePresetId: 'u100_10',
    });
    expect(result.valid).toBe(false);
    expect(result.warnings.some((warning) => warning.id === 'dose-exceeds-vial')).toBe(true);
  });

  test('blocks reverse calculations that exceed the selected syringe capacity', () => {
    const result = calculateReverseReconstitution({
      vialMassValue: 5,
      vialMassUnit: 'mg',
      purityPercent: 100,
      targetDoseValue: 100,
      targetDoseUnit: 'mcg',
      desiredDrawUnits: 40,
      syringePresetId: 'u100_03',
    });
    expect(result.valid).toBe(false);
    expect(result.warnings.some((warning) => warning.id === 'exceeds-syringe')).toBe(true);
  });
  test('validates the U-40 scale using its own 40-unit-per-mL capacity', () => {
    const result = calculateForwardReconstitution({ ...baseInput, syringePresetId: 'u40_10' });
    expect(result.serialDilution?.finalDrawUnits).toBeCloseTo(16);
    expect(result.valid).toBe(true);
  });

  test('supports micropipette units without applying insulin-syringe graduations', () => {
    const result = calculateForwardReconstitution({
      ...baseInput,
      targetDoseValue: 1,
      syringePresetId: 'pipette_1000',
    });
    expect(result.serialDilution?.finalDrawUnits).toBeCloseTo(4);
    expect(result.valid).toBe(true);
  });

  test('rejects zero, negative, and non-finite required inputs', () => {
    for (const vialMassValue of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      const result = calculateForwardReconstitution({
        ...baseInput,
        vialMassValue,
        syringePresetId: 'u100_05',
      });
      expect(result.valid).toBe(false);
      expect(result.concentrationMcgPerMl).toBe(0);
    }
  });

  test('clamps purity to the supported calculation range', () => {
    const belowRange = calculateForwardReconstitution({ ...baseInput, purityPercent: 0, syringePresetId: 'u100_05' });
    const aboveRange = calculateForwardReconstitution({ ...baseInput, purityPercent: 150, syringePresetId: 'u100_05' });
    expect(belowRange.purityPercent).toBe(10);
    expect(belowRange.effectiveVialMcg).toBeCloseTo(500);
    expect(aboveRange.purityPercent).toBe(100);
    expect(aboveRange.effectiveVialMcg).toBeCloseTo(5000);
  });

  test('forward and reverse calculations round-trip for equivalent instrument draws', () => {
    const forward = calculateForwardReconstitution({
      ...baseInput,
      purityPercent: 80,
      targetDoseValue: 200,
      syringePresetId: 'u100_05',
    });
    const reverse = calculateReverseReconstitution({
      vialMassValue: 5,
      vialMassUnit: 'mg',
      purityPercent: 80,
      targetDoseValue: 200,
      targetDoseUnit: 'mcg',
      desiredDrawUnits: forward.syringeUnits,
      syringePresetId: 'u100_05',
    });
    expect(forward.valid).toBe(true);
    expect(reverse.valid).toBe(true);
    expect(reverse.diluentMl).toBeCloseTo(forward.diluentMl);
    expect(reverse.drawMl).toBeCloseTo(forward.drawMl);
    expect(reverse.concentrationMcgPerMl).toBeCloseTo(forward.concentrationMcgPerMl);
  });

  test('calculates molarity and dose amount consistently when molecular weight is supplied', () => {
    const result = calculateForwardReconstitution({
      ...baseInput,
      molecularWeightDa: 1000,
      syringePresetId: 'u100_05',
    });
    expect(result.molarityMicromolar).toBeCloseTo(2500);
    expect(result.doseMolesNanomol).toBeCloseTo(100);
  });

  test('marks reference rows that exceed the selected instrument capacity', () => {
    const result = calculateForwardReconstitution({
      ...baseInput,
      targetDoseValue: 1000,
      syringePresetId: 'u100_03',
    });
    expect(result.referenceRows.some((row) => !row.fitsSyringe)).toBe(true);
  });

  test('produces equivalent results for mg/mL and mcg/uL input combinations', () => {
    const mgMl = calculateForwardReconstitution({ ...baseInput, syringePresetId: 'u100_05' });
    const mcgUl = calculateForwardReconstitution({
      vialMassValue: 5000,
      vialMassUnit: 'mcg',
      purityPercent: 100,
      diluentValue: 2000,
      diluentUnit: 'uL',
      targetDoseValue: 100,
      targetDoseUnit: 'mcg',
      syringePresetId: 'u100_05',
    });
    expect(mcgUl.concentrationMcgPerMl).toBeCloseTo(mgMl.concentrationMcgPerMl);
    expect(mcgUl.drawMl).toBeCloseTo(mgMl.drawMl);
    expect(mcgUl.serialDilution?.finalDrawUnits).toBeCloseTo(mgMl.serialDilution!.finalDrawUnits);
  });

});
