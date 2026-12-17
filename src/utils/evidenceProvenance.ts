import type { EvidenceVerificationStatus } from '../types/peptide';

export function sourceStatusLabel(status?: EvidenceVerificationStatus): string {
  switch (status) {
    case 'independently_verified':
      return 'independently verified';
    case 'publisher_metadata_verified':
      return 'publisher metadata verified; claim not independently validated';
    case 'unavailable':
      return 'source unavailable';
    case 'not_independently_verified':
    default:
      return 'not independently verified';
  }
}
