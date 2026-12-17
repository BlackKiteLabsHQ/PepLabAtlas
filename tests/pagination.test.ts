import { describe, expect, test } from 'bun:test';
import { readAllPages } from '../src/firebase/pagination';

describe('bounded collection pagination', () => {
  test('reads every page exactly once and preserves page order', async () => {
    const source = Array.from({ length: 11 }, (_, index) => `record-${index + 1}`);
    const cursors: (string | undefined)[] = [];
    const records = await readAllPages<string>(async (cursor) => {
      cursors.push(cursor);
      const start = cursor ? source.indexOf(cursor) + 1 : 0;
      return source.slice(start, start + 4);
    }, 4);

    expect(records).toEqual(source);
    expect(cursors).toEqual([undefined, 'record-4', 'record-8']);
  });

  test('handles an empty first page without retrying', async () => {
    let calls = 0;
    const records = await readAllPages<string>(async () => {
      calls += 1;
      return [] as string[];
    }, 10);
    expect(records).toEqual([]);
    expect(calls).toBe(1);
  });

  test('rejects a zero, negative, or fractional page size', async () => {
    for (const pageSize of [0, -1, 1.5]) {
      await expect(readAllPages<string>(async () => [], pageSize)).rejects.toThrow(RangeError);
    }
  });
});
