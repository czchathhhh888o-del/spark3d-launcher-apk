import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { MovieItem } from '../../data/movieCatalog';
import type { DownloadProgressState } from '../../lib/offlineGallery';
import { MoviePosterCard } from './MoviePosterCard';

interface CinemaRowProps {
  title: string;
  subtitle?: string;
  movies: MovieItem[];
  savedIds: Set<string>;
  myListIds: Set<string>;
  activeDownload?: DownloadProgressState | null;
  progressMap: Record<string, { timeSec: number; durationSec: number }>;
  onPlay: (movie: MovieItem) => void;
  onDownload: (movie: MovieItem) => void;
  onSelect: (movie: MovieItem) => void;
  onToggleList: (movieId: string) => void;
}

export const CinemaRow: React.FC<CinemaRowProps> = ({
  title,
  subtitle,
  movies,
  savedIds,
  myListIds,
  activeDownload,
  progressMap,
  onPlay,
  onDownload,
  onSelect,
  onToggleList,
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  if (movies.length === 0) return null;

  const scrollRow = (direction: 'left' | 'right') => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.78);
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative space-y-3.5">
      <div className="flex items-end justify-between gap-4 px-4 sm:px-8 max-w-[1440px] mx-auto">
        <div className="min-w-0">
          <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#F5F5F7]">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs sm:text-sm text-[#A1A1AA] mt-0.5">{subtitle}</p>
          )}
        </div>

        <div className="hidden sm:flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => scrollRow('left')}
            aria-label={`Scroll ${title} left`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#141418] text-[#F5F5F7] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollRow('right')}
            aria-label={`Scroll ${title} right`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#141418] text-[#F5F5F7] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth px-4 sm:px-8 max-w-[1440px] mx-auto pb-2"
      >
        {movies.map((movie) => {
          const prog = progressMap[movie.id];
          const watchPercent = prog
            ? Math.round((prog.timeSec / Math.max(1, prog.durationSec)) * 100)
            : undefined;

          return (
            <div
              key={movie.id}
              className="w-[265px] sm:w-[300px] lg:w-[320px] shrink-0"
            >
              <MoviePosterCard
                movie={movie}
                isSaved={savedIds.has(movie.id)}
                isInList={myListIds.has(movie.id)}
                downloadProgress={
                  activeDownload?.movieId === movie.id ? activeDownload : undefined
                }
                watchPercent={watchPercent}
                onPlay={onPlay}
                onDownload={onDownload}
                onSelect={onSelect}
                onToggleList={onToggleList}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};
