import type { CategoryId, ProjectItem } from '../data/portfolio';

const DB_NAME = 'chen-portfolio-db';
const DB_VERSION = 1;
const STORE_NAME = 'uploads';
const DELETED_KEY = 'chen-portfolio-deleted-ids';
const CATEGORY_OVERRIDES_KEY = 'chen-portfolio-cat-overrides';

export interface StoredUploadRecord {
  id: string;
  title: string;
  titleZh: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  accentLabel: string;
  year: string;
  role: string;
  client: string;
  description: string;
  outcome: string;
  tools: string[];
  tags: string[];
  fit: 'cover' | 'contain';
  createdAt: number;
  imageBlob: Blob;
  videoBlob?: Blob;
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export function recordToProject(rec: StoredUploadRecord): ProjectItem {
  const image = URL.createObjectURL(rec.imageBlob);
  const video = rec.videoBlob ? URL.createObjectURL(rec.videoBlob) : undefined;
  return {
    id: rec.id,
    index: 'NEW',
    title: rec.title,
    titleZh: rec.titleZh,
    category: rec.category,
    categoryLabel: rec.categoryLabel,
    year: rec.year,
    role: rec.role || 'Creator',
    client: rec.client || 'Personal Archive',
    image,
    video,
    fit: rec.fit,
    accentLabel: rec.accentLabel,
    description: rec.description || '通过本地管理面板上传的作品。',
    outcome: rec.outcome || '已保存在当前浏览器本地存储（IndexedDB）。',
    tools: rec.tools.length > 0 ? rec.tools : ['Personal Upload'],
    tags: rec.tags,
  };
}

export async function loadUploadedWorks(): Promise<ProjectItem[]> {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const records = (req.result as StoredUploadRecord[]).sort(
          (a, b) => b.createdAt - a.createdAt
        );
        resolve(records.map(recordToProject));
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function saveUploadedWork(
  record: StoredUploadRecord
): Promise<ProjectItem> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  return recordToProject(record);
}

export async function deleteUploadedWork(id: string): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function loadDeletedBuiltInIds(): string[] {
  try {
    const raw = localStorage.getItem(DELETED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDeletedBuiltInIds(ids: string[]): void {
  try {
    localStorage.setItem(DELETED_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage errors
  }
}

export async function updateUploadedWorkCategory(
  id: string,
  category: Exclude<CategoryId, 'all'>,
  categoryLabel: string,
  accentLabel: string
): Promise<boolean> {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const getReq = store.get(id);
      getReq.onsuccess = () => {
        const rec = getReq.result as StoredUploadRecord | undefined;
        if (!rec) {
          resolve(false);
          return;
        }
        rec.category = category;
        rec.categoryLabel = categoryLabel;
        rec.accentLabel = accentLabel;
        store.put(rec);
        tx.oncomplete = () => resolve(true);
      };
      getReq.onerror = () => reject(getReq.error);
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    return false;
  }
}

export function loadCategoryOverrides(): Record<
  string,
  Exclude<CategoryId, 'all'>
> {
  try {
    const raw = localStorage.getItem(CATEGORY_OVERRIDES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveCategoryOverrides(
  overrides: Record<string, Exclude<CategoryId, 'all'>>
): void {
  try {
    localStorage.setItem(CATEGORY_OVERRIDES_KEY, JSON.stringify(overrides));
  } catch {
    // ignore storage errors
  }
}
