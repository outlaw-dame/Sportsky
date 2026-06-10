import { describe, expect, it } from 'vitest';
import { LOCAL_ONLY_PRIVACY } from '@sportsky/sportsky-core';
import { MemoryLocalStore } from '../src';
describe('MemoryLocalStore', () => { it('stores privacy metadata', async () => { const store = new MemoryLocalStore(); await store.put('preferences','spoilers',{ hideScores: true },LOCAL_ONLY_PRIVACY); const record = await store.get<{ hideScores: boolean }>('preferences','spoilers'); expect(record?.value.hideScores).toBe(true); expect(record?.privacy.uploadAllowed).toBe(false); }); });
