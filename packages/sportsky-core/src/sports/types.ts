export type GameHubPhase = 'scheduled' | 'pregame' | 'live' | 'intermission' | 'final' | 'postgame' | 'next_day_serious' | 'archive';
export type GameStatus = 'scheduled' | 'live' | 'final' | 'postponed' | 'cancelled';
export interface Team { id: string; sportId: string; leagueId: string; name: string; shortName?: string; abbreviation?: string; }
export interface League { id: string; sportId: string; name: string; countryCode?: string; }
export interface GameHub { id: string; sportId: string; leagueId: string; seasonId?: string; homeTeamId: string; awayTeamId: string; startTime: string; phase: GameHubPhase; status: GameStatus; socialBindings: { blueskyQueries: string[]; mastodonHashtags: string[]; lemmyCommunities: string[]; piefedCommunities: string[]; mbinMagazines?: string[]; localThreadIds: string[]; }; spoilerPolicy: { defaultSpoilerSafe: boolean; revealFinalScoreAfter?: string; }; }
