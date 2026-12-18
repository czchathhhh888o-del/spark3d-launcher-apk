import React from 'react';
import { Download, Film, FolderDown, Play, Trash2 } from 'lucide-react';
import type { MovieItem } from '../../data/movieCatalog';
import {
  buildDeviceFilename,
  formatMegabytes,
  getSavedVideoBlob,
  triggerBlobDownloadToDevice,
  type SavedGalleryMovie,
} from '../../lib/offlineGallery';

interface GalleryViewProps {
  savedMovies: SavedGalleryMovie[];
  onPlayOffline: (movie: MovieItem) => void;
  onDeleteSaved: (movieId: string) => void;
  onBrowseHome: () => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({
  savedMovies,
  onPlayOffline,
  onDeleteSaved,
  onBrowseHome,
}) => {
  const totalBytes = savedMovies.reduce((acc, item) => acc + item.sizeBytes, 0);

  const handleSaveAgainToDevice = async (item: SavedGalleryMovie) => {
    const blob = await getSavedVideoBlob(item.id);
    if (!blob) return;
    triggerBlobDownloadToDevice(blob, buildDeviceFilename(item.title, item.quality));
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            My Download Gallery
          </h1>
          <p className="text-sm text-[#A1A1AA] mt-1">
            All HD movies saved here play offline anytime with zero ads and Hindi dubbed audio.
          </p>
        </div>

        <div className="text-xs sm:text-sm text-[#A1A1AA] tabular-nums">
          <span>{savedMovies.length} saved</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>Total size: {formatMegabytes(totalBytes)}</span>
        </div>
      </div>

      {savedMovies.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-[#141418] p-10 text-center max-w-xl mx-auto space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#E50914]/15 text-[#E50914]">
            <FolderDown className="w-6 h-6" />
          </div>
          <h2 className="font-display text-lg font-semibold text-white">
            Your Gallery Is Empty
          </h2>
          <p className="text-sm text-[#A1A1AA] leading-relaxed">
            Tap <strong className="text-white">Download</strong> on any Hollywood, Japanese, or English movie to save the clean HD MP4 file directly to your device gallery and offline library.
          </p>
          <button
            type="button"
            onClick={onBrowseHome}
            className="inline-flex items-center justify-center h-10 px-5 rounded-lg bg-[#E50914] hover:bg-[#F6121D] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Browse Movies
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedMovies.map((item) => (
            <article
              key={item.id}
              className="rounded-xl bg-[#141418] border border-white/[0.08] overflow-hidden flex flex-col"
            >
              <div className="relative aspect-video bg-[#0A0A0C] overflow-hidden">
                {item.backdropUrl ? (
                  <img
                    src={item.backdropUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className="h-full w-full flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${item.palette.from} 0%, ${item.palette.to} 100%)`,
                    }}
                  >
                    <Film className="w-10 h-10 text-white/30" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-black/30 to-transparent" />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-display text-base font-semibold text-white line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] line-clamp-1 mt-0.5">
                    {item.genres.slice(0, 2).join(' · ')}
                  </p>
                  <p className="text-xs text-[#A1A1AA] mt-2 tabular-nums">
                    {item.quality === '1080p' ? '1080p Full HD' : '720p HD'} · Hindi Dub ·{' '}
                    {formatMegabytes(item.sizeBytes)}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => onPlayOffline(item.movieSnapshot)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-lg bg-[#E50914] hover:bg-[#F6121D] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Play Offline</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleSaveAgainToDevice(item)}
                    title="Export MP4 file to Device Downloads / Gallery"
                    className="inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-lg bg-white/[0.07] hover:bg-white/[0.14] border border-white/10 text-white text-xs font-medium cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Save MP4</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteSaved(item.id)}
                    aria-label="Delete saved movie"
                    title="Remove from Gallery"
                    className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-white/[0.05] hover:bg-red-500/20 border border-white/10 text-[#A1A1AA] hover:text-red-300 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
