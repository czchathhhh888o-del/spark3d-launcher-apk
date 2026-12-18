import type { MovieItem } from '../data/movieCatalog';

export interface SavedGalleryMovie {
  id: string;
  title: string;
  hindiTitle: string;
  originalLang: MovieItem['originalLang'];
  region: MovieItem['region'];
  genres: string[];
  year: number;
  durationLabel: string;
  quality: '1080p' | '720p';
  sizeBytes: number;
  savedAt: number;
  backdropUrl: string | null;
  palette: MovieItem['palette'];
  movieSnapshot: MovieItem;
}

export interface DownloadProgressState {
  movieId: string;
  title: string;
  quality: '1080p' | '720p';
  loadedBytes: number;
  totalBytes: number;
  percent: number;
  status: 'downloading' | 'saving' | 'error';
  error?: string;
}

const DB_NAME = 'cz_netflix_gallery_db';
const DB_VERSION = 1;
const STORE_META = 'gallery_meta';
const STORE_BLOBS = 'gallery_blobs';

function openGalleryDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable in this browser.'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_BLOBS)) {
        db.createObjectStore(STORE_BLOBS);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open gallery storage.'));
  });
}

export async function listSavedMovies(): Promise<SavedGalleryMovie[]> {
  try {
    const db = await openGalleryDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_META, 'readonly');
      const store = tx.objectStore(STORE_META);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = (req.result || []) as SavedGalleryMovie[];
        rows.sort((a, b) => b.savedAt - a.savedAt);
        resolve(rows);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function getSavedVideoBlob(movieId: string): Promise<Blob | null> {
  try {
    const db = await openGalleryDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_BLOBS, 'readonly');
      const req = tx.objectStore(STORE_BLOBS).get(movieId);
      req.onsuccess = () => resolve((req.result as Blob) || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function saveVideoToIndexedDb(
  movie: MovieItem,
  blob: Blob,
  quality: '1080p' | '720p'
): Promise<SavedGalleryMovie> {
  const db = await openGalleryDb();
  const entry: SavedGalleryMovie = {
    id: movie.id,
    title: movie.title,
    hindiTitle: movie.hindiTitle,
    originalLang: movie.originalLang,
    region: movie.region,
    genres: movie.genres,
    year: movie.year,
    durationLabel: movie.durationLabel,
    quality,
    sizeBytes: blob.size,
    savedAt: Date.now(),
    backdropUrl: movie.backdropUrl,
    palette: movie.palette,
    movieSnapshot: movie,
  };

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction([STORE_META, STORE_BLOBS], 'readwrite');
    tx.objectStore(STORE_META).put(entry);
    tx.objectStore(STORE_BLOBS).put(blob, movie.id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error('Failed to write movie to gallery.'));
  });

  return entry;
}

export async function removeSavedMovie(movieId: string): Promise<void> {
  const db = await openGalleryDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction([STORE_META, STORE_BLOBS], 'readwrite');
    tx.objectStore(STORE_META).delete(movieId);
    tx.objectStore(STORE_BLOBS).delete(movieId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error('Failed to remove movie from gallery.'));
  });
}

export function buildDeviceFilename(title: string, quality: '1080p' | '720p'): string {
  const safe =
    title
      .replace(/[^a-zA-Z0-9\s_-]/g, '')
      .trim()
      .replace(/\s+/g, '_')
      .slice(0, 48) || 'CZ_Netflix_Movie';
  return `${safe}_Hindi_Dub_${quality}_HD_CZ_Netflix.mp4`;
}

export function triggerBlobDownloadToDevice(blob: Blob, filename: string): void {
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 15000);
}

export function buildMovieStreamUrl(movie: MovieItem): string {
  if (movie.isDiscovered) {
    return `/api/movies/stream?url=${encodeURIComponent(movie.videoUrl)}&title=${encodeURIComponent(movie.title)}`;
  }
  return `/api/movies/stream?id=${encodeURIComponent(movie.id)}`;
}

export function buildMovieDownloadUrl(movie: MovieItem, quality: '1080p' | '720p'): string {
  if (movie.isDiscovered) {
    return `/api/movies/download?url=${encodeURIComponent(movie.videoUrl)}&title=${encodeURIComponent(movie.title)}&quality=${quality}`;
  }
  return `/api/movies/download?id=${encodeURIComponent(movie.id)}&quality=${quality}`;
}

export async function downloadMovieToGallery(
  movie: MovieItem,
  quality: '1080p' | '720p',
  onProgress: (state: DownloadProgressState) => void,
  signal?: AbortSignal
): Promise<SavedGalleryMovie> {
  const downloadUrl = buildMovieDownloadUrl(movie, quality);
  const estimatedBytes = Math.max(10, movie.fileSizeMb) * 1024 * 1024;

  onProgress({
    movieId: movie.id,
    title: movie.title,
    quality,
    loadedBytes: 0,
    totalBytes: estimatedBytes,
    percent: 1,
    status: 'downloading',
  });

  const response = await fetch(downloadUrl, { signal });
  if (!response.ok) {
    throw new Error(`Download failed (HTTP ${response.status})`);
  }

  const headerLength = Number(response.headers.get('content-length') || 0);
  const totalBytes = headerLength > 0 ? headerLength : estimatedBytes;

  if (!response.body) {
    const blob = await response.blob();
    const saved = await saveVideoToIndexedDb(movie, blob, quality);
    triggerBlobDownloadToDevice(blob, buildDeviceFilename(movie.title, quality));
    return saved;
  }

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let loadedBytes = 0;
  let lastReport = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      chunks.push(value);
      loadedBytes += value.byteLength;
      const now = performance.now();
      if (now - lastReport > 120) {
        lastReport = now;
        const pct = Math.min(98, Math.max(2, Math.round((loadedBytes / totalBytes) * 100)));
        onProgress({
          movieId: movie.id,
          title: movie.title,
          quality,
          loadedBytes,
          totalBytes,
          percent: pct,
          status: 'downloading',
        });
      }
    }
  }

  onProgress({
    movieId: movie.id,
    title: movie.title,
    quality,
    loadedBytes,
    totalBytes: loadedBytes,
    percent: 99,
    status: 'saving',
  });

  const blob = new Blob(chunks as BlobPart[], { type: 'video/mp4' });
  const saved = await saveVideoToIndexedDb(movie, blob, quality);
  triggerBlobDownloadToDevice(blob, buildDeviceFilename(movie.title, quality));
  return saved;
}

export function formatMegabytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 MB';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1024) {
    return `${(mb / 1024).toFixed(2)} GB`;
  }
  return `${mb.toFixed(1)} MB`;
}

const MY_LIST_KEY = 'cz_netflix_my_list_v1';
const PROGRESS_KEY = 'cz_netflix_watch_progress_v1';

export function readMyListIds(): string[] {
  try {
    const raw = localStorage.getItem(MY_LIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function writeMyListIds(ids: string[]): void {
  try {
    localStorage.setItem(MY_LIST_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

export function readWatchProgress(): Record<string, { timeSec: number; durationSec: number; updatedAt: number }> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) || {};
  } catch {
    return {};
  }
}

export function writeWatchProgress(movieId: string, timeSec: number, durationSec: number): void {
  try {
    const current = readWatchProgress();
    current[movieId] = {
      timeSec,
      durationSec: Math.max(1, durationSec),
      updatedAt: Date.now(),
    };
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage quota errors
  }
}
