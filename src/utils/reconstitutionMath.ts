export type MassUnit = 'mg' | 'mcg';
export type VolumeUnit = 'mL' | 'uL';
export type SyringePresetId = 'u100_03' | 'u100_05' | 'u100_10' | 'u40_10' | 'pipette_1000';
export type SolverMode = 'forward' | 'reverse';

export interface SyringePreset {
  id: SyringePresetId;
  label: string;
  shortLabel: string;
  scaleType: 'u100' | 'u40' | 'volumetric';
  capacityMl: number;
  unitsPerMl: number;
  maxUnits: number;
  tickStepUnits: number;
  majorTickUnits: number;
  unitLabel: string;
}

export const SYRINGE_PRESETS: Record<SyringePresetId, SyringePreset> = {
  u100_03: {
    id: 'u100_03',
    label: '0.3 mL U-100 Syringe (30 units · 0.5 U ticks)',
    shortLabel: '0.3 mL (30 U)',
    scaleType: 'u100',
    capacityMl: 0.3,
    unitsPerMl: 100,
    maxUnits: 30,
    tickStepUnits: 0.5,
    majorTickUnits: 5,
    unitLabel: 'U-100 units',
  },
  u100_05: {
    id: 'u100_05',
    label: '0.5 mL U-100 Syringe (50 units · 1 U ticks)',
    shortLabel: '0.5 mL (50 U)',
    scaleType: 'u100',
    capacityMl: 0.5,
    unitsPerMl: 100,
    maxUnits: 50,
    tickStepUnits: 1,
    majorTickUnits: 10,
    unitLabel: 'U-100 units',
  },
  u100_10: {
    id: 'u100_10',
    label: '1.0 mL U-100 Syringe (100 units · 2 U ticks)',
    shortLabel: '1.0 mL (100 U)',
    scaleType: 'u100',
    capacityMl: 1.0,
    unitsPerMl: 100,
    maxUnits: 100,
    tickStepUnits: 2,
    majorTickUnits: 10,
    unitLabel: 'U-100 units',
  },
  u40_10: {
    id: 'u40_10',
    label: '1.0 mL U-40 Scale (40 units · 1 U ticks)',
    shortLabel: '1.0 mL (U-40)',
    scaleType: 'u40',
    capacityMl: 1.0,
    unitsPerMl: 40,
    maxUnits: 40,
    tickStepUnits: 1,
    majorTickUnits: 5,
    unitLabel: 'U-40 units',
  },
  pipette_1000: {
    id: 'pipette_1000',
    label: 'Bench Micropipette (up to 1,000 µL / 1.0 mL)',
    shortLabel: 'Micropipette (1000 µL)',
    scaleType: 'volumetric',
    capacityMl: 1.0,
    unitsPerMl: 1000,
    maxUnits: 1000,
    tickStepUnits: 10,
    majorTickUnits: 100,
    unitLabel: 'µL',
  },
};

export interface ForwardCalcInput {
  vialMassValue: number;
  vialMassUnit: MassUnit;
  purityPercent: number; // 1–100 (net peptide content / HPLC correction)
  diluentValue: number;
  diluentUnit: VolumeUnit;
  targetDoseValue: number;
  targetDoseUnit: MassUnit;
  molecularWeightDa?: number | null;
  syringePresetId: SyringePresetId;
}

export interface ReverseCalcInput {
  vialMassValue: number;
  vialMassUnit: MassUnit;
  purityPercent: number;
  targetDoseValue: number;
  targetDoseUnit: MassUnit;
  desiredDrawUnits: number; // in the selected syringe preset's units (or µL for micropipette)
  molecularWeightDa?: number | null;
  syringePresetId: SyringePresetId;
}

export interface CalculationWarning {
  id: string;
  level: 'error' | 'caution';
  title: string;
  detail: string;
}

export interface DoseReferenceRow {
  doseMcg: number;
  volumeMl: number;
  volumeUl: number;
  syringeUnits: number;
  dosesPerVial: number;
  isTarget: boolean;
  fitsSyringe: boolean;
}

export interface SerialDilutionPlan {
  neededBecause: string;
  stockTransferMl: number;
  stockTransferUl: number;
  secondaryDiluentMl: number;
  secondaryTotalMl: number;
  secondaryConcentrationMcgPerMl: number;
  finalDrawMl: number;
  finalDrawUnits: number;
}

export interface ReconstitutionResult {
  valid: boolean;
  errorMessage?: string;
  nominalVialMcg: number;
  effectiveVialMcg: number;
  purityPercent: number;
  diluentMl: number;
  diluentUl: number;
  targetDoseMcg: number;
  concentrationMcgPerMl: number;
  concentrationMgPerMl: number;
  concentrationMcgPerUl: number;
  concentrationMcgPerU100Unit: number;
  molarityMicromolar: number | null;
  doseMolesNanomol: number | null;
  drawMl: number;
  drawUl: number;
  syringeUnits: number;
  nearestTickUnits: number;
  tickRoundingErrorPercent: number;
  dosesPerVial: number;
  remainderMcg: number;
  warnings: CalculationWarning[];
  referenceRows: DoseReferenceRow[];
  serialDilution: SerialDilutionPlan | null;
}

export function toMcg(value: number, unit: MassUnit): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  return unit === 'mg' ? value * 1000 : value;
}

export function toMl(value: number, unit: VolumeUnit): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  return unit === 'uL' ? value / 1000 : value;
}

export function formatPrecision(val: number, maxDecimals = 2): string {
  if (!Number.isFinite(val)) return '0';
  const rounded = Number(val.toFixed(maxDecimals));
  if (Math.abs(rounded) >= 1000) {
    return rounded.toLocaleString(undefined, { maximumFractionDigits: maxDecimals });
  }
  return rounded.toString();
}

function buildCoreResult(params: {
  nominalVialMcg: number;
  purityPercent: number;
  diluentMl: number;
  targetDoseMcg: number;
  molecularWeightDa?: number | null;
  syringePresetId: SyringePresetId;
}): ReconstitutionResult {
  const { nominalVialMcg, purityPercent, diluentMl, targetDoseMcg, molecularWeightDa, syringePresetId } = params;
  const preset = SYRINGE_PRESETS[syringePresetId];

  const safePurity = Math.min(100, Math.max(10, Number.isFinite(purityPercent) ? purityPercent : 100));
  const effectiveVialMcg = nominalVialMcg * (safePurity / 100);
  const diluentUl = diluentMl * 1000;

  const concentrationMcgPerMl = effectiveVialMcg / diluentMl;
  const concentrationMgPerMl = concentrationMcgPerMl / 1000;
  const concentrationMcgPerUl = concentrationMcgPerMl / 1000;
  const concentrationMcgPerU100Unit = concentrationMcgPerMl / 100;

  // Molarity (µM) = (mg/mL * 1000 g/L? Wait: mg/mL = g/L!) -> M = (g/L) / MW (g/mol), so µM = ((mg/mL) / MW) * 1e6
  const validMw =
    molecularWeightDa != null && Number.isFinite(molecularWeightDa) && molecularWeightDa > 0
      ? molecularWeightDa
      : null;
  const molarityMicromolar = validMw ? (concentrationMgPerMl / validMw) * 1_000_000 : null;
  // Target dose in nanomoles: (mcg * 1e-6 g) / MW (g/mol) * 1e9 = (mcg / MW) * 1000 nmol
  const doseMolesNanomol = validMw ? (targetDoseMcg / validMw) * 1000 : null;

  const drawMl = targetDoseMcg / concentrationMcgPerMl;
  const drawUl = drawMl * 1000;
  const syringeUnits = drawMl * preset.unitsPerMl;

  const nearestTickUnits = Math.round(syringeUnits / preset.tickStepUnits) * preset.tickStepUnits;
  const tickRoundingErrorPercent =
    syringeUnits > 0 ? (Math.abs(nearestTickUnits - syringeUnits) / syringeUnits) * 100 : 0;

  const exactDoses = effectiveVialMcg / targetDoseMcg;
  const wholeDoses = Math.floor(exactDoses + 1e-9);
  const remainderMcg = Math.max(0, effectiveVialMcg - wholeDoses * targetDoseMcg);

  const warnings: CalculationWarning[] = [];

  if (targetDoseMcg > effectiveVialMcg) {
    warnings.push({
      id: 'dose-exceeds-vial',
      level: 'error',
      title: 'Target dose exceeds effective vial mass',
      detail: `Requested ${formatPrecision(targetDoseMcg, 1)} µg exceeds the ${formatPrecision(effectiveVialMcg, 1)} µg available in this vial.`,
    });
  }

  if (drawMl > preset.capacityMl + 1e-9) {
    warnings.push({
      id: 'exceeds-syringe',
      level: 'error',
      title: `Draw volume exceeds ${preset.shortLabel} capacity`,
      detail: `Calculated draw (${formatPrecision(drawMl, 3)} mL / ${formatPrecision(syringeUnits, 1)} ${preset.unitLabel}) exceeds the ${preset.capacityMl} mL barrel. Select a larger capacity syringe or decrease diluent volume.`,
    });
  }

  if (preset.scaleType !== 'volumetric' && syringeUnits < 5 && syringeUnits > 0) {
    warnings.push({
      id: 'low-draw-volume',
      level: 'caution',
      title: 'Low-volume syringe draw (< 5 units)',
      detail: `Drawing ${formatPrecision(syringeUnits, 2)} ${preset.unitLabel} (${formatPrecision(drawUl, 1)} µL) carries elevated dead-space and meniscus reading error. Consider adding more diluent, switching to a 0.3 mL (0.5 U tick) syringe, or using the 2-step serial dilution below.`,
    });
  } else if (preset.scaleType === 'volumetric' && drawUl < 5 && drawUl > 0) {
    warnings.push({
      id: 'low-pipette-volume',
      level: 'caution',
      title: 'Sub-5 µL pipette transfer',
      detail: `Transferring ${formatPrecision(drawUl, 2)} µL may require a calibrated P10/P2.5 pipette or an intermediate serial dilution for reproducible bench precision.`,
    });
  }

  if (diluentMl > 3.0 && diluentMl <= 10.0) {
    warnings.push({
      id: 'vial-headspace-3ml',
      level: 'caution',
      title: 'Volume exceeds standard 3 mL vial headspace',
      detail: `${formatPrecision(diluentMl, 2)} mL requires a 5 mL or 10 mL vial (standard 2–3 mL lyophilized vials hold at most ~3.0 mL safely without over-pressurization).`,
    });
  } else if (diluentMl > 10.0) {
    warnings.push({
      id: 'vial-headspace-10ml',
      level: 'error',
      title: 'Exceeds standard 10 mL peptide vial capacity',
      detail: `${formatPrecision(diluentMl, 2)} mL cannot fit in standard 3 mL or 10 mL peptide vials; perform reconstitution into a sterile larger vessel or use a 2-step serial dilution.`,
    });
  }

  if (tickRoundingErrorPercent > 5 && preset.scaleType !== 'volumetric') {
    warnings.push({
      id: 'tick-rounding',
      level: 'caution',
      title: 'Between graduation marks',
      detail: `Exact draw (${formatPrecision(syringeUnits, 2)} units) falls between ${preset.tickStepUnits}-unit tick marks; rounding to ${formatPrecision(nearestTickUnits, 1)} units introduces ~${formatPrecision(tickRoundingErrorPercent, 1)}% variance.`,
    });
  }

  // Build quick-reference dose table
  const standardDoses = [50, 100, 200, 250, 500, 1000, 2500, 5000];
  const candidateSet = new Set<number>(
    standardDoses.filter((d) => d <= effectiveVialMcg * 1.05 && d >= effectiveVialMcg / 500)
  );
  candidateSet.add(Number(targetDoseMcg.toFixed(4)));
  const sortedDoses = Array.from(candidateSet).sort((a, b) => a - b).slice(0, 8);

  const referenceRows: DoseReferenceRow[] = sortedDoses.map((d) => {
    const vMl = d / concentrationMcgPerMl;
    return {
      doseMcg: d,
      volumeMl: vMl,
      volumeUl: vMl * 1000,
      syringeUnits: vMl * preset.unitsPerMl,
      dosesPerVial: effectiveVialMcg / d,
      isTarget: Math.abs(d - targetDoseMcg) < 1e-6,
      fitsSyringe: vMl <= preset.capacityMl + 1e-9,
    };
  });

  // 2-Step Serial Dilution Suggestion when draw is very small (< 5 U on syringe or < 5 uL on pipette)
  let serialDilution: SerialDilutionPlan | null = null;
  const needsSerial =
    (preset.scaleType !== 'volumetric' && syringeUnits < 5 && syringeUnits > 0) ||
    (preset.scaleType === 'volumetric' && drawUl < 5 && drawUl > 0);

  if (needsSerial) {
    // Goal: create an intermediate working stock diluted 10x so final draw = 10 * original draw (capped reasonably)
    const dilutionFactor = 10;
    const stockTransferMl = 0.2; // 200 uL aliquot from primary stock
    const secondaryDiluentMl = stockTransferMl * (dilutionFactor - 1); // 1.8 mL diluent -> 2.0 mL total
    const secondaryTotalMl = stockTransferMl + secondaryDiluentMl;
    const secondaryConcentrationMcgPerMl = concentrationMcgPerMl / dilutionFactor;
    const finalDrawMl = targetDoseMcg / secondaryConcentrationMcgPerMl;
    const finalDrawUnits = finalDrawMl * preset.unitsPerMl;

    if (finalDrawMl > preset.capacityMl + 1e-9) {
      warnings.push({
        id: 'serial-exceeds-syringe',
        level: 'error',
        title: `Serial-dilution draw exceeds ${preset.shortLabel} capacity`,
        detail: `The suggested working-stock draw (${formatPrecision(finalDrawMl, 3)} mL / ${formatPrecision(finalDrawUnits, 1)} ${preset.unitLabel}) exceeds the selected instrument capacity of ${preset.capacityMl} mL. This result must not be used with the selected instrument.`,
      });
    }

    serialDilution = {
      neededBecause: `Primary draw of ${formatPrecision(drawUl, 1)} µL is below optimal volumetric accuracy; a 1:10 working dilution scales the draw 10×.`,
      stockTransferMl,
      stockTransferUl: stockTransferMl * 1000,
      secondaryDiluentMl,
      secondaryTotalMl,
      secondaryConcentrationMcgPerMl,
      finalDrawMl,
      finalDrawUnits,
    };
  }

  const blockingWarning = warnings.find((warning) => warning.level === 'error');

  return {
    valid: !blockingWarning,
    ...(blockingWarning ? { errorMessage: blockingWarning.detail } : {}),
    nominalVialMcg,
    effectiveVialMcg,
    purityPercent: safePurity,
    diluentMl,
    diluentUl,
    targetDoseMcg,
    concentrationMcgPerMl,
    concentrationMgPerMl,
    concentrationMcgPerUl,
    concentrationMcgPerU100Unit,
    molarityMicromolar,
    doseMolesNanomol,
    drawMl,
    drawUl,
    syringeUnits,
    nearestTickUnits,
    tickRoundingErrorPercent,
    dosesPerVial: exactDoses,
    remainderMcg,
    warnings,
    referenceRows,
    serialDilution,
  };
}

export function calculateForwardReconstitution(input: ForwardCalcInput): ReconstitutionResult {
  const nominalVialMcg = toMcg(input.vialMassValue, input.vialMassUnit);
  const diluentMl = toMl(input.diluentValue, input.diluentUnit);
  const targetDoseMcg = toMcg(input.targetDoseValue, input.targetDoseUnit);

  if (nominalVialMcg <= 0 || diluentMl <= 0 || targetDoseMcg <= 0) {
    return {
      valid: false,
      errorMessage: 'Enter positive values for vial mass, diluent volume, and target dose.',
      nominalVialMcg,
      effectiveVialMcg: 0,
      purityPercent: input.purityPercent,
      diluentMl,
      diluentUl: 0,
      targetDoseMcg,
      concentrationMcgPerMl: 0,
      concentrationMgPerMl: 0,
      concentrationMcgPerUl: 0,
      concentrationMcgPerU100Unit: 0,
      molarityMicromolar: null,
      doseMolesNanomol: null,
      drawMl: 0,
      drawUl: 0,
      syringeUnits: 0,
      nearestTickUnits: 0,
      tickRoundingErrorPercent: 0,
      dosesPerVial: 0,
      remainderMcg: 0,
      warnings: [],
      referenceRows: [],
      serialDilution: null,
    };
  }

  return buildCoreResult({
    nominalVialMcg,
    purityPercent: input.purityPercent,
    diluentMl,
    targetDoseMcg,
    molecularWeightDa: input.molecularWeightDa,
    syringePresetId: input.syringePresetId,
  });
}

export function calculateReverseReconstitution(input: ReverseCalcInput): ReconstitutionResult {
  const nominalVialMcg = toMcg(input.vialMassValue, input.vialMassUnit);
  const targetDoseMcg = toMcg(input.targetDoseValue, input.targetDoseUnit);
  const preset = SYRINGE_PRESETS[input.syringePresetId];
  const desiredDrawMl =
    Number.isFinite(input.desiredDrawUnits) && input.desiredDrawUnits > 0
      ? input.desiredDrawUnits / preset.unitsPerMl
      : 0;

  if (nominalVialMcg <= 0 || targetDoseMcg <= 0 || desiredDrawMl <= 0) {
    return {
      valid: false,
      errorMessage: 'Enter positive values for vial mass, target dose, and desired draw volume.',
      nominalVialMcg,
      effectiveVialMcg: 0,
      purityPercent: input.purityPercent,
      diluentMl: 0,
      diluentUl: 0,
      targetDoseMcg,
      concentrationMcgPerMl: 0,
      concentrationMgPerMl: 0,
      concentrationMcgPerUl: 0,
      concentrationMcgPerU100Unit: 0,
      molarityMicromolar: null,
      doseMolesNanomol: null,
      drawMl: 0,
      drawUl: 0,
      syringeUnits: 0,
      nearestTickUnits: 0,
      tickRoundingErrorPercent: 0,
      dosesPerVial: 0,
      remainderMcg: 0,
      warnings: [],
      referenceRows: [],
      serialDilution: null,
    };
  }

  const safePurity = Math.min(100, Math.max(10, Number.isFinite(input.purityPercent) ? input.purityPercent : 100));
  const effectiveVialMcg = nominalVialMcg * (safePurity / 100);
  // Required concentration = targetDoseMcg / desiredDrawMl
  // Required diluentMl = effectiveVialMcg / requiredConcentration = (effectiveVialMcg / targetDoseMcg) * desiredDrawMl
  const requiredDiluentMl = (effectiveVialMcg / targetDoseMcg) * desiredDrawMl;

  return buildCoreResult({
    nominalVialMcg,
    purityPercent: safePurity,
    diluentMl: requiredDiluentMl,
    targetDoseMcg,
    molecularWeightDa: input.molecularWeightDa,
    syringePresetId: input.syringePresetId,
  });
}
