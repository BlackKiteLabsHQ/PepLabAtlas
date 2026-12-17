import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Activity, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import type { PeptideCompound } from '../types/peptide';
import {
  PK_HORIZON_META,
  buildStackPkSimulation,
  type PkDosingRegimenMode,
  type PkHorizonId,
  type PkScaleMode,
} from '../utils/pkCurveModel';

interface StackPkCurveChartProps {
  compounds: PeptideCompound[];
  onInspectDossier?: (compound: PeptideCompound) => void;
}

const HORIZON_ORDER: PkHorizonId[] = ['24h', '48h', '7d', '28d'];
const STAGGER_OPTIONS = [0, 4, 12, 24];

function formatHoursShort(hours: number): string {
  if (hours < 1) {
    return `${Math.round(hours * 60)} min`;
  }
  if (hours < 24) {
    const rounded = Math.round(hours * 10) / 10;
    return `${rounded} h`;
  }
  const days = Math.round((hours / 24) * 10) / 10;
  return `${days} d (${Math.round(hours)} h)`;
}

export const StackPkCurveChart: React.FC<StackPkCurveChartProps> = ({
  compounds,
  onInspectDossier,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [horizon, setHorizon] = useState<PkHorizonId>('7d');
  const [regimenMode, setRegimenMode] = useState<PkDosingRegimenMode>('repeated_steady_state');
  const [scaleMode, setScaleMode] = useState<PkScaleMode>('linear');
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [staggerOffsets, setStaggerOffsets] = useState<Record<string, number>>({});

  const visibleCompounds = useMemo(() => {
    const active = compounds.filter((c) => !hiddenIds.includes(c.id));
    return active.length > 0 ? active : compounds.slice(0, 1);
  }, [compounds, hiddenIds]);

  const simulation = useMemo(
    () =>
      buildStackPkSimulation(visibleCompounds, {
        horizon,
        regimenMode,
        scaleMode,
        isDarkTheme: isDark,
        staggerOffsetsHours: staggerOffsets,
      }),
    [visibleCompounds, horizon, regimenMode, scaleMode, isDark, staggerOffsets]
  );

  // Full series metadata for legend/table even if temporarily hidden
  const fullSeriesMap = useMemo(() => {
    const allSim = buildStackPkSimulation(compounds, {
      horizon,
      regimenMode,
      scaleMode,
      isDarkTheme: isDark,
      staggerOffsetsHours: staggerOffsets,
    });
    return new Map(allSim.series.map((s) => [s.compound.id, s]));
  }, [compounds, horizon, regimenMode, scaleMode, isDark, staggerOffsets]);

  const toggleCompoundVisibility = (id: string) => {
    setHiddenIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((x) => x !== id);
      }
      // Keep at least 1 compound visible
      if (compounds.length - prev.length <= 1) return prev;
      return [...prev, id];
    });
  };

  const cycleStaggerOffset = (id: string) => {
    setStaggerOffsets((prev) => {
      const current = prev[id] ?? 0;
      const idx = STAGGER_OPTIONS.indexOf(current);
      const next = STAGGER_OPTIONS[(idx + 1) % STAGGER_OPTIONS.length];
      return { ...prev, [id]: next };
    });
  };

  const hasCustomStagger = Object.values(staggerOffsets).some((v) => v > 0);

  const gridStroke = isDark ? '#1E293B' : '#E2E8F0';
  const axisTickColor = isDark ? '#94A3B8' : '#475569';
  const refLineColor = isDark ? '#475569' : '#94A3B8';

  // Build evenly spaced X-axis ticks based on points length
  const xTickValues = useMemo(() => {
    if (horizon === '24h') return [0, 4, 8, 12, 16, 20, 24];
    if (horizon === '48h') return [0, 8, 16, 24, 32, 40, 48];
    if (horizon === '7d') return [0, 24, 48, 72, 96, 120, 144, 168];
    return [0, 96, 168, 264, 336, 432, 504, 600, 672];
  }, [horizon]);

  return (
    <section
      aria-label="Pharmacokinetic plasma concentration curve comparison"
      className="bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-5"
    >
      {/* Chart Header + Horizon / Regimen / Scale Controls */}
      <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-700 dark:text-cyan-400 shrink-0" />
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
              Simulated Plasma Concentration Curve Comparison
            </h2>
          </div>
          <p className="text-xs text-slate-600 dark:text-[#94A3B8] max-w-[74ch]">
            Normalized pharmacokinetic exposure (% of single-dose Cmax) comparing absorption lag (Tmax), elimination half-life (t1/2), and steady-state accumulation across your active cohort.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Horizon Segmented Control */}
          <div
            role="group"
            aria-label="Simulation time horizon"
            className="flex w-full max-w-full sm:w-auto flex-wrap items-center p-0.5 rounded-lg bg-slate-100 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B]"
          >
            {HORIZON_ORDER.map((h) => (
              <button
                key={h}
                type="button"
                aria-pressed={horizon === h}
                onClick={() => setHorizon(h)}
                className={`px-2.5 py-1 text-[11px] font-mono-tabular font-medium rounded-md transition-colors whitespace-normal text-center ${
                  horizon === h
                    ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                }`}
              >
                {PK_HORIZON_META[h].label}
              </button>
            ))}
          </div>

          {/* Dosing Regimen Mode */}
          <div
            role="group"
            aria-label="Dosing regimen simulation mode"
            className="flex w-full max-w-full sm:w-auto flex-wrap items-center p-0.5 rounded-lg bg-slate-100 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B]"
          >
            <button
              type="button"
              aria-pressed={regimenMode === 'single_dose'}
              onClick={() => setRegimenMode('single_dose')}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-normal text-center ${
                regimenMode === 'single_dose'
                  ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
              }`}
            >
              Single Dose
            </button>
            <button
              type="button"
              aria-pressed={regimenMode === 'repeated_steady_state'}
              onClick={() => setRegimenMode('repeated_steady_state')}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-normal text-center ${
                regimenMode === 'repeated_steady_state'
                  ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
              }`}
            >
              Steady-State Cadence
            </button>
          </div>

          {/* Linear vs Log10 Scale */}
          <div
            role="group"
            aria-label="Concentration axis scale"
            className="flex w-full max-w-full sm:w-auto flex-wrap items-center p-0.5 rounded-lg bg-slate-100 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B]"
          >
            <button
              type="button"
              aria-pressed={scaleMode === 'linear'}
              onClick={() => setScaleMode('linear')}
              className={`px-2 py-1 text-[11px] font-mono-tabular font-medium rounded-md transition-colors whitespace-normal text-center ${
                scaleMode === 'linear'
                  ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
              }`}
            >
              Linear
            </button>
            <button
              type="button"
              aria-pressed={scaleMode === 'log'}
              onClick={() => setScaleMode('log')}
              className={`px-2 py-1 text-[11px] font-mono-tabular font-medium rounded-md transition-colors whitespace-normal text-center ${
                scaleMode === 'log'
                  ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
              }`}
            >
              Log10
            </button>
          </div>
        </div>
      </div>

      {/* Synchrony KPI Readout Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-y border-slate-200 dark:border-[#1E293B] py-3.5 text-xs">
        <div className="space-y-0.5">
          <div className="text-slate-500 dark:text-[#64748B]">Peak Simultaneous Stack (&ge;25% Cmax)</div>
          <div className="font-mono-tabular text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
            {simulation.peakSimultaneousCount} / {visibleCompounds.length} compounds
          </div>
        </div>
        <div className="space-y-0.5">
          <div className="text-slate-500 dark:text-[#64748B]">Multi-Compound Co-Exposure Window</div>
          <div className="font-mono-tabular text-lg font-semibold text-cyan-700 dark:text-cyan-400">
            {simulation.overlapPercentageOfWindow}% of {PK_HORIZON_META[horizon].label.toLowerCase()}
          </div>
        </div>
        <div className="space-y-0.5">
          <div className="text-slate-500 dark:text-[#64748B]">Kinetic Overlap Interpretation</div>
          <div className="text-xs text-slate-700 dark:text-[#CBD5E1] leading-snug">
            {simulation.synchronyNote}
          </div>
        </div>
      </div>

      {/* Recharts Plasma Concentration Chart */}
      <div className="w-full h-[320px] sm:h-[350px]" style={{ minWidth: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={simulation.points}
            margin={{ top: 14, right: 16, left: 0, bottom: 8 }}
          >
            <defs>
              {simulation.series.map((s) => (
                <linearGradient
                  key={`grad-${s.dataKey}`}
                  id={`pk-grad-${s.dataKey}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor={s.color} stopOpacity={0.22} />
                  <stop offset="95%" stopColor={s.color} stopOpacity={0.01} />
                </linearGradient>
              ))}
            </defs>

            <CartesianGrid stroke={gridStroke} strokeDasharray="3 3" vertical={false} />

            <XAxis
              dataKey="timeHours"
              type="number"
              domain={[0, simulation.horizonHours]}
              ticks={xTickValues}
              tickFormatter={(val: number) =>
                horizon === '24h' || horizon === '48h'
                  ? `${val}h`
                  : `Day ${Math.round(val / 24)}`
              }
              tick={{ fill: axisTickColor, fontSize: 11, fontFamily: 'monospace' }}
              stroke={gridStroke}
            />

            <YAxis
              scale={scaleMode === 'log' ? 'log' : 'linear'}
              domain={scaleMode === 'log' ? [0.1, 'auto'] : [0, 'auto']}
              allowDataOverflow={scaleMode === 'log'}
              tickFormatter={(val: number) => `${val}%`}
              tick={{ fill: axisTickColor, fontSize: 11, fontFamily: 'monospace' }}
              stroke={gridStroke}
              width={48}
            />

            <ReferenceLine
              y={100}
              stroke={refLineColor}
              strokeDasharray="4 4"
              label={{
                value: '1x Single Cmax (100%)',
                position: 'insideTopRight',
                fill: axisTickColor,
                fontSize: 10,
              }}
            />

            <ReferenceLine
              y={25}
              stroke={refLineColor}
              strokeDasharray="2 3"
              label={{
                value: '25% Co-Exposure Line',
                position: 'insideBottomRight',
                fill: axisTickColor,
                fontSize: 10,
              }}
            />

            <Tooltip
              content={({ active, payload, label }) => {
                if (!active || !payload || payload.length === 0) return null;
                const hours = Number(label ?? 0);
                const timeText =
                  hours < 48
                    ? `t = ${hours.toFixed(1)} hours`
                    : `Day ${(hours / 24).toFixed(1)} (${hours.toFixed(0)} h)`;
                return (
                  <div className="rounded-lg border border-slate-300 dark:border-[#334155] bg-white/95 dark:bg-[#07090E]/95 px-3.5 py-2.5 shadow-md text-xs space-y-1.5 min-w-[220px]">
                    <div className="font-mono-tabular font-semibold text-slate-900 dark:text-[#F1F5F9] border-b border-slate-200 dark:border-[#1E293B] pb-1">
                      {timeText}
                    </div>
                    <div className="space-y-1">
                      {payload.map((entry) => {
                        const s = simulation.series.find((x) => x.dataKey === entry.dataKey);
                        const val = Number(entry.value ?? 0);
                        return (
                          <div
                            key={String(entry.dataKey)}
                            className="flex items-center justify-between gap-4 font-mono-tabular"
                          >
                            <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-[#CBD5E1] truncate max-w-[160px]">
                              <span
                                className="w-2.5 h-0.5 shrink-0 inline-block"
                                style={{ backgroundColor: s?.color ?? entry.color }}
                              />
                              <span className="truncate">{s?.compound.name ?? entry.name}</span>
                            </span>
                            <span className="font-semibold text-slate-900 dark:text-[#F1F5F9]">
                              {val.toFixed(1)}%
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              }}
            />

            {simulation.series.map((s) => (
              <Area
                key={s.dataKey}
                type="monotone"
                dataKey={s.dataKey}
                name={s.compound.name}
                stroke={s.color}
                strokeWidth={2.2}
                strokeDasharray={s.strokeDasharray}
                fillOpacity={1}
                fill={`url(#pk-grad-${s.dataKey})`}
                isAnimationActive={false}
                activeDot={{ r: 4, strokeWidth: 0 }}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Interactive Compound Kinetic Table & Visibility / Stagger Controls */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-slate-900 dark:text-[#F1F5F9]">
            Active Curve Parameters &amp; Timing Offset Controls
          </span>
          {hasCustomStagger && (
            <button
              type="button"
              onClick={() => setStaggerOffsets({})}
              className="inline-flex items-center gap-1 text-xs text-cyan-700 hover:text-cyan-900 dark:text-cyan-400 dark:hover:text-cyan-300"
            >
              <RotateCcw className="w-3 h-3" />
              Reset Timing Offsets
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-[#1E293B] font-mono-tabular text-slate-600 dark:text-[#94A3B8]">
                <th className="py-2 pr-3 font-medium">Series</th>
                <th className="py-2 px-3 font-medium">Modeled t1/2</th>
                <th className="py-2 px-3 font-medium">Tmax</th>
                <th className="py-2 px-3 font-medium">Cadence</th>
                <th className="py-2 px-3 font-medium">Accum. (Rac)</th>
                <th className="py-2 px-3 font-medium">End Level</th>
                <th className="py-2 pl-3 font-medium text-right">Timing Stagger</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B]">
              {compounds.map((c) => {
                const s = fullSeriesMap.get(c.id);
                if (!s) return null;
                const isHidden = hiddenIds.includes(c.id);
                const offset = staggerOffsets[c.id] ?? 0;
                return (
                  <tr
                    key={c.id}
                    className={isHidden ? 'opacity-50' : 'hover:bg-slate-50 dark:hover:bg-[#151C2C]/40'}
                  >
                    <td className="py-2.5 pr-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleCompoundVisibility(c.id)}
                          aria-label={isHidden ? `Show ${c.name} curve` : `Hide ${c.name} curve`}
                          className="p-1 rounded border border-slate-200 dark:border-[#1E293B] text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9]"
                        >
                          {isHidden ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                        </button>
                        <span
                          className="w-4 h-0.5 shrink-0 inline-block"
                          style={{
                            backgroundColor: s.color,
                            borderTop: s.strokeDasharray ? `2px dashed ${s.color}` : undefined,
                          }}
                        />
                        {onInspectDossier ? (
                          <button
                            type="button"
                            onClick={() => onInspectDossier(c)}
                            className="font-medium text-slate-900 dark:text-[#F1F5F9] hover:text-cyan-700 dark:hover:text-cyan-400"
                          >
                            {c.name}
                          </button>
                        ) : (
                          <span className="font-medium text-slate-900 dark:text-[#F1F5F9]">
                            {c.name}
                          </span>
                        )}
                        {s.params.isPreclinicalOrEstimated && (
                          <span className="text-[10px] font-mono-tabular text-amber-700 dark:text-amber-400">
                            (Preclinical Est.)
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-[#64748B] pl-12 max-w-[44ch] truncate">
                        {s.params.downstreamNote}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 font-mono-tabular text-slate-900 dark:text-[#F1F5F9] whitespace-nowrap">
                      {formatHoursShort(s.params.halfLifeHours)}
                    </td>
                    <td className="py-2.5 px-3 font-mono-tabular text-slate-700 dark:text-[#CBD5E1] whitespace-nowrap">
                      {formatHoursShort(s.params.tmaxHours)}
                    </td>
                    <td className="py-2.5 px-3 font-mono-tabular text-slate-700 dark:text-[#CBD5E1] whitespace-nowrap">
                      {regimenMode === 'single_dose' ? 'Single t=0' : s.params.defaultCadenceLabel}
                    </td>
                    <td className="py-2.5 px-3 font-mono-tabular text-slate-900 dark:text-[#F1F5F9] whitespace-nowrap">
                      {s.accumulationRatio.toFixed(2)}×
                    </td>
                    <td className="py-2.5 px-3 font-mono-tabular text-slate-700 dark:text-[#CBD5E1] whitespace-nowrap">
                      {s.endResidualPercent.toFixed(1)}%
                    </td>
                    <td className="py-2.5 pl-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => cycleStaggerOffset(c.id)}
                        className={`px-2 py-1 text-[11px] font-mono-tabular rounded border transition-colors ${
                          offset > 0
                            ? 'border-cyan-600/60 bg-cyan-50 text-cyan-800 dark:border-cyan-500/60 dark:bg-cyan-500/10 dark:text-cyan-300'
                            : 'border-slate-300 dark:border-[#1E293B] text-slate-600 dark:text-[#94A3B8] hover:border-slate-400'
                        }`}
                      >
                        +{offset}h shift
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-[11px] text-slate-500 dark:text-[#64748B] leading-relaxed border-t border-slate-200 dark:border-[#1E293B] pt-3">
        Educational Modeling Note: Curves use a normalized 1-compartment Bateman pharmacokinetic approximation anchored to peer-reviewed human t1/2 and Tmax (or preclinical estimates where flagged). Actual plasma levels depend on formulation, renal/hepatic clearance, body mass, and clinician dosing schedules.
      </p>
    </section>
  );
};
