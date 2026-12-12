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
  doseValue: number;
  doseUnit: MassUnit;
  vialMassMg: number; // for supply/vial estimation
  diluentMl: number; // optional reconstitution volume for U-100 draw preview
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
  completedEventKeys: string[]; // `${dateKey}::${trackId}`
  updatedAt: string;
}

export interface ScheduledDoseEvent {
  eventKey: string;
  dateKey: string;
  dayIndex: number; // 0-based from protocol startDate
  weekNumber: number; // 1-based from protocol startDate
  track: CycleTrack;
  compoundName: string;
  doseMcg: number;
  doseDisplay: string;
  drawVolumeMl: number | null;
  u100Units: number | null;
  isTitrationStepStart: boolean;
  cyclePhase: 'on' | 'washout';
}

export interface DayScheduleSummary {
  dateKey: string;
  dayOfMonth: number;
  weekdayIndex: number; // 0=Sun..6=Sat
  dayIndex: number;
  weekNumber: number;
  events: ScheduledDoseEvent[];
  washoutTracks: CycleTrack[];
  overlapTier: SynergyCompatibilityTier | null;
  overlapMessages: string[];
}

export interface TrackSupplySummary {
  track: CycleTrack;
  compoundName: string;
  totalAdministrations: number;
  totalMcg: number;
  totalMg: number;
  estimatedVials: number;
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

export const PROTOCOL_TEMPLATES: ProtocolTemplate[] = [
  {
    id: 'sema-12w-titration',
    title: '12-Week Weekly Escalation Reference (Semaglutide)',
    description:
      'Illustrative weekly cadence modeling 4-week titration steps (250 µg → 500 µg → 1,000 µg) matching clinical trial step intervals.',
    totalWeeks: 12,
    tracks: [
      {
        compoundId: 'semaglutide',
        doseValue: 250,
        doseUnit: 'mcg',
        vialMassMg: 5,
        diluentMl: 2,
        cadence: 'weekly',
        intervalDays: 7,
        weekdays: [1], // Monday
        timeSlot: 'AM',
        startWeek: 1,
        onWeeks: 12,
        offWeeks: 0,
        repeatCycle: false,
        colorId: 'cyan',
        titrationSteps: [
          { id: 't-step-1', startWeek: 5, doseValue: 500, doseUnit: 'mcg' },
          { id: 't-step-2', startWeek: 9, doseValue: 1, doseUnit: 'mg' },
        ],
        notes: 'Illustrative 4-week titration modeling per STEP trial escalation cadence.',
      },
    ],
  },
  {
    id: 'ghrh-5on2off',
    title: '12-Week 5-On / 2-Off + Washout (Tesamorelin)',
    description:
      'Models weekday pituitary GHRHR stimulation (Mon–Fri) for 8 active weeks followed by a 4-week washout phase.',
    totalWeeks: 12,
    tracks: [
      {
        compoundId: 'tesamorelin',
        doseValue: 1,
        doseUnit: 'mg',
        vialMassMg: 10,
        diluentMl: 2,
        cadence: 'weekdays_5_on_2_off',
        intervalDays: 1,
        weekdays: [1, 2, 3, 4, 5],
        timeSlot: 'Pre-Bed',
        startWeek: 1,
        onWeeks: 8,
        offWeeks: 4,
        repeatCycle: true,
        colorId: 'emerald',
        titrationSteps: [],
        notes: 'Evening fasted schedule modeling 8 weeks on / 4 weeks off cycling.',
      },
    ],
  },
  {
    id: 'tissue-cycle-staggered',
    title: '10-Week Preclinical Tissue Cycle (BPC-157 + TB-500)',
    description:
      'Daily BPC-157 paired with twice-weekly TB-500 (Mon/Thu) for 6 active weeks followed by a 4-week washout window.',
    totalWeeks: 10,
    tracks: [
      {
        compoundId: 'bpc157',
        doseValue: 250,
        doseUnit: 'mcg',
        vialMassMg: 5,
        diluentMl: 2,
        cadence: 'daily',
        intervalDays: 1,
        weekdays: [0, 1, 2, 3, 4, 5, 6],
        timeSlot: 'AM',
        startWeek: 1,
        onWeeks: 6,
        offWeeks: 4,
        repeatCycle: false,
        colorId: 'sky',
        titrationSteps: [],
        notes: 'Investigational preclinical tissue modeling — zero human RCT clearance.',
      },
      {
        compoundId: 'tb500',
        doseValue: 2,
        doseUnit: 'mg',
        vialMassMg: 10,
        diluentMl: 2,
        cadence: 'days_of_week',
        intervalDays: 3,
        weekdays: [1, 4],
        timeSlot: 'PM',
        startWeek: 1,
        onWeeks: 6,
        offWeeks: 4,
        repeatCycle: false,
        colorId: 'amber',
        titrationSteps: [],
        notes: 'Mon/Thu cadence aligned with 6-week active phase + 4-week washout.',
      },
    ],
  },
  {
    id: 'neuro-2on1off',
    title: '8-Week Pulsed Neurotrophic Cycle (Semax + Selank)',
    description:
      'Repeating 2-weeks-ON / 1-week-OFF pulsed intranasal cycle on weekdays with alternating start offsets.',
    totalWeeks: 8,
    tracks: [
      {
        compoundId: 'semax',
        doseValue: 300,
        doseUnit: 'mcg',
        vialMassMg: 5,
        diluentMl: 2.5,
        cadence: 'weekdays_5_on_2_off',
        intervalDays: 1,
        weekdays: [1, 2, 3, 4, 5],
        timeSlot: 'AM',
        startWeek: 1,
        onWeeks: 2,
        offWeeks: 1,
        repeatCycle: true,
        colorId: 'violet',
        titrationSteps: [],
        notes: 'Morning neurotrophic pulse (2 wks ON / 1 wk OFF repeating).',
      },
      {
        compoundId: 'selank',
        doseValue: 250,
        doseUnit: 'mcg',
        vialMassMg: 5,
        diluentMl: 2.5,
        cadence: 'weekdays_5_on_2_off',
        intervalDays: 1,
        weekdays: [1, 2, 3, 4, 5],
        timeSlot: 'PM',
        startWeek: 2,
        onWeeks: 2,
        offWeeks: 1,
        repeatCycle: true,
        colorId: 'emerald',
        titrationSteps: [],
        notes: 'Staggered Week 2 start for tolerability observation.',
      },
    ],
  },
];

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

export function resolveDoseForWeek(
  track: CycleTrack,
  weekNumber: number
): { doseMcg: number; doseDisplay: string; isStepStart: boolean } {
  let activeValue = track.doseValue;
  let activeUnit = track.doseUnit;
  let isStepStart = false;

  const sortedSteps = [...track.titrationSteps].sort((a, b) => a.startWeek - b.startWeek);
  for (const step of sortedSteps) {
    if (weekNumber >= step.startWeek) {
      activeValue = step.doseValue;
      activeUnit = step.doseUnit;
      if (weekNumber === step.startWeek) {
        isStepStart = true;
      }
    }
  }

  const doseMcg = activeUnit === 'mg' ? activeValue * 1000 : activeValue;
  const doseDisplay =
    doseMcg >= 1000
      ? `${Number((doseMcg / 1000).toFixed(3))} mg`
      : `${Number(doseMcg.toFixed(1))} µg`;

  return { doseMcg, doseDisplay, isStepStart };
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

export function buildProtocolScheduleDays(protocol: ProtocolSchedule): {
  days: DayScheduleSummary[];
  supplySummaries: TrackSupplySummary[];
} {
  const start = parseLocalDate(protocol.startDate);
  const totalDays = Math.max(7, Math.min(168, protocol.totalWeeks * 7));
  const compoundMap = new Map(PEPTIDE_COMPOUNDS.map((c) => [c.id, c]));

  const days: DayScheduleSummary[] = [];
  const trackCounts = new Map<
    string,
    { count: number; totalMcg: number; activeWeeks: Set<number>; washoutWeeks: Set<number> }
  >();

  for (const t of protocol.tracks) {
    trackCounts.set(t.id, {
      count: 0,
      totalMcg: 0,
      activeWeeks: new Set(),
      washoutWeeks: new Set(),
    });
  }

  for (let dIdx = 0; dIdx < totalDays; dIdx++) {
    const current = addDays(start, dIdx);
    const dateKey = formatDateKey(current);
    const weekdayIndex = current.getDay();
    const weekNumber = Math.floor(dIdx / 7) + 1;

    const events: ScheduledDoseEvent[] = [];
    const washoutTracks: CycleTrack[] = [];

    for (const track of protocol.tracks) {
      const phase = getTrackCyclePhaseForWeek(track, weekNumber);
      const tracker = trackCounts.get(track.id)!;

      if (phase === 'washout') {
        tracker.washoutWeeks.add(weekNumber);
        washoutTracks.push(track);
        continue;
      }
      if (phase !== 'on') {
        continue;
      }

      tracker.activeWeeks.add(weekNumber);
      const trackStartDayIdx = (track.startWeek - 1) * 7;
      const relDayIdx = dIdx - trackStartDayIdx;

      if (isCadenceActiveOnDay(track, relDayIdx, weekdayIndex)) {
        const { doseMcg, doseDisplay, isStepStart } = resolveDoseForWeek(track, weekNumber);
        const isFirstDayOfStepWeek = isStepStart && relDayIdx % 7 === 0;

        let drawVolumeMl: number | null = null;
        let u100Units: number | null = null;
        if (track.vialMassMg > 0 && track.diluentMl > 0) {
          const concMcgPerMl = (track.vialMassMg * 1000) / track.diluentMl;
          if (concMcgPerMl > 0) {
            drawVolumeMl = doseMcg / concMcgPerMl;
            u100Units = drawVolumeMl * 100;
          }
        }

        events.push({
          eventKey: `${dateKey}::${track.id}`,
          dateKey,
          dayIndex: dIdx,
          weekNumber,
          track,
          compoundName: getCompoundDisplayName(track),
          doseMcg,
          doseDisplay,
          drawVolumeMl,
          u100Units,
          isTitrationStepStart: isFirstDayOfStepWeek,
          cyclePhase: 'on',
        });

        tracker.count += 1;
        tracker.totalMcg += doseMcg;
      }
    }

    // Evaluate same-day compound overlaps
    let overlapTier: SynergyCompatibilityTier | null = null;
    const overlapMessages: string[] = [];
    const activeCatalogCompounds = events
      .map((ev) => compoundMap.get(ev.track.compoundId))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));

    for (let i = 0; i < activeCatalogCompounds.length; i++) {
      for (let j = i + 1; j < activeCatalogCompounds.length; j++) {
        const cA = activeCatalogCompounds[i];
        const cB = activeCatalogCompounds[j];
        if (cA.id === cB.id) continue;
        const pair = evaluateSynergyPair(cA, cB);
        if (pair.tier === 'contraindicated' || pair.tier === 'redundant_antagonistic') {
          if (!overlapTier || pair.tier === 'contraindicated') {
            overlapTier = pair.tier;
          }
          overlapMessages.push(`${cA.name} + ${cB.name}: ${pair.tierLabel}`);
        } else if (pair.tier === 'caution_overlap' && !overlapTier) {
          overlapTier = 'caution_overlap';
          overlapMessages.push(`${cA.name} + ${cB.name}: ${pair.pathwayRelationship}`);
        }
      }
    }

    days.push({
      dateKey,
      dayOfMonth: current.getDate(),
      weekdayIndex,
      dayIndex: dIdx,
      weekNumber,
      events,
      washoutTracks,
      overlapTier,
      overlapMessages,
    });
  }

  const supplySummaries: TrackSupplySummary[] = protocol.tracks.map((track) => {
    const tracker = trackCounts.get(track.id)!;
    const totalMg = tracker.totalMcg / 1000;
    const vialMg = Math.max(0.1, track.vialMassMg || 5);
    return {
      track,
      compoundName: getCompoundDisplayName(track),
      totalAdministrations: tracker.count,
      totalMcg: tracker.totalMcg,
      totalMg,
      estimatedVials: Math.ceil(totalMg / vialMg),
      activeWeekNumbers: Array.from(tracker.activeWeeks).sort((a, b) => a - b),
      washoutWeekNumbers: Array.from(tracker.washoutWeeks).sort((a, b) => a - b),
    };
  });

  return { days, supplySummaries };
}

export function generateProtocolCsv(
  protocol: ProtocolSchedule,
  days: DayScheduleSummary[]
): string {
  const header = [
    'Date',
    'Week',
    'Day',
    'Compound',
    'Dose (mcg)',
    'Dose Display',
    'Draw Volume (mL)',
    'U-100 Units',
    'Time Slot',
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
        String(Number(ev.doseMcg.toFixed(2))),
        ev.doseDisplay,
        ev.drawVolumeMl != null ? ev.drawVolumeMl.toFixed(3) : '',
        ev.u100Units != null ? ev.u100Units.toFixed(1) : '',
        ev.track.timeSlot,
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
    'PRODID:-//Peptidelab Atlas//Protocol Cycle Scheduler//EN',
    'CALSCALE:GREGORIAN',
    `X-WR-CALNAME:${protocol.name.replace(/[,;]/g, ' ')}`,
  ];

  const slotHourMap: Record<TimeSlotType, string> = {
    AM: '080000',
    Midday: '123000',
    PM: '180000',
    'Pre-Bed': '213000',
    'Split AM/PM': '080000',
  };

  for (const day of days) {
    for (const ev of day.events) {
      const dateCompact = day.dateKey.replace(/-/g, '');
      const timeStr = slotHourMap[ev.track.timeSlot] ?? '080000';
      const uid = `${dateCompact}-${ev.track.id}@peptidelabatlas`;
      const volNote =
        ev.u100Units != null
          ? ` (${ev.drawVolumeMl?.toFixed(3)} mL / ${ev.u100Units.toFixed(1)} U-100 units)`
          : '';
      lines.push(
        'BEGIN:VEVENT',
        `UID:${uid}`,
        `DTSTAMP:${dateCompact}T080000Z`,
        `DTSTART:${dateCompact}T${timeStr}`,
        `DURATION:PT15M`,
        `SUMMARY:${ev.compoundName} — ${ev.doseDisplay} (${ev.track.timeSlot})`,
        `DESCRIPTION:Week ${day.weekNumber} · ${ev.compoundName} ${ev.doseDisplay}${volNote}. Educational protocol modeling reference.`,
        'END:VEVENT'
      );
    }
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}
