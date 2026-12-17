import { PEPTIDE_COMPOUNDS } from '../data/peptides';
import { evaluateSynergyPair, type SynergyCompatibilityTier } from '../rules/synergyMatrixEngine';
import type { MassUnit } from './reconstitutionMath';

export type CadenceType =
  | 'daily'
  | 'weekdays_5_on_2_off'
  | 'every_n_days'
  | 'weekly'
  | 'days_of_week';

export type TimeSlotType = 'AM' | 'Midday' | 'PM' | 'Pre-Bed' | 'Split AM/PM';

export type TrackColorId = 'cyan' | 'emerald' | 'amber' | 'sky' | 'violet' | 'rose';

/** Legacy persisted dose fields retained only to read older local timeline records. */
export interface TitrationStep {
  id: string;
  startWeek: number; // 1-indexed relative to protocol start
  doseValue: number;
  doseUnit: MassUnit;
}

export interface CycleTrack {
  id: string;
  compoundId: string;
  customName?: string;
  /** Legacy persisted fields; ignored by the research checkpoint scheduler, UI, and exports. */
  doseValue: number;
  doseUnit: MassUnit;
  vialMassMg: number;
  diluentMl: number;
  cadence: CadenceType;
  intervalDays: number; // used when cadence === 'every_n_days'
  weekdays: number[]; // 0=Sun..6=Sat, used for 'days_of_week' or 'weekly'
  timeSlot: TimeSlotType;
  startWeek: number; // 1-indexed week when track begins
  onWeeks: number; // active weeks per cycle
  offWeeks: number; // washout weeks per cycle (0 = continuous)
  repeatCycle: boolean;
  colorId: TrackColorId;
  titrationSteps: TitrationStep[];
  notes: string;
}

export interface ProtocolSchedule {
  id: string;
  name: string;
  startDate: string; // YYYY-MM-DD
  totalWeeks: number;
  tracks: CycleTrack[];
  completedEventKeys: string[];
  /** Per-checkpoint date changes keyed by the original generated event key. */
  eventDateOverrides?: Record<string, string>;
  /** Individually removed generated checkpoints, keyed by original event key. */
  excludedEventKeys?: string[]; // `${dateKey}::${trackId}`
  updatedAt: string;
}

export interface ResearchCheckpointEvent {
  eventKey: string;
  dateKey: string;
  dayIndex: number; // 0-based from timeline startDate
  weekNumber: number; // 1-based from timeline startDate
  track: CycleTrack;
  compoundName: string;
  cyclePhase: 'on' | 'washout';
}

export interface DayScheduleSummary {
  dateKey: string;
  dayOfMonth: number;
  weekdayIndex: number; // 0=Sun..6=Sat
  dayIndex: number;
  weekNumber: number;
  events: ResearchCheckpointEvent[];
  washoutTracks: CycleTrack[];
  overlapTier: SynergyCompatibilityTier | null;
  overlapMessages: string[];
}

export interface TrackCheckpointSummary {
  track: CycleTrack;
  compoundName: string;
  totalCheckpoints: number;
  activeWeekNumbers: number[];
  washoutWeekNumbers: number[];
}

export interface ProtocolTemplate {
  id: string;
  title: string;
  description: string;
  totalWeeks: number;
  tracks: Omit<CycleTrack, 'id'>[];
}

export const TRACK_COLOR_META: Record<
  TrackColorId,
  { label: string; chipClass: string; barClass: string; dotClass: string }
> = {
  cyan: {
    label: 'Cyan',
    chipClass:
      'bg-cyan-50 border-cyan-600/50 text-cyan-900 dark:bg-cyan-500/15 dark:border-cyan-500/50 dark:text-cyan-200',
    barClass:
      'bg-cyan-100 border-cyan-600/60 text-cyan-900 dark:bg-cyan-500/25 dark:border-cyan-400/60 dark:text-cyan-100',
    dotClass: 'bg-cyan-600 dark:bg-cyan-400',
  },
  emerald: {
    label: 'Emerald',
    chipClass:
      'bg-emerald-50 border-emerald-600/50 text-emerald-900 dark:bg-emerald-500/15 dark:border-emerald-500/50 dark:text-emerald-200',
    barClass:
      'bg-emerald-100 border-emerald-600/60 text-emerald-900 dark:bg-emerald-500/25 dark:border-emerald-400/60 dark:text-emerald-100',
    dotClass: 'bg-emerald-600 dark:bg-emerald-400',
  },
  amber: {
    label: 'Amber',
    chipClass:
      'bg-amber-50 border-amber-600/50 text-amber-900 dark:bg-amber-500/15 dark:border-amber-500/50 dark:text-amber-200',
    barClass:
      'bg-amber-100 border-amber-600/60 text-amber-900 dark:bg-amber-500/25 dark:border-amber-400/60 dark:text-amber-100',
    dotClass: 'bg-amber-600 dark:bg-amber-400',
  },
  sky: {
    label: 'Sky',
    chipClass:
      'bg-sky-50 border-sky-600/50 text-sky-900 dark:bg-sky-500/15 dark:border-sky-500/50 dark:text-sky-200',
    barClass:
      'bg-sky-100 border-sky-600/60 text-sky-900 dark:bg-sky-500/25 dark:border-sky-400/60 dark:text-sky-100',
    dotClass: 'bg-sky-600 dark:bg-sky-400',
  },
  violet: {
    label: 'Violet',
    chipClass:
      'bg-violet-50 border-violet-600/50 text-violet-900 dark:bg-violet-500/15 dark:border-violet-500/50 dark:text-violet-200',
    barClass:
      'bg-violet-100 border-violet-600/60 text-violet-900 dark:bg-violet-500/25 dark:border-violet-400/60 dark:text-violet-100',
    dotClass: 'bg-violet-600 dark:bg-violet-400',
  },
  rose: {
    label: 'Rose',
    chipClass:
      'bg-rose-50 border-rose-600/50 text-rose-900 dark:bg-rose-500/15 dark:border-rose-500/50 dark:text-rose-200',
    barClass:
      'bg-rose-100 border-rose-600/60 text-rose-900 dark:bg-rose-500/25 dark:border-rose-400/60 dark:text-rose-100',
    dotClass: 'bg-rose-600 dark:bg-rose-400',
  },
};

export const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const CADENCE_LABELS: Record<CadenceType, string> = {
  daily: 'Every Day',
  weekdays_5_on_2_off: '5 Days On / 2 Days Off (Mon–Fri)',
  every_n_days: 'Every N Days (Interval)',
  weekly: 'Once Weekly',
  days_of_week: 'Selected Days of Week',
};

export const PROTOCOL_TEMPLATES: ProtocolTemplate[] = [];

export function parseLocalDate(dateStr: string): Date {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);
  }
  return new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
}

export function formatDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDays(d: Date, delta: number): Date {
  const next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + delta, 12, 0, 0);
  return next;
}

export function getMondayOfWeek(d: Date): Date {
  const day = d.getDay(); // 0=Sun..6=Sat
  const diffToMon = day === 0 ? -6 : 1 - day;
  return addDays(d, diffToMon);
}

export function getCompoundDisplayName(track: CycleTrack): string {
  if (track.compoundId === 'custom') {
    return track.customName?.trim() || 'Custom Compound';
  }
  return PEPTIDE_COMPOUNDS.find((c) => c.id === track.compoundId)?.name ?? track.compoundId;
}

export function getTrackCyclePhaseForWeek(
  track: CycleTrack,
  weekNumber: number
): 'before' | 'on' | 'washout' | 'ended' {
  if (weekNumber < track.startWeek) return 'before';
  const relWeek = weekNumber - track.startWeek; // 0-indexed since track start
  const onW = Math.max(1, track.onWeeks);
  const offW = Math.max(0, track.offWeeks);
  const cycleLen = onW + offW;

  if (!track.repeatCycle) {
    if (relWeek < onW) return 'on';
    if (relWeek < cycleLen) return 'washout';
    return 'ended';
  }

  if (cycleLen <= 0) return 'on';
  const posInCycle = relWeek % cycleLen;
  return posInCycle < onW ? 'on' : 'washout';
}

function isCadenceActiveOnDay(
  track: CycleTrack,
  dayIndexFromTrackStart: number,
  weekdayIndex: number
): boolean {
  switch (track.cadence) {
    case 'daily':
      return true;
    case 'weekdays_5_on_2_off':
      return weekdayIndex >= 1 && weekdayIndex <= 5;
    case 'every_n_days': {
      const interval = Math.max(1, Math.round(track.intervalDays));
      return dayIndexFromTrackStart >= 0 && dayIndexFromTrackStart % interval === 0;
    }
    case 'weekly': {
      const targetDay = track.weekdays[0] ?? 1;
      return weekdayIndex === targetDay;
    }
    case 'days_of_week':
      return track.weekdays.includes(weekdayIndex);
  }
}


/**
 * Normalize previously saved dose-bearing schedules into neutral research timelines.
 * Legacy dose, titration, quantity, reconstitution, notes, and completion data are discarded.
 * Observation cadence and date-window preferences are retained as scheduling preferences.
 */
export function normalizeResearchTimeline(protocol: ProtocolSchedule): ProtocolSchedule {
  return {
    ...protocol,
    name: protocol.name.toLowerCase().includes('research observation')
      ? protocol.name
      : `${protocol.name} — Research Observation Only`,
    completedEventKeys: [],
    tracks: protocol.tracks.map((track) => ({
      ...track,
      doseValue: 0,
      doseUnit: 'mcg',
      vialMassMg: 0,
      diluentMl: 0,
      titrationSteps: [],
      notes: '',
    })),
  };
}

export function buildProtocolScheduleDays(protocol: ProtocolSchedule): {
  days: DayScheduleSummary[];
  trackSummaries: TrackCheckpointSummary[];
} {
  const start = parseLocalDate(protocol.startDate);
  const totalDays = Math.max(7, Math.min(168, protocol.totalWeeks * 7));
  const compoundMap = new Map(PEPTIDE_COMPOUNDS.map((c) => [c.id, c]));
  const excluded = new Set(protocol.excludedEventKeys ?? []);
  const dateOverrides = protocol.eventDateOverrides ?? {};
  const daysByDate = new Map<string, DayScheduleSummary>();
  const trackCounts = new Map<
    string,
    { count: number; activeWeeks: Set<number>; washoutWeeks: Set<number> }
  >();

  for (const track of protocol.tracks) {
    trackCounts.set(track.id, { count: 0, activeWeeks: new Set(), washoutWeeks: new Set() });
  }

  const ensureDay = (dateKey: string): DayScheduleSummary => {
    const existing = daysByDate.get(dateKey);
    if (existing) return existing;
    const date = parseLocalDate(dateKey);
    const dayIndex = Math.round((date.getTime() - start.getTime()) / 86400000);
    const day: DayScheduleSummary = {
      dateKey,
      dayOfMonth: date.getDate(),
      weekdayIndex: date.getDay(),
      dayIndex,
      weekNumber: Math.floor(dayIndex / 7) + 1,
      events: [],
      washoutTracks: [],
      overlapTier: null,
      overlapMessages: [],
    };
    daysByDate.set(dateKey, day);
    return day;
  };

  for (let dIdx = 0; dIdx < totalDays; dIdx++) {
    const current = addDays(start, dIdx);
    const dateKey = formatDateKey(current);
    const weekdayIndex = current.getDay();
    const weekNumber = Math.floor(dIdx / 7) + 1;
    const day = ensureDay(dateKey);

    for (const track of protocol.tracks) {
      const phase = getTrackCyclePhaseForWeek(track, weekNumber);
      const tracker = trackCounts.get(track.id)!;

      if (phase === 'washout') {
        tracker.washoutWeeks.add(weekNumber);
        day.washoutTracks.push(track);
        continue;
      }
      if (phase !== 'on') continue;

      tracker.activeWeeks.add(weekNumber);
      const trackStartDayIdx = (track.startWeek - 1) * 7;
      const relDayIdx = dIdx - trackStartDayIdx;
      if (!isCadenceActiveOnDay(track, relDayIdx, weekdayIndex)) continue;

      const eventKey = dateKey + '::' + track.id;
      if (excluded.has(eventKey)) continue;
      const scheduledDateKey = dateOverrides[eventKey] || dateKey;
      const scheduledDay = ensureDay(scheduledDateKey);
      const scheduledDate = parseLocalDate(scheduledDateKey);
      const scheduledDayIndex = Math.round((scheduledDate.getTime() - start.getTime()) / 86400000);
      const scheduledWeekNumber = Math.floor(scheduledDayIndex / 7) + 1;

      // Events are research/observation checkpoints only; no dose or administration quantity is calculated.
      scheduledDay.events.push({
        eventKey,
        dateKey: scheduledDateKey,
        dayIndex: scheduledDayIndex,
        weekNumber: scheduledWeekNumber,
        track,
        compoundName: getCompoundDisplayName(track),
        cyclePhase: 'on',
      });
      tracker.count += 1;
    }
  }

  const days = Array.from(daysByDate.values()).sort((a, b) => a.dateKey.localeCompare(b.dateKey));

  // Evaluate same-day compound overlaps after date overrides have been applied.
  for (const day of days) {
    const activeCatalogCompounds = day.events
      .map((event) => compoundMap.get(event.track.compoundId))
      .filter((compound): compound is NonNullable<typeof compound> => Boolean(compound));

    for (let i = 0; i < activeCatalogCompounds.length; i++) {
      for (let j = i + 1; j < activeCatalogCompounds.length; j++) {
        const cA = activeCatalogCompounds[i];
        const cB = activeCatalogCompounds[j];
        if (cA.id === cB.id) continue;
        const pair = evaluateSynergyPair(cA, cB);
        if (pair.tier === 'contraindicated' || pair.tier === 'redundant_antagonistic') {
          if (!day.overlapTier || pair.tier === 'contraindicated') day.overlapTier = pair.tier;
          day.overlapMessages.push(cA.name + ' + ' + cB.name + ': ' + pair.tierLabel);
        } else if (pair.tier === 'caution_overlap' && !day.overlapTier) {
          day.overlapTier = 'caution_overlap';
          day.overlapMessages.push(cA.name + ' + ' + cB.name + ': ' + pair.pathwayRelationship);
        }
      }
    }
  }

  const trackSummaries: TrackCheckpointSummary[] = protocol.tracks.map((track) => {
    const tracker = trackCounts.get(track.id)!;
    return {
      track,
      compoundName: getCompoundDisplayName(track),
      totalCheckpoints: tracker.count,
      activeWeekNumbers: Array.from(tracker.activeWeeks).sort((a, b) => a - b),
      washoutWeekNumbers: Array.from(tracker.washoutWeeks).sort((a, b) => a - b),
    };
  });

  return { days, trackSummaries };
}

export function generateProtocolCsv(
  protocol: ProtocolSchedule,
  days: DayScheduleSummary[]
): string {
  const header = [
    'Date',
    'Week',
    'Day',
    'Research Item',
    'Event Type',
    'Overlap Flag',
  ];
  const rows: string[][] = [header];

  for (const day of days) {
    for (const ev of day.events) {
      rows.push([
        day.dateKey,
        `Week ${day.weekNumber}`,
        WEEKDAY_SHORT[day.weekdayIndex],
        ev.compoundName,
        'Research checkpoint (not an administration reminder)',
        day.overlapMessages.join('; '),
      ]);
    }
  }

  return rows
    .map((cols) =>
      cols.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')
    )
    .join('\n');
}

export function generateProtocolIcs(
  protocol: ProtocolSchedule,
  days: DayScheduleSummary[]
): string {
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Peptidelab Atlas//Research Observation Timeline//EN',
    'CALSCALE:GREGORIAN',
    `X-WR-CALNAME:${protocol.name.replace(/[,;]/g, ' ')}`,
  ];


  for (const day of days) {
    for (const ev of day.events) {
      const dateCompact = day.dateKey.replace(/-/g, '');
      const uid = `${dateCompact}-${ev.track.id}@peptidelabatlas`;
      lines.push(
        'BEGIN:VEVENT',
        `UID:${uid}`,
        `DTSTAMP:${dateCompact}T080000Z`,
        `DTSTART;VALUE=DATE:${dateCompact}`,
        `DTEND;VALUE=DATE:${formatDateKey(addDays(parseLocalDate(day.dateKey), 1)).replace(/-/g, '')}`,
        `SUMMARY:Research checkpoint — ${ev.compoundName}`,
        `DESCRIPTION:Week ${day.weekNumber} research observation checkpoint. Not an administration reminder, treatment schedule, or dosing instruction.`,
        'END:VEVENT'
      );
    }
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}
