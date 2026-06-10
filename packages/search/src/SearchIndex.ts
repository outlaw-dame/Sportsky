import type { SearchDocument } from './SearchDocument';
export interface SearchQuery { text: string; limit?: number; filters?: { kinds?: string[]; teamIds?: string[]; sourceIds?: string[]; localOnly?: boolean; }; }
export interface VectorQuery { vector: Float32Array; limit?: number; }
export interface HybridSearchQuery extends SearchQuery { vector?: Float32Array; weights?: Partial<HybridSearchWeights>; }
export interface HybridSearchWeights { keyword: number; vector: number; entity: number; recency: number; sourceTrust: number; userInterest: number; socialProximity: number; }
export interface SearchResult { document: SearchDocument; score: number; explanation: string[]; }
export interface RebuildScope { namespace?: string; }
export interface DeleteDerivedScope { embeddings?: boolean; rankingSignals?: boolean; searchHistory?: boolean; }
export interface SearchIndex { index(document: SearchDocument): Promise<void>; remove(documentId: string): Promise<void>; keywordSearch(query: SearchQuery): Promise<SearchResult[]>; vectorSearch(query: VectorQuery): Promise<SearchResult[]>; hybridSearch(query: HybridSearchQuery): Promise<SearchResult[]>; rebuild(scope?: RebuildScope): Promise<void>; deleteDerivedData(scope?: DeleteDerivedScope): Promise<void>; }
