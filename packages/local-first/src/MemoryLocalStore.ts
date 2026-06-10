import type { EncryptedExportBundle, LocalQuery, LocalRecord, LocalStore } from './LocalStore';
import type { PrivacyMetadata } from '@sportsky/sportsky-core';
export class MemoryLocalStore implements LocalStore {
  private readonly records = new Map<string, LocalRecord<unknown>>();

  get<T>(namespace: string, id: string): Promise<LocalRecord<T> | null> {
    return Promise.resolve(
      (this.records.get(`${namespace}:${id}`) as LocalRecord<T> | undefined) ?? null
    );
  }

  put<T>(namespace: string, id: string, value: T, privacy: PrivacyMetadata): Promise<void> {
    this.records.set(`${namespace}:${id}`, {
      id,
      namespace,
      value,
      privacy,
      updatedAt: new Date().toISOString(),
    });
    return Promise.resolve();
  }

  delete(namespace: string, id: string): Promise<void> {
    this.records.delete(`${namespace}:${id}`);
    return Promise.resolve();
  }

  query<T>(namespace: string, query: LocalQuery = {}): Promise<Array<LocalRecord<T>>> {
    const out: Array<LocalRecord<T>> = [];
    for (const record of this.records.values()) {
      if (record.namespace !== namespace) continue;
      if (query.prefix && !record.id.startsWith(query.prefix)) continue;
      out.push(record as LocalRecord<T>);
      if (query.limit && out.length >= query.limit) break;
    }
    return Promise.resolve(out);
  }

  clearNamespace(namespace: string): Promise<void> {
    for (const recordKey of [...this.records.keys()]) {
      if (recordKey.startsWith(`${namespace}:`)) {
        this.records.delete(recordKey);
      }
    }
    return Promise.resolve();
  }

  async exportNamespace(namespace: string): Promise<EncryptedExportBundle> {
    const records = await this.query<unknown>(namespace);
    return {
      version: 1,
      createdAt: new Date().toISOString(),
      payload: JSON.stringify(records),
    };
  }

  importNamespace(bundle: EncryptedExportBundle): Promise<void> {
    const records = JSON.parse(bundle.payload) as Array<LocalRecord<unknown>>;
    for (const record of records) {
      this.records.set(`${record.namespace}:${record.id}`, record);
    }
    return Promise.resolve();
  }
}

