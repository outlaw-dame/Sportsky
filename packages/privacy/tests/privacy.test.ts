import { describe, expect, it } from 'vitest';
import { LOCAL_ONLY_PRIVACY } from '@sportsky/sportsky-core';
import { assertUploadAllowed, derivePrivacyMetadata, PrivacyBoundaryError } from '../src';
describe('privacy', () => { it('keeps derived private data local-only', () => { const derived = derivePrivacyMetadata(LOCAL_ONLY_PRIVACY, { containsEmbedding: true }); expect(derived.visibility).toBe('local_only'); expect(derived.uploadAllowed).toBe(false); }); it('blocks upload', () => { expect(() => assertUploadAllowed(LOCAL_ONLY_PRIVACY)).toThrow(PrivacyBoundaryError); }); });
