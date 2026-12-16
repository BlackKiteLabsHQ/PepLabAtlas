/** Read every page in order without issuing a single unbounded collection query. */
export async function readAllPages<T>(
  fetchPage: (cursor: T | undefined) => Promise<readonly T[]>,
  pageSize: number
): Promise<T[]> {
  if (!Number.isInteger(pageSize) || pageSize < 1) {
    throw new RangeError('Page size must be a positive integer.');
  }

  const results: T[] = [];
  let cursor: T | undefined;
  while (true) {
    const page = await fetchPage(cursor);
    results.push(...page);
    if (page.length < pageSize) break;
    cursor = page[page.length - 1];
  }
  return results;
}
