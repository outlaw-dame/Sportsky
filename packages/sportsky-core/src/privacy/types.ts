export type DataVisibility = 'local_only' | 'sync_allowed' | 'public' | 'provider_remote';
export interface PrivacyMetadata { visibility: DataVisibility; derivedFromPrivateBehavior: boolean; containsUserPreference: boolean; containsSearchHistory: boolean; containsEmbedding: boolean; syncAllowed: boolean; uploadAllowed: boolean; }
export const LOCAL_ONLY_PRIVACY: PrivacyMetadata = { visibility: 'local_only', derivedFromPrivateBehavior: true, containsUserPreference: false, containsSearchHistory: false, containsEmbedding: false, syncAllowed: false, uploadAllowed: false };
