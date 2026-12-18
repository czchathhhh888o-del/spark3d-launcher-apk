import type { Express, Request, Response } from 'express';
import { Readable } from 'node:stream';
import {
  MOVIE_CATALOG,
  buildVttContent,
  findMovieById,
  type MovieItem,
} from '../src/data/movieCatalog.ts';

const ALLOWED_VIDEO_HOSTS = new Set([
  'download.blender.org',
  'media.w3.org',
  'archive.org',
]);

const VERIFIED_FALLBACK_MP4 = 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4';

function isAllowedUpstreamUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    if (ALLOWED_VIDEO_HOSTS.has(host)) return true;
    if (host.endsWith('.archive.org')) return true;
    if (host.endsWith('.apple.com') || host.endsWith('.mzstatic.com')) return true;
    return false;
  } catch {
    return false;
  }
}

function isAllowedPosterUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    return (
      host.endsWith('.mzstatic.com') ||
      host === 'archive.org' ||
      host.endsWith('.archive.org')
    );
  } catch {
    return false;
  }
}

function sanitizeDownloadFilename(title: string, quality: string): string {
  const cleanTitle =
    title
      .replace(/[^a-zA-Z0-9\s_-]/g, '')
      .trim()
      .replace(/\s+/g, '_')
      .slice(0, 50) || 'CZ_Netflix_Movie';
  const cleanQuality = quality === '720p' ? '720p_HD' : '1080p_Full_HD';
  return `${cleanTitle}_Hindi_Dub_${cleanQuality}_CZ_Netflix.mp4`;
}

async function fetchUpstreamVideo(
  url: string,
  rangeHeader?: string
): Promise<globalThis.Response> {
  const headers: Record<string, string> = {
    'User-Agent': 'Mozilla/5.0 (compatible; CZNetflix/1.0)',
  };
  if (rangeHeader) {
    headers.Range = rangeHeader;
  }
  return fetch(url, {
    method: 'GET',
    headers,
    redirect: 'follow',
    signal: AbortSignal.timeout(15000),
  });
}

async function searchArchiveMovies(cleanedQuery: string): Promise<MovieItem[]> {
  try {
    // Search specifically in title so unrelated newsreels don't pollute search results
    const searchUrl = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(
      `title:(${cleanedQuery}) AND mediatype:(movies) AND format:(MPEG4 OR h.264)`
    )}&fl[]=identifier&fl[]=title&fl[]=description&fl[]=year&fl[]=creator&sort[]=downloads+desc&rows=5&output=json`;

    const archiveRes = await fetch(searchUrl, {
      headers: { 'User-Agent': 'CZ-Netflix-Discovery/1.0' },
      signal: AbortSignal.timeout(5000),
    });

    if (!archiveRes.ok) return [];

    const json = (await archiveRes.json()) as {
      response?: {
        docs?: Array<{
          identifier?: string;
          title?: string;
          description?: string;
          year?: string | number;
          creator?: string | string[];
        }>;
      };
    };

    const docs = json.response?.docs || [];
    const results = await Promise.all(
      docs.slice(0, 4).map(async (doc): Promise<MovieItem | null> => {
        const identifier = typeof doc.identifier === 'string' ? doc.identifier.trim() : '';
        if (!identifier) return null;

        try {
          const metaRes = await fetch(
            `https://archive.org/metadata/${encodeURIComponent(identifier)}/files`,
            { signal: AbortSignal.timeout(4000) }
          );
          if (!metaRes.ok) return null;
          const metaJson = (await metaRes.json()) as {
            result?: Array<{
              name?: string;
              size?: string;
            }>;
          };

          const mp4File = (metaJson.result || []).find(
            (f) =>
              typeof f.name === 'string' &&
              f.name.toLowerCase().endsWith('.mp4') &&
              !f.name.toLowerCase().includes('.thumbs')
          );
          if (!mp4File?.name) return null;

          const sizeBytes = Number(mp4File.size || 0);
          const fileSizeMb =
            sizeBytes > 0 ? Math.max(12, Math.round(sizeBytes / (1024 * 1024))) : 160;
          const yearNum = Number(doc.year) || 1965;
          const title = typeof doc.title === 'string' ? doc.title.slice(0, 80) : identifier;
          const director = Array.isArray(doc.creator)
            ? String(doc.creator[0] || 'Classic Cinema')
            : typeof doc.creator === 'string'
              ? doc.creator.slice(0, 50)
              : 'Open Cinema Archive';
          const descRaw =
            typeof doc.description === 'string'
              ? doc.description.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 240)
              : 'Full-length public domain feature film ready for ad-free HD streaming and direct MP4 download.';

          const videoUrl = `https://archive.org/download/${encodeURIComponent(
            identifier
          )}/${encodeURIComponent(mp4File.name).replace(/%2F/g, '/')}`;

          const posterRaw = `https://archive.org/services/img/${encodeURIComponent(identifier)}`;

          return {
            id: `ia-${identifier}`,
            title,
            hindiTitle: title,
            originalLang: 'English',
            region: 'english',
            genres: ['Full Feature', 'Open Cinema'],
            searchKeywords: [title.toLowerCase(), cleanedQuery.toLowerCase()],
            year: yearNum,
            durationLabel: 'Full Movie',
            durationSec: 4200,
            quality: '720p HD',
            fileSizeMb,
            rating: 'U/A 13+',
            director,
            cast: [director],
            hindiSynopsis: descRaw,
            englishSynopsis: descRaw,
            audioTracks: ['Hindi Dub (Live Voice)', 'English Original'],
            backdropUrl: `/api/movies/poster?url=${encodeURIComponent(posterRaw)}`,
            palette: {
              from: '#181820',
              via: '#111218',
              to: '#08080B',
              accent: '#E50914',
            },
            videoUrl,
            fallbackVideoUrl: VERIFIED_FALLBACK_MP4,
            hindiCues: [
              {
                start: 1,
                end: 8,
                hi: `${title} — सीज़ेड नेटफ्लिक्स पर एड-फ्री स्ट्रीमिंग शुरू हो गई है।`,
                en: `${title} — Ad-free HD stream on CZ Netflix`,
              },
              {
                start: 9,
                end: 18,
                hi: descRaw.slice(0, 140),
                en: descRaw.slice(0, 140),
              },
            ],
            isDiscovered: true,
            isPreviewOnly: false,
            sourceLabel: 'Full Public-Domain Movie',
          };
        } catch {
          return null;
        }
      })
    );

    return results.filter((item): item is MovieItem => item !== null);
  } catch {
    return [];
  }
}

interface ItunesTrackResult {
  kind?: string;
  trackId?: number;
  trackName?: string;
  artistName?: string;
  primaryGenreName?: string;
  releaseDate?: string;
  trackTimeMillis?: number;
  contentAdvisoryRating?: string;
  longDescription?: string;
  shortDescription?: string;
  artworkUrl100?: string;
  previewUrl?: string;
}

async function queryItunesStore(rawQuery: string, country: 'US' | 'IN'): Promise<ItunesTrackResult[]> {
  try {
    // Note: iTunes Search API returns feature-movie tracks cleanly when entity=movie is omitted
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(
      rawQuery
    )}&country=${country}&limit=40`;

    const res = await fetch(url, {
      headers: { 'User-Agent': 'CZ-Netflix-Search/1.0' },
      signal: AbortSignal.timeout(5500),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { results?: ItunesTrackResult[] };
    return (data.results || []).filter(
      (item) =>
        item.kind === 'feature-movie' &&
        Boolean(item.trackName) &&
        Boolean(item.previewUrl) &&
        isAllowedUpstreamUrl(String(item.previewUrl))
    );
  } catch {
    return [];
  }
}

async function searchGlobalMovieDirectory(rawQuery: string): Promise<MovieItem[]> {
  const [usItems, inItems] = await Promise.all([
    queryItunesStore(rawQuery, 'US'),
    queryItunesStore(rawQuery, 'IN'),
  ]);

  const queryLower = rawQuery.toLowerCase().trim();
  const deduped = new Map<number, ItunesTrackResult>();
  for (const item of [...usItems, ...inItems]) {
    if (item.trackId && !deduped.has(item.trackId)) {
      deduped.set(item.trackId, item);
    }
  }

  // Sort exact & title-prefix matches first
  const sorted = Array.from(deduped.values()).sort((a, b) => {
    const aName = (a.trackName || '').toLowerCase();
    const bName = (b.trackName || '').toLowerCase();
    const aScore = aName === queryLower ? 3 : aName.startsWith(queryLower) ? 2 : aName.includes(queryLower) ? 1 : 0;
    const bScore = bName === queryLower ? 3 : bName.startsWith(queryLower) ? 2 : bName.includes(queryLower) ? 1 : 0;
    return bScore - aScore;
  });

  const movies: MovieItem[] = [];
  for (const item of sorted.slice(0, 12)) {
    if (!item.trackName || !item.previewUrl) continue;

    const year = item.releaseDate ? new Date(item.releaseDate).getFullYear() || 2024 : 2024;
    const runtimeMins = item.trackTimeMillis
      ? Math.max(1, Math.round(item.trackTimeMillis / 60000))
      : 120;
    const durationLabel =
      runtimeMins >= 60
        ? `${Math.floor(runtimeMins / 60)}h ${runtimeMins % 60}m`
        : `${runtimeMins}m`;

    const hiResArt = item.artworkUrl100
      ? item.artworkUrl100.replace(/100x100bb/i, '600x600bb')
      : '';
    const posterProxy = hiResArt
      ? `/api/movies/poster?url=${encodeURIComponent(hiResArt)}`
      : null;

    const synopsis = (
      item.longDescription ||
      item.shortDescription ||
      `${item.trackName} directed by ${item.artistName || 'Feature Filmmaker'}.`
    )
      .replace(/\s+/g, ' ')
      .trim();

    const genre = item.primaryGenreName || 'Feature Film';
    const isAnimeOrJp =
      genre.toLowerCase().includes('anime') ||
      /naruto|boruto|suzume|tokyo|demon slayer|one piece|ghibli|spirited|your name/i.test(
        item.trackName
      );

    movies.push({
      id: `dir-${item.trackId || Math.random().toString(36).slice(2, 9)}`,
      title: item.trackName,
      hindiTitle: item.trackName,
      originalLang: isAnimeOrJp ? 'Japanese' : 'Hollywood',
      region: isAnimeOrJp ? 'japanese' : 'hollywood',
      genres: [genre, 'HD Preview'],
      searchKeywords: [item.trackName.toLowerCase(), genre.toLowerCase(), queryLower],
      year,
      durationLabel: `${durationLabel} (HD Preview)`,
      durationSec: 120,
      quality: '1080p Full HD',
      fileSizeMb: 28,
      rating: item.contentAdvisoryRating || 'PG-13',
      director: item.artistName || 'Cinema Studio',
      cast: [item.artistName || 'Featured Cast'],
      hindiSynopsis: synopsis,
      englishSynopsis: synopsis,
      audioTracks: ['Hindi Dub (Live Voice)', 'Original Audio'],
      backdropUrl: posterProxy,
      palette: {
        from: '#18181F',
        via: '#121218',
        to: '#08080B',
        accent: '#E50914',
      },
      videoUrl: item.previewUrl,
      fallbackVideoUrl: VERIFIED_FALLBACK_MP4,
      hindiCues: [
        {
          start: 1,
          end: 8,
          hi: `${item.trackName} (${year}) — हिंदी डब प्रीव्यू`,
          en: `${item.trackName} (${year}) — HD Preview`,
        },
        {
          start: 9,
          end: 24,
          hi: synopsis.slice(0, 180),
          en: synopsis.slice(0, 180),
        },
      ],
      isDiscovered: true,
      isPreviewOnly: true,
      sourceLabel: 'Official HD Trailer & Synopsis',
    });
  }

  return movies;
}

export function attachMovieRoutes(app: Express): void {
  app.get('/api/movies/catalog', (req: Request, res: Response) => {
    const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
    const region = typeof req.query.region === 'string' ? req.query.region.trim().toLowerCase() : 'all';

    const items = MOVIE_CATALOG.filter((movie) => {
      if (region !== 'all' && movie.region !== region) return false;
      if (!q) return true;
      const haystack = [
        movie.title,
        movie.hindiTitle,
        movie.originalLang,
        movie.director,
        movie.hindiSynopsis,
        movie.englishSynopsis,
        ...movie.genres,
        ...movie.searchKeywords,
        ...movie.cast,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    res.json({ movies: items, total: items.length });
  });

  app.get('/api/movies/discover', async (req: Request, res: Response) => {
    const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    if (!rawQuery || rawQuery.length < 2) {
      res.json({ movies: [] });
      return;
    }

    const cleaned = rawQuery.replace(/[^a-zA-Z0-9\s-]/g, ' ').trim();
    if (!cleaned) {
      res.json({ movies: [] });
      return;
    }

    const [archiveResults, directoryResults] = await Promise.all([
      searchArchiveMovies(cleaned),
      searchGlobalMovieDirectory(rawQuery),
    ]);

    const seenTitles = new Set<string>();
    const merged: MovieItem[] = [];

    for (const item of [...archiveResults, ...directoryResults]) {
      const key = item.title.toLowerCase().trim();
      if (seenTitles.has(key)) continue;
      seenTitles.add(key);
      merged.push(item);
    }

    res.json({ movies: merged });
  });

  app.get('/api/movies/poster', async (req: Request, res: Response) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    if (!rawUrl || !isAllowedPosterUrl(rawUrl)) {
      res.status(400).end();
      return;
    }

    try {
      const upstream = await fetch(rawUrl, {
        headers: { 'User-Agent': 'CZ-Netflix-Poster/1.0' },
        signal: AbortSignal.timeout(5000),
      });
      if (!upstream.ok) {
        res.status(404).end();
        return;
      }
      const contentType = upstream.headers.get('content-type') || 'image/jpeg';
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      const buf = Buffer.from(await upstream.arrayBuffer());
      res.send(buf);
    } catch {
      res.status(404).end();
    }
  });

  app.get('/api/movies/:id/subtitles/:lang.vtt', (req: Request, res: Response) => {
    const id = String(req.params.id || '');
    const lang = req.params.lang === 'en' ? 'en' : 'hi';
    const movie = findMovieById(id) || {
      ...MOVIE_CATALOG[0],
      id,
      hindiCues: [
        {
          start: 1,
          end: 6,
          hi: 'CZ Netflix — Hindi Dubbed HD',
          en: 'CZ Netflix — HD Subtitles',
        },
      ],
    };

    res.setHeader('Content-Type', 'text/vtt; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(buildVttContent(movie, lang));
  });

  const handleVideoProxy = async (req: Request, res: Response, asDownload: boolean) => {
    const id = typeof req.query.id === 'string' ? req.query.id : '';
    const customUrl = typeof req.query.url === 'string' ? req.query.url : '';
    const customTitle = typeof req.query.title === 'string' ? req.query.title : '';
    const quality = typeof req.query.quality === 'string' ? req.query.quality : '1080p';

    const movie = id ? findMovieById(id) : undefined;
    let targetUrl = movie?.videoUrl || '';
    const fallbackUrl = movie?.fallbackVideoUrl || VERIFIED_FALLBACK_MP4;
    const movieTitle = movie?.title || customTitle || 'CZ_Netflix_Movie';

    if (!targetUrl && customUrl) {
      if (!isAllowedUpstreamUrl(customUrl)) {
        res.status(400).json({ error: 'Unsupported media host.' });
        return;
      }
      targetUrl = customUrl;
    }

    if (!targetUrl) {
      res.status(404).json({ error: 'Movie not found.' });
      return;
    }

    const rangeHeader = typeof req.headers.range === 'string' ? req.headers.range : undefined;

    try {
      let upstream: globalThis.Response;
      try {
        upstream = await fetchUpstreamVideo(targetUrl, rangeHeader);
        if (!upstream.ok && upstream.status !== 206) {
          throw new Error(`Upstream status ${upstream.status}`);
        }
      } catch {
        upstream = await fetchUpstreamVideo(fallbackUrl, rangeHeader);
      }

      if (!upstream.ok && upstream.status !== 206) {
        res.status(502).json({ error: 'Unable to reach HD video stream.' });
        return;
      }

      const rawType = upstream.headers.get('content-type') || 'video/mp4';
      const normalizedType =
        rawType.includes('quicktime') || rawType.includes('x-m4v') || rawType.includes('video')
          ? rawType
          : 'video/mp4';
      const contentLength = upstream.headers.get('content-length');
      const contentRange = upstream.headers.get('content-range');
      const acceptRanges = upstream.headers.get('accept-ranges') || 'bytes';

      res.status(upstream.status === 206 ? 206 : 200);
      res.setHeader('Content-Type', normalizedType);
      res.setHeader('Accept-Ranges', acceptRanges);
      res.setHeader('Access-Control-Allow-Origin', '*');

      if (contentLength) res.setHeader('Content-Length', contentLength);
      if (contentRange) res.setHeader('Content-Range', contentRange);

      if (asDownload) {
        const filename = sanitizeDownloadFilename(movieTitle, quality);
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        res.setHeader('Cache-Control', 'no-store');
      } else {
        res.setHeader('Cache-Control', 'public, max-age=3600');
      }

      if (!upstream.body) {
        res.end();
        return;
      }

      const nodeStream = Readable.fromWeb(
        upstream.body as unknown as import('node:stream/web').ReadableStream
      );
      nodeStream.on('error', () => {
        if (!res.headersSent) {
          res.status(500).end();
        } else {
          res.end();
        }
      });
      req.on('close', () => {
        nodeStream.destroy();
      });
      nodeStream.pipe(res);
    } catch (err) {
      if (!res.headersSent) {
        res.status(502).json({
          error: err instanceof Error ? err.message : 'Video stream error.',
        });
      }
    }
  };

  app.get('/api/movies/stream', (req: Request, res: Response) => {
    void handleVideoProxy(req, res, false);
  });

  app.get('/api/movies/download', (req: Request, res: Response) => {
    void handleVideoProxy(req, res, true);
  });
}
