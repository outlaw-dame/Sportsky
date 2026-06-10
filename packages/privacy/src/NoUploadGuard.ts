import type { PrivacyMetadata } from '@sportsky/sportsky-core';
export class PrivacyBoundaryError extends Error { override readonly name = 'PrivacyBoundaryError'; }
export function assertUploadAllowed(privacy: PrivacyMetadata): void { if (!privacy.uploadAllowed || privacy.visibility === 'local_only') throw new PrivacyBoundaryError('Attempted to upload local-only or non-uploadable Sportsky data.'); }
