export type ProtocolSource = 'sportsky' | 'bluesky' | 'mastodon' | 'lemmy' | 'piefed' | 'mbin' | 'nostr' | 'sports_api';
export interface ProtocolBinding { source: ProtocolSource; uri: string; canonicalUrl?: string; observedAt: string; }
