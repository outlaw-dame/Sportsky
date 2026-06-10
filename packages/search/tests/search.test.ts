import { describe, expect, it } from 'vitest';
import { LOCAL_ONLY_PRIVACY } from '@sportsky/sportsky-core';
import { MemorySearchIndex } from '../src';
describe('MemorySearchIndex', () => { it('performs simple local keyword search', async () => { const index = new MemorySearchIndex(); await index.index({ id:'doc-1', kind:'forum_thread', title:'Lakers defensive switching', body:'Postgame discussion about switching coverage late.', source:'sportsky', entities:{ teams:['lal'] }, timestamps:{ createdAt:new Date().toISOString(), indexedAt:new Date().toISOString() }, privacy:LOCAL_ONLY_PRIVACY, ranking:{} }); const results = await index.keywordSearch({ text:'switching', filters:{ localOnly:true } }); expect(results).toHaveLength(1); expect(results[0]?.document.id).toBe('doc-1'); }); });
