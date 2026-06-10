import { describe, expect, it } from 'vitest';
import { interactionModelForKind } from '../src';
describe('interactionModelForKind', () => { it('keeps models separate', () => { expect(interactionModelForKind('micro_post')).toBe('microblog'); expect(interactionModelForKind('forum_thread')).toBe('forum'); expect(interactionModelForKind('prediction')).toBe('prediction'); }); });
