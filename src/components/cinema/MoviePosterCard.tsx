import React, { useState } from 'react';
import { Check, Download, Film, Info, Play, Plus } from 'lucide-react';
import type { MovieItem } from '../../data/movieCatalog';
import type { DownloadProgressState } from '../../lib/offlineGallery';

interface MoviePosterCardProps {
  movie: MovieItem;
  isSaved: boolean;
  isInList: boolean;
  downloadProgress?: DownloadProgressState;
  watchPercent?: number;
  onPlay: (movie: MovieItem) => void;
  onDownload: (movie: MovieItem) => void;
  onSelect: (movie: MovieItem) => void;
  onToggleList: (movieId: string) => void;
}

export const MoviePosterCard: React.FC<MoviePosterCardProps> = ({
  movie,
  isSaved,
  isInList,
  downloadProgress,
  watchPercent,
  onPlay,
  onDownload,
  onSelect,
  onToggleList,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showFallbackArt = !movie.backdropUrl || imgFailed;

  const isDownloading = Boolean(downloadProgress && downloadProgress.movieId === movie.id);

  return (
    <article className="group relative flex flex-col rounded-xl bg-[#141418] border border-white/[0.07] overflow-hidden transition-transform duration-200 hover:scale-[1.025] hover:border-white/20 focus-within:border-[#E50914]">
      {/* 16:9 Cinema Frame */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(movie)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(movie);
          }
        }}
        className="relative aspect-video w-full overflow-hidden bg-[#0E0E12] cursor-pointer focus:outline-none"
        aria-label={movie.title}
      >
        {!showFallbackArt && movie.backdropUrl ? (
          <img
            src={movie.backdropUrl}
            alt={movie.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            className="h-full w-full relative flex flex-col justify-between p-4"
            style={{
              background: `linear-gradient(135deg, ${movie.palette.from} 0%, ${movie.palette.via} 55%, ${movie.palette.to} 100%)`,
            }}
          >
            <svg
              className="absolute inset-0 h-full w-full opacity-20 pointer-events-none"
              viewBox="0 0 320 180"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="256" cy="56" r="68" stroke="white" strokeOpacity="0.22" strokeWidth="1" />
              <circle cx="256" cy="56" r="42" stroke={movie.palette.accent} strokeOpacity="0.45" strokeWidth="1.2" />
              <line x1="0" y1="142" x2="320" y2="142" stroke="white" strokeOpacity="0.1" />
              <line x1="24" y1="0" x2="24" y2="180" stroke="white" strokeOpacity="0.08" />
            </svg>

            <div className="relative flex items-center justify-between text-[11px] font-medium text-white/65">
              <span>{movie.originalLang}</span>
              <Film className="w-4 h-4 text-white/45" />
            </div>

            <div className="relative">
              <p className="font-display text-lg font-bold tracking-tight text-white leading-tight line-clamp-2">
                {movie.title}
              </p>
              <p className="mt-0.5 text-xs text-white/75 line-clamp-1">
                {movie.genres.slice(0, 2).join(' · ')}
              </p>
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-black/25 to-transparent pointer-events-none" />

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E50914] text-white shadow-lg">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </span>
        </div>

        {typeof watchPercent === 'number' && watchPercent > 2 && watchPercent < 98 && (
          <div className="absolute bottom-0 inset-x-0 h-1 bg-white/20">
            <div
              className="h-full bg-[#E50914]"
              style={{ width: `${Math.min(100, Math.max(0, watchPercent))}%` }}
            />
          </div>
        )}

        {isDownloading && downloadProgress && (
          <div className="absolute bottom-0 inset-x-0 bg-black/85 px-3 py-2">
            <div className="flex items-center justify-between text-[11px] text-white font-medium mb-1">
              <span>{downloadProgress.status === 'saving' ? 'Saving to Gallery...' : 'Downloading HD...'}</span>
              <span className="tabular-nums">{downloadProgress.percent}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#E50914] transition-all duration-150"
                style={{ width: `${downloadProgress.percent}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-3.5 gap-3">
        <div>
          <button
            type="button"
            onClick={() => onSelect(movie)}
            className="text-left w-full focus:outline-none cursor-pointer"
          >
            <h3 className="font-display text-sm sm:text-[15px] font-semibold text-[#F5F5F7] leading-snug line-clamp-1 group-hover:text-white">
              {movie.title}
            </h3>
            <p className="text-xs text-[#A1A1AA] line-clamp-1 mt-0.5">
              {movie.isPreviewOnly ? 'Official HD Preview · Hindi Dub Narration' : movie.genres.slice(0, 2).join(' · ')}
            </p>
          </button>

          {/* Zero-Pill Unboxed Metadata */}
          <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-[#A1A1AA] tabular-nums">
            <span className="text-[#F5F5F7]/90 font-medium">{movie.quality}</span>
            <span aria-hidden="true">·</span>
            <span>Hindi Dub</span>
            <span aria-hidden="true">·</span>
            <span>{movie.durationLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{movie.year}</span>
          </div>
        </div>

        {/* Clean Action Row */}
        <div className="flex items-center gap-2 pt-1 border-t border-white/[0.06]">
          <button
            type="button"
            onClick={() => onPlay(movie)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-lg bg-[#E50914] hover:bg-[#F6121D] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{movie.isPreviewOnly ? 'Preview' : 'Watch'}</span>
          </button>

          <button
            type="button"
            onClick={() => onDownload(movie)}
            disabled={isDownloading}
            title={isSaved ? 'Saved in Gallery — Download again' : 'Direct HD Download to Gallery'}
            className={`inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              isSaved
                ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/25'
                : 'bg-white/[0.06] border-white/[0.1] text-[#F5F5F7] hover:bg-white/[0.12]'
            } disabled:opacity-50`}
          >
            {isSaved ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
            <span>{isDownloading ? `${downloadProgress?.percent ?? 0}%` : isSaved ? 'Saved' : 'Download'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleList(movie.id)}
            aria-label={isInList ? 'Remove from My List' : 'Add to My List'}
            title={isInList ? 'Remove from My List' : 'Add to My List'}
            className={`inline-flex items-center justify-center h-9 w-9 rounded-lg border transition-colors cursor-pointer shrink-0 ${
              isInList
                ? 'bg-white/15 border-white/30 text-white'
                : 'bg-white/[0.04] border-white/[0.08] text-[#A1A1AA] hover:text-white hover:bg-white/[0.1]'
            }`}
          >
            {isInList ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => onSelect(movie)}
            aria-label="Movie details"
            title="Movie Details"
            className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[#A1A1AA] hover:text-white hover:bg-white/[0.1] transition-colors cursor-pointer shrink-0"
          >
            <Info className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
};
