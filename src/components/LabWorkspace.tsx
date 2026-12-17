import React, { Suspense, lazy, useEffect, useState } from 'react';
import {
  Activity,
  Atom,
  ChevronDown,
  ChevronUp,
  Clock,
  Expand,
  Eye,
  RotateCcw,
} from 'lucide-react';
import { BODY_SYSTEM_META, PEPTIDE_COMPOUNDS } from '../data/peptides';
import type { PeptideCompound } from '../types/peptide';
import { LabSchematic2D } from './LabSchematic2D';
import type { LabViewMode } from './LabViewport3D';

const LabViewport3D = lazy(() =>
  import('./LabViewport3D').then((m) => ({ default: m.LabViewport3D }))
);

interface LabWorkspaceProps {
  selectedCompound: PeptideCompound;
  onSelectCompound: (compound: PeptideCompound) => void;
  onOpenDossier: (compound: PeptideCompound) => void;
}

export const LabWorkspace: React.FC<LabWorkspaceProps> = ({
  selectedCompound,
  onSelectCompound,
  onOpenDossier,
}) => {
  const [mode, setMode] = useState<LabViewMode>('molecule');
  const [exploded, setExploded] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [force2D, setForce2D] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const [cameraResetSignal, setCameraResetSignal] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === 'h' &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement)
      ) {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-0 border border-slate-200 dark:border-[#1E293B] rounded-xl overflow-hidden bg-white dark:bg-[#0F141F] min-h-[640px]">
      {/* Left Compound & Parameter Column */}
      <aside className="border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-[#1E293B] p-5 flex flex-col justify-between gap-6 bg-slate-50 dark:bg-[#0F141F]">
        <div className="space-y-5">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
              Spatial Compound Lab
            </h2>
            <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
              Select a compound to inspect structural motifs, receptor target systems, and supportive nutrient windows.
            </p>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="lab-compound-select" className="text-xs font-medium text-slate-600 dark:text-[#94A3B8]">
              Active Specimen
            </label>
            <select
              id="lab-compound-select"
              value={selectedCompound.id}
              onChange={(e) => {
                const found = PEPTIDE_COMPOUNDS.find((c) => c.id === e.target.value);
                if (found) onSelectCompound(found);
              }}
              className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-sm text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
            >
              {PEPTIDE_COMPOUNDS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.regulatoryStatus === 'approved_rx' ? 'Prescription · verify local registration' : c.regulatoryStatus === 'historical_discontinued' ? 'Historical product · discontinued' : 'Investigational'})
                </option>
              ))}
            </select>
          </div>

          {/* Unboxed scientific telemetry summary */}
          <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-200 dark:border-[#1E293B]">
            <div>
              <div className="text-xs text-slate-600 dark:text-[#94A3B8]">Sequence Length</div>
              <div className="font-mono-tabular text-xl font-semibold text-slate-900 dark:text-[#F1F5F9] mt-0.5">
                {selectedCompound.aminoAcidCount}
                <span className="text-xs text-slate-500 dark:text-[#94A3B8] ml-1">aa</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-600 dark:text-[#94A3B8]">Molecular Mass</div>
              <div className="font-mono-tabular text-xl font-semibold text-slate-900 dark:text-[#F1F5F9] mt-0.5">
                {selectedCompound.molecularWeightDa.toFixed(1)}
                <span className="text-xs text-slate-500 dark:text-[#94A3B8] ml-1">Da</span>
              </div>
            </div>
          </div>

          {/* Mode-specific scientific readout */}
          {mode === 'molecule' && (
            <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-[#1E293B]">
              <div className="text-xs font-medium text-slate-900 dark:text-[#F1F5F9]">Functional Motifs</div>
              <div className="space-y-2.5">
                {selectedCompound.structureProfile.motifSegments.map((seg) => (
                  <div key={seg.name} className="space-y-0.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-slate-900 dark:text-[#F1F5F9] flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-sm shrink-0"
                          style={{ backgroundColor: seg.colorHex }}
                        />
                        {seg.name}
                      </span>
                      <span className="font-mono-tabular text-slate-600 dark:text-[#94A3B8]">{seg.residueRange}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-[#94A3B8] leading-relaxed">{seg.role}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {mode === 'bodymap' && (
            <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-[#1E293B]">
              <div className="text-xs font-medium text-slate-900 dark:text-[#F1F5F9]">Target Body Systems</div>
              <div className="space-y-2.5">
                {selectedCompound.targetSystems.map((sysId) => {
                  const meta = BODY_SYSTEM_META[sysId];
                  return (
                    <div key={sysId} className="space-y-0.5">
                      <div className="text-xs font-medium text-slate-900 dark:text-[#F1F5F9] flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-sm shrink-0"
                          style={{ backgroundColor: meta.colorHex }}
                        />
                        {meta.label}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-[#94A3B8] leading-relaxed">{meta.organSummary}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {mode === 'timeline' && (
            <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-[#1E293B]">
              <div className="text-xs font-medium text-slate-900 dark:text-[#F1F5F9]">24-Hour Nutrient Windows</div>
              <div className="space-y-2">
                {selectedCompound.nutritionGuidance.timelineWindows.map((win) => (
                  <div key={win.hourLabel} className="flex items-start gap-2.5 text-xs">
                    <span className="font-mono-tabular font-medium text-cyan-700 dark:text-cyan-400 shrink-0 pt-0.5">
                      {win.hourLabel}
                    </span>
                    <div>
                      <div className="font-medium text-slate-900 dark:text-[#F1F5F9]">{win.phase}</div>
                      <div className="text-slate-600 dark:text-[#94A3B8]">{win.guidance}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-[#1E293B] space-y-2">
          <div className="text-xs text-slate-600 dark:text-[#94A3B8]">
            {selectedCompound.regulatoryStatus === 'approved_rx' ? 'Prescription · verify local registration' : selectedCompound.regulatoryStatus === 'historical_discontinued' ? 'Historical product · discontinued' : 'Investigational / Unapproved'}{' '}
            · Evidence Grade {selectedCompound.evidenceGrade}
          </div>
          <button
            type="button"
            onClick={() => onOpenDossier(selectedCompound)}
            className="w-full py-2 px-4 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#151C2C] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 hover:text-cyan-800 dark:hover:border-cyan-500/60 dark:hover:text-cyan-300 transition-colors"
          >
            Open Full Evidence Dossier
          </button>
        </div>
      </aside>

      {/* Unobstructed Central 3D Viewport Stage */}
      <div className="relative h-[540px] lg:h-[640px] bg-slate-100 dark:bg-[#07090E] overflow-hidden">
        {/* Top-left subtle spec label */}
        <div className="pointer-events-none absolute top-4 left-4 z-10">
          <div className="text-xs font-mono-tabular font-medium text-slate-700 dark:text-[#94A3B8]">
            {selectedCompound.name} ·{' '}
            {mode === 'molecule'
              ? '3D Structural Motif'
              : mode === 'bodymap'
              ? 'Receptor System Map'
              : '24h Nutrient & GI Orbit'}
          </div>
        </div>

        {force2D ? (
          <LabSchematic2D compound={selectedCompound} mode={mode} />
        ) : (
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-[#07090E] text-xs font-mono-tabular text-slate-600 dark:text-[#94A3B8]">
                Initializing 3D WebGL stage...
              </div>
            }
          >
            <LabViewport3D
              compound={selectedCompound}
              mode={mode}
              exploded={exploded}
              cameraResetSignal={cameraResetSignal}
              onWebGLUnavailable={() => setForce2D(true)}
            />
          </Suspense>
        )}

        {/* Collapsible Bottom Control Dock (no backdrop-blur over WebGL) */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center max-w-[94vw]">
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            aria-label={dockCollapsed ? 'Show 3D controls (H)' : 'Hide 3D controls (H)'}
            className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-white dark:bg-[#0F141F] border border-slate-300 dark:border-[#1E293B] text-xs font-medium text-slate-700 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F1F5F9] shadow-sm dark:shadow-none transition-colors whitespace-nowrap"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                Show Controls
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                Hide Controls
              </>
            )}
          </button>

          {!dockCollapsed && (
            <div className="flex flex-wrap items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-[#0F141F] border border-slate-300 dark:border-[#1E293B] shadow-md dark:shadow-none">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B]">
                <button
                  type="button"
                  onClick={() => setMode('molecule')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    mode === 'molecule'
                      ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  <Atom className="w-3.5 h-3.5" />
                  Molecule
                </button>
                <button
                  type="button"
                  onClick={() => setMode('bodymap')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    mode === 'bodymap'
                      ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  <Activity className="w-3.5 h-3.5" />
                  Body Map
                </button>
                <button
                  type="button"
                  onClick={() => setMode('timeline')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    mode === 'timeline'
                      ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  Nutrient Orbit
                </button>
              </div>

              {!force2D && (
                <>
                  <button
                    type="button"
                    onClick={() => setExploded((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                      exploded
                        ? 'border-cyan-600/60 bg-cyan-50 text-cyan-800 dark:border-cyan-500/60 dark:bg-cyan-500/10 dark:text-cyan-300'
                        : 'border-slate-300 bg-slate-50 text-slate-700 hover:text-slate-950 dark:border-[#1E293B] dark:bg-[#07090E] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    <Expand className="w-3.5 h-3.5" />
                    {exploded ? 'Collapse Layers' : 'Explode Layers'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setCameraResetSignal((n) => n + 1)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-slate-50 text-slate-700 hover:text-slate-950 dark:border-[#1E293B] dark:bg-[#07090E] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9] transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset View
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setForce2D((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-slate-50 text-slate-700 hover:text-slate-950 dark:border-[#1E293B] dark:bg-[#07090E] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9] transition-colors whitespace-nowrap shrink-0"
              >
                <Eye className="w-3.5 h-3.5" />
                {force2D ? '3D WebGL' : '2D Schematic'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
