import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  GanttChart,
  Plus,
  RotateCcw,
  Save,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { PEPTIDE_COMPOUNDS } from '../data/peptides';
import type { PeptideCompound } from '../types/peptide';
import {
  CADENCE_LABELS,
  TRACK_COLOR_META,
  WEEKDAY_SHORT,
  buildProtocolScheduleDays,
  formatDateKey,
  generateProtocolCsv,
  generateProtocolIcs,
  getCompoundDisplayName,
  getMondayOfWeek,
  parseLocalDate,
  normalizeResearchTimeline,
  getTrackCyclePhaseForWeek,
  type CadenceType,
  type CycleTrack,
  type ProtocolSchedule,
  type TimeSlotType,
  type TrackColorId,
} from '../utils/cycleScheduler';

interface CycleCalendarWorkspaceProps {
  activeCompoundIds?: string[];
  onInspectDossier?: (compound: PeptideCompound) => void;
  onOpenCalculator?: (compound?: PeptideCompound) => void;
}

const STORAGE_ACTIVE_KEY = 'peptidelab_active_cycle_v1';
const STORAGE_SAVED_LIST_KEY = 'peptidelab_saved_cycles_v1';

const COLOR_ORDER: TrackColorId[] = ['cyan', 'emerald', 'amber', 'sky', 'violet', 'rose'];
const TIME_SLOTS: TimeSlotType[] = ['AM', 'Midday', 'PM', 'Pre-Bed', 'Split AM/PM'];

function getCompoundResearchNotice(compoundId: string): { title: string; message: string; tone: 'amber' | 'blue' } {
  if (compoundId === 'custom') {
    return {
      title: 'Unverified Custom Research Item',
      message: 'Identity, quality, regulatory status, and safety have not been independently verified. Use this timeline for research observation only.',
      tone: 'amber',
    };
  }
  const compound = PEPTIDE_COMPOUNDS.find((item) => item.id === compoundId);
  if (compound?.regulatoryStatus === 'approved_rx') {
    return {
      title: 'Prescription · verify local registration — Research Notice',
      message: 'Regulatory approval applies only to the authorised product, indication, and conditions of use. This planner is for research observation only; verify the information and any proposed use with your doctor or an appropriate specialist.',
      tone: 'blue',
    };
  }
  return {
    title: 'Untested / Investigational Research Item',
    message: 'Investigational / unapproved — safety and efficacy have not been established for approved clinical use. Treat this as untested; appropriate safety evidence and testing are required where applicable. Scheduling is for research observation only.',
    tone: 'amber',
  };
}

function createDefaultProtocol(initialCompoundIds: string[]): ProtocolSchedule {
  const monday = getMondayOfWeek(new Date());
  const firstCompound =
    PEPTIDE_COMPOUNDS.find((c) => c.id === initialCompoundIds[0]) ?? PEPTIDE_COMPOUNDS[0];
  return {
    id: `proto_${Date.now()}`,
    name: 'Research Observation Timeline',
    startDate: formatDateKey(monday),
    totalWeeks: 12,
    tracks: [
      {
        id: 'track_1',
        compoundId: firstCompound.id,
        doseValue: 0,
        doseUnit: 'mcg',
        vialMassMg: 0,
        diluentMl: 0,
        cadence: 'weekly',
        intervalDays: 7,
        weekdays: [1],
        timeSlot: 'AM',
        startWeek: 1,
        onWeeks: 12,
        offWeeks: 0,
        repeatCycle: false,
        colorId: 'cyan',
        titrationSteps: [],
        notes: '',
      },
    ],
    completedEventKeys: [],
    updatedAt: new Date().toISOString(),
  };
}

function loadActiveProtocol(initialCompoundIds: string[]): ProtocolSchedule {
  try {
    const raw = localStorage.getItem(STORAGE_ACTIVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ProtocolSchedule;
      if (parsed && Array.isArray(parsed.tracks) && parsed.tracks.length > 0) {
        return normalizeResearchTimeline(parsed);
      }
    }
  } catch {
    // fallback to default
  }
  return createDefaultProtocol(initialCompoundIds);
}

function loadSavedProtocols(): ProtocolSchedule[] {
  try {
    const raw = localStorage.getItem(STORAGE_SAVED_LIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ProtocolSchedule[]).map(normalizeResearchTimeline) : [];
  } catch {
    return [];
  }
}

function persistActiveProtocol(proto: ProtocolSchedule) {
  try {
    localStorage.setItem(STORAGE_ACTIVE_KEY, JSON.stringify(proto));
  } catch {
    // ignore storage errors
  }
}

export const CycleCalendarWorkspace: React.FC<CycleCalendarWorkspaceProps> = ({
  activeCompoundIds = [],
  onInspectDossier,
  onOpenCalculator,
}) => {
  const [protocol, setProtocol] = useState<ProtocolSchedule>(() =>
    loadActiveProtocol(activeCompoundIds)
  );
  const [savedProtocols, setSavedProtocols] = useState<ProtocolSchedule[]>(() =>
    loadSavedProtocols()
  );

  const [viewMode, setViewMode] = useState<'calendar' | 'timeline'>('calendar');
  const [selectedTrackId, setSelectedTrackId] = useState<string>(
    () => protocol.tracks[0]?.id ?? ''
  );
  const [pageStartWeek, setPageStartWeek] = useState<number>(1);
  const [showAllWeeks, setShowAllWeeks] = useState<boolean>(false);
  const [selectedDateKey, setSelectedDateKey] = useState<string>(protocol.startDate);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const updateProtocol = (updater: (prev: ProtocolSchedule) => ProtocolSchedule) => {
    setProtocol((prev) => {
      const next = { ...updater(prev), updatedAt: new Date().toISOString() };
      persistActiveProtocol(next);
      return next;
    });
  };

  const { days, trackSummaries } = useMemo(
    () => buildProtocolScheduleDays(protocol),
    [protocol]
  );

  // Ensure selectedTrackId stays valid
  const activeTrack = useMemo(
    () => protocol.tracks.find((t) => t.id === selectedTrackId) ?? protocol.tracks[0] ?? null,
    [protocol.tracks, selectedTrackId]
  );

  // Selected day summary
  const selectedDay = useMemo(
    () => days.find((d) => d.dateKey === selectedDateKey) ?? days[0] ?? null,
    [days, selectedDateKey]
  );

  // Group days into weeks (7 days per week)
  const weeks = useMemo(() => {
    const grouped: { weekNumber: number; days: typeof days }[] = [];
    for (let i = 0; i < days.length; i += 7) {
      grouped.push({
        weekNumber: Math.floor(i / 7) + 1,
        days: days.slice(i, i + 7),
      });
    }
    return grouped;
  }, [days]);

  const visibleWeeks = useMemo(() => {
    if (showAllWeeks) return weeks;
    return weeks.filter(
      (w) => w.weekNumber >= pageStartWeek && w.weekNumber < pageStartWeek + 4
    );
  }, [weeks, showAllWeeks, pageStartWeek]);

  const handleAddTrack = () => {
    const usedIds = new Set(protocol.tracks.map((t) => t.compoundId));
    const candidate =
      PEPTIDE_COMPOUNDS.find((c) => !usedIds.has(c.id)) ?? PEPTIDE_COMPOUNDS[0];
    const colorId = COLOR_ORDER[protocol.tracks.length % COLOR_ORDER.length];
    const newTrack: CycleTrack = {
      id: `track_${Date.now()}`,
      compoundId: candidate.id,
      doseValue: 0,
      doseUnit: 'mcg',
      vialMassMg: 0,
      diluentMl: 0,
      cadence: 'weekly',
      intervalDays: 7,
      weekdays: [1],
      timeSlot: 'PM',
      startWeek: 1,
      onWeeks: protocol.totalWeeks,
      offWeeks: 0,
      repeatCycle: false,
      colorId,
      titrationSteps: [],
      notes: '',
    };
    updateProtocol((prev) => ({ ...prev, tracks: [...prev.tracks, newTrack] }));
    setSelectedTrackId(newTrack.id);
  };

  const handleUpdateTrack = (trackId: string, patch: Partial<CycleTrack>) => {
    updateProtocol((prev) => ({
      ...prev,
      tracks: prev.tracks.map((t) => (t.id === trackId ? { ...t, ...patch } : t)),
    }));
  };

  const handleRemoveTrack = (trackId: string) => {
    if (protocol.tracks.length <= 1) return;
    const remaining = protocol.tracks.filter((t) => t.id !== trackId);
    updateProtocol((prev) => ({ ...prev, tracks: remaining }));
    if (selectedTrackId === trackId) {
      setSelectedTrackId(remaining[0]?.id ?? '');
    }
  };

  const handleMoveEvent = (eventKey: string, dateKey: string) => {
    if (!dateKey) return;
    const lastTimelineDate = formatDateKey(
      new Date(parseLocalDate(protocol.startDate).getTime() + (protocol.totalWeeks * 7 - 1) * 86400000)
    );
    if (dateKey < protocol.startDate || dateKey > lastTimelineDate) {
      setStatusNotice('Choose a date within the configured research timeline.');
      return;
    }
    updateProtocol((prev) => {
      const overrides = { ...(prev.eventDateOverrides ?? {}) };
      const originalDateKey = eventKey.split('::')[0];
      if (dateKey === originalDateKey) {
        delete overrides[eventKey];
      } else {
        overrides[eventKey] = dateKey;
      }
      return { ...prev, eventDateOverrides: overrides };
    });
    setSelectedDateKey(dateKey);
    setStatusNotice('Research checkpoint date updated.');
  };

  const handleDeleteEvent = (eventKey: string) => {
    updateProtocol((prev) => {
      const overrides = { ...(prev.eventDateOverrides ?? {}) };
      delete overrides[eventKey];
      return {
        ...prev,
        eventDateOverrides: overrides,
        excludedEventKeys: Array.from(new Set([...(prev.excludedEventKeys ?? []), eventKey])),
        completedEventKeys: prev.completedEventKeys.filter((key) => key !== eventKey),
      };
    });
    setStatusNotice('Research checkpoint removed from this timeline.');
  };

  const handleToggleCompleted = (eventKey: string) => {
    updateProtocol((prev) => {
      const exists = prev.completedEventKeys.includes(eventKey);
      return {
        ...prev,
        completedEventKeys: exists
          ? prev.completedEventKeys.filter((k) => k !== eventKey)
          : [...prev.completedEventKeys, eventKey],
      };
    });
  };

  const handleSaveProtocol = () => {
    const snapshot: ProtocolSchedule = {
      ...protocol,
      id: `saved_${Date.now()}`,
      updatedAt: new Date().toISOString(),
    };
    const next = [snapshot, ...savedProtocols.filter((p) => p.name !== protocol.name)].slice(0, 10);
    setSavedProtocols(next);
    try {
      localStorage.setItem(STORAGE_SAVED_LIST_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    setStatusNotice(`Saved "${protocol.name}" to local device protocols.`);
  };

  const handleExportCsv = () => {
    const csv = generateProtocolCsv(protocol, days);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `research-checkpoints-${protocol.startDate}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusNotice('Exported schedule as CSV.');
  };

  const handleExportIcs = () => {
    const ics = generateProtocolIcs(protocol, days);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `research-checkpoints-${protocol.startDate}.ics`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusNotice('Exported research checkpoint reminders as .ICS. These are not administration reminders.');
  };

  const handleReset = () => {
    const fresh = createDefaultProtocol(activeCompoundIds);
    setProtocol(fresh);
    persistActiveProtocol(fresh);
    setSelectedTrackId(fresh.tracks[0]?.id ?? '');
    setSelectedDateKey(fresh.startDate);
    setPageStartWeek(1);
    setStatusNotice('Reset to default research timeline.');
  };

  const completedSet = useMemo(
    () => new Set(protocol.completedEventKeys),
    [protocol.completedEventKeys]
  );

  return (
    <div className="min-w-0 max-w-full space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-[#1E293B] pb-6">
        <div className="space-y-2">
          <p className="text-xs font-mono-tabular text-cyan-700 dark:text-cyan-400 font-medium">
            Research Observation Timeline
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F1F5F9]">
            Research Observation Calendar
          </h1>
          <p className="text-sm text-slate-600 dark:text-[#94A3B8] max-w-[70ch]">
            Map research observation windows and checkpoints. This workspace does not calculate doses, create administration schedules, or estimate medication supply.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportIcs}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#0F141F] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
            Export Checkpoints (.ICS)
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#0F141F] text-slate-900 dark:text-[#F1F5F9] hover:border-cyan-600 dark:hover:border-cyan-500/60 transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" />
            Export Checkpoints (CSV)
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#1E293B] text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={handleSaveProtocol}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors whitespace-nowrap"
          >
            <Save className="w-3.5 h-3.5" />
            Save Timeline
          </button>
        </div>
      </div>

      {/* Scope Notice */}
      <div className="bg-amber-50/70 dark:bg-[#0F141F] border border-amber-300 dark:border-amber-500/50 rounded-xl p-4 sm:p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
            Research Observation Planning Only
          </h2>
          <p className="text-xs text-slate-700 dark:text-[#CBD5E1] leading-relaxed max-w-[88ch]">
            This tool creates date-based research observation reminders only. It does not model treatment cadence, dosing, titration, reconstitution, or supply. Exported events are not administration reminders or treatment instructions.
          </p>
        </div>
      </div>

      {statusNotice && (
        <div className="bg-cyan-50 dark:bg-[#0F141F] border border-cyan-500/50 rounded-lg px-4 py-2.5 text-xs text-cyan-800 dark:text-cyan-300">
          {statusNotice}
        </div>
      )}

      {/* Research Timeline Configuration */}
      <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 sm:p-5 flex flex-col xl:flex-row xl:items-end justify-between gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
          <div className="space-y-1">
            <label htmlFor="proto-name" className="text-xs text-slate-600 dark:text-[#94A3B8]">
              Research Timeline Title
            </label>
            <input
              id="proto-name"
              type="text"
              maxLength={90}
              value={protocol.name}
              onChange={(e) =>
                updateProtocol((prev) => ({ ...prev, name: e.target.value }))
              }
              className="w-full rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-xs font-medium text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="proto-start" className="text-xs text-slate-600 dark:text-[#94A3B8]">
              Timeline Start Date (Week 1)
            </label>
            <input
              id="proto-start"
              type="date"
              value={protocol.startDate}
              onChange={(e) => {
                const val = e.target.value;
                if (val) {
                  updateProtocol((prev) => ({ ...prev, startDate: val }));
                  setSelectedDateKey(val);
                }
              }}
              className="w-full rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-xs font-mono-tabular text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="proto-weeks" className="text-xs text-slate-600 dark:text-[#94A3B8]">
              Protocol Horizon
            </label>
            <select
              id="proto-weeks"
              value={protocol.totalWeeks}
              onChange={(e) => {
                const wks = Number(e.target.value);
                updateProtocol((prev) => ({ ...prev, totalWeeks: wks }));
                setPageStartWeek(1);
              }}
              className="w-full rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-xs font-mono-tabular text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
            >
              {[4, 8, 12, 16, 20, 24].map((w) => (
                <option key={w} value={w}>
                  {w} Weeks ({w * 7} Days)
                </option>
              ))}
            </select>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Schedule display mode"
          className="flex w-full max-w-full sm:w-auto flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] self-start xl:self-end"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'calendar'}
            onClick={() => setViewMode('calendar')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-normal text-center min-w-0 ${
              viewMode === 'calendar'
                ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            Calendar Grid
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'timeline'}
            onClick={() => setViewMode('timeline')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-normal text-center min-w-0 ${
              viewMode === 'timeline'
                ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-200 dark:ring-0 dark:shadow-none dark:bg-[#151C2C] dark:text-cyan-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
            }`}
          >
            <GanttChart className="w-3.5 h-3.5" />
            Gantt Cycle Timeline
          </button>
        </div>
      </section>

      {/* Main Two-Column Scheduler: Track Builder (Left) + Calendar/Gantt & Day Inspector (Right) */}
      <div className="grid grid-cols-1 xl:grid-cols-[380px_1fr] gap-6 sm:gap-8 items-start">
        {/* LEFT COLUMN: Compound Track Builder */}
        <section className="min-w-0 bg-slate-50 dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
              Research Tracks ({protocol.tracks.length})
            </h2>
            <button
              type="button"
              onClick={handleAddTrack}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Track
            </button>
          </div>

          {/* Track Selector Chips */}
          <div className="space-y-1.5">
            {protocol.tracks.map((t) => {
              const selected = activeTrack?.id === t.id;
              const color = TRACK_COLOR_META[t.colorId];
              return (
                <div
                  key={t.id}
                  className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 transition-colors ${
                    selected
                      ? 'bg-white border-cyan-600 dark:bg-[#07090E] dark:border-cyan-500/70'
                      : 'bg-white/60 border-slate-200 dark:bg-[#07090E]/60 dark:border-[#1E293B]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedTrackId(t.id)}
                    className="flex items-center gap-2.5 min-w-0 flex-1 text-left"
                  >
                    <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${color.dotClass}`} />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 dark:text-[#F1F5F9] truncate">
                        {getCompoundDisplayName(t)}
                      </div>
                      <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-[#64748B] truncate">
                        {CADENCE_LABELS[t.cadence]} · {t.onWeeks}w observation / {t.offWeeks}w gap
                      </div>
                    </div>
                  </button>
                  {protocol.tracks.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveTrack(t.id)}
                      aria-label={`Remove ${getCompoundDisplayName(t)} track`}
                      className="p-1 text-slate-400 hover:text-rose-700 dark:text-[#64748B] dark:hover:text-rose-400 shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Track Editor */}
          {activeTrack && (
            <div className="pt-4 border-t border-slate-200 dark:border-[#1E293B] space-y-4">
              <div className="space-y-1">
                <label htmlFor="track-compound" className="text-xs text-slate-600 dark:text-[#94A3B8]">
                  Compound
                </label>
                <select
                  id="track-compound"
                  value={activeTrack.compoundId}
                  onChange={(e) =>
                    handleUpdateTrack(activeTrack.id, { compoundId: e.target.value })
                  }
                  className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-xs text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500"
                >
                  {PEPTIDE_COMPOUNDS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}{c.regulatoryStatus === 'investigational' ? ' — Investigational / Unapproved' : ' — Prescription · verify local registration'}
                    </option>
                  ))}
                  <option value="custom">Custom Compound</option>
                </select>
              </div>

              {(() => {
                const notice = getCompoundResearchNotice(activeTrack.compoundId);
                const amber = notice.tone === 'amber';
                return (
                  <div
                    role="note"
                    className={'rounded-lg border p-3 text-xs leading-relaxed ' + (amber
                      ? 'border-amber-300 dark:border-amber-500/50 bg-amber-50 dark:bg-amber-500/10 text-amber-900 dark:text-amber-200'
                      : 'border-sky-300 dark:border-sky-500/50 bg-sky-50 dark:bg-sky-500/10 text-sky-900 dark:text-sky-200')}
                  >
                    <div className="font-semibold mb-1">{notice.title}</div>
                    {notice.message}
                  </div>
                );
              })()}

              <div className="space-y-3 rounded-lg border border-slate-200 dark:border-[#1E293B] bg-white/70 dark:bg-[#07090E]/50 p-3">
                <div className="space-y-2">
                  <label htmlFor="track-cadence" className="text-xs font-semibold text-slate-700 dark:text-[#CBD5E1]">
                    Administration Cadence
                  </label>
                  <select
                    id="track-cadence"
                    value={activeTrack.cadence}
                    onChange={(event) => handleUpdateTrack(activeTrack.id, { cadence: event.target.value as CadenceType })}
                    className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-xs text-slate-900 dark:text-[#F1F5F9]"
                  >
                    {(Object.keys(CADENCE_LABELS) as CadenceType[]).map((cadence) => (
                      <option key={cadence} value={cadence}>{CADENCE_LABELS[cadence]}</option>
                    ))}
                  </select>
                  {activeTrack.cadence === 'every_n_days' && (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-slate-600 dark:text-[#94A3B8]">Repeat every</span>
                      <input type="number" min={1} max={30} value={activeTrack.intervalDays}
                        onChange={(event) => handleUpdateTrack(activeTrack.id, { intervalDays: Math.max(1, Number(event.target.value) || 1) })}
                        className="w-16 rounded border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#07090E] px-2 py-1 font-mono-tabular text-slate-900 dark:text-[#F1F5F9]" />
                      <span className="text-slate-600 dark:text-[#94A3B8]">days</span>
                    </div>
                  )}
                  {(activeTrack.cadence === 'days_of_week' || activeTrack.cadence === 'weekly') && (
                    <div className="space-y-1">
                      <span className="text-[11px] text-slate-500 dark:text-[#94A3B8]">
                        {activeTrack.cadence === 'weekly' ? 'Select the observation day' : 'Select observation days'}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {[1, 2, 3, 4, 5, 6, 0].map((weekday) => {
                          const selected = activeTrack.weekdays.includes(weekday);
                          return (
                            <button key={weekday} type="button" aria-pressed={selected}
                              onClick={() => {
                                if (activeTrack.cadence === 'weekly') {
                                  handleUpdateTrack(activeTrack.id, { weekdays: [weekday] });
                                } else {
                                  const next = selected ? activeTrack.weekdays.filter((day) => day !== weekday) : [...activeTrack.weekdays, weekday];
                                  handleUpdateTrack(activeTrack.id, { weekdays: next.length ? next : [weekday] });
                                }
                              }}
                              className={'px-2 py-1 text-[11px] font-medium rounded border transition-colors ' + (selected
                                ? 'bg-cyan-700 border-cyan-700 text-white dark:bg-cyan-500 dark:border-cyan-500 dark:text-slate-950'
                                : 'bg-white border-slate-300 text-slate-600 dark:bg-[#07090E] dark:border-[#1E293B] dark:text-[#94A3B8]')}
                            >
                              {WEEKDAY_SHORT[weekday]}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <label htmlFor="track-slot" className="text-xs text-slate-600 dark:text-[#94A3B8]">Observation Time Window</label>
                  <select id="track-slot" value={activeTrack.timeSlot}
                    onChange={(event) => handleUpdateTrack(activeTrack.id, { timeSlot: event.target.value as TimeSlotType })}
                    className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-xs text-slate-900 dark:text-[#F1F5F9]">
                    {TIME_SLOTS.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
                  </select>
                </div>

                <div className="pt-2 border-t border-slate-200 dark:border-[#1E293B] space-y-2">
                  <div className="text-xs font-semibold text-slate-700 dark:text-[#CBD5E1]">Observation Window Phasing</div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="space-y-1">
                      <label htmlFor="track-start-wk" className="text-[11px] text-slate-600 dark:text-[#94A3B8]">Start Wk</label>
                      <input id="track-start-wk" type="number" min={1} max={protocol.totalWeeks} value={activeTrack.startWeek}
                        onChange={(event) => handleUpdateTrack(activeTrack.id, { startWeek: Math.min(protocol.totalWeeks, Math.max(1, Number(event.target.value) || 1)) })}
                        className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-2.5 py-1.5 text-xs font-mono-tabular text-slate-900 dark:text-[#F1F5F9]" />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="track-on-wks" className="text-[11px] text-slate-600 dark:text-[#94A3B8]">ON Wks</label>
                      <input id="track-on-wks" type="number" min={1} max={24} value={activeTrack.onWeeks}
                        onChange={(event) => handleUpdateTrack(activeTrack.id, { onWeeks: Math.max(1, Number(event.target.value) || 1) })}
                        className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-2.5 py-1.5 text-xs font-mono-tabular text-slate-900 dark:text-[#F1F5F9]" />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="track-off-wks" className="text-[11px] text-slate-600 dark:text-[#94A3B8]">OFF Wks</label>
                      <input id="track-off-wks" type="number" min={0} max={24} value={activeTrack.offWeeks}
                        onChange={(event) => handleUpdateTrack(activeTrack.id, { offWeeks: Math.max(0, Number(event.target.value) || 0) })}
                        className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-2.5 py-1.5 text-xs font-mono-tabular text-slate-900 dark:text-[#F1F5F9]" />
                    </div>
                  </div>
                  <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-[#CBD5E1] cursor-pointer">
                    <input type="checkbox" checked={activeTrack.repeatCycle}
                      onChange={(event) => handleUpdateTrack(activeTrack.id, { repeatCycle: event.target.checked })}
                      className="rounded border-slate-300 accent-cyan-700 dark:accent-cyan-400" />
                    Repeat observation window across the {protocol.totalWeeks}-week horizon
                  </label>
                </div>
              </div>

              {activeTrack.compoundId === 'custom' && (
                <div className="space-y-1">
                  <label htmlFor="track-custom-name" className="text-xs text-slate-600 dark:text-[#94A3B8]">
                    Custom Name
                  </label>
                  <input
                    id="track-custom-name"
                    type="text"
                    maxLength={50}
                    value={activeTrack.customName ?? ''}
                    onChange={(e) =>
                      handleUpdateTrack(activeTrack.id, { customName: e.target.value })
                    }
                    placeholder="e.g., Custom Research Peptide"
                    className="w-full rounded-lg bg-white dark:bg-[#07090E] border border-slate-300 dark:border-[#1E293B] px-3 py-2 text-xs text-slate-900 dark:text-[#F1F5F9]"
                  />
                </div>
              )}

              <div className="rounded-lg border border-amber-300 dark:border-amber-500/40 bg-amber-50/70 dark:bg-amber-500/5 p-3 text-xs text-slate-700 dark:text-slate-300">
                Dose quantities, reconstitution volumes, supply estimates, and titration schedules are intentionally not modelled or exported. Use this workspace only for research observation checkpoints.
              </div>

              {/* Track Color */}
              <div className="pt-2 flex items-center justify-between gap-2">
                <span className="text-xs text-slate-600 dark:text-[#94A3B8]">Track Color</span>
                <div className="flex items-center gap-1.5">
                  {COLOR_ORDER.map((cid) => (
                    <button
                      key={cid}
                      type="button"
                      aria-label={`Set color ${TRACK_COLOR_META[cid].label}`}
                      onClick={() => handleUpdateTrack(activeTrack.id, { colorId: cid })}
                      className={`w-5 h-5 rounded-full ${TRACK_COLOR_META[cid].dotClass} ${
                        activeTrack.colorId === cid
                          ? 'ring-2 ring-offset-2 ring-slate-900 dark:ring-white dark:ring-offset-[#0F141F]'
                          : 'opacity-65 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* RIGHT COLUMN: Calendar Grid OR Gantt Timeline + Selected Day Inspector */}
        <div className="space-y-6 min-w-0">
          {viewMode === 'calendar' ? (
            <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 sm:p-5 space-y-4">
              {/* Pagination Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={showAllWeeks || pageStartWeek <= 1}
                    onClick={() => setPageStartWeek((w) => Math.max(1, w - 4))}
                    aria-label="Previous 4 weeks"
                    className="p-1.5 rounded-lg border border-slate-300 dark:border-[#1E293B] text-slate-700 dark:text-[#CBD5E1] disabled:opacity-40"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono-tabular font-semibold text-slate-900 dark:text-[#F1F5F9]">
                    {showAllWeeks
                      ? `All Weeks (1–${protocol.totalWeeks})`
                      : `Weeks ${pageStartWeek}–${Math.min(protocol.totalWeeks, pageStartWeek + 3)} of ${protocol.totalWeeks}`}
                  </span>
                  <button
                    type="button"
                    disabled={showAllWeeks || pageStartWeek + 4 > protocol.totalWeeks}
                    onClick={() =>
                      setPageStartWeek((w) => Math.min(protocol.totalWeeks, w + 4))
                    }
                    aria-label="Next 4 weeks"
                    className="p-1.5 rounded-lg border border-slate-300 dark:border-[#1E293B] text-slate-700 dark:text-[#CBD5E1] disabled:opacity-40"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAllWeeks((v) => !v)}
                  className="text-xs font-medium text-cyan-700 hover:text-cyan-800 dark:text-cyan-400 dark:hover:text-cyan-300"
                >
                  {showAllWeeks ? 'Paginate (4 Weeks / Page)' : `Show All ${protocol.totalWeeks} Weeks`}
                </button>
              </div>

              {/* Multi-Week Grid */}
              <div className="w-full min-w-0 max-w-full overflow-x-auto">
                <div className="min-w-[700px] space-y-3">
                  {visibleWeeks.map((wk) => (
                    <div
                      key={wk.weekNumber}
                      className="border border-slate-200 dark:border-[#1E293B] rounded-lg overflow-hidden"
                    >
                      <div className="bg-slate-50 dark:bg-[#07090E] border-b border-slate-200 dark:border-[#1E293B] px-3 py-1.5 flex items-center justify-between text-xs font-mono-tabular">
                        <span className="font-semibold text-slate-900 dark:text-[#F1F5F9]">
                          Week {wk.weekNumber}
                        </span>
                        <span className="text-slate-500 dark:text-[#64748B]">
                          {wk.days[0]?.dateKey} → {wk.days[wk.days.length - 1]?.dateKey}
                        </span>
                      </div>
                      <div className="grid grid-cols-7 divide-x divide-slate-200 dark:divide-[#1E293B]">
                        {wk.days.map((day) => {
                          const isSelected = day.dateKey === selectedDay?.dateKey;
                          return (
                            <button
                              key={day.dateKey}
                              type="button"
                              onClick={() => setSelectedDateKey(day.dateKey)}
                              className={`min-h-[104px] p-2 text-left flex flex-col gap-1.5 transition-colors ${
                                isSelected
                                  ? 'bg-cyan-50/70 dark:bg-cyan-500/10 ring-1 ring-inset ring-cyan-600 dark:ring-cyan-400'
                                  : 'bg-white dark:bg-[#0F141F] hover:bg-slate-50 dark:hover:bg-[#151C2C]/40'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-1 text-[11px] font-mono-tabular">
                                <span className="font-semibold text-slate-900 dark:text-[#F1F5F9]">
                                  {WEEKDAY_SHORT[day.weekdayIndex]} {day.dayOfMonth}
                                </span>
                                {day.overlapTier && (
                                  <span
                                    title={day.overlapMessages.join('; ')}
                                    className={
                                      day.overlapTier === 'contraindicated'
                                        ? 'text-rose-700 dark:text-rose-400 font-bold'
                                        : 'text-amber-700 dark:text-amber-400 font-bold'
                                    }
                                  >
                                    ▲
                                  </span>
                                )}
                              </div>

                              <div className="space-y-1 flex-1">
                                {day.events.map((ev) => {
                                  const color = TRACK_COLOR_META[ev.track.colorId];
                                  const done = completedSet.has(ev.eventKey);
                                  return (
                                    <div
                                      key={ev.eventKey}
                                      className={`rounded border px-1.5 py-1 text-[10px] leading-tight space-y-0.5 ${color.chipClass} ${
                                        done ? 'opacity-65' : ''
                                      }`}
                                    >
                                      <div className="flex items-center justify-between gap-1 font-semibold truncate">
                                        <span className="truncate">
                                          {ev.compoundName.split('(')[0].trim()}
                                        </span>
                                        {done && <Check className="w-2.5 h-2.5 shrink-0" />}
                                      </div>
                                      <div className="font-mono-tabular flex items-center justify-between gap-1">
                                        <span>Research checkpoint</span>
                                        <span className="opacity-80">{ev.track.timeSlot}</span>
                                      </div>
                                    </div>
                                  );
                                })}

                                {day.events.length === 0 && day.washoutTracks.length > 0 && (
                                  <div className="text-[10px] font-mono-tabular text-slate-400 dark:text-[#64748B] italic pt-1">
                                    Observation gap
                                  </div>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : (
            /* GANTT CYCLE TIMELINE VIEW */
            <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  Observation / Gap Timeline ({protocol.totalWeeks} Weeks)
                </h2>
                <span className="text-xs text-slate-600 dark:text-[#94A3B8]">
                  Click any week block to inspect daily schedule in Calendar view.
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[11px] font-mono-tabular">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-[#1E293B] text-slate-600 dark:text-[#94A3B8]">
                      <th className="sticky left-0 z-10 bg-white dark:bg-[#0F141F] py-2 pr-4 text-left font-medium min-w-[150px]">
                        Protocol Track
                      </th>
                      {Array.from({ length: protocol.totalWeeks }, (_, idx) => idx + 1).map(
                        (wkNum) => (
                          <th key={wkNum} className="py-2 px-1 text-center font-medium min-w-[46px]">
                            W{wkNum}
                          </th>
                        )
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B]">
                    {protocol.tracks.map((track) => {
                      const color = TRACK_COLOR_META[track.colorId];
                      return (
                        <tr key={track.id}>
                          <th
                            scope="row"
                            className="sticky left-0 z-10 bg-white dark:bg-[#0F141F] py-3 pr-4 text-left font-sans font-semibold text-slate-900 dark:text-[#F1F5F9] whitespace-nowrap"
                          >
                            <div>{getCompoundDisplayName(track)}</div>
                            <div className="text-[10px] font-mono-tabular font-normal text-slate-500 dark:text-[#64748B]">
                              {CADENCE_LABELS[track.cadence]}
                            </div>
                          </th>
                          {Array.from({ length: protocol.totalWeeks }, (_, idx) => idx + 1).map(
                            (wkNum) => {
                              const phase = getTrackCyclePhaseForWeek(track, wkNum);
                              return (
                                <td key={wkNum} className="p-1 text-center">
                                  {phase === 'on' ? (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setPageStartWeek(Math.floor((wkNum - 1) / 4) * 4 + 1);
                                        setShowAllWeeks(false);
                                        const firstDayOfWk = weeks[wkNum - 1]?.days[0]?.dateKey;
                                        if (firstDayOfWk) setSelectedDateKey(firstDayOfWk);
                                        setViewMode('calendar');
                                      }}
                                      title={`Week ${wkNum}: Research observation window`}
                                      className={`w-full py-2 px-1 rounded border text-[10px] font-semibold transition-colors ${color.barClass}`}
                                    >
                                      {'OBS'}
                                    </button>
                                  ) : phase === 'washout' ? (
                                    <div
                                      title={`Week ${wkNum}: Observation gap`}
                                      className="w-full py-2 px-1 rounded border border-dashed border-slate-300 dark:border-[#334155] text-slate-400 dark:text-[#64748B] text-[10px]"
                                    >
                                      GAP
                                    </div>
                                  ) : (
                                    <div className="text-slate-300 dark:text-[#334155]">—</div>
                                  )}
                                </td>
                              );
                            }
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Selected Day Inspector */}
          {selectedDay && (
            <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-[#1E293B] pb-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-700 dark:text-cyan-400" />
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                    Day Detail: {WEEKDAY_SHORT[selectedDay.weekdayIndex]} {selectedDay.dateKey} (Week{' '}
                    {selectedDay.weekNumber})
                  </h3>
                </div>
                <span className="text-xs font-mono-tabular text-slate-500 dark:text-[#64748B]">
                  {selectedDay.events.length} research checkpoint(s)
                </span>
              </div>

              {selectedDay.overlapMessages.length > 0 && (
                <div className="rounded-lg bg-amber-50 dark:bg-amber-500/10 border border-amber-300 dark:border-amber-500/40 p-3 flex items-start gap-2.5 text-xs">
                  <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div className="font-semibold text-amber-900 dark:text-amber-300">
                      Same-Day Research Item Overlap Flag
                    </div>
                    <ul className="text-amber-800 dark:text-amber-200 space-y-0.5">
                      {selectedDay.overlapMessages.map((msg) => (
                        <li key={msg}>{msg}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {selectedDay.events.length === 0 ? (
                <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                  {selectedDay.washoutTracks.length > 0
                    ? `Observation gap (${selectedDay.washoutTracks
                        .map((t) => getCompoundDisplayName(t))
                        .join(', ')} in OFF phase).`
                    : 'No research checkpoints scheduled on this date.'}
                </p>
              ) : (
                <div className="space-y-2.5">
                  {selectedDay.events.map((ev) => {
                    const done = completedSet.has(ev.eventKey);
                    const catalogCompound = PEPTIDE_COMPOUNDS.find(
                      (c) => c.id === ev.track.compoundId
                    );
                    return (
                      <div
                        key={ev.eventKey}
                        className="rounded-lg bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] p-3.5 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="flex items-start gap-3">
                          <button
                            type="button"
                            onClick={() => handleToggleCompleted(ev.eventKey)}
                            aria-label={`Mark ${ev.compoundName} on ${ev.dateKey} completed`}
                            className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                              done
                                ? 'bg-emerald-600 border-emerald-600 text-white dark:bg-emerald-500 dark:border-emerald-500 dark:text-slate-950'
                                : 'border-slate-400 dark:border-[#475569] hover:border-cyan-600'
                            }`}
                          >
                            {done && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </button>

                          <div className="space-y-0.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                                {ev.compoundName}
                              </span>
                              <span className="text-xs font-mono-tabular font-semibold text-cyan-700 dark:text-cyan-400">
                                Research checkpoint
                              </span>
                              <span className="text-xs font-mono-tabular text-slate-500 dark:text-[#64748B]">
                                · {ev.track.timeSlot}
                              </span>
                            </div>
                            <p className={'text-[11px] leading-relaxed ' + (getCompoundResearchNotice(ev.track.compoundId).tone === 'amber'
                              ? 'text-amber-800 dark:text-amber-300'
                              : 'text-sky-800 dark:text-sky-300')}>
                              {getCompoundResearchNotice(ev.track.compoundId).title}: {getCompoundResearchNotice(ev.track.compoundId).message}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <label className="text-[11px] text-slate-500 dark:text-[#94A3B8]">
                            Date
                            <input
                              type="date"
                              aria-label={'Change ' + ev.compoundName + ' checkpoint date'}
                              value={ev.dateKey}
                              min={protocol.startDate}
                              max={formatDateKey(new Date(parseLocalDate(protocol.startDate).getTime() + (protocol.totalWeeks * 7 - 1) * 86400000))}
                              onChange={(event) => handleMoveEvent(ev.eventKey, event.target.value)}
                              className="ml-1 rounded border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#0F141F] px-2 py-1 text-xs text-slate-900 dark:text-[#F1F5F9]"
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => handleDeleteEvent(ev.eventKey)}
                            aria-label={'Delete ' + ev.compoundName + ' checkpoint on ' + ev.dateKey}
                            title="Remove this checkpoint"
                            className="p-1.5 rounded border border-slate-300 dark:border-[#334155] text-slate-500 hover:text-rose-700 hover:border-rose-400 dark:hover:text-rose-400"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          {catalogCompound && onOpenCalculator && (
                            <button
                              type="button"
                              onClick={() => onOpenCalculator(catalogCompound)}
                              className="px-2.5 py-1 text-xs font-medium rounded border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#0F141F] text-slate-800 dark:text-[#CBD5E1] hover:border-cyan-600"
                            >
                              Calculator
                            </button>
                          )}
                          {catalogCompound && onInspectDossier && (
                            <button
                              type="button"
                              onClick={() => onInspectDossier(catalogCompound)}
                              className="px-2.5 py-1 text-xs font-medium rounded border border-slate-300 dark:border-[#1E293B] bg-white dark:bg-[#0F141F] text-slate-800 dark:text-[#CBD5E1] hover:border-cyan-600"
                            >
                              Dossier
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </div>
      </div>

      {/* Bottom Section: Protocol Supply & Vial Estimator + Saved Local Protocols */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-6 sm:gap-8 items-start">
        <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
              Research Checkpoint Summary ({protocol.totalWeeks} Weeks)
            </h2>
            <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
              Counts date-based research checkpoints and observation/gap weeks only. No quantities or supply estimates are calculated.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#1E293B] font-mono-tabular text-slate-600 dark:text-[#94A3B8]">
                  <th className="py-2.5 pr-4 font-medium">Compound</th>
                  <th className="py-2.5 px-3 font-medium">Active / OFF Weeks</th>
                  <th className="py-2.5 px-3 font-medium">Events</th>

                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B] font-mono-tabular">
                {trackSummaries.map((sum) => (
                  <tr key={sum.track.id}>
                    <td className="py-2.5 pr-4 font-sans font-medium text-slate-900 dark:text-[#F1F5F9]">
                      {sum.compoundName}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 dark:text-[#94A3B8]">
                      {sum.activeWeekNumbers.length} observation wk / {sum.washoutWeekNumbers.length} gap wk
                    </td>
                    <td className="py-2.5 px-3 text-slate-900 dark:text-[#F1F5F9]">
                      {sum.totalCheckpoints}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="min-w-0 bg-white dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-5 sm:p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
              Saved Research Timelines (Local Device)
            </h2>
            <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
              Load or manage saved research observation timelines.
            </p>
          </div>
          {savedProtocols.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-[#64748B]">
              No saved research timelines yet. Click &ldquo;Save Timeline&rdquo; at the top right to store the current research timeline.
            </p>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-[#1E293B]">
              {savedProtocols.map((sp) => (
                <div key={sp.id} className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setProtocol(sp);
                      persistActiveProtocol(sp);
                      setSelectedTrackId(sp.tracks[0]?.id ?? '');
                      setSelectedDateKey(sp.startDate);
                      setPageStartWeek(1);
                      setStatusNotice(`Loaded "${sp.name}".`);
                    }}
                    className="text-left min-w-0 flex-1 group"
                  >
                    <div className="text-xs font-medium text-slate-900 dark:text-[#F1F5F9] group-hover:text-cyan-700 dark:group-hover:text-cyan-400 truncate">
                      {sp.name}
                    </div>
                    <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-[#64748B]">
                      {sp.totalWeeks} weeks · {sp.tracks.length} track(s) · Start {sp.startDate}
                    </div>
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete research timeline ${sp.name}`}
                    onClick={() => {
                      const next = savedProtocols.filter((x) => x.id !== sp.id);
                      setSavedProtocols(next);
                      try {
                        localStorage.setItem(STORAGE_SAVED_LIST_KEY, JSON.stringify(next));
                      } catch {
                        // ignore
                      }
                    }}
                    className="p-1.5 text-slate-400 hover:text-rose-700 dark:text-[#64748B] dark:hover:text-rose-400 shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
