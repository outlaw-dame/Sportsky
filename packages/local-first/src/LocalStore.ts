import type { PrivacyMetadata } from '@sportsky/sportsky-core';
export interface LocalRecord<T> { id: string; namespace: string; value: T; privacy: PrivacyMetadata; updatedAt: string; }
export interface LocalQuery { prefix?: string; limit?: number; }
export interface EncryptedExportBundle { version: 1; createdAt: string; payload: string; }
export interface LocalStore { get<T>(namespace: string, id: string): Promise<LocalRecord<T> | null>; put<T>(namespace: string, id: string, value: T, privacy: PrivacyMetadata): Promise<void>; delete(namespace: string, id: string): Promise<void>; query<T>(namespace: string, query?: LocalQuery): Promise<Array<LocalRecord<T>>>; clearNamespace(namespace: string): Promise<void>; exportNamespace(namespace: string): Promise<EncryptedExportBundle>; importNamespace(bundle: EncryptedExportBundle): Promise<void>; }
