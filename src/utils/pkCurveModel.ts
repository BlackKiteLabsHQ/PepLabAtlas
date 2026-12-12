import type { PeptideCompound } from '../types/peptide';

export type PkHorizonId = '24h' | '48h' | '7d' | '28d';
export type PkDosingRegimenMode = 'single_dose' | 'repeated_steady_state';
export type PkScaleMode = 'linear' | 'log';

export interface CompoundPkParameters {
  compoundId: string;
  halfLifeHours: number;
  tmaxHours: number;
  defaultIntervalHours: number;
  defaultCadenceLabel: string;
  isPreclinicalOrEstimated: boolean;
  downstreamNote: string;
}

export interface PkChartSeriesMeta {
  compound: PeptideCompound;
  dataKey: string;
  color: string;
  strokeDasharray?: string;
  params: CompoundPkParameters;
  accumulationRatio: number;
  peakPercent: number;
  endResidualPercent: number;
}

export interface PkSimulationPoint {
  timeHours: number;
  timeLabel: string;
  [compoundKey: string]: number | string;
}

export interface PkSimulationResult {
  points: PkSimulationPoint[];
  series: PkChartSeriesMeta[];
  horizonHours: number;
  overlapPercentageOfWindow: number;
  peakSimultaneousCount: number;
  synchronyNote: string;
}

export const PK_CURVE_PALETTE: { light: string; dark: string; dash?: string }[] = [
  { light: '#0E7490', dark: '#22D3EE' }, // Cyan
  { light: '#047857', dark: '#34D399' }, // Emerald
  { light: '#B45309', dark: '#FBBF24', dash: '6 3' }, // Amber dashed
  { light: '#6D28D9', dark: '#A78BFA' }, // Violet
  { light: '#BE123C', dark: '#FB7185', dash: '4 3' }, // Rose dashed
  { light: '#0369A1', dark: '#38BDF8', dash: '2 2' }, // Sky dotted
];

export const PK_HORIZON_META: Record<
  PkHorizonId,
  { label: string; hours: number; stepCount: number; unitLabel: string }
> = {
  '24h': { label: '24 Hours', hours: 24, stepCount: 96, unitLabel: 'Hours' },
  '48h': { label: '48 Hours', hours: 48, stepCount: 96, unitLabel: 'Hours' },
  '7d': { label: '7-Day Cycle', hours: 168, stepCount: 112, unitLabel: 'Days' },
  '28d': { label: '28-Day Steady State', hours: 672, stepCount: 112, unitLabel: 'Days' },
};

const COMPOUND_PK_TABLE: Record<string, CompoundPkParameters> = {
  semaglutide: {
    compoundId: 'semaglutide',
    halfLifeHours: 165,
    tmaxHours: 48,
    defaultIntervalHours: 168,
    defaultCadenceLabel: 'q7d (Weekly)',
    isPreclinicalOrEstimated: false,
    downstreamNote: 'Albumin-bound C18 diacid yields ~4–5 wk steady-state accumulation.',
  },
  tirzepatide: {
    compoundId: 'tirzepatide',
    halfLifeHours: 116,
    tmaxHours: 36,
    defaultIntervalHours: 168,
    defaultCadenceLabel: 'q7d (Weekly)',
    isPreclinicalOrEstimated: false,
    downstreamNote: 'Dual GIPR/GLP-1R albumin binding accumulates ~1.7x at steady state.',
  },
  liraglutide: {
    compoundId: 'liraglutide',
    halfLifeHours: 13,
    tmaxHours: 11,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'q24h (Daily)',
    isPreclinicalOrEstimated: false,
    downstreamNote: 'C16 palmitoyl heptamer depot reaches steady state within ~3 days.',
  },
  dulaglutide: {
    compoundId: 'dulaglutide',
    halfLifeHours: 120,
    tmaxHours: 48,
    defaultIntervalHours: 168,
    defaultCadenceLabel: 'q7d (Weekly)',
    isPreclinicalOrEstimated: false,
    downstreamNote: 'IgG4-Fc fusion (~60 kDa) sustains smooth weekly plasma exposure.',
  },
  retatrutide: {
    compoundId: 'retatrutide',
    halfLifeHours: 144,
    tmaxHours: 36,
    defaultIntervalHours: 168,
    defaultCadenceLabel: 'q7d (Weekly)',
    isPreclinicalOrEstimated: false,
    downstreamNote: 'C20 diacid moiety supports weekly dosing with ~2x steady-state buildup.',
  },
  cagrilintide: {
    compoundId: 'cagrilintide',
    halfLifeHours: 175,
    tmaxHours: 48,
    defaultIntervalHours: 168,
    defaultCadenceLabel: 'q7d (Weekly)',
    isPreclinicalOrEstimated: false,
    downstreamNote: 'Slow ~7–8 day clearance closely mirrors semaglutide weekly kinetics.',
  },
  tesamorelin: {
    compoundId: 'tesamorelin',
    halfLifeHours: 0.53,
    tmaxHours: 0.18,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'q24h (Daily Pulse)',
    isPreclinicalOrEstimated: false,
    downstreamNote: 'Parent peptide clears in <1 h, while downstream IGF-1 elevation lasts 24+ h.',
  },
  bremelanotide: {
    compoundId: 'bremelanotide',
    halfLifeHours: 2.7,
    tmaxHours: 1.0,
    defaultIntervalHours: 72,
    defaultCadenceLabel: 'PRN / q72h',
    isPreclinicalOrEstimated: false,
    downstreamNote: 'Cyclic lactam bridge resists peptidases; no multi-day accumulation.',
  },
  bpc157: {
    compoundId: 'bpc157',
    halfLifeHours: 0.45,
    tmaxHours: 0.25,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'q24h (Preclinical Est.)',
    isPreclinicalOrEstimated: true,
    downstreamNote: 'Illustrative curve from rodent PK (<30 min plasma); human PK unestablished.',
  },
  tb500: {
    compoundId: 'tb500',
    halfLifeHours: 1.2,
    tmaxHours: 0.4,
    defaultIntervalHours: 84,
    defaultCadenceLabel: '2x/wk (Preclinical Est.)',
    isPreclinicalOrEstimated: true,
    downstreamNote: 'Short linear fragments hydrolyze rapidly; human PK uncharacterized.',
  },
  cjc1295: {
    compoundId: 'cjc1295',
    halfLifeHours: 0.5,
    tmaxHours: 0.25,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'q24h (Mod GRF 1-29)',
    isPreclinicalOrEstimated: true,
    downstreamNote: 'Modeled for non-DAC Mod GRF 1-29 (~30 min); discontinued DAC variant is 6–8 d.',
  },
  sermorelin: {
    compoundId: 'sermorelin',
    halfLifeHours: 0.2,
    tmaxHours: 0.12,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'q24h (Daily Pulse)',
    isPreclinicalOrEstimated: false,
    downstreamNote: 'Rapid DPP-4 cleavage clears plasma peptide within ~1 hour.',
  },
  ipamorelin: {
    compoundId: 'ipamorelin',
    halfLifeHours: 2.0,
    tmaxHours: 0.5,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'q24h (Early PK)',
    isPreclinicalOrEstimated: false,
    downstreamNote: 'Terminal ~2 h half-life produces brief GH pulse with complete daily washout.',
  },
  aod9604: {
    compoundId: 'aod9604',
    halfLifeHours: 0.35,
    tmaxHours: 0.2,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'q24h (Historical Trial)',
    isPreclinicalOrEstimated: true,
    downstreamNote: 'Very rapid proteolysis (<30 min plasma) without IGF-1 elevation.',
  },
  ghk_cu: {
    compoundId: 'ghk_cu',
    halfLifeHours: 0.35,
    tmaxHours: 0.2,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'q24h (Estimated)',
    isPreclinicalOrEstimated: true,
    downstreamNote: 'Free plasma tripeptide cleaves in <30 min; topical/local kinetics differ.',
  },
  mots_c: {
    compoundId: 'mots_c',
    halfLifeHours: 0.45,
    tmaxHours: 0.25,
    defaultIntervalHours: 72,
    defaultCadenceLabel: 'q72h (Preclinical Est.)',
    isPreclinicalOrEstimated: true,
    downstreamNote: 'Human exogenous PK unpublished; curve reflects short linear peptide class.',
  },
  thymosin_alpha_1: {
    compoundId: 'thymosin_alpha_1',
    halfLifeHours: 2.0,
    tmaxHours: 1.3,
    defaultIntervalHours: 84,
    defaultCadenceLabel: '2x/wk (Clinical)',
    isPreclinicalOrEstimated: false,
    downstreamNote: 'Plasma peptide clears in hours while dendritic/T-cell priming persists days.',
  },
  ll37: {
    compoundId: 'll37',
    halfLifeHours: 0.6,
    tmaxHours: 0.3,
    defaultIntervalHours: 48,
    defaultCadenceLabel: 'q48h (Preclinical Est.)',
    isPreclinicalOrEstimated: true,
    downstreamNote: 'Rapid serum lipoprotein binding & proteolysis limit free circulating half-life.',
  },
  kpv: {
    compoundId: 'kpv',
    halfLifeHours: 0.3,
    tmaxHours: 0.2,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'q24h (Preclinical Est.)',
    isPreclinicalOrEstimated: true,
    downstreamNote: 'Plasma clearance takes minutes; PepT1 epithelial uptake is intracellular.',
  },
  selank: {
    compoundId: 'selank',
    halfLifeHours: 0.25,
    tmaxHours: 0.15,
    defaultIntervalHours: 12,
    defaultCadenceLabel: 'q12h (Intranasal)',
    isPreclinicalOrEstimated: true,
    downstreamNote: 'Cleaved rapidly in plasma; central neuropeptide effects outlast serum level.',
  },
  semax: {
    compoundId: 'semax',
    halfLifeHours: 0.25,
    tmaxHours: 0.15,
    defaultIntervalHours: 12,
    defaultCadenceLabel: 'q12h (Intranasal)',
    isPreclinicalOrEstimated: true,
    downstreamNote: 'Pro-Gly-Pro cap slows mucosal hydrolysis relative to native ACTH(4-10).',
  },
  epitalon: {
    compoundId: 'epitalon',
    halfLifeHours: 0.2,
    tmaxHours: 0.12,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'q24h (Estimated)',
    isPreclinicalOrEstimated: true,
    downstreamNote: 'Formal human PK uncharacterized; tetrapeptide clears in minutes.',
  },
  dsip: {
    compoundId: 'dsip',
    halfLifeHours: 0.2,
    tmaxHours: 0.1,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'q24h (Plasma Est.)',
    isPreclinicalOrEstimated: true,
    downstreamNote: '7–15 min plasma half-life due to rapid aminopeptidase degradation.',
  },
  oxytocin: {
    compoundId: 'oxytocin',
    halfLifeHours: 0.08,
    tmaxHours: 0.05,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'Single / PRN',
    isPreclinicalOrEstimated: false,
    downstreamNote: '3–6 min plasma half-life; cleared immediately unless infused continuously.',
  },
  kisspeptin: {
    compoundId: 'kisspeptin',
    halfLifeHours: 0.47,
    tmaxHours: 0.2,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'q24h (KP-54)',
    isPreclinicalOrEstimated: false,
    downstreamNote: 'Modeled for KP-54 (~28 min t1/2); shorter KP-10 clears in ~4 min.',
  },
  gonadorelin: {
    compoundId: 'gonadorelin',
    halfLifeHours: 0.35,
    tmaxHours: 0.12,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'Pulsatile',
    isPreclinicalOrEstimated: false,
    downstreamNote: 'Brief ~10–40 min terminal elimination preserves physiological gonadotroph pulses.',
  },
  desmopressin: {
    compoundId: 'desmopressin',
    halfLifeHours: 2.6,
    tmaxHours: 1.0,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'q24h (Clinical)',
    isPreclinicalOrEstimated: false,
    downstreamNote: '1.5–3.7 h half-life with normal eGFR; prolonged markedly in renal impairment.',
  },
  octreotide: {
    compoundId: 'octreotide',
    halfLifeHours: 1.8,
    tmaxHours: 0.5,
    defaultIntervalHours: 12,
    defaultCadenceLabel: 'q12h (SC IR)',
    isPreclinicalOrEstimated: false,
    downstreamNote: 'Modeled for immediate-release SC (~1.8 h); IM LAR depot spans weeks.',
  },
  teriparatide: {
    compoundId: 'teriparatide',
    halfLifeHours: 1.0,
    tmaxHours: 0.5,
    defaultIntervalHours: 24,
    defaultCadenceLabel: 'q24h (Daily SC)',
    isPreclinicalOrEstimated: false,
    downstreamNote: 'Transient ~1 h pulse drives intermittent PTH1R bone-anabolic signaling.',
  },
};

export function getCompoundPkParameters(compoundId: string): CompoundPkParameters {
  return (
    COMPOUND_PK_TABLE[compoundId] ?? {
      compoundId,
      halfLifeHours: 1.0,
      tmaxHours: 0.4,
      defaultIntervalHours: 24,
      defaultCadenceLabel: 'q24h (Estimated)',
      isPreclinicalOrEstimated: true,
      downstreamNote: 'Estimated short linear peptide profile.',
    }
  );
}

/**
 * Solve absorption rate constant `ka` numerically from `ke` and `tmax` using Bateman equation:
 * tmax = ln(ka / ke) / (ka - ke)
 */
function solveKaFromTmax(ke: number, tmax: number): number {
  const safeTmax = Math.max(0.03, tmax);
  let low = ke * 1.08;
  let high = Math.max(low * 20, 40 / safeTmax);

  const calcTmax = (kaVal: number) => Math.log(kaVal / ke) / (kaVal - ke);

  for (let i = 0; i < 40; i++) {
    const mid = (low + high) / 2;
    const t = calcTmax(mid);
    if (t > safeTmax) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return (low + high) / 2;
}

/**
 * Evaluate normalized Bateman 1-compartment curve for a single dose administered at t=0,
 * scaled so single-dose peak at Tmax equals 100 (% of single-dose Cmax).
 */
function evalSingleDosePercent(elapsedHours: number, ke: number, ka: number, tmax: number): number {
  if (elapsedHours <= 0) return 0;
  const rawPeak = Math.exp(-ke * tmax) - Math.exp(-ka * tmax);
  if (rawPeak <= 1e-12) return 0;
  const raw = Math.exp(-ke * elapsedHours) - Math.exp(-ka * elapsedHours);
  return Math.max(0, (raw / rawPeak) * 100);
}

function formatTimeAxisLabel(hours: number, horizon: PkHorizonId): string {
  if (horizon === '24h' || horizon === '48h') {
    const rounded = Math.round(hours * 10) / 10;
    return `${rounded}h`;
  }
  const days = Math.round((hours / 24) * 10) / 10;
  return `D${days}`;
}

export function buildStackPkSimulation(
  compounds: PeptideCompound[],
  options: {
    horizon: PkHorizonId;
    regimenMode: PkDosingRegimenMode;
    scaleMode: PkScaleMode;
    isDarkTheme: boolean;
    staggerOffsetsHours?: Record<string, number>;
  }
): PkSimulationResult {
  const meta = PK_HORIZON_META[options.horizon];
  const horizonHours = meta.hours;
  const stepHours = horizonHours / meta.stepCount;

  // Build sorted unique sample timestamps including near-Tmax points for short-acting compounds
  const timeGridSet = new Set<number>();
  for (let i = 0; i <= meta.stepCount; i++) {
    timeGridSet.add(Number((i * stepHours).toFixed(3)));
  }

  const prepared = compounds.map((c, idx) => {
    const params = getCompoundPkParameters(c.id);
    const ke = Math.LN2 / Math.max(0.05, params.halfLifeHours);
    const ka = solveKaFromTmax(ke, params.tmaxHours);
    const offset = options.staggerOffsetsHours?.[c.id] ?? 0;

    // Ensure key peak timestamps are sampled so rapid pulses don't get skipped on wide horizons
    const tPeak = offset + params.tmaxHours;
    if (tPeak >= 0 && tPeak <= horizonHours) {
      timeGridSet.add(Number(tPeak.toFixed(3)));
    }
    if (options.regimenMode === 'repeated_steady_state') {
      for (let doseT = offset; doseT <= horizonHours; doseT += params.defaultIntervalHours) {
        if (doseT >= 0 && doseT <= horizonHours) {
          timeGridSet.add(Number(doseT.toFixed(3)));
        }
        const p = doseT + params.tmaxHours;
        if (p >= 0 && p <= horizonHours) {
          timeGridSet.add(Number(p.toFixed(3)));
        }
      }
    }

    const palette = PK_CURVE_PALETTE[idx % PK_CURVE_PALETTE.length];
    const accumulationRatio =
      options.regimenMode === 'repeated_steady_state'
        ? 1 / (1 - Math.exp(-ke * params.defaultIntervalHours))
        : 1;

    return {
      compound: c,
      dataKey: c.id,
      params,
      ke,
      ka,
      offset,
      color: options.isDarkTheme ? palette.dark : palette.light,
      strokeDasharray: palette.dash,
      accumulationRatio,
    };
  });

  const sortedTimes = Array.from(timeGridSet).sort((a, b) => a - b);
  const floorMin = options.scaleMode === 'log' ? 0.1 : 0;

  let overlapPoints = 0;
  let peakSimultaneousCount = 0;
  const peakTracker = new Map<string, number>();
  const endTracker = new Map<string, number>();

  const points: PkSimulationPoint[] = sortedTimes.map((t) => {
    const row: PkSimulationPoint = {
      timeHours: t,
      timeLabel: formatTimeAxisLabel(t, options.horizon),
    };

    let activeAboveThreshold = 0;

    for (const item of prepared) {
      let totalConc = 0;

      if (options.regimenMode === 'single_dose') {
        totalConc = evalSingleDosePercent(t - item.offset, item.ke, item.ka, item.params.tmaxHours);
      } else {
        // Superposition of doses administered on interval up to current time `t`
        // Cap lookback to 8 half-lives or horizon start
        const interval = item.params.defaultIntervalHours;
        const maxDoses = Math.floor((t - item.offset) / interval);
        const startDoseIdx = Math.max(0, maxDoses - Math.ceil((item.params.halfLifeHours * 8) / interval));
        for (let d = startDoseIdx; d <= maxDoses; d++) {
          const doseTime = item.offset + d * interval;
          totalConc += evalSingleDosePercent(t - doseTime, item.ke, item.ka, item.params.tmaxHours);
        }
      }

      if (totalConc >= 25) {
        activeAboveThreshold += 1;
      }

      const prevPeak = peakTracker.get(item.dataKey) ?? 0;
      if (totalConc > prevPeak) {
        peakTracker.set(item.dataKey, totalConc);
      }
      endTracker.set(item.dataKey, totalConc);

      const plotted = options.scaleMode === 'log' ? Math.max(floorMin, totalConc) : totalConc;
      row[item.dataKey] = Number(plotted.toFixed(2));
    }

    if (activeAboveThreshold >= 2) {
      overlapPoints += 1;
    }
    if (activeAboveThreshold > peakSimultaneousCount) {
      peakSimultaneousCount = activeAboveThreshold;
    }

    return row;
  });

  const overlapPercentageOfWindow =
    points.length > 0 ? Math.round((overlapPoints / points.length) * 100) : 0;

  const series: PkChartSeriesMeta[] = prepared.map((item) => ({
    compound: item.compound,
    dataKey: item.dataKey,
    color: item.color,
    strokeDasharray: item.strokeDasharray,
    params: item.params,
    accumulationRatio: Number(item.accumulationRatio.toFixed(2)),
    peakPercent: Number((peakTracker.get(item.dataKey) ?? 0).toFixed(1)),
    endResidualPercent: Number((endTracker.get(item.dataKey) ?? 0).toFixed(1)),
  }));

  let synchronyNote =
    'Minimal synchronous plasma overlap across the selected window due to rapid short-acting clearance.';
  if (overlapPercentageOfWindow >= 60) {
    synchronyNote =
      'Sustained multi-compound co-exposure across most of this window; evaluate receptor overlap and cumulative clearance load.';
  } else if (overlapPercentageOfWindow >= 20) {
    synchronyNote =
      'Intermittent co-exposure windows where short-acting peaks overlap sustained long-acting plasma plateaus.';
  } else if (peakSimultaneousCount >= 2) {
    synchronyNote =
      'Brief acute peak overlap near initial administration, followed by rapid divergence in systemic persistence.';
  }

  return {
    points,
    series,
    horizonHours,
    overlapPercentageOfWindow,
    peakSimultaneousCount,
    synchronyNote,
  };
}
