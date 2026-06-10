import type { SearchDocument } from './SearchDocument';
import type { DeleteDerivedScope, HybridSearchQuery, RebuildScope, SearchIndex, SearchQuery, SearchResult, VectorQuery } from './SearchIndex';
export class MemorySearchIndex implements SearchIndex {
  private readonly docs = new Map<string, SearchDocument>();

  async index(document: SearchDocument): Promise<void> {
    this.docs.set(document.id, document);
  }

  async remove(documentId: string): Promise<void> {
    this.docs.delete(documentId);
  }

  async keywordSearch(query: SearchQuery): Promise<SearchResult[]> {
    const needle = query.text.toLowerCase();
    const results: SearchResult[] = [];
    for (const document of this.docs.values()) {
      if (query.filters?.localOnly && document.privacy.visibility !== 'local_only') continue;
      const haystack = `${document.title ?? ''} ${document.body} ${document.summary ?? ''}`.toLowerCase();
      if (!haystack.includes(needle)) continue;
      results.push({ document, score: 1, explanation: ['keyword match'] });
    }
    return results.slice(0, query.limit ?? 20);
  }

  async vectorSearch(_query: VectorQuery): Promise<SearchResult[]> {
    return [];
  }

  async hybridSearch(query: HybridSearchQuery): Promise<SearchResult[]> {
    const keyword = await this.keywordSearch(query);
    if (!query.vector) return keyword;
    const vectorQuery: VectorQuery = { vector: query.vector };
    if (query.limit !== undefined) {
      vectorQuery.limit = query.limit;
    }
    const vector = await this.vectorSearch(vectorQuery);
    return [...keyword, ...vector].slice(0, query.limit ?? 20);
  }

  async rebuild(_scope?: RebuildScope): Promise<void> {
    return;
  }

  async deleteDerivedData(scope: DeleteDerivedScope = {}): Promise<void> {
    for (const [id, document] of this.docs.entries()) {
      if (scope.embeddings && document.embedding) {
        const copy = { ...document };
        delete copy.embedding;
        this.docs.set(id, copy);
      }
    }
  }
}

