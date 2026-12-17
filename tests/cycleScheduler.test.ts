import { describe, expect, test } from 'bun:test';
import {
  PROTOCOL_TEMPLATES,
  buildProtocolScheduleDays,
  generateProtocolCsv,
  generateProtocolIcs,
  normalizeResearchTimeline,
  getTrackCyclePhaseForWeek,
  type ProtocolSchedule,
} from '../src/utils/cycleScheduler';

const protocol: ProtocolSchedule = {
  id: 'research-test',
  name: 'Research Observation Test',
  startDate: '2026-12-14',
  totalWeeks: 1,
  completedEventKeys: [],
  updatedAt: '2026-12-16T00:00:00.000Z',
  tracks: [
    {
      id: 'track-1',
      compoundId: 'semaglutide',
      doseValue: 999,
      doseUnit: 'mcg',
      vialMassMg: 5,
      diluentMl: 2,
      cadence: 'weekly',
      intervalDays: 7,
      weekdays: [1],
      timeSlot: 'AM',
      startWeek: 1,
      onWeeks: 1,
      offWeeks: 0,
      repeatCycle: false,
      colorId: 'cyan',
      titrationSteps: [{ id: 'step-1', startWeek: 1, doseValue: 1998, doseUnit: 'mcg' }],
      notes: '',
    },
  ],
};

describe('research observation scheduler safety boundary', () => {
  test('does not ship predefined treatment or titration templates', () => {
    expect(PROTOCOL_TEMPLATES).toHaveLength(0);
  });

  test('migrates legacy dose-bearing schedules while preserving observation cadence preferences', () => {
    const legacy = {
      ...protocol,
      tracks: [{
        ...protocol.tracks[0],
        cadence: 'days_of_week' as const,
        intervalDays: 3,
        weekdays: [1, 3, 5],
        timeSlot: 'PM' as const,
        startWeek: 2,
        onWeeks: 2,
        offWeeks: 1,
        repeatCycle: true,
      }],
    };
    const migrated = normalizeResearchTimeline(legacy);
    const track = migrated.tracks[0];
    expect(track.cadence).toBe('days_of_week');
    expect(track.intervalDays).toBe(3);
    expect(track.weekdays).toEqual([1, 3, 5]);
    expect(track.timeSlot).toBe('PM');
    expect(track.startWeek).toBe(2);
    expect(track.onWeeks).toBe(2);
    expect(track.offWeeks).toBe(1);
    expect(track.repeatCycle).toBe(true);
    expect(track.doseValue).toBe(0);
    expect(track.vialMassMg).toBe(0);
    expect(track.diluentMl).toBe(0);
    expect(track.titrationSteps).toHaveLength(0);
    expect(migrated.completedEventKeys).toHaveLength(0);
    expect(migrated.name).toContain('Research Observation');
  });

  test('generates checkpoints on the selected weekdays for an investigational track cadence', () => {
    const investigational = {
      ...protocol,
      tracks: [{
        ...protocol.tracks[0],
        compoundId: 'bpc157',
        cadence: 'days_of_week' as const,
        weekdays: [1, 3, 5],
      }],
    };
    const { days } = buildProtocolScheduleDays(investigational);
    expect(days.filter((day) => day.events.length > 0).map((day) => day.weekdayIndex)).toEqual([1, 3, 5]);
  });

  test('generates the expected number of checkpoints for daily, interval, and weekday cadence', () => {
    const withCadence = (cadence: 'daily' | 'every_n_days' | 'weekdays_5_on_2_off', intervalDays = 2) => ({
      ...protocol,
      tracks: [{ ...protocol.tracks[0], cadence, intervalDays }],
    });
    expect(buildProtocolScheduleDays(withCadence('daily')).trackSummaries[0].totalCheckpoints).toBe(7);
    expect(buildProtocolScheduleDays(withCadence('every_n_days', 2)).trackSummaries[0].totalCheckpoints).toBe(4);
    expect(buildProtocolScheduleDays(withCadence('weekdays_5_on_2_off')).trackSummaries[0].totalCheckpoints).toBe(5);
  });

  test('applies finite and repeating ON/OFF observation phases consistently', () => {
    const track = { ...protocol.tracks[0], startWeek: 2, onWeeks: 1, offWeeks: 1, repeatCycle: false };
    expect(getTrackCyclePhaseForWeek(track, 1)).toBe('before');
    expect(getTrackCyclePhaseForWeek(track, 2)).toBe('on');
    expect(getTrackCyclePhaseForWeek(track, 3)).toBe('washout');
    expect(getTrackCyclePhaseForWeek(track, 4)).toBe('ended');
    expect(getTrackCyclePhaseForWeek({ ...track, repeatCycle: true }, 4)).toBe('on');
  });

  test('generates observation checkpoints without calculating dose or draw quantities', () => {
    const { days } = buildProtocolScheduleDays(protocol);
    const event = days.flatMap((day) => day.events)[0];
    expect(event).toBeDefined();
    expect('doseMcg' in event).toBe(false);
    expect('drawVolumeMl' in event).toBe(false);
    expect('u100Units' in event).toBe(false);
    expect('doseDisplay' in event).toBe(false);
  });

  test('allows an individual checkpoint date to be changed without moving its recurring track', () => {
    const eventKey = '2026-12-14::track-1';
    const { days, trackSummaries } = buildProtocolScheduleDays({
      ...protocol,
      eventDateOverrides: { [eventKey]: '2026-12-17' },
    });
    expect(days.find((day) => day.dateKey === '2026-12-14')?.events).toHaveLength(0);
    const movedEvent = days.find((day) => day.dateKey === '2026-12-17')?.events[0];
    expect(movedEvent?.eventKey).toBe(eventKey);
    expect(movedEvent?.dateKey).toBe('2026-12-17');
    expect(trackSummaries[0].totalCheckpoints).toBe(1);
  });

  test('allows an individual generated checkpoint to be deleted', () => {
    const { days, trackSummaries } = buildProtocolScheduleDays({
      ...protocol,
      excludedEventKeys: ['2026-12-14::track-1'],
    });
    expect(days.flatMap((day) => day.events)).toHaveLength(0);
    expect(trackSummaries[0].totalCheckpoints).toBe(0);
  });

  test('CSV and calendar exports contain checkpoint labels, not dose instructions', () => {
    const { days } = buildProtocolScheduleDays(protocol);
    const csv = generateProtocolCsv(protocol, days);
    const ics = generateProtocolIcs(protocol, days);
    expect(csv).toContain('Research checkpoint (not an administration reminder)');
    expect(csv).not.toContain('Dose (mcg)');
    expect(csv).not.toContain('Draw Volume');
    expect(ics).toContain('SUMMARY:Research checkpoint');
    expect(ics).toContain('Not an administration reminder');
    expect(ics).not.toContain('999');
    expect(ics).not.toContain('1998');
  });
});
