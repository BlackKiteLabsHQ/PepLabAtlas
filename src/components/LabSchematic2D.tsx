import React from 'react';
import { BODY_SYSTEM_META } from '../data/peptides';
import { useTheme } from '../hooks/useTheme';
import type { BodySystemId, PeptideCompound } from '../types/peptide';
import type { LabViewMode } from './LabViewport3D';

interface LabSchematic2DProps {
  compound: PeptideCompound;
  mode: LabViewMode;
}

export const LabSchematic2D: React.FC<LabSchematic2DProps> = ({ compound, mode }) => {
  const { isDark } = useTheme();
  const activeSystems = new Set<BodySystemId>(compound.targetSystems);

  const canvasBg = isDark ? '#0B101B' : '#FFFFFF';
  const canvasStroke = isDark ? '#1E293B' : '#CBD5E1';
  const primaryInk = isDark ? '#F1F5F9' : '#0F172A';
  const mutedInk = isDark ? '#94A3B8' : '#475569';
  const backboneStroke = isDark ? '#06B6D4' : '#0E7490';
  const torsoFill = isDark ? '#0F172A' : '#E2E8F0';
  const torsoStroke = isDark ? '#334155' : '#94A3B8';
  const inactiveNodeFill = isDark ? '#334155' : '#94A3B8';

  if (mode === 'molecule') {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-100 dark:bg-[#07090E]">
        <svg viewBox="0 0 640 320" className="w-full max-w-2xl" role="img" aria-label={`2D peptide structure schematic for ${compound.name}`}>
          <rect x="12" y="12" width="616" height="296" rx="12" fill={canvasBg} stroke={canvasStroke} />
          <path
            d="M 60 160 C 120 60, 180 260, 240 160 C 300 60, 360 260, 420 160 C 480 60, 540 220, 580 160"
            fill="none"
            stroke={backboneStroke}
            strokeWidth="5"
            strokeLinecap="round"
          />
          {compound.structureProfile.motifSegments.map((seg, idx) => {
            const cx = 130 + idx * 185;
            const cy = idx % 2 === 0 ? 110 : 210;
            return (
              <g key={seg.name}>
                <circle cx={cx} cy={cy} r="14" fill={seg.colorHex} />
                <text x={cx} y={cy + 34} textAnchor="middle" fill={primaryInk} fontSize="11" fontWeight="600">
                  {seg.name}
                </text>
                <text x={cx} y={cy + 50} textAnchor="middle" fill={mutedInk} fontSize="10" fontFamily="monospace">
                  {seg.residueRange}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="mt-3 text-xs font-mono-tabular text-slate-600 dark:text-[#94A3B8] text-center max-w-xl break-all">
          {compound.structureProfile.sequenceSnippet}
        </p>
      </div>
    );
  }

  if (mode === 'bodymap') {
    const systems: { id: BodySystemId; cx: number; cy: number }[] = [
      { id: 'hypothalamus_cns', cx: 320, cy: 56 },
      { id: 'endocrine_pituitary', cx: 320, cy: 96 },
      { id: 'vascular_endothelium', cx: 245, cy: 155 },
      { id: 'gi_pancreas', cx: 350, cy: 195 },
      { id: 'musculoskeletal', cx: 430, cy: 155 },
    ];
    return (
      <div className="w-full h-full flex items-center justify-center p-6 bg-slate-100 dark:bg-[#07090E]">
        <svg viewBox="0 0 640 340" className="w-full max-w-2xl" role="img" aria-label={`2D body system target map for ${compound.name}`}>
          <rect x="12" y="12" width="616" height="316" rx="12" fill={canvasBg} stroke={canvasStroke} />
          <path
            d="M320 28 C345 28 356 48 356 72 C356 96 340 108 380 124 C420 140 436 178 430 220 L405 225 L395 295 L245 295 L235 225 L210 220 C204 178 220 140 260 124 C300 108 284 96 284 72 C284 48 295 28 320 28 Z"
            fill={torsoFill}
            stroke={torsoStroke}
            strokeWidth="2"
          />
          {systems.map((sys) => {
            const active = activeSystems.has(sys.id);
            const meta = BODY_SYSTEM_META[sys.id];
            return (
              <g key={sys.id}>
                <circle
                  cx={sys.cx}
                  cy={sys.cy}
                  r={active ? 16 : 9}
                  fill={active ? meta.colorHex : inactiveNodeFill}
                  opacity={active ? 0.95 : 0.5}
                />
                {active && (
                  <text
                    x={sys.cx > 320 ? sys.cx + 24 : sys.cx - 24}
                    y={sys.cy + 4}
                    textAnchor={sys.cx > 320 ? 'start' : 'end'}
                    fill={primaryInk}
                    fontSize="11"
                    fontWeight="600"
                  >
                    {meta.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center p-6 bg-slate-100 dark:bg-[#07090E] overflow-y-auto">
      <div className="w-full max-w-2xl bg-white dark:bg-[#0B101B] border border-slate-200 dark:border-[#1E293B] rounded-xl p-6 space-y-4">
        <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
          24-Hour Nutrient &amp; GI-Tolerance Timing Schematic — {compound.name}
        </h4>
        <div className="space-y-3">
          {compound.nutritionGuidance.timelineWindows.map((win) => (
            <div
              key={win.hourLabel}
              className="flex items-start gap-4 border-t border-slate-200 dark:border-[#1E293B] pt-3 first:border-t-0 first:pt-0"
            >
              <span className="font-mono-tabular text-xs font-semibold text-cyan-700 dark:text-cyan-400 w-14 shrink-0 pt-0.5">
                {win.hourLabel}
              </span>
              <div className="space-y-0.5">
                <div className="text-sm font-medium text-slate-900 dark:text-[#F1F5F9]">{win.phase}</div>
                <div className="text-xs text-slate-600 dark:text-[#94A3B8]">{win.guidance}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
