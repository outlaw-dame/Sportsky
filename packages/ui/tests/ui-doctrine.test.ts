import { describe, expect, it } from 'vitest';
import { SPORTSKY_UI_DOCTRINE } from '../src';
describe('UI doctrine', () => { it('keeps Framework7 as shell owner', () => { expect(SPORTSKY_UI_DOCTRINE.framework7OwnsShell).toBe(true); expect(SPORTSKY_UI_DOCTRINE.konstaIsCompanionOnly).toBe(true); }); });
