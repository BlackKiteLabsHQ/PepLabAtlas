import { PEPTIDE_COMPOUNDS } from '../data/peptides';

const STORAGE_KEY = 'peptidelab_recent_dossiers_v1';
const MAX_RECENT_ITEMS = 6;

const validCompoundIds = new Set(PEPTIDE_COMPOUNDS.map((c) => c.id));

export function loadRecentDossierIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((id): id is string => typeof id === 'string' && validCompoundIds.has(id))
      .slice(0, MAX_RECENT_ITEMS);
  } catch {
    return [];
  }
}

export function saveRecentDossierIds(ids: string[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids.slice(0, MAX_RECENT_ITEMS)));
  } catch {
    // Ignore storage quota or private-browsing access errors
  }
}

export function recordRecentDossierId(compoundId: string): string[] {
  if (!validCompoundIds.has(compoundId)) return loadRecentDossierIds();
  const current = loadRecentDossierIds();
  const next = [compoundId, ...current.filter((id) => id !== compoundId)].slice(0, MAX_RECENT_ITEMS);
  saveRecentDossierIds(next);
  return next;
}

export function clearRecentDossierIds(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors
  }
}
