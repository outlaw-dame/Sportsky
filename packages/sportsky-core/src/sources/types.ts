export type SourceType = 'official' | 'beat_reporter' | 'trusted_local_reporter' | 'trusted_national_reporter' | 'aggregator' | 'fan_account' | 'rumor_account' | 'betting_source' | 'unknown' | 'parody_satire';
export type ConfirmationStatus = 'unverified' | 'reported' | 'confirmed' | 'disputed' | 'contradicted' | 'retracted';
export interface SourceMetadata { id: string; displayName: string; url?: string; domain?: string; type: SourceType; confirmationStatus?: ConfirmationStatus; trustScore?: number; }
