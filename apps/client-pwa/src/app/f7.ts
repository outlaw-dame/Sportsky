import type { Framework7Parameters } from 'framework7/types';
import { routes } from './routes';
import { sportskyTheme } from './theme';
export const f7Params: Framework7Parameters = { ...sportskyTheme, routes };
