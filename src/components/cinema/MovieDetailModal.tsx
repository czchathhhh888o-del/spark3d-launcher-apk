import React, { useEffect, useState } from 'react';
import { Check, Download, Film, Loader2, Play, Plus, X } from 'lucide-react';
import type { MovieItem } from '../../data/movieCatalog';
import { formatMegabytes, type DownloadProgressState } from '../../lib/offlineGallery';

interface MovieDetailModalProps {
  movie: MovieItem;
  isSaved: boolean;
  isInList: boolean;
  downloadProgress?: DownloadProgressState | null;
  relatedMovies: MovieItem[];
  onPlay: (movie: MovieItem) => void;
  onDownload: (movie: MovieItem, quality: '1080p' | '720p') => void;
  onToggleList: (movieId: string) => void;
  onSelectMovie: (movie: MovieItem) => void;
  onClose: () => void;
}

export const MovieDetailModal: React.FC<MovieDetailModalProps> = ({
  movie,
  isSaved,
  isInList,
  downloadProgress,
  relatedMovies,
  onPlay,
  onDownload,
  onToggleList,
  onSelectMovie,
  onClose,
}) => {
  const [selectedQuality, setSelectedQuality] = useState<'1080p' | '720p'>(
    movie.quality.includes('720') ? '720p' : '1080p'
  );
  const [imgFailed, setImgFailed] = useState(false);
  const [translatedHindiSynopsis, setTranslatedHindiSynopsis] = useState<string | null>(null);

  useEffect(() => {
    setImgFailed(false);
    setTranslatedHindiSynopsis(null);
    if (!movie.isDiscovered || !movie.englishSynopsis) return;

    let cancelled = false;
    fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: movie.englishSynopsis.slice(0, 450),
        targetLang: 'hi',
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { translatedText?: string } | null) => {
        if (!cancelled && data?.translatedText) {
          setTranslatedHindiSynopsis(data.translatedText);
        }
      })
      .catch(() => {
        // Keep English fallback quietly
      });

    return () => {
      cancelled = true;
    };
  }, [movie]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const isDownloading = downloadProgress?.movieId === movie.id;
  const estSizeMb =
    selectedQuality === '1080p' ? movie.fileSizeMb : Math.max(18, Math.round(movie.fileSizeMb * 0.58));

  return (
    <div
      className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm overflow-y-auto p-4 sm:p-6 flex items-start justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={movie.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl rounded-2xl bg-[#141418] border border-white/10 overflow-hidden my-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/75 border border-white/15 text-white hover:bg-black cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero 16:9 Cinema Frame */}
        <div className="relative aspect-video w-full bg-[#0A0A0C] overflow-hidden">
          {movie.backdropUrl && !imgFailed ? (
            <img
              src={movie.backdropUrl}
              alt={movie.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className="h-full w-full flex items-end p-8"
              style={{
                background: `linear-gradient(135deg, ${movie.palette.from} 0%, ${movie.palette.via} 55%, ${movie.palette.to} 100%)`,
              }}
            >
              <Film className="w-16 h-16 text-white/15" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-[#141418]/45 to-transparent" />

          <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 space-y-4">
            <div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                {movie.title}
              </h2>
              <p className="text-sm sm:text-base text-white/80 mt-1">
                {movie.sourceLabel || `${movie.originalLang} Cinema · Hindi Dubbed Audio Available`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onPlay(movie)}
                className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-[#E50914] hover:bg-[#F6121D] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{movie.isPreviewOnly ? 'Watch HD Preview' : 'Play Now (HD)'}</span>
              </button>

              <button
                type="button"
                onClick={() => onDownload(movie, selectedQuality)}
                disabled={isDownloading}
                className={`inline-flex items-center gap-2 h-11 px-5 rounded-lg text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  isSaved
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200 hover:bg-emerald-500/30'
                    : 'bg-white text-black border-white hover:bg-white/90'
                } disabled:opacity-60`}
              >
                {isDownloading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="tabular-nums">
                      Downloading {downloadProgress?.percent ?? 0}%
                    </span>
                  </>
                ) : isSaved ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Saved in Gallery — Download Again</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>
                      {movie.isPreviewOnly
                        ? `Download HD Preview (${selectedQuality})`
                        : `Download HD to Gallery (${selectedQuality})`}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleList(movie.id)}
                className="inline-flex items-center gap-2 h-11 px-4 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                {isInList ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{isInList ? 'In My List' : 'My List'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Active Download Bar */}
        {isDownloading && downloadProgress && (
          <div className="px-6 sm:px-8 py-3 bg-[#0E0E12] border-y border-white/10">
            <div className="flex items-center justify-between text-xs text-[#F5F5F7] mb-1.5 tabular-nums">
              <span>
                {downloadProgress.status === 'saving'
                  ? 'Saving MP4 file to your device gallery...'
                  : 'Downloading clean HD MP4 stream without ads...'}
              </span>
              <span>
                {formatMegabytes(downloadProgress.loadedBytes)} /{' '}
                {formatMegabytes(downloadProgress.totalBytes)} ({downloadProgress.percent}%)
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#E50914] transition-all duration-150"
                style={{ width: `${downloadProgress.percent}%` }}
              />
            </div>
          </div>
        )}

        {/* Movie Metadata & Synopsis */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#A1A1AA] tabular-nums">
              <span className="text-emerald-400 font-semibold">100% Ad-Free</span>
              <span aria-hidden="true">·</span>
              <span>{movie.year}</span>
              <span aria-hidden="true">·</span>
              <span>{movie.durationLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{movie.rating}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#F5F5F7]">{movie.originalLang}</span>
            </div>

            <p className="text-sm sm:text-base text-[#F5F5F7]/90 leading-relaxed">
              {movie.englishSynopsis}
            </p>

            {(translatedHindiSynopsis || (!movie.isDiscovered && movie.hindiSynopsis)) && (
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                Hindi Story / Dubbing Preview: {translatedHindiSynopsis || movie.hindiSynopsis}
              </p>
            )}

            {movie.isPreviewOnly && (
              <p className="text-xs text-[#A1A1AA]">
                Commercial studio release: Live HD preview stream and Hindi voice narration are playable directly here; full-length licensed playback requires an official streaming subscription.
              </p>
            )}
          </div>

          <div className="md:col-span-4 space-y-4 text-xs sm:text-sm">
            <div>
              <p className="text-[#A1A1AA] mb-1.5">Select Download Quality</p>
              <div className="grid grid-cols-2 gap-2">
                {(['1080p', '720p'] as const).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setSelectedQuality(q)}
                    className={`h-9 px-3 rounded-lg border text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                      selectedQuality === q
                        ? 'bg-[#E50914] border-[#E50914] text-white'
                        : 'bg-white/[0.05] border-white/10 text-[#F5F5F7] hover:bg-white/10'
                    }`}
                  >
                    {q === '1080p' ? '1080p Full HD' : '720p HD'}
                  </button>
                ))}
              </div>
              <p className="mt-1.5 text-[11px] text-[#A1A1AA] tabular-nums">
                Estimated size: ~{estSizeMb} MB · Direct MP4 Gallery Save
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/[0.08]">
              <p className="text-[#A1A1AA]">
                Audio: <span className="text-[#F5F5F7]">Hindi Dub · {movie.originalLang}</span>
              </p>
              <p className="text-[#A1A1AA]">
                Genres: <span className="text-[#F5F5F7]">{movie.genres.join(' · ')}</span>
              </p>
              <p className="text-[#A1A1AA]">
                Director: <span className="text-[#F5F5F7]">{movie.director}</span>
              </p>
              <p className="text-[#A1A1AA]">
                Cast: <span className="text-[#F5F5F7]">{movie.cast.join(', ')}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Related Movies */}
        {relatedMovies.length > 0 && (
          <div className="px-6 sm:px-8 pb-8 pt-2 border-t border-white/[0.07]">
            <h3 className="font-display text-base font-semibold text-white mb-4">
              More Like This
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedMovies.slice(0, 3).map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectMovie(rel)}
                  className="text-left rounded-xl bg-[#0E0E12] border border-white/[0.08] p-3.5 hover:border-white/25 transition-colors cursor-pointer"
                >
                  <p className="font-display text-sm font-semibold text-white line-clamp-1">
                    {rel.title}
                  </p>
                  <p className="text-xs text-[#A1A1AA] line-clamp-1 mt-0.5">
                    {rel.genres.slice(0, 2).join(' · ')}
                  </p>
                  <p className="text-[11px] text-[#A1A1AA] mt-2 tabular-nums">
                    {rel.quality} · Hindi Dub · {rel.durationLabel}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
