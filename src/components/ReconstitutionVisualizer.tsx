import React from 'react';
import { useTheme } from '../hooks/useTheme';
import {
  SYRINGE_PRESETS,
  formatPrecision,
  type ReconstitutionResult,
  type SyringePresetId,
} from '../utils/reconstitutionMath';

interface ReconstitutionVisualizerProps {
  result: ReconstitutionResult;
  syringePresetId: SyringePresetId;
  compoundName: string;
}

export const ReconstitutionVisualizer: React.FC<ReconstitutionVisualizerProps> = ({
  result,
  syringePresetId,
  compoundName,
}) => {
  const { isDark } = useTheme();
  const preset = SYRINGE_PRESETS[syringePresetId];

  const bgCard = isDark ? '#0B101B' : '#F8FAFC';
  const borderStroke = isDark ? '#1E293B' : '#CBD5E1';
  const barrelFill = isDark ? '#07090E' : '#FFFFFF';
  const primaryInk = isDark ? '#F1F5F9' : '#0F172A';
  const mutedInk = isDark ? '#94A3B8' : '#475569';
  const tickStroke = isDark ? '#475569' : '#64748B';
  const majorTickStroke = isDark ? '#CBD5E1' : '#334155';

  const isOverflow = result.valid && result.drawMl > preset.capacityMl + 1e-9;
  const isLowDraw =
    result.valid &&
    ((preset.scaleType !== 'volumetric' && result.syringeUnits < 5 && result.syringeUnits > 0) ||
      (preset.scaleType === 'volumetric' && result.drawUl < 5 && result.drawUl > 0));

  const accentColor = !result.valid
    ? mutedInk
    : isOverflow
      ? isDark
        ? '#FB7185'
        : '#BE123C'
      : isLowDraw
        ? isDark
          ? '#FBBF24'
          : '#B45309'
        : isDark
          ? '#22D3EE'
          : '#0E7490';

  const liquidFill = !result.valid
    ? 'transparent'
    : isOverflow
      ? isDark
        ? 'rgba(244, 63, 94, 0.35)'
        : 'rgba(225, 29, 72, 0.22)'
      : isLowDraw
        ? isDark
          ? 'rgba(245, 158, 11, 0.35)'
          : 'rgba(217, 119, 6, 0.22)'
        : isDark
          ? 'rgba(6, 182, 212, 0.32)'
          : 'rgba(14, 116, 144, 0.2)';

  // Syringe scale geometry (horizontal barrel x=70 to x=550 -> 480px span)
  const scaleStartX = 72;
  const scaleEndX = 552;
  const scaleSpan = scaleEndX - scaleStartX;

  const clampedRatio = result.valid
    ? Math.min(1, Math.max(0, result.syringeUnits / preset.maxUnits))
    : 0;
  const fillWidth = clampedRatio * scaleSpan;
  const markerX = scaleStartX + fillWidth;

  // Build tick marks cleanly without crowding
  const totalSteps = Math.round(preset.maxUnits / preset.tickStepUnits);
  const tickStepForRender = totalSteps > 60 ? preset.majorTickUnits / 5 : preset.tickStepUnits;
  const ticks: { val: number; x: number; isMajor: boolean }[] = [];
  for (let v = 0; v <= preset.maxUnits + 1e-6; v += tickStepForRender) {
    const roundedV = Number(v.toFixed(4));
    const isMajor = Math.abs(roundedV % preset.majorTickUnits) < 1e-4 || roundedV === 0;
    const x = scaleStartX + (roundedV / preset.maxUnits) * scaleSpan;
    ticks.push({ val: roundedV, x, isMajor });
  }

  // Vial fill height (standard 3 mL vial unless > 3 mL, then 10 mL reference)
  const vialRefMaxMl = result.diluentMl > 3 ? 10 : 3;
  const vialFillRatio = result.valid
    ? Math.min(1, Math.max(0.05, result.diluentMl / vialRefMaxMl))
    : 0;
  const vialInteriorHeight = 96;
  const vialFillH = vialFillRatio * vialInteriorHeight;

  return (
    <div className="bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
            Volumetric Draw &amp; Vial Fill Calibration
          </h3>
          <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
            {compoundName} · {preset.label}
          </p>
        </div>
        {result.valid && (
          <div
            className="text-xs font-mono-tabular font-semibold"
            style={{ color: accentColor }}
          >
            {isOverflow
              ? `Exceeds ${preset.maxUnits} ${preset.unitLabel}`
              : `${formatPrecision(result.syringeUnits, 2)} ${preset.unitLabel} (${formatPrecision(result.drawMl, 3)} mL)`}
          </div>
        )}
      </div>

      {/* Syringe Barrel Gauge SVG */}
      <svg
        viewBox="0 0 640 165"
        className="w-full h-auto"
        role="img"
        aria-label={`Calibrated syringe gauge showing ${
          result.valid
            ? `${formatPrecision(result.syringeUnits, 2)} ${preset.unitLabel}`
            : 'no active calculation'
        }`}
      >
        <rect
          x="1"
          y="1"
          width="638"
          height="163"
          rx="10"
          fill={bgCard}
          stroke={borderStroke}
          strokeWidth="1"
        />

        {/* Needle hub & tip on left */}
        <line
          x1="20"
          y1="72"
          x2="48"
          y2="72"
          stroke={mutedInk}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="48"
          y="63"
          width="16"
          height="18"
          rx="2"
          fill={barrelFill}
          stroke={borderStroke}
          strokeWidth="1.5"
        />

        {/* Syringe barrel */}
        <rect
          x="64"
          y="46"
          width="500"
          height="52"
          rx="4"
          fill={barrelFill}
          stroke={borderStroke}
          strokeWidth="1.5"
        />

        {/* Barrel flange */}
        <rect
          x="564"
          y="36"
          width="8"
          height="72"
          rx="2"
          fill={borderStroke}
        />

        {/* Plunger rod */}
        <rect
          x={Math.max(scaleStartX + 4, markerX + 6)}
          y="67"
          width={Math.max(12, 615 - Math.max(scaleStartX + 4, markerX + 6))}
          height="10"
          rx="2"
          fill={isDark ? '#1E293B' : '#CBD5E1'}
        />
        <rect
          x="615"
          y="54"
          width="8"
          height="36"
          rx="2"
          fill={isDark ? '#334155' : '#94A3B8'}
        />

        {/* Liquid column */}
        {result.valid && fillWidth > 0 && (
          <rect
            x={scaleStartX}
            y="48"
            width={fillWidth}
            height="48"
            fill={liquidFill}
          />
        )}

        {/* Plunger rubber stopper at markerX */}
        {result.valid && (
          <g>
            <rect
              x={markerX}
              y="48"
              width="7"
              height="48"
              rx="1"
              fill={accentColor}
            />
            <line
              x1={markerX}
              y1="26"
              x2={markerX}
              y2="46"
              stroke={accentColor}
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <text
              x={Math.min(545, Math.max(85, markerX))}
              y="21"
              textAnchor="middle"
              fill={accentColor}
              fontSize="11"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              {formatPrecision(result.syringeUnits, 2)} {preset.scaleType === 'volumetric' ? 'µL' : 'U'}
            </text>
          </g>
        )}

        {/* Tick Marks */}
        {ticks.map((t) => (
          <g key={t.val}>
            <line
              x1={t.x}
              y1="98"
              x2={t.x}
              y2={t.isMajor ? '114' : '106'}
              stroke={t.isMajor ? majorTickStroke : tickStroke}
              strokeWidth={t.isMajor ? '1.5' : '1'}
            />
            {t.isMajor && (
              <text
                x={t.x}
                y="129"
                textAnchor="middle"
                fill={primaryInk}
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {t.val}
              </text>
            )}
          </g>
        ))}

        {/* Bottom legend */}
        <text
          x="72"
          y="150"
          fill={mutedInk}
          fontSize="10"
          fontFamily="IBM Plex Sans, sans-serif"
        >
          Scale: 0 to {preset.maxUnits} {preset.unitLabel} ({preset.capacityMl} mL total barrel)
        </text>
        <text
          x="564"
          y="150"
          textAnchor="end"
          fill={mutedInk}
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
        >
          1 tick = {preset.tickStepUnits} {preset.scaleType === 'volumetric' ? 'µL' : 'U'}
        </text>
      </svg>

      {/* Compact Vial Fill Reference Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-200 dark:border-[#1E293B]">
        <div className="flex items-center gap-4">
          <svg
            viewBox="0 0 80 128"
            className="w-12 h-20 shrink-0"
            role="img"
            aria-label={`Vial fill indicator for ${formatPrecision(result.diluentMl, 2)} mL`}
          >
            {/* Crimp cap */}
            <rect
              x="24"
              y="6"
              width="32"
              height="12"
              rx="2"
              fill={isDark ? '#334155' : '#94A3B8'}
            />
            {/* Vial neck */}
            <rect
              x="28"
              y="18"
              width="24"
              height="10"
              fill={barrelFill}
              stroke={borderStroke}
              strokeWidth="1.5"
            />
            {/* Vial body */}
            <rect
              x="14"
              y="28"
              width="52"
              height="94"
              rx="6"
              fill={barrelFill}
              stroke={borderStroke}
              strokeWidth="1.5"
            />
            {/* Liquid inside vial */}
            {result.valid && (
              <>
                <rect
                  x="16"
                  y={120 - vialFillH}
                  width="48"
                  height={vialFillH}
                  rx="4"
                  fill={liquidFill}
                />
                <line
                  x1="16"
                  y1={120 - vialFillH}
                  x2="64"
                  y2={120 - vialFillH}
                  stroke={accentColor}
                  strokeWidth="2"
                />
              </>
            )}
          </svg>
          <div className="space-y-1 text-xs">
            <div className="font-medium text-slate-900 dark:text-[#F1F5F9]">
              Reconstituted Vial Stock ({vialRefMaxMl} mL reference vessel)
            </div>
            {result.valid ? (
              <div className="font-mono-tabular text-slate-600 dark:text-[#94A3B8] space-y-0.5">
                <div>
                  Diluent: <span className="text-slate-900 dark:text-[#F1F5F9]">{formatPrecision(result.diluentMl, 2)} mL</span> ({formatPrecision(result.diluentUl, 0)} µL)
                </div>
                <div>
                  Effective Peptide: <span className="text-slate-900 dark:text-[#F1F5F9]">{formatPrecision(result.effectiveVialMcg, 1)} µg</span> ({result.purityPercent}% net content)
                </div>
              </div>
            ) : (
              <div className="text-slate-500 dark:text-[#64748B]">Enter positive values to preview vial fill.</div>
            )}
          </div>
        </div>

        {result.valid && (
          <div className="text-left sm:text-right text-xs font-mono-tabular space-y-0.5">
            <div className="text-slate-600 dark:text-[#94A3B8]">
              Nearest readable tick:{' '}
              <span className="font-semibold text-slate-900 dark:text-[#F1F5F9]">
                {formatPrecision(result.nearestTickUnits, 1)} {preset.scaleType === 'volumetric' ? 'µL' : 'U'}
              </span>
            </div>
            <div className="text-slate-600 dark:text-[#94A3B8]">
              Tick rounding variance:{' '}
              <span
                className={
                  result.tickRoundingErrorPercent > 5
                    ? 'text-amber-700 dark:text-amber-400 font-semibold'
                    : 'text-emerald-700 dark:text-emerald-400 font-semibold'
                }
              >
                ±{formatPrecision(result.tickRoundingErrorPercent, 2)}%
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
